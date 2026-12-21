import { useSyncExternalStore } from 'react';
import Papa from 'papaparse';

export const DEFAULT_BATCH_FEED_URL =
  'https://docs.google.com/spreadsheets/d/1j-6u2v8l5tpajX6e1KUG_StrWpQsmrl6mjn8ArWnCSQ/gviz/tq?tqx=out:csv&sheet=Website_Export';

export const BATCH_FEED_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export const VALID_COURSE_SLUGS = new Set<string>([
  'ccna-training',
  'ansible-for-network-engineers',
  'aws-advanced-networking-specialty',
  'aws-solution-architect-associate-training',
  'cisco-ise-training',
  'vpn-training',
  'ccie-training',
  'ccie-security-training',
  'checkpoint-firewall-training',
  'ccnp-security-training',
  'ccnp-training',
  'cisco-devnet-associate-training',
  'sd-wan-training',
  'cisco-sda-training',
  'job-guaranteed-training-for-cyber-security-engineers',
  'ethical-hacking-training',
  'f5-training',
  'fortinet-firewall-training',
  'job-guaranteed-training-for-network-engineers',
  'ccna-automation-training',
  'multi-vendor-training',
  'palo-alto-firewall-training',
  'ansible-network-automation-training'
]);

export type HomepageCategoryTab = 'all' | 'enterprise' | 'security' | 'cloud';

export interface LiveBatchRecord {
  batchId: string;
  courseSlug: string;
  courseName: string;
  batchTitle: string;
  startDateIso: string;
  startDateLabel: string;
  startTimeStart: string;
  startTimeEnd: string;
  timeZone: string;
  timing: string;
  days: string;
  deliveryMode: string;
  labEnvironment: string;
  duration: string;
  trainerName: string;
  lifecycleStatus: string;
  availabilityStatus: string;
  isFullOrSoldOut: boolean;
  visibility: string;
  showOnHomepage: boolean;
  homepageCategoryTab: Exclude<HomepageCategoryTab, 'all'> | 'other';
  enquiryUrl: string;
  registrationUrl: string;
  seatInformation: string;
  displayOrder: number;
}

export type BatchFeedLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface BatchFeedSnapshot {
  status: BatchFeedLoadStatus;
  batches: LiveBatchRecord[];
  lastUpdatedIso: string | null;
  lastUpdatedTimestamp: number | null;
  errorMessage: string | null;
  feedUrl: string;
}

type RawCsvRow = Record<string, string | undefined>;

// Exact workbook Validation_Lists & Batch_Master!AP2 allowlists
const ALLOWED_VISIBILITY = new Set(['public', 'homepage_only', 'course_only']);

const ALLOWED_LIFECYCLE = new Set(['upcoming']);

const ALLOWED_AVAILABILITY = new Set([
  'admissions open',
  'seats available',
  'filling fast',
  'few seats left',
  'sold out',
  'full'
]);

const FULL_OR_SOLD_OUT_RE = /\b(full|sold[\s_-]*out)\b/i;

const MONTH_ABBR_TO_NUM: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12
};

export function getConfiguredBatchFeedUrl(): string {
  try {
    const envUrl =
      typeof import.meta !== 'undefined' && import.meta.env
        ? String(import.meta.env.VITE_BATCH_FEED_URL || '').trim()
        : '';
    return envUrl || DEFAULT_BATCH_FEED_URL;
  } catch {
    return DEFAULT_BATCH_FEED_URL;
  }
}

export function getTodayIsoInIST(referenceDate: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(referenceDate);
  } catch {
    return referenceDate.toISOString().slice(0, 10);
  }
}

function buildValidatedIso(y: number, m: number, d: number): string {
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return '';
  if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return '';
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return '';
  }
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function isValidIsoCalendarDate(value: string): boolean {
  const trimmed = value.trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!m) return false;
  return buildValidatedIso(Number(m[1]), Number(m[2]), Number(m[3])) !== '';
}

/**
 * Supports canonical ISO dates (`2027-02-15`) and workbook-formatted
 * `dd-mmm-yyyy` dates (`15-Feb-2027`, per Batch_Master column E number_format).
 */
export function normalizeCalendarDateToIso(rawDate: string | undefined): string {
  const trimmed = (rawDate || '').trim();
  if (!trimmed) return '';

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return buildValidatedIso(Number(isoMatch[1]), Number(isoMatch[2]), Number(isoMatch[3]));
  }

  const dmyTextMatch = /^(\d{1,2})[-\s]([A-Za-z]{3,9})[-\s](\d{4})$/.exec(trimmed);
  if (dmyTextMatch) {
    const day = Number(dmyTextMatch[1]);
    const month = MONTH_ABBR_TO_NUM[dmyTextMatch[2].toLowerCase()];
    const year = Number(dmyTextMatch[3]);
    if (!month) return '';
    return buildValidatedIso(year, month, day);
  }

  return '';
}

export function formatIsoDateLabel(isoDate: string): string {
  if (!isValidIsoCalendarDate(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(dt);
}

export function normalizeCourseSlug(rawSlug: string | undefined): string {
  if (!rawSlug) return '';
  let slug = rawSlug.trim().toLowerCase();
  if (!slug) return '';
  slug = slug.replace(/^https?:\/\/[^/]+/i, '');
  slug = slug.replace(/^\/+/, '').replace(/\/+$/, '');
  slug = slug.replace(/^courses\//i, '');
  return slug;
}

export function sanitizePublicUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function parseBooleanFlag(value: string | undefined): boolean {
  const norm = (value || '').trim().toLowerCase();
  return norm === 'true' || norm === '1' || norm === 'yes';
}

function normalizeHomepageTab(
  rawTab: string | undefined
): Exclude<HomepageCategoryTab, 'all'> | 'other' {
  const norm = (rawTab || '').trim().toLowerCase();
  if (norm === 'enterprise') return 'enterprise';
  if (norm === 'security') return 'security';
  if (norm === 'cloud') return 'cloud';
  return 'other';
}

function formatSingleTime(rawTime: string): string {
  const trimmed = rawTime.trim();
  if (!trimmed) return '';
  if (/\b(am|pm)\b/i.test(trimmed)) {
    return trimmed.replace(/:00(\s*(?:am|pm))/i, '$1').toUpperCase();
  }
  const m24 = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!m24) return trimmed;
  const hour24 = Number(m24[1]);
  const minute = Number(m24[2]);
  if (hour24 < 0 || hour24 > 23 || minute < 0 || minute > 59) return trimmed;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`;
}

function formatTimeZoneBadge(rawTz: string): string {
  const trimmed = rawTz.trim();
  if (!trimmed) return '';
  if (trimmed.toLowerCase() === 'asia/kolkata') return 'IST';
  return trimmed;
}

function buildTimingDisplay(start: string, end: string, tz: string): string {
  const s = formatSingleTime(start);
  const e = formatSingleTime(end);
  const zone = formatTimeZoneBadge(tz);
  if (!s && !e) return '';
  const windowText = s && e ? `${s} – ${e}` : s || e;
  return zone ? `${windowText} (${zone})` : windowText;
}

export function parseAndFilterBatchesCsv(
  csvText: string,
  todayIso: string = getTodayIsoInIST()
): LiveBatchRecord[] {
  const trimmedBody = (csvText || '').trim();
  if (!trimmedBody) {
    throw new Error('Batch feed returned an empty response.');
  }
  if (/^<!doctype\s+html|^<html\b/i.test(trimmedBody)) {
    throw new Error('Batch feed URL returned an HTML document instead of CSV data.');
  }

  const parsed = Papa.parse<RawCsvRow>(trimmedBody, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.trim()
  });

  const headers = (parsed.meta?.fields || []).map((h) => h.trim().toLowerCase());
  const hasRequiredSchema =
    headers.includes('batch_id') &&
    headers.includes('course_slug') &&
    (headers.includes('course_name') || headers.includes('batch_title'));

  if (!hasRequiredSchema) {
    throw new Error(
      'Batch CSV feed is missing required Website_Export headers (expected batch_id and course_slug).'
    );
  }

  if (parsed.errors && parsed.errors.length > 0 && parsed.data.length === 0) {
    throw new Error(`CSV parse error: ${parsed.errors[0].message}`);
  }

  const validRecords: LiveBatchRecord[] = [];
  const seenIds = new Set<string>();

  for (let idx = 0; idx < parsed.data.length; idx++) {
    const row = parsed.data[idx];

    const batchId = (row.batch_id || '').trim();
    const slug = normalizeCourseSlug(row.course_slug);
    const courseName = (row.course_name || '').trim();
    const batchTitle = (row.batch_title || '').trim();

    if (!batchId || !slug || !VALID_COURSE_SLUGS.has(slug) || (!courseName && !batchTitle)) {
      continue;
    }

    const visibility = (row.visibility || '').trim();
    if (!ALLOWED_VISIBILITY.has(visibility.toLowerCase())) continue;

    const lifecycleStatus = (row.lifecycle_status || '').trim();
    if (!ALLOWED_LIFECYCLE.has(lifecycleStatus.toLowerCase())) continue;

    const availabilityStatus = (row.availability_status || '').trim();
    if (!ALLOWED_AVAILABILITY.has(availabilityStatus.toLowerCase())) continue;

    const startDateIso = normalizeCalendarDateToIso(row.start_date);
    if (!startDateIso || startDateIso < todayIso) continue;

    if (seenIds.has(batchId)) continue;
    seenIds.add(batchId);

    const startTimeStart = (row.start_time_start || '').trim();
    const startTimeEnd = (row.start_time_end || '').trim();
    const timeZone = (row.time_zone || '').trim();
    const seatInformation = (row.seat_information || '').trim();
    const rawOrderStr = (row.display_order || '').trim();
    const rawOrder = rawOrderStr ? Number(rawOrderStr) : Number.NaN;
    const displayOrder = Number.isFinite(rawOrder) && rawOrder > 0 ? Math.trunc(rawOrder) : 9999;

    const startDateLabel = (row.start_date_label || '').trim() || formatIsoDateLabel(startDateIso);
    const timing = buildTimingDisplay(startTimeStart, startTimeEnd, timeZone);
    const isFullOrSoldOut =
      FULL_OR_SOLD_OUT_RE.test(availabilityStatus) || FULL_OR_SOLD_OUT_RE.test(seatInformation);

    validRecords.push({
      batchId,
      courseSlug: slug,
      courseName: courseName || batchTitle,
      batchTitle: batchTitle || courseName,
      startDateIso,
      startDateLabel,
      startTimeStart,
      startTimeEnd,
      timeZone,
      timing,
      days: (row.days || '').trim(),
      deliveryMode: (row.delivery_mode || '').trim(),
      labEnvironment: (row.lab_environment || '').trim(),
      duration: (row.duration || '').trim(),
      trainerName: (row.trainer_name || '').trim(),
      lifecycleStatus,
      availabilityStatus,
      isFullOrSoldOut,
      visibility,
      showOnHomepage: parseBooleanFlag(row.show_on_homepage),
      homepageCategoryTab: normalizeHomepageTab(row.homepage_category_tab),
      enquiryUrl: sanitizePublicUrl(row.enquiry_url),
      registrationUrl: sanitizePublicUrl(row.registration_url),
      seatInformation,
      displayOrder
    });
  }

  // Matches Website_Export formula: SORT(FILTER(...), 23 [display_order], TRUE, 5 [start_date], TRUE)
  validRecords.sort((a, b) => {
    if (a.displayOrder !== b.displayOrder) {
      return a.displayOrder - b.displayOrder;
    }
    if (a.startDateIso !== b.startDateIso) {
      return a.startDateIso.localeCompare(b.startDateIso);
    }
    return a.batchId.localeCompare(b.batchId);
  });

  return validRecords;
}

export function filterHomepageBatches(
  batches: LiveBatchRecord[],
  categoryTab: HomepageCategoryTab = 'all'
): LiveBatchRecord[] {
  return batches.filter((b) => {
    if (!b.showOnHomepage) return false;
    const vis = b.visibility.toLowerCase();
    if (vis !== 'public' && vis !== 'homepage_only') return false;
    if (categoryTab !== 'all' && b.homepageCategoryTab !== categoryTab) return false;
    return true;
  });
}

export function filterBatchesByCourseSlug(
  batches: LiveBatchRecord[],
  courseSlug: string | undefined
): LiveBatchRecord[] {
  const target = normalizeCourseSlug(courseSlug);
  if (!target || !VALID_COURSE_SLUGS.has(target)) return [];
  return batches.filter((b) => {
    if (b.courseSlug !== target) return false;
    const vis = b.visibility.toLowerCase();
    return vis === 'public' || vis === 'course_only';
  });
}

// =============================================================================
// Central Client Store (Deduped Fetch + 5-Minute Polling)
// =============================================================================

let currentSnapshot: BatchFeedSnapshot = {
  status: 'idle',
  batches: [],
  lastUpdatedIso: null,
  lastUpdatedTimestamp: null,
  errorMessage: null,
  feedUrl: getConfiguredBatchFeedUrl()
};

const listeners = new Set<(snapshot: BatchFeedSnapshot) => void>();
let inFlightRequest: Promise<BatchFeedSnapshot> | null = null;
let refreshTimerId: number | null = null;
let visibilityListenerAttached = false;

function emitSnapshot(next: BatchFeedSnapshot) {
  currentSnapshot = next;
  listeners.forEach((listener) => listener(currentSnapshot));
}

export async function fetchBatchFeed(options: { force?: boolean } = {}): Promise<BatchFeedSnapshot> {
  if (typeof window === 'undefined') {
    return currentSnapshot;
  }

  const now = Date.now();
  if (
    !options.force &&
    currentSnapshot.status === 'ready' &&
    currentSnapshot.lastUpdatedTimestamp !== null &&
    now - currentSnapshot.lastUpdatedTimestamp < BATCH_FEED_REFRESH_INTERVAL_MS
  ) {
    return currentSnapshot;
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  const feedUrl = getConfiguredBatchFeedUrl();
  if (!feedUrl) {
    emitSnapshot({
      status: 'error',
      batches: [],
      lastUpdatedIso: null,
      lastUpdatedTimestamp: null,
      errorMessage: 'Live batch feed URL (VITE_BATCH_FEED_URL) is not configured.',
      feedUrl: ''
    });
    return currentSnapshot;
  }

  if (currentSnapshot.status === 'idle' || options.force) {
    emitSnapshot({
      ...currentSnapshot,
      status: currentSnapshot.batches.length > 0 ? currentSnapshot.status : 'loading',
      errorMessage: null,
      feedUrl
    });
  }

  inFlightRequest = (async () => {
    try {
      const response = await fetch(feedUrl, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store'
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while loading live batch schedule.`);
      }

      const csvText = await response.text();
      const parsedBatches = parseAndFilterBatchesCsv(csvText);
      const ts = Date.now();

      emitSnapshot({
        status: 'ready',
        batches: parsedBatches,
        lastUpdatedIso: new Date(ts).toISOString(),
        lastUpdatedTimestamp: ts,
        errorMessage: null,
        feedUrl
      });
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach live batch schedule feed.';
      emitSnapshot({
        status: 'error',
        batches: [],
        lastUpdatedIso: currentSnapshot.lastUpdatedIso,
        lastUpdatedTimestamp: currentSnapshot.lastUpdatedTimestamp,
        errorMessage: message,
        feedUrl
      });
    } finally {
      inFlightRequest = null;
    }

    return currentSnapshot;
  })();

  return inFlightRequest;
}

function handleVisibilityChange() {
  if (typeof document === 'undefined' || document.visibilityState !== 'visible') return;
  const ts = currentSnapshot.lastUpdatedTimestamp;
  if (ts === null || Date.now() - ts >= BATCH_FEED_REFRESH_INTERVAL_MS) {
    void fetchBatchFeed({ force: true });
  }
}

function ensurePollingActive() {
  if (typeof window === 'undefined') return;
  if (refreshTimerId === null) {
    refreshTimerId = window.setInterval(() => {
      void fetchBatchFeed({ force: true });
    }, BATCH_FEED_REFRESH_INTERVAL_MS);
  }
  if (!visibilityListenerAttached && typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibilityChange);
    visibilityListenerAttached = true;
  }
}

function stopPollingIfIdle() {
  if (listeners.size > 0 || typeof window === 'undefined') return;
  if (refreshTimerId !== null) {
    window.clearInterval(refreshTimerId);
    refreshTimerId = null;
  }
  if (visibilityListenerAttached && typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    visibilityListenerAttached = false;
  }
}

export function subscribeBatchFeed(
  listener: (snapshot: BatchFeedSnapshot) => void
): () => void {
  listeners.add(listener);
  ensurePollingActive();
  if (currentSnapshot.status === 'idle') {
    void fetchBatchFeed();
  }
  return () => {
    listeners.delete(listener);
    stopPollingIfIdle();
  };
}

function subscribeBatchFeedStore(onStoreChange: () => void): () => void {
  return subscribeBatchFeed(() => {
    onStoreChange();
  });
}

function getBatchFeedSnapshot(): BatchFeedSnapshot {
  return currentSnapshot;
}

const SERVER_SNAPSHOT: BatchFeedSnapshot = {
  status: 'loading',
  batches: [],
  lastUpdatedIso: null,
  lastUpdatedTimestamp: null,
  errorMessage: null,
  feedUrl: DEFAULT_BATCH_FEED_URL
};

function getServerBatchFeedSnapshot(): BatchFeedSnapshot {
  return SERVER_SNAPSHOT;
}

export function useBatchFeed() {
  const snapshot = useSyncExternalStore(
    subscribeBatchFeedStore,
    getBatchFeedSnapshot,
    getServerBatchFeedSnapshot
  );

  return {
    ...snapshot,
    refresh: () => fetchBatchFeed({ force: true })
  };
}
