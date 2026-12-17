# Rahlat Turathna

A static website for **Rahlat Turathna** (رحلات تراثنا) — a heritage travel guide to Egypt's historic sites, with pages for exploring sites, booking a trip, favourites and user accounts.

Live site: https://moamen120-b.github.io/rahlat-turathna/

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home page |
| `site.html` | Site detail page |
| `booking.html` | Booking form |
| `tours.html` | The guided tours on offer, with the next date and the seats left |
| `tour.html` | One tour: what it covers, its dates, its seats and the booking form |
| `favorites.html` | Saved favourites |
| `contact.html` | Contact page with the email form |
| `login.html` / `signup.html` | Account pages |
| `account.html` | The signed-in visitor's details and bookings |
| `admin.html` | The dashboard: bookings, tours, accounts, favourites and messages, for the owner account only |

Unknown paths are served by GitHub Pages' own default 404 page.

## Structure

- `CSS/` — `style.css`, `auth.css`, `booking.css`, `tours.css`, plus bundled Bootstrap and Font Awesome
- `JS/` — `main.js`, `sites.js`, `site.js`, `booking.js`, `auth.js`, `contact.js`, `favorites.js`, `tours-page.js`, `tour-page.js`, `image-placeholders.js`
- `JS/config.js` — the two Supabase settings; `JS/backend.js` — the accounts, favourites and bookings layer; `JS/supabase-client.js` — the Supabase client library
- `supabase-schema.sql` — the tables and access rules to run once in Supabase
- `img/` — logos, landmark photos and site photos
- `fonts/` — self-hosted Cairo and Roboto web fonts (licences included)

## Accounts and bookings

Accounts, favourites and bookings are stored in a Supabase project and read
straight from the browser. The site is fully usable before that project
exists: browsing, search, the contact form and the browser-only favourites all
work, and the sign-in and booking screens say they are not switched on yet.

To switch them on, follow [`SUPABASE-SETUP.md`](SUPABASE-SETUP.md). It takes one
free project, one pasted SQL file and two lines in `JS/config.js`.

A booking is a request, not a paid ticket: it arrives as *awaiting
confirmation*, the owner confirms or cancels it from `admin.html`, and the
visitor sees the status under `account.html`.

## Tours

The owner runs the tours himself. Each tour has a title, the sites it covers, a
description, a duration, a price per person, a meeting point, what is included
and a photo, and each date it runs on has its own seats. Visitors book a date
from `tour.html`, and the seats are counted in the database so a date can never
be oversold. Tours and their dates are created from the **Tours** tab of
`admin.html`; no code change is needed to add one. See
[`SUPABASE-SETUP.md`](SUPABASE-SETUP.md#tours-with-dates-prices-and-seats).

## Editing

The site is plain HTML/CSS/JS with no build step. Edit files in this repository and commit to the `main` branch; GitHub Pages republishes automatically within a minute or two. Open `index.html` directly in a browser to preview locally.
