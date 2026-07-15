'use client';

import { useState } from 'react';
import { CATEGORIES, INTEREST_CATEGORIES, METRO_AREAS } from '@/lib/constants/categories';

type Status = 'idle' | 'loading' | 'done' | 'already' | 'error';
type Step = 'categories' | 'email';

export default function WaitlistForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [step, setStep] = useState<Step>('categories');
  const [categories, setCategories] = useState<string[]>([]);
  const [subcategories, setSubcategories] = useState<Record<string, string[]>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [metro, setMetro] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const isDark = variant === 'dark';

  function toggleCategory(key: string) {
    const isSelected = categories.includes(key);
    if (isSelected) {
      setCategories(categories.filter((c) => c !== key));
      const newSubs = { ...subcategories };
      delete newSubs[key];
      setSubcategories(newSubs);
      setExpandedCategory(null);
    } else {
      setCategories([...categories, key]);
      setExpandedCategory(key);
    }
  }

  function toggleSubcategory(categoryKey: string, sub: string) {
    const current = subcategories[categoryKey] || [];
    const newSubs = current.includes(sub)
      ? current.filter((s) => s !== sub)
      : [...current, sub];
    setSubcategories({ ...subcategories, [categoryKey]: newSubs });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, metro: metro || null, company, categories, subcategories }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setError(data.error || 'Something went wrong. Try again in a minute?');
        return;
      }
      setStatus(data.alreadyJoined ? 'already' : 'done');
    } catch {
      setStatus('error');
      setError('Something went wrong. Try again in a minute?');
    }
  }

  if (status === 'done' || status === 'already') {
    return (
      <div
        className={`notes text-lg italic ${isDark ? 'text-paper' : 'text-pine'}`}
        role="status"
      >
        {status === 'already'
          ? 'You’re already on the list — Scout hasn’t forgotten you.'
          : 'You’re on the list. Scout will write when the trail opens.'}
      </div>
    );
  }

  if (step === 'categories') {
    return (
      <div className={`w-full max-w-xl rounded-md border-2 p-4 sm:p-5 ${isDark ? 'border-paper bg-pine-deep' : 'border-pine bg-white'}`}>
        <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-paper' : 'text-pine'}`}>
          What are you into?
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(INTEREST_CATEGORIES).map(([key, cat]) => {
            const isSelected = categories.includes(key);
            const isExpanded = expandedCategory === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (isSelected && !isExpanded) {
                    setExpandedCategory(key);
                  } else if (isSelected && isExpanded) {
                    setExpandedCategory(null);
                  } else {
                    toggleCategory(key);
                  }
                }}
                className={`p-2.5 rounded-lg border-2 text-left transition-all ${
                  isSelected
                    ? 'border-clay bg-paper-deep'
                    : isDark
                      ? 'border-paper/30 hover:border-paper bg-transparent'
                      : 'border-trail hover:border-pine bg-white'
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <p className={`mt-0.5 font-medium text-xs ${isSelected ? 'text-clay-deep' : isDark ? 'text-paper' : 'text-pine-deep'}`}>
                  {cat.label}
                </p>
              </button>
            );
          })}
        </div>

        {expandedCategory && categories.includes(expandedCategory) && (
          <div className={`mt-3 rounded-lg p-3 border ${isDark ? 'border-paper/30' : 'border-trail'}`}>
            <p className={`text-xs font-medium mb-2 ${isDark ? 'text-paper/80' : 'text-pine'}`}>
              What kind of {CATEGORIES[expandedCategory].label.toLowerCase()}?
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES[expandedCategory].subcategories.map((sub) => {
                const isSubSelected = subcategories[expandedCategory]?.includes(sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => toggleSubcategory(expandedCategory, sub)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      isSubSelected
                        ? 'bg-clay text-white'
                        : isDark
                          ? 'bg-transparent border border-paper/30 text-paper hover:border-marigold'
                          : 'bg-white border border-trail text-pine hover:border-marigold'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          disabled={categories.length === 0}
          onClick={() => setStep('email')}
          className="display mt-4 w-full py-3 bg-clay text-white rounded-md text-sm tracking-[0.14em] hover:bg-clay-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-xl">
      <div
        className={`flex flex-col sm:flex-row rounded-md overflow-hidden border-2 ${
          isDark ? 'border-paper bg-paper' : 'border-pine bg-white'
        }`}
      >
        <label htmlFor={`waitlist-email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`waitlist-email-${variant}`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 px-4 py-3 text-pine-deep bg-white text-base outline-none min-w-0"
        />
        <label htmlFor={`waitlist-metro-${variant}`} className="sr-only">
          Your city (optional)
        </label>
        <select
          id={`waitlist-metro-${variant}`}
          value={metro}
          onChange={(e) => setMetro(e.target.value)}
          className="px-3 py-3 text-sm bg-paper-deep text-pine-deep border-t-2 sm:border-t-0 sm:border-l-2 border-pine/20 outline-none"
        >
          <option value="">Your city (optional)</option>
          {METRO_AREAS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        {/* Honeypot — bots fill it, humans never see it */}
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="display bg-pine text-paper px-6 py-3 text-sm tracking-[0.14em] hover:bg-pine-deep transition-colors disabled:opacity-60"
        >
          {status === 'loading' ? 'Adding you…' : 'Join the waitlist'}
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep('categories')}
          className={`text-xs font-semibold underline ${isDark ? 'text-paper/70 hover:text-paper' : 'text-ink-soft hover:text-pine'}`}
        >
          Back to interests
        </button>
        {status === 'error' && (
          <p className={`text-sm ${isDark ? 'text-marigold' : 'text-clay'}`} role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
