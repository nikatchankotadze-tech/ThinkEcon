-- Run once in your Supabase SQL Editor. No existing work is deleted.
create table if not exists public.weekly_study_time (
 user_id uuid not null references auth.users(id) on delete cascade,
 week_start date not null,
 seconds bigint not null default 0 check (seconds >= 0),
 last_seen timestamptz not null default now(),
 was_active boolean not null default false,
 primary key(user_id,week_start)
);
alter table public.weekly_study_time enable row level security;
revoke all on public.weekly_study_time from anon, authenticated;

create or replace function public.record_study_heartbeat(p_active boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
 uid uuid := auth.uid();
 ts timestamptz := clock_timestamp();
 wk date := date_trunc('week', ts at time zone 'Asia/Tbilisi')::date;
begin
 if uid is null then raise exception 'Sign in first'; end if;
 insert into public.weekly_study_time as t(user_id,week_start,last_seen,was_active)
 values(uid,wk,ts,coalesce(p_active,false))
 on conflict(user_id,week_start) do update set
 seconds=t.seconds+case when t.was_active and coalesce(p_active,false)
   and extract(epoch from ts-t.last_seen) between 0 and 45
   then floor(extract(epoch from ts-t.last_seen))::bigint else 0 end,
 last_seen=ts,was_active=coalesce(p_active,false);
end $$;

create or replace function public.weekly_study_leaderboard()
returns table(nickname text, seconds bigint)
language sql stable security definer set search_path = '' as $$
 select left(coalesce(nullif(trim(w.state->'profile'->>'username'),''),'Learner'),40),
 coalesce(t.seconds,0)::bigint
 from public.student_work w
 left join public.weekly_study_time t on t.user_id=w.user_id
 and t.week_start=date_trunc('week',now() at time zone 'Asia/Tbilisi')::date
 where auth.uid() is not null and w.state->'profile'->>'onboarded'='true'
 order by coalesce(t.seconds,0) desc, w.user_id;
$$;
revoke all on function public.record_study_heartbeat(boolean) from public, anon;
revoke all on function public.weekly_study_leaderboard() from public, anon;
grant execute on function public.record_study_heartbeat(boolean) to authenticated;
grant execute on function public.weekly_study_leaderboard() to authenticated;
