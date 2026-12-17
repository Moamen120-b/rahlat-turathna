/* Reviews: the average, the stars, the form and the list, on a heritage site
   page and on a tour page.

   The database decides what the world sees. A new review is written as
   'pending' and stays off the site until the owner approves it in the
   dashboard; a signed-in visitor can always read back his own review, so the
   page can tell him it is waiting.

   One read paints every card on a listing page: RahlatReviews.loadSummary()
   asks the database for the average of every site and every tour at once and
   announces it with a "rahlat:reviews-summary" event. */

(function () {
  "use strict";

  var backend = window.RahlatBackend || null;
  var MAX_COMMENT = 600;

  var summary = { sites: {}, tours: {} };
  var summaryPromise = null;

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

  function locale() {
    return lang() === "ar" ? "ar-EG" : "en-GB";
  }

  function formatNumber(value) {
    try {
      return Number(value).toLocaleString(locale());
    } catch (error) {
      return String(value);
    }
  }

  function formatAverage(value) {
    var number = Number(value) || 0;
    try {
      return number.toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    } catch (error) {
      return number.toFixed(1);
    }
  }

  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return "";
    }
    try {
      return date.toLocaleDateString(locale(), { year: "numeric", month: "long", day: "numeric" });
    } catch (error) {
      return String(iso).slice(0, 10);
    }
  }

  function stars(rating) {
    var filled = Math.round(Number(rating) || 0);
    var html = "";
    for (var i = 1; i <= 5; i += 1) {
      html += '<span class="review-star' + (i <= filled ? " is-on" : "") + '">\u2605</span>';
    }
    return '<span class="review-stars" dir="ltr" aria-hidden="true">' + html + "</span>";
  }

  function countText(count) {
    if (count === 1) {
      return t("ReviewOne");
    }
    return t("ReviewCount").replace("{count}", formatNumber(count));
  }

  function scoreText(entry) {
    if (!entry || !entry.count) {
      return t("ReviewNone");
    }
    return t("ReviewAverage")
      .replace("{rating}", formatAverage(entry.average))
      .replace("{count}", countText(entry.count));
  }

  function entryFor(kind, key) {
    if (!key) {
      return null;
    }
    return kind === "tour" ? summary.tours[key] || null : summary.sites[key] || null;
  }

  /* the short line the cards carry: "4.8 (6)", or nothing when nobody has
     reviewed the place yet */
  function ratingLine(kind, key) {
    var entry = entryFor(kind, key);
    if (!entry || !entry.count) {
      return "";
    }
    return "\u2605 " + formatAverage(entry.average) + " (" + formatNumber(entry.count) + ")";
  }

  function loadSummary() {
    if (!backend || !backend.configured) {
      return Promise.resolve(summary);
    }
    if (summaryPromise) {
      return summaryPromise;
    }
    summaryPromise = backend.reviews.summary().then(function (res) {
      if (res && res.ok) {
        var next = { sites: {}, tours: {} };
        (res.data || []).forEach(function (row) {
          var entry = { average: Number(row.average) || 0, count: Number(row.review_count) || 0 };
          if (row.site_slug) {
            next.sites[row.site_slug] = entry;
          }
          if (row.tour_id) {
            next.tours[row.tour_id] = entry;
          }
        });
        summary = next;
        document.dispatchEvent(new CustomEvent("rahlat:reviews-summary", { detail: summary }));
      }
      return summary;
    }).catch(function () {
      return summary;
    });
    return summaryPromise;
  }

  /* the average changed after a review was written or approved, so the next
     ask reads it again */
  function refreshSummary() {
    summaryPromise = null;
    return loadSummary();
  }

  function statusPill(status) {
    if (status === "approved") {
      return "";
    }
    var key = status === "hidden" ? "ReviewHidden" : "ReviewWaiting";
    return '<span class="review-pill review-pill--' + escapeHtml(status) + '">' + escapeHtml(t(key)) + "</span>";
  }

  function rowHtml(row, mine) {
    var comment = String(row.comment || "").trim();
    return '<article class="review-row' + (mine ? " review-row--mine" : "") + '">' +
      '<div class="review-row__head">' +
        '<span class="review-row__who">' + escapeHtml(row.author_name || t("ReviewVisitor")) + "</span>" +
        (mine ? '<span class="review-pill review-pill--mine">' + escapeHtml(t("ReviewYours")) + "</span>" : "") +
        statusPill(row.status) +
        '<time class="review-row__when" datetime="' + escapeHtml(row.created_at || "") + '">' +
          escapeHtml(formatDate(row.created_at)) + "</time>" +
      "</div>" +
      '<div class="review-row__stars">' + stars(row.rating) +
        '<span class="review-row__of">' + escapeHtml(t("ReviewOutOf").replace("{rating}", String(row.rating))) + "</span>" +
      "</div>" +
      (comment ? '<p class="review-row__text">' + escapeHtml(comment) + "</p>" : "") +
    "</article>";
  }

  function loginHref() {
    var here = window.location.pathname.split("/").pop() + window.location.search;
    return "login.html?next=" + encodeURIComponent(here);
  }

  function mount(options) {
    var host = options && options.host;
    if (!host || !backend) {
      return null;
    }

    var kind = options.kind === "tour" ? "tour" : "site";
    var key = kind === "tour" ? options.tour_id : options.site_slug;
    var state = { rows: [], mine: null, rating: 0, busy: false, signedIn: false };

    host.classList.add("review-block");
    host.innerHTML =
      '<div class="review-head">' +
        "<h2>" + escapeHtml(t("ReviewTitle")) + "</h2>" +
        '<p class="review-score" data-rev-score></p>' +
      "</div>" +
      '<div class="review-form-host" data-rev-form></div>' +
      '<div class="review-list" data-rev-list></div>' +
      '<p class="review-loading" data-rev-loading hidden>' + escapeHtml(t("ReviewsLoading")) + "</p>";

    var els = {
      score: host.querySelector("[data-rev-score]"),
      formHost: host.querySelector("[data-rev-form]"),
      list: host.querySelector("[data-rev-list]"),
      loading: host.querySelector("[data-rev-loading]")
    };

    function paintScore() {
      if (!els.score) {
        return;
      }
      var entry = entryFor(kind, key);
      els.score.innerHTML = entry && entry.count
        ? stars(entry.average) + '<span class="review-score__text">' + escapeHtml(scoreText(entry)) + "</span>"
        : '<span class="review-score__text">' + escapeHtml(t("ReviewNone")) + "</span>";
    }

    function paintList() {
      if (!els.list) {
        return;
      }
      var rows = state.rows.slice();
      if (!rows.length) {
        els.list.innerHTML = '<p class="review-empty">' + escapeHtml(t("ReviewEmpty")) + "</p>";
        return;
      }
      /* his own review first, then the approved ones, newest first */
      var me = state.mine;
      var others = rows.filter(function (row) {
        return !me || row.id !== me.id;
      });
      els.list.innerHTML = (me ? rowHtml(me, true) : "") + others.map(function (row) {
        return rowHtml(row, false);
      }).join("");
    }

    function paintStarsInput() {
      var buttons = els.formHost.querySelectorAll("[data-rev-star]");
      Array.prototype.forEach.call(buttons, function (button) {
        var value = Number(button.getAttribute("data-rev-star"));
        var on = value <= state.rating;
        button.classList.toggle("is-on", on);
        button.setAttribute("aria-checked", value === state.rating ? "true" : "false");
      });
    }

    function paintForm() {
      if (!els.formHost) {
        return;
      }
      if (!state.signedIn) {
        els.formHost.innerHTML = '<p class="review-invite">' + escapeHtml(t("ReviewSignInPrompt")) +
          ' <a href="' + escapeHtml(loginHref()) + '">' + escapeHtml(t("ReviewSignInAction")) + "</a></p>";
        return;
      }

      var starButtons = "";
      for (var value = 1; value <= 5; value += 1) {
        starButtons += '<button type="button" class="review-star-btn" data-rev-star="' + value +
          '" role="radio" aria-checked="false" aria-label="' +
          escapeHtml(t("ReviewStarsOf").replace("{count}", String(value))) + '">\u2605</button>';
      }

      els.formHost.innerHTML =
        '<form class="review-form" novalidate>' +
          '<p class="review-form__title" data-rev-form-title>' + escapeHtml(t("ReviewWrite")) + "</p>" +
          '<div class="review-rating" role="radiogroup" dir="ltr" aria-label="' + escapeHtml(t("ReviewYourRating")) + '">' +
            starButtons +
          "</div>" +
          '<label class="review-comment">' +
            '<span class="form-label">' + escapeHtml(t("ReviewCommentLabel")) + "</span>" +
            '<textarea class="form-control" rows="3" maxlength="' + MAX_COMMENT + '" data-rev-comment></textarea>' +
            '<span class="form-hint">' + escapeHtml(t("ReviewCommentHint")) + "</span>" +
          "</label>" +
          '<div class="form-alert" data-rev-error role="alert" hidden></div>' +
          '<div class="review-form__actions">' +
            '<button type="submit" class="btn btn-primary rounded-pill main-btn" data-rev-submit>' +
              escapeHtml(state.mine ? t("ReviewUpdate") : t("ReviewSubmit")) + "</button>" +
            '<span class="review-form__note" data-rev-note></span>' +
          "</div>" +
        "</form>";

      var form = els.formHost.querySelector("form");
      var comment = els.formHost.querySelector("[data-rev-comment]");
      var error = els.formHost.querySelector("[data-rev-error]");
      var note = els.formHost.querySelector("[data-rev-note]");
      var submit = els.formHost.querySelector("[data-rev-submit]");

      if (state.mine) {
        state.rating = Number(state.mine.rating) || 0;
        comment.value = state.mine.comment || "";
        var title = els.formHost.querySelector("[data-rev-form-title]");
        if (title) {
          title.textContent = t("ReviewYourReview");
        }
        if (state.mine.status === "approved") {
          note.textContent = t("ReviewEditNote");
        } else {
          note.textContent = t("ReviewWaiting");
        }
      }
      paintStarsInput();

      Array.prototype.forEach.call(els.formHost.querySelectorAll("[data-rev-star]"), function (button) {
        button.addEventListener("click", function () {
          state.rating = Number(button.getAttribute("data-rev-star"));
          paintStarsInput();
          error.hidden = true;
        });
      });

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (state.busy) {
          return;
        }
        if (!state.rating) {
          error.textContent = t("ErrReviewRating");
          error.hidden = false;
          return;
        }
        if (comment.value.length > MAX_COMMENT) {
          error.textContent = t("ErrReviewComment");
          error.hidden = false;
          return;
        }

        state.busy = true;
        submit.disabled = true;
        error.hidden = true;

        var record = {
          id: state.mine ? state.mine.id : null,
          rating: state.rating,
          comment: comment.value.trim()
        };
        if (kind === "tour") {
          record.tour_id = key;
        } else {
          record.site_slug = key;
        }

        backend.reviews.save(record).then(function (res) {
          state.busy = false;
          submit.disabled = false;
          if (!res || !res.ok) {
            error.textContent = t((res && res.error) || "ErrGeneric");
            error.hidden = false;
            return;
          }
          if (window.RahlatToast) {
            window.RahlatToast(t("ReviewThanks"));
          }
          load();
          refreshSummary();
        });
      });
    }

    function paintAll() {
      paintScore();
      paintList();
      paintForm();
    }

    function load() {
      if (els.loading) {
        els.loading.hidden = false;
      }
      var target = kind === "tour" ? { tour_id: key } : { site_slug: key };
      return backend.reviews.list(target).then(function (res) {
        if (els.loading) {
          els.loading.hidden = true;
        }
        if (!res || !res.ok) {
          state.rows = [];
          state.mine = null;
          paintAll();
          return;
        }
        var myId = backend.user() ? backend.user().id : null;
        state.rows = res.data || [];
        state.mine = null;
        if (myId) {
          state.rows.forEach(function (row) {
            if (row.user_id === myId) {
              state.mine = row;
            }
          });
        }
        state.rows = state.rows.filter(function (row) {
          return row.status === "approved" || (state.mine && row.id === state.mine.id);
        });
        paintAll();
      });
    }

    backend.onChange(function (stateNow) {
      var was = state.signedIn;
      state.signedIn = Boolean(stateNow.signedIn);
      if (state.signedIn !== was) {
        if (!state.signedIn) {
          state.mine = null;
          state.rating = 0;
        }
        paintAll();
        if (state.signedIn) {
          load();
        }
      }
    });

    document.addEventListener("rahlat:lang", paintAll);

    loadSummary().then(function () {
      paintScore();
    });
    load();

    return { reload: load, repaint: paintAll };
  }

  window.RahlatReviews = {
    mount: mount,
    loadSummary: loadSummary,
    refreshSummary: refreshSummary,
    ratingLine: ratingLine,
    stars: stars,
    scoreText: scoreText,
    countText: countText,
    summary: function () {
      return summary;
    }
  };

  if (backend && backend.configured) {
    loadSummary();
  }
})();
