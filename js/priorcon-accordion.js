function openPriorconAccordionFromHash() {
    const hash = window.location.hash.slice(1);
    if (!hash) {
        return;
    }
    const panel = document.getElementById(hash);
    if (panel instanceof HTMLDetailsElement) {
        panel.open = true;
        panel.scrollIntoView({ block: "start" });
    }
}

document.addEventListener("DOMContentLoaded", openPriorconAccordionFromHash);
window.addEventListener("hashchange", openPriorconAccordionFromHash);