import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Pricing from '@/components/landing/Pricing';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 py-4 md:py-6 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl md:text-2xl font-bold text-gray-900">
            Scout Out
          </Link>
          <nav className="flex items-center gap-4 md:gap-6">
            <a href="#how-it-works" className="hidden sm:inline text-sm text-gray-600 hover:text-gray-900">
              How it Works
            </a>
            <a href="#pricing" className="hidden sm:inline text-sm text-gray-600 hover:text-gray-900">
              Pricing
            </a>
            <Link
              href="/auth/login"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/onboard"
              className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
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
        <section className="px-4 py-16 md:py-24 bg-gray-900 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to get out more?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join Scout Out and start discovering the best events in your city, curated just for you.
            </p>
            <Link
              href="/onboard"
              className="inline-block px-8 py-3.5 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Start Your Free Trial
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-4 py-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Scout Out. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/auth/login" className="text-sm text-gray-500 hover:text-gray-700">
              Log in
            </Link>
            <Link href="/onboard" className="text-sm text-gray-500 hover:text-gray-700">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
