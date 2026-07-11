'use client';

import { CATEGORIES, EXPERIENCE_GROUPS } from '@/lib/constants/categories';

interface OnboardData {
  name: string;
  email: string;
  location_metro: string;
  categories: string[];
  subcategories: Record<string, string[]>;
  experience_groups: string[];
  free_text_preferences: string;
}

interface Props {
  data: OnboardData;
  onSubmit: () => void;
  onBack: () => void;
  loading: boolean;
  error: string;
}

export default function ReviewStep({ data, onSubmit, onBack, loading, error }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Looking good, {data.name.split(' ')[0]}!</h2>
        <p className="mt-2 text-gray-600">Review your preferences before we create your account.</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      <div className="space-y-4">
        {/* Basic Info */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Your Info</h3>
          <div className="space-y-1 text-sm">
            <p><span className="text-gray-500">Name:</span> {data.name}</p>
            <p><span className="text-gray-500">Email:</span> {data.email}</p>
            <p><span className="text-gray-500">Location:</span> {data.location_metro}</p>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {data.categories.map((key) => (
              <span
                key={key}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
              >
                {CATEGORIES[key]?.icon} {CATEGORIES[key]?.label}
              </span>
            ))}
          </div>
          {Object.entries(data.subcategories).some(([, subs]) => subs.length > 0) && (
            <div className="mt-3 space-y-1">
              {Object.entries(data.subcategories).map(([catKey, subs]) =>
                subs.length > 0 ? (
                  <p key={catKey} className="text-sm text-gray-600">
                    <span className="font-medium">{CATEGORIES[catKey]?.label}:</span>{' '}
                    {subs.join(', ')}
                  </p>
                ) : null
              )}
            </div>
          )}
        </div>

        {/* Experience Groups */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Going With</h3>
          <div className="flex flex-wrap gap-2">
            {data.experience_groups.map((id) => {
              const group = EXPERIENCE_GROUPS.find((g) => g.id === id);
              return (
                <span
                  key={id}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                >
                  {group?.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Free text */}
        {data.free_text_preferences && (
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Extra Details</h3>
            <p className="text-sm text-gray-700">{data.free_text_preferences}</p>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={loading}
          className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center">
        By creating an account, you agree to receive weekly emails from Scout Out.
        14-day free trial, no credit card required.
      </p>
    </div>
  );
}
