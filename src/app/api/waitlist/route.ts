import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { CATEGORIES, CATEGORY_KEYS, METRO_AREAS } from '@/lib/constants/categories';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizeCategories(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((c): c is string => typeof c === 'string' && CATEGORY_KEYS.includes(c));
}

function normalizeSubcategories(
  value: unknown,
  categories: string[]
): Record<string, string[]> {
  if (!value || typeof value !== 'object') return {};
  const result: Record<string, string[]> = {};
  for (const key of categories) {
    const subs = (value as Record<string, unknown>)[key];
    if (!Array.isArray(subs)) continue;
    const known = CATEGORIES[key]?.subcategories ?? [];
    const filtered = subs.filter((s): s is string => typeof s === 'string' && known.includes(s));
    if (filtered.length) result[key] = filtered;
  }
  return result;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'That email doesn’t look right — mind checking it?' }, { status: 400 });
    }
    const { email, metro, company, categories, subcategories } = body;

    // Honeypot: real users never fill this hidden field.
    if (company) {
      return NextResponse.json({ success: true });
    }

    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!EMAIL_RE.test(normalizedEmail)) {
      return NextResponse.json({ error: 'That email doesn’t look right — mind checking it?' }, { status: 400 });
    }

    const normalizedCategories = normalizeCategories(categories);
    if (normalizedCategories.length === 0) {
      return NextResponse.json({ error: 'Pick at least one thing you’re into.' }, { status: 400 });
    }
    const normalizedSubcategories = normalizeSubcategories(subcategories, normalizedCategories);

    const normalizedMetro =
      typeof metro === 'string' && METRO_AREAS.includes(metro) ? metro : null;

    const supabase = createAdminClient();
    const { error } = await supabase.from('waitlist').insert({
      email: normalizedEmail,
      metro: normalizedMetro,
      categories: normalizedCategories,
      subcategories: normalizedSubcategories,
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
