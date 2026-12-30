# Lumi, and where the portfolio meets it

**Written 30 December 2026**, from a full read of `~/gemini/Lumi-agent/`: `AGENT.md`, `README.md`,
`lumi/AGENTS.md`, the whole of `lumi/docs/audit-2026-12/` (including `clicky/`, which is Ateh's own
playbook), `apps/outreach/` and `lumi_ai/outreach/`. Where this file and Lumi's code disagree,
**the code wins** — then fix this file. Where it and `01-code-audit.md` disagree, that file wins:
it is Lumi's own one-page truth and it is kept current.

**This file changes nothing.** It is the map of what Lumi is, what it is for, and the one place the
portfolio work and the outreach system actually touch — which turns out to be a single database
column.

---

## 1. The short version

Lumi is **the client outreach system**. The portfolio is **the proof it is not allowed to work
without**.

That is not a metaphor. `lumi_ai/outreach/draft.py` refuses to let a message claim anything about
Ateh unless the claim is on a list of `{claim, url}` pairs, and refuses any link that is not one of
those URLs. The list is `customer_cards.proof`, a JSON column. **It is empty.** Lumi's own audit
scores it `⬜ Your proof list — Empty`, and the draft prompt says, in plain words:

> When our_proof is empty say nothing about our work, experience or clients.

So today Lumi can find a funded African startup, read its founder's posts, work out why they need
video and draft a message — and that message may not mention a single thing Ateh has ever made.

**Eight case-study URLs with verified numbers is what unblocks it.** That is what the portfolio now
is.

---

## 2. What Lumi is, and what it used to be

Lumi began as a hackathon project (neatHack, 10–12 Oct 2026): a chat agent for one X account that
learned a creator's voice and rewrote their posts. `lumi/AGENTS.md` still opens with that
description and admits the drift — *"a single-user demo hardwired to one real account
(@AtehOfficial)"*.

It is now three products on one engine. `04-volume-and-your-playbook.md` names the insight that
joins them, and it is the best idea in the repository:

> **Both goals need the same engine: read a public account, compare each post with that account's
> normal, read the comments, show the evidence.** Point it at **competitors** and you get content
> intelligence. Point it at **prospects** and you get outreach reasons.

| Goal | Score (23 Dec) | In one line |
|---|---|---|
| 1. Content intelligence | **60%** | Reads, measures and reports correctly. Has not proved a pattern in the niche yet |
| 2. Find clients | **70%** | Finds funded African startups and their founders. Ateh has not judged the list |
| 3. Outreach | **60%** | Reads, writes and checks messages. **None has been sent** |

**Where it runs:** Ateh's laptop. Not committed, not online. Branch
`content-intelligence-and-outreach`, merged to `main` at `d807209`. Backup at
`~/gemini/lumi-backups/lumi-2026-12-23-before-outreach.dump`.

**Stack:** Python 3.12, Django (`apps/`, `config/`, `manage.py`) plus an agent layer (`lumi_ai/`).
The FastAPI backend that `AGENTS.md` mostly describes was moved to `lumi/legacy/` and is reference
only. React 19 + Vite frontend. Postgres. 2,457 backend tests passing, 81 of 81 frontend.

**What it reads X with:** a free X reader (`apps/connections/clients/free_x.py`, switched on with
`X_FREE_READ_ENABLED`) and Xpoz as the paid fallback inside a daily cap. A search is ~2 credits, a
profile ~2, a page of posts ~2 — four searches and ten people read is about **48 credits, $0.13**.

---

## 3. The outreach engine

### The loop

```
CARD → FIND → OPEN → READ → REASON → DRAFT → CODE CHECKS → ATEH APPROVES → RESULT → CARD
```

One search per signal, newest first. Everything thrown out is recorded with the reason. No signal
without a link that opens. No draft before a reason card. No send button anywhere.

### The three rules that never bend

1. **Reason first.** No message until Lumi can show why this person, why now, and the proof.
2. **Ateh sends.** Lumi finds, reads, reasons and drafts. A human approves every message.
3. **Help before pitch.** The first message gives something useful or asks a real question.

### The tables (`apps/outreach/models.py`)

| Table | Holds | What the database itself enforces |
|---|---|---|
| `customer_cards` | who, must, must_not, nice, signals, **proof** | One card name per profile |
| `prospects` | person, handle, url, state, priority A/B/C | Same person once per profile; handle must be lowercase and non-empty |
| `prospect_signals` | kind, exact quote, url, posted_at, opened_at | **No quote or no `http` url, no row** — a CHECK constraint |
| `prospect_reads` | numbers, sources, seen, guess, offer, why_now | Insert-only |
| `outreach_drafts` | exact text, version, failures, proof used | One version per number; an edit is a new version, and approval belongs to one version |
| `outreach_events` | approved, sent, replied, call, project, paid, no | Insert-only |
| `do_not_contact` | handle, reason | Checked before a result is even shown. Outlives the 90-day deletion |

`State` runs `found → ready → approved → sent → replied → call → project → paid`, with `hold`,
`skipped` and `no`. **There is no `send` state Lumi can set itself**, because there is no send tool.

### The checks that are code, not prompt (`lumi_ai/outreach/draft.py`)

This is the part worth understanding, because it is what makes Lumi trustworthy and it is what the
portfolio feeds:

- **40 to 80 words**, links not counted.
- **Exactly one question mark.**
- **`invented_numbers`** — every number in the message must appear in a source that was actually
  read, or in the proof list. A made-up "40 videos" was caught this way.
- **Every quoted phrase** must stand word for word in the saved original. `is_quote` normalises
  curly quotes and whitespace first, so a true quote is never refused for its typography, and
  demands at least 3 words so a quote is long enough to be checkable.
- **Every sentence about Ateh** is matched by `_ABOUT_US`, a regex for "I made / we built / my
  clients / our work", and must be backed by a numbered item on the proof list. If it is not:
  *"This about you is not on your proof list."*
- **Every link** must be a proof URL: *"This link is not on your proof list."*
- **The reason must be under 14 days old**, or the page must say why it still matters.
- On approve, **the original is opened once more.** Gone or closed moves the card to Hold.

A second agent (`TRUTH`) then lists any statement not supported by the proof list or by what was
read. Offers, questions and anything hedged with "maybe" are allowed — a guess may only appear as a
question.

### What Lumi may and may not do per platform

| Platform | May | May not |
|---|---|---|
| X | Find people, draft replies and DMs for Ateh to send | Auto-reply to people found by keyword; bulk or uninvited DMs |
| LinkedIn | Draft the note; Ateh pastes and sends | Automate invites or messages, or scrape |
| TikTok | Find people, draft comments | Send messages |
| Reddit | Draft helpful answers | Drop links, or repeat a reply |
| Email | Business addresses published for contact | Buy lists; email anyone who said no |

The reasoning on LinkedIn is worth keeping: automation tools exist and are popular, but *"one
restricted account costs you more than the time saved."*

---

## 4. Ateh's own playbook, and what it overrode

`clicky/Ateh_Startup_Outreach_System.md` (21 Dec, v2.0) is Ateh's own document, made with
HeyClicky. Lumi's framework was written separately, and where they differed **Ateh's won**:

| Topic | Settled as | Whose |
|---|---|---|
| Priority | **A / B / C / Hold, each with a reason** — not a score out of 10 | Ateh's: simpler and more honest |
| Follow-ups | **One**, after about five working days | Ateh's, replacing two |
| Pain | Always labelled **"stated"** or **"guess"** | Ateh's |
| Strengths | Say what already works **before** what is missing | Ateh's |
| Facts | Code checks each quote exists at its link | Lumi's |
| Length | 40–80 words, one question, no link | Lumi's |
| Stop | "No" blocks that person for good | Lumi's |

**The core idea, in Ateh's words:** *"Sell the outcome and the campaign, not a standalone film."*
One audience → one tension → a demonstrated solution → a relevant action → learn and improve.
*"Views alone may help diagnose reach but cannot prove business results."*

**Start with the buyer, not the feed.** *"Do not label a feed 'bad' because its follower count is
low."* A satellite-infrastructure company can be healthy with a small following if the right
operators know it.

Two offers, two cards. Ateh's video campaigns sell to funded African startups for a project fee;
Onscript sells subscriptions at $0/$5/$15 to social media managers. Lumi does not choose between
them — **each offer gets its own customer card** — but the video campaigns go first, because one
client pays for the hours personal outreach takes.

### The two-track play (`05-first-outreach-batch.md`)

1. **Work with 3 top video makers** → real projects, real proof, and a way into YC
2. **Sell to startups**, African first, then YC — they can pay sooner

Researched by hand on 23 December, **nothing sent**. Makers: Buffet (Bitmap), Michael Liang
(Veridian), Mark Vassilevskiy (Skale). Startups: Vivian at Pocket (asked publicly for a launch
video maker — go first), Pewbeam (Nigeria, best African fit), Linq (asked for a contract editor).
Drafts exist for each. Order: Vivian, Michael, Buffet, Dara, then Mark and Rushir.

Every draft has a `[video]` gap in it. **Those gaps are the intersection.**

---

## 5. Where the portfolio comes in

### 5.1 The portfolio is the proof list

`customer_cards.proof` is `[{claim, url}]`. A portfolio case study is a claim and a URL. They are
the same shape, and the portfolio is now the only place Ateh has eight of them that resolve.

A card's proof list, ready to enter, from what the site now says and `CLAUDE.md` verifies:

| Claim | URL |
|---|---|
| 3-week campaign that drove 22K site visits in a single day | `/work/senseifi/` |
| 100K+ views across a launch campaign | `/work/senseifi/` |
| Content lead on a 7-day creator residency; 217K views across 66 campaign posts | `/work/ctng/` |
| Led 3 editors, shipped 10+ short-form videos cut from a live event and run as paid ads; 50+ converted | `/work/startupsouth/` |
| Cinematic Streak: 50+ films, 60+ creators trained, funded by 27 contributors in Octant Epoch 9 | `/work/octant/` |
| Media Person of the Year, 2024, at 16 | `/` |
| Eight talks and workshops, including 30+ students onboarded in Port Harcourt | `/speaking/` |

**Three things make these usable that were not true a week ago:**

1. **The URLs resolve.** The site was unreachable for a month. It deployed automatically on 30
   December and `ateh-portfolio.vercel.app` serves all eight pages.
2. **The numbers survive `invented_numbers`.** Every figure on the site is now one Ateh confirmed
   or one counted post by post. The two that were not — "6K+ pre-event views" and "100+
   conference registrations" — came off old copy, were never counted, and are gone. A draft
   quoting them would have passed Lumi's checks and been false anyway, because the check compares
   a number against the *source*, and the source would have been the portfolio.
3. **The claims are campaign claims, not personal reach.** Ateh's standing rule — *"all the views
   is for the company I've worked for, and not my reach"* — matches what the proof list is for.
   "The campaign did 217K" is a claim about work. "I did 217K" is a claim about Ateh, and a
   prospect can check it.

### 5.2 The blocker Lumi names, and who owns it

`05-first-outreach-batch.md` has a checklist headed **"Before you send"**. Its first line is:

> **Your portfolio works.** Clicky found empty film tiles and case studies on 21 December.
> Everyone here will look.

And `04-volume-and-your-playbook.md`:

> **Finish the portfolio.** HeyClicky found empty film tiles and case studies. Every prospect will
> look there first.
>
> **Confirm the proof.** "100,000+ views" comes from your own portfolio. Check which campaign and
> dates before using it.

That was the state on 21 December. It is not the state now. The film wall is full, the case studies
are written, the numbers are checked and dated, and the site is live. **That checklist item is
done** — and nothing else on the list is mine to close.

### 5.3 The one claim the playbook has that the site does not

`Ateh_Startup_Outreach_System.md` says:

> Ateh says his first content agency received funding when he was 16, he later worked as a VC
> firm's storytelling lead, and he is now a remote marketing head at a US company.

Two notes. First, that document uses "his" throughout; **the standing rule is they/them**, and any
message drafted from it should be read for that before it goes out. Second, **none of those three
claims is on the site.** The site says Media Person of the Year at 16, which is a different fact.
The drafted messages all lean on *"led storytelling at a Nigerian VC firm"* — true, and it is the
OffChart NXT work — but the proof URL for it is `/work/startupsouth/`, which does not use the words
"VC firm". Lumi's check is on the *claim text*, so either the claim is worded to match the page, or
the page gets a line that matches the claim. **That is a decision for Ateh, not for me.**

### 5.4 What a prospect actually does

The portfolio is the landing page for every message Lumi drafts. That changes what matters on it:

- **The `[video]` gap in five drafts** wants one link to the single most relevant film. The film
  wall has no per-film permalinks — it is a grid with a fullscreen player, not eight pages. For
  outreach, Ateh needs a URL that opens on one film. That is real work and it is not done.
- **`/work/ctng/` and `/work/startupsouth/` are the two strongest pages** for a startup buyer,
  because both describe a campaign with an outcome rather than a film with a view count.
- **The FAQ that does not exist** is the gap an answer engine feels, and also the gap a prospect
  feels. A founder who gets a cold DM and clicks through wants to know what it costs, how long it
  takes, and what happens first. No page answers any of that.

---

## 6. What Lumi still cannot do

From its own audit, honestly reported:

- **It has never sent a message.** Not one. Every number in this file about outreach is about
  drafts.
- **It knows nothing about Ateh's offer, price or clients.** Three facts in memory: the name, the
  connected account, and "Agent name is Lumi". Looked up **zero** times.
- **Post writing ignores memory** (gap M4, still open). Confirmed facts do not reach the writer.
- **The free X reader has outages**, minutes at a time, several times a day. It is run by
  volunteers and X could block it.
- **No memory of people** before the outreach tables (gap M12) — now closed in code, unused in
  practice.
- **Nobody has judged the list.** The target is that Ateh would keep 7 of the first 10 people
  shown, and 15 of 20 drafted messages. Neither test has been run.

And the thing it is waiting on from Ateh, which has not changed since 21 December: **the three
videos they are proudest of.** Without them the proof list is empty — and now that the portfolio is
live, picking three is a smaller job than it was.

---

## 7. How I connect to it

I do not run Lumi and should not. It holds notes on real people, it is Ateh's laptop, and its own
going-online list says *"a system holding notes on real people can't sit behind an open door."*

What I own is the other end:

| I do | Because |
|---|---|
| Keep every portfolio claim true, dated and sourced | It is the proof list. A wrong number there becomes a wrong number in a message to a founder |
| Keep the eight URLs resolving | A proof URL that 404s fails the check on approve, and the card moves to Hold |
| Write the claim text to match what the page says | Lumi checks the claim, not the intent |
| Give each film a page when outreach needs one | Five drafts have a `[video]` gap and the wall has no permalinks |
| Never put an unverified figure on the site | `invented_numbers` compares against the source, and the portfolio **is** the source |

**What I never do:** draft or send a message to a real person, enter anyone into Lumi, or add a
claim to the site because a message needs it. The claim comes first and the page proves it, never
the other way round.

---

## 8. Facts worth not re-deriving

- **Lumi has no send button, by design.** It opens the person's page and copies the text.
- **90 days:** nobody is contacted twice inside it, and prospect data is deleted after it.
- **"No" means never again,** and `do_not_contact` outlives everything else about that person.
- **A/B/C/Hold is a research priority**, not a rating of the company and not a judgement that it is
  failing.
- **Reply rates:** published cold *email* averages run 0.74% (Smartlead, 850M emails) to 3.43%
  (Instantly) — both figures from companies selling email software. With 50 messages, 3 replies
  against 5 is chance. **Do not change the approach on fewer than about 200.**
- **Backblaze:** $8,000 in credits accepted, not activated, 12 months from activation.
- **The search index** moved to the laptop when the hosted service closed on 22 December. A new
  home is needed before Lumi goes online.
- **"Reaper" in an earlier Lumi doc was a mishearing of ORO.** The two systems share a spine, and
  `onscript/oro/research-lumi.md` (4 Dec, 934 lines) is ORO's own read of Lumi — written before the
  outreach system existed, so it describes Lumi as a content engine only.
