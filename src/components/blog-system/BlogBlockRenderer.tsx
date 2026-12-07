import React from 'react';
import { BlogBlock, BlogListItem } from '../../types/blog';
import { BlogRichText } from './BlogRichText';
import styles from './BlogPost.module.css';

interface BlogBlockRendererProps {
  blocks: BlogBlock[];
  articleType: string;
  filterQuery?: string;
}

const QUESTION_PATTERN = /^(?:Q\s*\d+[.:)]|\d+[.)]\s+.{4,}|Question\s+\d+[:.]|What\s+is\b|Explain\b|Define\b|How\s+does\b|Difference\s+between\b)/i;

function isQuestionParagraph(text: string): boolean {
  const t = text.trim();
  if (!t || t.length > 260) return false;
  return QUESTION_PATTERN.test(t) || (t.endsWith('?') && t.length < 220);
}

function renderListItems(
  items: BlogListItem[],
  articleType: string,
  filterLower: string,
  ordered: boolean,
  depth = 0
) {
  return items.map((item, idx) => {
    const childText = item.children
      ? item.children.map((c) => c.items.map((ci) => ci.text).join(' ')).join(' ')
      : '';
    const combinedLower = `${item.text} ${childText}`.toLowerCase();
    const isDimmed =
      depth === 0 &&
      articleType === 'interview-qa' &&
      filterLower.length > 0 &&
      !combinedLower.includes(filterLower)
        ? 'true'
        : 'false';

    return (
      <li key={idx} className={styles.articleListItem} data-dimmed={isDimmed}>
        {item.html && <BlogRichText html={item.html} as="span" />}
        {item.images &&
          item.images.map((im, imIdx) => (
            <div key={imIdx} className={styles.inlineImgWrap}>
              <img
                src={im.src}
                alt={im.alt || 'Technical diagram'}
                className={styles.figureImg}
                loading="lazy"
              />
            </div>
          ))}
        {item.children &&
          item.children.map((sub, subIdx) => {
            const SubTag = sub.ordered ? 'ol' : 'ul';
            return (
              <SubTag
                key={subIdx}
                className={`${styles.articleListNested} ${
                  sub.ordered ? styles.articleListOl : styles.articleListUl
                }`}
              >
                {renderListItems(sub.items, articleType, filterLower, sub.ordered, depth + 1)}
              </SubTag>
            );
          })}
      </li>
    );
  });
}

export function BlogBlockRenderer({
  blocks,
  articleType,
  filterQuery = ''
}: BlogBlockRendererProps) {
  const filterLower = filterQuery.trim().toLowerCase();

  return (
    <div className={styles.articleProse}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const HeadingTag =
              block.level === 2 ? 'h2' : block.level === 3 ? 'h3' : 'h4';
            const cls =
              block.level === 2
                ? styles.articleH2
                : block.level === 3
                  ? styles.articleH3
                  : styles.articleH4;

            return (
              <BlogRichText
                key={`${block.id}-${index}`}
                as={HeadingTag}
                id={block.id}
                className={cls}
                html={block.html || block.text}
              />
            );
          }

          case 'paragraph': {
            const isQ =
              articleType === 'interview-qa' && isQuestionParagraph(block.text);
            const matchesFilter =
              !filterLower ||
              block.text.toLowerCase().includes(filterLower) ||
              (isQ &&
                blocks[index + 1]?.type === 'paragraph' &&
                (blocks[index + 1] as { text?: string }).text
                  ?.toLowerCase()
                  .includes(filterLower));

            const cls = isQ
              ? `${styles.articleP} ${styles.questionLeadCard}`
              : styles.articleP;

            return (
              <BlogRichText
                key={index}
                as="p"
                className={cls}
                data-dimmed={
                  articleType === 'interview-qa' && filterLower && !matchesFilter
                    ? 'true'
                    : 'false'
                }
                html={block.html}
              />
            );
          }

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag
                key={index}
                start={block.ordered && block.start ? block.start : undefined}
                className={`${styles.articleList} ${
                  block.ordered ? styles.articleListOl : styles.articleListUl
                }`}
              >
                {renderListItems(block.items, articleType, filterLower, block.ordered)}
              </ListTag>
            );
          }

          case 'table': {
            return (
              <div key={index} className={styles.tableResponsiveWrap}>
                <table className={styles.articleTable}>
                  {block.headers && block.headers.length > 0 && (
                    <thead>
                      <tr>
                        {block.headers.map((hHtml, hIdx) => (
                          <th key={hIdx}>
                            <BlogRichText html={hHtml} as="span" />
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            <BlogRichText html={cell.html} as="span" />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          case 'image': {
            return (
              <figure key={index} className={styles.figureBlock}>
                <img
                  src={block.src}
                  alt={block.alt || 'Technical illustration'}
                  className={styles.figureImg}
                  width={block.width || undefined}
                  height={block.height || undefined}
                  loading="lazy"
                />
                {block.caption && (
                  <figcaption className={styles.figureCaption}>{block.caption}</figcaption>
                )}
              </figure>
            );
          }

          case 'code': {
            return (
              <div key={index} className={styles.codeBlockWrap}>
                <pre className={styles.codeBlockPre}>
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          }

          case 'blockquote': {
            return (
              <BlogRichText
                key={index}
                as="blockquote"
                className={styles.quoteBlock}
                html={block.html}
              />
            );
          }

          case 'embed': {
            return (
              <div key={index} className={styles.figureBlock}>
                <iframe
                  src={block.src}
                  title={block.title || 'Embedded resource'}
                  style={{ width: '100%', minHeight: 340, border: 'none', borderRadius: 8 }}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
