# Product screenshots

`build.js` makes the sample Box Score and Scorecard screenshots in `src/images/product/`. It uses each app's real stylesheet, without the app's top bar, and made-up data for "Your Business", a fictional plumbing company in Roseburg. Never use a real client's name, numbers or competitors.

Each screen shows only what its spot on the site needs, laid out at about 1.3 times the width it gets there so the text stays readable. It is rendered at 2x with headless Chrome, then trimmed to its content. The two Work page images are cut to 16:10 to match the other project cards.

The sample numbers match the other samples on the site (31 leads in November, "water heater repair roseburg" at position 4, mobile speed 71). Change them together.

## Regenerate

```
node _src/product-screenshots/build.js
```

Needs Google Chrome (set `CHROME` to its path if it isn't in /Applications) and internet access: it downloads the current Box Score and Scorecard stylesheets into `.cache/`, which git ignores. Edit the data or layout in `build.js`, run it, then check each image on its page.

| Image | Where it appears | Layout width |
|---|---|---|
| box-score-overview.jpg | Home, Box Score section | 720px |
| box-score-leads.jpg | Websites & SEO, Box Score card | 700px |
| box-score-next-steps.jpg | Websites & SEO, SEO plan | 760px |
| scouting-report.jpg | Websites & SEO, free audit card | 700px |
| scouting-report-score.jpg | Contact, next steps | 540px |
| seo-growth-starter.jpg | Websites & SEO, SEO Growth Starter | 620px |
| box-score-work.jpg | Work page (16:10) | 780px |
| scorecard.jpg | Work page (16:10) | 780px |
