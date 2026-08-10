// Three simple jobs: open/close the sidebar, toggle the theme, and
// make the Download CV button open the print dialog.

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");
const themeToggle = document.getElementById("themeToggle");

if (menuBtn) menuBtn.addEventListener("click", () => sideMenu.classList.add("open"));
if (closeBtn) closeBtn.addEventListener("click", () => sideMenu.classList.remove("open"));

// Matches the same "theme" key the main site uses
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  if (themeToggle) themeToggle.checked = true;
}

if (themeToggle) {
  themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    }
  });
}

const downloadCv = document.getElementById("downloadCv");
if (downloadCv) {
  downloadCv.addEventListener("click", () => window.print());
}
