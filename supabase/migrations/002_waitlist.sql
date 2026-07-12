-- Waitlist for pre-launch email capture on the landing page.
create table public.waitlist (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  metro text,
  source text not null default 'landing',
  created_at timestamptz not null default now()
);

-- Service-role access only: RLS on, no policies.
alter table public.waitlist enable row level security;

create index idx_waitlist_created_at on public.waitlist (created_at);
