import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: preferences, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (error) {
      return NextResponse.json({ error: 'Preferences not found' }, { status: 404 });
    }

    return NextResponse.json(preferences);
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, location_metro, categories, subcategories, experience_groups, free_text_preferences } = body;

    // Update user profile if name or metro changed
    if (name || location_metro) {
      const updates: Record<string, string> = {};
      if (name) updates.name = name;
      if (location_metro) updates.location_metro = location_metro;

      await supabase.from('users').update(updates).eq('id', user.id);
    }

    // Update preferences
    const { error } = await supabase
      .from('user_preferences')
      .update({
        categories,
        subcategories,
        experience_groups,
        free_text_preferences: free_text_preferences || null,
      })
      .eq('user_id', user.id);

    if (error) {
      return NextResponse.json({ error: 'Failed to update preferences' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
