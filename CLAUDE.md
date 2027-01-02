# Ateh-portfolio — read this before changing anything

Personal portfolio for **Ateh Ugoji**. Plain HTML, CSS and vanilla JS. No build step,
no dependencies, no framework. **Live at https://ateh-portfolio.netlify.app**, deployed
automatically from `main`.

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
| OffChart NXT | The **11th #StartupSouth** conference, Port Harcourt, 22–23 Oct 2026, "Growth Doesn't Follow Maps"; ₦30m founder prize pool backed by Paystack, NITDA and Renaissance Africa Energy. Ateh **pitched the work**, led **3 editors**, shipped **10+ short-form videos cut from the event and run as paid ads**, **50+ converted**. The old "6K+ pre-event views" and "100+ registrations" were both wrong (old site copy); Ateh gave the real figures 30 Dec. **Ateh was not paid for it — never put that on the site, they said so explicitly.** |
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
  card links to the post.
  **As of 30 Dec the mirror's profile and media endpoints all return 404**, including
  `@AtehOfficial`, which was swept for 714 media posts on 26 Dec. So every account
  total on this site — 55,313 Create West Africa, 555,146 Ateh's own media, 217,144
  CTNG — is a **frozen 26 Dec snapshot that cannot be re-counted**. Still honest as
  recorded; never promise Ateh a recount. Only single-post lookups still work:
  `api.fxtwitter.com/<handle>/status/<id>` and `api.fxtwitter.com/i/status/<id>`,
  both 200 on 30 Dec.
  Quote verbatim, mark any cut with an ellipsis, and never invent a post.
- **The sticky nav bar on mobile** carries only `selected work`, `ventures` and
  `what i do` (Ateh, 25 Dec) — about, press and contact get `.nav-secondary`
  and are hidden under 768px, since six links wrapped to three lines. The
  button is absolutely positioned up on the logo's line; its `top`/`right` must
  repeat `.navbar_inner`'s own 14px/28px padding or it sits on the screen edge.
  **The nav is copied into every page**, so `.nav-secondary` has to be added to
  all five (`index`, `ventures`, and the three under `work/`) — tagging only
  the home page left every other page overflowing at 375px.

- **The nav carries `speaking`, not `about` or `contact`** (Ateh, 26 Dec).
  About says the same thing as what i do, and contact is the button. Primary
  links stay four (`selected work`, `ventures`, `resources`, `what i do`);
  `speaking` and `press` are `.nav-secondary`, desktop only, because a fifth
  primary overflows at 375px. Changed on all seven pages.
- **The campaigns stat band uses `.card_grid` / `.card` / `.card_title` /
  `.card_body` — the same boxes as "what i do"** (Ateh, 26 Dec). A bespoke tile
  was built for it first and Ateh's reply was *"where is your design ethic? did
  you understand how this site does design?"* **Never invent a second kind of
  tile.** The number is a `.card_title`, so it is already blue Inter Tight;
  only its size is set. It reads **1M+**, not 1,000,000+ — "the M makes more
  sense than multiple zeros".
- **A counter never ships zeros.** The real figure lives in the HTML and the
  script only animates it; nothing is blanked in advance. The first version
  shipped `0` and filled it in from an IntersectionObserver, so Ateh opened the
  page and read *"0 views, 0 campaigns, 0 site visits"*. Any number that
  animates must be correct with JS switched off.
- **Book a 30-min call is the primary action, everywhere** (Ateh, 26 Dec):
  `https://cal.com/chukwuladi-ugoji-xxk7lz/30min`, on the nav button, the hero,
  both closing CTA bands and the contact line, across all seven pages, opening
  in a new tab. The pre-written inquiry email stays as the quiet secondary in
  the contact section — some people will not book a call with a stranger, and
  losing them is worse than the friction. Ateh's reasoning: everyone else's
  funnel is a call, and a call gets to the problem faster than an email thread.
- **Campaign cards show the numbers as numbers** (Ateh, 26 Dec). They were
  there all along in 13.5px grey `.work_role`, which is the same as not being
  there: Ateh read the section and said there were no numbers in it. They are
  now `.work_stats` — figure in blue Inter Tight 22px, label under it, same
  shape as `.cs_stat`. **A result buried in body-grey is not on the page.**
  The OffChart card's "6K+ pre-event views" is gone: it came off old site copy,
  was never counted, and was never scoped to Ateh's window (their correction).
- **`/speaking/` is the in-depth page; the home section carries photos, not
  links** (Ateh, 26 Dec). A reader who taps through to X is gone, so the
  speaking rows are plain text with **one internal link** to `/speaking/`.
  Above them, `.speak_shots` holds **two** real photos, 16/9, two across. **Only real photos go in
  that strip** — most of what the posts carry is flyers, banners and a shot of
  a phone screen; padding it with those would be worse than three.
  Every row is framed by **what Ateh taught or hosted, not which community ran
  the room**: the claim is startups and storytelling, and Ateh is explicit that
  they are not a crypto person. Event names are facts and stay.
  The X Space is out; OffchartNXT is out (promoted, did not speak).
  **Speaking is supporting evidence, not the pitch** — making videos is the
  product, the award is the headline, being a thought leader is the backup.
  `.speak_shots img` needs `height: auto`: the HTML `height` attribute maps to
  a presentational height that beats `aspect-ratio`, and without it the three
  shots render 600/675/900px tall.
- **`/resources/` is the lead magnet** (Ateh, 25 Dec), modelled on
  [romeoonchain's unlock page](https://romeoonchain.github.io/resources/) but
  rebuilt in this design system — his is dark/red, ours stays cream. Three
  steps: **follow on X → email → files**.
  **The paste-the-post step is gone** (Ateh, 2 Jan: *"remove the 'copy link'
  thing"*). It asked the reader for the link of the post they arrived from, and
  it existed because that traffic lifted the post — Ateh had it dropped once as
  friction and put it back on 25 Dec for exactly that reason, with the note
  "never remove it again". **Their 2 Jan instruction overrides that**: it is
  removed, along with its `AtehOfficial` status-link regex. Do not add it back
  unless Ateh asks for it.
  The gate is **honour-system** and that is deliberate: X has no free way to
  verify a follow, so anything stricter is theatre that only punishes honest
  people. Progress lives in `localStorage` under `atehResources`, so a visitor
  who follows, leaves and returns does not start over. There is a visible
  **skip** on the email step — never remove it, a gate with no exit reads as a trap.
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
  can be skipped. The last step also carries **Start over**, which clears the state.
  **The steps stay separate** (Ateh, 26 Dec): the flow ends on its own
  "step 3 of 3 · unlocked", not on a single merged "you're in" screen. It was
  four steps until the post step came out on 2 Jan; `VERSION` went to 3 with it,
  because saved four-step progress would otherwise restore onto the wrong screen.
  **Test by pixels, not by the property.** The bug survived a test that
  checked `el.hidden`, which was `true` the whole time. Use
  `getBoundingClientRect()` and assert nothing with an empty `href` renders.
  The three packs — sound effects, typography, and Edit with Claude — are Ateh's own
  words; the files do not exist yet, so each card carries a `To fill in:` block
  with the exact question. **The typography pack needs a licence check before
  any font ships.**
- **`/resources/playbook/` is the one resource that exists** (2 Jan, from Ateh's
  *"give people access to free resources to run strategy/videos for their
  startups"*). It is a **page, not a file**, which is the point: it can never be
  a link to nowhere while `BUNDLE` is empty, so the unlocked step always hands
  over something real. It is **ungated** — linked from the packs section and from
  the last step, and reachable without the gate — because a method is worth more
  in circulation and the gate is there for the packs.
  Its spine is Ateh's own campaign method, not invented advice: one countable
  action → the barrier, marked *stated* or *guess* → a cut built around that
  barrier → the channel where the buyer is → a baseline written down first. The
  "sell the outcome and the campaign, not the film" line and the stated/guess
  distinction both come from Ateh's outreach playbook. **It quotes no client
  numbers**; it links to `/work/senseifi/` and `/work/startupsouth/` instead.
  It uses `.cs_*` and **no bulleted lists** — every `ul` in `styles.css` is
  `list-style: none`, so the site has none; the pattern is `.cs_block p` with a
  bold lead-in, which `.cs_block p strong` already styles.
- **The nav now carries four primary links** (`selected work`, `ventures`,
  `resources`, `what i do`). Measured at 375px: no overflow, nav height
  unchanged at 91px. `about`, `press` and `contact` stay `.nav-secondary`.

- **Nothing on this site hijacks the scroll** (Ateh, 30 Dec). The mobile campaign
  row was a 140vh sticky track with JS sliding the cards sideways as you scrolled
  down, the next card clipped at the screen edge. Ateh: *"where they are going,
  it's not that beautiful."* The three cards stack at 767px, like everything else
  at that width. When a row stops being a carousel, the equal-height rules go with
  it: a fixed `.work_meta` height leaves dead white space under a card with fewer
  stats.
- **The three campaign cards are SenseiFi, Octant and CTNG** (Ateh, 30 Dec).
  OffChart moved behind the **"see more campaign work"** link, which keeps that
  wording — Ateh asked for the link text to stay as it is. CTNG is the stronger
  case study and the better page to land on. OffChart stays in the worked-with
  marquee: it is still a client.
- **Self-host every image.** The Octant card was hotlinked from `pbs.twimg.com`
  and would have broken silently whenever X changed the URL.
- **Card text colour must match what is behind it.** `.work_still-2` kept
  `color: var(--k)` from when it was a pale gradient; with a photo and a 0.72
  scrim behind it the title was dark on dark and unreadable. Ateh read it on the
  live page before anyone else did.
- **The only colour tokens are the ones in the table above.** `var(--muted)` does
  not exist — the muted grey is `--m`. A typo'd token fails silently.

- **The $168K tile: Ateh keeps it, and the derivation is known** (30 Dec).
  `800 ETH (partner-wide ICM aggregate) x 10% (Ateh's attribution) x ~$2,100/ETH
  = $168,000`. Ateh's meaning is **"I helped them bring in approximately $168K"**,
  not a cut of the money. **Swapping it for the $7,000 Octant grant was offered and
  declined — never offer it again.** The risk is not the number, it is that the
  answer to "where does that come from?" is four steps long.
- **Based Creators figures are off-limits on the site.** The 800+ ETH and 630 ETH
  posts both post-date Ateh's 1 Jan end date, are partner-wide across many
  campaigns and many people, and were never broken down. The Agency's 4444 has no
  published raise total (Scatter showed 1,629/4,444 minted, 3.90 ETH volume), and
  TitaniumFi's numbers are a $1,000 Zealy pool and AUM *scenarios* — its fund page
  reads zero and investors were refunded. Ateh's role: announced 9 Nov 2025, ended
  1 Jan.
- **"CJMG" and "City NG" both mean CTNG** — the same company misheard twice in one
  voice message. The 1.5M views estimate was built on that list and double-counted;
  it also needed Based Creators to supply 800,000 views when the only Based
  Creators account ever measured had 55,313. **1M+ stays.**
- **CTNG is 10 creators, not 12 housemates** (Ateh, 30 Dec: *"Put 10"*). The 7 Oct
  launch post is the source — *"1 house. 10 creators. 4 projects."* — so the noun
  follows the number. Changed in the home card pill, the case study's stat row and
  `llms.txt`. The old 12 came from earlier research and was never sourced.

- **The site is on Netlify, since 2 Jan: `https://ateh-portfolio.netlify.app`.**
  Ateh moved it because **`*.vercel.app` is blocked on some networks** — *"vercel
  isn't working for some people"*. Measured 2 Jan: `vercel.com` answers 200, but
  `ateh-portfolio.vercel.app` and even the bare `vercel.app` accept the TCP
  connection and then drop it **immediately after the TLS Client hello**. That is
  SNI filtering — something reads the hostname out of the handshake and kills it.
  Several ISPs, Nigerian ones included, blanket-block `.vercel.app` because it is
  used for phishing. **So the old canonical was pointing every crawler and reader
  at a host a chunk of the audience could not open.** Do not move back without a
  real domain.
  **`.vercelignore` and `vercel.json` mean NOTHING to Netlify.** The moment the
  site moved, `CLAUDE.md`, `LUMI.md`, `tasklist.md`, `SEARCH-CONSOLE.md`,
  `PLAN.md` and `README.md` were all publicly readable — including the line
  saying Ateh was not paid for the OffChart work, which Ateh said must never be
  public. **`netlify.toml`'s build command is the only thing stripping them.**
  Add any new internal file to *both* that command and `.vercelignore`.
  **The Netlify MCP connector is signed in to someone else's account**, not
  Ateh's. `ateh-portfolio.netlify.app` is on **Ateh's own** Netlify account and
  does not appear in anything those tools list, so never judge the deploy from
  them — check the live URL over HTTP instead. Other sites those tools show
  belong to that other person: leave them alone.
  Vercel is left connected as a fallback (project
  `prj_4dDZH0M6nUbxQ1GpW59j6UjVaksR`, scope `team_wM7KrhrNlogku66nsNbfTcEq`),
  which is also why `vercel.json` stays in the repo.
- **After every squash merge, realign the branch:** `git fetch origin && git reset
  --hard origin/main && git push --force-with-lease origin portfolio-refresh`.
  PRs here are squash-merged, so `main` gets the same content under a *new*
  commit while `portfolio-refresh` keeps the originals. The branch then looks
  diverged and the next PR opens with a dozen add/add conflicts in files nobody
  touched. That happened twice on 30 Dec. If it does happen, check with
  `git diff portfolio-refresh origin/main --stat` that `main` holds nothing the
  branch lacks, then resolve every conflict with `--ours`.
- **The live site is `https://ateh-portfolio.netlify.app`** (Ateh, 2 Jan; it was
  `ateh-portfolio.vercel.app` from 30 Dec until the block above). Every canonical,
  `og:url`, `sitemap.xml` entry, the `robots.txt` Sitemap line and the Person
  schema name that URL, because **a canonical must name where the page actually
  lives**. They briefly pointed at `atehofficial.com`, which is **not registered**
  — no NS, no A record, Vercel offers it at $11.90/yr — and a canonical aimed at a
  domain that does not resolve is worse than none: it tells a crawler the real
  page is somewhere that does not exist.
  **The future domain is `atehofficial.com`** (`ateh.com` was Ateh's mistake). The
  day Ateh buys it, one find-and-replace of `https://ateh-portfolio.netlify.app`
  flips the whole site over. **Buying it is Ateh's to do — never buy a domain for
  them.**

- **The favicon is Ateh's face** (Ateh, 2 Jan), cropped from **`assets/profile.jpg`**
  — the selfie with the cap. **Never `portrait.jpg`**: it was used first and Ateh
  rejected it by name. Two real files, `assets/favicon-32.png` and
  `assets/favicon-180.png` (also the `apple-touch-icon`), cropped with ffmpeg and
  repeated in all eight pages' `<head>`. It replaced a blue play-button SVG data URI.

## Page weight

First load is ~0.5 MB and should stay under 0.7 MB. The hero plays a short silent loop
(`intro-loop.mp4`) with a poster; the full `intro.mp4` only loads on click. Compress
anything new with `ffmpeg` before committing it.

## AEO

Set up from [openaeo](https://github.com/wespreadjam/openaeo): Person schema,
canonical and absolute OG URLs on **ateh-portfolio.netlify.app**, `robots.txt`,
`sitemap.xml`, `llms.txt`.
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

Still to do: submit to Search Console and Bing — the URL is settled now, so this is no
longer blocked — and make the Carrd, Notion, Karma HQ, X and LinkedIn bios match the
startup-video line. The Notion About page
dates the award to 2023; it is 2024.

## Before saying it's done

1. Serve it and look at the page at desktop **and** 375px.
2. Hard-reload — `styles.css` caches, and a stale copy has made changes look broken
   more than once.
3. Check the console for errors.
4. Never claim a design looks right without a screenshot of it.
