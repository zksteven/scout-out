'use client';

import { useState } from 'react';
import { CATEGORIES } from '@/lib/constants/categories';

interface Props {
  selectedCategories: string[];
  selectedSubcategories: Record<string, string[]>;
  onChange: (categories: string[], subcategories: Record<string, string[]>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function CategoriesStep({
  selectedCategories,
  selectedSubcategories,
  onChange,
  onNext,
  onBack,
}: Props) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  function toggleCategory(key: string) {
    const isSelected = selectedCategories.includes(key);
    let newCategories: string[];
    const newSubcategories = { ...selectedSubcategories };

    if (isSelected) {
      newCategories = selectedCategories.filter((c) => c !== key);
      delete newSubcategories[key];
      setExpandedCategory(null);
    } else {
      newCategories = [...selectedCategories, key];
      setExpandedCategory(key);
    }

    onChange(newCategories, newSubcategories);
  }

  function toggleSubcategory(categoryKey: string, sub: string) {
    const current = selectedSubcategories[categoryKey] || [];
    const newSubs = current.includes(sub)
      ? current.filter((s) => s !== sub)
      : [...current, sub];

    onChange(selectedCategories, {
      ...selectedSubcategories,
      [categoryKey]: newSubs,
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What are you into?</h2>
        <p className="mt-2 text-gray-600">
          Pick categories that interest you. Tap to expand and choose specifics.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(CATEGORIES).map(([key, cat]) => {
          const isSelected = selectedCategories.includes(key);
          const isExpanded = expandedCategory === key;

          return (
            <div key={key} className="col-span-1">
              <button
                onClick={() => {
                  if (isSelected && !isExpanded) {
                    setExpandedCategory(key);
                  } else if (isSelected && isExpanded) {
                    setExpandedCategory(null);
                  } else {
                    toggleCategory(key);
                  }
                }}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <span className="text-2xl">{cat.icon}</span>
                <p className={`mt-1 font-medium text-sm ${isSelected ? 'text-blue-700' : 'text-gray-900'}`}>
                  {cat.label}
                </p>
                {isSelected && (
                  <p className="text-xs text-blue-500 mt-0.5">
                    {selectedSubcategories[key]?.length || 0} selected
                  </p>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Subcategory expansion */}
      {expandedCategory && selectedCategories.includes(expandedCategory) && (
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-3">
            What kind of {CATEGORIES[expandedCategory].label.toLowerCase()}?
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES[expandedCategory].subcategories.map((sub) => {
              const isSubSelected = selectedSubcategories[expandedCategory]?.includes(sub);
              return (
                <button
                  key={sub}
                  onClick={() => toggleSubcategory(expandedCategory, sub)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isSubSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={selectedCategories.length === 0}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
