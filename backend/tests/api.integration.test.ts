import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import crypto from 'crypto';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../src/app.js';
import { connectDb, disconnectDb } from '../src/config/db.js';
import { env } from '../src/config/env.js';
import { EntitlementModel } from '../src/models/Entitlement.js';
import { getRazorpayClient } from '../src/services/payments/razorpayService.js';

const app = createApp();
let mongo: MongoMemoryServer;
let dbReady = false;

describe('api integration', () => {
  beforeAll(async () => {
    mongo = await MongoMemoryServer.create({
      instance: { port: 0 },
    });
    await connectDb(mongo.getUri());
    dbReady = true;
  });

  beforeEach(async () => {
    if (!dbReady) return;
    await Promise.all([
      (await import('../src/models/User.js')).UserModel.deleteMany({}),
      (await import('../src/models/Project.js')).ProjectModel.deleteMany({}),
      (await import('../src/models/ProjectVersion.js')).ProjectVersionModel.deleteMany({}),
      (await import('../src/models/Order.js')).OrderModel.deleteMany({}),
      (await import('../src/models/Payment.js')).PaymentModel.deleteMany({}),
      EntitlementModel.deleteMany({}),
    ]);
  });

  afterAll(async () => {
    if (dbReady) {
      await disconnectDb();
    }
    if (mongo) {
      await mongo.stop();
    }
  });

  it('create-order -> webhook paid -> entitlement active', async () => {
    if (!dbReady) return;
    vi.spyOn(getRazorpayClient().orders, 'create').mockResolvedValueOnce({
      id: 'order_test_123',
      amount: env.PRICE_PROJECT_DOWNLOAD_INR * 100,
      currency: 'INR',
      notes: {},
    } as never);

    const authHeaders = {
      'x-dev-uid': 'firebase-user-1',
      'x-dev-email': 'test@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    const projectRes = await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Test Site',
        businessName: 'Demo Biz',
        businessType: 'salon',
        configData: { businessName: 'Demo Biz' },
      })
      .expect(201);

    const projectId = projectRes.body.project._id;

    await request(app)
      .post('/api/v1/checkout/create-order')
      .set(authHeaders)
      .send({ projectId })
      .expect(201);

    const webhookPayload = {
      event: 'payment.captured',
      payload: {
        payment: {
          entity: {
            id: 'pay_test_123',
            order_id: 'order_test_123',
            method: 'upi',
            created_at: Math.floor(Date.now() / 1000),
          },
        },
      },
    };
    const raw = Buffer.from(JSON.stringify(webhookPayload));
    const signature = crypto
      .createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET)
      .update(raw)
      .digest('hex');

    await request(app)
      .post('/api/v1/payments/webhook')
      .set('x-razorpay-signature', signature)
      .set('content-type', 'application/json')
      .send(raw.toString('utf8'))
      .expect(200);

    const entitlementRes = await request(app)
      .get(`/api/v1/projects/${projectId}/entitlement`)
      .set(authHeaders)
      .expect(200);

    expect(entitlementRes.body.entitlement.status).toBe('active');
    expect(entitlementRes.body.entitlement.canPublish).toBe(true);
  });

  it('blocks public access when entitlement expired', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-2',
      'x-dev-email': 'test2@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);
    const projectRes = await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Expired Site',
        businessName: 'Expired Biz',
        businessType: 'doctor',
        configData: { businessName: 'Expired Biz' },
      })
      .expect(201);

    const projectId = projectRes.body.project._id;
    const userId = projectRes.body.project.userId;
    const { ProjectModel } = await import('../src/models/Project.js');
    await ProjectModel.updateOne(
      { _id: projectId },
      { $set: { published: true, paymentStatus: 'paid' } },
    );
    await EntitlementModel.create({
      userId,
      projectId,
      orderId: projectId,
      type: 'source_download_access',
      validFrom: new Date(Date.now() - 1000 * 60 * 60 * 24 * 100),
      validUntil: new Date(Date.now() - 1000 * 60 * 60 * 24),
      status: 'expired',
    });

    await request(app)
      .get(`/api/v1/public/projects/${projectRes.body.project.slug}`)
      .expect(402);
  });

  it('check-slug returns available for unused slug', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-slug-1',
      'x-dev-email': 'slug1@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    const res = await request(app)
      .get('/api/v1/projects/check-slug/my-shop')
      .set(authHeaders)
      .expect(200);

    expect(res.body.available).toBe(true);
    expect(res.body.slug).toBe('my-shop');
  });

  it('check-slug returns taken after project claims slug', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-slug-2',
      'x-dev-email': 'slug2@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'My Shop',
        businessName: 'My Shop',
        businessType: 'salon',
        slug: 'my-shop',
        configData: { businessName: 'My Shop' },
      })
      .expect(201);

    const res = await request(app)
      .get('/api/v1/projects/check-slug/my-shop')
      .set(authHeaders)
      .expect(200);

    expect(res.body.available).toBe(false);
    expect(res.body.reason).toBe('taken');
  });

  it('returns 409 when creating project with taken slug', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-slug-3',
      'x-dev-email': 'slug3@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'First',
        businessName: 'First Biz',
        businessType: 'salon',
        slug: 'unique-biz',
        configData: { businessName: 'First Biz' },
      })
      .expect(201);

    await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Second',
        businessName: 'Second Biz',
        businessType: 'salon',
        slug: 'unique-biz',
        configData: { businessName: 'Second Biz' },
      })
      .expect(409);
  });

  it('blocks slug change after payment', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-slug-4',
      'x-dev-email': 'slug4@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    const projectRes = await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Paid Site',
        businessName: 'Paid Biz',
        businessType: 'salon',
        slug: 'paid-biz',
        configData: { businessName: 'Paid Biz' },
      })
      .expect(201);

    const projectId = projectRes.body.project._id;
    const { ProjectModel } = await import('../src/models/Project.js');
    await ProjectModel.updateOne({ _id: projectId }, { $set: { paymentStatus: 'paid' } });

    await request(app)
      .put(`/api/v1/projects/${projectId}`)
      .set(authHeaders)
      .send({ slug: 'new-slug' })
      .expect(403);
  });

  it('auto-generates unique slug with suffix when slug omitted', async () => {
    if (!dbReady) return;
    const authHeaders = {
      'x-dev-uid': 'firebase-user-slug-5',
      'x-dev-email': 'slug5@example.com',
    };

    await request(app).post('/api/v1/auth/sync-user').set(authHeaders).expect(200);

    const first = await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Same Name',
        businessName: 'Same Name',
        businessType: 'salon',
        configData: { businessName: 'Same Name' },
      })
      .expect(201);

    const second = await request(app)
      .post('/api/v1/projects')
      .set(authHeaders)
      .send({
        title: 'Same Name',
        businessName: 'Same Name',
        businessType: 'salon',
        configData: { businessName: 'Same Name' },
      })
      .expect(201);

    expect(first.body.project.slug).toBe('same-name');
    expect(second.body.project.slug).toBe('same-name-2');
  });
});

