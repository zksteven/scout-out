import { NextRequest, NextResponse } from 'next/server';
import { processWebhookEvent } from '@/lib/mailgun/webhook';

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    await processWebhookEvent(payload);
    return NextResponse.json({ received: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Webhook error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
