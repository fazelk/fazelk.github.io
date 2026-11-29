---
title: News & Historical Archive
permalink: /news/
academic_page: true
intro: Research announcements, academic milestones, and earlier activities.
headlines:
  November 18, 2026: Inaugural AI Faculty Fellowship
  May 2026: Codify paper at FLAIRS-39
  September 25, 2025: Graduate program accreditation
  May 2025: NSF I-Corps award
  April 7, 2025: AI Tutor demonstration
  October 2, 2024: University AI initiatives
  "2022": FLAIRS-35 program and track leadership
  December 3, 2021: University of Windsor colloquium
  "May 2021": FLAIRS-34 program leadership
  "2020": FLAIRS-33 special tracks leadership
related:
  - {title: Grants, Awards & Recognition, url: /grants-awards/}
  - {title: Professional Service, url: /service/}
---

<div class="academic-section" markdown="1">

## Recent News

{% assign latest = site.data.news | first %}
{% assign latest_year = latest.date | split: ' ' | last %}
<ul class="entry-list dated-list">
{% for item in site.data.news %}
  {% assign year = item.date | split: ' ' | last %}
  {% if year == latest_year %}
    {% assign title = item.highlight | default: page.headlines[item.date] | default: item.source %}
    {% include dated-entry.html date=item.date title=title text=item.text url=item.url source=item.source %}
  {% endif %}
{% endfor %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Research and Academic Updates

<div>
{% assign current_year = latest_year %}
{% for item in site.data.news %}
  {% assign year = item.date | split: ' ' | last %}
  {% unless year == latest_year %}
    {% if year != current_year %}
      {% unless current_year == latest_year %}</ul>{% endunless %}
      <h3>{{ year }}</h3>
      <ul class="entry-list dated-list">
      {% assign current_year = year %}
    {% endif %}
    {% assign title = item.highlight | default: page.headlines[item.date] | default: item.source %}
    {% include dated-entry.html date=item.date title=title text=item.text url=item.url source=item.source %}
  {% endunless %}
{% endfor %}
{% unless current_year == latest_year %}</ul>{% endunless %}
</div>

</div>

<div class="academic-section" markdown="1">

## News Archive

[Earlier announcements in the original news archive](https://sites.google.com/view/fazel/previous_news)

</div>

{% include related-pages.html %}
