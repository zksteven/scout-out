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
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Who are you going with?</h2>
        <p className="mt-2 text-gray-600">
          Select all that apply. This helps us find the right vibe.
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
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <p className={`font-semibold ${isSelected ? 'text-blue-700' : 'text-gray-900'}`}>
                {group.label}
              </p>
              <p className="text-sm text-gray-500 mt-0.5">{group.description}</p>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={selected.length === 0}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
