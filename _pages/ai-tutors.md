---
title: AI Tutors & Intelligent Tutoring Systems (ITS)
permalink: /research/ai-tutors/
academic_page: true
editorial_sections: true
intro: Designing and evaluating adaptive AI tutors for programming and mathematics education.
breadcrumb_parent: {title: Research, url: /research/}
related:
  - {title: Research Projects, url: /projects/}
  - {title: NLP Group & Research, url: /nlp-group-research/}
---

## Research Overview

Dr. Fazel Keshtkar’s research examines how intelligent tutoring systems can adapt to individual learners. The goal is to help learners develop skills they can apply independently. Programming and mathematics provide settings for studying how a tutor can interpret a learner’s work, decide when to intervene, and evaluate whether its guidance supports learning.

## Pedagogical Intelligence

A tutor’s educational value depends on the guidance it chooses and when it offers it. A correct answer may resolve the immediate question, while a well-timed prompt can help a learner recognize and correct an error independently. Research directions include:

- **Learner modeling and misconception detection.** Use responses and intermediate steps to study what a learner understands and where their reasoning may have gone off track.
- **Adaptive instructional strategies.** Choose between a question, example, explanation, or practice task based on the learner’s progress.
- **Personalized feedback and progressive hints.** Start with a focused prompt, then offer more explicit scaffolding as needed.
- **Learning assessment and evaluation.** Study the accuracy and usefulness of tutor feedback alongside whether learners can apply what they have learned to a new task.

## Current AI Tutoring Projects

<ul class="entry-list">
{% assign tutoring_projects = site.data.projects | where: 'tutoring', true %}
{% for project in tutoring_projects %}
  {% include project-row.html project=project detail=project.detail %}
{% endfor %}
</ul>

{% include recent-publications.html limit=5 topic="ai-tutors" title="Research Publications" %}

{% include related-pages.html %}
