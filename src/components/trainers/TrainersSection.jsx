import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Clock,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { trainersData } from '../../data/trainersData';
import styles from './TrainersSection.module.css';

const DOMAIN_FILTERS = [
  { id: 'all', label: 'All Faculty' },
  { id: 'ccie', label: 'CCIE Architects' },
  { id: 'security', label: 'Security & Firewalls' },
  { id: 'cloud', label: 'Cloud & Automation' },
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
  customEyebrow = undefined,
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

  const filteredTrainers = orderedTrainers.filter((t) =>
    matchesFilter(t, activeFilter)
  );
  const activeId = hoveredId || selectedId;
  const activeTrainer =
    trainersData.find((t) => t.id === activeId) ||
    filteredTrainers[0] ||
    trainersData[0];

  const activeIdxInFiltered = Math.max(
    0,
    filteredTrainers.findIndex((t) => t.id === activeTrainer.id)
  );

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList = trainersData.filter((t) => matchesFilter(t, filterId));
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

  const handleRosterMouseLeave = () => {
    setHoveredId(null);
  };

  const badgeText = getTrainerBadge(activeTrainer);
  const isTriple = activeTrainer.isTripleCCIE;
  const isDimMode = hoveredId !== null;

  return (
    <section
      className={styles.trainersSection}
      id="trainers"
      aria-label="Elite Faculty Mentors"
    >
      {/* Background Decor Container */}
      <div className={styles.bgDecorationContainer} aria-hidden="true">
        <div className={styles.glowOrbBlue} />
        <div className={styles.glowOrbOrange} />
        <div className={styles.heroGridOverlay} />
        <div className={styles.ambientGlow} />
        <div className={styles.orbitRingBg} />
      </div>

      <div className={styles.sectionContainer}>
        {/* Header Block */}
        <div className={styles.headerBlock}>
          <div className={styles.eyebrowBadge}>
            <Award size={14} className={styles.badgeIcon} />
            <span>{customEyebrow || 'Elite Faculty'}</span>
          </div>
          <h2 className={styles.sectionHeading}>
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
              'Hover or tap any instructor to inspect their verified Cisco CCIE credentials, datacenter specializations, and mentoring experience.'}
          </p>
        </div>

        {/* Interactive Domain Filter Pills */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter faculty by domain">
          {DOMAIN_FILTERS.map((f) => {
            const count = trainersData.filter((t) => matchesFilter(t, f.id)).length;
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

        {/* Main 2-Column Creative Spotlight Stage */}
        <div className={styles.spotlightGrid}>
          {/* LEFT: Interactive Faculty Portrait Constellation / Roster */}
          <div
            ref={rosterRef}
            className={`${styles.rosterColumn} ${isDimMode ? styles.rosterHovering : ''}`}
            onMouseLeave={handleRosterMouseLeave}
            role="listbox"
            aria-label="Select an instructor"
          >
            <div className={styles.rosterHintRow}>
              <span className={styles.rosterHintBadge}>
                <Sparkles size={12} />
                <span>Interactive Roster · {filteredTrainers.length} Mentors</span>
              </span>
              <span className={styles.rosterCounter}>
                {String(activeIdxInFiltered + 1).padStart(2, '0')} /{' '}
                {String(filteredTrainers.length).padStart(2, '0')}
              </span>
            </div>

            <div className={styles.rosterGrid}>
              {filteredTrainers.map((trainer) => {
                const isActive = activeTrainer.id === trainer.id;
                const isSelected = selectedId === trainer.id && hoveredId === null;
                const isHighlighted = isActive || isSelected;
                const isDimmed = hoveredId !== null ? hoveredId !== trainer.id : selectedId !== trainer.id;

                return (
                  <button
                    key={trainer.id}
                    type="button"
                    role="option"
                    aria-selected={isHighlighted}
                    className={`${styles.rosterTile} ${
                      isHighlighted ? styles.rosterTileActive : ''
                    } ${isDimmed ? styles.rosterTileDimmed : ''}`}
                    onMouseEnter={() => setHoveredId(trainer.id)}
                    onFocus={() => setHoveredId(trainer.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => {
                      setSelectedId(trainer.id);
                      setHoveredId(null);
                    }}
                  >
                    <div className={styles.tileAvatarWrap}>
                      <img
                        src={trainer.imageUrl}
                        alt={trainer.name}
                        className={styles.tileAvatar}
                        loading="eager"
                        decoding="async"
                      />
                      {trainer.isTripleCCIE && (
                        <span className={styles.tileTripleDot} title="Triple CCIE" />
                      )}
                    </div>

                    <div className={styles.tileText}>
                      <span className={styles.tileName}>{trainer.name}</span>
                      <span className={styles.tileCred}>{getTrainerBadge(trainer)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Live Active Mentor Dossier Spotlight */}
          <article
            key={activeTrainer.id}
            className={styles.dossierCard}
            aria-live="polite"
            aria-label={`Featured instructor: ${activeTrainer.name}`}
          >
            {/* Top Bar: Stepper & Navigation */}
            <div className={styles.dossierHeaderBar}>
              <div className={styles.badgesRow}>
                <span className={isTriple ? styles.badgeTriple : styles.badgeExpert}>
                  <Award size={13} />
                  <span>{badgeText}</span>
                </span>
                <span className={styles.badgeExp}>
                  <Clock size={13} />
                  <span>{activeTrainer.experience}</span>
                </span>
              </div>

              <div className={styles.navArrows}>
                <button
                  type="button"
                  className={styles.navArrowBtn}
                  onClick={handlePrev}
                  aria-label="Previous instructor"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className={styles.navArrowBtn}
                  onClick={handleNext}
                  aria-label="Next instructor"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Active Portrait + Headline Identity */}
            <div className={styles.dossierHeroRow}>
              <div className={styles.spotlightPortraitFrame}>
                <div className={styles.portraitAuraGlow} aria-hidden="true" />
                <img
                  src={activeTrainer.imageUrl}
                  alt={activeTrainer.name}
                  className={styles.spotlightPortraitImg}
                />
                <div className={styles.verifiedChip}>
                  <ShieldCheck size={12} />
                  <span>Verified Faculty</span>
                </div>
              </div>

              <div className={styles.dossierIdentity}>
                <h3 className={styles.trainerName}>{activeTrainer.name}</h3>
                <p className={styles.credentials}>{activeTrainer.credentials}</p>
                <div className={styles.specializationBox}>
                  <span className={styles.specializationTag}>
                    {activeTrainer.specialization}
                  </span>
                </div>
              </div>
            </div>

            {/* Bio & Action Footer */}
            <p className={styles.bioText}>{activeTrainer.bio}</p>

            <div className={styles.dossierFooter}>
              <Link
                to={`/trainers/${activeTrainer.id}`}
                className={styles.profileLink}
              >
                <span>View Full Instructor Profile</span>
                <ArrowUpRight size={15} className={styles.arrowIcon} />
              </Link>

              <span className={styles.footerIndexPill}>
                Mentor {activeIdxInFiltered + 1} of {filteredTrainers.length}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
