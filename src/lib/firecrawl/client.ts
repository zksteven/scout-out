import { createAdminClient } from '@/lib/supabase/admin';
import { getSourcesForMetro } from '@/lib/constants/event-sources';
import { CATEGORY_KEYS } from '@/lib/constants/categories';
import type { Event } from '@/lib/supabase/types';

export interface ScrapeOptions {
  metroArea: string;
  dateRange?: { start: string; end: string };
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
  source_url?: string;
}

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

  const deadline = Date.now() + 120_000;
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

function normalizeEvent(
  raw: ExtractedEvent,
  metroArea: string,
  sourceUrl: string
): Omit<Event, 'id' | 'created_at'> | null {
  const title = raw.title?.trim();
  const date = raw.date?.trim();
  // Require a parseable upcoming ISO date.
  if (!title || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;

  const category =
    raw.category && CATEGORY_KEYS.includes(raw.category) ? raw.category : 'music';

  return {
    title,
    description: raw.description?.trim() || null,
    date,
    time: raw.time?.trim() || null,
    // '' (not null) so the plain-column dedup index treats venueless events
    // as equal and PostgREST upsert can target it.
    venue: raw.venue?.trim() || '',
    location: raw.location?.trim() || null,
    price: raw.price?.trim() || null,
    category,
    subcategory: null,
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

  for (const sourceUrl of sources) {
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
