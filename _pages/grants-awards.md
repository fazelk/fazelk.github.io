---
title: Grants & Awards
permalink: /grants-awards/
academic_page: true
editorial_sections: true
intro: Awarded research funding, faculty fellowships, and professional recognition.
related:
  - {title: Curriculum Vitae, url: '/cv/#grants--awards'}
  - {title: Research Projects, url: /projects/}
  - {title: Academic Leadership, url: /academic-leadership/}
---

<div class="academic-section" markdown="1">

## Academic Awards & Fellowships

<ul class="entry-list">
{% assign fellowships = site.data.funding | where: 'category', 'fellowship' %}
{% for item in fellowships %}
  <li>
    <h3>{{ item.award_title | default: item.title | escape }}</h3>
    <p class="entry-meta">{{ item.sponsor | escape }} · {{ item.award_date | escape }}{% if item.amount %} · {{ item.amount | escape }}{% endif %}</p>
    <p><cite>{{ item.project_title | escape }}</cite></p>
    <p>The fellowship supports research on adapting generative AI tutoring to individual learners and evaluating its role in accessible programming education.</p>
    <p><a href="{{ item.url | escape }}">{{ item.source_label | escape }}</a></p>
  </li>
{% endfor %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Research Grants & Funding

<ul class="entry-list">
{% assign grants = site.data.funding | where: 'category', 'grant' %}
{% for item in grants %}
  <li>
    <h3>{{ item.title | escape }}</h3>
    <p class="entry-meta">{{ item.sponsor | escape }}{% if item.period %} · {{ item.period | escape }}{% endif %}{% if item.amount %} · {{ item.amount | escape }}{% endif %}</p>
    <p><cite>{{ item.project_title | escape }}</cite></p>
    <p>{{ item.detail | escape }}</p>
    <p><a href="{{ item.url | escape }}">{{ item.source_label | escape }}</a></p>
  </li>
{% endfor %}
</ul>

### Proposal Activity

The [original academic biography](https://sites.google.com/view/fazel/bio) describes planned NSF proposals under the RITEL and CISE core programs. Submission and award status remain unconfirmed.

</div>

<div class="academic-section" markdown="1">

## Professional Recognition

<ul class="entry-list">
  <li>
    <h3>ABET Program Evaluator</h3>
    <p class="entry-meta">ABET</p>
    <p>Professional credential for evaluating academic programs against ABET accreditation criteria.</p>
    <p><a href="https://www.credly.com/badges/efb8f954-e9fc-467f-b0fa-74c254b88637/public_url">Verify the ABET credential</a></p>
  </li>
  <li>
    <h3>Information Director, ACM Digital Government: Research and Practice</h3>
    <p class="entry-meta">Association for Computing Machinery · February 2020</p>
    <p>ACM named Dr. Keshtkar as Information Director in the journal’s launch announcement.</p>
    <p><a href="https://www.eurekalert.org/news-releases/670005">ACM launch announcement</a></p>
  </li>
</ul>

[University research and academic announcements]({{ '/news/' | relative_url }})

</div>

{% include related-pages.html %}
