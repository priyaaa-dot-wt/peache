-- Run after supabase-newsletter.sql. Lets admins (only) read the subscriber list.
grant select on public.newsletter_subscribers to authenticated;
drop policy if exists "admins read subscribers" on public.newsletter_subscribers;
create policy "admins read subscribers" on public.newsletter_subscribers for select to authenticated using (public.is_admin());
