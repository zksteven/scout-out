-- Pipeline support: unsubscribe tracking, scrape dedup, richer billing states.

-- One-click unsubscribe from the weekly email.
alter table public.users add column unsubscribed_at timestamptz;

-- Allow past_due from Stripe subscription webhooks.
alter table public.users drop constraint users_subscription_status_check;
alter table public.users add constraint users_subscription_status_check
  check (subscription_status in ('free_trial', 'active', 'past_due', 'cancelled', 'expired'));

-- The weekly batch counts prior sends per member (issue numbers, idempotency).
create index idx_email_log_user_id on public.email_log (user_id);

-- Scraper upsert target: the same listing scraped twice must not duplicate.
-- Plain columns (scraper writes venue '' rather than null) so PostgREST
-- on_conflict can address the index.
create unique index idx_events_dedup
  on public.events (metro_area, title, date, venue);
