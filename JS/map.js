/* A small map for one place, on OpenStreetMap tiles: no account, no key, no
   bill. The map library itself is served from this site (JS/leaflet.js and
   CSS/leaflet/leaflet.css, Leaflet 1.9.4, BSD-2-Clause), so the only thing
   that comes from the network is the map tiles.

   Two things every page uses:
     RahlatMap.show(host, { lat, lng, label, zoom })  draws the map
     RahlatMap.directions(lat, lng)                   the route, in the
                                                      visitor's own maps app */

(function () {
  "use strict";

  var LEAFLET_JS = "JS/leaflet.js";
  var LEAFLET_CSS = "CSS/leaflet/leaflet.css";
  var TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  var ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';

  var loading = null;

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

  function addCss() {
    if (document.querySelector("link[data-leaflet]")) {
      return;
    }
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = LEAFLET_CSS;
    link.setAttribute("data-leaflet", "1");
    document.head.appendChild(link);
  }

  function loadLeaflet() {
    if (window.L && typeof window.L.map === "function") {
      return Promise.resolve(window.L);
    }
    if (loading) {
      return loading;
    }
    addCss();
    loading = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = LEAFLET_JS;
      script.async = true;
      script.onload = function () {
        if (window.L && typeof window.L.map === "function") {
          resolve(window.L);
        } else {
          reject(new Error("the map library did not load"));
        }
      };
      script.onerror = function () {
        reject(new Error("the map library did not load"));
      };
      document.head.appendChild(script);
    });
    return loading;
  }

  function usable(lat, lng) {
    var a = Number(lat);
    var b = Number(lng);
    return isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 &&
      !(a === 0 && b === 0);
  }

  /* the route to the place, opened in whatever maps app the visitor has: on a
     phone the Google Maps link opens the app, on a computer it opens the site */
  function directions(lat, lng) {
    if (!usable(lat, lng)) {
      return "";
    }
    return "https://www.google.com/maps/dir/?api=1&destination=" +
      Number(lat).toFixed(6) + "," + Number(lng).toFixed(6);
  }

  /* the same place on a bigger map, for someone who wants to look around */
  function placeUrl(lat, lng, name) {
    if (!usable(lat, lng)) {
      return "";
    }
    var point = Number(lat).toFixed(6) + "," + Number(lng).toFixed(6);
    return "https://www.google.com/maps/search/?api=1&query=" + point +
      (name ? "&query_place_id=" : "");
  }

  function showFailed(host) {
    host.classList.add("place-map--failed");
    host.innerHTML = '<p class="place-map__note">' + escapeHtml(t("MapUnavailable")) + "</p>";
  }

  function show(host, options) {
    if (!host) {
      return;
    }
    var opts = options || {};
    if (!usable(opts.lat, opts.lng)) {
      showFailed(host);
      return;
    }

    host.classList.add("place-map");
    loadLeaflet().then(function (L) {
      if (host._rahlatMap) {
        host._rahlatMap.remove();
        host._rahlatMap = null;
      }
      host.innerHTML = "";
      var map = L.map(host, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true
      }).setView([Number(opts.lat), Number(opts.lng)], opts.zoom || 16);

      L.tileLayer(TILES, {
        maxZoom: 19,
        attribution: ATTRIBUTION
      }).addTo(map);

      var marker = L.marker([Number(opts.lat), Number(opts.lng)], {
        title: opts.label || "",
        alt: opts.label || ""
      }).addTo(map);

      if (opts.label) {
        marker.bindPopup(escapeHtml(opts.label));
        marker.openPopup();
      }

      host._rahlatMap = map;
      host.removeAttribute("aria-busy");
      /* the box is laid out after the tiles start, so the map is told once
         more how big it is; without this the first paint can be a grey band */
      window.setTimeout(function () {
        map.invalidateSize();
      }, 250);
    }).catch(function () {
      showFailed(host);
    });
  }

  window.RahlatMap = {
    show: show,
    directions: directions,
    placeUrl: placeUrl,
    usable: usable
  };
})();
