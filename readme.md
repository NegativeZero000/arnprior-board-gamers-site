# Arnprior Board Gamers site

Static website for the Arnprior Board Gamers community group. Layouts are based on [CodeStitch](https://codestitch.app/) snippets. The repo is built with [Vite](https://vitejs.dev/) for local preview and deployed as static files (e.g. Netlify).

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/`). Production build:

```bash
npm run build
npm run preview
```

## Project layout (short)

| Path | Purpose |
|------|---------|
| `index.html`, `gallery.html`, `priorcon.html` | Live pages |
| `css/` | Global and section styles (`core.css` + stitch CSS per section) |
| `js/` | Navigation, dark mode, gallery filters, lightbox, mailhide links |
| `src/assets/icons/` | Logos, social icons, dark-mode sun |
| `src/assets/images/gallery/` | Web-ready gallery photos |

Each page is a standalone HTML file (header and footer are duplicated on every page by design).

---

## Adding a new page

1. **Copy a starting point**  
   Duplicate `index.html` (or `gallery.html` if the page needs the full gallery layout and scripts). Rename it, e.g. `events.html`.

2. **`<head>`**  
   Every page should include at least:
   - `<meta charset="UTF-8" />` and viewport meta
   - `<script src="/js/theme-init.js"></script>` (before CSS, so dark mode does not flash)
   - Right after the header logo `<img id="site-logo" src="" …>`, include `<script src="/js/theme-logos.js"></script>` (sets logo from the same `localStorage` / system theme as `theme-init.js`, so the nav logo does not flash light on navigation)
   - `core.css` and `styles.css`
   - Section CSS only if you use that stitch (e.g. `gallery.css` + `gallery.js` on a gallery-style page)
   - Shared scripts: `navigation.js`, `darkmode.js`, `config.js`; add `lightbox.js` if the page has `.cs-gallery` images; add `gallery.js` only if you use filter buttons and multiple `data-category` galleries.

### Site config (`js/config.js`)

Edit **`window.SiteConfig`** for facts reused on multiple pages. Under **`priorcon`**, change the plain fields (`name`, `year`, `venueName`, prices, etc.); **getters** build strings such as `titleFull`, `dateDisplay`, and `documentTitle` from those values so you do not repeat the event name or year. **`site.name`** is used in the browser title suffix. HTML keeps **placeholder** text for view-source / no-JS; on `DOMContentLoaded`, `config.js` fills elements marked with:

- `data-site-config="priorcon.dateDisplay"` — `textContent` (also `<title>`)
- `data-site-config-href="priorcon.registrationUrl"` — `href` on links
- `data-site-config-attr="alt"` with `data-site-config="priorcon.mapImageAlt"` — any attribute

Include `<script src="/js/config.js" defer></script>` on any page that uses those attributes.

Link classes (use `href="#"` placeholders in HTML):

- `.email-link` → `email.mailhideUrl` (popup on click)
- `.discord-link` → `discord.groupLink`
- `.facebook-link` → `facebook.groupLink`

3. **Body shell** (match existing pages):
   - Skip link: `<a class="skip-link" href="#main-content">Skip to main content</a>`
   - Copy `header` and `footer` from an existing page
   - Wrap page content in `<main id="main-content">` … `</main>`
   - One `<h1 class="cs-title">` per page for the main heading

4. **Navigation**  
   On **every** HTML file (including `index.html` and `gallery.html`), update:
   - Header nav links (`cs-li-link`)
   - Footer “Site Map” links  
   Set `aria-current="page"` and `cs-active` on the link for the current page only.

5. **Test**  
   Run `npm run dev`, check desktop and mobile, dark mode, keyboard focus, and any gallery/lightbox behavior.

The **PriorCon** page (`priorcon.html`) uses the same side-by-side and service-card sections as the home page. Update its intro text, the location/date/admission list, and feature cards as details are confirmed. The PriorCon hero uses a full-width background photo (`src/assets/images/hero.jpg`) with minimal overlay copy; longer intro text sits in `#priorcon-intro` below.

**Bring & buy consignment:** `consignment.html` is a standalone English-only tool (not wrapped in site header/footer). It uses `theme-init.js` and the same **dark mode toggle** + `localStorage` `theme` key as the main site (`darkmode.js`, `styles.css`). Sellers enter their **PriorCon ticket badge number** as the seller ID for item labels (`badge-01`, etc.). The PriorCon **Bring & buy** accordion links to it with `target="_blank"`. Drafts use `localStorage` (`consignmentData`). Use `#priorcon-bring-buy` on `priorcon.html` to deep-link and auto-open that accordion (`js/priorcon-accordion.js`).

---

## Updating images

### File naming and location

Put gallery images in:

`src/assets/images/gallery/`

Use **two files per photo** when you want small vs large (recommended for gallery and home):

| Role | Typical use | Naming example |
|------|-------------|----------------|
| **Small** | Phones, thumbnails | `gamenight_7.webp` |
| **Large** | Desktop tiles and lightbox | `gamenight_7_orig.jpg` |

- **Small:** WebP, modest dimensions (good for &lt; 601px wide).
- **Large:** JPG (or WebP), full resolution for desktop and when the user opens the lightbox.

Other assets:

- **PriorCon placeholders:** `placeholder_1.jpg` (both breakpoints can point at the same file until you have real photos).
- **Hero on home:** often reuses a game-night image, e.g. `gamenight_1.webp` / `gamenight_1_orig.jpg` in the side-by-side block.

Use **forward slashes** in paths: `/src/assets/images/gallery/...` (not backslashes).

### HTML pattern (`<picture>`)

Each clickable gallery tile follows this shape (adjust `N` and `alt`):

```html
<picture class="cs-image">
    <source media="(max-width: 600px)" srcset="/src/assets/images/gallery/gamenight_7.webp" />
    <source media="(min-width: 601px)" srcset="/src/assets/images/gallery/gamenight_7_orig.jpg" />
    <img
        loading="lazy"
        decoding="async"
        src="/src/assets/images/gallery/gamenight_7.webp"
        alt="Short description of the photo"
        width="305"
        height="400"
    />
</picture>
```

- **`max-width: 600px`** → small `.webp`
- **`min-width: 601px`** → large `_orig.jpg`
- **`img src`** → small `.webp` as fallback
- **`alt`** → meaningful text (not generic “gallery”); used by screen readers and the lightbox

`js/lightbox.js` opens the **large** file from the `min-width` source when the user clicks or activates a thumb.

### Where to edit on each page

**Home (`index.html`)**

| Location | Section id | What to change |
|----------|------------|----------------|
| Hero image | `#sbsr-1475` | One `<picture class="cs-picture">` |
| Photo strip (5 thumbs) | `#gallery-1152` | Each `<picture class="cs-image">` inside `.cs-gallery` |

**Gallery (`gallery.html`)**

| Location | What to change |
|----------|----------------|
| **Game Night** | `<div class="cs-gallery" data-category="one">` — add/remove/reorder `<picture class="cs-image">` blocks |
| **PriorCon 2027** | `<div class="cs-gallery cs-hidden" data-category="two">` — placeholders until you have real images |

Filter buttons use `data-filter="one"` and `data-filter="two"`; they must match `data-category` on the gallery divs. See `js/gallery.js` if you add a third album later (new button + new `data-category` block).

### Checklist after changing images

1. Files exist under `src/assets/images/gallery/` with the names used in HTML.
2. Paths use `/src/assets/...` with forward slashes.
3. Each image has a distinct, accurate `alt`.
4. Hard refresh in the browser (or `npm run dev`); on gallery thumbs, click to confirm the lightbox shows the **large** file.
5. Commit the image files to git so Netlify deploy includes them.

---

## Git (optional)

```bash
git add .
git commit -m "Describe your change"
git push
```

Adjust remote and branch names to match your repository.