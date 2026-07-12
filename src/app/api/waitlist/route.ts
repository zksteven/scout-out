import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { METRO_AREAS } from '@/lib/constants/categories';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'That email doesn’t look right — mind checking it?' }, { status: 400 });
    }
    const { email, metro, company } = body;

    // Honeypot: real users never fill this hidden field.
    if (company) {
      return NextResponse.json({ success: true });
    }

    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!EMAIL_RE.test(normalizedEmail)) {
      return NextResponse.json({ error: 'That email doesn’t look right — mind checking it?' }, { status: 400 });
    }

    const normalizedMetro =
      typeof metro === 'string' && METRO_AREAS.includes(metro) ? metro : null;

    const supabase = createAdminClient();
    const { error } = await supabase.from('waitlist').insert({
      email: normalizedEmail,
      metro: normalizedMetro,
    });

    if (error) {
      // Unique violation: already on the list. Treat as success.
      if (error.code === '23505') {
        return NextResponse.json({ success: true, alreadyJoined: true });
      }
      return NextResponse.json({ error: 'Something went wrong on our end. Try again in a minute?' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Something went wrong on our end. Try again in a minute?' }, { status: 500 });
  }
}
