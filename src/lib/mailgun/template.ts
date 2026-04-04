import type { User, Event } from '@/lib/supabase/types';

interface TemplateData {
  user: User;
  thisWeekendEvents: Event[];
  comingUpEvents: Event[];
  unsubscribeUrl: string;
}

export function renderWeeklyEmail({
  user,
  thisWeekendEvents,
  comingUpEvents,
  unsubscribeUrl,
}: TemplateData): { subject: string; html: string } {
  const firstName = user.name.split(' ')[0];
  const subject = `${firstName}, here's what's happening this weekend`;

  const thisWeekendHtml = thisWeekendEvents
    .map(
      (event) => `
      <div style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid #eee;">
        <h3 style="margin: 0 0 4px 0; font-size: 18px; color: #111;">
          ${event.title}
        </h3>
        <p style="margin: 0 0 8px 0; font-size: 14px; color: #666;">
          ${event.date}${event.time ? ` at ${event.time}` : ''} &middot; ${event.venue || event.location || 'TBA'}
          ${event.price ? ` &middot; ${event.price}` : ''}
        </p>
        <p style="margin: 0 0 8px 0; font-size: 15px; color: #333; line-height: 1.5;">
          ${event.description || ''}
        </p>
        ${event.source_url ? `<a href="${event.source_url}" style="color: #2563eb; text-decoration: none; font-size: 14px;">Check it out &rarr;</a>` : ''}
      </div>`
    )
    .join('');

  const comingUpHtml = comingUpEvents.length
    ? `
      <h2 style="font-size: 20px; color: #111; margin: 32px 0 16px 0;">Coming Up</h2>
      ${comingUpEvents
        .map(
          (event) => `
        <div style="margin-bottom: 16px;">
          <strong style="font-size: 16px; color: #111;">${event.title}</strong>
          <span style="font-size: 14px; color: #666;"> &middot; ${event.date}${event.venue ? ` at ${event.venue}` : ''}</span>
          <p style="margin: 4px 0 0 0; font-size: 14px; color: #333;">${event.description || ''}</p>
        </div>`
        )
        .join('')}
    `
    : '';

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #333; background: #fff;">

  <p style="font-size: 16px; line-height: 1.6; color: #333;">
    Hey ${firstName},
  </p>
  <p style="font-size: 16px; line-height: 1.6; color: #333;">
    Here are some things I think you'll love this weekend:
  </p>

  <h2 style="font-size: 20px; color: #111; margin: 32px 0 16px 0;">This Weekend</h2>

  ${thisWeekendHtml}

  ${comingUpHtml}

  <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;" />

  <p style="font-size: 14px; color: #666; line-height: 1.6;">
    Know someone who'd love this? <strong>Forward this email</strong> to a friend and tell them to sign up!
  </p>

  <p style="font-size: 12px; color: #999; margin-top: 24px;">
    <a href="${unsubscribeUrl}" style="color: #999;">Unsubscribe</a> &middot; Scout Out
  </p>

</body>
</html>`;

  return { subject, html };
}
