# LUMEN — Dental Studio Framework

A **premium, "expensive-looking"** dental-office template: three.js mesh-grid-pulse hero, scroll reveals, 3D tilt cards, an interactive **"Find Your Care" finder** (pick a reason for visiting → see matching services → pre-fill the appointment form), honest pricing cards, team profiles, and patient reviews. Pure HTML/CSS/JS — no build step, hosts free on GitHub Pages.

Cool near-black + mint-teal aesthetic with Fraunces serif display type (self-hosted). Works for general and family dentists, cosmetic dentistry studios, and multi-dentist clinics.

> Fifth framework built on the **PowerStudio premium playbook** —
> `PowerStudio/Playbooks/Expensive-Website-Playbook.md`. The reusable `fx.js`
> effects library is copied verbatim from the playbook; the hero adds a new
> scene recipe: **mesh-grid pulse** (precision / clean-tech verticals).

## Features

- **three.js hero** — a slow-rotating low-poly wireframe sphere with a soft pulsing glow, cursor parallax (`three-scene.js`, loaded from a local `vendor/three.module.js`). All motion is a pure function of time, so promo-video capture is deterministic. Falls back to a static gradient on reduced-motion or if WebGL/the local module is unavailable.
- **fx.js effects library** — scroll reveals with stagger, animated stat counters, 3D tilt cards with glare, magnetic buttons, parallax office strip, marquee, header scroll state.
- **"Find Your Care" finder (signature feature)** — six reason-for-visit chips (`CATEGORIES` array); picking one filters the `SERVICES` array into match cards, and "Ask about this at my visit" pre-fills and scrolls to the appointment form. Turns browsers into booked patients.
- **Services grid** — six cards with category tags, honest from-pricing, duration, and a short note (`SERVICES` array drives both the grid and the finder).
- **Team** — lead dentist, associate dentist, and registered hygienist profile cards (`TEAM` array).
- **Appointment form** — reason for visit, preferred day/time, new vs. existing patient, insurance, and notes, wired to Web3Forms (`🦷 NEW APPOINTMENT REQUEST`), honeypot, mailto fallback. The notes field is explicit that detailed medical history belongs at the appointment, not in the form.
- **Visit section** — hours (`OFFICE_HOURS` array), location, contact, Google Map with styled address fallback.
- **Dentist JSON-LD**, mobile responsive, ARIA-labelled, keyboard friendly.

## Personalising for a client

1. **Brand & colours** — edit `:root` tokens in `styles.css` (`--brand` mint-teal can become another cool accent; keep the near-black base for the "precision clinic" read).
2. **Business info** — name, hours, address, phone, JSON-LD, and map `q=` address in `index.html`.
3. **Services & prices** — the `SERVICES` array in `app.js` is the whole menu: names, from-prices, durations, and which categories each service answers. The finder updates automatically.
4. **Categories** — rename or re-slice the `CATEGORIES` chips to match what the practice actually gets asked about.
5. **Team / Reviews / Hours** — each is one array in `app.js`. Real staff portraits sell this site — a natural PowerStudio photography upsell.
6. **Fonts** — Fraunces is self-hosted via `@fontsource`; swap the `assets/fonts/*.woff2` files and `--font-head` token to re-voice the brand.

## Local preview

```bash
python3 -m http.server 5730   # then open http://localhost:5730
```

## Lead delivery

1. Get a FREE key at [web3forms.com](https://web3forms.com) using the **client's email**.
2. Paste it into `CONFIG.web3formsKey` in `app.js`.
3. Set `CONFIG.ownerEmail`, `CONFIG.businessName`, and `CONFIG.phone`.
4. Test from the live site and confirm the `🦷 NEW APPOINTMENT REQUEST` email arrives.

Free tier = 250 submissions/month per key. **Fallback:** with no key set, the form opens the visitor's email app (mailto) so no lead is lost.

## Performance notes

- three.js (~1.2 MB) loads as a deferred ES module from the site's own `vendor/` folder — the page renders fully before it arrives, and nothing is fetched from a third-party CDN.
- The scene pauses off-screen/hidden-tab, drops facet density on small screens, caps DPR at 2, and honours `prefers-reduced-motion`.
- Below-fold sections use `content-visibility: auto` (`.cv-auto`), and every image carries `decoding="async"`.

## Hosting

Deployed as a static GitHub Pages site — push the folder to its own public repo and enable Pages from the `main` branch root. No build step, no server.

## Selling this template

Premium-tier demo — position against $5–10k agency builds. Dental practices live or die on a full appointment book, yet most local clinic sites bury pricing and make patients call to find out what anything costs. The finder gives anxious patients a "what actually happens, and what does it cost" answer before they ever pick up the phone, and the appointment form lands every request straight in the practice's inbox. Disclaimer to keep: prices are "from" prices confirmed at the visit.

### Selling this site — checklist

- [ ] Swap `CONFIG.web3formsKey` in `app.js` for the client's real Web3Forms key
- [ ] Set `CONFIG.ownerEmail`, `CONFIG.businessName`, `CONFIG.phone` to the client's real details
- [ ] Replace the business name, address, phone, email and JSON-LD block in `index.html`
- [ ] Replace the map `q=` address in the Visit section
- [ ] Confirm `SERVICES` pricing and durations with the client — these are promises, not placeholders
- [ ] Replace `TEAM` with real staff names, roles, bios and (ideally) real photos
- [ ] Replace `REVIEWS` with real patient testimonials (with permission)
- [ ] Set real `OFFICE_HOURS`
- [ ] Edit `site.json` for the client's real business details, then re-run `python3 ../_compliance-kit/build.py .`
- [ ] Have the client read and approve every legal page before launch
- [ ] Set `"demo": false` in `site.json` once it's live (already the default here)

## Legal pages, consent & accessibility (PowerStudio compliance kit)

Settings live in `site.json`. After editing it, rebuild the legal pages:

```bash
python3 ../_compliance-kit/build.py .
```

- **Pages:** `privacy.html`, `terms.html`, `cookies.html`, `booking-policy.html`, `accessibility.html`, all linked in the footer with a **Cookie settings** button. No `refund-policy.html` — refunds are disabled for this vertical (dental practices bill for services rendered, not refundable goods).
- **Cookie consent:** an opt-in banner where "Reject" is as prominent as "Accept", plus a preferences dialog (`consent.js`).
- **Forms:** the appointment form has a required, unticked privacy-consent checkbox (added by `form-consent.js`), plus a separate, unticked marketing opt-in (CASL). Each submission email includes the consent and its timestamp, which is your record of consent. The notes field also tells patients not to put medical history in the form.
- **Map:** the Google Map only loads after consent. Until then there's a "Load the map" placeholder with an "Open in Google Maps" link.
- **Motion:** a "Pause motion" button stops the 3D hero, the marquee and looping video (WCAG 2.2.2). Motion starts paused if the visitor has reduced motion turned on.
- **three.js** is self-hosted in `vendor/` instead of loaded from a CDN.
- **Fonts** are self-hosted (`fonts.css`, `assets/fonts/`), so the site makes no Google requests.
- **Modals and drawers** (`dialog-a11y.js`): focus moves in when they open, Tab stays inside, Esc closes them, focus returns to where you were, and the page behind can't be reached.
- **Accessibility:** built to pass an automated axe scan (WCAG 2.2 AA + best practices) with 0 violations, on desktop and mobile, on the home page and every legal page.

**Before going live:** the client must read and approve every policy (they're plain-language templates, not legal advice). Replace the placeholder business details and any sample testimonials. Set `"demo"` correctly in `site.json`, then rebuild.

## Photo credits (Pexels, free to use)

All photos are real Pexels stock photography, pinned by direct CDN URL in `PEXELS_PHOTOS` in `app.js` — no runtime API calls, no key needed to view the site.

| Query | Photo ID | Photographer |
|---|---|---|
| dental office interior | 6812461 | Pavel Danilyuk |
| dental checkup cleaning | 5622270 | Gustavo Fring |
| teeth whitening | 5622271 | Gustavo Fring |
| invisalign clear aligners | 35000852 | tuan dang quoc |
| emergency dental care | 4269694 | Cedric Fauntleroy |
| cosmetic bonding veneers | 6627571 | kaboompics |
| kids dentist checkup | 8260438 | MM Dental |
| female dentist portrait | 31043312 | Manuel Toledo |
| male dentist portrait | 6812464 | Pavel Danilyuk |
| dental hygienist portrait | 4687340 | Polina Zimmerman |
