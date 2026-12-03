import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, Layers } from 'lucide-react';
import { CurriculumLesson, CurriculumModule, LessonType } from '../../types/course';
import styles from '../../pages/CCNACoursePage.module.css';
import curStyles from './CourseCurriculum.module.css';

interface CourseCurriculumProps {
  courseKey: string;
  heading: string;
  subtext?: string;
  modules: CurriculumModule[];
}

function formatTopicLabel(text: string): string {
  return text.replace(/:-(?!\/)/g, ': ').trim();
}

function inferLessonType(title: string, explicit?: LessonType): LessonType {
  if (explicit) return explicit;
  if (/troubleshoot|debug/i.test(title)) return 'troubleshooting';
  if (/\blab\b|hands-on|practical|verification|drill/i.test(title)) return 'lab';
  return 'theory';
}

function formatModuleNumber(moduleLabel: string, idx: number): string {
  const numMatch = moduleLabel.match(/\d+/);
  if (numMatch) {
    return numMatch[0].padStart(2, '0');
  }
  return String(idx + 1).padStart(2, '0');
}

export const CourseCurriculum: React.FC<CourseCurriculumProps> = ({
  courseKey,
  heading,
  subtext,
  modules
}) => {
  const normalizedModules = useMemo(() => {
    return (modules || []).map((mod, idx) => {
      const modId = mod.id || `${courseKey}-mod-${idx + 1}`;
      const numLabel = formatModuleNumber(mod.module || '', idx);
      const lessons: CurriculumLesson[] =
        mod.lessons && mod.lessons.length > 0
          ? mod.lessons
          : (mod.topics || []).map((topic, tIdx) => ({
              id: `${modId}-lesson-${tIdx + 1}`,
              title: formatTopicLabel(topic),
              type: inferLessonType(topic)
            }));

      return {
        ...mod,
        resolvedId: modId,
        numLabel,
        lessons
      };
    });
  }, [modules, courseKey]);

  const totalModules = normalizedModules.length;
  const totalLessons = useMemo(
    () => normalizedModules.reduce((sum, m) => sum + m.lessons.length, 0),
    [normalizedModules]
  );

  // Shorter courses (<= 8 modules) expand Module 01 initially; longer syllabi stay collapsed by default
  const [openIds, setOpenIds] = useState<string[]>(() =>
    normalizedModules.length > 0 && normalizedModules.length <= 8
      ? [normalizedModules[0].resolvedId]
      : []
  );

  if (totalModules === 0) return null;

  const allExpanded = openIds.length === totalModules;

  const toggleModule = (modId: string) => {
    setOpenIds((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(normalizedModules.map((m) => m.resolvedId));
    }
  };

  return (
    <section className={styles.syllabusSection} aria-labelledby="syllabus-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeaderCenter}>
          <div className={styles.syllabusPill}>
            <span>Full Course Syllabus</span>
          </div>
          <h2 className={styles.syllabusHeading} id="syllabus-heading">
            {heading}
          </h2>
          {subtext && <p className={styles.syllabusSubtext}>{subtext}</p>}
        </div>

        <div className={styles.syllabusContainer}>
          <div className={curStyles.toolbarRow}>
            <div className={curStyles.statsPillsRow} aria-label="Curriculum summary statistics">
              <span className={curStyles.statChip}>
                <Layers size={14} color="#0066cc" aria-hidden="true" />
                <span>
                  {totalModules} {totalModules === 1 ? 'Module' : 'Modules'}
                </span>
              </span>
              <span className={curStyles.statChip}>
                <BookOpen size={14} color="#0066cc" aria-hidden="true" />
                <span>
                  {totalLessons} {totalLessons === 1 ? 'Lesson' : 'Lessons'}
                </span>
              </span>
            </div>

            {totalModules > 1 && (
              <div className={curStyles.actionsRow}>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className={curStyles.toggleAllBtn}
                  aria-expanded={allExpanded}
                >
                  {allExpanded ? (
                    <>
                      <ChevronsDownUp size={14} aria-hidden="true" />
                      <span>Collapse All</span>
                    </>
                  ) : (
                    <>
                      <ChevronsUpDown size={14} aria-hidden="true" />
                      <span>Expand All</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className={styles.syllabusAccordion}>
            {normalizedModules.map((mod) => {
              const isOpen = openIds.includes(mod.resolvedId);
              const lessonCount = mod.lessons.length;

              return (
                <div
                  key={mod.resolvedId}
                  className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ''}`}
                >
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    onClick={() => toggleModule(mod.resolvedId)}
                    aria-expanded={isOpen}
                    aria-controls={`syllabus-mod-body-${mod.resolvedId}`}
                  >
                    <span className={curStyles.triggerLeft}>
                      <span
                        className={`${curStyles.moduleNumBadge} ${isOpen ? curStyles.moduleNumBadgeOpen : ''}`}
                        aria-hidden="true"
                      >
                        {mod.numLabel}
                      </span>
                      <span
                        className={`${styles.moduleTitleText} ${isOpen ? styles.moduleTitleActive : ''}`}
                      >
                        {mod.title}
                      </span>
                    </span>

                    <span className={curStyles.triggerRight}>
                      <span
                        className={`${curStyles.lessonCountPill} ${isOpen ? curStyles.lessonCountPillOpen : ''}`}
                      >
                        {lessonCount} {lessonCount === 1 ? 'Lesson' : 'Lessons'}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`${styles.accordionChevron} ${isOpen ? styles.accordionChevronOpen : ''}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className={styles.accordionBody}
                      id={`syllabus-mod-body-${mod.resolvedId}`}
                      role="region"
                    >
                      {mod.description && <p className={curStyles.moduleDesc}>{mod.description}</p>}

                      <div className={styles.topicsGrid}>
                        {mod.lessons.map((lesson) => (
                          <div key={lesson.id} className={styles.topicItem}>
                            <div className={styles.topicCheckWrap} aria-hidden="true">
                              <Check size={11} color="#ffffff" strokeWidth={3} />
                            </div>
                            <span className={styles.topicText}>
                              {lesson.title}
                              {lesson.type === 'lab' && (
                                <span className={`${curStyles.lessonBadgeTag} ${curStyles.tagLab}`}>
                                  Lab
                                </span>
                              )}
                              {lesson.type === 'troubleshooting' && (
                                <span
                                  className={`${curStyles.lessonBadgeTag} ${curStyles.tagTroubleshoot}`}
                                >
                                  Troubleshoot
                                </span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
