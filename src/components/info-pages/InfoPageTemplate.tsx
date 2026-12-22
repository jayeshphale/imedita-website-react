import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileText,
  Globe,
  Headphones,
  Home,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  QrCode,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import type { InfoActionButton, InfoPageConfig } from '../../types/infoPage';
import type { BlogManifestEntry } from '../../types/blog';
import { FAQAccordion } from '../blog-common/FAQAccordion';
import { trainersData } from '../../data/trainersData';
import { getAllCourses } from '../../data/courses';
import { getAllCategories } from '../../data/categories';
import { getAllGeoLandingPages } from '../../data/landing-pages';
import { BLOG_MANIFEST } from '../../data/blogs/manifest';
import { VOUCHER_MANIFEST } from '../../data/vouchers/manifest';
import { EnquirySubmissionResult, submitEnquiry } from '../../utils/enquiryClient';
import {
  buildBreadcrumbListSchema,
  safeJsonLd,
  upsertCanonical,
  upsertMeta
} from '../../utils/seoHelpers';
import styles from './InfoPageTemplate.module.css';

interface InfoPageTemplateProps {
  page: InfoPageConfig;
  allInfoPages?: InfoPageConfig[];
}

const LEGAL_POLICY_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy/', slug: 'privacy-policy' },
  { label: 'Terms of Use', href: '/terms-and-policies/', slug: 'terms-and-policies' },
  { label: 'Payment & Refund Policy', href: '/refund-policy/', slug: 'refund-policy' },
  { label: 'Payment Modes', href: '/payment-modes/', slug: 'payment-modes' }
];

const SUPPORT_TOPICS = [
  'Lab & Rack Access',
  'LMS / Video Recordings',
  'Batch Schedule / Doubt',
  'Fee Receipt / Billing',
  'Other Technical Query'
];

type ResourceTrackKey = 'all' | 'cisco' | 'security' | 'cloud';

function inferBlogTrack(post: BlogManifestEntry): Exclude<ResourceTrackKey, 'all'> {
  const hay = `${post.category} ${post.title} ${post.h1} ${post.keywords.join(' ')}`.toLowerCase();
  if (
    hay.includes('firewall') ||
    hay.includes('security') ||
    hay.includes('hacking') ||
    hay.includes('ceh') ||
    hay.includes('palo alto') ||
    hay.includes('fortinet') ||
    hay.includes('fortigate') ||
    hay.includes('checkpoint') ||
    hay.includes('check point') ||
    hay.includes('soc') ||
    hay.includes('asa') ||
    hay.includes('ise')
  ) {
    return 'security';
  }
  if (
    hay.includes('aws') ||
    hay.includes('cloud') ||
    hay.includes('linux') ||
    hay.includes('f5') ||
    hay.includes('automation') ||
    hay.includes('ansible') ||
    hay.includes('python') ||
    hay.includes('devnet')
  ) {
    return 'cloud';
  }
  return 'cisco';
}

function inferPlaylistTrack(card: InfoActionButton): Exclude<ResourceTrackKey, 'all'> {
  const hay = `${card.label} ${card.description || ''}`.toLowerCase();
  if (hay.includes('firewall') || hay.includes('security') || hay.includes('palo alto')) {
    return 'security';
  }
  if (hay.includes('aws') || hay.includes('cloud')) {
    return 'cloud';
  }
  return 'cisco';
}

function renderPaymentIcon(badge?: string, label?: string) {
  const hay = `${badge || ''} ${label || ''}`.toLowerCase();
  if (hay.includes('upi') || hay.includes('qr')) return <QrCode size={22} aria-hidden="true" />;
  if (hay.includes('usd')) return <DollarSign size={22} aria-hidden="true" />;
  if (hay.includes('international')) return <Globe size={22} aria-hidden="true" />;
  return <CreditCard size={22} aria-hidden="true" />;
}

export function InfoPageTemplate({ page, allInfoPages = [] }: InfoPageTemplateProps) {
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [supportTopic, setSupportTopic] = useState<string>('Lab & Rack Access');
  const [companyTrap, setCompanyTrap] = useState('');
  const [errorState, setErrorState] = useState<{ slug: string; msg: string }>({
    slug: page.slug,
    msg: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    slug: string;
    result: EnquirySubmissionResult | null;
  }>({ slug: page.slug, result: null });

  const errorMsg = errorState.slug === page.slug ? errorState.msg : '';
  const submitResult = submitState.slug === page.slug ? submitState.result : null;
  const setErrorMsg = (msg: string) => setErrorState({ slug: page.slug, msg });
  const setSubmitResult = (result: EnquirySubmissionResult | null) =>
    setSubmitState({ slug: page.slug, result });

  // Interactive filter state scoped per page slug (avoids synchronous setState in useEffect)
  const [filterState, setFilterState] = useState<{
    slug: string;
    query: string;
    sitemapCat: string;
    track: ResourceTrackKey;
  }>({ slug: page.slug, query: '', sitemapCat: 'all', track: 'all' });

  const searchQuery = filterState.slug === page.slug ? filterState.query : '';
  const sitemapCategoryFilter = filterState.slug === page.slug ? filterState.sitemapCat : 'all';
  const resourceTrack: ResourceTrackKey =
    filterState.slug === page.slug ? filterState.track : 'all';

  const setSearchQuery = (q: string) =>
    setFilterState((prev) => ({
      slug: page.slug,
      query: q,
      sitemapCat: prev.slug === page.slug ? prev.sitemapCat : 'all',
      track: prev.slug === page.slug ? prev.track : 'all'
    }));

  const setSitemapCategoryFilter = (cat: string) =>
    setFilterState((prev) => ({
      slug: page.slug,
      query: prev.slug === page.slug ? prev.query : '',
      sitemapCat: cat,
      track: prev.slug === page.slug ? prev.track : 'all'
    }));

  const setResourceTrack = (track: ResourceTrackKey) =>
    setFilterState((prev) => ({
      slug: page.slug,
      query: prev.slug === page.slug ? prev.query : '',
      sitemapCat: prev.slug === page.slug ? prev.sitemapCat : 'all',
      track
    }));

  useEffect(() => {
    const prevTitle = document.title;
    document.title = page.title;
    const canonical = upsertCanonical(page.canonicalUrl);
    upsertMeta('name', 'description', page.metaDescription);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', page.title);
    upsertMeta('property', 'og:description', page.metaDescription);
    upsertMeta('property', 'og:url', canonical);

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': page.kind === 'faq-hub' ? 'FAQPage' : 'WebPage',
        name: page.title,
        description: page.metaDescription,
        url: canonical
      },
      buildBreadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: page.breadcrumbLabel, url: page.url }
      ])
    ];

    if (page.faqGroups && page.faqGroups.length > 0) {
      const allFaqs = page.faqGroups.flatMap((g) => g.items);
      schemas[0] = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: allFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      };
    }

    const scriptId = `info-page-jsonld-${page.slug}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = safeJsonLd(schemas);

    return () => {
      document.title = prevTitle;
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, [page]);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (companyTrap.trim().length > 0) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name (minimum 2 characters).');
      return;
    }
    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setErrorMsg('Please enter a valid 7–15 digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const trimmedNotes = notes.trim();
    const finalMessage =
      page.slug === 'submit-support-ticket'
        ? `[Support Topic: ${supportTopic}]${trimmedNotes ? ` ${trimmedNotes}` : ''}`
        : trimmedNotes;

    setIsSubmitting(true);
    try {
      const res = await submitEnquiry({
        formType: page.enquiryFormSource || 'info_page',
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        course: page.h1,
        message: finalMessage,
        sourceUrl:
          typeof window !== 'undefined' ? window.location.href : canonicalFallback(page.url),
        companyTrap
      });
      setSubmitResult(res);
    } catch {
      setErrorMsg('Network error submitting your request. Please retry or email info@imedita.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const blogEntriesForHub = useMemo(
    () =>
      page.blogFilterTag
        ? BLOG_MANIFEST.filter((b) => b.articleType === page.blogFilterTag)
        : [],
    [page.blogFilterTag]
  );

  // Filtered blog resource entries for Interview Guides / Resume Samples
  const filteredBlogEntries = useMemo(() => {
    if (blogEntriesForHub.length === 0) return [];
    const q = searchQuery.trim().toLowerCase();
    return blogEntriesForHub.filter((post) => {
      const trackOk = resourceTrack === 'all' || inferBlogTrack(post) === resourceTrack;
      if (!trackOk) return false;
      if (!q) return true;
      return (
        post.h1.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [blogEntriesForHub, searchQuery, resourceTrack]);

  // Track counts for blog hub filters
  const blogTrackCounts = useMemo(() => {
    const counts = { all: blogEntriesForHub.length, cisco: 0, security: 0, cloud: 0 };
    blogEntriesForHub.forEach((p) => {
      counts[inferBlogTrack(p)] += 1;
    });
    return counts;
  }, [blogEntriesForHub]);

  // Precomputed sitemap data including the 19 Geo & Bootcamp routes
  const sitemapData = useMemo(() => {
    if (!page.isHtmlSitemap) return null;
    const courses = getAllCourses().map((c) => ({
      label: c.shortTitle || c.title,
      href: `/courses/${c.slug}/`,
      meta: c.category || 'Core Track'
    }));
    const categories = getAllCategories().map((cat) => ({
      label: cat.originalCategoryTitle,
      href: `/course-category/${cat.slug}/`,
      meta: 'Category Hub'
    }));
    const geoPages = getAllGeoLandingPages().map((g) => ({
      label: `${g.courseShortName} — ${g.cityName}`,
      href: g.slug,
      meta: g.pageType === 'bootcamp' ? 'Bootcamp' : g.regionLabel
    }));
    const vouchers = [
      { label: 'All Exam Vouchers Hub', href: '/voucher/', meta: 'Directory' },
      ...VOUCHER_MANIFEST.map((v) => ({
        label: v.shortTitle,
        href: v.url,
        meta: v.vendor || 'Voucher'
      }))
    ];
    const blogs = [
      { label: 'All Technical Blog Articles', href: '/blog/', meta: 'Journal Hub' },
      ...BLOG_MANIFEST.map((b) => ({
        label: b.h1,
        href: b.url,
        meta: b.category
      }))
    ];
    const institutional = [
      { label: 'Home', href: '/', meta: 'Primary' },
      { label: 'All Training Courses', href: '/courses/', meta: 'Catalog' },
      { label: 'About I-Medita', href: '/about-us/', meta: 'Company' },
      { label: 'Contact & Pune Campus', href: '/contact/', meta: 'Admissions' },
      { label: 'Student Success Stories', href: '/success-stories/', meta: 'Placements' },
      { label: 'Elite Faculty & Trainers Directory', href: '/trainers/', meta: 'Mentors' },
      ...allInfoPages.map((info) => ({
        label: info.breadcrumbLabel,
        href: info.url,
        meta: info.kind.toUpperCase()
      }))
    ];

    const groups = [
      { id: 'courses', title: 'Core Certification Courses', items: courses },
      { id: 'categories', title: 'Course Categories', items: categories },
      { id: 'geo', title: 'City & Intensive Bootcamp Pages', items: geoPages },
      { id: 'vouchers', title: 'Official Exam Vouchers', items: vouchers },
      { id: 'blogs', title: 'Technical Blog & Interview Guides', items: blogs },
      { id: 'institutional', title: 'Institutional, Legal & Support Desks', items: institutional }
    ];

    const totalUrls = groups.reduce((acc, g) => acc + g.items.length, 0);
    return { groups, totalUrls };
  }, [page.isHtmlSitemap, allInfoPages]);

  const filteredSitemapGroups = useMemo(() => {
    if (!sitemapData) return [];
    const q = searchQuery.trim().toLowerCase();
    return sitemapData.groups
      .filter((g) => sitemapCategoryFilter === 'all' || g.id === sitemapCategoryFilter)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter(
              (item) =>
                item.label.toLowerCase().includes(q) ||
                item.href.toLowerCase().includes(q) ||
                item.meta.toLowerCase().includes(q)
            )
          : g.items
      }))
      .filter((g) => g.items.length > 0);
  }, [sitemapData, sitemapCategoryFilter, searchQuery]);

  // Hero accent modifier by archetype
  const heroVariantClass =
    page.kind === 'b2b'
      ? styles.heroSectionB2B
      : page.kind === 'international'
        ? styles.heroSectionInternational
        : page.kind === 'legal'
          ? styles.heroSectionLegal
          : page.kind === 'utility'
            ? styles.heroSectionUtility
            : page.kind === 'sitemap-hub'
              ? styles.heroSectionSitemap
              : page.kind === 'resource-hub'
                ? styles.heroSectionResource
                : styles.heroSectionFaq;

  // Derived hero telemetry pills when `page.facts` isn't specified
  const derivedTelemetry = useMemo(() => {
    if (page.facts && page.facts.length > 0) return null;
    if (page.kind === 'legal') {
      return [
        { label: 'Policy Structure', value: `${page.sections.length} Documented Clauses` },
        { label: 'Registered Entity', value: 'I-Medita Learning Solutions Pvt. Ltd.' },
        { label: 'Legal Jurisdiction', value: 'Pune, Maharashtra, India' }
      ];
    }
    if (page.slug === 'myfees') {
      return [
        { label: 'Active Channels', value: '4 Official Payment Links' },
        { label: 'Accepted Modes', value: 'UPI, Cards, NetBanking & EMI' },
        { label: 'Support Desk', value: '+91 87500 04411' }
      ];
    }
    if (page.isHtmlSitemap && sitemapData) {
      return [
        { label: 'Total Destinations', value: `${sitemapData.totalUrls} Indexed Routes` },
        { label: 'Courses & Tracks', value: `${getAllCourses().length} Global Courses` },
        { label: 'Regional & Bootcamps', value: `${getAllGeoLandingPages().length} City Pages` },
        { label: 'Guides & Vouchers', value: `${BLOG_MANIFEST.length} Guides • ${VOUCHER_MANIFEST.length} Vouchers` }
      ];
    }
    if (page.slug === 'interview-guides') {
      return [
        { label: 'Library Size', value: `${blogEntriesForHub.length} Technical Guides` },
        { label: 'Core Domains', value: 'CCNA, CCNP, CCIE, Firewalls & SOC' },
        { label: 'Access Tier', value: '100% Free Open Prep' }
      ];
    }
    if (page.slug === 'resume-samples') {
      return [
        { label: 'Ready Templates', value: `${blogEntriesForHub.length} Role Formats` },
        { label: 'Target Roles', value: 'Network Engineer & Cyber Security' },
        { label: 'Format', value: 'ATS-Friendly Lab Structure' }
      ];
    }
    if (page.slug === 'free-courses') {
      const playlistCount = page.sections.reduce((n, s) => n + (s.cards?.length || 0), 0);
      return [
        { label: 'Full Playlists', value: `${playlistCount} Self-Paced Series` },
        { label: 'Video Curriculum', value: '60+ Hours Open Access' },
        { label: 'Domains Covered', value: 'CCNA, Palo Alto, BGP & AWS' }
      ];
    }
    return null;
  }, [page, sitemapData, blogEntriesForHub.length]);

  const isLegalPage = page.kind === 'legal';
  const isMyFeesPage = page.slug === 'myfees';
  const isSupportTicketPage = page.slug === 'submit-support-ticket';
  const isFreeCoursesPage = page.slug === 'free-courses';

  // Render a standard info section body (reused seamlessly across Legal, B2B, and Standard layouts)
  const renderSectionContent = (section: InfoPageConfig['sections'][number], index: number) => {
    const usePlaylistFilter = isFreeCoursesPage && section.cards && section.cards.length > 0;
    const displayedCards = usePlaylistFilter
      ? (section.cards || []).filter((c) => {
          const trackOk = resourceTrack === 'all' || inferPlaylistTrack(c) === resourceTrack;
          if (!trackOk) return false;
          const q = searchQuery.trim().toLowerCase();
          if (!q) return true;
          return (
            c.label.toLowerCase().includes(q) ||
            (c.description || '').toLowerCase().includes(q) ||
            (c.badge || '').toLowerCase().includes(q)
          );
        })
      : section.cards;

    return (
      <section
        key={section.id}
        id={section.id}
        className={isLegalPage ? styles.legalClauseCard : styles.sectionCard}
      >
        <div className={styles.sectionHeaderRow}>
          <span className={styles.sectionIndexPill} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
        </div>

        {section.paragraphs?.map((para, idx) => (
          <p key={idx} className={styles.paragraph}>
            {para}
          </p>
        ))}

        {section.lists?.map((list, lIdx) =>
          list.ordered ? (
            <ol key={lIdx} className={styles.orderedList}>
              {list.items.map((item, iIdx) => (
                <li key={iIdx}>{item}</li>
              ))}
            </ol>
          ) : (
            <ul key={lIdx} className={styles.bulletList}>
              {list.items.map((item, iIdx) => (
                <li key={iIdx}>
                  <CheckCircle2 size={15} className={styles.bulletCheckIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )
        )}

        {section.table && (
          <div className={styles.tableWrap}>
            <table className={styles.dataTable}>
              {section.table.caption && (
                <caption className={styles.srOnly}>{section.table.caption}</caption>
              )}
              <thead>
                <tr>
                  {section.table.headers.map((h, hIdx) => (
                    <th key={hIdx} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>
                        {/^https?:\/\//i.test(cell) ? (
                          <a
                            href={cell}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.sitemapInlineLink}
                          >
                            {cell}
                          </a>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {usePlaylistFilter && (
          <div className={styles.resourceFilterToolbar} aria-label="Filter video playlists">
            <div className={styles.searchInputWrap}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search free playlists (e.g. CCNA, Palo Alto, AWS, BGP)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search free courses"
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.searchClearBtn}
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <div className={styles.filterPillsRow} role="tablist" aria-label="Filter playlists by track">
              {[
                { key: 'all' as ResourceTrackKey, label: `All Playlists (${section.cards?.length || 0})` },
                { key: 'cisco' as ResourceTrackKey, label: 'Routing & Subnetting' },
                { key: 'security' as ResourceTrackKey, label: 'Firewalls & Security' },
                { key: 'cloud' as ResourceTrackKey, label: 'AWS Cloud' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={resourceTrack === tab.key}
                  className={`${styles.filterPill} ${
                    resourceTrack === tab.key ? styles.filterPillActive : ''
                  }`}
                  onClick={() => setResourceTrack(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {displayedCards && displayedCards.length > 0 ? (
          isMyFeesPage ? (
            <div className={styles.paymentChannelsGrid}>
              {displayedCards.map((card) => (
                <a
                  key={card.label + card.href}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.paymentChannelCard}
                >
                  <div className={styles.paymentCardTop}>
                    <span className={styles.paymentIconBox}>
                      {renderPaymentIcon(card.badge, card.label)}
                    </span>
                    {card.badge && <span className={styles.paymentBadge}>{card.badge}</span>}
                  </div>
                  <h3 className={styles.paymentCardTitle}>{card.label}</h3>
                  {card.description && (
                    <p className={styles.paymentCardDesc}>{card.description}</p>
                  )}
                  <span className={styles.paymentCardFooter}>
                    <span>Proceed to Official Checkout</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          ) : isFreeCoursesPage ? (
            <div className={styles.playlistGrid}>
              {displayedCards.map((card, cIdx) => (
                <a
                  key={card.label + card.href}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.playlistCard}
                >
                  <div className={styles.playlistCardTop}>
                    <span className={styles.playlistPlayBadge}>
                      <PlayCircle size={18} aria-hidden="true" />
                      <span>{card.badge || 'Free Playlist'}</span>
                    </span>
                    <span className={styles.playlistIndex}>
                      #{String(cIdx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className={styles.actionCardTitle}>{card.label}</h3>
                  {card.description && (
                    <p className={styles.actionCardDesc}>{card.description}</p>
                  )}
                  <span className={styles.actionCardLinkText}>
                    <span>Watch Full Playlist on YouTube</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className={styles.actionCardsGrid}>
              {displayedCards.map((card) =>
                card.external ? (
                  <a
                    key={card.label + card.href}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionCard}
                  >
                    {card.badge && <span className={styles.actionCardBadge}>{card.badge}</span>}
                    <h3 className={styles.actionCardTitle}>{card.label}</h3>
                    {card.description && (
                      <p className={styles.actionCardDesc}>{card.description}</p>
                    )}
                    <span className={styles.actionCardLinkText}>
                      <span>Open Link</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <Link key={card.label + card.href} to={card.href} className={styles.actionCard}>
                    {card.badge && <span className={styles.actionCardBadge}>{card.badge}</span>}
                    <h3 className={styles.actionCardTitle}>{card.label}</h3>
                    {card.description && (
                      <p className={styles.actionCardDesc}>{card.description}</p>
                    )}
                    <span className={styles.actionCardLinkText}>
                      <span>View Details</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                )
              )}
            </div>
          )
        ) : (
          usePlaylistFilter && (
            <div className={styles.emptyFilterBox}>
              <p>No free video playlists match your current filter.</p>
              <button
                type="button"
                className={styles.resetFilterBtn}
                onClick={() => {
                  setSearchQuery('');
                  setResourceTrack('all');
                }}
              >
                Show All Playlists
              </button>
            </div>
          )
        )}

        {section.gallery && section.gallery.length > 0 && (
          <div className={styles.galleryGrid}>
            {section.gallery.map((g) => (
              <figure key={g.title} className={styles.galleryItem}>
                <img src={g.image} alt={g.title} className={styles.galleryImg} loading="lazy" />
                <figcaption className={styles.galleryCaptionBox}>
                  <span className={styles.galleryTag}>{g.category}</span>
                  <p className={styles.galleryTitle}>{g.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className={styles.pageWrapper}>
      {/* =====================================================================
          HERO BANNER (DARK GRADIENT ACROSS ALL ARCHETYPES WITH ACCENT GLOW)
          ===================================================================== */}
      <section className={`${styles.heroSection} ${heroVariantClass}`}>
        <div className={styles.heroGridBg} aria-hidden="true" />
        <div className={styles.heroGlowPrimary} aria-hidden="true" />
        <div className={styles.heroGlowSecondary} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className={styles.breadcrumbSep} aria-hidden="true" />
            <span className={styles.breadcrumbCurrent} aria-current="page">
              {page.breadcrumbLabel}
            </span>
          </nav>

          <span className={styles.eyebrow}>
            <Sparkles size={13} aria-hidden="true" />
            <span>{page.eyebrow}</span>
          </span>
          <h1 className={styles.heroTitle}>{page.h1}</h1>
          <p className={styles.heroSubtitle}>{page.subtitle}</p>

          {(page.primaryCta || page.secondaryCta) && (
            <div className={styles.ctaRow}>
              {page.primaryCta &&
                (page.primaryCta.external ? (
                  <a
                    href={page.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnPrimary}
                  >
                    <span>{page.primaryCta.label}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : page.primaryCta.href.startsWith('#') ? (
                  <a href={page.primaryCta.href} className={styles.btnPrimary}>
                    <span>{page.primaryCta.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <Link to={page.primaryCta.href} className={styles.btnPrimary}>
                    <span>{page.primaryCta.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ))}

              {page.secondaryCta &&
                (page.secondaryCta.external ? (
                  <a
                    href={page.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnSecondary}
                  >
                    <span>{page.secondaryCta.label}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <Link to={page.secondaryCta.href} className={styles.btnSecondary}>
                    <span>{page.secondaryCta.label}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
            </div>
          )}

          {page.facts && page.facts.length > 0 && (
            <div className={styles.factsGrid}>
              {page.facts.map((fact) => (
                <div key={fact.label} className={styles.factCard}>
                  <span className={styles.factLabel}>{fact.label}</span>
                  <span className={styles.factValue}>{fact.value}</span>
                </div>
              ))}
            </div>
          )}

          {!page.facts && derivedTelemetry && (
            <div className={styles.factsGrid}>
              {derivedTelemetry.map((item) => (
                <div key={item.label} className={styles.factCard}>
                  <span className={styles.factLabel}>{item.label}</span>
                  <span className={styles.factValue}>{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          LEGAL DOCUMENT CROSS-NAVIGATION RIBBON
          ===================================================================== */}
      {isLegalPage && (
        <div className={styles.legalSwitcherBand}>
          <div className={styles.legalSwitcherInner}>
            <span className={styles.legalSwitcherLabel}>
              <Scale size={14} aria-hidden="true" />
              <span>Official Policies:</span>
            </span>
            <nav className={styles.legalSwitcherNav} aria-label="Legal and compliance pages">
              {LEGAL_POLICY_LINKS.map((item) => {
                const isActive =
                  page.slug === item.slug ||
                  location.pathname.replace(/\/+$/, '') === item.href.replace(/\/+$/, '');
                return (
                  <Link
                    key={item.slug}
                    to={item.href}
                    className={`${styles.legalNavPill} ${
                      isActive ? styles.legalNavPillActive : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* =====================================================================
          MYFEES SECURITY TRUST BAR & SUPPORT SLA WORKFLOW STRIP
          ===================================================================== */}
      {isMyFeesPage && (
        <div className={styles.utilityTrustStrip}>
          <div className={styles.utilityTrustInner}>
            <div className={styles.utilityTrustItem}>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>256-Bit SSL Encrypted Razorpay Checkout</span>
            </div>
            <div className={styles.utilityTrustItem}>
              <Building2 size={16} aria-hidden="true" />
              <span>Verified Kotak Mahindra Bank Partner</span>
            </div>
            <div className={styles.utilityTrustItem}>
              <FileText size={16} aria-hidden="true" />
              <span>System-Generated GST / Payment Receipts</span>
            </div>
            <div className={styles.utilityTrustItem}>
              <Phone size={16} aria-hidden="true" />
              <span>Admissions Desk: +91 87500 04411</span>
            </div>
          </div>
        </div>
      )}

      {isSupportTicketPage && (
        <div className={styles.slaWorkflowStrip}>
          <div className={styles.slaWorkflowInner}>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>01</span>
              <div>
                <strong>Log Support Ticket</strong>
                <span>Select topic category and share batch details</span>
              </div>
            </div>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>02</span>
              <div>
                <strong>Lab &amp; Ops Triage</strong>
                <span>Assigned to rack engineers or batch coordinators</span>
              </div>
            </div>
            <div className={styles.slaStepCard}>
              <span className={styles.slaStepNum}>03</span>
              <div>
                <strong>Resolution Within 24–48h</strong>
                <span>Direct WhatsApp or email confirmation from support</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MAIN WORKSPACE LAYOUT
          - Legal: Sticky Clause Sidebar + Editorial Clause Reader
          - Other Pages: Content Main Column (+ Sticky Enquiry Aside when enabled)
          ===================================================================== */}
      <div
        className={`${styles.contentLayout} ${
          page.showEnquiryForm ? styles.contentLayoutWithAside : ''
        } ${isLegalPage ? styles.legalWorkspace : ''}`}
      >
        {isLegalPage && (
          <aside className={styles.legalSidebar} aria-label="Document clauses index">
            <div className={styles.legalIndexCard}>
              <span className={styles.legalIndexEyebrow}>Document Navigation</span>
              <h2 className={styles.legalIndexTitle}>Clause Directory</h2>
              <nav className={styles.legalAnchorList} aria-label="Policy section jumps">
                {page.sections.map((section, idx) => (
                  <a key={section.id} href={`#${section.id}`} className={styles.legalAnchorItem}>
                    <span className={styles.legalAnchorNum}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.legalAnchorText}>{section.heading}</span>
                  </a>
                ))}
              </nav>

              <div className={styles.legalEntityBox}>
                <span className={styles.legalEntityHeading}>Registered Entity</span>
                <p className={styles.legalEntityName}>
                  I-MEDITA Learning Solutions Private Limited
                </p>
                <p className={styles.legalEntityAddr}>
                  <MapPin size={13} aria-hidden="true" />
                  <span>2nd Floor, Aditi Samruddhi Building, Baner Road, Pune – 411045</span>
                </p>
                <a href="mailto:info@imedita.com" className={styles.legalEntityLink}>
                  <Mail size={13} aria-hidden="true" />
                  <span>info@imedita.com</span>
                </a>
              </div>
            </div>
          </aside>
        )}

        <div className={styles.mainColumn}>
          {page.sections.map((section, sIdx) => renderSectionContent(section, sIdx))}

          {/* MYFEES FOOTER DIRECT BANK TRANSFER & REFUND CROSS-LINK CALLOUT */}
          {isMyFeesPage && (
            <section className={styles.crossCalloutCard} aria-label="Alternate Payment Channels">
              <div className={styles.crossCalloutBody}>
                <span className={styles.crossCalloutEyebrow}>Offline &amp; Corporate Settlement</span>
                <h2 className={styles.crossCalloutHeading}>
                  Need NEFT / RTGS Bank Details or Refund Terms?
                </h2>
                <p className={styles.crossCalloutText}>
                  Access verified Kotak Mahindra Bank NEFT/IFSC details for direct wire transfers,
                  corporate Purchase Orders, or review I-Medita’s official fee terms before paying.
                </p>
              </div>
              <div className={styles.crossCalloutActions}>
                <Link to="/payment-modes/" className={styles.btnDarkPrimary}>
                  <span>NEFT &amp; Bank Details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/refund-policy/" className={styles.btnLightOutline}>
                  <span>Read Refund Policy</span>
                </Link>
              </div>
            </section>
          )}

          {/* INTERACTIVE RESOURCE HUB (INTERVIEW GUIDES / RESUME SAMPLES) */}
          {blogEntriesForHub.length > 0 && (
            <section className={styles.sectionCard} aria-labelledby="curated-articles-heading">
              <div className={styles.resourceHeaderBar}>
                <div>
                  <span className={styles.resourceEyebrow}>Interactive Prep Explorer</span>
                  <h2 id="curated-articles-heading" className={styles.sectionHeading}>
                    All {page.breadcrumbLabel} ({filteredBlogEntries.length}
                    {filteredBlogEntries.length !== blogEntriesForHub.length
                      ? ` of ${blogEntriesForHub.length}`
                      : ''}
                    )
                  </h2>
                </div>
              </div>

              <div className={styles.resourceFilterToolbar}>
                <div className={styles.searchInputWrap}>
                  <Search size={16} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    className={styles.searchInput}
                    placeholder={`Search ${page.breadcrumbLabel.toLowerCase()} by technology, protocol, or role...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label={`Search ${page.breadcrumbLabel}`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className={styles.searchClearBtn}
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {blogEntriesForHub.length > 3 && (
                  <div className={styles.filterPillsRow} role="tablist" aria-label="Filter resources by track">
                    {(
                      [
                        { key: 'all', label: `All Tracks (${blogTrackCounts.all})` },
                        { key: 'cisco', label: `Cisco & Core (${blogTrackCounts.cisco})` },
                        { key: 'security', label: `Security & Firewalls (${blogTrackCounts.security})` },
                        { key: 'cloud', label: `Cloud & ADC (${blogTrackCounts.cloud})` }
                      ] as const
                    )
                      .filter((t) => t.key === 'all' || blogTrackCounts[t.key] > 0)
                      .map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={resourceTrack === tab.key}
                          className={`${styles.filterPill} ${
                            resourceTrack === tab.key ? styles.filterPillActive : ''
                          }`}
                          onClick={() => setResourceTrack(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              {filteredBlogEntries.length > 0 ? (
                <div className={styles.resourceCardsGrid}>
                  {filteredBlogEntries.map((post, idx) => (
                    <Link key={post.slug} to={post.url} className={styles.resourceCard}>
                      <div className={styles.resourceCardMeta}>
                        <span className={styles.actionCardBadge}>{post.category}</span>
                        <span className={styles.resourceCardNum}>
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className={styles.resourceCardTitle}>{post.h1}</h3>
                      <p className={styles.resourceCardDesc}>{post.excerpt}</p>
                      <div className={styles.resourceCardSpecs}>
                        <span className={styles.resourceMetaChip}>
                          <Clock size={12} aria-hidden="true" />
                          <span>{post.readTime}</span>
                        </span>
                        {post.questionCount && (
                          <span className={styles.resourceMetaChip}>
                            <BookOpen size={12} aria-hidden="true" />
                            <span>{post.questionCount}+ Questions</span>
                          </span>
                        )}
                      </div>
                      <span className={styles.actionCardLinkText}>
                        <span>Open Full Guide</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyFilterBox}>
                  <p>No guides match “{searchQuery}”.</p>
                  <button
                    type="button"
                    className={styles.resetFilterBtn}
                    onClick={() => {
                      setSearchQuery('');
                      setResourceTrack('all');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}

              {/* Cross-Library Navigation Footer */}
              <div className={styles.resourceCrossBand}>
                <span>Explore Related Career Libraries:</span>
                <div className={styles.resourceCrossLinks}>
                  {page.slug !== 'interview-guides' && (
                    <Link to="/interview-guides/" className={styles.resourceCrossLink}>
                      25 Interview Q&amp;A Guides <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                  {page.slug !== 'resume-samples' && (
                    <Link to="/resume-samples/" className={styles.resourceCrossLink}>
                      ATS Resume Samples <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                  {page.slug !== 'free-courses' && (
                    <Link to="/free-courses/" className={styles.resourceCrossLink}>
                      60+ Hrs Free Video Courses <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                  <Link to="/blog/" className={styles.resourceCrossLink}>
                    Full Tech Journal <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {page.faqGroups?.map((group) => (
            <section key={group.title} className={styles.sectionCard}>
              <h2 className={styles.sectionHeading}>{group.title}</h2>
              <FAQAccordion items={group.items} />
            </section>
          ))}

          {/* FACULTY STRIP (FOR B2B, FREE COURSES, DEMO) */}
          {page.showTrainersStrip && (
            <section className={styles.facultyStripSection} aria-labelledby="faculty-overview-heading">
              <div className={styles.facultyStripHeader}>
                <div>
                  <span className={styles.facultyStripEyebrow}>
                    <Users size={13} aria-hidden="true" />
                    <span>I-Medita Principal Architects</span>
                  </span>
                  <h2 id="faculty-overview-heading" className={styles.facultyStripHeading}>
                    Meet Our CCIE &amp; Principal Training Faculty
                  </h2>
                </div>
                <Link to="/trainers/" className={styles.facultyViewAllBtn}>
                  <span>Explore All {trainersData.length} Mentors</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.trainersMiniGrid}>
                {trainersData.slice(0, 8).map((trainer) => (
                  <Link
                    key={trainer.id}
                    to={`/trainers/${trainer.id}/`}
                    className={styles.trainerMiniCard}
                  >
                    <img
                      src={trainer.imageUrl}
                      alt={trainer.name}
                      className={styles.trainerAvatar}
                      loading="lazy"
                    />
                    <div className={styles.trainerMiniMeta}>
                      <span className={styles.trainerName}>{trainer.name}</span>
                      <span className={styles.trainerCert}>
                        {trainer.experience} &bull; {trainer.credentials}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* INTERACTIVE HTML SITEMAP DIRECTORY */}
          {page.isHtmlSitemap && sitemapData && (
            <section className={styles.sectionCard} aria-labelledby="sitemap-directory-heading">
              <div className={styles.resourceHeaderBar}>
                <div>
                  <span className={styles.resourceEyebrow}>
                    <Compass size={13} aria-hidden="true" />
                    <span>Verified URL Architecture</span>
                  </span>
                  <h2 id="sitemap-directory-heading" className={styles.sectionHeading}>
                    Complete I-Medita Website Directory ({sitemapData.totalUrls} Routes)
                  </h2>
                </div>
              </div>

              <div className={styles.resourceFilterToolbar}>
                <div className={styles.searchInputWrap}>
                  <Search size={16} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    className={styles.searchInput}
                    placeholder={`Filter ${sitemapData.totalUrls} routes by course, city, vendor, or policy...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Filter sitemap routes"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className={styles.searchClearBtn}
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear filter"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className={styles.filterPillsRow} role="tablist" aria-label="Filter sitemap sections">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sitemapCategoryFilter === 'all'}
                    className={`${styles.filterPill} ${
                      sitemapCategoryFilter === 'all' ? styles.filterPillActive : ''
                    }`}
                    onClick={() => setSitemapCategoryFilter('all')}
                  >
                    All ({sitemapData.totalUrls})
                  </button>
                  {sitemapData.groups.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      role="tab"
                      aria-selected={sitemapCategoryFilter === grp.id}
                      className={`${styles.filterPill} ${
                        sitemapCategoryFilter === grp.id ? styles.filterPillActive : ''
                      }`}
                      onClick={() => setSitemapCategoryFilter(grp.id)}
                    >
                      {grp.title.replace(' Pages', '').replace(' Guides', '')} ({grp.items.length})
                    </button>
                  ))}
                </div>
              </div>

              {filteredSitemapGroups.length > 0 ? (
                <div className={styles.sitemapGroupsStack}>
                  {filteredSitemapGroups.map((group) => (
                    <div key={group.id} className={styles.sitemapGroupPanel}>
                      <div className={styles.sitemapGroupHeader}>
                        <h3 className={styles.sitemapGroupTitle}>{group.title}</h3>
                        <span className={styles.sitemapGroupCount}>
                          {group.items.length} links
                        </span>
                      </div>
                      <div className={styles.sitemapChipGrid}>
                        {group.items.map((item) => (
                          <Link
                            key={item.href + item.label}
                            to={item.href}
                            className={styles.sitemapChipCard}
                          >
                            <div className={styles.sitemapChipTextWrap}>
                              <span className={styles.sitemapChipLabel}>{item.label}</span>
                              <span className={styles.sitemapChipMeta}>{item.meta}</span>
                            </div>
                            <ChevronRight
                              size={15}
                              className={styles.sitemapChipArrow}
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyFilterBox}>
                  <p>No website routes match “{searchQuery}”.</p>
                  <button
                    type="button"
                    className={styles.resetFilterBtn}
                    onClick={() => {
                      setSearchQuery('');
                      setSitemapCategoryFilter('all');
                    }}
                  >
                    Reset Directory Filters
                  </button>
                </div>
              )}
            </section>
          )}

          {/* LEGAL BOTTOM SUPPORT CALLOUT */}
          {isLegalPage && (
            <section className={styles.crossCalloutCard} aria-label="Policy Support">
              <div className={styles.crossCalloutBody}>
                <span className={styles.crossCalloutEyebrow}>Compliance &amp; Admissions Help</span>
                <h2 className={styles.crossCalloutHeading}>
                  Questions About These Terms or Student Policies?
                </h2>
                <p className={styles.crossCalloutText}>
                  Reach I-Medita’s official support desk for clarification regarding batch fees,
                  enrollment rules, or personal data privacy inquiries.
                </p>
              </div>
              <div className={styles.crossCalloutActions}>
                <Link to="/submit-support-ticket/" className={styles.btnDarkPrimary}>
                  <Headphones size={15} aria-hidden="true" />
                  <span>Open Support Desk</span>
                </Link>
                <Link to="/contact/" className={styles.btnLightOutline}>
                  <span>Contact Campus</span>
                </Link>
              </div>
            </section>
          )}
        </div>

        {/* =====================================================================
            STICKY ENQUIRY / SUPPORT INTAKE ASIDE
            ===================================================================== */}
        {page.showEnquiryForm && (
          <aside className={styles.asideColumn} id="enquiry-desk">
            <div className={styles.enquiryCard}>
              <div className={styles.enquiryHeaderBand}>
                <span className={styles.enquiryEyebrow}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Direct Official Desk</span>
                </span>
                <h2 className={styles.enquiryTitle}>
                  {page.enquiryFormTitle || 'Connect with I-Medita Desk'}
                </h2>
                <p className={styles.enquirySubtitle}>
                  {page.enquiryFormSubtitle ||
                    'Share your details below and our academic or corporate team will respond within 24–48 business hours.'}
                </p>
              </div>

              <div className={styles.enquiryBody}>
                {submitResult ? (
                  <div
                    className={submitResult.persisted ? styles.successAlert : styles.fallbackAlert}
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle2
                      size={20}
                      aria-hidden="true"
                      style={{ verticalAlign: 'middle', marginRight: 6 }}
                    />
                    <strong>
                      {submitResult.persisted
                        ? 'Request Recorded!'
                        : 'CRM Not Connected — Send Directly'}
                    </strong>
                    {submitResult.referenceId && (
                      <>
                        {' '}
                        Reference ID: <code>{submitResult.referenceId}</code>.
                      </>
                    )}
                    <p style={{ margin: '8px 0 0' }}>{submitResult.statusMessage}</p>
                    {!submitResult.persisted && (
                      <div className={styles.fallbackActionsRow}>
                        <a
                          href={submitResult.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.whatsappBtn}
                        >
                          Send via WhatsApp
                        </a>
                        <a href={submitResult.mailtoUrl} className={styles.mailtoBtn}>
                          Send via Email
                        </a>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitResult(null)}
                      className={styles.resetSubmitLink}
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} noValidate>
                    <div
                      style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}
                      aria-hidden="true"
                    >
                      <label htmlFor={`trap-${page.slug}`}>Company Website</label>
                      <input
                        id={`trap-${page.slug}`}
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={companyTrap}
                        onChange={(e) => setCompanyTrap(e.target.value)}
                      />
                    </div>

                    {isSupportTicketPage && (
                      <div className={styles.formGroup}>
                        <span className={styles.formLabel}>Support Category</span>
                        <div className={styles.topicChipsGrid} role="radiogroup" aria-label="Support topic">
                          {SUPPORT_TOPICS.map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              role="radio"
                              aria-checked={supportTopic === topic}
                              className={`${styles.topicChip} ${
                                supportTopic === topic ? styles.topicChipActive : ''
                              }`}
                              onClick={() => setSupportTopic(topic)}
                            >
                              {topic}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {errorMsg && (
                      <div className={styles.errorAlert} role="alert">
                        {errorMsg}
                      </div>
                    )}

                    <div className={styles.formGroup}>
                      <label htmlFor={`name-${page.slug}`} className={styles.formLabel}>
                        Full Name *
                      </label>
                      <input
                        id={`name-${page.slug}`}
                        type="text"
                        required
                        className={styles.formInput}
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor={`phone-${page.slug}`} className={styles.formLabel}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        id={`phone-${page.slug}`}
                        type="tel"
                        required
                        className={styles.formInput}
                        placeholder="+91 98XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor={`email-${page.slug}`} className={styles.formLabel}>
                        Email Address *
                      </label>
                      <input
                        id={`email-${page.slug}`}
                        type="email"
                        required
                        className={styles.formInput}
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor={`notes-${page.slug}`} className={styles.formLabel}>
                        {isSupportTicketPage ? 'Issue Description & Batch Code' : 'Requirement / Message'}
                      </label>
                      <textarea
                        id={`notes-${page.slug}`}
                        rows={3}
                        className={styles.formTextarea}
                        placeholder={
                          isSupportTicketPage
                            ? 'Mention your batch code, registered email, and exact technical/LMS issue...'
                            : 'Share batch timing, team size, or specific requirements...'
                        }
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
                      <Send size={15} aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? 'Submitting...'
                          : isSupportTicketPage
                            ? 'Create Support Ticket'
                            : 'Submit Request'}
                      </span>
                    </button>

                    <div className={styles.enquiryFooterMeta}>
                      <a href="tel:+918750004411" className={styles.enquiryFooterLink}>
                        <Phone size={13} aria-hidden="true" />
                        <span>+91 87500 04411</span>
                      </a>
                      <a href="mailto:info@imedita.com" className={styles.enquiryFooterLink}>
                        <Mail size={13} aria-hidden="true" />
                        <span>info@imedita.com</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function canonicalFallback(urlPath: string): string {
  return `https://www.imedita.com${urlPath}`;
}
