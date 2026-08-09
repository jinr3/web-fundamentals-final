(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------------------------------------------------------
     Theme Toggle - apply saved theme immediately (before DOMContentLoaded) so there's no flash of the wrong theme.
  --------------------------------------------------------- */
  var THEME_KEY = "themePreference";
  var root = document.documentElement;

  function getStoredTheme() {
    try {
      var storedTheme = localStorage.getItem(THEME_KEY);
      return storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* ignore */
    }
  }

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "white");
    } else {
      root.removeAttribute("data-theme");
    }
  }

  var storedTheme = getStoredTheme();
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var resolvedTheme = storedTheme || (prefersDark ? "dark" : "light");
  applyTheme(resolvedTheme);

  function initThemeToggle() {
    var toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    toggle.checked = resolvedTheme === "light";
    toggle.setAttribute("aria-pressed", String(resolvedTheme === "light"));

    toggle.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "white";
      var next = isLight ? "dark" : "light";
      applyTheme(next);
      setStoredTheme(next);
      toggle.checked = next === "light";
      toggle.setAttribute("aria-pressed", String(next === "light"));
    });
  }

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
  function initBackButton() {
    var backBtn = document.getElementById("backBtn");
    if (!backBtn) return;

    backBtn.addEventListener("click", function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "../index.html";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initScrollSpy();
    initPrintButton();
    initBackButton();
  });
})();
