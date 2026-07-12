/**
 * Event-listing pages the scraper reads, per metro. Only metros with sources
 * are scrapeable — the launch territory is Minneapolis.
 */
export const EVENT_SOURCES: Record<string, string[]> = {
  'Minneapolis, MN': [
    'https://first-avenue.com/shows/',
    'https://www.thecurrent.org/events',
    'https://www.minneapolisparks.org/activities-events/events/',
    'https://www.mplsdowntown.com/events/',
    'https://icehousempls.com/events',
  ],
};

export function getSourcesForMetro(metroArea: string): string[] {
  return EVENT_SOURCES[metroArea] ?? [];
}
