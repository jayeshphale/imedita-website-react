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
    const title = "I-MEDITA | India's Premier Cisco & Cybersecurity Training Academy (Baner, Pune)";
    const description =
      'Master Cisco CCNA, CCNP, CCIE, Next-Gen Firewalls, and Cloud Networking with 24/7 dedicated Cisco rack hardware labs, CCIE-certified instructors, and dedicated placement assistance.';
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', 'https://www.imedita.com/');
    upsertCanonical('https://www.imedita.com/');
  }, []);

  const homeOrgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': 'https://www.imedita.com/#organization',
    name: 'I-Medita Learning Solutions Private Limited',
    alternateName: 'I-Medita',
    url: 'https://www.imedita.com/',
    logo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071337/imedita-logo.png',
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
    sameAs: [
      'https://www.facebook.com/imeditaindia/',
      'https://twitter.com/i_medita',
      'https://www.youtube.com/user/imeditaindia',
      'https://www.linkedin.com/company/i-medita/'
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

      {/* 4. POPULAR CERTIFICATION COURSES */}
      <PopularCourses onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 5. WHY CHOOSE I-MEDITA */}
      <WhyChooseUs />

      {/* 6. ELITE CCIE INSTRUCTORS & TRAINERS */}
      <TrainersSection />

      {/* 7. UPCOMING LIVE BATCHES */}
      <BatchesSection onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 8. REQUEST FOR DEMO FORM */}
      <DemoRequestSection selectedCourse={selectedCourse} />

      {/* 8B. INTERACTIVE SCROLL-SCRUBBED LAB SHOWCASE (lets-scroll + imdita3d) */}
      <CinematicLabShowcase onOpenDemo={(course) => handleOpenDemo(course)} />

      {/* 9. CAMPUS & LAB LIFE SHOWCASE */}
      <CampusLife />

      {/* 10. GOOGLE REVIEWS & SOCIAL PROOF */}
      <GoogleReviewsSection />

      {/* 11. KNOWLEDGE BASE & LATEST BLOGS (EDITORIAL JOURNAL) */}
      <EditorialJournalSection />

      {/* 12. AUTHORIZED PARTNERS & ACCREDITATIONS */}
      <AuthorizedPartnersSection />
    </>
  );
}

export default HomePage;

