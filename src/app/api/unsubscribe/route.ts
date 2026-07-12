import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { verifyUnsubscribeToken } from '@/lib/unsubscribe';
import { PAPER, PINE, CLAY, escapeHtml } from '@/lib/mailgun/template';

function page(
  title: string,
  body: string,
  form?: { label: string; uid: string; token: string; action: 'unsubscribe' | 'resubscribe' }
) {
  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} — Scout Out</title>
</head>
<body style="margin:0; background:${PAPER}; font-family: Helvetica, Arial, sans-serif; color:${PINE};">
  <div style="max-width: 460px; margin: 12vh auto 0; padding: 32px; background:${PAPER}; border: 2px solid ${PINE}; border-radius: 8px; text-align:center;">
    <p style="font-weight:bold; letter-spacing:2px; font-size:14px; margin:0 0 4px;">SCOUT <span style="color:${CLAY};">OUT</span></p>
    <h1 style="font-weight:bold; text-transform:uppercase; letter-spacing:1px; font-size:26px; line-height:1.1; margin:14px 0;">${escapeHtml(title)}</h1>
    <p style="font-family: Georgia, serif; font-size:16px; line-height:1.6; margin:0 0 20px;">${escapeHtml(body)}</p>
    ${
      form
        ? `<form method="POST" action="/api/unsubscribe" style="margin:0;">
            <input type="hidden" name="uid" value="${escapeHtml(form.uid)}">
            <input type="hidden" name="token" value="${escapeHtml(form.token)}">
            <input type="hidden" name="action" value="${form.action}">
            <button type="submit" style="background:${PINE}; color:${PAPER}; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase; font-size:12px; padding: 12px 22px; border-radius:6px; border:none; cursor:pointer;">${escapeHtml(form.label)}</button>
          </form>`
        : ''
    }
  </div>
</body>
</html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

const BAD_LINK = () =>
  page(
    'That link didn’t work',
    'This unsubscribe link is invalid or incomplete. Try the link from your most recent Field Notes email.'
  );

/**
 * GET is side-effect-free (email link scanners prefetch GETs): it shows a
 * confirmation page. The actual state change happens on POST.
 */
export async function GET(request: NextRequest) {
  const uid = request.nextUrl.searchParams.get('uid');
  const token = request.nextUrl.searchParams.get('token');

  if (!uid || !token || !verifyUnsubscribeToken(uid, token)) {
    return BAD_LINK();
  }

  return page(
    'Stop the weekly Field Notes?',
    'One click and your AI Scout stops writing. You can come back anytime.',
    { label: 'Unsubscribe me', uid, token, action: 'unsubscribe' }
  );
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const uid = String(form.get('uid') ?? '');
  const token = String(form.get('token') ?? '');
  const action = String(form.get('action') ?? '');

  if (!uid || !token || !verifyUnsubscribeToken(uid, token)) {
    return BAD_LINK();
  }

  const resubscribe = action === 'resubscribe';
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
    { label: 'Resubscribe', uid, token, action: 'resubscribe' }
  );
}
