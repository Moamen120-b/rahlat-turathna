/* Site details page: reads ?slug=<slug>, then fills the page from JS/sites.js.
   Re-renders when the navbar language switch changes the page language. */

(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  function currentLang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key) {
    if (typeof translate !== "undefined" && translate[currentLang()] && translate[currentLang()][key]) {
      return translate[currentLang()][key];
    }
    return key;
  }

  var sites = Array.isArray(window.SITES) ? window.SITES : [];
  var slug = readSlug();
  var site = null;
  for (var i = 0; i < sites.length; i += 1) {
    if (sites[i].slug === slug) {
      site = sites[i];
      break;
    }
  }

  var els = {
    main: document.getElementById("sitePage"),
    heroImg: document.getElementById("siteHeroImg"),
    crumb: document.getElementById("crumbName"),
    title: document.getElementById("siteTitle"),
    lead: document.getElementById("siteLead"),
    history: document.getElementById("siteHistory"),
    galleryCard: document.getElementById("galleryCard"),
    gallery: document.getElementById("siteGallery"),
    info: document.getElementById("siteInfo"),
    location: document.getElementById("siteLocation"),
    hours: document.getElementById("siteHours"),
    mapLink: document.getElementById("siteMapLink"),
    map: document.getElementById("siteMap"),
    mapCard: document.getElementById("mapCard"),
    mapDirections: document.getElementById("siteMapDirections"),
    mapOpen: document.getElementById("siteMapOpen"),
    rating: document.getElementById("siteRating"),
    reviews: document.getElementById("siteReviews"),
    book: document.getElementById("siteBook"),
    fav: document.getElementById("siteFav"),
    favLabel: document.getElementById("siteFavLabel"),
    galleryImage: document.getElementById("galleryImage"),
    galleryPrev: document.getElementById("galleryPrev"),
    galleryNext: document.getElementById("galleryNext"),
    galleryCounter: document.getElementById("galleryCounter"),
    galleryCaption: document.getElementById("galleryCaption"),
    galleryThumbs: document.getElementById("galleryThumbs"),
    galleryOpen: document.getElementById("galleryOpen"),
    missing: document.getElementById("siteMissing")
  };

  function formatDay(iso) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) {
      return "";
    }
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    try {
      return date.toLocaleDateString(currentLang() === "ar" ? "ar-EG" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (error) {
      return iso;
    }
  }

  /* the seasonal hours come from the ticket office page saved in JS/sites.js,
     so they carry their own source link and the day they were checked */
  function renderHours(lang) {
    var hours = site.hours;
    if (!hours || !hours.seasons || !hours.seasons.length) {
      els.hours.textContent = t("HoursNotPublished");
      return;
    }
    var html = "";
    if (hours.daily) {
      html += '<p class="hours-daily">' + escapeHtml(t("HoursEveryDay")) + "</p>";
    }
    html += '<ul class="hours-list">';
    hours.seasons.forEach(function (row) {
      var label = row.label ? row.label[lang] || row.label.en : "";
      /* a row with no times is a day the site is shut, like the library's Friday */
      var times = row.closed
        ? '<span class="hours-time">' + escapeHtml(t("HoursClosed")) + "</span>"
        : '<span class="hours-time">' +
            escapeHtml(t("HoursOpens")) + " <bdi>" + escapeHtml(row.opens) + "</bdi>" +
            ' <span class="hours-sep" aria-hidden="true">&middot;</span> ' +
            escapeHtml(t("HoursLastEntry")) + " <bdi>" + escapeHtml(row.lastEntry) + "</bdi>" +
          "</span>";
      html += "<li>" +
        '<span class="hours-season">' + escapeHtml(label) + "</span>" +
        times + "</li>";
    });
    html += "</ul>";
    html += '<p class="hours-source">' + escapeHtml(t("HoursSource")) + ": " +
      '<a href="' + escapeHtml(hours.source) + '" target="_blank" rel="noopener">' +
      escapeHtml(hours.sourceName ? hours.sourceName[lang] || hours.sourceName.en : hours.source) + "</a>" +
      " &middot; " + escapeHtml(t("HoursChecked") + " " + formatDay(hours.checked)) + "</p>";
    els.hours.innerHTML = html;
  }

  /* the map, from the coordinates in JS/sites.js: OpenStreetMap tiles, so
     there is no key to pay for and no account to keep. The button under it
     opens the route in the visitor's own maps app. */
  function renderMap(lang) {
    var coords = site.coords || null;
    var canMap = Boolean(coords) && Boolean(window.RahlatMap) &&
      window.RahlatMap.usable(coords.lat, coords.lng);

    if (els.mapCard) {
      els.mapCard.hidden = !canMap;
    }
    if (els.mapOpen) {
      els.mapOpen.href = "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(site.mapQuery || site.name[lang]);
      els.mapOpen.setAttribute("aria-label", t("MapOpenLarge") + ": " + site.name[lang]);
    }
    if (!canMap) {
      return;
    }

    if (els.mapDirections) {
      els.mapDirections.href = window.RahlatMap.directions(coords.lat, coords.lng);
      els.mapDirections.setAttribute("aria-label", t("GetDirections") + ": " + site.name[lang]);
    }

    window.RahlatMap.show(els.map, {
      lat: coords.lat,
      lng: coords.lng,
      label: site.name[lang],
      zoom: 16
    });
  }

  /* ---------- the reviews of this site ---------- */

  var reviewsMounted = false;

  function paintRating() {
    if (!els.rating || !window.RahlatReviews || !site) {
      return;
    }
    els.rating.textContent = window.RahlatReviews.ratingLine("site", site.slug) || t("ReviewNone");
    els.rating.hidden = false;
  }

  function mountReviews() {
    if (reviewsMounted || !els.reviews || !window.RahlatReviews || !site) {
      return;
    }
    reviewsMounted = true;
    window.RahlatReviews.mount({ host: els.reviews, kind: "site", site_slug: site.slug });
  }

  /* ---------- the gallery ----------
     one large photo, its credit, and a row of thumbnails. A site with a single
     photo shows just that photo: no arrows, no counter, no thumbnails. */

  var galleryIndex = 0;

  function galleryPhotos() {
    if (site.photos && site.photos.length) {
      return site.photos;
    }
    return [{ src: site.image, alt: site.name }];
  }

  function photoAlt(photo, lang) {
    return photo.alt ? photo.alt[lang] || photo.alt.en : site.name[lang];
  }

  function photoCredit(photo) {
    if (!photo.credit) {
      return "";
    }
    return escapeHtml(t("PhotoCredit")) + ": " +
      '<a href="' + escapeHtml(photo.credit.url) + '" target="_blank" rel="noopener">' +
      escapeHtml(photo.credit.author) + "</a> &middot; " + escapeHtml(photo.credit.license);
  }

  function renderGalleryStage(lang) {
    var photos = galleryPhotos();
    if (galleryIndex < 0 || galleryIndex >= photos.length) {
      galleryIndex = 0;
    }
    var photo = photos[galleryIndex];
    var multiple = photos.length > 1;

    els.galleryImage.src = photo.src;
    els.galleryImage.alt = photoAlt(photo, lang);
    if (window.RahlatImages) {
      window.RahlatImages.apply(els.gallery);
    }

    if (els.galleryCaption) {
      var credit = photoCredit(photo);
      if (credit) {
        els.galleryCaption.innerHTML = credit;
        els.galleryCaption.hidden = false;
      } else {
        els.galleryCaption.textContent = "";
        els.galleryCaption.hidden = true;
      }
    }

    if (els.galleryPrev) {
      els.galleryPrev.hidden = !multiple;
    }
    if (els.galleryNext) {
      els.galleryNext.hidden = !multiple;
    }
    if (els.galleryCounter) {
      els.galleryCounter.hidden = !multiple;
      els.galleryCounter.textContent = (galleryIndex + 1) + " / " + photos.length;
    }
    if (els.galleryThumbs) {
      els.galleryThumbs.hidden = !multiple;
      els.galleryThumbs.querySelectorAll("[data-gallery-index]").forEach(function (button) {
        button.setAttribute("aria-current",
          Number(button.getAttribute("data-gallery-index")) === galleryIndex ? "true" : "false");
      });
    }
  }

  function buildThumbs(lang) {
    if (!els.galleryThumbs) {
      return;
    }
    var photos = galleryPhotos();
    if (photos.length < 2) {
      els.galleryThumbs.innerHTML = "";
      return;
    }
    var html = "";
    photos.forEach(function (photo, index) {
      html += '<button type="button" class="gallery-thumb" data-gallery-index="' + index + '"' +
        ' aria-label="' + escapeHtml(t("GalleryPhoto").replace("{n}", String(index + 1))) + '">' +
        '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy">' +
        "</button>";
    });
    els.galleryThumbs.innerHTML = html;
  }

  function renderGallery(lang) {
    if (!els.galleryImage) {
      return;
    }
    buildThumbs(lang);
    renderGalleryStage(lang);
    /* one photo still gets its card: the page looks finished either way */
    els.galleryCard.hidden = galleryPhotos().length === 0;
  }

  function goToPhoto(index) {
    var photos = galleryPhotos();
    if (photos.length < 2) {
      return;
    }
    galleryIndex = ((index % photos.length) + photos.length) % photos.length;
    renderGalleryStage(currentLang());
  }

  if (els.galleryPrev) {
    els.galleryPrev.addEventListener("click", function () {
      goToPhoto(galleryIndex - 1);
    });
  }
  if (els.galleryNext) {
    els.galleryNext.addEventListener("click", function () {
      goToPhoto(galleryIndex + 1);
    });
  }
  if (els.galleryThumbs) {
    els.galleryThumbs.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-gallery-index]") : null;
      if (button) {
        goToPhoto(Number(button.getAttribute("data-gallery-index")));
      }
    });
  }
  /* the arrow keys step through the photos; in Arabic the row runs the other
     way, so the keys follow what the arrows show */
  var galleryEl = document.getElementById("siteGallery");
  if (galleryEl) {
    galleryEl.addEventListener("keydown", function (event) {
      if (galleryPhotos().length < 2) {
        return;
      }
      var rtl = currentLang() === "ar";
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPhoto(galleryIndex + (rtl ? 1 : -1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToPhoto(galleryIndex + (rtl ? -1 : 1));
      }
    });
  }


  /* ---------- the lightbox ----------
     the stage photo is the way in. The arrow keys and the round buttons step
     through the same list the gallery uses, Escape closes, a tap outside the
     photo closes, and a site with one photo gets no arrows at all. */

  var lightbox = {
    root: document.getElementById("photoLightbox"),
    image: document.getElementById("lightboxImage"),
    count: document.getElementById("lightboxCount"),
    credit: document.getElementById("lightboxCredit"),
    close: document.getElementById("lightboxClose"),
    prev: document.getElementById("lightboxPrev"),
    next: document.getElementById("lightboxNext")
  };
  var lightboxReturnFocus = null;

  function lightboxIsOpen() {
    return !!(lightbox.root && !lightbox.root.hidden);
  }

  function renderLightbox(lang) {
    if (!lightbox.root) {
      return;
    }
    var photos = galleryPhotos();
    if (!photos.length) {
      return;
    }
    var photo = photos[galleryIndex];
    var multiple = photos.length > 1;
    if (lightbox.image) {
      lightbox.image.src = photo.src;
      lightbox.image.alt = photoAlt(photo, lang);
      if (window.RahlatImages) {
        window.RahlatImages.apply(lightbox.root);
      }
    }
    if (lightbox.count) {
      lightbox.count.hidden = !multiple;
      lightbox.count.textContent = (galleryIndex + 1) + " / " + photos.length;
    }
    if (lightbox.credit) {
      var credit = photo.credit
        ? t("PhotoCredit") + ": " + photo.credit.author + " · " + photo.credit.license
        : "";
      lightbox.credit.textContent = credit;
      lightbox.credit.hidden = !credit;
    }
    if (lightbox.prev) {
      lightbox.prev.hidden = !multiple;
    }
    if (lightbox.next) {
      lightbox.next.hidden = !multiple;
    }
  }

  function openLightbox(index) {
    if (!lightbox.root) {
      return;
    }
    var photos = galleryPhotos();
    if (!photos.length) {
      return;
    }
    galleryIndex = Math.max(0, Math.min(index, photos.length - 1));
    lightboxReturnFocus = document.activeElement;
    renderLightbox(currentLang());
    lightbox.root.hidden = false;
    document.body.classList.add("lightbox-open");
    document.addEventListener("keydown", onLightboxKey);
    if (lightbox.close) {
      lightbox.close.focus();
    }
    syncBookBar();
  }

  function closeLightbox() {
    if (!lightboxIsOpen()) {
      return;
    }
    lightbox.root.hidden = true;
    document.body.classList.remove("lightbox-open");
    document.removeEventListener("keydown", onLightboxKey);
    var back = lightboxReturnFocus;
    lightboxReturnFocus = null;
    if (back && typeof back.focus === "function" && document.contains(back)) {
      back.focus();
    } else if (els.galleryOpen) {
      els.galleryOpen.focus();
    }
    syncBookBar();
  }

  function stepLightbox(delta) {
    var photos = galleryPhotos();
    if (photos.length < 2) {
      return;
    }
    galleryIndex = ((galleryIndex + delta) % photos.length + photos.length) % photos.length;
    renderGalleryStage(currentLang());
    renderLightbox(currentLang());
  }

  function lightboxFocusables() {
    return [lightbox.close, lightbox.prev, lightbox.next].filter(function (button) {
      return button && !button.hidden;
    });
  }

  function onLightboxKey(event) {
    if (!lightboxIsOpen()) {
      return;
    }
    var rtl = currentLang() === "ar";
    if (event.key === "Escape" || event.key === "Esc") {
      event.preventDefault();
      closeLightbox();
      return;
    }
    if (event.key === "ArrowLeft" && galleryPhotos().length > 1) {
      event.preventDefault();
      stepLightbox(rtl ? 1 : -1);
      return;
    }
    if (event.key === "ArrowRight" && galleryPhotos().length > 1) {
      event.preventDefault();
      stepLightbox(rtl ? -1 : 1);
      return;
    }
    if (event.key === "Tab") {
      var items = lightboxFocusables();
      if (items.length < 2) {
        return;
      }
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  if (els.galleryOpen) {
    els.galleryOpen.addEventListener("click", function () {
      openLightbox(galleryIndex);
    });
  }
  if (lightbox.close) {
    lightbox.close.addEventListener("click", closeLightbox);
  }
  if (lightbox.prev) {
    lightbox.prev.addEventListener("click", function () {
      stepLightbox(-1);
    });
  }
  if (lightbox.next) {
    lightbox.next.addEventListener("click", function () {
      stepLightbox(1);
    });
  }
  if (lightbox.root) {
    /* a tap on the dimmed page or on the photo closes it; the controls and the
       caption keep their own clicks */
    lightbox.root.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) {
        return;
      }
      if (target.closest(".lightbox__btn") || target.closest(".lightbox__caption")) {
        return;
      }
      closeLightbox();
    });
    /* a swipe steps through the photos on a phone */
    var touchStartX = null;
    lightbox.root.addEventListener("touchstart", function (event) {
      touchStartX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    lightbox.root.addEventListener("touchend", function (event) {
      if (touchStartX === null) {
        return;
      }
      var touch = event.changedTouches[0];
      var dx = touch.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) < 45) {
        return;
      }
      var rtl = currentLang() === "ar";
      stepLightbox(dx < 0 ? (rtl ? -1 : 1) : (rtl ? 1 : -1));
    });
  }

  /* ---------- the sticky book bar on a small screen ----------
     it appears while the page's own Book now button is out of view, steps
     aside as the footer comes up so no footer text is covered, and stays out
     of the way while the lightbox is open. */

  var bookBar = {
    root: document.getElementById("siteBookBar"),
    name: document.getElementById("siteBookBarName"),
    hint: document.getElementById("siteBookBarHint"),
    link: document.getElementById("siteBookBarLink")
  };
  var bookBarQueued = false;
  var narrowQuery = window.matchMedia ? window.matchMedia("(max-width: 991.98px)") : null;

  function isNarrow() {
    if (narrowQuery) {
      return narrowQuery.matches;
    }
    return window.innerWidth <= 991;
  }

  function bookBarShouldShow() {
    if (!bookBar.root || !site || !els.book || lightboxIsOpen()) {
      return false;
    }
    if (!isNarrow()) {
      return false;
    }
    var height = window.innerHeight || document.documentElement.clientHeight;
    var bookRect = els.book.getBoundingClientRect();
    if (bookRect.top < height && bookRect.bottom > 0) {
      return false;
    }
    var footer = document.querySelector(".footer");
    if (footer) {
      if (footer.getBoundingClientRect().top < height - 4) {
        return false;
      }
    }
    return true;
  }

  function syncBookBar() {
    if (!bookBar.root) {
      return;
    }
    var show = bookBarShouldShow();
    if (show === !bookBar.root.hidden) {
      return;
    }
    bookBar.root.hidden = !show;
    /* the back-to-top button steps up over the bar rather than under it */
    document.body.classList.toggle("has-bookbar", show);
  }

  function queueBookBar() {
    if (bookBarQueued) {
      return;
    }
    bookBarQueued = true;
    window.requestAnimationFrame(function () {
      bookBarQueued = false;
      syncBookBar();
    });
  }

  if (bookBar.root) {
    window.addEventListener("scroll", queueBookBar, { passive: true });
    window.addEventListener("resize", queueBookBar);
    if (narrowQuery) {
      if (narrowQuery.addEventListener) {
        narrowQuery.addEventListener("change", queueBookBar);
      } else if (narrowQuery.addListener) {
        narrowQuery.addListener(queueBookBar);
      }
    }
  }

  /* ---------- save this site ---------- */

  function syncFavButton() {
    if (!els.fav || !site) {
      return;
    }
    var saved = window.RahlatFavorites ? window.RahlatFavorites.has(site.slug) : false;
    els.fav.setAttribute("data-fav-slug", site.slug);
    els.fav.setAttribute("aria-pressed", saved ? "true" : "false");
    els.fav.classList.toggle("is-saved", saved);
    if (els.favLabel) {
      els.favLabel.textContent = t(saved ? "RemoveFromFavorites" : "SaveToFavorites");
    }
  }

  document.addEventListener("rahlat:favorites", syncFavButton);

  /* ---------- the page head follows the site and the language ---------- */

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) {
      node.setAttribute("content", value);
    }
  }

  function updateMeta(lang) {
    var name = site.name[lang];
    var summary = site.summary[lang];
    setMeta('meta[name="description"]', summary);
    setMeta('meta[property="og:title"]', name + " | Rahlat Turathna");
    setMeta('meta[property="og:description"]', summary);
    setMeta('meta[property="og:image"]', site.image);
    setMeta('meta[name="twitter:title"]', name + " | Rahlat Turathna");
    setMeta('meta[name="twitter:description"]', summary);
    setMeta('meta[name="twitter:image"]', site.image);
    setMeta('meta[property="og:locale"]', lang === "ar" ? "ar_EG" : "en_US");
  }

  /* ---------- the history timeline ----------
     the paragraph above it is the story; this is the same story in dates,
     read from the timeline list in JS/sites.js. A site with fewer than two
     milestones keeps the paragraph on its own. */

  function timelineHtml(lang) {
    var items = Array.isArray(site.timeline) ? site.timeline : [];
    if (items.length < 2) {
      return "";
    }
    var html = '<h3 class="timeline-heading">' + escapeHtml(t("TimelineTitle")) + "</h3>" +
      '<ol class="site-timeline">';
    items.forEach(function (item) {
      var year = item.year ? item.year[lang] || item.year.en : "";
      var title = item.title ? item.title[lang] || item.title.en : "";
      var text = item.text ? item.text[lang] || item.text.en : "";
      html += '<li class="timeline-item">' +
        '<span class="timeline-dot" aria-hidden="true"></span>' +
        '<span class="timeline-year">' + escapeHtml(year) + "</span>" +
        (title ? '<h4 class="timeline-title">' + escapeHtml(title) + "</h4>" : "") +
        (text ? '<p class="timeline-text">' + escapeHtml(text) + "</p>" : "") +
        "</li>";
    });
    return html + "</ol>";
  }

  function render() {
    if (!site) {
      if (els.missing) {
        els.missing.hidden = false;
      }
      if (els.main) {
        els.main.querySelector(".site-hero").hidden = true;
        els.main.querySelector(".py-5").hidden = true;
      }
      document.title = t("SiteNotFound") + " | Rahlat Turathna";
      return;
    }

    var lang = currentLang();

    document.title = site.name[lang] + " | Rahlat Turathna";

    els.heroImg.src = site.image;
    els.heroImg.alt = site.name[lang];
    els.crumb.textContent = site.name[lang];
    els.title.textContent = site.name[lang];
    els.lead.textContent = site.summary[lang];
    els.history.innerHTML = "<p>" + escapeHtml(site.history[lang]) + "</p>" + timelineHtml(lang);
    if (typeof revealTargets === "function") {
      revealTargets(els.history);
    }

    els.location.textContent = site.location[lang];
    renderHours(lang);
    renderMap(lang);
    paintRating();
    mountReviews();

    els.mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.mapQuery);
    els.mapLink.setAttribute("aria-label", t("OpenInMaps") + ": " + site.name[lang]);
    els.book.href = "booking.html?site=" + encodeURIComponent(site.slug);

    renderGallery(lang);
    if (lightboxIsOpen()) {
      renderLightbox(lang);
    }
    if (bookBar.root) {
      if (bookBar.name) {
        bookBar.name.textContent = site.name[lang];
      }
      if (bookBar.hint) {
        bookBar.hint.textContent =
          (typeof typeLabel === "function" ? typeLabel(site) : "") +
          " · " +
          (typeof governorateLabel === "function" ? governorateLabel(site) : "");
      }
      if (bookBar.link) {
        bookBar.link.href = "booking.html?site=" + encodeURIComponent(site.slug);
      }
      syncBookBar();
    }
    syncFavButton();
    updateMeta(lang);
    if (window.RahlatImages) {
      window.RahlatImages.apply(document);
    }
  }

  document.addEventListener("rahlat:lang", render);
  document.addEventListener("rahlat:reviews-summary", paintRating);

  /* the owner's own photo, when there is one, is worth waiting a moment for:
     the page is then painted once, with the right picture in the hero and the
     gallery, instead of swapping it a second later */
  var photosReady = window.RahlatPhotos && window.RahlatPhotos.ready;
  if (photosReady && typeof photosReady.then === "function") {
    photosReady.then(render);
  } else {
    render();
  }

  /* a photo that arrives after the page was painted swaps itself in */
  document.addEventListener("rahlat:sitephotos", render);
})();
