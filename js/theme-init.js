(function () {
    function shouldUseDarkTheme() {
        try {
            const stored = localStorage.getItem("theme");
            const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            return stored === "dark" || (stored !== "light" && systemDark);
        } catch {
            return false;
        }
    }

    window.ABG = window.ABG || {};
    window.ABG.shouldUseDarkTheme = shouldUseDarkTheme;
    window.ABG.LOGO_LIGHT = "/src/assets/icons/abg_logo_w_text.svg";
    window.ABG.LOGO_DARK = "/src/assets/icons/abg_logo_w_text_dark.svg";
    window.ABG.applyLogoSources = function () {
        const dark = document.documentElement.classList.contains("dark-mode");
        const logoSrc = dark ? window.ABG.LOGO_DARK : window.ABG.LOGO_LIGHT;
        document.querySelectorAll(".cs-logo img").forEach((img) => {
            img.src = logoSrc;
        });
    };

    if (shouldUseDarkTheme()) {
        document.documentElement.classList.add("dark-mode");
    }
})();