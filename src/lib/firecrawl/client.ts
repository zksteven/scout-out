import { createAdminClient } from '@/lib/supabase/admin';
import { getSourcesForMetro } from '@/lib/constants/event-sources';
import { CATEGORIES, CATEGORY_KEYS } from '@/lib/constants/categories';
import type { Event } from '@/lib/supabase/types';

export interface ScrapeOptions {
  metroArea: string;
}

export interface ScrapeSummary {
  metroArea: string;
  sourcesScraped: number;
  sourcesFailed: number;
  eventsFound: number;
  eventsUpserted: number;
}

interface ExtractedEvent {
  title: string;
  description?: string;
  date: string;
  time?: string;
  venue?: string;
  location?: string;
  price?: string;
  category?: string;
  subcategory?: string;
  source_url?: string;
}

const ALL_SUBCATEGORIES = Object.values(CATEGORIES).flatMap((c) => c.subcategories);

const FIRECRAWL_API = 'https://api.firecrawl.dev/v2';

const EVENT_EXTRACTION_SCHEMA = {
  type: 'object',
  properties: {
    events: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          date: { type: 'string', description: 'ISO date YYYY-MM-DD' },
          time: { type: 'string', description: 'Start time, e.g. "8:00 PM"' },
          venue: { type: 'string' },
          location: { type: 'string', description: 'Neighborhood or address' },
          price: { type: 'string', description: 'e.g. "$15", "Free", "$10-$25"' },
          category: {
            type: 'string',
            description: `One of: ${CATEGORY_KEYS.join(', ')}`,
          },
          subcategory: {
            type: 'string',
            description: `Optional, one of: ${ALL_SUBCATEGORIES.join(', ')}`,
          },
          source_url: { type: 'string', description: 'Direct link to the event page' },
        },
        required: ['title', 'date'],
      },
    },
  },
  required: ['events'],
} as const;

function requireApiKey(): string {
  const key = process.env.FIRECRAWL_API_KEY;
  if (!key) {
    throw new Error(
      'FIRECRAWL_API_KEY is not configured — scraping is unavailable until it is set.'
    );
  }
  return key;
}

/**
 * Extract structured events from one listing page via the Firecrawl extract API.
 */
async function extractEventsFromSource(
  apiKey: string,
  sourceUrl: string
): Promise<ExtractedEvent[]> {
  const startRes = await fetch(`${FIRECRAWL_API}/extract`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      urls: [sourceUrl],
      prompt:
        'Extract every distinct upcoming public event listed on this page. ' +
        'Skip past events, navigation items, and ads. Dates must be ISO YYYY-MM-DD; ' +
        'if a listing spans multiple dates, use the first upcoming date.',
      schema: EVENT_EXTRACTION_SCHEMA,
    }),
  });

  if (!startRes.ok) {
    throw new Error(`Firecrawl extract failed for ${sourceUrl}: HTTP ${startRes.status}`);
  }

  const start = await startRes.json();

  // Synchronous responses include data directly; async ones return a job id to poll.
  if (start.data?.events) {
    return start.data.events as ExtractedEvent[];
  }
  if (!start.id) {
    return [];
  }

  // Per-source cap: 5 sources must fit the overall 240s run budget.
  const deadline = Date.now() + 45_000;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 3000));
    const pollRes = await fetch(`${FIRECRAWL_API}/extract/${start.id}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!pollRes.ok) {
      throw new Error(`Firecrawl poll failed for ${sourceUrl}: HTTP ${pollRes.status}`);
    }
    const poll = await pollRes.json();
    if (poll.status === 'completed') {
      return (poll.data?.events as ExtractedEvent[]) ?? [];
    }
    if (poll.status === 'failed' || poll.status === 'cancelled') {
      throw new Error(`Firecrawl extract ${poll.status} for ${sourceUrl}`);
    }
  }
  throw new Error(`Firecrawl extract timed out for ${sourceUrl}`);
}

/**
 * Model-supplied time strings vary ("8:00 PM", "Doors 8pm", "7-10pm").
 * The events.time column is a Postgres `time`, and one uncastable value
 * aborts the whole multi-row upsert — so parse strictly or store null.
 */
function normalizeTime(raw: string | undefined): string | null {
  if (!raw) return null;
  const match = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const meridiem = match[3]?.toLowerCase();
  if (hours > 23 || minutes > 59) return null;
  if (meridiem === 'pm' && hours < 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function isRealDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

function normalizeEvent(
  raw: ExtractedEvent,
  metroArea: string,
  sourceUrl: string
): Omit<Event, 'id' | 'created_at'> | null {
  const title = raw.title?.trim();
  const date = raw.date?.trim();
  // Require a real, castable ISO date (rejects e.g. 2026-02-30).
  if (!title || !date || !isRealDate(date)) return null;

  const category =
    raw.category && CATEGORY_KEYS.includes(raw.category) ? raw.category : 'music';
  const subcategory =
    raw.subcategory && ALL_SUBCATEGORIES.includes(raw.subcategory.trim())
      ? raw.subcategory.trim()
      : null;

  return {
    title,
    description: raw.description?.trim() || null,
    date,
    time: normalizeTime(raw.time),
    // '' (not null) so the plain-column dedup index treats venueless events
    // as equal and PostgREST upsert can target it.
    venue: raw.venue?.trim() || '',
    location: raw.location?.trim() || null,
    price: raw.price?.trim() || null,
    category,
    subcategory,
    source_url: raw.source_url?.trim() || sourceUrl,
    metro_area: metroArea,
    scraped_at: new Date().toISOString(),
  };
}

/**
 * Scrape all configured sources for a metro and upsert results into the
 * events table (deduped on metro/title/date/venue by idx_events_dedup).
 */
export async function scrapeMetroEvents(options: ScrapeOptions): Promise<ScrapeSummary> {
  const apiKey = requireApiKey();
  const { metroArea } = options;
  const sources = getSourcesForMetro(metroArea);

  const summary: ScrapeSummary = {
    metroArea,
    sourcesScraped: 0,
    sourcesFailed: 0,
    eventsFound: 0,
    eventsUpserted: 0,
  };

  if (sources.length === 0) return summary;

  const supabase = createAdminClient();
  const today = new Date().toISOString().split('T')[0];
  // Stay inside the route's maxDuration (300s): leave headroom for upserts
  // and count sources we never reached as failed rather than dying mid-run.
  const runDeadline = Date.now() + 240_000;

  for (const sourceUrl of sources) {
    if (Date.now() > runDeadline) {
      console.error(`[scrape] run budget exhausted before ${sourceUrl}`);
      summary.sourcesFailed += 1;
      continue;
    }
    let extracted: ExtractedEvent[];
    try {
      extracted = await extractEventsFromSource(apiKey, sourceUrl);
      summary.sourcesScraped += 1;
    } catch (err) {
      // One bad source must not sink the whole scrape run.
      console.error(`[scrape] ${sourceUrl}:`, err instanceof Error ? err.message : err);
      summary.sourcesFailed += 1;
      continue;
    }

    const rows = extracted
      .map((raw) => normalizeEvent(raw, metroArea, sourceUrl))
      .filter((row): row is NonNullable<typeof row> => row !== null && row.date >= today);

    summary.eventsFound += rows.length;
    if (rows.length === 0) continue;

    const { error, count } = await supabase
      .from('events')
      .upsert(rows, {
        onConflict: 'metro_area,title,date,venue',
        ignoreDuplicates: true,
        count: 'exact',
      });

    if (error) {
      console.error(`[scrape] upsert failed for ${sourceUrl}: ${error.message}`);
    } else {
      summary.eventsUpserted += count ?? rows.length;
    }
  }

  return summary;
}
