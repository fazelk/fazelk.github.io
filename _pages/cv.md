---
title: Curriculum Vitae
permalink: /cv/
academic_page: true
intro: Academic appointments, education, and research and professional activities.
appointments:
  - institution: St. John’s University
    period: 2026–present
    role: Professor
    notes: Previously tenured Associate Professor, 2020–2026, and Assistant Professor, 2016–2020.
    current: true
  - institution: University of Ottawa
    period: 2023–present
    role: Adjunct Professor, School of Electrical Engineering and Computer Science
    url: https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory
    source: University directory
    current: true
  - institution: Southeast Missouri State University
    period: 2013–2016
    role: Assistant Professor
  - institution: University of Memphis
    period: 2011–2013
    role: Research Scientist Fellow, Institute for Intelligent Systems
related:
  - {title: Biography & Contact, url: /biography-contact/}
  - {title: Research projects, url: /projects/}
---

{% if site.approved_cv_pdf %}
<p><a class="cv-download" href="{{ site.approved_cv_pdf | relative_url }}" download>Download CV (PDF)</a></p>
{% endif %}

## Academic Appointments

{% include appointment-list.html records=page.appointments %}

## Education

<ul class="entry-list dated-list">
  {% include dated-entry.html date='2011' title='Ph.D. in Computer Science' meta='University of Ottawa' text='Advisor: Diana Inkpen.' url='https://doi.org/10.20381/ruor-4713' source='Dissertation' %}
  {% include dated-entry.html date='2007' title='M.Sc. in Computer Science' meta='University of Ottawa' text='Advisor: Wail Gueaieb.' %}
</ul>

## Research Interests

{{ site.research_interests | join: ' · ' }}. [Research areas]({{ '/research/' | relative_url }}).

<span id="academic-leadership-and-service"></span>

## Academic Leadership

- Program Director, M.S. in Computer Science and M.S. in Artificial Intelligence & Data Science, St. John’s University.
- Former Program Director, B.S. in Information Technology, St. John’s University.
- [Academic Leadership]({{ '/academic-leadership/' | relative_url }})

## Publications

[Recent publications and complete bibliography]({{ '/publications/' | relative_url }})

## Grants & Awards

[Grants, Awards & Recognition]({{ '/grants-awards/' | relative_url }})

## Professional Service

[Professional service]({{ '/service/' | relative_url }}) · [Invited talks and workshops]({{ '/' | relative_url }}#talks-and-workshops)

## Teaching & Mentoring

[Courses and educational innovation]({{ '/teaching/' | relative_url }}) · [People and research mentoring]({{ '/people/' | relative_url }})

{% include related-pages.html %}
