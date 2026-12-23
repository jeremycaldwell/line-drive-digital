---
layout: layout.html
seoTitle: "Our Work: Websites & Apps | Line Drive Digital"
title: Work
description: "Websites and apps built for local service businesses: service and location pages, Google Business Profile setup and an in-house finance dashboard."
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
    <div class="cluster cluster--spaced" role="group" aria-label="Filter projects" hidden>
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
        Websites and SEO start with a free Scouting Report. Apps &amp; AI starts with a $500 Game Plan.
      </p>
      <p class="cta__person">
        {% image "images/team/jeremy.jpg", "", { class: "cta__avatar", sizes: "3rem" } %}
        <span>Jeremy replies personally. No obligation.</span>
      </p>
      <div class="cluster cluster--center cta__actions">
        <a href="/contact/?need=scouting-report" class="button button--primary">Get a free Scouting Report</a>
        <a href="/contact/?need=game-plan" class="link">Or start with a $500 Game Plan <span class="link__arrow" aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>
