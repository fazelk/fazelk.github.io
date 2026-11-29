---
title: Projects
permalink: /projects/
academic_page: true
editorial_sections: true
intro: Research projects in intelligent tutoring, generative AI, language technologies, and human–AI interaction.
related:
  - {title: AI Tutors & Intelligent Tutoring Systems, url: /research/ai-tutors/}
  - {title: Research areas, url: /research/}
  - {title: NLP Group & Research, url: /nlp-group-research/}
  - {title: Grants and awards, url: /grants-awards/}
---

<div class="academic-section" markdown="1">

## Current Research Projects

The current portfolio includes active and developing AI tutoring projects and documented graduate research.

<ul class="entry-list project-list">
{% for project in site.data.projects %}
  {% if project.current %}
    {% include project-row.html project=project detail=project.detail visual=project.visual %}
  {% endif %}
{% endfor %}
</ul>

</div>

<div class="academic-section" markdown="1">

## Previous Research Projects

<ul class="entry-list project-list project-list-previous">
{% for project in site.data.projects %}
  {% unless project.current %}
    {% include project-row.html project=project visual=project.visual %}
  {% endunless %}
{% endfor %}
</ul>

[Historical NLP Group projects and publications](https://sites.google.com/view/fazel/nlp-group-research)

</div>

{% include related-pages.html %}
