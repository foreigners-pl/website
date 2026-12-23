-- Additive and isolated; apply only after owner approves this migration.
begin;
create table public.fpl_admin_sessions (
  token_hash text primary key check (token_hash ~ '^[0-9a-f]{64}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null,
  expires_at timestamptz not null check (expires_at > created_at and expires_at <= created_at + interval '336 hours')
);
create index fpl_admin_sessions_user_created on public.fpl_admin_sessions(user_id,created_at desc,token_hash);
alter table public.fpl_admin_sessions enable row level security;
revoke all on public.fpl_admin_sessions from public, anon, authenticated, service_role;
grant select,insert,delete on public.fpl_admin_sessions to service_role;

create function public.fpl_issue_admin_session(p_token_hash text,p_user_id uuid)
returns timestamptz language plpgsql security invoker set search_path='' as $$
declare issued timestamptz; expiry timestamptz;
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' or p_user_id is null then
    raise exception 'Invalid session request';
  end if;
  -- Serialize issuance per account: at most 10 devices, no unbounded growth.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text,7077));
  issued:=pg_catalog.clock_timestamp(); expiry:=issued+interval '336 hours';
  delete from public.fpl_admin_sessions where user_id=p_user_id and expires_at<=issued;
  -- Retain newest nine before inserting a new independently authenticated browser.
  delete from public.fpl_admin_sessions
   where token_hash in (
    select token_hash from public.fpl_admin_sessions
    where user_id=p_user_id order by created_at desc,token_hash offset 9);
  insert into public.fpl_admin_sessions(token_hash,user_id,created_at,expires_at)
   values(p_token_hash,p_user_id,issued,expiry);
  return expiry;
end; $$;
revoke all on function public.fpl_issue_admin_session(text,uuid) from public, anon, authenticated, service_role;
grant execute on function public.fpl_issue_admin_session(text,uuid) to service_role;
commit;
