# WIXON STUDY — website

Four-page static site (Home, About Us, Services, Contact Us) for WIXON STUDY, a professional training academy.
Plain HTML, CSS and JavaScript — no build step, no framework. Hosted on GitHub Pages.

## Editing

- **Contact details, WhatsApp number, map, social links** → `assets/js/config.js` (one place).
  Until they are filled in and `configured` is set to `true`, the site shows the bracketed
  placeholders and the enquiry form says plainly that nothing has been sent.
- **Training schools and courses** → `assets/data/courses.js` (fills the Contact page selects)
  and the matching block in `services.html` (the static list Google indexes). Keep the two in step.
- **Colours, type, spacing** → the tokens at the top of `assets/css/site.css`.
- **Logo / brand files** → `assets/brand/` (`mark.svg` is the source mark; `favicon.svg`,
  `apple-touch-icon.png`, `icon-192.png` and `og.png` are exported from it; `og-source.html`
  is the source layout for the social card).

## The enquiry form

GitHub Pages serves static files only, so there is no server to store submissions.
The form validates in the browser, then shows the finished enquiry and lets the visitor
send it themselves by WhatsApp or email (or copy it). It never shows a success message
that is not true.

To make it a real database-backed form with an admin view you need a server:

1. **Form backend as a service** — e.g. Formspree, Basin or Google Apps Script writing to a
   Google Sheet. Point the form's `action` at it and add an admin view of the responses.
2. **Own backend** — a small API (Node/PHP/Python) plus a database, on shared hosting
   (Hostinger) or a serverless platform, with the static pages still on GitHub Pages and the
   form posting cross-origin. Needs spam protection and a private admin route.

## Local preview

Open `index.html` directly, or run `python3 -m http.server` in this folder.
