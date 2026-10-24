import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../src/app.js';
import { connectDb, disconnectDb } from '../src/config/db.js';
import { env } from '../src/config/env.js';
import { updateProjectSchema } from '../src/validators/schemas.js';
import { ProjectModel } from '../src/models/Project.js';

const app = createApp();
let mongo: MongoMemoryServer;
let dbReady = false;

const authHeaders = {
  'x-dev-uid': 'firebase-owner-1',
  'x-dev-email': 'owner@example.com',
};

describe('billing state is server-owned', () => {
  it('strips published and paymentStatus from an update payload', () => {
    // Regression: both fields used to be accepted, letting an owner mark their own
    // project paid and published without a verified payment.
    const parsed = updateProjectSchema.parse({
      projectName: 'Renamed Site',
      published: true,
      paymentStatus: 'paid',
    });

    expect(parsed).toEqual({ projectName: 'Renamed Site' });
    expect('published' in parsed).toBe(false);
    expect('paymentStatus' in parsed).toBe(false);
  });

  describe('through the API', () => {
    beforeAll(async () => {
      mongo = await MongoMemoryServer.create({ instance: { port: 0 } });
      await connectDb(mongo.getUri());
      dbReady = true;
    });

    beforeEach(async () => {
      if (!dbReady) return;
      await Promise.all([
        (await import('../src/models/User.js')).UserModel.deleteMany({}),
        ProjectModel.deleteMany({}),
        (await import('../src/models/ProjectVersion.js')).ProjectVersionModel.deleteMany({}),
      ]);
    });

    afterAll(async () => {
      if (dbReady) await disconnectDb();
      if (mongo) await mongo.stop();
    });

    it('ignores an owner trying to publish without paying', async () => {
      if (!dbReady) return;

      await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

      const created = await request(app)
        .post('/api/v1/projects')
        .set(authHeaders)
        .send({
          title: 'Unpaid Site',
          businessName: 'Unpaid Biz',
          businessType: 'salon',
          type: 'website',
          configData: { businessName: 'Unpaid Biz' },
        })
        .expect(201);

      const projectId = created.body.project.id ?? created.body.project._id;

      await request(app)
        .put(`/api/v1/projects/${projectId}`)
        .set(authHeaders)
        .send({ published: true, paymentStatus: 'paid', projectName: 'Unpaid Site' })
        .expect(200);

      const stored = await ProjectModel.findById(projectId);
      expect(stored?.published).not.toBe(true);
      expect(stored?.paymentStatus).not.toBe('paid');
      // The rest of the update must still apply.
      expect(stored?.projectName).toBe('Unpaid Site');
    });

    it('does not serve an unpaid project publicly even if its flags were forced', async () => {
      if (!dbReady) return;

      await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

      const created = await request(app)
        .post('/api/v1/projects')
        .set(authHeaders)
        .send({
          title: 'Forced Site',
          businessName: 'Forced Biz',
          businessType: 'salon',
          type: 'website',
          slug: 'forced-site',
          configData: { businessName: 'Forced Biz' },
        })
        .expect(201);

      const projectId = created.body.project.id ?? created.body.project._id;
      // Simulate flags set by some other path: the entitlement check must still refuse.
      await ProjectModel.updateOne(
        { _id: projectId },
        { $set: { published: true, paymentStatus: 'paid', slug: 'forced-site' } },
      );

      await request(app).get('/api/v1/public/projects/forced-site').expect(402);
    });

    it('still lets an admin set publication state after review', async () => {
      if (!dbReady) return;
      // The owner path is closed; the legitimate admin path must stay open.
      const previousAdminEmail = env.ADMIN_EMAIL;
      env.ADMIN_EMAIL = 'owner@example.com';
      try {
        await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

        const created = await request(app)
          .post('/api/v1/projects')
          .set(authHeaders)
          .send({
            title: 'Admin Reviewed',
            businessName: 'Admin Biz',
            businessType: 'salon',
            type: 'website',
            configData: { businessName: 'Admin Biz' },
          })
          .expect(201);

        const projectId = created.body.project.id ?? created.body.project._id;

        await request(app)
          .patch(`/api/v1/admin/projects/${projectId}`)
          .set(authHeaders)
          .send({ published: true, paymentStatus: 'paid' })
          .expect(200);

        const stored = await ProjectModel.findById(projectId);
        expect(stored?.published).toBe(true);
        expect(stored?.paymentStatus).toBe('paid');
      } finally {
        env.ADMIN_EMAIL = previousAdminEmail;
      }
    });

    it('refuses the admin route for a non-admin owner', async () => {
      if (!dbReady) return;
      const previousAdminEmail = env.ADMIN_EMAIL;
      env.ADMIN_EMAIL = 'someone-else@example.com';
      try {
        await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);
        await request(app)
          .patch('/api/v1/admin/projects/6adc7e42e9f3a1791643ad83')
          .set(authHeaders)
          .send({ published: true })
          .expect(403);
      } finally {
        env.ADMIN_EMAIL = previousAdminEmail;
      }
    });

    it('rejects a malformed project id with 400 rather than a 500 cast error', async () => {
      if (!dbReady) return;

      await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);
      await request(app)
        .get('/api/v1/projects/not-an-object-id')
        .set(authHeaders)
        .expect(400);
    });
  });
});
