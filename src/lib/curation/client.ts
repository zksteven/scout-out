import Anthropic from '@anthropic-ai/sdk';
import type { Event, UserPreferences, User } from '@/lib/supabase/types';

export interface CuratedEvent extends Event {
  matchReason: string;
  score: number;
}

export interface CurationResult {
  thisWeekend: CuratedEvent[];
  comingUp: CuratedEvent[];
}

/**
 * Use Claude to curate events for a user based on their preferences.
 * This is a stub — implementation will be added when AI curation is built.
 */
export async function curateEventsForUser(
  _user: User,
  _preferences: UserPreferences,
  _eventsPool: Event[]
): Promise<CurationResult> {
  // TODO: Implement Claude-powered curation
  // 1. Build a prompt with user preferences and available events
  // 2. Call Claude API to score and select best matches
  // 3. Parse response into CuratedEvent objects
  // 4. Return top picks for "This Weekend" and "Coming Up"

  // Example usage (for reference when implementing):
  // const client = new Anthropic();
  // const message = await client.messages.create({
  //   model: 'claude-sonnet-4-20250514',
  //   max_tokens: 1024,
  //   messages: [{ role: 'user', content: prompt }],
  // });

  void Anthropic; // Ensures import is kept

  throw new Error(
    'AI curation not yet implemented. Configure ANTHROPIC_API_KEY and implement this service.'
  );
}
