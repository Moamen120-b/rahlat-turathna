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

-- ============================================================================
--  TOURS: the owner runs his own guided tours, with dated sessions and seats
--
--  Run this block once, after the tables above, in the same SQL Editor.
--  It is safe to run again later: every step checks before it changes anything.
--
--  What it creates:
--    public.tours           one row per tour the owner offers
--    public.tour_sessions   the dated sittings of a tour, each with seats
--    four new columns on public.bookings, so a tour booking sits next to the
--    site bookings the dashboard already shows
--    public.book_tour_session(...)  the only way a visitor can take a seat
--
--  Seats are counted on the server: the function below locks the session row,
--  checks the seats that are left, takes them and writes the booking in one
--  transaction. Two visitors booking the last two seats at the same moment
--  cannot both get them.
-- ============================================================================

-- ------------------------------------------------------------------ tours --
create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_ar text,
  summary_en text,
  summary_ar text,
  description_en text,
  description_ar text,
  site_slugs text[] not null default '{}',
  duration_minutes integer check (duration_minutes is null or duration_minutes between 15 and 1440),
  price_per_person numeric(10, 2) not null default 0 check (price_per_person >= 0),
  currency text not null default 'EGP',
  meeting_point_en text,
  meeting_point_ar text,
  included_en text,
  included_ar text,
  photo_url text,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tours_status_idx on public.tours (status);
create index if not exists tours_created_at_idx on public.tours (created_at desc);

alter table public.tours enable row level security;

drop trigger if exists tours_touch_updated_at on public.tours;
create trigger tours_touch_updated_at
  before update on public.tours
  for each row execute function public.touch_updated_at();

-- visitors read the tours that are on offer; the owner reads every one,
-- including his drafts
drop policy if exists "tours read published" on public.tours;
create policy "tours read published" on public.tours
  for select to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "tours write by admins" on public.tours;
create policy "tours write by admins" on public.tours
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "tours update by admins" on public.tours;
create policy "tours update by admins" on public.tours
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "tours delete by admins" on public.tours;
create policy "tours delete by admins" on public.tours
  for delete to authenticated
  using (public.is_admin());

grant select on public.tours to anon, authenticated;
grant insert, update, delete on public.tours to authenticated;

-- --------------------------------------------------------- tour_sessions --
create table if not exists public.tour_sessions (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid not null references public.tours (id) on delete cascade,
  starts_at timestamptz not null,
  seats_total integer not null check (seats_total between 1 and 200),
  seats_taken integer not null default 0 check (seats_taken >= 0),
  status text not null default 'open' check (status in ('open', 'closed', 'cancelled')),
  meeting_point_en text,
  meeting_point_ar text,
  note text,
  created_at timestamptz not null default now(),
  constraint tour_sessions_seats_fit check (seats_taken <= seats_total)
);

create index if not exists tour_sessions_tour_idx on public.tour_sessions (tour_id, starts_at);
create index if not exists tour_sessions_starts_at_idx on public.tour_sessions (starts_at);

alter table public.tour_sessions enable row level security;

-- visitors see the sessions that can still be booked, and the seats left on
-- them; the owner sees every session, past ones included
drop policy if exists "tour_sessions read upcoming" on public.tour_sessions;
create policy "tour_sessions read upcoming" on public.tour_sessions
  for select to anon, authenticated
  using (public.is_admin() or (status = 'open' and starts_at > now()));

drop policy if exists "tour_sessions write by admins" on public.tour_sessions;
create policy "tour_sessions write by admins" on public.tour_sessions
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "tour_sessions update by admins" on public.tour_sessions;
create policy "tour_sessions update by admins" on public.tour_sessions
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "tour_sessions delete by admins" on public.tour_sessions;
create policy "tour_sessions delete by admins" on public.tour_sessions
  for delete to authenticated
  using (public.is_admin());

grant select on public.tour_sessions to anon, authenticated;
grant insert, update, delete on public.tour_sessions to authenticated;

-- ------------------------------------------- tour bookings, in the same table --
alter table public.bookings add column if not exists tour_id uuid references public.tours (id) on delete set null;
alter table public.bookings add column if not exists tour_session_id uuid references public.tour_sessions (id) on delete set null;
alter table public.bookings add column if not exists tour_title text;
alter table public.bookings add column if not exists kind text not null default 'site';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'bookings_kind_check' and conrelid = 'public.bookings'::regclass
  ) then
    alter table public.bookings
      add constraint bookings_kind_check check (kind in ('site', 'tour'));
  end if;
end;
$$;

create index if not exists bookings_tour_session_idx on public.bookings (tour_session_id);

-- a visitor may add a site booking straight from the form, as before. A tour
-- booking carries a session, and only the function below may write one, so
-- nobody can take a seat without the seat count noticing.
drop policy if exists "bookings add own" on public.bookings;
create policy "bookings add own" on public.bookings
  for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and tour_session_id is null);

-- cancelling a tour booking gives the seats back; confirming it again takes
-- them once more, and the seats-fit rule above stops an oversell
create or replace function public.settle_tour_seats()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.tour_session_id is null then
    return new;
  end if;

  if new.status = 'cancelled' and coalesce(old.status, '') <> 'cancelled' then
    update public.tour_sessions
      set seats_taken = greatest(0, seats_taken - new.party_size)
      where id = new.tour_session_id;
  elsif new.status <> 'cancelled' and old.status = 'cancelled' then
    update public.tour_sessions
      set seats_taken = seats_taken + new.party_size
      where id = new.tour_session_id;
  end if;

  return new;
end;
$$;

drop trigger if exists bookings_settle_tour_seats on public.bookings;
create trigger bookings_settle_tour_seats
  after update of status on public.bookings
  for each row execute function public.settle_tour_seats();

-- -------------------------------------------------------- taking a seat --
create or replace function public.book_tour_session(
  p_session_id uuid,
  p_party_size integer,
  p_full_name text,
  p_phone text,
  p_email text default null,
  p_notes text default null,
  p_reference text default null
)
returns table (booking_id uuid, reference text, seats_left integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_session public.tour_sessions;
  v_tour public.tours;
  v_ref text;
  v_id uuid;
  v_taken integer;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;

  if p_party_size is null or p_party_size < 1 or p_party_size > 30 then
    raise exception 'party size out of range' using errcode = '22023';
  end if;

  if coalesce(btrim(p_full_name), '') = '' then
    raise exception 'name required' using errcode = '22023';
  end if;

  if coalesce(btrim(p_phone), '') = '' then
    raise exception 'phone required' using errcode = '22023';
  end if;

  -- the lock is what makes the seat count real: the second booking waits here
  select * into v_session from public.tour_sessions s where s.id = p_session_id for update;

  if not found then
    raise exception 'session not found' using errcode = 'P0002';
  end if;

  if v_session.status <> 'open' then
    raise exception 'session closed' using errcode = 'P0001';
  end if;

  if v_session.starts_at <= now() then
    raise exception 'session started' using errcode = 'P0001';
  end if;

  if v_session.seats_taken + p_party_size > v_session.seats_total then
    raise exception 'not enough seats' using errcode = 'P0001';
  end if;

  select * into v_tour from public.tours t where t.id = v_session.tour_id;

  v_ref := coalesce(
    nullif(btrim(p_reference), ''),
    'RT-' || to_char(v_session.starts_at at time zone 'Africa/Cairo', 'YYMMDD') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 4))
  );

  update public.tour_sessions
    set seats_taken = seats_taken + p_party_size
    where id = v_session.id
    returning seats_taken into v_taken;

  insert into public.bookings (
    user_id, reference, site_slug, site_name, visit_date, visit_time, party_size,
    full_name, phone, email, notes, ticket_category, ticket_counts, total_amount,
    currency, status, kind, tour_id, tour_session_id, tour_title
  ) values (
    v_uid, v_ref,
    coalesce(v_tour.site_slugs[1], 'tour'),
    coalesce(nullif(v_tour.title_en, ''), v_tour.slug),
    (v_session.starts_at at time zone 'Africa/Cairo')::date,
    (v_session.starts_at at time zone 'Africa/Cairo')::time,
    p_party_size,
    btrim(p_full_name), btrim(p_phone), nullif(btrim(p_email), ''), nullif(btrim(p_notes), ''),
    'tour', null,
    coalesce(v_tour.price_per_person, 0) * p_party_size,
    v_tour.currency, 'pending', 'tour', v_tour.id, v_session.id,
    coalesce(nullif(v_tour.title_en, ''), v_tour.slug)
  )
  returning id into v_id;

  return query select v_id, v_ref, (v_session.seats_total - v_taken);
end;
$$;

revoke all on function public.book_tour_session(uuid, integer, text, text, text, text, text) from public, anon;
grant execute on function public.book_tour_session(uuid, integer, text, text, text, text, text) to authenticated;

-- ---------------------------------------------- one example tour to start with --
-- Seeded only when the owner has no tours yet, so it never comes back after he
-- deletes it. He can edit or delete it from the Tours tab of the dashboard.
insert into public.tours (
  slug, title_en, title_ar, summary_en, summary_ar, description_en, description_ar,
  site_slugs, duration_minutes, price_per_person, currency,
  meeting_point_en, meeting_point_ar, included_en, included_ar, photo_url, status
)
select
  'muizz-street-walk',
  'Al-Muizz Street: A Walk Through Fatimid Cairo',
  'شارع المعز: جولة في القاهرة الفاطمية',
  'Three hours on foot through the street that was the heart of Fatimid Cairo, from Al-Hakim Mosque to the Wikala of al-Ghuri.',
  'ثلاث ساعات على الأقدام في الشارع الذي كان قلب القاهرة الفاطمية، من مسجد الحاكم بأمر الله إلى وكالة الغوري.',
  'We walk the length of Al-Muizz li-Din Allah Street, the spine of the walled city the Fatimids built in the tenth century. The tour starts at Al-Hakim Mosque, passes the house of Bayt al-Sitt Wasila and the sabils and madrasas of the Ayyubid and Mamluk quarters, and ends at the Wikala of al-Ghuri, where the street meets the gold market. The guide is with you the whole way and the pace is easy: about two kilometres, with stops to sit down.',
  'نمشي بطول شارع المعز لدين الله، العمود الفقري للمدينة المسوّرة التي بناها الفاطميون في القرن الرابع الهجري. تبدأ الجولة من مسجد الحاكم بأمر الله، وتمر ببيت الست وسيلة والأسبلة والمدارس في الحي الأيوبي والمملوكي، وتنتهي عند وكالة الغوري حيث يلتقي الشارع بسوق الذهب. المرشد معاكم طول الطريق، والإيقاع هادي: حوالي كيلومترين مع وقفات للراحة.',
  array['al-hakim-mosque', 'wasila-house', 'al-ghuri-agency'],
  180, 450.00, 'EGP',
  'In front of the main gate of Al-Hakim Mosque, Al-Muizz li-Din Allah Street',
  'أمام البوابة الرئيسية لمسجد الحاكم بأمر الله، شارع المعز لدين الله',
  E'A guided walk in Arabic or English, whichever the group prefers\nEntrance to every site on the route\nA bottle of water\nTime to sit down at the halfway point',
  E'جولة بمرشد بالعربية أو الإنجليزية حسب رغبة المجموعة\nالدخول لكل موقع على المسار\nزجاجة مياه\nوقت للراحة في منتصف الطريق',
  'img/Landmark-1.jpeg',
  'published'
where not exists (select 1 from public.tours);

insert into public.tour_sessions (tour_id, starts_at, seats_total, status)
select t.id, s.starts_at, s.seats_total, 'open'
from public.tours t
cross join (
  -- the hours are Cairo hours, the way the owner reads them on the dashboard
  values
    ((date_trunc('day', now() at time zone 'Africa/Cairo') + interval '3 days' + interval '9 hours') at time zone 'Africa/Cairo', 12),
    ((date_trunc('day', now() at time zone 'Africa/Cairo') + interval '9 days' + interval '9 hours') at time zone 'Africa/Cairo', 12),
    ((date_trunc('day', now() at time zone 'Africa/Cairo') + interval '16 days' + interval '10 hours') at time zone 'Africa/Cairo', 12)
) as s (starts_at, seats_total)
where t.slug = 'muizz-street-walk'
  and not exists (select 1 from public.tour_sessions x where x.tour_id = t.id);

--  To check it worked:
--
--    select slug, title_en, status from public.tours;
--    select t.slug, s.starts_at, s.seats_total, s.seats_taken, s.status
--    from public.tour_sessions s join public.tours t on t.id = s.tour_id
--    order by s.starts_at;
-- ============================================================================
