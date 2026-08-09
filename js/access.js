document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const loginError = document.getElementById("loginError");

  function getStoredAccounts() {
    try {
      const rawAccounts = localStorage.getItem("gamerAccounts");
      if (!rawAccounts) return [];
      const parsed = JSON.parse(rawAccounts);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function findStoredAccount(emailValue) {
    const normalizedEmail = (emailValue || "").trim().toLowerCase();
    if (!normalizedEmail) return null;

    const accounts = getStoredAccounts();
    const matchedAccount = accounts.find(function (account) {
      return (account.email || "").trim().toLowerCase() === normalizedEmail;
    });

    if (matchedAccount) return matchedAccount;

    const legacyEmail = (localStorage.getItem("gamerEmail") || "")
      .trim()
      .toLowerCase();
    const legacyPassword = localStorage.getItem("gamerPassword") || "";

    if (legacyEmail && legacyEmail === normalizedEmail) {
      return {
        email: legacyEmail,
        password: legacyPassword,
      };
    }

    return null;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const emailValue = loginEmail?.value.trim() || "";
      const passwordValue = loginPassword?.value || "";

      if (!emailValue || !passwordValue) {
        if (loginError) {
          loginError.textContent = "Please enter both email and password.";
          loginError.style.display = "block";
        }
        return;
      }

      const storedAccount = findStoredAccount(emailValue);

      if (!storedAccount) {
        if (loginError) {
          loginError.textContent =
            "Email not registered. Please sign up first.";
          loginError.style.display = "block";
        }
        return;
      }

      if (passwordValue !== (storedAccount.password || "")) {
        if (loginError) {
          loginError.textContent = "Password incorrect. Please try again.";
          loginError.style.display = "block";
        }
        return;
      }

      localStorage.setItem(
        "gamerUsername",
        storedAccount.username || (emailValue || "").split("@")[0],
      );
      localStorage.setItem(
        "gamerEmail",
        (storedAccount.email || emailValue).trim().toLowerCase(),
      );
      localStorage.setItem(
        "gamerPassword",
        storedAccount.password || passwordValue,
      );
      localStorage.setItem("gamerAvatar", storedAccount.avatar || "");

      window.location.replace("./account.html");
    });
  }
});
