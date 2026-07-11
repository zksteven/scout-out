import crypto from 'crypto';
import { createAdminClient } from '@/lib/supabase/admin';

interface MailgunWebhookPayload {
  signature: {
    timestamp: string;
    token: string;
    signature: string;
  };
  'event-data': {
    event: string;
    recipient: string;
    'user-variables'?: {
      userId?: string;
      emailId?: string;
      eventId?: string;
      category?: string;
    };
  };
}

export function verifyWebhookSignature(
  timestamp: string,
  token: string,
  signature: string
): boolean {
  const signingKey = process.env.MAILGUN_WEBHOOK_SIGNING_KEY!;
  const encodedToken = crypto
    .createHmac('sha256', signingKey)
    .update(timestamp.concat(token))
    .digest('hex');

  return encodedToken === signature;
}

export async function processWebhookEvent(payload: MailgunWebhookPayload) {
  const { signature, 'event-data': eventData } = payload;

  const isValid = verifyWebhookSignature(
    signature.timestamp,
    signature.token,
    signature.signature
  );

  if (!isValid) {
    throw new Error('Invalid webhook signature');
  }

  const userVars = eventData['user-variables'] || {};
  const userId = userVars.userId;
  const emailId = userVars.emailId;

  if (!userId) return;

  const supabase = createAdminClient();

  if (eventData.event === 'opened' && emailId) {
    await supabase
      .from('email_log')
      .update({ opened_at: new Date().toISOString() })
      .eq('id', emailId);

    await supabase.from('user_engagement').insert({
      user_id: userId,
      email_id: emailId,
      action: 'open',
      category: userVars.category || null,
    });
  }

  if (eventData.event === 'clicked') {
    await supabase.from('user_engagement').insert({
      user_id: userId,
      event_id: userVars.eventId || null,
      email_id: emailId || null,
      action: 'click',
      category: userVars.category || null,
    });
  }
}
