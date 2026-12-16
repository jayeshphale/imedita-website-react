import React from 'react';
import {
  ArrowDown,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  MessageSquareText,
  ShieldCheck
} from 'lucide-react';
import { BlogBreadcrumbs } from '../blog-common/BlogBreadcrumbs';
import { BlogArticleData } from '../../types/blog';
import styles from './BlogPost.module.css';

interface BlogArticleHeroProps {
  article: BlogArticleData;
  onOpenDemo?: () => void;
}

const ARTICLE_TYPE_LABELS: Record<BlogArticleData['articleType'], string> = {
  'cost-guide': 'Certification Cost & Exam Guide',
  'interview-qa': 'Technical Interview Q&A Guide',
  'tech-guide': 'Certification & Architecture Guide',
  'resume-sample': 'Career & Resume Blueprint',
  'listicle-tool': 'Industry Comparison & Tools Guide'
};

export function BlogArticleHero({ article, onOpenDemo }: BlogArticleHeroProps) {
  const [imgFailed, setImgFailed] = React.useState(false);
  const [prevSlug, setPrevSlug] = React.useState(article.slug);
  if (article.slug !== prevSlug) {
    setPrevSlug(article.slug);
    setImgFailed(false);
  }
  const breadcrumbItems = [
    { label: 'Blog', href: '/blog/' },
    { label: article.category, href: `/blog/?category=${encodeURIComponent(article.categorySlug)}` },
    { label: article.h1 }
  ];

  const TypeIcon =
    article.articleType === 'interview-qa'
      ? HelpCircle
      : article.articleType === 'resume-sample'
        ? FileText
        : article.articleType === 'cost-guide'
          ? Award
          : BookOpen;

  const formattedPublished = article.datePublished
    ? new Date(article.datePublished).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    : '';

  const formattedModified = article.dateModified
    ? new Date(article.dateModified).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    : '';

  return (
    <section className={styles.heroSection} aria-labelledby="article-main-heading">
      <div className={styles.heroGridPattern} aria-hidden="true" />
      <div className={styles.heroContainer}>
        <div className={styles.breadcrumbWrap}>
          <BlogBreadcrumbs items={breadcrumbItems} />
        </div>

        <div className={styles.heroGrid}>
          {/* Left Column: Semantic H1 + Editorial Context */}
          <div>
            <div className={styles.heroBadgeRow}>
              <span className={styles.typeBadge}>
                <TypeIcon size={14} aria-hidden="true" />
                <span>{ARTICLE_TYPE_LABELS[article.articleType]}</span>
              </span>

              <span className={styles.metaPill}>
                <Clock size={13} aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>

              {article.questionCount && article.questionCount > 0 ? (
                <span className={styles.metaPill}>
                  <MessageSquareText size={13} aria-hidden="true" />
                  <span>{article.questionCount}+ Questions &amp; Answers</span>
                </span>
              ) : (
                <span className={styles.metaPill}>
                  <BookOpen size={13} aria-hidden="true" />
                  <span>{article.wordCount.toLocaleString()} Words</span>
                </span>
              )}

              {article.vendorUpdateNote && (
                <span className={`${styles.metaPill} ${styles.updatedPill}`}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Verified 2026 Update</span>
                </span>
              )}
            </div>

            <h1 id="article-main-heading" className={styles.heroTitle}>
              {article.h1}
            </h1>

            <p className={styles.heroSubtitle}>{article.excerpt}</p>

            <div className={styles.heroActions}>
              <a href="#article-content" className={styles.btnPrimaryHero}>
                <span>
                  {article.articleType === 'interview-qa'
                    ? 'Start Studying Interview Q&As'
                    : 'Read Full Guide'}
                </span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>

              <button type="button" onClick={onOpenDemo} className={styles.btnSecondaryHero}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Book Free Expert Counseling</span>
              </button>
            </div>

            <div className={styles.heroAuthorStrip}>
              <div className={styles.heroAuthorCard}>
                {article.author.image && (
                  <img
                    src={article.author.image}
                    alt={article.author.name}
                    className={styles.heroAuthorImg}
                    width={38}
                    height={38}
                  />
                )}
                <div>
                  <div className={styles.heroAuthorName}>
                    By {article.author.name} ({article.author.credentials})
                  </div>
                  <div className={styles.heroAuthorRole}>
                    {article.author.title}
                    {formattedPublished && (
                      <>
                        {' · '}
                        <Calendar
                          size={11}
                          style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }}
                          aria-hidden="true"
                        />
                        Published {formattedPublished}
                      </>
                    )}
                    {formattedModified && formattedModified !== formattedPublished && (
                      <>
                        {' · '}
                        Updated {formattedModified}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Visual + Key Highlights Showcase */}
          <div className={styles.heroVisualCard}>
            {article.heroImage?.src && !imgFailed && (
              <div className={styles.heroImageFrame}>
                <img
                  src={article.heroImage.src}
                  alt={article.heroImage.alt || article.h1}
                  className={styles.heroImg}
                  width={article.heroImage.width || 640}
                  height={article.heroImage.height || 360}
                  loading="eager"
                  onError={() => setImgFailed(true)}
                />
              </div>
            )}

            {article.keyHighlights && article.keyHighlights.length > 0 && (
              <ul className={styles.heroHighlightsList}>
                {article.keyHighlights.map((hl, idx) => (
                  <li key={idx} className={styles.heroHighlightItem}>
                    <CheckCircle2
                      size={15}
                      className={styles.heroHighlightIcon}
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
