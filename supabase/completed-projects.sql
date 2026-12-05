-- Run after schema.sql in the Supabase SQL Editor.
begin;

create table if not exists public.completed_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  category text not null check (char_length(btrim(category)) between 1 and 80),
  description text not null default '' check (char_length(description) <= 600),
  project_url text check (char_length(project_url) <= 2048 and project_url ~* '^https?://[^[:space:]]+$'),
  screenshot_path text not null unique check (screenshot_path ~ '^[0-9a-f-]{36}\.(jpg|png|webp)$'),
  created_at timestamptz not null default now()
);

alter table public.completed_projects enable row level security;
revoke all on public.completed_projects from anon, authenticated;
grant select on public.completed_projects to anon, authenticated;
grant insert (title, category, description, project_url, screenshot_path) on public.completed_projects to authenticated;

drop policy if exists completed_projects_public_read on public.completed_projects;
create policy completed_projects_public_read on public.completed_projects
  for select to anon, authenticated using (true);

drop policy if exists completed_projects_admin_insert on public.completed_projects;
create policy completed_projects_admin_insert on public.completed_projects
  for insert to authenticated with check (
    (select public.is_platform_admin()) and exists (
      select 1 from storage.objects
      where bucket_id = 'completed-projects' and name = screenshot_path
    )
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('completed-projects', 'completed-projects', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists completed_project_screenshots_admin_read on storage.objects;
create policy completed_project_screenshots_admin_read on storage.objects
  for select to authenticated using (
    bucket_id = 'completed-projects' and (select public.is_platform_admin())
  );

drop policy if exists completed_project_screenshots_admin_upload on storage.objects;
create policy completed_project_screenshots_admin_upload on storage.objects
  for insert to authenticated with check (
    bucket_id = 'completed-projects'
    and name ~ '^[0-9a-f-]{36}\.(jpg|png|webp)$'
    and (select public.is_platform_admin())
  );

drop policy if exists completed_project_screenshots_admin_cleanup on storage.objects;
create policy completed_project_screenshots_admin_cleanup on storage.objects
  for delete to authenticated using (
    bucket_id = 'completed-projects' and (select public.is_platform_admin())
    and not exists (select 1 from public.completed_projects where screenshot_path = storage.objects.name)
  );

commit;
