import { NextRequest, NextResponse } from 'next/server';
import { scrapeMetroEvents } from '@/lib/firecrawl/client';

export async function POST(request: NextRequest) {
  try {
    const { metroArea } = await request.json();

    if (!metroArea) {
      return NextResponse.json({ error: 'metroArea is required' }, { status: 400 });
    }

    const events = await scrapeMetroEvents({ metroArea });

    return NextResponse.json({ events, count: events.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Scrape failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
