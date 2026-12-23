# Product screenshots

`build.js` makes the sample Scorecard, Scouting Report and Game Plan screenshots in `src/images/product/`. It uses each app's real stylesheet, without the app's top bar, and made-up data for "Your Business", a fictional plumbing company in Roseburg. Never use a real client's name, numbers or competitors.

Each screen shows only what its spot on the site needs, laid out at about 1.3 times the width it gets there so the text stays readable. It is rendered at 2x with headless Chrome, then trimmed to its content.

The sample numbers match the other samples on the site (31 leads in November, "water heater repair roseburg" at position 4, mobile speed 71). Change them together.

## Regenerate

```
node _src/product-screenshots/build.js
```

Pass image names to render only those, e.g. `node _src/product-screenshots/build.js scouting-report`.

Needs Google Chrome (set `CHROME` to its path if it isn't in /Applications) and internet access: it downloads the current Scorecard and site check stylesheets into `.cache/`, which git ignores. Edit the data or layout in `build.js`, run it, then check each image on its page.

| Image | Where it appears | Layout width |
|---|---|---|
| scorecard-overview.jpg | Home, Scorecard offer | 720px |
| scorecard-leads.jpg | Home, Scorecard section; Websites & SEO, Scorecard card | 700px |
| scorecard-next-steps.jpg | Home, Scorecard section; Websites & SEO, SEO plan | 760px |
| scouting-report.jpg | Websites & SEO, Scouting Report card | 700px |
| scouting-report-score.jpg | Contact, next steps | 540px |
| game-plan.jpg | Websites & SEO, Game Plan | 700px |
