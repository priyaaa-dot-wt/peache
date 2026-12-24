-- Run once in Supabase > SQL Editor BEFORE using the new admin page.
alter table public.orders add column if not exists admin_note text check (admin_note is null or length(admin_note) <= 1000);
drop policy if exists "visitors place orders" on public.orders;
create policy "visitors place orders" on public.orders for insert to anon
  with check (status='under_review' and payment_link is null and courier is null and awb is null and delivery_date is null and admin_note is null);
