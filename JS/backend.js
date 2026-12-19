/* The data layer: accounts, favourites and bookings, on Supabase.
   JS/config.js holds the two settings; this file does the rest.

   Nothing here runs unless both settings are filled in. When they are not,
   RahlatBackend.configured is false, every call returns
   { ok: false, error: "AuthOffText" } and the pages say so instead of failing
   quietly.

   The supabase-js library is loaded from JS/supabase-client.js the first time
   a page needs it, so pages that never touch an account stay light. */

(function () {
  "use strict";

  var VENDOR_SRC = "JS/supabase-client.js";
  var PAGE_SIZE = 500;

  var cfg = window.RAHLAT_CONFIG || {};
  var url = String(cfg.SUPABASE_URL || "").trim();
  var anonKey = String(cfg.SUPABASE_ANON_KEY || "").trim();

  function filled(value) {
    return Boolean(value) && value.indexOf("PASTE_") === -1 && value.indexOf("YOUR_") === -1;
  }

  var configured = filled(url) && /^https?:\/\//.test(url) && filled(anonKey) && anonKey.length > 30;

  var client = null;
  var vendorPromise = null;
  var initPromise = null;
  var state = { ready: false, user: null, profile: null, admin: false };
  var listeners = [];

  /* the site's own translator, once main.js has run */
  function t(key) {
    var i18n = window.RahlatI18n;
    if (i18n && typeof i18n.t === "function") {
      return i18n.t(key);
    }
    return key;
  }

  function emit() {
    var snapshot = api.state();
    listeners.slice().forEach(function (listener) {
      try {
        listener(snapshot);
      } catch (error) {
        /* a broken listener must not stop the others */
      }
    });
    document.dispatchEvent(new CustomEvent("rahlat:auth", { detail: snapshot }));
  }

  function loadVendor() {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      return Promise.resolve(window.supabase);
    }
    if (vendorPromise) {
      return vendorPromise;
    }
    vendorPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = VENDOR_SRC;
      script.async = true;
      script.onload = function () {
        if (window.supabase && typeof window.supabase.createClient === "function") {
          resolve(window.supabase);
        } else {
          reject(new Error("supabase library did not load"));
        }
      };
      script.onerror = function () {
        reject(new Error("supabase library did not load"));
      };
      document.head.appendChild(script);
    });
    return vendorPromise;
  }

  /* where the link in the confirmation email lands: a page that says the
     address is confirmed and takes the visitor into the account, instead of
     the home page with nothing said */
  function redirectTo() {
    try {
      return new URL("confirm-email.html", window.location.href).href;
    } catch (error) {
      return window.location.href;
    }
  }

  function loadProfile(user) {
    return client
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .maybeSingle()
      .then(function (res) {
        if (res.error) {
          return null;
        }
        return res.data || null;
      });
  }

  /* the dashboard is open to the addresses on the allowlist. The rules in the
     database decide what those addresses can read; a visitor gets no rows here
     and stays out. */
  function loadAdminFlag(user) {
    if (!client || !user || !user.email) {
      return Promise.resolve(false);
    }
    return client
      .from("admin_emails")
      .select("email")
      .then(function (res) {
        if (res.error || !res.data) {
          return false;
        }
        var mine = String(user.email).toLowerCase();
        return res.data.some(function (row) {
          return String(row.email).toLowerCase() === mine;
        });
      })
      .catch(function () {
        return false;
      });
  }

  function applySession(session) {
    var user = session && session.user ? session.user : null;
    state.ready = true;

    if (!user) {
      state.user = null;
      state.profile = null;
      state.admin = false;
      emit();
      return;
    }

    state.user = user;
    state.profile = null;
    state.admin = false;
    emit();

    /* the profile row is written by a trigger when the account is created,
       so it can land a moment after the session does */
    loadProfile(user).then(function (profile) {
      if (!profile) {
        return new Promise(function (resolve) {
          window.setTimeout(resolve, 1200);
        }).then(function () {
          return loadProfile(user);
        });
      }
      return profile;
    }).then(function (profile) {
      return loadAdminFlag(user).then(function (admin) {
        if (!state.user || state.user.id !== user.id) {
          return;
        }
        state.profile = profile;
        state.admin = admin;
        emit();
      });
    });
  }

  function init() {
    if (!configured) {
      state.ready = true;
      return Promise.resolve(null);
    }
    if (initPromise) {
      return initPromise;
    }
    initPromise = loadVendor()
      .then(function (lib) {
        client = lib.createClient(url, anonKey, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            flowType: "pkce"
          }
        });
        /* supabase-js must not be awaited inside this callback: it is
           deferred so the library keeps its lock free */
        client.auth.onAuthStateChange(function (event, session) {
          window.setTimeout(function () {
            applySession(session);
          }, 0);
        });
        return client.auth.getSession();
      })
      .then(function (res) {
        applySession(res && res.data ? res.data.session : null);
        return client;
      })
      .catch(function () {
        state.ready = true;
        emit();
        return null;
      });
    return initPromise;
  }

  /* ---------- error messages ---------- */

  function messageOf(error) {
    if (!error) {
      return "";
    }
    return String(error.message || error.error_description || error.msg || "");
  }

  function mapError(error) {
    var text = messageOf(error).toLowerCase();
    var code = String((error && error.code) || "").toLowerCase();
    var status = Number(error && error.status) || 0;

    if (text.indexOf("failed to fetch") !== -1 || text.indexOf("networkerror") !== -1 ||
      text.indexOf("load failed") !== -1 || code === "request_timeout") {
      return "ErrNetwork";
    }
    if (code === "invalid_credentials" || text.indexOf("invalid login credentials") !== -1) {
      return "ErrAuthCredentials";
    }
    if (text.indexOf("email not confirmed") !== -1 || code === "email_not_confirmed") {
      return "ErrAuthEmailNotConfirmed";
    }
    if (text.indexOf("already registered") !== -1 || text.indexOf("already been registered") !== -1 ||
      code === "user_already_exists") {
      return "ErrAuthExists";
    }
    if (code === "weak_password" || text.indexOf("password should be") !== -1) {
      return "ErrPasswordWeak";
    }
    if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" ||
      status === 429 || text.indexOf("rate limit") !== -1 || text.indexOf("too many requests") !== -1) {
      return "ErrAuthRate";
    }
    if (text.indexOf("unable to validate email") !== -1 || text.indexOf("invalid email") !== -1 ||
      code === "email_address_invalid") {
      return "ErrEmailInvalid";
    }
    /* the tour booking function speaks plainly, so its own words are enough
       to tell a visitor what happened */
    if (text.indexOf("not enough seats") !== -1) {
      return "ErrTourFull";
    }
    if (text.indexOf("session closed") !== -1 || text.indexOf("session started") !== -1) {
      return "ErrSessionClosed";
    }
    if (text.indexOf("session not found") !== -1) {
      return "ErrSessionGone";
    }
    if (text.indexOf("not signed in") !== -1) {
      return "ErrNotSignedIn";
    }
    if (text.indexOf("row-level security") !== -1 || code === "42501") {
      return "ErrNotAllowed";
    }
    return "ErrGeneric";
  }

  function fail(error) {
    return { ok: false, error: mapError(error) };
  }

  function networkFail() {
    return { ok: false, error: "ErrNetwork" };
  }

  /* ---------- accounts ---------- */

  function requireClient() {
    return init();
  }

  function signUp(details) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c.auth
        .signUp({
          email: details.email,
          password: details.password,
          options: {
            data: {
              full_name: details.name,
              phone: details.phone
            },
            emailRedirectTo: redirectTo()
          }
        })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          var session = res.data ? res.data.session : null;
          return {
            ok: true,
            needConfirm: !session,
            user: res.data ? res.data.user : null
          };
        })
        .catch(networkFail);
    });
  }

  /* a fresh confirmation message, for the visitor whose link expired or never
     arrived. Supabase answers the same way whether or not the address still
     needs confirming, so the page never says who has an account. */
  function resendConfirmation(email) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c.auth
        .resend({
          type: "signup",
          email: email,
          options: { emailRedirectTo: redirectTo() }
        })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  function signIn(email, password) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c.auth
        .signInWithPassword({ email: email, password: password })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, user: res.data ? res.data.user : null };
        })
        .catch(networkFail);
    });
  }

  function signOut() {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: true };
      }
      return c.auth.signOut().then(function (res) {
        if (res.error) {
          return fail(res.error);
        }
        applySession(null);
        return { ok: true };
      }).catch(networkFail);
    });
  }

  /* the link in the email must land on the page that asks for a new password,
     not on the home page */
  function resetRedirect() {
    try {
      return new URL("reset-password.html", window.location.href).href;
    } catch (error) {
      return window.location.href;
    }
  }

  function resetPassword(email) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c.auth
        .resetPasswordForEmail(email, { redirectTo: resetRedirect() })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* the reset page: the visitor is signed in by the link and sets a new password */
  function updatePassword(password) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c.auth
        .updateUser({ password: password })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- favourites ---------- */

  function userId() {
    return state.user ? state.user.id : null;
  }

  function listFavorites() {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("favorites")
        .select("site_slug, created_at")
        .eq("user_id", userId())
        .order("created_at", { ascending: true })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return {
            ok: true,
            data: (res.data || []).map(function (row) {
              return row.site_slug;
            })
          };
        })
        .catch(networkFail);
    });
  }

  function addFavorites(slugs) {
    return requireClient().then(function (c) {
      if (!c || !userId() || !slugs.length) {
        return { ok: true };
      }
      var rows = slugs.map(function (slug) {
        return { user_id: userId(), site_slug: slug };
      });
      return c
        .from("favorites")
        .upsert(rows, { onConflict: "user_id,site_slug", ignoreDuplicates: true })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  function removeFavorite(slug) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("favorites")
        .delete()
        .eq("user_id", userId())
        .eq("site_slug", slug)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- bookings ---------- */

  function createBooking(record) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      if (!userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      var row = {
        user_id: userId(),
        site_slug: record.site_slug,
        site_name: record.site_name || null,
        visit_date: record.visit_date,
        visit_time: record.visit_time || null,
        party_size: record.party_size,
        full_name: record.full_name,
        phone: record.phone,
        email: record.email || (state.user ? state.user.email : null),
        notes: record.notes || null,
        ticket_category: record.ticket_category || null,
        ticket_counts: record.ticket_counts || null,
        total_amount: typeof record.total_amount === "number" ? record.total_amount : null,
        currency: record.currency || null,
        reference: record.reference,
        status: "pending"
      };
      return c
        .from("bookings")
        .insert(row)
        .select("id, reference, created_at")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function listBookings() {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("bookings")
        .select("*")
        .eq("user_id", userId())
        .order("created_at", { ascending: false })
        .limit(PAGE_SIZE)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  /* only an admin can read every booking: the database rules decide, not this
     page */
  function listAllBookings() {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(PAGE_SIZE)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  function setBookingStatus(id, status) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("bookings")
        .update({ status: status })
        .eq("id", id)
        .select("id, status")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  /* ---------- messages from the contact page ---------- */

  function sendMessage(record) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .from("messages")
        .insert({
          name: record.name,
          email: record.email,
          subject: record.subject,
          body: record.body,
          user_id: userId() || null
        })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- the dashboard's reads: the rules hand them to an admin only ---------- */

  function adminSelect(table, columns, orderBy, ascending, limit) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      var query = c.from(table).select(columns);
      if (orderBy) {
        query = query.order(orderBy, { ascending: Boolean(ascending) });
      }
      if (limit) {
        query = query.limit(limit);
      }
      return query.then(function (res) {
        if (res.error) {
          return fail(res.error);
        }
        return { ok: true, data: res.data || [] };
      }).catch(networkFail);
    });
  }

  function listProfiles() {
    return adminSelect("profiles", "id, email, full_name, phone, created_at", "created_at", false, 1000);
  }

  function listAllFavorites() {
    return adminSelect("favorites", "user_id, site_slug, created_at", "created_at", false, 2000);
  }

  function listMessages() {
    return adminSelect("messages", "*", "created_at", false, 500);
  }

  function setMessageHandled(id, handled) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("messages")
        .update({ handled: Boolean(handled) })
        .eq("id", id)
        .select("id, handled")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function listAdminEmails() {
    return adminSelect("admin_emails", "email, note, created_at", "created_at", true, 100);
  }

  function addAdminEmail(email, note) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("admin_emails")
        .insert({ email: String(email).trim().toLowerCase(), note: note || null })
        .select("email")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function removeAdminEmail(email) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("admin_emails")
        .delete()
        .eq("email", String(email).trim().toLowerCase())
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- tours ---------- */

  /* the tours on offer, newest first. A draft or an archived tour is not in
     this list: the database hands the owner every tour and the public only
     the published ones. */
  function listTours() {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .from("tours")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(200)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  function getTour(slug) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .from("tours")
        .select("*")
        .eq("slug", slug)
        .maybeSingle()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          if (!res.data) {
            return { ok: false, error: "ErrTourGone" };
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  /* the sessions a visitor may book: still open, still in the future. The
     database applies the same rule, so this only narrows the read. */
  function listSessions(tourId) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .from("tour_sessions")
        .select("id, tour_id, starts_at, seats_total, seats_taken, status, meeting_point_en, meeting_point_ar, note")
        .eq("tour_id", tourId)
        .eq("status", "open")
        .gt("starts_at", new Date().toISOString())
        .order("starts_at", { ascending: true })
        .limit(60)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  /* every session that can still be booked, across all tours: the tours page
     needs one date and one seat count per card, and this is one read for all
     of them */
  function listUpcomingSessions() {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .from("tour_sessions")
        .select("id, tour_id, starts_at, seats_total, seats_taken, status")
        .eq("status", "open")
        .gt("starts_at", new Date().toISOString())
        .order("starts_at", { ascending: true })
        .limit(500)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  /* every tour the owner has, drafts included */
  function listAllTours() {
    return adminSelect("tours", "*", "created_at", false, 200);
  }

  function listAllSessions() {
    return adminSelect("tour_sessions", "*", "starts_at", true, 1000);
  }

  function numberOrNull(value) {
    if (value === null || value === undefined || String(value).trim() === "") {
      return null;
    }
    var number = Number(value);
    return isFinite(number) ? number : null;
  }

  function tourRow(record) {
    return {
      slug: record.slug,
      title_en: record.title_en,
      title_ar: record.title_ar || null,
      summary_en: record.summary_en || null,
      summary_ar: record.summary_ar || null,
      description_en: record.description_en || null,
      description_ar: record.description_ar || null,
      site_slugs: record.site_slugs || [],
      duration_minutes: record.duration_minutes === null || record.duration_minutes === undefined ||
        record.duration_minutes === "" ? null : Number(record.duration_minutes),
      price_per_person: record.price_per_person === "" || record.price_per_person === null ||
        record.price_per_person === undefined ? 0 : Number(record.price_per_person),
      price_per_person_foreign: record.price_per_person_foreign === "" ||
        record.price_per_person_foreign === null ||
        record.price_per_person_foreign === undefined ? null : Number(record.price_per_person_foreign),
      min_seats: record.min_seats === "" || record.min_seats === null ||
        record.min_seats === undefined ? null : Math.round(Number(record.min_seats)),
      currency: record.currency || "EGP",
      meeting_point_en: record.meeting_point_en || null,
      meeting_point_ar: record.meeting_point_ar || null,
      meeting_lat: numberOrNull(record.meeting_lat),
      meeting_lng: numberOrNull(record.meeting_lng),
      included_en: record.included_en || null,
      included_ar: record.included_ar || null,
      photo_url: record.photo_url || null,
      status: record.status || "published"
    };
  }

  function saveTour(record) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      var row = tourRow(record);
      var query = record.id
        ? c.from("tours").update(row).eq("id", record.id)
        : c.from("tours").insert(row);
      return query
        .select("*")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function deleteTour(id) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("tours")
        .delete()
        .eq("id", id)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  function saveSession(record) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      var row = {
        tour_id: record.tour_id,
        starts_at: record.starts_at,
        seats_total: Number(record.seats_total),
        status: record.status || "open",
        meeting_point_en: record.meeting_point_en || null,
        meeting_point_ar: record.meeting_point_ar || null,
        note: record.note || null
      };
      var query = record.id
        ? c.from("tour_sessions").update(row).eq("id", record.id)
        : c.from("tour_sessions").insert(row);
      return query
        .select("*")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function deleteSession(id) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("tour_sessions")
        .delete()
        .eq("id", id)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* the one write a visitor makes: the database takes the seats and writes the
     booking together, so two people cannot book the same last seat */
  function bookSession(payload) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      if (!userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .rpc("book_tour_session", {
          p_session_id: payload.session_id,
          p_party_size: payload.party_size,
          p_full_name: payload.full_name,
          p_phone: payload.phone,
          p_email: payload.email || (state.user ? state.user.email : null),
          p_notes: payload.notes || null,
          p_reference: payload.reference || null,
          p_price_tier: payload.price_tier || "egyptian"
        })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          var row = Array.isArray(res.data) ? res.data[0] : res.data;
          if (!row) {
            return { ok: false, error: "ErrBookingSave" };
          }
          return { ok: true, data: row };
        })
        .catch(networkFail);
    });
  }

  /* ---------- reviews ---------- */

  /* a review is about one heritage site or one tour, never both */
  function reviewKey(record) {
    return record && record.tour_id
      ? { column: "tour_id", value: record.tour_id }
      : { column: "site_slug", value: record && record.site_slug };
  }

  /* the reviews a page shows: the approved ones, plus the visitor's own even
     while it waits for approval. The rules in the database decide, so a
     signed-out visitor simply gets the approved ones. */
  function listReviews(record) {
    return requireClient().then(function (c) {
      var key = reviewKey(record);
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      if (!key.value) {
        return { ok: false, error: "ErrGeneric" };
      }
      return c
        .from("reviews")
        .select("id, user_id, site_slug, tour_id, rating, comment, author_name, status, created_at")
        .eq(key.column, key.value)
        .order("created_at", { ascending: false })
        .limit(200)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  /* the average and the count of the approved reviews, for every site and
     tour at once: the cards and the pages all read this */
  function reviewSummary() {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      return c
        .rpc("review_summary")
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data || [] };
        })
        .catch(networkFail);
    });
  }

  /* writing one: a new review goes in, an edit of his own review updates it.
     Either way the database puts it back in the owner's queue. */
  function saveReview(record) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      if (!userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      var rating = Number(record.rating);
      if (!isFinite(rating) || rating < 1 || rating > 5) {
        return { ok: false, error: "ErrReviewRating" };
      }
      var comment = String(record.comment || "").trim();
      if (comment.length > 600) {
        return { ok: false, error: "ErrReviewComment" };
      }

      if (record.id) {
        return c
          .from("reviews")
          .update({ rating: Math.round(rating), comment: comment || null })
          .eq("id", record.id)
          .select("id, rating, comment, status, author_name, created_at")
          .single()
          .then(function (res) {
            if (res.error) {
              return fail(res.error);
            }
            return { ok: true, data: res.data };
          })
          .catch(networkFail);
      }

      var key = reviewKey(record);
      var row = { rating: Math.round(rating), comment: comment || null, user_id: userId() };
      row[key.column] = key.value;
      return c
        .from("reviews")
        .insert(row)
        .select("id, rating, comment, status, author_name, created_at")
        .single()
        .then(function (res) {
          if (res.error) {
            if (String(res.error.code || "") === "23505") {
              return { ok: false, error: "ErrReviewExists" };
            }
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  /* the dashboard: every review, whatever its status */
  function listAllReviews() {
    return adminSelect("reviews", "*", "created_at", false, 500);
  }

  function setReviewStatus(id, status) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("reviews")
        .update({ status: status })
        .eq("id", id)
        .select("id, status")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function deleteReview(id) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("reviews")
        .delete()
        .eq("id", id)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- photos ---------- */

  /* The owner's own pictures. The file goes to the "photos" bucket and the
     row in public.site_photos says which site shows it; the rules in
     supabase-schema.sql hand both writes to an address on the allowlist. */

  var PHOTO_BUCKET = "photos";

  function photoUrl(path) {
    if (!path) {
      return "";
    }
    if (/^https?:/i.test(path)) {
      return path;
    }
    return url.replace(/\/+$/, "") + "/storage/v1/object/public/" + PHOTO_BUCKET +
      "/" + String(path).replace(/^\/+/, "");
  }

  function uploadPhoto(path, blob) {
    return requireClient().then(function (c) {
      if (!c) {
        return { ok: false, error: "AuthOffText" };
      }
      if (!userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c.storage
        .from(PHOTO_BUCKET)
        .upload(path, blob, {
          contentType: (blob && blob.type) || "image/jpeg",
          cacheControl: "31536000",
          upsert: true
        })
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, path: path, url: photoUrl(path) };
        })
        .catch(networkFail);
    });
  }

  function deletePhoto(path) {
    if (!path) {
      return Promise.resolve({ ok: true });
    }
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c.storage
        .from(PHOTO_BUCKET)
        .remove([path])
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  function listSitePhotos() {
    return adminSelect("site_photos", "site_slug, photo_url, photo_path, updated_at", "updated_at", false, 50);
  }

  function saveSitePhoto(slug, photoUrlValue, path) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("site_photos")
        .upsert({
          site_slug: slug,
          photo_url: photoUrlValue,
          photo_path: path || null,
          updated_by: userId()
        }, { onConflict: "site_slug" })
        .select("site_slug, photo_url, photo_path, updated_at")
        .single()
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true, data: res.data };
        })
        .catch(networkFail);
    });
  }

  function removeSitePhoto(slug) {
    return requireClient().then(function (c) {
      if (!c || !userId()) {
        return { ok: false, error: "ErrNotSignedIn" };
      }
      return c
        .from("site_photos")
        .delete()
        .eq("site_slug", slug)
        .then(function (res) {
          if (res.error) {
            return fail(res.error);
          }
          return { ok: true };
        })
        .catch(networkFail);
    });
  }

  /* ---------- the public surface ---------- */

  var api = {
    configured: configured,

    ready: init,

    state: function () {
      return {
        ready: state.ready,
        user: state.user,
        profile: state.profile,
        admin: state.admin,
        signedIn: Boolean(state.user)
      };
    },

    user: function () {
      return state.user;
    },

    displayName: function () {
      var profile = state.profile || {};
      var meta = (state.user && state.user.user_metadata) || {};
      var name = profile.full_name || meta.full_name || "";
      if (name) {
        return name;
      }
      return state.user && state.user.email ? state.user.email : "";
    },

    onChange: function (listener) {
      if (typeof listener !== "function") {
        return function () {};
      }
      listeners.push(listener);
      if (state.ready) {
        listener(api.state());
      }
      return function () {
        var at = listeners.indexOf(listener);
        if (at !== -1) {
          listeners.splice(at, 1);
        }
      };
    },

    signUp: signUp,
    resendConfirmation: resendConfirmation,
    signIn: signIn,
    signOut: signOut,
    resetPassword: resetPassword,
    updatePassword: updatePassword,

    favourites: {
      list: listFavorites,
      add: function (slug) {
        return addFavorites([slug]);
      },
      addMany: addFavorites,
      remove: removeFavorite
    },

    bookings: {
      create: createBooking,
      listMine: listBookings,
      listAll: listAllBookings,
      setStatus: setBookingStatus
    },

    messages: {
      send: sendMessage,
      list: listMessages,
      setHandled: setMessageHandled
    },

    tours: {
      list: listTours,
      get: getTour,
      sessions: listSessions,
      upcomingSessions: listUpcomingSessions,
      book: bookSession,
      listAll: listAllTours,
      save: saveTour,
      remove: deleteTour,
      listAllSessions: listAllSessions,
      saveSession: saveSession,
      removeSession: deleteSession
    },

    photos: {
      list: listSitePhotos,
      save: saveSitePhoto,
      remove: removeSitePhoto,
      upload: uploadPhoto,
      delete: deletePhoto,
      url: photoUrl
    },

    reviews: {
      list: listReviews,
      summary: reviewSummary,
      save: saveReview,
      listAll: listAllReviews,
      setStatus: setReviewStatus,
      remove: deleteReview
    },

    admin: {
      listProfiles: listProfiles,
      listFavorites: listAllFavorites,
      listAdminEmails: listAdminEmails,
      addAdminEmail: addAdminEmail,
      removeAdminEmail: removeAdminEmail
    },

    message: function (key) {
      return t(key);
    }
  };

  window.RahlatBackend = api;

  /* start quietly on every page: this is what paints the account button and
     pulls the account's favourites */
  if (configured) {
    init();
  } else {
    state.ready = true;
  }
})();
