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
 * Idempotent per week: members already emailed in the past 3 days are
 * skipped, so retries and overlapping runs don't double-send.
 * Optional { dryRun: true } curates without sending.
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

  const activeUsers = users ?? [];
  const userIds = activeUsers.map((u) => u.id);

  // Batch-fetch everything the loop needs: preferences, recent sends
  // (idempotency), issue numbers — instead of 3 queries per member.
  const [{ data: allPreferences }, { data: recentSends }, { data: allSends }] =
    await Promise.all([
      supabase
        .from('user_preferences')
        .select('*')
        .in('user_id', userIds)
        .returns<UserPreferences[]>(),
      supabase
        .from('email_log')
        .select('user_id')
        .in('user_id', userIds)
        .gte('sent_at', new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()),
      supabase.from('email_log').select('user_id').in('user_id', userIds),
    ]);

  const preferencesByUser = new Map((allPreferences ?? []).map((p) => [p.user_id, p]));
  const recentlyEmailed = new Set((recentSends ?? []).map((r) => r.user_id));
  const priorSendCounts = new Map<string, number>();
  for (const row of allSends ?? []) {
    priorSendCounts.set(row.user_id, (priorSendCounts.get(row.user_id) ?? 0) + 1);
  }

  // One events query per metro, not per member.
  const today = new Date().toISOString().split('T')[0];
  const eventsByMetro = new Map<string, Event[]>();
  for (const metro of new Set(activeUsers.map((u) => u.location_metro))) {
    const { data: events } = await supabase
      .from('events')
      .select('*')
      .eq('metro_area', metro)
      .gte('date', today)
      .order('date', { ascending: true })
      .limit(100)
      .returns<Event[]>();
    eventsByMetro.set(metro, events ?? []);
  }

  const results: RunResult[] = [];

  for (const user of activeUsers) {
    try {
      if (!dryRun && recentlyEmailed.has(user.id)) {
        results.push({ userId: user.id, email: user.email, status: 'skipped', detail: 'already emailed this week' });
        continue;
      }

      const preferences = preferencesByUser.get(user.id);
      if (!preferences) {
        results.push({ userId: user.id, email: user.email, status: 'skipped', detail: 'no preferences' });
        continue;
      }

      const curation = await curateEventsForUser(
        user,
        preferences,
        eventsByMetro.get(user.location_metro) ?? []
      );

      if (dryRun) {
        results.push({
          userId: user.id,
          email: user.email,
          status: 'skipped',
          detail: `dry run: ${curation.thisWeekend.length} weekend + ${curation.comingUp.length} coming up`,
        });
        continue;
      }

      const sent = await sendWeeklyEmailToUser(user, curation, {
        supabase,
        issueNumber: (priorSendCounts.get(user.id) ?? 0) + 1,
      });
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
