import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { trainersData } from '../../data/trainersData';
import styles from './TrainersSection.module.css';

const DOMAIN_FILTERS = [
  { id: 'all', label: 'All Faculty' },
  { id: 'ccie', label: 'CCIE Architects' },
  { id: 'security', label: 'Security & Firewalls' },
  { id: 'cloud', label: 'Cloud & Automation' }
];

const getTrainerBadge = (trainer) => {
  if (trainer.isTripleCCIE) return 'Triple CCIE';
  if (trainer.credentials.toLowerCase().includes('ccie')) return 'CCIE Certified';
  if (trainer.id === 'shweta-goswami') return 'Master Trainer';
  if (trainer.id === 'deep-lepcha') return 'DevOps & Automation';
  if (trainer.id === 'rahul-kamble') return 'Cloud Architect';
  if (trainer.id === 'sugandh-kansal') return 'Cisco Certified';
  return 'Senior Specialist';
};

const matchesFilter = (trainer, filterId) => {
  if (filterId === 'all') return true;
  const hay = `${trainer.credentials} ${trainer.specialization}`.toLowerCase();
  if (filterId === 'ccie') return hay.includes('ccie');
  if (filterId === 'security') return /sec|firewall|palo alto|check point|ethical/i.test(hay);
  if (filterId === 'cloud') return /aws|azure|gcp|cloud|ansible|linux|devops|devnet/i.test(hay);
  return true;
};

export function TrainersSection({
  preferredTrainerIds = undefined,
  customHeading = undefined,
  customSubtext = undefined,
  customEyebrow = undefined
} = {}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(
    preferredTrainerIds?.find((id) => trainersData.some((t) => t.id === id)) ||
      trainersData[0].id
  );
  const [hoveredId, setHoveredId] = useState(null);
  const rosterRef = useRef(null);

  const preferredKey = (preferredTrainerIds || []).join(',');
  const [prevPreferredKey, setPrevPreferredKey] = useState(preferredKey);

  if (preferredKey !== prevPreferredKey) {
    setPrevPreferredKey(preferredKey);
    const firstPreferred = preferredTrainerIds?.find((id) =>
      trainersData.some((t) => t.id === id)
    );
    if (firstPreferred) {
      setActiveFilter('all');
      setSelectedId(firstPreferred);
      setHoveredId(null);
    }
  }

  const orderedTrainers = React.useMemo(() => {
    if (!preferredTrainerIds || preferredTrainerIds.length === 0) {
      return trainersData;
    }
    const preferredSet = new Set(preferredTrainerIds);
    const preferred = preferredTrainerIds
      .map((id) => trainersData.find((t) => t.id === id))
      .filter(Boolean);
    const rest = trainersData.filter((t) => !preferredSet.has(t.id));
    return [...preferred, ...rest];
  }, [preferredTrainerIds]);

  const filteredTrainers = orderedTrainers.filter((t) => matchesFilter(t, activeFilter));
  const activeId = hoveredId || selectedId;
  const activeTrainer =
    filteredTrainers.find((t) => t.id === activeId) ||
    filteredTrainers[0] ||
    trainersData[0];

  const activeIdxInFiltered = Math.max(
    0,
    filteredTrainers.findIndex((t) => t.id === activeTrainer.id)
  );

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList = orderedTrainers.filter((t) => matchesFilter(t, filterId));
    if (nextList.length > 0 && !nextList.some((t) => t.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
    setHoveredId(null);
  };

  const handlePrev = () => {
    if (!filteredTrainers.length) return;
    const prevIdx =
      (activeIdxInFiltered - 1 + filteredTrainers.length) % filteredTrainers.length;
    setSelectedId(filteredTrainers[prevIdx].id);
    setHoveredId(null);
  };

  const handleNext = () => {
    if (!filteredTrainers.length) return;
    const nextIdx = (activeIdxInFiltered + 1) % filteredTrainers.length;
    setSelectedId(filteredTrainers[nextIdx].id);
    setHoveredId(null);
  };

  const badgeText = getTrainerBadge(activeTrainer);
  const isTriple = activeTrainer.isTripleCCIE;
  const certList = (activeTrainer.certBadges || []).slice(0, 4);
  const domainsList = (activeTrainer.focusDomains || []).slice(0, 3);

  return (
    <section
      className={styles.trainersSection}
      id="trainers"
      aria-labelledby="trainers-heading"
    >
      {/* Background Decor Container */}
      <div className={styles.bgDecorationContainer} aria-hidden="true">
        <div className={styles.glowOrbBlue} />
        <div className={styles.glowOrbOrange} />
        <div className={styles.orbitRingBg} />
      </div>

      <div className={styles.sectionContainer}>
        {/* Header + Filter Controls */}
        <div className={styles.headerBlock}>
          <div className={styles.eyebrowBadge}>
            <Award size={14} className={styles.badgeIcon} aria-hidden="true" />
            <span>{customEyebrow || 'Elite Faculty'}</span>
          </div>
          <h2 id="trainers-heading" className={styles.sectionHeading}>
            {customHeading ? (
              customHeading
            ) : (
              <>
                Learn Directly From{' '}
                <span className={styles.gradientHighlight}>CCIE Network Architects</span>
              </>
            )}
          </h2>
          <p className={styles.sectionSubtext}>
            {customSubtext ||
              'Inspect our mentors’ verified Cisco CCIE certifications, datacenter lab specializations, and decades of hands-on production teaching.'}
          </p>
        </div>

        {/* Interactive Domain Filter Pills */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter faculty by domain">
          {DOMAIN_FILTERS.map((f) => {
            const count = orderedTrainers.filter((t) => matchesFilter(t, f.id)).length;
            const isSel = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                className={`${styles.filterPill} ${isSel ? styles.filterPillActive : ''}`}
                onClick={() => handleFilterChange(f.id)}
              >
                <span>{f.label}</span>
                <span className={styles.filterCount}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Faculty Spotlight Stage */}
        <div className={styles.spotlightGrid}>
          {/* LEFT: Crisp Un-Dimmed Faculty Roster Grid */}
          <div
            ref={rosterRef}
            className={styles.rosterColumn}
            onMouseLeave={() => setHoveredId(null)}
            role="listbox"
            aria-label="Select an instructor"
          >
            <div className={styles.rosterHintRow}>
              <span className={styles.rosterHintBadge}>
                <Sparkles size={13} aria-hidden="true" />
                <span>Interactive Roster &middot; {filteredTrainers.length} Mentors</span>
              </span>
              <span className={styles.rosterCounter}>
                {String(activeIdxInFiltered + 1).padStart(2, '0')} /{' '}
                {String(filteredTrainers.length).padStart(2, '0')}
              </span>
            </div>

            <div className={styles.rosterGrid}>
              {filteredTrainers.map((trainer) => {
                const isSelected = activeTrainer.id === trainer.id;

                return (
                  <button
                    key={trainer.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.rosterTile} ${
                      isSelected ? styles.rosterTileActive : ''
                    }`}
                    onMouseEnter={() => setHoveredId(trainer.id)}
                    onFocus={() => setHoveredId(trainer.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => {
                      setSelectedId(trainer.id);
                      setHoveredId(null);
                    }}
                  >
                    <div className={styles.tileTopRow}>
                      <span className={styles.tileExpChip}>{trainer.experience}</span>
                      {trainer.isTripleCCIE && (
                        <span className={styles.tileTripleChip} title="Triple CCIE">
                          3&times; CCIE
                        </span>
                      )}
                    </div>

                    <div className={styles.tileAvatarWrap}>
                      <img
                        src={trainer.imageUrl}
                        alt={trainer.name}
                        className={styles.tileAvatar}
                        loading="eager"
                        decoding="async"
                      />
                    </div>

                    <div className={styles.tileText}>
                      <span className={styles.tileName}>{trainer.name}</span>
                      <span className={styles.tileCred}>{getTrainerBadge(trainer)}</span>
                    </div>
                  </button>
                );
              })}

              {/* Balanced 12th Summary Card when All Faculty (11) is shown */}
              {activeFilter === 'all' && (
                <Link to="/trainers/" className={styles.directoryTile}>
                  <div className={styles.directoryIconWrap} aria-hidden="true">
                    <Users size={20} />
                  </div>
                  <div className={styles.directoryText}>
                    <span className={styles.directoryTitle}>Full Directory</span>
                    <span className={styles.directorySub}>All {trainersData.length} Profiles</span>
                  </div>
                  <span className={styles.directoryArrow} aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT: Complete Verified Faculty Dossier */}
          <article
            key={activeTrainer.id}
            className={styles.dossierCard}
            aria-live="polite"
            aria-label={`Featured instructor: ${activeTrainer.name}`}
          >
            {/* Header Bar */}
            <div className={styles.dossierHeaderBar}>
              <div className={styles.badgesRow}>
                <span className={isTriple ? styles.badgeTriple : styles.badgeExpert}>
                  <Award size={13} aria-hidden="true" />
                  <span>{badgeText}</span>
                </span>
                <span className={styles.badgeExp}>
                  <Clock size={13} aria-hidden="true" />
                  <span>{activeTrainer.experience}</span>
                </span>
                <span className={styles.badgeVerified}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Verified Faculty</span>
                </span>
              </div>

              <div className={styles.navArrows}>
                <button
                  type="button"
                  className={styles.navArrowBtn}
                  onClick={handlePrev}
                  aria-label="Previous instructor"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.navArrowBtn}
                  onClick={handleNext}
                  aria-label="Next instructor"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Portrait & Identity */}
            <div className={styles.dossierHeroRow}>
              <div className={styles.spotlightPortraitFrame}>
                <img
                  src={activeTrainer.imageUrl}
                  alt={activeTrainer.name}
                  className={styles.spotlightPortraitImg}
                />
              </div>

              <div className={styles.dossierIdentity}>
                {activeTrainer.roleTitle && (
                  <span className={styles.roleEyebrow}>{activeTrainer.roleTitle}</span>
                )}
                <h3 className={styles.trainerName}>{activeTrainer.name}</h3>
                <p className={styles.credentials}>{activeTrainer.credentials}</p>
                <span className={styles.specializationTag}>{activeTrainer.specialization}</span>
              </div>
            </div>

            {/* Bio Summary */}
            <p className={styles.bioText}>{activeTrainer.bio}</p>

            {/* Verified Certification Pills */}
            {certList.length > 0 && (
              <div className={styles.certsSection}>
                <span className={styles.dossierSubLabel}>
                  <Award size={12} aria-hidden="true" />
                  <span>Verified Industry Certifications</span>
                </span>
                <div className={styles.certsGrid}>
                  {certList.map((cert) => (
                    <div key={`${cert.code}-${cert.detail}`} className={styles.certPillCard}>
                      <span className={styles.certCode}>{cert.code}</span>
                      <span className={styles.certDetail}>{cert.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Core Teaching & Lab Focus Domains */}
            {domainsList.length > 0 && (
              <div className={styles.domainsSection}>
                <span className={styles.dossierSubLabel}>
                  <Layers size={12} aria-hidden="true" />
                  <span>Core Hardware Lab Focus</span>
                </span>
                <ul className={styles.domainsList}>
                  {domainsList.map((domain) => (
                    <li key={domain.title} className={styles.domainRow}>
                      <CheckCircle2 size={15} className={styles.domainIcon} aria-hidden="true" />
                      <div className={styles.domainTextWrap}>
                        <span className={styles.domainTitle}>{domain.title}</span>
                        <span className={styles.domainSummary}>{domain.summary}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Footer */}
            <div className={styles.dossierFooter}>
              <div className={styles.footerActions}>
                <Link to={`/trainers/${activeTrainer.id}/`} className={styles.profileLink}>
                  <span>View Full Profile</span>
                  <ArrowUpRight size={15} className={styles.arrowIcon} aria-hidden="true" />
                </Link>
                <Link to="/trainers/" className={styles.allFacultyLink}>
                  <span>All {trainersData.length} Mentors</span>
                </Link>
              </div>

              <span className={styles.footerIndexPill}>
                Mentor {String(activeIdxInFiltered + 1).padStart(2, '0')} of{' '}
                {String(filteredTrainers.length).padStart(2, '0')}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default TrainersSection;
