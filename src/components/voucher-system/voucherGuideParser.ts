import type { BlogBlock, BlogListItem } from '../../types/blog';

export interface GuideCertCard {
  id: string;
  title: string;
  level: string;
  examCodes: string[];
  areas: string[];
  validity?: string;
  summary?: string;
  image?: { src: string; alt: string };
}

export interface GuideNodeDirectory {
  type: 'directory';
  cards: GuideCertCard[];
}

export interface GuideNodeTip {
  type: 'tip';
  html: string;
  text: string;
}

export interface GuideNodeSplitMedia {
  type: 'split-media';
  paragraphHtml: string;
  image: Extract<BlogBlock, { type: 'image' }>;
}

export interface GuideNodeBlock {
  type: 'block';
  block: BlogBlock;
}

export type GuideChapterNode =
  | GuideNodeDirectory
  | GuideNodeTip
  | GuideNodeSplitMedia
  | GuideNodeBlock;

export interface GuideChapter {
  id: string;
  title: string;
  html: string;
  level: 2 | 3 | 4;
  kind: 'default' | 'support' | 'steps';
  nodes: GuideChapterNode[];
}

export const DEAD_ANCHOR_HTML_RE =
  /<a\s+[^>]*href=(["'])(?:#|#Content-[^"']*)\1[^>]*>([\s\S]*?)<\/a>/gi;

export function sanitizeInlineHtml(html: string): string {
  return html.replace(DEAD_ANCHOR_HTML_RE, '$2');
}

function isLevelBadgeParagraph(block: BlogBlock): string | null {
  if (block.type !== 'paragraph') return null;
  const text = (block.text || '').trim();
  if (
    /^(Entry|Associate|Professional|Expert|Beginner|Intermediate|Advanced|Specialist)(?:[-\s]+Level)?$/i.test(
      text
    )
  ) {
    return text.replace(/\s+/g, '-');
  }
  if (/href=(["'])#\1/i.test(block.html || '') && text.length > 0 && text.length <= 32) {
    return text;
  }
  return null;
}

function parseCodesOrMeta(paragraphs: Extract<BlogBlock, { type: 'paragraph' }>[]) {
  const examCodes: string[] = [];
  const areas: string[] = [];
  let validity: string | undefined;
  let summary: string | undefined;

  for (const p of paragraphs) {
    const raw = (p.text || '').trim();
    if (!raw) continue;

    if (/exam\s*code\s*:/i.test(raw)) {
      const parts = raw
        .split(/Exam\s*Code\s*:/i)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const part of parts) {
        const unmashed = part.replace(
          /([A-Z0-9]{4,})(CCIE\s+[A-Za-z\s]+Lab|DevNet\s+Expert\s+Lab|CCDE\s+Written\s+Exam)/g,
          '$1 | $2'
        );
        for (const token of unmashed
          .split('|')
          .map((t) => t.trim())
          .filter(Boolean)) {
          examCodes.push(token);
        }
      }
      continue;
    }

    if (/area\s*:/i.test(raw)) {
      const parts = raw
        .split(/Area\s*:/i)
        .map((s) => s.trim())
        .filter(Boolean);
      areas.push(...parts);
      continue;
    }

    if (/^validity\s*(?:period)?\s*:/i.test(raw)) {
      validity = raw.replace(/^validity\s*(?:period)?\s*:\s*/i, '').trim();
      continue;
    }

    if (raw.length <= 130 && !summary) {
      summary = raw;
    }
  }

  return { examCodes, areas, validity, summary };
}

function isTrackHeadingAndMeta(
  blocks: BlogBlock[],
  startIndex: number
): { card: GuideCertCard; nextIndex: number } | null {
  let cursor = startIndex;
  let levelTag = '';
  let cardImage: { src: string; alt: string } | undefined;

  const badge = isLevelBadgeParagraph(blocks[cursor]);
  if (badge) {
    levelTag = badge;
    cursor += 1;
    if (cursor < blocks.length && blocks[cursor].type === 'image') {
      const img = blocks[cursor] as Extract<BlogBlock, { type: 'image' }>;
      cardImage = { src: img.src, alt: img.alt };
      cursor += 1;
    }
  } else if (
    blocks[cursor].type === 'image' &&
    cursor + 2 < blocks.length &&
    blocks[cursor + 1].type === 'heading'
  ) {
    const img = blocks[cursor] as Extract<BlogBlock, { type: 'image' }>;
    cardImage = { src: img.src, alt: img.alt };
    cursor += 1;
  }

  const heading = blocks[cursor];
  if (!heading || heading.type !== 'heading') return null;

  cursor += 1;
  const metaParagraphs: Extract<BlogBlock, { type: 'paragraph' }>[] = [];
  while (cursor < blocks.length && blocks[cursor].type === 'paragraph') {
    const p = blocks[cursor] as Extract<BlogBlock, { type: 'paragraph' }>;
    const t = (p.text || '').trim();
    if (
      /exam\s*code\s*:|^validity\s*(?:period)?\s*:|area\s*:/i.test(t) ||
      (levelTag && metaParagraphs.length === 0 && t.length <= 120)
    ) {
      metaParagraphs.push(p);
      cursor += 1;
      if (/^validity\s*(?:period)?\s*:/i.test(t)) break;
    } else {
      break;
    }
  }

  const parsed = parseCodesOrMeta(metaParagraphs);
  const hasStrongSignal =
    parsed.examCodes.length > 0 ||
    parsed.areas.length > 0 ||
    Boolean(parsed.validity) ||
    (Boolean(levelTag) && metaParagraphs.length > 0);

  if (!hasStrongSignal) return null;

  return {
    card: {
      id: heading.id,
      title: heading.text,
      level: levelTag || 'Certification Track',
      examCodes: parsed.examCodes,
      areas: parsed.areas,
      validity: parsed.validity,
      summary: parsed.summary,
      image: cardImage
    },
    nextIndex: cursor
  };
}

/**
 * Groups raw voucher editorial blocks into clean chapters (for TOC & interactive rendering)
 * and pairs standalone editorial images with their preceding copy as balanced compact splits.
 */
export function parseGuideChapters(blocks: BlogBlock[]): GuideChapter[] {
  const chapters: GuideChapter[] = [];
  let current: GuideChapter = {
    id: 'guide-introduction',
    title: 'Certification Guide Overview',
    html: 'Certification Guide Overview',
    level: 2,
    kind: 'default',
    nodes: []
  };

  const flushCurrent = () => {
    if (current.nodes.length > 0) {
      chapters.push(current);
    }
  };

  let idx = 0;
  while (idx < blocks.length) {
    const trackRun: GuideCertCard[] = [];
    let scan = idx;
    while (scan < blocks.length) {
      const match = isTrackHeadingAndMeta(blocks, scan);
      if (!match) break;
      trackRun.push(match.card);
      scan = match.nextIndex;
    }

    if (trackRun.length >= 2) {
      current.nodes.push({ type: 'directory', cards: trackRun });
      idx = scan;
      continue;
    }

    const block = blocks[idx];

    if (block.type === 'heading' && block.level === 2) {
      flushCurrent();
      const lowerTitle = (block.text || '').toLowerCase();
      const kind: GuideChapter['kind'] = /support|contact/i.test(lowerTitle)
        ? 'support'
        : /how to|redeem|steps/i.test(lowerTitle)
          ? 'steps'
          : 'default';

      current = {
        id: block.id,
        title: block.text,
        html: sanitizeInlineHtml(block.html),
        level: block.level,
        kind,
        nodes: []
      };
      idx += 1;
      continue;
    }

    // Pair Paragraph + Image cleanly into a compact split showcase instead of an oversized stack
    if (
      block.type === 'paragraph' &&
      idx + 1 < blocks.length &&
      blocks[idx + 1].type === 'image' &&
      !isLevelBadgeParagraph(block) &&
      !/^(?:💡\s*Tip|Tip|Important\s*Note|Note)\s*:/i.test((block.text || '').trim())
    ) {
      const nextImg = blocks[idx + 1] as Extract<BlogBlock, { type: 'image' }>;
      current.nodes.push({
        type: 'split-media',
        paragraphHtml: sanitizeInlineHtml(block.html),
        image: nextImg
      });
      idx += 2;
      continue;
    }

    if (block.type === 'paragraph') {
      const t = (block.text || '').trim();
      if (/^(?:💡\s*Tip|Tip|Important\s*Note|Note)\s*:/i.test(t)) {
        current.nodes.push({
          type: 'tip',
          html: sanitizeInlineHtml(block.html),
          text: t
        });
        idx += 1;
        continue;
      }

      if (isLevelBadgeParagraph(block)) {
        idx += 1;
        continue;
      }

      current.nodes.push({
        type: 'block',
        block: {
          ...block,
          html: sanitizeInlineHtml(block.html)
        }
      });
      idx += 1;
      continue;
    }

    if (block.type === 'list') {
      const regularItems: BlogListItem[] = [];
      const extractedTips: GuideNodeTip[] = [];

      for (const item of block.items) {
        const txt = (item.text || '').trim();
        if (/^(?:💡\s*Tip|Tip|Pro\s*Tip)\s*:/i.test(txt)) {
          extractedTips.push({
            type: 'tip',
            html: sanitizeInlineHtml(item.html),
            text: txt
          });
        } else {
          regularItems.push({
            ...item,
            html: sanitizeInlineHtml(item.html)
          });
        }
      }

      if (regularItems.length > 0) {
        current.nodes.push({
          type: 'block',
          block: {
            ...block,
            items: regularItems
          }
        });
      }
      for (const tip of extractedTips) {
        current.nodes.push(tip);
      }
      idx += 1;
      continue;
    }

    current.nodes.push({ type: 'block', block });
    idx += 1;
  }

  flushCurrent();
  return chapters;
}
