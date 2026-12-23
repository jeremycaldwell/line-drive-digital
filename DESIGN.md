---
name: Line Drive Digital
description: Websites, SEO and apps for local service businesses in Southern Oregon.
colors:
  line-drive-orange: "#d66733"
  line-drive-orange-text: "#a64f12"
  line-drive-orange-deep: "#8f430f"
  saddle-brown: "#3b281d"
  saddle-brown-hover: "#4d3628"
  dugout: "#211006"
  dugout-raised: "#2b170c"
  oat: "#f7f4f1"
  oat-hover: "#eee8e2"
  oat-line: "#ece7e2"
  oat-input: "#e6e0da"
  field-line: "#958a82"
  white: "#ffffff"
  ink: "#000000"
  ink-muted: "#595959"
  ink-subtle: "#919191"
  on-dark-muted: "#d9cfc8"
  on-dark-subtle: "#c9bfb8"
  success: "#1e681d"
  success-dot: "#288a26"
  warning: "#8b6900"
  danger: "#99001c"
typography:
  display:
    fontFamily: "Outfit, Inter, sans-serif"
    fontSize: "5.125rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Outfit, Inter, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Outfit, Inter, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Outfit, Inter, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter, Arial, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.025rem"
  body:
    fontFamily: "Inter, Arial, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.0187rem"
  eyebrow:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.03em"
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.03em"
rounded:
  "4": "0.25rem"
  "12": "0.75rem"
  "16": "1rem"
  "24": "1.5rem"
  pill: "624.9375rem"
spacing:
  "4": "0.25rem"
  "8": "0.5rem"
  "16": "1rem"
  "24": "1.5rem"
  "32": "2rem"
  "40": "2.5rem"
  "48": "3rem"
  "56": "3.5rem"
  "64": "4rem"
  "96": "6rem"
components:
  button-primary:
    backgroundColor: "{colors.saddle-brown}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.saddle-brown-hover}"
  button-secondary:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.5rem"
    height: "3rem"
  button-secondary-hover:
    backgroundColor: "{colors.oat-hover}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.5rem"
    height: "3rem"
  card:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.16}"
    padding: "2.5rem"
  card-dark:
    backgroundColor: "{colors.dugout}"
    textColor: "{colors.white}"
    rounded: "{rounded.16}"
    padding: "2.5rem"
  card-cta:
    backgroundColor: "{colors.oat-hover}"
    rounded: "{rounded.16}"
    padding: "2.5rem"
  feature:
    backgroundColor: "{colors.oat}"
    rounded: "{rounded.24}"
    padding: "3.5rem"
  field-input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.12}"
    padding: "1rem"
    height: "3.25rem"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.5rem"
---

# Design System: Line Drive Digital

## Overview

**Creative North Star: "The Straight Line"**

A line drive gets where it's going fast, with no wasted motion. The system works the same way: the shortest visual path from a headline to a price to a button. Pages are white, set in large Outfit Bold headings with tight negative tracking, and grouped into warm oat panels. Each page has one or two dark Dugout panels for weight; the homepage and Websites & SEO open and close on full-width Dugout bands. The only loud color is Line Drive Orange, the logo's "ball". It shows up as the period at the end of a heading, as a circle cropped off the edge of a panel, and in the mono eyebrows above headings.

Density is generous but not airy. Big type, short paragraphs, and every section ends in an action. Product mockups (lead inbox, chat, rank chart, Scorecard screenshots) are built in the same materials as the page, so proof looks like part of the site, not pasted in. Motion is brief and finite: a heading slides in, a circle floats once and settles, a mockup goes live.

The site rejects agency gloss (gradients, glassmorphism, stock team photos), a heavy baseball theme (stitching, diamonds, jersey fonts) and cold SaaS blue.

**Key Characteristics:**
- White page, warm oat panels, dark Dugout panels: three surfaces, no more.
- One accent, Line Drive Orange, used as a punctuation mark rather than a fill.
- Outfit Bold display type tracked tight; Inter body; IBM Plex Mono uppercase labels.
- Flat: no drop shadows anywhere.
- Rounded, friendly and solid: pill buttons, 16–24px panels.
- Light theme only.

## Colors

Warm neutrals with a single orange: oat and brown like worn leather and infield dirt, and orange used sparingly.

### Primary
- **Line Drive Orange** (#d66733): the brand's ball. The closing period of headings, the cropped decor circles, the active nav underline, the trajectory illustration. Large shapes and large text only; it fails contrast as small text.
- **Line Drive Orange Text** (#a64f12): same hue darkened for AA. Eyebrows and inline links on white and oat (5.6:1 on white, 5.1:1 on oat).
- **Line Drive Orange Deep** (#8f430f): link hover.

### Secondary
- **Saddle Brown** (#3b281d): the primary button and the selected filter tab. Hover lifts to #4d3628.
- **Dugout** (#211006): dark panels (feature, card, inbox, CTA). Text on it is white, with Dugout Mist (#d9cfc8) for secondary copy and Dugout Dust (#c9bfb8) for small meta text in mockups. Raised rows inside it use #2b170c.

### Neutral
- **White** (#ffffff): the page background and the base under every panel.
- **Oat** (#f7f4f1): default panel and secondary button. Oat Hover (#eee8e2) is the hover color and the closing-CTA card. Oat Line (#ece7e2) is the hairline color for dividers and the header rule. Oat Input (#e6e0da) is the framed-screenshot border. Field Line (#958a82) is the edge of form fields and contact toggles: 3.4:1 on white and 3.1:1 on oat, the WCAG 1.4.11 minimum.
- **Ink** (#000000): headings and body text. Ink Muted (#595959) for leads and secondary text; Ink Subtle (#919191) for tertiary UI text inside mockups only.
- **Status:** success #1e681d (dot #288a26), warning #8b6900, danger #99001c. Chips and mockups only.

### Named Rules
**The One Ball Rule.** Line Drive Orange is a mark, not a surface. Use it for the heading period, decor circles and accents. Never use it as a button fill, a section background or body text.

**The Text-Safe Orange Rule.** Orange text smaller than a heading uses Line Drive Orange Text (#a64f12), never #d66733.

## Typography

**Display Font:** Outfit (with Inter, sans-serif)
**Body Font:** Inter (with Arial, Helvetica Neue, sans-serif)
**Label/Mono Font:** IBM Plex Mono (with monospace)

**Character:** Outfit Bold matches the logo and carries the voice: geometric, heavy, tightly tracked. Inter stays out of the way. Plex Mono labels add a scoreboard feel without any baseball graphics. All three are self-hosted Latin woff2.

### Hierarchy
- **Display** (700, 5.125rem, 1.0, -0.04em; 2.875rem on tablet and below): homepage hero only. Lines may animate in once on load.
- **Headline** (700, 3.5rem, 1.1, -0.035em; 2.25rem on tablet and below): page titles and major section heads.
- **Title** (700, 2rem, 1.1, -0.03em): card and feature headings.
- **Title Small** (700, 1.375rem, 1.1, -0.02em): sub-heads inside cards and lists.
- **Lead** (400, 1.125rem, 1.3, -0.025rem, Ink Muted): the one paragraph under a heading.
- **Body** (400, 1rem, 1.45, -0.0187rem): running text.
- **Eyebrow** (Plex Mono 500, 0.9375rem, 0.03em, uppercase, Line Drive Orange Text): a short label above a heading. Muted and on-dark variants exist.
- **Label** (Plex Mono 400, 0.6875rem, 0.03em, uppercase; 0.75rem on tablet and below): captions inside mockups and screenshots.

### Named Rules
**The Orange Period Rule.** A page title that ends in a period sets that period in Line Drive Orange. It is the ball at the end of the line.

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; never leave one stranded word on the last line.

## Layout

One centered container, 80rem max width, with 2rem side padding (1rem on tablet and below). Sections stack with space below only: 4rem on desktop, 3.5rem on medium screens, 3rem on tablet and below. Page intros get extra top space. The homepage and Websites & SEO use roomier bands (`section--roomy`, 6rem above and below; 4rem on medium screens, 3.5rem on tablet and below) and a two-column section header with the heading on the left and the lead on the right. Consecutive feature panels use tighter "band" spacing (2.5rem, 2rem on tablet).

Breakpoints are three custom media queries: phone (≤37.5rem), tablet-down (≤56.25rem) and medium (56.3125–75rem). On tablet and below, two-column features and grids collapse to one column, panel padding drops to 1.5rem, decor circles hide and the nav collapses behind a menu toggle.

All margin, padding and gap values come from the spacing scale (0.125, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 6rem), plus a 1px hairline. Stylelint enforces it.

## Elevation & Depth

Flat. Depth comes from tonal surfaces: white page, oat panel, Dugout panel. Inside a panel, layers are separated with 1px hairlines or by a step in tone (Oat to Oat Hover, Dugout to Dugout Raised), never by a shadow. The cropped orange circle tucked behind a panel's content (z-index -1, clipped by the panel's rounded edge) is the system's one sense of layering.

The only `box-shadow` values in the codebase are not elevation: a 1px inset top highlight on the primary button, a 1px inset edge on unchecked contact options, and the expanding ring on the "live" status dot.

### Named Rules
**The No Drop Shadow Rule.** No drop shadows, ever. If something needs to stand apart, change its surface tone or give it a hairline border.

## Shapes

Rounded, friendly and solid. Actions are full pills. Panels use generous curves: 16px (1rem) for cards, 24px (1.5rem) for features, large cards, inboxes and project screenshots. Inputs and framed product screenshots use 12px (0.75rem). 4px is reserved for small marks. Circles (50%) are used for decor, dots and avatars. Borders are rare and always 1px hairlines in Oat Line or Oat Input.

Panels clip their contents (`overflow: hidden` with `isolation: isolate`), so decor circles are cut by the panel's rounded edge. That clipped circle is the recurring silhouette.

## Components

### Buttons
Friendly and solid: pill shapes, heavy enough to read as a firm next step.
- **Shape:** full pill (624.9375rem), at least 3rem tall (2.75rem for small).
- **Primary:** Saddle Brown with white semibold 1rem text, 1rem × 1.5rem padding and a 1px inset top highlight. Hover goes to #4d3628. One per view.
- **Secondary:** Oat with Ink text, for secondary actions on white. Hover goes to Oat Hover.
- **Light:** white with Ink text, for actions on oat or Dugout. Hover goes to Oat Hover.
- **Ghost:** translucent white (10%) with white text, for secondary actions on Dugout.
- **Toggle:** a filter tab; selected (`aria-pressed="true"`) takes the primary Saddle Brown.
- **Contact option (checkbox pill):** white with a 1px Field Line edge; checked takes Saddle Brown plus a leading check mark, so the state never rests on color alone.
- **Focus:** the browser focus ring, offset 2px.

### Chips
- **Style:** white pill, 0.25rem × 0.5rem padding, 0.75rem semibold text, with a 6px dot in the current color.
- **State:** success, warning and danger change the text and dot color. Used for statuses inside mockups.

### Cards / Containers
- **Corner Style:** 16px (24px for large and rounded variants).
- **Background:** Oat by default; Dugout for dark cards; Oat Hover for the closing CTA card in a grid.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 2.5rem; 2rem on medium screens; 1.5rem on tablet and below. Large cards use 3rem. A card footer holds the price and action pinned to the bottom so side-by-side cards line up.

### Feature panel
Two-column copy + visual panel, 24px radius, 3.5rem padding, Oat or Dugout, one column on tablet and below. The main way a page section is presented.

### Homepage and Websites & SEO sections
- **Hero:** full-width Dugout band under a matching dark header (set `darkHeader: true` in the page's front matter). Copy on the left; on the right a Southern Oregon photo with a client site on a flat laptop and a mockup on a phone: the live lead inbox on the homepage, a Google search over the technician photo on Websites & SEO. Homepage headline at Display size; other pages at Headline size. The devices have no shadow: the phone gets a hairline edge instead. The main action is the Light button, the second one is Ghost.
- **Trades strip:** Oat Hover band under the hero naming the trades we serve.
- **Offers:** the four offers side by side, each with a picture on a 24px mat, one line of copy, its price and a button. Two by two on tablets, a sideways swipe on phones.
- **Split panel:** copy on Oat beside a product screenshot that runs off the bottom of an Oat Hover mat. Alternate sides when stacked.
- **Work:** the lead project in a large Dugout panel, the next two on Oat Hover mats.
- **Steps:** steps on one line with a Line Drive Orange ball on each: four on the homepage, the three questions on Websites & SEO.
- **Price list:** the "What do you need?" rows on an Oat band.
- **Offer detail:** the offer's name as the heading with its promise and lead on the right, a split panel with the price, action and picture, then what you get as a checklist grid. Website, the main offer, gets the dark panel.
- **Closing:** full-width Dugout band with Jeremy's photo beside the free Scouting Report offer.

Headings on these pages stand alone, without an eyebrow above them.

### Inputs / Fields
- **Style:** white input, 1px Field Line border, 12px radius, 1rem padding, at least 3.25rem tall, 1rem text. Label above in 0.875rem medium; optional hint in Ink Muted.
- **Focus:** 2px Saddle Brown outline, offset 2px.

### Navigation
- **Style:** four links plus a button, 0.875rem semibold Ink, 2rem apart. Hover goes to Ink Muted. The current page gets a 2px Line Drive Orange underline, offset 0.375rem.
- **Mobile:** on tablet and below, a menu toggle opens a full-width stacked panel. Links are 1rem with 1rem vertical padding and Oat Line hairlines between them.

### Decor circle (signature)
A Line Drive Orange circle (12.5–17.5rem) placed partly off a panel's corner and clipped by its rounded edge. When the panel scrolls into view it floats up 1rem and back once (2 × 2.4s, ease-in-out), then stops. It is hidden on tablet and below and does not move under reduced motion.

### Live mockups (signature)
Sample product UI (lead inbox, chat, estimate, rank chart, search result) built in HTML in the site's own tokens. The lead inbox sits on the hero phone: white screen, Oat rows, 12px list corners and hairline row gaps. Mono uppercase labels caption them. Each is labeled as sample data.

### Text link
Line Drive Orange Text, medium weight, always underlined (thickness 0.0625em, offset 0.2em). An optional trailing arrow nudges 0.25rem right on hover or focus.

## Do's and Don'ts

### Do:
- **Do** keep every color, size, spacing and radius in `src/css/base/variables.css` tokens; stylelint rejects raw values elsewhere.
- **Do** use Line Drive Orange as a mark: the period at the end of a heading, a cropped circle, an underline.
- **Do** separate layers with surface tone (white, Oat, Dugout) or 1px hairlines.
- **Do** use pill buttons with Saddle Brown for the one main action in view.
- **Do** caption mockups and screenshots with Plex Mono uppercase labels and mark them as sample data.
- **Do** make motion finite: play once or settle within 5s, and jump to the final frame under `prefers-reduced-motion`.

### Don't:
- **Don't** use drop shadows.
- **Don't** fill buttons, sections or large areas with Line Drive Orange, or set small text in #d66733.
- **Don't** add agency gloss: gradients, glassmorphism, or stock team photos.
- **Don't** go heavy on baseball: no stitching, diamond graphics or jersey fonts. Baseball stays in product names and the occasional heading.
- **Don't** use cold SaaS blues or generic tech palettes.
- **Don't** add a fourth surface color or a second accent.
