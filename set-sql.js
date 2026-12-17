const sql = `-- ============================================================================
--  PHOTOS: your own pictures, uploaded from the dashboard
--
--  Run this block once, after the blocks above, in the same SQL Editor.
--  It is safe to run again later: every step checks before it changes anything.
--
--  What it creates:
--    the storage bucket "photos"   the files themselves, readable by anyone
--    public.site_photos            which heritage site shows which picture
--
--  Only an address on the admin_emails allowlist may upload, replace or delete
--  a photo; everyone may look at one, which is what a public page needs. A
--  photo he uploads for a site replaces the built-in one in JS/sites.js, and
--  deleting the row puts the built-in photo back.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = true,
      file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "photos read by anyone" on storage.objects;
create policy "photos read by anyone" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'photos');

drop policy if exists "photos added by admins" on storage.objects;
create policy "photos added by admins" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos' and public.is_admin());

drop policy if exists "photos replaced by admins" on storage.objects;
create policy "photos replaced by admins" on storage.objects
  for update to authenticated
  using (bucket_id = 'photos' and public.is_admin())
  with check (bucket_id = 'photos' and public.is_admin());

drop policy if exists "photos removed by admins" on storage.objects;
create policy "photos removed by admins" on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos' and public.is_admin());

create table if not exists public.site_photos (
  site_slug text primary key,
  photo_url text not null,
  photo_path text,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

drop trigger if exists site_photos_touch_updated_at on public.site_photos;
create trigger site_photos_touch_updated_at
  before update on public.site_photos
  for each row execute function public.touch_updated_at();

alter table public.site_photos enable row level security;

-- anyone reads which photo a site shows; only the owner writes it
drop policy if exists "site_photos read by anyone" on public.site_photos;
create policy "site_photos read by anyone" on public.site_photos
  for select to anon, authenticated
  using (true);

drop policy if exists "site_photos added by admins" on public.site_photos;
create policy "site_photos added by admins" on public.site_photos
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "site_photos updated by admins" on public.site_photos;
create policy "site_photos updated by admins" on public.site_photos
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "site_photos removed by admins" on public.site_photos;
create policy "site_photos removed by admins" on public.site_photos
  for delete to authenticated
  using (public.is_admin());

grant select on public.site_photos to anon, authenticated;
grant insert, update, delete on public.site_photos to authenticated;

--  To check it worked:
--
--    select id, public from storage.buckets where id = 'photos';
--    select site_slug, photo_url from public.site_photos;
-- ============================================================================
`;
const m = window.monaco.editor.getModels()[0];
m.setValue(sql);
return m.getValue().length;
