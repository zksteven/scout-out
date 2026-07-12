import Anthropic from '@anthropic-ai/sdk';
import { CATEGORIES, EXPERIENCE_GROUPS } from '@/lib/constants/categories';
import type { Event, UserPreferences, User } from '@/lib/supabase/types';

export interface CuratedEvent extends Event {
  /** One-sentence, first-person AI Scout note on why this pick fits this user. */
  matchReason: string;
}

export interface CurationResult {
  thisWeekend: CuratedEvent[];
  comingUp: CuratedEvent[];
}

const CURATION_MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

// Weekly email capacity. The prompt treats these as ceilings, not quotas —
// the Scout sends fewer when fewer clear the bar. Tune after POC feedback.
export const MAX_THIS_WEEKEND = 6;
export const MAX_COMING_UP = 4;

const CURATION_TOOL: Anthropic.Tool = {
  name: 'submit_curation',
  description: 'Submit the final curated event selection for this member.',
  input_schema: {
    type: 'object',
    properties: {
      thisWeekend: {
        type: 'array',
        description: `Events happening within the next 4 days. At most ${MAX_THIS_WEEKEND}.`,
        items: {
          type: 'object',
          properties: {
            event_id: { type: 'string' },
            match_reason: {
              type: 'string',
              description:
                'One warm, specific sentence on why this member will like it. First person ("you"). Never invent firsthand experience.',
            },
          },
          required: ['event_id', 'match_reason'],
        },
      },
      comingUp: {
        type: 'array',
        description: `Events further out worth planning for. At most ${MAX_COMING_UP}.`,
        items: {
          type: 'object',
          properties: {
            event_id: { type: 'string' },
            match_reason: { type: 'string' },
          },
          required: ['event_id', 'match_reason'],
        },
      },
    },
    required: ['thisWeekend', 'comingUp'],
  },
};

function describePreferences(preferences: UserPreferences): string {
  const categories = preferences.categories
    .map((key) => {
      const label = CATEGORIES[key]?.label ?? key;
      const subs = preferences.subcategories?.[key];
      return subs?.length ? `${label} (especially: ${subs.join(', ')})` : label;
    })
    .join('; ');

  const groups = preferences.experience_groups
    .map((id) => EXPERIENCE_GROUPS.find((g) => g.id === id)?.label ?? id)
    .join('; ');

  return [
    `Interests: ${categories || 'not specified'}`,
    `Usually goes out as: ${groups || 'not specified'}`,
    preferences.free_text_preferences
      ? `In their own words: "${preferences.free_text_preferences}"`
      : null,
  ]
    .filter(Boolean)
    .join('\n');
}

function describeEvent(event: Event): string {
  return [
    `id: ${event.id}`,
    `title: ${event.title}`,
    `date: ${event.date}${event.time ? ` at ${event.time}` : ''}`,
    `venue: ${event.venue || event.location || 'TBA'}`,
    `category: ${event.category}${event.subcategory ? ` / ${event.subcategory}` : ''}`,
    `price: ${event.price || 'unknown'}`,
    event.description ? `about: ${event.description.slice(0, 300)}` : null,
  ]
    .filter(Boolean)
    .join(' | ');
}

/**
 * Ask Claude to pick the 3-5 events this member should actually hear about
 * this week, each with a personal one-line note in the AI Scout voice.
 */
export async function curateEventsForUser(
  user: User,
  preferences: UserPreferences,
  eventsPool: Event[]
): Promise<CurationResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured — curation is unavailable until it is set.');
  }
  if (eventsPool.length === 0) {
    return { thisWeekend: [], comingUp: [] };
  }

  const firstName = user.name.split(' ')[0];
  const today = new Date().toISOString().split('T')[0];

  const prompt = `You are the AI Scout for Scout Out, a weekly local-events email. You read every listing so members don't have to, and you pick only what's genuinely worth their evening.

Today is ${today}. Member: ${firstName} in ${user.location_metro}.

Member profile:
${describePreferences(preferences)}

Candidate events (one per line):
${eventsPool.map(describeEvent).join('\n')}

Select AT MOST ${MAX_THIS_WEEKEND} events for "thisWeekend" (within 4 days of today) and AT MOST ${MAX_COMING_UP} for "comingUp" (further out). These are ceilings, not quotas — only include events that clear the bar, and fewer beats mediocre padding. Rules:
- Only choose events that genuinely fit this member's interests and how they go out. A great event that doesn't fit them is a wrong answer.
- Spread picks across the member's interests; don't let one category crowd out the rest unless they only have one interest.
- Order each list best-first — the top find should be the one you'd lead with.
- match_reason: one warm, specific sentence in first person addressed to the member ("you"). You are an AI — never claim firsthand experience ("I went", "I loved it"). Ground claims in the listing or attribute them ("the listing calls it...", "regulars rate...").

Submit via the submit_curation tool.`;

  const client = new Anthropic();
  const message = await client.messages.create({
    model: CURATION_MODEL,
    max_tokens: 2048,
    tools: [CURATION_TOOL],
    tool_choice: { type: 'tool', name: 'submit_curation' },
    messages: [{ role: 'user', content: prompt }],
  });

  const toolUse = message.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use'
  );
  if (!toolUse) {
    throw new Error('Curation model returned no tool call');
  }

  const eventsById = new Map(eventsPool.map((e) => [e.id, e]));
  const parsed = toolUse.input as {
    thisWeekend?: unknown;
    comingUp?: unknown;
  };

  // Models occasionally return an array field as a JSON-encoded string —
  // coerce defensively rather than crash the member's whole curation.
  const toPicks = (value: unknown): Array<{ event_id: string; match_reason: string }> => {
    let candidate = value;
    if (typeof candidate === 'string') {
      try {
        candidate = JSON.parse(candidate);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(candidate)) return [];
    return candidate.filter(
      (p): p is { event_id: string; match_reason: string } =>
        !!p && typeof p === 'object' && typeof (p as { event_id?: unknown }).event_id === 'string'
    );
  };

  // An event may appear only once across both lists, whatever the model says.
  const seen = new Set<string>();
  const resolve = (value: unknown, cap: number): CuratedEvent[] =>
    toPicks(value)
      .filter((p) => eventsById.has(p.event_id) && !seen.has(p.event_id) && seen.add(p.event_id))
      .slice(0, cap)
      .map((p) => ({
        ...eventsById.get(p.event_id)!,
        matchReason: typeof p.match_reason === 'string' ? p.match_reason.trim() : '',
      }));

  return {
    thisWeekend: resolve(parsed.thisWeekend, MAX_THIS_WEEKEND),
    comingUp: resolve(parsed.comingUp, MAX_COMING_UP),
  };
}
