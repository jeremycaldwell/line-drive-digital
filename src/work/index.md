---
layout: layout.html
seoTitle: "Our Work | Websites & Apps for Southern Oregon Businesses"
title: Work
description: "Websites and custom apps built for local service businesses: service pages, Google Business Profile setup and custom dashboards."
---

<section class="section section--intro">
  <div class="container">
    <div class="intro">
      <div>
        <p class="eyebrow intro__eyebrow">Our work</p>
        <h1 class="heading heading--xl">Built for local service businesses<span class="heading__dot">.</span></h1>
      </div>
      <p class="lead">
        Websites that rank in the towns they serve, and tools that help the people behind them get home on time.
      </p>
    </div>
    <div class="cluster cluster--spaced" role="group" aria-label="Filter projects">
      <button
        type="button"
        class="button button--secondary button--small button--toggle"
        data-filter="all"
        aria-pressed="true"
      >
        All work
      </button>
      <button
        type="button"
        class="button button--secondary button--small button--toggle"
        data-filter="web"
        aria-pressed="false"
      >
        Websites
      </button>
      <button
        type="button"
        class="button button--secondary button--small button--toggle"
        data-filter="ai"
        aria-pressed="false"
      >
        Apps &amp; AI
      </button>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid--2 grid--rows-40 reveal">
      {%- for project in projects %}{% include "project-card.njk" %}{% endfor -%}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="cta cta--light reveal">
      <div class="decor decor--large decor--bottom-left" aria-hidden="true"></div>
      <p class="eyebrow">Your project</p>
      <h2 class="heading heading--lg cta__title">Your business could be next.</h2>
      <p class="lead cta__text">
        Tell us what you do and where you do it. We'll show you what's possible before you spend a dollar.
      </p>
      <div class="cluster cluster--center cta__actions">
        <a href="/contact/" class="button button--primary">Let's talk</a>
        <a href="/services/" class="button button--secondary">Websites &amp; SEO pricing</a>
      </div>
    </div>
  </div>
</section>
