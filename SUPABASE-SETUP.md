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
   `favorites`, `bookings`, `messages`, `admin_emails`, `tours`,
   `tour_sessions`, `reviews` and `site_photos` now exist, with the rules that
   keep one visitor's rows away from another's, plus the function that books a
   seat on a tour. The `photos` storage bucket is created too, for the pictures
   you upload yourself.

   Running the same file again later is safe: every step checks before it
   changes anything, so it never wipes a tour, a booking or an account.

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

## 5. The confirmation email, and who answers it

**Authentication → Providers → Email** has a **Confirm email** switch. It is
**on**: a new account is not usable until the person opens the link that
Supabase mails to **the address they typed in the form**. Nobody at the site
has to approve an account, and the owner never receives a copy of somebody
else's confirmation.

What happens, step by step:

1. The visitor fills in `signup.html` and presses **Create account**.
2. Supabase sends the message to the visitor's own address. The page then shows
   **Check your email**, with the address it went to and a **Send it again**
   link in case the message is slow or lands in spam.
3. The visitor opens the link. It lands on `confirm-email.html`, which says the
   address is confirmed and signs them in, with a button to **My account**.
4. A link that was already used, or has expired, lands on the same page in its
   "this link did not work" state: it takes the address and sends a fresh link.

The `emailRedirectTo` in `JS/backend.js` points at `confirm-email.html`, so
**Authentication → URL Configuration** must keep the site's own address and its
wildcard in **Redirect URLs** (`https://moamen120-b.github.io/rahlat-turathna/`
and `.../rahlat-turathna/**`). Without them Supabase sends the visitor to the
Site URL instead and the confirmation page is skipped.

### The message itself

The wording lives in **Authentication → Emails → Templates → Confirm sign up**,
not in this repository, and its one link is `{{ .ConfirmationURL }}`. Do not
replace that variable with a hand-written address: only Supabase can build a
working one-time link. A bilingual version of that message is saved in the
dashboard; if the messages still arrive in the default English wording, edit or
re-save the template there, since the dashboard is what decides it.

### Why every message also shows up in the owner's mailbox

The sender is the owner's Gmail account (see the section on account emails
below), so Gmail keeps a copy of every message the site sends in its **Sent**
folder. That copy is the owner's record, not a request for the owner to confirm
anything: the person who signed up is the only one who can use the link, and
only in the browser they signed up with.

If that copy is unwanted, the fix is a different sending identity (a domain of
your own, or a provider such as Resend, Brevo or Mailgun), not a change in the
site's code.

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

The dashboard has six sections: **Overview** (bookings today and this week,
what is waiting for an answer, confirmed bookings, registered accounts, new
messages, and the sites people book and save most), **Bookings** (filter by
status, site and visit dates, confirm or cancel in place), **Accounts** (every
account, when it signed up, how many bookings it has), **Favourites** (which
sites get saved most) and **Messages** (what visitors send from the contact
page, marked done when answered), and **Tours**, described below.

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


## Tours with dates, prices and seats

The tours are the owner's own guided walks. Each one is a row in `tours`, and
each date it runs on is a row in `tour_sessions` with its own number of seats.

### Adding a tour, from the site

Open `admin.html`, choose the **Tours** tab, then **New tour**:

1. **Title (English)** and **Link name** are the only two required fields. The
   link name is what appears in the address: `tour.html?slug=muizz-street-walk`.
2. **Title (Arabic)** and the other Arabic fields are optional. Any Arabic field
   left empty shows the English text instead, so a half-translated tour still
   reads properly.
3. **Sites on the tour** is the list the tour page links to. Hold Ctrl (or Cmd)
   to choose more than one.
4. **Price per person (Egyptian)** is what one Egyptian visitor pays, and
   **Price per person (non-Egyptian)** is what anyone else pays, in the currency
   you type. Leave the second one empty and everybody pays the first price. The
   two exist because the sites charge a much higher admission to visitors who
   are not Egyptian, and the tour price includes those tickets.
5. **Minimum to run (people)** is the least number of booked seats the tour
   needs before it goes ahead. It is not a lock: visitors can still book below
   it. The tour page tells every visitor that the tour runs only when it reaches
   that number, and the dashboard marks a date that has not got there yet as
   below the minimum, so you can decide whether to call it off. Nothing is
   cancelled for you. Leave the field empty and the tour has no minimum.
6. **Visibility**: *On the site* shows it, *Draft* and *Archived* keep it hidden
   while you work on it. Only you can see a hidden tour.
7. **Save the tour**. The **Dates and seats** part appears once the tour exists.

### Adding a date, and the seats

Under **Dates and seats**, pick a date, a start time and how many seats that
date has, then **Add this date**. Each date shows how many of its seats are
booked and who booked them, and can be closed (**Close booking**) or deleted.

- A closed date disappears from the site; nobody can book it.
- Deleting a date keeps its bookings in the **Bookings** tab, so the visitor
  still has a record.
- The seats are counted in the database, not in the page: a booking takes its
  seats inside one locked transaction, so two visitors cannot both get the last
  seat. A date that fills up shows **Fully booked** and cannot be booked.
- Cancelling a booking in the **Bookings** tab puts its seats back on the date.
  Confirming it again takes them once more.

### What a visitor sees

`tours.html` lists every published tour with its next date, both prices and the
seats left. `tour.html?slug=...` shows one tour: what it covers, what is
included, where it meets, its dates and seats, and the form that asks for
seats. When a tour has a second price, the form asks the visitor whether he is
Egyptian and the total follows the answer, so a non-Egyptian books at the
non-Egyptian price and cannot take the Egyptian one by accident. The
**Bookings** tab shows which of the two a request came in at, next to the tour
name. A visitor must be signed in to book, exactly as on the site booking
page. Nothing is charged: the booking arrives as *awaiting confirmation* and
you answer it from the **Bookings** tab.

If your database was created before the second price existed, run the block
headed **TWO PRICES PER TOUR** at the end of `supabase-schema.sql` once in the
SQL Editor. It adds the two columns, records the tier on each booking, and
fills the non-Egyptian price on the tours that are already there.

### The example tour

The SQL file seeds one tour, **Al-Muizz Street: A Walk Through Fatimid Cairo**,
with three dates, so the pages are not empty on the first day. It is an ordinary
tour: edit it, change its price and dates, or delete it from the **Tours** tab.
The seed only runs when the `tours` table is empty, so a deleted example does
not come back.

## Reviews, and approving them

A visitor who is signed in can rate a heritage site or a tour from one to five
stars and add a short comment. A review is never published on its own: it is
written as *waiting*, and the site shows it only after the owner approves it.

### Approving, hiding and deleting

Open `admin.html` and choose the **Reviews** tab. The number on the tab is how
many reviews are waiting.

- **Approve** puts the review on the site with its stars, and counts it in the
  average.
- **Hide** takes an approved review off the site without deleting it.
- **Delete** removes it for good.
- The filter above the list shows only the waiting ones, only the published
  ones, or only the hidden ones.

The average and the number of reviews appear on the site page, on the tour page,
and on the cards of the home page and the tours page. A place with no approved
review says *No reviews yet*.

### What the rules enforce

- One review per visitor per place. Writing a second one edits the first.
- A new review is always written as *waiting*: the page cannot publish one.
  Editing your own review sends it back to the queue, so a published review
  cannot be changed after approval without you seeing it again.
- The author's name is copied from the visitor's profile when the review is
  written, so a review cannot be signed with someone else's name.
- Everyone, signed in or not, reads the approved reviews. A signed-in visitor
  also reads back his own review while it waits.

### The map, and where a tour meets

Every heritage site carries its coordinates in `JS/sites.js` (`coords`), and that
is what the map on its page and the **Directions** button use. The map is
OpenStreetMap, with the Leaflet library served from the site itself, so there is
no key, no account and no bill.

A tour's meeting point is the two optional fields **Latitude** and **Longitude**
in the tour editor. Leave both empty and the map shows the first site on the
tour's route instead. To get the numbers, open the place in Google Maps, right
click the exact spot and copy the pair: latitude first, then longitude.

## Photos you upload yourself

Every heritage site has a photo of its own in `JS/sites.js`. The **Site photos**
tab of the dashboard (`admin.html`) lets you put a picture you took in front of
it, and the **Tours** tab takes one for a tour.

### Uploading a picture for a site

1. Open `admin.html` and choose the **Site photos** tab. All twelve sites are
   listed with the photo each one shows now, and whether it is the built-in
   picture or yours.
2. Press **Upload a photo** on the row you want. On a phone this opens the camera
   and the gallery; on a computer it opens the file picker.
3. Choose the picture. It is shrunk in the browser to at most 1600 pixels on the
   long side and turned into a JPEG of a few hundred kilobytes, then uploaded. A
   photo straight from a phone camera is five or six megabytes, so this is what
   keeps the free storage roomy and the pages quick.
4. The row switches to **Your photo**, and from the next load the site page, the
   cards on the home page and the preview when the link is shared all show it.

**Back to the built-in photo** deletes the uploaded file and its row, and the
site shows its original picture again.

### Uploading a picture for a tour

Open the tour in the **Tours** tab and use **Upload a photo** under the photo
field. The address of the uploaded picture is written into the field; press
**Save the tour** to keep it. The field still takes a link or one of the site
photos if you prefer.

### What it creates, and what the rules enforce

- A storage bucket called `photos`, readable by anyone, with each file limited
  to 5 MB and to JPG, PNG and WebP.
- `public.site_photos`, one row per site that has your own picture: the address
  of the file and where it sits in the bucket.
- Only an address on the `admin_emails` allowlist may upload, replace or delete a
  photo. Anyone may look at one, which is what a public page needs.
- Replacing a photo deletes the file it replaced, so the bucket does not fill up
  with pictures nothing points at.

The block that does all this is at the end of `supabase-schema.sql`, under
"PHOTOS: your own pictures". Running it again is safe.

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

## Forgot password

The site has a full way back into an account:

- `login.html` carries a **Forgot your password?** link.
- `forgot-password.html` takes the email and asks Supabase to send the reset message.
- `reset-password.html` is where the link in that message lands; it asks for the new
  password twice and saves it with `auth.updateUser`.

For the emailed link to land on the live site, two values in the dashboard must be right:

1. **Authentication -> URL Configuration -> Site URL** must be
   `https://moamen120-b.github.io/rahlat-turathna/`.
2. **Authentication -> URL Configuration -> Redirect URLs** must list
   `https://moamen120-b.github.io/rahlat-turathna/**` (the wildcard covers
   `reset-password.html`).

If the link opens a `localhost` page instead, the Site URL is still on its default.

### How many account emails the site can send

The account emails no longer go through Supabase's own mail service, so the
2-an-hour cap is gone. They are sent from the owner's Gmail account, with the sender
name on the message.

- **Authentication -> Emails -> SMTP Settings** is switched on:
  - Sender email address `momenshapan120@gmail.com`
  - Sender name `Rahlat Turathna`
  - Host `smtp.gmail.com`, port `465`
  - Username `momenshapan120@gmail.com`
  - Password: a Google **App Password**, not the Gmail password
- **Authentication -> Rate Limits -> emails per hour** is `30`.

The app password is made at <https://myaccount.google.com/apppasswords>. That page
only works when 2-Step Verification is turned on for the Google account, so turn it
on first if the page says app passwords are not available. Give it a name you
recognise, such as "Supabase Rahlat Turathna", and paste the 16-character password
into the SMTP settings. Three things worth knowing:

- Changing the Google account password cancels every app password, and the account
  emails stop until a new one is pasted in. Check that first if sign-ups and resets
  go quiet.
- An app password also lets mail apps read the mailbox, not only send from it. Cancel
  it on the same page when it is no longer wanted.
- Gmail has its own daily sending limit, which is why the limit here is 30 an hour
  and not higher.

If you later get a domain of your own, a sending service such as Resend, Brevo or
Mailgun can send as `no-reply@` that domain and the limit can go higher. Nothing in
the site's code changes either way.

### Tell me when a booking arrives

The site can send a message the moment a booking is made, so the dashboard does
not have to be open. It ships switched off: nothing is sent until a channel is
given its key.

What is already in the database:

- `public.notice_settings` - one row. `channel` is `off`, `telegram`,
  `whatsapp` or `email`, and the row holds that channel's key. Row level
  security is on with no policy, and anon and authenticated have no grant, so
  no visitor can read it.
- `public.notice_log` - one row per message the site tried to send, with the
  `pg_net` request id. The owner can read it from the dashboard session.
- `public.notice_send(text, reference)` - the only function that talks to the
  outside. `public.notice_test()` sends one sample message through whatever
  channel is set.
- A trigger on `public.bookings`, `notice_new_booking`, calls it after every new
  booking with the tour or site name, the date, the party size, the total, the
  name, the phone and the reference.

Pick one channel and put its details in that one row.

**Telegram** (free, no business account, arrives as a phone notification):

1. In Telegram, message `@BotFather`, send `/newbot`, choose a name; it replies
   with a token such as `123456789:AA...`.
2. Send any message to the new bot.
3. Open `https://api.telegram.org/bot<token>/getUpdates` and copy the number in
   `"chat":{"id":...}`.

```sql
update public.notice_settings
   set channel = 'telegram',
       telegram_token = '123456789:AA...',
       telegram_chat_id = '123456789',
       updated_at = now()
 where id = 1;
```

**Email through Resend** (free tier, no domain needed for mail to yourself):

1. Sign up at <https://resend.com> with the Gmail address, then create an API
   key under API Keys and copy it (it starts with `re_`).
2. The sender stays `onboarding@resend.dev`, which Resend only lets send to the
   address that owns the account - which is the one below.

```sql
update public.notice_settings
   set channel = 'email',
       email_to = 'momenshapan120@gmail.com',
       resend_key = 're_...',
       updated_at = now()
 where id = 1;
```

**WhatsApp** has two routes:

- *Free, five minutes, through a third-party service (CallMeBot).* The message
  text passes through that service. Send a WhatsApp message to
  `+34 644 51 95 23` saying `I allow callmebot to send me messages`; it replies
  with an API key.

  ```sql
  update public.notice_settings
     set channel = 'whatsapp',
         whatsapp_phone = '201033130593',
         whatsapp_key = '...',
         updated_at = now()
   where id = 1;
  ```

- *Official, through Meta.* It needs a WhatsApp Business account, a phone number
  registered to it, a permanent access token, and an approved utility message
  template: a message the business starts outside a 24-hour conversation window
  must be a template, so the text above would become a template with
  placeholders. Nothing in the database has to change beyond the channel row;
  the URL and the body in `notice_send` would take the template name.

To check a channel after switching it on:

```sql
select public.notice_test();
select * from public.notice_log order by id desc limit 1;
select status_code, left(content, 200) from net._http_response order by id desc limit 1;
```

`status_code` 200 means the provider took the message; 401 or 403 means the key
is wrong; a null response a few seconds after the request means it has not
finished yet.
