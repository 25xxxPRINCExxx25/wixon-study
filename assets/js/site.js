/* WIXON STUDY — site behaviour */
(function () {
  "use strict";

  var CFG = window.WIXON_CONFIG || {};
  var CONTACT = CFG.contact || {};
  var SCHOOLS = window.WIXON_SCHOOLS || [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------------- header ---------------- */
  var header = $("#siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- mobile drawer ---------------- */
  var menuBtn = $(".menu-btn");
  var drawer = $("#mobileDrawer");
  var lastFocus = null;

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.setAttribute("data-open", open ? "true" : "false");
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("no-scroll", open);
    if (open) {
      lastFocus = document.activeElement;
      var first = drawer.querySelector("a, button");
      if (first) first.focus();
    } else if (lastFocus) {
      lastFocus.focus();
    }
  }
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setDrawer(drawer.getAttribute("data-open") !== "true");
    });
    $$("[data-close-drawer]", drawer).forEach(function (el) {
      el.addEventListener("click", function () { setDrawer(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.getAttribute("data-open") === "true") setDrawer(false);
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- contact details ---------------- */
  function isPlaceholder(v) { return !v || /^\[.*\]$/.test(String(v).trim()); }

  function hydrateContact() {
    $$("[data-contact]").forEach(function (el) {
      var key = el.getAttribute("data-contact");
      if (key === "phone") {
        el.textContent = CONTACT.phoneDisplay || "[Contact Number]";
        if (CONTACT.phoneE164) el.setAttribute("href", "tel:" + CONTACT.phoneE164);
      } else if (key === "email") {
        el.textContent = CONTACT.email || "[Official Email]";
        if (!isPlaceholder(CONTACT.email)) el.setAttribute("href", "mailto:" + CONTACT.email);
      } else if (key === "address") {
        el.textContent = CONTACT.address || "[Institute Address]";
      } else if (key === "website") {
        // The website row is optional: no display value or no href and the whole
        // row (info card or footer item) disappears, instead of advertising the
        // github.io address on a business site.
        var hasSite = !isPlaceholder(CONTACT.websiteDisplay) && CONTACT.websiteHref;
        if (hasSite) {
          el.textContent = CONTACT.websiteDisplay;
          el.setAttribute("href", CONTACT.websiteHref);
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener");
        } else {
          var row = el.closest("li, .info-card");
          if (row) row.hidden = true;
        }
      }
    });

    // WhatsApp buttons
    $$("[data-whatsapp]").forEach(function (el) {
      if (CONTACT.phoneE164) {
        var text = el.getAttribute("data-whatsapp-text") || "Hello WIXON STUDY, I would like to know more about your training programmes.";
        el.setAttribute("href", "https://wa.me/" + String(CONTACT.phoneE164).replace(/[^\d]/g, "") + "?text=" + encodeURIComponent(text));
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
        el.removeAttribute("aria-disabled");
        el.classList.remove("is-disabled");
      } else {
        el.setAttribute("href", "#");
        el.setAttribute("aria-disabled", "true");
        el.classList.add("is-disabled");
        el.addEventListener("click", function (e) { e.preventDefault(); });
      }
    });

    // socials — only render what is configured
    $$("[data-socials]").forEach(function (host) {
      var list = (CFG.socials || {});
      var icons = {
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.19 1.45-2.19 2.96V21h-4z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1z"/></svg>',
        youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2c-.2-1-1-1.8-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.6.4c-1 .2-1.8 1-2 2C2 9 2 12 2 12s0 3 .4 4.8c.2 1 1 1.8 2 2 1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4c1-.2 1.8-1 2-2C22 15 22 12 22 12s0-3-.4-4.8zM10 15.5v-7l6 3.5z"/></svg>'
      };
      var html = "";
      Object.keys(icons).forEach(function (k) {
        var url = list[k];
        if (url) {
          html += '<a href="' + url + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + icons[k] + "</a>";
        }
      });
      host.innerHTML = html;
      if (!html) host.setAttribute("hidden", "hidden");
    });

    // map
    var map = $("[data-map]");
    if (map) {
      if (CONTACT.mapQuery && !isPlaceholder(CONTACT.mapQuery)) {
        var frame = document.createElement("iframe");
        frame.src = "https://www.google.com/maps?q=" + encodeURIComponent(CONTACT.mapQuery) + "&output=embed";
        frame.loading = "lazy";
        frame.referrerPolicy = "no-referrer-when-downgrade";
        frame.title = "WIXON STUDY location";
        map.innerHTML = "";
        map.appendChild(frame);
      }
    }
  }
  hydrateContact();

  /* ---------------- enquiry and application forms ---------------- */
  function setupForm(form, opts) {
    if (!form) return;
    var schoolSel = form.querySelector('[name="school"]');
    var courseSel = form.querySelector('[name="course"]');
    var result = form.querySelector(".result");
    var preview = form.querySelector(".preview");
    var copyState = form.querySelector(".copy-state");

    function slug(v) { return String(v).toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, ""); }

    if (schoolSel && SCHOOLS.length) {
      SCHOOLS.forEach(function (s) {
        var o = document.createElement("option");
        o.value = s.id;
        o.textContent = s.name;
        schoolSel.appendChild(o);
      });
    }

    function fillCourses(schoolId, selected) {
      if (!courseSel) return;
      courseSel.innerHTML = "";
      var blank = document.createElement("option");
      blank.value = "";
      blank.textContent = schoolId ? "Select a course" : "Choose a training school first";
      courseSel.appendChild(blank);
      var school = SCHOOLS.filter(function (s) { return s.id === schoolId; })[0];
      if (!school) return;
      if (school.certification) {
        var c = document.createElement("option");
        c.value = school.certification.title;
        c.textContent = school.certification.title + " (6 months, certificate)";
        if (selected && selected === school.certification.title) c.selected = true;
        courseSel.appendChild(c);
      }
      school.courses.forEach(function (c) {
        var o = document.createElement("option");
        o.value = c;
        o.textContent = c;
        if (selected && selected === c) o.selected = true;
        courseSel.appendChild(o);
      });
      var unsure = document.createElement("option");
      unsure.value = "Not sure yet";
      unsure.textContent = "Not sure yet";
      courseSel.appendChild(unsure);
    }

    if (schoolSel) {
      schoolSel.addEventListener("change", function () { fillCourses(schoolSel.value, null); });
    }

    // prefill from ?school=…&course=…  (school accepts an id, a number or a slug like "procurement")
    var params = new URLSearchParams(window.location.search);
    var qSchool = params.get("school");
    var qCourse = params.get("course");
    var match = null;
    if (qSchool) {
      var qs = slug(qSchool);
      match = SCHOOLS.filter(function (s) {
        return s.id === qSchool || s.num === qSchool || slug(s.navName).indexOf(qs) === 0;
      })[0];
    }
    if (match && schoolSel) {
      schoolSel.value = match.id;
      fillCourses(match.id, qCourse);
    } else {
      fillCourses("", null);
    }

    var allRules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your full name."; },
      mobile: function (v) {
        var digits = v.replace(/[^\d]/g, "");
        if (!digits) return "Please enter your mobile number.";
        if (digits.length === 12 && digits.indexOf("91") === 0) digits = digits.slice(2);
        if (digits.length !== 10) return "Enter a 10-digit mobile number.";
        if (!/^[6-9]/.test(digits)) return "Enter a valid Indian mobile number.";
        return "";
      },
      email: function (v) {
        if (!v.trim()) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address.";
      },
      school: function (v) { return v ? "" : "Choose the training school you are interested in."; },
      course: function (v) { return v ? "" : "Choose a course, or pick “Not sure yet”."; },
      qualification: function (v) { return v ? "" : "Choose your highest qualification."; },
      mode: function (v) { return v ? "" : "Choose a preferred learning mode."; }
    };

    var rules = {};
    Object.keys(allRules).forEach(function (k) { if (form.elements[k]) rules[k] = allRules[k]; });

    function fieldWrap(el) { return el.closest(".field"); }

    function validateField(el) {
      var rule = rules[el.name];
      if (!rule) return true;
      var msg = rule(el.value);
      var wrap = fieldWrap(el);
      var err = wrap ? wrap.querySelector(".err") : null;
      if (wrap) wrap.setAttribute("data-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
      return !msg;
    }

    $$("input, select, textarea", form).forEach(function (el) {
      if (!rules[el.name]) return;
      el.addEventListener("blur", function () { if (el.value) validateField(el); });
      el.addEventListener("input", function () {
        var wrap = fieldWrap(el);
        if (wrap && wrap.getAttribute("data-invalid") === "true") validateField(el);
      });
      el.addEventListener("change", function () { if (el.tagName === "SELECT") validateField(el); });
    });

    function compose(d) {
      var school = SCHOOLS.filter(function (s) { return s.id === d.school; })[0];
      var lines = [opts.title, ""];
      opts.fields.forEach(function (f) {
        var v = f.key === "school" ? (school ? school.name : d.school) : d[f.key];
        if (v) lines.push(f.label + ": " + v);
      });
      if (d.message) lines.push("", "Message: " + d.message);
      return lines.join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      Object.keys(rules).forEach(function (k) { if (!validateField(form.elements[k])) ok = false; });
      if (!ok) {
        var bad = form.querySelector('[data-invalid="true"] input, [data-invalid="true"] select, [data-invalid="true"] textarea');
        if (bad) bad.focus();
        if (result) result.setAttribute("data-show", "false");
        return;
      }

      var d = {};
      Object.keys(rules).forEach(function (k) { d[k] = String(form.elements[k].value || "").trim(); });
      d.message = form.elements.message ? form.elements.message.value.trim() : "";

      var text = compose(d);
      if (preview) preview.textContent = text;

      var canWhatsApp = !!CONTACT.phoneE164;
      var canEmail = !isPlaceholder(CONTACT.email);
      var wa = form.querySelector('[id="handoffWhatsApp"]');
      var mail = form.querySelector('[id="handoffEmail"]');
      var hint = form.querySelector('[id="handoffHint"]');
      var subject = opts.subject + " (" + d.name + ")";

      if (wa) {
        if (canWhatsApp) {
          wa.hidden = false;
          wa.setAttribute("href", "https://wa.me/" + String(CONTACT.phoneE164).replace(/[^\d]/g, "") + "?text=" + encodeURIComponent(text));
          wa.setAttribute("target", "_blank");
          wa.setAttribute("rel", "noopener");
        } else {
          wa.hidden = true;
        }
      }
      if (mail) {
        if (canEmail) {
          mail.hidden = false;
          mail.setAttribute("href", "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text));
        } else {
          mail.hidden = true;
        }
      }
      if (hint) {
        hint.hidden = canWhatsApp || canEmail;
        hint.textContent = "The academy's phone number and email are not set up on this site yet, so there is nowhere to send this from the page. Copy the " + opts.noun + " above and send it to WIXON STUDY directly. Nothing has been submitted.";
      }
      if (copyState) copyState.textContent = "";
      if (result) {
        result.setAttribute("data-show", "true");
        result.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    var copyBtn = form.querySelector('[id="copyEnquiry"]');
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = preview ? preview.textContent : "";
        function done() { if (copyState) copyState.textContent = "Copied. Paste it into WhatsApp or an email."; }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (err) { if (copyState) copyState.textContent = "Select the text above and copy it manually."; }
          document.body.removeChild(ta);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else {
          fallback();
        }
      });
    }
  }

  setupForm(document.getElementById("enquiryForm"), {
    title: "Enquiry — WIXON STUDY",
    subject: "Enquiry — WIXON STUDY",
    noun: "enquiry",
    fields: [
      { key: "name", label: "Name" },
      { key: "mobile", label: "Mobile" },
      { key: "email", label: "Email" },
      { key: "school", label: "Training school" },
      { key: "course", label: "Course" },
      { key: "mode", label: "Preferred learning mode" }
    ]
  });

  setupForm(document.getElementById("applyForm"), {
    title: "Application — WIXON STUDY",
    subject: "Application — WIXON STUDY",
    noun: "application",
    fields: [
      { key: "name", label: "Name" },
      { key: "mobile", label: "Mobile" },
      { key: "email", label: "Email" },
      { key: "school", label: "Training school" },
      { key: "course", label: "Course" },
      { key: "qualification", label: "Highest qualification" },
      { key: "mode", label: "Preferred learning mode" }
    ]
  });

  /* ---------------- services jump nav ---------------- */
  var jump = $(".jump");
  if (jump && "IntersectionObserver" in window) {
    var links = $$("a", jump);
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- footer year ---------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
