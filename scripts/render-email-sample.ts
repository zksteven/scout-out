/**
 * Render a sample Field Notes email to docs/email-sample.html so reviewers
 * can see the real template output without Mailgun configured.
 * Run: npx tsx scripts/render-email-sample.ts
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { renderWeeklyEmail } from '../src/lib/mailgun/template';
import type { User } from '../src/lib/supabase/types';
import type { CuratedEvent } from '../src/lib/curation/client';

const user: User = {
  id: '00000000-0000-0000-0000-000000000000',
  email: 'sarah@example.com',
  name: 'Sarah Example',
  location_metro: 'Minneapolis, MN',
  subscription_status: 'free_trial',
  stripe_customer_id: null,
  trial_ends_at: null,
  unsubscribed_at: null,
  created_at: new Date().toISOString(),
};

const base = {
  id: '',
  description: null,
  subcategory: null,
  location: null,
  scraped_at: null,
  created_at: '',
  metro_area: 'Minneapolis, MN',
  score: 90,
};

const thisWeekendEvents: CuratedEvent[] = [
  {
    ...base,
    id: '1',
    title: 'Eliza McLaughlin Quartet',
    date: '2026-07-17',
    time: '8:00 PM',
    venue: 'Icehouse',
    category: 'music',
    price: '$15',
    source_url: 'https://example.com/seed/quartet',
    matchReason:
      'You starred two jazz nights last month — the listing calls this a listening room that takes it seriously, and the room is small enough to matter.',
  },
  {
    ...base,
    id: '2',
    title: 'Loppet Trail Loop + Bonfire',
    date: '2026-07-18',
    time: '7:00 PM',
    venue: 'Theodore Wirth Park',
    category: 'outdoor',
    price: 'Free',
    source_url: 'https://example.com/seed/loppet',
    matchReason:
      'Free, outdoors, and ends around a bonfire — the once-a-summer kind of evening you said you never hear about in time.',
  },
];

const comingUpEvents: CuratedEvent[] = [
  {
    ...base,
    id: '3',
    title: 'First Ave Indie Showcase',
    date: '2026-07-24',
    time: '7:30 PM',
    venue: 'First Avenue',
    category: 'music',
    price: '$22',
    source_url: 'https://example.com/seed/firstave',
    matchReason:
      'Four local indie acts in the Mainroom — tickets for these tend to go, so worth grabbing early.',
  },
];

const { subject, html } = renderWeeklyEmail({
  user,
  thisWeekendEvents,
  comingUpEvents,
  unsubscribeUrl: 'https://example.com/api/unsubscribe?uid=x&token=y',
  issueNumber: 1,
});

mkdirSync('docs', { recursive: true });
writeFileSync('docs/email-sample.html', html);
console.log(`Rendered: ${subject}`);
console.log('→ docs/email-sample.html');
