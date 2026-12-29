import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { safeJsonLd, upsertCanonical, upsertMeta } from '../utils/seoHelpers';

// Homepage Component Sections
import { HeroSlider } from '../components/hero/HeroSlider';
import { LogoMarquee } from '../components/marquee/LogoMarquee';
import { TopCategories } from '../components/categories/TopCategories';
import { PopularCourses } from '../components/courses/PopularCourses';
import { WhyChooseUs } from '../components/whychoose/WhyChooseUs';
import { TrainersSection } from '../components/trainers/TrainersSection';
import { BatchesSection } from '../components/batches/BatchesSection';
import { DemoRequestSection } from '../components/demo/DemoRequestSection';
import { CinematicLabShowcase } from '../components/labs/CinematicLabShowcase';
import { CampusLife } from '../components/campus/CampusLife';
import { GoogleReviewsSection } from '../components/reviews/GoogleReviewsSection';
import { EditorialJournalSection } from '../components/editorial-journal/EditorialJournalSection';
import { AuthorizedPartnersSection } from '../components/partners/AuthorizedPartnersSection';

export function HomePage() {
  const context = useOutletContext() || {};
  const handleOpenDemo = context.handleOpenDemo || (() => {});
  const selectedCourse = context.selectedCourse || 'Cisco CCNA (200-301)';

  useEffect(() => {
    const title = 'I-Medita | Cisco & Cybersecurity Training Academy in Pune';
    const description =
      'Learn Cisco CCNA, CCNP, CCIE, Next-Gen Firewalls & Cloud Networking in Baner, Pune or Live Online with 24/7 hardware rack labs & CCIE-certified mentors.';
    const ogImg = 'https://www.imedita.com/assets/cinematic/still_networking_lab.webp';
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', 'https://www.imedita.com/');
    upsertMeta('property', 'og:image', ogImg);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImg);
    upsertCanonical('https://www.imedita.com/');
  }, []);

  const homeOrgJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': 'https://www.imedita.com/#organization',
    name: 'I-Medita Learning Solutions Private Limited',
    alternateName: 'I-Medita',
    url: 'https://www.imedita.com/',
    logo: 'https://www.imedita.com/assets/i-medita-logo-white.png',
    image: 'https://www.imedita.com/assets/cinematic/still_networking_lab.webp',
    telephone: '+91-8750004411',
    email: 'info@imedita.com',
    foundingDate: '2014',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Aditi Samruddhi Building, Baner Road, Baner',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411045',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.562253,
      longitude: 73.784405
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00'
      }
    ],
    sameAs: [
      'https://www.facebook.com/imeditaindia/',
      'https://twitter.com/i_medita',
      'https://www.youtube.com/user/imeditaindia',
      'https://www.linkedin.com/company/i-medita/',
      'https://www.instagram.com/imedita_learning'
    ]
  };

  const homeWebSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.imedita.com/#website',
    name: 'I-Medita',
    url: 'https://www.imedita.com/',
    publisher: {
      '@id': 'https://www.imedita.com/#organization'
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.imedita.com/courses/?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeOrgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeWebSiteJsonLd) }}
      />
      {/* 1. HERO SLIDER */}
      <HeroSlider onOpenDemo={() => handleOpenDemo()} />

      {/* 2. DUAL-ROW INFINITE ENTERPRISE LOGO MARQUEE */}
      <LogoMarquee />

      {/* 3. TOP CATEGORIES & VALUE PILLARS */}
      <TopCategories onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 4. POPULAR CERTIFICATION COURSES (SLATE) */}
      <PopularCourses onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 5. ELITE CCIE INSTRUCTORS & TRAINERS (DARK) */}
      <TrainersSection />

      {/* 6. WHY CHOOSE I-MEDITA (SLATE) */}
      <WhyChooseUs />

      {/* 7. UPCOMING LIVE BATCHES (WHITE) */}
      <BatchesSection onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 8. INTERACTIVE SCROLL-SCRUBBED LAB SHOWCASE (DARK) */}
      <CinematicLabShowcase onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 9. AUTHORIZED PARTNERS & PLACEMENT ALLIANCES (WHITE) */}
      <AuthorizedPartnersSection surface="white" />

      {/* 10. GOOGLE REVIEWS & SOCIAL PROOF (DARK) */}
      <GoogleReviewsSection />

      {/* 11. CAMPUS & LAB FACILITIES SHOWCASE (WHITE — ABOVE JOURNAL & EXCELLENCE DEMO) */}
      <CampusLife surface="white" />

      {/* 12. I-MEDITA TECH JOURNAL • 2026 EDITION (SLATE — DIRECTLY ABOVE EXPERIENCE I-MEDITA EXCELLENCE) */}
      <EditorialJournalSection surface="muted" />

      {/* 13. EXPERIENCE I-MEDITA EXCELLENCE / FREE LIVE DEMO FORM (DARK NAVY — RIGHT ABOVE FOOTER) */}
      <DemoRequestSection selectedCourse={selectedCourse} useHubSpotEmbed />
    </>
  );
}

export default HomePage;

