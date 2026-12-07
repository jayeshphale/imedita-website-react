import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { buildBreadcrumbListSchema, safeJsonLd, upsertCanonical, upsertMeta } from '../utils/seoHelpers';
import { AboutHeroBrand } from '../components/about/AboutHeroBrand';
import { AboutOriginStory } from '../components/about/AboutOriginStory';
import { AboutMissionVisionValues } from '../components/about/AboutMissionVisionValues';
import { AboutTimeline } from '../components/about/AboutTimeline';
import { AboutFacilityTour } from '../components/about/AboutFacilityTour';
import { TrainersSection } from '../components/trainers/TrainersSection';
import { AboutEnterprisePartners } from '../components/about/AboutEnterprisePartners';
import { AboutPhotoLibrary } from '../components/about/AboutPhotoLibrary';
import { AboutClosingStory } from '../components/about/AboutClosingStory';
import styles from './AboutPage.module.css';

/**
 * I-Medita About Us Page — Authentic Brand Narrative & Legacy Redesign
 * 
 * Design Architecture:
 * - 100% Brand Consistency with Homepage (Plus Jakarta Sans, Vivid I-Medita Blue, Crisp White & Slate-50)
 * - 1. Brand Hero: Identity, Baner heritage, and 10-year proven educational trust
 * - 2. The Origin Story: Why I-Medita was founded in 2014 & The Zero-Simulator Pledge
 * - 3. Mission, Vision & Core Values: Guiding educational philosophy & 4 ethical pillars
 * - 4. 10-Year Milestones Timeline: 2014 to 2024 decade evolution chronicle
 * - 5. The Living Laboratory: Inside Maharashtra's Premier Cisco Datacenter Lab
 * - 6. Leadership & Faculty: Working CCIE architects (#46962, #37094, etc.)
 * - 7. Institutional Trust: 59 corporate enterprise training partners
 * - 8. Campus Life: Architectural Archive & Photographic Library with Lightbox
 * - 9. Closing Vision: A note from the academy & campus invitation
 */
export function AboutPage() {
  const context = useOutletContext() || {};
  const handleOpenDemo = context.handleOpenDemo || context.openDemoModal || (() => {});

  // Set document title & SEO meta tags
  useEffect(() => {
    const title = "About Us | I-Medita — Maharashtra's Premier Cisco & Cyber Security Academy (Pune)";
    const desc =
      "Founded in 2014 in Baner, Pune, I-Medita is Maharashtra's premier physical Cisco datacenter training academy with 0% simulators, Dual & Triple CCIE architects, and a decade of educational trust.";
    document.title = title;
    upsertMeta('name', 'description', desc);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:url', 'https://www.imedita.com/about-us/');
    upsertCanonical('https://www.imedita.com/about-us/');

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const aboutBreadcrumbJsonLd = buildBreadcrumbListSchema([
    { name: 'Home', url: 'https://www.imedita.com/' },
    { name: 'About Us', url: 'https://www.imedita.com/about-us/' }
  ]);

  // Structured Data (JSON-LD) for Educational Organization
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "I-Medita Learning Solutions",
    "alternateName": "I-Medita",
    "url": "https://www.imedita.com/about-us/",
    "logo": "https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071337/imedita-logo.png",
    "description": "Maharashtra's premier Cisco and Cyber Security training academy in Baner, Pune. 5,000+ sq. ft. physical datacenter lab with 0% simulators and Dual/Triple CCIE certified faculty.",
    "foundingDate": "2014",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3rd Floor, Aditi Samruddhi Building, Baner Road",
      "addressLocality": "Baner, Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411045",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.facebook.com/imeditaindia/",
      "https://twitter.com/i_medita",
      "https://www.youtube.com/user/imeditaindia",
      "https://www.linkedin.com/company/i-medita/"
    ]
  };

  return (
    <main className={styles.aboutPage}>
      {/* SEO Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutBreadcrumbJsonLd) }}
      />

      {/* 1. AUTHENTIC BRAND ABOUT HERO */}
      <AboutHeroBrand onOpenDemo={handleOpenDemo} />

      {/* 2. THE GENESIS: THE FOUNDING STORY OF I-MEDITA (EST. 2014) */}
      <AboutOriginStory />

      {/* 3. CORE PHILOSOPHY: MISSION, VISION & 4 CORE VALUES */}
      <AboutMissionVisionValues />

      {/* 4. A DECADE OF GROWTH: OUR 10-YEAR EVOLUTION TIMELINE (2014 - 2024) */}
      <AboutTimeline />

      {/* 5. THE LIVING LABORATORY: INSIDE OUR BANER, PUNE DATACENTER LAB */}
      <AboutFacilityTour onOpenDemo={handleOpenDemo} />

      {/* 6. LEADERSHIP & CERTIFIED FACULTY: WORKING CCIE ARCHITECTS */}
      <TrainersSection />

      {/* 7. INSTITUTIONAL TRUST & 59 CORPORATE PARTNERS */}
      <AboutEnterprisePartners />

      {/* 8. CAMPUS LIFE: ARCHITECTURAL ARCHIVE & PHOTOGRAPHIC LIBRARY */}
      <AboutPhotoLibrary />

      {/* 9. A NOTE FROM THE ACADEMY: CLOSING LAUNCHPAD */}
      <AboutClosingStory onOpenDemo={handleOpenDemo} />
    </main>
  );
}

export default AboutPage;
