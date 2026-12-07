import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitEnquiry, EnquirySubmissionResult } from '../../utils/enquiryClient';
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
  Cloud,
  Cpu,
  Download,
  FileCheck2,
  Flame,
  GitFork,
  Globe,
  Laptop,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Mic,
  Network,
  PhoneCall,
  Route,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  User,
  Users,
  Wifi,
  Wrench
} from 'lucide-react';
import { Course } from '../../types/course';
import { LogoMarquee } from '../marquee/LogoMarquee';
import { CourseStickyNav } from '../navigation/CourseStickyNav';
import { TrainersSection } from '../trainers/TrainersSection';
import { ComparisonSection } from '../comparison/ComparisonSection';
import { CareerGrowthRoadmap } from '../career/CareerGrowthRoadmap';
import { CampusLife } from '../campus/CampusLife';
import { PlacementPartners } from '../partners/PlacementPartners';
import { GoogleReviews } from '../reviews/GoogleReviews';
import { CCNAFaqSection } from '../faq/CCNAFaqSection';
import { CourseCurriculum } from './CourseCurriculum';
import {
  buildDomainCareerSteps,
  buildDomainComparisonConfig
} from '../../utils/domainContentHelpers';
import { buildBreadcrumbListSchema, safeJsonLd } from '../../utils/seoHelpers';
import styles from '../../pages/CCNACoursePage.module.css';
import relStyles from './RelatedPrograms.module.css';

interface CourseDetailTemplateProps {
  course: Course;
  relatedCourses: Course[];
  onOpenDemo: (courseLabel?: string) => void;
}

const START_OF_TODAY = (() => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
})();

const SQUIRCLE_GRADIENTS = [
  'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
  'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
  'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
];

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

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

function formatTopicLabel(text: string): string {
  return text.replace(/:-(?!\/)/g, ': ').trim();
}

function keepHyphensTogether(text: string): string {
  return text
    .replace(/(\d+)-(\d+)/g, '$1\u2011$2')
    .replace(/(Multi|SD|BIG|PCNSA|Pre|Real|Two|Live|Step)-(Track|WAN|Access|IP|OS|Requisites|Time|By|Step)/gi, '$1\u2011$2');
}

interface ParsedOverviewTopic {
  heading: string;
  body: string;
}

function parseOverviewContent(course: Course): {
  leadIntro: string;
  structuredTopics: ParsedOverviewTopic[];
  cleanParagraphs: string[];
} {
  const rawParas = (course.overviewParagraphs || [])
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 0);

  // Filter out bare heading-only fragments and dangling ':' transition leads
  const substantive = rawParas.filter((p) => {
    if (p.length < 95 && !/[.!?]$/.test(p)) return false;
    if (/:$/.test(p) && p.length < 240) return false;
    return true;
  });

  const structuredTopics: ParsedOverviewTopic[] = [];
  const rawCleanParagraphs: string[] = [];

  const topicHeaderPattern = /(?:^|\.\s+|\s)([A-Z][A-Za-z0-9\s&/()-]{2,44}?):\s+(?=[A-Z])/g;

  for (const para of substantive) {
    const matches = Array.from(para.matchAll(topicHeaderPattern));
    const validMatches = matches.filter((m) => {
      const h = m[1].trim();
      return (
        !/^(is ideal for|enroll if you are|for|here.?s how|includes?|covered include|recommended for)$/i.test(h) &&
        h.split(/\s+/).length <= 6
      );
    });

    if (validMatches.length >= 2) {
      const prefixEnd = validMatches[0].index ?? 0;
      const prefix = para.slice(0, prefixEnd).replace(/[:\s]+$/, '').trim();
      if (prefix.length > 50) {
        rawCleanParagraphs.push(prefix.endsWith('.') ? prefix : `${prefix}.`);
      }
      for (let i = 0; i < validMatches.length; i++) {
        const cur = validMatches[i];
        const next = validMatches[i + 1];
        const startOfHeading = cur.index ?? 0;
        const startOfBody = startOfHeading + cur[0].length;
        const endOfBody = next ? (next.index ?? para.length) : para.length;
        const heading = cur[1].trim();
        const body = para.slice(startOfBody, endOfBody).trim();
        if (heading && body) {
          structuredTopics.push({ heading, body });
        }
      }
    } else {
      rawCleanParagraphs.push(para);
    }
  }

  // Break excessively long standalone paragraphs (>420 chars) into scannable 2-sentence blocks
  const cleanParagraphs: string[] = [];
  for (const p of rawCleanParagraphs) {
    if (p.length <= 420) {
      cleanParagraphs.push(p);
    } else {
      const sents = p.match(/[^.!?]+[.!?]+/g) || [p];
      for (let i = 0; i < sents.length; i += 2) {
        cleanParagraphs.push(sents.slice(i, i + 2).join(' ').trim());
      }
    }
  }

  let leadIntro = cleanParagraphs[0] || course.heroDescription;
  if (/:$/.test(leadIntro)) {
    leadIntro = leadIntro.replace(/:$/, '.');
  }
  if (leadIntro.length > 320) {
    leadIntro = getConciseHeroText(leadIntro, 300);
  }

  return {
    leadIntro,
    structuredTopics,
    cleanParagraphs
  };
}

function getConciseHeroText(text: string, maxChars = 270): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
  let out = '';
  for (const s of sentences) {
    const candidate = out ? `${out} ${s.trim()}` : s.trim();
    if (candidate.length > maxChars && out.length > 90) break;
    out = candidate;
    if (out.length >= 175) break;
  }
  return out || `${clean.slice(0, maxChars - 3).trim()}...`;
}

function splitHeroHeadline(heroHeading: string): { prefix: string; highlight: string; suffix: string } {
  const clean = heroHeading.replace(/\s+[–—-]\s+/g, ' | ').replace(/\s+/g, ' ').trim();
  const segments = clean.split('|').map((s) => s.trim()).filter(Boolean);

  if (segments.length >= 2) {
    const firstWords = segments[0].split(/\s+/);
    const secondText = segments.slice(1).join(' ');
    // Avoid ultra-short 1-word leftover or trailing generic word when both sides are similar
    if (firstWords.length <= 2) {
      const secWords = secondText.split(/\s+/);
      if (secWords.length <= 3) {
        return { prefix: firstWords[0] || '', highlight: firstWords.slice(1).join(' ') || segments[0], suffix: secondText };
      }
      return {
        prefix: segments[0],
        highlight: secWords.slice(0, 2).join(' '),
        suffix: secWords.slice(2).join(' ')
      };
    }
    return {
      prefix: firstWords.slice(0, firstWords.length - 2).join(' '),
      highlight: firstWords.slice(-2).join(' '),
      suffix: secondText
    };
  }

  // Single continuous heading without dash
  const words = clean.split(/\s+/);
  if (words.length <= 2) {
    return { prefix: '', highlight: clean, suffix: '' };
  }
  // Common patterns ending in "Training & Certification" or "Certification Training"
  const tcMatch = clean.match(/^(.*?)\s+(Training\s*(?:&|and)\s*Certification|Certification\s*Training|Job\s*Guaranteed\s*Training|Training)$/i);
  if (tcMatch && tcMatch[1].split(/\s+/).length >= 2) {
    const leftWords = tcMatch[1].trim().split(/\s+/);
    const hlLen = leftWords.length >= 4 ? 2 : Math.min(2, leftWords.length - 1);
    return {
      prefix: leftWords.slice(0, leftWords.length - hlLen).join(' '),
      highlight: leftWords.slice(-hlLen).join(' '),
      suffix: tcMatch[2].trim()
    };
  }
  if (words.length <= 5) {
    return {
      prefix: words[0],
      highlight: words.slice(1, 3).join(' '),
      suffix: words.slice(3).join(' ')
    };
  }
  return {
    prefix: words.slice(0, 2).join(' '),
    highlight: words.slice(2, 4).join(' '),
    suffix: words.slice(4).join(' ')
  };
}

function getDomainTerminalSnippets(course: Course) {
  const cat = course.category.toLowerCase();
  const slug = course.slug.toLowerCase();

  if (cat.includes('cloud') || slug.includes('aws')) {
    return {
      host: 'aws-cloud-arch@im-pod-01:~',
      banner1: '# AWS Enterprise Networking & Architecture Lab Verification',
      banner2: `# Track: ${course.shortTitle} • Environment: Live Cloud VPC Pods`,
      prompt: 'aws-lab$',
      lines: [
        '$ aws ec2 describe-vpcs --region ap-south-1',
        '{ "VpcId": "vpc-0a9f81c2b", "CidrBlock": "10.10.0.0/16", "State": "available" }',
        '$ aws ec2 describe-transit-gateways --query "TransitGateways[0].State"',
        '"available"',
        '[OK] Hybrid Cloud Transit & VPC Routing Verified.'
      ]
    };
  }

  if (cat.includes('automation') || slug.includes('ansible') || slug.includes('devnet')) {
    return {
      host: 'netdevops-ctrl@im-pod-01:~',
      banner1: '# Network Automation & Programmability Lab Console',
      banner2: `# Track: ${course.shortTitle} • Python / Ansible / REST API Sandbox`,
      prompt: 'ansible@ctrl:~$',
      lines: [
        '$ ansible-playbook -i inventory.ini configure_ospf.yml',
        'PLAY [Configure Core Cisco IOS Routers] *****************',
        'TASK [Push OSPF & Interface Config] *********************',
        'changed: [edge-rtr-01] => { "changed": true }',
        '[OK] Automated multi-device deployment completed with 0 errors.'
      ]
    };
  }

  if (slug.includes('palo-alto') || slug.includes('fortinet') || slug.includes('checkpoint') || cat.includes('firewall') || cat.includes('cyber')) {
    return {
      host: 'sec-fw-pod@im-pod-01:~',
      banner1: '# Next-Gen Security & Perimeter Defense Lab Environment',
      banner2: `# Track: ${course.shortTitle} • Live Security Policy & VPN Topology`,
      prompt: 'admin@NGFW-01>',
      lines: [
        '> show high-availability state',
        'Group 1: Local Mode Active | Peer Mode Passive | Config Sync: synchronized',
        '> show session info | match active',
        'Number of active sessions: 1482 | App-ID + SSL Inspection: Enabled',
        '[OK] High-Availability Security Fabric & VPN Tunnels Verified.'
      ]
    };
  }

  return {
    host: 'cisco-ios-cli@im-pod-01:~',
    banner1: '# Enterprise Cisco & Datacenter Rack Lab Interface',
    banner2: `# Track: ${course.shortTitle} • Status: Connected (Dedicated Remote Pod)`,
    prompt: 'RTR-Core#',
    lines: [
      'RTR-Core# show ip bgp summary',
      'Neighbor        V    AS MsgRcvd MsgSent   TblVer  Up/Down  State/PfxRcd',
      '10.20.1.2       4 65002     412     409       18 02:14:08        12',
      'RTR-Core# show run | section router',
      '[OK] Hardware routing & enterprise control-plane verified.'
    ]
  };
}

export const CourseDetailTemplate: React.FC<CourseDetailTemplateProps> = ({
  course,
  relatedCourses,
  onOpenDemo
}) => {
  const [activeRoadmapStage, setActiveRoadmapStage] = useState(0);
  const [activeSlice, setActiveSlice] = useState(0);
  const [activeLabCatIdx, setActiveLabCatIdx] = useState(0);

  // Hero Lead Form State (Calls /api/enquiry; falls back honestly to WhatsApp/Email when CRM unconfigured)
  const [heroForm, setHeroForm] = useState({ name: '', email: '', phone: '' });
  const [heroError, setHeroError] = useState<string | null>(null);
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroLoading, setHeroLoading] = useState(false);
  const [heroResult, setHeroResult] = useState<EnquirySubmissionResult | null>(null);

  const slicesDeckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    document.title = course.metaTitle;
    upsertMeta('name', 'description', course.metaDescription);
    upsertMeta('property', 'og:title', course.metaTitle);
    upsertMeta('property', 'og:description', course.metaDescription);
    upsertMeta('property', 'og:type', 'article');
    upsertMeta('property', 'og:url', course.canonicalUrl);
    upsertMeta('property', 'og:image', course.heroImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', course.canonicalUrl);
  }, [course]);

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
    onOpenDemo(source || course.shortTitle);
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
    if (!/^[6-9]\d{9}$/.test(heroForm.phone.trim())) {
      setHeroError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setHeroError(null);
    setHeroLoading(true);
    const result = await submitEnquiry({
      formType: 'course_hero',
      name: heroForm.name.trim(),
      email: heroForm.email.trim(),
      phone: `+91 ${heroForm.phone.trim()}`,
      course: course.shortTitle,
      sourceUrl: course.canonicalUrl
    });
    setHeroResult(result);
    setHeroLoading(false);
    setHeroSubmitted(true);
  };

  const headlineParts = useMemo(() => splitHeroHeadline(course.heroHeading), [course.heroHeading]);
  const conciseHeroSubtext = useMemo(() => getConciseHeroText(course.heroDescription), [course.heroDescription]);
  const compactDuration = useMemo(() => (course.duration || 'Flexible').split('(')[0].split('/')[0].trim(), [course.duration]);
  const overviewContent = useMemo(() => parseOverviewContent(course), [course]);
  const domainLabel = course.category === 'Job Guarantee Programs' ? 'Enterprise Networking & Security' : course.category;
  const relatedHeading = /Programs$/i.test(course.category)
    ? `Related ${course.category}`
    : `Related ${course.category} Programs`;

  // Build 6 semantic whyChooseCards matching CCNA's 6-card grid where every title strictly matches its description
  const whyChooseCards = useMemo(() => {
    const baseIcons = [Server, Award, Clock, Briefcase, Shield, BookOpen];
    const modCount = course.curriculum.length;
    const modLabel = `${modCount} ${modCount === 1 ? 'Comprehensive Module' : 'Structured Modules'}`;
    const items = [
      {
        title: 'Hands-On Practical Labs',
        desc:
          course.devicesList && course.devicesList.length > 0
            ? `Practice on real topologies & lab gear (${course.devicesList.slice(0, 3).join(', ')}) aligned to ${course.shortTitle}.`
            : `Dedicated hands-on configuration, verification, and troubleshooting labs built around ${course.shortTitle}.`
      },
      {
        title: 'Industry-Verified Mentors',
        desc: `Learn directly from certified ${domainLabel} experts and seasoned I-Medita architects with production deployment experience.`
      },
      {
        title: `${compactDuration} • ${course.trainingModes.join(' & ')}`,
        desc: `Structured weekday and weekend live training schedules in ${course.trainingModes.join(' & ')} batches at I-Medita.`
      },
      {
        title: course.jobGuaranteeDetails ? 'Written Job Guarantee Track' : 'Placement & Career Guidance',
        desc: course.jobGuaranteeDetails
          ? course.jobGuaranteeDetails.summary
          : `Resume engineering, technical interview drills, mock interviews, and employer referral support for ${domainLabel} roles.`
      },
      {
        title:
          course.certification && !/guarantee/i.test(course.certification)
            ? course.certification
            : 'Multi-Vendor Exam & Interview Prep',
        desc: course.examCode
          ? `Focused lab & exam alignment covering official ${course.examCode} blueprint competencies and workflows.`
          : course.jobGuaranteeDetails
            ? `Includes resume writing workshops, technical & HR mock interviews, and direct hiring partner drives.`
            : `Practical workflow mastery mapped cleanly to current production engineering requirements.`
      },
      {
        title: modLabel,
        desc: `Structured coverage across all ${modCount} curriculum ${modCount === 1 ? 'module' : 'modules'} with recorded class sessions for systematic revision.`
      }
    ];
    return items.map((card, idx) => ({
      icon: baseIcons[idx % baseIcons.length],
      iconBg: SQUIRCLE_GRADIENTS[idx % SQUIRCLE_GRADIENTS.length],
      ...card
    }));
  }, [course, compactDuration, domainLabel]);

  // 5-Stage Learning Roadmap localized strictly to this course
  const roadmapStages = useMemo(() => {
    const totalMods = course.curriculum.length;
    return [
      {
        stageNum: '01',
        stageLabel: 'STAGE 01',
        tabTitle: 'Learn Concepts',
        tabIcon: BookOpen,
        tag: 'Live Training',
        heading: `${course.shortTitle} Core Concepts`,
        description: `Live instructor-led sessions covering ${totalMods > 0 ? `all ${totalMods} curriculum modules` : 'every core topic'} in ${course.shortTitle} with architecture explanations and protocol walkthroughs.`,
        checklist: [
          `Complete ${course.shortTitle} structured blueprint coverage`,
          'Weekday and weekend batches available in Pune classroom and live online',
          'Recorded class sessions available for systematic revision'
        ]
      },
      {
        stageNum: '02',
        stageLabel: 'STAGE 02',
        tabTitle: 'Hands-On Labs',
        tabIcon: Server,
        tag: 'Practical Execution',
        heading: 'Guided Lab Configurations',
        description: course.trainingMethodology[0] || `Step-by-step hands-on labs enforcing real configuration, deployment, and troubleshooting for ${course.shortTitle}.`,
        checklist: course.trainingMethodology.slice(0, 3)
      },
      {
        stageNum: '03',
        stageLabel: 'STAGE 03',
        tabTitle: 'Assignments',
        tabIcon: FileCheck2,
        tag: 'Practical Validation',
        heading: 'Lab Workbooks & Scenarios',
        description: `Reinforce core engineering concepts with troubleshooting exercises, configuration scenarios, and instructor guidance.`,
        checklist: [
          'Practical topic checklists and step-by-step lab scenarios',
          'Real production fault isolation and debugging practice',
          'Direct mentor doubt clarification during lab hours'
        ]
      },
      {
        stageNum: '04',
        stageLabel: 'STAGE 04',
        tabTitle: 'Mock Interviews',
        tabIcon: Mic,
        tag: 'Career Preparation',
        heading: 'Interview & Resume Readiness',
        description: `Prepare for technical screening interviews tailored to ${course.careerRoles?.slice(0, 2).join(' & ') || course.category} roles.`,
        checklist: [
          'Technical interview question practice and mock interviews',
          'Resume preparation aligned to target job descriptions',
          'Guided career progression counseling'
        ]
      },
      {
        stageNum: '05',
        stageLabel: 'STAGE 05',
        tabTitle: 'Certification',
        tabIcon: Award,
        tag: 'Career Launchpad',
        heading: course.certification || `${course.shortTitle} Completion`,
        description: `Complete practical training and prepare confidently for industry assessments${course.examCode ? ` (${course.examCode})` : ''} and hiring opportunities.`,
        checklist: [
          course.examCode ? `Aligned to ${course.examCode} certification standards` : `I-Medita completion recognition for ${course.shortTitle}`,
          ...(course.jobGuaranteeDetails
            ? ['Written multi-track placement guarantee structure with interview drives']
            : ['Placement support and partner hiring referrals'])
        ]
      }
    ];
  }, [course]);

  // Dynamic Hands-on Lab categories derived cleanly from actual syllabus modules (grouped evenly for 1-2 module courses)
  const labCategories = useMemo(() => {
    const palette = [
      { color: '#0284c7', badgeBg: '#f0f9ff', border: '#bae6fd', icon: Terminal },
      { color: '#2563eb', badgeBg: '#eff6ff', border: '#bfdbfe', icon: Route },
      { color: '#059669', badgeBg: '#f0fdf4', border: '#bbf7d0', icon: GitFork },
      { color: '#e11d48', badgeBg: '#fff1f2', border: '#fecdd3', icon: ShieldCheck },
      { color: '#d97706', badgeBg: '#fffbeb', border: '#fde68a', icon: Cpu }
    ];
    if (course.curriculum.length >= 3) {
      return course.curriculum.slice(0, 5).map((mod, idx) => {
        const p = palette[idx % palette.length];
        return {
          id: `lab-cat-${idx}`,
          title: mod.title,
          badge: `${mod.topics.length} Topics`,
          icon: p.icon,
          color: p.color,
          badgeColor: p.badgeBg,
          borderColor: p.border,
          cliSummary: `${mod.module} Practical Scope`,
          items: mod.topics.slice(0, 5).map(formatTopicLabel)
        };
      });
    }
    const allTopics = course.curriculum.flatMap((m) => m.topics.map(formatTopicLabel));
    if (allTopics.length === 0) return [];
    const bucketSize = Math.ceil(allTopics.length / 3);
    const trackNames = ['Core Architecture Labs', 'Deployment & Policy Labs', 'Advanced Troubleshooting Labs'];
    return [0, 1, 2]
      .map((idx) => {
        const slice = allTopics.slice(idx * bucketSize, (idx + 1) * bucketSize);
        if (slice.length === 0) return null;
        const p = palette[idx % palette.length];
        return {
          id: `lab-cat-${idx}`,
          title: trackNames[idx],
          badge: `${slice.length} Topics`,
          icon: p.icon,
          color: p.color,
          badgeColor: p.badgeBg,
          borderColor: p.border,
          cliSummary: `Lab Track 0${idx + 1} Practical Focus`,
          items: slice.slice(0, 5)
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [course]);

  const terminalInfo = useMemo(() => {
    const base = getDomainTerminalSnippets(course);
    const activeCat = labCategories[activeLabCatIdx];
    if (!activeCat) return base;
    return {
      ...base,
      banner2: `# Active Lab Focus: ${activeCat.title} (${activeCat.badge})`
    };
  }, [course, labCategories, activeLabCatIdx]);

  // Filter upcoming batches dynamically against START_OF_TODAY
  const validBatches = useMemo(() => {
    return (course.upcomingBatches || []).filter((b) => {
      const dt = new Date(b.isoDate);
      return !Number.isNaN(dt.getTime()) && dt >= START_OF_TODAY;
    });
  }, [course.upcomingBatches]);

  const stickyNavItems = useMemo(
    () => [
      { id: 'overview', label: 'Overview', icon: Layers },
      { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
      { id: 'trainers', label: 'Trainers', icon: Users },
      { id: 'placement', label: 'Placement', icon: Briefcase },
      { id: 'reviews', label: 'Reviews', icon: Star },
      { id: 'faq', label: 'FAQ', icon: Sparkles }
    ],
    []
  );

  const comparisonConfig = useMemo(() => {
    const durationVal = course.duration || course.programFacts?.[0]?.value || 'Structured Cohort';
    const deliveryVal = course.trainingModes.join(' & ');
    return buildDomainComparisonConfig({
      key: course.key,
      slug: course.slug,
      category: course.category,
      courseShortName: course.shortTitle,
      examAlignment: course.examCode || course.certification || course.shortTitle,
      durationLabel: durationVal,
      deliveryShort: deliveryVal,
      batchScheduleSummary: `${deliveryVal} batches • Weekday & Weekend options`,
      scopeLabel: 'India & Live Online',
      hasLocalClassroom: course.trainingModes.some((m) => m.toLowerCase().includes('class')),
      careerRoles: course.careerRoles || []
    });
  }, [course]);

  const careerSteps = useMemo(() => {
    const durationVal = course.duration || course.programFacts?.[0]?.value || 'Structured Cohort';
    const deliveryVal = course.trainingModes.join(' & ');
    return buildDomainCareerSteps({
      key: course.key,
      slug: course.slug,
      category: course.category,
      courseShortName: course.shortTitle,
      examAlignment: course.examCode || course.certification || course.shortTitle,
      durationLabel: durationVal,
      deliveryShort: deliveryVal,
      batchScheduleSummary: `${deliveryVal} batches • Weekday & Weekend options`,
      scopeLabel: 'India & Live Online',
      hasLocalClassroom: course.trainingModes.some((m) => m.toLowerCase().includes('class')),
      careerRoles: course.careerRoles || []
    });
  }, [course]);

  const categoryPath = useMemo(() => {
    const slug = course.slug.toLowerCase();
    const cat = course.category.toLowerCase();
    if (cat.includes('job guarantee')) return '/course-category/job-guarantee-courses/';
    if (cat.includes('cloud') || slug.includes('aws')) return '/course-category/aws-certifications/';
    if (cat.includes('automation') || slug.includes('ansible') || slug.includes('devnet')) {
      return '/course-category/network-automation-certifications/';
    }
    if (slug.includes('palo-alto')) return '/course-category/palo-alto-certifications/';
    if (slug.includes('checkpoint')) return '/course-category/checkpoint-certifications/';
    if (slug.includes('ethical-hacking')) return '/course-category/ec-council-certifications/';
    if (slug.includes('f5-training')) return '/course-category/f5-networks-certifications/';
    if (cat.includes('cyber') || cat.includes('firewall') || slug.includes('fortinet') || slug.includes('multi-vendor')) {
      return '/course-category/cyber-security/';
    }
    return '/course-category/cisco-certifications/';
  }, [course.category, course.slug]);

  // Schemas (strictly Course + FAQPage + BreadcrumbList matching actual page content)
  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.metaDescription,
    url: course.canonicalUrl,
    ...(course.examCode ? { courseCode: course.examCode } : {}),
    provider: {
      '@type': 'EducationalOrganization',
      name: 'I-Medita Learning Solutions',
      url: 'https://www.imedita.com/'
    }
  };

  const breadcrumbJsonLd = buildBreadcrumbListSchema([
    { name: 'Home', url: 'https://www.imedita.com/' },
    { name: course.category, url: `https://www.imedita.com${categoryPath}` },
    { name: course.shortTitle, url: course.canonicalUrl }
  ]);

  const faqJsonLd =
    course.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: course.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer }
          }))
        }
      : null;

  const whatsappDispatchUrl = `https://wa.me/918750004411?text=${encodeURIComponent(
    `Course Enquiry: ${course.shortTitle}\nName: ${heroForm.name}\nMobile: +91 ${heroForm.phone}\nEmail: ${heroForm.email}`
  )}`;

  const mailtoDispatchUrl = `mailto:info@imedita.com?subject=${encodeURIComponent(
    `Course Enquiry: ${course.shortTitle}`
  )}&body=${encodeURIComponent(
    `Name: ${heroForm.name}\nMobile: +91 ${heroForm.phone}\nEmail: ${heroForm.email}\nCourse: ${course.shortTitle}`
  )}`;

  const currentStage = roadmapStages[activeRoadmapStage];
  const CurrentStageIcon = currentStage.tabIcon;

  return (
    <main className={styles.coursePageRoot} id="main-content" itemScope itemType="https://schema.org/Course">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />
      )}

      {/* =========================================================================
          1. HERO HEADER WITH BREADCRUMBS & FLOATING LEAD CARD (CCNA MASTER DESIGN)
          ========================================================================= */}
      <header className={styles.courseHero} role="banner" aria-labelledby="course-hero-heading">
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
                <Link to="/#courses" className={styles.breadcrumbLink}>Courses</Link>
              </li>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <li style={{ display: 'inline' }}>
                <Link to={categoryPath} className={styles.breadcrumbLink}>{course.category}</Link>
              </li>
              <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
              <li style={{ display: 'inline' }}>
                <span className={styles.breadcrumbCurrent} aria-current="page">
                  {course.shortTitle}
                </span>
              </li>
            </ol>
          </nav>

          <div className={styles.heroSplit}>
            {/* Left Column: Course Intro */}
            <div className={styles.heroLeft}>
              <div className={styles.ratingBadge} aria-label={`${course.category} Verified Curriculum`}>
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
                  <strong>{course.category}</strong> · <strong>{compactDuration}</strong>
                </span>
                <span className={styles.verifiedPartnerBadge}>
                  <CheckCircle2 size={12} className={styles.verifiedIcon} aria-hidden="true" />
                  <span>{(course.examCode || 'Practical Labs').split('+')[0].trim()}</span>
                </span>
              </div>

              <h1 className={styles.heroHeading} id="course-hero-heading" itemProp="name">
                {headlineParts.prefix ? `${headlineParts.prefix} ` : ''}
                <span className={styles.highlightWrapper}>
                  <span className={styles.highlightOrange}>{headlineParts.highlight}</span>
                  <svg className={styles.doodleUnderline} viewBox="0 0 280 18" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M 3 8 C 70 3, 175 3, 277 8" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M 12 14 C 85 11, 185 11, 266 14" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
                  </svg>
                </span>
                {headlineParts.suffix && (
                  <>
                    <br />
                    <span className={styles.heroSubHeadingWhite}>{headlineParts.suffix}</span>
                  </>
                )}
              </h1>

              <p className={styles.heroSubtext} itemProp="description">
                {conciseHeroSubtext}
              </p>

              {/* 2x2 Feature Highlights as Exact CCNA Glass Micro-Cards */}
              <div className={styles.heroStatsCards} role="group" aria-label="Key Course Highlights">
                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Clock size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>
                      {compactDuration}
                    </span>
                    <span className={styles.statCardLabel}>Course Duration</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Server size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>24×7 Access</span>
                    <span className={styles.statCardLabel}>Practical Labs</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Laptop size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>Class &amp; Live</span>
                    <span className={styles.statCardLabel}>Training Modes</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div className={styles.statCardIcon}><Award size={18} /></div>
                  <div className={styles.statCardContent}>
                    <span className={styles.statCardValue}>
                      {course.curriculum.length} {course.curriculum.length === 1 ? 'Module' : 'Modules'}
                    </span>
                    <span className={styles.statCardLabel}>Complete Syllabus</span>
                  </div>
                </div>
              </div>

              {/* Urgency Strip with Radar Pulse */}
              <div className={styles.urgencyStrip}>
                <div className={styles.urgencyRadar}>
                  <span className={styles.urgencyRadarPing} />
                  <span className={styles.urgencyRadarDot} />
                </div>
                <span className={styles.urgencyText}>
                  <strong className={styles.urgencyStrong}>Free Demo Sessions Available</strong> • {course.trainingModes.join(' • ')}
                </span>
              </div>
            </div>

            {/* Right Column: Floating Lead Capture Form Card (Exact CCNA Master Style) */}
            <div className={styles.heroRight}>
              <div className={styles.leadCard} id="course-enquiry">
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
                          Thank you, <strong>{heroForm.name}</strong>. Your request for <strong>{course.shortTitle}</strong> has been logged
                          {heroResult.referenceId ? ` (Ref: ${heroResult.referenceId})` : ''}. Our admissions counselor will call{' '}
                          <strong>+91 {heroForm.phone}</strong>.
                        </>
                      ) : (
                        <>
                          Thank you, <strong>{heroForm.name}</strong>. {heroResult?.statusMessage || 'Automatic CRM submission is inactive here, so your details were not saved remotely.'}{' '}
                          Send your pre-filled <strong>{course.shortTitle}</strong> enquiry below:
                        </>
                      )}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '12px' }}>
                      <a
                        href={heroResult?.whatsappUrl || whatsappDispatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.resetBtn}
                        style={{ background: '#16a34a', color: '#fff', borderColor: '#16a34a', display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                      >
                        <MessageSquare size={14} />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={heroResult?.mailtoUrl || mailtoDispatchUrl}
                        className={styles.resetBtn}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                      >
                        <Mail size={14} />
                        <span>Send via Email</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => {
                        setHeroSubmitted(false);
                        setHeroResult(null);
                        setHeroForm({ name: '', email: '', phone: '' });
                      }}
                    >
                      Book Another Demo
                    </button>
                  </div>
                ) : (
                  <>
                    <div className={styles.leadPill}>
                      <Flame size={13} className={styles.leadPillFlame} />
                      <span>FREE DEMO - LIMITED SEATS</span>
                    </div>

                    <h2 className={styles.leadTitle}>Talk to a Training Expert Today</h2>
                    <p className={styles.leadSubtitle}>
                      Get the {course.shortTitle} syllabus + lab walkthrough.
                    </p>

                    <form className={styles.leadForm} onSubmit={handleHeroSubmit} noValidate>
                      <div className={styles.formGroup}>
                        <label htmlFor="hero-name" className={styles.formLabel}>Full Name</label>
                        <div className={styles.inputWrapper}>
                          <User size={16} className={styles.inputIcon} aria-hidden="true" />
                          <input
                            id="hero-name"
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
                        <label htmlFor="hero-email" className={styles.formLabel}>Email Address</label>
                        <div className={styles.inputWrapper}>
                          <Mail size={16} className={styles.inputIcon} aria-hidden="true" />
                          <input
                            id="hero-email"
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
                        <label htmlFor="hero-phone" className={styles.formLabel}>Phone Number</label>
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
                            id="hero-phone"
                            type="tel"
                            name="tel"
                            autoComplete="tel"
                            inputMode="numeric"
                            required
                            className={styles.phoneInput}
                            placeholder="9876543210"
                            maxLength={10}
                            value={heroForm.phone}
                            onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                          />
                        </div>
                      </div>

                      {heroError && (
                        <p style={{ color: '#dc2626', fontSize: '0.78rem', fontWeight: 650, margin: '-4px 0 4px' }}>
                          {heroError}
                        </p>
                      )}

                      <button type="submit" className={styles.heroSubmitBtn} disabled={heroLoading}>
                        <span className={styles.btnShimmer} />
                        <span className={styles.btnContent}>
                          <span>{heroLoading ? 'Preparing Request...' : 'Book Free Demo'}</span>
                          <ArrowRight size={17} className={styles.btnArrow} />
                        </span>
                      </button>

                      <div className={styles.formTrustRow}>
                        <div className={styles.formTrustItem}>
                          <ShieldCheck size={14} className={styles.trustShieldIcon} />
                          <span>No spam · Only career guidance</span>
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
                          <strong>Direct Guidance</strong> for {course.shortTitle}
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
        courseTitle={course.shortTitle}
        onOpenDemo={handleOpenCourseDemo}
      />

      {/* =========================================================================
          4. OVERVIEW: WHY CHOOSE I-MEDITA & COURSE VISUAL BANNER
          ========================================================================= */}
      <section className={styles.overviewSection} id="overview" aria-labelledby="overview-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter} style={{ maxWidth: '880px', margin: '0 auto' }}>
            <div className={styles.overviewPill}>
              <span>{course.category}</span>
            </div>
            <h2
              className={styles.overviewTitle}
              id="overview-heading"
              style={{
                textWrap: 'balance',
                ...(course.shortTitle.length > 26 ? { fontSize: 'clamp(1.6rem, 2.75vw, 2.25rem)', lineHeight: 1.24 } : {})
              }}
            >
              Why Choose I&#8209;Medita for{' '}
              {course.shortTitle.length > 24 && <br />}
              <span style={{ color: '#0066cc' }}>{keepHyphensTogether(course.shortTitle)}?</span>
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
              {overviewContent.leadIntro}
            </p>
          </div>

          <div className={styles.advantagesGrid}>
            {whyChooseCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <article key={idx} className={styles.advantageCard}>
                  <div className={styles.advantageIconSquircle} style={{ background: card.iconBg }} aria-hidden="true">
                    <IconComp size={24} color="#ffffff" strokeWidth={2.2} />
                  </div>
                  <h3 className={styles.advantageTitle}>{card.title}</h3>
                  <p className={styles.advantageDesc} style={{ color: '#334155', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Bottom Dark Navy Banner matching CCNA Master */}
          <div className={styles.overviewCtaBanner}>
            <div className={styles.overviewCtaContent}>
              <h3 className={styles.overviewCtaHeading}>Not Sure if {course.shortTitle} Is Right for You?</h3>
              <p className={styles.overviewCtaDesc}>
                Join a free demo session, explore the curriculum, experience live labs, and get expert career guidance before you enroll.
              </p>
            </div>
            <button
              type="button"
              className={styles.overviewCtaBtn}
              onClick={() => handleOpenCourseDemo(`${course.shortTitle} Free Demo`)}
            >
              Book Free Demo →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHAT YOU WILL LEARN (CORE MODULES GRID)
          ========================================================================= */}
      {course.learningOutcomes.length > 0 && (
        <section className={styles.curriculumSection} id="curriculum" aria-labelledby="curriculum-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderCenter}>
              <div className={styles.curriculumPill}>
                <Sparkles size={13} className={styles.pillSparkle} aria-hidden="true" />
                <span>Curriculum Highlights</span>
              </div>
              <h2 className={styles.curriculumHeading} id="curriculum-heading">
                What You&apos;ll Learn in{' '}
                <span className={styles.gradientText}>{course.shortTitle}</span>
              </h2>
              <p className={styles.curriculumSubtext}>
                Master key enterprise competencies through practical lab topologies, real scenarios, and mentor-led walkthroughs.
              </p>
            </div>

            <div className={styles.curriculumGrid}>
              {course.learningOutcomes.map((item, idx) => {
                const outcomeIcons = [Network, Globe, Server, GitFork, Route, Layers, ShieldCheck, Wrench, Wifi, Cpu, Cloud, Lock];
                const IconComp = outcomeIcons[idx % outcomeIcons.length];
                return (
                  <article key={idx} className={styles.curriculumCard}>
                    <div className={styles.cardTopRow}>
                      <div className={styles.curriculumIconWrap} aria-hidden="true">
                        <IconComp size={22} color="#ffffff" strokeWidth={2.2} />
                      </div>
                      <span className={styles.moduleBadge}>MOD {String(idx + 1).padStart(2, '0')}</span>
                    </div>

                    <h3 className={styles.curriculumCardTitle}>{item.title}</h3>
                    <p className={styles.curriculumCardDesc}>{item.description}</p>

                    <div className={styles.cardFooter}>
                      <span className={styles.labBadge}>
                        <span className={styles.greenPulseDot} aria-hidden="true" />
                        <span>Hands-on Lab Guided</span>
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
                  <h4 className={styles.footerBannerTitle}>Want the Full Detailed {course.shortTitle} Syllabus?</h4>
                  <p className={styles.footerBannerSubtext}>
                    Explore every module below or request the downloadable PDF guide with topic breakdown.
                  </p>
                </div>
              </div>
              <div className={styles.footerBannerActions}>
                <a href="#syllabus" className={styles.viewSyllabusBtn}>
                  <span>View Detailed Syllabus</span>
                  <ArrowDown size={14} />
                </a>
                <button
                  type="button"
                  className={styles.downloadBrochureBtn}
                  onClick={() => handleOpenCourseDemo(`${course.shortTitle} Syllabus PDF`)}
                >
                  <Download size={14} />
                  <span>Get Syllabus PDF</span>
                </button>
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
              <span>Your Learning Roadmap</span>
            </div>
            <h2 className={styles.roadmapHeading} id="roadmap-heading">
              Your Step-by-Step Journey in<br />{course.shortTitle}
            </h2>
            <p className={styles.roadmapSubtext}>
              Follow a structured 5-stage learning path designed to build practical expertise and career readiness.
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
                    handleOpenCourseDemo(`${course.shortTitle} Roadmap Demo`);
                  }
                }}
              >
                <span>{activeRoadmapStage === roadmapStages.length - 1 ? 'Book Free Demo' : 'Next'}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>

          <div className={styles.roadmapCtaBanner}>
            <div className={styles.roadmapCtaLeft}>
              <span className={styles.roadmapCtaPill}>Ready to start?</span>
              <h3 className={styles.roadmapCtaHeading}>Book Your Free Demo Class This Week</h3>
              <p className={styles.roadmapCtaSubtext}>
                Experience our teaching methodology, live labs, and learning platform before you enroll.
              </p>
            </div>
            <button
              type="button"
              className={styles.roadmapCtaBtn}
              onClick={() => handleOpenCourseDemo(`${course.shortTitle} Free Demo`)}
            >
              Book a Free Demo →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. DETAILED SYLLABUS ACCORDION + 6-SLICE COURSE OVERVIEW DECK + HANDS-ON LABS
          ========================================================================= */}
      <div id="syllabus">
        {course.curriculum.length > 0 && (
          <CourseCurriculum
            key={course.slug}
            courseKey={course.slug}
            heading={course.curriculumTitle || `${course.shortTitle} Course Syllabus`}
            subtext={`Explore all ${course.curriculum.length} modules structured cleanly from the official ${course.shortTitle} syllabus.`}
            modules={course.curriculum}
          />
        )}

        {/* 6-Slice Expanding Overview Showcase */}
        <section id="course-overview-section" className={styles.slicesSection}>
          <div className={styles.container}>
            <div className={styles.slicesHeader}>
              <span className={styles.slicesPill}>
                <BookOpen size={13} />
                <span>{course.shortTitle.toUpperCase()} OVERVIEW</span>
              </span>
              <h2 className={styles.slicesHeading}>{course.overviewTitle || `About ${course.shortTitle}`}</h2>
              <p className={styles.slicesSubtext}>
                Click any pillar to inspect course overview, target profiles, prerequisites, career opportunities, lab resources, and exam specs.
              </p>
            </div>

            <div className={styles.slicesPillBar} role="tablist">
              {[
                { label: '01. About Course', icon: Globe },
                { label: '02. Who Should Take?', icon: Users },
                { label: '03. Pre-Requisites', icon: ShieldCheck },
                { label: '04. Career Roles', icon: Briefcase },
                { label: '05. Labs & Tools', icon: Server },
                { label: '06. Exam & Details', icon: Award }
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
              {/* Panel 0: Overview */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 0 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(0)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 0}>
                  <div className={styles.sliceRailNum}>01</div>
                  <div className={styles.sliceRailIcon}><Globe size={18} /></div>
                  <span className={styles.sliceRailText}>About This Course</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 0}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>01 • Course Overview</span>
                    <h3 className={styles.sliceTitle}>{course.overviewTitle || `About ${course.shortTitle}`}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    {overviewContent.cleanParagraphs.map((para, pIdx) => (
                      <p key={`cp-${pIdx}`} className={styles.sliceParagraph} style={{ color: '#334155', lineHeight: 1.7 }}>
                        {para}
                      </p>
                    ))}
                    {overviewContent.structuredTopics.length > 0 && (
                      <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.75rem' }}>
                        {overviewContent.structuredTopics.map((topic, stIdx) => (
                          <div
                            key={`st-${stIdx}`}
                            style={{
                              padding: '0.85rem 1rem',
                              background: '#f8fafc',
                              borderLeft: '3px solid #0066cc',
                              borderRadius: '0.5rem'
                            }}
                          >
                            <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 750, color: '#0b1f3a' }}>
                              {topic.heading}
                            </h4>
                            <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: 1.6 }}>
                              {topic.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Panel 1: Who Should Attend */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 1 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(1)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 1}>
                  <div className={styles.sliceRailNum}>02</div>
                  <div className={styles.sliceRailIcon}><Users size={18} /></div>
                  <span className={styles.sliceRailText}>Who Should Take?</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 1}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>02 • Target Audience</span>
                    <h3 className={styles.sliceTitle}>Who Should Attend {course.shortTitle}?</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceAudienceGrid}>
                      {course.targetAudience.map((aud, aIdx) => (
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
                    <span className={styles.sliceBadge}>03 • Prerequisites</span>
                    <h3 className={styles.sliceTitle}>Prerequisites for {course.shortTitle}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    {course.prerequisites && course.prerequisites.length > 0 ? (
                      <div className={styles.slicePrereqGrid}>
                        {course.prerequisites.map((pr, prIdx) => (
                          <div key={prIdx} className={styles.slicePrereqCard}>
                            <div className={styles.slicePrereqIcon}><ShieldCheck size={18} color="#0066cc" /></div>
                            <span>{pr}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className={styles.sliceParagraph}>
                        No mandatory formal prerequisites are specified on the official {course.shortTitle} curriculum. Basic IT/networking familiarity helps speed up lab progression.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Panel 3: Career Roles & Job Guarantee Terms */}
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
                    <span className={styles.sliceBadge}>04 • Career Opportunities</span>
                    <h3 className={styles.sliceTitle}>Career Pathways Post {course.shortTitle}</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    {course.careerRoles && course.careerRoles.length > 0 ? (
                      <div className={styles.sliceRolesGrid}>
                        {course.careerRoles.map((role, rIdx) => (
                          <div key={rIdx} className={styles.sliceRoleBadge}>
                            <span className={styles.sliceRoleDot} />
                            <span>{role}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className={styles.sliceParagraph}>
                        Graduates pursue specialized engineering, deployment, and security architecture roles aligned with {course.shortTitle} across enterprise IT and managed service providers.
                      </p>
                    )}
                    {course.jobGuaranteeDetails && (
                      <div className={styles.sliceDeviceCallout} style={{ marginTop: '1rem' }}>
                        <ShieldCheck size={16} color="#0284c7" style={{ flexShrink: 0, marginTop: 2 }} />
                        <div>
                          <p style={{ marginBottom: '0.4rem', fontWeight: 700 }}>{course.jobGuaranteeDetails.summary}</p>
                          <p>{course.jobGuaranteeDetails.terms.join(' • ')}</p>
                        </div>
                      </div>
                    )}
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
                  <span className={styles.sliceRailText}>Labs &amp; Methodology</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 4}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>05 • Practical Environment</span>
                    <h3 className={styles.sliceTitle}>Lab Methodology &amp; Equipment</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceDevicesGrid}>
                      {course.trainingMethodology.map((m, mIdx) => (
                        <div key={mIdx} className={styles.sliceDeviceBox}>
                          <span className={styles.sliceDeviceTag}>Method {mIdx + 1}</span>
                          <p className={styles.sliceDeviceText}>{m}</p>
                        </div>
                      ))}
                      {course.devicesList?.map((dev, dIdx) => (
                        <div key={`dev-${dIdx}`} className={styles.sliceDeviceBox}>
                          <span className={styles.sliceDeviceTag}>Equipment</span>
                          <p className={styles.sliceDeviceText}>{dev}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 5: Exam & Program Details */}
              <div
                className={`${styles.sliceCol} ${activeSlice === 5 ? styles.sliceColActive : styles.sliceColCollapsed}`}
                onClick={() => setActiveSlice(5)}
              >
                <div className={styles.sliceRail} aria-hidden={activeSlice === 5}>
                  <div className={styles.sliceRailNum}>06</div>
                  <div className={styles.sliceRailIcon}><Award size={18} /></div>
                  <span className={styles.sliceRailText}>Exam &amp; Program Specs</span>
                  <div className={styles.sliceRailChevron}><ChevronDown size={18} /></div>
                </div>
                <div className={styles.sliceExpandedView} aria-hidden={activeSlice !== 5}>
                  <div className={styles.sliceTopRow}>
                    <span className={styles.sliceBadge}>06 • Course Details</span>
                    <h3 className={styles.sliceTitle}>{course.shortTitle} Specifications</h3>
                  </div>
                  <div className={styles.sliceBodyScroll} data-lenis-prevent>
                    <div className={styles.sliceExamTable}>
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Program</span>
                        <strong className={styles.sliceExamVal}>{course.title}</strong>
                      </div>
                      {course.certification && (
                        <div className={styles.sliceExamRow}>
                          <span className={styles.sliceExamKey}>Certification Track</span>
                          <strong className={styles.sliceExamVal}>{course.certification}</strong>
                        </div>
                      )}
                      {course.examCode && (
                        <div className={styles.sliceExamRow}>
                          <span className={styles.sliceExamKey}>Exam Code</span>
                          <strong className={styles.sliceExamVal}>{course.examCode}</strong>
                        </div>
                      )}
                      {course.duration && (
                        <div className={styles.sliceExamRow}>
                          <span className={styles.sliceExamKey}>Duration</span>
                          <strong className={styles.sliceExamVal}>{course.duration}</strong>
                        </div>
                      )}
                      <div className={styles.sliceExamRow}>
                        <span className={styles.sliceExamKey}>Delivery Modes</span>
                        <strong className={styles.sliceExamVal}>{course.trainingModes.join(' / ')}</strong>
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
                  <span>Hands-on Labs</span>
                </div>
                <h2 className={styles.handsOnTitle}>
                  <span className={styles.handsOnHighlight}>Practical Lab Environments</span> for {course.shortTitle}
                </h2>
                <p className={styles.handsOnSubtext}>
                  Practice configuration, verification, and troubleshooting across core {domainLabel} domains with instructor support.
                </p>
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
                  <h4 className={styles.labCtaTitle}>Experience {course.shortTitle} Labs Live</h4>
                  <p className={styles.labCtaSubtext}>
                    Book a free 2-hour orientation session with our certified instructors before enrolling.
                  </p>
                </div>
                <div className={styles.labCtaActions}>
                  <button
                    type="button"
                    className={styles.labPrimaryBtn}
                    onClick={() => handleOpenCourseDemo(`${course.shortTitle} Lab Demo`)}
                  >
                    <Terminal size={16} />
                    <span>Book Free 2-Hour Lab Demo</span>
                  </button>
                  <button
                    type="button"
                    className={styles.labSecondaryBtn}
                    onClick={() => handleOpenCourseDemo(`${course.shortTitle} Lab Blueprint`)}
                  >
                    <Download size={15} />
                    <span>Download Syllabus</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* =========================================================================
          8. ELITE FACULTY (UNIFIED SECTION #trainers)
          ========================================================================= */}
      <TrainersSection />

      {/* =========================================================================
          9. INSTITUTE COMPARISON TABLE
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
          sectionAriaLabel={`${course.shortTitle} Training Comparison`}
        />
      </section>

      {/* =========================================================================
          10. CAREER GROWTH ROADMAP
          ========================================================================= */}
      <section id="career-growth" aria-label="Career Growth Roadmap" style={{ background: '#ffffff' }}>
        <CareerGrowthRoadmap
          onOpenDemo={handleOpenCourseDemo}
          subjectName={course.shortTitle}
          eyebrowText={`${course.category.toUpperCase()} CAREER ROADMAP & PROGRESSION`}
          customSteps={careerSteps}
          hideSalaryMetrics={true}
          customSubtext={`Explore progression stages and industry roles aligned to ${course.shortTitle} (${course.examCode || course.certification || course.category}).`}
          catalystHeading={`Plan Your ${course.shortTitle} Career Roadmap`}
          catalystSubtext="Book a free 1-on-1 counseling session to map your certification sequence, practical lab path, and role readiness."
        />
      </section>

      {/* =========================================================================
          11. CAMPUS LIFE & PLACEMENT PARTNERS & REVIEWS
          ========================================================================= */}
      <CampusLife />

      <section id="placement" aria-label="Placement Partners" style={{ background: '#ffffff' }}>
        <PlacementPartners />
      </section>

      <section id="reviews" aria-label="Student Reviews" style={{ background: '#f1f6fa' }}>
        <GoogleReviews />
      </section>

      {/* =========================================================================
          12. UPCOMING LIVE BATCHES SCHEDULE (VALID FUTURE DATES ONLY)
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
              <span>Enrollment Schedule</span>
            </div>
            <h2 className={styles.sectionTitle} id="batches-heading">Upcoming {course.shortTitle} Batches</h2>
            <p className={styles.sectionSubtext}>
              Flexible weekday and weekend schedules available in {course.trainingModes.join(' / ')} modes.
            </p>
          </div>

          <div className={styles.batchesTableWrapper}>
            <table className={styles.batchesTable} aria-label={`${course.shortTitle} Batches Schedule`}>
              <thead>
                <tr>
                  <th scope="col">Schedule</th>
                  <th scope="col">Batch Type</th>
                  <th scope="col">Training Mode</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {validBatches.length > 0 ? (
                  validBatches.map((batch, idx) => (
                    <tr key={idx}>
                      <td><div style={{ fontWeight: 750, color: '#0f172a' }}>{batch.dateLabel}</div></td>
                      <td><span className={styles.batchBadge} style={{ background: '#f1f5f9', color: '#334155' }}>Upcoming Batch</span></td>
                      <td><span className={`${styles.batchBadge} ${styles.batchBadgeClassroom}`}>{batch.mode || course.trainingModes.join(' / ')}</span></td>
                      <td style={{ color: '#475569', fontWeight: 600 }}>{course.duration || 'Flexible'}</td>
                      <td><span style={{ color: '#059669', fontWeight: 700, fontSize: '0.75rem' }}>● Open</span></td>
                      <td>
                        <button
                          type="button"
                          className={styles.enrollBtnSmall}
                          onClick={() => handleOpenCourseDemo(`${course.shortTitle} - ${batch.dateLabel}`)}
                        >
                          Book Seat
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td><div style={{ fontWeight: 750, color: '#0f172a' }}>Rolling Upcoming Batches</div></td>
                    <td><span className={styles.batchBadge} style={{ background: '#f1f5f9', color: '#334155' }}>Weekday &amp; Weekend</span></td>
                    <td><span className={`${styles.batchBadge} ${styles.batchBadgeClassroom}`}>{course.trainingModes.join(' / ')}</span></td>
                    <td style={{ color: '#475569', fontWeight: 600 }}>{course.duration || 'Flexible Schedule'}</td>
                    <td><span style={{ color: '#059669', fontWeight: 700, fontSize: '0.75rem' }}>● Inquire Now</span></td>
                    <td>
                      <button
                        type="button"
                        className={styles.enrollBtnSmall}
                        onClick={() => handleOpenCourseDemo(`${course.shortTitle} Batch Enquiry`)}
                      >
                        Check Next Date
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          13. FREQUENTLY ASKED QUESTIONS (EXACT SPLIT-SCREEN MASTER READER)
          ========================================================================= */}
      <CCNAFaqSection
        customFaqs={course.faqs}
        courseTag={course.shortTitle}
        onOpenDemo={handleOpenCourseDemo}
      />

      {/* =========================================================================
          14. RELATED COURSES (MODERN ANIMATED DOMAIN-MATCHED CARDS)
          ========================================================================= */}
      {relatedCourses.length > 0 && (
        <section className={relStyles.relatedSection} id="related-courses" aria-labelledby="related-courses-heading">
          <div className={relStyles.ambientPattern} aria-hidden="true" />
          <div className={relStyles.innerContainer}>
            <div className={relStyles.headerWrap}>
              <div className={relStyles.eyebrowPill}>
                <span className={relStyles.pulseDot} aria-hidden="true" />
                <Sparkles size={13} aria-hidden="true" />
                <span>Recommended Next Steps</span>
              </div>
              <h2 className={relStyles.heading} id="related-courses-heading">
                {keepHyphensTogether(relatedHeading)}
              </h2>
              <p className={relStyles.subtext}>
                Continue advancing your architecture expertise with companion certification tracks at I&#8209;Medita.
              </p>
            </div>

            <div className={relStyles.cardsGrid}>
              {relatedCourses.slice(0, 3).map((rc, rIdx) => {
                const rcDur = (rc.duration || 'Instructor-Led').split('(')[0].split('/')[0].trim();
                const rcMods = rc.curriculum.length;
                return (
                  <Link key={rc.slug} to={`/courses/${rc.slug}/`} className={relStyles.card}>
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
                      <h3 className={relStyles.cardTitle}>{keepHyphensTogether(rc.shortTitle)}</h3>
                      <p className={relStyles.cardDesc}>{getConciseHeroText(rc.heroDescription, 138)}</p>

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
                        <span className={relStyles.ctaLabel}>Explore Program</span>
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
          15. FINAL BOTTOM LEAD CALL-TO-ACTION SECTION (CCNA MASTER DESIGN)
          ========================================================================= */}
      <footer className={styles.bottomCtaSection} role="region" aria-labelledby="bottom-cta-heading">
        <div className={styles.container}>
          <div className={styles.bottomCtaCard}>
            <div className={styles.bottomEyebrow}>
              <Sparkles size={13} aria-hidden="true" />
              <span>START YOUR {(course.category === 'Job Guarantee Programs' ? 'JOB GUARANTEE' : course.category).toUpperCase()} JOURNEY</span>
            </div>
            <h2 className={styles.bottomTitle} id="bottom-cta-heading">
              Ready to Advance with <br />
              <span className={styles.highlightText}>{course.shortTitle}?</span>
            </h2>
            <p className={styles.bottomSub}>
              Attend our free practical orientation session. Meet our verified instructors and explore the curriculum and lab workflow before enrolling.
            </p>
            <div className={styles.bottomBtnRow}>
              <button
                type="button"
                className={styles.primaryCtaBtn}
                onClick={() => handleOpenCourseDemo(course.shortTitle)}
              >
                <PhoneCall size={16} aria-hidden="true" />
                <span>Book Free 2-Hour Practical Demo</span>
              </button>

              <button
                type="button"
                className={styles.secondaryCtaBtn}
                onClick={() => handleOpenCourseDemo(`${course.shortTitle} Syllabus`)}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download {course.shortTitle} Syllabus</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default CourseDetailTemplate;
