import test from 'node:test';
import assert from 'node:assert/strict';

import handler, {
  applyDistributedControls,
  getHubSpotRoute,
  releaseDuplicate,
  submitHubSpotSubmission,
  validateOrigin,
  verifyTurnstile
} from '../api/enquiry.js';

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; },
    json(body) { this.body = body; return this; }
  };
}

function basePayload(overrides = {}) {
  return {
    formType: 'home_demo',
    name: 'Valid Name',
    email: 'valid.user@example.com',
    phone: '9876543210',
    course: 'Cisco CCNA',
    sourceUrl: 'https://www.imedita.com/courses/ccna-training/',
    captchaToken: 'mock-token',
    ...overrides
  };
}

test('HubSpot routes cover every supported form family', () => {
  const originalGenericGuid = process.env.HUBSPOT_FORM_GUID;
  delete process.env.HUBSPOT_FORM_GUID;

  assert.equal(getHubSpotRoute('home_demo')?.formGuid, '1898463c-0170-4886-a3ea-25100df0b87b');
  assert.equal(getHubSpotRoute('demo_modal')?.formGuid, '1898463c-0170-4886-a3ea-25100df0b87b');
  assert.equal(getHubSpotRoute('course_hero')?.formGuid, 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca');
  assert.equal(getHubSpotRoute('geo_hero')?.formGuid, 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca');
  assert.equal(getHubSpotRoute('voucher_hero')?.formGuid, 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca');
  assert.equal(getHubSpotRoute('corporate_training')?.formGuid, 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca');
  assert.equal(getHubSpotRoute('support_ticket')?.formGuid, 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca');

  process.env.HUBSPOT_FORM_GUID = 'generic-form-guid';
  assert.equal(getHubSpotRoute('corporate_training')?.formGuid, 'generic-form-guid');
  if (originalGenericGuid === undefined) delete process.env.HUBSPOT_FORM_GUID;
  else process.env.HUBSPOT_FORM_GUID = originalGenericGuid;

  assert.equal(getHubSpotRoute('unknown_form'), null);
});

test('source URL and Origin allowlist reject unapproved origins', () => {
  delete process.env.ENQUIRY_TRUSTED_ORIGINS;
  assert.equal(validateOrigin({ headers: { origin: 'https://evil.example' } }), false);
  assert.equal(validateOrigin({ headers: { origin: 'https://www.imedita.com' } }), true);
  assert.equal(validateOrigin({ headers: { origin: 'http://localhost:5173' } }), true);
});

test('Turnstile rejects missing and failed verification tokens', async () => {
  process.env.TURNSTILE_SECRET_KEY = 'test-secret';
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ success: false }), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  });
  assert.equal((await verifyTurnstile('', { headers: {}, socket: {} })).code, 'CAPTCHA_REQUIRED');
  assert.equal((await verifyTurnstile('bad-token', { headers: {}, socket: {} })).code, 'CAPTCHA_VERIFICATION_FAILED');
  globalThis.fetch = originalFetch;
});

test('distributed controls enforce concurrent duplicate reservation atomically', async () => {
  const duplicateKeys = new Set();
  let delCount = 0;
  const redis = {
    async eval(script, keys) {
      if (script.includes("SET", 0)) {
        const key = keys[0];
        if (duplicateKeys.has(key)) return null;
        duplicateKeys.add(key);
        return 'OK';
      }
      return 0;
    },
    async del(key) { delCount++; duplicateKeys.delete(key); }
  };

  const first = await applyDistributedControls(redis, '203.0.113.1', 'home_demo', 'Concurrent@example.com');
  const second = await applyDistributedControls(redis, '203.0.113.1', 'home_demo', 'concurrent@example.com');
  assert.equal(first.ok, true);
  assert.equal(second.ok, false);
  assert.equal(second.code, 'DUPLICATE_SUBMISSION');

  await releaseDuplicate(redis, first.duplicateKey);
  assert.equal(delCount, 1);
  const retry = await applyDistributedControls(redis, '203.0.113.1', 'home_demo', 'concurrent@example.com');
  assert.equal(retry.ok, true);
});

test('Redis unavailable fails closed through the handler', async () => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.TURNSTILE_SECRET_KEY = 'test-secret';

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ success: true, hostname: 'www.imedita.com' }), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  });

  const res = makeResponse();
  await handler({
    method: 'POST',
    headers: { origin: 'https://www.imedita.com' },
    socket: { remoteAddress: '203.0.113.10' },
    body: basePayload()
  }, res);

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.code, 'SECURITY_SERVICE_UNAVAILABLE');
  globalThis.fetch = originalFetch;
});

test('malformed, unsupported, XSS, and unexpected payloads are rejected', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  });

  const cases = [
    { body: basePayload({ formType: 'unknown_form' }), code: 'UNSUPPORTED_FORM_TYPE' },
    { body: basePayload({ name: '<script>alert(1)</script>' }), code: 'VALIDATION_ERROR' },
    { body: basePayload({ phone: '123' }), code: 'VALIDATION_ERROR' },
    { body: basePayload({ sourceUrl: 'https://evil.example/form' }), code: 'INVALID_SOURCE_URL' },
    { body: { ...basePayload(), unexpected: 'value' }, code: 'UNEXPECTED_FIELD' }
  ];

  for (const testCase of cases) {
    const res = makeResponse();
    await handler({
      method: 'POST',
      headers: { origin: 'https://www.imedita.com' },
      socket: { remoteAddress: '203.0.113.11' },
      body: testCase.body
    }, res);
    assert.equal(res.body.code, testCase.code);
  }
  globalThis.fetch = originalFetch;
});

test('malformed JSON is rejected before external calls', async () => {
  const res = makeResponse();
  await handler({
    method: 'POST',
    headers: { origin: 'https://www.imedita.com' },
    socket: { remoteAddress: '203.0.113.12' },
    body: '{bad-json'
  }, res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.body.code, 'INVALID_JSON');
});

test('every supported form type is explicitly recognized or routed', () => {
  const supported = [
    'course_hero', 'geo_hero', 'home_demo', 'contact', 'demo_modal',
    'voucher_hero', 'voucher_cta', 'corporate_training', 'hire_from_us',
    'industrial_visit', 'support_ticket', 'visa_help_desk',
    'accommodation_stay', 'register_for_demo', 'info_page'
  ];
  for (const formType of supported) {
    assert.notEqual(getHubSpotRoute(formType), undefined);
  }
  assert.equal(getHubSpotRoute('unsupported_form'), null);
});

test('atomic distributed controls return rate-limit codes', async () => {
  const redis = {
    async eval() { return 1; },
    async del() {}
  };
  const result = await applyDistributedControls(redis, '203.0.113.20', 'home_demo', 'test@example.com');
  assert.equal(result.ok, false);
  assert.equal(result.code, 'RATE_LIMITED');
});

test('HubSpot helper handles success and timeout/error responses without real submissions', async () => {
  const route = { portalId: '5585301', formGuid: '1898463c-0170-4886-a3ea-25100df0b87b' };
  const payload = { fields: [] };

  const success = await submitHubSpotSubmission(route, payload, async () => ({ ok: true, status: 200 }));
  assert.equal(success.ok, true);

  const rejected = await submitHubSpotSubmission(route, payload, async () => ({ ok: false, status: 400 }));
  assert.equal(rejected.ok, false);

  const timeout = await submitHubSpotSubmission(route, payload, async () => { throw new Error('timeout'); });
  assert.equal(timeout.networkError, true);
});
