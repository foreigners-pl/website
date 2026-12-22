-- Only the server-side service role can use these tables and the rate limit function.
create table if not exists public.fpl_admin_auth_limits (
 bucket text not null,
 window_start timestamptz not null,
 attempts integer not null check (attempts>0),
 primary key(bucket,window_start)
);
alter table public.fpl_admin_auth_limits enable row level security;
revoke all on public.fpl_admin_auth_limits from anon, authenticated, public;
grant select,insert,update,delete on public.fpl_admin_auth_limits to service_role;
create or replace function public.fpl_admin_auth_rate_limit(p_bucket text,p_window_seconds integer,p_limit integer)
returns boolean language plpgsql security invoker set search_path='' as $$
declare w timestamptz; n integer;
begin
 if not ((p_bucket='send-minute' and p_window_seconds=60 and p_limit=1) or
 (p_bucket='send-hour' and p_window_seconds=3600 and p_limit=5) or
 (p_bucket='verify' and p_window_seconds=600 and p_limit=10)) then return false; end if;
 w:=to_timestamp(floor(extract(epoch from clock_timestamp())/p_window_seconds)*p_window_seconds);
 delete from public.fpl_admin_auth_limits where window_start<now()-interval '2 days';
 insert into public.fpl_admin_auth_limits(bucket,window_start,attempts) values (p_bucket,w,1)
 on conflict(bucket,window_start) do update set attempts=public.fpl_admin_auth_limits.attempts+1
 where public.fpl_admin_auth_limits.attempts<p_limit returning attempts into n;
 return n is not null;
end;
$$;
revoke all on function public.fpl_admin_auth_rate_limit(text,integer,integer) from public,anon,authenticated;
grant execute on function public.fpl_admin_auth_rate_limit(text,integer,integer) to service_role;

create table if not exists public.fpl_utm_campaigns (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null check (length(name) between 1 and 120),
 landing_path text not null check (length(landing_path) between 1 and 512),
 utm_source text not null check (length(utm_source) between 1 and 100),
 utm_medium text not null check (length(utm_medium) between 1 and 100),
 utm_campaign text not null check (length(utm_campaign) between 1 and 100),
 utm_content text check (length(utm_content)<=100),
 utm_term text check (length(utm_term)<=100)
);
alter table public.fpl_utm_campaigns enable row level security;
revoke all on public.fpl_utm_campaigns from public,anon,authenticated;
grant select,insert on public.fpl_utm_campaigns to service_role;
