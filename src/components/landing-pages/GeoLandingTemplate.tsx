import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  FileCheck2,
  Flame,
  GitFork,
  Globe,
  Laptop,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Network,
  PhoneCall,
  Route,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  User,
  Users
} from 'lucide-react';
import { GeoBenefitItem, GeoLandingPageData } from '../../types/geoLanding';
import { getCourseBySlug, getRelatedCoursesFor } from '../../data/courses';
import { Course } from '../../types/course';
import { safeJsonLd, trackLandingEvent, upsertCanonical, upsertMeta } from '../../utils/seoHelpers';
import {
  getGeoCareerSteps,
  getGeoComparisonConfig,
  getGeoConciseText,
  getGeoTerminalConfig,
  keepGeoHyphensTogether,
  mapGeoFaqsForReader,
  splitGeoHeroHeadline,
  truncateAtWord
} from '../../utils/geoDomainHelpers';
import { LogoMarquee } from '../marquee/LogoMarquee';
import { CourseStickyNav } from '../navigation/CourseStickyNav';
import { submitEnquiry, type EnquirySubmissionResult } from '../../utils/enquiryClient';
import { getTurnstileSiteKey, TurnstileWidget } from '../contact/TurnstileWidget';
import { CourseCurriculum } from '../courses/CourseCurriculum';
import { TrainersSection } from '../trainers/TrainersSection';
import { ComparisonSection } from '../comparison/ComparisonSection';
import { CareerGrowthRoadmap } from '../career/CareerGrowthRoadmap';
import { CampusLife } from '../campus/CampusLife';
import { PlacementPartners } from '../partners/PlacementPartners';
import { GoogleReviews } from '../reviews/GoogleReviews';
import { CCNAFaqSection } from '../faq/CCNAFaqSection';
import styles from '../../pages/CCNACoursePage.module.css';
import relStyles from '../courses/RelatedPrograms.module.css';

interface GeoLandingTemplateProps {
  data: GeoLandingPageData;
  onOpenDemo: (courseLabel?: string) => void;
}

const SQUIRCLE_GRADIENTS = [
  'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
  'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
  'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
];

const BENEFIT_ICONS: Record<GeoBenefitItem['iconKey'], React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>> = {
  mentor: Users,
  lab: Server,
  cert: Award,
  support: ShieldCheck,
  career: Briefcase,
  schedule: Clock
};

function getRelatedCourseVisual(rc: Course): string {
  const localSvgMap: Record<string, string> = {
    'ccna-training': '/assets/courses/ccna-200-301.svg',
    'ccna-automation-training': '/assets/courses/ccna-200-301.svg',
    'cisco-devnet-associate-training': '/assets/courses/ccna-200-301.svg',
    'ccnp-training': '/assets/courses/ccnp-enterprise.svg',
    'ccie-training': '/assets/courses/ccie-enterprise.svg',
    'ccnp-security-training': '/assets/courses/cisco-ftd.svg',
    'ccie-security-training': '/assets/courses/cisco-ftd.svg',
    'cisco-ise-training': '/assets/courses/cisco-asa.svg',
    'vpn-training': '/assets/courses/cisco-ftd.svg',
    'sd-wan-training': '/assets/courses/cisco-sdwan.svg',
    'cisco-sda-training': '/assets/courses/cisco-sdaccess.svg',
    'palo-alto-firewall-training': '/assets/courses/palo-alto-pcnse.svg',
    'fortinet-firewall-training': '/assets/courses/fortinet-nse.svg',
    'checkpoint-firewall-training': '/assets/courses/checkpoint-ccse.svg',
    'multi-vendor-training': '/assets/courses/multivendor-firewall.svg',
    'f5-training': '/assets/courses/f5-load-balancer.svg',
    'ethical-hacking-training': '/assets/courses/ceh-ethical-hacking.svg',
    'aws-solution-architect-associate-training': '/assets/courses/aws-solutions-architect.svg',
    'aws-advanced-networking-specialty': '/assets/courses/aws-advanced-networking.svg',
    'ansible-for-network-engineers': '/assets/courses/cisco-sdwan.svg',
    'ansible-network-automation-training': '/assets/courses/ccnp-enterprise.svg',
    'job-guaranteed-training-for-network-engineers': '/assets/courses/job-guaranteed-network.svg',
    'job-guaranteed-training-for-cyber-security-engineers': '/assets/courses/job-guaranteed-cyber.svg'
  };
  return localSvgMap[rc.slug] || rc.heroImage;
}

const mapGeoModeToContactMode = (mode?: string): string =>
  mode && mode.toLowerCase().includes('classroom')
    ? 'Classroom (Pune Center)'
    : 'Online Live Interactive';

export const GeoLandingTemplate: React.FC<GeoLandingTemplateProps> = ({ data, onOpenDemo }) => {
  const [activeRoadmapStage, setActiveRoadmapStage] = useState(0);
  const [activeSlice, setActiveSlice] = useState(0);
  const [activeLabCatIdx, setActiveLabCatIdx] = useState(0);

  // Hero Lead Form State (Matches Global CourseDetailTemplate / Contact HubSpot Schema + Geo Enquiry Dispatch)
  const [heroForm, setHeroForm] = useState({
    name: '',
    email: '',
    phone: '',
    mode: mapGeoModeToContactMode(data.defaultModeOption)
  });
  const [heroError, setHeroError] = useState<string | null>(null);
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroLoading, setHeroLoading] = useState(false);
  const [heroResult, setHeroResult] = useState<EnquirySubmissionResult | null>(null);
  const [heroCaptchaToken, setHeroCaptchaToken] = useState('');
  const [heroCaptchaReset, setHeroCaptchaReset] = useState(0);

  const slicesDeckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    document.title = data.seoTitle;
    upsertMeta('name', 'description', data.metaDescription);
    upsertMeta('property', 'og:title', data.ogTitle);
    upsertMeta('property', 'og:description', data.ogDescription);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', data.canonicalUrl);
    upsertMeta('property', 'og:image', data.heroImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', data.ogTitle);
    upsertMeta('name', 'twitter:description', data.ogDescription);
    upsertCanonical(data.canonicalUrl);

    trackLandingEvent('landing_page_view', {
      pageKey: data.key,
      slug: data.slug,
      city: data.cityName,
      course: data.courseShortName
    });
  }, [data]);

  // Lenis wheel isolation inside active slice body
  useEffect(() => {
    const deck = slicesDeckRef.current;
    if (!deck) return;
    const handleWheel = (e: WheelEvent) => {
      const activeCard = deck.querySelector(`.${styles.sliceColActive}`);
      if (!activeCard || !activeCard.contains(e.target as Node)) return;
      const scrollEl = activeCard.querySelector(`.${styles.sliceBodyScroll}`) as HTMLElement | null;
      if (!scrollEl) return;
      const { scrollTop, scrollHeight, clientHeight } = scrollEl;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 4) return;
      const delta = e.deltaY;
      if ((delta > 0 && scrollTop < maxScroll - 2) || (delta < 0 && scrollTop > 2)) {
        e.preventDefault();
        e.stopPropagation();
        scrollEl.scrollTop += delta;
      }
    };
    deck.addEventListener('wheel', handleWheel, { passive: false });
    return () => deck.removeEventListener('wheel', handleWheel);
  }, [activeSlice]);

  const handleOpenCourseDemo = (source?: string) => {
    trackLandingEvent('cta_click', {
      pageKey: data.key,
      label: source || data.primaryCtaLabel
    });
    onOpenDemo(source || `${data.courseShortName} (${data.cityName})`);
  };

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.name.trim() || heroForm.name.trim().length < 2) {
      setHeroError('Please enter your full name.');
      return;
    }
    if (!heroForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(heroForm.email.trim())) {
      setHeroError('Please enter a valid email address.');
      return;
    }
    const cleanDigits = heroForm.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanDigits)) {
      setHeroError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (getTurnstileSiteKey() && !heroCaptchaToken) {
      setHeroError('Please complete the security verification check.');
      return;
    }
    setHeroError(null);
    setHeroLoading(true);
    trackLandingEvent('enquiry_form_submit', {
      pageKey: data.key,
      course: data.defaultCourseOption,
      mode: heroForm.mode,
      location: data.defaultLocation
    });
    const result = await submitEnquiry({
      formType: 'contact',
      name: heroForm.name.trim(),
      email: heroForm.email.trim(),
      phone: `+91 ${cleanDigits}`,
      course: data.defaultCourseOption,
      mode: heroForm.mode,
      message: `[Location: ${data.cityName}] ${data.defaultCourseOption} enquiry (${heroForm.mode}).`,
      sourceUrl: data.canonicalUrl,
      ...(heroCaptchaToken ? { captchaToken: heroCaptchaToken } : {})
    });
    setHeroLoading(false);
    setHeroCaptchaReset((c) => c + 1);
    if (!result.persisted && result.httpStatus && result.httpStatus >= 400 && result.httpStatus < 500) {
      setHeroError(result.statusMessage);
      return;
    }
    setHeroResult(result);
    setHeroSubmitted(true);
  };

  const headlineParts = useMemo(() => splitGeoHeroHeadline(data.h1), [data.h1]);
  const compactDuration = useMemo(
    () => (data.durationBadge || 'Flexible').split('(')[0].trim(),
    [data.durationBadge]
  );
  const compactHours = useMemo(
    () => (data.totalHoursLabel || 'Practical Training').split('•')[0].trim(),
    [data.totalHoursLabel]
  );

  const curriculumModulesForAccordion = useMemo(
    () =>
      data.modules.map((mod, idx) => ({
        id: `${data.key}-mod-${idx + 1}`,
        module: mod.moduleCode || `Module ${String(idx + 1).padStart(2, '0')}`,
        title: mod.title,
        description: mod.summary,
        topics: mod.topics
      })),
    [data]
  );

  // 5-Stage Learning Roadmap localized strictly to this geo landing page
  const roadmapStages = useMemo(() => {
    const modeNote = data.hasLocalClassroom
      ? 'Classroom sessions at Baner, Pune campus or live online interactive cohorts'
      : `Interactive live online sessions accessible from ${data.cityName} & nationwide`;

    return [
      {
        stageNum: '01',
        stageLabel: 'STAGE 01',
        tabTitle: 'Core Foundations',
        tabIcon: BookOpen,
        tag: 'Instructor-Led Learning',
        heading: `${data.courseShortName} Core Architecture`,
        description: `Structured live mentor-led sessions covering ${data.modules[0]?.title || data.courseShortName} through interactive walkthroughs and real engineering context.`,
        checklist: [
          data.modules[0]?.summary || `${data.totalHoursLabel} structured blueprint mastery`,
          modeNote,
          'Recorded lecture archive on the learning portal for anytime revision'
        ]
      },
      {
        stageNum: '02',
        stageLabel: 'STAGE 02',
        tabTitle: 'Practical Labs',
        tabIcon: Server,
        tag: 'Hands-On Execution',
        heading: data.labHeading || 'Guided Lab Configurations',
        description:
          data.labSubheading ||
          `Apply concepts directly inside practical labs designed for ${data.courseShortName} (${data.cityName}).`,
        checklist: data.labFacilities.slice(0, 3)
      },
      {
        stageNum: '03',
        stageLabel: 'STAGE 03',
        tabTitle: 'Troubleshooting',
        tabIcon: FileCheck2,
        tag: 'Scenario Drills',
        heading: 'Lab Assignments & Verification',
        description:
          'Practice systematic debugging and configuration exercises mirroring enterprise deployment and operational troubleshooting checks.',
        checklist: [
          ...(data.labEquipment.slice(0, 2).map((eq) => `Hands-on work across ${eq}`)),
          'Direct mentor doubt resolution and step-by-step configuration feedback'
        ]
      },
      {
        stageNum: '04',
        stageLabel: 'STAGE 04',
        tabTitle: 'Interview Prep',
        tabIcon: Mic,
        tag: 'Career Readiness',
        heading: 'Resume & Technical Interview Prep',
        description: `Prepare confidently for screening interviews targeting ${data.careerRoles.slice(0, 2).join(' & ')} roles.`,
        checklist: [
          'Technical interview question walkthroughs and mock interview drills',
          'Resume structure feedback highlighting real lab projects',
          `Role alignment mapped across ${data.cityName} & India hiring ecosystems`
        ]
      },
      {
        stageNum: '05',
        stageLabel: 'STAGE 05',
        tabTitle: 'Certification',
        tabIcon: Award,
        tag: 'Target Blueprint',
        heading: data.examAlignment,
        description: `Bridge practical lab speed directly with official exam objectives (${data.examAlignment}) and ongoing career growth.`,
        checklist: [
          `Aligned with ${data.examAlignment}`,
          data.batchScheduleSummary,
          `Includes access to full global ${data.globalCourseLabel} syllabus resources`
        ]
      }
    ];
  }, [data]);

  // Hands-on lab categories derived from data.modules + palette
  const labCategories = useMemo(() => {
    const palette = [
      { color: '#0284c7', badgeBg: '#f0f9ff', border: '#bae6fd', icon: Terminal },
      { color: '#2563eb', badgeBg: '#eff6ff', border: '#bfdbfe', icon: Route },
      { color: '#059669', badgeBg: '#f0fdf4', border: '#bbf7d0', icon: GitFork },
      { color: '#e11d48', badgeBg: '#fff1f2', border: '#fecdd3', icon: ShieldCheck },
      { color: '#d97706', badgeBg: '#fffbeb', border: '#fde68a', icon: Cpu }
    ];
    return data.modules.slice(0, 5).map((mod, idx) => {
      const p = palette[idx % palette.length];
      return {
        id: `${data.key}-lab-${idx}`,
        title: mod.title,
        badge: mod.moduleCode,
        icon: p.icon,
        color: p.color,
        badgeColor: p.badgeBg,
        borderColor: p.border,
        cliSummary: mod.summary,
        items: mod.topics.slice(0, 5)
      };
    });
  }, [data]);

  const terminalInfo = useMemo(() => {
    const base = getGeoTerminalConfig(data);
    const activeCat = labCategories[activeLabCatIdx];
    if (!activeCat) return base;
    return {
      ...base,
      banner2: `# Active Lab Focus: ${activeCat.title} (${activeCat.badge})`
    };
  }, [data, labCategories, activeLabCatIdx]);

  const comparisonConfig = useMemo(() => getGeoComparisonConfig(data), [data]);
  const careerSteps = useMemo(() => getGeoCareerSteps(data), [data]);
  const mappedFaqs = useMemo(() => mapGeoFaqsForReader(data.faqs), [data.faqs]);

  // Contextual global course + up to 2 companion global courses (preserving standalone boundary)
  const contextualGlobalCourses = useMemo(() => {
    const primary = getCourseBySlug(data.globalCourseSlug);
    if (!primary) return [];
    const related = getRelatedCoursesFor(primary).filter((c) => c.slug !== primary.slug);
    return [primary, ...related].slice(0, 3);
  }, [data.globalCourseSlug]);

  const stickyNavItems = useMemo(
    () => [
      { id: 'overview', label: 'Overview', icon: Layers },
      { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
      { id: 'trainers', label: 'Trainers', icon: Users },
      { id: 'batches', label: 'Modes', icon: Calendar },
      { id: 'reviews', label: 'Reviews', icon: Star },
      { id: 'faq', label: 'FAQ', icon: Sparkles }
    ],
    []
  );

  // Schemas
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'I-Medita Learning Solutions Private Limited',
    url: 'https://www.imedita.com/',
    logo: 'https://imeditaoffload.s3.ap-south-1.amazonaws.com/wp-content/uploads/2023/12/10071337/imedita-logo.png',
    telephone: '+91-8750004411',
    email: 'info@imedita.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Aditi Samruddhi Building, Baner Road, Baner',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411045',
      addressCountry: 'IN'
    }
  };

  const localBusinessSchema =
    data.hasLocalClassroom && data.pageType === 'city-pune'
      ? {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'I-Medita Learning Solutions - Pune Training Centre',
          url: 'https://www.imedita.com/',
          telephone: '+91-8750004411',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '3rd Floor, Aditi Samruddhi Building, Baner Road, Baner',
            addressLocality: 'Pune',
            addressRegion: 'Maharashtra',
            postalCode: '411045',
            addressCountry: 'IN'
          }
        }
      : null;

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: data.courseName,
    description: data.metaDescription,
    url: data.canonicalUrl,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'I-Medita Learning Solutions',
      url: 'https://www.imedita.com/'
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.imedita.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: data.globalCourseLabel,
        item: `https://www.imedita.com/courses/${data.globalCourseSlug}/`
      },
      { '@type': 'ListItem', position: 3, name: data.cityName, item: data.canonicalUrl }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };

  const whatsappDispatchUrl = `https://wa.me/918750004411?text=${encodeURIComponent(
    `Course Enquiry (${data.defaultLocation})\nCourse: ${data.defaultCourseOption}\nPreferred Mode: ${heroForm.mode}\nName: ${heroForm.name.trim()}\nMobile: +91 ${heroForm.phone.trim()}\nEmail: ${heroForm.email.trim()}\nSource: ${data.canonicalUrl}`
  )}`;

  const mailtoDispatchUrl = `mailto:info@imedita.com?subject=${encodeURIComponent(
    `${data.defaultCourseOption} Enquiry — ${data.cityName}`
  )}&body=${encodeURIComponent(
    `Name: ${heroForm.name.trim()}\nMobile: +91 ${heroForm.phone.trim()}\nEmail: ${heroForm.email.trim()}\nCourse: ${data.defaultCourseOption}\nPreferred Mode: ${heroForm.mode}\nLocation: ${data.defaultLocation}`
  )}`;

  const currentStage = roadmapStages[activeRoadmapStage];
  const CurrentStageIcon = currentStage.tabIcon;

  const isBootcamp = data.pageType === 'bootcamp';
  const isLocalPune = data.pageType === 'city-pune';
  const heroArchetypeClass = isBootcamp
    ? styles.geoHeroBootcamp
    : isLocalPune
      ? styles.geoHeroPune
      : styles.geoHeroOnline;

  return (
    <div className={styles.coursePageRoot} id="main-content" itemScope itemType="https://schema.org/Course">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }} />
      {localBusinessSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(localBusinessSchema) }} />
      )}

      {/* =========================================================================
          1. PAGE-ARCHETYPE HERO SECTION (CAMPUS PUNE / LIVE ONLINE / BOOTCAMP)
          ========================================================================= */}
      <header className={`${styles.courseHero} ${heroArchetypeClass}`} role="banner" aria-labelledby="geo-hero-h1">
        <div className={styles.glowOrbBlue} aria-hidden="true" />
        <div className={styles.glowOrbOrange} aria-hidden="true" />
        <div className={styles.heroGridOverlay} aria-hidden="true" />

        <div className={styles.container}>
          {/* Breadcrumbs */}
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
            <ol style={{ display: 'contents', listStyle: 'none', margin: 0, padding: 0 }}>
              <li style={{ display: 'inline' }}>
                <Link to="/" className={styles.breadcrumbLink}>Home</Link>
              </li>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <li style={{ display: 'inline' }}>
                <Link
                  to={`/courses/${data.globalCourseSlug}/`}
                  className={styles.breadcrumbLink}
                  onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: data.globalCourseSlug })}
                >
                  {data.globalCourseLabel}
                </Link>
              </li>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <li style={{ display: 'inline' }}>
                <span className={styles.breadcrumbCurrent} aria-current="page">
                  {data.courseShortName} ({data.cityName})
                </span>
              </li>
            </ol>
          </nav>

          <div className={styles.heroSplit}>
            {/* Left Column: Location-Specific Course Value Prop */}
            <div className={styles.heroLeft}>
              <div className={styles.ratingBadge} aria-label={`${data.categoryLabel} in ${data.cityName}`}>
                <div className={styles.liveStatusDotWrap} aria-hidden="true">
                  <span className={styles.livePulseRing} />
                  <span className={styles.liveStatusDot} />
                </div>
                <div className={styles.starRow} aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className={styles.ratingStar} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <span className={styles.ratingBadgeText}>
                  <strong>
                    {isBootcamp
                      ? 'Accelerated Bootcamp'
                      : isLocalPune
                        ? 'Pune Campus + Online'
                        : `Live Online for ${data.cityName}`}
                  </strong>{' '}
                  · <strong>{data.categoryLabel}</strong>
                </span>
                <span className={styles.verifiedPartnerBadge}>
                  <CheckCircle2 size={12} className={styles.verifiedIcon} aria-hidden="true" />
                  <span>{data.hasLocalClassroom ? 'Baner Campus Open' : '24×7 Remote Racks'}</span>
                </span>
              </div>

              <h1
                className={styles.heroHeading}
                id="geo-hero-h1"
                itemProp="name"
                style={
                  data.h1.length > 52
                    ? { fontSize: 'clamp(1.58rem, 3.05vw, 2.55rem)', lineHeight: 1.18 }
                    : undefined
                }
              >
                {headlineParts.prefix ? `${headlineParts.prefix} ` : ''}
                <span className={isBootcamp ? styles.geoHighlightAmber : styles.geoHighlightAccent}>
                  {headlineParts.highlight}
                </span>
                {headlineParts.suffix ? ` ${headlineParts.suffix}` : ''}
              </h1>

              <p className={styles.heroSubtext} itemProp="description">
                {data.heroSummary}
              </p>

              {/* 2x2 Glass Micro-Cards matching Global Course UI */}
              <div className={styles.heroStatsCards} role="group" aria-label="Verified Program Highlights">
                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Clock size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>{compactDuration}</span>
                    <span className={styles.statCardLabel}>{compactHours}</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><MapPin size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>
                      {data.hasLocalClassroom ? 'Pune Classroom' : 'Live Online'}
                    </span>
                    <span className={styles.statCardLabel}>
                      {data.hasLocalClassroom ? '+ Live Interactive' : `For ${data.cityName}`}
                    </span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Server size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>24×7 Access</span>
                    <span className={styles.statCardLabel}>Practical Lab Pods</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Award size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>
                      {data.modules.length} {data.modules.length === 1 ? 'Module' : 'Tracks'}
                    </span>
                    <span className={styles.statCardLabel}>
                      {truncateAtWord(data.examAlignment, 38)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Urgency & Contextual Global Link Strip */}
              <div className={styles.urgencyStrip} style={{ flexWrap: 'wrap', rowGap: '0.45rem' }}>
                <div className={styles.urgencyRadar}>
                  <span className={styles.urgencyRadarPing} />
                  <span className={styles.urgencyRadarDot} />
                </div>
                <span className={styles.urgencyText}>
                  <strong className={styles.urgencyStrong}>{data.primaryCtaLabel}</strong> ·{' '}
                  <Link
                    to={`/courses/${data.globalCourseSlug}/`}
                    style={{ color: '#7dd3fc', textDecoration: 'underline', textUnderlineOffset: '3px', fontWeight: 600 }}
                    onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: data.globalCourseSlug })}
                  >
                    {data.secondaryCtaLabel}{'\u00A0'}→
                  </Link>
                </span>
              </div>
            </div>

            {/* Right Column: Floating Lead Capture Form Card (Exact CCNA Master Style) */}
            <div className={styles.heroRight}>
              <div className={styles.leadCard} id="enquiry-form-card">
                <div className={styles.leadCardTopGlow} />

                {heroSubmitted ? (
                  <div className={styles.formSuccessState} role="status" aria-live="polite">
                    <div className={styles.successIconCircle}>
                      <Check size={28} />
                    </div>
                    <h3 className={styles.successTitle}>
                      {heroResult?.persisted ? 'Demo Request Received!' : 'CRM Not Connected — Send Manually'}
                    </h3>
                    <p className={styles.successMsg}>
                      {heroResult?.persisted ? (
                        <>
                          Thank you, <strong>{heroForm.name}</strong>. Your enquiry for{' '}
                          <strong>{data.defaultCourseOption}</strong> ({data.cityName}) has been received
                          {heroResult.referenceId ? ` (Ref: ${heroResult.referenceId})` : ''}. You may also message us below:
                        </>
                      ) : (
                        <>
                          Thank you, <strong>{heroForm.name}</strong>. Automated CRM storage is inactive in this preview, so your details were not saved remotely. Send your enquiry for{' '}
                          <strong>{data.defaultCourseOption}</strong> ({data.cityName}) directly to I&#8209;Medita Admissions below:
                        </>
                      )}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '12px' }}>
                      <a
                        href={heroResult?.whatsappUrl || whatsappDispatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.resetBtn}
                        style={{
                          background: '#16a34a',
                          color: '#fff',
                          borderColor: '#16a34a',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          textDecoration: 'none'
                        }}
                        onClick={() => trackLandingEvent('whatsapp_click', { pageKey: data.key, source: 'enquiry_dispatch' })}
                      >
                        <MessageSquare size={14} aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={heroResult?.mailtoUrl || mailtoDispatchUrl}
                        className={styles.resetBtn}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                        onClick={() => trackLandingEvent('cta_click', { pageKey: data.key, action: 'mailto_dispatch' })}
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                    </div>
                    <a
                      href="tel:+918750004411"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: '#0066cc',
                        textDecoration: 'none',
                        marginBottom: '10px'
                      }}
                      onClick={() => trackLandingEvent('phone_click', { pageKey: data.key, source: 'enquiry_dispatch' })}
                    >
                      <PhoneCall size={14} aria-hidden="true" />
                      <span>Or Call Admissions: +91 87500 04411</span>
                    </a>
                    <br />
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => {
                        setHeroSubmitted(false);
                        setHeroResult(null);
                        setHeroForm({
                          name: '',
                          email: '',
                          phone: '',
                          mode: mapGeoModeToContactMode(data.defaultModeOption)
                        });
                      }}
                    >
                      Edit Enquiry Details
                    </button>
                  </div>
                ) : (
                  <>
                    <div className={styles.leadPill}>
                      <Flame size={13} className={styles.leadPillFlame} />
                      <span>FREE DEMO &amp; SYLLABUS · {data.cityName.toUpperCase()}</span>
                    </div>

                    <h2 className={styles.leadTitle}>Talk to a Training Expert Today</h2>
                    <p className={styles.leadSubtitle}>
                      Get {data.courseShortName} batch timings, lab walkthrough &amp; transparent fee details.
                    </p>

                    <form className={styles.leadForm} onSubmit={handleHeroSubmit} noValidate>
                      <div className={styles.formGroup}>
                        <label htmlFor="geo-hero-name" className={styles.formLabel}>Full Name</label>
                        <div className={styles.inputWrapper}>
                          <User size={16} className={styles.inputIcon} aria-hidden="true" />
                          <input
                            id="geo-hero-name"
                            type="text"
                            name="name"
                            autoComplete="name"
                            required
                            className={styles.formInput}
                            placeholder="e.g. Rahul Sharma"
                            value={heroForm.name}
                            onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="geo-hero-email" className={styles.formLabel}>Email Address</label>
                        <div className={styles.inputWrapper}>
                          <Mail size={16} className={styles.inputIcon} aria-hidden="true" />
                          <input
                            id="geo-hero-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            required
                            className={styles.formInput}
                            placeholder="you@email.com"
                            value={heroForm.email}
                            onChange={(e) => setHeroForm({ ...heroForm, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="geo-hero-phone" className={styles.formLabel}>Phone Number</label>
                        <div className={styles.phoneInputWrapper}>
                          <div className={styles.countryCodeBadge}>
                            <svg width="18" height="13" viewBox="0 0 20 14" fill="none" className={styles.flagSvg} aria-hidden="true">
                              <rect width="20" height="4.66" fill="#FF9933" rx="1" />
                              <rect y="4.66" width="20" height="4.66" fill="#FFFFFF" />
                              <rect y="9.33" width="20" height="4.67" fill="#138808" rx="1" />
                              <circle cx="10" cy="7" r="1.8" stroke="#000080" strokeWidth="0.6" fill="none" />
                              <circle cx="10" cy="7" r="0.4" fill="#000080" />
                            </svg>
                            <span className={styles.countryCode}>+91</span>
                            <div className={styles.codeDivider} />
                          </div>
                          <input
                            id="geo-hero-phone"
                            type="tel"
                            name="tel"
                            autoComplete="tel"
                            inputMode="numeric"
                            required
                            className={styles.phoneInput}
                            placeholder="9876543210"
                            maxLength={10}
                            value={heroForm.phone}
                            onChange={(e) =>
                              setHeroForm({ ...heroForm, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                            }
                          />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="geo-hero-mode" className={styles.formLabel}>Preferred Mode ({data.cityName})</label>
                        <div className={styles.inputWrapper}>
                          <Laptop size={16} className={styles.inputIcon} aria-hidden="true" />
                          <select
                            id="geo-hero-mode"
                            className={styles.formInput}
                            style={{ paddingRight: '1.9rem', textOverflow: 'ellipsis' }}
                            value={heroForm.mode}
                            onChange={(e) => setHeroForm({ ...heroForm, mode: e.target.value })}
                          >
                            {data.hasLocalClassroom && (
                              <option value="Classroom (Pune Center)">Baner, Pune Classroom</option>
                            )}
                            <option value="Online Live Interactive">Live Online + Remote Labs</option>
                            <option value="Corporate Training">Corporate Team Training</option>
                          </select>
                        </div>
                      </div>

                      {getTurnstileSiteKey() && (
                        <TurnstileWidget
                          size="compact"
                          resetSignal={heroCaptchaReset}
                          onTokenChange={(tok) => {
                            setHeroCaptchaToken(tok);
                            if (tok && heroError?.includes('security verification')) setHeroError(null);
                          }}
                        />
                      )}

                      {heroError && (
                        <p role="alert" style={{ color: '#dc2626', fontSize: '0.78rem', fontWeight: 650, margin: '-4px 0 4px' }}>
                          {heroError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={heroLoading}
                        className={styles.heroSubmitBtn}
                        style={data.primaryCtaLabel.length > 26 ? { fontSize: '0.91rem', lineHeight: 1.25 } : undefined}
                      >
                        <span className={styles.btnShimmer} />
                        <span className={styles.btnContent}>
                          <span>{heroLoading ? 'Preparing Request...' : data.primaryCtaLabel}</span>
                          <ArrowRight size={17} className={styles.btnArrow} />
                        </span>
                      </button>

                      <div className={styles.formTrustRow}>
                        <div className={styles.formTrustItem}>
                          <ShieldCheck size={14} className={styles.trustShieldIcon} />
                          <span>No spam · Transparent guidance</span>
                        </div>
                        <div className={styles.formTrustDot}>•</div>
                        <div className={styles.formTrustItem}>
                          <CheckCircle2 size={13} className={styles.trustCheckGreen} />
                          <span>Free Demo</span>
                        </div>
                      </div>

                      <div className={styles.socialProofMini}>
                        <div className={styles.avatarMiniGroup}>
                          <span className={styles.avatarMini} style={{ background: 'linear-gradient(135deg, #0284c7, #0369a1)' }}>RS</span>
                          <span className={styles.avatarMini} style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>AK</span>
                          <span className={styles.avatarMini} style={{ background: 'linear-gradient(135deg, #d97706, #b45309)' }}>PD</span>
                          <span className={styles.avatarMini} style={{ background: 'linear-gradient(135deg, #9333ea, #7e22ce)' }}>VJ</span>
                        </div>
                        <span className={styles.socialProofMiniText}>
                          <strong>Direct Guidance</strong> for {data.courseShortName}
                        </span>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2. ENTERPRISE RECOGNITION (GLOBAL CLIENTS LOGO MARQUEE)
          ========================================================================= */}
      <section aria-label="Corporate Hiring Network and Enterprise Alumni Companies">
        <LogoMarquee />
      </section>

      {/* =========================================================================
          3. COURSE STICKY SUB-NAVBAR
          ========================================================================= */}
      <CourseStickyNav
        items={stickyNavItems}
        courseTitle={`${data.courseShortName} · ${data.cityName}`}
        onOpenDemo={handleOpenCourseDemo}
      />

      {/* =========================================================================
          3B. ARCHETYPE DELIVERY & ACCESS CONTEXT STRIP
          ========================================================================= */}
      <section className={styles.geoDeliveryBand} aria-label="Program Delivery Context">
        <div className={styles.container}>
          <div className={styles.geoDeliveryGrid}>
            {isLocalPune ? (
              <>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowPune}>Physical Campus Location</div>
                  <div className={styles.geoDeliveryValue}>Aditi Samruddhi, Baner Road, Pune</div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowPune}>Campus Lab Floor</div>
                  <div className={styles.geoDeliveryValue}>Mon–Sat 10 AM–7 PM + 24×7 Racks</div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowPune}>Hybrid Flexibility</div>
                  <div className={styles.geoDeliveryValue}>Switch Offline / Online &amp; Replay</div>
                </div>
              </>
            ) : isBootcamp ? (
              <>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowBootcamp}>Bootcamp Cadence</div>
                  <div className={styles.geoDeliveryValue}>
                    {compactDuration} ({compactHours})
                  </div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowBootcamp}>Practical Sprint Ratio</div>
                  <div className={styles.geoDeliveryValue}>Instructor Labs + Guided Mock Scenarios</div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowBootcamp}>Attendance Options</div>
                  <div className={styles.geoDeliveryValue}>Baner Pune Campus or Live Stream</div>
                </div>
              </>
            ) : (
              <>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowOnline}>Remote Cohort Delivery</div>
                  <div className={styles.geoDeliveryValue}>Live Interactive for {data.cityName}</div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowOnline}>Hardware Lab Connectivity</div>
                  <div className={styles.geoDeliveryValue}>24×7 Remote SSH/Console to Pune Racks</div>
                </div>
                <div className={styles.geoDeliveryCard}>
                  <div className={styles.geoDeliveryEyebrowOnline}>Physical Campus Location</div>
                  <div className={styles.geoDeliveryValue}>Pune Offline Lab (No Commute Needed)</div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. OVERVIEW: WHY CHOOSE I-MEDITA (LOCATION-SPECIFIC PILLARS + CTA BANNER)
          ========================================================================= */}
      <section className={styles.overviewSection} id="overview" aria-labelledby="overview-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter} style={{ maxWidth: '880px', margin: '0 auto' }}>
            <div className={styles.overviewPill}>
              <span>{data.categoryLabel} · {data.cityName}</span>
            </div>
            <h2
              className={styles.overviewTitle}
              id="overview-heading"
              style={{
                textWrap: 'balance',
                ...(data.whyHeading.length > 36 ? { fontSize: 'clamp(1.6rem, 2.75vw, 2.25rem)', lineHeight: 1.24 } : {})
              }}
            >
              {keepGeoHyphensTogether(data.whyHeading)}
            </h2>
            <p
              className={styles.overviewSubtext}
              style={{
                maxWidth: '780px',
                color: '#334155',
                fontSize: '1.03rem',
                lineHeight: 1.72,
                fontWeight: 450
              }}
            >
              {data.whySubheading}
            </p>
          </div>

          <div className={styles.advantagesGrid}>
            {data.benefits.map((benefit, idx) => {
              const IconComp = BENEFIT_ICONS[benefit.iconKey] || Server;
              return (
                <article key={idx} className={styles.advantageCard}>
                  <div
                    className={styles.advantageIconSquircle}
                    style={{ background: SQUIRCLE_GRADIENTS[idx % SQUIRCLE_GRADIENTS.length] }}
                    aria-hidden="true"
                  >
                    <IconComp size={24} color="#ffffff" strokeWidth={2.2} />
                  </div>
                  <h3 className={styles.advantageTitle}>{benefit.title}</h3>
                  <p className={styles.advantageDesc} style={{ color: '#334155', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Bottom Dark Navy Banner matching CCNA Master */}
          <div className={styles.overviewCtaBanner}>
            <div className={styles.overviewCtaContent}>
              <h3 className={styles.overviewCtaHeading}>
                Want Clarity on {data.courseShortName} in {data.cityName}?
              </h3>
              <p className={styles.overviewCtaDesc}>
                Attend a free interactive demo session, review the complete module structure, inspect lab workflows, and discuss batch schedules before enrolling.
              </p>
            </div>
            <button
              type="button"
              className={styles.overviewCtaBtn}
              onClick={() => handleOpenCourseDemo(`${data.courseShortName} (${data.cityName}) Demo`)}
            >
              {data.primaryCtaLabel} →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. KEY LEARNING HIGHLIGHTS (LOCATION SYLLABUS TRACK CARDS)
          ========================================================================= */}
      {data.modules.length > 0 && (
        <section className={styles.curriculumSection} id="curriculum" aria-labelledby="curriculum-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderCenter}>
              <div className={styles.curriculumPill}>
                <Sparkles size={13} className={styles.pillSparkle} aria-hidden="true" />
                <span>{data.examAlignment}</span>
              </div>
              <h2 className={styles.curriculumHeading} id="curriculum-heading">
                {keepGeoHyphensTogether(data.curriculumHeading)}
              </h2>
              <p className={styles.curriculumSubtext}>{data.curriculumSubheading}</p>
            </div>

            <div className={styles.curriculumGrid}>
              {data.modules.map((mod, idx) => {
                const outcomeIcons = [Network, Globe, Server, GitFork, Route, Layers, ShieldCheck, Cpu];
                const IconComp = outcomeIcons[idx % outcomeIcons.length];
                return (
                  <article key={idx} className={styles.curriculumCard}>
                    <div className={styles.cardTopRow}>
                      <div className={styles.curriculumIconWrap} aria-hidden="true">
                        <IconComp size={22} color="#ffffff" strokeWidth={2.2} />
                      </div>
                      <span className={styles.moduleBadge}>{mod.moduleCode}</span>
                    </div>

                    <h3 className={styles.curriculumCardTitle}>{mod.title}</h3>
                    <p className={styles.curriculumCardDesc}>{mod.summary}</p>

                    <div className={styles.tagsRow}>
                      {mod.topics.slice(0, 3).map((t, tIdx) => (
                        <span key={tIdx} className={styles.microTag}>
                          {getGeoConciseText(t, 44)}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <span className={styles.labBadge}>
                        <span className={styles.greenPulseDot} aria-hidden="true" />
                        <span>{mod.topics.length} Core Topics</span>
                      </span>
                      <ArrowUpRight size={14} className={styles.cardArrow} aria-hidden="true" />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className={styles.curriculumFooterBanner}>
              <div className={styles.footerBannerLeft}>
                <div className={styles.footerBannerIcon}>
                  <CheckCircle2 size={24} color="#0066cc" />
                </div>
                <div>
                  <h4 className={styles.footerBannerTitle}>
                    Need the Complete Global {data.globalCourseLabel} Syllabus?
                  </h4>
                  <p className={styles.footerBannerSubtext}>
                    Inspect every module below or jump to the full global course specification for day-by-day lab topics.
                  </p>
                </div>
              </div>
              <div className={styles.footerBannerActions}>
                <a href="#syllabus" className={styles.viewSyllabusBtn}>
                  <span>View Module Breakdown</span>
                  <ArrowDown size={14} />
                </a>
                <Link
                  to={`/courses/${data.globalCourseSlug}/`}
                  className={styles.downloadBrochureBtn}
                  style={{ textDecoration: 'none' }}
                  onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: data.globalCourseSlug })}
                >
                  <BookOpen size={14} />
                  <span>{data.secondaryCtaLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          6. STEP-BY-STEP LEARNING ROADMAP
          ========================================================================= */}
      <section className={styles.roadmapSection} id="learning-roadmap" aria-labelledby="roadmap-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <div className={styles.roadmapPill}>
              <span>Structured 5-Stage Learning Path</span>
            </div>
            <h2 className={styles.roadmapHeading} id="roadmap-heading">
              Your Step-by-Step Journey in<br />{data.courseShortName} ({data.cityName})
            </h2>
            <p className={styles.roadmapSubtext}>
              Progress systematically from foundational architecture concepts and practical labs to interview and certification readiness.
            </p>
          </div>

          <div className={styles.stepperTrack} role="tablist" aria-label="Roadmap Stepper Progression">
            {roadmapStages.map((st, i) => {
              const isCompleted = i <= activeRoadmapStage;
              const isCurrent = i === activeRoadmapStage;
              return (
                <React.Fragment key={st.stageNum}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className={`${styles.stepNode} ${isCurrent ? styles.stepNodeActive : ''} ${isCompleted ? styles.stepNodeDone : ''}`}
                    onClick={() => setActiveRoadmapStage(i)}
                    aria-label={`Stage ${st.stageNum}: ${st.tabTitle}`}
                  >
                    <span>{st.stageNum}</span>
                  </button>
                  {i < roadmapStages.length - 1 && (
                    <div className={`${styles.stepLine} ${i < activeRoadmapStage ? styles.stepLineDone : ''}`} aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className={styles.stageTabsGrid} role="tablist" aria-label="5 Stage Tab Selector">
            {roadmapStages.map((st, i) => {
              const isActive = i === activeRoadmapStage;
              const TabIcon = st.tabIcon;
              return (
                <button
                  key={st.stageNum}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.stageTabCard} ${isActive ? styles.stageTabActive : ''}`}
                  onClick={() => setActiveRoadmapStage(i)}
                >
                  <span className={styles.stageTabLabel}>{st.stageLabel}</span>
                  <div className={styles.stageTabIconWrap} aria-hidden="true"><TabIcon size={22} /></div>
                  <span className={styles.stageTabTitle}>{st.tabTitle}</span>
                </button>
              );
            })}
          </div>

          <article key={currentStage.stageNum} className={styles.roadmapActiveCard} role="tabpanel">
            <div className={styles.roadmapCardBody}>
              <div className={styles.roadmapCardLeft}>
                <span className={styles.roadmapBigNum} aria-hidden="true">{currentStage.stageNum}</span>
                <div className={styles.roadmapStageIconBox} aria-hidden="true">
                  <CurrentStageIcon size={24} color="#0066cc" />
                </div>
              </div>
              <div className={styles.roadmapCardRight}>
                <span className={styles.roadmapStageTag}>{currentStage.tag}</span>
                <h3 className={styles.roadmapStageHeading}>{currentStage.heading}</h3>
                <p className={styles.roadmapStageDesc}>{currentStage.description}</p>
                <ul className={styles.roadmapChecklist}>
                  {currentStage.checklist.map((item, idx) => (
                    <li key={idx} className={styles.roadmapCheckItem}>
                      <CheckCircle2 size={18} className={styles.checkIcon} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.roadmapCardNav}>
              <button
                type="button"
                className={styles.prevBtn}
                onClick={() => setActiveRoadmapStage((p) => Math.max(0, p - 1))}
                disabled={activeRoadmapStage === 0}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className={styles.stageProgressText}>
                Stage {activeRoadmapStage + 1} of {roadmapStages.length}
              </span>
              <button
                type="button"
                className={styles.nextBtn}
                onClick={() => {
                  if (activeRoadmapStage < roadmapStages.length - 1) {
                    setActiveRoadmapStage((p) => p + 1);
                  } else {
                    handleOpenCourseDemo(`${data.courseShortName} Roadmap Demo`);
                  }
                }}
              >
                <span>{activeRoadmapStage === roadmapStages.length - 1 ? data.primaryCtaLabel : 'Next'}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>

          <div className={styles.roadmapCtaBanner}>
            <div className={styles.roadmapCtaLeft}>
              <span className={styles.roadmapCtaPill}>Ready to explore {data.courseShortName}?</span>
              <h3 className={styles.roadmapCtaHeading}>Attend a Free Demo Session Before Enrolling</h3>
              <p className={styles.roadmapCtaSubtext}>
                Meet our certified faculty, preview lab exercises, and verify weekday or weekend availability for {data.cityName}.
              </p>
            </div>
            <button
              type="button"
              className={styles.roadmapCtaBtn}
              onClick={() => handleOpenCourseDemo(`${data.courseShortName} (${data.cityName}) Free Demo`)}
            >
              Book a Free Demo →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. DETAILED SYLLABUS ACCORDION + 6-SLICE OVERVIEW DECK + HANDS-ON LABS
          ========================================================================= */}
      <div id="syllabus">
        {curriculumModulesForAccordion.length > 0 && (
          <CourseCurriculum
            key={data.key}
            courseKey={data.key}
            heading={data.curriculumHeading}
            subtext={`${data.durationBadge} • ${data.totalHoursLabel} — ${data.curriculumSubheading}`}
            modules={curriculumModulesForAccordion}
          />
        )}

        {/* 6-Slice Expanding Overview Showcase (Matches CourseDetailTemplate UI 100%) */}
        <section id="course-overview-section" className={styles.slicesSection}>
          <div className={styles.container}>
            <div className={styles.slicesHeader}>
              <span className={styles.slicesPill}>
                <BookOpen size={13} />
                <span>{data.courseShortName.toUpperCase()} • {data.cityName.toUpperCase()} OVERVIEW</span>
              </span>
              <h2 className={styles.slicesHeading}>{data.overviewHeading}</h2>
              <p className={styles.slicesSubtext}>{data.overviewLead}</p>
            </div>

            <div className={styles.slicesPillBar} role="tablist">
              {[
                { label: '01. Course Overview', icon: Globe },
                { label: '02. Who Should Enroll', icon: Users },
                { label: '03. Pre-Requisites', icon: ShieldCheck },
                { label: '04. Career Roles', icon: Briefcase },
                { label: '05. Labs & Tools', icon: Server },
                { label: '06. Program & Exam Specs', icon: Award }
              ].map((tab, idx) => {
                const TabIcon = tab.icon;
                const isTabActive = activeSlice === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isTabActive}
                    className={`${styles.slicesPillBtn} ${isTabActive ? styles.slicesPillBtnActive : ''}`}
                    onClick={() => setActiveSlice(idx)}
                  >
                    <TabIcon size={14} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.slicesDeck} ref={slicesDeckRef} data-lenis-prevent>
              {/* Panel 0: Overview + AEO Quick Answers */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 0 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(0)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 0}>
                  <div className={styles.sliceRailNum}>01</div>
                  <div className={styles.sliceRailIcon}><Globe size={18} /></div>
                  <span className={styles.sliceRailText}>Course Overview</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 0}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>01 • {data.cityName} Overview</span>
                    <h3 className={styles.sliceTitle}>{data.overviewHeading}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    {data.overviewParagraphs.map((para, pIdx) => (
                      <p key={`cp-${pIdx}`} className={styles.sliceParagraph} style={{ color: '#334155', lineHeight: 1.7 }}>
                        {para}
                      </p>
                    ))}
                    {data.aeoAnswers.length > 0 && (
                      <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.75rem' }}>
                        {data.aeoAnswers.map((qa, qaIdx) => (
                          <div
                            key={`aeo-${qaIdx}`}
                            style={{
                              padding: '0.9rem 1.05rem',
                              background: '#f8fafc',
                              border: '1px solid #bfdbfe',
                              borderRadius: '0.65rem'
                            }}
                          >
                            <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 750, color: '#0b1f3a' }}>
                              {qa.question}
                            </h4>
                            <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: 1.6 }}>
                              {qa.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Panel 1: Who Should Enroll */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 1 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(1)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 1}>
                  <div className={styles.sliceRailNum}>02</div>
                  <div className={styles.sliceRailIcon}><Users size={18} /></div>
                  <span className={styles.sliceRailText}>Who Should Enroll</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 1}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>02 • Target Audience</span>
                    <h3 className={styles.sliceTitle}>Who Should Attend {data.courseShortName} ({data.cityName})?</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceAudienceGrid}>
                      {data.targetAudience.map((aud, aIdx) => (
                        <div key={aIdx} className={styles.sliceAudienceItem}>
                          <div className={styles.sliceCheck}><Check size={11} color="#ffffff" strokeWidth={3} /></div>
                          <span>{aud}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 2: Pre-Requisites */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 2 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(2)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 2}>
                  <div className={styles.sliceRailNum}>03</div>
                  <div className={styles.sliceRailIcon}><ShieldCheck size={18} /></div>
                  <span className={styles.sliceRailText}>Pre-Requisites</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 2}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>03 • Recommended Baseline</span>
                    <h3 className={styles.sliceTitle}>Prerequisites for {data.courseShortName}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.slicePrereqGrid}>
                      {data.prerequisites.map((pr, prIdx) => (
                        <div key={prIdx} className={styles.slicePrereqCard}>
                          <div className={styles.slicePrereqIcon}><ShieldCheck size={18} color="#0066cc" /></div>
                          <span>{pr}</span>
                        </div>
                      ))}
                    </div>
                    {data.eligibilityConditions && (
                      <div className={styles.sliceDeviceCallout} style={{ marginTop: '1rem' }}>
                        <ShieldCheck size={16} color="#0284c7" style={{ flexShrink: 0, marginTop: 2 }} />
                        <p>{data.eligibilityConditions}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Panel 3: Career Roles */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 3 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(3)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 3}>
                  <div className={styles.sliceRailNum}>04</div>
                  <div className={styles.sliceRailIcon}><Briefcase size={18} /></div>
                  <span className={styles.sliceRailText}>Career Roles</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 3}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>04 • Career Pathways</span>
                    <h3 className={styles.sliceTitle}>{data.careerHeading}</h3>
                    <p className={styles.sliceSubtitle}>{data.careerIntro}</p>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceRolesGrid}>
                      {data.careerRoles.map((role, rIdx) => (
                        <div key={rIdx} className={styles.sliceRoleBadge}>
                          <span className={styles.sliceRoleDot} />
                          <span>{role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 4: Labs & Tools */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 4 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(4)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 4}>
                  <div className={styles.sliceRailNum}>05</div>
                  <div className={styles.sliceRailIcon}><Server size={18} /></div>
                  <span className={styles.sliceRailText}>Labs &amp; Equipment</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 4}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>05 • Practical Environment</span>
                    <h3 className={styles.sliceTitle}>{data.labHeading}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceDevicesGrid}>
                      {data.labFacilities.map((fac, fIdx) => (
                        <div key={fIdx} className={styles.sliceDeviceBox}>
                          <span className={styles.sliceDeviceTag}>Lab Advantage {fIdx + 1}</span>
                          <p className={styles.sliceDeviceText}>{fac}</p>
                        </div>
                      ))}
                      {data.labEquipment.map((eq, eIdx) => (
                        <div key={`eq-${eIdx}`} className={styles.sliceDeviceBox}>
                          <span className={styles.sliceDeviceTag}>Platform / Gear</span>
                          <p className={styles.sliceDeviceText}>{eq}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 5: Program & Exam Specs */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 5 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(5)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 5}>
                  <div className={styles.sliceRailNum}>06</div>
                  <div className={styles.sliceRailIcon}><Award size={18} /></div>
                  <span className={styles.sliceRailText}>Program &amp; Exam Specs</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 5}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>06 • Program Specifications</span>
                    <h3 className={styles.sliceTitle}>{data.courseShortName} ({data.cityName}) Details</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceExamTable}>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Program</span>
                        <strong className={styles.sliceExamVal}>{data.courseName}</strong>
                      </div>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Target City / Region</span>
                        <strong className={styles.sliceExamVal}>{data.regionLabel}</strong>
                      </div>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Duration &amp; Scope</span>
                        <strong className={styles.sliceExamVal}>{data.durationBadge} • {data.totalHoursLabel}</strong>
                      </div>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Exam Alignment</span>
                        <strong className={styles.sliceExamVal}>{data.examAlignment}</strong>
                      </div>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Delivery Mode</span>
                        <strong className={styles.sliceExamVal}>
                          {data.hasLocalClassroom
                            ? 'Baner, Pune Campus + Live Interactive Online'
                            : 'Live Interactive Online + 24×7 Remote Labs (Physical Campus in Pune)'}
                        </strong>
                      </div>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Fee Policy</span>
                        <strong className={styles.sliceExamVal}>{data.feeTransparencyNote}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.slicesBottomNav}>
              <span className={styles.slicesCounter}>Section {activeSlice + 1} of 6</span>
              <div className={styles.slicesBtnGroup}>
                <button
                  type="button"
                  className={styles.sliceNavBtn}
                  disabled={activeSlice === 0}
                  onClick={() => setActiveSlice((p) => Math.max(0, p - 1))}
                >
                  <ChevronLeft size={16} />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className={styles.sliceNavBtnNext}
                  disabled={activeSlice === 5}
                  onClick={() => setActiveSlice((p) => Math.min(5, p + 1))}
                >
                  <span>Next Section</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Navy Hands-On Lab Showcase & Interactive Terminal */}
        {labCategories.length > 0 && (
          <section id="hands-on-labs-section" className={styles.handsOnLabSection}>
            <div className={styles.container}>
              <div className={styles.handsOnHeaderCenter}>
                <div className={styles.handsOnEyebrow}>
                  <Terminal size={14} />
                  <span>Hands-on Practical Environment</span>
                </div>
                <h2 className={styles.handsOnTitle}>
                  <span className={styles.handsOnHighlight}>{data.labHeading}</span>
                </h2>
                <p className={styles.handsOnSubtext}>{data.labSubheading}</p>
              </div>

              <div className={styles.labCatsGrid}>
                {labCategories.map((cat, idx) => {
                  const CatIcon = cat.icon;
                  const isActive = activeLabCatIdx === idx;
                  return (
                    <div
                      key={cat.id}
                      className={`${styles.labCatCard} ${isActive ? styles.labCatCardActive : ''}`}
                      onClick={() => setActiveLabCatIdx(idx)}
                    >
                      <div className={styles.labCatTop}>
                        <div className={styles.labCatIconTitle}>
                          <div
                            className={styles.labCatIcon}
                            style={{ background: cat.badgeColor, border: `1px solid ${cat.borderColor}`, color: cat.color }}
                          >
                            <CatIcon size={20} />
                          </div>
                          <div>
                            <h3 className={styles.labCatTitle}>{cat.title}</h3>
                            <span className={styles.labCatSublabel}>{cat.cliSummary}</span>
                          </div>
                        </div>
                        <span
                          className={styles.labCatBadge}
                          style={{ background: cat.badgeColor, color: cat.color, border: `1px solid ${cat.borderColor}` }}
                        >
                          {cat.badge}
                        </span>
                      </div>

                      <ul className={styles.labItemsList}>
                        {cat.items.map((item, itemIdx) => (
                          <li key={itemIdx} className={styles.labItemRow}>
                            <span className={styles.labItemPrompt} style={{ color: cat.color }}>&gt;_</span>
                            <span className={styles.labItemText}>{item}</span>
                            <CheckCircle2 size={14} className={styles.labItemCheck} style={{ color: cat.color }} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className={styles.terminalWrapper}>
                <div className={styles.terminalHeader}>
                  <div className={styles.terminalLeft}>
                    <div className={styles.terminalDots}>
                      <span className={styles.dotRed} />
                      <span className={styles.dotYellow} />
                      <span className={styles.dotGreen} />
                    </div>
                    <div className={styles.terminalTitle}>
                      <Terminal size={14} color="#38bdf8" />
                      <span>{terminalInfo.host}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.terminalBody}>
                  <div className={styles.terminalBanner}>
                    <span className={styles.terminalComment}>{terminalInfo.banner1}</span>
                    <span className={styles.terminalComment}>{terminalInfo.banner2}</span>
                  </div>
                  {terminalInfo.lines.map((line, lIdx) => (
                    <div key={lIdx} className={styles.terminalLine}>
                      {line.startsWith('[') ? (
                        <span className={styles.terminalSuccess}>{line}</span>
                      ) : line.includes('#') || line.startsWith('$') || line.startsWith('>') ? (
                        <span className={styles.terminalPrompt}>{line}</span>
                      ) : (
                        <span className={styles.terminalOutput}>{line}</span>
                      )}
                    </div>
                  ))}
                  <div className={styles.terminalCursorLine}>
                    <span className={styles.terminalPrompt}>{terminalInfo.prompt} </span>
                    <span className={styles.terminalCursor}>█</span>
                  </div>
                </div>
              </div>

              <div className={styles.labCtaStrip}>
                <div className={styles.labCtaInfo}>
                  <h4 className={styles.labCtaTitle}>Experience {data.courseShortName} Labs Live ({data.cityName})</h4>
                  <p className={styles.labCtaSubtext}>
                    Book a free orientation session with our certified instructors before enrolling.
                  </p>
                </div>
                <div className={styles.labCtaActions}>
                  <button
                    type="button"
                    className={styles.labPrimaryBtn}
                    onClick={() => handleOpenCourseDemo(`${data.courseShortName} (${data.cityName}) Lab Demo`)}
                  >
                    <Terminal size={16} />
                    <span>{data.primaryCtaLabel}</span>
                  </button>
                  <Link
                    to={`/courses/${data.globalCourseSlug}/`}
                    className={styles.labSecondaryBtn}
                    style={{ textDecoration: 'none' }}
                    onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: data.globalCourseSlug })}
                  >
                    <Download size={15} />
                    <span>{data.secondaryCtaLabel}</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* =========================================================================
          8. ELITE FACULTY (#trainers)
          ========================================================================= */}
      <TrainersSection
        preferredTrainerIds={data.trainerIds}
        customHeading={data.trainersHeading}
        customSubtext={data.trainersSubheading}
      />

      {/* =========================================================================
          9. INSTITUTE COMPARISON TABLE (DOMAIN-ALIGNED)
          ========================================================================= */}
      <section aria-label="Institute Comparison" style={{ background: '#f1f6fa' }}>
        <ComparisonSection
          onOpenDemo={handleOpenCourseDemo}
          instituteTitle={comparisonConfig.instituteTitle}
          customRows={comparisonConfig.rows}
          authorizedBadgeText={comparisonConfig.authorizedBadgeText}
          topRatedText={comparisonConfig.topRatedText}
          scoreVerdictText={comparisonConfig.scoreVerdictText}
          footerNoteText={comparisonConfig.footerNoteText}
          sectionAriaLabel={`${data.courseShortName} Comparison`}
        />
      </section>

      {/* =========================================================================
          10. CAREER GROWTH ROADMAP (DOMAIN-ALIGNED, NO FABRICATED CLAIMS)
          ========================================================================= */}
      <section id="career-growth" aria-label="Career Progression Roadmap" style={{ background: '#ffffff' }}>
        <CareerGrowthRoadmap
          onOpenDemo={handleOpenCourseDemo}
          subjectName={data.courseShortName}
          eyebrowText={`${data.categoryLabel.toUpperCase()} CAREER TRAJECTORY`}
          customSteps={careerSteps}
          hideSalaryMetrics={true}
          customSubtext={data.careerIntro}
          catalystHeading={`Plan Your ${data.courseShortName} Path (${data.cityName})`}
          catalystSubtext={`Discuss prerequisites, realistic role pathways (${data.careerRoles.slice(0, 3).join(', ')}), and batch timings with our faculty advisor.`}
        />
      </section>

      {/* =========================================================================
          11. CAMPUS LIFE & PLACEMENT PARTNERS & GOOGLE REVIEWS
          ========================================================================= */}
      <CampusLife
        customSubtext={
          data.hasLocalClassroom
            ? 'A firsthand look at our enterprise hardware racks, smart classrooms, and collaborative engineering environment at Baner, Pune.'
            : `A firsthand look at our flagship hardware racks and classrooms in Baner, Pune — paired with 24×7 remote lab pods accessible from ${data.cityName}.`
        }
      />

      <section id="placement" aria-label="Placement Partners" style={{ background: '#ffffff' }}>
        <PlacementPartners />
      </section>

      <section id="reviews" aria-label="Student Reviews" style={{ background: '#f1f6fa' }}>
        <GoogleReviews
          customHeading={data.testimonialsHeading}
          customSubheading={data.testimonialsSubheading}
        />
      </section>

      {/* =========================================================================
          12. TRAINING MODES & HONEST AVAILABILITY SCHEDULE (#batches)
          ========================================================================= */}
      <section
        className={styles.contentSection}
        id="batches"
        aria-labelledby="batches-heading"
        style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0' }}
      >
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <div className={styles.sectionEyebrow}>
              <Calendar size={13} aria-hidden="true" />
              <span>Training Delivery &amp; Schedule ({data.cityName})</span>
            </div>
            <h2 className={styles.sectionTitle} id="batches-heading">{data.trainingModesHeading}</h2>
            <p className={styles.sectionSubtext}>{data.trainingModesSubheading}</p>
          </div>

          <div className={styles.batchesTableWrapper}>
            <table className={styles.batchesTable} aria-label={`${data.courseShortName} Training Modes (${data.cityName})`}>
              <thead>
                <tr>
                  <th scope="col">Delivery Option</th>
                  <th scope="col">Availability</th>
                  <th scope="col">Schedules</th>
                  <th scope="col">Key Inclusion</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.deliveryModes.map((modeItem, idx) => (
                  <tr key={idx}>
                    <td>
                      <div style={{ fontWeight: 750, color: '#0f172a' }}>{modeItem.modeTitle}</div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '2px', maxWidth: '280px' }}>
                        {modeItem.description}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`${styles.batchBadge} ${
                          modeItem.modeTitle.toLowerCase().includes('classroom')
                            ? styles.batchBadgeClassroom
                            : styles.batchBadgeLive
                        }`}
                      >
                        {modeItem.badge}
                      </span>
                    </td>
                    <td style={{ color: '#334155', fontWeight: 600, fontSize: '0.82rem' }}>
                      {modeItem.scheduleOptions.join(' • ')}
                    </td>
                    <td style={{ color: '#475569', fontSize: '0.8rem', maxWidth: '260px' }}>
                      {modeItem.highlights[0]}
                    </td>
                    <td style={{ color: '#475569', fontWeight: 600 }}>{compactDuration}</td>
                    <td>
                      <button
                        type="button"
                        className={styles.enrollBtnSmall}
                        onClick={() => handleOpenCourseDemo(`${data.courseShortName} — ${modeItem.modeTitle}`)}
                      >
                        Check Dates
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: '1.25rem',
              padding: '0.95rem 1.25rem',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem 1.75rem',
              justifyContent: 'space-between',
              fontSize: '0.86rem',
              color: '#334155'
            }}
          >
            <div>
              <strong>Batch Timings:</strong> {data.batchScheduleSummary}
            </div>
            <div>
              <strong>Fee Transparency:</strong> {data.feeTransparencyNote}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          13. FREQUENTLY ASKED QUESTIONS (EXACT SPLIT-SCREEN MASTER READER)
          ========================================================================= */}
      <CCNAFaqSection
        customFaqs={mappedFaqs}
        courseTag={`${data.courseShortName} • ${data.cityName}`}
        customHeading={data.faqHeading}
        customSubheading={data.faqSubheading}
        verifiedLabel="Verified Program Information"
        advisorSubheading="Talk directly with our technical faculty advisors (Mon–Sat, 9 AM – 8 PM)"
        onOpenDemo={handleOpenCourseDemo}
      />

      {/* =========================================================================
          14. RELATED GLOBAL COURSES (CONTEXTUAL SEO INTERNAL LINKS)
          ========================================================================= */}
      {contextualGlobalCourses.length > 0 && (
        <section className={relStyles.relatedSection} id="related-courses" aria-labelledby="related-courses-heading">
          <div className={relStyles.ambientPattern} aria-hidden="true" />
          <div className={relStyles.innerContainer}>
            <div className={relStyles.headerWrap}>
              <div className={relStyles.eyebrowPill}>
                <span className={relStyles.pulseDot} aria-hidden="true" />
                <Sparkles size={13} aria-hidden="true" />
                <span>Global Course Catalog Links</span>
              </div>
              <h2 className={relStyles.heading} id="related-courses-heading">
                Explore Full Global {keepGeoHyphensTogether(data.globalCourseLabel)} &amp; Related Tracks
              </h2>
              <p className={relStyles.subtext}>
                Inspect the official certification syllabus, detailed hardware specifications, and companion tracks across the I&#8209;Medita curriculum.
              </p>
            </div>

            <div className={relStyles.cardsGrid}>
              {contextualGlobalCourses.map((rc, rIdx) => {
                const rcDur = (rc.duration || 'Instructor-Led').split('(')[0].split('/')[0].trim();
                const rcMods = rc.curriculum.length;
                return (
                  <Link
                    key={rc.slug}
                    to={`/courses/${rc.slug}/`}
                    className={relStyles.card}
                    onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: rc.slug })}
                  >
                    <div className={relStyles.visualStage}>
                      <div className={relStyles.stageGridOverlay} aria-hidden="true" />
                      <div className={relStyles.stageShimmer} aria-hidden="true" />
                      <div className={relStyles.topBadgesRow}>
                        <span className={relStyles.categoryGlassPill}>{rc.category}</span>
                        <span className={relStyles.indexPill}>
                          {rc.examCode ? rc.examCode.split('(')[0].split('+')[0].trim() : `TRACK 0${rIdx + 1}`}
                        </span>
                      </div>
                      <img
                        src={getRelatedCourseVisual(rc)}
                        alt={rc.heroImageAlt}
                        className={relStyles.stageImage}
                      />
                    </div>

                    <div className={relStyles.cardBody}>
                      <h3 className={relStyles.cardTitle}>{keepGeoHyphensTogether(rc.shortTitle)}</h3>
                      <p className={relStyles.cardDesc}>{getGeoConciseText(rc.heroDescription, 138)}</p>

                      <div className={relStyles.metaPills}>
                        <span className={relStyles.metaPill}>
                          <Clock size={12} color="#0284c7" aria-hidden="true" />
                          <span>{rcDur}</span>
                        </span>
                        <span className={relStyles.metaPill}>
                          <BookOpen size={12} color="#0284c7" aria-hidden="true" />
                          <span>
                            {rcMods} {rcMods === 1 ? 'Module' : 'Modules'}
                          </span>
                        </span>
                      </div>

                      <div className={relStyles.cardFooter}>
                        <span className={relStyles.ctaLabel}>
                          {rc.slug === data.globalCourseSlug ? data.secondaryCtaLabel : 'Explore Program'}
                        </span>
                        <span className={relStyles.ctaArrowCircle} aria-hidden="true">
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          15. FINAL BOTTOM LEAD CALL-TO-ACTION SECTION (EXACT CCNA MASTER DESIGN)
          ========================================================================= */}
      <footer className={styles.bottomCtaSection} role="region" aria-labelledby="bottom-cta-heading">
        <div className={styles.container}>
          <div className={styles.bottomCtaCard}>
            <div className={styles.bottomEyebrow}>
              <Sparkles size={13} aria-hidden="true" />
              <span>START YOUR {data.categoryLabel.toUpperCase()} JOURNEY · {data.cityName.toUpperCase()}</span>
            </div>
            <h2 className={styles.bottomTitle} id="bottom-cta-heading">
              {data.finalCtaHeading}
            </h2>
            <p className={styles.bottomSub}>{data.finalCtaDescription}</p>
            <div className={styles.bottomBtnRow}>
              <button
                type="button"
                className={styles.primaryCtaBtn}
                onClick={() => handleOpenCourseDemo(`${data.courseShortName} (${data.cityName})`)}
              >
                <PhoneCall size={16} aria-hidden="true" />
                <span>{data.finalCtaPrimaryLabel}</span>
              </button>

              <Link
                to={`/courses/${data.globalCourseSlug}/`}
                className={styles.secondaryCtaBtn}
                style={{ textDecoration: 'none' }}
                onClick={() => trackLandingEvent('course_detail_click', { pageKey: data.key, target: data.globalCourseSlug })}
              >
                <Download size={16} aria-hidden="true" />
                <span>{data.secondaryCtaLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GeoLandingTemplate;
