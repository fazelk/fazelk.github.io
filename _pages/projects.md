---
title: Projects
permalink: /projects/
academic_page: true
intro: Research projects in intelligent tutoring, language technologies, and human–computer interaction.
related:
  - {title: Research areas, url: /research/}
  - {title: NLP Group & Research, url: /nlp-group-research/}
  - {title: Grants and awards, url: '/#grants-and-awards'}
---

## Current Research Projects

<ul class="entry-list">
{% assign current = site.data.projects | where: 'status', 'Active' %}
{% for project in current %}
  {% if project.title == 'Codify AI and adaptive AI tutoring' %}
    {% include project-row.html project=project detail='/projects/codify/' %}
  {% else %}
    {% include project-row.html project=project %}
  {% endif %}
{% endfor %}
</ul>

## Completed and Previous Research Projects

<ul class="entry-list">
{% for project in site.data.projects %}
  {% unless project.status == 'Active' %}
    {% include project-row.html project=project %}
  {% endunless %}
{% endfor %}
</ul>

## Project Archive

[Historical NLP Group projects and publications](https://sites.google.com/view/fazel/nlp-group-research)

{% include related-pages.html %}
