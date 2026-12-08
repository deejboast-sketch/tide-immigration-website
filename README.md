# Tide Immigration Services — website

A fast static website with no framework and no backend. It works on any host. For Hostinger, upload the contents of `site/` (or `tide-immigration-hostinger.zip`) into `public_html`; the included `.htaccess` handles HTTPS, non-www → www, clean URLs and the 404 page.

## Structure
- `site/` — **the finished website. Upload this folder.**
- `src/data.js` — the text for every service, insight article and FAQ.
- `src/build.js` — the site settings (phone, WhatsApp, email, offices, hours, domain) and the page templates.
- `site/css/style.css`, `site/js/main.js` — the design and the interactions.

## Editing
1. Change the text in `src/data.js`, or the contact details in the `SITE` block at the top of `src/build.js`.
2. Run `node src/build.js` to rebuild every HTML page in `site/`.

## Contact points
- Call to action: `tel:+442039377910` (020 3937 7910), in the header, the hero, every page's CTA, and the sticky bar on mobile.
- WhatsApp: `https://wa.me/447950794242`, used by the floating button, the mobile bar and the service pages (each one pre-fills a message about that service). The contact form also sends through WhatsApp.

## Before going live
- Confirm the opening hours. They are in `SITE.hours` and in the office-status logic in `site/js/main.js`.
- Add the official IAA logo and your IAA registration number to the footer badge, as the IAA requires.
- Have an adviser review the service content against the current Immigration Rules.

## Deploying with Coolify / Railpack
The `Staticfile` in the project root tells Railpack this is a static site and to serve the `site/` folder through Caddy. That gives you clean URLs (`/contact` as well as `/contact.html`) and the custom 404 page. There's no `package.json` on purpose: if one is present, Railpack treats the project as a Node app instead.
