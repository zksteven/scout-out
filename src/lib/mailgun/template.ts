import type { User } from '@/lib/supabase/types';
import type { CuratedEvent } from '@/lib/curation/client';

interface TemplateData {
  user: User;
  thisWeekendEvents: CuratedEvent[];
  comingUpEvents: CuratedEvent[];
  unsubscribeUrl: string;
  /** Sequential issue number for this member's Field Notes masthead. */
  issueNumber: number;
}

// Field Notes palette — email-safe inline styles only. Shared with the
// unsubscribe confirmation page so the identity has one source of truth.
export const PAPER = '#F4EFE2';
export const PINE = '#2E3A2C';
export const MARIGOLD = '#E0A426';
export const CLAY = '#B5502A';
export const INK_SOFT = '#6B7160';
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Helvetica, Arial, sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderFind(event: CuratedEvent, number: number): string {
  const meta = [
    event.venue || event.location || 'TBA',
    `${event.date}${event.time ? ` · ${event.time}` : ''}`,
    event.price || null,
  ]
    .filter(Boolean)
    .map((part) => escapeHtml(String(part)))
    .join(' · ');

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 22px 0;">
      <tr>
        <td width="40" valign="top">
          <div style="width: 30px; height: 30px; border: 2px solid ${PINE}; border-radius: 50%; background: ${MARIGOLD}; text-align: center; line-height: 30px; font-family: ${SANS}; font-weight: bold; font-size: 15px; color: ${PINE};">${number}</div>
        </td>
        <td valign="top" style="padding-left: 6px;">
          <p style="margin: 0; font-family: ${SANS}; font-weight: bold; font-size: 16px; color: ${PINE};">
            ${event.source_url ? `<a href="${escapeHtml(event.source_url)}" style="color: ${PINE}; text-decoration: underline; text-decoration-color: ${MARIGOLD};">${escapeHtml(event.title)}</a>` : escapeHtml(event.title)}
          </p>
          <p style="margin: 3px 0 0 0; font-family: ${SANS}; font-size: 12px; color: ${INK_SOFT};">${meta}</p>
          ${
            event.matchReason
              ? `<p style="margin: 7px 0 0 0; font-family: ${SERIF}; font-size: 14px; line-height: 1.5; color: ${PINE};"><span style="font-family: ${SANS}; font-size: 10px; font-weight: bold; letter-spacing: 1.5px; color: ${CLAY};">WORTH IT&nbsp;—&nbsp;</span>${escapeHtml(event.matchReason)}</p>`
              : ''
          }
          ${
            event.source_url
              ? `<p style="margin: 7px 0 0 0;"><a href="${escapeHtml(event.source_url)}" style="font-family: ${SANS}; font-size: 12px; font-weight: bold; color: ${CLAY}; text-decoration: none;">Check it out &rarr;</a></p>`
              : ''
          }
        </td>
      </tr>
    </table>`;
}

export function renderWeeklyEmail({
  user,
  thisWeekendEvents,
  comingUpEvents,
  unsubscribeUrl,
  issueNumber,
}: TemplateData): { subject: string; html: string } {
  const firstName = user.name.split(' ')[0];
  const totalPicks = thisWeekendEvents.length + comingUpEvents.length;
  const subject = `${firstName}, ${totalPicks === 1 ? 'one find' : `${totalPicks} finds`} worth leaving the house for`;

  const weekOf = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });

  let findNumber = 0;

  const thisWeekendHtml = thisWeekendEvents.length
    ? `
      <p style="margin: 0 0 14px 0; font-family: ${SANS}; font-size: 11px; font-weight: bold; letter-spacing: 2px; color: ${INK_SOFT};">THIS WEEKEND</p>
      ${thisWeekendEvents.map((e) => renderFind(e, ++findNumber)).join('')}`
    : '';

  const comingUpHtml = comingUpEvents.length
    ? `
      <p style="margin: 8px 0 14px 0; font-family: ${SANS}; font-size: 11px; font-weight: bold; letter-spacing: 2px; color: ${INK_SOFT};">COMING UP — WORTH PLANNING FOR</p>
      ${comingUpEvents.map((e) => renderFind(e, ++findNumber)).join('')}`
    : '';

  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; background: ${PAPER};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: ${PAPER};">
    <tr><td align="center" style="padding: 24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">

        <!-- Masthead -->
        <tr><td style="background: ${PINE}; border-radius: 8px 8px 0 0; padding: 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td style="font-family: ${SANS}; font-weight: bold; font-size: 20px; letter-spacing: 2px; color: ${PAPER};">FIELD NOTES</td>
            <td align="right" style="font-family: ${SANS}; font-weight: bold; font-size: 13px; color: ${MARIGOLD};">&#8470; ${issueNumber} · ${escapeHtml(user.location_metro)}</td>
          </tr></table>
        </td></tr>

        <!-- Body -->
        <tr><td style="background: ${PAPER}; border: 2px solid ${PINE}; border-top: none; border-radius: 0 0 8px 8px; padding: 24px;">
          <p style="margin: 0 0 16px 0; font-family: ${SANS}; font-size: 10px; font-weight: bold; letter-spacing: 2px; color: ${INK_SOFT};">WEEK OF ${weekOf.toUpperCase()}</p>

          <p style="margin: 0 0 22px 0; font-family: ${SERIF}; font-size: 16px; line-height: 1.6; color: ${PINE};">
            Hey ${escapeHtml(firstName)} — ${totalPicks ? `these made the cut this week:` : `quiet week out there. Nothing cleared the bar, and I'd rather send you nothing than something mediocre. Back next Thursday.`}
          </p>

          ${thisWeekendHtml}
          ${comingUpHtml}

          <p style="margin: 8px 0 0 0; padding-top: 18px; border-top: 1px solid ${MARIGOLD}; font-family: ${SERIF}; font-style: italic; font-size: 15px; color: ${PINE};">
            Get out there,<br>
            <span style="font-style: normal; font-weight: bold;">— your AI Scout</span>
          </p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding: 18px 24px 8px 24px;">
          <p style="margin: 0 0 8px 0; font-family: ${SANS}; font-size: 12px; line-height: 1.6; color: ${INK_SOFT};">
            Curated by Scout Out&rsquo;s AI, which reads every listing from sources locals trust — so you don&rsquo;t have to. Clicking the finds you like teaches it your taste.
          </p>
          <p style="margin: 0 0 8px 0; font-family: ${SANS}; font-size: 12px; color: ${INK_SOFT};">
            Know someone who&rsquo;d love this? <strong>Forward it</strong> and tell them to join.
          </p>
          <p style="margin: 0; font-family: ${SANS}; font-size: 11px; color: ${INK_SOFT};">
            <a href="${escapeHtml(unsubscribeUrl)}" style="color: ${INK_SOFT};">Unsubscribe</a> &middot; Scout Out
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}
