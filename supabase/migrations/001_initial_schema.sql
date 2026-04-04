-- Scout Out: Initial Schema
-- Run this migration against your Supabase project

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================================
-- USERS
-- ============================================================================
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  location_metro text not null,
  subscription_status text not null default 'free_trial'
    check (subscription_status in ('free_trial', 'active', 'cancelled', 'expired')),
  stripe_customer_id text unique,
  trial_ends_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can read own data"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own data"
  on public.users for update
  using (auth.uid() = id);

create policy "Service role can insert users"
  on public.users for insert
  with check (true);

-- ============================================================================
-- USER PREFERENCES
-- ============================================================================
create table public.user_preferences (
  user_id uuid primary key references public.users(id) on delete cascade,
  categories jsonb not null default '[]'::jsonb,
  subcategories jsonb not null default '{}'::jsonb,
  experience_groups jsonb not null default '[]'::jsonb,
  free_text_preferences text,
  updated_at timestamptz not null default now()
);

alter table public.user_preferences enable row level security;

create policy "Users can read own preferences"
  on public.user_preferences for select
  using (auth.uid() = user_id);

create policy "Users can update own preferences"
  on public.user_preferences for update
  using (auth.uid() = user_id);

create policy "Service role can insert preferences"
  on public.user_preferences for insert
  with check (true);

-- ============================================================================
-- EVENTS
-- ============================================================================
create table public.events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  date date not null,
  time time,
  location text,
  venue text,
  category text not null,
  subcategory text,
  source_url text,
  metro_area text not null,
  price text,
  scraped_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;

create policy "Authenticated users can read events"
  on public.events for select
  using (auth.role() = 'authenticated');

-- Index for querying events by metro and date
create index idx_events_metro_date on public.events (metro_area, date);
create index idx_events_category on public.events (category);

-- ============================================================================
-- EMAIL LOG
-- ============================================================================
create table public.email_log (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  sent_at timestamptz not null default now(),
  opened_at timestamptz,
  events_included jsonb not null default '[]'::jsonb,
  subject_line text not null
);

alter table public.email_log enable row level security;

create policy "Users can read own email log"
  on public.email_log for select
  using (auth.uid() = user_id);

create policy "Service role can insert email log"
  on public.email_log for insert
  with check (true);

create index idx_email_log_user on public.email_log (user_id, sent_at desc);

-- ============================================================================
-- USER ENGAGEMENT
-- ============================================================================
create table public.user_engagement (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  event_id uuid references public.events(id) on delete set null,
  email_id uuid references public.email_log(id) on delete set null,
  action text not null check (action in ('open', 'click')),
  category text,
  timestamp timestamptz not null default now()
);

alter table public.user_engagement enable row level security;

create policy "Users can read own engagement"
  on public.user_engagement for select
  using (auth.uid() = user_id);

create policy "Service role can insert engagement"
  on public.user_engagement for insert
  with check (true);

create index idx_engagement_user on public.user_engagement (user_id, timestamp desc);

-- ============================================================================
-- UPDATED_AT TRIGGER for user_preferences
-- ============================================================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
  before update on public.user_preferences
  for each row execute function public.handle_updated_at();
