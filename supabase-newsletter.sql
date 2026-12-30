-- Run once in Supabase > SQL Editor. Visitors can only ADD an email; they cannot read the list.
create table if not exists public.newsletter_subscribers(
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and length(email) <= 120 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  created_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
grant insert on public.newsletter_subscribers to anon, authenticated;
drop policy if exists "visitors subscribe" on public.newsletter_subscribers;
create policy "visitors subscribe" on public.newsletter_subscribers for insert to anon, authenticated with check (true);
