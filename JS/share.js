/* The share bar: one tap sends the page you are reading to WhatsApp or
   Facebook, or copies its address. The title and the address are read when a
   button is pressed, not when the page loads, so a tour page shares the tour
   that is on screen and a site page shares the site, whatever the address bar
   said a moment earlier. */

(function () {
  "use strict";

  var bars = document.querySelectorAll("[data-share]");
  if (!bars.length) {
    return;
  }

  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm5.76 14.03c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.29-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.37-.14-.2-1.17-1.56-1.17-2.98 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.09 1.66.78 1.94.92.29.15.48.22.55.34.07.13.07.73-.17 1.41Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.87h2.78l-.44 2.91h-2.34V22c4.78-.76 8.45-4.92 8.45-9.94Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"/></svg>'
  };

  function lang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key, fallback) {
    if (typeof translate !== "undefined" && translate[lang()] && translate[lang()][key]) {
      return translate[lang()][key];
    }
    return fallback || key;
  }

  /* the address without the #anchor, so the link opens the same page at the top */
  function pageUrl() {
    return window.location.origin + window.location.pathname + window.location.search;
  }

  function pageTitle() {
    var heading = document.querySelector("h1");
    var text = heading ? heading.textContent.replace(/\s+/g, " ").trim() : "";
    if (!text || text === "\u00a0") {
      text = String(document.title || "").split("|")[0].trim();
    }
    return text;
  }

  function shareText() {
    return pageTitle() + "\n" + pageUrl();
  }

  function openShare(url) {
    var width = 640;
    var height = 640;
    var left = Math.max(0, Math.round((window.screen.width - width) / 2));
    var top = Math.max(0, Math.round((window.screen.height - height) / 2));
    var win = window.open(url, "rahlat-share",
      "noopener,noreferrer,width=" + width + ",height=" + height + ",left=" + left + ",top=" + top);
    if (win) {
      win.opener = null;
    }
  }

  /* older browsers, and a page opened from a file, have no clipboard object:
     select the address in a hidden field and let the browser copy it */
  function legacyCopy(url) {
    var field = document.createElement("textarea");
    field.value = url;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  function copyLink(button, live) {
    var url = pageUrl();
    function done(ok) {
      if (!live) {
        return;
      }
      live.textContent = ok ? t("ShareCopied", "Link copied") : "";
      window.setTimeout(function () {
        live.textContent = "";
      }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () { done(true); },
        function () { done(legacyCopy(url)); }
      );
      return;
    }
    done(legacyCopy(url));
  }

  function build(bar) {
    if (bar.getAttribute("data-share-ready") === "1") {
      return;
    }
    bar.setAttribute("data-share-ready", "1");
    bar.innerHTML = "";
    bar.hidden = false;

    var inner = document.createElement("div");
    inner.className = "share-bar__inner";

    var label = document.createElement("p");
    label.className = "share-bar__label";
    label.setAttribute("data-translate", "ShareTitle");
    label.textContent = t("ShareTitle", "Share this page");
    inner.appendChild(label);

    var live = document.createElement("p");
    live.className = "share-bar__live";
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");

    function addButton(kind, className, key, text, onClick) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "share-bar__btn " + className;
      button.innerHTML = ICONS[kind];
      var span = document.createElement("span");
      span.setAttribute("data-translate", key);
      span.textContent = text;
      button.appendChild(span);
      button.addEventListener("click", onClick);
      inner.appendChild(button);
      return button;
    }

    addButton("whatsapp", "share-bar__btn--whatsapp", "ShareWhatsApp", t("ShareWhatsApp", "WhatsApp"), function () {
      openShare("https://wa.me/?text=" + encodeURIComponent(shareText()));
    });

    addButton("facebook", "share-bar__btn--facebook", "ShareFacebook", t("ShareFacebook", "Facebook"), function () {
      openShare("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl()));
    });

    var copy = addButton("copy", "share-bar__btn--copy", "ShareCopy", t("ShareCopy", "Copy link"), function () {
      copyLink(copy, live);
    });
    copy.setAttribute("aria-describedby", "shareLive");

    live.id = "shareLive";
    inner.appendChild(live);
    bar.appendChild(inner);
  }

  bars.forEach(build);

  /* the labels carry data-translate, so the site's own language pass rewrites
     them; this only clears a "link copied" note left over in the old language */
  document.addEventListener("rahlat:lang", function () {
    bars.forEach(function (bar) {
      var live = bar.querySelector(".share-bar__live");
      if (live) {
        live.textContent = "";
      }
    });
  });
})();
