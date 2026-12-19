/* The tours page: every tour on offer, with its next date and the seats left.
   The tours and the sessions come from the database; a tour with no open date
   still shows, so a visitor can read about it. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var grid = document.getElementById("tourGrid");
  var empty = document.getElementById("tourEmpty");
  var notice = document.getElementById("toursNotice");

  if (!grid) {
    return;
  }

  var tours = [];
  var sessionsByTour = {};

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

  /* the tour fields are stored once in each language; an empty Arabic field
     falls back to the English one, so a tour is never half written */
  function pick(row, field) {
    var ar = lang() === "ar" ? row[field + "_ar"] : "";
    var value = ar || row[field + "_en"] || "";
    return String(value);
  }

  function formatDay(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return "";
    }
    try {
      return date.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" });
    } catch (error) {
      return String(iso).slice(0, 10);
    }
  }

  function formatTime(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return "";
    }
    try {
      return date.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
    } catch (error) {
      return "";
    }
  }

  var CURRENCIES = { EGP: { en: "EGP", ar: "ج.م" }, USD: { en: "USD", ar: "$" }, EUR: { en: "EUR", ar: "€" } };

  function currencyLabel(code) {
    var entry = CURRENCIES[String(code || "").toUpperCase()];
    if (entry) {
      return entry[lang()];
    }
    return String(code || "");
  }

  function formatNumber(value) {
    try {
      return Number(value).toLocaleString(locale());
    } catch (error) {
      return String(value);
    }
  }

  function formatPrice(amount, code) {
    var number;
    try {
      number = Number(amount).toLocaleString(locale(), { maximumFractionDigits: 2 });
    } catch (error) {
      number = String(amount);
    }
    var label = currencyLabel(code);
    return label ? number + " " + label : number;
  }

  function seatsBadge(left) {
    if (left <= 0) {
      return '<span class="seats-badge seats-badge--full">' + escapeHtml(t("TourSoldOut")) + "</span>";
    }
    if (left === 1) {
      return '<span class="seats-badge seats-badge--low">' + escapeHtml(t("TourOneSeatLeft")) + "</span>";
    }
    var tone = left <= 3 ? " seats-badge--low" : "";
    return '<span class="seats-badge' + tone + '">' +
      escapeHtml(t("TourSeatsLeft").replace("{count}", formatNumber(left))) + "</span>";
  }

  function nextSession(tourId) {
    var rows = sessionsByTour[tourId] || [];
    for (var i = 0; i < rows.length; i += 1) {
      if (rows[i].seats_taken < rows[i].seats_total) {
        return rows[i];
      }
    }
    return rows[0] || null;
  }

  function cardHtml(tour) {
    var url = "tour.html?slug=" + encodeURIComponent(tour.slug);
    var title = pick(tour, "title");
    var summary = pick(tour, "summary");
    var session = nextSession(tour.id);
    var seatsLeft = session ? session.seats_total - session.seats_taken : 0;

    var chips = "";
    if (tour.duration_minutes) {
      chips += '<span class="tour-chip"><i class="fa-regular fa-clock" aria-hidden="true"></i>' +
        escapeHtml(t("TourDurationShort").replace("{count}", formatNumber(tour.duration_minutes))) + "</span>";
    }
    if (Number(tour.min_seats) > 0) {
      chips += '<span class="tour-chip"><i class="fa-solid fa-users" aria-hidden="true"></i>' +
        escapeHtml(t("TourMinShort").replace("{count}", formatNumber(tour.min_seats))) + "</span>";
    }
    if (session) {
      chips += '<span class="tour-chip tour-chip--date"><i class="fa-regular fa-calendar" aria-hidden="true"></i>' +
        escapeHtml(formatDay(session.starts_at) + " · " + formatTime(session.starts_at)) + "</span>";
    } else {
      chips += '<span class="tour-chip tour-chip--date">' + escapeHtml(t("TourNoDates")) + "</span>";
    }

    var media = tour.photo_url
      ? '<a class="tour-card__media" href="' + url + '"><img src="' + escapeHtml(tour.photo_url) +
        '" alt="' + escapeHtml(title) + '" loading="lazy"></a>'
      : '<a class="tour-card__media tour-card__media--empty" href="' + url + '" aria-hidden="true" tabindex="-1">' +
        '<i class="fa-solid fa-route"></i></a>';

    return '<article class="tour-card">' +
      media +
      '<div class="tour-card__body">' +
        '<div class="tour-meta">' + chips + "</div>" +
        '<span class="card-rating" data-rating-tour="' + escapeHtml(tour.id) + '" hidden></span>' +
        '<h2 class="tour-card__title"><a href="' + url + '">' + escapeHtml(title) + "</a></h2>" +
        (summary ? '<p class="tour-card__summary">' + escapeHtml(summary) + "</p>" : "") +
        '<div class="tour-card__foot">' +
          '<div class="tour-card__price">' +
            "<strong>" + escapeHtml(formatPrice(tour.price_per_person, tour.currency)) + "</strong>" +
            "<span>" + escapeHtml(t(Number(tour.price_per_person_foreign) > 0 ? "TourPerPersonEgyptian" : "TourPerPerson")) + "</span>" +
            (Number(tour.price_per_person_foreign) > 0
              ? "<span>" + escapeHtml(t("TourPerPersonForeign").replace("{price}",
                  formatPrice(tour.price_per_person_foreign, tour.currency))) + "</span>"
              : "") +
          "</div>" +
          (session ? seatsBadge(seatsLeft) : "") +
        "</div>" +
        '<a class="btn btn-primary rounded-pill main-btn w-100" href="' + url + '">' +
          escapeHtml(t("TourSeeDates")) + "</a>" +
      "</div>" +
    "</article>";
  }

  /* the average of the approved reviews, filled in as soon as JS/reviews.js
     has them: the numbers come from the database, not from this page */
  function paintRatings() {
    var reviews = window.RahlatReviews;
    if (!reviews) {
      return;
    }
    grid.querySelectorAll("[data-rating-tour]").forEach(function (node) {
      var line = reviews.ratingLine("tour", node.getAttribute("data-rating-tour"));
      node.textContent = line;
      node.hidden = !line;
    });
  }

  function render() {
    if (!tours.length) {
      grid.innerHTML = "";
      if (empty) {
        empty.hidden = false;
      }
      return;
    }
    if (empty) {
      empty.hidden = true;
    }
    grid.innerHTML = tours.map(cardHtml).join("");
    paintRatings();
    if (window.applyPlaceholders) {
      window.applyPlaceholders(grid);
    }
  }

  function say(text) {
    if (!notice) {
      return;
    }
    notice.textContent = text || "";
    notice.hidden = !text;
  }

  function load() {
    if (!backend || !backend.configured) {
      say(t("AuthOffText"));
      return;
    }
    grid.innerHTML = '<p class="tour-empty">' + escapeHtml(t("ToursLoading")) + "</p>";

    Promise.all([backend.tours.list(), backend.tours.upcomingSessions()]).then(function (results) {
      var list = results[0];
      var sessions = results[1];

      if (!list || !list.ok) {
        grid.innerHTML = "";
        say(t((list && list.error) || "ToursFailed"));
        return;
      }

      tours = list.data || [];
      sessionsByTour = {};
      (sessions && sessions.ok ? sessions.data : []).forEach(function (row) {
        if (!sessionsByTour[row.tour_id]) {
          sessionsByTour[row.tour_id] = [];
        }
        sessionsByTour[row.tour_id].push(row);
      });

      say("");
      render();
    });
  }

  document.addEventListener("rahlat:lang", render);
  document.addEventListener("rahlat:reviews-summary", paintRatings);

  load();
})();
