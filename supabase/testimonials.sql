-- Run after schema.sql in the Supabase SQL Editor.
begin;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 100),
  company text not null check (char_length(trim(company)) between 1 and 120),
  role text check (role is null or char_length(trim(role)) <= 100),
  email text not null check (char_length(email) <= 200 and position('@' in email) > 1),
  quote text not null check (char_length(trim(quote)) between 20 and 1200),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists testimonials_status_created_idx
  on public.testimonials(status, created_at desc);

alter table public.testimonials enable row level security;
revoke all on public.testimonials from anon, authenticated;
revoke select(email, consented_at) on public.testimonials from anon, authenticated;
grant select(id, name, company, role, quote, status, created_at) on public.testimonials to anon, authenticated;
grant update(status) on public.testimonials to authenticated;

drop policy if exists testimonials_public_approved_read on public.testimonials;
create policy testimonials_public_approved_read
  on public.testimonials for select to anon, authenticated
  using (status = 'approved');

drop policy if exists testimonials_admin_read on public.testimonials;
create policy testimonials_admin_read
  on public.testimonials for select to authenticated
  using (public.is_platform_admin());

drop policy if exists testimonials_admin_update on public.testimonials;
create policy testimonials_admin_update
  on public.testimonials for update to authenticated
  using (public.is_platform_admin())
  with check (public.is_platform_admin());

create or replace function public.admin_testimonials()
returns table (
  id uuid,
  name text,
  company text,
  role text,
  email text,
  quote text,
  status text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select t.id, t.name, t.company, t.role, t.email, t.quote, t.status, t.created_at
  from public.testimonials as t
  where public.is_platform_admin()
  order by t.created_at desc;
$$;

revoke all on function public.admin_testimonials() from public;
grant execute on function public.admin_testimonials() to authenticated;

create or replace function public.submit_testimonial(
  p_name text,
  p_company text,
  p_role text,
  p_email text,
  p_quote text,
  p_consent boolean
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_consent is not true
    or p_name is null or char_length(trim(p_name)) not between 1 and 100
    or p_company is null or char_length(trim(p_company)) not between 1 and 120
    or p_role is not null and char_length(trim(p_role)) > 100
    or p_email is null or char_length(trim(p_email)) > 200 or position('@' in p_email) < 2
    or p_quote is null or char_length(trim(p_quote)) not between 20 and 1200 then
    raise exception 'Please provide valid testimonial details and consent to publication.';
  end if;

  insert into public.testimonials(name, company, role, email, quote)
  values (
    trim(p_name),
    trim(p_company),
    nullif(trim(p_role), ''),
    lower(trim(p_email)),
    trim(p_quote)
  );
end;
$$;

revoke all on function public.submit_testimonial(text, text, text, text, text, boolean) from public;
grant execute on function public.submit_testimonial(text, text, text, text, text, boolean) to anon, authenticated;

commit;
