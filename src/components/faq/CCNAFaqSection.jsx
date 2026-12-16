import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  PhoneCall,
  Sparkles,
  Headphones,
  CheckCircle2,
  Sparkle,
  BadgeCheck,
  BookmarkCheck
} from 'lucide-react';
import { faqCategories, faqsData } from './ccnaFaqData';
import styles from './CCNAFaqSection.module.css';

export function CCNAFaqSection({
  customFaqs = undefined,
  courseTag = 'CCNA 200-301',
  onOpenDemo = undefined,
  customHeading = undefined,
  customSubheading = undefined,
  advisorSubheading = undefined,
  verifiedLabel = 'Verified by CCIE Faculty'
} = {}) {
  const sourceFaqs = useMemo(() => {
    if (!customFaqs || customFaqs.length === 0) return faqsData;
    return customFaqs.map((item, idx) => {
      const cat = (item.category || 'training').toLowerCase();
      let mappedCat = 'training';
      if (cat.includes('time') || cat.includes('mode')) mappedCat = 'time-mode';
      else if (cat.includes('prereq')) mappedCat = 'prerequisites';
      else if (cat.includes('place') || cat.includes('job') || cat.includes('career')) mappedCat = 'placement';
      else if (cat.includes('pay') || cat.includes('fee') || cat.includes('emi')) mappedCat = 'payment';
      else if (cat.includes('cert') || cat.includes('exam')) mappedCat = 'certificate';
      else if (cat.includes('assist') || cat.includes('contact')) mappedCat = 'assistance';

      return {
        id: `custom-faq-${idx}`,
        category: mappedCat,
        categoryLabel: item.category || 'Course Details',
        q: item.question || item.q,
        a: item.answer || item.a,
        chips: []
      };
    });
  }, [customFaqs]);

  const activeCategories = useMemo(() => {
    if (!customFaqs || customFaqs.length === 0) return faqCategories;
    const presentIds = new Set(sourceFaqs.map((f) => f.category));
    return faqCategories.filter((c) => c.id === 'all' || presentIds.has(c.id));
  }, [customFaqs, sourceFaqs]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFaqId, setActiveFaqId] = useState(sourceFaqs[0]?.id || 'faq-training-1');
  const directoryListRef = useRef(null);
  const stageCanvasRef = useRef(null);

  // 1. Filter questions based on Category and Search
  const filteredFaqs = useMemo(() => {
    return sourceFaqs.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.chips &&
          item.chips.some((chip) =>
            chip.label.toLowerCase().includes(searchQuery.toLowerCase())
          ));
      return matchesCategory && matchesSearch;
    });
  }, [sourceFaqs, selectedCategory, searchQuery]);

  // 3. Active FAQ object
  const activeFaq = useMemo(() => {
    return (
      filteredFaqs.find((f) => f.id === activeFaqId) ||
      filteredFaqs[0] ||
      sourceFaqs[0]
    );
  }, [filteredFaqs, activeFaqId, sourceFaqs]);

  // 4. Current Index in filtered list
  const activeIndex = useMemo(() => {
    return filteredFaqs.findIndex((f) => f.id === activeFaq?.id);
  }, [filteredFaqs, activeFaq]);

  // 5. Select & Navigation handlers
  const handleSelectFaq = (id) => {
    setActiveFaqId(id);
    if (typeof window !== 'undefined' && window.innerWidth <= 960 && stageCanvasRef.current) {
      stageCanvasRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollItemIntoView = (id) => {
    if (directoryListRef.current) {
      const itemEl = directoryListRef.current.querySelector(`[data-id="${id}"]`);
      if (itemEl) {
        itemEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      const prevId = filteredFaqs[activeIndex - 1].id;
      setActiveFaqId(prevId);
      scrollItemIntoView(prevId);
    }
  };

  const handleNext = () => {
    if (activeIndex < filteredFaqs.length - 1) {
      const nextId = filteredFaqs[activeIndex + 1].id;
      setActiveFaqId(nextId);
      scrollItemIntoView(nextId);
    }
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleDemoClick = (source) => {
    if (onOpenDemo) {
      onOpenDemo(source || `${courseTag} FAQ`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent('open-ccna-demo-modal', {
        detail: { source: source || `${courseTag} FAQ Split-Screen Reader` }
      })
    );
  };

  // 6. Ensure smooth mouse wheel scrolling inside the directory list (Lenis coordination)
  useEffect(() => {
    const listEl = directoryListRef.current;
    if (!listEl) return;

    const handleWheel = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = listEl;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 1) return;

      const delta = e.deltaY;
      const isDown = delta > 0;
      const isUp = delta < 0;
      const canDown = scrollTop < maxScroll - 1;
      const canUp = scrollTop > 1;

      if ((isDown && canDown) || (isUp && canUp)) {
        e.preventDefault();
        e.stopPropagation();
        listEl.scrollTop += delta;
      }
    };

    listEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      listEl.removeEventListener('wheel', handleWheel);
    };
  }, [filteredFaqs]);

  // 7. Ensure smooth mouse wheel scrolling inside the answer canvas if it overflows
  useEffect(() => {
    const stageEl = stageCanvasRef.current;
    if (!stageEl) return;

    const handleStageWheel = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = stageEl;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 1) return;

      const delta = e.deltaY;
      const isDown = delta > 0;
      const isUp = delta < 0;
      const canDown = scrollTop < maxScroll - 1;
      const canUp = scrollTop > 1;

      if ((isDown && canDown) || (isUp && canUp)) {
        e.preventDefault();
        e.stopPropagation();
        stageEl.scrollTop += delta;
      }
    };

    stageEl.addEventListener('wheel', handleStageWheel, { passive: false });
    return () => {
      stageEl.removeEventListener('wheel', handleStageWheel);
    };
  }, [activeFaq]);

  // Format text to make phone numbers clickable
  const renderFormattedAnswer = (text) => {
    const phoneRegex = /(\+91[\s-]?[0-9]{5}[\s-]?[0-9]{5}|\+91[\s-]?[0-9]{10})/g;
    const parts = text.split(phoneRegex);

    return (
      <p className={styles.stageAnswerText}>
        {parts.map((part, i) => {
          if (part.match(phoneRegex)) {
            const cleanPhone = part.replace(/[\s-]/g, '');
            return (
              <a
                key={i}
                href={`tel:${cleanPhone}`}
                className={styles.readerPhoneLink}
              >
                {part}
              </a>
            );
          }
          return part;
        })}
      </p>
    );
  };

  return (
    <section
      id="faq"
      className={styles.faqSection}
      aria-label="Frequently Asked Questions Knowledge Reader"
    >
      <div className={styles.ambientAura} aria-hidden="true" />

      <div className={styles.container}>
        {/* ================= SECTION HEADER ================= */}
        <header className={styles.headerBlock}>
          <div className={styles.eyebrowPill}>
            <Sparkle size={13} className={styles.sparkleIcon} />
            <span>INTERACTIVE KNOWLEDGE READER • {courseTag.toUpperCase()}</span>
          </div>

          <h2 className={styles.sectionHeading}>
            {customHeading || 'Everything You Need to Know.'}
          </h2>

          <p className={styles.sectionSubtext}>
            {customSubheading ||
              'Explore our comprehensive knowledge directory below. Click any question on the left to inspect lab gear, batch options, career placement frameworks, and fees.'}
          </p>

          {/* Quick Command Search */}
          <div className={styles.searchConsoleWrap}>
            <div className={styles.searchInnerBox}>
              <Search size={18} className={styles.searchConsoleIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder={`Search all ${sourceFaqs.length} questions (e.g. fee, labs, placement, duration)...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search frequently asked questions"
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Track */}
          <nav className={styles.categoryRibbonNav} aria-label="FAQ Topics">
            <div className={styles.categoryRibbonTrack} role="tablist">
              {activeCategories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id && !searchQuery;
                const count =
                  cat.id === 'all'
                    ? sourceFaqs.length
                    : sourceFaqs.filter((f) => f.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`${styles.ribbonTab} ${
                      isSelected ? styles.ribbonTabActive : ''
                    }`}
                    onClick={() => handleCategorySelect(cat.id)}
                  >
                    <Icon size={14} className={styles.ribbonIcon} />
                    <span>{cat.label}</span>
                    <span className={styles.ribbonCountBadge}>{count}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* Live Filter Result Feedback */}
        {searchQuery && (
          <div className={styles.searchFeedbackBar}>
            <span>
              Found <strong>{filteredFaqs.length}</strong> matching questions for "{searchQuery}"
            </span>
            <button
              type="button"
              className={styles.resetFilterBtn}
              onClick={() => setSearchQuery('')}
            >
              Reset search & view all
            </button>
          </div>
        )}

        {/* ================= SPLIT-SCREEN KNOWLEDGE READER (LINEAR / RAYCAST STYLE) ================= */}
        {filteredFaqs.length > 0 ? (
          <div className={styles.splitScreenContainer}>
            {/* 1. LEFT COLUMN: INTERACTIVE QUESTION DIRECTORY */}
            <aside className={styles.questionDirectoryPane} aria-label="Questions List">
              <div className={styles.directoryHeader}>
                <div className={styles.directoryHeaderLeft}>
                  <span className={styles.livePulseDot} />
                  <span className={styles.directoryTitle}>Questions Directory</span>
                </div>
                <span className={styles.directoryBadge}>
                  {filteredFaqs.length} Available
                </span>
              </div>

              <div
                ref={directoryListRef}
                className={styles.directoryScrollList}
                data-lenis-prevent="true"
                role="listbox"
                aria-label="Select a question to read"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    handleNext();
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    handlePrev();
                  }
                }}
              >
                {filteredFaqs.map((faq, index) => {
                  const isActive = faq.id === activeFaq?.id;
                  const itemIndex = String(index + 1).padStart(2, '0');

                  return (
                    <button
                      key={faq.id}
                      data-id={faq.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`${styles.directoryItem} ${
                        isActive ? styles.directoryItemActive : ''
                      }`}
                      onClick={() => handleSelectFaq(faq.id)}
                    >
                      <div className={styles.itemIndexCol}>
                        <span className={styles.itemIndexNum}>{itemIndex}</span>
                      </div>

                      <div className={styles.itemContentCol}>
                        <div className={styles.itemMetaRow}>
                          <span className={styles.itemCategoryTag}>
                            {faq.categoryLabel}
                          </span>
                        </div>
                        <h4 className={styles.itemQuestionTitle}>{faq.q}</h4>
                      </div>

                      <div className={styles.itemActionCol}>
                        <ChevronRight
                          size={16}
                          className={`${styles.itemChevron} ${
                            isActive ? styles.itemChevronActive : ''
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className={styles.directoryFooter}>
                <span className={styles.keyboardTip}>
                  Tip: Use <strong>↑</strong> and <strong>↓</strong> arrow keys or click to navigate questions
                </span>
              </div>
            </aside>

            {/* 2. RIGHT COLUMN: DEDICATED EXPANSIVE ANSWER STAGE */}
            <div
              ref={stageCanvasRef}
              key={activeFaq?.id}
              className={styles.answerStageCanvas}
              data-lenis-prevent="true"
              role="region"
              aria-label="Selected FAQ answer"
              aria-live="polite"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              {/* Stage Top Meta Ribbon */}
              <div className={styles.stageTopMeta}>
                <div className={styles.stageTagGroup}>
                  <span className={styles.stageCategoryPill}>
                    {activeFaq?.categoryLabel}
                  </span>
                  <span className={styles.stageIndexPill}>
                    Question {String(activeIndex + 1).padStart(2, '0')} of{' '}
                    {String(filteredFaqs.length).padStart(2, '0')}
                  </span>
                </div>

                <div className={styles.stageVerifiedSeal}>
                  <BadgeCheck size={14} className={styles.verifiedIcon} />
                  <span>{verifiedLabel}</span>
                </div>
              </div>

              {/* Main Question Title */}
              <h3 className={styles.stageQuestionHeading} itemProp="name">
                {activeFaq?.q}
              </h3>

              <div className={styles.stageDivider} />

              {/* Verified Answer Narrative */}
              <div
                className={styles.stageAnswerContainer}
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <div className={styles.answerHeaderLabel}>
                  <BookmarkCheck size={14} className={styles.answerIcon} />
                  <span>OFFICIAL ANSWER</span>
                </div>

                <div itemProp="text">
                  {renderFormattedAnswer(activeFaq?.a)}
                </div>

                {/* Visual Architecture & Lab Fact Chips */}
                {activeFaq?.chips && activeFaq.chips.length > 0 && (
                  <div className={styles.stageDossierBox}>
                    <p className={styles.dossierTitle}>
                      KEY LAB & CURRICULUM HIGHLIGHTS
                    </p>
                    <div className={styles.dossierChipsGrid}>
                      {activeFaq.chips.map((chip, cIdx) => {
                        const ChipIcon = chip.icon || CheckCircle2;
                        return (
                          <div key={cIdx} className={styles.stageIntelChip}>
                            <ChipIcon size={13} className={styles.chipSvg} />
                            <span>{chip.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* In-Stage Interactive Action & Fast-Nav Row */}
              <div className={styles.stageBottomRow}>
                {/* Fast Question Stepper */}
                <div className={styles.stepperGroup}>
                  <button
                    type="button"
                    className={styles.stepperBtn}
                    onClick={handlePrev}
                    disabled={activeIndex === 0}
                    aria-label="Previous question"
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    className={styles.stepperBtn}
                    onClick={handleNext}
                    disabled={activeIndex === filteredFaqs.length - 1}
                    aria-label="Next question"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                {/* Primary Action Button */}
                <div className={styles.stageActionGroup}>
                  {(activeFaq?.a.includes('free demo') ||
                    activeFaq?.a.includes('free 1-hour live session') ||
                    activeFaq?.id === 'faq-assist-3') ? (
                    <button
                      type="button"
                      className={styles.stageDemoBtn}
                      onClick={() =>
                        handleDemoClick(`Split-Screen Reader: ${activeFaq?.q}`)
                      }
                    >
                      <Sparkles size={14} />
                      <span>Book Free 1-Hour Demo</span>
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <a
                      href="tel:+918750004411"
                      className={styles.stageCallBtn}
                    >
                      <PhoneCall size={13} />
                      <span>Ask Senior Advisor (+91 87500 04411)</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.emptyStateContainer}>
            <div className={styles.emptyIconCircle}>
              <Search size={22} />
            </div>
            <h4>No matching questions found</h4>
            <p>
              We couldn’t find any questions matching "{searchQuery}". Try searching for keywords like "fee", "EMI", "routers", "switches", or "placement".
            </p>
            <button
              type="button"
              className={styles.emptyResetBtn}
              onClick={() => setSearchQuery('')}
            >
              Reset search & view all questions
            </button>
          </div>
        )}

        {/* Hidden Semantic Microdata for Googlebot full indexing of all items */}
        <div style={{ display: 'none' }} aria-hidden="true">
          {sourceFaqs.map((faq) => (
            <div
              key={`seo-${faq.id}`}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h4 itemProp="name">{faq.q}</h4>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <div itemProp="text">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Executive Floating Advisor Bar */}
        <footer className={styles.floatingAdvisorBar}>
          <div className={styles.advisorLeftCol}>
            <div className={styles.advisorIconOrb}>
              <Headphones size={20} />
            </div>
            <div>
              <p className={styles.advisorHeading}>
                Have a specific topology or curriculum question?
              </p>
              <p className={styles.advisorSubheading}>
                {advisorSubheading ||
                  'Talk directly with our CCIE Senior Faculty advisors (Mon–Sat, 9 AM – 8 PM)'}
              </p>
            </div>
          </div>
          <div className={styles.advisorActionsCol}>
            <a href="tel:+918750004411" className={styles.advisorCallBtn}>
              <PhoneCall size={14} />
              <span>+91 87500 04411</span>
            </a>
            <button
              type="button"
              className={styles.advisorDemoBtn}
              onClick={() => handleDemoClick('CCNA FAQ Footer Help Bar')}
            >
              <Sparkles size={14} />
              <span>Request 1-on-1 Guidance</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default CCNAFaqSection;
