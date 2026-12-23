# Content guide

Read this before changing any copy. It is the single source of truth for what Line Drive Digital sells, what we call it, and how we talk about it. If the site and this file disagree, fix the site.

## Who we are, who we talk to

**Line Drive Digital** is a one-person web studio in Sutherlin, Oregon (Jeremy Caldwell, 20 years of web development). Clients are owner-run local service businesses in Sutherlin, Roseburg and Southern Oregon: plumbers, HVAC, roofers, concrete, welding, shops. They are busy, not technical, and judge everything by one question: *does it get me more jobs or give me back time?*

**Promise:** show up first, book the job. We build and run the website, get it found on Google, build the tools that save time, and show every lead in one dashboard.

**Reader test for every sentence:** would a plumber reading this on a phone between jobs know what it means, what it costs, and what to do next? If not, rewrite it.

## The offer sheet

These names and numbers are canonical. Use them exactly, on every page.

| Offer | Name on the site | Price | What is included | Anchor | Contact value / `?need=` |
|---|---|---|---|---|---|
| Scouting Report | **Scouting Report**, the free first step for Website and SEO | Free | A quick look at the main pages (up to ten) and what is public online; no logins. Score out of 100, top three issues costing you calls, comparison with two local competitors. No site yet: a look at local competition on Google. | `/services/#scouting-report` | `Scouting Report` / `scouting-report` |
| Game Plan | **Game Plan** | **$500** one-time. Credited toward an Apps & AI build within 60 days; never toward a website or SEO | The recommended next step, not required. Before a new website: the plan for the build. With a site you keep: what to fix. Doing it yourself: the plan to follow. Every page checked, Google Business Profile, Analytics and Search Console set up with the owner, three local competitors, the pages, services and towns to build or fix first. For Apps & AI: how the business runs, the work worth automating, a rough cost for each idea. | `/services/#game-plan`; `/apps/` for Apps & AI | `Game Plan` / `game-plan` |
| Website | **Website** | **$175/month**, 12-month minimum | Design, build, hosting, security, backups, content updates, Scorecard, and a check-in every six months: go through the Scorecard together, refresh the site, plan the next round. | `/services/#websites` | `Website` / `website` |
| SEO | **SEO** | **From $250** a round, one payment per request, never monthly; bigger rounds quoted before work starts | One round: one new service or town page, a Google Business Profile refresh (post, photos, services, review replies) and the top fix from the Scorecard list. 60 days of Scorecard, counted from the round; a new round restarts the 60 days. After that, $75/month. | `/services/#ongoing-seo` | `SEO` / `seo` |
| Scorecard | **Scorecard** | **$75/month** on its own; included with Website for as long as the plan runs, and with SEO for 60 days after each round. Not part of Apps & AI | Private dashboard refreshed daily: leads (forms, website calls, Google profile calls), rankings and traffic (AI assistants included), site health, every page checked monthly, ranked "what to do next", monthly report email. Uses the owner's Google accounts, shared by invitation. Without them it still has the site check and speed. | `/services/#scorecard` | `Scorecard` / `scorecard` |
| Apps & AI | **Apps & AI** | Starts with the **$500** Game Plan (credited toward a build within 60 days); quick tool or automation **$750–$2,000**; custom app **$2,500–$7,500**; hosting and support **from $50/month** | Written plan first, fixed price before work starts, nothing AI writes goes out without the owner's OK. No Scorecard: the dashboard tracks website leads, not tools. | `/apps/` | `Quick tool / automation` / `quick-tool-automation`, `Custom app` / `custom-app` |

The `?need=` value is the contact checkbox value lowercased with runs of non-alphanumerics replaced by `-` (see `src/js/script.js`). Change a checkbox value and every link that uses its slug must change too. The retired slugs `free-audit`, `box-score`, `one-time-website-build`, `seo-growth-starter` and `workflow-review` still tick the current offer (see `src/js/script.js`), so older links keep working.

## Glossary

One name for each step. Never swap them.

- **Scouting Report**: free. "Where do you stand?" Score out of 100, top three issues, two competitors.
- **Game Plan**: "What should you do?" The $500 plan that comes next. Recommended before a new website, not required; also for owners keeping their site or doing the work themselves, and the first step for Apps & AI.
- **Scorecard**: "Is it working?" The client dashboard (called Box Score until December 2026). Always capitalized, always "your private dashboard" on first mention on a page. Comes with Website and SEO only (SEO: 60 days after each round). Short labels may say "Included with Website and SEO"; any sentence that explains it gives the 60 days. Never say apps or tools show up in it.

- **Site check**: the page-by-page audit scored out of 100. It is a part of the Game Plan and of the Scorecard, never an offer of its own.

The retired names are "Free audit", "Box Score", "SEO Growth Starter" and "workflow review"; `npm run lint:content` fails on them. The old slugs `free-audit` and `box-score` still work in links (see `src/js/script.js`), and `/services/#box-score` still lands on the Scorecard.

SEO is sold one round per request, never as a monthly plan (December 2026). A client who wants more asks for another round.

Websites are sold by subscription only. The one-time build ($3,500, then $25/month) was retired in December 2026; don't bring it back or mention owning the site. `npm run lint:content` fails on it. Its old slug ticks Website and `/services/#one-time-build` lands on Website.

The four steps in "How we work" are **Scout, Plan, Play, Score**: the Scouting Report, the Game Plan, the work, and the Scorecard.

The business has two lines of work, each with its own page and first step: **Websites & SEO** (`/services/`: Website, SEO, Scorecard; starts with the Scouting Report, then the Game Plan) and **Apps & AI** (`/apps/`: starts with the $500 Game Plan). Call the page "Websites & SEO" in nav and links, and use the link text "Websites & SEO pricing". Never "Services & pricing" or "Web services".

Say **Website**, **SEO**, **Apps & AI** for the three services. Do not say: website management, Local SEO, Ongoing SEO, AI for small business, custom AI tools, AI tools & apps. `npm run lint:content` fails on these.

In footer links use "Websites": the audit tool flags the single word "Website" as a vague link.

Show owners results (leads, calls, booked jobs), never code or technical detail.

Order the three services Website, SEO, Apps & AI everywhere they are listed together, Scorecard after them.

## What each one can see

Say this the same way everywhere:

- **Scouting Report**: the main pages and what anyone can see online. No logins needed.
- **Game Plan** and **Scorecard**: the whole site, plus the owner's Google Business Profile, Analytics and Search Console. The owner invites us and never shares a password. If one can't be connected, we still check every page and the speed, and say what we couldn't see.
- **The score out of 100** rates the website itself, never visits, rankings or calls. The Scouting Report scores a quick look and the site check scores every page, so the two can differ. Don't compare one with the other.

## Voice

- Plain English, second person ("you", "your site"), first person plural ("we"). Jeremy is "Jeremy" when a person matters (CTA, About).
- Lead with the outcome for the owner (calls, booked jobs, time back), then what we do, then the price.
- Every price is on the page. Never "contact us for pricing". Write prices as `$175/month`, `From $250`, `$500 one-time`.
- Short sentences. No jargon without a plain gloss (say "Google Business Profile", not "GBP"; "rankings", not "SERPs").
- AI is a tool, not the pitch. Say what it does ("drafts the reply for you to approve"), and always "nothing goes out without your OK".
- Honest about time: SEO "is measured in months, not days".
- Don't promise a meeting schedule. The only set check-in is the Website plan's, every six months.
- Baseball is a light touch: product names (Scouting Report, Game Plan, Scorecard, Line Drive) and the occasional heading, such as the Scout, Plan, Play, Score steps. No baseball metaphors in body copy.
- American English (color, optimize, canceled). Checklist items use `Term — detail`; running prose uses colons, not em dashes.
- Sample data in mockups (lead inbox, chat, estimate) is clearly labeled "sample" and uses local towns (Roseburg, Sutherlin, Winston, Oakland) and trades we serve.

## What each page is for

| Page | Job | Must include | Primary CTA |
|---|---|---|---|
| Home | Make the promise, name the three services and Scorecard, show proof, show the price range, send to the Scouting Report | Priced service tiles with correct anchors, Scorecard section, recent work, the four steps (Scout, Plan, Play, Score), price range in "How we work" | Get a free Scouting Report |
| Websites & SEO (`/services/`) | Every Website and SEO price and what it buys, in the order Scouting Report, Game Plan, Website, SEO, Scorecard. Apps & AI is only linked from the FAQ | The three questions, the "What do you need?" list with every price, then a section for each offer, FAQ (Google access, what the score means) | Get a free Scouting Report (and per-offer links) |
| Apps & AI | The three price tiers and what we can build, with the human-in-the-loop promise | Game Plan first, hosting price, no Scorecard claims | Get a Game Plan (links preselect `game-plan`) |
| Work | Proof, filtered Websites and Apps & AI | Cards from `src/_data/projects.js` | Get a free Scouting Report (and a $500 Game Plan) |
| About | Who Jeremy is, why a local business should trust a one-person studio, how we work | Scorecard under "Measured" | Get a free Scouting Report (and a $500 Game Plan) |
| Contact | Lowest-friction path to the right first step: Scouting Report for Website and SEO, $500 Game Plan for a plan first or for Apps & AI | One checkbox per offer on the sheet in offer-sheet order, "what happens next" for both paths | Send message |
| llms.txt | Same facts as the Websites & SEO and Apps & AI pages, for AI assistants | Full offer sheet with prices | n/a |

## Workflow: changing an offer, price or name

1. Update the offer sheet in this file first. Decide the name, price and what is included.
2. Change `src/services/index.md`: the three-questions card if it has one, its row in the "What do you need?" list, and the detail section.
3. Change `src/index.md`: hero lead, service tile names, prices and anchors, Scorecard section, "How we work" price line.
4. Change `src/apps/index.md` if it touches Apps & AI or hosting.
5. Change `src/contact/index.md` checkbox labels and values, then every `?need=` link that used the old slug (`grep -rn 'need=' src`).
6. Change `src/llms.njk`. It mirrors both pricing pages for AI assistants and is easy to forget.
7. Change `src/_data/site.json` description and the footer in `src/_includes/layout.html` if the service list or tagline moved, and the `hasOfferCatalog` prices in its JSON-LD (search engines read them).
8. Run `npm run lint:content` and `npm run build`. Open the built pages and click every button that names the offer.
9. Add any new wrong-name to the banned list in `package.json` under `lint:content`.

## Product screenshots

Scorecard, Scouting Report and Game Plan screenshots live in `src/images/product/`. They show sample data for a made-up "Your Business", never a real client, and each one says "Sample data" on screen and "Sample" in its alt text. Show only features that are sold on the site. Regenerate them with `node _src/product-screenshots/build.js`; see the README beside it.

| Image | Where it appears |
|---|---|
| scorecard-overview.jpg | Not on the site right now |
| scorecard-leads.jpg | Home Scorecard section; Websites & SEO page, Scorecard card |
| scorecard-next-steps.jpg | Websites & SEO page, SEO plan |
| scouting-report.jpg | Websites & SEO page, Scouting Report card |
| scouting-report-score.jpg | Contact page |
| game-plan.jpg | Websites & SEO page, Game Plan |

## Workflow: adding a page or a project

- New project: add to `src/_data/projects.js`. `type` is a short label a client would recognize ("SEO website · Location & service pages"). `category` is `web` or `ai`. The first three show on the home page, the first one large, so order matters.
- New page: frontmatter needs `seoTitle` (under 60 characters, place name at the end), `description` (under 160 characters, uses the canonical service names), and an `intro` section with an `h1` and one lead paragraph. Add it to the nav in `layout.html` and to `src/llms.njk`.

## Pre-merge checklist

- [ ] Every service, price and product name matches the offer sheet.
- [ ] Scouting Report, Game Plan and Scorecard used for the right thing, with no retired names on the site.
- [ ] Every link to an offer points at the anchor in the offer sheet.
- [ ] Every `?need=` slug matches a contact checkbox.
- [ ] A new reader can answer "what do you do, what does it cost, what do I do next" from this page alone.
- [ ] `npm run lint:content` passes, `npm run build` passes.
