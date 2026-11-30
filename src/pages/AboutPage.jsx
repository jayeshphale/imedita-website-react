import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AboutEcosystemBuilder } from '../components/about/AboutEcosystemBuilder';
import { AboutWalkthrough } from '../components/about/AboutWalkthrough';
import { AboutTrainersEditorial } from '../components/about/AboutTrainersEditorial';
import { AboutEnterprisePartners } from '../components/about/AboutEnterprisePartners';
import { AboutPhotoLibrary } from '../components/about/AboutPhotoLibrary';
import { AboutClosingStory } from '../components/about/AboutClosingStory';
import styles from './AboutPage.module.css';

/**
 * I-Medita About Us Page — Made Good Inspired Immersive Scroll Redesign
 * 
 * Philosophy:
 * - Warm Linen & Alabaster Canvas (#f7f5f0 / #faf9f6)
 * - Deep Charcoal & Slate Typography (#182026 / #0f172a)
 * - Restrained, high-impact Electric Blue accents (#0b63e5)
 * - Experience A: "Scroll to Rebuild the I-Medita Ecosystem" (Isometric Academy Cutaway)
 * - Experience B: "Scroll to Walk Through" (Cinematic Documentary Walkthrough)
 * - Editorial Expert Trainers (Verified CCIE architects #46962, #43614, #37094)
 * - Enterprise Partners (59 real corporate logos + capabilities)
 * - Archival Photo Library (Asymmetric editorial grid with lightbox)
 * - Final Brand Story Career Launchpad CTA
 */
export function AboutPage() {
  const context = useOutletContext() || {};
  const { handleOpenDemo } = context;

  // Set document title & SEO meta tags
  useEffect(() => {
    document.title = "About Us | I-Medita — Inside the Technology Learning Ecosystem (Baner, Pune)";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "Explore the I-Medita Technology Learning Ecosystem: An immersive scroll journey through Maharashtra's largest physical Cisco datacenter lab, dual & triple CCIE mentors, and 10,000+ alumni across 20+ countries.";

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

      {/* 1. MAIN EXPERIENCE A: SCROLL TO REBUILD THE I-MEDITA ECOSYSTEM */}
      <AboutEcosystemBuilder onOpenDemo={handleOpenDemo} />

      {/* 2. MAIN EXPERIENCE B: SCROLL TO WALK THROUGH (DOCUMENTARY) */}
      <AboutWalkthrough />

      {/* 3. EDITORIAL FACULTY: MEET THE EXPERTS BEHIND THE LEARNING */}
      <AboutTrainersEditorial />

      {/* 4. ENTERPRISE CAPABILITY: CONNECTING EXPERTISE WITH ENTERPRISE TECHNOLOGY */}
      <AboutEnterprisePartners />

      {/* 5. PHOTOGRAPHIC ARCHIVE: THE I-MEDITA EXPERIENCE */}
      <AboutPhotoLibrary />

      {/* 6. FINAL BRAND STORY: YOUR JOURNEY STARTS HERE */}
      <AboutClosingStory onOpenDemo={handleOpenDemo} />
    </main>
  );
}

export default AboutPage;
