'use client';

import { EXPERIENCE_GROUPS } from '@/lib/constants/categories';

interface Props {
  selected: string[];
  onChange: (groups: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ExperienceGroupsStep({ selected, onChange, onNext, onBack }: Props) {
  function toggle(id: string) {
    if (selected.includes(id)) {
      onChange(selected.filter((g) => g !== id));
    } else {
      onChange([...selected, id]);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="display text-3xl md:text-4xl text-pine">Who are you going with?</h2>
        <p className="mt-2 text-ink-soft">
          Select all that apply — your Scout matches the vibe, not just the category.
        </p>
      </div>

      <div className="space-y-3">
        {EXPERIENCE_GROUPS.map((group) => {
          const isSelected = selected.includes(group.id);
          return (
            <button
              key={group.id}
              onClick={() => toggle(group.id)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-pine bg-paper-deep'
                  : 'border-trail hover:border-trail bg-white'
              }`}
            >
              <p className={`font-semibold ${isSelected ? 'text-clay-deep' : 'text-pine-deep'}`}>
                {group.label}
              </p>
              <p className="text-sm text-ink-soft mt-0.5">{group.description}</p>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-trail text-pine rounded-lg font-semibold hover:bg-paper transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={selected.length === 0}
          className="flex-1 py-3 bg-clay text-white rounded-lg font-semibold hover:bg-clay-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
