/* The owner's dashboard: overview, bookings, accounts, favourites and the
   messages from the contact page, in one private place.

   The page itself is public; the data is not. Every read below goes through
   the rules in supabase-schema.sql, which hand rows to an address on the
   admin_emails allowlist and to nobody else. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var notice = document.getElementById("adminNotice");
  var app = document.getElementById("adminApp");

  if (!notice || !app) {
    return;
  }

  var state = {
    tab: "overview",
    bookings: [],
    profiles: [],
    favourites: [],
    messages: [],
    loading: false
  };

  var els = {
    stats: document.getElementById("adminStats"),
    topSites: document.getElementById("adminTopSites"),
    topSaved: document.getElementById("adminTopSaved"),
    count: document.getElementById("adminCount"),
    list: document.getElementById("adminList"),
    userCount: document.getElementById("adminUserCount"),
    users: document.getElementById("adminUsers"),
    favs: document.getElementById("adminFavs"),
    msgCount: document.getElementById("adminMsgCount"),
    messages: document.getElementById("adminMessages"),
    badge: document.getElementById("adminMsgBadge"),
    search: document.getElementById("adminSearch"),
    status: document.getElementById("adminStatus"),
    site: document.getElementById("adminSite"),
    from: document.getElementById("adminFrom"),
    to: document.getElementById("adminTo"),
    clear: document.getElementById("adminClear"),
    refresh: document.getElementById("adminRefresh"),
    msgFilter: document.getElementById("adminMsgFilter")
  };

  function lang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key) {
    if (typeof translate !== "undefined" && translate[lang()] && translate[lang()][key]) {
      return translate[lang()][key];
    }
    return key;
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function locale() {
    return lang() === "ar" ? "ar-EG" : "en-GB";
  }

  function siteName(slug, fallback) {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    for (var i = 0; i < sites.length; i += 1) {
      if (sites[i].slug === slug) {
        return sites[i].name[lang()] || sites[i].name.en;
      }
    }
    return fallback || slug || "—";
  }

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function daysAgoISO(days) {
    var date = new Date();
    date.setDate(date.getDate() - days);
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function formatStamp(value) {
    if (!value) {
      return "—";
    }
    var date = new Date(value);
    if (isNaN(date.getTime())) {
      return String(value);
    }
    try {
      return date.toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
    } catch (error) {
      return String(value);
    }
  }

  /* ---------- the notice ---------- */

  function say(text, withLink) {
    notice.textContent = "";
    if (!text) {
      notice.hidden = true;
      return;
    }
    notice.hidden = false;
    notice.textContent = text;
    if (withLink) {
      notice.appendChild(document.createTextNode(" "));
      var link = document.createElement("a");
      link.href = "login.html?next=" + encodeURIComponent("admin.html");
      link.textContent = t("SIgnIn");
      notice.appendChild(link);
    }
  }

  /* ---------- overview ---------- */

  function statCard(labelKey, value, icon, tone) {
    return '<div class="admin-stat' + (tone ? " admin-stat--" + tone : "") + '">' +
      '<span class="admin-stat__icon"><i class="fa-solid ' + icon + '" aria-hidden="true"></i></span>' +
      '<span class="admin-stat__value">' + escapeHtml(value) + "</span>" +
      '<span class="admin-stat__label">' + escapeHtml(t(labelKey)) + "</span>" +
      "</div>";
  }

  function countBySite(rows, key) {
    var map = {};
    rows.forEach(function (row) {
      var slug = row[key];
      if (!slug) {
        return;
      }
      map[slug] = (map[slug] || 0) + 1;
    });
    return Object.keys(map).map(function (slug) {
      return { slug: slug, count: map[slug] };
    }).sort(function (a, b) {
      return b.count - a.count;
    });
  }

  function bars(rows, emptyKey) {
    if (!rows.length) {
      return '<p class="bookings-empty">' + escapeHtml(t(emptyKey)) + "</p>";
    }
    var max = rows[0].count || 1;
    return '<ul class="admin-bars">' + rows.map(function (row) {
      var width = Math.max(6, Math.round((row.count / max) * 100));
      return "<li>" +
        '<span class="admin-bars__name">' + escapeHtml(siteName(row.slug, row.name)) + "</span>" +
        '<span class="admin-bars__track"><span class="admin-bars__fill" style="width:' + width + '%"></span></span>' +
        '<span class="admin-bars__count">' + escapeHtml(row.count) + "</span>" +
        "</li>";
    }).join("") + "</ul>";
  }

  function renderOverview() {
    var today = todayISO();
    var week = daysAgoISO(6);
    var pending = 0;
    var confirmed = 0;
    var todayCount = 0;
    var weekCount = 0;

    state.bookings.forEach(function (row) {
      if (row.status === "pending") {
        pending += 1;
      }
      if (row.status === "confirmed") {
        confirmed += 1;
      }
      var stamp = String(row.created_at || "").slice(0, 10);
      if (stamp === today) {
        todayCount += 1;
      }
      if (stamp && stamp >= week) {
        weekCount += 1;
      }
    });

    var unread = state.messages.filter(function (row) {
      return !row.handled;
    }).length;

    els.stats.innerHTML =
      statCard("AdminStatToday", todayCount, "fa-calendar-day", "today") +
      statCard("AdminStatWeek", weekCount, "fa-calendar-week") +
      statCard("AdminStatPending", pending, "fa-hourglass-half", "pending") +
      statCard("AdminStatConfirmed", confirmed, "fa-circle-check", "confirmed") +
      statCard("AdminStatUsers", state.profiles.length, "fa-users") +
      statCard("AdminStatMessages", unread, "fa-envelope", "messages");

    els.topSites.innerHTML = bars(countBySite(state.bookings, "site_slug").slice(0, 5), "AdminNoData");
    els.topSaved.innerHTML = bars(countBySite(state.favourites, "site_slug").slice(0, 5), "AdminNoData");

    if (els.badge) {
      els.badge.textContent = String(unread);
      els.badge.hidden = unread === 0;
    }
  }

  /* ---------- bookings ---------- */

  function fillSiteFilter() {
    if (!els.site) {
      return;
    }
    var seen = {};
    var options = ['<option value="">' + escapeHtml(t("AdminFilterAll")) + "</option>"];
    state.bookings.forEach(function (row) {
      if (!row.site_slug || seen[row.site_slug]) {
        return;
      }
      seen[row.site_slug] = true;
      options.push('<option value="' + escapeHtml(row.site_slug) + '">' +
        escapeHtml(siteName(row.site_slug, row.site_name)) + "</option>");
    });
    var previous = els.site.value;
    els.site.innerHTML = options.join("");
    els.site.value = previous;
  }

  function filteredBookings() {
    var query = (els.search && els.search.value ? els.search.value : "").trim().toLowerCase();
    var status = els.status ? els.status.value : "";
    var site = els.site ? els.site.value : "";
    var from = els.from && els.from.value ? els.from.value : "";
    var to = els.to && els.to.value ? els.to.value : "";

    return state.bookings.filter(function (row) {
      if (status && (row.status || "pending") !== status) {
        return false;
      }
      if (site && row.site_slug !== site) {
        return false;
      }
      if (from && String(row.visit_date || "") < from) {
        return false;
      }
      if (to && String(row.visit_date || "") > to) {
        return false;
      }
      if (query) {
        var haystack = [row.reference, row.full_name, row.phone, row.email, row.site_name, row.site_slug, row.notes]
          .join(" ").toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });
  }

  function renderBookings() {
    var rows = filteredBookings();
    window.RahlatBookingsView.render(els.list, rows, { admin: true });
    if (els.count) {
      els.count.textContent = t("AdminShowing")
        .replace("{count}", String(rows.length))
        .replace("{total}", String(state.bookings.length));
    }
  }

  /* ---------- accounts ---------- */

  function renderUsers() {
    var counts = {};
    state.bookings.forEach(function (row) {
      if (row.user_id) {
        counts[row.user_id] = (counts[row.user_id] || 0) + 1;
      }
    });

    if (els.userCount) {
      els.userCount.textContent = t("AdminCount").replace("{count}", String(state.profiles.length));
    }

    if (!state.profiles.length) {
      els.users.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminNoData")) + "</p>";
      return;
    }

    var head = "<tr>" +
      "<th>" + escapeHtml(t("AdminUsersName")) + "</th>" +
      "<th>" + escapeHtml(t("AdminUsersEmail")) + "</th>" +
      "<th>" + escapeHtml(t("AdminUsersPhone")) + "</th>" +
      "<th>" + escapeHtml(t("AdminUsersJoined")) + "</th>" +
      "<th>" + escapeHtml(t("AdminUsersBookings")) + "</th>" +
      "</tr>";

    var body = state.profiles.map(function (row) {
      var name = row.full_name || "—";
      var email = row.email || "—";
      var phone = row.phone || "—";
      return "<tr>" +
        '<td class="bookings-name">' + escapeHtml(name) + "</td>" +
        '<td class="bidi-ltr">' + escapeHtml(email) + "</td>" +
        '<td class="bidi-ltr">' + escapeHtml(phone) + "</td>" +
        "<td>" + escapeHtml(formatStamp(row.created_at)) + "</td>" +
        '<td class="bookings-num">' + escapeHtml(counts[row.id] || 0) + "</td>" +
        "</tr>";
    }).join("");

    els.users.innerHTML = '<div class="bookings-table-wrap"><table class="bookings-table">' +
      "<thead>" + head + "</thead><tbody>" + body + "</tbody></table></div>";
  }

  /* ---------- favourites ---------- */

  function renderFavourites() {
    var rows = countBySite(state.favourites, "site_slug");
    if (!rows.length) {
      els.favs.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminNoData")) + "</p>";
      return;
    }
    var total = state.favourites.length;
    els.favs.innerHTML =
      '<p class="admin-count">' + escapeHtml(t("AdminFavTotal").replace("{count}", String(total))) + "</p>" +
      bars(rows, "AdminNoData");
  }

  /* ---------- messages ---------- */

  function renderMessages() {
    var filter = els.msgFilter ? els.msgFilter.value : "";
    var rows = state.messages.filter(function (row) {
      if (filter === "new") {
        return !row.handled;
      }
      if (filter === "done") {
        return Boolean(row.handled);
      }
      return true;
    });

    if (els.msgCount) {
      els.msgCount.textContent = t("AdminShowing")
        .replace("{count}", String(rows.length))
        .replace("{total}", String(state.messages.length));
    }

    if (!rows.length) {
      els.messages.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminMessagesEmpty")) + "</p>";
      return;
    }

    els.messages.innerHTML = rows.map(function (row) {
      return '<article class="admin-message' + (row.handled ? " is-done" : "") + '" data-message-id="' +
        escapeHtml(row.id) + '">' +
        '<header class="admin-message__head">' +
          '<h3>' + escapeHtml(row.subject) + "</h3>" +
          '<span class="admin-message__date">' + escapeHtml(formatStamp(row.created_at)) + "</span>" +
        "</header>" +
        '<p class="admin-message__from">' +
          escapeHtml(row.name) + ' · <a class="bidi-ltr" href="mailto:' + escapeHtml(row.email) + '">' +
          escapeHtml(row.email) + "</a></p>" +
        '<p class="admin-message__body">' + escapeHtml(row.body) + "</p>" +
        '<button type="button" class="btn btn-sm rounded-pill ' +
          (row.handled ? "btn-outline-secondary" : "btn-outline-warning") + '" data-message-toggle="' +
          escapeHtml(row.id) + '" data-handled="' + (row.handled ? "1" : "0") + '">' +
          escapeHtml(t(row.handled ? "AdminMessageMarkNew" : "AdminMessageMarkDone")) +
        "</button>" +
        "</article>";
    }).join("");
  }

  /* ---------- tabs ---------- */

  function showTab(name) {
    state.tab = name;
    document.querySelectorAll(".admin-tab").forEach(function (button) {
      var active = button.getAttribute("data-tab") === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll("[data-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== name;
    });
    render();
  }

  function render() {
    if (state.tab === "overview") {
      renderOverview();
    } else if (state.tab === "bookings") {
      renderBookings();
    } else if (state.tab === "users") {
      renderUsers();
    } else if (state.tab === "favourites") {
      renderFavourites();
    } else if (state.tab === "messages") {
      renderMessages();
    }
    renderOverview();
  }

  /* ---------- loading ---------- */

  function load() {
    if (state.loading) {
      return;
    }
    state.loading = true;
    if (els.count) {
      els.count.textContent = t("AdminLoading");
    }

    Promise.all([
      backend.bookings.listAll(),
      backend.admin.listProfiles(),
      backend.admin.listFavorites(),
      backend.messages.list()
    ]).then(function (results) {
      state.loading = false;
      var bookings = results[0];
      var profiles = results[1];
      var favourites = results[2];
      var messages = results[3];

      if (!bookings || !bookings.ok) {
        say(t("AdminLoadFailed"), false);
        app.hidden = true;
        return;
      }

      state.bookings = bookings.data || [];
      state.profiles = profiles && profiles.ok ? profiles.data || [] : [];
      state.favourites = favourites && favourites.ok ? favourites.data || [] : [];
      state.messages = messages && messages.ok ? messages.data || [] : [];

      fillSiteFilter();
      app.hidden = false;
      render();
    });
  }

  /* ---------- the controls ---------- */

  document.querySelectorAll(".admin-tab").forEach(function (button) {
    button.addEventListener("click", function () {
      showTab(button.getAttribute("data-tab"));
    });
  });

  if (els.refresh) {
    els.refresh.addEventListener("click", load);
  }

  [els.search, els.status, els.site, els.from, els.to].forEach(function (field) {
    if (!field) {
      return;
    }
    field.addEventListener("input", renderBookings);
    field.addEventListener("change", renderBookings);
  });

  if (els.clear) {
    els.clear.addEventListener("click", function () {
      if (els.search) {
        els.search.value = "";
      }
      if (els.status) {
        els.status.value = "";
      }
      if (els.site) {
        els.site.value = "";
      }
      if (els.from) {
        els.from.value = "";
      }
      if (els.to) {
        els.to.value = "";
      }
      renderBookings();
    });
  }

  if (els.msgFilter) {
    els.msgFilter.addEventListener("change", renderMessages);
  }

  /* confirming or cancelling a booking, from the row itself */
  if (els.list) {
    els.list.addEventListener("change", function (event) {
      var select = event.target && event.target.closest ? event.target.closest("[data-status-for]") : null;
      if (!select) {
        return;
      }
      var id = select.getAttribute("data-status-for");
      var status = select.value;
      select.disabled = true;
      backend.bookings.setStatus(id, status).then(function (res) {
        select.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        state.bookings = state.bookings.map(function (row) {
          if (row.id !== id) {
            return row;
          }
          row.status = status;
          return row;
        });
        render();
        window.RahlatToast(t("AdminStatusChanged"));
      });
    });
  }

  /* marking a message as done */
  if (els.messages) {
    els.messages.addEventListener("click", function (event) {
      var button = event.target && event.target.closest ? event.target.closest("[data-message-toggle]") : null;
      if (!button) {
        return;
      }
      var id = button.getAttribute("data-message-toggle");
      var next = button.getAttribute("data-handled") !== "1";
      button.disabled = true;
      backend.messages.setHandled(id, next).then(function (res) {
        button.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        state.messages = state.messages.map(function (row) {
          if (row.id !== id) {
            return row;
          }
          row.handled = next;
          return row;
        });
        render();
      });
    });
  }

  document.addEventListener("rahlat:lang", function () {
    if (!app.hidden) {
      render();
    }
  });

  /* ---------- who may see it ---------- */

  if (!backend || !backend.configured) {
    say(t("AuthOffText"));
    return;
  }

  backend.onChange(function (stateNow) {
    if (!stateNow.signedIn) {
      app.hidden = true;
      say(t("AdminOnly"), true);
      return;
    }
    if (!stateNow.admin) {
      app.hidden = true;
      say(t("AdminNotAdmin"), false);
      return;
    }
    say("");
    if (app.hidden) {
      load();
    }
  });
})();
