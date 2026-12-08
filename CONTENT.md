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
| Free audit | **Free audit**; the deliverable is a **Scouting Report**. For Website and SEO only; Apps & AI start with the workflow review | Free | Score out of 100, top three issues costing you calls, comparison with two local competitors. No site yet: a look at local competition on Google. | `/services/#scouting-report` | `Free audit` / `free-audit` |
| Website | **Website** | **$175/month**, 12-month minimum | Design, build, hosting, security, backups, content updates, Box Score. | `/services/#websites` | `Website` / `website` |
| Website, own it | **One-time website build** | **$3,500** once, then **$25/month** hosting and maintenance; content updates billed as needed | Same site, you own it. Box Score included. | `/services/#websites` | `One-time website build` / `one-time-website-build` |
| SEO | **SEO** | **From $250/month**, scoped in the free audit, no long-term contract | Top fixes from the Box Score list done each month, service and town pages, Google Business Profile upkeep, Box Score. | `/services/#ongoing-seo` | `SEO` / `seo` |
| Box Score | **Box Score** | **$75/month** on its own; included with Website and SEO. Not part of Apps & AI | Private dashboard refreshed daily: leads (forms, website calls, Google profile calls), rankings and traffic (AI assistants included), site health, a monthly Scorecard, ranked "what to do next", monthly report email. | `/services/#box-score` | `Box Score` / `box-score` |
| SEO Growth Starter | **SEO Growth Starter** (always "optional") | **$500** one-time | Scorecard audit, Google Business Profile, Analytics and Search Console set up with the owner, three-competitor analysis, three-step SEO roadmap. | `/services/#seo` | `SEO Growth Starter` / `seo-growth-starter` |
| Apps & AI | **Apps & AI** | **$500** workflow review (credited toward a build within 60 days); quick tool or automation **$750–$2,000**; custom app **$2,500–$7,500**; hosting and support **from $50/month** | Written plan first, fixed price before work starts, nothing AI writes goes out without the owner's OK. No Box Score: the dashboard tracks website leads, not tools. | `/apps/` | `Workflow review` / `workflow-review`, `Quick tool / automation` / `quick-tool-automation`, `Custom app` / `custom-app` |

The `?need=` value is the contact checkbox value lowercased with runs of non-alphanumerics replaced by `-` (see `src/js/script.js`). Change a checkbox value and every link that uses its slug must change too.

## Glossary

Three audit words, three different things. Never swap them.

- **Scouting Report**: the free audit result. Score, top three issues, two competitors.
- **Scorecard**: the full page-by-page audit. One-time in the SEO Growth Starter, refreshed monthly inside Box Score.
- **Box Score**: the client dashboard. Always capitalized, always "your private dashboard" on first mention on a page. Comes with Website and SEO only. Never say apps or tools show up in it.

The business has two lines of work, each with its own page and first step: **Websites & SEO** (`/services/`: Website, SEO, Box Score, SEO Growth Starter; starts with the free audit) and **Apps & AI** (`/apps/`: starts with the $500 workflow review). Call the page "Websites & SEO" in nav and links, and use the link text "Websites & SEO pricing". Never "Services & pricing" or "Web services".

Say **Website**, **SEO**, **Apps & AI** for the three services. Do not say: website management, Local SEO, Ongoing SEO, AI for small business, custom AI tools, AI tools & apps. `npm run lint:content` fails on these.

Order the three services Website, SEO, Apps & AI everywhere they are listed together, Box Score after them.

## Voice

- Plain English, second person ("you", "your site"), first person plural ("we"). Jeremy is "Jeremy" when a person matters (CTA, About).
- Lead with the outcome for the owner (calls, booked jobs, time back), then what we do, then the price.
- Every price is on the page. Never "contact us for pricing". Write prices as `$175/month`, `From $250/month`, `$500 one-time`.
- Short sentences. No jargon without a plain gloss (say "Google Business Profile", not "GBP"; "rankings", not "SERPs").
- AI is a tool, not the pitch. Say what it does ("drafts the reply for you to approve"), and always "nothing goes out without your OK".
- Honest about time: SEO "is measured in months, not days".
- Baseball is a light touch: product names (Box Score, Scouting Report, Scorecard, Line Drive) and the occasional heading. No baseball metaphors in body copy.
- American English (color, optimize, canceled). Checklist items use `Term — detail`; running prose uses colons, not em dashes.
- Sample data in mockups (lead inbox, chat, estimate) is clearly labeled "sample" and uses local towns (Roseburg, Sutherlin, Winston, Oakland) and trades we serve.

## What each page is for

| Page | Job | Must include | Primary CTA |
|---|---|---|---|
| Home | Make the promise, name the three services and Box Score, show proof, show the price range, send to the free audit | Service grid with correct anchors, Box Score section, recent work, four steps (step 1 names both first steps: free audit and $500 workflow review), price range in "How we work" | Get a free audit |
| Websites & SEO (`/services/`) | Every Website and SEO price and what it buys, in the order Website, SEO, Box Score, then the optional Growth Starter. Apps & AI is only linked from the FAQ | Two service cards, Free audit and Box Score cards, FAQ with the full Website and SEO price list | Get a free audit (and per-service Talk about links) |
| Apps & AI | The three price tiers and what we can build, with the human-in-the-loop promise | Workflow review first, hosting price, no Box Score claims | Book a workflow review (links preselect `workflow-review`) |
| Work | Proof, filtered Websites and Apps & AI | Cards from `src/_data/projects.js` | Get a free audit (and Book a workflow review) |
| About | Who Jeremy is, why a local business should trust a one-person studio, how we work | Box Score under "Measured" | Get a free audit (and Book a workflow review) |
| Contact | Lowest-friction path to the right first step: free audit for Website and SEO, $500 workflow review for Apps & AI | One checkbox per offer on the sheet in offer-sheet order, "what happens next" for both paths | Send message |
| llms.txt | Same facts as the Websites & SEO and Apps & AI pages, for AI assistants | Full offer sheet with prices | n/a |

## Workflow: changing an offer, price or name

1. Update the offer sheet in this file first. Decide the name, price and what is included.
2. Change `src/services/index.md`: the service card, the detail section, and the "What does it cost?" FAQ answer.
3. Change `src/index.md`: hero lead, service grid labels and anchors, Box Score section, "How we work" price line.
4. Change `src/apps/index.md` if it touches Apps & AI or hosting.
5. Change `src/contact/index.md` checkbox labels and values, then every `?need=` link that used the old slug (`grep -rn 'need=' src`).
6. Change `src/llms.njk`. It mirrors both pricing pages for AI assistants and is easy to forget.
7. Change `src/_data/site.json` description and the footer in `src/_includes/layout.html` if the service list or tagline moved, and the `hasOfferCatalog` prices in its JSON-LD (search engines read them).
8. Run `npm run lint:content` and `npm run build`. Open the built pages and click every button that names the offer.
9. Add any new wrong-name to the banned list in `package.json` under `lint:content`.

## Product screenshots

Box Score and Scorecard screenshots live in `src/images/product/`. They show sample data for a made-up "Your Business", never a real client, and each one says "Sample data" on screen and "Sample" in its alt text. Show only features that are sold on the site. Regenerate them with `node _src/product-screenshots/build.js`; see the README beside it.

| Image | Where it appears |
|---|---|
| box-score-overview.jpg | Home Box Score section |
| box-score-leads.jpg | Websites & SEO page, Box Score card |
| box-score-next-steps.jpg | Websites & SEO page, SEO plan |
| scouting-report.jpg | Websites & SEO page, free audit card |
| scouting-report-score.jpg | Contact page |
| seo-growth-starter.jpg | Websites & SEO page, SEO Growth Starter |

## Workflow: adding a page or a project

- New project: add to `src/_data/projects.js`. `type` is a short label a client would recognize ("SEO website · Location & service pages"). `category` is `web` or `ai`. The first three show on the home page, so order matters.
- New page: frontmatter needs `seoTitle` (under 60 characters, place name at the end), `description` (under 160 characters, uses the canonical service names), and an `intro` section with an eyebrow, an `h1` and one lead paragraph. Add it to the nav in `layout.html` and to `src/llms.njk`.

## Pre-merge checklist

- [ ] Every service, price and product name matches the offer sheet.
- [ ] Scouting Report, Scorecard and Box Score used for the right thing.
- [ ] Every link to an offer points at the anchor in the offer sheet.
- [ ] Every `?need=` slug matches a contact checkbox.
- [ ] A new reader can answer "what do you do, what does it cost, what do I do next" from this page alone.
- [ ] `npm run lint:content` passes, `npm run build` passes.
