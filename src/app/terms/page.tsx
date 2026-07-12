import Link from 'next/link';

export const metadata = { title: 'Terms of Service — Scout Out' };

export default function TermsPage() {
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
        <h1 className="display text-4xl text-pine mb-2">Terms of Service</h1>
        <p className="text-sm text-ink-soft mb-8">Last updated: July 11, 2026</p>

        <div className="notes space-y-6 text-[16px] leading-relaxed">
          <h2 className="display text-2xl text-pine pt-2">The service</h2>
          <p>
            Scout Out is a subscription service that sends you a weekly email of
            local events selected for you by an AI curation system based on your
            stated preferences and engagement. Event details (dates, times, prices,
            venues) come from public sources. We work to keep them accurate, but
            events change and get cancelled — always check with the venue before
            heading out. Scout Out is not responsible for third-party events.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Subscriptions &amp; billing</h2>
          <p>
            Paid plans are billed monthly ($5) or annually ($50) through Stripe,
            after a 14-day free trial. Cancel anytime from settings; cancellation
            takes effect at the end of the current billing period. We don&apos;t do
            partial refunds, but we also don&apos;t do dark patterns — cancelling is
            one click.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Your account</h2>
          <p>
            You need to be 13 or older and provide accurate information. You&apos;re
            responsible for activity under your account. We can suspend accounts
            that abuse the service (scraping, reselling content, or attacking the
            platform).
          </p>

          <h2 className="display text-2xl text-pine pt-2">Content</h2>
          <p>
            Weekly emails and their curation are for your personal use. Event
            information itself belongs to the venues and organizers who publish it.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Disclaimers</h2>
          <p>
            The service is provided &quot;as is.&quot; To the maximum extent permitted by
            law, Scout Out disclaims all warranties and limits its liability to the
            amount you paid us in the twelve months before a claim. Some
            jurisdictions don&apos;t allow these limits, so they may not apply to you.
          </p>

          <h2 className="display text-2xl text-pine pt-2">Changes</h2>
          <p>
            We may update these terms; if we make material changes we&apos;ll email
            you first. Continuing to use Scout Out after changes take effect means
            you accept them.
          </p>
        </div>

        <p className="mt-10 text-sm text-ink-soft">
          <Link href="/" className="text-clay hover:text-clay-deep">← Back to Scout Out</Link>
        </p>
      </main>
    </div>
  );
}
