# I-Medita React Website & Live Batch Integration — Central Documentation Hub

**Version:** 1.0  
**Last Reviewed:** December 21, 2026  
**Live Website:** https://imedita-website-react.vercel.app/  
**Local Project Directory:** `D:\IMEDITA_WEBSITE_REACT`  
**GitHub Repository:** https://github.com/jayeshphale/imedita-website-react.git

---

## Which Document Should You Read First?

### For Non-Technical Staff (Admissions, Marketing, Operations Coordinators)
1. **Start Here:** [`I-Medita_Website_Quick_Reference.pdf`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Quick_Reference.pdf) *(10-minute plain-English summary, batch publishing rules & quick troubleshooting)*
2. **Deep Dive (Non-Technical Architecture):** [`I-Medita_Website_Architecture_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Architecture_Guide.docx)
3. **Troubleshooting Issues:** [`I-Medita_Website_Troubleshooting_Manual.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Troubleshooting_Manual.docx)

### For Technical Administrators & Team Leads
1. **Live Google Sheets Batch Sync:** [`I-Medita_Live_Batch_Integration_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Live_Batch_Integration_Guide.docx)
2. **Deployment, Env Vars & Rollback:** [`I-Medita_Deployment_and_Rollback_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Deployment_and_Rollback_Guide.docx)
3. **Visual Architecture Summary:** [`I-Medita_Website_Technical_Architecture.pdf`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Technical_Architecture.pdf)

### For React / TypeScript Developers
1. **Developer Maintenance & QA Manual:** [`I-Medita_React_Project_Maintenance_Manual.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_React_Project_Maintenance_Manual.docx)
2. **Technical Architecture PDF:** [`I-Medita_Website_Technical_Architecture.pdf`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Technical_Architecture.pdf)
3. **Markdown Source Reference Library:** See folder map below.

---

## Required Deliverable Files (`docs/handbook/`)

| Deliverable File | Format | Audience | Covered Topics |
|---|---|---|---|
| [`I-Medita_Website_Documentation_README.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Documentation_README.md) | Markdown | All | Central index, reading paths, folder map |
| [`I-Medita_Website_Architecture_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Architecture_Guide.docx) | Word (`.docx`) | Beginners + Devs | Beginner architecture glossary, full project structure table, routing & 161-route map |
| [`I-Medita_React_Project_Maintenance_Manual.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_React_Project_Maintenance_Manual.docx) | Word (`.docx`) | Developers | Local dev setup, verified npm scripts, CSS/component rules, QA testing matrix, safe change management |
| [`I-Medita_Live_Batch_Integration_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Live_Batch_Integration_Guide.docx) | Word (`.docx`) | Ops + Devs | `batchFeedService.ts`, `BatchSchedule.tsx`, `BatchesSection.jsx`, `CourseDetailTemplate.tsx`, `CCNACoursePage.jsx`, 23-column CSV schema, CSP |
| [`I-Medita_Website_Troubleshooting_Manual.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Troubleshooting_Manual.docx) | Word (`.docx`) | Staff + Admins + Devs | Step-by-step troubleshooting handbook + Common Error Resolution Dictionary + role escalation |
| [`I-Medita_Deployment_and_Rollback_Guide.docx`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Deployment_and_Rollback_Guide.docx) | Word (`.docx`) | Admins + Devs | Git flow, Vercel preview/prod, Rollback, `.env` / `VITE_BATCH_FEED_URL` / CRM secrets & CSP |
| [`I-Medita_Website_Quick_Reference.pdf`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Quick_Reference.pdf) | PDF | Non-Technical Staff | Visual quick reference, batch statuses, Google Sheets rules, live screenshots, 1-page checks |
| [`I-Medita_Website_Technical_Architecture.pdf`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/I-Medita_Website_Technical_Architecture.pdf) | PDF | Engineers + Leads | High-DPI architecture diagrams, data pipeline, routing architecture, security/CSP, QA matrix |

---

## Organized Markdown Reference Library (`docs/handbook/`)

- `architecture/`
  - [`01-website-architecture-for-beginners.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/architecture/01-website-architecture-for-beginners.md)
  - [`02-project-structure-reference.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/architecture/02-project-structure-reference.md)
  - [`03-routing-and-page-management.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/architecture/03-routing-and-page-management.md)
- `batch-integration/`
  - [`04-live-batch-integration-guide.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/batch-integration/04-live-batch-integration-guide.md)
- `troubleshooting/`
  - [`05-non-technical-troubleshooting-manual.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/troubleshooting/05-non-technical-troubleshooting-manual.md)
  - [`10-common-error-resolution-dictionary.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/troubleshooting/10-common-error-resolution-dictionary.md)
- `user-guides/`
  - [`06-developer-maintenance-guide.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/user-guides/06-developer-maintenance-guide.md)
  - [`11-safe-change-management.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/user-guides/11-safe-change-management.md)
- `deployment/`
  - [`07-deployment-and-rollback-guide.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/deployment/07-deployment-and-rollback-guide.md)
  - [`08-environment-variables-and-security.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/deployment/08-environment-variables-and-security.md)
- `testing/`
  - [`09-testing-and-qa-guide.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/testing/09-testing-and-qa-guide.md)
- Validation & Visual Assets:
  - [`accuracy-verification-report.md`](file:///d:/IMEDITA_WEBSITE_REACT/docs/handbook/accuracy-verification-report.md)
  - `assets/diagrams/` (`01-system-architecture.png` .. `05-troubleshooting-tree.png`)
  - `assets/screenshots/` (`01-homepage-hero.png` .. `07-batches-error-retry.png`)

