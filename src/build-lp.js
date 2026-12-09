/* Google Ads landing pages for Tide Immigration (mobile-first, self-contained).
   Run: node src/build-lp.js
   Writes: site/lp/*.html (for tideimmigration.com/lp/) and docs/*.html (GitHub Pages copy).
   The form posts to Tide's n8n ("Tide Landing Page Leads" workflow), which creates the lead in GHL. */
const fs = require("fs");
const path = require("path");

const CFG = {
  formEndpoint: "https://n8n.tideimmigration.co.uk/webhook/tide-lp-lead",
  site: "https://www.tideimmigration.com",
  phoneDisplay: "020 3937 7910",
  phoneHref: "tel:+442039377910",
  adsId: "AW-16884388958",
  leadLabel: "mIAlCI2i6sgdEN6ojfM-",
  callLabel: "",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
};
const FAVICON = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#061238"/><text x="32" y="42" font-family="Arial" font-weight="700" font-size="26" fill="#f2cf75" text-anchor="middle">TI</text></svg>');

const PAGES = [
  {
    slug: "sponsor-licence",
    service: "Sponsor Licence",
    title: "Sponsor Licence Applications for UK Employers | Tide Immigration",
    description: "Need a sponsor licence to hire overseas workers? IAA-regulated advisers prepare your application and HR systems. Free initial call: 020 3937 7910.",
    eyebrow: "For UK employers",
    h1: 'Get your <span class="serif">Sponsor Licence</span> right first time',
    short: "We prepare and submit your sponsor licence, so you can hire skilled workers from overseas.",
    lead: "We prepare your Home Office sponsor licence application, check your documents and HR systems, and get you ready to hire skilled workers from overseas.",
    bullets: ["Eligibility check and document review before you apply", "Full application prepared and submitted for you", "HR and right-to-work systems checked for Home Office compliance", "Help assigning your first Certificates of Sponsorship"],
    who: ["Care homes and domiciliary care providers", "Restaurants, hospitality and retail", "IT, engineering and professional firms", "Any UK business struggling to recruit locally"],
    faqs: [
      ["How long does a sponsor licence take?", "The Home Office standard processing time is around 8 weeks. A priority service may be available for an extra Home Office fee, subject to availability."],
      ["What documents will we need?", "Usually at least four supporting documents, such as your employer's liability insurance, business bank statement, VAT or PAYE registration and company records. We check exactly what applies to your business."],
      ["What happens if our application is refused?", "A refusal usually means waiting before you can reapply, so it's important to get it right first time. We review your business and documents before anything is submitted."],
    ],
  },
  {
    slug: "flr-application",
    service: "FLR Application",
    title: "Further Leave to Remain (FLR) Applications | Tide Immigration",
    description: "Extending your stay in the UK? IAA-regulated advisers prepare your FLR application: spouse, family, private life and more. Call 020 3937 7910.",
    eyebrow: "Extending your stay in the UK",
    h1: 'Apply for <span class="serif">Further Leave to Remain</span> with confidence',
    short: "Need to extend your stay? We prepare your FLR application so nothing is missed.",
    lead: "Your visa is coming to an end and you need to extend? We check your eligibility, prepare your evidence and submit your FLR application so nothing is missed.",
    bullets: ["Clear advice on which FLR route fits your situation", "Evidence checklist tailored to your case", "Application form completed and checked by an adviser", "Support if the Home Office asks for more information"],
    who: ["Spouses and partners (FLR(M))", "Parents and family members (FLR(FP))", "Private life applications", "People switching or extending other visa types"],
    faqs: [
      ["When should I apply to extend my leave?", "You must apply before your current leave expires. Applying in good time avoids gaps in your status, so speak to us as soon as you know you need to extend."],
      ["Which FLR form do I need?", "It depends on your circumstances, for example FLR(M) for partners or FLR(FP) for family and private life. We confirm the right route on your first call."],
      ["Can I work while my application is pending?", "If you apply before your current leave expires, your existing conditions usually continue until a decision is made. We explain how this applies to you."],
    ],
  },
  {
    slug: "self-sponsorship",
    service: "Self Sponsorship",
    title: "Self Sponsorship Visa UK: Set Up and Sponsor Yourself | Tide Immigration",
    description: "Start a UK company, get a sponsor licence and sponsor yourself on a Skilled Worker visa. IAA-regulated advisers guide every step. Call 020 3937 7910.",
    eyebrow: "Business owners and entrepreneurs",
    h1: 'Build your future in the UK with <span class="serif">Self Sponsorship</span>',
    short: "Set up your UK business, get a sponsor licence and sponsor yourself as a Skilled Worker.",
    lead: "Set up a genuine UK business, obtain a sponsor licence and sponsor yourself as a Skilled Worker. We guide you through each stage of the process.",
    bullets: ["Route explained in plain English, with an honest view of your options", "Support setting up a compliant UK company structure", "Sponsor licence application prepared for your business", "Skilled Worker visa application for you and your family"],
    who: ["Entrepreneurs who want to run their own UK business", "People already in the UK on another visa", "Overseas business owners expanding to the UK", "Families planning a long-term move"],
    faqs: [
      ["What is self sponsorship?", "It's a term for setting up your own UK company, getting it a Home Office sponsor licence, and the company then sponsoring you as a Skilled Worker. It isn't a separate visa category, so the business has to be genuine and meet the sponsor rules."],
      ["How long does it take?", "It's a multi-stage process: company set-up, the sponsor licence (around 8 weeks for a standard decision) and then the visa application. We give you a realistic timeline on your first call."],
      ["Can my family come with me?", "Skilled Worker visa holders can usually bring their partner and children as dependants, if they meet the requirements."],
    ],
  },
];

const css = `
:root{--n950:#030a24;--n900:#061238;--n800:#0a1f5c;--blue:#0b6fc0;--blue100:#e6f1fb;--g400:#f2cf75;--g500:#e3b04b;--g600:#c99232;--ink:#1d2742;--text:#3a4560;--muted:#66718c;--line:#e4e9f2;--bg:#f5f7fb}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Inter,Arial,sans-serif;font-size:16.5px;line-height:1.6;color:var(--text);background:#fff;-webkit-font-smoothing:antialiased}
svg{display:block}
a{color:var(--blue)}
h1,h2,h3{color:var(--ink);line-height:1.15;margin:0 0 .5em;letter-spacing:-.02em}
h2{font-size:clamp(1.55rem,4.5vw,2.3rem)}
h3{font-size:1.12rem}
p{margin:0 0 1em}
.serif{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:500}
.wrap{max-width:1180px;margin:0 auto;padding:0 18px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 24px;border-radius:999px;font:inherit;font-weight:700;font-size:1.02rem;line-height:1;border:2px solid transparent;cursor:pointer;text-decoration:none;white-space:nowrap}
.btn svg{width:20px;height:20px;flex:none}
.btn-gold{background:linear-gradient(135deg,var(--g400),var(--g600));color:var(--n950);box-shadow:0 10px 26px -10px rgba(227,176,75,.85)}
.btn-navy{background:var(--n900);color:#fff}
.btn-ghost{border-color:rgba(255,255,255,.4);color:#fff}
.btn-sm{min-height:42px;padding:0 16px;font-size:.92rem}
.eyebrow{display:inline-block;font-size:.74rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--g400);margin-bottom:10px}
.eyebrow.dark{color:var(--blue)}
/* header */
.top{background:var(--n950);position:sticky;top:0;z-index:50}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:62px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none}
.brand-mark{width:38px;height:38px;border-radius:10px;background:#fff;color:var(--n900);display:grid;place-items:center;font-weight:800;font-size:.95rem;box-shadow:3px 3px 0 0 var(--g500)}
.brand-name{font-weight:700;font-size:1.05rem;line-height:1.1}
.brand-name small{display:block;font-size:.58rem;letter-spacing:.32em;text-transform:uppercase;color:rgba(255,255,255,.6);font-weight:600;margin-top:2px}
/* hero */
.hero{background:radial-gradient(900px 500px at 85% -10%,rgba(26,130,214,.35),transparent 60%),linear-gradient(160deg,var(--n950),var(--n800));color:#d3ddf2;padding:22px 0 30px}
.hero-grid{display:grid;grid-template-columns:1fr;grid-template-areas:"copy" "form" "ticks";gap:18px}
.copy{grid-area:copy}.form-card{grid-area:form}.ticks-box{grid-area:ticks}
.hero h1{color:#fff;font-size:clamp(1.75rem,6.6vw,3.1rem);margin-bottom:10px}
.lead{font-size:1.02rem;color:#c3cfe8;margin:0}
.lead-long{display:none}
.ticks{list-style:none;padding:0;margin:0 0 18px;display:grid;gap:11px}
.ticks li{display:flex;gap:11px;align-items:flex-start;color:#eef3ff}
.ticks svg{width:21px;height:21px;flex:none;color:var(--g400);margin-top:2px}
.trust{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:.88rem;color:#b3c1df}
.trust span{display:flex;align-items:center;gap:7px}
.trust svg{width:17px;height:17px;color:var(--g400)}
/* form */
.form-card{background:#fff;border-radius:20px;box-shadow:0 24px 60px -20px rgba(0,0,0,.55);padding:20px 18px;color:var(--text);scroll-margin-top:80px}
.form-card h2{font-size:1.3rem;margin-bottom:2px}
.form-card .sub{color:var(--muted);font-size:.92rem;margin-bottom:10px}
.form-card label{display:block;font-weight:600;font-size:.88rem;color:var(--ink);margin:11px 0 5px}
.form-card input,.form-card textarea{width:100%;font:inherit;font-size:16px;padding:13px 14px;border:1.5px solid #d5dcea;border-radius:12px;background:#fff;color:var(--ink);-webkit-appearance:none;appearance:none}
.form-card input:focus,.form-card textarea:focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 4px var(--blue100)}
.form-card textarea{min-height:70px;resize:vertical}
.opt{font-weight:400;color:var(--muted)}
.form-card .btn{width:100%;margin-top:16px;min-height:58px;font-size:1.08rem}
.or-call{text-align:center;margin:12px 0 0;font-size:.95rem;color:var(--muted)}
.or-call a{font-weight:700;color:var(--n900);text-decoration:none}
.secure{display:flex;align-items:center;justify-content:center;gap:6px;font-size:.78rem;color:var(--muted);margin:10px 0 0}
.secure svg{width:14px;height:14px}
.err{display:none;color:#b42318;font-size:.88rem;margin:10px 0 0}
.hp{position:absolute;left:-5000px;width:1px;height:1px;overflow:hidden}
.done{display:none;text-align:center;padding:18px 4px}
.done .tick{width:62px;height:62px;border-radius:50%;background:#e8f7ee;color:#128c4b;display:grid;place-items:center;margin:0 auto 12px}
.done .tick svg{width:30px;height:30px}
/* sections */
.sec{padding:46px 0}
.sec-alt{background:var(--bg)}
.head{text-align:center;max-width:680px;margin:0 auto 26px}
.steps{display:grid;gap:14px}
.step{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;display:flex;gap:14px}
.step b{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--n900);color:var(--g400)}
.step p{margin:0}
.who{display:grid;gap:10px;list-style:none;padding:0;margin:0}
.who li{display:flex;gap:10px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:13px 15px;color:var(--ink);font-weight:500}
.who svg{width:19px;height:19px;color:var(--blue);flex:none;margin-top:3px}
.faq{max-width:820px;margin:0 auto}
.faq details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:15px 18px;margin-bottom:10px}
.faq summary{cursor:pointer;font-weight:600;color:var(--ink)}
.faq details p{margin:10px 0 0}
.final{background:var(--n900);color:#c3cfe8;text-align:center;padding:46px 0}
.final h2{color:#fff}
.final .btns{display:flex;flex-direction:column;gap:12px;max-width:380px;margin:18px auto 0}
.foot{background:var(--n950);color:#8d9abb;font-size:.82rem;padding:22px 0 96px}
.foot a{color:#c3cfe8}
.bar{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;box-shadow:0 -6px 24px rgba(6,18,56,.18);padding:10px 12px calc(10px + env(safe-area-inset-bottom));display:flex;gap:10px;transform:translateY(110%);transition:transform .25s}
.bar.show{transform:none}
.bar .btn{flex:1;min-height:50px;font-size:.98rem}
.call-text{display:none}
.msg-wrap{display:none}
@media (min-width:600px){.call-text{display:inline}.msg-wrap{display:block}.steps{grid-template-columns:repeat(3,1fr)}.step{flex-direction:column}.who{grid-template-columns:1fr 1fr}.final .btns{flex-direction:row;max-width:none;justify-content:center}}
@media (min-width:960px){
 .hero{padding:56px 0 72px}
 .hero-grid{grid-template-columns:1.1fr .9fr;grid-template-areas:"copy form" "ticks form";grid-template-rows:auto 1fr;gap:18px 48px;align-items:start}
 .lead{display:none}.lead-long{display:block;font-size:1.12rem;color:#c3cfe8;max-width:600px;margin:0 0 6px}
 .form-card{padding:28px}
 .sec{padding:80px 0}
 .bar{display:none}.foot{padding-bottom:26px}
}
`;

function render(p, links) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#030a24">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${FAVICON}">
<style>${css}</style>
<script async src="https://www.googletagmanager.com/gtag/js?id=${CFG.adsId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${CFG.adsId}');</script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${links.home}" aria-label="Tide Immigration Services">
      <span class="brand-mark">TI</span>
      <span class="brand-name">Tide Immigration<small>Services</small></span>
    </a>
    <a class="btn btn-gold btn-sm js-call" href="${CFG.phoneHref}">${ICON.phone}<span class="call-text">Call </span>${CFG.phoneDisplay}</a>
  </div>
</header>

<main>
<section class="hero">
  <div class="wrap hero-grid">
    <div class="copy">
      <span class="eyebrow">${esc(p.eyebrow)}</span>
      <h1>${p.h1}</h1>
      <p class="lead">${esc(p.short)}</p>
      <p class="lead-long">${esc(p.lead)}</p>
    </div>

    <div class="form-card" id="enquire">
      <form id="lp-form" novalidate>
        <h2>Get a call back from an adviser</h2>
        <p class="sub">Takes 30 seconds. We'll call you to talk through your options.</p>
        <input type="hidden" name="service" value="${esc(p.service)}">
        <div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <label for="f-name">Full name</label>
        <input id="f-name" name="name" autocomplete="name" autocapitalize="words" enterkeyhint="next" required>
        <label for="f-phone">Phone number</label>
        <input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next" required>
        <label for="f-email">Email</label>
        <input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" enterkeyhint="done" required>
        <div class="msg-wrap"><label for="f-msg">Anything we should know? <span class="opt">(optional)</span></label>
        <textarea id="f-msg" name="message" rows="2"></textarea></div>
        <button class="btn btn-gold" type="submit">Request my call back</button>
        <p class="err" id="lp-err">Please enter your name, a valid phone number and email.</p>
        <p class="or-call">Prefer to talk now? <a class="js-call" href="${CFG.phoneHref}">Call ${CFG.phoneDisplay}</a></p>
        <p class="secure">${ICON.lock}Your details are kept private. <a href="${links.privacy}">Privacy policy</a></p>
      </form>
      <div class="done" id="lp-done" role="status" aria-live="polite">
        <div class="tick">${ICON.check}</div>
        <h2>Thank you, we've got your details</h2>
        <p>An adviser will call you shortly. If you'd rather speak now, call <a class="js-call" href="${CFG.phoneHref}">${CFG.phoneDisplay}</a>.</p>
      </div>
    </div>

    <div class="ticks-box">
      <ul class="ticks">${p.bullets.map((b) => `<li>${ICON.check}<span>${esc(b)}</span></li>`).join("")}</ul>
      <div class="trust">
        <span>${ICON.shield}Regulated by the Immigration Advice Authority</span>
        <span>${ICON.pin}Watford, Slough &amp; Manchester offices</span>
        <span>${ICON.clock}Online consultations UK-wide</span>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-alt">
  <div class="wrap">
    <div class="head"><span class="eyebrow dark">How it works</span><h2>Three simple <span class="serif">steps</span></h2></div>
    <div class="steps">
      <div class="step"><b>1</b><div><h3>Speak to an adviser</h3><p>We listen to your situation and confirm the right route for you.</p></div></div>
      <div class="step"><b>2</b><div><h3>We prepare everything</h3><p>You get a clear checklist, and we prepare and check your application in full.</p></div></div>
      <div class="step"><b>3</b><div><h3>Submit with confidence</h3><p>We submit your application and keep you updated until a decision is made.</p></div></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head"><span class="eyebrow dark">Who we help</span><h2>${esc(p.service)} <span class="serif">support</span> for</h2></div>
    <ul class="who">${p.who.map((w) => `<li>${ICON.check}<span>${esc(w)}</span></li>`).join("")}</ul>
  </div>
</section>

<section class="sec sec-alt">
  <div class="wrap">
    <div class="head"><span class="eyebrow dark">Questions</span><h2>Common <span class="serif">questions</span></h2></div>
    <div class="faq">${p.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>

<section class="final">
  <div class="wrap">
    <h2>Speak to an immigration adviser <span class="serif">today</span></h2>
    <p>Clear advice on your ${esc(p.service.toLowerCase())} options from a regulated adviser.</p>
    <div class="btns">
      <a class="btn btn-gold js-call" href="${CFG.phoneHref}">${ICON.phone}Call ${CFG.phoneDisplay}</a>
      <a class="btn btn-ghost js-form" href="#enquire">Request a call back</a>
    </div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap">
    <p>&copy; ${new Date().getFullYear()} Tide Immigration Services. Regulated by the Immigration Advice Authority. Offices: Iveco House, Watford WD17 1ET · 268 Bath Rd, Slough SL1 4DX · Peter House, Oxford St, Manchester M1 5AN.</p>
    <p><a href="${links.privacy}">Privacy policy</a> · <a href="${links.terms}">Terms</a> · <a href="${links.complaints}">Complaints</a></p>
  </div>
</footer>

<div class="bar" id="bar">
  <a class="btn btn-gold js-call" href="${CFG.phoneHref}">${ICON.phone}Call now</a>
  <a class="btn btn-navy js-form" href="#enquire">Get a call back</a>
</div>

<script>
(function(){
  var ADS='${CFG.adsId}', LEAD='${CFG.leadLabel}', CALL='${CFG.callLabel}';
  function conv(label){ try{ if(ADS && label && window.gtag) gtag('event','conversion',{send_to:ADS+'/'+label}); }catch(e){} }
  document.querySelectorAll('.js-call').forEach(function(a){ a.addEventListener('click', function(){ conv(CALL); }); });
  var card=document.getElementById('enquire'), bar=document.getElementById('bar');
  document.querySelectorAll('.js-form').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); card.scrollIntoView({behavior:'smooth',block:'start'}); setTimeout(function(){ var n=document.getElementById('f-name'); if(n) n.focus({preventScroll:true}); },450); }); });
  if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ bar.classList.toggle('show', !es[0].isIntersecting); },{threshold:0.05}).observe(card); } else { bar.classList.add('show'); }
  var f=document.getElementById('lp-form'), err=document.getElementById('lp-err'), sent=false;
  f.addEventListener('submit', function(e){
    e.preventDefault(); if(sent) return;
    var d={}; new FormData(f).forEach(function(v,k){ d[k]=String(v).trim(); });
    var ok = d.name && d.phone.replace(/\\D/g,'').length>=10 && /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(d.email);
    if(!ok){ err.textContent='Please enter your name, a valid phone number and email.'; err.style.display='block'; return; }
    err.style.display='none';
    var btn=f.querySelector('button'); btn.disabled=true; btn.textContent='Sending...';
    fetch('${CFG.formEndpoint}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){ if(!r.ok) throw new Error('bad'); sent=true; conv(LEAD);
        f.style.display='none'; document.getElementById('lp-done').style.display='block';
        card.scrollIntoView({behavior:'smooth',block:'center'}); })
      .catch(function(){ btn.disabled=false; btn.textContent='Request my call back';
        err.innerHTML='Sorry, something went wrong. Please try again or call <a href="${CFG.phoneHref}">${CFG.phoneDisplay}</a>.'; err.style.display='block'; });
  });
})();
</script>
</body>
</html>
`;
}

const ROOT = path.join(__dirname, "..");
const targets = [
  { dir: path.join(ROOT, "site", "lp"), links: { home: "../index.html", privacy: "../privacy.html", terms: "../terms.html", complaints: "../complaints.html" } },
  { dir: path.join(ROOT, "docs"), links: { home: CFG.site + "/", privacy: CFG.site + "/privacy.html", terms: CFG.site + "/terms.html", complaints: CFG.site + "/complaints.html" } },
];
for (const t of targets) {
  fs.mkdirSync(t.dir, { recursive: true });
  for (const p of PAGES) fs.writeFileSync(path.join(t.dir, `${p.slug}.html`), render(p, t.links));
}
fs.writeFileSync(path.join(ROOT, "docs", ".nojekyll"), "");
fs.writeFileSync(path.join(ROOT, "docs", "index.html"), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tide Immigration landing pages</title></head><body style="font-family:system-ui;padding:24px"><h1>Tide Immigration landing pages</h1><ul>${PAGES.map((p) => `<li><a href="${p.slug}.html">${esc(p.service)}</a></li>`).join("")}</ul></body></html>`);
console.log("built", PAGES.length, "pages into site/lp and docs");
