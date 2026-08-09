document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const sideMenu = document.getElementById("sideMenu");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => sideMenu?.classList.add("open"));
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () =>
      sideMenu?.classList.remove("open"),
    );
  }

  if (themeToggle) {
    function applyTheme(isLightMode) {
      document.body.classList.toggle("light-mode", isLightMode);
      themeToggle.checked = isLightMode;
      localStorage.setItem("themePreference", isLightMode ? "light" : "dark");
    }

    const savedTheme = localStorage.getItem("themePreference");
    const prefersLightMode = savedTheme
      ? savedTheme === "light"
      : window.matchMedia("(prefers-color-scheme: light)").matches;

    applyTheme(prefersLightMode);

    themeToggle.addEventListener("change", () => {
      applyTheme(themeToggle.checked);
    });
  }
});
