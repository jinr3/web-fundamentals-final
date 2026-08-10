(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------------------------------------------------------
     NOTE: Theme toggling is handled by the shared js/theme.js
     (same script the rest of the GameDrop site uses) — it's
     loaded on this page instead of this file re-implementing
     its own separate version. Having two different scripts
     both wire up #themeToggle, each with its own localStorage
     key, was the actual bug: they disagreed with each other.
  --------------------------------------------------------- */

  /* ---------------------------------------------------------
    Scrollspy - highlights the current section's link, and marks the clicked link active immediately for instant feedback.
  --------------------------------------------------------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".site-nav__links a"),
    );
    if (!links.length) return;

    var sections = links
      .map(function (link) {
        return document.getElementById(link.getAttribute("href").slice(1));
      })
      .filter(Boolean);
    if (!sections.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        var isActive = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        setActive(link.getAttribute("href").slice(1));
      });
    });

    if (!("IntersectionObserver" in window)) {
      setActive(sections[0].id);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------------------------------------------------------
     Print Function
  --------------------------------------------------------- */
  function initPrintButton() {
    var btn = document.getElementById("printButton");
    if (!btn) return;

    btn.addEventListener("click", function () {
      window.print();
    });
  }

  /* ---------------------------------------------------------
     Initialize all functions on DOMContentLoaded
  --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initScrollSpy();
    initPrintButton();
    initBackButton();
  });
})();
