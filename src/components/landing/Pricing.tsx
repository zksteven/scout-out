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
    <section id="pricing" className="px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Simple pricing
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Start with a 14-day free trial. No credit card required.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 md:p-8 border-2 ${
                plan.highlighted
                  ? 'border-blue-600 bg-blue-50/50 relative'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Best Value
                </span>
              )}
              <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-500 ml-1">{plan.period}</span>
              </div>
              <p className="mt-2 text-gray-600">{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-gray-700">
                    <svg
                      className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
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
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/onboard"
                className={`mt-8 block w-full py-3 rounded-full font-semibold text-center transition-colors ${
                  plan.highlighted
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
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
