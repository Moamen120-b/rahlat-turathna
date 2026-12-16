# Switching on accounts and bookings

The site is plain files on GitHub Pages, so there is no server of its own. The
accounts, the favourites and the bookings live in a free Supabase project
instead, and the pages talk to it straight from the browser.

Nothing in this file is needed for the site to run: with the settings still on
their placeholders, every page works and the sign-in, sign-up and booking
screens say plainly that they are not switched on yet. Do these steps when you
are ready to take real accounts and bookings.

## 1. Create the project

1. Sign in at <https://supabase.com> and choose **New project**.
2. Give it a name, a database password (save it somewhere safe) and the region
   closest to Egypt (Frankfurt or Ireland work well).
3. Wait for the project to finish building, about two minutes.

## 2. Create the tables and the rules

1. In the project, open **SQL Editor** and choose **New query**.
2. Paste the whole of [`supabase-schema.sql`](supabase-schema.sql) and press
   **Run**.
3. You should see "Success. No rows returned". The tables `profiles`,
   `favorites`, `bookings`, `messages` and `admin_emails` now exist, with the
   rules that keep one visitor's rows away from another's.

## 3. Put the two settings in the site

1. In the project, open **Settings → API**.
2. Copy **Project URL** and the **anon** / **public** key.
3. Open [`JS/config.js`](JS/config.js) and replace the two placeholders with
   them:

   ```js
   window.RAHLAT_CONFIG = {
     SUPABASE_URL: "https://your-project.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOi..."
   };
   ```

4. Commit. The anon key is designed to be public: it can only do what the rules
   in `schema.sql` allow. Never put the **service_role** key in this file.

## 4. Tell Supabase where the site is

1. Open **Authentication → URL Configuration**.
2. Set **Site URL** to `https://moamen120-b.github.io/rahlat-turathna/`.
3. Add the same address under **Redirect URLs**.

Without this step the confirmation links in the sign-up email point at
`localhost` and do nothing.

## 5. Decide about the confirmation email

**Authentication → Providers → Email** has a **Confirm email** switch.

- **On** (the default): after signing up, a visitor must open the link in the
  email before signing in. Safer, and the site already shows the "check your
  email" card. The built-in mail sender is limited to a few messages an hour;
  for real traffic add your own SMTP server under **Authentication → Settings**.
- **Off**: a new account is signed in straight away, with no email at all.
  Simpler to test, but anyone can sign up with an address they do not own.

## 6. Put yourself on the dashboard allowlist

The dashboard is opened by email address, from the `admin_emails` table. Nobody
else can read any of it, whatever page they open.

1. Sign up on the site with the account you want to own it.
2. In **SQL Editor**, run this with your own address:

   ```sql
   insert into public.admin_emails (email, note)
   values ('you@example.com', 'Owner')
   on conflict (email) do nothing;
   ```

3. Sign out and in again, then open `admin.html`.

To let a second person in later, add their address the same way. To take access
away, delete the row: `delete from public.admin_emails where email = '...';`

The dashboard has five sections: **Overview** (bookings today and this week,
what is waiting for an answer, confirmed bookings, registered accounts, new
messages, and the sites people book and save most), **Bookings** (filter by
status, site and visit dates, confirm or cancel in place), **Accounts** (every
account, when it signed up, how many bookings it has), **Favourites** (which
sites get saved most) and **Messages** (what visitors send from the contact
page, marked done when answered).

## 7. Check it works

1. Sign up, confirm the email if it is on, then sign in.
2. Tap a heart on a site, reload the page, then sign in on another device: the
   same sites are saved.
3. Open a site page and send a booking. It appears under **My account** and on
   `admin.html` with the status **Awaiting confirmation**.
4. On `admin.html`, change that booking to **Confirmed**; the visitor sees the
   new status under **My account**.
5. Send a message from `contact.html` and find it under **Messages** on the
   dashboard.

## Notes

- **Free plan**: 500 MB database, 50,000 monthly active users, and a project
  that has had no activity for a week is paused until you restore it from the
  dashboard.
- **No payment** is taken anywhere. A booking is a request: it arrives as
  *awaiting confirmation* and the owner confirms or cancels it from
  `admin.html`.
- **Deleting an account** in Supabase deletes that visitor's favourites and
  bookings with it.
- **Contact messages** are stored in the `messages` table, so they are waiting
  for you on the dashboard instead of only in your mail app. Anyone may send
  one; only the allowlist may read them.
