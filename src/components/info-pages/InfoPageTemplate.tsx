import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, ExternalLink, Home, Send } from 'lucide-react';
import type { InfoPageConfig } from '../../types/infoPage';
import { FAQAccordion } from '../blog-common/FAQAccordion';
import { trainersData } from '../../data/trainersData';
import { getAllCourses } from '../../data/courses';
import { getAllCategories } from '../../data/categories';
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

export function InfoPageTemplate({ page, allInfoPages = [] }: InfoPageTemplateProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [companyTrap, setCompanyTrap] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<EnquirySubmissionResult | null>(null);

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

    setIsSubmitting(true);
    try {
      const res = await submitEnquiry({
        formType: page.enquiryFormSource || 'info_page',
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        course: page.h1,
        message: notes.trim(),
        sourceUrl: typeof window !== 'undefined' ? window.location.href : canonicalFallback(page.url),
        companyTrap
      });
      setSubmitResult(res);
    } catch {
      setErrorMsg('Network error submitting your request. Please retry or email info@imedita.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const blogEntriesForHub = page.blogFilterTag
    ? BLOG_MANIFEST.filter((b) => b.articleType === page.blogFilterTag)
    : [];

  const heroVariantClass =
    page.kind === 'b2b'
      ? styles.heroSectionB2B
      : page.kind === 'international'
        ? styles.heroSectionInternational
        : page.kind === 'resource-hub'
          ? styles.heroSectionResource
          : '';

  return (
    <div className={styles.pageWrapper}>
      <section className={`${styles.heroSection} ${heroVariantClass}`}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>
              <Home size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{page.breadcrumbLabel}</span>
          </nav>

          <span className={styles.eyebrow}>{page.eyebrow}</span>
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
        </div>
      </section>

      <div
        className={`${styles.contentLayout} ${
          page.showEnquiryForm ? styles.contentLayoutWithAside : ''
        }`}
      >
        <div className={styles.mainColumn}>
          {page.sections.map((section) => (
            <section key={section.id} id={section.id} className={styles.sectionCard}>
              <h2 className={styles.sectionHeading}>{section.heading}</h2>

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
                      <li key={iIdx}>{item}</li>
                    ))}
                  </ul>
                )
              )}

              {section.table && (
                <div className={styles.tableWrap}>
                  <table className={styles.dataTable}>
                    {section.table.caption && <caption className={styles.srOnly}>{section.table.caption}</caption>}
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
                                  className={styles.sitemapLink}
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

              {section.cards && section.cards.length > 0 && (
                <div className={styles.actionCardsGrid}>
                  {section.cards.map((card) =>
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
                        {card.description && <p className={styles.actionCardDesc}>{card.description}</p>}
                        <span className={styles.actionCardLinkText}>
                          <span>Open Link</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </span>
                      </a>
                    ) : (
                      <Link
                        key={card.label + card.href}
                        to={card.href}
                        className={styles.actionCard}
                      >
                        {card.badge && <span className={styles.actionCardBadge}>{card.badge}</span>}
                        <h3 className={styles.actionCardTitle}>{card.label}</h3>
                        {card.description && <p className={styles.actionCardDesc}>{card.description}</p>}
                        <span className={styles.actionCardLinkText}>
                          <span>View Details</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    )
                  )}
                </div>
              )}

              {section.gallery && section.gallery.length > 0 && (
                <div className={styles.galleryGrid}>
                  {section.gallery.map((g) => (
                    <figure key={g.title} className={styles.galleryItem} style={{ margin: 0 }}>
                      <img
                        src={g.image}
                        alt={g.title}
                        className={styles.galleryImg}
                        loading="lazy"
                      />
                      <figcaption className={styles.galleryCaptionBox}>
                        <span className={styles.galleryTag}>{g.category}</span>
                        <p className={styles.galleryTitle}>{g.title}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          ))}

          {blogEntriesForHub.length > 0 && (
            <section className={styles.sectionCard} aria-labelledby="curated-articles-heading">
              <h2 id="curated-articles-heading" className={styles.sectionHeading}>
                All {page.breadcrumbLabel} ({blogEntriesForHub.length})
              </h2>
              <div className={styles.actionCardsGrid}>
                {blogEntriesForHub.map((post) => (
                  <Link key={post.slug} to={post.url} className={styles.actionCard}>
                    <span className={styles.actionCardBadge}>{post.category}</span>
                    <h3 className={styles.actionCardTitle}>{post.h1}</h3>
                    <p className={styles.actionCardDesc}>{post.excerpt}</p>
                    <span className={styles.actionCardLinkText}>
                      <span>Read Full Guide</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {page.faqGroups?.map((group) => (
            <section key={group.title} className={styles.sectionCard}>
              <h2 className={styles.sectionHeading}>{group.title}</h2>
              <FAQAccordion items={group.items} />
            </section>
          ))}

          {page.showTrainersStrip && (
            <section className={styles.sectionCard} aria-labelledby="faculty-overview-heading">
              <h2 id="faculty-overview-heading" className={styles.sectionHeading}>
                Meet Our CCIE &amp; Principal Training Faculty
              </h2>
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
                    <div>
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

          {page.isHtmlSitemap && (
            <section className={styles.sectionCard} aria-labelledby="sitemap-directory-heading">
              <h2 id="sitemap-directory-heading" className={styles.sectionHeading}>
                Complete I-Medita Website Directory
              </h2>
              <div className={styles.sitemapColumns}>
                <div>
                  <h3>Core Courses ({getAllCourses().length})</h3>
                  <ul className={styles.sitemapList}>
                    <li>
                      <Link to="/courses/" className={styles.sitemapLink}>
                        All Courses Directory
                      </Link>
                    </li>
                    {getAllCourses().map((c) => (
                      <li key={c.slug}>
                        <Link to={`/courses/${c.slug}/`} className={styles.sitemapLink}>
                          {c.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h3 style={{ marginTop: 24 }}>Course Categories ({getAllCategories().length})</h3>
                  <ul className={styles.sitemapList}>
                    {getAllCategories().map((cat) => (
                      <li key={cat.slug}>
                        <Link to={`/course-category/${cat.slug}/`} className={styles.sitemapLink}>
                          {cat.originalCategoryTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h3 style={{ marginTop: 24 }}>Institutional, Legal &amp; Student Services</h3>
                  <ul className={styles.sitemapList}>
                    <li>
                      <Link to="/" className={styles.sitemapLink}>
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link to="/about-us/" className={styles.sitemapLink}>
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact/" className={styles.sitemapLink}>
                        Contact Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/success-stories/" className={styles.sitemapLink}>
                        Student Success Stories
                      </Link>
                    </li>
                    <li>
                      <Link to="/trainers/" className={styles.sitemapLink}>
                        Trainers Directory
                      </Link>
                    </li>
                    {allInfoPages.map((info) => (
                      <li key={info.slug}>
                        <Link to={info.url} className={styles.sitemapLink}>
                          {info.breadcrumbLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3>Exam Vouchers ({VOUCHER_MANIFEST.length})</h3>
                  <ul className={styles.sitemapList}>
                    {VOUCHER_MANIFEST.map((v) => (
                      <li key={v.slug}>
                        <Link to={v.url} className={styles.sitemapLink}>
                          {v.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h3 style={{ marginTop: 24 }}>Technical Blog &amp; Guides ({BLOG_MANIFEST.length})</h3>
                  <ul className={styles.sitemapList}>
                    <li>
                      <Link to="/blog/" className={styles.sitemapLink}>
                        All Blog Articles
                      </Link>
                    </li>
                    {BLOG_MANIFEST.map((b) => (
                      <li key={b.slug}>
                        <Link to={b.url} className={styles.sitemapLink}>
                          {b.h1}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}
        </div>

        {page.showEnquiryForm && (
          <aside className={styles.asideColumn} id="enquiry-desk">
            <div className={styles.enquiryCard}>
              <h2 className={styles.enquiryTitle}>
                {page.enquiryFormTitle || 'Connect with I-Medita Desk'}
              </h2>
              <p className={styles.enquirySubtitle}>
                {page.enquiryFormSubtitle ||
                  'Share your details below and our academic or corporate team will respond within 24–48 business hours.'}
              </p>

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
                    <div className={styles.heroActions} style={{ marginTop: 12 }}>
                      <a
                        href={submitResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnPrimary}
                        style={{ background: '#16a34a', borderColor: '#16a34a' }}
                      >
                        Send via WhatsApp
                      </a>
                      <a href={submitResult.mailtoUrl} className={styles.btnSecondary}>
                        Send via Email
                      </a>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitResult(null)}
                    style={{
                      marginTop: 12,
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: '#0b63e5',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate>
                  <div style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }} aria-hidden="true">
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
                      Requirement / Message
                    </label>
                    <textarea
                      id={`notes-${page.slug}`}
                      rows={3}
                      className={styles.formTextarea}
                      placeholder="Share batch timing, corporate team size, or support question..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.btnPrimary}
                    style={{ width: '100%' }}
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Request'}</span>
                  </button>
                </form>
              )}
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
