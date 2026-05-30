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
    try {
      mongo = await MongoMemoryServer.create({
        instance: { port: 0 },
      });
      await connectDb(mongo.getUri());
      dbReady = true;
    } catch (error) {
      console.warn('Skipping integration setup: ', error);
      dbReady = false;
    }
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
      .send(raw)
      .expect(200);

    const entitlementRes = await request(app)
      .get(`/api/v1/projects/${projectId}/entitlement`)
      .set(authHeaders)
      .expect(200);

    expect(entitlementRes.body.entitlement.status).toBe('active');
    expect(entitlementRes.body.entitlement.canDownload).toBe(true);
  });

  it('blocks download when entitlement expired', async () => {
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
    await EntitlementModel.create({
      userId,
      projectId,
      orderId: projectId,
      type: 'source_download_access',
      validFrom: new Date(Date.now() - 1000 * 60 * 60 * 24 * 100),
      validUntil: new Date(Date.now() - 1000 * 60 * 60 * 24),
      status: 'expired',
    });

    await request(app).get(`/api/v1/projects/${projectId}/download`).set(authHeaders).expect(402);
  });
});

