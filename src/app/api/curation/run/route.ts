import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isCronAuthorized } from '@/lib/cron-auth';
import { curateEventsForUser } from '@/lib/curation/client';
import { sendWeeklyEmailToUser } from '@/lib/email/send-weekly';
import type { User, UserPreferences, Event } from '@/lib/supabase/types';

export const maxDuration = 300;

interface RunResult {
  userId: string;
  email: string;
  status: 'sent' | 'skipped' | 'error';
  detail?: string;
}

/**
 * Weekly batch: curate and send Field Notes for every active member.
 * Cron-only (Vercel Cron invokes with GET; POST supported for operators).
 * Optional body/query: { dryRun: true } curates without sending.
 */
async function runBatch(request: NextRequest, dryRun: boolean) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();

  const { data: users, error: usersError } = await supabase
    .from('users')
    .select('*')
    .in('subscription_status', ['free_trial', 'active', 'past_due'])
    .is('unsubscribed_at', null)
    .returns<User[]>();

  if (usersError) {
    return NextResponse.json({ error: usersError.message }, { status: 500 });
  }

  const today = new Date().toISOString().split('T')[0];
  const results: RunResult[] = [];

  for (const user of users ?? []) {
    try {
      const { data: preferences } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', user.id)
        .single<UserPreferences>();

      if (!preferences) {
        results.push({ userId: user.id, email: user.email, status: 'skipped', detail: 'no preferences' });
        continue;
      }

      const { data: events } = await supabase
        .from('events')
        .select('*')
        .eq('metro_area', user.location_metro)
        .gte('date', today)
        .order('date', { ascending: true })
        .limit(100)
        .returns<Event[]>();

      const curation = await curateEventsForUser(user, preferences, events ?? []);

      if (dryRun) {
        results.push({
          userId: user.id,
          email: user.email,
          status: 'skipped',
          detail: `dry run: ${curation.thisWeekend.length} weekend + ${curation.comingUp.length} coming up`,
        });
        continue;
      }

      const sent = await sendWeeklyEmailToUser(user, curation);
      results.push({
        userId: user.id,
        email: user.email,
        status: sent ? 'sent' : 'skipped',
        detail: sent ? sent.subject : 'no picks or unsubscribed',
      });
    } catch (err) {
      // One member's failure must not stop the batch.
      results.push({
        userId: user.id,
        email: user.email,
        status: 'error',
        detail: err instanceof Error ? err.message : 'unknown error',
      });
    }
  }

  const sent = results.filter((r) => r.status === 'sent').length;
  const errors = results.filter((r) => r.status === 'error').length;
  return NextResponse.json({ processed: results.length, sent, errors, results });
}

export async function GET(request: NextRequest) {
  const dryRun = request.nextUrl.searchParams.get('dryRun') === 'true';
  return runBatch(request, dryRun);
}

export async function POST(request: NextRequest) {
  let dryRun = false;
  try {
    const body = await request.json();
    dryRun = body?.dryRun === true;
  } catch {
    // Empty body is fine.
  }
  return runBatch(request, dryRun);
}
