/* The owner's own photos.

   The twelve heritage sites carry a photo each in JS/sites.js. When the owner
   uploads a picture of his own from the dashboard it is kept in the database
   (public.site_photos) and the file itself in the "photos" storage bucket, so
   this file does two jobs:

     1. On a public page it asks the database which sites have his photo, puts
        it in front of the built-in one in JS/sites.js, and says so with a
        "rahlat:sitephotos" event so the cards and the site page paint again.

     2. It shrinks a photo in the browser before it is uploaded. A picture
        straight from a phone camera is five or six megabytes; after this it is
        a few hundred kilobytes, which keeps the free storage roomy and the
        pages quick.

   Nothing here writes anything by itself: the upload runs through
   window.RahlatBackend.photos, and the rules in supabase-schema.sql decide who
   may upload. */

(function () {
  "use strict";

  var cfg = window.RAHLAT_CONFIG || {};
  var base = String(cfg.SUPABASE_URL || "").replace(/\/+$/, "");
  var anonKey = String(cfg.SUPABASE_ANON_KEY || "");
  var configured = Boolean(base) && /^https?:\/\//.test(base) &&
    anonKey.length > 30 && anonKey.indexOf("PASTE_") === -1;

  /* slug -> { slug, url, path, updated_at } */
  var rows = {};
  var settled = false;
  var announce = null;

  var ready = new Promise(function (resolve) {
    announce = resolve;
  });

  function finish() {
    if (settled) {
      return;
    }
    settled = true;
    announce(api);
  }

  /* a page must not wait long for this: the built-in photos are already there,
     so the answer is only worth a moment */
  if (configured) {
    window.setTimeout(finish, 1500);
  } else {
    window.setTimeout(finish, 0);
  }

  function load() {
    if (!configured || typeof window.fetch !== "function") {
      finish();
      return;
    }
    window.fetch(base + "/rest/v1/site_photos?select=site_slug,photo_url,photo_path,updated_at", {
      headers: {
        apikey: anonKey,
        Authorization: "Bearer " + anonKey,
        Accept: "application/json"
      }
    }).then(function (response) {
      if (!response.ok) {
        return [];
      }
      return response.json();
    }).then(function (list) {
      if (Array.isArray(list)) {
        list.forEach(function (row) {
          if (row && row.site_slug && row.photo_url) {
            rows[row.site_slug] = {
              slug: row.site_slug,
              url: row.photo_url,
              path: row.photo_path || "",
              updated_at: row.updated_at || ""
            };
          }
        });
        apply();
      }
      finish();
    }).catch(function () {
      finish();
    });
  }

  /* the uploaded photo becomes the site's photo: the card, the hero, the first
     picture in the gallery and the share preview all read site.image, so one
     swap reaches all of them */
  function apply() {
    var sites = Array.isArray(window.SITES) ? window.SITES : [];
    var changed = false;

    sites.forEach(function (site) {
      var row = rows[site.slug];
      if (!row || site.photoUrl === row.url) {
        return;
      }
      if (!site.builtinImage) {
        site.builtinImage = site.image;
        site.builtinPhotos = Array.isArray(site.photos) ? site.photos.slice() : [];
      }
      site.photoUrl = row.url;
      site.image = row.url;
      site.photos = [{ src: row.url, alt: site.name || { en: "", ar: "" } }].concat(
        site.builtinPhotos.filter(function (photo) {
          return photo.src !== row.url;
        })
      );
      changed = true;
    });

    if (changed || Object.keys(rows).length) {
      document.dispatchEvent(new CustomEvent("rahlat:sitephotos", { detail: rows }));
    }
  }

  /* ---------- shrinking a photo before it goes up ---------- */

  function loadBitmap(file) {
    if (typeof window.createImageBitmap === "function") {
      return window.createImageBitmap(file, { imageOrientation: "from-image" })
        .catch(function () {
          return window.createImageBitmap(file);
        });
    }
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var image = new Image();
      image.onload = function () {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("unreadable image"));
      };
      image.src = url;
    });
  }

  /* at most 1600px on the long side, as a JPEG. A phone photo of 4000px and
     6 MB comes out around 300-500 KB and still looks sharp on a phone or a
     laptop screen. */
  function resize(file, options) {
    var opts = options || {};
    var maxSide = opts.maxSide || 1600;
    var quality = opts.quality || 0.82;

    return loadBitmap(file).then(function (bitmap) {
      var width = bitmap.width || bitmap.naturalWidth;
      var height = bitmap.height || bitmap.naturalHeight;
      if (!width || !height) {
        throw new Error("unreadable image");
      }
      var scale = Math.min(1, maxSide / width, maxSide / height);
      var targetW = Math.max(1, Math.round(width * scale));
      var targetH = Math.max(1, Math.round(height * scale));

      var canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      var context = canvas.getContext("2d");
      /* a PNG with transparency would turn black in a JPEG, so the canvas
         starts white */
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, targetW, targetH);
      context.drawImage(bitmap, 0, 0, targetW, targetH);
      if (bitmap.close) {
        bitmap.close();
      }

      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (!blob) {
            reject(new Error("could not shrink the photo"));
            return;
          }
          resolve({ blob: blob, width: targetW, height: targetH });
        }, "image/jpeg", quality);
      });
    });
  }

  /* a name that cannot collide with an older photo of the same thing */
  function fileName(kind, name) {
    var safe = String(name || "photo").toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "photo";
    return kind + "/" + safe + "-" + Date.now() + ".jpg";
  }

  function publicUrl(path) {
    if (!path) {
      return "";
    }
    if (/^https?:/i.test(path)) {
      return path;
    }
    return base + "/storage/v1/object/public/photos/" + String(path).replace(/^\/+/, "");
  }

  var api = {
    ready: ready,
    configured: configured,
    get: function (slug) {
      return rows[slug] || null;
    },
    all: function () {
      return rows;
    },
    resize: resize,
    fileName: fileName,
    publicUrl: publicUrl,
    apply: apply
  };

  window.RahlatPhotos = api;

  load();
})();
