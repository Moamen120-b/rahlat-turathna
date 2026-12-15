/* Favorites page: lists the sites saved in this browser, in the order they
   were saved (newest first), and keeps up when one is removed here or the
   page language changes. The heart buttons themselves live in main.js. */

(function () {
  "use strict";

  var grid = document.getElementById("favGrid");
  var empty = document.getElementById("favEmpty");
  var countText = document.getElementById("favCountText");

  if (!grid || typeof siteCardHtml !== "function") {
    return;
  }

  function lang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function t(key) {
    if (typeof translate !== "undefined" && translate[lang()] && translate[lang()][key]) {
      return translate[lang()][key];
    }
    return key;
  }

  function savedSites() {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    var saved = window.RahlatFavorites ? window.RahlatFavorites.list() : [];
    var found = [];
    /* newest first, and a slug that no longer exists is skipped quietly */
    saved.slice().reverse().forEach(function (slug) {
      for (var i = 0; i < sites.length; i += 1) {
        if (sites[i].slug === slug) {
          found.push(sites[i]);
          return;
        }
      }
    });
    return found;
  }

  function render() {
    var sites = savedSites();
    var html = "";
    sites.forEach(function (site) {
      html += siteCardHtml(site);
    });
    grid.innerHTML = html;
    if (window.RahlatImages) {
      window.RahlatImages.apply(grid);
    }

    if (empty) {
      empty.hidden = sites.length !== 0;
    }
    if (countText) {
      countText.textContent = sites.length
        ? t("FavoritesCount").replace("{count}", String(sites.length))
        : "";
    }
    document.title = t("FavoritesTitle") + " | Rahlat Turathna";
  }

  document.addEventListener("rahlat:favorites", render);
  document.addEventListener("rahlat:lang", render);

  render();
})();
