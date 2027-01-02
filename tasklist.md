# tasklist — Ateh portfolio

Everything to do, what is done, and what is waiting on Ateh. This is the audit
trail: record the agreed scope here before implementation and move completed
items to Done after they are built and reviewed.

## AEO planning

- [~] Search the local repo resources for Ateh's AEO material and prepare an
      auditable implementation plan. Planning only; no site-code edits until
      Ateh reviews the plan.
- [~] Research Base Creators dates, role, campaign results and views; verify
      public view totals for the named companies (including CJMG and City NG);
      keep sourced views separate from any client-revenue estimate. No site copy
      or estimate changes until the evidence and plan are reviewed.
- [~] Audit first-party posts and launch/whitelist records for the specific
      campaigns Ateh says they supported: The Agency 4444, SIGNALS, and the
      Titanium Finance. Trace the posted sale/raise
      figures and any launch hiccups to the projects' own accounts and official
      launch pages. Keep campaign totals separate from Agency-wide aggregate
      fundraising and from Ateh's attributable impact; evaluate a $100K
      supported-revenue claim only if the post/transaction evidence supports it.
      Use the confirmed project name Titanium Finance.
- [~] Research Based Creators (the main organization), The Agency
      (@TheAgencyVC), TitaniumFi, and campaigns/token launches Ateh supported
      from November 2025 through January 2026. Label these as campaigns supported,
      not campaigns launched by Ateh. Find published or defensibly estimated
      campaign raises, sales, deposits, and project revenue; distinguish these
      from company profit, token market cap, grants, client revenue, and Ateh's
      compensation. Include the 4444 whitelist/NFT campaign and Titanium Finance.
      Record Ateh's role as ending Jan. 1 (Ateh-confirmed); investigate campaign
      figures posted later in January separately from tenure dates. No site tally
      or revenue claim changes until sourced findings are reviewed.
      Research pass: leadership posted 630 ETH raised across named projects
      on Jan. 16; the later pre-$SIGNALS-TGE profile claim was 800+ ETH raised
      across multiple ICM partners, alongside 1.1M tasks. This is ecosystem-wide
      campaign fundraising, not Agency profit or a 4444-only total.
      First-party X post text found in public mirrors: The Agency said 4444
      remained in whitelist phase when it announced the 0.25 ETH price; that is
      a price, not sold quantity or proceeds. SIGNALS reported 800+ ETH raised
      across multiple ICM partners, not 4444-only or client revenue. Titanium
      used $200K/$500K/$1M AUM examples to describe 10% buy pressure; those are
      scenarios, not reported AUM or actual $TI purchases. Public posts found so
      far do not substantiate $100K client revenue or an actual 4444 proceeds
      total. Confirm against contract/mint records and any first-party posts with
      actual sale totals before using a dollar tally.
      The Agency announced a 0.25 ETH 4444 whitelist mint price on Jan. 19,
      but no actual 4444 proceeds total is verified yet. Titanium announced a
      $1,000 USDC Zealy reward pool and 10% of fund AUM allocated to $Ti
      purchases, with example AUM scenarios only; no actual peak AUM/deposit
      total is verified in the public profile. The current Titanium fund page
      shows 0 USDC after later refund/closure posts, so it cannot establish the
      historical raise. Keep all these distinctions in the final tally.
- [x] Add the user-approved estimate to the campaigns tally: “helped support
      campaigns that brought in an estimated $168K in fundraising.” This is an
      estimate, not verified client revenue or verified proceeds; it replaces the
      “5 campaigns launched” tally. The amount is animated with the existing
      campaign counters.

- [x] Fix the mobile header: keep the booking CTA on the top row and align
      “more” at the far right of the main links row directly below it. Keep the
      dropdown panel anchored under its trigger. Compared the local pattern
      with the W3C disclosure-navigation example and responsive header examples.

- [x] Build initial mobile campaign-layout previews for review. Ateh clarified
      that the concepts must not appear together on one page and that the initial
      compact vertical list is not the requested second option.
- [x] Rebuild `campaign-layout-preview.html` as a single-choice A/B/C comparison:
      A) one centered card changes as the visitor scrolls; B) a horizontal row
      that the visitor swipes with a finger; C) vertical page scrolling moves a
      horizontal campaign row. Show only the selected version, with clear A/B/C
      toggle buttons; remove the overlapping mixed previews. Preserved the desktop
      campaign spread and left the live section unchanged. Visually checked the
      toggle and confirmed C advances from SenseiFi to Cinematic Streak on scroll.
- [x] Matched Version C to B's exact card width and 16px gap, reduced the
      vertical travel between campaign transitions, and preserved centered,
      scroll-driven horizontal movement. Added a swipeable fallback for reduced
      motion preferences. Reviewed the mobile preview after the adjustment.
- [x] Applied Version C to the live mobile campaign cards after Ateh selected
      C; desktop cards retain their original spread. Fixed the OffChart logo badge
      so it stays contained and balanced in the responsive card art. Visually
      checked the live mobile transition and added a reduced-motion swipe fallback.
- [x] Tighten Version C's mobile section length and align the three cards to one
      straight, consistent frame. Give the OffChart artwork more visual weight,
      align the metadata and stats baselines, and remove excess blank space after
      the final card. Keep the selected C interaction and desktop spread intact.

## Follow-up requested 28 Dec (second pass)

- [x] Restored the final Selected Work tile as the same empty `client film`
      template that was there before, at the end of the films wall.
- [x] Made the CTNG campaign film's cursor-follow `play this video` affordance
      visible and made clicks open and start the full video player with controls.
      Verified the same full-player behavior for Ateh's CTNG film and the
      Cinematic Streak film.
- [x] Animated the CTNG `217,144` views figure from 0 to 217,144 with the same
      1.4-second count-up easing and reduced-motion handling as the homepage
      tally. Working tree change; not committed.

## Follow-up requested 28 Dec

- [x] Make the `1M+` campaign views counter visibly count from 0 to 1M, using
      the existing count-up behavior and reduced-motion fallback.
- [x] Fix the mobile `more` dropdown placement so the control is visible in the
      header and opens its speaking and press destinations cleanly.
- [x] Use the existing authorized local CTNG video at
      `/Users/ifeanyichukwumaulepeugoji/Downloads/Copy of ctng video.mp4` as an
      autoplaying, muted preview on the case-study page. Keep the X post link as
      the accessible watch link. A 720 × 1280 silent preview is at
      `assets/ctng/ctng-preview.mp4`; no download from the X URL was made.
- [x] Put the main CTNG post video (`https://x.com/TheCreative_Hut/status/2003435918527725830?s=20`)
      above Ateh's own local video as an autoplaying preview. Ateh has now
      supplied a matching local 1920×1080, 44-second file. Use it for the
      muted autoplay preview and preserve a full playback source for the
      "Play this video" lightbox. Ateh's own video stays directly underneath.
- [x] Added a "Play this video" button to both CTNG video items, opening the
      full local video in the existing site lightbox with sound available.
- [x] Replaced `/work/octant/`'s empty cohort-film placeholder with the local
      Cinematic Streak launch clip at `assets/cinematic-streak.mp4`. Use a
      muted autoplay preview and a "Play this video" lightbox button.
- [x] Kept both CTNG videos on `/work/ctng/`, and added both to the homepage
      `The films` wall using its existing hover play cursor and click-to-play
      lightbox. Remove the separate case-study buttons, not the case-study
      videos.
- [x] Added the Cinematic Streak launch film to the remaining empty homepage
      film slot using the same hover play cursor and click-to-play behavior.
      Keep its autoplaying preview on `/work/octant/` too.
- [x] Added The Creative Hut logo from Ateh's supplied image to both repeated
      `worked with` marquee lists so it remains seamless.
- [x] Removed the tally note `Counted from the accounts themselves, post by post.`
      from the campaign section.
- [x] Applied Ateh's latest correction: removed Ateh's own CTNG video from the
      homepage Films grid; kept the CTNG campaign film and Cinematic Streak film
      in the homepage grid; kept both CTNG videos on `/work/ctng/`; and added the
      cursor-follow "play this video" cue plus click-to-play behavior to both
      CTNG case-study videos and the Cinematic Streak film on `/work/octant/`.
      Browser review confirmed the homepage selection and hover cue on CTNG and
      Cinematic Streak. Working tree change; not committed.

Read with `CLAUDE.md` (the rules) next to it. When a task lands, move it to
**Done** with the date and the commit, don't delete it.

| Key | Meaning |
|---|---|
| `[ ]` | not started |
| `[~]` | started, not finished |
| `[x]` | done and seen working |
| `[?]` | blocked — needs something only Ateh has |

---

## 1. The big change Ateh asked for (26 Dec)

**The positioning moves to "growth and marketing for startups."** Today the site
says "video creator and content strategist for tech startups". Ateh: *"basically
growth and marketing for startups. That's it... That's like what I want to
front."*

This is not a copy tweak. It changes what the site is selling, so it touches
the hero, the metadata, the about section and — most of all — the campaigns
section, which has to start proving growth, not craft.

### 1-rule. Whose numbers these are (Ateh, 26 Dec — standing rule)

*"All the views is for the company I've worked for, and not my reach. I'm not
selling myself. I'm selling the ability to make videos and campaign story
videos."*

So every figure on this site is **the campaign's result for the client**, never
Ateh's personal reach. Write "the campaign did 217K", never "I did 217K". This
settles the open question in §3a-ii. It applies to the counter band, every
campaign card, and every case-study page.

- [ ] Copy this rule into `CLAUDE.md` so it survives this file.

### 1a. Decide the exact line before touching anything
- [ ] `[?]` Ateh confirms the wording. Candidates, all lowercase per the voice:
      "growth and marketing for startups" / "i run growth and marketing for
      startups" / "growth and marketing for tech startups".
      **Question: does "tech" stay in it, or is it broader now?**
- [ ] Decide what happens to "video creator". The films are still the proof;
      the worry is burying the craft or burying the growth.

### 1b. The two-rabbits question — my honest read (Claude, 26 Dec)

Ateh asked, straight: *"if we front video plus strategy, aren't we chasing two
rabbits?"* and *"which comes first?"* Recorded here because the answer decides
every line of copy on the site.

**Video and strategy are only two rabbits if they are sold as two services.**
Two rabbits looks like: "I edit videos" *and* "I consult on growth" — a founder
has to work out which one they're hiring. One rabbit looks like: **videos that
bring users**, where the strategy is the reason the video works. Same two
skills, one offer, one sentence.

**Ateh already said the answer out loud:** *"anybody can make edits... it's
videos that convert."* That is the positioning. The craft is being
commoditised by AI; the judgement about what to make, for whom, and where it
goes is not. So the claim should be about the **outcome**, and the craft should
be the evidence underneath it.

**My worry about "growth and marketing for startups" on its own.** It is a
category, not a claim, and it is a crowded one — it puts one person with a
camera in the same sentence as every agency and every growth consultant, judged
on the things Ateh has least of (headcount, years, retainers) instead of the
thing Ateh plainly has most of (work that is visibly better than the field).
Dropping "video" doesn't sharpen the pitch, it removes the proof.

**So: outcome first in words, video first in evidence.** The headline promises
the result; the first thing on the page is the work that earned it. That is a
claim and its proof, not two rabbits.

- [x] **DECIDED 26 Dec.** The headline is
      `marketing and growth for startups, through videos.`
      The sub-line stays as it already is:
      `hi, i'm ateh ugoji. i make videos that make people feel something.`
      Everything below in 1b and 1b-ii is the record of how it was reached.
- [ ] `[?]` **Does Ateh agree with any of this?** It is a recommendation, not a
      decision. If Ateh wants the plain category line, it goes on and this note
      stays as the record of why it was argued.

**On leading with campaigns: agreed, and for Ateh's own reason** —
*"the space needs distribution."* A founder who needs distribution should see
results before craft. That means the campaigns section carries the numbers and
comes with weight; the films stay as the evidence that the work is good.

### 1b-ii. Where Ateh landed (26 Dec)

Ateh, after the two-rabbits conversation: *"marketing and growth, story videos
— it makes more sense... if it's growth and marketing alone I'll be competing
at a bigger distance."* So the lane is **story videos for startups**, with
marketing/growth as the second half of the line, not the headline. That is the
recommendation in 1b, agreed. Ateh still has to pick the exact words.

#### The shortlist (Ateh cut the rest, 26 Dec)

Ten headlines and ten one-liners were put up; Ateh kept these and struck the
others out loud. Only the keepers are written down, so nothing rejected can
creep back in.

**Headlines still live — all four are Ateh's own keeps**
1. `your startup has a story. i make people act on it.`
2. `anyone can edit. i make videos that convert.`
3. `i tell startup stories that convert`
4. `i turn what your startup does into what people repeat`

**One-liners still live**
1. `i make story videos for startups and run the campaigns that carry them`
   — Ateh: *"leave that."*
2. `marketing and growth for startups, through story videos`
   — the line Ateh kept returning to, in their own words
3. `growth for startups, through story videos` — the shorter form of 2
4. `video plus strategy for founders who need videos that stick`
   — Ateh: *"I love it, but it doesn't really say what I do."* Kept as a
   candidate with that caveat attached.

**Cut, 26 Dec — do not put these back:** "videos that bring users, not views";
"i make videos that bring startups users"; "story videos for startups that need
users"; "growth for startups, told as story"; "startups don't need more content,
they need to be remembered"; "the story, the video, the users"; and one-liners
1-8 and 10 from the original list. Ateh on the "remembered" one: *"it's good,
but it's not a remembering thing."*

#### Where it landed, late 26 Dec

Ateh moved the category line **up into the headline**, not under it:

> **headline (A):** `marketing and growth for startups, through videos.`
> **headline (B):** `growth for startups, through videos.`
> **sub-line:** `hi, i'm ateh ugoji. i make videos that make people feel
> something.` — **already live, unchanged, no work needed.**

Ateh: *"marketing and growth for startups through videos. I do believe that
should be the header... do you think it encompasses all I do? I do believe it
encompasses all I do — the campaigns I've run, the numbers and all."*

The blue italic falls on **`through videos.`** in both.

**The toggle is on the real page.** Ateh, 26 Dec: *"edit the localhost and
just make a little toggle up there, A B C, so I see how it looks in
production."* A standalone preview file was built first and rejected for
exactly that reason — judging a headline out of its page tells you nothing.

So the switcher now sits on `index.html` itself, a floating A/B/C/D pill at the
bottom of the window at `http://127.0.0.1:4174/`. It swaps the real hero
headline in place, above the real portrait, nav, sub-line and button, and
remembers the last pick across reloads. Checked at desktop and 375px.

**It is guarded to localhost** — the script returns immediately unless the
hostname is `localhost` or `127.0.0.1`, so it cannot show on the live site even
if the file ships by accident. That is a seatbelt, not the plan:

- [x] **Ateh picked A** (26 Dec): `marketing and growth for startups,`
      *`through videos.`* Applied to the hero in `index.html` — one line
      changed, nothing else. Not deployed, not committed.
- [x] Toggle removed from `index.html` the moment the line was chosen.
- [x] Toggle block deleted. `git diff` on `index.html` is now exactly one
      line: the headline. Verified at desktop and 375px, console clean.

#### What I'd pair them as (Claude, 26 Dec)

Ateh: *"this is the big one."* It is, so here is the reasoning rather than just
a pick.

**`marketing and growth for startups, through story videos` is the right
sentence — but it is a sub-line, not a headline.** It is accurate and it
encompasses everything, which is exactly why it cannot lead: it reads as a job
description, and a founder landing cold is not moved by a job description. It
belongs directly under the headline, in `--font-alt`, where the site already
puts the plain-English explanation.

**So pair them:**

> **headline:** `your startup has a story. i make people act on it.`
> **sub-line:** `marketing and growth for startups, through story videos`

Why that headline of the four: it is the only one that is positive and
outcome-shaped at the same time. "act on it" is conversion said in human
words, and it sits directly on Ateh's own conviction — people remember how you
made them feel, and then they *do* something. "anyone can edit..." is the
sharpest of the four, but it opens by talking about other people, which is a
weaker first thing for a stranger to read.

Read together the two lines say: story -> action -> growth. That is the whole
offer, one rabbit, in two breaths.

- [x] Settled: Ateh chose A. **One thing seen while checking it** — between
      roughly 960px and 1030px the headline wraps with `videos.` alone on the
      second line. It is fine at true desktop (one line) and fine at 375px
      (two clean lines, blue italic whole). Worth a look at tablet width
      before this goes live; a `max-width` on `.stage-headline` would fix it
      if Ateh minds.

### 1c. Roll it through every place the old line lives

Queued 26 Dec, not done. Ateh: *"let's then update the meta tags, and the open
graph and all this stuff, so it can carry this new one."* Here is exactly what
changes, so it can be checked before it runs:

| Where | Today | Becomes |
|---|---|---|
| `index.html` `<title>` | "Ateh Ugoji — Video & content strategy for tech startups" | "Ateh Ugoji — Marketing and growth for startups, through videos" |
| `meta description` | "...is a video creator and content strategist for tech startups..." | the same sentence rebuilt on marketing and growth through videos, keeping **Port Harcourt** and the **22K visits in a day** |
| `og:description` | "Video + strategy for founders who need videos that stick..." | the new line, since it quotes the old headline word for word |
| `twitter:description` | mirrors og | same |
| Person schema `jobTitle` | "Video creator and content strategist for tech startups" | "Marketing and growth for startups, through videos" |
| Person schema `description`, `knowsAbout` | video/content-strategy wording | growth, marketing, campaigns, video |
| `llms.txt` | lead paragraph + "Based in" | same change, same facts |
| `ventures/`, `resources/`, 3x `work/*` | each repeats the old description | all five updated to match |

Rules while doing it:
- **Keep Port Harcourt discoverable** — it stays in the description, the
  schema `address` and `workLocation`, and in `llms.txt`.
- **Keep `areaServed: Worldwide`.** Ateh works with startups anywhere.
- **Keep the proof in the description.** Ateh: *"so it shows actual proof."*
  The 22K-visits-in-a-day line earns its place; it is the only verified number
  in the metadata today.
- [ ] Do the pass.
- [ ] Re-read all six pages afterwards and confirm no two disagree.
- [ ] Check nothing now reads as "works *for* SenseiFi/Octant/StartupSouth"
      (the old bug — see CLAUDE.md)

---

## 2. The campaigns section — the real work

Ateh: *"we are missing some very important things in the campaigns"* and
*"the campaigns I've launched, over 6 million views."*

### 2a. The counter band (new)
A row of figures that count up as they scroll into view. Ateh named four:
views, users brought, conversions, clients worked with (revenue mentioned too).

- [x] **Built 26 Dec.** Three tiles above the campaign cards, counting up once
      on scroll: **1,000,000+ views across the work**, **5 campaigns
      launched**, **22,000 site visits in a single day**. (Was 478,000+ across
      the campaigns; Ateh raised it — see 3a-v.) Same white card,
      `--line`, 14px radius and Inter Tight as the case-study stats, so it
      reads as one system. Honours `prefers-reduced-motion` (shows the final
      figure, no animation) and falls back cleanly without
      `IntersectionObserver`. Checked at 1280px (3 across), 375px (stacked, no
      overflow) and console-clean.
- [ ] `[?]` **The missing two tiles: users brought, and revenue.** Ateh asked
      for four. Only three could be built, because nobody has given me a users
      figure or a revenue figure and inventing one is not an option. Send them
      and they drop straight in.
- [ ] `[?]` **Get the rest of the numbers.** This is the blocker, not the build.
      Confirmed so far: **100K+ views from CTNG** (Ateh, 26 Dec — and §3a-ii
      shows the campaign actually cleared 217K) and **100K+ views from
      SenseiFi** (already verified). Still missing: users brought,
      conversions, client count, and where the rest of the 6M comes from.
      See §5 — I can only verify a fraction of 6M from public posts, and
      CLAUDE.md forbids inventing a figure.
- [ ] Decide the four tiles. Proposal: **views · users brought · conversions ·
      clients** — revenue left out unless Ateh wants a money number public.
- [ ] Build it: count-up on scroll via `IntersectionObserver`, in
      `script.js`, using the existing stat-tile surface (white card,
      `--line`, `--radius`, `30px 26px`). Blue for the number, `--m` for the
      label. No new colour, no new font.
- [ ] Respect `prefers-reduced-motion` — show the final figure, don't animate.
- [ ] Decide placement: above the campaign cards (reads as the section's
      headline claim) vs below (reads as the sum of the cards). Proposal: above.
- [ ] Check at 375px — four tiles will need to go 2x2.

### 2b. Octant / Epoch 9 card — "a lot of things are missing"
- [ ] `[?]` Ateh says the **cohort film should be the launch video**, and that
      it's on their X profile. Best candidate found (§6): the 19 Aug 2025
      "Introducing Cinematic Streak on baseapp" post, **27,886 views, 388
      likes** — the biggest launch post by far. **Confirm this is the one**,
      then pull the video and put it on the card.
- [ ] Reconcile the numbers. The site says *150K+ impressions, 60+ creators
      trained*; Ateh's own 18 Dec post says *"over 50+ content made"* and
      *"over 100k impressions"*. These disagree. **Which is right?**
- [ ] Add what the card is missing and the posts support: V1 was a **5-creator,
      5-week** campaign; V2 opened **30 creator slots**; media partner
      **@web3bmedia**; funded by **27 contributors** in Epoch 9.
- [ ] `[?]` Ateh posted on 20 Dec: *"Videos and impact report coming soon."*
      **Is that impact report finished?** It is the single best asset this
      card could carry.
- [ ] Keep it straight that Octant is **a grant, not a client** — it must stay
      out of "worked with". (Already a rule; re-check after the rewrite.)

### 2c. Card copy and shape
- [ ] Re-read every campaign card against the new growth positioning — the
      copy currently sells the craft.
- [ ] Keep copy inside what the card design takes: 2-4 word kicker, short
      title, one line of client, one line of result. Longer breaks the row.

### 2d. Rename the section
- [ ] `[?]` Ateh, 26 Dec: *"the results behind the video campaigns... campaigns
      I've run. I do believe that's what we should change it to."*
      Proposed heading: **"the results behind campaigns i've run"**.
      Confirm the exact words before it goes on — this heading has been
      rewritten once already and Ateh objected.

### 2e. Campaign card images and case-study refresh (current pass)

- [x] Add the verified local campaign visuals that are already in the repo:
      SenseiFi logo, Cinematic Streak film poster, and OffChart NXT logo.
      These are visual identifiers; do not imply the SenseiFi or OffChart logo
      is a campaign still.
- [ ] Review AtehOfficial posts for the actual campaign assets and choose the
      strongest image or film frame for each card. Link the source post in the
      case-study notes so every visual is attributable.
- [ ] **SenseiFi:** confirm which post/screenshot is the 100K+ views proof;
      confirm the campaign result wording and whether the work should still be
      presented as a win. Then replace the logo-only placeholder with an actual
      campaign visual if a suitable source exists.
- [ ] **Cinematic Streak / Octant:** confirm the 19 Aug 2025 launch video is
      the intended cohort film; verify the conflicting 100K+/150K+ impressions
      and creator/film totals; check whether the promised impact report exists.
      Use the confirmed launch film or report visual.
- [ ] **OffChart NXT:** find and confirm the actual campaign image/video in
      AtehOfficial posts. Keep the existing 10+ videos and 100+ registrations
      only if their scope is confirmed; do not add an unverified views figure.
- [ ] Complete each case study with: campaign context and goal, Ateh's exact
      role, creative/distribution choices, published campaign media, results
      with time window and source, and a client or organiser response only if
      one is available. Keep a visible `To fill in:` item only while internal;
      remove all such prompts before publishing.
- [x] Added one `see more campaign work` link below the three existing cards;
      it opens the CTNG case study. No CTNG card was added.
- [ ] Keep all campaign images lightweight and use the existing card system.
      The current local files are small posters/logos; check total first-load
      impact after selecting any new media.

### Cinematic Streak X pinned-video card preview (built and reviewed locally)

- [x] Ateh identified the Cinematic Streak X source as
      `@Cinematicstreak/status/2008581526519210320`:
      `https://x.com/Cinematicstreak/status/2008581526519210320`.
      Treat this as the pinned video Ateh selected.
- [x] Swapped the existing card image to the still preview from Ateh's pinned
      X video. The card remains linked to the existing Cinematic Streak ×
      Octant case study. The X post is linked from that project context; no
      external video or audio was copied into the site.

**Pinned post context (verified 6 Jan 2026):** post copy presents Cinematic
Streak V2 with 30 creators, 4 weeks, 10+ training hours, 30+ cinematic pieces,
and 100K+ impressions; it says 20 of 30 passed on consistency, creativity,
and storytelling. These are post claims and must not silently replace the
separately sourced campaign figures elsewhere in this tasklist. Video duration:
142.935s; 1920×1080; 5,318 views at the time checked.

### 2f. Homepage speaking removal

- [x] Remove the speaking images and event list from the home page. Keep one
      internal `Speaking` link styled like the press rows; the detailed page
      remains at `/speaking/`.

Ateh, 26 Dec: *"the SenseiFi growth points, we need to add an image there.
Cinematic Streak X content and an image there. OffChart, I think, and then also
see more."*
- [ ] `[?]` SenseiFi — needs an image. **Which one?** (The hiring-post screenshot
      with the 100K views is the obvious candidate, if Ateh still has it.)
- [x] Cinematic Streak — the X pinned-video still now previews the card.
- [ ] `[?]` OffChart NXT — an image.
- [x] Add one `see more` link under the existing campaign cards to the
      additional campaign work; do not add a CTNG card.
- [ ] Compress every image with ffmpeg before committing; first load must stay
      under 0.7 MB.

---

## 3. New client work to add

### 3a. CTNG — "the CTNG House" (named 26 Dec, the biggest gap on the site)

What Ateh said, so none of it gets lost:
- **The first ever crypto Twitter reality show.** On the site it gets called a
  **Twitter reality show** — not "crypto", per the standing rule that nothing
  reads as crypto or web3.
- Ateh **joined the company as the content lead**, and **ran most of the
  campaigns**.
- It happened **in Lagos**.
- It brought in **real voices as speakers** — one named sounds like
  "Bayomi", described as a thought leader in the space. Having them on the
  page lends outside credibility.
- Ateh **made the launch video** — *"not necessarily a launch video, more like
  a low-key launch video."* So describe it as what it is, don't oversell it.
- Ateh wants **"a full place for the campaign"** — its own case-study page,
  not just a card.

**Answered 26 Dec:** The Creative Hut and CTNG are **the same thing** — the
account is literally named "The Creative Hut (CTNG HOUSE)". And the speaker
heard as "Bayomi" is **@SemudaraAbayomi**, guest on day five.

### 3a-ii. The numbers, pulled 26 Dec (these are real, don't re-guess them)

From `@TheCreative_Hut` (id 1715435710432317440), 72 media posts paged off the
free fxtwitter mirror. Account: 639 followers, 265 posts, joined Oct 2023, run
by `@QingTheCreator_` and `@OhJay_001`.

**The campaign window — 1 Oct to 25 Dec 2025: 66 media posts, 217,144 views,
3,184 likes.** So **Ateh's "100,000 views from CTNG" is not only right, it is
conservative** — the campaign cleared 200K on that account alone.

**The low-key launch video — found it.** `1975551991645380828`, 7 Oct 2025:
**34,029 views, 275 likes, 21 reposts, 33 bookmarks** — the biggest post on the
account. *"1 house. 10 creators. 4 projects. Endless possibilities. The CTNG
House is coming..."* Video attached. This matches what Ateh described.

The spine of the campaign, in order:
- `1975551991645380828` — 7 Oct — **34,029** — the launch video
- `1980300264679600403` — 20 Oct — **15,049** — *"CTNG HOUSE is getting even bigger"*
- `1992520155339927773` — 23 Nov — **9,776** — the pre-season
- `1995512082322817351` — 1 Dec — **5,739** — the doors open
- `1996287997696721049` — 3 Dec — **6,104** — the twelve housemates named
- `1997209030180458956` — 6 Dec — **1,784** — day six, guest @SemudaraAbayomi
- `1997694571304616042` — 7 Dec — **31,320**, 239 likes — the winner announced
- `2003435918527725830` — 23 Dec — **1,573** — *"the cameras kept rolling"*

What it was: **Africa's first web3 creators and hackers residency**. One house,
**twelve housemates**, **seven days**. Winner `@FransTp0`; Jojo first runner-up;
`@thenawave` second. Sessions included `@marablossom` on "Building with an
Unfair Advantage". Intelligence partner `@usegeny_ai`; sponsors
`@predictonfliq`, `@NEAR_Blockchain`, `@payritHQ`, `@viraldotnow`,
`@LemonMarkets`, `@usewagyr`, `@OnboardGlobal`.

**Three things to settle before any of this goes on the page:**
- [x] **Whose numbers are they? Answered 26 Dec:** the campaign's, for the
      company — never Ateh's reach. See the standing rule in §1.
- [x] **The credits.** Ateh's confirmed leadership is described separately
      from the 3 Dec post's media credit to @ifemedia_ and edit credit to
      @BH_Studios_.
- [x] **Public framing.** The page says creator residency and describes the
      work without crypto/web3 positioning. Sponsor names are omitted.

Tasks:
- [x] Built `/work/ctng/` as a full case study, matching the existing
      ones.
- [x] Added the page to `sitemap.xml` and `llms.txt`. No CTNG campaign card;
      the homepage uses the approved `see more` link instead.

### CTNG additions requested this pass (built and reviewed locally)

Ateh supplied this CTNG post as the video reference:
`https://x.com/TheCreative_Hut/status/2003435918527725830`
The public post data confirms it is the 23 Dec 2025 post, *"the cameras kept
rolling"*: a 43.968-second 1920×1080 video. Its text says CTNG House will share
videos of what happened inside the house. The mirror showed 1,574 views when
checked; treat this as one post's snapshot, never the campaign total.

- [x] Ateh reviewed the plan and said “build it”.
- [x] Ateh confirms the Content Lead details: scripted the videos, led the
      content team and editing, directed shoots, and coordinated with IFEmedia
      to sync with the livestream and get content from it.
- [x] Do **not** add a CTNG campaign card. Add a single `see more` link below
      the existing campaign cards; use it to lead into the additional campaign
      work, including the CTNG case study at `/work/ctng/`.
- [x] Built the CTNG case study around Ateh's confirmed Content Lead work:
      scripted the videos; led the content team and editing; directed shoots;
      worked with the IFEmedia team to sync with the livestream and get content
      from it. Attribute each activity clearly and distinguish Ateh's role from
      credits given to others in public posts.
- [x] Linked the supplied 23 Dec X video as the page's campaign video. Added
      links to the launch, residency announcement, housemate, livestream and
      winners posts for readers to open at source.
- [x] Read the relevant public posts with the `x-post-reader` workflow and
      record current text/media/metrics below. The CLI clone is in `/private/tmp`;
      its Python request failed on the machine's certificate chain, so the
      matching public FxEmbed endpoints were read in the browser instead.
- [x] For each result, state whose account it came from, its date window, and
      whether it is campaign-wide or a single post. Keep campaign views separate
      from Ateh's personal reach.
- [x] Kept the public description to the creator residency context; omitted
      sponsor names and avoided unresolved claims.
- [x] Added an accessible native mobile “more” dropdown for speaking and press
      to the homepage and all existing page headers. Desktop links remain as
      before; the dropdown destinations work with keyboard and touch.
- [~] Add a simple mobile header dropdown for the secondary destinations
      (currently `speaking` and `press`) so they remain reachable on mobile.
      Preserve the existing primary links and call button; make the dropdown
      keyboard-accessible and close it after a destination is chosen.
- [x] Implementation authorized by Ateh: “build it”.

**Verified post context, current snapshot (read through x-post-reader/FxEmbed):**

- **7 Oct 2025 launch video:** 87.2 seconds, 1920×1080, 34,029 views. Copy
  frames CTNG as one house / 10 creators / 4 projects and opens applications
  to visual creators at Blockfest.
- **20 Oct expansion announcement:** 171.7-second portrait video, 15,049
  views. The account describes moving from a simple content house to a full
  creative residency with guest appearances, team challenges, evictions,
  prizes, and reopened applications.
- **23 Nov pre-season:** 9,777 views. Four people, three sessions: Q&A, a debate
  about influencers versus builders for project growth, and marketing pitches
  using Nectar Finance and UseAzza as examples.
- **1 Dec doors-open post:** 5,739 views; photo post announcing the residency
  opening.
- **3 Dec housemates post:** 44-second 1920×1080 video, 6,107 views. Names 12
  housemates and explicitly credits `Media by @ifemedia_` and `Edited by
  @BH_Studios_`. Ateh's Content Lead, scripting, direction, editing-lead, and
  livestream coordination work is separately confirmed by Ateh; make the
  division of responsibilities legible rather than overwriting these credits.
- **6 Dec stream highlight:** 412.3-second 1920×1080 video, 1,786 views;
  highlights guest @SemudaraAbayomi.
- **7 Dec winners post:** 31,323 views; announces @FransTp0 as winner, Jojo as
  first runner-up, and @thenawave as second runner-up.
- **23 Dec follow-up video:** 43.968 seconds, 1920×1080, 1,574 views; the copy
  introduces a series of videos from inside CTNG House.

These are post-level snapshots, not revised campaign totals. The existing
campaign-window count (66 posts, 217,144 views, Oct 1–Dec 25) remains its own
separately sourced figure. Cite the corresponding post beside each fact if it
is used in the case study.

### 3a-iii. Where 478,000 comes from, and why it is not 6 million

Every figure below was counted post by post off the public accounts on
26 Dec. The tally on the page is the sum of the first five rows.

| Campaign | Views | Where from |
|---|---|---|
| CTNG House | **217,144** | `@TheCreative_Hut`, 66 posts, Oct-Dec |
| SenseiFi | **100,000+** | already verified, on the site |
| Cinematic Streak / Epoch 9 | **100,000** | Ateh's own 18 Dec post, "over 100k impressions" |
| Create West Africa | **55,313** | `@CreateWestAF`, 89 posts |
| OffChart NXT | **6,000+** | already verified, on the site |
| **Total on the page** | **478,457 -> printed as 478,000+** | |
| *(Ateh's own X, for reference)* | *555,146 across 714 media posts* | not counted — it is Ateh's reach, not a client's |

**So the honest campaign total is about 478K, not 6M.** Even adding Ateh's
own account it is ~1.03M. The gap is real and it has to be explained before
any bigger number goes up.

- [ ] `[?]` **Where does the other ~5 million live?** Client accounts Ateh
      doesn't own? YouTube? TikTok? Paid reach? Name the sources and the
      number goes up — one constant changes in `index.html`. Until then the
      page says what can be defended.

### 3a-v. Two corrections Ateh made, 26 Dec — both right

**1. The 555,146 was NOT all of Ateh's views.** Ateh asked *"adding ALL my
views?"* — no. That number is **media posts only: 714 of them.** The account
has **8,397 posts in total**, so roughly 7,700 text posts were never counted,
because the free mirror only exposes posts with media. The true total is much
higher and cannot be read with this tool. **Ateh's 6M is therefore not
contradicted by anything measured here** — it is simply unmeasurable from
outside. What was measured is a floor, not a ceiling.

- [ ] `[?]` The only way to settle it: Ateh's own **X analytics export**, which
      gives impressions across all posts. If Ateh sends it the real number can
      go up with a source behind it.

**2. OffChart NXT was counted wrong.** Ateh: *"you counted OffChart NXT views?
No. It's only in the time period I joined them."* The 6,000+ came off the
existing site copy (pre-event views), not off a counted account, and it was
not scoped to the window Ateh actually worked there.

- [ ] `[?]` **Which account, and which dates?** Give the OffChart NXT /
      StartupSouth handle and the start and end of Ateh's involvement, and it
      gets counted properly, post by post, the way CTNG and Create West Africa
      were.
- [ ] Until then, do not quote an OffChart view count anywhere new. The
      existing card copy stays as it is; it was signed off earlier.

**The tally now reads 1,000,000+ (Ateh's call, 26 Dec).** The label was changed
from *"views across the campaigns"* to **"views across the work"**, because at
1M the figure necessarily includes Ateh's own channel, and the standing rule in
§1 says a campaign figure is the client's result alone. The wider label is what
keeps both things true at once. If the tile is ever moved back to campaigns
only, the number must go back to **478,000+**.

- [ ] `[?]` Ateh confirms "views across the work" is the right label for a
      figure that mixes client campaigns and own channel.

### 3a-iv. Base Creators / Create West Africa (researched 26 Dec)

From Ateh's own 9 Nov post (**11,126 views, 164 likes**):
*"Pleased to announce that I have joined @BasedCreators as the West African
President of @CreateWestAF, a marketing agency on @base."*

- `@BasedCreators` — "Create on Base", **5,787 followers**, 1,436 posts.
- `@CreateWestAF` — "West African Web3 Family", **279 followers**, 1,059
  posts, joined 19 Oct 2025. **89 media posts, 55,313 views.**
- Ateh's role: **West African President** of Create West Africa. Weekly
  community calls, Fireside spaces, creator contests, a partnership with
  The Arena, a $1,000 Zealy contest, chapters including `@CreateLokoja`.

**Correction to what Ateh said on the call:** they are **not shut down**.
`@CreateWestAF` posted on **26 Dec**, the same day as this research, and
`@BasedCreators` is live with 5,787 followers. Something may have ended —
the role, a programme, a funding line — but the accounts are running. Worth
checking before anything on the site describes it in the past tense.

- [x] Ateh's call on placement (26 Dec): Base Creators / Create West Africa
      **can** go in "worked with", as a role, the same as OffChart. Octant
      stays out — it is a grant, which is a different thing again.
- [ ] `[?]` The "crazy revenue" Ateh mentioned — whose, and is it public?
      Nothing on the account states a revenue figure.
- [ ] `[?]` Logo for Create West Africa, and confirmation of which name goes
      on the strip: Base Creators, Create West Africa, or both.

### 3b. The "worked with" list is short (Ateh, 26 Dec)

*"Who I've worked with are way more and longer than this."* The marquee
currently carries three: **SenseiFi, BMedia, OffChart NXT**, plus one logo
with an empty `alt`.

- [ ] `[?]` **The full list from Ateh** — every company, and for each one
      whether it was a client, a grant, or a role. The distinction matters:
      Octant is a grant and must never appear in "worked with".
- [ ] `[?]` A logo for each, ideally SVG or a transparent PNG.
- [ ] Fix the logo with the empty `alt=""` — it is invisible to screen readers
      and to search.
- [ ] Each logo set is repeated 5x per track; adding names means re-checking
      that the strip is still wider than the screen so the marquee stays
      seamless.
- [ ] `[?]` Does any of them need permission before their logo goes up?

### 3c. Still waiting
- [ ] `[?]` A further launch video Ateh said they'd send — not received.
- [ ] Two empty placeholder slots remain in column 3 of the film wall; new
      landscape films go there.
- [ ] `[?]` Is there a master of the Base edit better than YouTube's 480p?

---

## 3d. Speaking, talks and workshops — a new section (Ateh, 26 Dec)

Ateh: *"I went through some people's portfolios and I'm seeing their listing,
their speaking. Can we add the list of speaking events I've been to — talks,
workshops I've held, about storytelling or video creation."*

They are right that this is a gap. It is also the cheapest credibility on the
whole site: it is the one thing that says other people put Ateh in front of a
room, which no amount of self-description does.

### What the X archive actually shows (pulled 26 Dec, 714 media posts)

**Sorted into what Ateh did, because "spoke at" and "went to" are not the same
and the difference is exactly what a reader checks.**

**Spoke / hosted / taught — strong, use these**

| What | When | Role | Post | Views |
|---|---|---|---|---|
| **Web3PHC** | 7 Dec 2024 | **Interview host** — interviewed OGs and devs | `1865520691635744942` | **8,560** |
| **X Space: web3 creators in 2025** | 4-5 Jan 2025 | **Co-host**, with `@Elisha__Sunday`; invited top creators as speakers | `1875917463097074170` | **over 599 live listeners** |
| **"Storytelling in Web3"**, Port Harcourt | 15 Nov 2025 | **Speaker** — *"come catch me talk about storytelling in Web3"* | `1989694355179798905` | 738 |
| **Octant community livestream** | 10 Oct 2025 | **Speaker**, talk titled *"How to make people watch/listen to content"* | `1976262852202967427` | 533 |
| **MetaMask Port Harcourt Meetup** | 23 Jun 2026 | **Speaker** | `2069442177524961531` | 218 |
| **AvaxNG x IAUE** | 25 Jul 2026 | **Host** of the IRL at their own university | `1948740012381532545` | 926 |
| **Cinematic Streak V1 and V2** | Sep-Dec 2025 | **Taught the classes** — 5 weeks, weekly, scripting and editing | `1957706577596522619` | 27,886 |
| **Base onboarding workshop, Port Harcourt** (`@BasedOnes_`) | Jul 2026 | **Organiser**, onboarded **30+** from their university; ran first onchain interactions | `1933238746012651997` | 556 |

**Weaker or needs Ateh's word before it goes up**
- `@OctantApp` **Town Hall**, 2 Oct 2025 — *"my first Town hall"*, 19 minutes.
  Appeared; unclear whether Ateh spoke or attended.
- `@phtech_expo` **hackathon**, 10 Jun 2026 — Ateh pitched Onscript at
  *"one of the biggest Tech events in the city"*. A pitch, not a talk.
- `@StartupSouthNg` **OffchartNXT live session**, 25 Sep 2026 — Ateh promoted
  it; not clear they were on it.
- Ateh's own **Base App spaces**, Aug 2025 — hosted, but no audience figure.

**Attendance only — must NOT be listed as speaking:** Lisk n sip, letsbuild_dao
meetup, the Polkadot hangout, Building on Lisk. Ateh's own 14 Nov 2024 post
says *"I've attended 20+ tech events"* — that is a different claim and should
never be blurred into a speaking list.

### Built 26 Dec

**`speaking` now sits inside awards & press**, below the award and the press
rows, using the same `.press_row` component so it reads as one list. Eight
rows, each linking to the post as the receipt:

1. Octant town hall &middot; Oct 2025 &mdash; **Ateh confirmed 26 Dec they spoke**
2. Octant community livestream &middot; Oct 2025 &mdash; *How to make people watch and listen to content*
3. Port Harcourt &middot; Nov 2025 &mdash; a talk on storytelling
4. MetaMask meetup, Port Harcourt &middot; Jun 2026 &mdash; invited speaker
5. Web3PHC &middot; Dec 2024 &mdash; interview host
6. Cinematic Streak V1 &amp; V2 &middot; Sep&ndash;Dec 2025 &mdash; taught five weeks of classes
7. AvaxNG x IAUE &middot; Jul 2026 &mdash; hosted the campus event
8. Port Harcourt workshop &middot; Jul 2026 &mdash; organiser, 30+ students onboarded

Each row is framed by **what Ateh taught or hosted, not which community ran the
room** — the claim on this site is startups and storytelling. The X Space was
dropped at Ateh's request. **OffchartNXT is off: Ateh confirmed 26 Dec they
promoted it and did not speak.**

**One thing to watch:** a first draft of row 4 said *"Invited to speak on making
content people finish"*. The post says only that Ateh spoke there — the topic
was invented. It was cut back to "Invited speaker" before anyone saw it. The
rule holds: if the post does not say it, the site does not say it.

### Photos pulled from the posts (26 Dec)

17 images downloaded to
`/private/tmp/claude-501/s/832737329766/scratchpad/speaking/`. **They are not
all usable** — looked at, not assumed:

| File | Verdict |
|---|---|
| `web3phc-host-1.jpg`, `-2.jpg` | **Good.** Real event photos of Ateh, 1 MB each, properly shot |
| `metamask-ph-1.jpg` | **Good as proof** — the event flyer listing *AtehOfficial, Founder: Onscript* as a speaker. Not a photo of Ateh speaking |
| `base-workshop-day1-1.jpg` | Group photo at the workshop backdrop |
| `storytelling-ph-1.jpg` | Banner only, Ateh not in it |
| `avaxng-iaue-host-1.jpg` | Merch laid out on a bed, not the event |
| `base-workshop-teaching-1.jpg` | A phone screen |

- [ ] `[?]` **There is no photo of Ateh at a podium except Web3PHC.** If better
      shots exist off X — a photographer's folder, a phone camera roll, the
      organisers — they are worth more than anything in this set.
- [ ] Decide whether the section carries images at all. A plain list reads
      cleanly; a half-set of weak photos would read worse than none.
- [ ] Compress anything used, before committing.

### Tasks
- [ ] `[?]` **Ateh confirms the eight rows as written**, and rules on the four
      weak ones. A speaking list is checked by exactly the people Ateh wants
      to impress; one overclaimed row costs more than four missing ones.
- [ ] `[?]` Anything off X entirely — university talks, school workshops,
      podcasts, panels with no post? Those are invisible to this research.
- [ ] `[?]` The person Ateh mentioned — **"Louis, just joined Notion"** —
      whose portfolio was the reference. Ateh to send the link; worth reading
      before the section is designed.
- [ ] Build it. Proposal: a plain list, not cards — date, event, what Ateh did,
      and a link to the post as the receipt. Same type as the awards and press
      section so it does not read as a new component. Lowercase heading, e.g.
      **"talks and workshops"**.
- [ ] Decide where it sits. Proposal: inside **awards & press**, which is
      already the "other people vouched for this" part of the page, rather
      than a new top-level section that pushes the campaigns further down.
- [ ] Add `Event` structured data for each one, which is exactly the kind of
      thing AEO picks up.

---

## 3h. Review of your changes — 30 Dec

Went through everything on the branch. Nothing is committed yet. Home page
first load is **451 KB over 19 requests**, under the 0.7 MB budget, every
internal link returns 200, and the console is clean on all eight pages.

### What is genuinely good

- **`/work/ctng/` is the strongest case study on the site.** The drone opener
  earns the page. More importantly it gets the two hard things right without
  being told again: it credits media to `@ifemedia_` and editing to
  `@BH_Studios_` and says *"those credits remain theirs"*, and it labels the
  217,144 as **campaign-account totals for that window, not my personal
  reach**. That is the standing numbers rule, honoured.
- **The `more` menu fixes a real hole.** `speaking` and `press` are
  `.nav-secondary`, so they vanished under 768px — a nav link nobody on a
  phone could reach. `<details class="nav_more">` surfaces them, and it is
  hidden on desktop so nothing doubles up. Done on all eight pages.
- Campaign cards now carry logos and a real video frame, plus the
  *click to review* hint. `script.js?v=20261228-campaign-scroll-c2` is
  properly cache-busted — that has bitten this project before.

### Wrong, worst first

- [ ] **The Octant card title cannot be read.** `.work_still-2` sets
      `color: var(--k)` — ink — from when that card was a pale blue gradient.
      It now has a dark photo behind a `rgba(14,17,22,0.72)` scrim, so
      "Cinematic Streak × Octant" and "YOUNGEST GRANTEE" are dark text on a
      dark ground. Cards 1 and 3 are `var(--white)`. **One-line fix**, and it
      is the first thing a visitor sees in that row.
- [ ] `[?]` **The $168K tile.** Two separate problems.
      1. The figure and the label say the same thing twice: the number reads
         `$168K` and the label under it reads *"...an estimated $168K in
         fundraising"*.
      2. *"helped support campaigns that brought in an estimated"* is three
         hedges in one line. **A hedged money claim reads weaker than no money
         claim** — a reader hears someone stretching. Either the number is
         defensible and it should say so plainly, or it should not be on the
         page.
      **Where does $168K come from?** I have no source for it. Every other
      figure on this site was counted post by post and I can show the working.
      This one I cannot, and it is the one claim most likely to be challenged
      in a sales call.
- [ ] **`campaign-layout-preview.html` is served publicly.** It returns HTTP
      200 and is not in `.vercelignore`. It is a scratch file. Delete it or
      ignore it before the next deploy.
- [ ] **The CTNG videos are `preload="auto"`.** `ctng-main-preview.mp4` (3.5
      MB) and `ctng-preview.mp4` (3.1 MB) — **6.6 MB fetched whether or not
      anyone watches**. Every film tile on the home page is `preload="none"`
      for exactly this reason, and a lot of your audience is on Nigerian
      mobile data. `assets/` is now 72 MB in total; `ctng-main.mp4` alone is
      11 MB and `ateh-video-full.mp4` is 7.9 MB.
- [ ] **The metadata still contradicts the hero** (this is §1c, still not
      run). The hero says *marketing and growth for startups, through videos*;
      the `<title>` and meta description still say *video creator and content
      strategist for tech startups*. Both are defensible on their own — having
      both is the problem, and search and LLMs read the second one.
- [ ] **The three speaking photos are orphaned.** Nothing references
      `assets/speaking/*.jpg` any more. The home-page strip went when speaking
      became a single press row, and `/speaking/` has no images at all — which
      is the one thing you asked that section for. The photos are compressed
      and ready; they belong on `/speaking/`.
- [ ] **The Octant card hotlinks `pbs.twimg.com`.** Every other image is
      self-hosted. X can change or block that URL and the card loses its
      picture with no warning. Download it into `assets/`.
- [ ] **`var(--muted)` on `styles.css:1652` does not exist.** The token is
      `--m`. `.work_swipe_hint` falls back to inherited ink instead of muted
      grey.
- [ ] The mobile nav grew from **91px to 138px** — it wraps to two rows now
      that `more` is in it. It works, and it is a sticky bar taking half again
      as much of a phone screen. Worth a look, not urgent.

---

## 3i. The 30 Dec fix pass — done, in the page, not committed

Ateh's list, in their words, and what happened to each.

- **"card is unreadable" / "fix the Octant image stuff"** — done. The Octant card's
  title was `color: var(--k)` (ink), left over from when that card was a pale blue
  gradient. It now carries a dark photo under a 0.72 scrim, so the title was dark on
  dark. It is `var(--white)` now, the same as cards 1 and 3. The photo was also being
  hotlinked from `pbs.twimg.com`; it is self-hosted at `/assets/octant-card.jpg`
  (100 KB), so the card does not break if X changes that URL.
- **"I'll remove that click to review"** — done. The `.work_review_hint` pill is gone
  from all three cards, and its CSS with it.
- **"not really that beautiful on mobile. Where they are going, it's not that
  beautiful"** — done. The mobile campaign row was scroll-jacked: a 140vh track, a
  sticky stage, and JS sliding the cards sideways as you scrolled down, with the next
  card clipped at the screen edge. The three cards simply stack at 767px now. 2.5 KB
  of JS and two CSS blocks deleted; no script runs on that row at all. Three
  follow-on bugs that only showed once it stacked are also fixed: the see-more line
  kept the carousel's sticky offset and left a tall empty gap; the card meta was
  pinned to 196px and left dead white space under a card with two stats; and the
  card-3 logo rule was sized for OffChart's wide wordmark, which stretched the square
  Creative Hut mark into a panel sitting on top of its own title.
- **"the C campaign work, I do believe it could be better"** — done, your way.
  CTNG takes OffChart's card slot (217K campaign views, 66 posts in the window), and
  OffChart moves behind "see more campaign work", which keeps its wording.
- **Speaking photos** — the two real photos are on `/speaking/` now, 16/9, two across,
  with captions. They were sitting unused in `assets/speaking/`.
- **`campaign-layout-preview.html`** — deleted. It was a scratch file that would have
  shipped as a public page.
- **`var(--muted)`** — fixed. That token does not exist; it is `--m`. One use, one line.
- **CTNG `preload="auto"`** — left alone, as you said.
- **The `$168K` tile** — left alone. Waiting on your money numbers.

### The metadata — APPROVED AND APPLIED, 30 Dec

Ateh approved it on the call and set the wording: **"marketing and growth for tech
startups, through videos"** — *tech* startups in the metadata, where someone is
searching, even though the hero reads "for startups". That exact line is now in the
home `<title>`, the meta description, `og:title`, `og:description`, both twitter
tags, the Person schema's `jobTitle` and its `description`, and the opening of
`llms.txt`. Nothing says "video creator and content strategist" anywhere any more.

Also done in the same pass, all of it AEO:

- **The OffChart 6K+ figure is gone everywhere.** It was still in that page's meta
  description, in its `cs_stats` row, and in `llms.txt`. Ateh's correction was that
  it came off old site copy and was never scoped to their window.
- **`llms.txt` rewritten.** It now leads with the new positioning, has a **What Ateh
  does** section naming the four services, carries the **cal.com booking link twice**
  (an AI answer can now tell someone how to hire Ateh), gives CTNG its full context —
  first crypto-Twitter reality show, The Creative Hut, 12 housemates, 7 days, Lagos,
  217,144 views over 66 posts — states once that **every figure is the campaign
  account's own total, not Ateh's reach**, and adds a Speaking section. The duplicate
  CTNG entry under Pages is gone.
- **Structured data on the four case studies.** Each has a `CreativeWork` with
  `author`/`creator` pointing at the Person, plus a `BreadcrumbList`. Before this,
  only the home page had any schema — a case study quoted by an AI answer had nothing
  tying it back to Ateh.
- **`/speaking/` has an `ItemList` of the eight talks**, each an `Event` with Ateh as
  `performer` and a `Place` where the page states one.
- **`og:image:height`** added (there was a width and no height, which breaks some
  preview cards) and **twitter:title / description / image / site / creator** added
  to the home page, which had only `twitter:card`.
- **`/ventures/` had no twitter tags at all.** It does now.
- `/resources/` description updated to the new line.

Checked after: all eight pages and all three AEO files return 200, every `ld+json`
block parses, and the console is clean.

### The AEO picture now, honestly

Already in place and correct: `robots.txt` naming the AI crawlers, `sitemap.xml` with
all 8 pages and `lastmod`, `llms.txt`, one `<h1>` per page, a canonical and an
`og:image` on every page, Person schema with Port Harcourt in `address` and
`workLocation` and `areaServed: Worldwide`.

Still missing, in the order it is worth doing:

1. **Submit to Google Search Console and Bing Webmaster Tools.** Nothing above gets
   read until the site is submitted, and this is blocked on hosting. This is the
   single biggest gap, and it is not a code problem.
2. **`VideoObject` schema for the five films.** It needs a real duration, upload date
   and thumbnail URL per film. I will not guess those — send them, or point me at
   where they are, and it is 20 minutes.
3. **An FAQ block.** AI answers quote question-and-answer text more readily than
   anything else on a page. Three or four real questions a founder asks Ateh — what
   it costs, how long a launch film takes, whether Ateh does strategy without the
   video — would be the highest-value addition left. Only Ateh can answer them.
4. **The bios still say the old thing.** Carrd, Notion, Karma HQ, X and LinkedIn.
   The Notion About page also dates the award to 2023; it is 2024.
5. **`index.html:493`** still has "videos that stick" in a visible list of who Ateh
   works with. That is body copy, not metadata, and Ateh only rejected the phrase as
   a headline — flagging it rather than changing it unasked.

### The original proposal, for the record

### The metadata, for your approval before anything changes

You asked where I want to fix it, not for it to be fixed. Here is the whole list.
Nothing below is in the page yet.

**1. The home page description contradicts the hero.** This is the one that matters —
it is what Google and an AI answer quote.

> now: Ateh Ugoji is a video creator and content strategist for tech startups, based
> in Port Harcourt, Nigeria and working with startups anywhere. Launch films,
> short-form video and campaigns — one drove 22K site visits in a single day.

> proposed: Ateh Ugoji does marketing and growth for startups, through videos. Based
> in Port Harcourt, Nigeria, working with startups anywhere. Launch films, short-form
> video and campaigns — one drove 22K site visits in a single day.

**2. The home `<title>` and `og:title`.**

> now: Ateh Ugoji — Video & content strategy for tech startups
> proposed: Ateh Ugoji — Marketing and growth for startups, through videos

**3. The home `og:description`** still carries the headline you rejected.

> now: Video + strategy for founders who need videos that stick. Launch films,
> short-form video and content strategy for tech startups, from Port Harcourt.
> proposed: Marketing and growth for startups, through videos. Launch films,
> short-form video and the campaigns around them, from Port Harcourt.

**4. The Person schema** on every page says "video creator and content strategist".
Its `jobTitle` and `description` would move to the same line. `address`,
`workLocation` (Port Harcourt) and `areaServed` (Worldwide) stay exactly as they are.

**5. `llms.txt`** opens with the old positioning and does not list `/speaking/` or
`/work/ctng/` in its summary — the sitemap has both, the summary does not.

**6. `/resources/` description** repeats "video creator and content strategist".

**7. A factual error, separate from the positioning.** The OffChart page's description
still says "6K+ pre-event views". You corrected that number on the card and it was
deleted there; it is still in the metadata.

> now: Storytelling lead for OffChart NXT in Port Harcourt: 10+ short-form videos,
> 6K+ pre-event views and 100+ conference registrations.
> proposed: Storytelling lead for OffChart NXT in Port Harcourt: 10+ short-form
> videos and 100+ conference registrations.

The case-study page titles and descriptions (SenseiFi, Octant, CTNG) are about a
specific campaign, not about what Ateh is, so they do not need to change.

### Still open after this pass

- The three "what i do" cards still carry pre-repositioning copy.
- The mobile nav is 138px tall (was 91px) now that `more` wraps it to two rows.
- `/speaking/` still has nine `To fill in:` blocks waiting on Ateh.
- `.speak_head`, `.speak_list` and `.speak_more` are dead CSS now that the home
  section uses `.press_row`. Harmless, not yet removed.
- Nothing in this pass or the last two is committed. Branch `portfolio-refresh`,
  still at `0443a98`.

## 3j. The positioning correction — 30 Dec

**I was wrong about the crypto read, and Ateh corrected me with facts.** I said the
named entities clustered as web3. They do not. The actual count across the whole site
was: the word "crypto" **once**, in `llms.txt`, describing CTNG. "Web3" appears only as
**Web3PHC**, which is a real event name and a fact, and inside one **verbatim X post
quote** on `/ventures/` that must not be edited. That is the entire exposure. My claim
was an impression, not a measurement — the mistake `oro-thresholds-are-measured` warns
about, made again.

### What Ateh said, and what it changed

- **"For CTNG we put Twitter reality show rather than crypto Twitter."** Done.
  `llms.txt` now reads "a seven-day Twitter reality show". The word crypto is now
  **nowhere on the site**.
- **"OffChart is a web2 company. Search them, they are really up there."** They were
  right and I had never looked. Verified 30 Dec:

| Fact | Source |
|---|---|
| #StartupSouth has backed southern-Nigerian founders for **ten years**; OffChart NXT is its **eleventh edition**, a rebrand of the flagship conference | Techeconomy, BusinessDay, Digital Times NG |
| Held **22–23 Oct 2026**, Dr. Obi Wali International Conference Centre, Port Harcourt, theme *Growth Doesn't Follow Maps* | official site, The Sun |
| Founder prize pool **₦30 million**, backed by **Paystack**, **NITDA** and **Renaissance Africa Energy** | The Sun, Techeconomy |
| **66.2%** of the startups that applied had never raised external funding | The Sun |

  Paystack and NITDA are as mainstream as Nigerian tech gets. This is the least
  crypto-adjacent thing in the portfolio and the page did not say so. The case study's
  brief, standfirst, meta description and schema now carry all of it. The stale
  "6,000+ views before the event" line is gone from the body too.
- **`llms.txt` now states the sector outright.** An AI reading bare names — SenseiFi,
  The Creative Hut, Octant — has to guess. It now says: tech startups and the
  institutions around them, a founder conference backed by Paystack and NITDA, a
  fintech product, a media company, a creator programme; some on-chain, some not; the
  question a client brings is always growth, not the technology. That single paragraph
  does more for the AI summary than every meta tag.
- **SenseiFi and OffChart now lead with the outcome, not the views** in `llms.txt`.
  "22,000 site visits in a single day ... off 100K+ views", not the other way round.

### What is proposed but NOT done (Ateh asked how, did not ask for changes)

1. **Flip every stat on the home page so the outcome comes first.** The SenseiFi card
   reads 100K+ views, then 22K site visits. It should be 22K site visits, then views.
   Same for the tally band: $168K and 22,000 are business outcomes, 1M+ is reach.
2. **Octant sits in the middle card — the hero position — and is the one piece that is
   not client work and is the most chain-adjacent.** Ateh set the current order on
   30 Dec, so it stands until they say otherwise. Worth raising.
3. **BMedia is in the worked-with marquee with no page and no mention in `llms.txt`.**
   Ateh says it is a web2 media company. One paragraph from them turns it into
   another non-crypto proof point.
4. **The FAQ remains the single highest-value thing left**, and only Ateh can write it.

## 3k. OffChart, from Ateh's own account — 30 Dec

Ateh answered the six questions. Their answers **corrected the site downward**, which
is the opposite of what a portfolio usually does, and the page is better for it.

### What was wrong

The site said **100+ conference registrations**. Ateh's own figure is **50+ converted**.
The 100+ came off old site copy — the same provenance as the 6K+ pre-event views they
had already corrected. Both are now gone from the page, the meta description, the
`og:description`, the schema, `llms.txt` and `CLAUDE.md`'s facts table.

### What was missing, and is much stronger than what it replaced

- **Ateh pitched #StartupSouth.** They were not approached. That is the second
  self-originated piece of work in the portfolio, after Cresta, and it was nowhere on
  the page. It is now in the chip (`SELF-PITCHED`), the standfirst and the body.
- **They led a team of three editors.** This is the single best growth-operator
  detail on the whole site and it was missing entirely. Running people toward one
  outcome is not the same job as editing, and a founder reads it differently. It is
  now the first stat on the page.
- **The videos were cut from the event itself and run as paid ads.** Not trailers
  made in advance. That is a real craft and media distinction and it was not stated.

New stat row: **3 editors led · 10+ short-form videos · 50+ people converted**.

### What Ateh said that must never go on the site

> "It wasn't a really beautiful work. I won't lie to you. It wasn't beautiful.
> **I wasn't even paid.** That's the crazy part. **But don't add it though. Don't add it.**"

**Ateh was not paid for OffChart. This never appears on the site, in metadata, in
`llms.txt`, or anywhere public. They said so explicitly.** It is recorded here and in
`CLAUDE.md` only so that no future session puts it there by accident.

Their honesty about the campaign under-performing is also not on the page as
self-criticism. What the page does instead is state 50+ plainly and say in one line
that the brief was awareness and awareness is what it bought — true, unembarrassed,
and it does not oversell.

### The positioning question Ateh settled

Ateh: *"Can't I just leave it as it is? Attention, and then outcomes. Attention that
brings outcomes."* **Yes, and nothing changed.** The home page stat ordering stays
exactly as it is: reach first, outcomes beside it. Their reasoning is sound — attention
is the stage they are genuinely strongest at, "attention that brings outcomes" is an
honest pitch, and 22K site visits in a day is the proof the attention converts.
**Do not reorder the home page stats.** It was proposed, considered and declined.

Two things follow from it, both still open:

1. **The $168K tile needs a source before anyone is shown it.** It is the one claim on
   the site that could be challenged on a call, and Ateh is sending the chat where the
   figure came from.
2. **On the next client, agree what to track before the work starts** — signups, demo
   requests, whatever the client counts. One sourced outcome story closes the gap
   permanently, and no amount of rewording does.

## 3l. The money numbers — 30 Dec, from Ateh's Codex chat plus my own checks

Ateh sent the chat where the figures were worked out. I verified what I could against
the posts themselves rather than inheriting it.

### First: the X reader has lost half its ability, today

**Single-post lookups still work. Account and media sweeps are dead — every profile
endpoint now returns 404**, including `@AtehOfficial`, which I swept for 714 media
posts on 26 Dec. Tested 30 Dec: `api.fxtwitter.com/<handle>` and
`/2/profile/<handle>/media` both 404; `api.fxtwitter.com/<handle>/status/<id>` and
`api.fxtwitter.com/i/status/<id>` both 200.

**What this means:** every account total on this site — 55,313 for Create West Africa,
555,146 for Ateh's own media, 217,144 for CTNG — is now a **frozen 26 Dec snapshot that
cannot be re-counted**. They are still honest as recorded, and the date is on the CTNG
one. But nobody can refresh them, and no new account total can be measured this way
until another route is found. Do not promise Ateh a recount.

Verified live, 30 Dec, by single-post lookup:

| Post | Fact |
|---|---|
| `1987420649074081805` (9 Nov 2025, 11,128 views) | *"Pleased to announce that I have joined @BasedCreators as the West African President of @CreateWestAF"* — the **announcement** date, not a proven start date |
| `1975551991645380828` (7 Oct 2025, 34,030 views) | CTNG launch: *"1 house. **10 creators**. 4 projects."* |

### A discrepancy nobody has caught

The CTNG launch post says **10 creators**. The site said **12 housemates**. Ateh said
**"Put 10"** on 30 Dec, so the home card pill, the case study's stat row and `llms.txt`
now read 10 creators.

**But the CTNG page itself had already reconciled the two, and I had not read it when I
asked.** `work/ctng/index.html:119` says: *"The 7 Oct launch introduced the house as one
house, ten creators and four projects; the format later expanded into the seven-day
residency with twelve housemates."* Whoever wrote that page knew both numbers and
explained the difference deliberately — 10 was the launch line-up, 12 was the residency.

**RESOLVED: it is ten, everywhere.** Ateh checked the live page and said *"in the
brief, it's still saying that it's 12 housemates."* The body copy now matches the
tiles — standfirst, brief, and the story section, which no longer claims the format
"expanded into the seven-day residency with twelve housemates". That expansion was
never sourced to anything; the only sourced figure is the 7 Oct launch post.

Verified on the rendered page: **0 occurrences of "twelve" or "12 house", 3 of "ten
creators"**, stat row 217,144 / 10 / 7 days. Also `index.html` pill and `llms.txt`.

**The count is 10 creators. Do not reintroduce 12.**

### The Based Creators money, and why none of it can go on the site

Ateh's role: announced **9 Nov 2025**, ended **1 Jan** (their own date). Roughly seven
to eight weeks.

| Figure | What it actually is | Verdict |
|---|---|---|
| **800+ ETH raised**, 1.1M tasks/interactions | Partner-wide aggregate across multiple ICM campaigns, in a pre-$SIGNALS-TGE update | **Unusable.** Posted *after* 1 Jan, not broken down by campaign, and not attributable to Ateh |
| **630 ETH raised** | Posted 16 Jan | **Unusable.** Also after the exit |
| The Agency **4444** | 4,444 supply, 0.25 ETH whitelist mint price | **Not a raise.** 1,111 ETH only if every item sold at that price; no published total exists |
| TitaniumFi | $1,000 USDC Zealy pool; 10%-of-AUM-to-$Ti *scenarios*; 9.1% monthly return | **Not money raised.** Fund page now reads zero and investors were refunded |
| **$7,000 Octant grant** | Real money, actually received, publicly verifiable as Epoch 9 | **Usable — the only clean one** |

The pattern across every one of these: they are **project fundraising totals, posted
after Ateh left, for campaigns Ateh contributed to among many other people**. Putting
any of them on a personal portfolio invites exactly one question on a call — *"which
part of that was you?"* — and there is no good answer. Codex's suggested wording,
*"supported campaigns that helped raise 800+ ETH"*, is carefully hedged and still
fails the date test.

### The $168K tile is still unsourced, and the chat does not source it

Ateh added it themselves: *"helped support campaigns that brought in an estimated $168K
in fundraising"* (`index.html:325`). **The figure appears nowhere in the Codex chat.**
It is not the 800 ETH, not the 630 ETH, not the $7K, and not any Titanium number. It is
the largest claim on the site with the thinnest backing, it sits in the tally band where
every visitor sees it, and it is the one line a sharp founder would test first.

**Recommendation, stated plainly: replace it with the $7,000 Octant grant, or take it
down until Ateh can say where it came from.** $7K is smaller and it is bulletproof —
real money, received, publicly verifiable, and unambiguously Ateh's. A small true number
beats a large unprovable one on a page whose whole job is to survive a sales call.
**Not changed — this is Ateh's call and they have not made it.**

### What Ateh wanted and what the evidence supports

- *"One million views across the work — I think it's beyond one million, maybe 1.5"* —
  cannot be substantiated, and now cannot even be re-measured. The 478K campaign-account
  figure and the 555K personal-media figure are **different kinds of number** and adding
  them is not honest. 1M+ stays.
- *"Five campaigns launched doesn't look pretty"* — agreed, and it is not on the site.
- *"22,000 views"* — it is already labelled **site visits**, which is correct and
  stronger. Leave it.

## 3m. Where $168K comes from — solved, 30 Dec

**I found the derivation. It is exact.**

```
800 ETH  (the partner-wide aggregate in the pre-$SIGNALS-TGE update)
 x 10%   (Ateh's attribution of what their marketing helped bring in)
 =  80 ETH
 x ~$2,100/ETH
 = $168,000
```

Tested against the alternatives: 630 ETH gives $132K at the same price, 1,111 ETH
gives $233K. Only 800 ETH at ~$2,100 lands on $168,000. **The number was not invented
and Ateh can explain it** — which is more than I could say this morning.

**Ateh's framing matters and I had it wrong at first.** It is not 10% *of the money as
their cut*. It is *"I helped them bring in approximately $168K"* — the share of the
raise their marketing is credited with driving. The tile's existing wording, *"helped
support campaigns that brought in an estimated $168K in fundraising"*, is close but
reads as though the campaigns raised $168K in total. Ateh's own sentence is better:
**"helped bring in an estimated $168K"**. Not changed; proposed.

**Ateh's decision, 30 Dec: keep the tile. Do not swap it for the $7,000 Octant grant.**
That was offered and declined. Do not offer it again.

### What the figure rests on, stated once so nobody has to rediscover it

Three estimates stacked on each other:

1. **800+ ETH** — a self-reported aggregate in a social post, across multiple ICM
   partner campaigns, never broken down by campaign. I searched for an official
   announcement and **could not find one**.
2. **Posted after 1 Jan**, which is Ateh's own end date at Based Creators.
3. **10%** — Ateh's own attribution. Nobody measured it.
4. **~$2,100/ETH** — an unstated price that moves the answer a lot. At $3,000 the same
   80 ETH is $240K; at $2,000 it is $160K.

One hard figure did turn up and it points the other way: the **Scatter listing for the
4444 collection shows 1,629 of 4,444 minted (36%), 3.90 ETH volume, 198 owners**,
snapshot date unclear. That is not a collection that raised hundreds of ETH on its own.
The 800 ETH was partner-wide, so 4444 is only part of it — but it is worth knowing that
the one piece anyone can check independently is small.

**None of this makes the tile dishonest.** "Estimated" is doing real work and Ateh can
show their arithmetic. It does mean the question *"where does $168K come from?"* has a
four-step answer, and a founder who asks it on a call needs Ateh ready with it. That is
the actual risk, not the number.

Still outstanding: **Ateh is sending The Agency's profile** so the 800 ETH can be
checked at source, and ideally re-dated to the Nov-Dec window.

### CJMG and "City NG" — both are CTNG

Codex asked what these were. They are **speech-recognition manglings of CTNG, the same
company named twice** in one voice message. Nothing on the site uses either string; the
confusion lived only in that chat. But it matters, because the 1.5M estimate was built
on that list, and it double-counted:

| Measured, 26 Dec snapshot | Views |
|---|---|
| Ateh's own X media | 555,146 |
| CTNG `@TheCreative_Hut` | 217,144 |
| SenseiFi | 100,000 |
| Cinematic Streak | 100,000 |
| Create West Africa | 55,313 |
| **Client/campaign accounts only** | **472,457** |
| *Everything added, personal and client mixed* | *1,027,603* |

Ateh's spoken sum was 500K (own) + 200K ("City NG" = CTNG) = 700K, then ~1.5M once
Based Creators was added. **For 1.5M to hold, Based Creators would need to supply
800,000 views. The one Based Creators account ever measured, Create West Africa, had
55,313 — short by a factor of 14.5.** And even 1,027,603 is not a legitimate headline,
because it mixes Ateh's personal reach with client accounts, which is the exact thing
Ateh's own standing rule forbids.

**1M+ stays.** It is the only figure the evidence carries, and the account sweeps that
produced these numbers no longer work (see §3l).

## 3n. Counters and the LinkedIn mark — 30 Dec

- **All three CTNG stats count up now** (Ateh: *"I want the 10 creators and the 7 days
  to count up too"*). The counter was `querySelector` — one element — so only 217,144
  ever animated. It is `querySelectorAll` now and takes a `data-suffix`, which is how
  "7 days" counts as a number and keeps its word. Measured mid-flight: at 680 ms the
  row reads **134,003 / 6 / 3 days** and settles on **217,144 / 10 / 7 days**. At
  180 ms, before any animation starts, it already reads the true values — the
  no-zeros rule holds.
- **The LinkedIn mark replaces the word "LinkedIn"** in the footer of all seven pages
  that have one, sized 18px and filled `#363636` to match the X mark beside it.
- **Every page's `script.js` query string is now `?v=20261230-stats`.** Six pages were
  still on `?v=20261228-2`, so they would have served the old single-element counter
  from cache.

### Two gaps found while doing it, neither fixed

1. **`work/ctng/index.html` has no real footer.** It is one line — the copyright. No
   nav links, no email, no socials, so the best page on the site is a dead end for
   anyone who reaches the bottom of it. Every other page has the full footer.
2. **The 10-vs-twelve conflict is still live in the CTNG body copy.** See §3l.

## 3o. The Agency / Based Creators page — PLAN ONLY, nothing built

Ateh asked to plan this after the PR. Nothing below is built.

### The recommendation: one role page, not three campaign pages

The obvious move is a case study for The Agency, and I think it is the wrong one.
Three reasons:

1. **Three more crypto nouns.** The Agency, 4444, $SIGNALS, PSX, TitaniumFi — a
   campaign page for each would put five on a site that currently contains the word
   "crypto" zero times, right after Ateh said they do not want to be read as web3.
2. **Every number fails the date test.** 800+ ETH and 630 ETH were both posted after
   1 Jan. 4444 has no published raise. TitaniumFi's fund page reads zero and
   investors were refunded. A campaign page with no defensible result is a page that
   invites the one question Ateh cannot answer.
3. **The actual asset is the title, and it has no home on the site at all.** Ateh was
   **West African President of Create West Africa, at Based Creators** — and that
   appears nowhere. Not in the nav, not in a card, not in `llms.txt`. It is the only
   executive title in the portfolio and the site is silent on it.

**So: one page, `/work/based-creators/`, about the role, with The Agency, 4444 and
TitaniumFi as campaigns inside it.** A president who ran marketing across a partner
network reads as a growth operator. Three separate token-campaign pages read as a
crypto marketer. Same facts, and the first is what Ateh says they want to be.

### What the page can claim today, without anything new from Ateh

| Claim | Status |
|---|---|
| West African President, Create West Africa, at Based Creators | **Solid** — Ateh's own 9 Nov post, 11,128 views, verified live 30 Dec |
| Nov 2025 – 1 Jan | **Solid** — announcement post plus Ateh's own end date |
| 55,313 views across 89 media posts, `@CreateWestAF` | **Solid as a 26 Dec snapshot**, and must be labelled as one; it cannot be re-counted (§3l) |
| Marketing support across The Agency, the 4444 genesis collection and TitaniumFi | **Solid as participation**, with no number attached |
| Community calls, creator contests, CreateLokoja chapters, The Arena partnership | **Solid as activity**, from public posts |
| Any ETH figure | **Not usable.** See §3l |

That is enough for a real page: a title, a window, a measured account total, and three
named partner campaigns. It is thinner on outcomes than CTNG, and it should not pretend
otherwise.

### What is needed from Ateh before it is worth building

1. **The Agency's profile**, which they are sending — so the 800 ETH can be sourced and
   ideally re-dated into the Nov–Dec window. If any part of it accrued before 1 Jan,
   the strongest claim on the page becomes available.
2. **What they actually did**, in the shape that worked for OffChart: did they run a
   team, how many people, which campaigns did they personally lead rather than support,
   and what did they ship. "Led three editors" turned OffChart from a weak page into
   the best evidence on the site. The same question will do the same here.
3. **A logo** for the worked-with marquee. It currently carries four: bmedia, offchart,
   senseifi, the-creative-hut. Based Creators is a real client relationship and is
   missing from it.
4. **Whether Based Creators goes in the campaign row.** It is three cards and Ateh set
   that order on 30 Dec. This page would most likely sit behind the see-more link
   alongside OffChart rather than displacing a card.

### The honest risk, stated once

This is the thinnest-evidence page on the site and the most crypto-adjacent. It is
worth building for the **title**, not the numbers. If Ateh cannot answer question 2
with something concrete, the better version is not a page at all — it is one line in
the about section and an entry in `llms.txt`, which costs nothing and still gets the
presidency in front of an answer engine.

## 3p. Vercel, debugged — 30 Dec. Four findings, one of them the whole problem.

Ateh asked: *"can't you push the update and it moves to Vercel automatically?"*
**No. It never has.**

### 1. The GitHub repo is not connected to Vercel

`vercel project inspect ateh-portfolio` says, in plain text: **`Git Repository: Not
connected`**. Every deployment so far was run by hand from this machine. Pushing to
`main` does nothing at all.

### 2. So the live site is four days stale

| Age | Deployment | |
|---|---|---|
| **4d** | `ateh-portfolio-a8utaiea2-ateh.vercel.app` | **Production (Current)** |
| 5d | five earlier ones | |

Everything since 26 Dec is **not live**: `/work/ctng/`, `/speaking/`, the repositioning,
the mobile stack, the corrected numbers, the structured data. All of today's PR is
sitting on `main` and reaching nobody.

### 3. There is no custom domain on the account

`vercel domains ls` returns **0 domains**. Not `ateh.com`, not anything.

### 4. atehofficial.com is not registered — by Ateh or by anybody

Ateh corrected the domain on 30 Dec: it is **atehofficial.com**, and `ateh.com` was a
mistake. All 93 references across 13 files are changed.

But: `dig` returns no NS and no A record, and Vercel says **"The domain
atehofficial.com is available"** at **$11.90/year**. So it is not a domain Ateh owns
and needs to point — **it does not exist yet and has to be bought.**

### Why this matters more than it looks

Every page now carries `<link rel="canonical" href="https://atehofficial.com/...">`,
and `robots.txt` points at `https://atehofficial.com/sitemap.xml`. A canonical tag
aimed at a domain that does not resolve tells a crawler *"the real version of this page
lives over there"* — and there is nothing there. **If the site goes live on a
`.vercel.app` URL while the canonicals point at an unregistered domain, the AEO work
does not just fail to help, it actively suppresses the live copy.** The domain has to
exist before, or at the same time as, the site goes public.

### The order this has to happen in

1. **Ateh buys atehofficial.com** — $11.90/yr, and it must be Ateh who does it; this
   is their money and their account. Buying it through Vercel is simplest because DNS
   is then automatic, but any registrar works.
2. ~~**Connect the GitHub repo to Vercel**~~ **DONE, 30 Dec** (Ateh: *"Connect it"*).
   `vercel git connect` → `Git Repository: Ateh-Ugoji/Ateh-portfolio (GitHub)`,
   `Production Branch: main`. Connecting did not itself fire a build — production is
   still the 26 Dec deployment. **The next push to `main` is what deploys.**
3. **Add the domain to the project** and let it issue the certificate.
4. **Then** submit to Search Console and Bing. Not before: there is no point indexing
   a URL that is about to change.

### The old unreachability was the network, and the domain fixes it

Proved 26 Dec: `ateh-portfolio.vercel.app` **and** unrelated `shadcn-ui.vercel.app`
both failed from Ateh's Chrome, while `nextjs.org`, `*.pages.dev` and Netlify loaded
fine. All of `*.vercel.app` is blocked on their network. **Vercel's custom-domain IPs
`76.76.21.21` and `216.198.79.1` answered from that same network (308).** So a custom
domain does not just look better — it is the thing that makes the site reachable for
Ateh at all.

### Still open

- **Revoke the Protection Bypass for Automation secret** on
  `prj_4dDZH0M6nUbxQ1GpW59j6UjVaksR`. Added during the 26 Dec debugging, never removed.

## 3q. The first automatic deploy — 30 Dec. It fired. I could not see it.

PR #4 merged at 12:13. **52 seconds later Vercel had a new Production deployment**,
`ateh-portfolio-45k3jrunv-ateh.vercel.app`, status Ready, 6s build, target production.
The two branch pushes also produced Preview deployments. **The Git connection works and
merging to `main` now deploys. That was the thing being tested and it is proven.**

### What I could not do, and why it is not a Vercel fault

I could not fetch the deployed site to check the HTML. Every request returned `000`.
The diagnosis, step by step:

| Test | Result |
|---|---|
| `curl https://vercel.com`, `https://example.com` | **200** — general egress is fine |
| `curl` the deployment URL | **000** |
| `dig` the deployment host | resolves: `216.198.79.195`, `64.29.17.195` |
| TCP 443 to those IPs | **open** |
| TLS handshake | **hangs after Client hello**, no Server hello |
| Same hang with SNI `atehofficial.com` and `example.org` on those IPs | **yes** |
| Same hang on `216.198.79.1` and `76.76.21.21` | **yes** |

So it is not SNI-based, not `*.vercel.app`-specific, and not Vercel: **this sandbox's
egress completes TCP but not TLS to Vercel's edge IPs.** A browser on the user's own
machine is not subject to it.

**This says nothing about Ateh's network**, and must not be confused with the 26 Dec
finding, which came from Ateh's real Chrome and is the reliable one: there,
`ateh-portfolio.vercel.app` *and* unrelated `shadcn-ui.vercel.app` both failed while
`nextjs.org`, `*.pages.dev` and Netlify loaded.

### So the state is honest but incomplete

- **Confirmed:** the merge triggered a production build, from the merged commit, and
  Vercel reports it Ready.
- **Not confirmed by me:** that the served HTML carries today's work. No tool available
  here can reach it, and the deployment file-tree API returns `File tree not found`
  for this project.
- **Ateh cannot confirm it either**, because `*.vercel.app` is unreachable from their
  network.

**Which makes buying `atehofficial.com` the next real step, not a nicety.** It is the
only way either of us sees the site. $11.90/yr, Ateh's own purchase.

## 3r. The site is live, and the canonicals now say so — 30 Dec

**`ateh-portfolio.vercel.app` is serving today's work.** Vercel's alias table is the
proof:

```
ateh-portfolio-45k3jrunv-ateh.vercel.app -> ateh-portfolio.vercel.app
ateh-portfolio-45k3jrunv-ateh.vercel.app -> ateh-portfolio-ateh.vercel.app
ateh-portfolio-45k3jrunv-ateh.vercel.app -> ateh-portfolio-git-main-ateh.vercel.app
```

`45k3jrunv` is the deployment the PR #4 merge produced. The production alias points at
it, so the CTNG page, `/speaking/`, the repositioning and the corrected numbers are
all public right now.

Ateh: *"we will be deploying on the vercel for now, the .vercel app."* So **all 89
URL references moved from `atehofficial.com` to `https://ateh-portfolio.vercel.app`** —
canonicals, `og:url`, `sitemap.xml`, the `robots.txt` Sitemap line, `llms.txt` and the
Person schema. A canonical has to name where the page actually lives; aimed at an
unregistered domain it would have told every crawler the real page was somewhere that
does not exist, which is worse than having no canonical at all.

**This is one find-and-replace to undo.** The day `atehofficial.com` is bought, swap
`https://ateh-portfolio.vercel.app` for `https://atehofficial.com` and the whole site
moves over.

### Neither of us can load it, and that is still true

The in-app browser timed out on `https://ateh-portfolio.vercel.app` just as the shell
did. Combined with §3q, that is two independent clients here that complete TCP to
Vercel's edge and then hang on TLS — and Ateh's own Chrome could not reach
`*.vercel.app` on 26 Dec either. **So the site is live and verified live by Vercel's
control plane, but nobody in this conversation has actually looked at it.** Anyone on
a different network can.

**Search Console and Bing can be submitted now**, since the URL is no longer about to
change. That is the next AEO step and it is no longer blocked on a purchase.

## 3s. Search Console and Bing — written up 30 Dec, waiting on Ateh

Steps are in `SEARCH-CONSOLE.md` (gitignored from deploys). Two findings shaped it:

**Use a URL-prefix property, not a Domain property.** A Domain property verifies by DNS
record and Ateh does not own `vercel.app`, so that route is closed until
`atehofficial.com` is bought. `https://ateh-portfolio.vercel.app` as a URL prefix works;
Google treats each subdomain as its own site.

**Use the meta tag, not the HTML file.** `vercel.json` sets `cleanUrls: true` and
`trailingSlash: true`. A request for `/google<token>.html` is very likely redirected —
`cleanUrls` strips `.html`, `trailingSlash` adds `/` — so Google would ask for one URL
and be sent to another, and verification wants the file at the exact URL. The meta tag
in `index.html`'s head avoids it. Same reasoning rules out Bing's XML file.

**The one check that matters: URL Inspection.** Vercel serves `X-Robots-Tag: noindex`
on preview deployments *and on superseded production deployments*. The current alias
should be clean, but **nobody here can load the site to read the headers** — shell,
in-app browser and the Chrome extension are all blocked from `*.vercel.app` (§3q, §3r).
URL Inspection is the only tool that will say. If it reports "Excluded by 'noindex'",
the fix is a header rule in `vercel.json` and nothing should be submitted before that.

**Waiting on Ateh:** the `google-site-verification` token from the HTML tag option.
Then it is a one-line edit, a merge, and they press Verify.

**Said plainly in the doc:** indexing takes days to weeks, is not guaranteed, and the
thing that actually moves it is links from pages Google already crawls often — the X
profile, Notion, the Carrd, client and event pages. One such link beats everything in
the document.

## 3t. Lumi, read end to end — 30 Dec. The portfolio is its proof list.

Ateh asked for a `LUMI.md`: everything about Lumi, and where this work meets it. Written as
`LUMI.md` (in `.vercelignore`), from a full read of `~/gemini/Lumi-agent/`: `AGENT.md`,
`README.md`, `lumi/AGENTS.md`, all of `lumi/docs/audit-2026-12/` including `clicky/` (Ateh's own
playbook), `apps/outreach/` and `lumi_ai/outreach/`.

### The finding

**`customer_cards.proof` is `[{claim, url}]`. A case study is a claim and a URL. They are the same
shape, and the column is empty.**

`lumi_ai/outreach/draft.py` enforces it in code, not in a prompt:
- every sentence about Ateh must be backed by a numbered proof item, or the draft fails with
  *"This about you is not on your proof list"*
- every link must be a proof URL
- `invented_numbers` rejects any figure not found in a source that was actually read
- the draft prompt: *"When our_proof is empty say nothing about our work, experience or clients."*

So Lumi can find a funded startup, read the founder, reason about the need and draft a message —
and that message may not mention one thing Ateh has made. **Lumi's audit scores it
`⬜ Your proof list — Empty`.**

### Three things that were not true a week ago, and now are

1. **The URLs resolve.** Live since the 30 Dec auto-deploy (§3q, §3r).
2. **The numbers survive the check.** `invented_numbers` compares a figure against *the source* —
   and the portfolio is the source. The two figures that were never counted, "6K+ pre-event views"
   and "100+ registrations", are gone (§3k). A draft quoting them would have passed and still been
   false.
3. **The claims are campaign claims.** Ateh's standing rule, *"all the views is for the company
   I've worked for, and not my reach"*, is exactly what a proof list is for.

Verified 30 Dec against the pages: senseifi 100K+/22K/200+, ctng 217,144/10/7 days, startupsouth
3/10+/50+, octant 27/50+/60+, speaking 8/30+.

### What Lumi itself says was blocking, and is now done

`05-first-outreach-batch.md`, "Before you send", line 1: *"**Your portfolio works.** Clicky found
empty film tiles and case studies on 21 December. Everyone here will look."* And `04`: *"Finish the
portfolio... Every prospect will look there first."* That was 21 December. The wall is full, the
case studies are written, the numbers are dated, the site is live.

### Left open, and they are Ateh's

- **The three videos they are proudest of.** Unchanged since 21 Dec, and the proof list stays empty
  without them. Smaller now the site is live.
- **The "VC firm" claim.** Five drafted messages say *"led storytelling at a Nigerian VC firm"*.
  True, and it is the OffChart NXT work — but `/work/startupsouth/` never uses those words, and
  Lumi checks the claim text. Either the claim is reworded to match the page or the page gets a
  line that matches the claim. **Ateh's call.**
- **`Ateh_Startup_Outreach_System.md` uses "his" throughout.** Any message drafted from it needs
  reading for that first.
- **Per-film permalinks.** Five drafts carry a `[video]` gap wanting one link to one film. The wall
  is a grid with a fullscreen player, not eight pages. Real work, not done.
- **The FAQ.** The gap an answer engine feels is the same gap a founder feels after clicking a cold
  DM: what it costs, how long, what happens first.

### What I do not do

Run Lumi, enter anyone into it, draft a message to a real person, or add a claim to the site
because a message needs it. The claim comes first and the page proves it.

## 3g. Built 26 Dec, third pass

- [x] **The stat band is the site's own card.** It was a bespoke tile and Ateh
      asked, fairly, *"where is your design ethic?"* It now uses
      `.card_grid` / `.card` / `.card_title` / `.card_body`, exactly as
      "what i do" does. Reads **1M+**, not 1,000,000+.
- [x] **The zeros are fixed.** The band shipped `0` and relied on a scroll
      observer to fill it in, so Ateh opened the page and read "0 views,
      0 campaigns, 0 site visits". The real figures are now in the HTML and
      the script only animates them — nothing is ever blanked in advance.
      **Rule: a number that animates must be correct with JS off.**
- [x] **Cal.com is wired as the primary action** —
      `https://cal.com/chukwuladi-ugoji-xxk7lz/30min`, on the nav button, the
      hero, both CTA bands and the contact line, all seven pages, new tab.
      The inquiry email stays as the quiet secondary in the contact section.
- [x] **Speaking fixed on desktop.** It was a bare chip hanging under the press
      rows with three oversized 4:3 images. It now has a rule above it, a
      chip + `talks and workshops` heading, and 16/9 photos.
- [x] **The MetaMask flyer tile is out.** It was a square graphic that cropped
      its own title off at 16/9 — and a flyer is not a photo of the event.
      Two photos now. **Say if you want it back** and it goes back with a
      `contain` fit instead of a crop.

### Open on the booking funnel

- [ ] `[?]` Should the Cal.com booking form ask the four questions the draft
      email asks — company, what they need, timing, budget? A call that starts
      with those answered is a different call.
- [ ] `[?]` The nav button now reads **Book a 30-min call** rather than
      *Work with Ateh*. Clearer, but less yours. Keep or revert?

---

## 3f. Built 26 Dec, second pass

- [x] **Campaign cards carry real numbers.** SenseiFi 100K+ / 22K / 200+;
      Octant 50+ films / 60+ creators / 27 backers; OffChart 10+ videos /
      100+ registrations. Blue Inter Tight, same shape as the case-study
      stats. The numbers were always on those cards — in 13.5px grey, which
      is why Ateh looked at the section and saw none.
- [x] **OffChart's "6K+ pre-event views" is deleted**, per Ateh's correction:
      never counted, never scoped to their window.
- [x] **Nav: `about` and `contact` out, `speaking` in**, on all seven pages.
      `speaking` and `press` are `.nav-secondary` — desktop only. A fifth
      primary link overflows at 375px, and the nav has to stay at 91px.
- [x] **Speaking has photos instead of outbound links.** Three real shots
      (Web3PHC, the workshop, the MetaMask speaker card) over a plain
      eight-row list, and one internal link to `/speaking/`. Nothing in that
      block sends a reader to X.
- [x] **`/speaking/` built** — nine blocks, in the case-study design system,
      added to `sitemap.xml` and `llms.txt`. `tasklist.md` added to
      `.vercelignore` so it is never served.

### What `/speaking/` needs from Ateh

Nine `To fill in:` blocks are on the page, each with its exact question. The
page is honest but thin until they are answered — I will not invent what a
talk covered or who was in the room.

- [ ] `[?]` The Octant livestream: the two or three points someone walked out with.
- [ ] `[?]` The Octant town hall: what you spoke about, and whether this was where
      you presented Cinematic Streak to the cohort.
- [ ] `[?]` The storytelling talk: who ran it, roughly how many people.
- [ ] `[?]` MetaMask: what your slot covered, how many turned up.
- [ ] `[?]` Web3PHC: **who you interviewed.** Two or three names make that entry.
- [ ] `[?]` AvaxNG x IAUE: what the event was for, what hosting involved.
- [ ] `[?]` Cinematic Streak: week one and week five. **And is there a creator from
      the cohort whose work took off afterwards?** That is the single strongest
      thing this page could carry — it is proof the teaching worked.
- [ ] `[?]` The workshop: why you ran it, what came of it.
- [ ] `[?]` **The personal notes.** You gave one already: the event day you had
      tests at school and came anyway because you were hosting. Which event,
      and what happened? These are the only lines on the site nobody can fake.
- [ ] `[?]` More photos. Three real shots exist. An organiser's folder or your
      camera roll would be worth more than anything I can pull from X.

### Still open from this pass

- [ ] `[?]` **The SenseiFi card** — Ateh: *"we need to find a way to fix this
      SenseiFi stuff."* Not yet clear what is wrong: the image, the copy, or
      that the campaign ended badly and the card still reads as a win. Ask.
- [ ] **`what i do` still needs updating** to the new positioning. The three
      cards still say video edits / growth strategy / launch films, written
      before "marketing and growth for startups, through videos".
- [ ] **The metadata rollout (§1c) is still queued** — the hero and the nav now
      say one thing and every `<title>`, meta description, OG tag and the
      Person schema still say "video creator and content strategist for tech
      startups". The site contradicts itself until this runs.

---

## 3e. Book a call — the conversion funnel (Ateh, 26 Dec)

Ateh: *"most people's conversion funnel is 'have a call with me'... we need a
place to book a call rather than just emailing. A 30-minute call, so I can
understand your problem. Straight to the point."* **Not being built yet.**

Today every "Work with Ateh" button opens a pre-written email. That is a
higher-friction ask than it looks: the visitor has to write something, and
most won't.

- [ ] `[?]` **Which scheduler?** Cal.com has a free tier and is the obvious
      pick on a $0 budget; Calendly's free tier allows one event type, which
      is enough for a single 30-minute slot. Ateh picks and creates the
      account — I don't create accounts.
- [ ] `[?]` **Does the email option stay?** Proposal: the call becomes the
      primary button everywhere, with the email kept as a quiet secondary
      link. Some people will not book a call with a stranger, and losing them
      entirely would be worse than the friction.
- [ ] Set the booking questions so the call starts informed: what the company
      does, what they need, when, and budget — the same four the draft email
      already asks for.
- [ ] Swap the buttons: hero, the closing CTA band, and the nav button on all
      six pages.
- [ ] `[?]` Timezone. Ateh is in Port Harcourt (WAT) and the clients are not;
      the scheduler must show the visitor's own timezone.
- [ ] `[?]` Ateh said they'd send a list of portfolios to compare against.
      Worth reading before this is designed — the funnel is the thing they
      were studying.

---

## 4. `/resources/` — built, not finishable

The page is live and correct. It cannot deliver anything until the files exist.

- [x] Four-step gate: paste the post, follow, email, files (26 Dec, `0443a98`)
- [x] Email capture on FormSubmit, honeypot, failure still lets people through
- [x] Saved progress versioned so old state can't fake an unlock
- [ ] `[?]` **One link for the bundle** — a Drive folder or one zip with all
      three packs. Sets `BUNDLE` in `resources/unlock.js`. Nothing downloads
      until this exists.
- [ ] `[?]` The sound pack: name and rough size.
- [ ] `[?]` The fonts: **licensed to redistribute?** Open fonts can ship;
      commercial ones have to become a link list instead. Cannot go live
      without this answer.
- [ ] `[?]` What shape is "edit with claude" — a Claude skill, a prompt set,
      or a repo?
- [ ] `[?]` **Ateh clicks the "Activate Form" link** FormSubmit emailed on
      26 Dec. Until then sign-ups are held, not delivered.
- [ ] Swap `ENDPOINT` to FormSubmit's random alias once confirmed, so the
      address isn't sitting in public HTML.

---

## 5. Hosting — on hold

- [x] Deployed to Vercel; production is `ateh-portfolio.vercel.app`, Ready
- [x] Confirmed the live files are byte-identical to the latest commit
- [x] Confirmed `CLAUDE.md`, `PLAN.md`, `README.md` are not on the public site
- [x] **Diagnosed why Ateh can't open it** (26 Dec): their network cannot reach
      `*.vercel.app` at all — an unrelated Vercel site fails identically in
      their Chrome while `vercel.com` loads. The site serves fine to everyone
      else; verified by an off-network fetch returning HTTP 200 and the right
      page.
- [ ] `[?]` **`atehofficial.com` is on hold.** Ateh, 26 Dec: *"right now we cannot do
      atehofficial.com. We cannot point it yet. So just hold off on it. We will let you
      know when."* Not touching DNS.
- [ ] Open, not started: a mirror Ateh can actually open from their own
      network. GitHub Pages and Cloudflare Pages both load for them; note that
      the site uses root-absolute paths, so it needs a domain root, not a
      `/repo/` subpath.
- [ ] Revoke the Protection Bypass secret added by accident on
      `prj_4dDZH0M6nUbxQ1GpW59j6UjVaksR`.
- [ ] Add `tasklist.md` to `.vercelignore` with the next deploy, so this file
      doesn't get served at `/tasklist.md` the way `CLAUDE.md` nearly was.
- [ ] Connect the GitHub repo to Vercel — blocked on Ateh adding a GitHub
      Login Connection in Vercel account settings.

---

## 6. Research already done (don't redo this)

Pulled from Ateh's own X posts, 714 media posts back to Dec 2023, via the free
fxtwitter mirror. Figures are what the posts say, not estimates.

**Candidate launch video for the Epoch 9 / Cinematic Streak card**
- `1957706577596522619` — 19 Aug 2025 — **27,886 views, 388 likes**
  *"Introducing Cinematic Streak on baseapp: A 5 week creator campaign..."*
  Biggest launch post on the account. **Needs Ateh's yes before it goes on.**

**Supporting posts for that card**
- `1970552745263276216` — 23 Sep 2025 — 4,479 views — got into Epoch 9
- `1977423574412525765` — 12 Oct 2025 — 5,995 views — only 2 Africans in Epoch 9
- `1976596942542061594` — 10 Oct 2025 — 3,485 views — 17 donors at that point
- `1981252581549584544` — 23 Oct 2025 — 2,074 views — Epoch 9 closes, thanks
- `2001584981492068661` — 18 Dec 2025 — 874 views — 50+ pieces, 100k impressions,
  youngest into Epoch 9
- `2002410107674505511` — 20 Dec 2025 — *"Videos and impact report coming soon"*
- `1989373557906784410` — 14 Nov 2025 — 6,446 views — V2's 30 creator slots

**Off the site on purpose**
- `1992178090336731144` — Ateh confirmed this one stays off. Do not use it.

**On the view count.** The 714 media posts on the X account add up to about
**555,000 views**. That is a long way from 6 million, so the 6M figure must
include work the posts don't cover — client accounts, YouTube, campaign reach.
**It needs its sources before it goes on the site**, because once a number is
printed it has to survive someone checking it.

---

## 7. Carried over from before (not forgotten, not started)

- [ ] `VideoObject` schema for the five films
- [ ] Structured data on the four pages that have none
- [ ] Cross-links between the three case studies
- [ ] Complete `twitter:*` tags and `og:image:height`
- [ ] Submit to Google Search Console and Bing once there's a final URL
- [ ] `[?]` Client quotes — only Ateh can get these
- [ ] `[?]` The remaining `To fill in:` blocks on the case-study pages
- [ ] Make the Carrd, Notion, Karma HQ, X and LinkedIn bios match the new line.
      The Notion About page dates the award to 2023; it is **2024**.
- [ ] Compress any new assets with ffmpeg before committing


---

## 8. The Grok research prompt (Ateh asked for it, 26 Dec)

To run on Grok inside X, where it can actually read the accounts. The point is
to see **how other people in this lane describe themselves** before Ateh's own
line is locked, so the wording is chosen against the field rather than in a
vacuum.

Paste this as one message:

> You have live access to X. Find me 25 accounts of people — individuals, not
> agencies — who make video content for startups and tech companies, and who
> also run the distribution or campaigns around that video rather than only
> handing over an edit.
>
> Look worldwide, but include at least 8 from Africa.
>
> For each one give me, in a table:
> 1. the handle and follower count
> 2. their bio, copied word for word
> 3. the single sentence from their pinned post or site that states what they
>    do
> 4. whether they lead with the craft ("video editor", "filmmaker") or with the
>    outcome ("growth", "conversion", "users")
> 5. whether they name a niche, and which
> 6. any hard numbers they put in public, and whether the number is theirs or
>    the client's
>
> Then answer these, with evidence from what you found:
> - What share of them lead with craft versus outcome?
> - Which exact words recur most in the outcome-led bios?
> - Which positioning statements are crowded, and which are nearly unoccupied?
> - Is "marketing and growth for startups, through story videos" a crowded
>   claim or an open one? Who is closest to it already?
> - Of the ones leading with outcome, who has the most engagement relative to
>   follower count, and what do they do differently?
>
> Quote bios exactly. Don't invent handles or numbers — if you can't verify
> something, say so.

- [ ] `[?]` Ateh runs it and sends back what Grok returns.
- [ ] Use the answer to settle the headline and sub-line in §1 — and to decide
      whether "story videos" is a lane or already crowded.

## Follow-up requested 28 Dec (hover and pinned campaign guidance)

- [ ] Make every mobile campaign card use the same hover/focus lift as Octant;
      remove the override that cancels hover on the first and last cards. Keep
      the lifted card and its shadow clear of the stage edges.
- [ ] Add a concise “click to review” affordance on hover and keyboard focus.
- [ ] Keep the “scroll down to move through all three” and “see more campaign
      work” guidance in a stable position during the campaign sequence instead
      of bringing it in after the cards.
- [ ] Review the resulting mobile and desktop behavior, then push the portfolio
      changes and open a PR against `main`.

## 3u. The gate loses a step, and gains a resource (Ateh, 2 Jan)

Ateh: *"Build the email part that gives free details / but remove the 'copy link'
thing / Just add the part that gives people access to free resources to run
strategy/videos for their startups / And also have editing tools to edit with ai."*

**The paste-the-post step is gone.** `/resources/` is now three steps — follow →
email → files — and `VERSION` went to 3 with it. This **reverses Ateh's own 25 Dec
decision**, which was recorded in `CLAUDE.md` as "never remove it again" because
making people fetch the link sent traffic back to the post. Their 2 Jan word
overrides it; the rule has been rewritten so no future session re-adds it.

**The email step now leads somewhere.** The blocker was that it never could:
`BUNDLE` is empty, the three packs are files only Ateh has, and the rule is never
to render a download control with nowhere to go. So the unlocked step now hands
over `/resources/playbook/` — **a page, not a file**, which cannot dead-end.

**`/resources/playbook/` — the startup video playbook.** Free, ungated, in the
`.cs_*` system. One countable action → the barrier, marked *stated* or *guess* →
a cut built around that barrier → the channel where the buyer is → a baseline
written down first. Plus a section on where AI genuinely helps in editing and
where it does not. Built on Ateh's own method, quoting no client numbers; it
links to the case studies instead. In `sitemap.xml` and `llms.txt`.

**The favicon is Ateh's face**, cropped from `assets/profile.jpg` — the selfie
with the cap. Ateh rejected `portrait.jpg` by name. Replaced a blue play button
on all eight pages.

**Also fixed in passing:** the CTNG structured data still described "a 12-person
creator residency" — the 12 Ateh corrected to 10 on 30 Dec. It was the last one
left anywhere on the site.

**Verified:** 3 dots and 3 steps; a fresh visitor starts at "step 1 of 3 · the
follow"; planted **v2 four-step state with an email was dropped**, so nobody is
told "you're in, your email is in" having done nothing; the playbook button
measures 58px and the empty-href bundle button measures **0**; no horizontal
overflow at 375px; 13 `ld+json` blocks valid; all 9 pages 200.

**Still waiting on Ateh** — unchanged by this:
- [ ] The three pack files, as **one** link for `BUNDLE` (sound pack name and
      size; fonts, **and whether each is licensed to redistribute**; what shape
      Edit with Claude is — a Claude skill, a prompt set, or a repo).
- [ ] Click the FormSubmit **"Activate Form"** link, then swap `ENDPOINT` to the
      random alias so the address is not sitting in public HTML.

## 3v. Moved to Netlify (Ateh, 2 Jan)

Ateh: *"so we've moved to netlify / vercel isn't working for some people."*
The site is **https://ateh-portfolio.netlify.app**.

**They were right, and my earlier diagnosis was wrong.** On 30 Dec I put the
Vercel timeout down to this sandbox's own network. Measured again 2 Jan:
`vercel.com` 200, `netlify.com` 200, both other Netlify sites 200 — but
`ateh-portfolio.vercel.app` **and the bare `vercel.app`** accept the TCP
connection and drop it right after the TLS Client hello. That is SNI filtering,
not a sandbox problem. Several ISPs blanket-block `.vercel.app` over phishing.
So for those people the site never loaded, and every canonical was pointing them
at the unreachable host.

- [x] Repointed **101** URL references across 12 files: canonicals, `og:url`,
      `sitemap.xml`, the `robots.txt` Sitemap line, `llms.txt` and the Person
      schema. Zero `vercel.app` left in anything shipped.
- [x] **Closed a live exposure.** `.vercelignore` means nothing to Netlify, so
      `CLAUDE.md`, `LUMI.md`, `tasklist.md`, `SEARCH-CONSOLE.md`, `PLAN.md` and
      `README.md` were all answering **200** on the live site — including
      *"Ateh was not paid for it — never put that on the site"* and the full
      $168K derivation. `netlify.toml` now strips them at build, and carries
      over the security and cache headers from `vercel.json`.

**Found while doing it, and it is Ateh's call, not mine:**
- [x] ~~An old `ifeanyi-ugoji.netlify.app` site~~ — **not Ateh's, dropped.**
      The Netlify MCP connector is signed in to a different person's account,
      which is also why `ateh-portfolio` never appeared in its project list.
      Ateh's site is on Ateh's own account. Judge the deploy from the live URL,
      never from those tools, and leave that account's other sites alone.
- [ ] Search Console / Bing: the verified property must be the **Netlify** URL
      now. `SEARCH-CONSOLE.md` still says Vercel in places.
- [ ] When `atehofficial.com` is bought, one find-and-replace of
      `https://ateh-portfolio.netlify.app` flips the whole site over.
