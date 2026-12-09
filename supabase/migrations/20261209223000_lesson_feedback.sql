-- Apply in the ThinkEcon Supabase project before announcing feedback as live.
-- No per-student identifiers or free text. No client read, update or delete access.
begin;
create table if not exists public.lesson_feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  course text not null check (course in ('ibf','ibf-exam','grade9')),
  topic integer not null check ((course='ibf' and topic in (20,21,101,102,103,104,105,106,107,108,109,110,111,113,114,115))
    or (course='ibf-exam' and topic between 301 and 307)
    or (course='grade9' and topic between 401 and 409)),
  activity text not null check (activity in ('read','cards','case','practice','watch','quiz','test')),
  question_ref text check (question_ref ~ '^[A-Za-z0-9_-]{1,40}$'),
  category text not null check (category in ('concept','diagram','question','answer'))
);
alter table public.lesson_feedback enable row level security;
revoke all on public.lesson_feedback from public, anon, authenticated;
grant insert (course, topic, activity, question_ref, category) on public.lesson_feedback to anon;
grant select on public.lesson_feedback to service_role;
drop policy if exists lesson_feedback_anon_insert on public.lesson_feedback;
create policy lesson_feedback_anon_insert on public.lesson_feedback for insert to anon with check (true);
-- A non-sensitive health check; lets the static site hide the form until this migration runs.
create or replace function public.thinkecon_feedback_available() returns boolean
language sql stable set search_path = '' as 'select true';
revoke all on function public.thinkecon_feedback_available() from public, authenticated;
grant execute on function public.thinkecon_feedback_available() to anon;
commit;

-- Run separately in SQL editor for an owner-only summary:
-- select course, topic, activity, question_ref, category, count(*)
-- from public.lesson_feedback group by 1,2,3,4,5 order by count(*) desc;
