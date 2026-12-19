/* One table for bookings, used by the visitor's own list and by the owner's
   admin page. Rows come straight from the bookings table, so a row can never
   say more than the database allowed this visitor to read. */

(function () {
  "use strict";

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

  function formatDate(value) {
    if (!value) {
      return "—";
    }
    var parts = String(value).split("-");
    if (parts.length !== 3) {
      return String(value);
    }
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    try {
      return date.toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
    } catch (error) {
      return String(value);
    }
  }

  function formatTime(value) {
    if (!value) {
      return "";
    }
    var parts = String(value).split(":");
    if (parts.length < 2) {
      return String(value);
    }
    return parts[0] + ":" + parts[1];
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
      return date.toLocaleString(locale(), {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (error) {
      return String(value);
    }
  }

  function formatMoney(amount, currency) {
    if (amount === null || amount === undefined || amount === "") {
      return "";
    }
    var number;
    try {
      number = Number(amount).toLocaleString(locale());
    } catch (error) {
      number = String(amount);
    }
    return currency ? number + " " + currency : number;
  }

  function statusKey(status) {
    if (status === "confirmed") {
      return "StatusConfirmed";
    }
    if (status === "cancelled") {
      return "StatusCancelled";
    }
    return "StatusPending";
  }

  var STATUSES = ["pending", "confirmed", "cancelled"];

  function statusCell(row, admin) {
    var value = row.status || "pending";
    if (!admin) {
      return '<span class="status-pill status-pill--' + escapeHtml(value) + '">' +
        escapeHtml(t(statusKey(value))) + "</span>";
    }
    var options = STATUSES.map(function (status) {
      return '<option value="' + status + '"' + (status === value ? " selected" : "") + ">" +
        escapeHtml(t(statusKey(status))) + "</option>";
    }).join("");
    return '<span class="status-pill status-pill--' + escapeHtml(value) + '" data-status-pill>' +
      escapeHtml(t(statusKey(value))) + "</span>" +
      '<select class="form-select form-select-sm status-select" data-status-for="' + escapeHtml(row.id) + '"' +
      ' aria-label="' + escapeHtml(t("AdminStatus")) + '">' + options + "</select>";
  }

  function render(host, rows, options) {
    if (!host) {
      return;
    }
    var admin = Boolean(options && options.admin);

    if (!rows || !rows.length) {
      host.innerHTML = '<p class="bookings-empty">' + escapeHtml(t("AdminEmpty")) + "</p>";
      return;
    }

    var head = "<tr>" +
      "<th>" + escapeHtml(t("AdminReference")) + "</th>" +
      "<th>" + escapeHtml(t("AdminVisit")) + "</th>" +
      "<th>" + escapeHtml(t("AdminSite")) + "</th>" +
      "<th>" + escapeHtml(t("AdminParty")) + "</th>" +
      "<th>" + escapeHtml(t("AdminContact")) + "</th>" +
      (admin ? "<th>" + escapeHtml(t("AdminCreated")) + "</th>" : "") +
      (admin ? "<th>" + escapeHtml(t("AdminNotes")) + "</th>" : "") +
      "<th>" + escapeHtml(t("AdminTotal")) + "</th>" +
      "<th>" + escapeHtml(t("AdminStatus")) + "</th>" +
      "</tr>";

    var body = rows.map(function (row) {
      var visit = escapeHtml(formatDate(row.visit_date));
      var time = formatTime(row.visit_time);
      if (time) {
        visit += ' <span class="bookings-time">' + escapeHtml(time) + "</span>";
      }

      var contact = '<span class="bookings-name">' + escapeHtml(row.full_name || "") + "</span>";
      if (row.phone) {
        contact += '<a class="bookings-link bidi-ltr" href="tel:' + escapeHtml(row.phone) + '">' +
          escapeHtml(row.phone) + "</a>";
      }
      if (row.email) {
        contact += '<a class="bookings-link bidi-ltr" href="mailto:' + escapeHtml(row.email) + '">' +
          escapeHtml(row.email) + "</a>";
      }

      var total = formatMoney(row.total_amount, row.currency);

      return "<tr data-booking-row=\"" + escapeHtml(row.id) + "\" data-search=\"" +
        escapeHtml([
          row.reference, row.full_name, row.phone, row.email, row.site_name, row.site_slug,
          row.tour_title, row.notes, row.status
        ].join(" ").toLowerCase()) + "\">" +
        '<td class="bidi-ltr bookings-ref">' + escapeHtml(row.reference || "—") + "</td>" +
        "<td>" + visit + "</td>" +
        "<td>" + (row.kind === "tour"
          ? '<span class="kind-pill">' + escapeHtml(t("AdminKindTour")) + "</span>"
          : "") +
          (row.kind === "tour" && row.price_tier
            ? '<span class="kind-pill kind-pill--tier">' +
              escapeHtml(t(row.price_tier === "foreign" ? "AdminTierForeign" : "AdminTierEgyptian")) + "</span>"
            : "") +
          escapeHtml(row.tour_title || row.site_name || row.site_slug || "—") + "</td>" +
        '<td class="bookings-num">' + escapeHtml(row.party_size || "") + "</td>" +
        "<td>" + contact + "</td>" +
        (admin ? "<td>" + escapeHtml(formatStamp(row.created_at)) + "</td>" : "") +
        (admin ? '<td class="bookings-notes">' + escapeHtml(row.notes || "") + "</td>" : "") +
        "<td>" + (total ? escapeHtml(total) : "—") + "</td>" +
        "<td>" + statusCell(row, admin) + "</td>" +
        "</tr>";
    }).join("");

    host.innerHTML = '<div class="bookings-table-wrap">' +
      '<table class="bookings-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>" +
      "</div>";
  }

  window.RahlatBookingsView = {
    render: render,
    statusKey: statusKey,
    formatDate: formatDate
  };
})();
