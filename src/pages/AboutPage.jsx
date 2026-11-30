import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AboutHero } from '../components/about/AboutHero';
import { AboutEnterpriseExpertise } from '../components/about/AboutEnterpriseExpertise';
import { AboutStoryTimeline } from '../components/about/AboutStoryTimeline';
import { AboutTrainers } from '../components/about/AboutTrainers';
import { AboutVirtualLabExplorer } from '../components/about/AboutVirtualLabExplorer';
import { AboutEcosystem } from '../components/about/AboutEcosystem';
import { AboutCorporatePresence } from '../components/about/AboutCorporatePresence';
import { AboutImpactStats } from '../components/about/AboutImpactStats';
import { AboutLearningEnvironment } from '../components/about/AboutLearningEnvironment';
import { AboutWhyChoose } from '../components/about/AboutWhyChoose';
import { AboutFinalCTA } from '../components/about/AboutFinalCTA';
import styles from './AboutPage.module.css';

/**
 * I-Medita About Us Page - Creative Storytelling & Visual Lab Tour Edition
 * Fully responsive, alternating Slate ⇄ White themes, zero dummy data.
 */
export function AboutPage() {
  const context = useOutletContext() || {};
  const { handleOpenDemo } = context;

  // Set document title & SEO meta tags
  useEffect(() => {
    document.title = "About Us | I-Medita - The 10-Year Story & Maharashtra's #1 Cisco Lab";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "Explore the I-Medita story: From 2014 genesis to Maharashtra's largest physical Cisco datacenter lab. Inspect our hardware racks, meet dual & triple CCIE architects, and join 10,000+ alumni.";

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

      {/* CHAPTER 01: The Technology Blueprint */}
      <AboutHero onOpenDemo={handleOpenDemo} />

      {/* CHAPTER 02: Building Enterprise Expertise (Learn Beyond Theory) */}
      <AboutEnterpriseExpertise onOpenDemo={handleOpenDemo} />

      {/* RETROSPECTIVE BRIDGE: The 10-Year Evolution (2014 to 2026) */}
      <AboutStoryTimeline />

      {/* CHAPTER 03: Learn From Industry Experts (Dual & Triple CCIE Architects) */}
      <AboutTrainers />

      {/* CHAPTER 04: The Power of Hands-on Learning (Axonometric Datacenter Assembly) */}
      <AboutVirtualLabExplorer onOpenDemo={handleOpenDemo} />

      {/* CHAPTER 05: A Multi-Technology Learning Ecosystem */}
      <AboutEcosystem onOpenDemo={handleOpenDemo} />

      {/* CHAPTER 06: Supporting Enterprise Technology Teams (Global Presence & 59 Logos) */}
      <AboutCorporatePresence />

      {/* IMPACT HUB: Institutional Impact Observatory (10,000+ Alumni, 200+ Colleges, 100+ Corporates) */}
      <AboutImpactStats />

      {/* CHAPTER 07: The People and Community Behind I-Medita (Campus & Lab Phototheque) */}
      <AboutLearningEnvironment />

      {/* THE ZERO-SIMULATOR STANDARD: Direct Architectural Comparison Matrix */}
      <AboutWhyChoose onOpenDemo={handleOpenDemo} />

      {/* CHAPTER 08: Final Brand Story */}
      <AboutFinalCTA onOpenDemo={handleOpenDemo} />
    </main>
  );
}

export default AboutPage;
