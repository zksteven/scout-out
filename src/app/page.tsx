import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Pricing from '@/components/landing/Pricing';
import WaitlistForm from '@/components/landing/WaitlistForm';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-paper">
      {/* Header */}
      <header className="px-4 py-4 md:py-5 border-b-2 border-pine bg-paper relative z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="display text-2xl md:text-3xl text-pine tracking-[0.04em]">
            Scout<span className="text-clay"> Out</span>
          </Link>
          <nav className="flex items-center gap-4 md:gap-6">
            <a
              href="#how-it-works"
              className="hidden sm:inline text-sm font-semibold text-pine/70 hover:text-pine transition-colors"
            >
              How it works
            </a>
            <a
              href="#pricing"
              className="hidden sm:inline text-sm font-semibold text-pine/70 hover:text-pine transition-colors"
            >
              Pricing
            </a>
            <Link
              href="/auth/login"
              className="text-sm font-semibold text-pine/70 hover:text-pine transition-colors"
            >
              Log in
            </Link>
            <a
              href="#waitlist"
              className="display px-4 py-2 bg-clay text-paper rounded-md text-sm tracking-[0.12em] hover:bg-clay-deep transition-colors"
            >
              Get early access
            </a>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Pricing />

        {/* Final CTA */}
        <section className="px-4 py-16 md:py-24 bg-pine text-paper">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="display text-4xl md:text-5xl text-paper mb-4">Ready to get out more?</h2>
            <p className="notes text-paper/75 text-lg mb-8 leading-relaxed">
              Join the waitlist and your AI Scout will write the moment your city opens.
            </p>
            <div className="flex justify-center">
              <WaitlistForm variant="dark" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-4 py-8 border-t-2 border-trail bg-paper">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-soft">
            &copy; {new Date().getFullYear()} Scout Out · Curated by AI, honestly.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-ink-soft hover:text-pine transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-ink-soft hover:text-pine transition-colors">
              Terms
            </Link>
            <Link href="/auth/login" className="text-sm text-ink-soft hover:text-pine transition-colors">
              Log in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
