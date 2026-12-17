/* The printable QR cards.

   One card for each of the twelve sites in JS/sites.js. The code on the card
   carries the address of that site's page, and it is drawn in the browser by
   JS/qrcode-generator.js: no service to call, no key to keep, and the cards
   work with the page opened straight from disk.

   The address is taken from wherever the page is served from, so the codes
   follow the site: move it to its own domain, print the cards again, and the
   new codes carry the new address. */

(function () {
  "use strict";

  /* only used when the page is opened from disk, where there is no address to
     take the link from */
  var LIVE_BASE = "https://moamen120-b.github.io/rahlat-turathna/";

  var grid = document.getElementById("qrGrid");
  var countEl = document.getElementById("qrCount");
  var photoToggle = document.getElementById("qrPhotos");
  var printAll = document.getElementById("qrPrintAll");

  if (!grid) {
    return;
  }

  function t(key) {
    return typeof window.t === "function" ? window.t(key) : key;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function base() {
    if (/^https?:$/.test(window.location.protocol)) {
      return window.location.origin + window.location.pathname.replace(/[^/]*$/, "");
    }
    return LIVE_BASE;
  }

  function siteUrl(slug) {
    return base() + "site.html?slug=" + encodeURIComponent(slug);
  }

  /* the code itself: 0 asks the library for the smallest size that holds the
     address, and Q keeps a fifth of it readable if the print is a little worn */
  function codeSvg(url) {
    var code = qrcode(0, "Q");
    code.addData(url);
    code.make();
    return code.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
  }

  function card(site) {
    var url = siteUrl(site.slug);
    var name = site.name || {};
    var el = document.createElement("article");

    el.className = "qr-card";
    el.setAttribute("data-slug", site.slug);
    el.innerHTML =
      '<div class="qr-card__photo"><img src="' + esc(site.image) + '" alt="" loading="lazy"></div>' +
      '<div class="qr-card__body">' +
        '<h2 class="qr-card__name" lang="ar" dir="rtl">' + esc(name.ar) + '</h2>' +
        '<p class="qr-card__name-en" lang="en">' + esc(name.en) + '</p>' +
        '<div class="qr-card__code" role="img" aria-label="' + esc(url) + '">' + codeSvg(url) + '</div>' +
        '<p class="qr-card__scan" lang="ar" dir="rtl">امسح الكود واقرأ حكاية المكان</p>' +
        '<p class="qr-card__scan-en" lang="en">Scan the code and read the story of the place</p>' +
        '<p class="qr-card__url">' + esc(base().replace(/^https?:\/\//, "")) + '</p>' +
      '</div>' +
      '<div class="qr-card__foot">' +
        '<img src="img/Logo-2.png" alt="" width="18" height="18">' +
        '<span lang="ar" dir="rtl">رحلات تراثنا</span>' +
        '<span lang="en">Rahlat Turathna</span>' +
        '<button type="button" class="qr-card__print" data-print-card>' + esc(t("QrPrintOne")) + '</button>' +
      '</div>';

    return el;
  }

  function render() {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];

    grid.textContent = "";
    sites.forEach(function (site) {
      grid.appendChild(card(site));
    });

    if (countEl) {
      countEl.textContent = t("QrCount").replace("{count}", String(sites.length));
    }
  }

  if (typeof qrcode !== "function") {
    grid.innerHTML = '<p class="notice notice--warn">' +
      'The code library did not load, so the cards cannot be drawn. ' +
      'الكروت محتاجة ملف JS/qrcode-generator.js.</p>';
    return;
  }

  render();

  /* the owner's own photos (JS/photos.js) arrive after the first paint, and
     the language switch renames the button on every card */
  document.addEventListener("rahlat:sitephotos", render);
  document.addEventListener("rahlat:lang", render);

  if (printAll) {
    printAll.addEventListener("click", function () {
      window.print();
    });
  }

  if (photoToggle) {
    photoToggle.addEventListener("change", function () {
      grid.classList.toggle("no-photos", !photoToggle.checked);
    });
  }

  /* one card on its own sheet: the class goes on while the print dialog is
     open and comes off again when it closes */
  grid.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-print-card]") : null;
    var single;

    if (!button) {
      return;
    }
    single = button.closest(".qr-card");
    if (!single) {
      return;
    }

    function clear() {
      document.body.classList.remove("printing-one");
      single.classList.remove("is-print-target");
      window.removeEventListener("afterprint", clear);
    }

    document.body.classList.add("printing-one");
    single.classList.add("is-print-target");
    window.addEventListener("afterprint", clear);
    window.print();
    /* a browser that never sends afterprint must not leave the page in the
       single-card state */
    window.setTimeout(clear, 60000);
  });
})();
