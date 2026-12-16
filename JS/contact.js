/* The contact page: language and theme restore, the same inline validation the
   login and signup forms use, and the finished message handed to the visitor's
   own mail app.
   The site has no server, so nothing is posted anywhere: the page only builds a
   mailto: link with the subject and the body already filled in. */

(function () {
  "use strict";

  var LANG_KEY = "lang";
  var THEME_KEY = "theme";
  var CONTACT_EMAIL = "info@rahlatturathna.com";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  var MIN_NAME = 3;
  var MIN_SUBJECT = 3;
  var MIN_MESSAGE = 10;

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

  /* keep the saved language and theme when the visitor comes from another page */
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

  /* the form */
  var form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  var nameField = document.getElementById("contactName");
  var emailField = document.getElementById("contactEmail");
  var subjectField = document.getElementById("contactSubject");
  var messageField = document.getElementById("contactMessage");
  var status = document.getElementById("contactStatus");

  var fields = {
    name: nameField,
    email: emailField,
    subject: subjectField,
    message: messageField
  };

  /* the error slot name and the input id differ on purpose */
  var inputIds = {};
  Object.keys(fields).forEach(function (field) {
    inputIds[field] = fields[field].id;
  });

  function errorNode(field) {
    return document.querySelector('[data-error-for="' + field + '"]');
  }

  function markInvalid(field, key) {
    var node = errorNode(field);
    var input = document.getElementById(inputIds[field]);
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

  function errorFor(errors, field) {
    for (var i = 0; i < errors.length; i += 1) {
      if (errors[i][0] === field) {
        return errors[i][1];
      }
    }
    return null;
  }

  function reportErrors(errors) {
    errors.forEach(function (pair) {
      markInvalid(pair[0], pair[1]);
    });
    var first = fields[errors[0][0]];
    if (first) {
      first.focus({ preventScroll: true });
      first.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function validate() {
    var errors = [];
    var name = nameField.value.trim();
    var email = emailField.value.trim();
    var subject = subjectField.value.trim();
    var message = messageField.value.trim();

    if (!name) {
      errors.push(["name", "ErrNameRequired"]);
    } else if (name.length < MIN_NAME) {
      errors.push(["name", "ErrNameShort"]);
    }

    if (!email) {
      errors.push(["email", "ErrEmailRequired"]);
    } else if (!EMAIL_RE.test(email)) {
      errors.push(["email", "ErrEmailInvalid"]);
    }

    if (!subject) {
      errors.push(["subject", "ErrSubjectRequired"]);
    } else if (subject.length < MIN_SUBJECT) {
      errors.push(["subject", "ErrSubjectShort"]);
    }

    if (!message) {
      errors.push(["message", "ErrMessageRequired"]);
    } else if (message.length < MIN_MESSAGE) {
      errors.push(["message", "ErrMessageShort"]);
    }

    return errors;
  }

  function watchFields() {
    Object.keys(fields).forEach(function (field) {
      var input = fields[field];
      var handler = function () {
        var node = errorNode(field);
        if (node && node.textContent) {
          markInvalid(field, errorFor(validate(), field));
        }
      };
      input.addEventListener("input", handler);
      input.addEventListener("blur", handler);
    });
  }

  /* the message the visitor's mail app opens with */
  function mailtoHref() {
    var bodyLines = [
      t("FormNameLabel") + ": " + nameField.value.trim(),
      t("FormEmailLabel") + ": " + emailField.value.trim(),
      "",
      messageField.value.trim()
    ];
    return "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subjectField.value.trim()) +
      "&body=" + encodeURIComponent(bodyLines.join("\n"));
  }

  function say(key) {
    if (status) {
      status.setAttribute("data-status-key", key || "");
      status.textContent = key ? t(key) : "";
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    say(null);
    var errors = validate();
    if (errors.length) {
      reportErrors(errors);
      return;
    }
    window.location.href = mailtoHref();
    say("ContactReady");
  });

  /* main.js switches the language for the whole page and fires this event,
     so the labels this page paints itself follow the switch too */
  document.addEventListener("rahlat:lang", function (event) {
    lang = event.detail && event.detail.lang === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll(".field-error").forEach(function (node) {
      var key = node.getAttribute("data-error-key");
      node.textContent = key ? t(key) : "";
    });
    if (status) {
      say(status.getAttribute("data-status-key"));
    }
  });

  watchFields();
})();
