import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Home, Search } from 'lucide-react';
import { getAllCourses } from '../data/courses';
import { getAllCategories } from '../data/categories';
import { DemoRequestSection } from '../components/demo/DemoRequestSection';
import {
  buildBreadcrumbListSchema,
  safeJsonLd,
  upsertCanonical,
  upsertMeta
} from '../utils/seoHelpers';
import styles from './CoursesCatalogPage.module.css';

export function CoursesCatalogPage() {
  const allCourses = useMemo(() => getAllCourses(), []);
  const allCategories = useMemo(() => getAllCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryNames = useMemo(() => {
    const unique = Array.from(new Set(allCourses.map((c) => c.category)));
    return unique;
  }, [allCourses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCourses.filter((course) => {
      const matchesCat =
        selectedCategory === 'all' || course.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        course.shortTitle.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        (course.certification || '').toLowerCase().includes(q) ||
        course.heroDescription.toLowerCase().includes(q)
      );
    });
  }, [allCourses, selectedCategory, searchQuery]);

  useEffect(() => {
    const prevTitle = document.title;
    const title = 'All Courses | Cisco, Cybersecurity, Firewalls & Cloud Training | I-Medita';
    const desc =
      'Browse all 23 instructor-led Cisco CCNA, CCNP, CCIE, Firewall (Palo Alto, Check Point, Fortinet), F5, AWS, Network Automation, and Job Guaranteed courses at I-Medita.';
    document.title = title;
    const canonical = upsertCanonical('/courses/');
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:url', canonical);

    const scriptId = 'courses-catalog-jsonld';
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
        numberOfItems: allCourses.length
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: allCourses.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c.shortTitle,
          url: `https://www.imedita.com/courses/${c.slug}/`
        }))
      },
      buildBreadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Courses', url: '/courses/' }
      ])
    ]);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, [allCourses]);

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>
              <Home size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">All Courses</span>
          </nav>

          <span className={styles.eyebrow}>
            <BookOpen size={13} aria-hidden="true" />
            Global Training Catalog
          </span>

          <h1 className={styles.heroTitle}>All Networking, Security &amp; Cloud Courses</h1>
          <p className={styles.heroSubtitle}>
            Explore I-Medita&apos;s {allCourses.length} core instructor-led certification tracks spanning Cisco
            CCNA/CCNP/CCIE, Next-Gen Firewalls, Ethical Hacking, AWS Networking, and Network Automation —
            available in classroom and live online formats.
          </p>

          <div className={styles.controlsRow}>
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} aria-hidden="true" />
              <label htmlFor="courses-catalog-search" className={styles.srOnly}>
                Search courses by technology, track, or certification
              </label>
              <input
                id="courses-catalog-search"
                type="search"
                className={styles.searchInput}
                placeholder="Search CCNA, CCIE, Palo Alto, Fortinet, AWS..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.metricsStrip}>
              <span className={styles.metricPill}>{allCourses.length} Core Programs</span>
              <span className={styles.metricPill}>{allCategories.length} Certification Domains</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.catalogSection} aria-labelledby="catalog-tracks-heading">
        <h2 id="catalog-tracks-heading" className={styles.srOnly}>
          Course Directory
        </h2>

        <div className={styles.filterTabs} role="tablist" aria-label="Filter courses by domain">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`${styles.filterTab} ${selectedCategory === 'all' ? styles.filterTabActive : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Courses ({allCourses.length})
          </button>
          {categoryNames.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`${styles.filterTab} ${selectedCategory === cat ? styles.filterTabActive : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredCourses.length === 0 ? (
          <div className={styles.emptyState}>
            No courses matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or switching category filter.
          </div>
        ) : (
          <div className={styles.coursesGrid}>
            {filteredCourses.map((course) => {
              const duration =
                course.duration ||
                course.programFacts?.find((f) => /duration/i.test(f.label))?.value ||
                course.highlights?.[0];
              return (
                <article key={course.slug} className={styles.courseCard}>
                  <div className={styles.cardMedia}>
                    <img
                      src={course.heroImage}
                      alt={course.heroImageAlt || course.shortTitle}
                      className={styles.cardImage}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardBadgeRow}>
                      <span className={styles.categoryTag}>{course.category}</span>
                      {duration && <span className={styles.durationText}>{duration}</span>}
                    </div>
                    <h3 className={styles.cardTitle}>{course.shortTitle}</h3>
                    <p className={styles.cardDesc}>{course.heroDescription}</p>
                    <div className={styles.cardFooter}>
                      <Link to={`/courses/${course.slug}/`} className={styles.cardLink}>
                        <span>View Curriculum</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className={styles.categoriesDirectory} aria-labelledby="categories-hub-heading">
        <div className={styles.directoryInner}>
          <h2 id="categories-hub-heading" className={styles.directoryHeading}>
            Browse by Certification Category ({allCategories.length} Domains)
          </h2>
          <p className={styles.directorySub}>
            Explore curated vendor pathways across Cisco, Firewalls, Cloud, Security, and Network Automation.
          </p>
          <div className={styles.directoryGrid}>
            {allCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/course-category/${cat.slug}/`}
                className={styles.catCard}
              >
                <span className={styles.catCardTitle}>{cat.originalCategoryTitle}</span>
                <span className={styles.catCardMeta}>
                  {cat.listings.length} {cat.listings.length === 1 ? 'Program' : 'Programs'} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DemoRequestSection />
    </div>
  );
}

export default CoursesCatalogPage;
