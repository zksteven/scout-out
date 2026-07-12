import { NextRequest, NextResponse } from 'next/server';
import { isCronAuthorized } from '@/lib/cron-auth';
import { scrapeMetroEvents, type ScrapeSummary } from '@/lib/firecrawl/client';
import { EVENT_SOURCES } from '@/lib/constants/event-sources';

export const maxDuration = 300;

/**
 * Scrape event sources. Cron-only. With no metroArea, scrapes every metro
 * that has configured sources (Vercel Cron invokes with GET).
 */
async function runScrape(request: NextRequest, metroArea: string | null) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const metros = metroArea ? [metroArea] : Object.keys(EVENT_SOURCES);
  const summaries: ScrapeSummary[] = [];
  const errors: Array<{ metroArea: string; error: string }> = [];

  for (const metro of metros) {
    try {
      summaries.push(await scrapeMetroEvents({ metroArea: metro }));
    } catch (err) {
      errors.push({ metroArea: metro, error: err instanceof Error ? err.message : 'unknown' });
    }
  }

  return NextResponse.json({ summaries, errors });
}

export async function GET(request: NextRequest) {
  return runScrape(request, request.nextUrl.searchParams.get('metroArea'));
}

export async function POST(request: NextRequest) {
  let metroArea: string | null = null;
  try {
    const body = await request.json();
    if (typeof body?.metroArea === 'string') metroArea = body.metroArea;
  } catch {
    // Empty body scrapes all configured metros.
  }
  return runScrape(request, metroArea);
}
