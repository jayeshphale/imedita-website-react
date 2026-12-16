import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { EDITORIAL_ARTICLES, EDITORIAL_CATEGORIES } from './editorialJournalData';
import styles from './EditorialJournalSection.module.css';

const REPOSITORY_SHORTCUTS = [
  { label: 'AWS Fee Calculator Guide', url: '/blog/aws-certification-cost/' },
  { label: 'Top CCNA Interview Q&As', url: '/blog/top-ccna-interview-questions/' },
  { label: 'CCNP Troubleshooting Prep', url: '/blog/top-ccnp-interview-questions-guide/' },
  { label: 'Palo Alto Security Q&As', url: '/blog/palo-alto-interview-questions/' }
];

function isCompactBannerAsset(src = '') {
  return /300x\d+|Cost|Price/i.test(src);
}

function ArticleLink({ article, className, children, tabIndex, ariaHidden }) {
  if (article.isInternal) {
    return (
      <Link
        to={article.url}
        className={className}
        tabIndex={tabIndex}
        aria-hidden={ariaHidden}
      >
        {children}
      </Link>
    );
  }
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      tabIndex={tabIndex}
      aria-hidden={ariaHidden}
    >
      {children}
    </a>
  );
}

export function EditorialJournalSection({ surface = 'muted' } = {}) {
  const [selectedCategory, setSelectedCategory] = useState('All Insights');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All Insights') return EDITORIAL_ARTICLES;
    return EDITORIAL_ARTICLES.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const featuredArticle = filteredArticles[0] || EDITORIAL_ARTICLES[0];
  const sideArticles = filteredArticles.slice(1, 5);

  return (
    <section
      className={`${styles.section} ${surface === 'white' ? styles.sectionWhite : ''}`}
      data-surface={surface}
      id="blog"
      aria-labelledby="journal-heading"
    >
      <div className={styles.ambientGlowTop} aria-hidden="true" />
      <div className={styles.ambientGlowBottom} aria-hidden="true" />

      <div className={styles.container}>
        {/* ================= 1. MASTHEAD HEADER ================= */}
        <header className={styles.masthead}>
          <div className={styles.mastheadLeft}>
            <div className={styles.eyebrowBadge}>
              <BookOpen size={14} className={styles.eyebrowIcon} aria-hidden="true" />
              <span>I-MEDITA TECH JOURNAL &bull; 2026 EDITION</span>
            </div>

            <h2 id="journal-heading" className={styles.sectionHeading}>
              Insights That Move Your{' '}
              <span className={styles.titleAccent}>Career Forward</span>
            </h2>

            <p className={styles.sectionSubtext}>
              Enterprise network blueprints, official certification cost breakdowns, and scenario-based interview playbooks authored by CCIE &amp; AWS architects.
            </p>
          </div>

          <div className={styles.mastheadRight}>
            <div className={styles.mastheadStatPill}>
              <Sparkles size={14} aria-hidden="true" />
              <span>41 Published Engineering Guides</span>
            </div>
            <Link to="/blog/" className={styles.mastheadAllLink}>
              <span>Browse Full Journal</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* ================= 2. TOPIC FILTER BAR ================= */}
        <div className={styles.controlsBar}>
          <div className={styles.filterTrack} role="tablist" aria-label="Journal Topic Filters">
            {EDITORIAL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === 'All Insights'
                  ? EDITORIAL_ARTICLES.length
                  : EDITORIAL_ARTICLES.filter((a) => a.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`${styles.filterPill} ${isSelected ? styles.filterPillActive : ''}`}
                >
                  <span>{cat}</span>
                  <span className={styles.countBadge}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= 3. ASYMMETRIC BROADSHEET SHOWCASE ================= */}
        <div className={styles.bentoShowcase}>
            {/* LEFT: Flagship Featured Feature */}
            <article className={styles.featuredCard}>
              <div className={styles.featuredTopMeta}>
                <div className={styles.featuredBadgeGroup}>
                  <span className={styles.featuredKicker}>
                    <Sparkles size={12} aria-hidden="true" />
                    <span>{featuredArticle.featuredBadge || 'Featured Architecture Guide'}</span>
                  </span>
                  <span className={styles.categoryChip}>{featuredArticle.category}</span>
                </div>
                <span className={styles.dateChip}>
                  <Calendar size={12} aria-hidden="true" />
                  <span>{featuredArticle.day} {featuredArticle.month} {featuredArticle.year}</span>
                </span>
              </div>

              <div
                className={`${styles.featuredMediaWrap} ${
                  isCompactBannerAsset(featuredArticle.image)
                    ? styles.featuredMediaStudio
                    : ''
                }`}
              >
                <ArticleLink
                  article={featuredArticle}
                  className={styles.featuredImageLink}
                  tabIndex={-1}
                  ariaHidden
                >
                  <img
                    src={featuredArticle.image || '/assets/server-datacenter-engineer.webp'}
                    alt={featuredArticle.title}
                    className={
                      isCompactBannerAsset(featuredArticle.image)
                        ? styles.featuredImageContained
                        : styles.featuredImageCover
                    }
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/assets/server-datacenter-engineer.webp';
                    }}
                  />
                </ArticleLink>
              </div>

              <div className={styles.featuredBody}>
                <div className={styles.featuredMetaRow}>
                  <span className={styles.readTime}>
                    <Clock size={13} className={styles.metaIcon} aria-hidden="true" />
                    <span>{featuredArticle.readTime}</span>
                  </span>
                  <span className={styles.architectBadge}>Verified by CCIE #46962</span>
                </div>

                <h3 className={styles.featuredTitle}>
                  <ArticleLink article={featuredArticle} className={styles.titleLink}>
                    {featuredArticle.title}
                  </ArticleLink>
                </h3>

                <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>

                {featuredArticle.highlights && featuredArticle.highlights.length > 0 && (
                  <div className={styles.takeawaysWrap}>
                    <span className={styles.takeawaysLabel}>Key Takeaways</span>
                    <ul className={styles.takeawaysList}>
                      {featuredArticle.highlights.map((item, i) => (
                        <li key={i} className={styles.takeawayItem}>
                          <CheckCircle2 size={15} className={styles.takeawayIcon} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.featuredFooter}>
                  {featuredArticle.author && (
                    <div className={styles.authorCapsule}>
                      {featuredArticle.author.image ? (
                        <img
                          src={featuredArticle.author.image}
                          alt={featuredArticle.author.name}
                          className={styles.authorAvatar}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className={styles.authorFallback} aria-hidden="true">
                          <Award size={14} />
                        </div>
                      )}
                      <div className={styles.authorMeta}>
                        <span className={styles.authorName}>{featuredArticle.author.name}</span>
                        <span className={styles.authorCredential}>
                          {featuredArticle.author.credential}
                        </span>
                      </div>
                    </div>
                  )}

                  <ArticleLink article={featuredArticle} className={styles.featuredCtaBtn}>
                    <span>Read Complete Guide</span>
                    <ArrowRight size={15} className={styles.ctaIcon} aria-hidden="true" />
                  </ArticleLink>
                </div>
              </div>
            </article>

            {/* RIGHT: Indexed Field Dispatches Stack */}
            <div className={styles.sideStackColumn}>
              <div className={styles.sideStackHeader}>
                <span className={styles.sideStackTitle}>Latest Field Guides</span>
                <span className={styles.sideStackSubtitle}>Direct from Pune Lab Mentors</span>
              </div>

              {sideArticles.length === 0 ? (
                <div className={styles.sideEmptyBox}>
                  <p className={styles.sideEmptyText}>
                    Showing flagship match in this topic. Switch back to <strong>All Insights</strong> to view all 10 curated guides.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All Insights')}
                    className={styles.sideEmptyBtn}
                  >
                    View All Topics
                  </button>
                </div>
              ) : (
                <div className={styles.sideStackList}>
                  {sideArticles.map((article, idx) => (
                    <article key={article.id} className={styles.sideCard}>
                      <div className={styles.sideTopRow}>
                        <span className={styles.sideIndexNum}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={styles.sideCategoryBadge}>{article.category}</span>
                        <span className={styles.sideReadTime}>
                          <Clock size={11} className={styles.metaIcon} aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                      </div>

                      <div className={styles.sideContentSplit}>
                        <div className={styles.sideCardBody}>
                          <h3 className={styles.sideTitle}>
                            <ArticleLink article={article} className={styles.titleLink}>
                              {article.title}
                            </ArticleLink>
                          </h3>
                          <p className={styles.sideExcerpt}>{article.excerpt}</p>
                        </div>

                        <div
                          className={`${styles.sideMediaWrap} ${
                            isCompactBannerAsset(article.image) ? styles.sideMediaStudio : ''
                          }`}
                        >
                          <ArticleLink
                            article={article}
                            className={styles.sideImageLink}
                            tabIndex={-1}
                            ariaHidden
                          >
                            <img
                              src={article.image || '/assets/server-datacenter-engineer.webp'}
                              alt={article.title}
                              className={
                                isCompactBannerAsset(article.image)
                                  ? styles.sideImageContained
                                  : styles.sideImageCover
                              }
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/assets/server-datacenter-engineer.webp';
                              }}
                            />
                          </ArticleLink>
                        </div>
                      </div>

                      <div className={styles.sideFooter}>
                        <span className={styles.sideDate}>
                          {article.author?.name ? `${article.author.name} · ` : ''}
                          {article.day} {article.month} {article.year}
                        </span>
                        <ArticleLink article={article} className={styles.sideActionLink}>
                          <span>Read Guide</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </ArticleLink>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

        {/* ================= 4. OFFICIAL KNOWLEDGE REPOSITORY STRIP ================= */}
        <div className={styles.archiveBanner}>
          <div className={styles.archiveGlow} aria-hidden="true" />

          <div className={styles.archiveContent}>
            <div className={styles.archiveBadge}>
              <Sparkles size={13} aria-hidden="true" />
              <span>OFFICIAL KNOWLEDGE REPOSITORY</span>
            </div>
            <h3 className={styles.archiveTitle}>
              Explore All 41 Technical Guides, Fee Breakdowns &amp; Interview Playbooks
            </h3>
            <p className={styles.archiveText}>
              Jump directly to our most-read engineering tutorials or browse the complete mentor-reviewed journal archive.
            </p>
            <div className={styles.archiveTags}>
              {REPOSITORY_SHORTCUTS.map((shortcut) => (
                <Link key={shortcut.url} to={shortcut.url} className={styles.archiveShortcutLink}>
                  <span>{shortcut.label}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.archiveAction}>
            <Link to="/blog/" className={styles.archiveBtn}>
              <span>Browse All 41 Technical Guides</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <span className={styles.archiveNote}>Reviewed by CCIE &amp; AWS architects</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditorialJournalSection;
