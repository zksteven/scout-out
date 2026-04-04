const steps = [
  {
    number: '1',
    title: 'Tell us what you love',
    description:
      'Pick your interests — music, comedy, food, outdoor adventures — and who you like to go with.',
  },
  {
    number: '2',
    title: 'We scout your city',
    description:
      'Our AI scours local listings to find events that match your taste, not just what\'s popular.',
  },
  {
    number: '3',
    title: 'Get your weekly email',
    description:
      'Every week, a short curated list lands in your inbox. Like a friend who always knows what\'s happening.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          How it works
        </h2>
        <p className="text-center text-gray-600 mb-12 md:mb-16 text-lg">
          Three steps to never miss out again.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-lg mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
