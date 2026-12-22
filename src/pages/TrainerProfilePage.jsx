import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  Home,
  Clock,
  Cpu,
  Layers,
  MapPin,
  PhoneCall,
  Server,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { trainersData, findTrainerBySlug } from '../data/trainersData';
import { GoogleReviewsSection } from '../components/reviews/GoogleReviewsSection';
import { CampusLife } from '../components/campus/CampusLife';
import { AuthorizedPartnersSection } from '../components/partners/AuthorizedPartnersSection';
import { DemoRequestSection } from '../components/demo/DemoRequestSection';
import { buildBreadcrumbListSchema, safeJsonLd, upsertCanonical, upsertMeta } from '../utils/seoHelpers';
import styles from './TrainerProfilePage.module.css';

function getShortBadge(trainer) {
  if (trainer.isTripleCCIE) return 'Triple CCIE';
  if (trainer.credentials.includes('CCIE')) return 'CCIE Certified';
  if (trainer.credentials.includes('CCSI')) return 'Cisco CCSI';
  return 'Master Mentor';
}

export function TrainerProfilePage() {
  const { trainerId } = useParams();
  const navigate = useNavigate();
  const context = useOutletContext() || {};
  const handleOpenDemo = context.handleOpenDemo || context.openDemoModal || (() => {});

  const isDirectoryView = !trainerId;
  const trainer = trainerId ? findTrainerBySlug(trainerId) : null;
  const [dirFilter, setDirFilter] = useState('all');
  const [dirSearch, setDirSearch] = useState('');

  const dirCategories = useMemo(
    () => [
      { id: 'all', label: 'All Faculty', count: trainersData.length },
      {
        id: 'triple',
        label: 'Triple CCIE',
        count: trainersData.filter((t) => t.isTripleCCIE).length
      },
      {
        id: 'cisco',
        label: 'Routing & Enterprise',
        count: trainersData.filter((t) =>
          `${t.categoryLabel} ${t.specialization} ${t.credentials}`
            .toLowerCase()
            .match(/ccie|ccnp|ccna|routing|switching|sd-wan|collaboration|service provider/)
        ).length
      },
      {
        id: 'security',
        label: 'Security & Firewalls',
        count: trainersData.filter((t) =>
          `${t.categoryLabel} ${t.specialization} ${t.credentials}`
            .toLowerCase()
            .match(/security|firewall|palo alto|fortinet|check point|cyber|ceh|ise|soc/)
        ).length
      },
      {
        id: 'cloud',
        label: 'Cloud & Automation',
        count: trainersData.filter((t) =>
          `${t.categoryLabel} ${t.specialization} ${t.credentials}`
            .toLowerCase()
            .match(/aws|cloud|automation|ansible|python|devnet|f5|linux/)
        ).length
      }
    ],
    []
  );

  const filteredDirectoryTrainers = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return trainersData.filter((t) => {
      const hay = `${t.name} ${t.roleTitle} ${t.credentials} ${t.categoryLabel} ${t.specialization} ${(t.certBadges || []).map((b) => b.label || b).join(' ')}`.toLowerCase();
      if (dirFilter === 'triple' && !t.isTripleCCIE) return false;
      if (
        dirFilter === 'cisco' &&
        !hay.match(/ccie|ccnp|ccna|routing|switching|sd-wan|collaboration|service provider/)
      )
        return false;
      if (
        dirFilter === 'security' &&
        !hay.match(/security|firewall|palo alto|fortinet|check point|cyber|ceh|ise|soc/)
      )
        return false;
      if (
        dirFilter === 'cloud' &&
        !hay.match(/aws|cloud|automation|ansible|python|devnet|f5|linux/)
      )
        return false;
      if (!q) return true;
      return hay.includes(q);
    });
  }, [dirFilter, dirSearch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (isDirectoryView) {
      const dirTitle = 'Elite Faculty & CCIE Instructors | I-Medita';
      const dirDesc =
        'Meet I-Medita verified Cisco CCIE, Security, Cloud, NetDevOps, and Soft Skills instructors mentoring students across Baner, Pune and live online classes.';
      document.title = dirTitle;
      upsertMeta('name', 'description', dirDesc);
      upsertMeta('property', 'og:title', dirTitle);
      upsertMeta('property', 'og:description', dirDesc);
      upsertMeta('property', 'og:url', 'https://www.imedita.com/trainers/');
      upsertCanonical('https://www.imedita.com/trainers/');
      return;
    }

    if (trainer) {
      if (trainerId && trainerId.toLowerCase() !== trainer.id.toLowerCase()) {
        navigate(`/trainers/${trainer.id}/`, { replace: true });
      }
      const profileUrl = `https://www.imedita.com/trainers/${trainer.id}/`;
      const shortBadge = getShortBadge(trainer);
      const profileTitle = `${trainer.name} — ${shortBadge} | I-Medita Faculty`;
      const rawDesc = `${trainer.name} (${trainer.credentials}) brings ${trainer.experience} experience mentoring ${trainer.specialization} at I-Medita.`;
      const profileDesc =
        rawDesc.length > 160
          ? `${trainer.name} brings ${trainer.experience} experience mentoring ${trainer.specialization} at I-Medita.`
          : rawDesc;
      document.title = profileTitle;
      upsertMeta('name', 'description', profileDesc);
      upsertMeta('property', 'og:title', profileTitle);
      upsertMeta('property', 'og:description', profileDesc);
      upsertMeta('property', 'og:url', profileUrl);
      upsertCanonical(profileUrl);
    }
  }, [isDirectoryView, trainer, trainerId, navigate]);

  // Unknown trainer slug -> render clean 404 state rather than soft-404 redirect
  if (!isDirectoryView && !trainer) {
    return <NotFoundPage entityLabel="Trainer Profile" />;
  }

  // Directory overview at /trainers
  if (isDirectoryView) {
    const directoryItemListJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'I-Medita Elite Faculty & CCIE Instructors',
      url: 'https://www.imedita.com/trainers/',
      numberOfItems: trainersData.length,
      itemListElement: trainersData.map((t, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${t.name} (${t.credentials})`,
        url: `https://www.imedita.com/trainers/${t.id}/`
      }))
    };

    const directoryBreadcrumbJsonLd = buildBreadcrumbListSchema([
      { name: 'Home', url: 'https://www.imedita.com/' },
      { name: 'Elite Faculty', url: 'https://www.imedita.com/trainers/' }
    ]);

    const tripleCcieCount = trainersData.filter((t) => t.isTripleCCIE).length;
    const totalCcieCount = trainersData.filter((t) => t.credentials.includes('CCIE')).length;

    const teachingStandards = [
      {
        num: '01',
        title: 'Physical Rack Instruction',
        desc: 'Configure Cisco Catalyst, Nexus, ISR, Palo Alto, Check Point, and FortiGate hardware topologies rather than passive simulator-only slides.'
      },
      {
        num: '02',
        title: 'CCIE Debugging Discipline',
        desc: 'Build systematic packet-flow inspection, BGP/OSPF adjacency troubleshooting, and production root-cause isolation habits.'
      },
      {
        num: '03',
        title: 'Mock Lab & Topology Reviews',
        desc: 'Validate high-availability failover, multi-area routing, and firewall policy design in timed lab reviews mentored by senior CCIEs.'
      },
      {
        num: '04',
        title: 'Interview & Career Readiness',
        desc: 'Pair technical rack mastery with dedicated technical mock panels, ATS resume structure, and corporate communication grooming.'
      }
    ];

    const trackOwnership = [
      {
        badge: 'Cisco Enterprise Core',
        title: 'CCNA, CCNP Enterprise & CCIE EI',
        desc: 'Switching, dynamic OSPF/BGP/MPLS routing, SD-WAN overlays, and enterprise campus fabrics.',
        courseHref: '/courses/ccna-training/',
        courseLabel: 'Explore CCNA & CCIE Tracks',
        mentors: [
          { id: 'saurabh-yadav', name: 'Saurabh Yadav (Triple CCIE #46962)' },
          { id: 'surendra-singh', name: 'Surendra Singh (CCIE #60346)' },
          { id: 'vikas-nichal', name: 'Vikas Nichal' }
        ]
      },
      {
        badge: 'Perimeter & Security',
        title: 'Next-Gen Firewalls & CCIE Security',
        desc: 'Palo Alto PAN-OS, Check Point CCSA/CCSE, Fortinet FortiGate, Cisco ASA/FTD & ISE access control.',
        courseHref: '/courses/multi-vendor-training/',
        courseLabel: 'Explore Multi-Vendor Firewalls',
        mentors: [
          { id: 'baldev-singh', name: 'Baldev Singh (CCIE Sec #37094)' },
          { id: 'shubham-singh', name: 'Shubham Singh (CCIE Sec #58858)' },
          { id: 'sudhanshu-bhat', name: 'Sudhanshu Bhat (CCIE #41212)' }
        ]
      },
      {
        badge: 'Automation & Data Center',
        title: 'Data Center, DevNet & Ansible NetDevOps',
        desc: 'Multi-vendor infrastructure automation with Python, REST APIs, Ansible playbooks, Linux & DC fabrics.',
        courseHref: '/courses/ansible-network-automation-training/',
        courseLabel: 'Explore Network Automation',
        mentors: [
          { id: 'praveen-mishra', name: 'Praveen Mishra (Triple CCIE #43614)' },
          { id: 'deep-lepcha', name: 'Deep Lepcha' }
        ]
      },
      {
        badge: 'Offensive & SOC Defense',
        title: 'Cyber Security & Certified Ethical Hacking',
        desc: 'Vulnerability testing, network defense architectures, threat analysis, and SOC incident workflows.',
        courseHref: '/courses/cyber-security-training/',
        courseLabel: 'Explore Cyber Security Track',
        mentors: [
          { id: 'sudhanshu-bhat', name: 'Sudhanshu Bhat (CCIE, CEH, CEI)' },
          { id: 'deep-lepcha', name: 'Deep Lepcha (CEH, Linux)' }
        ]
      },
      {
        badge: 'Cloud & ADC Delivery',
        title: 'AWS Cloud Architecture & F5 BIG-IP',
        desc: 'Multi-cloud VPC networking, cloud security hardening, and F5 LTM/DNS application delivery controllers.',
        courseHref: '/courses/aws-solution-architect-associate-training/',
        courseLabel: 'Explore AWS & Cloud Tracks',
        mentors: [
          { id: 'rahul-kamble', name: 'Rahul Kamble (AWS, Azure, GCP)' },
          { id: 'sudhanshu-bhat', name: 'Sudhanshu Bhat (CCIE, AWS)' }
        ]
      },
      {
        badge: 'Career & Foundations',
        title: 'Systems Foundations & Placement Grooming',
        desc: 'Linux/Windows administration, authorized Cisco CCSI foundations, HR panels & interview communication.',
        courseHref: '/course-category/job-guarantee-courses/',
        courseLabel: 'Explore Job Guarantee Tracks',
        mentors: [
          { id: 'sugandh-kansal', name: 'Sugandh Kansal (CCSI #33871)' },
          { id: 'shweta-goswami', name: 'Shweta Goswami (Master Trainer)' }
        ]
      }
    ];

    return (
      <div className={styles.profilePage}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(directoryItemListJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(directoryBreadcrumbJsonLd) }}
        />

        {/* 1. Flagship Dark Faculty Directory Hero Banner */}
        <section className={styles.dirHeroBanner} aria-label="I-Medita Faculty Overview">
          <div className={styles.heroGridBg} aria-hidden="true" />
          <div className={styles.heroGlowBlue} aria-hidden="true" />
          <div className={styles.heroGlowCyan} aria-hidden="true" />
          <div className={styles.container}>
            <nav className={styles.dirBreadcrumbs} aria-label="Breadcrumb">
              <Link to="/" className={styles.breadcrumbLink}>
                <Home size={13} aria-hidden="true" />
                <span>Home</span>
              </Link>
              <ChevronRight size={13} className={styles.breadcrumbSep} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent} aria-current="page">
                Elite Faculty Directory
              </span>
            </nav>

            <div className={styles.dirHeroTopGrid}>
              <div className={styles.dirHeroCopy}>
                <span className={styles.dirHeroEyebrow}>
                  <Award size={14} aria-hidden="true" />
                  <span>CCIE &amp; Multi-Vendor Principal Architects</span>
                </span>
                <h1 className={styles.dirHeroTitle}>
                  Learn Directly From Certified Network &amp; Security Architects
                </h1>
                <p className={styles.dirHeroSubtitle}>
                  Inspect our verified Cisco CCIE, Security, Cloud, NetDevOps, and Soft Skills
                  instructors mentoring batches across physical Baner, Pune hardware labs and live
                  online sessions.
                </p>

                <div className={styles.dirHeroActions}>
                  <button
                    type="button"
                    className={styles.primaryCtaBtn}
                    onClick={() => handleOpenDemo('Free Live Demo Session with I-Medita Faculty')}
                  >
                    <PhoneCall size={16} aria-hidden="true" />
                    <span>Book a Free Live Demo</span>
                  </button>
                  <a href="#faculty-roster" className={styles.dirSecondaryBtn}>
                    <span>Explore {trainersData.length} Mentor Dossiers</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className={styles.dirStatsGrid}>
                <div className={styles.dirStatCard}>
                  <span className={styles.dirStatLabel}>Verified Mentors</span>
                  <strong className={styles.dirStatVal}>{trainersData.length} Senior Faculty</strong>
                </div>
                <div className={styles.dirStatCard}>
                  <span className={styles.dirStatLabel}>CCIE Architects</span>
                  <strong className={styles.dirStatVal}>
                    {tripleCcieCount} Triple CCIE • {totalCcieCount} Total CCIE
                  </strong>
                </div>
                <div className={styles.dirStatCard}>
                  <span className={styles.dirStatLabel}>Lab Mentorship</span>
                  <strong className={styles.dirStatVal}>Physical Racks + Online</strong>
                </div>
                <div className={styles.dirStatCard}>
                  <span className={styles.dirStatLabel}>Track Coverage</span>
                  <strong className={styles.dirStatVal}>Cisco, Security, AWS &amp; DevNet</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Single Authoritative Filterable Faculty Roster (SLATE SURFACE) */}
        <section
          id="faculty-roster"
          className={styles.directoryDirectorySection}
          aria-label="Complete Instructor Profiles Directory"
        >
          <div className={styles.container}>
            <div className={styles.dirFilterHeader}>
              <div>
                <span className={styles.sectionEyebrow}>
                  <Users size={13} aria-hidden="true" />
                  <span>
                    Verified Faculty Directory ({filteredDirectoryTrainers.length} of{' '}
                    {trainersData.length})
                  </span>
                </span>
                <h2 className={styles.directoryTitle}>
                  Explore Individual Mentor Credentials &amp; Dossiers
                </h2>
                <p className={styles.directorySub}>
                  Filter by technology track or search any mentor name, CCIE number, or vendor
                  platform to inspect their full career dossier.
                </p>
              </div>
            </div>

            <div className={styles.dirToolbar}>
              <div className={styles.dirSearchWrap}>
                <Search size={16} className={styles.dirSearchIcon} aria-hidden="true" />
                <input
                  type="search"
                  className={styles.dirSearchInput}
                  placeholder="Search instructor name, CCIE #, Palo Alto, AWS, BGP..."
                  value={dirSearch}
                  onChange={(e) => setDirSearch(e.target.value)}
                  aria-label="Search faculty mentors"
                />
                {dirSearch && (
                  <button
                    type="button"
                    className={styles.dirSearchClear}
                    onClick={() => setDirSearch('')}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className={styles.dirPillsRow} role="tablist" aria-label="Filter faculty dossiers">
                {dirCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={dirFilter === cat.id}
                    className={`${styles.dirFilterPill} ${
                      dirFilter === cat.id ? styles.dirFilterPillActive : ''
                    }`}
                    onClick={() => setDirFilter(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <span className={styles.dirFilterCount}>{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {filteredDirectoryTrainers.length > 0 ? (
              <div className={styles.dirCardsGrid}>
                {filteredDirectoryTrainers.map((item) => {
                  const certChips = (item.focusDomains || []).slice(0, 3);
                  return (
                    <Link
                      key={item.id}
                      to={`/trainers/${item.id}/`}
                      className={styles.dirProfileCard}
                    >
                      <div className={styles.dirCardTopRow}>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className={styles.dirCardAvatar}
                          loading="lazy"
                        />
                        <div className={styles.dirCardIdentity}>
                          <div className={styles.dirCardBadges}>
                            <span
                              className={
                                item.isTripleCCIE ? styles.dirBadgeTriple : styles.dirBadgeStandard
                              }
                            >
                              <Award size={12} aria-hidden="true" />
                              <span>{getShortBadge(item)}</span>
                            </span>
                            <span className={styles.dirBadgeExp}>
                              <Clock size={12} aria-hidden="true" />
                              <span>{item.experience}</span>
                            </span>
                          </div>
                          <h3 className={styles.dirCardName}>{item.name}</h3>
                          <p className={styles.dirCardRole}>{item.roleTitle}</p>
                        </div>
                      </div>

                      <div className={styles.dirCardCredStrip}>
                        <ShieldCheck size={14} aria-hidden="true" />
                        <span>{item.credentials}</span>
                      </div>

                      <p className={styles.dirCardSpec}>{item.specialization}</p>

                      {certChips.length > 0 && (
                        <div className={styles.dirCardDomainTags}>
                          {certChips.map((d) => (
                            <span key={d.title || d} className={styles.dirDomainChip}>
                              {d.title || d}
                            </span>
                          ))}
                        </div>
                      )}

                      <span className={styles.dirCardFooter}>
                        <span>Open Full Mentor Dossier</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className={styles.dirEmptyState}>
                <p>No faculty profiles match “{dirSearch}”.</p>
                <button
                  type="button"
                  className={styles.dirResetBtn}
                  onClick={() => {
                    setDirFilter('all');
                    setDirSearch('');
                  }}
                >
                  Show All {trainersData.length} Instructors
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. Academic Mentorship Model & Certification Track Ownership Matrix (WHITE SURFACE) */}
        <section
          className={styles.dirStandardsSection}
          aria-label="Academic Mentorship Methodology and Track Ownership"
        >
          <div className={styles.container}>
            <div className={styles.dirSectionHeader}>
              <span className={styles.sectionEyebrow}>
                <Cpu size={13} aria-hidden="true" />
                <span>Mentorship Methodology</span>
              </span>
              <h2 className={styles.directoryTitle}>How I-Medita Faculty Train Engineers</h2>
              <p className={styles.directorySub}>
                Every batch pairs real datacenter rack practice with direct troubleshooting
                guidance from certified multi-vendor architects.
              </p>
            </div>

            <div className={styles.dirStandardsGrid}>
              {teachingStandards.map((item) => (
                <div key={item.num} className={styles.dirStandardCard}>
                  <span className={styles.dirStandardNum}>{item.num}</span>
                  <h3 className={styles.dirStandardTitle}>{item.title}</h3>
                  <p className={styles.dirStandardDesc}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div className={styles.dirMatrixHeader}>
              <div>
                <span className={styles.sectionEyebrow}>
                  <Layers size={13} aria-hidden="true" />
                  <span>Program-to-Faculty Mapping</span>
                </span>
                <h2 className={styles.directoryTitle}>Certification Track Ownership Matrix</h2>
              </div>
              <Link to="/courses/" className={styles.dirMatrixCoursesBtn}>
                <span>View All 23 Courses</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.dirMatrixGrid}>
              {trackOwnership.map((track) => (
                <div key={track.title} className={styles.dirMatrixCard}>
                  <span className={styles.dirMatrixBadge}>{track.badge}</span>
                  <h3 className={styles.dirMatrixTitle}>{track.title}</h3>
                  <p className={styles.dirMatrixDesc}>{track.desc}</p>

                  <div className={styles.dirMatrixMentors}>
                    {track.mentors.map((m) => (
                      <Link
                        key={m.id + track.title}
                        to={`/trainers/${m.id}/`}
                        className={styles.dirMatrixMentorChip}
                      >
                        <span>{m.name}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>

                  <Link to={track.courseHref} className={styles.dirMatrixCourseLink}>
                    <span>{track.courseLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Authentic Student Outcomes & Mentor Reviews (DARK SURFACE) */}
        <GoogleReviewsSection />

        {/* 5. Campus & Physical Hardware Infrastructure (WHITE SURFACE) */}
        <CampusLife surface="white" />

        {/* 6. Enterprise Recognition & Hiring Alliances (MUTED SLATE SURFACE) */}
        <AuthorizedPartnersSection surface="muted" />

        {/* 7. Flagship Live Lab Demo Request Section Above Footer (DARK NAVY SURFACE) */}
        <DemoRequestSection selectedCourse="Free Live Demo Class with I-Medita CCIE Faculty" />
      </div>
    );
  }

  const currentIdx = trainersData.findIndex((t) => t.id === trainer.id);
  const prevTrainer = trainersData[(currentIdx - 1 + trainersData.length) % trainersData.length];
  const nextTrainer = trainersData[(currentIdx + 1) % trainersData.length];
  const badgeLabel = getShortBadge(trainer);
  const firstName = trainer.name.split(' ')[0];

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: trainer.name,
    jobTitle: trainer.roleTitle,
    description: trainer.bio,
    image: trainer.imageUrl,
    url: `https://www.imedita.com/trainers/${trainer.id}/`,
    knowsAbout: trainer.focusDomains?.map((d) => d.title) || [trainer.specialization],
    worksFor: {
      '@type': 'EducationalOrganization',
      name: 'I-Medita Learning Solutions',
      url: 'https://www.imedita.com/'
    }
  };

  const trainerBreadcrumbJsonLd = buildBreadcrumbListSchema([
    { name: 'Home', url: 'https://www.imedita.com/' },
    { name: 'Elite Faculty', url: 'https://www.imedita.com/trainers/' },
    { name: trainer.name, url: `https://www.imedita.com/trainers/${trainer.id}/` }
  ]);

  return (
    <div className={styles.profilePage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(trainerBreadcrumbJsonLd) }}
      />

      {/* =====================================================================
          HERO BANNER: DEEP TECH NAVY FACULTY DOSSIER
          ===================================================================== */}
      <section className={styles.heroSection} aria-label={`${trainer.name} Instructor Profile`}>
        <div className={styles.heroGridBg} aria-hidden="true" />
        <div className={styles.heroGlowBlue} aria-hidden="true" />
        <div className={styles.heroGlowCyan} aria-hidden="true" />

        <div className={styles.container}>
          {/* Top Breadcrumb + Quick Prev/Next Bar */}
          <div className={styles.topUtilityBar}>
            <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
              <Link to="/" className={styles.breadcrumbLink}>
                Home
              </Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <Link to="/trainers" className={styles.breadcrumbLink}>
                Elite Faculty
              </Link>
              <span className={styles.breadcrumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.breadcrumbCurrent}>{trainer.name}</span>
            </nav>

            <div className={styles.quickNavGroup}>
              <Link
                to={`/trainers/${prevTrainer.id}`}
                className={styles.quickNavBtn}
                title={`Previous mentor: ${prevTrainer.name}`}
              >
                <ChevronLeft size={15} />
                <span className={styles.quickNavLabel}>{prevTrainer.name}</span>
              </Link>
              <Link
                to={`/trainers/${nextTrainer.id}`}
                className={styles.quickNavBtn}
                title={`Next mentor: ${nextTrainer.name}`}
              >
                <span className={styles.quickNavLabel}>{nextTrainer.name}</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </div>

          {/* Hero Two-Column Dossier Header */}
          <div className={styles.heroDossierGrid}>
            {/* Left Portrait Showcase Card */}
            <div className={styles.heroPortraitCard}>
              <div className={styles.portraitImageWrap}>
                <img
                  src={trainer.imageUrl}
                  alt={`${trainer.name} — ${trainer.credentials}`}
                  className={styles.portraitImage}
                />
                <span className={styles.verifiedOverlayPill}>
                  <ShieldCheck size={13} />
                  <span>Verified I-Medita Faculty</span>
                </span>
              </div>

              <div className={styles.portraitMetaGrid}>
                <div className={styles.portraitMetaItem}>
                  <span className={styles.portraitMetaLabel}>Experience</span>
                  <strong className={styles.portraitMetaVal}>{trainer.experience}</strong>
                </div>
                <div className={styles.portraitMetaItem}>
                  <span className={styles.portraitMetaLabel}>Track Focus</span>
                  <strong className={styles.portraitMetaVal}>{trainer.categoryLabel}</strong>
                </div>
              </div>
            </div>

            {/* Right Identity & Primary Actions */}
            <div className={styles.heroContentCol}>
              <div className={styles.heroBadgeRow}>
                <span
                  className={
                    trainer.isTripleCCIE ? styles.heroBadgeTriple : styles.heroBadgeStandard
                  }
                >
                  <Award size={14} />
                  <span>{badgeLabel}</span>
                </span>
                <span className={styles.heroBadgeNeutral}>
                  <Clock size={14} />
                  <span>{trainer.experience} Industry Experience</span>
                </span>
                <span className={styles.heroBadgeNeutral}>
                  <Sparkles size={14} />
                  <span>Mentor {String(currentIdx + 1).padStart(2, '0')} of {trainersData.length}</span>
                </span>
              </div>

              <h1 className={styles.heroTitle}>{trainer.name}</h1>
              <p className={styles.heroRole}>{trainer.roleTitle}</p>

              <div className={styles.heroCredentialsBanner}>
                <ShieldCheck size={18} className={styles.heroCredIcon} />
                <div>
                  <span className={styles.heroCredHeading}>Verified Certifications</span>
                  <p className={styles.heroCredText}>{trainer.credentials}</p>
                </div>
              </div>

              <p className={styles.heroBio}>{trainer.bio}</p>

              <div className={styles.heroSpecPill}>
                <Layers size={14} />
                <span>Specialization: {trainer.specialization}</span>
              </div>

              <div className={styles.heroActions}>
                <button
                  type="button"
                  className={styles.primaryCtaBtn}
                  onClick={() => handleOpenDemo(`Free Demo Session with ${trainer.name}`)}
                >
                  <PhoneCall size={16} />
                  <span>Book Demo with {firstName}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MAIN BODY: CREDENTIALS, FOCUS DOMAINS & SIDEBAR
          ===================================================================== */}
      <section className={styles.bodySection}>
        <div className={styles.container}>
          <div className={styles.contentLayout}>
            {/* Left Main Analytical Content */}
            <div className={styles.mainColumn}>
              {/* 1. Extended Instructor Overview */}
              <div className={styles.whiteCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>
                    <BookOpen size={13} />
                    <span>Instructor Biography</span>
                  </span>
                  <h2 className={styles.cardTitle}>About {trainer.name}</h2>
                </div>
                <p className={styles.extendedBioText}>{trainer.extendedBio}</p>
              </div>

              {/* 2. Verified Credentials Matrix */}
              <div className={styles.whiteCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>
                    <Award size={13} />
                    <span>Verified Credentials</span>
                  </span>
                  <h2 className={styles.cardTitle}>Certifications &amp; Accreditations</h2>
                </div>

                <div className={styles.certGrid}>
                  {trainer.certBadges.map((cert) => (
                    <div key={cert.code} className={styles.certBadgeCard}>
                      <div className={styles.certIconBox}>
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <h3 className={styles.certCode}>{cert.code}</h3>
                        <p className={styles.certDetail}>{cert.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Technical Focus Domains */}
              <div className={styles.whiteCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>
                    <Cpu size={13} />
                    <span>Core Domains</span>
                  </span>
                  <h2 className={styles.cardTitle}>Key Areas of Expertise</h2>
                </div>

                <div className={styles.domainsList}>
                  {trainer.focusDomains.map((domain, index) => (
                    <div key={domain.title} className={styles.domainCard}>
                      <span className={styles.domainNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className={styles.domainContent}>
                        <h3 className={styles.domainTitle}>{domain.title}</h3>
                        <p className={styles.domainSummary}>{domain.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Practical Training & Lab Mentoring Approach */}
              <div className={styles.whiteCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>
                    <Server size={13} />
                    <span>I-Medita Lab Standards</span>
                  </span>
                  <h2 className={styles.cardTitle}>How {firstName} Mentors Learners</h2>
                </div>

                <ul className={styles.mentoringList}>
                  <li>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>
                      <strong>Live Hardware &amp; Production Topologies:</strong> Hands-on training at
                      I-Medita&apos;s Baner, Pune datacenter racks and live online instructor-led sessions.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>
                      <strong>Real Troubleshooting Scenarios:</strong> Live packet diagnostics, root-cause
                      walkthroughs, and structured exam/interview preparation.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} className={styles.checkIcon} />
                    <span>
                      <strong>Direct Doubt Resolution:</strong> Small batch guidance connecting foundational
                      concepts directly to enterprise production design.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className={styles.sidebarColumn} aria-label="Faculty Summary and Actions">
              <div className={styles.sidebarCard}>
                <h2 className={styles.sidebarTitle}>Faculty Dossier Summary</h2>

                <dl className={styles.summaryList}>
                  <div className={styles.summaryRow}>
                    <dt>Instructor</dt>
                    <dd>{trainer.name}</dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Experience</dt>
                    <dd>{trainer.experience}</dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Track</dt>
                    <dd>{trainer.categoryLabel}</dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Training Mode</dt>
                    <dd>Classroom &amp; Live Online</dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Campus</dt>
                    <dd className={styles.campusValue}>
                      <MapPin size={13} />
                      <span>Baner, Pune</span>
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className={styles.sidebarCtaBtn}
                  onClick={() => handleOpenDemo(`Counseling & Demo — ${trainer.name}`)}
                >
                  <PhoneCall size={15} />
                  <span>Book 1-on-1 Counseling / Demo</span>
                </button>
              </div>

              <div className={styles.sidebarCard}>
                <h2 className={styles.sidebarTitle}>Explore Related Training Programs</h2>
                <div className={styles.programLinks}>
                  <Link to="/courses/ccna-training" className={styles.programLinkCard}>
                    <div>
                      <strong>CCNA 200-301 Training</strong>
                      <span>Routing, Switching &amp; Enterprise Core</span>
                    </div>
                    <ArrowUpRight size={15} />
                  </Link>

                  <Link to="/courses/ccna-automation-training" className={styles.programLinkCard}>
                    <div>
                      <strong>CCNA Automation (DevNet)</strong>
                      <span>Python, REST APIs &amp; Ansible Labs</span>
                    </div>
                    <ArrowUpRight size={15} />
                  </Link>

                  <Link to="/contact" className={styles.programLinkCard}>
                    <div>
                      <strong>Admissions &amp; Batch Schedule</strong>
                      <span>Talk to our Pune Academic Desk</span>
                    </div>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BOTTOM FACULTY DIRECTORY STRIP (SWITCH TO ANY OF THE 11 TRAINERS)
          ===================================================================== */}
      <section className={styles.allMentorsStrip} aria-label="Browse All Elite Faculty Mentors">
        <div className={styles.container}>
          <div className={styles.stripHeader}>
            <div>
              <span className={styles.stripEyebrow}>Complete Academy Roster</span>
              <h2 className={styles.stripHeading}>Meet All {trainersData.length} Verified Instructors</h2>
            </div>
            <Link to="/trainers" className={styles.viewAllBtn}>
              <ArrowLeft size={14} />
              <span>View Interactive Faculty Roster</span>
            </Link>
          </div>

          <div className={styles.miniRosterGrid}>
            {trainersData.map((t) => {
              const isCurrent = t.id === trainer.id;
              return (
                <Link
                  key={t.id}
                  to={`/trainers/${t.id}`}
                  className={`${styles.miniMentorCard} ${
                    isCurrent ? styles.miniMentorCardActive : ''
                  }`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  <img src={t.imageUrl} alt={t.name} className={styles.miniAvatar} />
                  <div className={styles.miniMeta}>
                    <strong className={styles.miniName}>{t.name}</strong>
                    <span className={styles.miniBadge}>{getShortBadge(t)}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TrainerProfilePage;
