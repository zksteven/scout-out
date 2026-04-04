'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { CATEGORIES, EXPERIENCE_GROUPS, METRO_AREAS } from '@/lib/constants/categories';
import type { User, UserPreferences } from '@/lib/supabase/types';

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<User | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [message, setMessage] = useState('');

  // Editable state
  const [name, setName] = useState('');
  const [metro, setMetro] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [subcategories, setSubcategories] = useState<Record<string, string[]>>({});
  const [experienceGroups, setExperienceGroups] = useState<string[]>([]);
  const [freeText, setFreeText] = useState('');

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login?redirect=/settings');
        return;
      }

      const { data: p } = await supabase.from('users').select('*').eq('id', user.id).single<User>();
      const { data: prefs } = await supabase.from('user_preferences').select('*').eq('user_id', user.id).single<UserPreferences>();

      if (p) {
        setProfile(p);
        setName(p.name);
        setMetro(p.location_metro);
      }
      if (prefs) {
        setPreferences(prefs);
        setCategories(prefs.categories);
        setSubcategories(prefs.subcategories);
        setExperienceGroups(prefs.experience_groups);
        setFreeText(prefs.free_text_preferences || '');
      }
      setLoading(false);
    }
    load();
  }, [supabase, router]);

  async function handleSave() {
    setSaving(true);
    setMessage('');

    try {
      await fetch('/api/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          location_metro: metro,
          categories,
          subcategories,
          experience_groups: experienceGroups,
          free_text_preferences: freeText,
        }),
      });
      setMessage('Preferences saved!');
    } catch {
      setMessage('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function handleManageSubscription() {
    if (!profile?.stripe_customer_id) {
      // No Stripe customer yet — redirect to checkout
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
      return;
    }

    const res = await fetch('/api/stripe/portal', { method: 'POST' });
    const { url } = await res.json();
    if (url) window.location.href = url;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gray-900">Scout Out</Link>
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Settings</h1>

          {message && (
            <div className="p-3 bg-green-50 text-green-700 rounded-lg text-sm">{message}</div>
          )}

          {/* Account Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={profile?.email || ''}
                  disabled
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Metro Area</label>
                <select
                  value={metro}
                  onChange={(e) => setMetro(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                >
                  {METRO_AREAS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Interests</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {Object.entries(CATEGORIES).map(([key, cat]) => {
                const selected = categories.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => {
                      if (selected) {
                        setCategories(categories.filter((c) => c !== key));
                        const newSubs = { ...subcategories };
                        delete newSubs[key];
                        setSubcategories(newSubs);
                      } else {
                        setCategories([...categories, key]);
                      }
                    }}
                    className={`p-3 rounded-lg border-2 text-left transition-all text-sm ${
                      selected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span className={`ml-1 font-medium ${selected ? 'text-blue-700' : 'text-gray-700'}`}>
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Experience Groups */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Going With</h2>
            <div className="flex flex-wrap gap-2">
              {EXPERIENCE_GROUPS.map((group) => {
                const selected = experienceGroups.includes(group.id);
                return (
                  <button
                    key={group.id}
                    onClick={() => {
                      if (selected) {
                        setExperienceGroups(experienceGroups.filter((g) => g !== group.id));
                      } else {
                        setExperienceGroups([...experienceGroups, group.id]);
                      }
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Free Text */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Extra Details</h2>
            <textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              rows={3}
              placeholder="Tell us more about what you love..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>

          {/* Subscription Management */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Subscription</h2>
            <p className="text-sm text-gray-600 mb-4">
              Status: <span className="font-medium capitalize">{profile?.subscription_status?.replace('_', ' ')}</span>
            </p>
            <button
              onClick={handleManageSubscription}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {profile?.stripe_customer_id ? 'Manage Subscription' : 'Subscribe Now'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
