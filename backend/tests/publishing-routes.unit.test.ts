import { describe, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('publishing routes after retiring source downloads', () => {
  it('does not expose ZIP generation', async () => {
    await request(app).post('/api/v1/projects/test-project/generate-zip').expect(404);
  });

  it('does not expose source downloads by GET or POST', async () => {
    await request(app).get('/api/v1/projects/test-project/download').expect(404);
    await request(app).post('/api/v1/projects/test-project/download').expect(404);
  });

  it('retains authentication on publishing, renewal, and entitlement routes', async () => {
    await request(app).post('/api/v1/projects/test-project/publish').expect(401);
    await request(app).post('/api/v1/projects/test-project/renew').expect(401);
    await request(app).get('/api/v1/projects/test-project/entitlement').expect(401);
  });

  it('keeps the health endpoint available', async () => {
    await request(app).get('/health').expect(200, { ok: true });
  });
});
