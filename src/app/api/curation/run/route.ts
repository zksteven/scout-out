import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { curateEventsForUser } from '@/lib/curation/client';
import type { User, UserPreferences, Event } from '@/lib/supabase/types';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (!authUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { userId } = await request.json();
    const targetUserId = userId || authUser.id;

    const { data: profile } = await supabase
      .from('users')
      .select('*')
      .eq('id', targetUserId)
      .single<User>();

    const { data: preferences } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', targetUserId)
      .single<UserPreferences>();

    if (!profile || !preferences) {
      return NextResponse.json({ error: 'User or preferences not found' }, { status: 404 });
    }

    // Fetch available events for the user's metro area
    const { data: events } = await supabase
      .from('events')
      .select('*')
      .eq('metro_area', profile.location_metro)
      .gte('date', new Date().toISOString().split('T')[0])
      .order('date', { ascending: true })
      .limit(100)
      .returns<Event[]>();

    const result = await curateEventsForUser(profile, preferences, events || []);

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Curation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
