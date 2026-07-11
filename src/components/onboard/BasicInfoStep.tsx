'use client';

import { METRO_AREAS } from '@/lib/constants/categories';

interface BasicInfoData {
  name: string;
  email: string;
  location_metro: string;
}

interface Props {
  data: BasicInfoData;
  onChange: (data: BasicInfoData) => void;
  onNext: () => void;
}

export default function BasicInfoStep({ data, onChange, onNext }: Props) {
  const isValid = data.name.trim() && data.email.trim() && data.location_metro;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Let&apos;s get to know you</h2>
        <p className="mt-2 text-gray-600">We&apos;ll use this to personalize your experience.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="First Last"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-base"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => onChange({ ...data, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-base"
          />
        </div>

        <div>
          <label htmlFor="metro" className="block text-sm font-medium text-gray-700 mb-1">
            Your metro area
          </label>
          <select
            id="metro"
            value={data.location_metro}
            onChange={(e) => onChange({ ...data, location_metro: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-base bg-white"
          >
            <option value="">Select your city</option>
            {METRO_AREAS.map((metro) => (
              <option key={metro} value={metro}>
                {metro}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!isValid}
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Continue
      </button>
    </div>
  );
}
