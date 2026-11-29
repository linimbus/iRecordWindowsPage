/* iRecord landing page — reveal animation and screenshot lightbox. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealAll = /[?&]reveal=all\b/.test(window.location.search);

  /* Reveal on scroll */
  var revealItems = document.querySelectorAll(".reveal");
  if (!reduceMotion && !revealAll && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Lightbox */
  var box = document.getElementById("lightbox");
  if (!box) return;

  var boxImage = box.querySelector("img");
  var boxCaption = box.querySelector("figcaption");
  var closeButton = box.querySelector(".lb-close");
  var lastFocus = null;

  function open(media) {
    var img = media.querySelector("img");
    if (!img) return;

    var figure = media.closest("figure");
    var heading = figure ? figure.querySelector("h3") : null;
    var tag = figure ? figure.querySelector(".shot-tag") : null;

    boxImage.src = media.getAttribute("data-full") || img.src;
    boxImage.alt = img.alt || "";
    boxCaption.textContent = [tag ? tag.textContent : "", heading ? heading.textContent : ""]
      .filter(Boolean).join(" — ");

    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function close() {
    box.hidden = true;
    boxImage.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll(".shot-media").forEach(function (media) {
    media.addEventListener("click", function () { open(media); });
  });

  closeButton.addEventListener("click", close);

  box.addEventListener("click", function (event) {
    if (event.target === box) close();
  });

  document.addEventListener("keydown", function (event) {
    if (!box.hidden && event.key === "Escape") close();
  });
})();
