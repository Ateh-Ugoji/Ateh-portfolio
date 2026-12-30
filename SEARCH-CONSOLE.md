# Getting the site into Google and Bing

Everything here is yours to run — verification is tied to your Google and Microsoft
accounts, so I can't do it for you. I've marked the two steps where I do the work.

**The site:** `https://ateh-portfolio.vercel.app`
**Already in place:** `robots.txt` allowing every crawler, `sitemap.xml` with all 8
pages, `llms.txt`, Person schema on the home page, `CreativeWork` and `BreadcrumbList`
on the case studies, an `ItemList` of 8 events on `/speaking/`.

Nothing has told a search engine the site exists. That's the whole gap.

---

## Two things about this site specifically

**1. Use a URL-prefix property, not a Domain property.**
A Domain property is verified by a DNS record, and you don't own `vercel.app` — only
Vercel does. So that route is closed until you buy `atehofficial.com`. Add the
property as the **URL prefix** `https://ateh-portfolio.vercel.app` instead. Google
treats each subdomain as its own site, which works in your favour here.

**2. Use the meta tag, not the HTML file.**
Google offers both. The file route is risky on this site, and it's worth knowing why:
`vercel.json` sets `cleanUrls: true` and `trailingSlash: true`. Together those mean a
request for `/google<token>.html` is very likely redirected — `cleanUrls` strips the
`.html`, `trailingSlash` then adds a `/` — so Google would ask for one URL and be sent
to another. Verification wants the file at the exact URL.

The meta tag sits in the `<head>` of `index.html` and sidesteps that entirely.

---

## Google Search Console

**Step 1 — add the property.** Go to
[search.google.com/search-console](https://search.google.com/search-console), sign in
with the Google account you want to own this, and choose **Add property → URL prefix**.
Enter exactly:

```
https://ateh-portfolio.vercel.app
```

**Step 2 — pick "HTML tag" and copy the token.** In the verification list, expand
**HTML tag**. It gives you a line like:

```html
<meta name="google-site-verification" content="SOME_LONG_TOKEN" />
```

**Send me that line.** It is a verification token, not a password — it only proves you
control this site. Nothing else from Search Console is needed.

**Step 3 — I add it, you watch it deploy.** I put the tag in `index.html`, commit, and
merge. The merge deploys on its own, usually inside a minute. I'll tell you when it's
live.

**Step 4 — click Verify.** Back in Search Console, press **Verify**. If it fails, give
it two or three minutes for the CDN and try again.

**Step 5 — submit the sitemap.** In the left sidebar, **Sitemaps**, and enter:

```
sitemap.xml
```

Google prefixes your property URL, so the full path becomes
`https://ateh-portfolio.vercel.app/sitemap.xml`.

**Step 6 — check one page is actually indexable.** This matters more than it sounds.
Paste `https://ateh-portfolio.vercel.app/` into the search bar at the top (URL
Inspection) and read what it says.

Why: Vercel serves `X-Robots-Tag: noindex` on preview deployments and on **superseded
production deployments**. The current production alias shouldn't carry it, but neither
of us can load the site to check the headers — my shell, the in-app browser and the
Chrome extension are all blocked from `*.vercel.app`. **URL Inspection is the one tool
that will tell us.** If it reports "Excluded by 'noindex' tag", stop and tell me: the
fix is a header rule in `vercel.json`, and submitting anything before that is wasted.

If it reports the page as indexable, press **Request Indexing** for the home page. Do
the same for `/work/ctng/` and `/speaking/` — the two strongest pages.

---

## Bing Webmaster Tools

Bing runs the second-biggest index, and it feeds ChatGPT's web search, so it matters
more than its market share suggests.

**The fast way.** Go to
[bing.com/webmasters](https://www.bing.com/webmasters), sign in, and choose **Import
from Google Search Console**. It copies the property and the verification across, so
there is nothing to add to the site. Do Google first and this takes a minute.

**If the import doesn't work:** add the site manually with the same URL, then verify
with the **meta tag** option — same reasoning as above, the XML file route hits the
same `cleanUrls` problem. Send me the tag and I'll add it alongside Google's.

Then **Sitemaps → Submit sitemap** with the full URL:

```
https://ateh-portfolio.vercel.app/sitemap.xml
```

---

## What to expect, honestly

Indexing is not instant and not guaranteed. A new site with no inbound links typically
takes **a few days to a couple of weeks** to appear, and Google may index some pages
and skip others. Requesting indexing nudges the queue; it doesn't jump it.

The thing that actually moves this: **links from pages Google already crawls often**.
Your X profile, your Notion, the Carrd, any client or event page that mentions you.
One link from a site Google visits daily does more than anything in this document.

---

## What this does not fix

- **The domain.** When you buy `atehofficial.com`, you'll need to redo all of this for
  the new property, and add a redirect from the vercel.app host so the two copies don't
  compete. One find-and-replace moves the site; Search Console starts fresh.
- **No FAQ page.** The biggest remaining answer-engine gap. An AI gets asked a
  *question* — "who can make a launch video for my startup in Nigeria?" — and this site
  has no page that answers a question. Four real founder questions in your words would
  change that, and only you can write them.
- **No `VideoObject` schema** on the five films. Needs real durations, upload dates and
  thumbnails.
