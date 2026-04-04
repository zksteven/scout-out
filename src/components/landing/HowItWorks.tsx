const steps = [
  {
    number: '01',
    title: 'Tell us what you love',
    description:
      'Pick your interests — music, comedy, food, outdoor adventures — and who you like to go with.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Compass icon */}
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We scout your city',
    description:
      "Our AI scours local listings to find events that match your taste, not just what's popular.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Search/magnifying glass icon */}
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Get your weekly email',
    description:
      "Every week, a short curated list lands in your inbox. Like a friend who always knows what's happening.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Envelope icon */}
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-16 md:py-24 bg-warm-muted">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl text-center text-charcoal mb-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontWeight: 700 }}
        >
          How it works
        </h2>
        <p className="text-center text-warm-gray mb-12 md:mb-16 text-lg">
          Three steps to never miss out again.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-cream border border-warm-border rounded-2xl p-7 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-warm-muted border border-warm-border flex items-center justify-center text-forest">
                  {step.icon}
                </div>
                <span className="text-sm font-semibold text-warm-border select-none" style={{ letterSpacing: '0.05em' }}>
                  {step.number}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-warm-gray leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
