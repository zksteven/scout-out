import WaitlistForm from './WaitlistForm';

export default function Hero() {
  return (
    <section id="waitlist" className="relative px-4 pt-14 pb-20 md:pt-20 md:pb-28 bg-paper overflow-hidden">
      {/* Topographic contour backdrop */}
      <svg
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g fill="none" stroke="#D8CEB4" strokeWidth="1.5">
          <path d="M-40,520 C240,400 420,560 720,440 S1140,330 1260,390" />
          <path d="M-40,440 C210,310 450,470 750,350 S1110,250 1260,300" />
          <path d="M-40,360 C180,220 480,390 780,260 S1080,170 1260,215" />
          <path d="M-40,280 C165,140 510,310 810,175 S1050,95 1260,140" />
          <path d="M-40,200 C150,70 540,230 840,95 S1020,25 1260,70" />
        </g>
      </svg>

      <div className="relative max-w-3xl mx-auto text-center">
        <span className="inline-block border-2 border-clay text-clay rounded-md px-3 py-1 text-[11px] font-bold tracking-[0.22em] uppercase -rotate-2 bg-paper/85">
          Scouted &amp; verified · by AI
        </span>

        <h1 className="display text-5xl md:text-6xl lg:text-7xl text-pine mt-6 mb-5">
          Get out this weekend, <span className="text-clay">made easy</span>
        </h1>

        <div className="flex items-center gap-3 max-w-xs mx-auto mb-6" aria-hidden="true">
          <span className="flex-1 h-0.5 bg-pine" />
          <span className="w-2 h-2 bg-marigold rotate-45" />
          <span className="flex-1 h-0.5 bg-pine" />
        </div>

        <p className="notes text-lg md:text-xl text-pine/80 max-w-2xl mx-auto leading-relaxed mb-9">
          Tell Scout what you&apos;re into, and every week you&apos;ll get a
          handful of options picked just for you — not a generic events list.
          Scout reads every listing in Minneapolis so you don&apos;t have to,
          and sends only what fits your taste.
        </p>

        <div className="flex justify-center mb-4">
          <WaitlistForm variant="light" />
        </div>
        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-ink-soft mb-14">
          First territory: Minneapolis · Free while we scout
        </p>

        {/* Sample field notes email */}
        <div className="relative max-w-md mx-auto text-left">
          <div className="absolute inset-0 translate-y-2 translate-x-2 rounded-lg bg-trail opacity-60" />
          <div className="relative bg-paper border-2 border-pine rounded-lg overflow-hidden">
            <div className="px-5 py-3 bg-pine">
              <p className="display text-paper text-lg tracking-[0.06em] flex items-baseline justify-between">
                Field Notes <span className="text-marigold text-sm">№ 1 · Minneapolis</span>
              </p>
            </div>
            <div className="px-5 py-5 text-sm text-pine-deep">
              <p className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-ink-soft mb-3">
                Week of July 11 · Conditions: perfect patio weather
              </p>
              <p className="notes mb-4">
                Hey Sarah — I read 412 listings this week. These three made the cut:
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="display flex-none w-8 h-8 rounded-full border-2 border-pine bg-marigold flex items-center justify-center text-sm">1</span>
                  <div>
                    <p className="font-bold">Eliza McLaughlin Quartet</p>
                    <p className="text-xs text-ink-soft mt-0.5">Icehouse · Fri 8pm · Jazz · $15</p>
                    <p className="notes text-[13px] mt-1">
                      <span className="font-sans text-[10px] font-bold tracking-[0.14em] text-clay">WORTH IT — </span>
                      small room, big sound. You starred two jazz nights last month; this beats both.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="display flex-none w-8 h-8 rounded-full border-2 border-pine bg-marigold flex items-center justify-center text-sm">2</span>
                  <div>
                    <p className="font-bold">Loppet Trail Loop + Bonfire</p>
                    <p className="text-xs text-ink-soft mt-0.5">Theodore Wirth · Sat 7pm · Outdoor · Free</p>
                    <p className="notes text-[13px] mt-1">
                      <span className="font-sans text-[10px] font-bold tracking-[0.14em] text-clay">WORTH IT — </span>
                      the once-a-summer kind of night you&apos;ll still mention in October.
                    </p>
                  </div>
                </div>
              </div>
              <p className="notes italic mt-5 pt-4 border-t border-trail">
                Get out there,<br />
                <span className="not-italic font-bold">— your Scout</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
