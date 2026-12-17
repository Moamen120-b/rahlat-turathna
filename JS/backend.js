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

  /* the site's own folder, used for the link in the confirmation email */
  function redirectTo() {
    try {
      return new URL(".", window.location.href).href;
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
