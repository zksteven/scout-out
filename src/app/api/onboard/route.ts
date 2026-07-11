import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, location_metro, categories, subcategories, experience_groups, free_text_preferences } = body;

    if (!name || !email || !location_metro) {
      return NextResponse.json({ error: 'Name, email, and metro area are required' }, { status: 400 });
    }

    if (!categories || categories.length === 0) {
      return NextResponse.json({ error: 'At least one interest category is required' }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Create auth user with a generated password (user will use magic link to sign in)
    const tempPassword = crypto.randomUUID() + '!Aa1';
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password: tempPassword,
      email_confirm: true,
    });

    if (authError) {
      if (authError.message.includes('already')) {
        return NextResponse.json({ error: 'An account with this email already exists. Please log in instead.' }, { status: 409 });
      }
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    const userId = authData.user.id;
    const trialEndsAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

    // Insert user profile
    const { error: userError } = await supabase.from('users').insert({
      id: userId,
      email,
      name,
      location_metro,
      subscription_status: 'free_trial',
      trial_ends_at: trialEndsAt,
    });

    if (userError) {
      return NextResponse.json({ error: 'Failed to create user profile' }, { status: 500 });
    }

    // Insert preferences
    const { error: prefsError } = await supabase.from('user_preferences').insert({
      user_id: userId,
      categories,
      subcategories: subcategories || {},
      experience_groups: experience_groups || [],
      free_text_preferences: free_text_preferences || null,
    });

    if (prefsError) {
      return NextResponse.json({ error: 'Failed to save preferences' }, { status: 500 });
    }

    return NextResponse.json({ success: true, userId });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
