import { test, expect } from '@playwright/test';

const BASE = 'https://api.apiaberta.pt';

test.describe('API Aberta — endpoint tests', () => {

  test('d. GET /v1/fuel/stations → 200 com dados', async ({ request }) => {
    // /fuel/prices is date-filtered (cron runs at 07:30); /fuel/stations has live data
    const res = await request.get(`${BASE}/v1/fuel/stations?limit=5`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data).toBeDefined();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.meta.total).toBeGreaterThan(0);
  });

  test('e. GET /v1/ipma/forecasts/1110600 → 200', async ({ request }) => {
    // Note: endpoint is /forecasts/ (plural), /forecast/ gives 404
    const res = await request.get(`${BASE}/v1/ipma/forecasts/1110600`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.cityId).toBe(1110600);
    expect(body.forecasts).toBeDefined();
    expect(body.forecasts.length).toBeGreaterThan(0);
  });

  test('f. GET /v1/ev/tariffs → 200', async ({ request }) => {
    const res = await request.get(`${BASE}/v1/ev/tariffs`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toBeDefined();
  });

  test('g. GET /v1/base/contracts → 200', async ({ request }) => {
    const res = await request.get(`${BASE}/v1/base/contracts`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toBeDefined();
  });

  test('Status endpoint → ok com 4 serviços', async ({ request }) => {
    const res = await request.get(`${BASE}/v1/status`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(body.services.length).toBe(4);
    for (const svc of body.services) {
      expect(svc.status).toBe('up');
      expect(svc.version).toBe('1.0.0');
    }
  });

  test('Security headers presentes', async ({ request }) => {
    const res = await request.get(`${BASE}/health`);
    expect(res.status()).toBe(200);
    const headers = res.headers();
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBeTruthy();
    expect(headers['strict-transport-security']).toBeTruthy();
  });

});
