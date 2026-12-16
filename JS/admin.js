/* The owner's bookings page. The page itself is public, but the rows are not:
   the database only hands them to a signed-in account whose profile carries
   is_admin = true, so a visitor who finds this address sees the message below
   and no data. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var notice = document.getElementById("adminNotice");
  var bar = document.getElementById("adminBar");
  var countNode = document.getElementById("adminCount");
  var searchField = document.getElementById("adminSearch");
  var host = document.getElementById("adminList");

  if (!notice || !host) {
    return;
  }

  var rows = [];
  var loading = false;

  function lang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key) {
    if (typeof translate !== "undefined" && translate[lang()] && translate[lang()][key]) {
      return translate[lang()][key];
    }
    return key;
  }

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

  function applyFilter() {
    var query = (searchField && searchField.value ? searchField.value : "").trim().toLowerCase();
    host.querySelectorAll("[data-booking-row]").forEach(function (row) {
      var haystack = row.getAttribute("data-search") || "";
      row.hidden = Boolean(query) && haystack.indexOf(query) === -1;
    });
    var visible = 0;
    host.querySelectorAll("[data-booking-row]").forEach(function (row) {
      if (!row.hidden) {
        visible += 1;
      }
    });
    if (countNode) {
      countNode.textContent = t("AdminCount").replace("{count}", String(visible));
    }
  }

  function paint() {
    window.RahlatBookingsView.render(host, rows, { admin: true });
    if (bar) {
      bar.hidden = rows.length === 0;
    }
    applyFilter();
  }

  function load() {
    if (loading) {
      return;
    }
    loading = true;
    host.innerHTML = '<p class="bookings-empty">' + t("SavingBooking") + "</p>";
    backend.bookings.listAll().then(function (res) {
      loading = false;
      if (!res || !res.ok) {
        rows = [];
        host.innerHTML = '<p class="bookings-empty">' + t("AdminLoadFailed") + "</p>";
        return;
      }
      rows = res.data || [];
      paint();
    });
  }

  function setStatus(id, status, select) {
    select.disabled = true;
    backend.bookings.setStatus(id, status).then(function (res) {
      select.disabled = false;
      if (!res || !res.ok) {
        window.RahlatToast(t((res && res.error) || "ErrGeneric"));
        return;
      }
      rows = rows.map(function (row) {
        if (row.id !== id) {
          return row;
        }
        row.status = status;
        return row;
      });
      var row = host.querySelector('[data-booking-row="' + id + '"]');
      var pill = row ? row.querySelector("[data-status-pill]") : null;
      if (pill) {
        pill.textContent = t(window.RahlatBookingsView.statusKey(status));
        pill.className = "status-pill status-pill--" + status;
      }
      window.RahlatToast(t("AdminStatusChanged"));
    });
  }

  if (host) {
    host.addEventListener("change", function (event) {
      var select = event.target && event.target.closest ? event.target.closest("[data-status-for]") : null;
      if (!select) {
        return;
      }
      setStatus(select.getAttribute("data-status-for"), select.value, select);
    });
  }

  if (searchField) {
    searchField.addEventListener("input", applyFilter);
  }

  document.addEventListener("rahlat:lang", function () {
    if (rows.length) {
      paint();
    }
  });

  if (!backend || !backend.configured) {
    say(t("AuthOffText"));
    return;
  }

  backend.onChange(function (state) {
    if (!state.signedIn) {
      rows = [];
      host.innerHTML = "";
      if (bar) {
        bar.hidden = true;
      }
      say(t("AdminOnly"), true);
      return;
    }
    if (!state.admin) {
      rows = [];
      host.innerHTML = "";
      if (bar) {
        bar.hidden = true;
      }
      say(t("AdminNotAdmin"), false);
      return;
    }
    say("");
    load();
  });
})();
