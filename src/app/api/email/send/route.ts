import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { sendEmail } from '@/lib/mailgun/client';
import { renderWeeklyEmail } from '@/lib/mailgun/template';
import type { User, Event } from '@/lib/supabase/types';

export async function POST(request: NextRequest) {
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

    // Fetch events
    const { data: thisWeekendEvents } = await supabase
      .from('events')
      .select('*')
      .in('id', thisWeekendEventIds || [])
      .returns<Event[]>();

    const { data: comingUpEvents } = await supabase
      .from('events')
      .select('*')
      .in('id', comingUpEventIds || [])
      .returns<Event[]>();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const { subject, html } = renderWeeklyEmail({
      user,
      thisWeekendEvents: thisWeekendEvents || [],
      comingUpEvents: comingUpEvents || [],
      unsubscribeUrl: `${appUrl}/settings`,
    });

    await sendEmail({ to: user.email, subject, html });

    // Log the email
    const allEventIds = [
      ...(thisWeekendEventIds || []),
      ...(comingUpEventIds || []),
    ];

    await supabase.from('email_log').insert({
      user_id: userId,
      subject_line: subject,
      events_included: allEventIds,
    });

    return NextResponse.json({ success: true, subject });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to send email';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
