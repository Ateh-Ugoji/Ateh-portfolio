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

- **Hero** is a draggable desktop. Keep the portrait window, community photo,
  ateh.mp4, nametag, kaomojis, colour wheel and the two folder icons. They like
  these. Removed on purpose: the Port Harcourt photo, the duplicate clip and the
  fake `cut_v4` timeline.
- **"Worked with" slides.** It is a marquee and must stay one. Each logo set is
  repeated 5× per track so the strip is wider than the screen; two tracks make the
  loop seamless. Do not turn it into a static row.
- **The films** is a wall of videos with no cards. Hover to play on desktop, play on
  scroll on mobile, click for the fullscreen player. Four slots are still empty and
  need Ateh's real films.
- **Campaign cards** link to `/work/<slug>/`, never off-site. The card design takes
  short copy: a 2–4 word kicker, a short title, a one-line client name and one line
  of results. Longer copy breaks the row.
- **Work with Ateh** buttons open a pre-written inquiry email, not an anchor.

## Page weight

First load is ~0.7 MB and should stay there. The hero plays a short silent loop
(`intro-loop.mp4`) with a poster; the full `intro.mp4` only loads on click. Compress
anything new with `ffmpeg` before committing it.

## AEO

Set up from [openaeo](https://github.com/wespreadjam/openaeo): Person schema,
canonical and absolute OG URLs on ateh.com, `robots.txt`, `sitemap.xml`, `llms.txt`.
**Add every new page to `sitemap.xml` and `llms.txt`.**

Still to do: deploy, submit to Search Console and Bing, and make the Carrd, Notion,
Karma HQ, X and LinkedIn bios match the startup-video line. The Notion About page
dates the award to 2023; it is 2024.

## Before saying it's done

1. Serve it and look at the page at desktop **and** 375px.
2. Hard-reload — `styles.css` caches, and a stale copy has made changes look broken
   more than once.
3. Check the console for errors.
4. Never claim a design looks right without a screenshot of it.
