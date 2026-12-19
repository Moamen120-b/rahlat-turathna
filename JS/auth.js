/* Login and signup pages: real accounts on Supabase, with the same fields,
   validation, languages, themes and design as before.

   When JS/config.js is still on its placeholders there is no backend to talk
   to, so the form says so plainly and the button does nothing: nothing fails
   quietly. */

(function () {
  "use strict";

  var LANG_KEY = "lang";
  var THEME_KEY = "theme";
  var REMEMBER_KEY = "rememberedEmail";
  var MIN_PASSWORD = 8;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

  var backend = window.RahlatBackend || null;
  var busy = false;
  var loginSubmit = document.querySelector("#loginForm button[type=\"submit\"]");
  var signupSubmit = document.querySelector("#signupForm button[type=\"submit\"]");
  var forgotSubmit = document.querySelector("#forgotForm button[type=\"submit\"]");
  var resetSubmit = document.querySelector("#resetForm button[type=\"submit\"]");

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* storage can be blocked, the page still works */
    }
  }

  function dropStore(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      /* storage can be blocked, the page still works */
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

  function paintThemeIcon(isDark) {
    if (!themeToggle) {
      return;
    }
    /* the switch shows the sun when the dark theme is on */
    themeToggle.checked = isDark;
  }

  if (readStore(THEME_KEY) === "dark") {
    body.classList.add("dark-mode");
    paintThemeIcon(true);
  }

  function configured() {
    return Boolean(backend && backend.configured);
  }

  /* show / hide password */
  var toggles = Array.prototype.slice.call(document.querySelectorAll("[data-toggle-password]"));

  function toggleTarget(button) {
    return document.getElementById(button.getAttribute("data-toggle-password"));
  }

  function paintToggle(button) {
    var input = toggleTarget(button);
    var visible = Boolean(input) && input.type === "text";
    var key = visible ? "HidePassword" : "ShowPassword";
    button.setAttribute("aria-label", t(key));
    button.setAttribute("title", t(key));
    button.setAttribute("aria-pressed", visible ? "true" : "false");
    button.innerHTML = visible ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
  }

  toggles.forEach(function (button) {
    paintToggle(button);
    button.addEventListener("click", function () {
      var input = toggleTarget(button);
      if (!input) {
        return;
      }
      input.type = input.type === "text" ? "password" : "text";
      paintToggle(button);
      input.focus({ preventScroll: true });
      try {
        input.setSelectionRange(input.value.length, input.value.length);
      } catch (error) {
        /* some input types do not support a caret, nothing to do */
      }
    });
  });

  /* shared form helpers */
  function errorNode(field) {
    return document.querySelector('[data-error-for="' + field + '"]');
  }

  function markInvalid(field, key) {
    var node = errorNode(field);
    var input = document.getElementById(fieldInputId(field));
    if (node) {
      node.setAttribute("data-error-key", key || "");
      node.textContent = key ? t(key) : "";
    }
    if (input) {
      input.classList.toggle("is-invalid", Boolean(key));
      input.setAttribute("aria-invalid", key ? "true" : "false");
    }
  }

  /* the error slot name and the input id differ on purpose: two fields can share a name */
  var inputIds = {};

  function fieldInputId(field) {
    return inputIds[field] || "";
  }

  function registerFields(map) {
    Object.keys(map).forEach(function (field) {
      inputIds[field] = map[field].id;
    });
  }

  function clearErrors(fields) {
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

  function reportErrors(errors, fields) {
    errors.forEach(function (pair) {
      markInvalid(pair[0], pair[1]);
    });
    var first = fields[errors[0][0]];
    if (first) {
      first.focus({ preventScroll: true });
      first.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function watchFields(fields, validate) {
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
  }

  /* the message above the form: the backend is off, or the server answered
     with something that belongs to no single field */
  function formMessage(node, text) {
    if (!node) {
      return;
    }
    node.textContent = text || "";
    node.hidden = !text;
  }

  function paintOffNotice(node, button) {
    if (!node) {
      return;
    }
    if (configured()) {
      node.hidden = true;
      node.textContent = "";
      if (button && !busy) {
        button.disabled = false;
      }
      return;
    }
    node.hidden = false;
    node.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = t("AuthOffTitle");
    node.appendChild(strong);
    node.appendChild(document.createTextNode(" " + t("AuthOffText")));
    /* nothing to send the form to: the button says so by being off */
    if (button) {
      button.disabled = true;
    }
  }

  /* the button keeps its own label in data-busy-key while the request runs */
  function setBusy(button, key) {
    busy = Boolean(key);
    if (!button) {
      return;
    }
    button.disabled = Boolean(key);
    var label = button.querySelector("span");
    if (!label) {
      return;
    }
    if (key) {
      label.textContent = t(key);
      label.setAttribute("data-busy-key", key);
    } else {
      label.removeAttribute("data-busy-key");
      label.textContent = t(label.getAttribute("data-translate") || "LoginSubmit");
    }
  }

  /* the page to return to after signing in, when it is one of our own pages */
  function nextTarget() {
    var raw = "";
    try {
      raw = (new URLSearchParams(window.location.search).get("next") || "").trim();
    } catch (error) {
      raw = "";
    }
    if (!raw) {
      return "";
    }
    if (raw.indexOf("//") !== -1 || raw.indexOf(":") !== -1) {
      return "";
    }
    if (!/^[A-Za-z0-9._-]+\.html(\?[^#]*)?$/.test(raw)) {
      return "";
    }
    return raw;
  }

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
    paintOffNotice(document.getElementById("loginNotice"), loginSubmit);
    paintOffNotice(document.getElementById("signupNotice"), signupSubmit);
    paintOffNotice(document.getElementById("forgotNotice"), forgotSubmit);
    paintOffNotice(document.getElementById("resetNotice"), resetSubmit);
    toggles.forEach(paintToggle);
  }

  /* ---------- login ---------- */

  function setupLogin() {
    var form = document.getElementById("loginForm");
    var emailField = document.getElementById("loginEmail");
    var passwordField = document.getElementById("loginPassword");
    var remember = document.getElementById("rememberMe");
    var panel = document.getElementById("loginPanel");
    var success = document.getElementById("loginSuccess");
    var successEmail = document.getElementById("loginSuccessEmail");
    var signOut = document.getElementById("loginSignOut");
    var notice = document.getElementById("loginNotice");
    var message = document.getElementById("loginFormError");
    var submit = form.querySelector('button[type="submit"]');

    var fields = {
      email: emailField,
      password: passwordField
    };
    registerFields(fields);

    /* fill the email we already know: a fresh sign-up first, then "remember me" */
    var fromSignup = "";
    try {
      fromSignup = (new URLSearchParams(window.location.search).get("email") || "").trim();
    } catch (error) {
      fromSignup = "";
    }

    if (fromSignup) {
      emailField.value = fromSignup;
    } else {
      var remembered = readStore(REMEMBER_KEY);
      if (remembered && remember) {
        emailField.value = remembered;
        remember.checked = true;
      }
    }

    function validate() {
      var errors = [];
      var email = emailField.value.trim();

      if (!email) {
        errors.push(["email", "ErrEmailRequired"]);
      } else if (!EMAIL_RE.test(email)) {
        errors.push(["email", "ErrEmailInvalid"]);
      }

      if (!passwordField.value) {
        errors.push(["password", "ErrPasswordRequired"]);
      }

      return errors;
    }

    function showSuccess(email) {
      successEmail.textContent = email || "—";
      panel.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function backToForm() {
      clearErrors(fields);
      formMessage(message, "");
      passwordField.value = "";
      success.classList.add("d-none");
      panel.classList.remove("d-none");
      emailField.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    watchFields(fields, validate);
    paintOffNotice(notice, submit);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }
      clearErrors(fields);
      formMessage(message, "");

      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }

      if (!configured()) {
        paintOffNotice(notice, submit);
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var email = emailField.value.trim();
      setBusy(submit, "SigningIn");

      backend.signIn(email, passwordField.value).then(function (res) {
        setBusy(submit, null);
        if (!res || !res.ok) {
          var key = (res && res.error) || "ErrGeneric";
          if (key === "ErrAuthCredentials" || key === "ErrAuthEmailNotConfirmed") {
            markInvalid("password", key);
            passwordField.focus({ preventScroll: true });
          } else {
            formMessage(message, t(key));
          }
          return;
        }

        if (remember && remember.checked) {
          writeStore(REMEMBER_KEY, email);
        } else {
          dropStore(REMEMBER_KEY);
        }

        var next = nextTarget();
        if (next) {
          window.location.replace(next);
          return;
        }

        showSuccess(res.user && res.user.email ? res.user.email : email);
      });
    });

    if (signOut) {
      signOut.addEventListener("click", function () {
        if (backend) {
          backend.signOut();
        }
        backToForm();
      });
    }

    /* someone who is already signed in sees the signed-in card, and a return
       link takes them straight back to the page they came from */
    if (backend) {
      backend.onChange(function (state) {
        if (!state.signedIn) {
          return;
        }
        var next = nextTarget();
        if (next) {
          window.location.replace(next);
          return;
        }
        showSuccess(state.user && state.user.email ? state.user.email : "");
      });
    }
  }

  /* ---------- signup ---------- */

  function setupSignup() {
    var form = document.getElementById("signupForm");
    var nameField = document.getElementById("signupName");
    var emailField = document.getElementById("signupEmail");
    var phoneField = document.getElementById("signupPhone");
    var passwordField = document.getElementById("signupPassword");
    var confirmField = document.getElementById("signupConfirm");
    var agreeField = document.getElementById("signupAgree");
    var panel = document.getElementById("signupPanel");
    var success = document.getElementById("signupSuccess");
    var successTitle = document.getElementById("signupSuccessTitle");
    var successLead = document.getElementById("signupSuccessLead");
    var successDemo = document.getElementById("signupSuccessDemo");
    var successName = document.getElementById("signupSuccessName");
    var successEmail = document.getElementById("signupSuccessEmail");
    var successPhone = document.getElementById("signupSuccessPhone");
    var goLogin = document.getElementById("signupGoLogin");
    var startOver = document.getElementById("signupStartOver");
    var notice = document.getElementById("signupNotice");
    var message = document.getElementById("signupFormError");
    var submit = form.querySelector('button[type="submit"]');
    var resendRow = document.getElementById("signupResendRow");
    var resendButton = document.getElementById("signupResend");
    var resendNote = document.getElementById("signupResendNote");
    var lastEmail = "";

    var fields = {
      name: nameField,
      email: emailField,
      phone: phoneField,
      password: passwordField,
      confirm: confirmField,
      agree: agreeField
    };
    registerFields(fields);

    function validate() {
      var errors = [];
      var name = nameField.value.trim();
      var email = emailField.value.trim();
      var phone = phoneField.value.trim();
      var phoneDigits = phone.replace(/[^0-9]/g, "");
      var password = passwordField.value;
      var confirm = confirmField.value;

      if (!name) {
        errors.push(["name", "ErrNameRequired"]);
      } else if (name.length < 3) {
        errors.push(["name", "ErrNameShort"]);
      }

      if (!email) {
        errors.push(["email", "ErrEmailRequired"]);
      } else if (!EMAIL_RE.test(email)) {
        errors.push(["email", "ErrEmailInvalid"]);
      }

      if (!phone) {
        errors.push(["phone", "ErrPhoneRequired"]);
      } else if (phoneDigits.length < 8 || phoneDigits.length > 15) {
        errors.push(["phone", "ErrPhoneInvalid"]);
      }

      if (!password) {
        errors.push(["password", "ErrPasswordRequired"]);
      } else if (password.length < MIN_PASSWORD) {
        errors.push(["password", "ErrPasswordShort"]);
      } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        errors.push(["password", "ErrPasswordWeak"]);
      }

      if (!confirm) {
        errors.push(["confirm", "ErrConfirmRequired"]);
      } else if (confirm !== password) {
        errors.push(["confirm", "ErrConfirmMismatch"]);
      }

      if (!agreeField.checked) {
        errors.push(["agree", "ErrAgreeRequired"]);
      }

      return errors;
    }

    /* the card says one of two things: the account is ready and signed in, or
       the account waits for the confirmation email. The data-translate keys
       change with it, so a language switch keeps the right words. */
    function paintCard(titleKey, leadKey) {
      if (successTitle) {
        successTitle.setAttribute("data-translate", titleKey);
        successTitle.textContent = t(titleKey);
      }
      if (successLead) {
        successLead.setAttribute("data-translate", leadKey);
        successLead.textContent = t(leadKey);
      }
    }

    function showCard(email, name, phone) {
      successName.textContent = name;
      successEmail.textContent = email;
      successPhone.textContent = phone;
      if (goLogin) {
        goLogin.setAttribute("href", "login.html?email=" + encodeURIComponent(email));
      }
      panel.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function paintResend(showIt) {
      if (resendRow) {
        resendRow.hidden = !showIt;
      }
      if (resendNote) {
        resendNote.hidden = true;
        resendNote.textContent = "";
      }
    }

    function showReady(email) {
      paintResend(false);
      paintCard("SignupSuccessTitle", "SignupSuccessLead");
      if (successDemo) {
        successDemo.hidden = false;
      }
      if (goLogin) {
        goLogin.setAttribute("data-translate", "SignupGoLogin");
        goLogin.textContent = t("SignupGoLogin");
      }
      showCard(email, nameField.value.trim(), phoneField.value.trim());
    }

    function showConfirm(email) {
      paintResend(true);
      paintCard("SignupConfirmTitle", "SignupConfirmLead");
      if (successDemo) {
        successDemo.hidden = true;
      }
      if (goLogin) {
        goLogin.setAttribute("data-translate", "SignupConfirmGoLogin");
        goLogin.textContent = t("SignupConfirmGoLogin");
      }
      showCard(email, nameField.value.trim(), phoneField.value.trim());
    }

    function resetForm() {
      paintResend(false);
      form.reset();
      clearErrors(fields);
      formMessage(message, "");
      if (goLogin) {
        goLogin.setAttribute("href", "login.html");
      }
      success.classList.add("d-none");
      panel.classList.remove("d-none");
      nameField.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    watchFields(fields, validate);
    paintOffNotice(notice, submit);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }
      clearErrors(fields);
      formMessage(message, "");

      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }

      if (!configured()) {
        paintOffNotice(notice, submit);
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var email = emailField.value.trim();
      lastEmail = email;
      setBusy(submit, "CreatingAccount");

      backend.signUp({
        name: nameField.value.trim(),
        email: email,
        phone: phoneField.value.trim(),
        password: passwordField.value
      }).then(function (res) {
        setBusy(submit, null);
        if (!res || !res.ok) {
          var key = (res && res.error) || "ErrGeneric";
          if (key === "ErrAuthExists" || key === "ErrEmailInvalid") {
            markInvalid("email", key);
            emailField.focus({ preventScroll: true });
          } else if (key === "ErrPasswordWeak") {
            markInvalid("password", key);
            passwordField.focus({ preventScroll: true });
          } else {
            formMessage(message, t(key));
          }
          return;
        }

        if (res.needConfirm) {
          showConfirm(email);
        } else {
          showReady(email);
        }
      });
    });

    if (resendButton) {
      resendButton.addEventListener("click", function () {
        if (busy || !backend || !lastEmail) {
          return;
        }
        resendButton.disabled = true;
        if (resendNote) {
          resendNote.hidden = false;
          resendNote.textContent = t("ConfirmSending");
        }
        backend.resendConfirmation(lastEmail).then(function (res) {
          resendButton.disabled = false;
          if (!resendNote) {
            return;
          }
          resendNote.hidden = false;
          resendNote.textContent = t(res && res.ok ? "SignupResent" : ((res && res.error) || "ErrGeneric"));
        });
      });
    }

    if (startOver) {
      startOver.addEventListener("click", resetForm);
    }
  }


  /* ---------- forgot password ---------- */

  function setupForgot() {
    var form = document.getElementById("forgotForm");
    var emailField = document.getElementById("forgotEmail");
    var panel = document.getElementById("forgotPanel");
    var success = document.getElementById("forgotSuccess");
    var sentTo = document.getElementById("forgotSentTo");
    var again = document.getElementById("forgotAgain");
    var notice = document.getElementById("forgotNotice");
    var message = document.getElementById("forgotFormError");
    var submit = form.querySelector('button[type="submit"]');

    var fields = { email: emailField };
    registerFields(fields);

    var fromQuery = "";
    try {
      fromQuery = (new URLSearchParams(window.location.search).get("email") || "").trim();
    } catch (error) {
      fromQuery = "";
    }
    if (fromQuery) {
      emailField.value = fromQuery;
    }

    function validate() {
      var errors = [];
      var email = emailField.value.trim();
      if (!email) {
        errors.push(["email", "ErrEmailRequired"]);
      } else if (!EMAIL_RE.test(email)) {
        errors.push(["email", "ErrEmailInvalid"]);
      }
      return errors;
    }

    function showSent(email) {
      if (sentTo) {
        sentTo.textContent = email;
      }
      panel.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function backToForm() {
      clearErrors(fields);
      formMessage(message, "");
      success.classList.add("d-none");
      panel.classList.remove("d-none");
      emailField.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    watchFields(fields, validate);
    paintOffNotice(notice, submit);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }
      clearErrors(fields);
      formMessage(message, "");

      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }

      if (!configured()) {
        paintOffNotice(notice, submit);
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var email = emailField.value.trim();
      setBusy(submit, "ForgotSending");

      backend.resetPassword(email).then(function (res) {
        setBusy(submit, null);
        if (!res || !res.ok) {
          var key = (res && res.error) || "ErrGeneric";
          /* the project sends a couple of emails an hour on its own mail
             service, so say that plainly instead of "wait a minute" */
          if (key === "ErrAuthRate") {
            key = "ErrEmailRate";
          }
          formMessage(message, t(key));
          return;
        }
        showSent(email);
      });
    });

    if (again) {
      again.addEventListener("click", backToForm);
    }
  }

  /* ---------- set a new password ---------- */

  function setupReset() {
    var form = document.getElementById("resetForm");
    var panel = document.getElementById("resetPanel");
    var waiting = document.getElementById("resetWaiting");
    var done = document.getElementById("resetDone");
    var passwordField = document.getElementById("resetPassword");
    var confirmField = document.getElementById("resetPassword2");
    var notice = document.getElementById("resetNotice");
    var message = document.getElementById("resetFormError");
    var submit = form.querySelector('button[type="submit"]');

    var fields = {
      password: passwordField,
      password2: confirmField
    };
    registerFields(fields);

    function validate() {
      var errors = [];
      var value = passwordField.value;
      if (!value) {
        errors.push(["password", "ErrPasswordRequired"]);
      } else if (value.length < MIN_PASSWORD) {
        errors.push(["password", "ErrPasswordShort"]);
      }
      if (!confirmField.value) {
        errors.push(["password2", "ErrPasswordRequired"]);
      } else if (confirmField.value !== value) {
        errors.push(["password2", "ErrPasswordMismatch"]);
      }
      return errors;
    }

    function showForm() {
      if (!panel.hidden) {
        return;
      }
      waiting.hidden = true;
      done.classList.add("d-none");
      panel.hidden = false;
      paintOffNotice(notice, submit);
      passwordField.focus({ preventScroll: true });
    }

    function showWaiting() {
      panel.hidden = true;
      done.classList.add("d-none");
      waiting.hidden = false;
      waiting.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function showDone() {
      panel.hidden = true;
      waiting.hidden = true;
      done.classList.remove("d-none");
      done.focus({ preventScroll: true });
      done.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* a used or expired link comes back with an error in the address */
    var badLink = /[#&?]error=/.test(window.location.hash) || /[?&]error=/.test(window.location.search);

    if (!configured()) {
      showWaiting();
      paintOffNotice(notice, submit);
      return;
    }

    if (badLink) {
      showWaiting();
      return;
    }

    /* the link signs the visitor in, so a session means the page may ask for
       the new password; without one, point them back to the email */
    if (backend.user && backend.user()) {
      showForm();
    } else {
      var stop = backend.onChange(function (stateNow) {
        if (stateNow && stateNow.signedIn) {
          if (stop) {
            stop();
          }
          showForm();
        }
      });
      window.setTimeout(function () {
        if (panel.hidden && done.classList.contains("d-none")) {
          showWaiting();
        }
      }, 6000);
    }

    watchFields(fields, validate);
    paintOffNotice(notice, submit);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }
      clearErrors(fields);
      formMessage(message, "");

      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }

      setBusy(submit, "ResetSaving");

      backend.updatePassword(passwordField.value).then(function (res) {
        setBusy(submit, null);
        if (!res || !res.ok) {
          var key = (res && res.error) || "ErrGeneric";
          if (key === "ErrPasswordWeak") {
            markInvalid("password", key);
            passwordField.focus({ preventScroll: true });
          } else {
            formMessage(message, t(key));
          }
          return;
        }
        /* the code in the address is spent: drop it so a refresh cannot reuse it */
        try {
          window.history.replaceState(null, "", window.location.pathname);
        } catch (error) {
          /* the address bar is not ours to tidy, nothing breaks */
        }
        passwordField.value = "";
        confirmField.value = "";
        showDone();
      });
    });
  }

  /* main.js switches the language for the whole page and fires this event,
     so the labels this page paints itself follow the switch too */
  document.addEventListener("rahlat:lang", function (event) {
    lang = event.detail && event.detail.lang === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    refreshTexts();
  });

  if (document.getElementById("loginForm")) {
    setupLogin();
  }
  if (document.getElementById("signupForm")) {
    setupSignup();
  }
  if (document.getElementById("forgotForm")) {
    setupForgot();
  }
  if (document.getElementById("resetForm")) {
    setupReset();
  }

  refreshTexts();
})();
