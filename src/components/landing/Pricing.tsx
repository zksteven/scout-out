const plans = [
  {
    name: 'Monthly',
    price: '$5',
    period: '/month',
    description: 'The price of one bad ticket you didn’t buy.',
    features: [
      'Weekly field notes, picked for you',
      'Your AI Scout learns from every click',
      'Cancel anytime',
    ],
    highlighted: false,
  },
  {
    name: 'Annual',
    price: '$50',
    period: '/year',
    description: 'Two months free — best value.',
    features: [
      'Everything in Monthly',
      'Save $10 per year',
      'Early access to new territories',
    ],
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-4 py-16 md:py-24 bg-paper">
      <div className="max-w-4xl mx-auto">
        <h2 className="display text-4xl md:text-5xl text-center text-pine mb-3">
          Simple pricing at launch
        </h2>
        <p className="notes text-center text-pine/75 mb-12 text-lg">
          The waitlist is free. When we launch, membership starts with a 14-day free trial.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg p-6 md:p-8 relative border-2 ${
                plan.highlighted
                  ? 'bg-pine text-paper border-pine'
                  : 'bg-white border-trail text-pine-deep'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 border-2 border-clay bg-paper text-clay text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-md">
                  Best value
                </span>
              )}
              <h3 className="display text-2xl tracking-[0.04em]">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="display text-5xl">{plan.price}</span>
                <span className={`ml-1 ${plan.highlighted ? 'text-paper/60' : 'text-ink-soft'}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`notes italic mt-2 ${plan.highlighted ? 'text-paper/75' : 'text-ink-soft'}`}>
                {plan.description}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      className={`mt-1.5 w-2 h-2 flex-none rotate-45 ${
                        plan.highlighted ? 'bg-marigold' : 'bg-clay'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={plan.highlighted ? 'text-paper/90' : 'text-pine-deep'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`display mt-8 block w-full py-3 rounded-md text-center text-sm tracking-[0.14em] transition-colors border-2 ${
                  plan.highlighted
                    ? 'bg-marigold border-marigold text-pine-deep hover:bg-paper hover:border-paper'
                    : 'bg-pine border-pine text-paper hover:bg-pine-deep'
                }`}
              >
                Join the waitlist
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
