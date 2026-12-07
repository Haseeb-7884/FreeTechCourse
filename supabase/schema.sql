-- FreeTechCourses.com — Supabase schema
-- Run this whole file once in: Supabase Dashboard -> SQL Editor -> New query -> Run.
-- It is safe to run again (uses IF NOT EXISTS / OR REPLACE).

-- ---------------------------------------------------------------------------
-- Profiles: one row per signed-up user. The `role` decides admin access.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text,
  full_name  text,
  role       text not null default 'user' check (role in ('user', 'editor', 'admin')),
  created_at timestamptz not null default now()
);

-- Create a profile automatically when someone signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper used by the security rules below.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'editor'));
$$;

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------
create table if not exists public.courses (
  id             integer primary key,
  title          text not null,
  category       text not null,
  level          text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  description    text not null,
  skills         text,
  outcomes       jsonb not null default '[]',   -- ["Explain ...", ...]
  modules        jsonb not null default '[]',   -- [["Title", "Blurb"], ...]
  project        text,
  prerequisites  text,
  hours_label    text,
  lesson_count   integer not null default 8,
  total_minutes  integer not null default 0,
  featured       boolean not null default false,
  published      boolean not null default false, -- true = lessons are live
  release_on     date,                           -- planned unlock date
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.lessons (
  id         bigint generated always as identity primary key,
  course_id  integer not null references public.courses (id) on delete cascade,
  position   integer not null,                  -- 1-based order inside the course
  title      text not null,
  minutes    integer not null default 5,
  body       jsonb not null default '[]',       -- array of blocks: "H:..", "CODE:..", "LIST:a|b", plain text
  sources    jsonb not null default '[]',       -- [["Label", "https://..."], ...]
  unique (course_id, position)
);

create table if not exists public.quiz_questions (
  id              bigint generated always as identity primary key,
  course_id       integer not null references public.courses (id) on delete cascade,
  lesson_position integer not null,
  position        integer not null,
  question        text not null,
  options         jsonb not null,               -- ["A", "B", "C", "D"]
  correct_index   integer not null check (correct_index between 0 and 3),
  explanation     text,
  unique (course_id, lesson_position, position)
);

create table if not exists public.articles (
  id            integer primary key,
  course_id     integer not null references public.courses (id) on delete cascade,
  title         text not null,
  description   text,
  minutes       integer not null default 5,
  body          jsonb not null default '[]',
  sources       jsonb not null default '[]',
  published     boolean not null default false,
  published_on  date,
  created_at    timestamptz not null default now()
);

create table if not exists public.paths (
  id          text primary key,
  name        text not null,
  image       text,
  image_alt   text,
  tag         text,
  line        text,
  outcome     text,
  course_ids  integer[] not null default '{}',
  position    integer not null default 0
);

create table if not exists public.ladders (
  name       text primary key,
  note       text,
  stage_ids  integer[] not null default '{}'    -- [beginner, intermediate, advanced] course ids
);

create table if not exists public.site_settings (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);

create index if not exists lessons_course_idx   on public.lessons (course_id, position);
create index if not exists quiz_course_idx      on public.quiz_questions (course_id, lesson_position);
create index if not exists articles_course_idx  on public.articles (course_id);
create index if not exists courses_category_idx on public.courses (category);
create index if not exists courses_published_idx on public.courses (published);

-- Keep updated_at fresh.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists courses_touch on public.courses;
create trigger courses_touch before update on public.courses
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
--   * Everyone can read public content (course outlines, published lessons, articles, paths).
--   * Only staff can read unpublished lessons/articles; only admins/editors can write.
-- ---------------------------------------------------------------------------
alter table public.profiles       enable row level security;
alter table public.courses        enable row level security;
alter table public.lessons        enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.articles       enable row level security;
alter table public.paths          enable row level security;
alter table public.ladders        enable row level security;
alter table public.site_settings  enable row level security;

-- profiles
drop policy if exists "profiles: read own"        on public.profiles;
drop policy if exists "profiles: admins read all" on public.profiles;
drop policy if exists "profiles: admins update"   on public.profiles;
create policy "profiles: read own"        on public.profiles for select using (id = auth.uid());
create policy "profiles: admins read all" on public.profiles for select using (public.is_admin());
create policy "profiles: admins update"   on public.profiles for update using (public.is_admin()) with check (public.is_admin());

-- courses (outline is public for every course)
drop policy if exists "courses: public read"  on public.courses;
drop policy if exists "courses: staff write"  on public.courses;
create policy "courses: public read" on public.courses for select using (true);
create policy "courses: staff write" on public.courses for all using (public.is_staff()) with check (public.is_staff());

-- lessons + quiz (public only when the course is published)
drop policy if exists "lessons: public read published" on public.lessons;
drop policy if exists "lessons: staff all"             on public.lessons;
create policy "lessons: public read published" on public.lessons for select
  using (exists (select 1 from public.courses c where c.id = course_id and c.published));
create policy "lessons: staff all" on public.lessons for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "quiz: public read published" on public.quiz_questions;
drop policy if exists "quiz: staff all"             on public.quiz_questions;
create policy "quiz: public read published" on public.quiz_questions for select
  using (exists (select 1 from public.courses c where c.id = course_id and c.published));
create policy "quiz: staff all" on public.quiz_questions for all using (public.is_staff()) with check (public.is_staff());

-- articles
drop policy if exists "articles: public read published" on public.articles;
drop policy if exists "articles: staff all"             on public.articles;
create policy "articles: public read published" on public.articles for select using (published);
create policy "articles: staff all" on public.articles for all using (public.is_staff()) with check (public.is_staff());

-- paths, ladders, settings
drop policy if exists "paths: public read"   on public.paths;
drop policy if exists "paths: staff write"   on public.paths;
create policy "paths: public read" on public.paths for select using (true);
create policy "paths: staff write" on public.paths for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "ladders: public read" on public.ladders;
drop policy if exists "ladders: staff write" on public.ladders;
create policy "ladders: public read" on public.ladders for select using (true);
create policy "ladders: staff write" on public.ladders for all using (public.is_staff()) with check (public.is_staff());

drop policy if exists "settings: public read" on public.site_settings;
drop policy if exists "settings: admin write" on public.site_settings;
create policy "settings: public read" on public.site_settings for select using (true);
create policy "settings: admin write" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- Starting settings (same values the site uses today).
insert into public.site_settings (key, value) values
  ('publishing', '{"paused": true, "pausedOn": "2026-12-06", "perWeek": 7}'),
  ('verified_on', '"December 4, 2026"')
on conflict (key) do nothing;
-- Run once in the Supabase SQL editor (safe to re-run).
-- Newer Supabase projects do not grant API roles access to new tables automatically.
-- Row Level Security (in schema.sql) still decides who can see or change which rows.
grant usage on schema public to anon, authenticated, service_role;

grant all on all tables    in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant all on all functions in schema public to service_role;

grant select on all tables in schema public to anon, authenticated;
grant insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on all functions in schema public to anon, authenticated;

alter default privileges in schema public grant all on tables    to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant select on tables to anon, authenticated;
alter default privileges in schema public grant insert, update, delete on tables to authenticated;
