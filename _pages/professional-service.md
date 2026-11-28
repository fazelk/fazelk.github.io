---
title: Professional Service
permalink: /service/
academic_page: true
intro: Conference organization, editorial and peer-review work, academic evaluation, and institutional service.
related:
  - {title: Academic Leadership, url: /academic-leadership/}
  - {title: CV, url: /cv/}
  - {title: Talks and workshops, url: '/#talks-and-workshops'}
  - {title: Legacy service record, url: 'https://sites.google.com/view/fazel/service'}
---

## Current Leadership & Service

Graduate program direction at St. John’s University and an AI Faculty Fellowship. [Current appointments and responsibilities]({{ '/academic-leadership/' | relative_url }}).

## Editorial & Reviewing Service

{% assign editorial = site.data.service | where: 'category', 'Editorial and reviewing' | first %}
<ul class="entry-list">
{% for entry in editorial.entries %}
  {% include service-row.html entry=entry %}
{% endfor %}
</ul>

## Conference Leadership & Organization

{% assign conferences = site.data.service | where: 'category', 'Conferences' | first %}
<ul class="entry-list">
{% for entry in conferences.entries %}
  {% include service-row.html entry=entry %}
{% endfor %}
</ul>

## Accreditation & Academic Evaluation

{% assign institutional = site.data.service | where: 'category', 'Accreditation and university service' | first %}
{% assign evaluator = institutional.entries | where: 'role', 'ABET Program Evaluator' | first %}
<ul class="entry-list">
  {% include service-row.html entry=evaluator %}
</ul>

## University & College Service

{% assign committee = institutional.entries | where: 'role', 'Faculty Development Committee' | first %}
<ul class="entry-list">
  {% include service-row.html entry=committee %}
</ul>

## Professional Memberships

Historical memberships are documented in the [legacy service record](https://sites.google.com/view/fazel/service). Current memberships are pending confirmation.

## Previous Service Activities

{% assign earlier = institutional.entries | where: 'role', 'Earlier institutional service' | first %}
<ul class="entry-list">
  {% include service-row.html entry=earlier %}
</ul>

{% include related-pages.html %}
