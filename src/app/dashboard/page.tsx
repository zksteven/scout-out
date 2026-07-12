import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { CATEGORIES, EXPERIENCE_GROUPS } from '@/lib/constants/categories';
import type { User, UserPreferences, EmailLog } from '@/lib/supabase/types';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser!.id)
    .single<User>();

  const { data: preferences } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', authUser!.id)
    .single<UserPreferences>();

  const { data: emails } = await supabase
    .from('email_log')
    .select('*')
    .eq('user_id', authUser!.id)
    .order('sent_at', { ascending: false })
    .limit(10)
    .returns<EmailLog[]>();

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Profile not found. <Link href="/onboard" className="text-clay underline">Complete onboarding</Link></p>
      </div>
    );
  }

  // Server component renders once per request, so reading the clock is safe here.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const trialDaysLeft = profile.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(profile.trial_ends_at).getTime() - now) / (1000 * 60 * 60 * 24)))
    : 0;

  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-white border-b border-trail px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-pine-deep">Scout Out</Link>
          <div className="flex items-center gap-4">
            <Link href="/settings" className="text-sm text-ink-soft hover:text-pine-deep">Settings</Link>
            <form action="/auth/callback?redirect=/" method="get">
              <button type="submit" className="text-sm text-ink-soft hover:text-pine">Log out</button>
            </form>
          </div>
        </div>
      </header>

      <main className="px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Greeting */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-pine-deep">
              Hey, {profile.name.split(' ')[0]}!
            </h1>
          </div>

          {/* Subscription Status */}
          <div className={`rounded-xl p-4 md:p-6 border ${
            profile.subscription_status === 'active'
              ? 'bg-green-50 border-green-200'
              : profile.subscription_status === 'free_trial'
              ? 'bg-paper-deep border-marigold'
              : 'bg-yellow-50 border-yellow-200'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-semibold text-pine-deep">
                  {profile.subscription_status === 'active' && 'Active Subscription'}
                  {profile.subscription_status === 'free_trial' && `Free Trial — ${trialDaysLeft} days left`}
                  {profile.subscription_status === 'past_due' && 'Payment Past Due'}
                  {profile.subscription_status === 'cancelled' && 'Subscription Cancelled'}
                  {profile.subscription_status === 'expired' && 'Subscription Expired'}
                </p>
                <p className="text-sm text-ink-soft mt-0.5">
                  {profile.subscription_status === 'free_trial'
                    ? 'Upgrade anytime to keep your curated emails coming.'
                    : profile.subscription_status === 'active'
                    ? 'Your weekly emails are active.'
                    : profile.subscription_status === 'past_due'
                    ? 'Update your payment method to keep your weekly emails coming.'
                    : 'Resubscribe to get your curated emails back.'}
                </p>
              </div>
              <Link
                href="/settings"
                className="px-4 py-2 bg-white border border-trail rounded-lg text-sm font-medium text-pine hover:bg-paper transition-colors text-center"
              >
                Manage Subscription
              </Link>
            </div>
          </div>

          {/* Preferences Summary */}
          {preferences && (
            <div className="bg-white rounded-xl border border-trail p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-pine-deep">Your Preferences</h2>
                <Link href="/settings" className="text-sm text-clay hover:underline">Edit</Link>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-ink-soft uppercase tracking-wide mb-1">Interests</p>
                  <div className="flex flex-wrap gap-1.5">
                    {preferences.categories.map((key: string) => (
                      <span key={key} className="px-2.5 py-1 bg-paper-deep text-clay-deep rounded-full text-xs font-medium">
                        {CATEGORIES[key]?.icon} {CATEGORIES[key]?.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-soft uppercase tracking-wide mb-1">Going With</p>
                  <div className="flex flex-wrap gap-1.5">
                    {preferences.experience_groups.map((id: string) => {
                      const group = EXPERIENCE_GROUPS.find((g) => g.id === id);
                      return (
                        <span key={id} className="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                          {group?.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-soft uppercase tracking-wide mb-1">Location</p>
                  <p className="text-sm text-pine">{profile.location_metro}</p>
                </div>
              </div>
            </div>
          )}

          {/* Past Emails */}
          <div className="bg-white rounded-xl border border-trail p-4 md:p-6">
            <h2 className="text-lg font-semibold text-pine-deep mb-4">Past Emails</h2>
            {emails && emails.length > 0 ? (
              <ul className="divide-y divide-trail">
                {emails.map((email) => (
                  <li key={email.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-pine-deep">{email.subject_line}</p>
                      <p className="text-xs text-ink-soft">
                        {new Date(email.sent_at).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    {email.opened_at && (
                      <span className="text-xs text-green-600 font-medium">Opened</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-soft">
                No emails sent yet. Your first curated email is on its way!
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
