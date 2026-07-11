import Mailgun from 'mailgun.js';
import FormData from 'form-data';

let mgInstance: ReturnType<InstanceType<typeof Mailgun>['client']> | null = null;

function getMailgunClient() {
  if (!mgInstance) {
    const mailgun = new Mailgun(FormData);
    mgInstance = mailgun.client({
      username: 'api',
      key: process.env.MAILGUN_API_KEY!,
    });
  }
  return mgInstance;
}

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const mg = getMailgunClient();
  const domain = process.env.MAILGUN_DOMAIN!;

  return mg.messages.create(domain, {
    from: process.env.MAILGUN_FROM!,
    to: [to],
    subject,
    html,
    'o:tracking': 'yes',
    'o:tracking-clicks': 'yes',
    'o:tracking-opens': 'yes',
  });
}
