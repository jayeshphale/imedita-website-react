import React, { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Download,
  HelpCircle,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
  Zap
} from 'lucide-react';
import { BlogArticleData } from '../../types/blog';
import { CourseStickyNav } from '../navigation/CourseStickyNav';
import { TableOfContents } from '../blog-common/TableOfContents';
import { FAQAccordion } from '../blog-common/FAQAccordion';
import { AuthorBio } from '../blog-common/AuthorBio';
import { RelatedArticles } from '../blog-common/RelatedArticles';
import { ShareButtons } from '../blog-common/ShareButtons';
import { ReadingProgressBar } from '../blog-common/ReadingProgressBar';
import { DemoRequestSection } from '../demo/DemoRequestSection';
import { CampusLife } from '../campus/CampusLife';
import { AuthorizedPartnersSection } from '../partners/AuthorizedPartnersSection';
import { LogoMarquee } from '../marquee/LogoMarquee';
import { BlogArticleHero } from './BlogArticleHero';
import { BlogBlockRenderer } from './BlogBlockRenderer';
import {
  buildBreadcrumbListSchema,
  safeJsonLd,
  upsertCanonical,
  upsertMeta
} from '../../utils/seoHelpers';
import styles from './BlogPost.module.css';

interface OutletContextShape {
  openEnquiryModal?: (source?: string) => void;
  handleOpenDemo?: (source?: string) => void;
}

interface BlogPostTemplateProps {
  article: BlogArticleData;
  relatedPosts: BlogArticleData[] | Array<{
    slug: string;
    title: string;
    category: string;
    readTime: string;
    excerpt: string;
  }>;
}

export function BlogPostTemplate({ article, relatedPosts }: BlogPostTemplateProps) {
  const outletCtx = (useOutletContext() as OutletContextShape) || {};
  const openDemo = () => {
    if (typeof outletCtx?.handleOpenDemo === 'function') {
      outletCtx.handleOpenDemo(article.title);
    } else if (typeof outletCtx?.openEnquiryModal === 'function') {
      outletCtx.openEnquiryModal(article.title);
    } else {
      const formEl = document.getElementById('enquiry-form-section');
      formEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [qaQuery, setQaQuery] = useState('');
  const [activeId, setActiveId] = useState(article.toc[0]?.id || 'quick-answer');

  // Dynamic Document Metadata & JSON-LD Injection with clean unmount cleanup
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const prevTitle = document.title;
    const canonicalUrl = upsertCanonical(article.url);

    document.title = article.title;
    upsertMeta('name', 'description', article.metaDescription);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', 'article');
    upsertMeta('property', 'og:title', article.title);
    upsertMeta('property', 'og:description', article.metaDescription);
    upsertMeta('property', 'og:url', canonicalUrl);
    if (article.heroImage?.src) {
      upsertMeta('property', 'og:image', article.heroImage.src);
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', article.title);
    upsertMeta('name', 'twitter:description', article.metaDescription);

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.h1,
        name: article.title,
        description: article.metaDescription,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        },
        url: canonicalUrl,
        wordCount: article.wordCount,
        ...(article.datePublished ? { datePublished: article.datePublished } : {}),
        ...(article.dateModified ? { dateModified: article.dateModified } : {}),
        ...(article.heroImage?.src ? { image: [article.heroImage.src] } : {}),
        author: {
          '@type': 'Person',
          name: article.author.name,
          jobTitle: article.author.title,
          ...(article.author.profileUrl
            ? { url: `https://www.imedita.com${article.author.profileUrl}` }
            : {})
        },
        publisher: {
          '@type': 'Organization',
          name: 'I-Medita Learning Solutions',
          url: 'https://www.imedita.com/'
        }
      },
      buildBreadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog/' },
        { name: article.category, url: `/blog/?category=${article.categorySlug}` },
        { name: article.h1, url: article.url }
      ])
    ];

    if (article.faqs && article.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      });
    }

    const scriptId = 'blog-article-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = safeJsonLd(schemas);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, [article]);

  // IntersectionObserver scroll-spy for TOC active highlighting
  useEffect(() => {
    const ids = article.toc.map((t) => t.id);
    if (!ids.length || typeof IntersectionObserver === 'undefined') return undefined;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const ent of entries) {
          if (ent.isIntersecting) {
            setActiveId(ent.target.id);
          }
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [article.toc]);

  const stickyNavItems = useMemo(() => {
    const items = [
      { id: 'quick-answer', label: 'Summary', icon: Zap },
      { id: 'article-content', label: article.articleType === 'interview-qa' ? 'Questions' : 'Guide', icon: BookOpen }
    ];
    if (article.toc.length > 1) {
      items.push({ id: article.toc[1].id, label: 'Key Topics', icon: Layers });
    }
    if (article.relatedCourses.length > 0) {
      items.push({ id: 'recommended-courses', label: 'Courses', icon: Compass });
    }
    if (article.faqs.length > 0) {
      items.push({ id: 'faqs', label: 'FAQs', icon: HelpCircle });
    }
    items.push({ id: 'related-resources', label: 'More Guides', icon: Award });
    return items;
  }, [article]);

  const tocItemsForSidebar = useMemo(() => {
    const list = [
      { id: 'quick-answer', title: 'Quick Overview' },
      ...article.toc.filter((t) => t.level === 2 || !t.level).slice(0, 14)
    ];
    if (article.faqs.length > 0) {
      list.push({ id: 'faqs', title: 'Frequently Asked Questions' });
    }
    list.push({ id: 'recommended-courses', title: 'Related Certification Tracks' });
    return list;
  }, [article]);

  const relatedArticleCards = useMemo(
    () =>
      relatedPosts.map((post) => ({
        id: post.slug,
        isInternal: true,
        url: `/blog/${post.slug}/`,
        category: post.category,
        title: post.title,
        desc: post.excerpt,
        readTime: post.readTime,
        badge: 'I-Medita Guide'
      })),
    [relatedPosts]
  );

  const canonicalFullUrl = `https://www.imedita.com${article.url}`;

  return (
    <div className={styles.pageWrapper}>
      <ReadingProgressBar />
      <BlogArticleHero article={article} onOpenDemo={openDemo} />

      <CourseStickyNav
        items={stickyNavItems}
        courseTitle={article.category}
        onOpenDemo={openDemo}
      />

      <div className={styles.mainShell}>
        {/* Mobile Collapsible Table of Contents */}
        <div className={styles.mobileTocBar}>
          <TableOfContents items={tocItemsForSidebar} activeId={activeId} />
        </div>

        <div className={styles.layoutGrid}>
          {/* Desktop Sticky Sidebar */}
          <aside className={styles.sidebarColumn} aria-label="Article navigation and actions">
            <TableOfContents items={tocItemsForSidebar} activeId={activeId} />

            <ShareButtons title={article.h1} url={canonicalFullUrl} />

            <div className={styles.sidebarCtaBox}>
              <div className={styles.sidebarCtaEyebrow}>CCIE MENTORSHIP</div>
              <h3 className={styles.sidebarCtaTitle}>Build Real Lab &amp; Production Skills</h3>
              <p className={styles.sidebarCtaDesc}>
                Train on 24/7 physical Cisco, Palo Alto, Fortinet, F5 &amp; AWS infrastructure racks with 100% placement focus.
              </p>
              <button type="button" onClick={openDemo} className={styles.sidebarCtaBtn}>
                <Sparkles size={15} aria-hidden="true" />
                <span>Book Free Demo Session</span>
              </button>
            </div>
          </aside>

          {/* Primary Article Reading Surface */}
          <article className={styles.contentColumn}>
            {/* AEO Quick Answer Card */}
            <section id="quick-answer" className={styles.quickAnswerCard}>
              <div className={styles.quickAnswerHeader}>
                <ListChecks size={16} aria-hidden="true" />
                <span>Quick Answer &amp; Article Summary</span>
              </div>
              <p className={styles.quickAnswerText}>{article.quickAnswer}</p>
            </section>

            {/* Optional 2026 Official Vendor Fee / Retirement Update Banner */}
            {article.vendorUpdateNote && (
              <aside className={styles.vendorUpdateBox} aria-label="2026 official vendor update">
                <div className={styles.vendorUpdateBadge}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>{article.vendorUpdateNote.badge}</span>
                </div>
                <h2 className={styles.vendorUpdateTitle}>{article.vendorUpdateNote.title}</h2>
                <p className={styles.vendorUpdateSummary}>{article.vendorUpdateNote.summary}</p>
                <div className={styles.vendorUpdateFooter}>
                  <span>Verified: {article.vendorUpdateNote.verifiedDate}</span>
                  <a
                    href={article.vendorUpdateNote.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.vendorUpdateLink}
                  >
                    Source: {article.vendorUpdateNote.officialSourceLabel} →
                  </a>
                </div>
              </aside>
            )}

            {/* Interview Q&A Quick Search Toolbar (All Q&As remain in DOM for SEO & AEO!) */}
            {article.articleType === 'interview-qa' && (
              <div className={styles.qaToolbar}>
                <div className={styles.qaSearchWrap}>
                  <Search size={16} className={styles.qaSearchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    value={qaQuery}
                    onChange={(e) => setQaQuery(e.target.value)}
                    placeholder="Filter interview questions by keyword (e.g., BGP, NAT, VLAN, firewall)..."
                    aria-label="Filter interview questions by keyword"
                    className={styles.qaSearchInput}
                  />
                  {qaQuery && (
                    <button
                      type="button"
                      onClick={() => setQaQuery('')}
                      className={styles.qaClearBtn}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <span className={styles.qaStatsBadge}>
                  {article.questionCount ? `${article.questionCount}+ Q&As` : 'Complete Q&A Guide'}
                </span>
              </div>
            )}

            {/* Main Structured WordPress Content (100% Preserved) */}
            <section id="article-content" aria-label="Full article content">
              <BlogBlockRenderer
                blocks={article.blocks}
                articleType={article.articleType}
                filterQuery={qaQuery}
              />
            </section>

            {/* Preserved WP Download / Resource CTA Buttons (e.g., Resume Template RAR/PDF) */}
            {article.ctaButtons && article.ctaButtons.length > 0 && (
              <div className={styles.wpCtaStrip}>
                {article.ctaButtons.map((btn, idx) => (
                  <a
                    key={idx}
                    href={btn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.wpCtaBtn}
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>{btn.text}</span>
                  </a>
                ))}
              </div>
            )}

            {/* Contextual Related Certification Tracks */}
            {article.relatedCourses.length > 0 && (
              <section id="recommended-courses" className={styles.relatedCoursesBox}>
                <h2 className={styles.relatedCoursesTitle}>
                  Recommended Certification &amp; Lab Programs
                </h2>
                <p className={styles.relatedCoursesSub}>
                  Master these concepts hands-on with physical Cisco, Palo Alto, Fortinet, F5 &amp; AWS topologies at I-Medita.
                </p>
                <div className={styles.relatedCoursesGrid}>
                  {article.relatedCourses.map((course) => (
                    <Link key={course.url} to={course.url} className={styles.relatedCourseCard}>
                      <div>
                        <span className={styles.relatedCourseBadge}>{course.badge}</span>
                        <h3 className={styles.relatedCourseHeading} style={{ marginTop: '0.5rem' }}>
                          {course.title}
                        </h3>
                        <p className={styles.relatedCourseDesc} style={{ marginTop: '0.35rem' }}>
                          {course.desc}
                        </p>
                      </div>
                      <span className={styles.relatedCourseLink}>
                        Explore Syllabus <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
                {(article.categoryLink || article.voucherLink) && (
                  <div className={styles.wpCtaStrip} style={{ marginTop: '1.15rem', marginBottom: 0 }}>
                    {article.categoryLink && (
                      <Link to={article.categoryLink.url} className={styles.relatedCourseCard} style={{ flex: '1 1 240px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.86rem', color: '#0f172a' }}>
                          {article.categoryLink.title}
                        </span>
                        <span className={styles.relatedCourseLink}>
                          View Category <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    )}
                    {article.voucherLink && (
                      <Link to={article.voucherLink.url} className={styles.relatedCourseCard} style={{ flex: '1 1 240px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.86rem', color: '#0f172a' }}>
                          {article.voucherLink.title}
                        </span>
                        <span className={styles.relatedCourseLink}>
                          Check Exam Vouchers <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Interactive FAQ Section (rendered cleanly alongside matching FAQPage schema) */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="faqs" style={{ marginTop: '2.5rem' }}>
                <FAQAccordion items={article.faqs} />
              </section>
            )}

            {/* Verified Editorial Author & Reviewer Bio */}
            <AuthorBio author={article.author} reviewer={article.reviewer} />

            {/* Related Internal Blog Articles */}
            {relatedArticleCards.length > 0 && (
              <RelatedArticles
                items={relatedArticleCards}
                eyebrow="CONTINUE READING"
                heading="Related I-Medita Engineering Guides"
                subtext="Explore deeply technical guides, cost breakdowns, and interview prep written by I-Medita CCIE & cloud mentors."
              />
            )}
          </article>
        </div>
      </div>

      {/* Campus & Lab Facilities, Placement Alliances & Enterprise Recognition */}
      <CampusLife surface="muted" />
      <AuthorizedPartnersSection surface="white" />
      <LogoMarquee surface="muted" />

      {/* Conversion Lead Capture Form Section matching I-Medita Course Pages */}
      <div id="enquiry-form-section">
        <DemoRequestSection />
      </div>
    </div>
  );
}
