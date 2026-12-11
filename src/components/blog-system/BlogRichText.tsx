import React from 'react';
import { useNavigate } from 'react-router-dom';

function normalizeImeditaHref(href: string): { isInternal: boolean; targetHref: string } {
  const trimmed = (href || '').trim();
  if (!trimmed) return { isInternal: false, targetHref: '#' };

  if (trimmed.startsWith('/')) {
    return { isInternal: true, targetHref: trimmed };
  }

  const m = trimmed.match(/^https?:\/\/(?:www\.)?imedita\.com(\/[^#?]*(?:\?[^#]*)?(?:#.*)?)?$/i);
  if (m) {
    const pathPart = m[1] || '/';
    // Keep non-SPA WordPress file uploads external unless hosted inside React routes
    if (/\/wp-content\//i.test(pathPart)) {
      return { isInternal: false, targetHref: trimmed };
    }
    if (
      /^\/($|courses\/|course-category\/|blog\/|vouchers?\/|about-us|contact|success-stories|trainers)/i.test(pathPart)
    ) {
      return { isInternal: true, targetHref: pathPart };
    }
  }

  return { isInternal: false, targetHref: trimmed };
}

/**
 * Normalizes sanitized inline HTML anchors:
 * - Converts supported imedita.com React route URLs to relative paths handled cleanly via React Router
 * - Adds target="_blank" + rel="noopener noreferrer" to external URLs
 */
function transformInlineHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  return rawHtml.replace(/<a\s+href="([^"]*)"([^>]*)>/gi, (_full, href: string, rest: string) => {
    const { isInternal, targetHref } = normalizeImeditaHref(href);
    const safeHref = targetHref.replace(/"/g, '&quot;');
    if (isInternal) {
      return `<a href="${safeHref}" data-spa-link="true"${rest}>`;
    }
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer"${rest}>`;
  });
}

interface BlogRichTextProps {
  html: string;
  as?: 'p' | 'span' | 'div' | 'h2' | 'h3' | 'h4' | 'blockquote';
  id?: string;
  className?: string;
  'data-dimmed'?: 'true' | 'false';
}

export function BlogRichText({
  html,
  as: Tag = 'span',
  id,
  className,
  'data-dimmed': dataDimmed
}: BlogRichTextProps) {
  const navigate = useNavigate();
  const processed = React.useMemo(() => transformInlineHtml(html), [html]);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest('a[data-spa-link="true"]') as HTMLAnchorElement | null;
    if (anchor && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      const dest = anchor.getAttribute('href');
      if (dest && dest.startsWith('/')) {
        e.preventDefault();
        navigate(dest);
      }
    }
  };

  return (
    <Tag
      id={id}
      className={className}
      data-dimmed={dataDimmed}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: processed }}
    />
  );
}
