/* Static site generator for Tide Immigration Services.
   Run: node src/build.js   → writes HTML into ./site */
const fs = require("fs");
const path = require("path");
const { categories, services, defaultSteps, insights, faqs, reviews } = require("./data");

/* ======== SITE CONFIG — edit these ======== */
const SITE = {
  name: "Tide Immigration Services",
  short: "Tide Immigration",
  url: "https://www.tideimmigration.com", // used for canonical / sitemap
  phoneDisplay: "020 4621 5752",
  phoneHref: "tel:+442046215752",
  waNumber: "442046215752",
  waDisplay: "+44 20 4621 5752",
  email: "enquiries@tideimmigration.com",
  complaintsEmail: "complaints@tideimmigration.com",
  googleReviewsUrl: "", // paste your Google Business reviews link to show a "Read more on Google" button
  bookingBase: "https://api.leadconnectorhq.com/widget/booking/",
  booking: [
    { key: "online", label: "Online meeting", sub: "Video call from anywhere in the UK or overseas", cal: "byBx3VqPsVOQMs92WT7n", icon: "globe" },
    { key: "watford", label: "Watford office", sub: "Iveco House, Watford WD17 1ET", cal: "J0UE82FfY8CYiegMrOQd", icon: "pin" },
    { key: "manchester", label: "Manchester office", sub: "Peter House, Oxford St, M1 5AN", cal: "Y6qBew6QTg2vqHJDY1Sp", icon: "pin" },
    { key: "slough", label: "Slough office", sub: "268 Bath Rd, Slough SL1 4DX", cal: "kj86eshbcbIQy6QWQhkY", icon: "pin" },
  ],
  hours: "Mon–Fri 9:00–18:00 · Sat 10:00–14:00",
  offices: [
    { name: "Watford Office", lines: ["Iveco House", "Watford WD17 1ET, UK"], map: "Iveco House, Watford WD17 1ET" },
    { name: "Slough Office", lines: ["268 Bath Rd", "Slough SL1 4DX"], map: "268 Bath Rd, Slough SL1 4DX" },
    { name: "Manchester Office", lines: ["Spaces / Regus, Peter House", "Oxford St, Manchester M1 5AN"], map: "Peter House, Oxford St, Manchester M1 5AN" },
  ],
};
const WA_LINK = (text) => `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(text || "Hello Tide Immigration, I would like some advice about my visa.")}`;

const OUT = path.join(__dirname, "..", "site");
/* cache-busting: changes whenever the CSS or JS changes */
const ASSET_V = require("crypto").createHash("md5").update(fs.readFileSync(path.join(OUT, "css/style.css")) + fs.readFileSync(path.join(OUT, "js/main.js"))).digest("hex").slice(0, 8);

/* ======== Icons ======== */
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.6l6-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
  trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  pound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 7c0-5.33-8-5.33-8 0v13M6 13h8M6 20h12"/></svg>',
};
const helpIcons = [I.target, I.doc, I.chat, I.shield];
const G_LOGO = '<svg class="g-logo" viewBox="0 0 48 48" aria-label="Google review" role="img"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>';
const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
function reviewCard(r, i = 0) {
  return `<figure class="review reveal d${i % 3}">
    <div class="review-head">
      <span class="avatar" aria-hidden="true">${initials(r.name)}</span>
      <figcaption><strong>${esc(r.name)}</strong><span>${esc(r.when)}</span></figcaption>
      ${G_LOGO}
    </div>
    <div class="stars" role="img" aria-label="5 out of 5 stars">${STAR.repeat(5)}</div>
    <blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote>
  </figure>`;
}
function reviewsSection(alt) {
  return `<section class="section${alt ? " section-alt" : " section-cream"}">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow center">Client reviews</span>
      <h2>What our clients <span class="serif">say</span></h2>
      <p>Real feedback from individuals, families and employers we've guided through the UK immigration system.</p>
    </div>
    <div class="review-grid">${reviews.map(reviewCard).join("")}</div>
    ${SITE.googleReviewsUrl ? `<div class="btn-group" style="justify-content:center;margin-top:44px"><a class="btn btn-outline" href="${SITE.googleReviewsUrl}" target="_blank" rel="noopener">${G_LOGO} Read more reviews on Google</a></div>` : ""}
  </div>
</section>`;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const svcUrl = (root, slug) => `${root}services/${slug}.html`;
const audienceOf = (slug) => {
  const cats = categories.filter((c) => c.services.includes(slug));
  return cats.length && cats.every((c) => c.audience === "business") ? "business" : "personal";
};
const catOf = (slug) => categories.find((c) => c.services.includes(slug));

/* ======== Shared layout ======== */
function megaMenu(root, audience) {
  const cats = categories.filter((c) => c.audience === audience);
  const label = audience === "personal" ? "Personal" : "Business";
  return `<div class="mega" role="region" aria-label="${label} services">
  <div class="mega-grid">
    ${cats.map((c) => `<div>
      <h4>${esc(c.title)}</h4>
      <p>${esc(c.blurb)}</p>
      <ul>${c.services.map((s) => `<li><a href="${svcUrl(root, s)}">${esc(services[s].title)}</a></li>`).join("")}</ul>
    </div>`).join("")}
  </div>
  <div class="mega-foot">
    <span>Not sure which route fits? Speak to an adviser today.</span>
    <div class="btn-group">
      <a class="btn btn-navy btn-sm" href="${SITE.phoneHref}">${I.phone} ${SITE.phoneDisplay}</a>
      <a class="btn btn-wa btn-sm" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} WhatsApp</a>
    </div>
  </div>
</div>`;
}

function header(root, active) {
  const link = (href, text, key) => `<li><a class="nav-link${active === key ? " active" : ""}" href="${root}${href}"${active === key ? ' aria-current="page"' : ""}>${text}</a></li>`;
  return `<a class="skip-link" href="#main">Skip to content</a>
<div class="topbar">
  <div class="container">
    <div class="topbar-left">
      <span class="iaa-mini">Regulated by the Immigration Advice Authority</span>
      <span class="hide-sm">${I.pin}Watford, Slough &amp; Manchester offices</span>
    </div>
    <div class="topbar-right">
      <a href="mailto:${SITE.email}">${I.mail}${SITE.email}</a>
      <a href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>
    </div>
  </div>
</div>
<header class="site-header">
  <div class="container nav">
    <a class="brand" href="${root}index.html" aria-label="${SITE.name} — home">
      <span class="brand-mark">TI</span>
      <span class="brand-text"><span class="brand-name">Tide Immigration</span><span class="brand-sub">Services</span></span>
    </a>
    <nav aria-label="Main">
      <ul class="nav-menu" id="nav-menu">
        <li class="has-mega"><button class="nav-link${active === "personal" ? " active" : ""}" aria-expanded="false">Personal ${I.chev}</button>${megaMenu(root, "personal")}</li>
        <li class="has-mega"><button class="nav-link${active === "business" ? " active" : ""}" aria-expanded="false">Business ${I.chev}</button>${megaMenu(root, "business")}</li>
        ${link("about.html", "About", "about")}
        ${link("insights.html", "Insights", "insights")}
        ${link("faq.html", "FAQ", "faq")}
        ${link("contact.html", "Contact", "contact")}
      </ul>
    </nav>
    <div class="nav-actions">
      <a class="nav-phone" href="${SITE.phoneHref}"><small>Call the office</small><strong>${SITE.phoneDisplay}</strong></a>
      <a class="btn btn-gold btn-sm" href="${SITE.phoneHref}">${I.phone} Call Now</a>
      <button class="nav-toggle" aria-label="Open menu" aria-controls="nav-menu" aria-expanded="false"><span></span></button>
    </div>
  </div>
  <div class="nav-backdrop"></div>
</header>`;
}

function footer(root) {
  const personalTop = ["study-in-the-uk", "skilled-worker-visa", "switching-visa-categories", "super-priority-service", "uk-spouse-visa", "uk-fiance-visa"];
  const businessTop = ["sponsor-licence", "temporary-workers", "skilled-worker-visa", "scale-up-visa", "global-talent-visa", "innovator-founder-visa"];
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-col footer-brand">
        <a class="brand light" href="${root}index.html" aria-label="${SITE.name} — home">
          <span class="brand-mark">TI</span>
          <span class="brand-text"><span class="brand-name">Tide Immigration</span><span class="brand-sub">Services</span></span>
        </a>
        <p class="tagline">Guiding paths · Building futures</p>
        <p>UK immigration specialists guiding individuals, families and businesses through every stage of the visa journey with clarity, strategy and care.</p>
        <div class="btn-group" style="margin-top:24px">
          <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Call ${SITE.phoneDisplay}</a>
        </div>
        <div class="iaa-badge">
          <div class="iaa-logo" aria-hidden="true"><span><i style="background:#f5b800"></i><i style="background:#ef6b2f"></i><i style="background:#d9254f"></i></span></div>
          <div><small>Regulated by the</small><strong>Immigration Advice Authority</strong></div>
        </div>
      </div>
      <div class="footer-col">
        <h4>Personal</h4>
        <ul>${personalTop.map((s) => `<li><a href="${svcUrl(root, s)}">${esc(services[s].title)}</a></li>`).join("")}
          <li><a class="view-all" href="${root}personal.html">View all →</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Business</h4>
        <ul>${businessTop.map((s) => `<li><a href="${svcUrl(root, s)}">${esc(services[s].title)}</a></li>`).join("")}
          <li><a class="view-all" href="${root}business.html">View all →</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Firm</h4>
        <ul>
          <li><a href="${root}about.html">About Us</a></li>
          <li><a href="${root}insights.html">Insights</a></li>
          <li><a href="${root}faq.html">FAQ</a></li>
          <li><a href="${root}contact.html">Contact</a></li>
          <li><a href="${root}complaints.html">Complaints</a></li>
        </ul>
      </div>
      <div class="footer-col footer-contact">
        <h4>Contact</h4>
        <ul>
          <li><a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a></li>
          <li><a href="${WA_LINK()}" target="_blank" rel="noopener">WhatsApp ${SITE.waDisplay}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="mailto:${SITE.complaintsEmail}">${SITE.complaintsEmail}</a></li>
        </ul>
        ${SITE.offices.map((o) => `<span class="office-name">${o.name}</span><address>${o.lines.join("<br>")}</address>`).join("")}
      </div>
    </div>
    <p class="footer-disclaimer">The information on this website is general guidance only and does not constitute legal advice. UK immigration rules change frequently — please contact us for advice on your specific circumstances. Meetings at our offices are by appointment.</p>
    <div class="footer-bottom">
      <span>© <span data-year></span> ${SITE.name}. All rights reserved.</span>
      <nav aria-label="Legal">
        <a href="${root}privacy.html">Privacy Policy</a>
        <a href="${root}complaints.html">Complaints Procedure</a>
        <a href="${root}terms.html">Terms of Use</a>
      </nav>
    </div>
  </div>
</footer>
<div class="wa-float">
  <div class="wa-bubble"><strong>Need quick advice?</strong>Chat with an adviser on WhatsApp</div>
  <a class="wa-btn" href="${WA_LINK()}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${I.wa}</a>
</div>
<div class="mobile-bar">
  <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Call Office</a>
  <a class="btn btn-wa" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} WhatsApp</a>
</div>`;
}

function page({ root = "", file, title, description, active, body, schema }) {
  const canonical = `${SITE.url}/${file}`.replace(/\/index\.html$/, "/");
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE.name,
    url: SITE.url,
    telephone: "+44 20 4621 5752",
    email: SITE.email,
    areaServed: "GB",
    address: [
      { "@type": "PostalAddress", streetAddress: "Iveco House", addressLocality: "Watford", postalCode: "WD17 1ET", addressCountry: "GB" },
      { "@type": "PostalAddress", streetAddress: "268 Bath Rd", addressLocality: "Slough", postalCode: "SL1 4DX", addressCountry: "GB" },
      { "@type": "PostalAddress", streetAddress: "Spaces / Regus, Peter House, Oxford St", addressLocality: "Manchester", postalCode: "M1 5AN", addressCountry: "GB" },
    ],
  };
  return `<!DOCTYPE html>
<html lang="en-GB" data-email="${SITE.email}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#061238">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${SITE.name}">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,500&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}css/style.css?v=${ASSET_V}">
<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
</head>
<body>
${header(root, active)}
<main id="main">
${body}
</main>
${footer(root)}
<script src="${root}js/main.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

/* ======== Reusable blocks ======== */
const waves = `<svg class="hero-waves" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64c120 22 240 44 420 36S780 52 960 50s300 30 480 42v28H0z" opacity=".35"/><path d="M0 92c180 14 360 22 560 12s380-34 560-32 240 18 320 24v24H0z"/></svg>`;

function ctaBand(root, heading = 'Ready to take the <span class="serif">next step?</span>', text = "Speak to a regulated immigration adviser today. We'll listen, explain your options in plain English and give you a clear plan forward.") {
  return `<section class="section-sm"><div class="container">
  <div class="cta-band reveal">
    <div>
      <span class="eyebrow gold">Speak to an adviser</span>
      <h2>${heading}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-actions">
      <small>Call the office</small>
      <a class="big-phone" href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>
      <a class="btn btn-gold btn-block" href="${SITE.phoneHref}">${I.phone} Call Now</a>
      <a class="btn btn-wa btn-block" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} Message on WhatsApp</a>
    </div>
  </div>
</div></section>`;
}

function faqList(items, openFirst = true) {
  return `<div class="faq-list">${items.map(([q, a], i) => {
    const open = openFirst && i === 0;
    return `<div class="faq-item${open ? " open" : ""}"><button class="faq-q" aria-expanded="${open}">${esc(q)}<span class="pm" aria-hidden="true"></span></button><div class="faq-a"><div><p>${esc(a)}</p></div></div></div>`;
  }).join("")}</div>`;
}

function catCard(root, c, extraClass = "") {
  return `<div class="cat-card reveal ${extraClass}">
    <div class="cat-ico">${I[c.icon]}</div>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.blurb)}</p>
    <ul>${c.services.map((s) => `<li><a href="${svcUrl(root, s)}"><span class="dot"></span><span class="t">${esc(services[s].title)}</span>${I.arrow}</a></li>`).join("")}</ul>
  </div>`;
}

function svcCard(root, slug) {
  const s = services[slug];
  const aud = audienceOf(slug);
  return `<a class="svc-card reveal" href="${svcUrl(root, slug)}">
    <span class="tag${aud === "business" ? " biz" : ""}">${esc(catOf(slug).title)}</span>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.short)}</p>
    <span class="more">Learn more ${I.arrow}</span>
  </a>`;
}

function stepsBlock(steps, dark) {
  return `<div class="steps">${steps.map((st, i) => `<div class="step reveal d${i % 4}"><div class="num">${i + 1}</div><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></div>`).join("")}</div>`;
}

const whyItems = [
  [I.shield, "IAA regulated", "Advice you can trust, from advisers regulated by the Immigration Advice Authority."],
  [I.target, "Strategy first", "We find the strongest route for your goals — not just the most obvious one."],
  [I.pound, "Clear, fixed fees", "Transparent pricing agreed in writing before any work begins. No surprises."],
  [I.chat, "Always reachable", "Call the office or WhatsApp your adviser directly for quick, real answers."],
];

/* ======== Pages ======== */
const pages = [];

/* ---- Home ---- */
pages.push({
  file: "index.html",
  title: "Tide Immigration Services | UK Immigration Advisers in Watford, Slough & Manchester",
  description: "IAA-regulated UK immigration advisers helping individuals, families and businesses with visas, settlement, citizenship and sponsor licences. Call 020 4621 5752.",
  active: "home",
  body: (root) => `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="eyebrow gold">Guiding paths · Building futures</span>
      <h1>UK immigration advice that gets you <span class="serif">where you belong.</span></h1>
      <p class="hero-lead">From visas and settlement to British citizenship and sponsor licences — Tide Immigration guides individuals, families and businesses through every stage with clarity, strategy and care.</p>
      <div class="btn-group">
        <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Call ${SITE.phoneDisplay}</a>
        <a class="btn btn-wa" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} Chat on WhatsApp</a>
      </div>
      <div class="hero-trust">
        <div>${I.shield} IAA regulated advisers</div>
        <div>${I.pin} Offices in Watford, Slough &amp; Manchester</div>
        <div>${I.globe} Clients across the UK &amp; overseas</div>
      </div>
    </div>
    <aside class="hero-card" aria-label="Contact an adviser">
      <div class="status" data-office-status><i></i><span>Speak to an adviser today</span></div>
      <h3>Free initial conversation</h3>
      <p>Tell us about your situation and we'll explain your options — no obligation.</p>
      <a class="contact-tile" href="${SITE.phoneHref}"><span class="ico gold">${I.phone}</span><span><small>Call the office</small><strong>${SITE.phoneDisplay}</strong></span><span class="arrow">${I.arrow}</span></a>
      <a class="contact-tile" href="${WA_LINK()}" target="_blank" rel="noopener"><span class="ico wa">${I.wa}</span><span><small>WhatsApp</small><strong>${SITE.waDisplay}</strong></span><span class="arrow">${I.arrow}</span></a>
      <a class="contact-tile" href="${root}contact.html#book"><span class="ico blue">${I.clock}</span><span><small>Online or in the office</small><strong>Book a consultation</strong></span><span class="arrow">${I.arrow}</span></a>
      <div class="hours">${I.clock} ${SITE.hours}</div>
    </aside>
  </div>
  ${waves}
</section>

<div class="container">
  <div class="stats reveal">
    <div class="stat"><strong>20<em>+</em></strong><span>Visa &amp; immigration services</span></div>
    <div class="stat"><strong>3</strong><span>Offices — Watford, Slough &amp; Manchester</span></div>
    <div class="stat"><strong>1:1</strong><span>Dedicated adviser on every case</span></div>
    <div class="stat"><strong>Fixed</strong><span>Transparent fees agreed upfront</span></div>
  </div>
</div>

<section class="section">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow center">Our services</span>
      <h2>Find the right route for <span class="serif">you</span></h2>
      <p>Whether you're moving to the UK, staying with family, settling permanently or hiring global talent — we cover every major immigration route.</p>
    </div>
    <div data-tabs style="text-align:center">
      <div class="tabs" role="tablist" aria-label="Service type">
        <button class="tab" role="tab" id="tab-personal" aria-controls="panel-personal" aria-selected="true">${I.user} Personal</button>
        <button class="tab" role="tab" id="tab-business" aria-controls="panel-business" aria-selected="false" tabindex="-1">${I.briefcase} Business</button>
      </div>
      <div style="text-align:left">
        <div class="tab-panel" id="panel-personal" role="tabpanel" aria-labelledby="tab-personal">
          <div class="cat-grid">${categories.filter((c) => c.audience === "personal").map((c) => catCard(root, c)).join("")}</div>
        </div>
        <div class="tab-panel" id="panel-business" role="tabpanel" aria-labelledby="tab-business" hidden>
          <div class="cat-grid three">${categories.filter((c) => c.audience === "business").map((c) => catCard(root, c)).join("")}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="split wide-left">
      <div class="reveal">
        <span class="eyebrow">Why Tide Immigration</span>
        <h2>Expert guidance, <span class="serif">human</span> support</h2>
        <p style="font-size:1.1rem;color:var(--muted)">Immigration is about more than forms. It's about careers, families and futures. We combine detailed knowledge of the Immigration Rules with genuine care for every client.</p>
        <ul class="check-list">
          <li>Honest assessment of your chances before you spend a penny on fees</li>
          <li>Applications prepared and quality-checked to the highest standard</li>
          <li>Plain-English updates — you'll always know where your case stands</li>
          <li>Support for refusals, complex histories and urgent deadlines</li>
        </ul>
        <div class="btn-group" style="margin-top:34px">
          <a class="btn btn-navy" href="${SITE.phoneHref}">${I.phone} Call the office</a>
          <a class="btn btn-outline" href="${root}about.html">About us ${I.arrow}</a>
        </div>
      </div>
      <div class="visual reveal d2" aria-hidden="true">
        <svg class="route" viewBox="0 0 500 500" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stop-color="#f2cf75"/><stop offset="1" stop-color="#1a82d6"/></linearGradient></defs>
          <g stroke="rgba(255,255,255,.07)">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 45}" x2="500" y2="${i * 45}"/><line x1="${i * 45}" y1="0" x2="${i * 45}" y2="500"/>`).join("")}</g>
          <path d="M60 420 C 140 300, 160 330, 230 250 S 360 140, 440 80" fill="none" stroke="url(#g1)" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>
          <circle cx="60" cy="420" r="10" fill="#f2cf75"/><circle cx="230" cy="250" r="8" fill="#fff"/><circle cx="440" cy="80" r="12" fill="#1a82d6" stroke="#fff" stroke-width="4"/>
        </svg>
        <div class="float-card fc-1"><span class="fc-ico" style="background:#e6f1fb;color:#0b6fc0">${I.doc}</span><span><small>Application</small><strong>Prepared &amp; checked</strong></span></div>
        <div class="float-card fc-2"><span class="fc-ico" style="background:#fcf4e2;color:#c99232">${I.clock}</span><span><small>Status</small><strong>Submitted on time</strong></span></div>
        <div class="float-card fc-3"><span class="fc-ico" style="background:#e3f9ec;color:#128c4b">${I.check}</span><span><small>Outcome</small><strong>Visa granted</strong></span></div>
      </div>
    </div>
    <div class="why-grid" style="margin-top:80px">
      ${whyItems.map(([ico, t, d], i) => `<div class="feature reveal d${i}"><div class="f-ico">${ico}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow gold center">How it works</span>
      <h2>A clear path from <span class="serif" style="color:var(--gold-400)">first call</span> to decision</h2>
      <p>Four simple steps. One dedicated adviser. No jargon.</p>
    </div>
    ${stepsBlock(defaultSteps, true)}
    <div class="btn-group" style="justify-content:center;margin-top:56px">
      <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Start with a call</a>
      <a class="btn btn-ghost" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} Or WhatsApp us</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <span class="eyebrow">Popular services</span>
        <h2>Where we help <span class="serif">most</span></h2>
      </div>
      <a class="btn btn-outline" href="${root}personal.html">All services ${I.arrow}</a>
    </div>
    <div class="svc-grid">
      ${["skilled-worker-visa", "uk-spouse-visa", "leave-to-remain", "british-citizenship", "sponsor-licence", "study-in-the-uk"].map((s) => svcCard(root, s)).join("")}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">For employers</span>
      <h2>Hire global talent with <span class="serif">confidence</span></h2>
      <p style="font-size:1.1rem;color:var(--muted)">From your first sponsor licence to ongoing compliance, we help UK businesses recruit internationally without the risk.</p>
      <ul class="check-list">
        <li>Sponsor licence applications &amp; HR compliance audits</li>
        <li>Certificates of Sponsorship &amp; Skilled Worker applications</li>
        <li>Scale-up, Global Talent and Innovator Founder routes</li>
        <li>Ongoing compliance support &amp; Home Office visit preparation</li>
      </ul>
      <div class="btn-group" style="margin-top:34px">
        <a class="btn btn-navy" href="${root}business.html">Business services ${I.arrow}</a>
      </div>
    </div>
    <div class="cat-grid" style="grid-template-columns:1fr">
      ${catCard(root, categories.find((c) => c.id === "sponsorship"), "d1")}
      ${catCard(root, categories.find((c) => c.id === "entrepreneur"), "d2")}
    </div>
  </div>
</section>

${reviewsSection()}

<section class="section">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Common questions</span>
      <h2>Answers before you <span class="serif">call</span></h2>
      <p style="font-size:1.1rem;color:var(--muted)">Can't find what you're looking for? Our advisers are a phone call or WhatsApp message away.</p>
      <div class="btn-group" style="margin-top:28px">
        <a class="btn btn-outline" href="${root}faq.html">All FAQs ${I.arrow}</a>
      </div>
    </div>
    <div class="reveal d1">${faqList([...faqs[0].items.slice(0, 3), faqs[2].items[0]])}</div>
  </div>
</section>

<section class="section-sm section-alt">
  <div class="container">
    <div class="section-head center" style="margin-bottom:40px">
      <span class="eyebrow center">Visit us</span>
      <h2>Three offices, <span class="serif">one team</span></h2>
      <p>Meetings at our offices are by appointment. Phone, video and WhatsApp consultations are available UK-wide and overseas.</p>
    </div>
    ${officeGrid()}
  </div>
</section>

${ctaBand(root)}
`,
});

function officeGrid() {
  return `<div class="office-grid">${SITE.offices.map((o, i) => `<div class="office reveal d${i}">
    <iframe title="Map of ${esc(o.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(o.map)}&output=embed"></iframe>
    <div class="office-body">
      <div><h3>${esc(o.name)}</h3><p>${o.lines.join(", ")}</p></div>
      <a class="btn btn-outline btn-sm" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.map)}" target="_blank" rel="noopener">${I.pin} Directions</a>
    </div>
  </div>`).join("")}</div>`;
}

/* ---- Audience listing pages ---- */
function audiencePage(audience) {
  const isP = audience === "personal";
  return {
    file: `${audience}.html`,
    title: isP ? "Personal Immigration Services | Tide Immigration" : "Business Immigration Services | Tide Immigration",
    description: isP
      ? "Visas for study, work, family, settlement, citizenship and complex human rights cases. Speak to an IAA-regulated adviser on 020 4621 5752."
      : "Sponsor licences, Skilled Worker, Scale-up, Global Talent and Innovator Founder visas for UK businesses. Call 020 4621 5752.",
    active: audience,
    body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>${isP ? "Personal" : "Business"}</li></ol>
    <span class="eyebrow gold">${isP ? "Personal immigration" : "Business immigration"}</span>
    <h1>${isP ? 'Immigration support for you and your <span class="serif">family</span>' : 'Immigration solutions built around your <span class="serif">commercial reality</span>'}</h1>
    <p class="lead">${isP ? "Study, work, family, settlement and citizenship — plus experienced, sensitive handling of complex and human rights applications." : "Recruit international talent, grow your team and stay compliant — with advisers who understand both the Immigration Rules and your business."}</p>
    <div class="btn-group">
      <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Call ${SITE.phoneDisplay}</a>
      <a class="btn btn-wa" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a>
    </div>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container">
    <div class="cat-grid${isP ? "" : " three"}">${categories.filter((c) => c.audience === audience).map((c) => catCard(root, c)).join("")}</div>
  </div>
</section>
<section class="section section-alt">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow center">Every service</span>
      <h2>Explore in <span class="serif">detail</span></h2>
    </div>
    <div class="svc-grid">${[...new Set(categories.filter((c) => c.audience === audience).flatMap((c) => c.services))].map((s) => svcCard(root, s)).join("")}</div>
  </div>
</section>
${ctaBand(root, isP ? 'Not sure which route is <span class="serif">right for you?</span>' : 'Let\'s talk about your <span class="serif">hiring plans</span>')}
`,
  };
}
pages.push(audiencePage("personal"), audiencePage("business"));

/* ---- Service detail pages ---- */
for (const [slug, s] of Object.entries(services)) {
  const cat = catOf(slug);
  const aud = audienceOf(slug);
  const related = [...new Set(categories.filter((c) => c.services.includes(slug)).flatMap((c) => c.services))].filter((x) => x !== slug);
  const fill = categories.filter((c) => c.audience === aud).flatMap((c) => c.services).filter((x) => x !== slug && !related.includes(x));
  const relatedList = [...related, ...fill].slice(0, 5);
  const steps = s.steps || defaultSteps;
  pages.push({
    file: `services/${slug}.html`,
    root: "../",
    title: `${s.title} | ${SITE.short}`,
    description: `${s.short} Expert advice from IAA-regulated advisers. Call ${SITE.phoneDisplay} or WhatsApp us.`,
    active: aud,
    schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li><a href="${root}${aud}.html">${aud === "business" ? "Business" : "Personal"}</a></li><li>${esc(s.title)}</li></ol>
    <span class="eyebrow gold">${esc(cat.title)}</span>
    <h1>${esc(s.title)}</h1>
    <p class="lead">${esc(s.short)}</p>
    <div class="btn-group">
      <a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} Call ${SITE.phoneDisplay}</a>
      <a class="btn btn-wa" href="${WA_LINK(`Hello Tide Immigration, I would like advice about the ${s.title}.`)}" target="_blank" rel="noopener">${I.wa} Ask on WhatsApp</a>
    </div>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container detail-grid">
    <article class="prose">
      <h2>Overview</h2>
      ${s.intro.map((p, i) => `<p${i === 0 ? ' class="lead-p"' : ""}>${esc(p)}</p>`).join("")}
      <div class="info-cards">${s.facts.map(([k, v]) => `<div class="info-card"><small>${esc(k)}</small><strong>${esc(v)}</strong></div>`).join("")}</div>

      <h2>Key requirements</h2>
      <p>Every case is different, but in general you will need to show:</p>
      <ul class="check-list">${s.eligibility.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>

      <h2>How we help</h2>
      <div class="help-grid">${s.help.map(([t, d], i) => `<div class="help-item"><span class="hi-ico">${helpIcons[i % 4]}</span><div><strong>${esc(t)}</strong><span>${esc(d)}</span></div></div>`).join("")}</div>

      <h2>The process</h2>
      <ol class="timeline">${steps.map((st) => `<li><strong>${esc(st.t)}</strong><span>${esc(st.d)}</span></li>`).join("")}</ol>
      ${s.notice ? `<div class="notice">${I.info}<div>${esc(s.notice)}</div></div>` : ""}

      <h2>Frequently asked questions</h2>
      ${faqList(s.faqs)}
      <div class="notice">${I.info}<div>Immigration rules, fees and thresholds change regularly. This page is general guidance, not legal advice — call us for advice on your circumstances.</div></div>
    </article>
    <aside class="sidebar">
      <div class="side-card dark">
        <div class="status" data-office-status><i></i><span>Speak to an adviser today</span></div>
        <h3>Talk to us about your ${esc(s.title.replace(/\s*\(.*\)/, ""))}</h3>
        <p>Get an honest view of your options and a clear, fixed-fee plan.</p>
        <a class="phone-big" href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>
        <a class="btn btn-gold btn-block" href="${SITE.phoneHref}">${I.phone} Call the office</a>
        <a class="btn btn-wa btn-block" href="${WA_LINK(`Hello Tide Immigration, I would like advice about the ${s.title}.`)}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a>
      </div>
      ${reviews.filter((r) => r.service === slug).map((r) => `<div class="side-review">${reviewCard(r)}</div>`).join("")}
      <div class="side-card">
        <h3>Related services</h3>
        <ul class="links">${relatedList.map((r) => `<li><a href="${svcUrl(root, r)}">${esc(services[r].title)} ${I.arrow}</a></li>`).join("")}</ul>
      </div>
      <div class="side-card">
        <h3>Book a consultation</h3>
        <p>Choose an online meeting or a visit to our Watford, Manchester or Slough office, and pick a time that suits you.</p>
        <a class="btn btn-gold btn-block" href="${root}contact.html#book">${I.clock} Book a consultation</a>
      </div>
    </aside>
  </div>
</section>
${ctaBand(root)}
`,
  });
}

/* ---- About ---- */
pages.push({
  file: "about.html",
  title: "About Us | Tide Immigration Services",
  description: "Tide Immigration Services is an IAA-regulated UK immigration practice with offices in Watford, Slough and Manchester, guiding individuals, families and businesses.",
  active: "about",
  body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>About</li></ol>
    <span class="eyebrow gold">About Tide Immigration</span>
    <h1>Guiding paths. <span class="serif">Building futures.</span></h1>
    <p class="lead">We're a UK immigration practice built on a simple belief: everyone deserves clear, honest and expert advice about their future.</p>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Who we are</span>
      <h2>Specialists in UK <span class="serif">immigration</span></h2>
      <p style="font-size:1.1rem">Tide Immigration Services helps individuals, families and businesses navigate the UK immigration system — from first visas to settlement and citizenship, and from first sponsor licences to ongoing compliance.</p>
      <p>Like the tide, immigration rules are always moving. Our role is to keep track of those changes so you don't have to, and to build a strategy that gives your application the strongest possible chance of success.</p>
      <p>We are regulated by the Immigration Advice Authority (IAA), the independent body that oversees immigration advisers in the UK, and we work to its Code of Standards.</p>
    </div>
    <div class="reveal d2">
      <div class="why-grid" style="grid-template-columns:1fr 1fr">
        ${[[I.star, "Excellence", "Meticulous preparation on every application, however simple."], [I.heart, "Empathy", "We understand what's at stake for you and your family."], [I.lock, "Integrity", "Honest advice — even when it's not what you hoped to hear."], [I.trend, "Clarity", "Plain-English explanations and transparent, fixed fees."]].map(([ico, t, d]) => `<div class="feature"><div class="f-ico">${ico}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}
      </div>
    </div>
  </div>
</section>
<section class="section section-dark">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow gold center">Our approach</span>
      <h2>How we work with you</h2>
    </div>
    ${stepsBlock(defaultSteps, true)}
  </div>
</section>
${reviewsSection(true)}
<section class="section">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow center">Who we help</span>
      <h2>Supporting people and <span class="serif">businesses</span></h2>
    </div>
    <div class="why-grid">
      ${[[I.user, "Individuals", "Students, skilled workers and professionals building their lives in the UK."], [I.heart, "Families", "Partners, children and relatives reuniting and settling together."], [I.building, "Employers", "Businesses recruiting and retaining international talent."], [I.rocket, "Founders & talent", "Entrepreneurs, innovators and exceptional individuals."]].map(([ico, t, d], i) => `<div class="feature reveal d${i}"><div class="f-ico">${ico}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}
    </div>
  </div>
</section>
<section class="section-sm section-alt">
  <div class="container">
    <div class="section-head center" style="margin-bottom:40px"><span class="eyebrow center">Our offices</span><h2>Watford, Slough &amp; Manchester</h2></div>
    ${officeGrid()}
  </div>
</section>
${ctaBand(root)}
`,
});

/* ---- Insights ---- */
pages.push({
  file: "insights.html",
  title: "Insights & Guides | Tide Immigration Services",
  description: "Practical guides on UK visas, settlement, family routes and sponsor licence compliance from Tide Immigration Services.",
  active: "insights",
  body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>Insights</li></ol>
    <span class="eyebrow gold">Insights</span>
    <h1>Guides &amp; <span class="serif">updates</span></h1>
    <p class="lead">Practical, plain-English guidance on the UK immigration system.</p>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container">
    <div class="post-grid">
      ${insights.map((p, i) => `<a class="post-card reveal d${i % 3}" href="${root}insights/${p.slug}.html">
        <div class="post-thumb${i % 2 ? " gold" : ""}">${I[p.icon]}</div>
        <div class="post-body"><span class="post-meta">${esc(p.meta)}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p><span class="more" style="color:var(--blue-600);font-weight:600;display:inline-flex;gap:8px;align-items:center">Read guide <span style="width:18px;height:18px;display:inline-block">${I.arrow}</span></span></div>
      </a>`).join("")}
    </div>
  </div>
</section>
${ctaBand(root)}
`,
});

for (const p of insights) {
  pages.push({
    file: `insights/${p.slug}.html`,
    root: "../",
    title: `${p.title} | ${SITE.short}`,
    description: p.excerpt,
    active: "insights",
    schema: { "@context": "https://schema.org", "@type": "Article", headline: p.title, publisher: { "@type": "Organization", name: SITE.name } },
    body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li><a href="${root}insights.html">Insights</a></li><li>Guide</li></ol>
    <span class="eyebrow gold">${esc(p.meta)}</span>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.excerpt)}</p>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container">
    <article class="article">
      ${p.body.map(([t, c]) => {
        if (t === "h2") return `<h2>${esc(c)}</h2>`;
        if (t === "ul") return `<ul class="check-list">${c.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
        if (t === "cta") return `<div class="side-card dark" style="margin-top:50px"><h3>${esc(c)}</h3><div class="btn-group" style="margin-top:16px"><a class="btn btn-gold" href="${SITE.phoneHref}">${I.phone} ${SITE.phoneDisplay}</a><a class="btn btn-wa" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} WhatsApp</a></div></div>`;
        return `<p>${esc(c)}</p>`;
      }).join("\n")}
      <div class="notice">${I.info}<div>This article is general information only and does not constitute legal advice. Immigration rules change frequently.</div></div>
    </article>
  </div>
</section>
`,
  });
}

/* ---- FAQ ---- */
pages.push({
  file: "faq.html",
  title: "Frequently Asked Questions | Tide Immigration Services",
  description: "Answers to common questions about working with Tide Immigration Services, fees, timelines and UK visa applications.",
  active: "faq",
  schema: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.flatMap((g) => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>FAQ</li></ol>
    <span class="eyebrow gold">FAQ</span>
    <h1>Frequently asked <span class="serif">questions</span></h1>
    <p class="lead">Quick answers to the questions we hear most. Still unsure? Call or WhatsApp us.</p>
  </div>
  ${waves}
</section>
<section class="section">
  <div class="container detail-grid">
    <div>${faqs.map((g) => `<div class="faq-group"><h2>${esc(g.group)}</h2>${faqList(g.items, false)}</div>`).join("")}</div>
    <aside class="sidebar">
      <div class="side-card dark">
        <h3>Still have questions?</h3>
        <p>Our advisers are happy to help.</p>
        <a class="phone-big" href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>
        <a class="btn btn-gold btn-block" href="${SITE.phoneHref}">${I.phone} Call the office</a>
        <a class="btn btn-wa btn-block" href="${WA_LINK()}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a>
      </div>
    </aside>
  </div>
</section>
`,
});

/* ---- Contact ---- */
const serviceOptions = Object.entries(services).map(([k, v]) => `<option value="${k}">${esc(v.title)}</option>`).join("");
pages.push({
  file: "contact.html",
  title: "Contact Us | Tide Immigration Services — 020 4621 5752",
  description: "Call Tide Immigration on 020 4621 5752, WhatsApp us, or visit our Watford, Slough and Manchester offices.",
  active: "contact",
  body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>Contact</li></ol>
    <span class="eyebrow gold">Contact</span>
    <h1>Let's talk about your <span class="serif">future</span></h1>
    <p class="lead">Book a consultation online or at one of our offices, or call or WhatsApp us — whatever suits you best.</p>
  </div>
  ${waves}
</section>
<section class="section book-section" id="book">
  <div class="container">
    <div class="section-head center" style="margin-bottom:36px"><span class="eyebrow center">Book a consultation</span><h2>Choose how you'd like to <span class="serif">meet</span></h2><p>Pick an online meeting or one of our offices, then choose a time that suits you. You'll get a confirmation by email straight away.</p></div>
    <div class="book-card reveal">
      <div class="book-step"><span class="step-no">1</span><span>Where would you like to meet?</span></div>
      <div class="book-options">
        ${SITE.booking.map((b, i) => `<button type="button" class="book-opt" data-cal="${b.cal}" data-label="${b.label}" data-key="${b.key}"><span class="ico">${I[b.icon]}</span><span class="txt"><strong>${b.label}</strong><small>${b.sub}</small></span><span class="go">${I.arrow}</span></button>`).join("")}
      </div>
      <div class="book-modal" id="book-modal" hidden>
        <div class="book-modal-backdrop" data-close></div>
        <div class="book-modal-box" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
          <div class="book-modal-head"><div><small>Step 2 · Choose a date and time</small><strong id="book-modal-title">Book a consultation</strong></div><button type="button" class="book-modal-close" data-close aria-label="Close">&times;</button></div>
          <div class="book-modal-body"><div class="book-loading"><i></i>Loading available times…</div><iframe id="book-modal-frame" title="Book a consultation with Tide Immigration" data-base="${SITE.bookingBase}"></iframe></div>
        </div>
      </div>
      <p class="book-note">${I.lock}<span>Your details are only used to arrange your consultation. See our <a href="${root}privacy.html">privacy policy</a>.</span></p>
    </div>
  </div>
</section>
<section class="section-sm">
  <div class="container">
    <div class="section-head center" style="margin-bottom:30px"><span class="eyebrow center">Prefer to talk first?</span><h2>Get in touch</h2></div>
    <div class="contact-cards four">
      <a class="c-card reveal" href="${SITE.phoneHref}"><span class="ico gold">${I.phone}</span><span><small>Call the office</small><strong>${SITE.phoneDisplay}</strong></span></a>
      <a class="c-card reveal d1" href="${WA_LINK()}" target="_blank" rel="noopener"><span class="ico wa">${I.wa}</span><span><small>WhatsApp</small><strong>Message us</strong></span></a>
      <a class="c-card reveal d2" href="mailto:${SITE.email}"><span class="ico blue">${I.mail}</span><span><small>Email</small><strong>${SITE.email}</strong></span></a>
      <div class="c-card reveal d3"><span class="ico blue">${I.clock}</span><span><small>Opening hours</small><strong>${SITE.hours}</strong></span></div>
    </div>
  </div>
</section>
<section class="section-sm section-alt">
  <div class="container">
    <div class="section-head center" style="margin-bottom:40px"><span class="eyebrow center">Our offices</span><h2>Visit by appointment</h2></div>
    ${officeGrid()}
  </div>
</section>
`,
});

/* ---- Legal pages ---- */
function legalPage(file, title, heading, sections) {
  pages.push({
    file, title: `${title} | ${SITE.short}`, description: `${title} for ${SITE.name}.`, active: "",
    body: (root) => `
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="${root}index.html">Home</a></li><li>${esc(title)}</li></ol>
    <h1>${heading}</h1>
  </div>
  ${waves}
</section>
<section class="section"><div class="container"><article class="article">
${sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${p}</p>`).join("")}`).join("\n")}
</article></div></section>`,
  });
}
legalPage("complaints.html", "Complaints Procedure", 'Complaints <span class="serif">procedure</span>', [
  ["Our commitment", ["We aim to provide an excellent service to every client. If something has gone wrong, we want to know so that we can put it right."]],
  ["How to complain", [`Please email <a href="mailto:${SITE.complaintsEmail}">${SITE.complaintsEmail}</a> or write to us at our Watford office, setting out your concerns and what you would like us to do to resolve them.`]],
  ["What happens next", ["We will acknowledge your complaint promptly, investigate it fully and send you a written response explaining our findings and any action we will take."]],
  ["If you remain unhappy", ["If you are not satisfied with our response, you may complain to the Immigration Advice Authority (IAA), which regulates immigration advisers in the UK. Details are available on the IAA website at gov.uk."]],
]);
legalPage("privacy.html", "Privacy Policy", 'Privacy <span class="serif">policy</span>', [
  ["Who we are", [`${SITE.name} ("we", "us") is committed to protecting your personal data and handling it in line with UK data protection law, including the UK GDPR.`]],
  ["Information we collect", ["When you contact us by phone, WhatsApp, email or through our website, we collect the information you provide — such as your name, contact details and information about your immigration matter."]],
  ["How we use it", ["We use your information to respond to your enquiry, provide immigration advice and services, meet our regulatory obligations and keep appropriate records."]],
  ["Sharing your information", ["We only share your information where necessary to provide our services (for example, with the Home Office when submitting an application on your instructions) or where required by law."]],
  ["Your rights", [`You have rights to access, correct and in some cases erase your data, and to object to or restrict its use. To exercise these rights, email <a href="mailto:${SITE.email}">${SITE.email}</a>. You may also complain to the Information Commissioner's Office (ICO).`]],
  ["Third-party services", ["Our website links to WhatsApp and embeds Google Maps. These services are operated by third parties under their own privacy policies."]],
]);
legalPage("terms.html", "Terms of Use", 'Terms of <span class="serif">use</span>', [
  ["About this website", [`This website is operated by ${SITE.name}. By using it you accept these terms.`]],
  ["No legal advice", ["Content on this website is general information only and is not legal advice. You should not act on it without obtaining advice specific to your circumstances."]],
  ["Accuracy", ["Immigration law changes frequently. While we aim to keep content up to date, we cannot guarantee it is accurate or complete at all times."]],
  ["Links", ["We are not responsible for the content of external websites linked from this site."]],
]);

/* ---- 404 ---- */
pages.push({
  file: "404.html", title: "Page not found | Tide Immigration", description: "Page not found.", active: "",
  body: (root) => `
<section class="page-hero" style="padding:120px 0 140px">
  <div class="container" style="text-align:center">
    <span class="eyebrow gold center">404</span>
    <h1 style="margin:0 auto 20px">This page has drifted <span class="serif">off course</span></h1>
    <p class="lead" style="margin:0 auto 30px">The page you're looking for doesn't exist — but we can still help.</p>
    <div class="btn-group" style="justify-content:center">
      <a class="btn btn-gold" href="${root}index.html">Back to home</a>
      <a class="btn btn-ghost" href="${SITE.phoneHref}">${I.phone} ${SITE.phoneDisplay}</a>
    </div>
  </div>
  ${waves}
</section>`,
});

/* ======== Write files ======== */
let count = 0;
for (const p of pages) {
  const root = p.root || "";
  const html = page({ ...p, root, body: p.body(root) });
  const dest = path.join(OUT, p.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  count++;
}
fs.writeFileSync(path.join(OUT, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="10" y="10" width="50" height="50" rx="5" fill="none" stroke="#e3b04b" stroke-width="4"/><rect x="4" y="4" width="50" height="50" rx="5" fill="#061238"/><text x="29" y="39" font-family="Arial,Helvetica,sans-serif" font-size="24" font-weight="800" fill="#fff" text-anchor="middle">TI</text></svg>`);
fs.writeFileSync(path.join(OUT, ".htaccess"), `# Tide Immigration — Apache/LiteSpeed settings (Hostinger)
ErrorDocument 404 /404.html
Options -Indexes

<IfModule mod_rewrite.c>
RewriteEngine On
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
# non-www -> www
RewriteCond %{HTTP_HOST} !^www[.] [NC]
RewriteRule ^ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
# Clean URLs: /contact serves /contact.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+?)/?$ $1.html [L]
</IfModule>

<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/css "access plus 7 days"
ExpiresByType application/javascript "access plus 7 days"
ExpiresByType image/svg+xml "access plus 30 days"
ExpiresByType text/html "access plus 0 seconds"
</IfModule>

<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>
`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.file !== "404.html").map((p) => `  <url><loc>${SITE.url}/${p.file.replace(/^index\.html$/, "")}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Built ${count} pages into ${OUT}`);
