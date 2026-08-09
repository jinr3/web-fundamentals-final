document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const sideMenu = document.getElementById("sideMenu");
  const profileAvatar = document.getElementById("profileAvatar");
  const profileUsername = document.getElementById("profileUsername");
  const profileEmail = document.getElementById("profileEmail");
  const signOutButton = document.getElementById("signOutButton");

  if (menuBtn)
    menuBtn.addEventListener("click", () => sideMenu?.classList.add("open"));
  if (closeBtn)
    closeBtn.addEventListener("click", () =>
      sideMenu?.classList.remove("open"),
    );

  if (!profileUsername || !profileEmail || !profileAvatar || !signOutButton) {
    return;
  }

  const savedUsername = localStorage.getItem("gamerUsername") || "";
  const savedEmail = localStorage.getItem("gamerEmail") || "";
  const savedAvatar = localStorage.getItem("gamerAvatar") || "";

  let storedAccount = null;
  try {
    const rawAccounts = localStorage.getItem("gamerAccounts");
    if (rawAccounts) {
      const parsedAccounts = JSON.parse(rawAccounts);
      if (Array.isArray(parsedAccounts)) {
        storedAccount =
          parsedAccounts.find(function (account) {
            const candidateEmail = (account.email || "").trim().toLowerCase();
            const currentEmail = (savedEmail || "").trim().toLowerCase();
            return (
              candidateEmail &&
              (!currentEmail || candidateEmail === currentEmail)
            );
          }) ||
          parsedAccounts[0] ||
          null;
      }
    }
  } catch (error) {
    storedAccount = null;
  }

  const resolvedEmail = (storedAccount?.email || savedEmail || "")
    .trim()
    .toLowerCase();
  const resolvedUsername =
    storedAccount?.username || savedUsername || resolvedEmail.split("@")[0];

  if (!resolvedEmail) {
    window.location.href = "access.html";
    return;
  }

  const displayName = resolvedUsername;
  const displayEmail = resolvedEmail;
  const displayAvatar =
    storedAccount?.avatar || savedAvatar || "../images/placeholder.jpg";

  profileUsername.textContent = displayName;
  profileEmail.textContent = displayEmail;
  profileAvatar.src = displayAvatar;
  profileAvatar.alt = `${displayName}'s avatar`;

  signOutButton?.addEventListener("click", () => {
    localStorage.removeItem("gamerUsername");
    localStorage.removeItem("gamerEmail");
    localStorage.removeItem("gamerAvatar");
    window.location.href = "access.html";
  });
});
