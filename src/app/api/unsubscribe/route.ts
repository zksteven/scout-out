import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { verifyUnsubscribeToken } from '@/lib/unsubscribe';

function page(title: string, body: string, button?: { label: string; href: string }) {
  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — Scout Out</title>
</head>
<body style="margin:0; background:#F4EFE2; font-family: Helvetica, Arial, sans-serif; color:#2E3A2C;">
  <div style="max-width: 460px; margin: 12vh auto 0; padding: 32px; background:#F4EFE2; border: 2px solid #2E3A2C; border-radius: 8px; text-align:center;">
    <p style="font-weight:bold; letter-spacing:2px; font-size:14px; margin:0 0 4px;">SCOUT <span style="color:#B5502A;">OUT</span></p>
    <h1 style="font-weight:bold; text-transform:uppercase; letter-spacing:1px; font-size:26px; line-height:1.1; margin:14px 0;">${title}</h1>
    <p style="font-family: Georgia, serif; font-size:16px; line-height:1.6; margin:0 0 20px;">${body}</p>
    ${
      button
        ? `<a href="${button.href}" style="display:inline-block; background:#2E3A2C; color:#F4EFE2; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase; font-size:12px; padding: 12px 22px; border-radius:6px; text-decoration:none;">${button.label}</a>`
        : ''
    }
  </div>
</body>
</html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

export async function GET(request: NextRequest) {
  const uid = request.nextUrl.searchParams.get('uid');
  const token = request.nextUrl.searchParams.get('token');
  const resubscribe = request.nextUrl.searchParams.get('resubscribe') === '1';

  if (!uid || !token || !verifyUnsubscribeToken(uid, token)) {
    return page(
      'That link didn’t work',
      'This unsubscribe link is invalid or incomplete. Try the link from your most recent Field Notes email.'
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from('users')
    .update({ unsubscribed_at: resubscribe ? null : new Date().toISOString() })
    .eq('id', uid);

  if (error) {
    return page(
      'Something went wrong',
      'We couldn’t update your subscription just now. Try again in a minute.'
    );
  }

  if (resubscribe) {
    return page(
      'Welcome back',
      'You’re back on the list. Your AI Scout resumes with the next issue of Field Notes.'
    );
  }

  return page(
    'You’re off the list',
    'No more weekly Field Notes. The trail stays open whenever you want back.',
    { label: 'Resubscribe', href: `${request.nextUrl.pathname}?uid=${encodeURIComponent(uid)}&token=${token}&resubscribe=1` }
  );
}
