# I-Medita Global Editorial Blog Design System

**Date:** 2026-12-11  
**Visual Alignment Reference:** I-Medita Homepage (`/`), Global CCNA Course Detail Page (`/courses/ccna-training/`), and Enhanced Flagship Guide (`/blog/aws-certification-cost/`).

---

## 1. Visual Design Tokens (Inherited from Global Theme)

| Token Category | Token / Value | Usage |
|---|---|---|
| **Navy Hero Surface** | `#061733` -> `#09234d` -> `#030e21` with radial cobalt/cyan accents & 26px grid pattern | Dark editorial split hero on `BlogArticleHero.tsx`, `BlogIndexPage.tsx`, and `AWSHero.jsx` |
| **Primary Cobalt** | `#0c6bf5` (`linear-gradient(135deg, #0c6bf5 0%, #0284c7 100%)`) | Reading progress bar gradient start, hero CTAs, active TOC markers, focus rings, link accents |
| **Emerald Verification** | `#059669` / `#ecfdf5` / `#6ee7b7` | `2026 Official Vendor Update` notices & hero update pills |
| **Neutral Ink Hierarchy** | `#0f172a` (Headings), `#1e293b` (Prose), `#334155` (Body), `#475569` (Excerpts), `#e2e8f0` (Card borders) | High-contrast readable technical publication look |
| **Typography** | `'Plus Jakarta Sans', system-ui, sans-serif` & `'JetBrains Mono', monospace` | Fluid `clamp()` scale: H1 `1.65rem–2.55rem`, H2 `1.32rem–1.72rem`, H3 `1.08rem–1.28rem`, prose `1rem` / line-height `1.75` |

---

## 2. Reusable Component Architecture

| Component | Path | Responsibility |
|---|---|---|
| **`ReadingProgressBar`** | `src/components/blog-common/ReadingProgressBar.tsx` | GPU-composited (`transform: scaleX`) top viewport scroll bar; respects `prefers-reduced-motion: reduce`. |
| **`BlogPostTemplate`** | `src/components/blog-system/BlogPostTemplate.tsx` | Unified master page wrapper injecting SEO metadata, JSON-LD, sticky sub-nav, quick answer, vendor updates, prose, course/category/voucher cross-links, FAQs, `AuthorBio`, and `DemoRequestSection`. |
| **`BlogArticleHero`** | `src/components/blog-system/BlogArticleHero.tsx` | Split hero showing breadcrumbs, content archetype pill, reading time, word/question count, single `<h1>`, published & modified timestamps, author chip, and highlights. |
| **`BlogBlockRenderer`** | `src/components/blog-system/BlogBlockRenderer.tsx` | Renders typed AST blocks (`heading`, `paragraph`, nested `list`, horizontally scrollable `table`, `image`, `code`, `blockquote`, `embed`) with Q&A live search dim highlighting. |
| **`BlogRichText`** | `src/components/blog-system/BlogRichText.tsx` | Safely parses inline formatting & intercepts internal `imedita.com` routes (`/courses/`, `/course-category/`, `/blog/`, `/voucher/`, `/vouchers/`, `/trainers/`) via React Router. |
| **`TableOfContents`** | `src/components/blog-common/TableOfContents.jsx` | Sticky `270px` desktop sidebar + `<=1024px` collapsible drawer synced via `IntersectionObserver`. |
| **`AuthorBio`** | `src/components/blog-common/AuthorBio.jsx` | Dual Author + Reviewer expertise cards linking directly to verified `/trainers/<id>/` profile pages. |
| **`RelatedArticles`** | `src/components/blog-common/RelatedArticles.jsx` | Contextual cards dynamically displaying `Read Article ->`, `View Voucher ->`, or `View Curriculum ->`. |
| **`BlogPostPage` / `BlogIndexPage`** | `src/pages/BlogPostPage.tsx`, `src/pages/BlogIndexPage.tsx` | Dynamic chunk loader, searchable 5-category hub, and explicit `noindex, nofollow` 404 fallback UI. |

---

## 3. Responsive Breakpoints & Motion Standards

- **Desktop (`>=1025px`):** `1240px` container splitting `270px` sticky sidebar and main prose column (`minmax(0, 1fr)`); split hero grid (`1.15fr / 0.85fr`).
- **Tablet (`768px–1024px`):** Collapsible mobile TOC drawer above article prose; `CourseStickyNav` horizontal scroll strip.
- **Mobile (`<=767px` down to `320px`):** Single-column stacked hero, responsive `.tableResponsiveWrap` tables preventing horizontal page overflow, touch-friendly filter pills.
- **Reduced Motion Compliance:** `ReadingProgressBar.module.css`, `RevealOnScroll`, and `CourseStickyNav` honor `@media (prefers-reduced-motion: reduce)`.
