/**
 * Security-hardened JSON-LD serializer & lightweight client analytics dispatcher.
 * Escapes `<` to `\u003c` so embedded schema strings cannot prematurely close `<script>`.
 */
export function safeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export const SITE_ORIGIN = 'https://www.imedita.com';

export function normalizeCanonicalUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    const parsed = new URL(pathOrUrl);
    const cleanPath = parsed.pathname === '/' ? '/' : `${parsed.pathname.replace(/\/+$/, '')}/`;
    return `${SITE_ORIGIN}${cleanPath}`;
  }
  const cleanPath = pathOrUrl === '/' || pathOrUrl === '' ? '/' : `/${pathOrUrl.replace(/^\/+|\/+$/g, '')}/`;
  return `${SITE_ORIGIN}${cleanPath}`;
}

export function upsertMeta(attrName: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  const tags = Array.from(document.querySelectorAll(`meta[${attrName}="${key}"]`)) as HTMLMetaElement[];
  let tag = tags[0] || null;
  tags.slice(1).forEach((dup) => dup.parentNode?.removeChild(dup));
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function upsertCanonical(pathOrUrl: string): string {
  const canonicalUrl = normalizeCanonicalUrl(pathOrUrl);
  if (typeof document !== 'undefined') {
    const links = Array.from(document.querySelectorAll('link[rel="canonical"]')) as HTMLLinkElement[];
    let link = links[0] || null;
    links.slice(1).forEach((dup) => dup.parentNode?.removeChild(dup));
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }
  return canonicalUrl;
}

export function buildBreadcrumbListSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: normalizeCanonicalUrl(item.url)
    }))
  };
}

export type LandingAnalyticsEvent =
  | 'landing_page_view'
  | 'enquiry_form_interact'
  | 'enquiry_form_submit'
  | 'phone_click'
  | 'whatsapp_click'
  | 'course_detail_click'
  | 'cta_click';

export function trackLandingEvent(
  eventName: LandingAnalyticsEvent,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    const win = window as Window & {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
    };
    const eventPayload = {
      event: eventName,
      ...params,
      timestamp: new Date().toISOString()
    };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(eventPayload);
    }
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, params);
    }
    window.dispatchEvent(new CustomEvent('imedita_analytics', { detail: eventPayload }));
  } catch {
    // Non-blocking telemetry
  }
}
