/* Tide Immigration Services — site interactions */
(function () {
  "use strict";
  var WA_NUMBER = "442046215752";
  var EMAIL = document.documentElement.getAttribute("data-email") || "";

  var header = document.querySelector(".site-header");
  var body = document.body;

  /* Sticky header shadow */
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mega menus */
  var desktop = window.matchMedia("(min-width: 1025px)");
  var dropItems = document.querySelectorAll(".nav-menu > li.has-mega");
  function closeAll(except) {
    dropItems.forEach(function (li) {
      if (li !== except) {
        li.classList.remove("open");
        var b = li.querySelector(".nav-link");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }
  dropItems.forEach(function (li) {
    var btn = li.querySelector(".nav-link");
    var timer;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !li.classList.contains("open");
      closeAll(li);
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    li.addEventListener("mouseenter", function () {
      if (!desktop.matches) return;
      clearTimeout(timer);
      closeAll(li);
      li.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    });
    li.addEventListener("mouseleave", function () {
      if (!desktop.matches) return;
      timer = setTimeout(function () {
        li.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }, 160);
    });
  });
  document.addEventListener("click", function (e) {
    if (desktop.matches && !e.target.closest(".has-mega")) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeAll(); setNav(false); }
  });

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var backdrop = document.querySelector(".nav-backdrop");
  function setNav(open) {
    body.classList.toggle("nav-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
    body.style.overflow = open ? "hidden" : "";
  }
  if (toggle) toggle.addEventListener("click", function () { setNav(!body.classList.contains("nav-open")); });
  if (backdrop) backdrop.addEventListener("click", function () { setNav(false); });
  desktop.addEventListener && desktop.addEventListener("change", function () { setNav(false); closeAll(); });

  /* Tabs */
  document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
    var tabs = wrap.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i); });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          var n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          select(n); tabs[n].focus();
        }
      });
    });
    function select(idx) {
      tabs.forEach(function (t, j) {
        var on = j === idx;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    }
  });

  /* FAQ accordion */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = !item.classList.contains("open");
      item.classList.toggle("open", open);
      q.setAttribute("aria-expanded", String(open));
    });
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Office open / closed status (UK time, Mon–Fri 09:00–18:00, Sat 10:00–14:00) */
  var statusEls = document.querySelectorAll("[data-office-status]");
  if (statusEls.length) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ""; };
      var day = get("weekday"), mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
      var open = false;
      if (["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(day) > -1) open = mins >= 540 && mins < 1080;
      if (day === "Sat") open = mins >= 600 && mins < 840;
      statusEls.forEach(function (el) {
        el.classList.toggle("closed", !open);
        var label = el.querySelector("span");
        if (label) label.textContent = open ? "Advisers available now" : "Office closed — WhatsApp us anytime";
      });
    } catch (e) { /* keep default text */ }
  }

  /* WhatsApp bubble hint */
  var waFloat = document.querySelector(".wa-float");
  if (waFloat && !sessionStorage.getItem("waHintSeen")) {
    setTimeout(function () {
      waFloat.classList.add("show-bubble");
      setTimeout(function () { waFloat.classList.remove("show-bubble"); sessionStorage.setItem("waHintSeen", "1"); }, 6000);
    }, 4000);
  }

  /* Enquiry form → WhatsApp or email */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var serviceName = function () {
      var sel = form.querySelector("select[name=service]");
      return sel && sel.value ? sel.options[sel.selectedIndex].text : "";
    };
    var buildMessage = function () {
      var d = new FormData(form);
      var lines = [
        "Hello Tide Immigration, I would like some advice.",
        "",
        "Name: " + (d.get("name") || ""),
        "Phone: " + (d.get("phone") || ""),
        d.get("email") ? "Email: " + d.get("email") : null,
        "Service: " + (serviceName() || "Not sure yet"),
        d.get("message") ? "" : null,
        d.get("message") ? String(d.get("message")) : null
      ].filter(function (l) { return l !== null; });
      return lines.join("\n");
    };
    var validate = function () {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.value.trim() !== "" && (!input.checkValidity || input.checkValidity());
        field.classList.toggle("invalid", !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      return ok;
    };
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () { var f = el.closest(".field"); if (f) f.classList.remove("invalid"); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var via = (e.submitter && e.submitter.value) || "whatsapp";
      var msg = buildMessage();
      if (via === "email" && EMAIL) {
        var d = new FormData(form);
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Website enquiry — " + (serviceName() || "General")) + "&body=" + encodeURIComponent(msg);
      } else {
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      }
    });
  }

  /* Pre-select service from ?service= */
  var params = new URLSearchParams(window.location.search);
  var svc = params.get("service");
  var select = document.getElementById("f-service");
  if (svc && select) {
    Array.prototype.forEach.call(select.options, function (o) { if (o.value === svc) select.value = svc; });
  }

  /* Year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

/* Booking: load the GHL calendar for the chosen meeting type */
(function () {
  var opts = document.querySelectorAll(".book-opt");
  var panes = document.querySelectorAll(".book-pane");
  if (!opts.length || !panes.length) return;
  var wrap = panes[0].parentNode;
  /* GHL's own embed helper keeps each calendar the right size */
  var resizerReady = false, queue = [];
  var resizerLoaded = false;
  function withResizer(fn) {
    if (resizerLoaded) return fn(resizerReady);
    queue.push(fn);
    if (queue.length > 1) return;
    var s = document.createElement("script");
    s.src = "https://link.msgsndr.com/js/form_embed.js";
    s.onload = s.onerror = function () { resizerLoaded = true; resizerReady = !!window.iFrameResize; var q = queue; queue = []; q.forEach(function (f) { f(resizerReady); }); };
    document.head.appendChild(s);
  }
  function pick(btn, scroll) {
    var key = btn.getAttribute("data-key");
    opts.forEach(function (o) { var on = o === btn; o.classList.toggle("active", on); o.setAttribute("aria-checked", on ? "true" : "false"); });
    panes.forEach(function (p) {
      var on = p.getAttribute("data-key") === key;
      p.classList.toggle("is-hidden", !on);
      if (on && !p.getAttribute("data-loaded")) {
        p.setAttribute("data-loaded", "1");
        withResizer(function (ok) {
          var f = document.createElement("iframe");
          f.className = "book-iframe";
          f.title = p.getAttribute("data-title");
          f.setAttribute("scrolling", "no");
          f.id = p.getAttribute("data-src").split("/").pop() + "_" + Date.now(); /* GHL matches its calendar by this id */
          f.src = p.getAttribute("data-src");
          p.appendChild(f);
          if (ok) { try { window.iFrameResize({ checkOrigin: false }, f); } catch (err) {} }
        });
      }
    });
    wrap.classList.add("has-choice");
    if (scroll) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  /* GHL tells us how tall the calendar is */
  window.addEventListener("message", function (e) {
    if (resizerReady || !/leadconnectorhq|msgsndr/.test(e.origin)) return;
    var d = e.data, h = 0;
    if (Array.isArray(d) && d[0] === "highlevel.setHeight" && d[1]) h = d[1].height;
    if (!h) return;
    document.querySelectorAll(".book-iframe").forEach(function (f) {
      if (f.contentWindow === e.source) { f.style.height = (h + 10) + "px"; f.style.minHeight = "0"; }
    });
  });
  opts.forEach(function (btn) {
    btn.addEventListener("click", function () { pick(btn, true); });
  });
  var want = (location.hash.split("-")[1] || new URLSearchParams(location.search).get("meeting") || "").toLowerCase();
  opts.forEach(function (btn) { if (btn.getAttribute("data-key") === want) pick(btn, false); });
})();
