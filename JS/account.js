/* The visitor's own account page: who is signed in, and the bookings saved to
   that account. Reading is limited by the database rules to the visitor's own
   rows. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var notice = document.getElementById("accountNotice");
  var body = document.getElementById("accountBody");
  var nameNode = document.getElementById("accountName");
  var emailNode = document.getElementById("accountEmail");
  var phoneNode = document.getElementById("accountPhone");
  var signOut = document.getElementById("accountSignOut");
  var host = document.getElementById("accountBookings");
  var empty = document.getElementById("accountEmpty");

  if (!notice || !body) {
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
      link.href = "login.html?next=" + encodeURIComponent("account.html");
      link.textContent = t("SIgnIn");
      notice.appendChild(link);
    }
  }

  function load() {
    if (loading) {
      return;
    }
    loading = true;
    host.innerHTML = '<p class="bookings-empty">' + t("SavingBooking") + "</p>";
    backend.bookings.listMine().then(function (res) {
      loading = false;
      if (!res || !res.ok) {
        rows = [];
        host.innerHTML = '<p class="bookings-empty">' + t("AdminLoadFailed") + "</p>";
        if (empty) {
          empty.hidden = true;
        }
        return;
      }
      rows = res.data || [];
      window.RahlatBookingsView.render(host, rows, { admin: false });
      if (empty) {
        empty.hidden = rows.length !== 0;
      }
    });
  }

  function paintProfile(state) {
    var profile = state.profile || {};
    var user = state.user || {};
    var meta = user.user_metadata || {};
    if (nameNode) {
      nameNode.textContent = profile.full_name || meta.full_name || "—";
    }
    if (emailNode) {
      emailNode.textContent = user.email || profile.email || "—";
    }
    if (phoneNode) {
      phoneNode.textContent = profile.phone || meta.phone || "—";
    }
  }

  if (signOut) {
    signOut.addEventListener("click", function () {
      if (backend) {
        backend.signOut();
      }
      window.location.replace("index.html");
    });
  }

  document.addEventListener("rahlat:lang", function () {
    if (!body.hidden && rows.length) {
      window.RahlatBookingsView.render(host, rows, { admin: false });
    }
  });

  if (!backend || !backend.configured) {
    body.hidden = true;
    say(t("AuthOffText"));
    return;
  }

  backend.onChange(function (state) {
    if (!state.signedIn) {
      rows = [];
      host.innerHTML = "";
      body.hidden = true;
      say(t("AccountNotSignedIn"), true);
      return;
    }
    say("");
    body.hidden = false;
    paintProfile(state);
    load();
  });
})();
