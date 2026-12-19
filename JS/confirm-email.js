/* The page the confirmation link in the sign-up email lands on.

   Supabase sends the visitor here with a one-time code. The data layer in
   JS/backend.js picks the code up as soon as it starts, so this page only has
   to wait for the answer and say what happened: the address is confirmed, or
   the link was spent and a fresh one can be sent. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;

  var checking = document.getElementById("confirmChecking");
  var done = document.getElementById("confirmDone");
  var problem = document.getElementById("confirmProblem");
  var sent = document.getElementById("confirmSent");

  var doneEmail = document.getElementById("confirmDoneEmail");
  var sentTo = document.getElementById("confirmSentTo");
  var form = document.getElementById("confirmForm");
  var emailField = document.getElementById("confirmEmail");
  var emailError = document.getElementById("confirmEmailError");
  var notice = document.getElementById("confirmNotice");
  var message = document.getElementById("confirmFormError");
  var again = document.getElementById("confirmAgain");
  var submit = form ? form.querySelector('button[type="submit"]') : null;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  var lastEmail = "";
  var busy = false;

  function t(key) {
    var i18n = window.RahlatI18n;
    if (i18n && typeof i18n.t === "function") {
      return i18n.t(key);
    }
    return key;
  }

  function show(node) {
    [checking, done, problem, sent].forEach(function (card) {
      if (!card) {
        return;
      }
      card.classList.toggle("d-none", card !== node);
    });
    if (node && typeof node.focus === "function") {
      try {
        node.focus({ preventScroll: true });
      } catch (error) {
        /* the card still shows, the focus is only a courtesy */
      }
      try {
        node.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        /* older browsers, nothing breaks */
      }
    }
  }

  /* the one-time code stays in the address bar; drop it once it is spent so a
     refresh does not try it again */
  function cleanAddress() {
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch (error) {
      /* the address bar is not ours to tidy, nothing breaks */
    }
  }

  function addressSaysError() {
    var query = window.location.search || "";
    var hash = window.location.hash || "";
    return /[?&]error=/.test(query) || /error_code=/.test(query) ||
      /[#&]error=/.test(hash) || /error_code=/.test(hash);
  }

  function prefill() {
    var fromQuery = "";
    try {
      fromQuery = (new URLSearchParams(window.location.search).get("email") || "").trim();
    } catch (error) {
      fromQuery = "";
    }
    if (fromQuery && emailField) {
      emailField.value = fromQuery;
      lastEmail = fromQuery;
    }
  }

  function formMessage(text) {
    if (!message) {
      return;
    }
    message.textContent = text || "";
    message.hidden = !text;
  }

  function markEmail(problem_key) {
    if (emailError) {
      emailError.setAttribute("data-error-key", problem_key || "");
      emailError.textContent = problem_key ? t(problem_key) : "";
    }
    if (emailField) {
      emailField.classList.toggle("is-invalid", Boolean(problem_key));
      emailField.setAttribute("aria-invalid", problem_key ? "true" : "false");
    }
  }

  function paintOff() {
    if (!notice) {
      return;
    }
    notice.hidden = false;
    notice.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = t("AuthOffTitle");
    notice.appendChild(strong);
    notice.appendChild(document.createTextNode(" " + t("AuthOffText")));
    if (submit) {
      submit.disabled = true;
    }
  }

  function showProblem(withOffNotice) {
    show(problem);
    cleanAddress();
    if (withOffNotice) {
      paintOff();
    }
  }

  function showDone(state) {
    var email = state && state.user ? state.user.email : "";
    if (doneEmail) {
      doneEmail.textContent = email || "";
      doneEmail.hidden = !email;
    }
    show(done);
    cleanAddress();
  }

  function sendLink(email) {
    busy = true;
    if (submit) {
      submit.disabled = true;
      var label = submit.querySelector("span");
      if (label) {
        label.textContent = t("ConfirmSending");
        label.setAttribute("data-busy-key", "ConfirmSending");
      }
    }
    formMessage("");

    backend.resendConfirmation(email).then(function (res) {
      busy = false;
      if (submit) {
        submit.disabled = false;
        var span = submit.querySelector("span");
        if (span) {
          span.removeAttribute("data-busy-key");
          span.textContent = t("ConfirmResend");
        }
      }
      if (!res || !res.ok) {
        formMessage(t((res && res.error) || "ErrGeneric"));
        return;
      }
      lastEmail = email;
      if (sentTo) {
        sentTo.textContent = email;
        sentTo.hidden = !email;
      }
      show(sent);
    });
  }

  prefill();

  if (!backend || !backend.configured) {
    showProblem(true);
    return;
  }

  /* the link was already used, or it expired: say so instead of waiting */
  if (addressSaysError()) {
    showProblem(false);
    return;
  }

  var settled = false;

  backend.onChange(function (state) {
    if (!state || !state.ready) {
      return;
    }
    settled = true;
    if (state.signedIn) {
      showDone(state);
    } else if (addressSaysError()) {
      showProblem(false);
    } else {
      /* no session and no code: the page was opened on its own */
      showProblem(false);
    }
  });

  /* a slow or silent exchange must not leave the visitor on "checking" */
  window.setTimeout(function () {
    if (!settled) {
      var state = backend.state ? backend.state() : null;
      if (state && state.signedIn) {
        showDone(state);
      } else {
        showProblem(false);
      }
    }
  }, 9000);

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }
      formMessage("");
      markEmail(null);

      var email = emailField ? emailField.value.trim() : "";
      if (!email) {
        markEmail("ErrEmailRequired");
        return;
      }
      if (!EMAIL_RE.test(email)) {
        markEmail("ErrEmailInvalid");
        return;
      }
      sendLink(email);
    });

    if (emailField) {
      emailField.addEventListener("input", function () {
        if (emailError && emailError.textContent) {
          markEmail(null);
        }
      });
    }
  }

  if (again) {
    again.addEventListener("click", function () {
      if (!lastEmail) {
        show(problem);
        return;
      }
      show(problem);
      if (emailField && !emailField.value) {
        emailField.value = lastEmail;
      }
      if (emailField) {
        emailField.focus({ preventScroll: true });
      }
    });
  }

  /* main.js repaints the page on a language switch; the words this page wrote
     itself follow it here */
  document.addEventListener("rahlat:lang", function () {
    document.querySelectorAll("[data-busy-key]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-busy-key"));
    });
    if (emailError && emailError.getAttribute("data-error-key")) {
      markEmail(emailError.getAttribute("data-error-key"));
    }
    if (message && message.textContent) {
      formMessage(message.textContent);
    }
  });
})();
