# Ateh Ugoji — Portfolio (`Ateh-portfolio`)

Static portfolio site for **Ateh Ugoji** — cinematic content creator, video editor, and founder of **Onscript** and **Cinematic Streak**.

Built with plain HTML, CSS, and progressive vanilla JavaScript (`index.html`, `ventures/index.html` served at `/ventures/`, `styles.css`, `script.js`, and local media in `assets/`).

---

## Running Locally

Because browsers restrict certain media behaviors over `file://`, serve the folder over HTTP:

```bash
python -m http.server 4174 --bind 127.0.0.1
```

Then open **http://127.0.0.1:4174**.

---

## What We Did

1. **Heyclicky-Inspired OS-Desktop Hero (`index.html`, `styles.css`, `script.js`)**
   - Built a 1440px scaled interactive desktop stage with a dotted `#FCF9EF` cream canvas (collapsing cleanly into a stacked mobile layout below `768px`).
   - Added draggable Mac-framed windows (`portrait.png`, `port-harcourt.jpg`, `cut_v4.prproj` timeline mockup, `community.jpg`, `ateh.gif`), an autoplaying loose looping clip, a `"hello my name is ateh"` nametag, kaomojis, and clickable desktop folders (`selected work`, `ventures`).
   - Added hover focus-fade across media windows, a `▶ play this video` cursor tracker, and a fullscreen Mac-framed video lightbox for `showreel.mp4` (`assets/intro.mp4`) with a TikTok fallback link.
   - Updated the hero portrait and navbar avatar to `assets/profile.jpg`.
   - Streamlined the hero CTA to a single liquid-glass **Work with Ateh** button (moving email copy, LinkedIn, and X down to `#contact` and the footer).

2. **Palette Lock-In (Z-Fellows Blue `#2067FF` + Cream `#FCF9EF`)**
   - Explored a cream/white/ink variation side by side (`4173` vs `4174`), then locked in the restored `#2067FF` brand blue accents across the hero headline highlight, glossy CTA, section accents, campaign cards, checkmarks, and bottom CTA band.

3. **Portfolio Refocus (Non-CV Layout + Dedicated `ventures.html`)**
   - Stripped out CV/resume elements (`Download CV`, dated job-history cards, skills/toolkit pills) and removed `Web3 IAUE` and `web3 protocols` references.
   - Updated **Selected Work** (`#mywork`) with clickable campaign cards for **SenseiFi Growth Sprint**, **Cinematic Streak × Octant**, and **StartupSouth × OffChart NXT**.
   - Created a dedicated **`ventures.html`** page (linked from the navbar, desktop folder dialog, and homepage **Ventures** teaser cards) with full story and traction metrics for **Onscript** and **Cinematic Streak**, plus complete styling in `styles.css`.
   - Added **What I Do**, **In the Press** (Techblit feature, Octant Substack cohort profile, Octant public fund archive), **Looking For / Contact** (with one-click email copy), and the footer.

---

## Where We Left Off (Next Steps)

- **In-depth Campaign Case Studies & Video Embeds:** Replace the three campaign gradient cards on `index.html` with direct playable video reels/stills and deeper campaign breakdowns (including Creatorverse Africa / CreateWestAF and tech startup launch films).
- **Initiatives Under `ventures.html`:** Fold community/student initiatives you want to keep directly into `ventures.html` so the homepage stays strictly focused on client-winning video work and campaigns.
- **Asset Optimization & Deployment:** Compress large raster/GIF assets if needed for fast page loads and deploy `main` (e.g., GitHub Pages / Cloudflare Pages) once campaign media is finalized.
