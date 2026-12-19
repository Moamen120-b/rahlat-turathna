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
    tours: [],
    sessions: [],
    reviews: [],
    sitePhotos: [],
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
    msgFilter: document.getElementById("adminMsgFilter"),
    revCount: document.getElementById("adminRevCount"),
    reviews: document.getElementById("adminReviews"),
    revFilter: document.getElementById("adminRevFilter"),
    revBadge: document.getElementById("adminRevBadge"),
    sitePhotos: document.getElementById("adminSitePhotos"),
    sitePhotoCount: document.getElementById("adminSitePhotoCount"),
    qrCount: document.getElementById("adminQrCount")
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
      els.userCount.textContent = t("AdminTabUsers") + ": " + state.profiles.length;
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

  /* ---------- reviews ----------
     A new review is written as 'pending' and stays off the site until it is
     approved here. Approving, hiding and deleting are the three things the
     owner does; the numbers on the cards follow by themselves. */

  function reviewStatusKey(status) {
    if (status === "approved") {
      return "StatusReviewApproved";
    }
    return status === "hidden" ? "StatusReviewHidden" : "StatusReviewPending";
  }

  function reviewTargetName(row) {
    if (row.tour_id) {
      var tour = state.tours.filter(function (item) {
        return item.id === row.tour_id;
      })[0];
      return tour ? tourTitle(tour) : t("AdminReviewOnTour");
    }
    return siteName(row.site_slug, row.site_slug || "");
  }

  function reviewStars(rating) {
    if (window.RahlatReviews && typeof window.RahlatReviews.stars === "function") {
      return window.RahlatReviews.stars(rating);
    }
    return escapeHtml(String(rating) + " / 5");
  }

  function filteredReviews() {
    var filter = els.revFilter ? els.revFilter.value : "";
    if (!filter) {
      return state.reviews;
    }
    return state.reviews.filter(function (row) {
      return row.status === filter;
    });
  }

  function paintReviewBadge() {
    var waiting = state.reviews.filter(function (row) {
      return row.status === "pending";
    }).length;
    if (!els.revBadge) {
      return;
    }
    els.revBadge.textContent = String(waiting);
    els.revBadge.hidden = waiting === 0;
  }

  function renderReviews() {
    if (!els.reviews) {
      return;
    }

    var rows = filteredReviews();
    if (els.revCount) {
      els.revCount.textContent = t("AdminTabReviews") + ": " + rows.length;
    }

    if (!rows.length) {
      els.reviews.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminReviewNone")) + "</p>";
      return;
    }

    els.reviews.innerHTML = rows.map(function (row) {
      var actions = "";
      if (row.status !== "approved") {
        actions += '<button type="button" class="btn btn-outline-success rounded-pill btn-sm" data-rev-approve="' +
          escapeHtml(row.id) + '">' + escapeHtml(t("AdminReviewApprove")) + "</button>";
      }
      if (row.status !== "hidden") {
        actions += '<button type="button" class="btn btn-outline-secondary rounded-pill btn-sm" data-rev-hide="' +
          escapeHtml(row.id) + '">' + escapeHtml(t("AdminReviewHide")) + "</button>";
      }
      actions += '<button type="button" class="btn btn-outline-danger rounded-pill btn-sm" data-rev-delete="' +
        escapeHtml(row.id) + '">' + escapeHtml(t("AdminReviewDelete")) + "</button>";

      var tone = row.status === "approved" ? "confirmed" : row.status === "hidden" ? "cancelled" : "pending";
      var comment = String(row.comment || "").trim();

      return '<article class="admin-review" data-review-id="' + escapeHtml(row.id) + '">' +
        '<div class="admin-review__main">' +
          '<div class="admin-review__top">' +
            '<span class="admin-review__target">' + escapeHtml(reviewTargetName(row)) + "</span>" +
            '<span class="status-pill status-pill--' + tone + '">' +
              escapeHtml(t(reviewStatusKey(row.status))) + "</span>" +
          "</div>" +
          '<div class="admin-review__meta">' + reviewStars(row.rating) +
            " &middot; " + escapeHtml(row.author_name || "") +
            " &middot; " + escapeHtml(formatStamp(row.created_at, true)) + "</div>" +
          (comment ? '<p class="admin-review__text">' + escapeHtml(comment) + "</p>" : "") +
        "</div>" +
        '<div class="admin-review__actions">' + actions + "</div>" +
      "</article>";
    }).join("");
  }

  function setReview(id, status, doneKey) {
    return backend.reviews.setStatus(id, status).then(function (res) {
      if (!res || !res.ok) {
        window.RahlatToast(t((res && res.error) || "ErrGeneric"));
        return;
      }
      state.reviews = state.reviews.map(function (row) {
        if (row.id !== id) {
          return row;
        }
        var next = {};
        Object.keys(row).forEach(function (key) {
          next[key] = row[key];
        });
        next.status = status;
        return next;
      });
      window.RahlatToast(t(doneKey));
      renderReviews();
      paintReviewBadge();
    });
  }

  if (els.revFilter) {
    els.revFilter.addEventListener("change", renderReviews);
  }

  if (els.reviews) {
    els.reviews.addEventListener("click", function (event) {
      var target = event.target.closest ? event.target.closest("[data-rev-approve], [data-rev-hide], [data-rev-delete]") : null;
      if (!target) {
        return;
      }
      var approve = target.getAttribute("data-rev-approve");
      var hide = target.getAttribute("data-rev-hide");
      var remove = target.getAttribute("data-rev-delete");

      target.disabled = true;
      if (approve) {
        setReview(approve, "approved", "AdminReviewApproved").then(function () {
          target.disabled = false;
        });
        return;
      }
      if (hide) {
        setReview(hide, "hidden", "AdminReviewHiddenMsg").then(function () {
          target.disabled = false;
        });
        return;
      }
      if (!window.confirm(t("AdminReviewDeleteConfirm"))) {
        target.disabled = false;
        return;
      }
      backend.reviews.remove(remove).then(function (res) {
        target.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        state.reviews = state.reviews.filter(function (row) {
          return row.id !== remove;
        });
        window.RahlatToast(t("AdminReviewDeleted"));
        renderReviews();
        paintReviewBadge();
      });
    });
  }

  /* ---------- the photos of the twelve sites ----------

     Each site carries a photo in JS/sites.js. This tab lets the owner put his
     own picture in front of it: the file is shrunk in the browser, uploaded to
     the "photos" bucket, and remembered in public.site_photos. "Back to the
     built-in photo" deletes both, so nothing is left behind. */

  function sitePhotoRow(slug) {
    return state.sitePhotos.filter(function (row) {
      return row.site_slug === slug;
    })[0] || null;
  }

  function siteBySlug(slug) {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    return sites.filter(function (site) {
      return site.slug === slug;
    })[0] || null;
  }

  function sitePhotoHtml(site) {
    var row = sitePhotoRow(site.slug);
    var builtin = site.builtinImage || site.image;
    var src = row ? row.photo_url : builtin;
    var name = site.name ? site.name[lang()] || site.name.en : site.slug;

    var meta = row
      ? '<span class="status-pill status-pill--confirmed">' + escapeHtml(t("AdminPhotoYour")) + "</span>" +
        "<span>" + escapeHtml(formatStamp(row.updated_at, true)) + "</span>"
      : '<span class="status-pill status-pill--pending">' + escapeHtml(t("AdminPhotoBuiltin")) + "</span>";

    return '<article class="admin-photo" data-photo-slug="' + escapeHtml(site.slug) + '">' +
      '<span class="admin-photo__thumb"><img src="' + escapeHtml(src) + '" alt="" loading="lazy"></span>' +
      '<div class="admin-photo__main">' +
        '<h3 class="admin-photo__title">' + escapeHtml(name) + "</h3>" +
        '<div class="admin-photo__meta">' + meta + "</div>" +
      "</div>" +
      '<div class="admin-photo__actions">' +
        '<label class="btn btn-outline-warning rounded-pill btn-sm" for="photoFile-' + escapeHtml(site.slug) + '">' +
          '<i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> ' +
          escapeHtml(t(row ? "AdminPhotoChange" : "AdminPhotoUpload")) +
        "</label>" +
        '<input type="file" class="visually-hidden" id="photoFile-' + escapeHtml(site.slug) + '"' +
          ' accept="image/*" data-photo-input="' + escapeHtml(site.slug) + '">' +
        (row
          ? '<button type="button" class="btn btn-outline-danger rounded-pill btn-sm" data-photo-reset="' +
            escapeHtml(site.slug) + '">' + escapeHtml(t("AdminPhotoReset")) + "</button>"
          : "") +
      "</div>" +
    "</article>";
  }

  function renderSitePhotos() {
    if (!els.sitePhotos) {
      return;
    }
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    if (els.sitePhotoCount) {
      els.sitePhotoCount.textContent = t("AdminTabPhotos") + ": " + sites.length;
    }
    els.sitePhotos.innerHTML = sites.map(sitePhotoHtml).join("");
  }

  function reloadSitePhotos() {
    return backend.photos.list().then(function (res) {
      if (res && res.ok) {
        state.sitePhotos = res.data || [];
      }
      renderSitePhotos();
    });
  }

  function uploadSitePhoto(slug, file) {
    var photos = window.RahlatPhotos;
    if (!photos || !backend || !backend.photos) {
      return;
    }
    var before = sitePhotoRow(slug);
    var uploadedPath = "";
    var saved = false;

    window.RahlatToast(t("AdminPhotoWorking"));

    photos.resize(file).then(function (shrunk) {
      uploadedPath = photos.fileName("sites", slug);
      return backend.photos.upload(uploadedPath, shrunk.blob);
    }).then(function (res) {
      if (!res || !res.ok) {
        throw res || { error: "ErrGeneric" };
      }
      return backend.photos.save(slug, res.url, res.path).then(function (row) {
        if (!row || !row.ok) {
          throw row || { error: "ErrGeneric" };
        }
        saved = true;
      });
    }).then(function () {
      /* the picture this one replaces is no longer used by any page */
      if (before && before.photo_path && before.photo_path !== uploadedPath) {
        backend.photos.delete(before.photo_path);
      }
      return reloadSitePhotos();
    }).then(function () {
      window.RahlatToast(t("AdminPhotoSaved"));
    }).catch(function (error) {
      if (uploadedPath && !saved) {
        backend.photos.delete(uploadedPath);
      }
      window.RahlatToast(t((error && error.error) || "ErrGeneric"));
    });
  }

  function resetSitePhoto(slug) {
    var row = sitePhotoRow(slug);
    if (!row) {
      return Promise.resolve();
    }
    return backend.photos.remove(slug).then(function (res) {
      if (!res || !res.ok) {
        window.RahlatToast(t((res && res.error) || "ErrGeneric"));
        return;
      }
      if (row.photo_path) {
        backend.photos.delete(row.photo_path);
      }
      return reloadSitePhotos().then(function () {
        window.RahlatToast(t("AdminPhotoResetDone"));
      });
    });
  }

  if (els.sitePhotos) {
    els.sitePhotos.addEventListener("change", function (event) {
      var input = event.target.closest ? event.target.closest("[data-photo-input]") : null;
      if (!input || !input.files || !input.files.length) {
        return;
      }
      var slug = input.getAttribute("data-photo-input");
      var file = input.files[0];
      input.value = "";
      uploadSitePhoto(slug, file);
    });

    els.sitePhotos.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-photo-reset]") : null;
      if (!button) {
        return;
      }
      if (!window.confirm(t("AdminPhotoResetConfirm"))) {
        return;
      }
      button.disabled = true;
      resetSitePhoto(button.getAttribute("data-photo-reset")).then(function () {
        button.disabled = false;
      });
    });
  }

  /* the cards themselves are drawn on qr-cards.html; the tab only says how
     many there are and sends him there */
  function renderQrCards() {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    if (els.qrCount) {
      els.qrCount.textContent = t("QrCount").replace("{count}", String(sites.length));
    }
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
    } else if (state.tab === "tours") {
      renderTours();
    } else if (state.tab === "reviews") {
      renderReviews();
    } else if (state.tab === "photos") {
      renderSitePhotos();
    } else if (state.tab === "qrcards") {
      renderQrCards();
    }
    renderOverview();
    paintReviewBadge();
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
      backend.messages.list(),
      backend.tours.listAll(),
      backend.tours.listAllSessions(),
      backend.reviews.listAll(),
      backend.photos.list()
    ]).then(function (results) {
      state.loading = false;
      var bookings = results[0];
      var profiles = results[1];
      var favourites = results[2];
      var messages = results[3];
      var tours = results[4];
      var sessions = results[5];
      var reviews = results[6];
      var sitePhotos = results[7];

      if (!bookings || !bookings.ok) {
        say(t("AdminLoadFailed"), false);
        app.hidden = true;
        return;
      }

      state.bookings = bookings.data || [];
      state.profiles = profiles && profiles.ok ? profiles.data || [] : [];
      state.favourites = favourites && favourites.ok ? favourites.data || [] : [];
      state.messages = messages && messages.ok ? messages.data || [] : [];
      state.tours = tours && tours.ok ? tours.data || [] : [];
      state.sessions = sessions && sessions.ok ? sessions.data || [] : [];
      state.reviews = reviews && reviews.ok ? reviews.data || [] : [];
      state.sitePhotos = sitePhotos && sitePhotos.ok ? sitePhotos.data || [] : [];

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
      fillTourSites();
      renderTourSessions();
      if (tourEls.editor && !tourEls.editor.hidden) {
        tourEls.editorTitle.textContent = t(editingId ? "AdminTourEdit" : "AdminTourNew");
      }
    }
  });

  /* ---------- tours ---------- */

  /* The owner's tours and their dates. Everything here writes through the
     rules in supabase-schema.sql, which hand the write to an address on the
     allowlist; the page only decides what the form looks like. */

  var tourEls = {
    count: document.getElementById("adminTourCount"),
    list: document.getElementById("adminTours"),
    editor: document.getElementById("tourEditor"),
    editorTitle: document.getElementById("tourEditorTitle"),
    form: document.getElementById("tourEditorForm"),
    sessionsBlock: document.getElementById("tourSessionsBlock"),
    sessions: document.getElementById("tourSessionList"),
    openFirst: document.getElementById("tourOpenFirst"),
    newBtn: document.getElementById("adminTourNew"),
    cancel: document.getElementById("tourCancel"),
    siteSelect: document.getElementById("tSites"),
    photoList: document.getElementById("tourPhotoList"),
    photoFile: document.getElementById("tPhotoFile"),
    photoNote: document.getElementById("tPhotoNote"),
    photoPreview: document.getElementById("tPhotoPreview"),
    photoImg: document.getElementById("tPhotoImg"),
    sDate: document.getElementById("sDate"),
    sTime: document.getElementById("sTime"),
    sSeats: document.getElementById("sSeats"),
    sAdd: document.getElementById("sAdd")
  };

  var tourForm = {
    id: document.getElementById("tId"),
    titleEn: document.getElementById("tTitleEn"),
    titleAr: document.getElementById("tTitleAr"),
    slug: document.getElementById("tSlug"),
    status: document.getElementById("tStatus"),
    summaryEn: document.getElementById("tSummaryEn"),
    summaryAr: document.getElementById("tSummaryAr"),
    descEn: document.getElementById("tDescEn"),
    descAr: document.getElementById("tDescAr"),
    duration: document.getElementById("tDuration"),
    price: document.getElementById("tPrice"),
    priceForeign: document.getElementById("tPriceForeign"),
    minSeats: document.getElementById("tMinSeats"),
    currency: document.getElementById("tCurrency"),
    meetEn: document.getElementById("tMeetEn"),
    meetAr: document.getElementById("tMeetAr"),
    lat: document.getElementById("tLat"),
    lng: document.getElementById("tLng"),
    inclEn: document.getElementById("tInclEn"),
    inclAr: document.getElementById("tInclAr"),
    photo: document.getElementById("tPhoto")
  };

  var editingId = null;
  var tourBusy = false;

  function tourTitle(row) {
    if (!row) {
      return "";
    }
    var ar = lang() === "ar" ? row.title_ar : "";
    return String(ar || row.title_en || row.slug || "");
  }

  function pickText(row, field) {
    if (!row) {
      return "";
    }
    var ar = lang() === "ar" ? row[field + "_ar"] : "";
    return String(ar || row[field + "_en"] || "");
  }

  function stamp(iso, withTime) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return String(iso || "");
    }
    try {
      var options = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
      if (withTime) {
        options.hour = "2-digit";
        options.minute = "2-digit";
      }
      return date.toLocaleString(locale(), options);
    } catch (error) {
      return String(iso);
    }
  }

  function formatNumber(value) {
    try {
      return Number(value).toLocaleString(locale());
    } catch (error) {
      return String(value);
    }
  }

  function money(amount, code) {
    var number;
    try {
      number = Number(amount).toLocaleString(locale(), { maximumFractionDigits: 2 });
    } catch (error) {
      number = String(amount);
    }
    return code ? number + " " + code : number;
  }

  function todayISO() {
    var now = new Date();
    return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0");
  }

  function statusKeyOf(status) {
    if (status === "draft") {
      return "AdminTourStatusDraft";
    }
    if (status === "archived") {
      return "AdminTourStatusArchived";
    }
    return "AdminTourStatusPublished";
  }

  function sessionsOf(tourId) {
    return state.sessions
      .filter(function (row) {
        return row.tour_id === tourId;
      })
      .sort(function (a, b) {
        return String(a.starts_at).localeCompare(String(b.starts_at));
      });
  }

  function upcomingCount(tourId) {
    var now = Date.now();
    return sessionsOf(tourId).filter(function (row) {
      return row.status === "open" && new Date(row.starts_at).getTime() > now;
    }).length;
  }

  function bookingsOf(sessionId) {
    return state.bookings.filter(function (row) {
      return row.tour_session_id === sessionId;
    });
  }

  function renderTours() {
    if (!tourEls.list) {
      return;
    }

    if (tourEls.count) {
      tourEls.count.textContent = t("AdminTabTours") + ": " + state.tours.length;
    }

    if (!state.tours.length) {
      tourEls.list.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminTourNone")) + "</p>";
      return;
    }

    tourEls.list.innerHTML = state.tours.map(function (row) {
      var open = upcomingCount(row.id);
      var meta = '<span class="status-pill status-pill--' +
        (row.status === "published" ? "confirmed" : "pending") + '">' +
        escapeHtml(t(statusKeyOf(row.status))) + "</span>" +
        "<span>" + escapeHtml(money(row.price_per_person, row.currency)) +
          (Number(row.price_per_person_foreign) > 0
            ? " / " + escapeHtml(money(row.price_per_person_foreign, row.currency))
            : "") + "</span>" +
        "<span>" + escapeHtml(open ? t("AdminTourUpcoming").replace("{count}", String(open)) : t("AdminTourNoUpcoming")) +
        "</span>" +
        (Number(row.min_seats) > 0
          ? "<span>" + escapeHtml(t("TourMinShort").replace("{count}", formatNumber(row.min_seats))) + "</span>"
          : "") +
        (row.duration_minutes ? "<span>" + escapeHtml(t("TourDurationShort").replace("{count}", formatNumber(row.duration_minutes))) + "</span>" : "");

      var thumb = row.photo_url
        ? '<img src="' + escapeHtml(row.photo_url) + '" alt="" loading="lazy">'
        : '<i class="fa-solid fa-route" aria-hidden="true"></i>';

      return '<article class="admin-tour-row" data-tour-id="' + escapeHtml(row.id) + '">' +
        '<span class="admin-tour-row__thumb">' + thumb + "</span>" +
        '<div class="admin-tour-row__main">' +
          '<h3 class="admin-tour-row__title">' + escapeHtml(tourTitle(row)) + "</h3>" +
          '<div class="admin-tour-row__meta">' + meta + "</div>" +
        "</div>" +
        '<div class="admin-tour-row__actions">' +
          '<button type="button" class="btn btn-outline-secondary rounded-pill btn-sm" data-tour-edit="' +
            escapeHtml(row.id) + '">' + escapeHtml(t("AdminTourEdit")) + "</button>" +
          '<button type="button" class="btn btn-outline-danger rounded-pill btn-sm" data-tour-delete="' +
            escapeHtml(row.id) + '">' + escapeHtml(t("AdminTourDelete")) + "</button>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  function fillTourSites() {
    if (!tourEls.siteSelect) {
      return;
    }
    var chosen = Array.prototype.map.call(tourEls.siteSelect.selectedOptions || [], function (option) {
      return option.value;
    });
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    tourEls.siteSelect.innerHTML = sites.map(function (site) {
      var name = site.name[lang()] || site.name.en;
      return '<option value="' + escapeHtml(site.slug) + '"' +
        (chosen.indexOf(site.slug) !== -1 ? " selected" : "") + ">" + escapeHtml(name) + "</option>";
    }).join("");
  }

  function fillPhotoList() {
    if (!tourEls.photoList) {
      return;
    }
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    var seen = {};
    var options = [];
    sites.forEach(function (site) {
      var paths = [site.image];
      (site.photos || []).forEach(function (photo) {
        paths.push(photo.src);
      });
      paths.forEach(function (src) {
        if (!src || seen[src]) {
          return;
        }
        seen[src] = true;
        options.push('<option value="' + escapeHtml(src) + '"></option>');
      });
    });
    tourEls.photoList.innerHTML = options.join("");
  }

  function openEditor(tour) {
    if (!tourEls.editor) {
      return;
    }
    editingId = tour ? tour.id : null;
    fillTourSites();
    fillPhotoList();

    tourForm.id.value = tour ? tour.id : "";
    tourForm.titleEn.value = tour ? tour.title_en || "" : "";
    tourForm.titleAr.value = tour ? tour.title_ar || "" : "";
    tourForm.slug.value = tour ? tour.slug || "" : "";
    tourForm.status.value = tour ? tour.status || "published" : "published";
    tourForm.summaryEn.value = tour ? tour.summary_en || "" : "";
    tourForm.summaryAr.value = tour ? tour.summary_ar || "" : "";
    tourForm.descEn.value = tour ? tour.description_en || "" : "";
    tourForm.descAr.value = tour ? tour.description_ar || "" : "";
    tourForm.duration.value = tour && tour.duration_minutes ? String(tour.duration_minutes) : "180";
    tourForm.price.value = tour ? String(tour.price_per_person === null ? 0 : tour.price_per_person) : "450";
    if (tourForm.priceForeign) {
      tourForm.priceForeign.value = tour && tour.price_per_person_foreign !== null &&
        tour.price_per_person_foreign !== undefined ? String(tour.price_per_person_foreign) : "";
    }
    if (tourForm.minSeats) {
      tourForm.minSeats.value = tour && tour.min_seats !== null && tour.min_seats !== undefined
        ? String(tour.min_seats) : "";
    }
    tourForm.currency.value = tour ? tour.currency || "EGP" : "EGP";
    tourForm.meetEn.value = tour ? tour.meeting_point_en || "" : "";
    tourForm.meetAr.value = tour ? tour.meeting_point_ar || "" : "";
    tourForm.lat.value = tour && tour.meeting_lat !== null && tour.meeting_lat !== undefined
      ? String(tour.meeting_lat) : "";
    tourForm.lng.value = tour && tour.meeting_lng !== null && tour.meeting_lng !== undefined
      ? String(tour.meeting_lng) : "";
    tourForm.inclEn.value = tour ? tour.included_en || "" : "";
    tourForm.inclAr.value = tour ? tour.included_ar || "" : "";
    tourForm.photo.value = tour ? tour.photo_url || "" : "";
    paintTourPhotoPreview();
    tourPhotoNote("");

    Array.prototype.forEach.call(tourEls.siteSelect.options, function (option) {
      option.selected = Boolean(tour && Array.isArray(tour.site_slugs) && tour.site_slugs.indexOf(option.value) !== -1);
    });

    tourEls.editorTitle.textContent = t(tour ? "AdminTourEdit" : "AdminTourNew");
    tourEls.editor.hidden = false;
    tourEls.sessionsBlock.hidden = !tour;
    tourEls.openFirst.hidden = Boolean(tour);
    if (tourEls.sDate) {
      tourEls.sDate.min = todayISO();
      if (!tourEls.sDate.value) {
        tourEls.sDate.value = todayISO();
      }
    }
    renderTourSessions();
    tourEls.editor.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeEditor() {
    editingId = null;
    if (tourEls.editor) {
      tourEls.editor.hidden = true;
    }
  }

  function renderTourSessions() {
    if (!tourEls.sessions) {
      return;
    }
    if (!editingId) {
      tourEls.sessions.innerHTML = "";
      return;
    }

    var rows = sessionsOf(editingId);
    var editingTour = state.tours.filter(function (row) {
      return row.id === editingId;
    })[0];
    var minSeats = editingTour ? Number(editingTour.min_seats) || 0 : 0;
    if (!rows.length) {
      tourEls.sessions.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminTourNoUpcoming")) + "</p>";
      return;
    }

    tourEls.sessions.innerHTML = rows.map(function (row) {
      var booked = bookingsOf(row.id);
      var seats = booked.reduce(function (sum, item) {
        return sum + (Number(item.party_size) || 0);
      }, 0);
      var full = row.seats_taken >= row.seats_total;
      var pill = '<span class="status-pill status-pill--' +
        (row.status === "open" ? "confirmed" : "cancelled") + '">' +
        escapeHtml(t(row.status === "open" ? "AdminTourSessionStatusOpen" : "AdminTourSessionStatusClosed")) + "</span>";

      var bookingsHtml = booked.length
        ? '<ul class="session-admin__bookings">' + booked.map(function (item) {
            return "<li>" +
              "<span>" + escapeHtml(item.full_name || "") + "</span>" +
              '<span class="bidi-ltr">' + escapeHtml(item.reference || "") + "</span>" +
              "<span>" + escapeHtml(String(item.party_size || "")) + "</span>" +
              '<span class="bidi-ltr">' + escapeHtml(item.phone || "") + "</span>" +
              '<span class="status-pill status-pill--' + escapeHtml(item.status || "pending") + '">' +
                escapeHtml(t(RahlatBookingsView.statusKey(item.status))) + "</span>" +
            "</li>";
          }).join("") + "</ul>"
        : '<p class="tour-field__hint">' + escapeHtml(t("AdminTourNoBookings")) + "</p>";

      return '<div class="session-admin" data-session-id="' + escapeHtml(row.id) + '">' +
        '<div class="session-admin__head">' +
          '<span class="session-admin__when">' + escapeHtml(stamp(row.starts_at, true)) + "</span>" +
          '<span class="session-admin__seats">' +
            escapeHtml(t("AdminTourSessionBooked").replace("{taken}", String(row.seats_taken)).replace("{total}", String(row.seats_total))) +
            (full ? " · " + escapeHtml(t("AdminTourSessionFull")) : "") +
          "</span>" +
          (minSeats > 0 && Number(row.seats_taken) < minSeats
            ? '<span class="status-pill status-pill--pending">' +
                escapeHtml(t("AdminTourMinFlag").replace("{taken}", formatNumber(row.seats_taken)).replace("{min}", formatNumber(minSeats))) +
              "</span>"
            : "") +
          pill +
          '<span class="session-admin__actions">' +
            '<button type="button" class="btn btn-outline-secondary rounded-pill btn-sm" data-session-toggle="' +
              escapeHtml(row.id) + '">' +
              escapeHtml(t(row.status === "open" ? "AdminTourSessionClosed" : "AdminTourSessionOpen")) + "</button>" +
            '<button type="button" class="btn btn-outline-danger rounded-pill btn-sm" data-session-delete="' +
              escapeHtml(row.id) + '">' + escapeHtml(t("AdminTourSessionDelete")) + "</button>" +
          "</span>" +
        "</div>" +
        "<details" + (booked.length ? "" : " hidden") + ">" +
          "<summary>" + escapeHtml(t("AdminTourBookings")) + " (" + booked.length + ")</summary>" +
          bookingsHtml +
        "</details>" +
      "</div>";
    }).join("");
  }

  function collectTour() {
    var slugs = Array.prototype.map.call(tourEls.siteSelect.selectedOptions || [], function (option) {
      return option.value;
    });
    return {
      id: tourForm.id.value || null,
      title_en: tourForm.titleEn.value.trim(),
      title_ar: tourForm.titleAr.value.trim(),
      slug: tourForm.slug.value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, ""),
      status: tourForm.status.value,
      summary_en: tourForm.summaryEn.value.trim(),
      summary_ar: tourForm.summaryAr.value.trim(),
      description_en: tourForm.descEn.value.trim(),
      description_ar: tourForm.descAr.value.trim(),
      duration_minutes: tourForm.duration.value,
      price_per_person: tourForm.price.value,
      price_per_person_foreign: tourForm.priceForeign && tourForm.priceForeign.value !== ""
        ? Number(tourForm.priceForeign.value) : null,
      min_seats: tourForm.minSeats && tourForm.minSeats.value !== ""
        ? Math.round(Number(tourForm.minSeats.value)) : null,
      currency: tourForm.currency.value.trim().toUpperCase() || "EGP",
      meeting_point_en: tourForm.meetEn.value.trim(),
      meeting_point_ar: tourForm.meetAr.value.trim(),
      meeting_lat: tourForm.lat && tourForm.lat.value.trim() !== "" ? Number(tourForm.lat.value) : null,
      meeting_lng: tourForm.lng && tourForm.lng.value.trim() !== "" ? Number(tourForm.lng.value) : null,
      included_en: tourForm.inclEn.value.trim(),
      included_ar: tourForm.inclAr.value.trim(),
      photo_url: tourForm.photo.value.trim(),
      site_slugs: slugs
    };
  }

  /* the address of a file in the photos bucket, or "" for a link, one of the
     built-in pictures, or anything else: only a file of ours is ours to delete */
  function bucketPath(photoValue) {
    var marker = "/storage/v1/object/public/photos/";
    var at = String(photoValue || "").indexOf(marker);
    return at === -1 ? "" : String(photoValue).slice(at + marker.length);
  }

  function reloadTours() {
    return Promise.all([backend.tours.listAll(), backend.tours.listAllSessions()]).then(function (results) {
      state.tours = results[0] && results[0].ok ? results[0].data || [] : state.tours;
      state.sessions = results[1] && results[1].ok ? results[1].data || [] : state.sessions;
      renderTours();
      renderTourSessions();
    });
  }

  if (tourEls.newBtn) {
    tourEls.newBtn.addEventListener("click", function () {
      openEditor(null);
    });
  }

  /* ---------- the photo of a tour ----------

     The same upload as the site photos: the picture is shrunk in the browser,
     put in the "photos" bucket, and its address is written into the photo
     field. Nothing is attached to the tour until the owner saves it, which is
     what the note under the button says. */

  function tourPhotoNote(text) {
    if (!tourEls.photoNote) {
      return;
    }
    tourEls.photoNote.textContent = text || "";
    tourEls.photoNote.hidden = !text;
  }

  function paintTourPhotoPreview() {
    if (!tourEls.photoPreview || !tourEls.photoImg) {
      return;
    }
    var value = tourForm.photo ? tourForm.photo.value.trim() : "";
    var src = "";
    if (/^https?:/i.test(value) || value.indexOf("img/") === 0) {
      src = value;
    }
    if (src) {
      tourEls.photoImg.src = src;
      tourEls.photoPreview.hidden = false;
    } else {
      tourEls.photoImg.removeAttribute("src");
      tourEls.photoPreview.hidden = true;
    }
  }

  if (tourEls.photoFile) {
    tourEls.photoFile.addEventListener("change", function () {
      var file = tourEls.photoFile.files && tourEls.photoFile.files[0];
      tourEls.photoFile.value = "";
      if (!file) {
        return;
      }
      var photos = window.RahlatPhotos;
      if (!photos || !backend || !backend.photos) {
        return;
      }
      tourPhotoNote(t("AdminTourPhotoUploading"));
      photos.resize(file).then(function (shrunk) {
        var slug = tourForm.slug.value.trim() || "tour";
        return backend.photos.upload(photos.fileName("tours", slug), shrunk.blob);
      }).then(function (res) {
        if (!res || !res.ok) {
          throw res || { error: "ErrGeneric" };
        }
        tourForm.photo.value = res.url;
        paintTourPhotoPreview();
        tourPhotoNote(t("AdminTourPhotoUploaded"));
        window.RahlatToast(t("AdminTourPhotoUploaded"));
      }).catch(function (error) {
        tourPhotoNote(t((error && error.error) || "ErrGeneric"));
      });
    });
  }

  if (tourForm.photo) {
    tourForm.photo.addEventListener("input", paintTourPhotoPreview);
  }

  if (tourEls.cancel) {
    tourEls.cancel.addEventListener("click", closeEditor);
  }

  if (tourEls.form) {
    tourEls.form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (tourBusy) {
        return;
      }
      var record = collectTour();
      if (!record.title_en || !record.slug) {
        window.RahlatToast(t("AdminTourRequired"));
        return;
      }
      tourBusy = true;
      var before = record.id
        ? state.tours.filter(function (row) {
            return row.id === record.id;
          })[0]
        : null;
      backend.tours.save(record).then(function (res) {
        tourBusy = false;
        if (!res || !res.ok) {
          window.RahlatToast(t("AdminTourSaveFailed") + " " + t((res && res.error) || "ErrGeneric"));
          return;
        }
        /* a photo of his own that this one replaces is deleted with it */
        var oldPath = before ? bucketPath(before.photo_url) : "";
        if (oldPath && oldPath !== bucketPath(record.photo_url)) {
          backend.photos.delete(oldPath);
        }
        window.RahlatToast(t("AdminTourSaved"));
        reloadTours().then(function () {
          var saved = (res.data && res.data.id) || record.id;
          var match = state.tours.filter(function (row) {
            return row.id === saved;
          })[0];
          openEditor(match || res.data || null);
        });
      });
    });
  }

  if (tourEls.list) {
    tourEls.list.addEventListener("click", function (event) {
      var edit = event.target.closest ? event.target.closest("[data-tour-edit]") : null;
      if (edit) {
        var id = edit.getAttribute("data-tour-edit");
        var match = state.tours.filter(function (row) {
          return row.id === id;
        })[0];
        if (match) {
          openEditor(match);
        }
        return;
      }
      var remove = event.target.closest ? event.target.closest("[data-tour-delete]") : null;
      if (!remove) {
        return;
      }
      var tourId = remove.getAttribute("data-tour-delete");
      if (!window.confirm(t("AdminTourDeleteConfirm"))) {
        return;
      }
      remove.disabled = true;
      var gone = state.tours.filter(function (row) {
        return row.id === tourId;
      })[0];
      backend.tours.remove(tourId).then(function (res) {
        remove.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        var photoPath = gone ? bucketPath(gone.photo_url) : "";
        if (photoPath) {
          backend.photos.delete(photoPath);
        }
        if (editingId === tourId) {
          closeEditor();
        }
        window.RahlatToast(t("AdminTourDeleted"));
        reloadTours();
      });
    });
  }

  if (tourEls.sessions) {
    tourEls.sessions.addEventListener("click", function (event) {
      var toggle = event.target.closest ? event.target.closest("[data-session-toggle]") : null;
      if (toggle) {
        var id = toggle.getAttribute("data-session-toggle");
        var row = state.sessions.filter(function (item) {
          return item.id === id;
        })[0];
        if (!row) {
          return;
        }
        toggle.disabled = true;
        backend.tours.saveSession({
          id: row.id,
          tour_id: row.tour_id,
          starts_at: row.starts_at,
          seats_total: row.seats_total,
          status: row.status === "open" ? "closed" : "open",
          meeting_point_en: row.meeting_point_en,
          meeting_point_ar: row.meeting_point_ar,
          note: row.note
        }).then(function (res) {
          toggle.disabled = false;
          if (!res || !res.ok) {
            window.RahlatToast(t((res && res.error) || "ErrGeneric"));
            return;
          }
          window.RahlatToast(t("AdminTourSessionSaved"));
          reloadTours();
        });
        return;
      }

      var remove = event.target.closest ? event.target.closest("[data-session-delete]") : null;
      if (!remove) {
        return;
      }
      var sessionId = remove.getAttribute("data-session-delete");
      if (!window.confirm(t("AdminTourSessionDeleteConfirm"))) {
        return;
      }
      remove.disabled = true;
      backend.tours.removeSession(sessionId).then(function (res) {
        remove.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        window.RahlatToast(t("AdminTourSessionGone"));
        reloadTours();
      });
    });
  }

  if (tourEls.sAdd) {
    tourEls.sAdd.addEventListener("click", function () {
      if (!editingId) {
        window.RahlatToast(t("AdminTourOpenFirst"));
        return;
      }
      var date = tourEls.sDate.value;
      var time = tourEls.sTime.value || "09:00";
      var seats = Number(tourEls.sSeats.value);
      if (!date) {
        window.RahlatToast(t("ErrDateRequired"));
        return;
      }
      if (!isFinite(seats) || seats < 1 || seats > 200) {
        window.RahlatToast(t("AdminTourSessionSeatsHint"));
        return;
      }
      var parts = date.split("-");
      var clock = time.split(":");
      var when = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]),
        Number(clock[0] || 0), Number(clock[1] || 0), 0, 0);
      if (isNaN(when.getTime())) {
        window.RahlatToast(t("ErrDateRequired"));
        return;
      }

      tourEls.sAdd.disabled = true;
      backend.tours.saveSession({
        tour_id: editingId,
        starts_at: when.toISOString(),
        seats_total: Math.floor(seats),
        status: "open"
      }).then(function (res) {
        tourEls.sAdd.disabled = false;
        if (!res || !res.ok) {
          window.RahlatToast(t((res && res.error) || "ErrGeneric"));
          return;
        }
        window.RahlatToast(t("AdminTourSessionSaved"));
        reloadTours();
      });
    });
  }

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
