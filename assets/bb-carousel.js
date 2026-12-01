
/* OLIGARCH - Optimized Video Carousel */

(function () {
  "use strict";

  function init(section) {

    if (section.dataset.bbReady) return;
    section.dataset.bbReady = "true";

    const videos = Array.from(
      section.querySelectorAll(".bb-video")
    );

    const visibility = new Map();
    const paused = new WeakSet();

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function hydrate(video) {
      if (video.dataset.bbHydrated) return;

      video.dataset.bbHydrated = "1";

      video.querySelectorAll("source[data-src]")
        .forEach(function (source) {
          source.src = source.dataset.src;
        });

      video.preload = "metadata";
      video.load();
    }

    function playOne(video) {
      videos.forEach(function (other) {
        if (other !== video) {
          other.pause();
          other.muted = true;
        }
      });

      hydrate(video);
      video.play().catch(function () {});
    }

    function update() {

      if (document.hidden || reduced.matches) {
        videos.forEach(v => v.pause());
        return;
      }

      const eligible = videos.filter(v =>
        (visibility.get(v) || 0) >= 0.5 &&
        !paused.has(v)
      );

      const active = eligible.find(v => !v.paused)
        || eligible.sort((a, b) =>
          visibility.get(b) - visibility.get(a)
        )[0];

      if (active) {
        if (active.paused) playOne(active);
        else videos.forEach(v => {
          if (v !== active) v.pause();
        });
      } else {
        videos.forEach(v => v.pause());
      }
    }

    videos.forEach(function (video) {

      const card = video.closest(".bb-card");
      const play = card.querySelector("[data-bb-play]");
      const mute = card.querySelector("[data-bb-mute]");

      video.muted = true;
      video.playsInline = true;

      video.addEventListener("play", function () {
        play?.setAttribute("aria-pressed", "true");
      });

      video.addEventListener("pause", function () {
        play?.setAttribute("aria-pressed", "false");
      });

      video.addEventListener("ended", function () {
        paused.add(video);
        play?.setAttribute("aria-pressed", "false");
      });

      video.addEventListener("volumechange", function () {
        mute?.setAttribute(
          "aria-pressed",
          String(video.muted)
        );
      });

      play?.addEventListener("click", function () {
        if (video.paused) {
          paused.delete(video);
          playOne(video);
        } else {
          paused.add(video);
          video.pause();
        }
      });

      mute?.addEventListener("click", function () {
        if (video.paused) {
          paused.delete(video);
          playOne(video);
        }
        video.muted = !video.muted;
      });
    });

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(
        function (entries) {

          entries.forEach(function (entry) {

            const video = entry.target;

            visibility.set(
              video,
              entry.intersectionRatio
            );

            if (
              entry.isIntersecting &&
              video.dataset.poster &&
              !video.poster
            ) {
              video.poster = video.dataset.poster;
            }
          });

          update();
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] }
      );

      videos.forEach(v => observer.observe(v));

    } else {
      videos.forEach(v => {
        if (v.dataset.poster) {
          v.poster = v.dataset.poster;
        }
      });
    }

    document.addEventListener(
      "visibilitychange", update
    );

    reduced.addEventListener("change", update);
  }

  function start() {
    document.querySelectorAll("[data-bb-section]")
      .forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  document.addEventListener("shopify:section:load", start);

})();
