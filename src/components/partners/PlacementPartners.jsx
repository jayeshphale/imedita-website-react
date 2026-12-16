import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building2, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { clientLogos } from '../../data/clientLogos';
import styles from './PlacementPartners.module.css';

const categories = [
  { id: 'all', label: 'All Hiring Partners' },
  { id: 'telecom', label: 'Telecom & Service Providers' },
  { id: 'security', label: 'Cybersecurity MSPs' },
  { id: 'it-services', label: 'Global IT Consultancies' },
];

const partnersData = [
  {
    name: 'Orange Business',
    category: 'telecom',
    role: 'Core Network Engineer',
    logoUrl: clientLogos[5],
  },
  {
    name: 'Tata Communications',
    category: 'telecom',
    role: 'Global NOC Analyst',
    logoUrl: clientLogos[23],
  },
  {
    name: 'Airtel Business',
    category: 'telecom',
    role: 'MPLS / BGP Specialist',
    logoUrl: clientLogos[52],
  },
  {
    name: 'Dimension Data',
    category: 'telecom',
    role: 'Enterprise TAC Engineer',
    logoUrl: clientLogos[13],
  },
  {
    name: 'Palo Alto Networks',
    category: 'security',
    role: 'Firewall TAC Associate',
    logoUrl: clientLogos[43],
  },
  {
    name: 'Check Point',
    category: 'security',
    role: 'Security Solutions Tech',
    logoUrl: clientLogos[40],
  },
  {
    name: 'Fortinet',
    category: 'security',
    role: 'SOC Level 2 Analyst',
    logoUrl: clientLogos[55],
  },
  {
    name: 'Cisco Systems',
    category: 'security',
    role: 'TAC Support Engineer',
    logoUrl: clientLogos[11],
  },
  {
    name: 'NTT Data',
    category: 'it-services',
    role: 'Cloud Network Associate',
    logoUrl: 'https://d3vr4wgwlsdw9o.cloudfront.net/website/24.%20NTT%20DATA.svg',
    isSquareBadge: true,
  },
  {
    name: 'Wipro',
    category: 'it-services',
    role: 'Datacenter Specialist',
    logoUrl: clientLogos[0],
  },
  {
    name: 'Cognizant',
    category: 'it-services',
    role: 'Infrastructure Consultant',
    logoUrl: 'https://d3vr4wgwlsdw9o.cloudfront.net/website/23.%20Cognizant.svg',
    isSquareBadge: true,
  },
  {
    name: 'Tech Mahindra',
    category: 'it-services',
    role: 'SD-WAN Network Architect',
    logoUrl: clientLogos[3],
  },
];

export function PlacementPartners({ surface = 'white' } = {}) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredPartners =
    activeTab === 'all'
      ? partnersData
      : partnersData.filter((p) => p.category === activeTab);

  return (
    <section
      className={`${styles.partnersSection} ${surface === 'muted' ? styles.surfaceMuted : ''}`}
      data-surface={surface}
      id="partners"
      aria-label="Global Placement & Industry Partners"
    >
      <div className={styles.sectionContainer}>
        {/* Header Block */}
        <div className={`${styles.headerBlock} scroll-header`}>
          <div className={styles.eyebrowBadge}>
            <Briefcase size={14} />
            <span>Placement Alliances</span>
          </div>
          <h2 className={styles.sectionHeading}>Where Our Certified Engineers Get Hired</h2>
          <p className={styles.sectionSubtext}>
            Over 350+ enterprise IT operators, cybersecurity vendors, and tier-1 telecom providers
            actively recruit from our Pune lab batches.
          </p>
        </div>

        {/* 3-Column Quick Metrics Banner */}
        <div className={`${styles.metricsStrip} scroll-reveal-scale`}>
          <div className={styles.metricItem}>
            <div className={styles.metricIconWrap}>
              <Building2 size={18} />
            </div>
            <div className={styles.metricContent}>
              <span className={styles.metricValue}>350+</span>
              <span className={styles.metricLabel}>Hiring Partners</span>
            </div>
          </div>

          <div className={styles.metricItem}>
            <div className={styles.metricIconWrap}>
              <TrendingUp size={18} />
            </div>
            <div className={styles.metricContent}>
              <span className={styles.metricValue}>₹4.5L - ₹18L</span>
              <span className={styles.metricLabel}>Salary CTC Range</span>
            </div>
          </div>

          <div className={styles.metricItem}>
            <div className={styles.metricIconWrap}>
              <Users size={18} />
            </div>
            <div className={styles.metricContent}>
              <span className={styles.metricValue}>45 Days</span>
              <span className={styles.metricLabel}>Avg. Placement Cycle</span>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className={`${styles.tabsWrapper} scroll-reveal`}>
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 12-Card Grid with Real Official Brand Logos */}
        <div className={`${styles.partnersGrid} scroll-stagger-cards`}>
          {filteredPartners.map((partner) => (
            <div key={partner.name} className={styles.partnerCard}>
              <div className={styles.logoBox}>
                <img
                  src={partner.logoUrl}
                  alt={`${partner.name} Logo`}
                  className={`${styles.partnerLogo} ${
                    partner.isSquareBadge ? styles.partnerLogoBadge : ''
                  }`}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <h4 className={styles.partnerName}>{partner.name}</h4>
              <span className={styles.hiringRole}>{partner.role}</span>
            </div>
          ))}
        </div>

        {/* Recruiter Callout Banner */}
        <div className={`${styles.recruiterBanner} scroll-reveal`}>
          <div>
            <h3 className={styles.bannerHeading}>
              Looking to Hire CCIE, Security, or Cloud Engineers?
            </h3>
            <p className={styles.bannerSubtext}>
              Partner with our dedicated placement cell for zero-fee corporate hiring drives and
              pre-evaluated technical talent.
            </p>
          </div>
          <Link
            to="/hire-from-us/"
            className={styles.hireBtn}
          >
            <span>Post a Requirement</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export { PlacementPartners as AuthorizedPartnersSection };
export default PlacementPartners;
