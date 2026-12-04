/**
 * Security-hardened JSON-LD serializer & lightweight client analytics dispatcher.
 * Escapes `<` to `\u003c` so embedded schema strings cannot prematurely close `<script>`.
 */
export function safeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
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
