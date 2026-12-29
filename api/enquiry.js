import { Redis } from '@upstash/redis';
import crypto from 'node:crypto';

/**
 * Vercel Serverless Function: POST /api/enquiry
 *
 * Strictly validates enquiries and forwards to HubSpot Forms API v3 or a configured
 * CRM webhook. FAILS CLOSED (HTTP 503) when CRM credentials are absent so UI forms
 * never report fake lead capture success.
 */

const MAX_LEN = {
  name: 120,
  email: 160,
  phone: 30,
  course: 180,
  mode: 80,
  city: 100,
  country: 100,
  message: 2000,
  sourceUrl: 500,
  formType: 60,
  captchaToken: 4096
};

const IP_WINDOW_SECONDS = 60;
const IP_LIMIT = 8;
const FORM_WINDOW_SECONDS = 60;
const FORM_LIMIT = 20;
const COMBINED_WINDOW_SECONDS = 60;
const COMBINED_LIMIT = 5;
const DUPLICATE_WINDOW_SECONDS = 60 * 60;

const DEFAULT_HUBSPOT_PORTAL_ID = '5585301';
const DEFAULT_HOMEPAGE_FORM_GUID = '1898463c-0170-4886-a3ea-25100df0b87b';
const DEFAULT_COURSE_FORM_GUID = 'ac4fa492-0e63-4de3-9fd0-8937a1c9abca';

const ALLOWED_FORM_TYPES = new Set([
  'course_hero', 'geo_hero', 'home_demo', 'contact', 'demo_modal',
  'voucher_hero', 'voucher_cta', 'corporate_training', 'hire_from_us',
  'industrial_visit', 'support_ticket', 'visa_help_desk',
  'accommodation_stay', 'register_for_demo', 'info_page'
]);

const HOMEPAGE_FORM_TYPES = new Set([
  'home_demo', 'demo_modal', 'register_for_demo', 'contact'
]);

const COURSE_FORM_TYPES = new Set([
  'course_hero', 'geo_hero', 'voucher_hero', 'voucher_cta'
]);

const ALLOWED_KEYS = new Set([
  'formType', 'name', 'email', 'phone', 'course', 'mode', 'city',
  'country', 'message', 'sourceUrl', 'companyTrap', 'captchaToken'
]);

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com', '10minutemail.com', 'guerrillamail.com',
  'tempmail.com', 'trashmail.com', 'yopmail.com', 'sharklasers.com',
  'getnada.com', 'dispostable.com'
]);

function json(res, status, body) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(status).json(body);
}

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  let cleaned = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    cleaned += code < 32 || code === 127 ? ' ' : value[i];
  }
  return cleaned.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= MAX_LEN.email;
}

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  const rawIp = Array.isArray(fwd) ? fwd[0] : typeof fwd === 'string' ? fwd.split(',')[0] : '';
  return (rawIp || req.socket?.remoteAddress || 'unknown').trim().slice(0, 100);
}

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  try {
    return new Redis({ url, token });
  } catch {
    return null;
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function hashEmail(email) {
  return crypto.createHash('sha256').update(normalizeEmail(email)).digest('hex');
}

function getTrustedOrigins() {
  const configured = process.env.ENQUIRY_TRUSTED_ORIGINS?.trim();
  const defaults = [
    'https://www.imedita.com',
    'https://imedita.com',
    'https://imedita-website-react.vercel.app',
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ];
  return new Set((configured ? configured.split(',') : defaults)
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean));
}

function isTrustedSourceUrl(sourceUrl) {
  if (!sourceUrl) return false;
  try {
    const parsed = new URL(sourceUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    return getTrustedOrigins().has(parsed.origin);
  } catch {
    return false;
  }
}

export function validateOrigin(req) {
  const origin = String(req.headers?.origin || '').trim().replace(/\/$/, '');
  const trustedOrigins = getTrustedOrigins();

  if (!origin) {
    const secFetchSite = String(req.headers?.['sec-fetch-site'] || '').trim();
    if (secFetchSite === 'same-origin' || secFetchSite === 'same-site') return true;
    return false;
  }
  return trustedOrigins.has(origin);
}

export async function verifyTurnstile(token, req) {
  if (isLocalApiBypass()) return { ok: true, localBypass: true };
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return { ok: false, code: 'CAPTCHA_NOT_CONFIGURED' };
  if (!token || token.length > MAX_LEN.captchaToken) return { ok: false, code: 'CAPTCHA_REQUIRED' };

  try {
    const ip = getClientIp(req);
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ secret, response: token, remoteip: ip })
    });

    if (!response.ok) return { ok: false, code: 'CAPTCHA_VERIFICATION_FAILED' };
    const result = await response.json();
    if (!result?.success) return { ok: false, code: 'CAPTCHA_VERIFICATION_FAILED' };

    const expectedHostname = process.env.TURNSTILE_EXPECTED_HOSTNAME?.trim();
    if (expectedHostname && result.hostname !== expectedHostname) {
      return { ok: false, code: 'CAPTCHA_HOST_MISMATCH' };
    }
    return { ok: true };
  } catch {
    return { ok: false, code: 'CAPTCHA_VERIFICATION_FAILED' };
  }
}

export async function applyDistributedControls(redis, ip, formType, email) {
  const ipKey = `imedita:rate:ip:${hashEmail(ip)}`;
  const formKey = `imedita:rate:form:${formType}`;
  const combinedKey = `imedita:rate:combined:${hashEmail(ip)}:${formType}`;
  const duplicateKey = `imedita:duplicate:${hashEmail(email)}`;

  const rateScript = `
    local ipCount = redis.call('INCR', KEYS[1])
    if ipCount == 1 then redis.call('EXPIRE', KEYS[1], tonumber(ARGV[1])) end
    if ipCount > tonumber(ARGV[2]) then return 1 end

    local formCount = redis.call('INCR', KEYS[2])
    if formCount == 1 then redis.call('EXPIRE', KEYS[2], tonumber(ARGV[3])) end
    if formCount > tonumber(ARGV[4]) then return 2 end

    local combinedCount = redis.call('INCR', KEYS[3])
    if combinedCount == 1 then redis.call('EXPIRE', KEYS[3], tonumber(ARGV[5])) end
    if combinedCount > tonumber(ARGV[6]) then return 3 end
    return 0
  `;

  const rateResult = await redis.eval(rateScript,
    [ipKey, formKey, combinedKey],
    [IP_WINDOW_SECONDS, IP_LIMIT, FORM_WINDOW_SECONDS, FORM_LIMIT,
      COMBINED_WINDOW_SECONDS, COMBINED_LIMIT]);

  if (Number(rateResult) !== 0) {
    return { ok: false, code: 'RATE_LIMITED', rateReason: Number(rateResult) };
  }

  const reserved = await redis.eval(
    "return redis.call('SET', KEYS[1], 'pending', 'NX', 'EX', ARGV[1])",
    [duplicateKey], [DUPLICATE_WINDOW_SECONDS]);

  if (reserved !== 'OK') {
    return { ok: false, code: 'DUPLICATE_SUBMISSION', duplicateKey };
  }
  return { ok: true, duplicateKey };
}

export async function releaseDuplicate(redis, duplicateKey) {
  try {
    await redis.del(duplicateKey);
  } catch {
    // The duplicate window remains for one hour when Redis deletion fails.
  }
}

const localRateBuckets = new Map();
const localDuplicateBuckets = new Map();

function isLocalApiBypass() {
  return process.env.LOCAL_API_BYPASS === '1';
}

function applyLocalControls(ip, formType, email) {
  const now = Date.now();
  const ipKey = `ip:${hashEmail(ip)}`;
  const entry = localRateBuckets.get(ipKey);
  if (!entry || now > entry.resetAt) {
    localRateBuckets.set(ipKey, { count: 1, resetAt: now + IP_WINDOW_SECONDS * 1000 });
  } else {
    entry.count += 1;
    if (entry.count > IP_LIMIT) return { ok: false, code: 'RATE_LIMITED' };
  }

  if (localRateBuckets.size > 500) localRateBuckets.clear();

  const duplicateKey = `imedita:duplicate:${hashEmail(email)}`;
  const expiresAt = localDuplicateBuckets.get(duplicateKey);
  if (expiresAt && now < expiresAt) {
    return { ok: false, code: 'DUPLICATE_SUBMISSION', duplicateKey };
  }
  localDuplicateBuckets.set(duplicateKey, now + DUPLICATE_WINDOW_SECONDS * 1000);
  if (localDuplicateBuckets.size > 2000) localDuplicateBuckets.clear();

  return { ok: true, duplicateKey };
}

function releaseLocalDuplicate(duplicateKey) {
  localDuplicateBuckets.delete(duplicateKey);
}

export function getHubSpotRoute(formType) {
  if (HOMEPAGE_FORM_TYPES.has(formType)) {
    return {
      portalId: process.env.HUBSPOT_PORTAL_ID?.trim() || DEFAULT_HUBSPOT_PORTAL_ID,
      formGuid: process.env.HUBSPOT_HOMEPAGE_FORM_GUID?.trim() || DEFAULT_HOMEPAGE_FORM_GUID
    };
  }
  if (COURSE_FORM_TYPES.has(formType)) {
    return {
      portalId: process.env.HUBSPOT_PORTAL_ID?.trim() || DEFAULT_HUBSPOT_PORTAL_ID,
      formGuid: process.env.HUBSPOT_COURSE_FORM_GUID?.trim() || DEFAULT_COURSE_FORM_GUID
    };
  }
  if (ALLOWED_FORM_TYPES.has(formType)) {
    const genericGuid =
      process.env.HUBSPOT_FORM_GUID?.trim()
      || process.env.HUBSPOT_COURSE_FORM_GUID?.trim()
      || DEFAULT_COURSE_FORM_GUID;
    return {
      portalId: process.env.HUBSPOT_PORTAL_ID?.trim() || DEFAULT_HUBSPOT_PORTAL_ID,
      formGuid: genericGuid
    };
  }
  return null;
}

export async function submitHubSpotSubmission(route, hsPayload, fetchImpl = globalThis.fetch) {
  const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  const hsHeaders = { 'Content-Type': 'application/json' };
  if (hubspotToken) hsHeaders.Authorization = `Bearer ${hubspotToken}`;

  try {
    const response = await fetchImpl(
      `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(route.portalId)}/${encodeURIComponent(route.formGuid)}`,
      { method: 'POST', headers: hsHeaders, body: JSON.stringify(hsPayload), signal: AbortSignal.timeout(10000) }
    );
    return { ok: response.ok, status: response.status };
  } catch {
    return { ok: false, status: 0, networkError: true };
  }
}

export async function releaseControlDuplicate(redis, controls) {
  if (!controls?.duplicateKey) return;
  if (isLocalApiBypass()) {
    releaseLocalDuplicate(controls.duplicateKey);
    return;
  }
  await releaseDuplicate(redis, controls.duplicateKey);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, {
      ok: false, persisted: false, code: 'METHOD_NOT_ALLOWED',
      error: 'Only POST requests are supported.'
    });
  }

  if (!validateOrigin(req)) {
    return json(res, 403, {
      ok: false, persisted: false, code: 'UNTRUSTED_ORIGIN',
      error: 'The request origin is not allowed.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch {
      return json(res, 400, {
        ok: false, persisted: false, code: 'INVALID_JSON',
        error: 'Malformed JSON request body.'
      });
    }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'INVALID_BODY',
      error: 'Request payload must be a JSON object.'
    });
  }

  for (const key of Object.keys(body)) {
    if (!ALLOWED_KEYS.has(key)) {
      return json(res, 400, {
        ok: false, persisted: false, code: 'UNEXPECTED_FIELD',
        error: 'The request contains an unsupported field.'
      });
    }
  }

  // Optional honeypot anti-spam trap (reject silently as invalid)
  if (typeof body.companyTrap === 'string' && body.companyTrap.trim().length > 0) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'SPAM_DETECTED',
      error: 'Invalid form submission.'
    });
  }

  const formType = sanitizeText(body.formType, MAX_LEN.formType);
  const name = sanitizeText(body.name, MAX_LEN.name);
  const email = sanitizeText(body.email, MAX_LEN.email).toLowerCase();
  const phone = sanitizeText(body.phone, MAX_LEN.phone);
  const course = sanitizeText(body.course || 'General Enquiry', MAX_LEN.course);
  const mode = sanitizeText(body.mode, MAX_LEN.mode);
  const city = sanitizeText(body.city, MAX_LEN.city);
  const country = sanitizeText(body.country, MAX_LEN.country);
  const message = sanitizeText(body.message, MAX_LEN.message);
  const sourceUrl = sanitizeText(body.sourceUrl, MAX_LEN.sourceUrl);
  const captchaToken = sanitizeText(body.captchaToken, MAX_LEN.captchaToken);

  if (!ALLOWED_FORM_TYPES.has(formType)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'UNSUPPORTED_FORM_TYPE',
      error: 'The form type is not supported.'
    });
  }
  if (!/^[\p{L}.' -]{2,120}$/u.test(name) || /https?:\/\/|www\.|\.com|\.org|\.net|graph\.org|[<>]/i.test(name)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'VALIDATION_ERROR',
      error: 'Please enter a valid full name using letters only (no numbers or links).'
    });
  }

  const phoneDigits = phone.replace(/\D/g, '');
  let validPhone = false;
  if (/^\+91(?:\s|$)/.test(phone) || phone.startsWith('+91')) {
    validPhone = /^91[6-9]\d{9}$/.test(phoneDigits);
  } else if (phone.startsWith('+')) {
    validPhone = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  } else {
    validPhone = /^[6-9]\d{9}$/.test(phoneDigits);
  }
  if (!validPhone) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'VALIDATION_ERROR',
      error: 'Please enter a valid mobile number.'
    });
  }
  if (!isValidEmail(email)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'VALIDATION_ERROR',
      error: 'Please enter a valid email address.'
    });
  }
  const emailDomain = email.split('@')[1] || '';
  if (DISPOSABLE_EMAIL_DOMAINS.has(emailDomain)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'VALIDATION_ERROR',
      error: 'Please use a valid email address.'
    });
  }
  if (!isTrustedSourceUrl(sourceUrl)) {
    return json(res, 400, {
      ok: false, persisted: false, code: 'INVALID_SOURCE_URL',
      error: 'The page URL is not allowed.'
    });
  }

  const captcha = await verifyTurnstile(captchaToken, req);
  if (!captcha.ok) {
    const status = captcha.code === 'CAPTCHA_NOT_CONFIGURED' ? 503 : 400;
    return json(res, status, {
      ok: false, persisted: false, code: captcha.code,
      error: status === 503 ? 'Security verification is temporarily unavailable.' : 'Security verification failed.'
    });
  }

  const redis = getRedis();
  let controls;

  if (isLocalApiBypass() && !redis) {
    controls = applyLocalControls(getClientIp(req), formType, email);
  } else {
    if (!redis) {
      return json(res, 503, {
        ok: false, persisted: false, code: 'SECURITY_SERVICE_UNAVAILABLE',
        error: 'Submission protection is temporarily unavailable.'
      });
    }

    try {
      controls = await applyDistributedControls(redis, getClientIp(req), formType, email);
    } catch {
      return json(res, 503, {
        ok: false, persisted: false, code: 'SECURITY_SERVICE_UNAVAILABLE',
        error: 'Submission protection is temporarily unavailable.'
      });
    }
  }

  if (!controls.ok) {
    return json(res, controls.code === 'RATE_LIMITED' ? 429 : 409, {
      ok: false, persisted: false, code: controls.code,
      error: controls.code === 'RATE_LIMITED'
        ? 'Too many requests. Please wait and try again.'
        : 'A recent enquiry was submitted with this email.'
    });
  }

  const route = getHubSpotRoute(formType);
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (isLocalApiBypass() && process.env.ALLOW_REAL_HUBSPOT_IN_LOCAL !== '1' && !webhookUrl) {
    await releaseControlDuplicate(redis, controls);
    return json(res, 503, {
      ok: false,
      persisted: false,
      code: 'LOCAL_CRM_PREVIEW',
      error: 'Local CRM preview is active. Real HubSpot submissions are disabled until local credentials are explicitly enabled.'
    });
  }

  if (!route && !webhookUrl) {
    await releaseControlDuplicate(redis, controls);
    return json(res, 503, {
      ok: false, persisted: false, code: 'CRM_NOT_CONFIGURED',
      error: 'CRM integration is not configured for this form.'
    });
  }

  try {
    if (route?.formGuid) {
      const locationParts = [city, country].filter(Boolean);
      const formattedMessage = [
        locationParts.length > 0 ? `[Location: ${locationParts.join(', ')}]` : '',
        message
      ]
        .filter(Boolean)
        .join(' ');

      const hsPayload = {
        submittedAt: Date.now(),
        fields: [
          { name: 'firstname', value: name },
          { name: 'phone', value: phone },
          { name: 'email', value: email },
          { name: 'course_interest', value: course },
          ...(mode ? [{ name: 'training_mode', value: mode }] : []),
          ...(formattedMessage ? [{ name: 'message', value: formattedMessage }] : [])
        ],
        context: { pageUri: sourceUrl, pageName: `${formType} - ${course}` }
      };

      const hsRes = await submitHubSpotSubmission(route, hsPayload);
      if (!hsRes.ok) {
        await releaseControlDuplicate(redis, controls);
        return json(res, 502, {
          ok: false, persisted: false, code: 'CRM_UPSTREAM_ERROR',
          error: 'CRM provider rejected the submission. Please use WhatsApp, email, or phone.'
        });
      }

      return json(res, 200, {
        ok: true, persisted: true, provider: 'hubspot',
        referenceId: `IM-HS-${Date.now().toString(36).toUpperCase()}`
      });
    }

    if (!webhookUrl) {
      await releaseControlDuplicate(redis, controls);
      return json(res, 503, {
        ok: false, persisted: false, code: 'CRM_NOT_CONFIGURED',
        error: 'CRM integration is not configured.'
      });
    }

    const webhookHeaders = { 'Content-Type': 'application/json' };
    if (process.env.ENQUIRY_WEBHOOK_SECRET) {
      webhookHeaders['X-Webhook-Secret'] = process.env.ENQUIRY_WEBHOOK_SECRET;
    }
    const whRes = await fetch(webhookUrl, {
      method: 'POST', headers: webhookHeaders, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ submittedAt: new Date().toISOString(), formType, name, email, phone, course, mode, city, country, message, sourceUrl })
    });
    if (!whRes.ok) {
      await releaseControlDuplicate(redis, controls);
      return json(res, 502, {
        ok: false, persisted: false, code: 'WEBHOOK_UPSTREAM_ERROR',
        error: 'Webhook delivery failed. Please use WhatsApp, email, or phone.'
      });
    }
    return json(res, 200, {
      ok: true, persisted: true, provider: 'webhook',
      referenceId: `IM-WH-${Date.now().toString(36).toUpperCase()}`
    });
  } catch {
    await releaseControlDuplicate(redis, controls);
    return json(res, 502, {
      ok: false, persisted: false, code: 'CRM_NETWORK_ERROR',
      error: 'Unable to reach CRM service right now. Please use WhatsApp, email, or phone.'
    });
  }
}
