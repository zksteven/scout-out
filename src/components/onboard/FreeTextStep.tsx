'use client';

interface Props {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function FreeTextStep({ value, onChange, onNext, onBack }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="display text-3xl md:text-4xl text-pine">Anything else?</h2>
        <p className="mt-2 text-ink-soft">
          Tell your Scout more about what you love. Optional, but the more it knows, the better it scouts.
        </p>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="E.g., I love discovering small jazz clubs, trying new restaurants in my neighborhood, and finding free outdoor events on weekends..."
        rows={5}
        className="w-full px-4 py-3 border border-trail rounded-lg focus:ring-2 focus:ring-clay focus:border-transparent outline-none text-base resize-none"
      />

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-trail text-pine rounded-lg font-semibold hover:bg-paper transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 bg-clay text-white rounded-lg font-semibold hover:bg-clay-deep transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
