---
title: Grants, Awards & Recognition
permalink: /grants-awards/
academic_page: true
intro: Documented research funding and faculty recognition.
related:
  - {title: Research Projects, url: /projects/}
  - {title: Academic Leadership, url: /academic-leadership/}
---

## Research Funding

<ul class="entry-list dated-list">
{% for item in site.data.funding %}
  {% unless item.title contains 'Fellowship' %}
    {% include dated-entry.html date=item.period title=item.title meta=item.sponsor text=item.detail url=item.url source='Award source' %}
  {% endunless %}
{% endfor %}
</ul>

## Fellowships & Awards

<ul class="entry-list dated-list">
{% for item in site.data.funding %}
  {% if item.title contains 'Fellowship' %}
    {% include dated-entry.html date=item.period title=item.title meta=item.sponsor text=item.detail url=item.url source='University announcement' %}
  {% endif %}
{% endfor %}
</ul>

## Honors & Recognition

[University research and academic announcements]({{ '/news/' | relative_url }})

{% include related-pages.html %}
