import type { Event } from '@/lib/supabase/types';

export interface ScrapeOptions {
  metroArea: string;
  dateRange?: { start: string; end: string };
}

/**
 * Scrape events for a metro area using FireCrawl.
 * This is a stub — implementation will be added when FireCrawl integration is built.
 */
export async function scrapeMetroEvents(
  _options: ScrapeOptions
): Promise<Event[]> {
  // TODO: Implement FireCrawl integration
  // 1. Use FireCrawl API to scrape local event sources
  // 2. Parse and normalize event data
  // 3. Deduplicate against existing events in DB
  // 4. Return structured Event objects
  throw new Error(
    'FireCrawl scraping not yet implemented. Configure FIRECRAWL_API_KEY and implement this service.'
  );
}
