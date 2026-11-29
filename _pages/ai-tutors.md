---
title: AI Tutors & Intelligent Tutoring Systems (ITS)
permalink: /research/ai-tutors/
description: Research on AI in education and intelligent tutoring systems, including adaptive programming support with Codify AI Tutor and mathematics tutoring with Mathside AI.
academic_page: true
editorial_sections: true
intro: Designing and evaluating adaptive AI tutors for programming and mathematics education.
breadcrumb_parent: {title: Research, url: /research/}
related:
  - {title: Research Projects, url: /projects/}
  - {title: NLP Group & Research, url: /nlp-group-research/}
---

<div class="academic-section" markdown="1">

## AI in Education & Intelligent Tutoring Systems
{: #research-overview}

Dr. Fazel Keshtkar’s research examines how intelligent tutoring systems can adapt to individual learners. The goal is to help learners develop skills they can apply independently. Programming and mathematics provide settings for studying how a tutor can interpret a learner’s work, decide when to intervene, and evaluate whether its guidance supports learning.

</div>

<div class="academic-section" markdown="1">

## Pedagogical Intelligence

A tutor’s educational value depends on the guidance it chooses and when it offers it. A correct answer may resolve the immediate question, while a well-timed prompt can help a learner recognize and correct an error independently. Research directions include:

- **Learner modeling and misconception detection.** Use responses and intermediate steps to study what a learner understands and where their reasoning may have gone off track.
- **Adaptive instructional strategies.** Choose between a question, example, explanation, or practice task based on the learner’s progress.
- **Personalized feedback and progressive hints.** Start with a focused prompt, then offer more explicit scaffolding as needed.
- **Learning assessment and evaluation.** Study the accuracy and usefulness of tutor feedback alongside whether learners can apply what they have learned to a new task.

</div>

<span id="current-ai-tutoring-projects"></span>
{% assign codify = site.data.projects | where: 'detail', '/projects/codify/' | first %}
<section class="academic-section" aria-labelledby="codify-ai-and-adaptive-ai-tutoring">
  <h2 id="codify-ai-and-adaptive-ai-tutoring">Codify AI Tutor</h2>
  <div class="tutoring-example">
    <div>
      <p class="entry-meta academic-label">{{ codify.status | escape }}</p>
      <p>Codify uses Socratic dialogue to guide programming practice. In the example, the tutor responds to a Java error by explaining the syntax rule that the learner needs to try a correction. The published system also describes tracking competency by topic and adjusting practice difficulty and scaffolding.</p>
      <p>The AI Faculty Fellowship project studies how Codify can adapt explanations and feedback to individual learners and how to evaluate that support. The 2026 paper credits Allan Ilyasov, Giulio Bardelli, Sebastian Torres, and Fazel Keshtkar.</p>
      {% include page-links.html links=codify.links %}
      <p><a href="{{ codify.detail | relative_url }}">Project details</a></p>
    </div>
    <figure>
      <img src="{{ '/assets/images/tutoring/codify-java-hint.webp' | relative_url }}" width="760" height="322" alt="Codify responds to a Java array question by explaining why curly braces are needed and showing a corrected declaration." loading="lazy" decoding="async">
      <figcaption>Excerpts from a Codify guest tutoring exchange using sample Java code.</figcaption>
    </figure>
  </div>
</section>

{% assign mathside = site.data.projects | where: 'title', 'Mathside AI' | first %}
<section class="academic-section" aria-labelledby="mathside-ai">
  <h2 id="mathside-ai">Mathside AI</h2>
  <div class="tutoring-example">
    <div>
      <p class="entry-meta academic-label">{{ mathside.status | escape }}</p>
      <p>Mathside explores how a mathematics tutor can guide learners through a problem by attending to their intermediate work and choosing the next helpful hint. The prototype illustrates this approach with a limit exercise, a scripted direct-substitution hint, and a workspace for the learner’s calculation.</p>
      <p>Adapting the timing and specificity of hints to individual learners remains a research objective.</p>
    </div>
    <figure>
      <img src="{{ '/assets/images/tutoring/mathside-limit-workspace.webp' | relative_url }}" width="760" height="350" alt="The Mathside prototype shows a limit as x approaches 4, a direct-substitution hint, and the learner’s calculation 2(4) + 1 = 9." loading="lazy" decoding="async">
      <figcaption>Mathside prototype with a scripted hint and sample learner work.</figcaption>
    </figure>
  </div>
</section>

<div class="academic-section" markdown="1">

## Research & Evaluation

Evaluation asks whether feedback is accurate, addresses the learner’s misconception, and offers enough support for the learner to continue independently. Proposed measures include whether a learner can explain a correction, solve a related problem with fewer hints, and apply the same idea to a new task. These are evaluation questions for ongoing work.

[Published Codify workflow and architecture, Figure 1](https://www.researchgate.net/figure/AI-Tutor-System-Workflow-Architecture_fig1_404597953)

</div>

{% include recent-publications.html limit=5 topic="ai-tutors" title="Related Publications" %}

{% include related-pages.html %}
