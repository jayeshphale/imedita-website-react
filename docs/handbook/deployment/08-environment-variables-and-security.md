# Document 8 — Environment Variables and Security Guide

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Relevant Files:** `.env.example`, `.gitignore`, `vercel.json`, `api/enquiry.js`, `src/services/batchFeedService.ts`

---

## Table of Contents

1. [All Environment Variables in This Project](#1-all-environment-variables-in-this-project)
2. [Public (`VITE_*`) vs Private Server Variables](#2-public-vite_-vs-private-server-variables)
3. [Safely Updating the Google Sheets CSV URL](#3-safely-updating-the-google-sheets-csv-url)
4. [Security Headers & Content Security Policy (`vercel.json`)](#4-security-headers--content-security-policy-verceljson)
5. [Credential & Secret Hygiene Rules](#5-credential--secret-hygiene-rules)

---

## 1. All Environment Variables in This Project

| Variable Name | Layer | Publicly Visible in Browser? | Purpose | Source File |
|---|---|---|---|---|
| `VITE_BATCH_FEED_URL` | Frontend (Vite client bundle) | **Yes** | Overrides default Google Sheets `Website_Export` CSV URL | `src/services/batchFeedService.ts`, `.env.example` |
| `HUBSPOT_PORTAL_ID` | Serverless Backend (`/api/enquiry`) | **No** (Server-only) | HubSpot portal identifier for CRM submissions | `api/enquiry.js`, `.env.example` |
| `HUBSPOT_FORM_GUID` | Serverless Backend (`/api/enquiry`) | **No** (Server-only) | HubSpot form GUID | `api/enquiry.js`, `.env.example` |
| `HUBSPOT_ACCESS_TOKEN` | Serverless Backend (`/api/enquiry`) | **No** (Secret) | Optional HubSpot Private App Bearer token | `api/enquiry.js`, `.env.example` |
| `ENQUIRY_WEBHOOK_URL` | Serverless Backend (`/api/enquiry`) | **No** (Server-only) | Optional generic JSON webhook fallback | `api/enquiry.js`, `.env.example` |
| `ENQUIRY_WEBHOOK_SECRET` | Serverless Backend (`/api/enquiry`) | **No** (Secret) | Sent as `x-enquiry-secret` header to webhook | `api/enquiry.js`, `.env.example` |

---

## 2. Public (`VITE_*`) vs Private Server Variables

- **Why `VITE_` variables are public:** Vite replaces `import.meta.env.VITE_*` inline inside JavaScript bundles shipped to every visitor's browser.
- **Strictly Forbidden:** **Never** prefix API tokens, database keys, Google Service Account private keys, HubSpot tokens (`HUBSPOT_ACCESS_TOKEN`), or webhook secrets (`ENQUIRY_WEBHOOK_SECRET`) with `VITE_`.
- **Why `VITE_BATCH_FEED_URL` is safe:** It points strictly to the **read-only public `Website_Export` CSV tab**, which contains zero internal columns or credentials.

---

## 3. Safely Updating the Google Sheets CSV URL

1. In Google Sheets, verify the sheet exports **only `Website_Export`** (`File → Share → Publish to web → Website_Export → Comma-separated values (.csv)` or `gviz/tq?tqx=out:csv&sheet=Website_Export`).
2. Test the new CSV URL in an Incognito browser window—confirm it returns raw CSV starting with `batch_id,course_slug,course_name,...` without requiring sign-in.
3. Update `VITE_BATCH_FEED_URL` in **Vercel → Project Settings → Environment Variables** (Production & Preview).
4. Trigger a Vercel redeploy (since `VITE_*` variables are baked in at build time!).
5. Verify on the deployed preview that the Network tab fetches the new URL (`HTTP 200`).

---

## 4. Security Headers & Content Security Policy (`vercel.json`)

[`vercel.json`](file:///d:/IMEDITA_WEBSITE_REACT/vercel.json) enforces production browser protections on `/(.*)`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Referrer-Policy: strict-origin-when-cross-origin`
- **`Content-Security-Policy`:**
  - `connect-src 'self' https://docs.google.com https://*.googleusercontent.com https://www.google-analytics.com https://region1.google-analytics.com`
  - **Why this matters:** Adding a different CSV host later (for example Cloudflare Workers or another domain) will fail with a CSP error unless that host is also added to `connect-src` in `vercel.json` and redeployed.

---

## 5. Credential & Secret Hygiene Rules

- `.gitignore` excludes `.env`, `.env.local`, `*.env`, `*.env.*`, `.vercel`, and `scratch/`.
- Never commit `.env.local` or real API keys to Git or paste them into Markdown documentation.
- If CRM credentials are absent in local dev or preview, `api/enquiry.js` **fails closed** with `HTTP 503` (`CRM_NOT_CONFIGURED`) and `enquiryClient.ts` honestly presents direct WhatsApp/Email/Phone dispatch links rather than faking lead capture.

