const steps = [
  {
    number: '1',
    title: 'Tell your Scout what you love',
    description:
      'Pick your interests — live music, comedy, food, the outdoors — and who you like to go with. Two minutes, once.',
  },
  {
    number: '2',
    title: 'The AI reads everything',
    description:
      'Scout reads every listing from the sources locals trust — venues, parks, papers — and keeps only what fits your taste. It’s AI: no human could read it all. That’s the point.',
  },
  {
    number: '3',
    title: 'You get the field notes',
    description:
      'Every Thursday: three to five finds, each with an honest one-liner on why it’s worth your evening. Click what you like — your Scout learns.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-16 md:py-24 bg-pine text-paper">
      <div className="max-w-4xl mx-auto">
        <h2 className="display text-4xl md:text-5xl text-center text-paper mb-3">
          How the scouting works
        </h2>
        <p className="notes text-center text-paper/70 mb-12 md:mb-16 text-lg italic">
          We scout the sources so you can get out.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-paper text-pine-deep border-2 border-pine-deep rounded-lg p-7 flex flex-col gap-4"
            >
              <div className="display w-10 h-10 rounded-full border-2 border-pine bg-marigold flex items-center justify-center text-lg">
                {step.number}
              </div>
              <div>
                <h3 className="display text-xl tracking-[0.04em] mb-2">{step.title}</h3>
                <p className="notes text-[15px] leading-relaxed text-pine/85">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
