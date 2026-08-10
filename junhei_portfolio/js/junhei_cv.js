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

// ----- Section navigator: highlight the section in view, slide the
// indicator under it, and jump instantly when a link is clicked -----
const navItems = document.querySelectorAll(".nav-console__item");
const navIndicator = document.querySelector(".nav-console__indicator");

function setActiveNavItem(targetId) {
  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.target === targetId);
  });
  const activeItem = document.querySelector(".nav-console__item.active");
  if (activeItem && navIndicator) {
    navIndicator.style.width = `${activeItem.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${activeItem.offsetLeft}px)`;
  }
}

if (navItems.length && navIndicator) {
  const sections = Array.from(navItems)
    .map((item) => document.getElementById(item.dataset.target))
    .filter(Boolean);

  navItems.forEach((item) => {
    item.addEventListener("click", () => setActiveNavItem(item.dataset.target));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNavItem(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));

  const initNav = () => setActiveNavItem(navItems[0].dataset.target);
  window.addEventListener("load", initNav);
  window.addEventListener("resize", () => {
    const current = document.querySelector(".nav-console__item.active");
    if (current) setActiveNavItem(current.dataset.target);
  });
  initNav();
}
