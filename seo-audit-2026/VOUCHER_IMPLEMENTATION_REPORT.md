# I-Medita Voucher Pages — Engineering & Implementation Report

**Date:** 2026-12-11  
**Repository:** `D:\IMEDITA_WEBSITE_REACT`  
**Build Tooling:** Vite `v8.3.5` + React Router + TypeScript/JSX + CSS Modules

---

## 1. Architecture & File Inventory

Instead of 30 copy-pasted components, the entire voucher section uses one modular, lazy-loaded data + template architecture consistent with `CCNACoursePage` (`#061733` dark navy hero, `#0c6bf5` primary CTAs, `#059669` verification emerald accents, `#f8fafc` crisp surface alternating bands, `Plus Jakarta Sans` typography):

| Layer | File Path | Purpose |
|---|---|---|
| **Type Contracts** | `src/types/voucher.ts` | Strongly typed interfaces: `VoucherPageData`, `VoucherManifestEntry`, `VoucherCatalogCardItem`, `VoucherRelatedLinkRef`. |
| **CRM Client Extension** | `src/utils/enquiryClient.ts` | Extended `EnquiryPayload['formType']` with `'voucher_hero' \| 'voucher_cta'`, preserving `submitEnquiry()` fail-closed logic against `POST /api/enquiry`. |
| **Template & Metadata** | `src/components/voucher-system/VoucherPostTemplate.tsx` | Reusable 11-section layout, dynamic `<title>`/meta/canonical, `WebPage`/`CollectionPage`, `BreadcrumbList`, `FAQPage`, guarded `Product`/`Offer`, sticky sub-nav, TOC, filterable vendor catalog, `BlogBlockRenderer`, mobile sticky bar. |
| **Hero Component** | `src/components/voucher-system/VoucherHero.tsx` | 2-column dark hero keeping text + CTAs beside `VoucherEnquiryForm` on desktop & tablet (`768px+`) and stacking cleanly on mobile (`<=767px`). Graceful `onError` image guard. |
| **Enquiry Form** | `src/components/voucher-system/VoucherEnquiryForm.tsx` | Interactive validation (name, 7–15 digit phone, email, prefilled exam code), honeypot spam field, and honest fail-closed fallback (WhatsApp / Email / Phone) when CRM backend isn't active. |
| **Stylesheet** | `src/components/voucher-system/VoucherPage.module.css` | Responsive design-token styles matching I-Medita global system across `320px`–`1440px+`, sticky bottom mobile bar, and high-contrast hero certification logo plates. |
| **Route Entry** | `src/pages/VoucherPage.tsx` | Resolves canonical slug + aliases via `getVoucherManifestByPath`, lazy-loads per-voucher chunk via `loadVoucherPage(slug)`, and serves explicit `noindex, nofollow` 404 UI for unknown slugs. |
| **Lazy Manifest** | `src/data/vouchers/manifest.ts` | Metadata manifest + code-split dynamic `import('./pages/<slug>.ts')` loaders for all 30 routes. |
| **30 Data Modules** | `src/data/vouchers/pages/*.ts` | Standalone structured content modules preserving 100% of extracted WordPress paragraphs, headings, lists, tables, and FAQs. |
| **Routing & Navigation** | `src/App.jsx`, `src/data/vouchersMenuData.js`, `src/components/navigation/VouchersMegaMenu.jsx`, `src/components/navigation/MainNavbar.jsx`, `src/data/footerData.js` | Internal `/vouchers/`, `/voucher/:voucherSlug`, and `/vouchers/:voucherSlug` routing with dead `#hash` fragments replaced by canonical internal routes. |
| **Sitemap** | `public/sitemap.xml` | Updated deterministically via `scratch/update_sitemap_vouchers.cjs` with all 30 canonical production voucher URLs. |

---

## 2. CRM Integration & Safety Verification

- `VoucherEnquiryForm.tsx` posts directly to `/api/enquiry` via `submitEnquiry()`.
- Verified via live Chrome preview form submission on `/voucher/ccna-exam-voucher-discount/`: because HubSpot/webhook environment secrets (`HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, `ENQUIRY_WEBHOOK_URL`) are absent in local preview, the form **does not show a false confirmation**—it renders:  
  `"Automated CRM backend is not connected in this preview environment. Your details have not been saved remotely — please send your pre-filled enquiry directly via WhatsApp, Email, or Phone below."`
- Pre-filled WhatsApp (`+91 87500 04411`), Email (`info@imedita.com`), and Click-to-Call links immediately empower users even before production CRM keys are provisioned.

---

## 3. Code Quality & Build Results

- `npx oxlint` across all modified voucher & navigation files: **0 warnings, 0 errors** (8 files, 104 rules).
- `npm run build`: Vite `v8.3.5` built **2,299 modules** cleanly with code-split per-voucher chunks (`~12–21 kB` raw / `~3–6 kB` gzip per voucher page).
