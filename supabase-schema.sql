-- ============================================================================
--  Rahlat Turathna: accounts, favourites and bookings
--
--  Run this once in your own Supabase project:
--    Dashboard -> SQL Editor -> New query -> paste this whole file -> Run.
--
--  It is safe to run again later: every step checks before it changes anything.
--
--  What it creates:
--    public.profiles      one row per account
--    public.favorites     the sites a visitor saved, per account
--    public.bookings      every booking, with the visitor who made it
--    public.messages      what visitors send from the contact page
--    public.admin_emails  who may open the dashboard, by email address
--
--  The rules at the bottom of each table are what keep visitors apart: a
--  signed-in visitor can only read and write his own rows, and only the owner
--  account can read every booking.
-- ============================================================================

-- --------------------------------------------------------------- profiles --
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- the profile row of a new account, filled from what the signup form sent
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    new.email,
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- who may open the dashboard: an allowlist of email addresses, so the owner
-- can add a second person later without touching any code
create table if not exists public.admin_emails (
  email text primary key,
  note text,
  created_at timestamptz not null default now()
);

alter table public.admin_emails enable row level security;

-- the check every rule below uses. It reads the allowlist as the table owner,
-- so a visitor can never see the list itself.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_emails a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists "admin_emails read by admins" on public.admin_emails;
create policy "admin_emails read by admins" on public.admin_emails
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admin_emails add by admins" on public.admin_emails;
create policy "admin_emails add by admins" on public.admin_emails
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admin_emails remove by admins" on public.admin_emails;
create policy "admin_emails remove by admins" on public.admin_emails
  for delete to authenticated
  using (public.is_admin());

grant select, insert, delete on public.admin_emails to authenticated;

-- carry the old owner flag over, once, then drop it: the allowlist above is
-- the only place that decides who is the owner now
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'is_admin'
  ) then
    insert into public.admin_emails (email, note)
    select p.email, 'Carried over from the old owner flag'
    from public.profiles p
    where p.is_admin = true and p.email is not null
    on conflict (email) do nothing;

    alter table public.profiles drop column is_admin;
  end if;
end;
$$;

-- a visitor reads his own profile row
drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own" on public.profiles
  for select to authenticated
  using (id = auth.uid());

-- the owner reads every profile: the accounts tab of the dashboard
drop policy if exists "profiles read all for admins" on public.profiles;
create policy "profiles read all for admins" on public.profiles
  for select to authenticated
  using (public.is_admin());

-- and may change his own name and phone, nothing else
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- a table-wide update right would let a visitor make himself the owner, so
-- the right is narrowed to the two columns a visitor may actually change
revoke update on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

-- -------------------------------------------------------------- favorites --
create table if not exists public.favorites (
  user_id uuid not null references auth.users (id) on delete cascade,
  site_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, site_slug)
);

alter table public.favorites enable row level security;

drop policy if exists "favorites read own" on public.favorites;
create policy "favorites read own" on public.favorites
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "favorites add own" on public.favorites;
create policy "favorites add own" on public.favorites
  for insert to authenticated
  with check (user_id = auth.uid());

-- the owner reads every saved site: the favourites tab of the dashboard
drop policy if exists "favorites read all for admins" on public.favorites;
create policy "favorites read all for admins" on public.favorites
  for select to authenticated
  using (public.is_admin());

drop policy if exists "favorites remove own" on public.favorites;
create policy "favorites remove own" on public.favorites
  for delete to authenticated
  using (user_id = auth.uid());

grant select, insert, delete on public.favorites to authenticated;

-- --------------------------------------------------------------- bookings --
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  reference text not null unique,
  site_slug text not null,
  site_name text,
  visit_date date not null,
  visit_time time,
  party_size integer not null check (party_size between 1 and 30),
  full_name text not null,
  phone text not null,
  email text,
  notes text,
  ticket_category text,
  ticket_counts jsonb,
  total_amount numeric(10, 2),
  currency text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_id_idx on public.bookings (user_id);
create index if not exists bookings_visit_date_idx on public.bookings (visit_date);
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);

alter table public.bookings enable row level security;

-- a visitor books for himself, and every booking starts as pending
drop policy if exists "bookings add own" on public.bookings;
create policy "bookings add own" on public.bookings
  for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending');

-- a visitor reads back only his own bookings
drop policy if exists "bookings read own" on public.bookings;
create policy "bookings read own" on public.bookings
  for select to authenticated
  using (user_id = auth.uid());

-- the owner reads every booking
drop policy if exists "bookings read all for admin" on public.bookings;
create policy "bookings read all for admin" on public.bookings
  for select to authenticated
  using (public.is_admin());

-- the owner answers a booking: confirmed or cancelled
drop policy if exists "bookings update for admin" on public.bookings;
create policy "bookings update for admin" on public.bookings
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert on public.bookings to authenticated;
grant update (status) on public.bookings to authenticated;

-- --------------------------------------------------------------- messages --
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  subject text not null check (char_length(subject) between 1 and 200),
  body text not null check (char_length(body) between 1 and 4000),
  user_id uuid references auth.users (id) on delete set null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);

alter table public.messages enable row level security;

-- anyone may write to the contact form, signed in or not; nobody may read it
-- back except the owner
drop policy if exists "messages send by anyone" on public.messages;
create policy "messages send by anyone" on public.messages
  for insert to anon, authenticated
  with check (handled = false);

drop policy if exists "messages read by admins" on public.messages;
create policy "messages read by admins" on public.messages
  for select to authenticated
  using (public.is_admin());

drop policy if exists "messages update by admins" on public.messages;
create policy "messages update by admins" on public.messages
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "messages delete by admins" on public.messages;
create policy "messages delete by admins" on public.messages
  for delete to authenticated
  using (public.is_admin());

grant insert on public.messages to anon, authenticated;
grant select, update, delete on public.messages to authenticated;

-- ============================================================================
--  ONE MORE STEP, once, after you have created your own account on the site:
--  put that account's email on the allowlist, so it can open admin.html and
--  see every booking. Replace the email with the one you signed up with, then
--  Run. To let a second person in later, add their address the same way.
--
--    insert into public.admin_emails (email, note)
--    values ('you@example.com', 'Owner')
--    on conflict (email) do nothing;
--
--  To check it worked:
--
--    select * from public.admin_emails;
-- ============================================================================
