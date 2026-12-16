/* The booking form on a single site page: date, time, party size, name, phone
   and notes, written to the bookings table of the signed-in visitor's account.
   The site comes from ?slug=<slug>, the same parameter the page itself reads. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var MAX_NOTES = 500;
  var MIN_PARTY = 1;
  var MAX_PARTY = 30;

  var section = document.getElementById("siteBooking");
  var form = document.getElementById("siteBookingForm");
  if (!section || !form) {
    return;
  }

  var dateField = document.getElementById("sbDate");
  var timeField = document.getElementById("sbTime");
  var partyField = document.getElementById("sbParty");
  var nameField = document.getElementById("sbName");
  var phoneField = document.getElementById("sbPhone");
  var notesField = document.getElementById("sbNotes");
  var notice = document.getElementById("siteBookingNotice");
  var message = document.getElementById("siteBookingError");
  var done = document.getElementById("siteBookingDone");
  var doneRef = document.getElementById("siteBookingRef");
  var again = document.getElementById("siteBookingAgain");
  var lead = section.querySelector(".site-booking__lead");
  var submitBtn = form.querySelector('button[type="submit"]');

  var fields = {
    date: dateField,
    time: timeField,
    party: partyField,
    name: nameField,
    phone: phoneField,
    notes: notesField
  };

  var signedIn = false;
  var busy = false;
  var site = null;

  function lang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key) {
    if (typeof translate !== "undefined" && translate[lang()] && translate[lang()][key]) {
      return translate[lang()][key];
    }
    return key;
  }

  function configured() {
    return Boolean(backend && backend.configured);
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

  var slug = readSlug();
  var sites = Array.isArray(window.SITES) ? window.SITES : [];
  for (var i = 0; i < sites.length; i += 1) {
    if (sites[i].slug === slug) {
      site = sites[i];
      break;
    }
  }

  /* no site means the page is already showing its "site not found" panel */
  if (!site) {
    section.hidden = true;
    return;
  }

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function errorNode(field) {
    return section.querySelector('[data-error-for="' + field + '"]');
  }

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
  }

  function partySize() {
    var value = Number(partyField.value);
    return isFinite(value) ? Math.floor(value) : 0;
  }

  function validate() {
    var errors = [];
    var name = nameField.value.trim();
    var phone = phoneField.value.trim();
    var digits = phone.replace(/[^0-9]/g, "");

    if (!dateField.value) {
      errors.push(["date", "ErrDateRequired"]);
    } else if (dateField.value < todayISO()) {
      errors.push(["date", "ErrDatePast"]);
    }

    if (!timeField.value) {
      errors.push(["time", "ErrTimeRequired"]);
    }

    if (partySize() < MIN_PARTY || partySize() > MAX_PARTY) {
      errors.push(["party", "ErrPartyRange"]);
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

    if (notesField.value.trim().length > MAX_NOTES) {
      errors.push(["notes", "ErrNotesLong"]);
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

  function formMessage(text) {
    if (!message) {
      return;
    }
    message.textContent = text || "";
    message.hidden = !text;
  }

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
      link.href = "login.html?next=" + encodeURIComponent("site.html?slug=" + encodeURIComponent(slug));
      link.setAttribute("data-translate", "BookingSignInLink");
      link.textContent = t("BookingSignInLink");
      notice.appendChild(link);
      return;
    }

    notice.hidden = true;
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
      label.textContent = t(label.getAttribute("data-translate") || "SiteBookingSubmit");
    }
  }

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

  function showDone(reference) {
    if (doneRef) {
      doneRef.textContent = reference || "—";
    }
    form.hidden = true;
    if (lead) {
      lead.hidden = true;
    }
    if (done) {
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function resetForm() {
    form.reset();
    clearErrors();
    formMessage("");
    partyField.value = "1";
    if (done) {
      done.hidden = true;
    }
    form.hidden = false;
    if (lead) {
      lead.hidden = false;
    }
    paintNotice();
    dateField.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  Object.keys(fields).forEach(function (field) {
    var input = fields[field];
    if (!input) {
      return;
    }
    var handler = function () {
      var node = errorNode(field);
      if (node && node.textContent) {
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
      var first = fields[errors[0][0]];
      if (first) {
        first.focus({ preventScroll: true });
        first.scrollIntoView({ behavior: "smooth", block: "center" });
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

    backend.bookings.create({
      reference: reference,
      site_slug: site.slug,
      site_name: site.name[lang()] || site.name.en,
      visit_date: dateField.value,
      visit_time: timeField.value,
      party_size: partySize(),
      full_name: nameField.value.trim(),
      phone: phoneField.value.trim(),
      email: null,
      notes: notesField.value.trim() || null,
      ticket_category: null,
      ticket_counts: null,
      total_amount: null,
      currency: null
    }).then(function (res) {
      setBusy(false);
      if (!res || !res.ok) {
        formMessage(t((res && res.error) || "ErrBookingSave"));
        return;
      }
      showDone(res.data && res.data.reference ? res.data.reference : reference);
    });
  });

  if (again) {
    again.addEventListener("click", resetForm);
  }

  document.addEventListener("rahlat:lang", function () {
    Object.keys(fields).forEach(function (field) {
      var node = errorNode(field);
      var key = node ? node.getAttribute("data-error-key") : "";
      if (node) {
        node.textContent = key ? t(key) : "";
      }
    });
    section.querySelectorAll("[data-busy-key]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-busy-key"));
    });
    paintNotice();
  });

  dateField.min = todayISO();
  paintNotice();

  if (backend) {
    backend.onChange(function (state) {
      var was = signedIn;
      signedIn = Boolean(state.signedIn);
      if (signedIn && !was) {
        if (!nameField.value) {
          nameField.value = backend.displayName();
        }
        if (!phoneField.value && state.profile && state.profile.phone) {
          phoneField.value = state.profile.phone;
        }
      }
      paintNotice();
    });
  }
})();
