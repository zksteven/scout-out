import Link from 'next/link';

export const metadata = { title: 'Privacy Policy — Scout Out' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper text-pine-deep">
      <header className="px-4 py-4 border-b-2 border-pine bg-paper">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="display text-2xl text-pine tracking-[0.04em]">
            Scout<span className="text-clay"> Out</span>
          </Link>
        </div>
      </header>
      <main className="px-4 py-12 max-w-2xl mx-auto">
        <h1 className="display text-4xl text-pine mb-2">Privacy Policy</h1>
        <p className="text-sm text-ink-soft mb-8">Last updated: July 11, 2026</p>

        <div className="notes space-y-6 text-[16px] leading-relaxed">
          <p>
            Scout Out sends you a weekly email of local events picked for you. To do
            that well, we collect a small amount of information. Here is exactly what
            we collect, why, and what we never do with it.
          </p>

          <h2 className="display text-2xl text-pine pt-2">What we collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Account details</strong> — your name, email address, and metro area.</li>
            <li><strong>Preferences</strong> — the interests, group types, and free-text notes you give us during onboarding or in settings.</li>
            <li><strong>Engagement</strong> — whether you open our emails and which events you click, so your AI Scout can learn what you actually like.</li>
            <li><strong>Billing</strong> — if you subscribe, payment is processed by Stripe. We never see or store your card number.</li>
          </ul>

          <h2 className="display text-2xl text-pine pt-2">How it&apos;s used</h2>
          <p>
            Your preferences and engagement are used for one purpose: choosing which
            events land in your weekly email. Curation is performed by an AI system —
            that&apos;s the product, and we&apos;re upfront about it.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Who we share it with</h2>
          <p>
            We use a small set of service providers to run Scout Out: Supabase
            (database and authentication), Mailgun (email delivery and open/click
            tracking), Stripe (payments), and Anthropic (AI curation). Each receives
            only what it needs to do its job. We do not sell your data, rent it, or
            share it with advertisers. Ever.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Your choices</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Unsubscribe from the weekly email anytime via the link in every email.</li>
            <li>Update or delete your preferences in settings.</li>
            <li>Ask us to delete your account and data entirely by emailing us — we&apos;ll do it within 30 days.</li>
          </ul>

          <h2 className="display text-2xl text-pine pt-2">Contact</h2>
          <p>
            Questions? Email us at the address in the footer of any Scout Out email,
            and a human — not the Scout — will reply.
          </p>
        </div>

        <p className="mt-10 text-sm text-ink-soft">
          <Link href="/" className="text-clay hover:text-clay-deep">← Back to Scout Out</Link>
        </p>
      </main>
    </div>
  );
}
