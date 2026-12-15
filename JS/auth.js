/* Login and signup pages: language and theme restore, show/hide password,
   validation and the demo submit states.
   No network calls: everything stays in this page. */

(function () {
  "use strict";

  var LANG_KEY = "lang";
  var THEME_KEY = "theme";
  var REMEMBER_KEY = "rememberedEmail";
  var MIN_PASSWORD = 8;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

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

  function refreshTexts() {
    document.querySelectorAll(".field-error").forEach(function (node) {
      var key = node.getAttribute("data-error-key");
      node.textContent = key ? t(key) : "";
    });
    document.querySelectorAll("[data-translate-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.getAttribute("data-translate-aria")));
    });
    toggles.forEach(paintToggle);
  }

  /* login page */
  function setupLogin() {
    var form = document.getElementById("loginForm");
    var emailField = document.getElementById("loginEmail");
    var passwordField = document.getElementById("loginPassword");
    var remember = document.getElementById("rememberMe");
    var panel = document.getElementById("loginPanel");
    var success = document.getElementById("loginSuccess");
    var successEmail = document.getElementById("loginSuccessEmail");
    var signOut = document.getElementById("loginSignOut");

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

    function showSuccess() {
      successEmail.textContent = emailField.value.trim();
      panel.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function backToForm() {
      clearErrors(fields);
      passwordField.value = "";
      success.classList.add("d-none");
      panel.classList.remove("d-none");
      emailField.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    watchFields(fields, validate);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(fields);
      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }
      if (remember && remember.checked) {
        writeStore(REMEMBER_KEY, emailField.value.trim());
      } else {
        dropStore(REMEMBER_KEY);
      }
      showSuccess();
    });

    if (signOut) {
      signOut.addEventListener("click", backToForm);
    }
  }

  /* signup page */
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
    var successName = document.getElementById("signupSuccessName");
    var successEmail = document.getElementById("signupSuccessEmail");
    var successPhone = document.getElementById("signupSuccessPhone");
    var goLogin = document.getElementById("signupGoLogin");
    var startOver = document.getElementById("signupStartOver");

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

    function showSuccess() {
      successName.textContent = nameField.value.trim();
      successEmail.textContent = emailField.value.trim();
      successPhone.textContent = phoneField.value.trim();
      if (goLogin) {
        goLogin.setAttribute("href", "login.html?email=" + encodeURIComponent(emailField.value.trim()));
      }
      panel.classList.add("d-none");
      success.classList.remove("d-none");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function resetForm() {
      form.reset();
      clearErrors(fields);
      if (goLogin) {
        goLogin.setAttribute("href", "login.html");
      }
      success.classList.add("d-none");
      panel.classList.remove("d-none");
      nameField.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    watchFields(fields, validate);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(fields);
      var errors = validate();
      if (errors.length) {
        reportErrors(errors, fields);
        return;
      }
      showSuccess();
    });

    if (startOver) {
      startOver.addEventListener("click", resetForm);
    }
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

  refreshTexts();
})();
