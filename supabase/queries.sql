-- FreeTechCourses.com — handy queries
-- Run these one at a time in Supabase Dashboard -> SQL Editor. Replace anything in <angle brackets>.

-- ===========================================================================
-- 1. FIRST-TIME SETUP
-- ===========================================================================

-- 1a. Create your admin user: Supabase Dashboard -> Authentication -> Users -> Add user
--     (enter email + password, tick "Auto Confirm User"). Then make that user an admin:
update public.profiles
set role = 'admin', full_name = 'Your Name'
where email = '<your-email@example.com>';

-- 1b. Give someone editor access (can edit content, cannot manage users):
update public.profiles set role = 'editor' where email = '<editor@example.com>';

-- 1c. See who has access:
select email, full_name, role, created_at from public.profiles order by created_at;

-- ===========================================================================
-- 2. DASHBOARD NUMBERS (what the admin overview shows)
-- ===========================================================================

select
  (select count(*) from public.courses)                          as total_courses,
  (select count(*) from public.courses where published)          as published_courses,
  (select count(*) from public.courses where not published)      as waiting_courses,
  (select count(*) from public.lessons)                          as lessons,
  (select count(*) from public.quiz_questions)                   as quiz_questions,
  (select count(*) from public.articles where published)         as published_articles;

-- Courses per track: published vs outline-only
select category,
       count(*) filter (where published)     as published,
       count(*) filter (where not published) as outline_only,
       count(*)                              as total
from public.courses
group by category
order by category;

-- Courses per level
select level, count(*) from public.courses group by level order by level;

-- ===========================================================================
-- 3. COURSES
-- ===========================================================================

-- All published courses
select id, title, category, level, lesson_count, total_minutes
from public.courses where published order by id;

-- Search by title or skill
select id, title, category, level, published
from public.courses
where title ilike '%python%' or skills ilike '%python%'
order by id;

-- Featured courses (home page grid)
select id, title from public.courses where featured order by id;
update public.courses set featured = true  where id in (1, 3, 7);       -- feature these
update public.courses set featured = false where id = 7;                -- un-feature one

-- Edit a course
update public.courses
set title = '<New title>', description = '<New description>'
where id = <course id>;

-- ===========================================================================
-- 4. PUBLISHING
-- ===========================================================================

-- Publish one course (its lessons and quiz become public; they must exist in `lessons`)
update public.courses set published = true, release_on = current_date where id = <course id>;

-- Take a course back to outline-only
update public.courses set published = false where id = <course id>;

-- What is next in the queue (planned release order)
select id, title, category, level, release_on
from public.courses
where not published
order by release_on nulls last, id
limit 20;

-- Publish the next N courses in the queue (only ones that already have lessons)
update public.courses c
set published = true, release_on = current_date
where c.id in (
  select c2.id from public.courses c2
  where not c2.published
    and exists (select 1 from public.lessons l where l.course_id = c2.id)
  order by c2.release_on nulls last, c2.id
  limit 3
);

-- Courses marked published but with no lessons yet (should be empty)
select c.id, c.title
from public.courses c
left join public.lessons l on l.course_id = c.id
where c.published
group by c.id, c.title
having count(l.id) = 0;

-- Pause / resume the schedule flag used by the site
update public.site_settings set value = jsonb_set(value, '{paused}', 'true',  true), updated_at = now() where key = 'publishing';
update public.site_settings set value = jsonb_set(value, '{paused}', 'false', true), updated_at = now() where key = 'publishing';

-- Re-date the whole queue from a start date at N courses per week (example: 3 per week from 2027-01-04)
with ordered as (
  select id, row_number() over (order by release_on nulls last, id) - 1 as n
  from public.courses where not published
)
update public.courses c
set release_on = date '2027-01-04' + (floor(o.n * 7.0 / 3))::int
from ordered o
where c.id = o.id;

-- ===========================================================================
-- 5. LESSONS, QUIZZES, ARTICLES
-- ===========================================================================

-- Lessons of a course, in order
select position, title, minutes from public.lessons where course_id = <course id> order by position;

-- Questions for one lesson
select position, question, options, correct_index, explanation
from public.quiz_questions
where course_id = <course id> and lesson_position = <lesson number>
order by position;

-- Course completeness check: lessons and questions per published course
select c.id, c.title,
       count(distinct l.id) as lessons,
       count(distinct q.id) as questions
from public.courses c
left join public.lessons l on l.course_id = c.id
left join public.quiz_questions q on q.course_id = c.id
where c.published
group by c.id, c.title
order by c.id;

-- Articles, newest first
select a.id, a.title, c.title as course, a.published_on
from public.articles a join public.courses c on c.id = a.course_id
where a.published
order by a.published_on desc;

-- Courses that have no article
select c.id, c.title
from public.courses c
left join public.articles a on a.course_id = c.id
where a.id is null and c.published;

-- ===========================================================================
-- 6. PATHS AND LADDERS
-- ===========================================================================

-- Each path with its course titles in order
select p.name, u.ord, c.title
from public.paths p
cross join lateral unnest(p.course_ids) with ordinality as u(course_id, ord)
join public.courses c on c.id = u.course_id
order by p.position, u.ord;

-- Ladders with their three stages
select l.name, b.title as beginner, i.title as intermediate, a.title as advanced
from public.ladders l
left join public.courses b on b.id = l.stage_ids[1]
left join public.courses i on i.id = l.stage_ids[2]
left join public.courses a on a.id = l.stage_ids[3]
order by l.name;

-- ===========================================================================
-- 7. HEALTH CHECKS
-- ===========================================================================

-- Row counts of every content table
select 'courses' as t, count(*) from public.courses
union all select 'lessons', count(*) from public.lessons
union all select 'quiz_questions', count(*) from public.quiz_questions
union all select 'articles', count(*) from public.articles
union all select 'paths', count(*) from public.paths
union all select 'ladders', count(*) from public.ladders;

-- Confirm security rules are on for every table (rowsecurity should be true everywhere)
select tablename, rowsecurity from pg_tables where schemaname = 'public' order by tablename;
