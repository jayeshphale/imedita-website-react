import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Cloud,
  Flame,
  GraduationCap,
  Layers,
  Lock,
  Monitor,
  Network,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow
} from 'lucide-react';
import styles from './TopCategories.module.css';
import { getAllCategories, getCategoryBySlug } from '../../data/categories';
import { getAllCourses } from '../../data/courses';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'networking', label: 'Core Networking' },
  { id: 'security', label: 'Cybersecurity & Firewalls' },
  { id: 'cloud', label: 'Cloud & Automation' },
  { id: 'career', label: 'Job Guarantee' }
];

const categories = [
  {
    id: 'cisco',
    categorySlug: 'cisco-certifications',
    group: 'networking',
    groupLabel: 'Networking',
    name: 'Cisco',
    subtext: 'CCNA, CCNP & CCIE Tracks',
    Icon: Network,
    tintBg: '#eff6ff',
    tintBorder: '#bfdbfe',
    accent: '#0369a1',
    glow: '#38bdf8',
    href: '/course-category/cisco-certifications/'
  },
  {
    id: 'job-guarantee',
    categorySlug: 'job-guarantee-courses',
    group: 'career',
    groupLabel: 'Placement Track',
    name: '100% Job Guarantee Program',
    subtext: 'Classroom & Placement Assurance',
    Icon: Briefcase,
    tintBg: '#f5f3ff',
    tintBorder: '#ddd6fe',
    accent: '#6d28d9',
    glow: '#a78bfa',
    href: '/course-category/job-guarantee-courses/'
  },
  {
    id: 'cyber-security',
    categorySlug: 'cyber-security',
    group: 'security',
    groupLabel: 'Security',
    name: 'Cyber Security',
    subtext: 'Perimeter Defense & SOC Operations',
    Icon: ShieldAlert,
    tintBg: '#ecfdf5',
    tintBorder: '#a7f3d0',
    accent: '#047857',
    glow: '#34d399',
    href: '/course-category/cyber-security/'
  },
  {
    id: 'checkpoint',
    categorySlug: 'checkpoint-certifications',
    group: 'security',
    groupLabel: 'Firewalls',
    name: 'CheckPoint',
    subtext: 'CCSA & CCSE Quantum Gateways',
    Icon: Lock,
    tintBg: '#fff1f2',
    tintBorder: '#fecdd3',
    accent: '#be123c',
    glow: '#fb7185',
    href: '/course-category/checkpoint-certifications/'
  },
  {
    id: 'ec-council',
    categorySlug: 'ec-council-certifications',
    group: 'security',
    groupLabel: 'Offensive Sec',
    name: 'EC Council',
    subtext: 'CEH v13 & Threat Analysis',
    Icon: Terminal,
    tintBg: '#fef2f2',
    tintBorder: '#fecaca',
    accent: '#b91c1c',
    glow: '#f87171',
    href: '/course-category/ec-council-certifications/'
  },
  {
    id: 'f5-networks',
    categorySlug: 'f5-networks-certifications',
    group: 'networking',
    groupLabel: 'ADC & LTM',
    name: 'F5 Networks',
    subtext: 'BIG-IP LTM & Traffic Management',
    Icon: Server,
    tintBg: '#fff1f2',
    tintBorder: '#fecdd3',
    accent: '#be123c',
    glow: '#fb7185',
    href: '/course-category/f5-networks-certifications/'
  },
  {
    id: 'palo-alto',
    categorySlug: 'palo-alto-certifications',
    group: 'security',
    groupLabel: 'NGFW',
    name: 'Palo Alto Networks',
    subtext: 'PCNSA & PCNSE Dedicated Pods',
    Icon: Flame,
    tintBg: '#fff7ed',
    tintBorder: '#fed7aa',
    accent: '#c2410c',
    glow: '#fb923c',
    href: '/course-category/palo-alto-certifications/'
  },
  {
    id: 'fortinet',
    categorySlug: 'fortinet-certifications',
    group: 'security',
    groupLabel: 'NGFW',
    name: 'Fortinet',
    subtext: 'FortiGate NGFW & NSE Tracks',
    Icon: ShieldCheck,
    tintBg: '#fef2f2',
    tintBorder: '#fecaca',
    accent: '#b91c1c',
    glow: '#f87171',
    href: '/course-category/fortinet-certifications/'
  },
  {
    id: 'network-automation',
    categorySlug: 'network-automation-certifications',
    group: 'cloud',
    groupLabel: 'Automation',
    name: 'Network Automation',
    subtext: 'Python, Ansible & Cisco DevNet',
    Icon: Workflow,
    tintBg: '#fdf4ff',
    tintBorder: '#f5d0fe',
    accent: '#a21caf',
    glow: '#e879f9',
    href: '/course-category/network-automation-certifications/'
  },
  {
    id: 'aws',
    categorySlug: 'aws-certifications',
    group: 'cloud',
    groupLabel: 'Cloud',
    name: 'Amazon Web Services',
    subtext: 'Solutions Architect & Cloud VPCs',
    Icon: Cloud,
    tintBg: '#fffbeb',
    tintBorder: '#fde68a',
    accent: '#b45309',
    glow: '#fbbf24',
    href: '/course-category/aws-certifications/'
  }
];

const pillars = [
  { id: 'instructors', title: 'Top Instructors', sub: '15+ Yrs Triple CCIEs', Icon: GraduationCap },
  { id: 'certification', title: 'Online Certification', sub: 'Global Vendor Exam', Icon: Award },
  { id: 'backup-classes', title: 'Backup Classes', sub: 'Live & Recorded Access', Icon: ShieldCheck },
  { id: 'placement', title: 'Placement Support', sub: 'Mock & HR Drives', Icon: Briefcase },
  { id: 'lab-access', title: '24x7 Lab Access', sub: 'Physical Hardware Pods', Icon: Monitor }
];

export function TopCategories({ onOpenDemo }) {
  const totalCourses = getAllCourses().length;
  const totalCategories = getAllCategories().length;
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState('cisco');

  const visibleCategories = useMemo(() => {
    if (activeFilter === 'all') return categories;
    return categories.filter((c) => c.group === activeFilter);
  }, [activeFilter]);

  const activeCategory = useMemo(() => {
    return (
      visibleCategories.find((c) => c.id === selectedId) ||
      visibleCategories[0] ||
      categories[0]
    );
  }, [visibleCategories, selectedId]);

  const activeData = getCategoryBySlug(activeCategory.categorySlug);
  const activeListings = (activeData?.listings || []).slice(0, 3);
  const activeCourseCount = activeData?.listings?.length || 0;
  const ActiveIcon = activeCategory.Icon;

  return (
    <section
      className={styles.topCategoriesSection}
      id="categories"
      aria-labelledby="categories-heading"
    >
      <div className={styles.sectionContainer}>
        {/* Header + Interactive Filter Controls */}
        <div className={styles.headerShell}>
          <div className={styles.headerBlock}>
            <div className={styles.eyebrowBadge}>
              <Sparkles size={14} aria-hidden="true" />
              <span>Curated Tracks &amp; Specializations</span>
            </div>
            <h2 id="categories-heading" className={styles.sectionHeading}>
              Top Categories &amp; <span className={styles.gradientAccent}>Training Domains</span>
            </h2>
            <p className={styles.sectionSubtext}>
              Explore {totalCourses} live lab-driven programs organized across {totalCategories} specialized infrastructure, cloud, and cybersecurity pathways.
            </p>
          </div>

          <div
            className={styles.filterRail}
            role="tablist"
            aria-label="Filter training tracks by specialization"
          >
            {FILTER_GROUPS.map((grp) => {
              const count =
                grp.id === 'all'
                  ? categories.length
                  : categories.filter((c) => c.group === grp.id).length;
              const isSelected = activeFilter === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(grp.id);
                    const firstInGroup =
                      grp.id === 'all'
                        ? categories[0]
                        : categories.find((c) => c.group === grp.id);
                    if (firstInGroup) setSelectedId(firstInGroup.id);
                  }}
                  className={`${styles.filterTab} ${isSelected ? styles.filterTabActive : ''}`}
                >
                  <span>{grp.label}</span>
                  <span className={styles.filterTabCount}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Architectural Workbench: Domain Grid + Live Obsidian Inspector */}
        <div className={styles.contentSplit}>
          <div className={styles.categoriesGrid}>
            {visibleCategories.map((item) => {
              const categoryData = getCategoryBySlug(item.categorySlug);
              const courseCount = categoryData ? categoryData.listings.length : 0;
              const badgeText = `${courseCount} ${courseCount === 1 ? 'Course' : 'Courses'}`;
              const isSpotlit = activeCategory.id === item.id;
              const DomainIcon = item.Icon;

              return (
                <Link
                  key={item.id}
                  to={item.href}
                  onMouseEnter={() => setSelectedId(item.id)}
                  onFocus={() => setSelectedId(item.id)}
                  className={`${styles.categoryCard} ${isSpotlit ? styles.categoryCardActive : ''}`}
                  style={{ '--card-accent': item.accent }}
                  aria-label={`${item.name} (${badgeText}) — Explore category courses`}
                >
                  <div className={styles.cardHeaderRow}>
                    <div
                      className={styles.iconWell}
                      style={{
                        backgroundColor: item.tintBg,
                        color: item.accent,
                        borderColor: item.tintBorder
                      }}
                      aria-hidden="true"
                    >
                      <DomainIcon size={20} strokeWidth={2.1} />
                    </div>

                    <div className={styles.cardMetaGroup}>
                      <span className={styles.groupChip}>{item.groupLabel}</span>
                      <span className={styles.badgePill}>{badgeText}</span>
                      <span className={styles.arrowCircle} aria-hidden="true">
                        <ArrowUpRight size={14} strokeWidth={2.4} />
                      </span>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3 className={styles.categoryName} title={item.name}>
                      {item.name}
                    </h3>
                    <p className={styles.categorySubtext}>{item.subtext}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right Live Obsidian Domain Spotlight Console */}
          <aside
            className={styles.moreCoursesCard}
            style={{ '--spotlight-glow': activeCategory.glow }}
            aria-label="Live training domain preview"
          >
            <div className={styles.spotlightBackdropGlow} aria-hidden="true" />

            <div className={styles.moreTopArea}>
              <div className={styles.consoleStatusRow}>
                <span className={styles.liveBeaconPill}>
                  <span className={styles.beaconDot} aria-hidden="true" />
                  <span>Track Spotlight</span>
                </span>
                <span className={styles.consoleCountBadge}>
                  {activeCourseCount} {activeCourseCount === 1 ? 'Program' : 'Programs'}
                </span>
              </div>

              <div className={styles.spotlightHeadingRow}>
                <div className={styles.iconOrb} aria-hidden="true">
                  <ActiveIcon size={24} strokeWidth={2} />
                </div>
                <div>
                  <span className={styles.spotlightGroupLabel}>{activeCategory.groupLabel}</span>
                  <h3 className={styles.moreCoursesTitle}>{activeCategory.name}</h3>
                </div>
              </div>

              <p className={styles.moreCoursesDesc}>
                {activeData?.heroDescription || activeCategory.subtext}
              </p>

              {activeListings.length > 0 && (
                <div className={styles.previewCoursesBox}>
                  <span className={styles.previewCoursesLabel}>
                    <Layers size={12} aria-hidden="true" />
                    <span>Featured Courses in {activeCategory.name}</span>
                  </span>
                  <ul className={styles.previewCoursesList}>
                    {activeListings.map((course) => {
                      const targetSlug = course.courseSlug || course.companionSlug;
                      const toUrl = targetSlug ? `/courses/${targetSlug}/` : activeCategory.href;
                      return (
                        <li key={course.originalTitle}>
                          <Link to={toUrl} className={styles.previewCourseLink}>
                            <span className={styles.previewCourseTitle}>{course.originalTitle}</span>
                            <ArrowUpRight size={14} className={styles.previewCourseArrow} aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            <div className={styles.spotlightActions}>
              <Link to={activeCategory.href} className={styles.getStartedBtn}>
                <span>Explore {activeCategory.name}</span>
                <ArrowRight size={15} strokeWidth={2.2} className={styles.ctaArrow} aria-hidden="true" />
              </Link>

              <div className={styles.spotlightSecondaryRow}>
                <Link to="/courses/" className={styles.catalogOutlineBtn}>
                  All {totalCourses} Courses
                </Link>
                {typeof onOpenDemo === 'function' && (
                  <button
                    type="button"
                    onClick={() => onOpenDemo(activeCategory.name)}
                    className={styles.counsellingBtn}
                  >
                    Book Free Demo
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom 5-Pillar Architectural Navy Feature Ribbon */}
      <div className={styles.bottomFeatureBar}>
        <div className={styles.pillarsWrapper}>
          {pillars.map((pillar) => {
            const IconComponent = pillar.Icon;
            return (
              <div key={pillar.id} className={styles.pillarCard}>
                <div className={styles.pillarIconWrap} aria-hidden="true">
                  <IconComponent size={20} strokeWidth={2} />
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
