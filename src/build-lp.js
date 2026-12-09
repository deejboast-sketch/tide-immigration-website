/* Google Ads landing pages for Tide Immigration.
   Run: node src/build-lp.js  → writes site/lp/*.html
   The form posts to Tide's n8n ("Tide Landing Page Leads" workflow), which creates the lead in GHL. */
const fs = require("fs");
const path = require("path");

const CFG = {
  formEndpoint: "https://n8n.tideimmigration.co.uk/webhook/tide-lp-lead",
  phoneDisplay: "020 3937 7910",
  phoneHref: "tel:+442039377910",
  waNumber: "447950794242",
  // Google Ads conversion (fill in once the conversion action exists): "AW-XXXXXXXXX" and its label
  adsId: "AW-16884388958",
  leadLabel: "mIAlCI2i6sgdEN6ojfM-",
  callLabel: "",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
};

const PAGES = [
  {
    slug: "sponsor-licence",
    service: "Sponsor Licence",
    title: "Sponsor Licence Applications for UK Employers | Tide Immigration",
    description: "Need a sponsor licence to hire overseas workers? IAA-regulated advisers prepare your application and HR systems. Free initial call: 020 3937 7910.",
    eyebrow: "For UK employers",
    h1: 'Get your <span class="serif">Sponsor Licence</span> right first time',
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
.lp-header{background:var(--navy-950);position:sticky;top:0;z-index:50}
.lp-header .container{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:14px;padding-bottom:14px}
.lp-header .brand{color:#fff}
.lp-hero{background:radial-gradient(1200px 600px at 80% -10%,rgba(26,130,214,.35),transparent 60%),linear-gradient(160deg,var(--navy-950),var(--navy-800));color:#dbe4f7;padding:56px 0 72px}
.lp-hero h1{color:#fff;font-size:clamp(2rem,4.4vw,3.2rem)}
.lp-hero .eyebrow{color:var(--gold-400)}
.lp-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:start}
.lp-lead{font-size:1.12rem;color:#c9d4ec;max-width:620px}
.lp-ticks{list-style:none;padding:0;margin:22px 0 26px;display:grid;gap:12px}
.lp-ticks li{display:flex;gap:12px;align-items:flex-start;color:#eef3ff}
.lp-ticks svg{width:22px;height:22px;flex:none;color:var(--gold-400);margin-top:2px}
.lp-trust{display:flex;flex-wrap:wrap;gap:10px 22px;font-size:.93rem;color:#b8c5e2}
.lp-trust span{display:flex;align-items:center;gap:8px}
.lp-trust svg{width:18px;height:18px;color:var(--gold-400)}
.lp-form{background:#fff;border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);padding:28px;color:var(--text)}
.lp-form h2{font-size:1.45rem;margin-bottom:4px}
.lp-form p.sub{color:var(--muted);font-size:.95rem;margin-bottom:18px}
.lp-form label{display:block;font-weight:600;font-size:.9rem;color:var(--ink);margin:12px 0 6px}
.lp-form input,.lp-form select,.lp-form textarea{width:100%;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid var(--line);border-radius:var(--radius-sm);background:#fff;color:var(--ink)}
.lp-form input:focus,.lp-form select:focus,.lp-form textarea:focus{outline:none;border-color:var(--blue-500);box-shadow:0 0 0 4px var(--blue-100)}
.lp-form textarea{min-height:84px;resize:vertical}
.lp-form .btn{width:100%;justify-content:center;margin-top:18px}
.lp-form .small{font-size:.8rem;color:var(--muted);margin:12px 0 0}
.lp-form .err{display:none;color:#b42318;font-size:.85rem;margin-top:10px}
.lp-hp{position:absolute;left:-5000px;width:1px;height:1px;overflow:hidden}
.lp-done{display:none;text-align:center;padding:24px 6px}
.lp-done .tick{width:64px;height:64px;border-radius:50%;background:#e8f7ee;color:#128c4b;display:grid;place-items:center;margin:0 auto 14px}
.lp-done .tick svg{width:32px;height:32px}
.lp-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.lp-step{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.lp-step b{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--navy-900);color:var(--gold-400);margin-bottom:12px}
.lp-who{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;list-style:none;padding:0}
.lp-who li{display:flex;gap:10px;background:#fff;border:1px solid var(--line);border-radius:var(--radius-sm);padding:14px 16px;color:var(--ink);font-weight:500}
.lp-who svg{width:20px;height:20px;color:var(--blue-600);flex:none;margin-top:3px}
.lp-faq details{background:#fff;border:1px solid var(--line);border-radius:var(--radius-sm);padding:16px 20px;margin-bottom:12px}
.lp-faq summary{cursor:pointer;font-weight:600;color:var(--ink)}
.lp-faq details p{margin:10px 0 0}
.lp-final{background:var(--navy-900);color:#c9d4ec;text-align:center;padding:56px 0}
.lp-final h2{color:#fff}
.lp-final .btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:18px}
.lp-foot{background:var(--navy-950);color:#8d9abb;font-size:.85rem;padding:26px 0}
.lp-foot a{color:#c9d4ec}
.lp-callbar{display:none}
@media (max-width:900px){.lp-grid{grid-template-columns:1fr;gap:30px}.lp-steps{grid-template-columns:1fr}.lp-who{grid-template-columns:1fr}.lp-hero{padding:34px 0 44px}
.lp-callbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;box-shadow:0 -6px 24px rgba(6,18,56,.15);padding:10px;gap:10px}
.lp-callbar a{flex:1;justify-content:center}.lp-foot{padding-bottom:90px}}
@media (max-width:520px){.lp-header .call-text{display:none}}
`;

function gtagHead() {
  if (!CFG.adsId) return "";
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${CFG.adsId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${CFG.adsId}');</script>`;
}

function render(p) {
  const wa = `https://wa.me/${CFG.waNumber}?text=${encodeURIComponent(`Hello Tide Immigration, I'd like advice about ${p.service}.`)}`;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#061238">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,500&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/style.css">
<style>${css}</style>
${gtagHead()}
</head>
<body>
<header class="lp-header">
  <div class="container">
    <a class="brand" href="../index.html" aria-label="Tide Immigration Services">
      <span class="brand-mark">TI</span>
      <span class="brand-text"><span class="brand-name">Tide Immigration</span><span class="brand-sub">Services</span></span>
    </a>
    <a class="btn btn-gold btn-sm js-call" href="${CFG.phoneHref}">${ICON.phone}<span class="call-text">Call </span>${CFG.phoneDisplay}</a>
  </div>
</header>

<main id="main">
<section class="lp-hero">
  <div class="container lp-grid">
    <div>
      <span class="eyebrow">${esc(p.eyebrow)}</span>
      <h1>${p.h1}</h1>
      <p class="lp-lead">${esc(p.lead)}</p>
      <ul class="lp-ticks">${p.bullets.map((b) => `<li>${ICON.check}<span>${esc(b)}</span></li>`).join("")}</ul>
      <div class="lp-trust">
        <span>${ICON.shield}Regulated by the Immigration Advice Authority</span>
        <span>${ICON.pin}Offices in Watford, Slough and Manchester</span>
        <span>${ICON.clock}Online consultations UK-wide</span>
      </div>
    </div>

    <div class="lp-form" id="enquire">
      <form id="lp-form" novalidate>
        <h2>Request a consultation</h2>
        <p class="sub">Tell us a little about your situation and an adviser will call you back.</p>
        <input type="hidden" name="service" value="${esc(p.service)}">
        <div class="lp-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <label for="f-name">Full name *</label>
        <input id="f-name" name="name" autocomplete="name" required>
        <label for="f-phone">Phone number *</label>
        <input id="f-phone" name="phone" type="tel" autocomplete="tel" required>
        <label for="f-email">Email *</label>
        <input id="f-email" name="email" type="email" autocomplete="email" required>
        <label for="f-msg">How can we help? <span style="font-weight:400;color:var(--muted)">(optional)</span></label>
        <textarea id="f-msg" name="message"></textarea>
        <button class="btn btn-gold" type="submit">Request my consultation</button>
        <p class="err" id="lp-err">Please enter your name, a valid phone number and email.</p>
        <p class="small">We'll only use your details to respond to your enquiry. See our <a href="../privacy.html">privacy policy</a>.</p>
      </form>
      <div class="lp-done" id="lp-done" role="status" aria-live="polite">
        <div class="tick">${ICON.check}</div>
        <h2>Thank you, we've got your details</h2>
        <p>An adviser will call you shortly. If you'd rather speak now, call us on <a href="${CFG.phoneHref}" class="js-call">${CFG.phoneDisplay}</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head center"><span class="eyebrow center">How it works</span><h2>Three simple <span class="serif">steps</span></h2></div>
    <div class="lp-steps">
      <div class="lp-step"><b>1</b><h3>Speak to an adviser</h3><p>We listen to your situation and confirm the right route for you.</p></div>
      <div class="lp-step"><b>2</b><h3>We prepare everything</h3><p>You get a clear checklist, and we prepare and check your application in full.</p></div>
      <div class="lp-step"><b>3</b><h3>Submit with confidence</h3><p>We submit your application and keep you updated until a decision is made.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head center"><span class="eyebrow center">Who we help</span><h2>${esc(p.service)} <span class="serif">support</span> for</h2></div>
    <ul class="lp-who">${p.who.map((w) => `<li>${ICON.check}<span>${esc(w)}</span></li>`).join("")}</ul>
  </div>
</section>

<section class="section section-alt">
  <div class="container" style="max-width:860px">
    <div class="section-head center"><span class="eyebrow center">Questions</span><h2>Common <span class="serif">questions</span></h2></div>
    <div class="lp-faq">${p.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>

<section class="lp-final">
  <div class="container">
    <h2>Speak to an immigration adviser <span class="serif">today</span></h2>
    <p>Get clear advice on your ${esc(p.service.toLowerCase())} options from a regulated adviser.</p>
    <div class="btns">
      <a class="btn btn-gold js-call" href="${CFG.phoneHref}">${ICON.phone}Call ${CFG.phoneDisplay}</a>
      <a class="btn btn-ghost" href="#enquire">Request a call back</a>
    </div>
  </div>
</section>
</main>

<footer class="lp-foot">
  <div class="container">
    <p>&copy; ${new Date().getFullYear()} Tide Immigration Services. Regulated by the Immigration Advice Authority. Offices: Iveco House, Watford WD17 1ET · 268 Bath Rd, Slough SL1 4DX · Peter House, Oxford St, Manchester M1 5AN.</p>
    <p><a href="../privacy.html">Privacy policy</a> · <a href="../terms.html">Terms</a> · <a href="../complaints.html">Complaints</a> · <a href="${wa}" rel="noopener">WhatsApp us</a></p>
  </div>
</footer>

<div class="lp-callbar">
  <a class="btn btn-gold btn-sm js-call" href="${CFG.phoneHref}">${ICON.phone}Call now</a>
  <a class="btn btn-navy btn-sm" href="#enquire">Get a call back</a>
</div>

<script>
(function(){
  var ADS='${CFG.adsId}', LEAD='${CFG.leadLabel}', CALL='${CFG.callLabel}';
  function conv(label){ try{ if(ADS && label && window.gtag) gtag('event','conversion',{send_to:ADS+'/'+label}); }catch(e){} }
  document.querySelectorAll('.js-call').forEach(function(a){ a.addEventListener('click', function(){ conv(CALL); }); });
  var f=document.getElementById('lp-form'), err=document.getElementById('lp-err');
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var d={}; new FormData(f).forEach(function(v,k){ d[k]=String(v).trim(); });
    var ok = d.name && d.phone.replace(/\\D/g,'').length>=10 && /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(d.email);
    if(!ok){ err.style.display='block'; return; }
    err.style.display='none';
    var btn=f.querySelector('button'); btn.disabled=true; btn.textContent='Sending...';
    fetch('${CFG.formEndpoint}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .catch(function(){})
      .then(function(){
        conv(LEAD);
        f.style.display='none'; document.getElementById('lp-done').style.display='block';
        document.getElementById('enquire').scrollIntoView({behavior:'smooth',block:'center'});
      });
  });
})();
</script>
</body>
</html>
`;
}

const OUT = path.join(__dirname, "..", "site", "lp");
fs.mkdirSync(OUT, { recursive: true });
for (const p of PAGES) {
  fs.writeFileSync(path.join(OUT, `${p.slug}.html`), render(p));
  console.log("wrote site/lp/" + p.slug + ".html");
}
