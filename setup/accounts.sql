create table if not exists public.student_work (
 user_id uuid primary key references auth.users(id) on delete cascade,
 state jsonb not null check (jsonb_typeof(state)='object' and octet_length(state::text)<2000000),
 revision bigint not null default 1 check(revision>0)
);
alter table public.student_work enable row level security;
revoke all on public.student_work from anon;
grant select,insert,update,delete on public.student_work to authenticated;
create policy own_work_read on public.student_work for select to authenticated using ((select auth.uid())=user_id);
create policy own_work_insert on public.student_work for insert to authenticated with check ((select auth.uid())=user_id);
create policy own_work_update on public.student_work for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy own_work_delete on public.student_work for delete to authenticated using ((select auth.uid())=user_id);
-- Profile roles in this JSON are preferences, never teacher/admin authorization.
-- Practice scores in this JSON are unverified, never official grades.
