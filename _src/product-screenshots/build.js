// Builds the sample Box Score and Scorecard screenshots in src/images/product/.
// Each screen uses the app's real stylesheet with made-up data for "Your
// Business", is laid out at about 1.3x the width it gets on the site (so text
// stays readable), rendered at 2x with headless Chrome, then trimmed to its
// content. Run from the repo root: node _src/product-screenshots/build.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..', '..');
const CACHE = path.join(__dirname, '.cache');
const OUT = path.join(ROOT, 'src', 'images', 'product');
const CHROME =
  process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OAT = { r: 247, g: 244, b: 241 };

// ---------------------------------------------------------------- shared bits
const download =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 4v11"></path><path d="M7 10l5 5 5-5"></path><path d="M5 20h14"></path></svg>';
const bulb =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path></svg>';
const ybLogo =
  '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><rect width="100" height="100" rx="12" fill="#3b281d"/><text x="50" y="63" text-anchor="middle" font-family="outfit, sans-serif" font-weight="700" font-size="40" fill="#fff">YB</text></svg>';

// ------------------------------------------------------------------ Box Score
const bsPage = (body, extraCss = '') => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="boxscore.css"><style>.title__logo svg{display:block}${extraCss}</style></head><body>
<main class="wrap">${body}</main></body></html>`;

const bsTitle = `<div class="title"><div class="title__client"><div class="title__logo">${ybLogo}</div><div class="stack stack--8"><div class="title__status"><span class="updated">November 2026 · Sample data</span></div><h1>Your Business</h1><span class="title__meta"><a>yourbusiness.com</a> · Website by Line Drive Digital</span></div></div></div>`;

const kpi = (label, num, delta, note) =>
  `<div class="card kpi"><span class="kpi__label">${label}</span><div class="kpi__value"><span class="kpi__num">${num}</span><span class="delta delta--up">${delta}</span></div><span class="kpi__note">${note}</span></div>`;
const kpis = `<section class="grid grid--kpi">${kpi('Total leads', '31', '▲ 41%', '13 forms · 18 website calls')}${kpi('Clicks from new customers', '214', '▲ 38%', 'From Google searches for the service, not your name')}${kpi('Visitors who became leads', '3.6%', '▲ 0.8 pt', 'Forms and website calls, out of all visits')}</section>`;

const bars = [[5, 6], [6, 7], [5, 7], [6, 8], [7, 9], [7, 10], [8, 11], [9, 12], [9, 14], [8, 12], [9, 13], [13, 18]];
const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const barPx = (n) => Math.round((n * 200) / 31);
const leadsChart = `<section class="card card--leads"><div class="card__head"><div><h2>Leads by month</h2><div class="source">Contact forms and calls from your website</div></div><div class="legend"><span><i class="swatch c-forms"></i>Forms</span><span><i class="swatch c-site"></i>Website calls</span></div></div><div class="bars">${bars
  .map(
    ([f, c]) =>
      `<div class="bar"><span class="bar__total">${f + c}</span><div class="bar__stack"><div class="c-profile" style="height:0px"></div><div class="c-site" style="height:${barPx(c)}px"></div><div class="c-forms" style="height:${barPx(f)}px"></div></div></div>`,
  )
  .join('')}</div><div class="bar__labels">${months.map((m) => `<span>${m}</span>`).join('')}</div></section>`;

const insight = (n, chip, title, text, fix) =>
  `<article class="insight"><div class="insight__top"><span class="insight__rank">${n}</span><h3>${title}</h3></div><div class="insight__meta"><span class="chip">${chip}</span></div><p>${text}</p><div class="insight__fix"><span class="insight__fix-label">${bulb} Suggested change</span><div class="insight__fix-text">${fix}</div></div></article>`;
const improve = `<section class="card card--improve"><div class="card__head"><div><h2>Where to improve</h2><div class="source">Ranked by what would bring in the most calls and forms.</div></div></div><div class="insights">
${insight(1, 'Website content', 'Add a Roseburg service page', 'You\'re at position 14 for "plumber roseburg", searched about 390 times a month. The top three would be worth 4 to 6 more calls a month.', 'A Roseburg page with your services, local job photos, Roseburg reviews and a tap-to-call button.')}
${insight(2, 'Speed', 'Make the site faster on phones', 'Google scores it 71 out of 100 on mobile, and the main content takes 3.4 seconds to appear.', 'Compress the large photos and load the review widget after the page shows.')}
</div></section>`;

// ------------------------------------------------------------------ Scorecard
const scInline = `.eyebrow{font-family:var(--font-mono);font-weight:500;font-size:15px;letter-spacing:0.03em;text-transform:uppercase;color:var(--accent-text);margin:0 0 12px;}
.result-head{padding:16px 0 8px;margin-bottom:8px;align-items:center;}
.score-ring{flex:none;width:112px;height:112px;border-radius:50%;border:8px solid var(--line);display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-weight:700;font-size:40px;letter-spacing:-0.02em;color:var(--ink);}
.score-card .grade-pill{font-family:var(--font-body);font-size:12px;font-weight:700;letter-spacing:0.03em;text-transform:uppercase;padding:4px 10px;}
.name-link{color:inherit;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px;}
.site-link{font-family:var(--font-body);font-weight:500;color:var(--link);text-decoration:underline;text-underline-offset:2px;}
.stage-results{display:block;}`;
const scPage = (kind, body, extraCss = '') => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="core.css"><style>${scInline}${extraCss}</style></head><body class="report-view">
<div class="wrap"><div class="stage-results">
<div class="result-head"><div><p class="eyebrow">${kind}</p><h2 class="biz-name">Your Business</h2><p class="biz-url"><a class="site-link">yourbusiness.com</a>  ·  Roseburg, OR  ·  Sample data</p></div></div>
${body}</div></div></body></html>`;

const score = `<div class="score-card card"><div class="score-ring" style="border-color:#6B5100;"><span>64</span></div><div class="score-side"><span class="grade-pill" style="color:#6B5100;background:#F6EFD6;">Needs work</span><p>A clean, mobile-friendly site, but Google has little to rank it for: every service shares one page, there are no town pages, and your reviews don't appear on the site.</p></div></div>`;
const issue = (n, t, d) => `<li><span class="priority-num" aria-hidden="true">${n}</span><div><strong>${t}</strong>${d}</div></li>`;
const costing = `<section class="card std"><h3 class="section-label">What's costing you</h3><ol class="priority-list issue-list">
${issue(1, 'All your services share one page', 'Google can\'t match the site to searches for water heaters, drains or repiping.')}
${issue(2, 'No pages for the towns you serve', 'You rarely show up when people search Roseburg, Sutherlin or Winston.')}
</ol></section>`;
const compRow = (name, town, rep, how) =>
  `<tr><td class="name"><a class="name-link">${name}</a><br><span style="font-weight:400;color:var(--muted);font-size:14px;font-family:var(--font-body);">${town}</span></td><td>${rep}</td><td>${how}</td></tr>`;
const competitors = `<section class="card" id="comp-section" style="display:block;"><h3 class="section-label">Who you're up against</h3><div class="comp-wrap"><table class="comp-table"><thead><tr><th>Competitor</th><th>Reputation</th><th>How they compare</th></tr></thead><tbody>
${compRow('Competitor A', 'Roseburg, OR', '4.9 on Google, 210 reviews', 'A page for each service and town. Top three for most plumbing searches in Roseburg.')}
${compRow('Competitor B', 'Roseburg, OR', '4.6 on Google, 88 reviews', 'About your size, but shows reviews on every page and has a Roseburg page.')}
${compRow('Competitor C', 'Sutherlin, OR', '4.7 on Google, 41 reviews', 'No website, but a complete Business Profile wins Map results in Sutherlin.')}
</tbody></table></div></section>`;
const cat = (name, s, detail) => {
  const c = s / 20 >= 0.75 ? '#1E681D' : s / 20 >= 0.5 ? '#8B6900' : '#99001C';
  return `<div class="cat-card"><div class="cat-top"><span class="cat-name">${name}</span><span class="cat-score">${s}/20</span></div><div class="bar-track"><div class="bar-fill" style="background:${c};width:${s * 5}%"></div></div><p class="cat-detail">${detail}</p></div>`;
};
const breakdown = `<section class="card std"><h3 class="section-label">Score breakdown</h3><div class="cat-grid">
${cat('SEO &amp; Discoverability', 11, 'No service or town pages to rank.')}
${cat('Content &amp; Messaging', 12, 'Each service gets one line and no job photos.')}
</div></section>`;

// --------------------------------------------------------------------- shots
// width: layout width in CSS px. frame: 16:10 crop from the top (Work page
// cards); otherwise the image is trimmed to its content.
const shots = [
  // Home, Box Score section (~550px slot)
  { out: 'box-score-overview', width: 720, html: bsPage(bsTitle + `<div class="summary"><strong>This month in brief</strong><p>You had 31 leads this month, 13 forms and 18 calls, up from 22 in October. Water heater jobs brought in the most.</p><p>Our next step is a Roseburg service page: reaching the top three for "plumber roseburg" could bring in four to six more calls a month.</p></div>` + kpis) },
  // Websites & SEO, Box Score card (~540px slot)
  { out: 'box-score-leads', width: 700, html: bsPage(kpis + `<div class="row">${leadsChart}</div>`) },
  // Websites & SEO, SEO plan (~535px slot)
  { out: 'box-score-next-steps', width: 760, html: bsPage(improve, '.insights{grid-template-columns:1fr 1fr}') },
  // Websites & SEO, free audit card (~540px slot), and Contact sidebar
  { out: 'scouting-report', width: 700, html: scPage('Scouting Report  ·  December 1, 2026', score + costing) },
  // Contact sidebar (~420px slot)
  { out: 'scouting-report-score', width: 540, html: scPage('Scouting Report  ·  December 1, 2026', score) },
  // Websites & SEO, SEO Growth Starter column (~470px slot)
  { out: 'seo-growth-starter', width: 700, html: scPage('SEO Growth Starter  ·  December 1, 2026', competitors, '.comp-table td.name{white-space:nowrap}') },
  // Work page cards (~600px, 16:10)
  { out: 'box-score-work', width: 780, frame: true, html: bsPage(bsTitle + kpis + `<div class="row">${leadsChart}</div>`) },
  { out: 'scorecard', width: 780, frame: true, html: scPage('Scorecard  ·  December 1, 2026', score + breakdown) },
];

// ------------------------------------------------------------------- render
async function prepareCache() {
  fs.mkdirSync(path.join(CACHE, 'fonts'), { recursive: true });
  const get = async (url, file, rewrite) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    let body = Buffer.from(await res.arrayBuffer());
    if (rewrite) body = Buffer.from(body.toString('utf8').replaceAll('url(/fonts/', 'url(fonts/'));
    fs.writeFileSync(path.join(CACHE, file), body);
  };
  await get('https://clients.linedrivedigital.com/css/styles.css', 'boxscore.css', true);
  await get('https://scorecard.linedrivedigital.com/core.css', 'core.css', true);
  await get('https://clients.linedrivedigital.com/logos/line-drive-digital.png', 'ldd.png');
  for (const f of fs.readdirSync(path.join(ROOT, 'src/fonts'))) {
    fs.copyFileSync(path.join(ROOT, 'src/fonts', f), path.join(CACHE, 'fonts', f));
  }
}

async function render(shot) {
  const html = path.join(CACHE, `${shot.out}.html`);
  const png = path.join(CACHE, `${shot.out}.png`);
  fs.writeFileSync(html, shot.html);
  const height = shot.frame ? Math.round((shot.width * 10) / 16) : 2400;
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', `--user-data-dir=${path.join(CACHE, 'chrome')}`, `--window-size=${shot.width},${height}`, '--virtual-time-budget=3000', `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore' });
  let img = sharp(png);
  if (!shot.frame) {
    // Trim the empty page background around the content, then give it an
    // even margin.
    const trimmed = await sharp(png).trim({ background: OAT, threshold: 6 }).toBuffer();
    img = sharp(trimmed).extend({ top: 48, bottom: 48, left: 48, right: 48, background: OAT });
  }
  const file = path.join(OUT, `${shot.out}.jpg`);
  await img.jpeg({ quality: 88, mozjpeg: true }).toFile(file);
  const { width, height: h } = await sharp(file).metadata();
  console.log(`${shot.out}.jpg ${width}x${h}`);
}

(async () => {
  await prepareCache();
  for (const shot of shots) await render(shot);
})();
