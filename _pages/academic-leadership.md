---
title: Academic Leadership
permalink: /academic-leadership/
academic_page: true
intro: Academic appointments, graduate program direction, and institutional contributions.
related:
  - {title: Curriculum Vitae, url: /cv/}
  - {title: Grants, Awards & Recognition, url: /grants-awards/}
  - {title: Professional Service, url: /service/}
---

## Current Academic Appointments

{% assign cv = site.pages | where: 'url', '/cv/' | first %}
{% assign appointments = cv.appointments | where: 'current', true %}
{% include appointment-list.html records=appointments %}

## Program Directorship

- **Program Director**, [M.S. in Computer Science](https://www.stjohns.edu/academics/programs/computer-science-master-science).
- **Program Director**, [M.S. in Artificial Intelligence & Data Science](https://www.stjohns.edu/academics/programs/artificial-intelligence-and-data-science-master-science-ms).

## Academic Program Development

The program pages describe the graduate curricula in computer science and AI and data science. The [St. John’s AI and Data Science institute](https://www.stjohns.edu/academics/centers-institutes/institute-artificial-intelligence-and-data-science) documents its interdisciplinary research and collaboration activities.

## AI and Educational Innovation

**AI Faculty Fellow**, St. John’s University. The fellowship supports research on ethical and adaptive generative AI tutoring. The university also announced participation in the AI Alliance and the AAC&U Institute on AI, Pedagogy, and the Curriculum. [Fellowship announcement](https://www.stjohns.edu/news-media/news/2026-11-18/st-johns-names-three-inaugural-ai-faculty-fellows) · [University AI initiatives](https://www.stjohns.edu/news-media/news/2024-10-02/st-johns-university-joins-ai-organizations)

## Accreditation & Academic Quality

The graduate Data Science program earned ABET accreditation in 2025. [University accreditation announcement](https://www.stjohns.edu/news-media/news/2025-09-25/st-johns-graduate-programs-cyber-security-and-data-science-earn-prestigious-accreditation)

## Previous Leadership Roles

Former Program Director, B.S. in Information Technology, St. John’s University.

{% include related-pages.html %}
