# I-Medita Voucher Pages — AEO & GEO Optimization Report

**Date:** 2026-12-11  
**Target Discovery Engines:** Google AI Overviews, Google Search SGE / Featured Snippets, ChatGPT Search, Perplexity, and Gemini.

---

## 1. Answer Engine Optimization (AEO) Patterns Implemented

Every voucher page in `src/components/voucher-system/VoucherPostTemplate.tsx` structures key buyer questions into deterministic, machine-extractable blocks:

1. **Answer-First Executive Summary (`quickAnswer` Banner):** Immediately above Section 2, a crisp 1-sentence factual definition summarizes what the voucher is, its exam code (where applicable), the certifying vendor, and email delivery method—optimized for direct extraction by answer engines.
2. **Structured Key Specifications (`#voucher-overview`):** Scannable label-value cards (`Certification`, `Exam Code`, `Certifying Body`, `Voucher Validity`, `Exam Delivery`, `Duration` where extracted) replace buried unstructured WordPress paragraphs.
3. **Step-by-Step Redemption Sequence (`#how-to-redeem`):** Numbered 4-step workflow (`01` Quote -> `02` Code Delivery -> `03` Portal Sign-in -> `04` Checkout Redemption) written specifically per certifying vendor (Pearson VUE for Cisco/CompTIA/AWS; EC-Council Aspen/ECC Exam Portal for EC-Council).
4. **In-Page Jump Navigation (`TableOfContents` + `CourseStickyNav`):** Clean heading hierarchy (`H1` -> `H2` -> `H3`) with stable kebab-case IDs enables deep passage citations.
5. **Authentic FAQ Accordions (`#faqs`):** All **29** category and individual exam pages preserve the original 4–5 Elementor Q&As visibly in `<FAQAccordion />` without bloated keyword-stuffed filler.

---

## 2. Generative Engine Optimization (GEO) & Entity Clarity

1. **Unambiguous Entity & Brand Attribution:** Every page's JSON-LD binds content to `Organization` (**I-Medita Learning Solutions**, `https://www.imedita.com/`, `+91-8750004411`, `info@imedita.com`), distinguishing vendor trademarks (**Cisco**, **CompTIA**, **EC-Council**, **AWS**) cleanly from I-Medita as the training and voucher-assistance desk.
2. **Factual Guardrails Against AI Hallucination / Policy Violations:**
   - **Conditional `Product` / `Offer` Schema:** `VoucherPostTemplate.tsx` lines 126–152 enforce `if (voucher.kind === 'exam-voucher' && voucher.hasVerifiedPrice && numericInrMatch)` before emitting `Product` + `Offer` JSON-LD. Because none of the 29 pages carry a fixed non-fluctuating INR checkout price, **zero** pages emit deceptive `price: "0"` or unverified prices.
   - **Matching `FAQPage` Schema:** Only emitted when `voucher.faqs.length > 0` and matched 1:1 with visible DOM questions/answers.
   - **No Fabricated Ratings/Reviews/Authorizations:** Zero fake `AggregateRating`, zero invented star scores, and zero unverified "Platinum Partner" badge strings were invented.
   - **Safe JSON-LD Serialization:** All script injections serialize via `safeJsonLd()` inside `VoucherPostTemplate.tsx`, escaping `<`, `>`, `&` cleanly.

---

## 3. Future GEO Improvement Opportunities (Next Iteration)

1. **SSR/SSG Migration:** Because current Vite preview hydrates metadata & JSON-LD client-side, completing the `vite-ssg` / Vercel SSR rollout (`seo-audit-2026/SSR_SSG_AND_404_ARCHITECTURE_PLAN.md`) is essential so Perplexity/ChatGPT search crawlers that do not execute full JS bundles still parse `FAQPage`, `BreadcrumbList`, `quickAnswer`, and comparison tables in raw HTML.
2. **Verified INR Voucher Rate Feed (Optional Owner Input):** Once I-Medita leadership supplies fixed seasonal INR voucher prices per exam code, flipping `hasVerifiedPrice: true` and populating `listedPrice` automatically unlocks compliant `Product` + `Offer` (`priceCurrency: "INR"`) structured data.
