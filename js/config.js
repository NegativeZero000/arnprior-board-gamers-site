/**
 * Site-wide constants for this project. Copy `config.js` to other static sites;
 * adjust `window.SiteConfig` and bind markup with data-site-config attributes.
 *
 * Store facts once; derived strings use getters (e.g. titleFull from name + year).
 * HTML bindings still use paths like priorcon.titleFull — getters resolve at read time.
 *
 * Bindings (applied on DOMContentLoaded):
 *   data-site-config="dotted.path"       → textContent (use a leaf span/text node only —
 *                                          not on &lt;li&gt; or parents that hold icons/links)
 *   data-site-config-href="dotted.path"  → href
 *   data-site-config-attr="alt|title|…"  → setAttribute (with data-site-config path)
 *
 *   class="email-link"   → href + mailhide popup from email.mailhideUrl
 *   class="discord-link"  → href from discord.groupLink (keeps link text / icons inside)
 *   class="facebook-link" → href from facebook.groupLink
 *   class="register-link"  → href from priorcon.registrationUrl (text via data-site-config)
 */
window.SiteConfig = {
    site: {
        name            : "Arnprior Board Gamers",
        groupAddress    : "Cafe Tilda - 158 John St N, Arnprior, ON K7S 2N7",
        groupAddressLink: "https://www.google.com/maps/place/158+John+St+N,+Arnprior,+ON+K7S+2N7/@45.434689,-76.3561523,17z/data=!4m6!3m5!1s0x4cd18bd7d4d2428f:0x4359930322871cd7!8m2!3d45.4346853!4d-76.3535774!16s%2Fg%2F11c1cmxkpl?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D",
        groupDate       : "Usually Thursday; on the last week of each month we meet on Friday instead.",
        groupHours      : "6:00pm to 10:00pm",
        groupDues       : "Free to attend"
    },
    priorcon: {
        // --- edit these facts; getters below build display strings ---
        name                   : "PriorCon",
        year                   : "2027",
        city                   : "Arnprior",
        dateStartDay           : "March 5th",
        dateEndDay             : "6th",
        hours                  : "8:00am to 10:00pm",
        venueName              : "Maurice Hall",
        addressLine            : "21 McNab St., Arnprior, ON (across from 52 McNab St.)",
        mapStreetLabel         : "21 McNab St.",
        admissionWeekendDollars: "30",
        admissionOneDayDollars : "20",
        registrationUrl        : "https://docs.google.com/forms/d/e/1FAIpQLSdu5HUJYkfzYK9A1UAS5EeQD50WkUeloIrDtzYSDPt2jSMtVg/viewform?usp=publish-editor",
        registrationLinkText   : "Register Now",
        bringBuyWeekday        : "Saturday",
        bringBuyCalendarLabel  : "March 6th",
        bringBuyOpen           : "9:00am",
        bringBuyClose          : "1:00pm",
        bringBuyDutchTime      : "11:00am",

        get titleFull() {
            return `${this.name} ${this.year}`;
        },
        get dateDisplay() {
            return `${this.dateStartDay} - ${this.dateEndDay}, ${this.year}`;
        },
        get heroMeta() {
            return `${this.dateDisplay} · ${this.city}`;
        },
        get homePromoMeta() {
            return `${this.dateDisplay} · ${this.venueName}, ${this.city}`;
        },
        get documentTitle() {
            const siteName = window.SiteConfig?.site?.name ?? "";
            return siteName ? `${this.titleFull} | ${siteName}` : this.titleFull;
        },
        get mapImageAlt() {
            return `Map of ${this.venueName} at ${this.mapStreetLabel}, ${this.city}`;
        },
        get venuePhotoAlt() {
            return `Exterior of ${this.venueName} in ${this.city}`;
        },
        get admissionDisplay() {
            return `$${this.admissionWeekendDollars} full con pass · $${this.admissionOneDayDollars} one day`;
        },
        get bringBuyHoursDisplay() {
            return `${this.bringBuyWeekday} ${this.bringBuyCalendarLabel} ${this.bringBuyOpen}-${this.bringBuyClose} (Dutch at ${this.bringBuyDutchTime})`;
        },
        get consignmentDocumentTitle() {
            return `${this.name} Bring & Buy - Consignment form`;
        }
    },
    email: {
        mailhideUrl: "https://mailhide.io/e/9ATyLdcb",
        popupName: "mailhidepopup",
        popupFeatures: "width=580,height=635",
    },
    discord: {
        groupLink: "https://discord.gg/upMKNp8jcQ",
    },
    facebook: {
        groupLink: "https://www.facebook.com/groups/986963238821247",
    },
};

function getSiteConfigValue(path) {
    if (!path || typeof path !== "string") {
        return undefined;
    }
    const parts = path.split(".");
    let current = window.SiteConfig;
    for (const part of parts) {
        if (current == null || typeof current !== "object") {
            return undefined;
        }
        if (!(part in current)) {
            return undefined;
        }
        current = current[part];
    }
    return current;
}

function applySiteConfigBindings() {
    if (!window.SiteConfig) {
        return;
    }

    document.querySelectorAll("[data-site-config]").forEach((element) => {
        const path = element.getAttribute("data-site-config");
        const attrName = element.getAttribute("data-site-config-attr");
        const value = getSiteConfigValue(path);
        if (value == null) {
            return;
        }
        const stringValue = String(value);
        if (attrName) {
            element.setAttribute(attrName, stringValue);
        } else {
            element.textContent = stringValue;
        }
    });

    document.querySelectorAll("[data-site-config-href]").forEach((element) => {
        const path = element.getAttribute("data-site-config-href");
        const value = getSiteConfigValue(path);
        if (value != null) {
            element.setAttribute("href", String(value));
        }
    });
}

function initOutboundLinks(className, configPath) {
    const url = getSiteConfigValue(configPath);
    if (!url) {
        return;
    }

    document.querySelectorAll(className).forEach((link) => {
        link.setAttribute("href", url);
        if (!link.hasAttribute("target")) {
            link.setAttribute("target", "_blank");
        }
        if (!link.hasAttribute("rel")) {
            link.setAttribute("rel", "noopener noreferrer");
        }
    });
}

function initEmailLinks() {
    const mailhideUrl = getSiteConfigValue("email.mailhideUrl");
    const popupName = getSiteConfigValue("email.popupName") || "mailhidepopup";
    const popupFeatures = getSiteConfigValue("email.popupFeatures") || "width=580,height=635";
    if (!mailhideUrl) {
        return;
    }

    document.querySelectorAll(".email-link").forEach((emailLink) => {
        emailLink.setAttribute("href", mailhideUrl);
        emailLink.addEventListener("click", (event) => {
            event.preventDefault();
            window.open(mailhideUrl, popupName, popupFeatures);
        });
    });
}

function initSiteConfig() {
    applySiteConfigBindings();
    initOutboundLinks(".discord-link", "discord.groupLink");
    initOutboundLinks(".facebook-link", "facebook.groupLink");
    initOutboundLinks(".register-link", "priorcon.registrationUrl");
    initEmailLinks();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSiteConfig);
} else {
    initSiteConfig();
}

window.getSiteConfigValue = getSiteConfigValue;
