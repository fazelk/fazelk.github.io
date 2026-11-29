---
title: Professional Service
permalink: /service/
academic_page: true
intro: Conference organization, editorial and peer-review work, academic evaluation, and institutional service.
related:
  - {title: Academic Leadership, url: /academic-leadership/}
  - {title: CV, url: /cv/}
  - {title: Legacy service record, url: 'https://sites.google.com/view/fazel/service'}
---

<div class="academic-section" markdown="1">

## Current Leadership & Service

Graduate program direction at St. John’s University and an AI Faculty Fellowship. [Current appointments and responsibilities]({{ '/academic-leadership/' | relative_url }}).

</div>

<div class="academic-section" markdown="1">

## Editorial & Reviewing Service

{% assign editorial = site.data.service | where: 'category', 'Editorial and reviewing' | first %}
<ul class="entry-list">
{% for entry in editorial.entries %}
  {% include service-row.html entry=entry %}
{% endfor %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Conference Leadership & Organization

{% assign conferences = site.data.service | where: 'category', 'Conferences' | first %}
<ul class="entry-list">
{% for entry in conferences.entries %}
  {% include service-row.html entry=entry %}
{% endfor %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Talks and Workshops

- **April 2025** — Demonstrated the AI Tutor at the [St. John’s Teaching Café](https://www.stjohns.edu/academics/schools/college-professional-studies/signature-series/teaching-cafe).
- **December 2024** — Co-presented a Teaching Café workshop on using AI to prepare course slides.
- **December 2021** — Presented [Speech Act Classification in Intelligent Tutoring Systems](https://www.uwindsor.ca/science/computerscience/100765/school-computer-science-colloquium-presentation-dr-fazel-keshtkarspeech-act-classification) at the University of Windsor’s computer science colloquium.
- **July 2019** — Spoke at the VOICE Summit in New Jersey, as recorded in the [legacy service archive](https://sites.google.com/view/fazel/service).

</div>

<div class="academic-section" markdown="1">

## Accreditation & Academic Evaluation

{% assign institutional = site.data.service | where: 'category', 'Accreditation and university service' | first %}
{% assign evaluator = institutional.entries | where: 'role', 'ABET Program Evaluator' | first %}
<ul class="entry-list">
  {% include service-row.html entry=evaluator %}
</ul>

</div>

<div class="academic-section" markdown="1">

## University & College Service

{% assign committee = institutional.entries | where: 'role', 'Faculty Development Committee' | first %}
<ul class="entry-list">
  {% include service-row.html entry=committee %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Professional Memberships

Historical memberships are documented in the [legacy service record](https://sites.google.com/view/fazel/service). Current memberships are pending confirmation.

</div>

<div class="academic-section" markdown="1">

## Previous Service Activities

{% assign earlier = institutional.entries | where: 'role', 'Earlier institutional service' | first %}
<ul class="entry-list">
  {% include service-row.html entry=earlier %}
</ul>

</div>

{% include related-pages.html %}
