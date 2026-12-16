import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Clock, Search } from 'lucide-react';
import { BLOG_MANIFEST } from '../data/blogs/manifest';
import { BlogBreadcrumbs } from '../components/blog-common/BlogBreadcrumbs';
import { CampusLife } from '../components/campus/CampusLife';
import { AuthorizedPartnersSection } from '../components/partners/AuthorizedPartnersSection';
import { LogoMarquee } from '../components/marquee/LogoMarquee';
import { DemoRequestSection } from '../components/demo/DemoRequestSection';
import {
  buildBreadcrumbListSchema,
  safeJsonLd,
  upsertCanonical,
  upsertMeta
} from '../utils/seoHelpers';
import styles from '../components/blog-system/BlogPost.module.css';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Guides (41)' },
  { id: 'cost-guide', label: 'Certification Costs (5)' },
  { id: 'tech-guide', label: 'Certification & Lab Guides (5)' },
  { id: 'interview-qa', label: 'Interview Questions (25)' },
  { id: 'resume-sample', label: 'Resume Samples (2)' },
  { id: 'listicle-tool', label: 'Career & Tools (4)' }
];

export function BlogIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGroup = searchParams.get('category') || 'all';
  const [query, setQuery] = useState('');

  useEffect(() => {
    const prevTitle = document.title;
    const title = 'Technical Blog | Networking, Cybersecurity & Cloud | I-Medita';
    const desc =
      'Explore 41 engineering guides by I-Medita mentors covering certification costs, CCNA/CCNP/CCIE interview Q&As, resume samples, and lab tools.';
    document.title = title;
    const canonical = upsertCanonical('/blog/');
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:url', canonical);

    const scriptId = 'blog-index-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = safeJsonLd([
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description: desc,
        url: canonical,
        numberOfItems: BLOG_MANIFEST.length
      },
      buildBreadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog/' }
      ])
    ]);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_MANIFEST.filter((post) => {
      const matchesGroup =
        activeGroup === 'all' ||
        post.articleType === activeGroup ||
        post.categorySlug === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        post.h1.toLowerCase().includes(q) ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, query]);

  const handleGroupClick = (id: string) => {
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        <div className={styles.heroGridPattern} aria-hidden="true" />
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbWrap}>
            <BlogBreadcrumbs items={[{ label: 'Blog' }]} />
          </div>
          <div style={{ maxWidth: 820 }}>
            <div className={styles.heroBadgeRow}>
              <span className={styles.typeBadge}>
                <BookOpen size={14} aria-hidden="true" />
                <span>I-Medita Engineering Knowledge Hub</span>
              </span>
              <span className={styles.metaPill}>{BLOG_MANIFEST.length} Verified Technical Articles</span>
            </div>
            <h1 className={styles.heroTitle}>
              Networking, Cybersecurity &amp; Cloud Certification Guides
            </h1>
            <p className={styles.heroSubtitle} style={{ marginBottom: 0 }}>
              Comprehensive certification cost breakdowns, real-world CCNA, CCNP, CCIE, Firewall &amp; MPLS interview Q&amp;As, and career resume blueprints built by certified engineers.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.mainShell}>
        <div className={styles.indexToolbar}>
          <div className={styles.indexSearchWrap}>
            <Search size={16} className={styles.qaSearchIcon} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 41 guides (CCNA, BGP, Palo Alto, Fortinet, Resume)..."
              aria-label="Search blog articles"
              className={styles.qaSearchInput}
            />
          </div>

          <div className={styles.indexFilterTabs} role="tablist" aria-label="Blog article categories">
            {FILTER_GROUPS.map((grp) => (
              <button
                key={grp.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === grp.id}
                onClick={() => handleGroupClick(grp.id)}
                className={`${styles.indexTabBtn} ${
                  activeGroup === grp.id ? styles.indexTabActive : ''
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.indexGrid}>
          {filteredPosts.map((post) => (
            <Link key={post.slug} to={post.url} className={styles.indexCard}>
              {post.heroImage?.src && (
                <div className={styles.indexCardImgWrap}>
                  <img
                    src={post.heroImage.src}
                    alt={post.heroImage.alt || post.h1}
                    className={styles.indexCardImg}
                    loading="lazy"
                  />
                </div>
              )}
              <div className={styles.indexCardBody}>
                <div className={styles.indexCardMeta}>
                  <span>{post.category}</span>
                  <span style={{ color: '#64748b', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={12} aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className={styles.indexCardTitle}>{post.h1}</h2>
                <p className={styles.indexCardExcerpt}>{post.excerpt}</p>
                <div className={styles.indexCardFooter}>
                  <span>
                    {post.questionCount
                      ? `${post.questionCount}+ Interview Q&As`
                      : `${post.wordCount.toLocaleString()} words`}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Read Guide <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className={styles.notFoundBox}>
            <h2 style={{ margin: '0 0 0.5rem', color: '#0f172a' }}>No matching articles found</h2>
            <p style={{ margin: '0 0 1rem', color: '#475569' }}>
              Try clearing your filter or searching another networking/security topic.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleGroupClick('all');
              }}
              className={styles.wpCtaBtn}
              style={{ border: 'none', cursor: 'pointer' }}
            >
              Show All {BLOG_MANIFEST.length} Guides
            </button>
          </div>
        )}
      </div>

      <CampusLife surface="muted" />
      <AuthorizedPartnersSection surface="white" />
      <LogoMarquee surface="muted" />

      <DemoRequestSection />
    </div>
  );
}

export default BlogIndexPage;
