document.addEventListener("DOMContentLoaded", () => {
    let lastFocused = null;
    let keydownHandler = null;

    function getLargeSrc(img) {
        const picture = img.closest("picture");
        const largeSource = picture?.querySelector('source[media*="min-width"]');
        return largeSource?.getAttribute("srcset") || img.currentSrc || img.src;
    }

    function closeLightbox(overlay) {
        overlay.remove();
        document.body.classList.remove("lightbox-open");
        if (keydownHandler) {
            document.removeEventListener("keydown", keydownHandler);
            keydownHandler = null;
        }
        lastFocused?.focus();
        lastFocused = null;
    }

    function openLightbox(img) {
        if (document.querySelector(".image-lightbox")) {
            return;
        }

        lastFocused = document.activeElement;

        const overlay = document.createElement("div");
        overlay.className = "image-lightbox";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        const description = img.alt || "Enlarged gallery image";
        overlay.setAttribute("aria-label", description);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "image-lightbox-close";
        closeBtn.innerHTML = "&times;";
        closeBtn.setAttribute("aria-label", "Close enlarged image");

        const largeImage = document.createElement("img");
        largeImage.src = getLargeSrc(img);
        largeImage.alt = img.alt;
        largeImage.className = "image-lightbox-img";
        largeImage.decoding = "async";

        overlay.append(closeBtn, largeImage);
        document.body.appendChild(overlay);
        document.body.classList.add("lightbox-open");

        const onClose = () => closeLightbox(overlay);

        closeBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            onClose();
        });

        largeImage.addEventListener("click", (event) => {
            event.stopPropagation();
            onClose();
        });

        overlay.addEventListener("click", (event) => {
            if (event.target === overlay) {
                onClose();
            }
        });

        keydownHandler = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
            }
        };
        document.addEventListener("keydown", keydownHandler);

        /* Mouse open leaves focus on the thumbnail; move it to Close so Enter works too */
        requestAnimationFrame(() => {
            closeBtn.focus();
        });
    }

    function bindGalleryImage(img) {
        img.tabIndex = 0;
        img.setAttribute("role", "button");

        const description = img.alt && img.alt !== "gallery" ? img.alt : "gallery image";
        img.setAttribute("aria-label", `View larger: ${description}`);

        const activate = () => openLightbox(img);

        img.addEventListener("click", activate);
        img.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activate();
            }
        });
    }

    document.querySelectorAll(".cs-gallery img").forEach(bindGalleryImage);
});