const LOGO_LIGHT = "/src/assets/icons/abg_logo_w_text.svg";
const LOGO_DARK = "/src/assets/icons/abg_logo_w_text_dark.svg";

function isDarkMode() {
    return document.documentElement.classList.contains("dark-mode");
}

function updateTogglePressed() {
    const themeToggle = document.querySelector("#dark-mode-toggle");
    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", isDarkMode() ? "true" : "false");
    }
}

function updateLogo() {
    const logoSrc = isDarkMode() ? LOGO_DARK : LOGO_LIGHT;

    document.querySelectorAll(".cs-logo img").forEach((img) => {
        img.src = logoSrc;
    });
}

function enableDarkMode() {
    document.documentElement.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
    updateTogglePressed();
}

function disableDarkMode() {
    document.documentElement.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    updateTogglePressed();
}

document.addEventListener("DOMContentLoaded", () => {
    updateLogo();
    updateTogglePressed();

    const themeToggle = document.querySelector("#dark-mode-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            if (isDarkMode()) {
                disableDarkMode();
            } else {
                enableDarkMode();
            }
            updateLogo();
        });
    }
});