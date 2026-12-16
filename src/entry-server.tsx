import React from 'react';
import { StaticRouter } from 'react-router-dom';
import { prerenderToNodeStream } from 'react-dom/static';
import { AppRoutes } from './App';
import { SsrPreloadContext, type SsrPreloadData } from './context/SsrPreloadContext';
import { getAllCourses, getCourseBySlug } from './data/courses';
import { getCategoryBySlug } from './data/categories';
import { getBlogManifestBySlug, loadBlogArticle } from './data/blogs/manifest';
import { getVoucherManifestByPath, loadVoucherPage } from './data/vouchers/manifest';
import { getInfoPageBySlug } from './data/infoPagesData';
import { getAllGeoLandingPages } from './data/landing-pages';
import { findTrainerBySlug } from './data/trainersData';
import {
  buildBreadcrumbListSchema,
  normalizeCanonicalUrl,
  safeJsonLd
} from './utils/seoHelpers';

interface HeadSpec {
  title: string;
  description: string;
  canonical?: string;
  robots: string;
  ogType: string;
  ogImage?: string;
  jsonLdScripts: Array<{ id: string; data: unknown }>;
  is404: boolean;
}

function escapeAttr(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function resolveRouteSpec(routePath: string): Promise<{
  head: HeadSpec;
  preload: SsrPreloadData;
}> {
  const cleanPath = routePath === '/' ? '/' : `/${routePath.replace(/^\/+|\/+$/g, '')}/`;
  const preload: SsrPreloadData = {};

  if (cleanPath === '/__404__/') {
    return {
      preload,
      head: {
        title: '404 — Page Not Found | I-Medita',
        description:
          'The requested I-Medita page could not be found. Browse our Cisco, Cybersecurity, Cloud training tracks, trainers, or contact admissions.',
        robots: 'noindex, nofollow',
        ogType: 'website',
        jsonLdScripts: [],
        is404: true
      }
    };
  }

  if (cleanPath === '/') {
    const title = 'I-Medita | Cisco & Cybersecurity Training Academy in Pune';
    const description =
      'Learn Cisco CCNA, CCNP, CCIE, Next-Gen Firewalls & Cloud Networking in Baner, Pune or Live Online with 24/7 hardware rack labs & CCIE-certified mentors.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [], // HomePage renders its JSON-LD scripts directly in JSX inside #root
        is404: false
      }
    };
  }

  if (cleanPath === '/about-us/') {
    const title = 'About I-Medita | Cisco & Cybersecurity Academy Since 2014';
    const description =
      'Founded in 2014 in Baner, Pune, I-Medita trains engineers on physical Cisco hardware racks with Dual & Triple CCIE mentors—zero simulator shortcuts.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/about-us/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'about-jsonld',
            data: buildBreadcrumbListSchema([
              { name: 'Home', url: '/' },
              { name: 'About Us', url: '/about-us/' }
            ])
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath === '/contact/') {
    const title = 'Contact I-Medita | Baner Pune Campus, Phone & Support';
    const description =
      'Reach I-Medita in Baner, Pune at +91 8750004411 or info@imedita.com for Cisco CCNA, CCNP, CCIE, and Cybersecurity batches, demos, and admissions.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/contact/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'contact-breadcrumb-jsonld',
            data: buildBreadcrumbListSchema([
              { name: 'Home', url: '/' },
              { name: 'Contact Us', url: '/contact/' }
            ])
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath === '/success-stories/') {
    const title = 'Alumni Success Stories & Reviews | I-Medita Placements';
    const description =
      'Explore verified I-Medita alumni stories, video journeys, CCIE certification milestones, and 4.8-star Google reviews across networking.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/success-stories/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'success-stories-jsonld',
            data: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'CollectionPage',
                  name: title,
                  description,
                  url: 'https://www.imedita.com/success-stories/'
                },
                buildBreadcrumbListSchema([
                  { name: 'Home', url: '/' },
                  { name: 'Success Stories', url: '/success-stories/' }
                ])
              ]
            }
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath === '/courses/') {
    const allCourses = getAllCourses();
    const title = 'All Networking & Cybersecurity Courses | I-Medita';
    const description =
      'Browse 23 instructor-led Cisco CCNA, CCNP, CCIE, Firewall, F5, AWS, and Network Automation courses with Baner Pune and Live Online batches.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/courses/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'courses-catalog-jsonld',
            data: [
              {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: title,
                description,
                url: 'https://www.imedita.com/courses/',
                numberOfItems: allCourses.length
              },
              buildBreadcrumbListSchema([
                { name: 'Home', url: '/' },
                { name: 'Courses', url: '/courses/' }
              ])
            ]
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath.startsWith('/courses/')) {
    const slug = cleanPath.replace(/^\/courses\/|\/$/g, '');
    const course = getCourseBySlug(slug);
    if (course) {
      const canonical = normalizeCanonicalUrl(course.canonicalUrl || cleanPath);
      const resolvedImage = course.heroImage?.startsWith('http')
        ? course.heroImage
        : `https://www.imedita.com${course.heroImage || '/assets/cinematic/still_networking_lab.webp'}`;
      const courseSchema = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: course.shortTitle,
        description: course.metaDescription,
        url: canonical,
        image: resolvedImage,
        provider: {
          '@type': 'EducationalOrganization',
          '@id': 'https://www.imedita.com/#organization',
          name: 'I-Medita Learning Solutions',
          sameAs: 'https://www.imedita.com/'
        },
        ...(course.highlights?.length ? { teaches: course.highlights.slice(0, 6) } : {}),
        hasCourseInstance: [
          {
            '@type': 'CourseInstance',
            courseMode: 'Online',
            courseSchedule: {
              '@type': 'Schedule',
              repeatFrequency: 'P1W'
            },
            instructor: {
              '@type': 'Organization',
              name: 'I-Medita CCIE Certified Faculty'
            }
          },
          {
            '@type': 'CourseInstance',
            courseMode: 'Onsite',
            location: {
              '@type': 'Place',
              name: 'I-Medita Baner Campus, Pune',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '3rd Floor, Aditi Samruddhi Building, Baner Road, Baner',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                postalCode: '411045',
                addressCountry: 'IN'
              }
            }
          }
        ]
      };
      return {
        preload,
        head: {
          title: course.metaTitle || course.title,
          description: course.metaDescription,
          canonical,
          robots: 'index, follow',
          ogType: 'website',
          ogImage: course.heroImage,
          jsonLdScripts: [
            {
              id: 'course-detail-jsonld',
              data: [
                courseSchema,
                buildBreadcrumbListSchema([
                  { name: 'Home', url: '/' },
                  { name: 'Courses', url: '/courses/' },
                  { name: course.shortTitle, url: cleanPath }
                ])
              ]
            }
          ],
          is404: false
        }
      };
    }
  }

  if (cleanPath.startsWith('/course-category/')) {
    const slug = cleanPath.replace(/^\/course-category\/|\/$/g, '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      const canonical = normalizeCanonicalUrl(cat.canonicalUrl || cleanPath);
      return {
        preload,
        head: {
          title: cat.metaTitle,
          description: cat.metaDescription,
          canonical,
          robots: 'index, follow',
          ogType: 'website',
          ogImage: cat.heroImage,
          jsonLdScripts: [
            {
              id: 'course-category-jsonld',
              data: [
                {
                  '@context': 'https://schema.org',
                  '@type': 'CollectionPage',
                  name: cat.metaTitle,
                  description: cat.metaDescription,
                  url: canonical
                },
                buildBreadcrumbListSchema([
                  { name: 'Home', url: '/' },
                  { name: 'Courses', url: '/courses/' },
                  { name: cat.breadcrumbLabel, url: cleanPath }
                ])
              ]
            }
          ],
          is404: false
        }
      };
    }
  }

  if (cleanPath === '/blog/') {
    const title = 'Technical Blog | Networking, Cybersecurity & Cloud | I-Medita';
    const description =
      'Explore 41 engineering guides by I-Medita mentors covering certification costs, CCNA/CCNP/CCIE interview Q&As, resume samples, and lab tools.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/blog/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'blog-index-jsonld',
            data: [
              {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: title,
                description,
                url: 'https://www.imedita.com/blog/'
              },
              buildBreadcrumbListSchema([
                { name: 'Home', url: '/' },
                { name: 'Blog', url: '/blog/' }
              ])
            ]
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace(/^\/blog\/|\/$/g, '');
    const manifestEntry = getBlogManifestBySlug(slug);
    if (manifestEntry) {
      const article = await loadBlogArticle(manifestEntry.slug);
      preload.blogArticle = article;
      const canonical = normalizeCanonicalUrl(cleanPath);
      const isAwsSpecial = manifestEntry.slug === 'aws-certification-cost';
      const title = isAwsSpecial
        ? 'AWS Certification Cost in 2026: Complete Exam Fee Guide | I-Medita'
        : article.title;
      return {
        preload,
        head: {
          title,
          description: article.metaDescription,
          canonical,
          robots: 'index, follow',
          ogType: 'article',
          ogImage: article.heroImage?.src,
          jsonLdScripts: [
            {
              id: isAwsSpecial ? 'aws-blog-jsonld' : 'blog-post-jsonld',
              data: [
                {
                  '@context': 'https://schema.org',
                  '@type': 'BlogPosting',
                  headline: article.h1 || article.title,
                  description: article.metaDescription,
                  url: canonical,
                  datePublished: article.datePublished || undefined,
                  dateModified: article.dateModified || undefined
                },
                buildBreadcrumbListSchema([
                  { name: 'Home', url: '/' },
                  { name: 'Blog', url: '/blog/' },
                  { name: article.h1 || article.title, url: cleanPath }
                ])
              ]
            }
          ],
          is404: false
        }
      };
    }
  }

  const voucherManifest = getVoucherManifestByPath(cleanPath);
  if (voucherManifest) {
    const voucherData = await loadVoucherPage(voucherManifest.slug);
    preload.voucherData = voucherData;
    const canonical = normalizeCanonicalUrl(voucherData.canonicalUrl || cleanPath);
    return {
      preload,
      head: {
        title: voucherData.title,
        description: voucherData.metaDescription,
        canonical,
        robots: 'index, follow',
        ogType: voucherData.kind === 'exam-voucher' ? 'product' : 'website',
        ogImage: voucherData.heroImage?.src,
        jsonLdScripts: [
          {
            id: 'voucher-jsonld',
            data: [
              {
                '@context': 'https://schema.org',
                '@type': voucherData.kind === 'exam-voucher' ? 'Product' : 'CollectionPage',
                name: voucherData.h1 || voucherData.title,
                description: voucherData.metaDescription,
                url: canonical
              },
              buildBreadcrumbListSchema([
                { name: 'Home', url: '/' },
                { name: 'Exam Vouchers', url: '/vouchers/' },
                ...(voucherData.kind === 'vouchers-hub'
                  ? []
                  : [{ name: voucherData.shortTitle, url: cleanPath }])
              ])
            ]
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath === '/trainers/') {
    const title = 'Elite Faculty & CCIE Instructors | I-Medita';
    const description =
      'Meet I-Medita verified Cisco CCIE, Security, Cloud, NetDevOps, and Soft Skills instructors mentoring students across Baner, Pune and live online classes.';
    return {
      preload,
      head: {
        title,
        description,
        canonical: 'https://www.imedita.com/trainers/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: 'trainer-directory-jsonld',
            data: buildBreadcrumbListSchema([
              { name: 'Home', url: '/' },
              { name: 'Trainers', url: '/trainers/' }
            ])
          }
        ],
        is404: false
      }
    };
  }

  if (cleanPath.startsWith('/trainers/')) {
    const trainerSlug = cleanPath.replace(/^\/trainers\/|\/$/g, '');
    const trainer = findTrainerBySlug(trainerSlug);
    if (trainer) {
      const canonical = normalizeCanonicalUrl(cleanPath);
      const shortBadge = trainer.isTripleCCIE
        ? 'Triple CCIE'
        : trainer.credentials.includes('CCIE')
          ? 'CCIE Certified'
          : trainer.credentials.includes('CCSI')
            ? 'Cisco CCSI'
            : 'Master Mentor';
      const title = `${trainer.name} — ${shortBadge} | I-Medita Faculty`;
      const rawDescription = `${trainer.name} (${trainer.credentials}) brings ${trainer.experience} experience mentoring ${trainer.specialization} at I-Medita.`;
      const description =
        rawDescription.length > 160
          ? `${trainer.name} brings ${trainer.experience} experience mentoring ${trainer.specialization} at I-Medita.`
          : rawDescription;
      return {
        preload,
        head: {
          title,
          description,
          canonical,
          robots: 'index, follow',
          ogType: 'profile',
          ogImage: trainer.imageUrl,
          jsonLdScripts: [
            {
              id: 'trainer-profile-jsonld',
              data: [
                {
                  '@context': 'https://schema.org',
                  '@type': 'Person',
                  name: trainer.name,
                  jobTitle: trainer.roleTitle,
                  description,
                  url: canonical
                },
                buildBreadcrumbListSchema([
                  { name: 'Home', url: '/' },
                  { name: 'Trainers', url: '/trainers/' },
                  { name: trainer.name, url: cleanPath }
                ])
              ]
            }
          ],
          is404: false
        }
      };
    }
  }

  const infoSlug = cleanPath.replace(/^\/+|\/+$/g, '');
  const infoPage = getInfoPageBySlug(infoSlug);
  if (infoPage) {
    const canonical = normalizeCanonicalUrl(infoPage.canonicalUrl);
    return {
      preload,
      head: {
        title: infoPage.title,
        description: infoPage.metaDescription,
        canonical,
        robots: 'index, follow',
        ogType: 'website',
        jsonLdScripts: [
          {
            id: `info-page-jsonld-${infoPage.slug}`,
            data: [
              {
                '@context': 'https://schema.org',
                '@type': infoPage.kind === 'faq-hub' ? 'FAQPage' : 'WebPage',
                name: infoPage.title,
                description: infoPage.metaDescription,
                url: canonical
              },
              buildBreadcrumbListSchema([
                { name: 'Home', url: '/' },
                { name: infoPage.breadcrumbLabel, url: infoPage.url }
              ])
            ]
          }
        ],
        is404: false
      }
    };
  }

  const geoSlug = cleanPath.replace(/^\/+|\/+$/g, '');
  const geo = getAllGeoLandingPages().find(
    (g) => g.slug.replace(/^\/+|\/+$/g, '') === geoSlug
  );
  if (geo) {
    const canonical = normalizeCanonicalUrl(geo.canonicalUrl || cleanPath);
    return {
      preload,
      head: {
        title: geo.seoTitle,
        description: geo.metaDescription,
        canonical,
        robots: 'index, follow',
        ogType: 'website',
        ogImage: geo.heroImage,
        jsonLdScripts: [
          {
            id: 'geo-landing-jsonld',
            data: [
              {
                '@context': 'https://schema.org',
                '@type': 'Course',
                name: geo.courseName,
                description: geo.metaDescription,
                provider: {
                  '@type': 'Organization',
                  name: 'I-Medita Learning Solutions',
                  sameAs: 'https://www.imedita.com/'
                }
              },
              buildBreadcrumbListSchema([
                { name: 'Home', url: '/' },
                { name: geo.h1 || geo.courseName, url: cleanPath }
              ])
            ]
          }
        ],
        is404: false
      }
    };
  }

  throw new Error(`Unrecognized SSR prerender route: ${routePath}`);
}

export async function renderPrerenderRoute(routePath: string): Promise<{
  html: string;
  headTags: string;
  title: string;
  description: string;
  is404: boolean;
}> {
  const { head, preload } = await resolveRouteSpec(routePath);

  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <StaticRouter location={routePath}>
        <SsrPreloadContext.Provider value={preload}>
          <AppRoutes />
        </SsrPreloadContext.Provider>
      </StaticRouter>
    </React.StrictMode>
  );

  const decoder = new TextDecoder();
  let html = '';
  for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array | string>) {
    html += typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true });
  }
  html += decoder.decode();

  const rawOgImg = head.ogImage || 'https://www.imedita.com/assets/cinematic/still_networking_lab.webp';
  const resolvedOgImg = rawOgImg.startsWith('http')
    ? rawOgImg
    : `https://www.imedita.com${rawOgImg.startsWith('/') ? '' : '/'}${rawOgImg}`;

  const tagParts = [
    `<meta name="robots" content="${escapeAttr(head.robots)}" />`,
    ...(head.canonical
      ? [`<link rel="canonical" href="${escapeAttr(head.canonical)}" />`]
      : []),
    `<meta property="og:type" content="${escapeAttr(head.ogType)}" />`,
    `<meta property="og:title" content="${escapeAttr(head.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`,
    ...(head.canonical
      ? [`<meta property="og:url" content="${escapeAttr(head.canonical)}" />`]
      : []),
    `<meta property="og:image" content="${escapeAttr(resolvedOgImg)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(resolvedOgImg)}" />`,
    ...head.jsonLdScripts.map(
      (s) => `<script id="${escapeAttr(s.id)}" type="application/ld+json">${safeJsonLd(s.data)}</script>`
    )
  ];

  return {
    html,
    headTags: tagParts.join('\n    '),
    title: escapeText(head.title),
    description: escapeAttr(head.description),
    is404: head.is404
  };
}
