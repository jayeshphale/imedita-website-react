import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CourseCategoryData } from '../../types/category';
import { getCourseBySlug } from '../../data/courses';
import { CategoryHero } from './CategoryHero';
import { CategoryIntro } from './CategoryIntro';
import { CategoryBenefitsBand } from './CategoryBenefitsBand';
import { CategoryCourseGrid } from './CategoryCourseGrid';
import { RelatedCoursesSection } from './RelatedCoursesSection';
import { TrendingResources } from './TrendingResources';
import { CategoryCTA } from './CategoryCTA';
import styles from './CategoryPage.module.css';

interface CourseCategoryTemplateProps {
  category: CourseCategoryData;
  allCategories: CourseCategoryData[];
  onOpenDemo: (courseTitle?: string) => void;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export const CourseCategoryTemplate: React.FC<CourseCategoryTemplateProps> = ({
  category,
  allCategories,
  onOpenDemo
}) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = category.metaTitle;
    upsertMeta('name', 'description', category.metaDescription);
    upsertMeta('property', 'og:title', category.metaTitle);
    upsertMeta('property', 'og:description', category.metaDescription);
    upsertMeta('property', 'og:type', 'website');

    const canonicalUrl = category.canonicalUrl;

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', category.heroImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const hadCanonical = Boolean(canonicalLink);
    const prevCanonicalHref = canonicalLink?.getAttribute('href') || '';
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://www.imedita.com';

    const itemListElements = category.listings.map((item, idx) => {
      const course = item.courseSlug ? getCourseBySlug(item.courseSlug) : undefined;
      const itemUrl = item.courseSlug
        ? `${origin}/courses/${item.courseSlug}/`
        : item.companionSlug
          ? `${origin}/courses/${item.companionSlug}/`
          : canonicalUrl;

      return {
        '@type': 'ListItem',
        position: idx + 1,
        url: itemUrl,
        name: course?.title || item.originalTitle
      };
    });

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: category.originalCategoryTitle,
          description: category.metaDescription,
          url: canonicalUrl
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${origin}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: category.breadcrumbLabel,
              item: canonicalUrl
            }
          ]
        },
        {
          '@type': 'ItemList',
          name: `${category.originalCategoryTitle} Courses`,
          numberOfItems: itemListElements.length,
          itemListElement: itemListElements
        }
      ]
    };

    const scriptId = 'category-jsonld-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schemaData);

    if (window.location.hash === '#category-catalog') {
      requestAnimationFrame(() => {
        document.getElementById('category-catalog')?.scrollIntoView({ behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    return () => {
      document.title = prevTitle;
      if (hadCanonical && canonicalLink && prevCanonicalHref) {
        canonicalLink.setAttribute('href', prevCanonicalHref);
      }
      scriptTag?.remove();
    };
  }, [category]);

  const displayedCourseSlugs = category.listings
    .map((item) => item.courseSlug)
    .filter((slug): slug is string => Boolean(slug));

  return (
    <div className={styles.categoryPageRoot}>
      <CategoryHero category={category} onOpenDemo={onOpenDemo} />

      <nav className={styles.categoryBar} aria-label="Browse all course categories">
        <div className={styles.container}>
          <div className={styles.categoryBarScroll}>
            {allCategories.map((cat) => {
              const isActive = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  to={`/course-category/${cat.slug}/`}
                  className={`${styles.categoryChip} ${isActive ? styles.categoryChipActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{cat.breadcrumbLabel}</span>
                  <span
                    style={{
                      opacity: isActive ? 0.92 : 0.65,
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}
                  >
                    ({cat.listings.length})
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <CategoryIntro note={category.introNote} introSection={category.introSection} />

      <CategoryCourseGrid key={category.slug} category={category} onOpenDemo={onOpenDemo} />

      <CategoryBenefitsBand section={category.keyBenefitsSection} />

      <RelatedCoursesSection
        groups={category.recommendationGroups}
        excludeSlugs={displayedCourseSlugs}
        onOpenDemo={onOpenDemo}
      />

      <TrendingResources resources={category.resources} categoryName={category.originalCategoryTitle} />

      <CategoryCTA
        categoryTitle={category.originalCategoryTitle}
        ctaOverride={category.ctaOverride}
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
};
