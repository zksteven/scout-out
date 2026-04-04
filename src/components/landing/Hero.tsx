import Link from 'next/link';

export default function Hero() {
  return (
    <section className="px-4 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
          Your personal events scout,{' '}
          <span className="text-blue-600">delivered weekly.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Stop scrolling through event listings. Tell us what you love, and we&apos;ll
          send you a short, curated email every week with the best things happening
          near you.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/onboard"
            className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 transition-colors text-center"
          >
            Start Your Free Trial
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-3.5 border border-gray-300 text-gray-700 rounded-full font-semibold text-lg hover:border-gray-400 transition-colors text-center"
          >
            See How It Works
          </a>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
