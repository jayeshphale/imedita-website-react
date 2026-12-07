# Blog Design System Analysis & Component Architecture

**Project:** `D:\IMEDITA_WEBSITE_REACT`  
**Audit Date:** December 7, 2026  
**Visual Design References:** Homepage (`/`), Cisco CCNA Course Detail Page (`/courses/ccna-training/`), Enhanced AWS Cost Guide (`/blog/aws-certification-cost/`)

---

## 1. Visual Design System & Token Audit

Inspecting `src/styles/design-tokens.css`, `src/pages/AWSCertificationCostBlog.jsx`, `src/components/blog-aws/AWSHero.module.css`, and `src/components/navigation/CourseStickyNav.module.css` established the exact brand system used across I-Medita:

| Token / Pattern | Value / Implementation | Usage Across Redesigned Blog System |
| :--- | :--- | :--- |
| **Hero Surface** | `#061733` -> `#09234d` -> `#030e21` with radial cyan/cobalt glows (`rgba(14, 165, 233, 0.22)`) & dotted grid overlay | Replicated 1:1 in `BlogArticleHero.tsx` + `BlogPost.module.css` (`.heroSection`, `.heroGridPattern`) |
| **Primary Cobalt** | `#0c6bf5` (`linear-gradient(135deg, #0c6bf5 0%, #0284c7 100%)`) | Primary hero CTA button, active category filter pills, links, TOC left borders, Q&A lead accent bars |
| **Emerald Verification** | `#059669` / `#ecfdf5` / `#6ee7b7` | `2026 Official Vendor Update` callouts & hero verified badges |
| **Neutral Text Hierarchy** | `#0f172a` (headings/strong), `#1e293b` (body prose), `#334155` (paragraphs), `#475569` (captions/excerpts), `#e2e8f0` (borders) | Crisp editorial hierarchy matching light-mode course detail pages |
| **Typography** | `'Plus Jakarta Sans', system-ui, sans-serif` (body/headings) + `'JetBrains Mono', monospace` (code blocks) | Responsive `clamp()` heading scale (`h1` `1.65rem–2.55rem`, `h2` `1.32rem–1.72rem`, `h3` `1.08rem–1.28rem`) |
| **Container Grid** | `max-width: 1240px`; desktop split `270px` sticky left TOC + `minmax(0, 1fr)` prose column collapsing to `1fr` at `<=1024px` | Mobile collapsible TOC above main prose; `0px` horizontal overflow across `320px–1920px` |

---

## 2. Reused vs. Extended vs. Newly Engineered Components

### Reused Common Components (`src/components/blog-common/` & Site Layout)
- `BlogBreadcrumbs.jsx` — Preserved `BreadcrumbList` microdata + light-on-dark overrides inside dark navy split hero.
- `CourseStickyNav.jsx` — Reused sub-header jump bar (`Summary`, `Guide`/`Questions`, `Key Topics`, `Courses`, `FAQs`, `More Guides`) with responsive horizontal overflow scrolling.
- `TableOfContents.jsx` — Desktop sticky navigation + `<=1024px` collapsible accordion drawer with `IntersectionObserver` scroll-spy highlighting.
- `FAQAccordion.jsx` — Interactive accessible Q&A accordion paired 1:1 with `FAQPage` JSON-LD only when authentic FAQ items exist in the article.
- `ShareButtons.jsx` — LinkedIn, X/Twitter, WhatsApp, and copy-link utility in sticky sidebar.
- `AuthorBio.jsx` — Fixed exaggerated `"25,000+ Engineers Trained"` claim to `"10,000+ Engineers Trained"` and parameterized review badge tags (`reviewer.tag1`, `reviewer.tag2`) so cybersecurity/networking posts don't display hardcoded `"AWS Production Architecture"`.
- `RelatedArticles.jsx` — Parameterized (`items`, `eyebrow`, `heading`, `subtext`) and replaced previously broken external `/blog/cisco-ccna-200-301-syllabus-changes/` and `/blog/network-engineer-salary-in-india/` URLs with active internal `<Link>` targets.
- `DemoRequestSection.jsx` — Standard I-Medita lead capture / demo consultation block anchored at `#enquiry-form-section`.

### Newly Created Modular System (`src/components/blog-system/`, `src/types/blog.ts`, `src/pages/`)
- `BlogPostTemplate.tsx` — Master adaptive blog template managing dynamic SEO head metadata (`title`, `description`, `og:*`, `twitter:*`, deduplicated canonical via `upsertCanonical`), safe `BlogPosting` + `BreadcrumbList` (+ conditional `FAQPage`) JSON-LD via `safeJsonLd`, Quick-Answer summary box, Official Vendor Update box, contextual course cards, and internal cross-links.
- `BlogArticleHero.tsx` — Navy split hero displaying breadcrumbs, article archetype badge, read time, word/question count, genuine WordPress API `dateModified`, `<h1>` (remediating `#15 top-ccnp-interview-questions-guide` where WP lacked `<h1>`), author attribution card, featured CloudFront/S3 image frame, and up to 3 article-grounded highlights.
- `BlogBlockRenderer.tsx` — Lossless typed AST block renderer supporting headings (`h2`–`h4` with stable anchor IDs), paragraphs, nested ordered/unordered lists (preserving `<ol start={N}>`), responsive scroll-safe comparison tables (`.tableResponsiveWrap`), figures/images, `<pre><code>` blocks, blockquotes, and iframes.
- `BlogRichText.tsx` — Renders cleaned inline markup (`<a>`, `<strong>`, `<em>`, `<code>`, `<br />`) while intercepting internal `imedita.com` course/blog/core page URLs via React Router `navigate()` for seamless SPA navigation without losing SEO `href` attributes.
- `BlogIndexPage.tsx` (`/blog/`) — Filterable, searchable editorial knowledge hub organizing all 41 articles across 5 categories.
- `BlogPostPage.tsx` (`/blog/:blogSlug/`) — Lazy chunk resolver (`loadBlogArticle`) with clean `<BlogNotFound>` (`noindex, nofollow` + helpful navigation) instead of blindly redirecting invalid blog slugs to `/`.

---

## 3. Adaptive Layout Treatment by Content Type

| Archetype | Count | Key Tailored UX & SEO Enhancements |
| :--- | :---: | :--- |
| **`cost-guide`** | 5 | Preserves `/blog/aws-certification-cost/` interactive calculators/tables + full catalog reference; adds verified 2026 vendor pricing/retirement banners (`palo-alto-certification-cost`, `f5-certification-cost`, `fortinet-certification-cost`, `cisco-certification-cost`) + responsive table horizontal-scroll containers. |
| **`tech-guide`** | 5 | Clean step-by-step instructional formatting, screenshot/figure galleries resolving WP `data-lzl-src` images, scannable TOC anchors, and direct links to official Cisco portals and CCNA/CCNP/CCIE lab tracks. |
| **`interview-qa`** | 25 | Interactive keyword filter bar (``.qaToolbar``) for instant topic filtering (`BGP`, `NAT`, `OSPF`, `Firewall`) while keeping **100% of questions and full answers rendered in initial DOM** for search engines & AI answer engines; highlighted `.questionLeadCard` containers & preserved `<ol start={N}>` numbering. |
| **`resume-sample`** | 2 | Preserved WordPress CTA download buttons (`.wpCtaStrip` e.g. `.rar` template archive) alongside ATS skill blocks, summary tables, and high-readability resume showcase sections. |
| **`listicle-tool`** | 4 | Ranked comparison blocks, clear `h2`/`h3` landmark structure, key highlights panel, and career/course cross-linking across simulation tools, cybersecurity certifications, networking courses, and India hiring companies. |
