import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { BlogArticleData } from '../types/blog';
import { BLOG_MANIFEST, getBlogManifestBySlug, loadBlogArticle } from '../data/blogs/manifest';
import { BlogPostTemplate } from '../components/blog-system/BlogPostTemplate';
import { SsrPreloadContext } from '../context/SsrPreloadContext';
import { PRELOADED_BLOG_ARTICLES } from '../routeRegistry';
import { upsertMeta } from '../utils/seoHelpers';
import styles from '../components/blog-system/BlogPost.module.css';

export function BlogPostPage() {
  const { blogSlug = '' } = useParams<{ blogSlug: string }>();
  const cleanSlug = blogSlug.replace(/^\/+|\/+$/g, '').toLowerCase();
  const manifestEntry = getBlogManifestBySlug(cleanSlug);
  const ssrPreload = useContext(SsrPreloadContext);

  const [loadedState, setLoadedState] = useState<{
    slug: string;
    data: BlogArticleData | null;
    error: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    if (!manifestEntry) {
      document.title = 'Article Not Found | I-Medita Blog';
      upsertMeta('name', 'robots', 'noindex, nofollow');
      return undefined;
    }

    loadBlogArticle(manifestEntry.slug)
      .then((data) => {
        if (!active) return;
        setLoadedState({ slug: manifestEntry.slug, data, error: false });
      })
      .catch(() => {
        if (!active) return;
        setLoadedState({ slug: manifestEntry.slug, data: null, error: true });
      });

    return () => {
      active = false;
    };
  }, [manifestEntry]);

  const preloadedArticle =
    (manifestEntry &&
      (PRELOADED_BLOG_ARTICLES as Record<string, BlogArticleData>)[manifestEntry.slug]) ||
    (manifestEntry && ssrPreload?.blogArticle?.slug === manifestEntry.slug
      ? ssrPreload.blogArticle
      : null);

  const article =
    (manifestEntry && loadedState?.slug === manifestEntry.slug && !loadedState.error
      ? loadedState.data
      : null) || preloadedArticle;
  const loadError = Boolean(
    manifestEntry && loadedState?.slug === manifestEntry.slug && loadedState.error
  );
  const loading = Boolean(
    manifestEntry && !article && loadedState?.slug !== manifestEntry.slug
  );

  const relatedPosts = useMemo(() => {
    if (!manifestEntry) return [];
    const mapped = manifestEntry.relatedSlugs
      .map((s) => BLOG_MANIFEST.find((m) => m.slug === s))
      .filter((x): x is NonNullable<typeof x> => !!x);
    return mapped.slice(0, 4).map((m) => ({
      slug: m.slug,
      title: m.h1,
      category: m.category,
      readTime: m.readTime,
      excerpt: m.excerpt
    }));
  }, [manifestEntry]);

  if (!manifestEntry || loadError) {
    return (
      <div className={styles.pageWrapper}>
        <div className={styles.notFoundBox}>
          <div className={styles.typeBadge} style={{ marginBottom: '0.85rem' }}>
            <BookOpen size={14} aria-hidden="true" />
            <span>404 — Blog Article Not Found</span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem' }}>
            We couldn&apos;t find that blog article
          </h1>
          <p style={{ color: '#475569', margin: '0 0 1.5rem', lineHeight: 1.6 }}>
            The article URL may have moved or does not exist in our library. Browse all {BLOG_MANIFEST.length} technical guides below.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/blog/" className={styles.wpCtaBtn}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Browse All Blog Articles</span>
            </Link>
            <Link
              to="/courses/ccna-training/"
              className={styles.btnSecondaryHero}
              style={{ color: '#0f172a', borderColor: '#cbd5e1', background: '#fff' }}
            >
              <span>Explore CCNA Course</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !article) {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          aria-label="Loading article"
          style={{
            width: '36px',
            height: '36px',
            border: '3px solid #e2e8f0',
            borderTopColor: '#0c6bf5',
            borderRadius: '50%',
            animation: 'spin 0.7s linear infinite'
          }}
        />
      </div>
    );
  }

  return <BlogPostTemplate article={article} relatedPosts={relatedPosts} />;
}

export default BlogPostPage;
