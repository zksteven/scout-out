import Link from 'next/link';

const plans = [
  {
    name: 'Monthly',
    price: '$5',
    period: '/month',
    description: 'Perfect for trying it out.',
    features: [
      'Weekly curated email',
      'Personalized to your interests',
      'Click tracking & preference learning',
      'Cancel anytime',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Annual',
    price: '$50',
    period: '/year',
    description: 'Save 17% — best value.',
    features: [
      'Everything in Monthly',
      'Save $10 per year',
      'Early access to new features',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-4 py-16 md:py-24 bg-cream">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl text-center text-charcoal mb-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontWeight: 700 }}
        >
          Simple pricing
        </h2>
        <p className="text-center text-warm-gray mb-12 text-lg">
          Start with a 14-day free trial. No credit card required.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 md:p-8 relative ${
                plan.highlighted
                  ? 'bg-forest text-white'
                  : 'bg-white border-2 border-warm-border text-charcoal'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Best Value
                </span>
              )}
              <h3 className={`text-xl font-semibold ${plan.highlighted ? 'text-white' : 'text-charcoal'}`}>
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline">
                <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-charcoal'}`}>
                  {plan.price}
                </span>
                <span className={`ml-1 ${plan.highlighted ? 'text-white/60' : 'text-warm-gray'}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`mt-2 ${plan.highlighted ? 'text-white/75' : 'text-warm-gray'}`}>
                {plan.description}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <svg
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-amber' : 'text-amber'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className={plan.highlighted ? 'text-white/90' : 'text-charcoal'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/onboard"
                className="mt-8 block w-full py-3 rounded-lg font-semibold text-center transition-colors bg-amber text-white hover:bg-amber-dark"
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
