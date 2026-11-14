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
    if (window.ABG && typeof window.ABG.applyLogoSources === "function") {
        window.ABG.applyLogoSources();
    }
}

function enableDarkMode() {
    document.documentElement.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
    updateTogglePressed();
    updateLogo();
}

function disableDarkMode() {
    document.documentElement.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    updateTogglePressed();
    updateLogo();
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
        });
    }
});