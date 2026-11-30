import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AboutHeroModern } from '../components/about/AboutHeroModern';
import { AboutFacilityTour } from '../components/about/AboutFacilityTour';
import { AboutWhyChoose } from '../components/about/AboutWhyChoose';
import { AboutTrainersEditorial } from '../components/about/AboutTrainersEditorial';
import { AboutEnterprisePartners } from '../components/about/AboutEnterprisePartners';
import { AboutPhotoLibrary } from '../components/about/AboutPhotoLibrary';
import { AboutClosingStory } from '../components/about/AboutClosingStory';
import styles from './AboutPage.module.css';

/**
 * I-Medita About Us Page — Modern Professional Redesign
 * 
 * Design Architecture:
 * - 100% Brand Consistency with Homepage (Plus Jakarta Sans, Vivid I-Medita Blue, Crisp White & Slate-50)
 * - 1. Modern Professional Hero: Rich multi-layered datacenter composition, live status beacon, CCIE mentor card, 4-stat proof strip
 * - 2. Interactive Facility Tour: Tabbed showcase of 42U physical racks, cybersecurity SOC, CCIE theaters, and 24x7 console pods
 * - 3. The I-Medita Advantage: 4 Pillars of Excellence + Real Hardware vs Simulators interactive matrix
 * - 4. Verified CCIE Faculty: 8 enterprise network architects with CCIE badge numbers
 * - 5. Institutional Trust: 10+ years, 24x7 lab access, 0% simulators + 59 corporate client logos
 * - 6. Photographic Archive: 12 audited authentic campus photos with full-screen lightbox
 * - 7. Career Launchpad CTA: High-impact admissions desk & WhatsApp contact enclosure
 */
export function AboutPage() {
  const context = useOutletContext() || {};
  const { handleOpenDemo } = context;

  // Set document title & SEO meta tags
  useEffect(() => {
    document.title = "About Us | I-Medita — Maharashtra's Premier Cisco & Cyber Security Academy (Pune)";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "Founded in 2014 in Baner, Pune, I-Medita is Maharashtra's largest physical Cisco datacenter training academy with 0% simulators, Dual & Triple CCIE architects, and 24x7 lab access.";

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Schema.org Structured Data
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    'name': 'About I-Medita Learning Solutions',
    'description': 'Premier Cisco & Cyber Security training institute in Pune with Maharashtra’s largest physical datacenter lab.',
    'url': 'https://www.imedita.com/about-us/',
    'mainEntity': {
      '@type': 'EducationalOrganization',
      'name': 'I-Medita Learning Solutions',
      'foundingDate': '2014',
      'url': 'https://www.imedita.com',
      'telephone': '+918750004411',
      'email': 'info@imedita.com',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '3rd Floor, Aditi Samruddhi Building, Baner Road, Baner',
        'addressLocality': 'Pune',
        'addressRegion': 'Maharashtra',
        'postalCode': '411045',
        'addressCountry': 'IN'
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'reviewCount': '11200'
      }
    }
  };

  return (
    <main className={styles.pageWrapper}>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* 1. MODERN PROFESSIONAL ABOUT HERO */}
      <AboutHeroModern onOpenDemo={handleOpenDemo} />

      {/* 2. INTERACTIVE FACILITY TOUR: INSIDE MAHARASHTRA'S PREMIER CISCO LAB */}
      <AboutFacilityTour onOpenDemo={handleOpenDemo} />

      {/* 3. THE I-MEDITA ADVANTAGE: WHY CHOOSE US & COMPARISON MATRIX */}
      <AboutWhyChoose onOpenDemo={handleOpenDemo} />

      {/* 4. VERIFIED FACULTY: MEET OUR DUAL & TRIPLE CCIE ARCHITECTS */}
      <AboutTrainersEditorial />

      {/* 5. INSTITUTIONAL TRUST & 59 CORPORATE PARTNERS */}
      <AboutEnterprisePartners />

      {/* 6. PHOTOGRAPHIC ARCHIVE: AUTHENTIC CAMPUS & LAB LIFE */}
      <AboutPhotoLibrary />

      {/* 7. CAREER LAUNCHPAD: BUILD YOUR FUTURE IN TECHNOLOGY */}
      <AboutClosingStory onOpenDemo={handleOpenDemo} />
    </main>
  );
}

export default AboutPage;
