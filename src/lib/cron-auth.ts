import { timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';

/**
 * Pipeline endpoints (scrape, curate, send) may only be called by the
 * scheduler or an operator holding CRON_SECRET. Vercel Cron sends
 * `Authorization: Bearer <CRON_SECRET>` automatically when the env var is set.
 */
export function isCronAuthorized(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`, 'utf8');
  const provided = Buffer.from(request.headers.get('authorization') ?? '', 'utf8');
  if (provided.length !== expected.length) return false;
  return timingSafeEqual(provided, expected);
}
