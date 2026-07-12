import { createAdminClient } from '@/lib/supabase/admin';
import { sendEmail } from '@/lib/mailgun/client';
import { renderWeeklyEmail } from '@/lib/mailgun/template';
import { unsubscribeUrl } from '@/lib/unsubscribe';
import type { CurationResult } from '@/lib/curation/client';
import type { User } from '@/lib/supabase/types';

/**
 * Render and send one member's weekly Field Notes, then log it.
 * Skips (returns null) if the member has unsubscribed or there are no picks.
 */
export async function sendWeeklyEmailToUser(
  user: User,
  curation: CurationResult
): Promise<{ subject: string } | null> {
  if (user.unsubscribed_at) return null;

  const totalPicks = curation.thisWeekend.length + curation.comingUp.length;
  if (totalPicks === 0) return null;

  const supabase = createAdminClient();

  const { count } = await supabase
    .from('email_log')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const { subject, html } = renderWeeklyEmail({
    user,
    thisWeekendEvents: curation.thisWeekend,
    comingUpEvents: curation.comingUp,
    unsubscribeUrl: unsubscribeUrl(user.id),
    issueNumber: (count ?? 0) + 1,
  });

  await sendEmail({ to: user.email, subject, html });

  await supabase.from('email_log').insert({
    user_id: user.id,
    subject_line: subject,
    events_included: [...curation.thisWeekend, ...curation.comingUp].map((e) => e.id),
  });

  return { subject };
}
