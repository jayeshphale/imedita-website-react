# Course Hero Section — Responsive Layout Verification Report (All 23 Courses)

## Summary

Updated the shared global hero stylesheet ([CCNACoursePage.module.css](file:///D:/IMEDITA_WEBSITE_REACT/src/pages/CCNACoursePage.module.css)), which controls the hero section across both [CCNACoursePage.jsx](file:///D:/IMEDITA_WEBSITE_REACT/src/pages/CCNACoursePage.jsx) (`/courses/ccna-training/`) and [CourseDetailTemplate.tsx](file:///D:/IMEDITA_WEBSITE_REACT/src/components/courses/CourseDetailTemplate.tsx) (all remaining 22 course routes).

### Exact Breakpoint Behaviour Implemented

- **Desktop & Laptop (`>= 1025px`)**: Side-by-side 2-column grid (`grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.88fr)`), left content + right enquiry form aligned horizontally.
- **Tablet (`768px` – `1024px`)**: **Enquiry form remains side-by-side on the right** (`grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr)`), with refined heading scaling (`clamp(1.6rem, 3.05vw, 2.4rem)`), wrapped metric labels (`overflow-wrap: break-word`), balanced gaps, compact internal form padding, and wrapping CTA label (`white-space: normal`).
- **Mobile (`<= 767px`)**: Clean single-column vertical stack (`grid-template-columns: minmax(0, 1fr)`), rendering the course heading, description, highlight cards, and urgency notice first, followed by the centered enquiry form (`max-width: 480px`) below.

---

## Automated Cross-Viewport & Cross-Route Test Matrix (`qa_hero_responsive_9vp.json`)

Tested all **23 live course detail routes** against the production Vite build across all **9 requested viewports** (`23 × 9 = 207` live browser layout checks):

| Viewport Width | Device Tier | Expected Hero Layout | Routes Tested | Checks Passed | Overflow / Overlap / Clipping |
| :---: | :--- | :--- | :---: | :---: | :---: |
| `1440px` | Desktop | Side-by-side (2 columns) | 23 / 23 | 23 / 23 | 0 |
| `1280px` | Laptop | Side-by-side (2 columns) | 23 / 23 | 23 / 23 | 0 |
| `1024px` | Tablet Landscape | Side-by-side (2 columns) | 23 / 23 | 23 / 23 | 0 |
| `820px` | Tablet Portrait | Side-by-side (2 columns) | 23 / 23 | 23 / 23 | 0 |
| `768px` | Min Tablet Width | Side-by-side (2 columns) | 23 / 23 | 23 / 23 | 0 |
| `767px` | Mobile Breakpoint | Vertical Stack (Form Below) | 23 / 23 | 23 / 23 | 0 |
| `390px` | Standard Mobile | Vertical Stack (Form Below) | 23 / 23 | 23 / 23 | 0 |
| `375px` | Small Mobile | Vertical Stack (Form Below) | 23 / 23 | 23 / 23 | 0 |
| `320px` | Narrow Mobile | Vertical Stack (Form Below) | 23 / 23 | 23 / 23 | 0 |
| **Total** | **All Viewports** | **Desktop/Tablet 2-Col · Mobile Stack** | **23 / 23** | **207 / 207** | **0 Issues** |

---

## Screenshot Captures Verified

- Captured representative viewport proofs in `scratch/hero_responsive_shots/` (`ccna-training`, `palo-alto-firewall-training`, `job-guaranteed-training-for-network-engineers`) at `1440px`, `1024px`, `820px`, `768px`, `767px`, `390px`, and `320px`.
- Visually confirmed clean side-by-side 2-column rendering at `1440px`, `820px`, and `768px`, exact switch to vertical stack at `767px`, and zero clipping/overflow down to `320px`.
