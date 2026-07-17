// --- 2. Theme Toggle Logic (Dark/Light Mode) --- //
document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) {
        return;
    }

    themeToggle.addEventListener("change", function () {
        // If the switch is checked, activate light mode. Otherwise, remove it.
        if (themeToggle.checked) {
            document.body.classList.add("light-mode");
        } else {
            document.body.classList.remove("light-mode");
        }
    });
});