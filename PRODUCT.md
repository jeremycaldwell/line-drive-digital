# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners of owner-run local service businesses in Sutherlin, Roseburg and Southern Oregon: plumbers, HVAC, roofers, concrete, welding, shops. They are busy and not technical, often reading on a phone between jobs. They judge everything by one question: does it get me more jobs or give me back time?

## Product Purpose

Marketing site for Line Drive Digital, a one-person web studio. It explains two lines of work and sends each visitor to its first step:

- **Websites & SEO** (`/services/`): Website, SEO, Scorecard. First step: the free Scouting Report, then the $500 Game Plan (recommended, not required).
- **Apps & AI** (`/apps/`): first step is the $500 Game Plan, credited toward a build within 60 days.

Success means Scouting Report requests and direct contact by email or the contact form (no call buttons).

## Positioning

The person you talk to is the person building your site or tool: Jeremy, 20 years of web development, local to Sutherlin. Every price is on the page. Every Website and SEO client gets the Scorecard, a private dashboard built in-house that shows leads, rankings, site health and what to do next. Promise: show up first, book the job.

## Operating Context

- Visitors compare against local competitors and other agencies, usually on a phone.
- Leads arrive through the Netlify Forms contact page (one checkbox per offer, `?need=` links preselect it), phone and email.
- `CONTENT.md` is the source of truth for offer names, prices, the glossary (Scouting Report, Game Plan and Scorecard: one name per step), voice and each page's job. Read it before any copy change.

## Capabilities and Constraints

- Eleventy static site on Netlify. CSS tokens, BEM and lint rules are in `README.md`; `npm run lint` enforces them.
- Prices and offer names are canonical in `CONTENT.md`; `npm run lint:content` fails on retired names.
- Product screenshots show sample data for a made-up business, labeled "Sample data".

## Brand Commitments

- Name: Line Drive Digital. Logo, mark, stamp and animated variants in `_src/line-drive-digital-logo-svgs/` and `src/_includes/svg/`.
- Voice: plain English, "you" and "we", outcome first, then what we do, then the price. Short sentences, no jargon without a gloss. American English.
- Baseball is a light touch: product names (Scouting Report, Game Plan, Scorecard, Line Drive) and the occasional heading. No baseball metaphors in body copy.
- AI is a tool, not the pitch. Always "nothing goes out without your OK".
- SEO is honest about time: "measured in months, not days".

## Evidence on Hand

- Work: Vance Fabrication (live), M&G Creative Concrete (in progress), Business Finance Tracker (in-house). Scorecard and the audit tool behind the Scouting Report and Game Plan are internal tools, shown only as labeled sample screenshots, not on the Work page. Listed in `src/_data/projects.js`, images in `src/images/work/` and `src/images/product/`.
- Photos: Jeremy (`src/images/team/jeremy.jpg`), Southern Oregon, an HVAC technician.
- **None yet:** testimonials, reviews, client results or metrics. Do not invent any, and do not use placeholder quotes or numbers.

## Product Principles

1. Pass the plumber test: on a phone, can the owner tell what this is, what it costs and what to do next?
2. Show prices. Never "contact us for pricing".
3. Show real proof only: real projects, and sample data labeled as sample.
4. Make it easy to reach Jeremy: every page leads to the Scouting Report or the Game Plan.
5. One person, local, accountable. Never sound like an agency.

## Accessibility & Inclusion

WCAG 2.2 AA.
