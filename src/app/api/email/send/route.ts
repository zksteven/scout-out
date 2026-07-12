import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isCronAuthorized } from '@/lib/cron-auth';
import { sendWeeklyEmailToUser } from '@/lib/email/send-weekly';
import type { User, Event } from '@/lib/supabase/types';
import type { CuratedEvent } from '@/lib/curation/client';

/**
 * Operator endpoint: send a specific set of events to a specific member
 * (e.g. a hand-curated test send). Requires CRON_SECRET.
 */
export async function POST(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { userId, thisWeekendEventIds, comingUpEventIds } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single<User>();

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const fetchEvents = async (ids: string[]): Promise<CuratedEvent[]> => {
      if (!ids.length) return [];
      const { data } = await supabase
        .from('events')
        .select('*')
        .in('id', ids)
        .returns<Event[]>();
      return (data ?? []).map((event) => ({ ...event, matchReason: '' }));
    };

    const [thisWeekend, comingUp] = await Promise.all([
      fetchEvents(thisWeekendEventIds || []),
      fetchEvents(comingUpEventIds || []),
    ]);

    const sent = await sendWeeklyEmailToUser(user, { thisWeekend, comingUp }, { supabase });

    if (!sent) {
      return NextResponse.json({ success: false, skipped: 'no picks or user unsubscribed' });
    }

    return NextResponse.json({ success: true, subject: sent.subject });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to send email';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
