# ateh_portfolio — build plan

`ateh_portfolio/` — a static recreation + upgrade of **https://ateh.carrd.co/** (Ateh Ugoji, "Cinematic Web3 Content creator"). Source content is taken verbatim from the live Carrd page; the *planning style* is taken from `lumi/docs/agent.md` (layered `##` sections per file, numbered flows with inline rationale, tables, then quirks/risks). **No Lumi code, config, or content is carried over.**

Process this plan follows (from the AGENTS.md working process): audit the source first → numbered, independently verifiable steps → then execute. **Nothing is built until this plan is approved.**

---

## 0. Source audit — what the Carrd site actually is (verified by fetch, 2026-10-21)

A **single-screen landing page** (no nav, no other routes, `color-scheme: light only`).

| Element | Exact value from source |
|---|---|
| `<title>` | `Ateh's Portfolio` |
| Meta description / OG | `I make videos that makes people feel something, Ateh Ugoji portfolio` |
| OG image | `https://ateh.carrd.co/assets/images/card.jpg` (1280×800, jpeg) |
| Canonical | `https://ateh.carrd.co` — `twitter:card = summary_large_image` |
| Font | `Inter` (400/700, normal + italic) via Google Fonts; one mono block uses `'Lucida Console','Courier New',monospace`; Arial fallback |
| Hero background | `linear-gradient(58deg, #000000 0%, #1A4757 100%)` + dark overlay `linear-gradient(0deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 100%)` |
| Portrait | `assets/images/image02.jpg` (hero photo, `<img>` with empty alt) |
| Play motif | inline SVG — white circle stroke + triangle (video play button), as a `background-image` |
| Accent gradient | `linear-gradient(30deg, #A464A1 15%, #3B5DAD 85%)` (primary button) |
| H2 #1 | **Ateh Ugoji** / *Cinematic Web3 Content creator* |
| H2 #2 | **Video Edits** + **strategy** for startup founders who needs videos that sticks. |
| H2 #3 | CTA block — `Email (Alt)` + `Work with Ateh` |
| Button: X | `https://x.com/AtehOfficial/` (label rendered twice: "X") |
| Button: Download CV | `href="#"` — **dead link, no file behind it** |
| Button: Email (Alt) | `mailto:ugojichukwuladi@gmail.com` (Cloudflare email-obfuscated in source) |
| Footer | `Made with Carrd` → `https://carrd.com/build?ref=auto` |

### 0b. What is broken / half-finished (critique before building)

1. **`Download CV` points to `#`** — promised action, no artifact. Plan must either supply `cv.pdf` or drop the button.
2. **Copy typo** in the headline: "for startup founders who needs videos that sticks" (grammar). Plan keeps the *voice*, fixes agreement → "who need videos that stick" (flagged as an edit, not silent).
3. **Portrait has an empty `alt=""`** — the one meaningful image on the page is unnamed for screen readers.
4. **No work samples** — a video editor's portfolio with zero videos is the core gap; the rebuild's main job.
5. **Single screen, no `og:url`-style share control of its own** — fine for Carrd, but the new site must own its meta.
6. **Email is plain-visible** — acceptable (it's public on the source site already), but plan offers a `mailto:` + optional copy-to-clipboard instead of printing the address.
7. **Not in scope, stated up front:** this plan will NOT solve hosting, a domain move off `ateh.carrd.co`, analytics/cookies, or video hosting costs — see §8.

---

## 0c. Decisions locked in (user-confirmed, 2026-10-21)

0. **Design direction overridden twice (final: 2026-10-21):** (a) user first requested the **Raza North** white minimal style, then (b) superseded it with the **Z Fellows (zfellows.com) design language** — that is what ships now: fonts **Inter / Inter Tight / Outfit** (Google Fonts), colors **cream `#FCF9EF` bg · ink `#0e1116` · muted `#5d6470` · brand blue `#2067FF`**, section chips, pill buttons, sticky glass navbar, blue radial-gradient section, blue CTA band, footer links. The portrait slot is the **Z Fellows video-card layout**: smiling-poster thumbnail + blue play button → lightbox modal. **Video source final (2026-10-21):** a **local `assets/intro.mp4`** (user-supplied `video onscript.mp4`, 6.8 MB, 1280×720, 63 s) played via native `<video controls autoplay playsinline>` — the earlier TikTok `player/v1/` iframe embed was replaced because local is more reliable; the TikTok link (`@ateh.1ne_/video/7663583332134948103`) remains only as the "watch on TikTok" caption link. The video-card preview (2026-10-22, user request) is **the video's own first frame** everywhere: the card thumbnail is the `<video>` element itself (`preload="auto" muted playsinline`, frame renders natively — no extracted poster file needed, works offline) and the modal player carries **no poster**, so it opens on frame one. The old smiling-Carrd-still poster was removed. Content from §0 unchanged.

1. **Plan only — no code written yet.** Build starts on explicit go-ahead.
2. **Blocked items → placeholders, clearly marked:** CV button ships hidden/`aria-disabled` with an HTML comment until a PDF is supplied; work section ships labeled placeholder cards (`<!-- PLACEHOLDER: replace with real edits -->`) until real videos arrive. No dead `href="#"` either way.
3. **Headline grammar gets fixed** → "…startup founders who need videos that stick.", with the original Carrd wording preserved in an adjacent HTML comment.

---

## 1. Constraints & stack decision

1. **Plain static site: `index.html` + `styles.css` + `script.js` + `assets/`.** No framework, no build step, no `package.json` — (Why: a one-page portfolio has no state worth a bundler; it opens with a double-click and deploys to any static host, which is what Carrd was doing for free).
2. **All content for the site comes from the source table in §0** unless explicitly marked *placeholder* below. Nothing invented about Ateh's clients, stats, or credits.
3. **Design tokens copied from source, not re-invented:** `#000000 → #1A4757` hero gradient, `#A464A1 → #3B5DAD` button gradient, Inter, light theme.
4. **Files created (this folder):**

   | File | Role |
   |---|---|
   | `PLAN.md` | this document |
   | `index.html` | the whole page (semantic sections, §2) |
   | `styles.css` | tokens + layout + responsive (§3) |
   | `script.js` | reveal-on-scroll, email copy, mobile nav (§4) |
   | `assets/` | portrait, OG card, CV, video posters/thumbnails (§5) |

---

## 2. `index.html` — the page skeleton

Build order (each step independently verifiable by opening the file in a browser):

1. **`<head>`** — charset, viewport, `<title>Ateh Ugoji — Cinematic Web3 Content Creator</title>`, the source meta description verbatim, `theme-color`, **self-hosted-relative OG tags** pointing at `assets/card.jpg`, canonical left as a TODO for whatever domain it lands on. Inter loaded from Google Fonts with `preconnect`. (Why: keeps the source's SEO contract while not hardcoding someone else's domain.)
2. **`<header>` / hero** — full-viewport section on the source's `58deg #000000→#1A4757` gradient + the dark overlay, portrait `assets/portrait.jpg` with **descriptive alt** (`Ateh Ugoji, cinematic content creator`), the play-button SVG as the section motif. Contains H2#1 (`Ateh Ugoji` + *Cinematic Web3 Content creator*) and the CTA row: **Work with Ateh** (gradient button, `mailto:`), **X** (`https://x.com/AtehOfficial/`), **Download CV** (hidden/`aria-disabled` + comment until `assets/cv.pdf` exists — §0c-2, never `href="#"`).
3. **Headline band (H2#2)** — source copy with the grammar fix from §0b-2 applied, `Video Edits` and `strategy` kept bold. Optionally a *retain-original* HTML comment next to it so the fix is reviewable.
4. **`<section id="work">` — Selected Work.** Placeholder video cards (title, role "Edit + Strategy", 16:9 poster, play affordance) — **clearly marked `<!-- PLACEHOLDER: replace with real edits -->`**, because §0 shows no real samples exist to copy. Layout is a responsive grid (§3-4).
5. **`<section id="services">`** — two offer cards derived straight from H2#2: *Video Edits* and *Strategy for startup founders*. No pricing, no claims.
6. **`<section id="about">`** — short bio block: name, the one-line descriptor, the "makes people feel something" line from the source meta description.
7. **`<section id="contact">`** — repeat CTA row (Work with Ateh / X / Email), email rendered as a `mailto:` link rather than raw text (§0b-6).
8. **`<footer>`** — © Ateh Ugoji + no "Made with Carrd" (this isn't Carrd anymore). Optional "Built from ateh.carrd.co" note.
9. **Skip-link + landmark roles + one `<h1>`** (the name), with the source's two `<h2>` demoted appropriately — (Why: source has three `<h2>` and **no `<h1>`**, an SEO/a11y gap worth fixing while keeping the visual hierarchy identical).

---

## 3. `styles.css` — tokens, layout, responsive

1. **`:root` tokens** lifted verbatim from §0: `--hero-gradient: linear-gradient(58deg,#000000 0%,#1A4757 100%)`, `--hero-overlay`, `--cta-gradient: linear-gradient(30deg,#A464A1 15%,#3B5DAD 85%)`, `--font-sans: 'Inter', Arial, sans-serif`, `--font-mono: 'Lucida Console','Courier New',monospace`, spacing scale.
2. **Reset** (margin/padding/box-sizing, `color-scheme: light`) — mirrors the source's own reset so the page starts from the same baseline.
3. **Hero** — min-height `100svh`, gradient + overlay via layered `background-image`, portrait positioned as the source does (foreground figure over the gradient), play-button SVG motif, CTA row as flex that wraps on narrow screens.
4. **Sections** — max-width container, vertical rhythm, the work grid `repeat(auto-fit, minmax(280px, 1fr))`.
5. **Components** — gradient primary button (hover: slight lift + brightness), ghost secondary button, work card (poster + caption overlay), footer.
6. **Responsive** — breakpoints at 900px and 560px; hero type scales with `clamp()`; nothing overflows at 320px.
7. **`@media (prefers-reduced-motion: reduce)`** — disable reveals/transitions (mandatory, not optional).

---

## 4. `script.js` — minimal, progressive

1. **Reveal-on-scroll** via `IntersectionObserver`, guarded so the page is fully readable with JS disabled (elements default to visible in CSS; JS only adds the pre-reveal state). (Why: portfolio must survive JS-off/blocked.)
2. **Email copy button** — writes the address to clipboard, announces via `aria-live` (optional nicety for the `Email (Alt)` affordance).
3. **No router, no dependencies, no tracking.**

---

## 5. `assets/` — content acquisition

1. **Download from source:** `assets/images/image02.jpg` → `assets/portrait.jpg`; `assets/images/card.jpg` → `assets/card.jpg` (OG). (Why local: hotlinking `ateh.carrd.co` makes this rebuild depend on Carrd staying up.)
2. **`assets/cv.pdf`** — **must be supplied by the user**; until then the CV button ships hidden/`aria-disabled` with an HTML comment (decision §0c-2). Do not ship a dead `#` link (§0b-1).
3. **Work posters** — placeholder images (or none, with a styled gradient poster) until real edits are provided; every placeholder labeled in the HTML.
4. **Favicon** — derive from the play-button SVG in §0 (inline `data:` favicon or `favicon.svg`).

---

## 6. SEO / meta / share

1. Meta description = source string verbatim.
2. OG/Twitter tags with `assets/card.jpg`, correct dimensions (1280×800).
3. `canonical` = left as a clearly-marked placeholder (target domain unknown — not guessed).
4. JSON-LD `Person` schema: name "Ateh Ugoji", jobTitle "Cinematic Web3 Content Creator", sameAs `https://x.com/AtehOfficial/`.

---

## 7. Verification checklist (run after build — one line each, all must pass)

1. `index.html` opens standalone (double-click, no server) with zero console errors.
2. 320 / 560 / 900 / 1440 px — no horizontal scroll.
3. Every `<a>` has a real destination: **no `href="#"` anywhere** (grep check).
4. Exactly one `<h1>`; heading order not skipped.
5. Lighthouse a11y ≥ 95 (alt text, contrast on `#1A4757`/white, focus states).
6. `prefers-reduced-motion` kills all animation.
7. JS disabled → page still complete and navigable.
8. OG image renders in a share-preview validator.
9. Copy diff vs §0: only the two sanctioned changes (grammar fix, footer credit) differ from source text.

---

## 8. Risks / what this plan will NOT solve

- **Hosting & domain** — deploy target (Netlify / Vercel / GitHub Pages / Carrd replacement) is undecided; `canonical` stays a placeholder because of it.
- **Real work samples** — placeholders ship until Ateh provides video links/files; the site will look finished but contain zero real edits (biggest honest gap).
- **CV file** — blocked on the user's PDF.
- **Email obfuscation** — the source used Cloudflare's `cdn-cgi` protection; a static file has none, so the address is scrapeable (it already is, on the source site).
- **Video hosting** — no strategy chosen (YouTube embed vs self-host vs Vimeo); work cards are link-only until that's decided.

## 9. Quirks found in the source (verified, not speculative)

- The X button label is **"X" doubled** in the DOM (`XX`) — one is the icon glyph, one the text; don't reproduce it as literal "XX".
- The source ships **three `<h2>` and zero `<h1>`**.
- `Download CV` has `href="#"` while `Email (Alt)` is a real `mailto:` — one of the two CTAs was never wired.
- The mono font stack exists in the CSS but the visible page has no obvious monospace text — likely a Carrd default; we carry the token but don't invent usage for it.
- Everything is `color-scheme: light only` — dark mode is deliberately out of scope for v1 (matches source).
- **TikTok player quirk (2026-10-21):** `tiktok.com/player/v1/<id>` renders black/stuck unless it gets the *full* oEmbed query (`?embed_from=oembed&music_info=1&description=1&autoplay=1&muted=1`) — a trimmed `?autoplay=1&muted=1` loads the chrome (avatar, counts) but never the video stream. Also: TikTok's CSP emits a harmless `accelerometer … permissions policy` console error from *inside* their iframe — not ours, ignore it.
