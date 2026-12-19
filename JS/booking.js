/* Booking page logic: language and theme restore, ticket prices from JS/sites.js,
   party size, the live total, validation and the confirmation screen.
   A confirmed booking is written to the account's bookings table through
   JS/backend.js. With the backend not configured yet, the form says so and
   sends nothing. */

(function () {
  "use strict";

  var LANG_KEY = "lang";
  var THEME_KEY = "theme";
  var MIN_PEOPLE = 1;
  var MAX_PEOPLE = 10;
  var MAX_NOTES = 500;

  var backend = window.RahlatBackend || null;
  var signedIn = false;
  var busy = false;

  function configured() {
    return Boolean(backend && backend.configured);
  }

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  var themeToggle = document.getElementById("darkToggle");
  var body = document.body;

  var lang = readStore(LANG_KEY) === "ar" ? "ar" : "en";

  function t(key) {
    if (typeof translate === "undefined" || !translate[lang] || !translate[lang][key]) {
      return key;
    }
    return translate[lang][key];
  }

  /* keep the saved language and theme when the visitor comes from index.html */
  if (lang === "ar" && typeof setLang === "function") {
    setLang("ar");
  }
  document.documentElement.lang = lang;

  if (readStore(THEME_KEY) === "dark") {
    body.classList.add("dark-mode");
    if (themeToggle) {
      themeToggle.checked = true;
    }
  }

  /* elements */
  var form = document.getElementById("bookingForm");
  var siteField = document.getElementById("site");
  var dateField = document.getElementById("date");
  var nameField = document.getElementById("fullName");
  var phoneField = document.getElementById("phone");
  var emailField = document.getElementById("email");
  var farePanel = document.getElementById("farePanel");
  var formCard = document.getElementById("formCard");
  var summaryCard = document.getElementById("summaryCard");
  var successCard = document.getElementById("bookingSuccess");
  var sumSite = document.getElementById("sumSite");
  var sumDate = document.getElementById("sumDate");
  var sumVisitors = document.getElementById("sumVisitors");
  var sumPrices = document.getElementById("sumPrices");
  var sumTotal = document.getElementById("sumTotal");
  var priceNote = document.getElementById("priceNote");
  var succSite = document.getElementById("succSite");
  var succDate = document.getElementById("succDate");
  var succVisitors = document.getElementById("succVisitors");
  var succTotal = document.getElementById("succTotal");
  var succRef = document.getElementById("succRef");
  var succName = document.getElementById("succName");
  var succPhone = document.getElementById("succPhone");
  var succEmail = document.getElementById("succEmail");
  var successSaved = document.getElementById("successSaved");
  var bookAgain = document.getElementById("bookAgain");
  var timeField = document.getElementById("time");
  var notesField = document.getElementById("notes");
  var sumTime = document.getElementById("sumTime");
  var succTime = document.getElementById("succTime");
  var notice = document.getElementById("bookingNotice");
  var message = document.getElementById("bookingFormError");
  var submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  var fields = {
    site: siteField,
    date: dateField,
    time: timeField,
    name: nameField,
    phone: phoneField,
    email: emailField,
    notes: notesField
  };

  /* the chosen site, its price table, the chosen ticket category and how many
     of each ticket type the visitor picked */
  var selected = null;
  var category = "other";
  var counts = {};

  function errorNode(field) {
    return document.querySelector('[data-error-for="' + field + '"]');
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findSite(slug) {
    if (!Array.isArray(window.SITES)) {
      return null;
    }
    for (var i = 0; i < window.SITES.length; i += 1) {
      if (window.SITES[i].slug === slug) {
        return window.SITES[i];
      }
    }
    return null;
  }

  function priceTable(site) {
    return site && site.prices && site.prices.tiers ? site.prices : null;
  }

  /* the ticket rows for the chosen site: adult and student when the ticket
     office publishes prices, otherwise one plain "ticket" row */
  function ticketTypes(site) {
    var prices = priceTable(site);
    if (!prices) {
      return [{ key: "ticket", label: t("FareTicket"), price: null }];
    }
    var tier = prices.tiers[category] || prices.tiers.other;
    var rows = [];
    if (typeof tier.adult === "number") {
      rows.push({ key: "adult", label: t("FareAdult"), price: tier.adult });
    }
    if (typeof tier.student === "number") {
      rows.push({ key: "student", label: t("FareStudent"), price: tier.student });
    }
    return rows;
  }

  function resetCounts(rows) {
    counts = {};
    rows.forEach(function (row, index) {
      counts[row.key] = index === 0 ? 1 : 0;
    });
  }

  function partySize() {
    var total = 0;
    Object.keys(counts).forEach(function (key) {
      total += Number(counts[key]) || 0;
    });
    return total;
  }

  function money(amount) {
    /* a zero on the ticket office's list means the site charges nothing */
    if (Number(amount) === 0) {
      return t("FareFree");
    }
    var prices = priceTable(selected);
    var currency = prices ? prices.currency[lang] || prices.currency.en : "EGP";
    var number;
    try {
      number = Number(amount).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
    } catch (error) {
      number = String(amount);
    }
    return number + " " + currency;
  }

  function lineTotal(row) {
    var count = Number(counts[row.key]) || 0;
    /* a row nobody picked has no line, and a free ticket is not "0 EGP" */
    if (row.price === null || count === 0) {
      return "";
    }
    return money(row.price * count);
  }

  function grandTotal() {
    var prices = priceTable(selected);
    if (!prices) {
      return null;
    }
    var rows = ticketTypes(selected);
    var total = 0;
    rows.forEach(function (row) {
      total += row.price * (Number(counts[row.key]) || 0);
    });
    return total;
  }

  /* ---------- the ticket panel ---------- */

  function renderFarePanel() {
    if (!farePanel) {
      return;
    }
    if (!selected) {
      farePanel.innerHTML = '<p class="fare-note">' + escapeHtml(t("FareChooseSite")) + "</p>";
      return;
    }

    var prices = priceTable(selected);
    var rows = ticketTypes(selected);
    var html = "";

    if (prices) {
      html += '<div class="fare-tabs" role="radiogroup" aria-label="' +
        escapeHtml(t("FormNationalityLabel")) + '">';
      ["other", "egyptian"].forEach(function (key) {
        if (!prices.tiers[key]) {
          return;
        }
        html += '<label class="fare-tab">' +
          '<input type="radio" name="ticketCategory" value="' + key + '"' +
          (key === category ? " checked" : "") + ">" +
          "<span>" + escapeHtml(prices.tiers[key].label[lang] || prices.tiers[key].label.en) + "</span>" +
          "</label>";
      });
      html += "</div>";
    }

    rows.forEach(function (row) {
      var count = Number(counts[row.key]) || 0;
      html += '<div class="fare-row" data-fare-key="' + row.key + '">' +
        '<div class="fare-row__label">' +
          "<span>" + escapeHtml(row.label) + "</span>" +
          '<span class="fare-row__unit">' +
            (row.price === null ? escapeHtml(t("FareNotPriced")) : escapeHtml(money(row.price))) +
          "</span>" +
        "</div>" +
        '<div class="ticket-stepper">' +
          '<button type="button" class="stepper-btn" data-fare-step="-1" data-fare-for="' + row.key + '"' +
            ' aria-label="' + escapeHtml(t("StepperMinus") + ": " + row.label) + '">' +
            '<i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
          '<input type="number" class="form-control" min="0" max="' + MAX_PEOPLE + '" step="1" inputmode="numeric"' +
            ' value="' + count + '" data-fare-count="' + row.key + '"' +
            ' aria-label="' + escapeHtml(row.label) + '">' +
          '<button type="button" class="stepper-btn" data-fare-step="1" data-fare-for="' + row.key + '"' +
            ' aria-label="' + escapeHtml(t("StepperPlus") + ": " + row.label) + '">' +
            '<i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
        "</div>" +
        '<div class="fare-row__line" data-fare-line="' + row.key + '">' + escapeHtml(lineTotal(row)) + "</div>" +
      "</div>";
    });

    if (!prices) {
      html += '<p class="fare-note">' + escapeHtml(t("PriceNotPublished")) + "</p>";
    }

    farePanel.innerHTML = html;
    bindFarePanel();
  }

  function bindFarePanel() {
    if (!farePanel) {
      return;
    }
    farePanel.querySelectorAll("[data-fare-step]").forEach(function (button) {
      button.addEventListener("click", function () {
        var key = button.getAttribute("data-fare-for");
        step(key, Number(button.getAttribute("data-fare-step")));
      });
    });
    farePanel.querySelectorAll("[data-fare-count]").forEach(function (input) {
      input.addEventListener("input", function () {
        var key = input.getAttribute("data-fare-count");
        var value = Number(input.value);
        if (!isFinite(value) || value < 0) {
          value = 0;
        }
        value = Math.min(MAX_PEOPLE, Math.floor(value));
        counts[key] = value;
        syncCounts();
      });
      input.addEventListener("blur", function () {
        var key = input.getAttribute("data-fare-count");
        var input2 = farePanel.querySelector('[data-fare-count="' + key + '"]');
        if (input2) {
          input2.value = String(Number(counts[key]) || 0);
        }
      });
    });
    farePanel.querySelectorAll('input[name="ticketCategory"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (!radio.checked) {
          return;
        }
        category = radio.value;
        renderFarePanel();
        renderSummary();
      });
    });
  }

  function step(key, delta) {
    var value = (Number(counts[key]) || 0) + delta;
    if (value < 0) {
      value = 0;
    }
    if (value > MAX_PEOPLE) {
      value = MAX_PEOPLE;
    }
    if (partySize() - (Number(counts[key]) || 0) + value > MAX_PEOPLE) {
      return;
    }
    counts[key] = value;
    syncCounts();
  }

  /* keep the inputs and the line totals in step with the counts */
  function syncCounts() {
    if (!farePanel) {
      return;
    }
    var rows = ticketTypes(selected);
    rows.forEach(function (row) {
      var input = farePanel.querySelector('[data-fare-count="' + row.key + '"]');
      if (input && String(input.value) !== String(counts[row.key])) {
        input.value = String(counts[row.key]);
      }
      var line = farePanel.querySelector('[data-fare-line="' + row.key + '"]');
      if (line) {
        line.textContent = lineTotal(row);
      }
    });
    renderSummary();
    var node = errorNode("tickets");
    if (node && node.textContent) {
      markInvalid("tickets", partySize() >= MIN_PEOPLE && partySize() <= MAX_PEOPLE ? null : "ErrPartyRange");
    }
  }

  /* ---------- the site list ---------- */

  function fillSiteOptions() {
    if (!siteField || !Array.isArray(window.SITES)) {
      return;
    }
    var previous = siteField.value;
    var html = '<option value="" selected data-translate="FormSitePlaceholder">' + t("FormSitePlaceholder") + "</option>";
    window.SITES.forEach(function (site) {
      html += '<option value="' + escapeHtml(site.slug) + '">' + escapeHtml(site.name[lang]) + "</option>";
    });
    siteField.innerHTML = html;
    if (previous && findSite(previous)) {
      siteField.value = previous;
    }
  }

  function selectSite(slug) {
    selected = findSite(slug);
    category = "other";
    resetCounts(ticketTypes(selected));
    renderFarePanel();
    renderSummary();
  }

  /* ---------- validation ---------- */

  function markInvalid(field, key) {
    var node = errorNode(field);
    var input = fields[field];
    if (node) {
      node.setAttribute("data-error-key", key || "");
      node.textContent = key ? t(key) : "";
    }
    if (input) {
      input.classList.toggle("is-invalid", Boolean(key));
      input.setAttribute("aria-invalid", key ? "true" : "false");
    }
  }

  function clearErrors() {
    Object.keys(fields).forEach(function (field) {
      markInvalid(field, null);
    });
    markInvalid("tickets", null);
  }

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function validate() {
    var errors = [];
    var name = nameField.value.trim();
    var phone = phoneField.value.trim();
    var phoneDigits = phone.replace(/[^0-9]/g, "");
    var email = emailField.value.trim();
    var people = partySize();

    if (!siteField.value || !selected) {
      errors.push(["site", "ErrSiteRequired"]);
    }

    if (!dateField.value) {
      errors.push(["date", "ErrDateRequired"]);
    } else if (dateField.value < todayISO()) {
      errors.push(["date", "ErrDatePast"]);
    }

    if (!timeField.value) {
      errors.push(["time", "ErrTimeRequired"]);
    }

    if (notesField.value.trim().length > MAX_NOTES) {
      errors.push(["notes", "ErrNotesLong"]);
    }

    if (selected && (people < MIN_PEOPLE || people > MAX_PEOPLE)) {
      errors.push(["tickets", "ErrPartyRange"]);
    }

    if (!name) {
      errors.push(["name", "ErrNameRequired"]);
    } else if (name.length < 3) {
      errors.push(["name", "ErrNameShort"]);
    }

    if (!phone) {
      errors.push(["phone", "ErrPhoneRequired"]);
    } else if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      errors.push(["phone", "ErrPhoneInvalid"]);
    }

    if (!email) {
      errors.push(["email", "ErrEmailRequired"]);
    } else if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
      errors.push(["email", "ErrEmailInvalid"]);
    }

    return errors;
  }

  function errorFor(errors, field) {
    for (var i = 0; i < errors.length; i += 1) {
      if (errors[i][0] === field) {
        return errors[i][1];
      }
    }
    return null;
  }

  /* ---------- dates, money and the live summary ---------- */

  function formatDate(value, withYear) {
    if (!value) {
      return "—";
    }
    var parts = value.split("-");
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    try {
      return date.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", {
        day: "numeric",
        month: "long",
        year: withYear === false ? undefined : "numeric"
      });
    } catch (error) {
      return value;
    }
  }

  function chosenSiteName() {
    if (!selected) {
      return "—";
    }
    return selected.name[lang];
  }

  function visitorsText() {
    var rows = ticketTypes(selected);
    var parts = [];
    rows.forEach(function (row) {
      var count = Number(counts[row.key]) || 0;
      if (count > 0) {
        parts.push(count + " × " + row.label);
      }
    });
    if (!parts.length) {
      return "—";
    }
    return parts.join(" · ");
  }

  function pricesText() {
    var rows = ticketTypes(selected);
    if (!selected || !priceTable(selected)) {
      return t("PriceNotListed");
    }
    return rows.map(function (row) {
      return row.label + " " + money(row.price);
    }).join(" · ");
  }

  function sourceNote() {
    var prices = priceTable(selected);
    if (!selected) {
      return "";
    }
    if (!prices) {
      return t("PriceNotPublished");
    }
    var name = prices.sourceName[lang] || prices.sourceName.en;
    var line = t("PriceSourceNote")
      .replace("{source}", name)
      .replace("{date}", formatDate(prices.checked));
    /* the second ticket, or the one paid separately, that the source lists */
    var note = prices.note ? prices.note[lang] || prices.note.en : "";
    return note ? line + " " + note : line;
  }

  function renderSummary() {
    sumSite.textContent = chosenSiteName();
    sumDate.textContent = formatDate(dateField.value);
    if (sumTime) {
      sumTime.textContent = timeField.value || "—";
    }
    sumVisitors.textContent = visitorsText();
    sumPrices.textContent = pricesText();
    var total = grandTotal();
    sumTotal.textContent = total === null ? "—" : money(total);
    priceNote.textContent = sourceNote();
  }

  /* ---------- confirmation ---------- */

  function makeReference(visitDate) {
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var stamp = String(visitDate || todayISO()).replace(/-/g, "").slice(2);
    var bytes = [];
    var i;
    if (window.crypto && window.crypto.getRandomValues) {
      var buffer = new Uint8Array(4);
      window.crypto.getRandomValues(buffer);
      for (i = 0; i < buffer.length; i += 1) {
        bytes.push(buffer[i]);
      }
    } else {
      for (i = 0; i < 4; i += 1) {
        bytes.push(Math.floor(Math.random() * 256));
      }
    }
    var code = "";
    for (i = 0; i < bytes.length; i += 1) {
      code += alphabet.charAt(bytes[i] % alphabet.length);
    }
    return "RT-" + stamp + "-" + code;
  }

  /* the booking itself is written to the account's bookings table */
  function saveBooking(reference) {
    return backend.bookings.create({
      reference: reference,
      site_slug: selected ? selected.slug : "",
      site_name: chosenSiteName(),
      visit_date: dateField.value,
      visit_time: timeField.value || null,
      party_size: partySize(),
      full_name: nameField.value.trim(),
      phone: phoneField.value.trim(),
      email: emailField.value.trim(),
      notes: notesField.value.trim() || null,
      ticket_category: priceTable(selected) ? category : null,
      ticket_counts: priceTable(selected) ? counts : null,
      total_amount: grandTotal(),
      currency: priceTable(selected) ? priceTable(selected).currency.en : null
    });
  }

  function fillSuccess(reference) {
    succSite.textContent = chosenSiteName();
    succDate.textContent = formatDate(dateField.value);
    if (succTime) {
      succTime.textContent = timeField.value || "—";
    }
    succVisitors.textContent = visitorsText();
    var total = grandTotal();
    succTotal.textContent = total === null ? t("PriceNotListed") : money(total);
    succRef.textContent = reference || "—";
    succName.textContent = nameField.value.trim();
    succPhone.textContent = phoneField.value.trim();
    succEmail.textContent = emailField.value.trim();
  }

  var currentReference = "";

  function showSuccess(reference) {
    currentReference = reference;
    fillSuccess(currentReference);
    if (successSaved) {
      successSaved.textContent = t("SuccessSaved");
    }
    formCard.classList.add("d-none");
    summaryCard.classList.add("d-none");
    successCard.classList.remove("d-none");
    successCard.setAttribute("tabindex", "-1");
    successCard.focus({ preventScroll: true });
    successCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* the strip above the form: the backend is off, or the visitor has to sign
     in before a booking can belong to an account */
  function paintNotice() {
    if (!notice) {
      return;
    }
    notice.textContent = "";

    if (!configured()) {
      notice.hidden = false;
      notice.textContent = t("AuthOffBooking");
      if (submitBtn) {
        submitBtn.disabled = true;
      }
      return;
    }

    if (!signedIn) {
      notice.hidden = false;
      notice.appendChild(document.createTextNode(t("BookingSignInRequired") + " "));
      var link = document.createElement("a");
      link.href = "login.html?next=" + encodeURIComponent(nextPage());
      link.setAttribute("data-translate", "BookingSignInLink");
      link.textContent = t("BookingSignInLink");
      notice.appendChild(link);
      return;
    }

    notice.hidden = true;
  }

  /* where to come back to after signing in */
  function nextPage() {
    var slug = siteField && siteField.value ? siteField.value : "";
    return slug ? "booking.html?site=" + encodeURIComponent(slug) : "booking.html";
  }

  function formMessage(text) {
    if (!message) {
      return;
    }
    message.textContent = text || "";
    message.hidden = !text;
  }

  function setBusy(on) {
    busy = Boolean(on);
    if (!submitBtn) {
      return;
    }
    submitBtn.disabled = Boolean(on);
    var label = submitBtn.querySelector("span");
    if (!label) {
      return;
    }
    if (on) {
      label.textContent = t("SavingBooking");
      label.setAttribute("data-busy-key", "SavingBooking");
    } else {
      label.removeAttribute("data-busy-key");
      label.textContent = t(label.getAttribute("data-translate") || "FormSubmit");
    }
  }

  function resetForm() {
    form.reset();
    currentReference = "";
    selectSite(siteField.value);
    clearErrors();
    formMessage("");
    successCard.classList.add("d-none");
    formCard.classList.remove("d-none");
    summaryCard.classList.remove("d-none");
    renderSummary();
    siteField.focus({ preventScroll: true });
    formCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* live updates and error refresh */
  Object.keys(fields).forEach(function (field) {
    var input = fields[field];
    if (!input) {
      return;
    }
    var handler = function () {
      if (field === "site") {
        selectSite(siteField.value);
      }
      renderSummary();
      if (errorNode(field).textContent) {
        markInvalid(field, errorFor(validate(), field));
      }
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
    input.addEventListener("blur", handler);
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
      var target = errors[0][0] === "tickets" ? farePanel : fields[errors[0][0]];
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!configured() || !signedIn) {
      paintNotice();
      if (notice) {
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    var reference = makeReference(dateField.value);
    setBusy(true);
    saveBooking(reference).then(function (res) {
      setBusy(false);
      if (!res || !res.ok) {
        formMessage(t((res && res.error) || "ErrBookingSave"));
        return;
      }
      showSuccess(res.data && res.data.reference ? res.data.reference : reference);
    });
  });

  if (bookAgain) {
    bookAgain.addEventListener("click", resetForm);
  }

  /* follow the navbar language switch for everything this page fills in */
  function refreshTexts() {
    document.querySelectorAll(".field-error").forEach(function (node) {
      var key = node.getAttribute("data-error-key");
      node.textContent = key ? t(key) : "";
    });
    document.querySelectorAll("[data-translate-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.getAttribute("data-translate-aria")));
    });
    document.querySelectorAll("[data-busy-key]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-busy-key"));
    });
    renderFarePanel();
    renderSummary();
    paintNotice();
    if (!successCard.classList.contains("d-none")) {
      fillSuccess(currentReference);
    }
  }

  /* main.js switches the language for the whole page and fires this event,
     so the site list and the ticket rows are rebuilt in the new language too */
  document.addEventListener("rahlat:lang", function (event) {
    lang = event.detail && event.detail.lang === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    fillSiteOptions();
    refreshTexts();
  });

  /* preselect a site when the visitor arrives from a "Book now" button: booking.html?site=<slug> */
  function preselectFromQuery() {
    var match = /[?&]site=([^&#]*)/.exec(window.location.search);
    if (!match) {
      return;
    }
    var slug = "";
    try {
      slug = decodeURIComponent(match[1].replace(/\+/g, " "));
    } catch (error) {
      return;
    }
    for (var i = 0; i < siteField.options.length; i += 1) {
      if (siteField.options[i].value === slug) {
        siteField.value = slug;
        return;
      }
    }
  }

  fillSiteOptions();
  preselectFromQuery();
  selectSite(siteField.value);

  dateField.min = todayISO();
  refreshTexts();

  /* who is signed in decides whether a booking can be saved at all */
  if (backend) {
    backend.onChange(function (state) {
      var was = signedIn;
      signedIn = Boolean(state.signedIn);
      if (signedIn && !was && nameField && !nameField.value) {
        nameField.value = backend.displayName();
      }
      paintNotice();
    });
  }
  paintNotice();
})();
