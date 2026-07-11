import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Pricing from '@/components/landing/Pricing';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Header */}
      <header className="px-4 py-4 md:py-5 border-b border-warm-border bg-cream">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl md:text-2xl text-charcoal" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontWeight: 700 }}>
            Scout Out
          </Link>
          <nav className="flex items-center gap-4 md:gap-6">
            <a href="#how-it-works" className="hidden sm:inline text-sm text-warm-gray hover:text-charcoal transition-colors">
              How it Works
            </a>
            <a href="#pricing" className="hidden sm:inline text-sm text-warm-gray hover:text-charcoal transition-colors">
              Pricing
            </a>
            <Link
              href="/auth/login"
              className="text-sm text-warm-gray hover:text-charcoal transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/onboard"
              className="px-4 py-2 bg-amber text-white rounded-lg text-sm font-semibold hover:bg-amber-dark transition-colors"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Pricing />

        {/* Final CTA */}
        <section className="px-4 py-16 md:py-24 bg-forest text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontWeight: 700 }}>
              Ready to get out more?
            </h2>
            <p className="text-white/75 text-lg mb-8 leading-relaxed">
              Join Scout Out and start discovering the best events in your city, curated just for you.
            </p>
            <Link
              href="/onboard"
              className="inline-block px-8 py-3.5 bg-amber text-white rounded-lg font-semibold text-lg hover:bg-amber-dark transition-colors"
            >
              Start Your Free Trial
            </Link>
            <p className="mt-4 text-sm text-white/50">14-day free trial. No credit card required.</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-4 py-8 border-t border-warm-border bg-cream">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-warm-gray">
            &copy; {new Date().getFullYear()} Scout Out. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/auth/login" className="text-sm text-warm-gray hover:text-charcoal transition-colors">
              Log in
            </Link>
            <Link href="/onboard" className="text-sm text-warm-gray hover:text-charcoal transition-colors">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
