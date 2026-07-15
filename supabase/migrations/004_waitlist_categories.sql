-- Capture interest categories at waitlist signup so we start learning what
-- people want before launch.
alter table public.waitlist
  add column categories jsonb not null default '[]',
  add column subcategories jsonb not null default '{}';
