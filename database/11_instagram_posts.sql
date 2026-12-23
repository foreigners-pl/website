-- Additive, isolated migration. Apply only after the owner approves production setup.
-- The Graph sync owns this dedicated bucket; do not store other assets in it.
begin;

create table public.instagram_posts (
  id text primary key check (id ~ '^[0-9]{1,32}$'),
  caption text not null default '' check (char_length(caption) <= 5000),
  media_type text not null check (media_type in ('IMAGE', 'VIDEO', 'CAROUSEL_ALBUM')),
  permalink text not null check (permalink ~ '^https://(www\.)?instagram\.com/(p|reel|tv)/[A-Za-z0-9_-]{1,64}/?$'),
  storage_path text not null unique check (
    storage_path ~ ('^posts/' || id || '/[0-9a-f]{64}\.webp$')
  ),
  "timestamp" timestamptz not null,
  synced_at timestamptz not null default now()
);
create index instagram_posts_timestamp on public.instagram_posts ("timestamp" desc, id);
alter table public.instagram_posts enable row level security;
revoke all on public.instagram_posts from public, anon, authenticated, service_role;
grant select on public.instagram_posts to anon, authenticated;
grant select, insert, delete on public.instagram_posts to service_role;
create policy instagram_posts_read
  on public.instagram_posts for select to anon, authenticated using (true);

-- At most one worker can stage, replace, and prune feed images at a time.
-- The worker must release its own lease only after the replacement and cleanup.
-- An abandoned lease expires automatically; the route's timeout is much shorter.
create table public.instagram_sync_lease (
  singleton boolean primary key default true check (singleton),
  lease_id uuid not null,
  expires_at timestamptz not null
);
alter table public.instagram_sync_lease enable row level security;
revoke all on public.instagram_sync_lease from public, anon, authenticated, service_role;
grant select, insert, update, delete on public.instagram_sync_lease to service_role;

create function public.claim_instagram_sync(p_lease uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  if p_lease is null then return false; end if;

  insert into public.instagram_sync_lease as lease (singleton, lease_id, expires_at)
  values (true, p_lease, pg_catalog.clock_timestamp() + interval '10 minutes')
  on conflict (singleton) do update
    set lease_id = excluded.lease_id, expires_at = excluded.expires_at
    where lease.expires_at <= pg_catalog.clock_timestamp();

  return found;
end;
$$;

-- The worker first uploads every validated image, then calls this RPC exactly
-- once. PostgreSQL commits a whole new snapshot or rolls back to the old one.
-- The lease row is locked and checked again here (rather than trusting the caller).
create function public.replace_instagram_posts(p_lease uuid, p_posts jsonb)
returns integer language plpgsql security invoker set search_path = '' as $$
declare
  inserted integer;
  active_expiry timestamptz;
begin
  select expires_at into active_expiry
    from public.instagram_sync_lease
    where singleton and lease_id = p_lease
    for update;
  if not found or active_expiry <= pg_catalog.clock_timestamp() then
    raise exception 'Instagram sync lease is stale';
  end if;

  if p_posts is null or pg_catalog.jsonb_typeof(p_posts) <> 'array' then
    raise exception 'Instagram sync must provide a nonempty image snapshot';
  end if;
  if pg_catalog.jsonb_array_length(p_posts) not between 1 and 6 then
    raise exception 'Instagram sync must provide between one and six posts';
  end if;

  -- Validate uploaded paths exist. (No Storage objects are modified by SQL.)
  if exists (
    select 1
    from pg_catalog.jsonb_to_recordset(p_posts) as post(storage_path text)
    where post.storage_path is null or not exists (
      select 1 from storage.objects object
      where object.bucket_id = 'instagram-media' and object.name = post.storage_path
    )
  ) then
    raise exception 'Instagram snapshot is missing a staged image';
  end if;

  delete from public.instagram_posts;
  insert into public.instagram_posts (id, caption, media_type, permalink, storage_path, "timestamp", synced_at)
    select post.id, post.caption, post.media_type, post.permalink, post.storage_path,
      post."timestamp", pg_catalog.statement_timestamp()
    from pg_catalog.jsonb_to_recordset(p_posts) as post(
      id text, caption text, media_type text, permalink text, storage_path text, "timestamp" timestamptz
    );
  get diagnostics inserted = row_count;
  return inserted;
end;
$$;

create function public.release_instagram_sync(p_lease uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  delete from public.instagram_sync_lease where singleton and lease_id = p_lease;
  return found;
end;
$$;

revoke all on function public.claim_instagram_sync(uuid),
  public.replace_instagram_posts(uuid, jsonb),
  public.release_instagram_sync(uuid)
  from public, anon, authenticated, service_role;
grant execute on function public.claim_instagram_sync(uuid),
  public.replace_instagram_posts(uuid, jsonb),
  public.release_instagram_sync(uuid) to service_role;

-- Dedicated public static-media bucket, with Storage API MIME and size limits.
-- Fail if a same-named bucket already exists instead of silently adopting it.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('instagram-media', 'instagram-media', true, 160000, array['image/webp']::text[]);

-- Restrictive policies override unrelated permissive policies for this bucket.
-- These also prevent an unrelated bucket-management policy from loosening limits.
create policy instagram_media_no_client_bucket_insert on storage.buckets
  as restrictive for insert to anon, authenticated
  with check (id <> 'instagram-media');
create policy instagram_media_no_client_bucket_update on storage.buckets
  as restrictive for update to anon, authenticated
  using (id <> 'instagram-media') with check (id <> 'instagram-media');
create policy instagram_media_no_client_bucket_delete on storage.buckets
  as restrictive for delete to anon, authenticated
  using (id <> 'instagram-media');
-- Public object URL serving still works; anon/auth cannot list or mutate objects.
create policy instagram_media_no_client_listing on storage.objects
  as restrictive for select to anon, authenticated
  using (bucket_id <> 'instagram-media');
create policy instagram_media_no_client_insert on storage.objects
  as restrictive for insert to anon, authenticated
  with check (bucket_id <> 'instagram-media');
create policy instagram_media_no_client_update on storage.objects
  as restrictive for update to anon, authenticated
  using (bucket_id <> 'instagram-media') with check (bucket_id <> 'instagram-media');
create policy instagram_media_no_client_delete on storage.objects
  as restrictive for delete to anon, authenticated
  using (bucket_id <> 'instagram-media');

commit;
