// Disposable, in-memory PostgreSQL test. Never uses a connector, network, or production
// database. Storage tables and Supabase roles are minimal fixtures, not the Storage API.
// Install @electric-sql/pglite in a TEMPORARY directory and set FPL_PGLITE_MODULE to
// the absolute path of its node_modules/@electric-sql/pglite/dist/index.js, then run
// node database/tests/instagram-schema.mjs from the feature checkout.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const { PGlite } = await import(process.env.FPL_PGLITE_MODULE || '@electric-sql/pglite');
const db = new PGlite();

try {
  await db.exec(`
    CREATE ROLE anon;
    CREATE ROLE authenticated;
    CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA storage;
    CREATE TABLE storage.buckets (id text PRIMARY KEY, name text NOT NULL, public boolean,
      file_size_limit bigint, allowed_mime_types text[]);
    CREATE TABLE storage.objects (bucket_id text NOT NULL REFERENCES storage.buckets(id),
      name text NOT NULL, PRIMARY KEY (bucket_id, name));
    ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
    ALTER TABLE storage.buckets ENABLE ROW LEVEL SECURITY;
    GRANT USAGE ON SCHEMA public,storage TO anon,authenticated,service_role;
    GRANT ALL ON storage.objects,storage.buckets TO anon,authenticated,service_role;
    -- Test even in presence of broad existing Storage permissions.
    CREATE POLICY existing_objects ON storage.objects FOR ALL TO public USING (true) WITH CHECK (true);
    CREATE POLICY existing_buckets ON storage.buckets FOR ALL TO public USING (true) WITH CHECK (true);
  `);
  await db.exec(await readFile(new URL('../11_instagram_posts.sql', import.meta.url), 'utf8'));

  const one = '11111111-1111-1111-1111-111111111111';
  const two = '22222222-2222-2222-2222-222222222222';
  const path = (id, hash = 'a') => `posts/${id}/${hash.repeat(64)}.webp`;
  const post = (id, hash = 'a') => ({
    id, caption: 'A caption #test', media_type: 'IMAGE',
    permalink: 'https://www.instagram.com/p/abc_1/',
    storage_path: path(id, hash), timestamp: '2026-12-01T00:00:00Z',
  });
  const first = async (sql, params = []) => (await db.query(sql, params)).rows[0];
  const claim = (lease) => first('SELECT public.claim_instagram_sync($1::uuid) AS result', [lease]);
  const release = (lease) => first('SELECT public.release_instagram_sync($1::uuid) AS result', [lease]);
  const replace = (lease, posts) => first('SELECT public.replace_instagram_posts($1::uuid, $2::jsonb) AS result', [lease, JSON.stringify(posts)]);
  const getIds = async () => (await db.query('SELECT id FROM public.instagram_posts ORDER BY id')).rows.map(({id}) => id);

  await db.exec('SET ROLE service_role');
  assert.equal((await claim(one)).result, true);
  assert.equal((await claim(two)).result, false);
  await assert.rejects(replace(two, [post('123')]), /lease is stale/);
  await assert.rejects(replace(one, []), /one and six/);
  await assert.rejects(replace(one, Array(7).fill(post('123'))), /one and six/);
  await assert.rejects(replace(one, [post('123')]), /missing a staged image/);
  for (const p of [post('123'), post('456'), post('123','b')]) {
    await db.query("INSERT INTO storage.objects(bucket_id,name) VALUES('instagram-media',$1)", [p.storage_path]);
  }
  assert.equal((await replace(one,[post('123')])).result, 1);
  assert.deepEqual(await getIds(), ['123']);
  await assert.rejects(replace(one,[post('456'),post('456')]), /duplicate key/);
  assert.deepEqual(await getIds(), ['123'], 'Failed replacement preserves old snapshot');
  await assert.rejects(replace(one,[{...post('456'),permalink:'https://bad.test/p/post/'}]), /check constraint/);
  assert.deepEqual(await getIds(), ['123']);
  assert.equal((await replace(one,[post('123','b'),post('456')])).result, 2);
  assert.deepEqual(await getIds(), ['123','456']);
  assert.equal((await replace(one,[post('123','b'),post('456')])).result, 2, 'Idempotent snapshot');
  assert.equal((await release(two)).result, false);
  assert.equal((await claim(two)).result, false, 'Replacement does not release cleanup lease');
  // Simulate a crashed worker, without sleeping.
  await db.exec("UPDATE public.instagram_sync_lease SET expires_at = now() - interval '1 second'");
  assert.equal((await claim(two)).result, true, 'Expired lease can be recovered');
  await assert.rejects(replace(one,[post('123')]), /lease is stale/);
  assert.equal((await release(one)).result, false);
  assert.equal((await release(two)).result, true);
  await db.exec('RESET ROLE');

  for (const role of ['anon','authenticated']) {
    const read = await first("SELECT has_table_privilege($1, 'public.instagram_posts', 'SELECT') AS yes", [role]);
    assert.equal(read.yes, true);
    for (const action of ['INSERT','UPDATE','DELETE','TRUNCATE']) {
      assert.equal((await first("SELECT has_table_privilege($1, 'public.instagram_posts', $2) AS yes", [role,action])).yes, false);
    }
    assert.equal((await first("SELECT has_table_privilege($1, 'public.instagram_sync_lease','SELECT') AS yes", [role])).yes, false);
    for (const func of ['claim_instagram_sync(uuid)','replace_instagram_posts(uuid,jsonb)','release_instagram_sync(uuid)']) {
      assert.equal((await first("SELECT has_function_privilege($1, $2,'EXECUTE') AS yes", [role,'public.' + func])).yes, false);
    }
    await db.exec('SET ROLE ' + role);
    assert.deepEqual(await getIds(), ['123','456']);
    assert.equal((await db.query('SELECT * FROM storage.objects')).rows.length, 0);
    await assert.rejects(db.query("INSERT INTO storage.objects VALUES ('instagram-media',$1)", [path('789')]), /row-level security/);
    await db.exec("DELETE FROM storage.objects WHERE bucket_id='instagram-media'");
    await db.exec("UPDATE storage.buckets SET file_size_limit=99999999 WHERE id='instagram-media'");
    await db.exec('RESET ROLE');
  }
  const bucket = await first("SELECT public, file_size_limit, allowed_mime_types FROM storage.buckets WHERE id='instagram-media'");
  assert.equal(bucket.public, true);
  assert.equal(Number(bucket.file_size_limit),160000);
  assert.deepEqual(bucket.allowed_mime_types,['image/webp']);
  assert.equal((await db.query("SELECT * FROM storage.objects WHERE bucket_id='instagram-media'")).rows.length,3);
  assert.equal((await first("SELECT relrowsecurity FROM pg_class WHERE oid='public.instagram_posts'::regclass")).relrowsecurity,true);
  console.log('PASS: additive SQL migration, lease, stale-worker recovery, atomic replacement, rollback on invalid or missing images, idempotency, public-read-only roles, RPC denial, restrictive Storage policy fixtures and bucket limits.');
} finally {
  await db.close();
}
