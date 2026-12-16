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
  formType: 60
};

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 8;
const ipBuckets = new Map();

function isRateLimited(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  const rawIp = Array.isArray(fwd) ? fwd[0] : typeof fwd === 'string' ? fwd.split(',')[0] : '';
  const ip = (rawIp || req.socket?.remoteAddress || 'unknown').trim();
  const now = Date.now();
  const entry = ipBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    if (ipBuckets.size > 500) ipBuckets.clear();
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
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
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      persisted: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Only POST requests are supported.'
    });
  }

  if (isRateLimited(req)) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({
      ok: false,
      persisted: false,
      code: 'RATE_LIMITED',
      error: 'Too many requests. Please wait a minute or reach us on WhatsApp at +91 87500 04411.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({
        ok: false,
        persisted: false,
        code: 'INVALID_JSON',
        error: 'Malformed JSON request body.'
      });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({
      ok: false,
      persisted: false,
      code: 'INVALID_BODY',
      error: 'Request payload is required.'
    });
  }

  // Optional honeypot anti-spam trap (reject silently as invalid)
  if (typeof body.companyTrap === 'string' && body.companyTrap.trim().length > 0) {
    return res.status(400).json({
      ok: false,
      persisted: false,
      code: 'SPAM_DETECTED',
      error: 'Invalid form submission.'
    });
  }

  const name = sanitizeText(body.name, MAX_LEN.name);
  const email = sanitizeText(body.email, MAX_LEN.email);
  const phone = sanitizeText(body.phone, MAX_LEN.phone);
  const course = sanitizeText(body.course || 'General Enquiry', MAX_LEN.course);
  const mode = sanitizeText(body.mode || '', MAX_LEN.mode);
  const city = sanitizeText(body.city || '', MAX_LEN.city);
  const country = sanitizeText(body.country || '', MAX_LEN.country);
  const message = sanitizeText(body.message || '', MAX_LEN.message);
  const sourceUrl = sanitizeText(body.sourceUrl || '', MAX_LEN.sourceUrl);
  const formType = sanitizeText(body.formType || 'enquiry', MAX_LEN.formType);

  if (name.length < 2) {
    return res.status(400).json({
      ok: false,
      persisted: false,
      code: 'VALIDATION_ERROR',
      error: 'Please enter a valid full name (at least 2 characters).'
    });
  }

  if (!isValidPhone(phone)) {
    return res.status(400).json({
      ok: false,
      persisted: false,
      code: 'VALIDATION_ERROR',
      error: 'Please enter a valid phone number (7–15 digits).'
    });
  }

  if (email && !isValidEmail(email)) {
    return res.status(400).json({
      ok: false,
      persisted: false,
      code: 'VALIDATION_ERROR',
      error: 'Please enter a valid email address.'
    });
  }

  const portalId = process.env.HUBSPOT_PORTAL_ID?.trim();
  const formGuid = process.env.HUBSPOT_FORM_GUID?.trim();
  const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!(portalId && formGuid) && !webhookUrl) {
    return res.status(503).json({
      ok: false,
      persisted: false,
      code: 'CRM_NOT_CONFIGURED',
      error:
        'CRM integration credentials are not configured in this environment. Your enquiry was not stored remotely.'
    });
  }

  try {
    if (portalId && formGuid) {
      const hsPayload = {
        submittedAt: Date.now(),
        fields: [
          { name: 'firstname', value: name },
          { name: 'phone', value: phone },
          ...(email ? [{ name: 'email', value: email }] : []),
          { name: 'course_interest', value: course },
          ...(mode ? [{ name: 'training_mode', value: mode }] : []),
          ...(city ? [{ name: 'city', value: city }] : []),
          ...(country ? [{ name: 'country', value: country }] : []),
          ...(message ? [{ name: 'message', value: message }] : [])
        ],
        context: {
          pageUri: sourceUrl || 'https://www.imedita.com/',
          pageName: `${formType} - ${course}`
        }
      };

      const hsHeaders = { 'Content-Type': 'application/json' };
      if (hubspotToken) {
        hsHeaders.Authorization = `Bearer ${hubspotToken}`;
      }

      const hsRes = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portalId)}/${encodeURIComponent(formGuid)}`,
        {
          method: 'POST',
          headers: hsHeaders,
          body: JSON.stringify(hsPayload),
          signal: AbortSignal.timeout(10_000)
        }
      );

      if (!hsRes.ok) {
        return res.status(502).json({
          ok: false,
          persisted: false,
          code: 'CRM_UPSTREAM_ERROR',
          error: 'CRM provider rejected the submission. Please use WhatsApp, email, or phone.'
        });
      }

      return res.status(200).json({
        ok: true,
        persisted: true,
        provider: 'hubspot',
        referenceId: `IM-HS-${Date.now().toString(36).toUpperCase()}`
      });
    }

    // Webhook fallback if configured without HubSpot
    const webhookHeaders = { 'Content-Type': 'application/json' };
    if (process.env.ENQUIRY_WEBHOOK_SECRET) {
      webhookHeaders['X-Webhook-Secret'] = process.env.ENQUIRY_WEBHOOK_SECRET;
    }

    const whRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: webhookHeaders,
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        submittedAt: new Date().toISOString(),
        formType,
        name,
        email,
        phone,
        course,
        mode,
        city,
        country,
        message,
        sourceUrl
      })
    });

    if (!whRes.ok) {
      return res.status(502).json({
        ok: false,
        persisted: false,
        code: 'WEBHOOK_UPSTREAM_ERROR',
        error: 'Webhook delivery failed. Please use WhatsApp, email, or phone.'
      });
    }

    return res.status(200).json({
      ok: true,
      persisted: true,
      provider: 'webhook',
      referenceId: `IM-WH-${Date.now().toString(36).toUpperCase()}`
    });
  } catch {
    return res.status(502).json({
      ok: false,
      persisted: false,
      code: 'CRM_NETWORK_ERROR',
      error: 'Unable to reach CRM service right now. Please use WhatsApp, email, or phone.'
    });
  }
}
