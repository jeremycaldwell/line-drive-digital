---
layout: layout.html
seoTitle: "Free Website Audit | Contact Line Drive Digital"
title: Contact
description: "Get a free website audit, or book a $500 workflow review for apps and AI tools."
---

<section class="section section--intro">
  <div class="container">
    <div class="intro">
      <div>
        <p class="eyebrow intro__eyebrow">Contact</p>
        <h1 class="heading heading--xl">Let's talk about your next customer<span class="heading__dot">.</span></h1>
      </div>
      <p class="lead">
        Tell us a little about your business. We'll reply within one business day. Website or SEO? Your audit is
        free. Apps &amp; AI start with a $500 workflow review. Want to see pricing first?
        See <a href="/services/" class="link">Websites &amp; SEO</a> or <a href="/apps/" class="link">Apps &amp; AI</a>.
      </p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid--aside-right">
      <div class="card card--large">
        <div id="sent" class="form__success reveal" hidden>
          <svg
            class="form__success-icon icon"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle pathLength="1" cx="12" cy="12" r="9"></circle>
            <path pathLength="1" d="M8 12.5l2.5 2.5L16 9.5"></path>
          </svg>
          <h2 class="heading heading--md" id="sent-heading" tabindex="-1">Message sent.</h2>
          <p class="lead">Thanks. We'll reply within one business day with next steps.</p>
          <button type="button" id="send-another" class="button button--light">Send another</button>
        </div>
        <form
          id="contact-form"
          class="form"
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out:
              <input name="bot-field" tabindex="-1" autocomplete="off" />
            </label>
          </p>
          <div class="grid grid--2">
            <div class="field">
              <label class="field__label" for="c-name">Name <span class="field__hint">(required)</span></label>
              <input class="field__input" id="c-name" name="name" required type="text" autocomplete="name" />
            </div>
            <div class="field">
              <label class="field__label" for="c-biz">Business name</label>
              <input class="field__input" id="c-biz" name="business" type="text" autocomplete="organization" />
            </div>
            <div class="field">
              <label class="field__label" for="c-email">Email <span class="field__hint">(required)</span></label>
              <input class="field__input" id="c-email" name="email" required type="email" autocomplete="email" />
            </div>
            <div class="field">
              <label class="field__label" for="c-phone">Phone</label>
              <input class="field__input" id="c-phone" name="phone" type="tel" autocomplete="tel" />
            </div>
          </div>
          <div class="field">
            <label class="field__label" for="c-site">Current website</label>
            <input
              class="field__input"
              id="c-site"
              name="website"
              type="text"
              inputmode="url"
              autocomplete="url"
              autocapitalize="none"
              spellcheck="false"
              placeholder="yourbusiness.com"
            />
          </div>
          <fieldset class="form__fieldset">
            <legend class="form__legend">What do you need?</legend>
            <div class="cluster">
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Free audit" />
                <span class="button button--light button--small">Free audit</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Website" />
                <span class="button button--light button--small">Website</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="One-time website build" />
                <span class="button button--light button--small">One-time website build</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="SEO" />
                <span class="button button--light button--small">SEO</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="SEO Growth Starter" />
                <span class="button button--light button--small">SEO Growth Starter</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Box Score" />
                <span class="button button--light button--small">Box Score</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Workflow review" />
                <span class="button button--light button--small">Workflow review · $500</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Quick tool / automation" />
                <span class="button button--light button--small">Quick tool / automation</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Custom app" />
                <span class="button button--light button--small">Custom app</span>
              </label>
              <label class="toggle">
                <input class="toggle__input" type="checkbox" name="needs" value="Not sure yet" />
                <span class="button button--light button--small">Not sure yet</span>
              </label>
            </div>
          </fieldset>
          <div class="field">
            <label class="field__label" for="c-msg">Tell us about your business</label>
            <textarea class="field__input field__input--textarea" id="c-msg" name="message" rows="5"></textarea>
          </div>
          <p id="form-error" class="form__error" role="alert" hidden>
            Sorry, your message didn't send. Please email
            <a href="mailto:{{ site.email }}">{{ site.email }}</a>
            or call {{ site.phone }}.
          </p>
          <div><button type="submit" class="button button--primary">Send message</button></div>
        </form>
      </div>
      <div class="stack reveal">
        <div class="card card--dark card--rounded">
          <p class="eyebrow eyebrow--on-dark">Reach us directly</p>
          <dl class="contact-list">
            <div>
              <dt class="label label--on-dark">Email</dt>
              <dd>
                <a href="mailto:{{ site.email }}" class="contact-list__link">{{ site.email }}</a>
              </dd>
            </div>
            <div>
              <dt class="label label--on-dark">Phone</dt>
              <dd>
                <a href="tel:{{ site.telephone }}" class="contact-list__link">{{ site.phone }}</a>
              </dd>
            </div>
            <div>
              <dt class="label label--on-dark">Hours</dt>
              <dd>{{ site.hours }}</dd>
            </div>
            <div>
              <dt class="label label--on-dark">Service area</dt>
              <dd>Sutherlin, Roseburg &amp; Southern Oregon</dd>
            </div>
          </dl>
        </div>
        <div class="card card--rounded card--grow">
          <p class="eyebrow">Websites &amp; SEO · Free audit</p>
          <ol class="numbered-list">
            <li class="numbered-list__item">
              <span>We run a free Scouting Report on your site, or check your local competition if you're starting fresh.</span>
            </li>
            <li class="numbered-list__item">
              <span>A short call to walk through your results.</span>
            </li>
            <li class="numbered-list__item">
              <span>You get a clear proposal with a fixed price.</span>
            </li>
          </ol>
          {% image "images/product/scouting-report-score.jpg", "Sample Scouting Report for a made-up business: a score of 64 out of 100, needs work", { class: "screenshot screenshot--framed", sizes: "(max-width: 56.25rem) calc(100vw - 4rem), 27rem" } %}
          <p class="eyebrow">Apps &amp; AI · $500 workflow review</p>
          <ol class="numbered-list">
            <li class="numbered-list__item">
              <span>We meet, in person or by video, and walk through how your business runs.</span>
            </li>
            <li class="numbered-list__item">
              <span>You get a written plan: the work worth automating, and a rough cost for each idea.</span>
            </li>
            <li class="numbered-list__item">
              <span>Build with us within 60 days and the $500 counts toward the price.</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </div>
</section>
