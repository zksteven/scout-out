import Link from 'next/link';

export default function Hero() {
  return (
    <section className="px-4 pt-16 pb-20 md:pt-24 md:pb-28 bg-cream">
      <div className="max-w-3xl mx-auto text-center">
        {/* Eyebrow label */}
        <p className="text-amber font-semibold text-sm tracking-wide uppercase mb-6">
          Personalized · Weekly · Local
        </p>

        {/* Headline */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl text-charcoal leading-tight mb-6"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontWeight: 700 }}
        >
          Your city, curated.{' '}
          <span style={{ color: '#2D5A27' }}>Delivered every week.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-warm-gray max-w-2xl mx-auto leading-relaxed mb-10">
          Stop scrolling through event listings. Tell us what you love, and we&apos;ll
          send you a short, curated email every week with the best things happening near you.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
          <Link
            href="/onboard"
            className="w-full sm:w-auto px-8 py-3.5 bg-amber text-white rounded-lg font-semibold text-lg hover:bg-amber-dark transition-colors text-center"
          >
            Start Your Free Trial
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-3.5 border border-warm-border text-charcoal rounded-lg font-semibold text-lg hover:bg-warm-muted transition-colors text-center"
          >
            See How It Works
          </a>
        </div>
        <p className="text-sm text-warm-gray mb-14">
          14-day free trial. No credit card required.
        </p>

        {/* Mock email preview */}
        <div className="relative max-w-md mx-auto">
          {/* Subtle background card for depth */}
          <div className="absolute inset-0 translate-y-2 translate-x-2 rounded-xl bg-warm-border opacity-50" />
          <div className="relative bg-white border border-warm-border rounded-xl shadow-md text-left overflow-hidden">
            {/* Email chrome header */}
            <div className="px-5 py-3 border-b border-warm-border bg-warm-muted">
              <p className="text-xs text-warm-gray">
                <span className="font-semibold text-charcoal">From:</span> Scout Out &lt;hello@scoutout.co&gt;
              </p>
              <p className="text-xs text-warm-gray mt-0.5">
                <span className="font-semibold text-charcoal">Subject:</span> This week in Austin 🗺️
              </p>
            </div>
            {/* Email body */}
            <div className="px-5 py-5 text-sm text-charcoal leading-relaxed">
              <p className="text-warm-gray mb-4">
                Hey Sarah! Here&apos;s what caught my eye for you this week:
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-lg leading-none mt-0.5">🎵</span>
                  <div>
                    <p className="font-semibold text-charcoal">Eliza McLaughlin Quartet</p>
                    <p className="text-warm-gray text-xs mt-0.5">Saxon Pub · Fri 8pm · Jazz · $12 at door</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-lg leading-none mt-0.5">🌿</span>
                  <div>
                    <p className="font-semibold text-charcoal">Barton Creek Cleanup + Social</p>
                    <p className="text-warm-gray text-xs mt-0.5">Barton Creek · Sat 9am · Outdoor · Free</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-lg leading-none mt-0.5">🍽️</span>
                  <div>
                    <p className="font-semibold text-charcoal">La Lumière Pop-up Dinner</p>
                    <p className="text-warm-gray text-xs mt-0.5">East Austin · Sun 7pm · French-Cajun · $65</p>
                  </div>
                </div>
              </div>
              <p className="mt-5 text-warm-gray border-t border-warm-border pt-4">
                Enjoy the weekend!<br />
                <span className="text-charcoal font-medium">— Scout Out</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
