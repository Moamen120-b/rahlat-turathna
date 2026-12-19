/* One tour: what it covers, where it meets, its dates with the seats left, and
   the form that asks for seats on the date the visitor picks.

   The seats are counted in the database, not here: this page only says what
   the last read showed, and the booking function refuses a date that has just
   filled up. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;

  var app = document.getElementById("tourApp");
  var missing = document.getElementById("tourMissing");
  var notice = document.getElementById("tourNotice");
  var form = document.getElementById("tourForm");
  if (!app || !form) {
    return;
  }

  var els = {
    title: document.getElementById("tourTitle"),
    summary: document.getElementById("tourSummary"),
    photoWrap: document.getElementById("tourPhotoWrap"),
    photo: document.getElementById("tourPhoto"),
    description: document.getElementById("tourDescription"),
    includedBlock: document.getElementById("tourIncludedBlock"),
    included: document.getElementById("tourIncluded"),
    sitesBlock: document.getElementById("tourSitesBlock"),
    sites: document.getElementById("tourSites"),
    mapBlock: document.getElementById("tourMapBlock"),
    map: document.getElementById("tourMap"),
    directions: document.getElementById("tourDirections"),
    rating: document.getElementById("tourRating"),
    reviews: document.getElementById("tourReviews"),
    facts: document.getElementById("tourFacts"),
    sessions: document.getElementById("sessionList"),
    sessionEmpty: document.getElementById("sessionEmpty"),
    minNote: document.getElementById("tourMinNote"),
    party: document.getElementById("tourParty"),
    visitor: document.getElementById("tourVisitor"),
    visitorEgyptian: document.getElementById("tourVisitorEgyptian"),
    visitorForeign: document.getElementById("tourVisitorForeign"),
    priceEgyptian: document.getElementById("tourPriceEgyptian"),
    priceForeign: document.getElementById("tourPriceForeign"),
    name: document.getElementById("tourName"),
    phone: document.getElementById("tourPhone"),
    notes: document.getElementById("tourNotes"),
    total: document.getElementById("tourTotal"),
    formError: document.getElementById("tourFormError"),
    signIn: document.getElementById("tourSignInNotice"),
    done: document.getElementById("tourDone"),
    ref: document.getElementById("tourRef"),
    again: document.getElementById("tourAgain"),
    submit: form.querySelector('button[type="submit"]')
  };

  var MAX_SEATS = 10;
  var MAX_NOTES = 500;

  var tour = null;
  var sessions = [];
  var selected = null;
  var signedIn = false;
  var busy = false;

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

  function pick(row, field) {
    if (!row) {
      return "";
    }
    var ar = lang() === "ar" ? row[field + "_ar"] : "";
    return String(ar || row[field + "_en"] || "");
  }

  function formatDay(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return "";
    }
    try {
      return date.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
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
    return entry ? entry[lang()] : String(code || "");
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

  function readSlug() {
    var match = /[?&]slug=([^&#]*)/.exec(window.location.search);
    if (!match) {
      return "";
    }
    try {
      return decodeURIComponent(match[1].replace(/\+/g, " "));
    } catch (error) {
      return "";
    }
  }

  function say(text) {
    if (!notice) {
      return;
    }
    notice.textContent = text || "";
    notice.hidden = !text;
  }

  function formMessage(text) {
    if (!els.formError) {
      return;
    }
    els.formError.textContent = text || "";
    els.formError.hidden = !text;
  }

  function errorNode(field) {
    return form.querySelector('[data-error-for="' + field + '"]');
  }

  function markInvalid(field, key) {
    var node = errorNode(field);
    if (node) {
      node.textContent = key ? t(key) : "";
    }
    var input = { session: null, party: els.party, name: els.name, phone: els.phone, notes: els.notes }[field];
    if (input) {
      input.classList.toggle("is-invalid", Boolean(key));
      input.setAttribute("aria-invalid", key ? "true" : "false");
    }
  }

  function clearErrors() {
    ["session", "party", "name", "phone", "notes"].forEach(function (field) {
      markInvalid(field, null);
    });
  }

  function seatsLeft(session) {
    return Math.max(0, session.seats_total - session.seats_taken);
  }

  function partySize() {
    var value = Number(els.party.value);
    return isFinite(value) ? Math.floor(value) : 0;
  }

  /* the seats one booking may ask for: never more than the date has left */
  function partyCap() {
    if (!selected) {
      return MAX_SEATS;
    }
    return Math.max(1, Math.min(MAX_SEATS, seatsLeft(selected)));
  }

  /* the two prices the owner can set: the Egyptian one always, the
     non-Egyptian one only when he fills it in */
  function foreignPrice() {
    var value = Number(tour && tour.price_per_person_foreign);
    return isFinite(value) && value > 0 ? value : 0;
  }

  function hasForeignPrice() {
    return foreignPrice() > 0;
  }

  /* the least number of booked seats the tour needs before it runs; the owner
     sets it on the tour, and an empty field means there is no minimum */
  function minSeats() {
    var value = Number(tour && tour.min_seats);
    return isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }

  function visitorType() {
    var checked = form.querySelector('input[name="tourVisitor"]:checked');
    return checked && checked.value === "foreign" && hasForeignPrice() ? "foreign" : "egyptian";
  }

  /* what one seat costs the visitor who is booking */
  function unitPrice() {
    return visitorType() === "foreign" ? foreignPrice() : Number(tour && tour.price_per_person) || 0;
  }

  /* ---------- painting ---------- */

  function paintHeader() {
    var title = pick(tour, "title");
    var summary = pick(tour, "summary");

    if (els.title) {
      els.title.textContent = title;
    }
    if (els.summary) {
      els.summary.textContent = summary;
    }
    document.title = title + " | Rahlat Turathna";

    if (tour.photo_url && els.photo && els.photoWrap) {
      els.photo.src = tour.photo_url;
      els.photo.alt = title;
      els.photoWrap.hidden = false;
    }
  }

  function paintBody() {
    var description = pick(tour, "description") || pick(tour, "summary");
    if (els.description) {
      els.description.textContent = description;
    }

    var included = pick(tour, "included")
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(Boolean);

    if (els.included && els.includedBlock) {
      if (included.length) {
        els.included.innerHTML = included.map(function (line) {
          return '<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>' + escapeHtml(line) + "</span></li>";
        }).join("");
        els.includedBlock.hidden = false;
      } else {
        els.includedBlock.hidden = true;
      }
    }

    var slugs = Array.isArray(tour.site_slugs) ? tour.site_slugs : [];
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    var links = [];
    slugs.forEach(function (slug) {
      for (var i = 0; i < sites.length; i += 1) {
        if (sites[i].slug === slug) {
          links.push('<a href="site.html?slug=' + encodeURIComponent(slug) + '">' +
            escapeHtml(sites[i].name[lang()] || sites[i].name.en) + "</a>");
          return;
        }
      }
    });

    if (els.sites && els.sitesBlock) {
      els.sites.innerHTML = links.join("");
      els.sitesBlock.hidden = links.length === 0;
    }
  }

  function paintFacts() {
    if (!els.facts) {
      return;
    }
    var rows = [];
    rows.push("<li><span>" + escapeHtml(t(hasForeignPrice() ? "TourPerPersonEgyptian" : "TourPerPerson")) + "</span><strong>" +
      escapeHtml(formatPrice(tour.price_per_person, tour.currency)) + "</strong></li>");
    if (hasForeignPrice()) {
      rows.push("<li><span>" + escapeHtml(t("TourPerPersonForeignLabel")) + "</span><strong>" +
        escapeHtml(formatPrice(foreignPrice(), tour.currency)) + "</strong></li>");
    }
    if (minSeats()) {
      rows.push("<li><span>" + escapeHtml(t("TourMinSeatsLabel")) + "</span><strong>" +
        escapeHtml(t("TourMinSeatsValue").replace("{count}", formatNumber(minSeats()))) + "</strong></li>");
    }
    if (tour.duration_minutes) {
      rows.push("<li><span>" + escapeHtml(t("TourDurationLabel")) + "</span><strong>" +
        escapeHtml(t("TourDuration").replace("{count}", formatNumber(tour.duration_minutes))) + "</strong></li>");
    }
    var meeting = pick(tour, "meeting_point");
    if (meeting) {
      rows.push("<li><span>" + escapeHtml(t("TourMeeting")) + "</span><strong>" + escapeHtml(meeting) + "</strong></li>");
    }
    els.facts.innerHTML = rows.join("");
  }

  function paintVisitor() {
    if (!els.visitor) {
      return;
    }
    var show = Boolean(tour) && hasForeignPrice();
    els.visitor.hidden = !show;
    if (!show) {
      return;
    }
    if (els.priceEgyptian) {
      els.priceEgyptian.textContent = formatPrice(tour.price_per_person, tour.currency);
    }
    if (els.priceForeign) {
      els.priceForeign.textContent = formatPrice(foreignPrice(), tour.currency);
    }
    if (els.visitorEgyptian) {
      els.visitorEgyptian.checked = visitorType() === "egyptian";
    }
    if (els.visitorForeign) {
      els.visitorForeign.checked = visitorType() === "foreign";
    }
    form.querySelectorAll(".visitor-option").forEach(function (node) {
      var radio = node.querySelector("input");
      node.classList.toggle("is-selected", Boolean(radio && radio.checked));
    });
  }

  function paintSessions() {
    if (!els.sessions) {
      return;
    }

    if (!sessions.length) {
      els.sessions.innerHTML = "";
      if (els.sessionEmpty) {
        els.sessionEmpty.hidden = false;
      }
      if (els.submit) {
        els.submit.disabled = true;
      }
      paintTotal();
      return;
    }

    if (els.sessionEmpty) {
      els.sessionEmpty.hidden = true;
    }
    if (els.submit) {
      els.submit.disabled = busy || !signedIn;
    }

    if (!selected || !sessions.some(function (row) { return row.id === selected.id; })) {
      selected = null;
      for (var i = 0; i < sessions.length; i += 1) {
        if (seatsLeft(sessions[i]) > 0) {
          selected = sessions[i];
          break;
        }
      }
    }

    els.sessions.innerHTML = sessions.map(function (row) {
      var left = seatsLeft(row);
      var full = left <= 0;
      var isSelected = selected && selected.id === row.id;
      var badge;
      if (full) {
        badge = '<span class="seats-badge seats-badge--full">' + escapeHtml(t("TourSoldOut")) + "</span>";
      } else if (left === 1) {
        badge = '<span class="seats-badge seats-badge--low">' + escapeHtml(t("TourOneSeatLeft")) + "</span>";
      } else {
        badge = '<span class="seats-badge' + (left <= 3 ? " seats-badge--low" : "") + '">' +
          escapeHtml(t("TourSeatsLeft").replace("{count}", formatNumber(left))) + "</span>";
      }

      return '<label class="session-option' + (isSelected ? " is-selected" : "") + (full ? " is-full" : "") + '">' +
        '<input type="radio" name="tourSession" value="' + escapeHtml(row.id) + '"' +
          (isSelected ? " checked" : "") + (full ? " disabled" : "") + ">" +
        '<span class="session-option__when">' +
          "<strong>" + escapeHtml(formatDay(row.starts_at)) + "</strong>" +
          "<span>" + escapeHtml(formatTime(row.starts_at)) + "</span>" +
        "</span>" +
        badge +
      "</label>";
    }).join("");

    paintTotal();
  }

  /* the rule the owner set, and how far the chosen date still is from it */
  function paintMinRule() {
    if (!els.minNote) {
      return;
    }
    var min = minSeats();
    if (!min) {
      els.minNote.hidden = true;
      els.minNote.textContent = "";
      return;
    }
    var text = t("TourMinRule").replace("{count}", formatNumber(min));
    if (selected) {
      var taken = Number(selected.seats_taken) || 0;
      text += " " + (taken < min
        ? t("TourMinMore").replace("{count}", formatNumber(min - taken))
        : t("TourMinReached"));
    }
    els.minNote.textContent = text;
    els.minNote.hidden = false;
  }

  function paintTotal() {
    paintMinRule();
    if (!els.total) {
      return;
    }
    if (!selected || !tour) {
      els.total.textContent = "—";
      return;
    }
    var seats = Math.min(partySize() || 0, partyCap());
    var total = unitPrice() * seats;
    els.total.textContent = formatPrice(total, tour.currency);
  }

  function paintPartyBounds() {
    var cap = partyCap();
    els.party.max = String(cap);
    if (partySize() > cap) {
      els.party.value = String(cap);
    }
    if (partySize() < 1) {
      els.party.value = "1";
    }
  }

  function paintNotice() {
    if (!els.signIn) {
      return;
    }
    els.signIn.textContent = "";

    if (!backend || !backend.configured) {
      els.signIn.hidden = false;
      els.signIn.textContent = t("AuthOffBooking");
      if (els.submit) {
        els.submit.disabled = true;
      }
      return;
    }

    if (!signedIn) {
      els.signIn.hidden = false;
      els.signIn.appendChild(document.createTextNode(t("TourSignInRequired") + " "));
      var link = document.createElement("a");
      link.href = "login.html?next=" + encodeURIComponent("tour.html?slug=" + (tour ? tour.slug : ""));
      link.setAttribute("data-translate", "BookingSignInLink");
      link.textContent = t("BookingSignInLink");
      els.signIn.appendChild(link);
      if (els.submit) {
        els.submit.disabled = true;
      }
      return;
    }

    els.signIn.hidden = true;
    if (els.submit && sessions.length) {
      els.submit.disabled = busy;
    }
  }

  function paintAll() {
    paintHeader();
    paintBody();
    paintFacts();
    paintVisitor();
    paintSessions();
    paintPartyBounds();
    paintNotice();
    paintMap();
    paintRating();
    mountReviews();
    if (window.applyPlaceholders) {
      window.applyPlaceholders(app);
    }
  }

  /* ---------- where the group meets ----------
     the coordinates the owner set for the tour, or the first site on its
     route when he left them empty. OpenStreetMap tiles, so no key and no bill. */

  function meetingCoords() {
    if (!tour) {
      return null;
    }
    var lat = Number(tour.meeting_lat);
    var lng = Number(tour.meeting_lng);
    if (window.RahlatMap && window.RahlatMap.usable(lat, lng)) {
      return { lat: lat, lng: lng };
    }
    var slugs = Array.isArray(tour.site_slugs) ? tour.site_slugs : [];
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    for (var i = 0; i < slugs.length; i += 1) {
      for (var j = 0; j < sites.length; j += 1) {
        var coords = sites[j].coords;
        if (sites[j].slug === slugs[i] && coords && window.RahlatMap.usable(coords.lat, coords.lng)) {
          return { lat: coords.lat, lng: coords.lng };
        }
      }
    }
    return null;
  }

  function paintMap() {
    if (!els.mapBlock || !tour) {
      return;
    }
    var coords = meetingCoords();
    if (!coords) {
      els.mapBlock.hidden = true;
      return;
    }
    els.mapBlock.hidden = false;
    var meeting = pick(tour, "meeting_point");
    if (els.directions) {
      els.directions.href = window.RahlatMap.directions(coords.lat, coords.lng);
      els.directions.setAttribute("aria-label", t("GetDirections") + (meeting ? ": " + meeting : ""));
    }
    window.RahlatMap.show(els.map, {
      lat: coords.lat,
      lng: coords.lng,
      label: meeting || pick(tour, "title"),
      zoom: 16
    });
  }

  /* ---------- the reviews of this tour ---------- */

  var reviewsMounted = false;

  function paintRating() {
    if (!els.rating || !window.RahlatReviews || !tour) {
      return;
    }
    els.rating.textContent = window.RahlatReviews.ratingLine("tour", tour.id) || t("ReviewNone");
    els.rating.hidden = false;
  }

  function mountReviews() {
    if (reviewsMounted || !els.reviews || !window.RahlatReviews || !tour) {
      return;
    }
    reviewsMounted = true;
    window.RahlatReviews.mount({ host: els.reviews, kind: "tour", tour_id: tour.id });
  }

  /* ---------- the form ---------- */

  function validate() {
    var errors = [];
    var name = els.name.value.trim();
    var phone = els.phone.value.trim();
    var digits = phone.replace(/[^0-9]/g, "");

    if (!selected) {
      errors.push(["session", "ErrSessionGone"]);
    } else if (seatsLeft(selected) < 1) {
      errors.push(["session", "ErrTourFull"]);
    }

    if (partySize() < 1 || partySize() > partyCap()) {
      errors.push(["party", "ErrSeatsRange"]);
    }

    if (!name) {
      errors.push(["name", "ErrNameRequired"]);
    } else if (name.length < 3) {
      errors.push(["name", "ErrNameShort"]);
    }

    if (!phone) {
      errors.push(["phone", "ErrPhoneRequired"]);
    } else if (digits.length < 8 || digits.length > 15) {
      errors.push(["phone", "ErrPhoneInvalid"]);
    }

    if (els.notes.value.trim().length > MAX_NOTES) {
      errors.push(["notes", "ErrNotesLong"]);
    }

    return errors;
  }

  function setBusy(on) {
    busy = Boolean(on);
    if (!els.submit) {
      return;
    }
    els.submit.disabled = Boolean(on) || !signedIn || !sessions.length;
    var label = els.submit.querySelector("span");
    if (label) {
      label.textContent = on ? t("TourSaving") : t("TourSubmit");
    }
  }

  function showDone(reference) {
    if (els.ref) {
      els.ref.textContent = reference || "—";
    }
    form.hidden = true;
    if (els.done) {
      els.done.hidden = false;
      els.done.focus({ preventScroll: true });
      els.done.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function resetForm() {
    clearErrors();
    formMessage("");
    if (els.done) {
      els.done.hidden = true;
    }
    form.hidden = false;
    els.party.value = "1";
    els.notes.value = "";
    paintNotice();
    refreshSessions();
  }

  /* after a booking, or after the database says the seats went, the page reads
     the dates again so what it shows is what is left */
  function refreshSessions() {
    if (!tour) {
      return;
    }
    backend.tours.sessions(tour.id).then(function (res) {
      if (!res || !res.ok) {
        return;
      }
      sessions = res.data || [];
      paintSessions();
      paintPartyBounds();
    });
  }

  els.sessions.addEventListener("change", function (event) {
    var input = event.target;
    if (!input || input.name !== "tourSession") {
      return;
    }
    var id = input.value;
    for (var i = 0; i < sessions.length; i += 1) {
      if (sessions[i].id === id) {
        selected = sessions[i];
        break;
      }
    }
    markInvalid("session", null);
    els.sessions.querySelectorAll(".session-option").forEach(function (node) {
      var radio = node.querySelector("input");
      node.classList.toggle("is-selected", Boolean(radio && radio.checked));
    });
    paintPartyBounds();
    paintTotal();
  });

  form.addEventListener("change", function (event) {
    var input = event.target;
    if (!input || input.name !== "tourVisitor") {
      return;
    }
    paintVisitor();
    paintTotal();
  });

  els.party.addEventListener("input", function () {
    paintTotal();
    if (errorNode("party") && errorNode("party").textContent) {
      markInvalid("party", partySize() < 1 || partySize() > partyCap() ? "ErrSeatsRange" : null);
    }
  });

  els.party.addEventListener("blur", function () {
    paintPartyBounds();
    paintTotal();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (busy) {
      return;
    }
    clearErrors();
    formMessage("");

    var errors = validate();
    if (errors.length) {
      errors.forEach(function (pair) {
        markInvalid(pair[0], pair[1]);
      });
      var first = errorNode(errors[0][0]);
      if (first) {
        first.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!signedIn) {
      paintNotice();
      return;
    }

    setBusy(true);
    backend.tours.book({
      session_id: selected.id,
      party_size: partySize(),
      full_name: els.name.value.trim(),
      phone: els.phone.value.trim(),
      email: null,
      notes: els.notes.value.trim() || null,
      reference: null,
      price_tier: visitorType()
    }).then(function (res) {
      setBusy(false);
      if (!res || !res.ok) {
        formMessage(t((res && res.error) || "ErrTourSave"));
        if (res && (res.error === "ErrTourFull" || res.error === "ErrSessionClosed" || res.error === "ErrSessionGone")) {
          refreshSessions();
        }
        return;
      }
      showDone(res.data && res.data.reference);
      refreshSessions();
    });
  });

  if (els.again) {
    els.again.addEventListener("click", resetForm);
  }

  document.addEventListener("rahlat:lang", function () {
    if (tour) {
      paintAll();
    }
    ["session", "party", "name", "phone", "notes"].forEach(function (field) {
      var node = errorNode(field);
      if (node && node.textContent) {
        node.textContent = "";
      }
    });
  });

  /* ---------- loading ---------- */

  var slug = readSlug();

  function showMissing(text) {
    app.hidden = true;
    if (missing) {
      missing.hidden = false;
    }
    say(text || "");
  }

  if (!slug) {
    showMissing("");
    return;
  }

  if (!backend || !backend.configured) {
    say(t("AuthOffText"));
    return;
  }

  backend.onChange(function (stateNow) {
    var was = signedIn;
    signedIn = Boolean(stateNow.signedIn);
    if (signedIn && !was) {
      if (els.name && !els.name.value) {
        els.name.value = backend.displayName();
      }
      if (els.phone && !els.phone.value && stateNow.profile && stateNow.profile.phone) {
        els.phone.value = stateNow.profile.phone;
      }
    }
    if (tour) {
      paintNotice();
    }
  });

  app.hidden = false;
  els.title.textContent = t("TourLoading");

  backend.tours.get(slug).then(function (res) {
    if (!res || !res.ok) {
      if (res && res.error === "ErrTourGone") {
        showMissing("");
      } else {
        showMissing(t((res && res.error) || "ErrTourGone"));
      }
      return;
    }
    tour = res.data;
    return backend.tours.sessions(tour.id).then(function (list) {
      sessions = list && list.ok ? list.data || [] : [];
      paintAll();
    });
  });
})();
