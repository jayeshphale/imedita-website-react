import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Layers,
  Lightbulb,
  Mail,
  MailCheck,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  TicketCheck,
  X
} from 'lucide-react';
import type { BlogBlock, BlogTableBlock } from '../../types/blog';
import { BlogRichText } from '../blog-system/BlogRichText';
import {
  type GuideCertCard,
  parseGuideChapters,
  sanitizeInlineHtml
} from './voucherGuideParser';
import styles from './VoucherPage.module.css';

function InteractiveGuideDirectory({
  cards,
  vendor,
  onRequestQuote
}: {
  cards: GuideCertCard[];
  vendor: string;
  onRequestQuote?: (trackTitle: string) => void;
}) {
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const levels = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of cards) {
      counts.set(c.level, (counts.get(c.level) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [cards]);

  const showLevelTabs = levels.length > 1;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (selectedLevel !== 'All' && c.level !== selectedLevel) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.level.toLowerCase().includes(q) ||
        c.examCodes.some((code) => code.toLowerCase().includes(q)) ||
        c.areas.some((a) => a.toLowerCase().includes(q)) ||
        (c.summary || '').toLowerCase().includes(q)
      );
    });
  }, [cards, selectedLevel, query]);

  return (
    <div className={styles.guideDirectoryShell}>
      <div className={styles.guideDirectoryToolbar}>
        <div className={styles.guideDirectoryHeaderRow}>
          <div className={styles.guideDirectoryMeta}>
            <span className={styles.guideDirectoryCountPill}>
              <Layers size={13} aria-hidden="true" />
              <span>
                {filtered.length} of {cards.length} {vendor} Tracks
              </span>
            </span>
            <span className={styles.guideDirectoryHint}>
              Filter by certification tier or search any exam code
            </span>
          </div>

          <div className={styles.guideSearchWrap}>
            <Search size={15} className={styles.guideSearchIcon} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search track or code (e.g. ${cards[0]?.examCodes[0]?.split(' ')[0] || 'CCNA'})...`}
              className={styles.guideSearchInput}
              aria-label={`Filter ${vendor} certification directory`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className={styles.guideSearchClear}
                aria-label="Clear directory search"
              >
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {showLevelTabs && (
          <div className={styles.guideLevelTabs} role="tablist" aria-label="Filter certifications by level">
            <button
              type="button"
              role="tab"
              aria-selected={selectedLevel === 'All'}
              onClick={() => setSelectedLevel('All')}
              className={`${styles.guideLevelTab} ${
                selectedLevel === 'All' ? styles.guideLevelTabActive : ''
              }`}
            >
              <span>All Tracks</span>
              <span className={styles.guideLevelTabCount}>{cards.length}</span>
            </button>
            {levels.map(([lvl, count]) => (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={selectedLevel === lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`${styles.guideLevelTab} ${
                  selectedLevel === lvl ? styles.guideLevelTabActive : ''
                }`}
              >
                <span>{lvl}</span>
                <span className={styles.guideLevelTabCount}>{count}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.guideEmptyState}>
          <p className={styles.guideEmptyText}>
            No tracks matched &ldquo;{query}&rdquo;. Clear search or switch back to all levels.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedLevel('All');
              setQuery('');
            }}
            className={styles.guideEmptyResetBtn}
          >
            Show All {cards.length} Tracks
          </button>
        </div>
      ) : (
        <div className={styles.guideTrackGrid}>
          {filtered.map((card) => (
            <article key={`${card.id}-${card.title}`} className={styles.guideTrackCard}>
              <div className={styles.guideTrackTop}>
                <span className={styles.guideTrackLevelBadge}>{card.level}</span>
                {card.validity ? (
                  <span className={styles.guideTrackValidityPill}>
                    <Clock3 size={12} aria-hidden="true" />
                    <span>Valid {card.validity}</span>
                  </span>
                ) : (
                  <span className={styles.guideTrackValidityPill}>
                    <Award size={12} aria-hidden="true" />
                    <span>Official Voucher</span>
                  </span>
                )}
              </div>

              <div className={styles.guideTrackHeadRow}>
                {card.image?.src && (
                  <div className={styles.guideTrackThumb}>
                    <img
                      src={card.image.src}
                      alt={card.image.alt || card.title}
                      loading="lazy"
                      className={styles.guideTrackThumbImg}
                    />
                  </div>
                )}
                <h3 className={styles.guideTrackTitle}>{card.title}</h3>
              </div>

              {card.summary && <p className={styles.guideTrackSummary}>{card.summary}</p>}

              {card.examCodes.length > 0 && (
                <div className={styles.guideCodeGroup}>
                  <span className={styles.guideCodeLabel}>
                    <Tag size={11} aria-hidden="true" />
                    <span>Exam Code{card.examCodes.length > 1 ? 's' : ''}</span>
                  </span>
                  <div className={styles.guideCodeChips}>
                    {card.examCodes.map((code) => (
                      <code key={code} className={styles.guideCodeChip}>
                        {code}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              {card.areas.length > 0 && (
                <div className={styles.guideCodeGroup}>
                  <span className={styles.guideCodeLabel}>
                    <Layers size={11} aria-hidden="true" />
                    <span>Focus Areas</span>
                  </span>
                  <div className={styles.guideCodeChips}>
                    {card.areas.map((area) => (
                      <span key={area} className={styles.guideAreaChip}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.guideTrackFooter}>
                <span className={styles.guideTrackVendorNote}>Pearson VUE / Authorized Desk</span>
                <button
                  type="button"
                  onClick={() => onRequestQuote?.(card.title)}
                  className={styles.guideTrackQuoteBtn}
                >
                  <span>Check Rate</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function InteractiveGuideTable({ block }: { block: BlogTableBlock }) {
  const [tableQuery, setTableQuery] = useState('');
  const searchable = block.rows.length >= 6;

  const filteredRows = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return block.rows;
    return block.rows.filter((row) =>
      row.some((cell) => (cell.text || '').toLowerCase().includes(q))
    );
  }, [block.rows, tableQuery]);

  return (
    <div className={styles.guideTableShell}>
      {searchable && (
        <div className={styles.guideTableToolbar}>
          <span className={styles.guideTableCount}>
            {filteredRows.length} of {block.rows.length} exam entries
          </span>
          <div className={styles.guideTableSearchWrap}>
            <Search size={13} className={styles.guideTableSearchIcon} aria-hidden="true" />
            <input
              type="search"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder="Filter exam code or track..."
              className={styles.guideTableSearchInput}
              aria-label="Filter exam specification table"
            />
          </div>
        </div>
      )}

      <div className={styles.guideTableScroll}>
        <table className={styles.guideTable}>
          {block.headers.length > 0 && (
            <thead className={styles.guideTableHead}>
              <tr>
                {block.headers.map((headerHtml, i) => (
                  <th key={i} scope="col" className={styles.guideTableTh}>
                    <BlogRichText html={headerHtml} as="span" />
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {filteredRows.map((row, rIdx) => (
              <tr key={rIdx} className={styles.guideTableTr}>
                {row.map((cell, cIdx) => {
                  const isCodeCol = cIdx === 0 || /code/i.test(block.headerTexts[cIdx] || '');
                  return (
                    <td
                      key={cIdx}
                      className={`${styles.guideTableTd} ${isCodeCol ? styles.guideTableTdCode : ''}`}
                    >
                      <BlogRichText html={cell.html} as="span" />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function splitLeadTitle(text: string, html: string): { prefix?: string; bodyHtml: string } | null {
  const dashMatch = /^([^–—:-]{4,58}?)\s*(?:–|—|:)\s+(.+)$/.exec(text.trim());
  if (dashMatch) {
    return {
      prefix: dashMatch[1].trim(),
      bodyHtml: dashMatch[2].trim()
    };
  }
  const strongMatch = /^\s*<strong>([^<]{3,56})<\/strong>\s*(?:–|—|-|:)?\s*([\s\S]+)$/i.exec(
    html
  );
  if (strongMatch) {
    return {
      prefix: strongMatch[1].replace(/[–—:\s]+$/, '').trim(),
      bodyHtml: strongMatch[2].trim()
    };
  }
  return null;
}

interface VoucherGuideRendererProps {
  blocks: BlogBlock[];
  vendor: string;
  onRequestQuote?: (subject?: string) => void;
}

export function VoucherGuideRenderer({
  blocks,
  vendor,
  onRequestQuote
}: VoucherGuideRendererProps) {
  const chapters = useMemo(() => parseGuideChapters(blocks), [blocks]);

  return (
    <div className={styles.guideChaptersStack}>
      {chapters.map((chapter, chapterIdx) => {
        const chapterNum = String(chapterIdx + 1).padStart(2, '0');
        return (
          <section
            key={chapter.id}
            aria-labelledby={chapter.id}
            className={`${styles.guideChapterCard} ${
              chapter.kind === 'support' ? styles.guideChapterSupportCard : ''
            }`}
          >
            <header className={styles.guideChapterHeader}>
              <div className={styles.guideChapterEyebrowRow}>
                <span className={styles.guideChapterNum}>CHAPTER {chapterNum}</span>
                {chapter.kind === 'steps' && (
                  <span className={styles.guideChapterTag}>
                    <Sparkles size={12} aria-hidden="true" />
                    <span>Step-by-Step Workflow</span>
                  </span>
                )}
                {chapter.kind === 'support' && (
                  <span className={styles.guideChapterTagDark}>
                    <PhoneCall size={12} aria-hidden="true" />
                    <span>24/7 Admissions &amp; Bulk Desk</span>
                  </span>
                )}
              </div>
              <BlogRichText
                html={chapter.html}
                as="h2"
                id={chapter.id}
                className={styles.guideChapterTitle}
              />
            </header>

            <div className={styles.guideChapterBody}>
              {chapter.nodes.map((node, nodeIdx) => {
                if (node.type === 'split-media') {
                  return (
                    <div key={`split-${nodeIdx}`} className={styles.guideMediaSplit}>
                      <div className={styles.guideMediaLeft}>
                        <BlogRichText
                          html={node.paragraphHtml}
                          as="p"
                          className={styles.guideProseP}
                        />
                        <div className={styles.guideMediaPills}>
                          <span className={styles.guideMediaPill}>
                            <MailCheck size={13} aria-hidden="true" />
                            <span>Instant Email Dispatch</span>
                          </span>
                          <span className={styles.guideMediaPill}>
                            <ShieldCheck size={13} aria-hidden="true" />
                            <span>Authorized Portal Valid</span>
                          </span>
                          <span className={styles.guideMediaPill}>
                            <TicketCheck size={13} aria-hidden="true" />
                            <span>Single-Use Guarantee</span>
                          </span>
                        </div>
                        {onRequestQuote && (
                          <div className={styles.guideMediaActions}>
                            <button
                              type="button"
                              onClick={() => onRequestQuote()}
                              className={styles.guideMediaCtaBtn}
                            >
                              <span>Request {vendor} Voucher Quote</span>
                              <ExternalLink size={13} aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>

                      <figure className={styles.guideCompactVisualFrame}>
                        <img
                          src={node.image.src}
                          alt={node.image.alt || `${vendor} official certification voucher`}
                          loading="lazy"
                          className={styles.guideCompactVisualImg}
                        />
                        <figcaption className={styles.guideCompactVisualCaption}>
                          Official {vendor} Exam Pass
                        </figcaption>
                      </figure>
                    </div>
                  );
                }

                if (node.type === 'directory') {
                  return (
                    <InteractiveGuideDirectory
                      key={`dir-${nodeIdx}`}
                      cards={node.cards}
                      vendor={vendor}
                      onRequestQuote={(track) => onRequestQuote?.(track)}
                    />
                  );
                }

                if (node.type === 'tip') {
                  const cleanHtml = node.html.replace(
                    /^(?:💡\s*)?(?:<strong>)?(?:Tip|Pro\s*Tip|Important\s*Note|Note)\s*:?\s*(?:<\/strong>)?\s*/i,
                    ''
                  );
                  return (
                    <aside
                      key={`tip-${nodeIdx}`}
                      className={styles.guideTipBanner}
                      aria-label="Exam tip"
                    >
                      <div className={styles.guideTipIconWell} aria-hidden="true">
                        <Lightbulb size={18} />
                      </div>
                      <div className={styles.guideTipCopyWrap}>
                        <span className={styles.guideTipLabel}>Pro Advisory Note</span>
                        <BlogRichText html={cleanHtml} as="p" className={styles.guideTipText} />
                      </div>
                    </aside>
                  );
                }

                const b = node.block;
                if (b.type === 'paragraph') {
                  return (
                    <BlogRichText
                      key={`p-${nodeIdx}`}
                      html={b.html}
                      as="p"
                      className={styles.guideProseP}
                    />
                  );
                }

                if (b.type === 'heading') {
                  const TagName = `h${b.level}` as 'h2' | 'h3' | 'h4';
                  return (
                    <BlogRichText
                      key={`h-${b.id}-${nodeIdx}`}
                      html={sanitizeInlineHtml(b.html)}
                      as={TagName}
                      id={b.id}
                      className={styles.guideSubHeading}
                    />
                  );
                }

                if (b.type === 'table') {
                  return <InteractiveGuideTable key={`tbl-${nodeIdx}`} block={b} />;
                }

                if (b.type === 'list') {
                  if (
                    chapter.kind === 'steps' &&
                    !b.ordered &&
                    b.items.length >= 4 &&
                    b.items.length <= 10
                  ) {
                    return (
                      <ol key={`steps-${nodeIdx}`} className={styles.guideMiniStepper}>
                        {b.items.map((item, i) => (
                          <li key={i} className={styles.guideMiniStepCard}>
                            <span className={styles.guideMiniStepNum}>
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <BlogRichText
                              html={item.html}
                              as="span"
                              className={styles.guideMiniStepText}
                            />
                          </li>
                        ))}
                      </ol>
                    );
                  }

                  if (b.ordered) {
                    return (
                      <ol
                        key={`ol-${nodeIdx}`}
                        start={b.start ?? 1}
                        className={styles.guideMiniStepper}
                      >
                        {b.items.map((item, i) => (
                          <li key={i} className={styles.guideMiniStepCard}>
                            <span className={styles.guideMiniStepNum}>
                              {String((b.start ?? 1) + i).padStart(2, '0')}
                            </span>
                            <BlogRichText
                              html={item.html}
                              as="span"
                              className={styles.guideMiniStepText}
                            />
                          </li>
                        ))}
                      </ol>
                    );
                  }

                  const useGrid =
                    b.items.length >= 3 && b.items.every((it) => (it.text || '').length <= 210);
                  if (useGrid) {
                    return (
                      <ul key={`ul-grid-${nodeIdx}`} className={styles.guideFeatureGrid}>
                        {b.items.map((item, i) => {
                          const split = splitLeadTitle(item.text || '', item.html);
                          return (
                            <li key={i} className={styles.guideFeatureCard}>
                              <span className={styles.guideFeatureCheck} aria-hidden="true">
                                <CheckCircle2 size={16} />
                              </span>
                              <div className={styles.guideFeatureContent}>
                                {split ? (
                                  <>
                                    <span className={styles.guideFeatureTitle}>{split.prefix}</span>
                                    <BlogRichText
                                      html={split.bodyHtml}
                                      as="span"
                                      className={styles.guideFeatureBody}
                                    />
                                  </>
                                ) : (
                                  <BlogRichText
                                    html={item.html}
                                    as="span"
                                    className={styles.guideFeatureBodyOnly}
                                  />
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  }

                  return (
                    <ul key={`ul-${nodeIdx}`} className={styles.guidePlainList}>
                      {b.items.map((item, i) => (
                        <li key={i} className={styles.guidePlainListItem}>
                          <CheckCircle2
                            size={15}
                            className={styles.guidePlainListIcon}
                            aria-hidden="true"
                          />
                          <BlogRichText html={item.html} as="span" />
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (b.type === 'blockquote') {
                  return (
                    <blockquote key={`bq-${nodeIdx}`} className={styles.guideBlockquote}>
                      <BookOpenCheck
                        size={18}
                        className={styles.guideBlockquoteIcon}
                        aria-hidden="true"
                      />
                      <BlogRichText html={sanitizeInlineHtml(b.html)} as="span" />
                    </blockquote>
                  );
                }

                if (b.type === 'image') {
                  return (
                    <figure key={`img-${nodeIdx}`} className={styles.guideFigure}>
                      <img
                        src={b.src}
                        alt={b.alt || `${vendor} certification diagram`}
                        loading="lazy"
                        className={styles.guideFigureImg}
                      />
                      {b.caption && (
                        <figcaption className={styles.guideFigcaption}>{b.caption}</figcaption>
                      )}
                    </figure>
                  );
                }

                return null;
              })}

              {chapter.kind === 'support' && (
                <div className={styles.guideSupportBar}>
                  <a href="mailto:info@imedita.com" className={styles.guideSupportBtnLight}>
                    <Mail size={15} aria-hidden="true" />
                    <span>info@imedita.com</span>
                  </a>
                  <a href="tel:+918750004411" className={styles.guideSupportBtnLight}>
                    <PhoneCall size={15} aria-hidden="true" />
                    <span>+91-8750004411</span>
                  </a>
                  {onRequestQuote && (
                    <button
                      type="button"
                      onClick={() => onRequestQuote()}
                      className={styles.guideSupportBtnAccent}
                    >
                      <span>Request Bulk / Instant Quote</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
