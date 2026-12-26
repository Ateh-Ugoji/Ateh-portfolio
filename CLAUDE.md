# Ateh-portfolio — read this before changing anything

Personal portfolio for **Ateh Ugoji**. Plain HTML, CSS and vanilla JS. No build step,
no dependencies, no framework. Deployed (eventually) to **ateh.com**.

Run it: `python3 -m http.server 4174 --bind 127.0.0.1`

## The person

- **Ateh Ugoji.** Never "Ifeanyi". Use **they/them** unless they say otherwise.
- **A creator who makes videos for tech startups.** That is the whole positioning.
  Not "web3", not "crypto", not "content creator", not a founder-first framing.
- They also build **Onscript** and **Cinematic Streak**. Those live on `/ventures/`
  **only** — keep them off the home page's about and hero. The home page sells the
  video work.
- **Port Harcourt, Nigeria.** Works with startups anywhere.

## The one rule that gets broken most

**Change only what they asked for.** When they object to one line, fix that line.
Do not rewrite the paragraph, the heading or the section around it. Copy they have
already approved is settled; treat it as frozen until they say otherwise.

This has gone wrong twice on the about heading alone.

## Voice

- Lowercase headings. Short sentences. Plain words.
- No slogans, no agency-speak, no lines like "from port harcourt, with a camera".
- Their conviction, which the about section is built on:
  *people don't remember what you tell them. they remember how you made them feel.*
  Write it as what they believe, **never** as something they coined — it is close to
  a well-known Maya Angelou line.
- The award is **one step in the story, not the identity**. Mention it; don't lead
  everything with it.

## The design system

Everything is defined in `styles.css`. **Use the tokens and the existing classes.**
Never invent a new font, colour, radius or spacing value for one section — that is
how the case-study pages ended up in a serif face on a page that uses none.

### Colour (`:root`)

| Token | Value | Used for |
|---|---|---|
| `--c` | `#FCF9EF` | cream page background |
| `--c-soft` | `#F4EFE2` | warm cream surface |
| `--white` | `#ffffff` | cards, chips, Mac window frames |
| `--k` | `#0e1116` | ink: headings, strong text |
| `--m` | `#5d6470` | muted grey: all body copy |
| `--b` | `#2067FF` | the one accent blue |
| `--line` | `rgba(14,17,22,0.12)` | every border |
| `--radius` | `14px` | cards, media, surfaces |
| `--measure` | `1180px` | `.container` max width |

One accent only. Blue is for `.text-blue` in headings, links, stat numbers,
`.card_title` and the primary button. Nothing else gets a colour.

### Type

Four faces, each with a job. Do not mix them up.

| Font | Token | Used for |
|---|---|---|
| **Inter Tight** | `--font-tight` | **all headings** — `.heading-h2`, `.heading-h3`, `.card_title`, case-study titles. Weight **500**, letter-spacing `-0.02em` |
| **Inter** | `--font-sans` | body copy. 17px / 1.6, colour `--m` |
| **Instrument Serif** | `--font-serif` | the hero headline and pull-quotes **only**. Weight 400, often italic for the blue part |
| **Outfit** | `--font-alt` | the hero sub-line and button labels only |

Scale: `.heading-h2` `clamp(32px, 5vw, 52px)`, `.heading-h3` `clamp(28px, 4vw, 42px)`,
`.card_title` 24px, body 17px, `.section_sub` 18px, `.chip` 12px uppercase with
`0.12em` tracking. Headings on this site are **lowercase** except proper nouns.

### Spacing rhythm

- Sections: `padding: 60px 0 70px` desktop, `48px 0` on mobile. Up to `90px` for
  the closing CTA band.
- `.chip` and `.heading-h2` each carry `margin-bottom: 24px`. Don't add more on top.
- Grids and card rows: `gap: 20px`.
- Card padding: `30px 26px`.
- Reading column: `max-width: 680–760px`. Never run body copy to the full 1180px.

### Surfaces

A card is: `background: var(--white)`, `border: 1px solid var(--line)`,
`border-radius: var(--radius)`, `padding: 30px 26px`. Stat tiles, service cards and
case-study stats all use exactly this. Media blocks use the same radius on `#0e1116`.

### Checking a new page against it

Open it next to the home page at the same width and compare, in this order:
heading font (must be Inter Tight, not serif) → body colour (`--m`, not ink) →
card border and radius → section padding → whether anything introduced a
second accent colour.

## Facts (verified — don't paraphrase them into something else)

| Fact | Detail |
|---|---|
| Award | Media Person of the Year, **2024**, at **age 16**, ByteOnchain Award Night. The event and the "Web3 Contributors" category are deliberately **not** printed on the site. [Post](https://x.com/AtehOfficial/status/1853219046000353767) |
| SenseiFi | 3-week campaign & direction. 100K+ views, 22K site visits in one day, 200+ new X followers |
| OffChart NXT | A **StartupSouth** conference, Port Harcourt, 22–23 Oct 2026, "Growth Doesn't Follow Maps". Storytelling lead, 10+ short-form videos, 6K+ pre-event views, 100+ registrations |
| Octant | **A grant, not a client.** Cinematic Streak V2 funded by **27 contributors** in Octant Epoch 9. Youngest grantee; one of only **two Africans** in the round. 50+ films, 60+ creators trained, 150K+ impressions |
| Clients | SenseiFi, BMedia, OffChart NXT. **Octant is not a client** — keep it out of "worked with" |

Never invent a brief, an approach or a client quote. Where only Ateh knows, leave a
visible `To fill in:` block on the page with the exact question.

## Layout decisions already made

Page order: hero → worked with → the films → campaigns → what i do → about → awards
& press → contact.

- **Hero** is a draggable desktop. Keep ateh.mp4, the nametag, kaomojis, colour
  wheel and the two folder icons. They like these. Removed on purpose: the Port
  Harcourt photo, the duplicate clip and the fake `cut_v4` timeline.
  **The two left-hand windows now play films, not photos** (Ateh, 25 Dec): the
  top-left window is the Base edit (`hero-base.mp4`, was `portrait.jpg`) and the
  bottom-left is the Outcome launch film (`hero-outcome.mp4`, was
  `community.jpg`). Window titles always match what is inside them. Both loop
  silent and **unmute on hover** — that is `data-hover-sound` in `index.html`
  plus the handler in `script.js`, and the loop files must keep a real audio
  track or there is nothing to unmute.
- **"Worked with" slides.** It is a marquee and must stay one. Each logo set is
  repeated 5× per track so the strip is wider than the screen; two tracks make the
  loop seamless. Do not turn it into a static row.
- **The films** is a wall of videos with no cards. **Every film autoplays while it
  is on screen**, on desktop as well as mobile (Ateh, 25 Dec); click for the
  fullscreen player. Tiles keep `preload="none"`, so the loops are only fetched
  once the wall is scrolled to — that is what keeps first load ~0.5 MB. The media
  is **`object-fit: cover`**: `contain` was tried and Ateh rejected it, because it
  shrank the vertical films into letterboxed strips. Verticals are given enough
  rows instead (`--tall`, `grid-row: span 3`) that cover crops almost nothing.
  **Layout, from Ateh's own drawing (25 Dec) — do not rearrange this:**
  showreel stays top-left (2 cols x 2 rows); Outcome and Cresta stack beside it
  in column 3; Base and Nibel, the two verticals, sit side by side underneath
  (`--tall`, 3 rows each, which is about 9:16 at a third of the container);
  three empty placeholders run down column 3 to keep the grid flush.
  A rows-grouped-by-shape version was built and rejected. New landscape films
  go into the column-3 placeholders; a new vertical starts a row with another
  vertical, never alone beside landscape tiles.
  **The layout is settled** (25 Dec): Ateh drew it, this is what they drew, and
  they approved it in those words. Do not redesign it.
- **Cresta was made on spec**, per Ateh's own tweet ("I came across @cresta
  while doing some research... So I edited a video, telling their story. My
  pitch? To..."). Ateh settled on the caption `2026 · edit`
  (25 Dec): the type names the craft, not a commission — keep it, and never
  write copy anywhere calling Cresta a client or the film a brief.
  It is also an edit over CX Foundation podcast footage, so the tile loop must
  stay inside 64.0-68.8s, which is Ateh's own motion graphics.
- **Film types, as Ateh names them (25 Dec):** Base, Nibel and Cresta are all
  `edit` — not "short film", not "spec film", not "launch". Only Outcome is
  `launch film`.
- **Campaign cards** link to `/work/<slug>/`, never off-site. The card design takes
  short copy: a 2–4 word kicker, a short title, a one-line client name and one line
  of results. Longer copy breaks the row.
- **Work with Ateh** buttons open a pre-written inquiry email, not an anchor.
- **Quoted X posts** (`.xthread` on `/ventures/`) are **static cards, not X's
  embed script** — that script is ~200 KB of third-party JS per page, ignores
  the design system and tracks the reader. The text and the counts are real,
  pulled with `escape9th/x-post-reader` (free fxtwitter mirror, no key); each
  card links to the post. Its bundled CLI prints a `--cursor` hint but never
  accepts the flag, so paging past the newest 50 needs a direct call to
  `https://api.fxtwitter.com/2/profile/<handle>/media?count=50&cursor=...`.
  Quote verbatim, mark any cut with an ellipsis, and never invent a post.
- **The sticky nav bar on mobile** carries only `selected work`, `ventures` and
  `what i do` (Ateh, 25 Dec) — about, press and contact get `.nav-secondary`
  and are hidden under 768px, since six links wrapped to three lines. The
  button is absolutely positioned up on the logo's line; its `top`/`right` must
  repeat `.navbar_inner`'s own 14px/28px padding or it sits on the screen edge.
  **The nav is copied into every page**, so `.nav-secondary` has to be added to
  all five (`index`, `ventures`, and the three under `work/`) — tagging only
  the home page left every other page overflowing at 375px.

- **`/resources/` is the lead magnet** (Ateh, 25 Dec), modelled on
  [romeoonchain's unlock page](https://romeoonchain.github.io/resources/) but
  rebuilt in this design system — his is dark/red, ours stays cream. Three
  steps: **paste the post → follow on X → email → files**.
  **Step 1 is not security, it is the point** (Ateh, 25 Dec): making people
  fetch the link of the post they arrived from sends them back to that post,
  and that traffic lifts it. It was briefly dropped as friction and Ateh put it
  back for exactly that reason — never remove it again. The regex only accepts
  a status link on `x.com`/`twitter.com` belonging to `AtehOfficial`, names the
  wrong handle back when someone pastes another account's post, and strips
  tracking params before storing.
  The gate is **honour-system** and that is deliberate: X has no free way to
  verify a follow, so anything stricter is theatre that only punishes honest
  people. Progress lives in `localStorage` under `atehResources`, so a visitor
  who follows, leaves and returns does not start over. There is a visible
  **skip** on step 2 — never remove it, a gate with no exit reads as a trap.
  **Email capture runs on FormSubmit** (26 Dec), chosen because it needs no
  account, no API key and no payment: you POST to
  `https://formsubmit.co/ajax/<address>` and it forwards to that inbox.
  Three things that will bite:
  1. **It answers HTTP 200 with `{"success":"false"}`** when the form is not
     yet confirmed or a submission is rejected, so `res.ok` alone reports a
     silent failure as a success. `unlock.js` reads the `success` field.
  2. **It refuses a request with no browser origin** ("open this page through
     a web server"), so it cannot be tested with plain `curl` — drive it from
     a real page.
  3. **It needs one-time activation.** The first submission mails the inbox an
     "Activate Form" link; submissions are held, not dropped, until it is
     clicked. Fired 26 Dec — confirm whether Ateh clicked it before trusting
     that sign-ups arrive.
  The address sits in public HTML, which is not a new exposure (the same
  address is a mailto in every page's footer), but FormSubmit hands out a
  **random alias on confirmation — swap `ENDPOINT` to it**.
  reCAPTCHA cannot run over AJAX, so it is off and a honeypot (`#company`,
  off-screen) stands in; a filled honeypot is shown success and never reaches
  the network. A failed POST still lets the visitor through: they did their
  part, so never hold the files hostage to a network error.
  **It is ONE link for everything** (Ateh, 26 Dec) — `BUNDLE` in
  `resources/unlock.js`, a Drive folder or one zip. It was three per-pack
  buttons and that was wrong twice over: three downloads meant three places to
  dead-end, and the packs section below became a trip to nowhere. The three
  cards under "what's inside" now describe the parts and carry no buttons.
  **While `BUNDLE` is empty no button is rendered at all** — just a line saying
  the files are coming. Never render a download control with nowhere to go.
  **`[hidden]` must be forced with `!important`** (`styles.css`, end of file).
  The UA rule `[hidden] { display: none }` has almost no specificity, so any
  class that sets `display` — `.btn` is `inline-flex` — overrides it and the
  element stays on screen. That shipped: three "Download the pack" buttons
  with an empty `href` were visible on the live page, and clicking one
  reloaded to the top, which Ateh reported as being stuck in a loop. Two
  components (`.play-tracker`, `.lb-veil`) already carried their own patch for
  the same bug, which is the tell that it bites repeatedly.
  **Saved progress is versioned** (`VERSION` in `resources/unlock.js`, key
  `atehResources`). Bump it whenever the steps change: a visitor carrying
  three-step state restored straight onto the four-step flow's unlocked screen,
  so Ateh opened the page and was told "you're in — your email is in" having
  entered nothing. A version mismatch drops the old state and starts at step 1.
  **Never tell a reader they did something they did not do.** The inbox line
  is a separate element shown only when `state.email` exists, because the step
  can be skipped. Step 4 also carries **Start over**, which clears the state.
  **The four steps stay four** (Ateh, 26 Dec): the flow ends on
  "step 4 of 4 · unlocked", not on a single merged "you're in" screen.
  **Test by pixels, not by the property.** The bug survived a test that
  checked `el.hidden`, which was `true` the whole time. Use
  `getBoundingClientRect()` and assert nothing with an empty `href` renders.
  The three packs — sound effects, typography, and Edit with Claude — are Ateh's own
  words; the files do not exist yet, so each card carries a `To fill in:` block
  with the exact question. **The typography pack needs a licence check before
  any font ships.**
- **The nav now carries four primary links** (`selected work`, `ventures`,
  `resources`, `what i do`). Measured at 375px: no overflow, nav height
  unchanged at 91px. `about`, `press` and `contact` stay `.nav-secondary`.

## Page weight

First load is ~0.5 MB and should stay under 0.7 MB. The hero plays a short silent loop
(`intro-loop.mp4`) with a poster; the full `intro.mp4` only loads on click. Compress
anything new with `ffmpeg` before committing it.

## AEO

Set up from [openaeo](https://github.com/wespreadjam/openaeo): Person schema,
canonical and absolute OG URLs on ateh.com, `robots.txt`, `sitemap.xml`, `llms.txt`.
**Add every new page to `sitemap.xml` and `llms.txt`.**

**The positioning, as Ateh set it (25 Dec):** "video creator and content
strategist for tech startups" — content strategy belongs in it, not just video.
Not a founder, not an agency, never web3 or crypto. **Port Harcourt must stay
discoverable**: it is in the meta description, in the Person schema's `address`
and `workLocation`, and called out in `llms.txt`, so a search for "video
strategist Port Harcourt" can land here. `areaServed` is Worldwide — Ateh works
with startups anywhere and must not read as Nigeria-only.
**Never write that Ateh works *for* SenseiFi, Octant or StartupSouth.** The old
home-page description did, which read as employment and made the Octant grant
look like a client. Campaigns are *for* clients; Octant is a grant, always.

Still to do: deploy, submit to Search Console and Bing, and make the Carrd, Notion,
Karma HQ, X and LinkedIn bios match the startup-video line. The Notion About page
dates the award to 2023; it is 2024.

## Before saying it's done

1. Serve it and look at the page at desktop **and** 375px.
2. Hard-reload — `styles.css` caches, and a stale copy has made changes look broken
   more than once.
3. Check the console for errors.
4. Never claim a design looks right without a screenshot of it.
