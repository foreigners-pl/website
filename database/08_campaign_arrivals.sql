-- Apply only after approval. No backfill and no changes to the existing link registry.
begin;
create table if not exists public.fpl_campaign_arrival_daily (
 campaign_id uuid not null references public.fpl_utm_campaigns(id) on delete cascade,
 day date not null,
 arrivals integer not null default 0 check(arrivals>=0),
 primary key(campaign_id,day)
);
create table if not exists public.fpl_campaign_arrival_dedupe (
 event_id uuid primary key,
 expires_at timestamptz not null
);
create index if not exists fpl_campaign_dedupe_expiry on public.fpl_campaign_arrival_dedupe(expires_at);
alter table public.fpl_campaign_arrival_daily enable row level security;
alter table public.fpl_campaign_arrival_dedupe enable row level security;
revoke all on public.fpl_campaign_arrival_daily,public.fpl_campaign_arrival_dedupe from anon,authenticated;

create or replace function public.fpl_record_campaign_arrival(p_id uuid,p_event uuid,p_path text,p_source text,p_medium text,p_campaign text)
returns boolean language plpgsql security invoker set search_path='' as $$
declare d date := (now() at time zone 'Europe/Warsaw')::date;
begin
 if not exists(select 1 from public.fpl_utm_campaigns
   where id=p_id and landing_path=p_path and utm_source=p_source and utm_medium=p_medium and utm_campaign=p_campaign) then
  return false;
 end if;
 insert into public.fpl_campaign_arrival_dedupe values(p_event,now()+interval '1 day') on conflict do nothing;
 if not found then return false; end if;
 insert into public.fpl_campaign_arrival_daily as a values(p_id,d,1)
 on conflict(campaign_id,day) do update set arrivals=a.arrivals+1;
 return true;
end; $$;
revoke all on function public.fpl_record_campaign_arrival(uuid,uuid,text,text,text,text) from public,anon,authenticated;
grant execute on function public.fpl_record_campaign_arrival(uuid,uuid,text,text,text,text) to service_role;
grant select,insert,update on public.fpl_campaign_arrival_daily to service_role;
grant select,insert,delete on public.fpl_campaign_arrival_dedupe to service_role;

create or replace function public.fpl_campaign_arrival_summary()
returns jsonb language sql stable security invoker set search_path='' as $$
 with t as(select (now() at time zone 'Europe/Warsaw')::date d), s as(
  select campaign_id id,coalesce(sum(arrivals) filter(where day=t.d),0) d1,
    coalesce(sum(arrivals) filter(where day>=t.d-6),0) d7,
    coalesce(sum(arrivals) filter(where day>=t.d-29),0) d30,sum(arrivals) d90
  from public.fpl_campaign_arrival_daily cross join t where day between t.d-89 and t.d
  group by campaign_id)
 select jsonb_build_object('asOf',t.d,'rows',coalesce((select jsonb_agg(to_jsonb(s)) from s),'[]'::jsonb)) from t; $$;
revoke all on function public.fpl_campaign_arrival_summary() from public,anon,authenticated;
grant execute on function public.fpl_campaign_arrival_summary() to service_role;

-- A mandatory hourly cleanup keeps only short-lived random replay keys; daily totals are retained.
-- Enable and verify pg_cron in the approved Supabase environment before running this migration.
select cron.schedule('fpl-campaign-arrival-replay-cleanup','15 * * * *',
 'delete from public.fpl_campaign_arrival_dedupe where expires_at <= now()');
commit;
