begin;
create table public.fpl_site_traffic_daily(day date primary key,pageviews integer not null default 0,sessions integer not null default 0,whatsapp integer not null default 0);
create table public.fpl_site_traffic_replay(id uuid primary key,expires_at timestamptz not null);
create table public.fpl_site_traffic_tab(id uuid primary key,expires_at timestamptz not null);
create index fpl_traffic_replay_expiry on public.fpl_site_traffic_replay(expires_at);
create index fpl_traffic_tab_expiry on public.fpl_site_traffic_tab(expires_at);
alter table public.fpl_site_traffic_daily enable row level security;
alter table public.fpl_site_traffic_replay enable row level security;
alter table public.fpl_site_traffic_tab enable row level security;
revoke all on public.fpl_site_traffic_daily,public.fpl_site_traffic_replay,public.fpl_site_traffic_tab from public,anon,authenticated;
grant select,insert,update on public.fpl_site_traffic_daily,public.fpl_site_traffic_tab to service_role;
grant select,insert on public.fpl_site_traffic_replay to service_role;
create function public.fpl_record_site_traffic(p_kind text,p_session uuid,p_id uuid) returns boolean
language plpgsql security invoker set search_path='' as $$
 declare d date:=(now() at time zone 'Europe/Warsaw')::date;
 declare newtab integer;
 begin
 if p_kind not in ('pageview','whatsapp') or p_kind is null then return false; end if;
 insert into public.fpl_site_traffic_replay values(p_id,now()+interval '1 hour') on conflict do nothing;
 if not found then return false; end if;
 insert into public.fpl_site_traffic_tab values(p_session,now()+interval '31 minutes') on conflict do nothing;
 newtab:=case when found then 1 else 0 end;
 if newtab=0 then update public.fpl_site_traffic_tab set expires_at=now()+interval '31 minutes' where id=p_session; end if;
 insert into public.fpl_site_traffic_daily as a values(d,(p_kind='pageview')::int,newtab,(p_kind='whatsapp')::int)
 on conflict(day) do update set pageviews=a.pageviews+excluded.pageviews,sessions=a.sessions+excluded.sessions,whatsapp=a.whatsapp+excluded.whatsapp;
 return true;
 end;$$;
create function public.fpl_site_traffic_summary() returns jsonb
language sql stable security invoker set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(d) order by day),'[]'::jsonb) from public.fpl_site_traffic_daily d
 where day >= (now() at time zone 'Europe/Warsaw')::date-30;$$;
revoke all on function public.fpl_record_site_traffic(text,uuid,uuid),public.fpl_site_traffic_summary() from public,anon,authenticated;
grant execute on function public.fpl_record_site_traffic(text,uuid,uuid),public.fpl_site_traffic_summary() to service_role;
select cron.schedule('fpl-site-traffic-expired-keys','45 * * * *','delete from public.fpl_site_traffic_replay where expires_at<=now(); delete from public.fpl_site_traffic_tab where expires_at<=now();');
commit;
