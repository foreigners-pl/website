-- Preserve safeupdate enforcement on the PostgREST authenticator role.
-- The existing lease guards atomic replacement; only the dedicated Instagram table is affected.
begin;

create or replace function public.replace_instagram_posts(p_lease uuid, p_posts jsonb)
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

  delete from public.instagram_posts where id is not null;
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

commit;
