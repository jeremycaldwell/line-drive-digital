// Work page projects (also the first three on the homepage).
// Edit this list to add projects. image is relative to src/. url (optional) adds a
// link to the live site.
const imageHtml = require('../../lib/image.js');

const projects = [
  {
    name: 'Vance Fabrication LLC',
    type: 'SEO website · Location & service pages',
    description:
      'Service pages for a welding, fencing and construction company in Eastern Washington.',
    image: 'images/work/vance-fabrication.jpg',
    alt: 'Vance Fabrication LLC general construction services page',
    url: 'https://www.vancefabrication.com/',
    category: 'web',
  },
  {
    name: 'M&G Creative Concrete',
    type: 'Site rebuild + Google Business Profile · In progress',
    description:
      'Service pages and project galleries for a concrete contractor in Eastern Washington.',
    image: 'images/work/mg-creative-concrete.jpg',
    alt: 'M&G Creative Concrete website services page',
    category: 'web',
  },
  {
    name: 'Business Finance Tracker',
    type: 'Custom finance dashboard · Built in-house',
    description: 'Clients, invoicing, timesheets and projections in one place.',
    image: 'images/work/business-finance-tracker.jpg',
    alt: 'Business Finance Tracker app dashboard',
    category: 'ai',
  },
  {
    name: 'Box Score',
    type: 'Client dashboard · Built in-house',
    description:
      'Every Website and SEO client gets it: leads, rankings, site health and what to do next, refreshed daily. Shown with sample data.',
    image: 'images/product/box-score-work.jpg',
    alt: 'Box Score client dashboard with sample data for a made-up plumbing business',
    category: 'ai',
  },
  {
    name: 'Scorecard',
    type: 'Website audit tool · Built in-house',
    description:
      'Scores a site out of 100, finds what costs it calls and sizes up local competitors. It powers the free audit. Shown with sample data.',
    image: 'images/product/scorecard.jpg',
    alt: 'Scorecard website audit with sample data: a score of 64 out of 100 and a five-part breakdown',
    category: 'ai',
  },
];

const escapeAttr = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Images are rendered here because async shortcodes cannot run inside a
// Nunjucks for loop.
module.exports = async () =>
  Promise.all(
    projects.map(async (project) => ({
      ...project,
      imageHtml: await imageHtml(project.image, escapeAttr(project.alt), {
        class: 'screenshot',
        sizes: '(max-width: 56.25rem) calc(100vw - 2rem), 38rem',
      }),
    })),
  );
