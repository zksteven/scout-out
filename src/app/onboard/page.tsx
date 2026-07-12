'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import StepIndicator from '@/components/onboard/StepIndicator';
import BasicInfoStep from '@/components/onboard/BasicInfoStep';
import CategoriesStep from '@/components/onboard/CategoriesStep';
import ExperienceGroupsStep from '@/components/onboard/ExperienceGroupsStep';
import FreeTextStep from '@/components/onboard/FreeTextStep';
import ReviewStep from '@/components/onboard/ReviewStep';

interface OnboardData {
  name: string;
  email: string;
  location_metro: string;
  categories: string[];
  subcategories: Record<string, string[]>;
  experience_groups: string[];
  free_text_preferences: string;
}

export default function OnboardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<OnboardData>({
    name: '',
    email: '',
    location_metro: '',
    categories: [],
    subcategories: {},
    experience_groups: [],
    free_text_preferences: '',
  });

  async function handleSubmit() {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || 'Something went wrong');
      }

      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="px-4 py-4 bg-paper border-b-2 border-pine">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link href="/" className="display text-2xl text-pine tracking-[0.04em]">
            Scout<span className="text-clay"> Out</span>
          </Link>
          <Link href="/auth/login" className="text-sm text-ink-soft hover:text-pine">
            Already have an account?
          </Link>
        </div>
      </header>

      <main className="px-4 py-8 md:py-12">
        <div className="max-w-lg mx-auto">
          <StepIndicator currentStep={step} />

          <div className="bg-white rounded-2xl shadow-sm border border-trail p-6 md:p-8">
            {step === 1 && (
              <BasicInfoStep
                data={{ name: data.name, email: data.email, location_metro: data.location_metro }}
                onChange={(info) => setData({ ...data, ...info })}
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <CategoriesStep
                selectedCategories={data.categories}
                selectedSubcategories={data.subcategories}
                onChange={(categories, subcategories) =>
                  setData({ ...data, categories, subcategories })
                }
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}

            {step === 3 && (
              <ExperienceGroupsStep
                selected={data.experience_groups}
                onChange={(groups) => setData({ ...data, experience_groups: groups })}
                onNext={() => setStep(4)}
                onBack={() => setStep(2)}
              />
            )}

            {step === 4 && (
              <FreeTextStep
                value={data.free_text_preferences}
                onChange={(val) => setData({ ...data, free_text_preferences: val })}
                onNext={() => setStep(5)}
                onBack={() => setStep(3)}
              />
            )}

            {step === 5 && (
              <ReviewStep
                data={data}
                onSubmit={handleSubmit}
                onBack={() => setStep(4)}
                loading={loading}
                error={error}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
