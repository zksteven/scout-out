'use client';

import { useState } from 'react';
import { METRO_AREAS } from '@/lib/constants/categories';

type Status = 'idle' | 'loading' | 'done' | 'already' | 'error';

export default function WaitlistForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [email, setEmail] = useState('');
  const [metro, setMetro] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, metro: metro || null, company }),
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
        className={`notes text-lg italic ${variant === 'dark' ? 'text-paper' : 'text-pine'}`}
        role="status"
      >
        {status === 'already'
          ? 'You’re already on the list — your Scout hasn’t forgotten you.'
          : 'You’re on the list. Your AI Scout will write when the trail opens.'}
      </div>
    );
  }

  const isDark = variant === 'dark';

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
          {status === 'loading' ? 'Adding you…' : 'Start scouting'}
        </button>
      </div>
      {status === 'error' && (
        <p className={`mt-2 text-sm ${isDark ? 'text-marigold' : 'text-clay'}`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
