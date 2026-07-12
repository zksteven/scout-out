import { createAdminClient } from '@/lib/supabase/admin';
import { sendEmail } from '@/lib/mailgun/client';
import { renderWeeklyEmail } from '@/lib/mailgun/template';
import { unsubscribeUrl } from '@/lib/unsubscribe';
import type { CurationResult } from '@/lib/curation/client';
import type { User } from '@/lib/supabase/types';
import type { SupabaseClient } from '@supabase/supabase-js';

interface SendOptions {
  /** Reuse the caller's admin client instead of creating one per send. */
  supabase?: SupabaseClient;
  /** Precomputed issue number (batch callers avoid a per-user count query). */
  issueNumber?: number;
}

/**
 * Render and send one member's weekly Field Notes, then log it.
 * Skips (returns null) if the member has unsubscribed or there are no picks.
 */
export async function sendWeeklyEmailToUser(
  user: User,
  curation: CurationResult,
  options: SendOptions = {}
): Promise<{ subject: string } | null> {
  if (user.unsubscribed_at) return null;

  const totalPicks = curation.thisWeekend.length + curation.comingUp.length;
  if (totalPicks === 0) return null;

  const supabase = options.supabase ?? createAdminClient();

  let issueNumber = options.issueNumber;
  if (issueNumber === undefined) {
    const { count } = await supabase
      .from('email_log')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id);
    issueNumber = (count ?? 0) + 1;
  }

  const { subject, html } = renderWeeklyEmail({
    user,
    thisWeekendEvents: curation.thisWeekend,
    comingUpEvents: curation.comingUp,
    unsubscribeUrl: unsubscribeUrl(user.id),
    issueNumber,
  });

  await sendEmail({ to: user.email, subject, html });

  await supabase.from('email_log').insert({
    user_id: user.id,
    subject_line: subject,
    events_included: [...curation.thisWeekend, ...curation.comingUp].map((e) => e.id),
  });

  return { subject };
}
