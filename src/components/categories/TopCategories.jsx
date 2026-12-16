import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles,
  GraduationCap, 
  Award, 
  ShieldCheck, 
  Briefcase, 
  Monitor, 
  ArrowRight,
  ArrowUpRight,
  Layers
} from 'lucide-react';
import styles from './TopCategories.module.css';
import { getAllCategories, getCategoryBySlug } from '../../data/categories';
import { getAllCourses } from '../../data/courses';

const categories = [
  {
    id: 'cisco',
    categorySlug: 'cisco-certifications',
    name: 'Cisco',
    subtext: 'CCNA, CCNP & CCIE Tracks',
    logoText: 'CISCO',
    bg: '#F0F9FF',
    border: '#BAE6FD',
    color: '#0284C7',
    href: '/course-category/cisco-certifications/'
  },
  {
    id: 'job-guarantee',
    categorySlug: 'job-guarantee-courses',
    name: '100% Job Guarantee Program',
    subtext: 'Classroom & Placement Assurance',
    logoText: '100%',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    color: '#7C3AED',
    href: '/course-category/job-guarantee-courses/'
  },
  {
    id: 'cyber-security',
    categorySlug: 'cyber-security',
    name: 'Cyber Security',
    subtext: 'Perimeter Defense & SOC Operations',
    logoText: 'SEC',
    bg: '#F0FDF4',
    border: '#BBF7D0',
    color: '#16A34A',
    href: '/course-category/cyber-security/'
  },
  {
    id: 'checkpoint',
    categorySlug: 'checkpoint-certifications',
    name: 'CheckPoint',
    subtext: 'CCSA & CCSE Quantum Gateways',
    logoText: 'CP',
    bg: '#FFF1F2',
    border: '#FECDD3',
    color: '#E11D48',
    href: '/course-category/checkpoint-certifications/'
  },
  {
    id: 'ec-council',
    categorySlug: 'ec-council-certifications',
    name: 'EC Council',
    subtext: 'CEH v13 & Threat Analysis',
    logoText: 'EC',
    bg: '#FEF2F2',
    border: '#FECACA',
    color: '#DC2626',
    href: '/course-category/ec-council-certifications/'
  },
  {
    id: 'f5-networks',
    categorySlug: 'f5-networks-certifications',
    name: 'F5 Networks',
    subtext: 'BIG-IP LTM & Traffic Management',
    logoText: 'F5',
    bg: '#FFF1F2',
    border: '#FECDD3',
    color: '#E11D48',
    href: '/course-category/f5-networks-certifications/'
  },
  {
    id: 'palo-alto',
    categorySlug: 'palo-alto-certifications',
    name: 'Palo Alto Networks',
    subtext: 'PCNSA & PCNSE Dedicated Pods',
    logoText: 'PA',
    bg: '#FFF7ED',
    border: '#FED7AA',
    color: '#EA580C',
    href: '/course-category/palo-alto-certifications/'
  },
  {
    id: 'fortinet',
    categorySlug: 'fortinet-certifications',
    name: 'Fortinet',
    subtext: 'FortiGate NGFW & NSE Tracks',
    logoText: 'FN',
    bg: '#FEF2F2',
    border: '#FECACA',
    color: '#DC2626',
    href: '/course-category/fortinet-certifications/'
  },
  {
    id: 'network-automation',
    categorySlug: 'network-automation-certifications',
    name: 'Network Automation',
    subtext: 'Python, Ansible & Cisco DevNet',
    logoText: 'AUTO',
    bg: '#FDF4FF',
    border: '#F5D0FE',
    color: '#C026D3',
    href: '/course-category/network-automation-certifications/'
  },
  {
    id: 'aws',
    categorySlug: 'aws-certifications',
    name: 'Amazon Web Services',
    subtext: 'Solutions Architect & Cloud VPCs',
    logoText: 'AWS',
    bg: '#FFFBEB',
    border: '#FDE68A',
    color: '#D97706',
    href: '/course-category/aws-certifications/'
  }
];

const pillars = [
  { id: "instructors", title: "Top Instructors", sub: "15+ Yrs Triple CCIEs", Icon: GraduationCap },
  { id: "certification", title: "Online Certification", sub: "Global Vendor Exam", Icon: Award },
  { id: "backup-classes", title: "Backup Classes", sub: "Live & Recorded Access", Icon: ShieldCheck },
  { id: "placement", title: "Placement Support", sub: "100% Mock & HR Drives", Icon: Briefcase },
  { id: "lab-access", title: "24x7 Lab Access", sub: "Physical Hardware Pods", Icon: Monitor }
];

export function TopCategories({ onOpenDemo: _onOpenDemo }) {
  const totalCourses = getAllCourses().length;
  const totalCategories = getAllCategories().length;

  return (
    <section className={styles.topCategoriesSection} id="categories">
      <div className={styles.sectionContainer}>
        
        {/* Modern SaaS Header */}
        <div className={`${styles.headerBlock} scroll-header`}>
          <div className={styles.eyebrowBadge}>
            <Sparkles size={14} aria-hidden="true" />
            <span>Curated Tracks &amp; Specializations</span>
          </div>
          <h2 className={styles.sectionHeading}>
            Top Categories &amp; <span className={styles.gradientAccent}>Training Domains</span>
          </h2>
          <p className={styles.sectionSubtext}>
            Industry-aligned learning paths architected to take you from foundational enterprise routing to expert multi-vendor mastery.
          </p>
        </div>

        {/* 10 Category Cards Grid + 1 Dark Highlight Showcase Card */}
        <div className={styles.contentSplit}>
          
          {/* Balanced Responsive Grid */}
          <div className={`${styles.categoriesGrid} scroll-stagger-cards`}>
            {categories.map((item) => {
              const categoryData = getCategoryBySlug(item.categorySlug);
              const courseCount = categoryData ? categoryData.listings.length : 0;
              const badgeText = `${courseCount} ${courseCount === 1 ? 'Course' : 'Courses'}`;

              return (
                <Link
                  key={item.id}
                  to={item.href}
                  className={styles.categoryCard}
                  style={{ '--card-accent': item.color }}
                  aria-label={`${item.name} (${badgeText}) — Explore category courses`}
                >
                  <div className={styles.cardHeaderRow}>
                    <div
                      className={styles.iconCircle}
                      style={{
                        backgroundColor: item.bg,
                        color: item.color,
                        border: `1px solid ${item.border}`
                      }}
                      aria-hidden="true"
                    >
                      {item.logoText}
                    </div>

                    <div className={styles.cardMetaGroup}>
                      <span className={styles.badgePill}>{badgeText}</span>
                      <span className={styles.arrowCircle} aria-hidden="true">
                        <ArrowUpRight size={14} strokeWidth={2.5} />
                      </span>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3 className={styles.categoryName} title={item.name}>
                      {item.name}
                    </h3>
                    <p className={styles.categorySubtext}>
                      {item.subtext}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right Dark Focus Showcase Card */}
          <Link
            to="/courses/"
            className={`${styles.moreCoursesCard} scroll-reveal-right`}
            aria-label={`Explore ${totalCourses} verified certification courses across ${totalCategories} categories`}
          >
            <div className={styles.moreTopArea}>
              <div className={styles.liveBeaconPill}>
                <span className={styles.beaconDot} aria-hidden="true"></span>
                <span>{totalCourses} Live Programs</span>
              </div>

              <div className={styles.iconOrb} aria-hidden="true">
                <Layers size={32} strokeWidth={1.8} />
              </div>

              <h3 className={styles.moreCoursesTitle}>{totalCourses} Core Courses</h3>
              <p className={styles.moreCoursesDesc}>
                Explore full multi-vendor curriculum across {totalCategories} specialized domains and career bootcamps.
              </p>
            </div>

            <span className={styles.getStartedBtn}>
              <span>Explore Full Catalog</span>
              <ArrowRight size={15} strokeWidth={2.2} className={styles.ctaArrow} aria-hidden="true" />
            </span>
          </Link>

        </div>

      </div>

      {/* 5-Pillar Blue Feature Strip with Frosted Glass Tiles */}
      <div className={styles.bottomFeatureBar}>
        <div className={`${styles.pillarsWrapper} scroll-stagger-cards`}>
          {pillars.map((pillar) => {
            const IconComponent = pillar.Icon;
            return (
              <div key={pillar.id} className={styles.pillarCard}>
                <div className={styles.pillarIconWrap}>
                  <IconComponent size={22} strokeWidth={2} />
                </div>
                <div className={styles.pillarText}>
                  <span className={styles.pillarTitle}>{pillar.title}</span>
                  <span className={styles.pillarSub}>{pillar.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { TopCategories as TopCategoriesSection };
export default TopCategories;
