import React, { useEffect } from 'react';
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
import { TrainersSection } from '../components/trainers/TrainersSection';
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
        <TrainersSection />

        <section className={styles.directoryDirectorySection} aria-label="Complete Instructor Profiles Directory">
          <div className={styles.container}>
            <div className={styles.directoryHeader}>
              <span className={styles.sectionEyebrow}>
                <Users size={13} />
                <span>Full Faculty Profiles ({trainersData.length} Instructors)</span>
              </span>
              <h1 className={styles.directoryTitle}>Explore Individual Mentor Dossiers</h1>
              <p className={styles.directorySub}>
                Open any mentor&apos;s dedicated page to inspect verified CCIE and vendor credentials,
                technical focus domains, and practical lab mentorship highlights.
              </p>
            </div>

            <div className={styles.allProfilesGrid}>
              {trainersData.map((item) => (
                <Link
                  key={item.id}
                  to={`/trainers/${item.id}`}
                  className={styles.directoryCard}
                >
                  <div className={styles.directoryCardTop}>
                    <div className={styles.directoryAvatarBox}>
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className={styles.directoryAvatarImg}
                      />
                    </div>
                    <div className={styles.directoryCardMeta}>
                      <span
                        className={
                          item.isTripleCCIE ? styles.badgeTriplePill : styles.badgeStandardPill
                        }
                      >
                        <Award size={12} />
                        <span>{getShortBadge(item)}</span>
                      </span>
                      <span className={styles.directoryExp}>
                        <Clock size={12} />
                        <span>{item.experience}</span>
                      </span>
                    </div>
                  </div>

                  <h2 className={styles.directoryCardName}>{item.name}</h2>
                  <p className={styles.directoryCardCreds}>{item.credentials}</p>
                  <p className={styles.directoryCardSpec}>{item.specialization}</p>

                  <span className={styles.directoryCardLink}>
                    <span>Open Full Profile</span>
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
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
