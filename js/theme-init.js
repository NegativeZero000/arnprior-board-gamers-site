(function () {
    try {
        const stored = localStorage.getItem("theme");
        const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (stored === "dark" || (stored !== "light" && systemDark)) {
            document.documentElement.classList.add("dark-mode");
        }
    } catch {
        /* localStorage / matchMedia unavailable */
    }
})();