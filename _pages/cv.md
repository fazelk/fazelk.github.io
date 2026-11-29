---
title: Curriculum Vitae
permalink: /cv/
academic_page: true
intro: Academic appointments, education, and research and professional activities.
appointments:
  - institution: St. John’s University
    period: 2026–present
    role: Professor
    current: true
  - institution: University of Ottawa
    period: 2023–present
    role: Adjunct Professor, School of Electrical Engineering and Computer Science
    url: https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory
    source: University directory
    current: true
  - institution: St. John’s University
    period: 2020–2026
    role: Tenured Associate Professor
  - institution: St. John’s University
    period: 2016–2020
    role: Assistant Professor
  - institution: Southeast Missouri State University
    period: 2013–2016
    role: Assistant Professor
  - institution: University of Memphis
    period: 2011–2013
    role: Research Scientist, Institute for Intelligent Systems
related:
  - {title: Biography & Contact, url: /biography-contact/}
  - {title: Research projects, url: /projects/}
---

{% if site.approved_cv_pdf %}
<p><a class="cv-download" href="{{ site.approved_cv_pdf | relative_url }}" download>Download CV (PDF)</a></p>
{% endif %}

<div class="academic-section" markdown="1">

## Academic Appointments

{% include appointment-list.html records=page.appointments %}

</div>

<div class="academic-section" markdown="1">

## Education

<ul class="entry-list dated-list">
  <li>
    <time class="entry-meta" datetime="2011">2011</time>
    <div>
      <h3>Ph.D. in Computer Science</h3>
      <p class="entry-meta">University of Ottawa</p>
      <p><strong>Dissertation</strong><br>
        <a href="https://ruor.uottawa.ca/items/abbb8b22-e1d0-4abf-ad18-c60f53e1cb66" target="_blank" rel="noopener" aria-label="A Computational Approach to the Analysis and Generation of Emotion in Text (opens in a new tab)"><cite>A Computational Approach to the Analysis and Generation of Emotion in Text</cite></a>
      </p>
      <p><strong>Advisor</strong> Dr. Diana Inkpen<br>
        <small><a href="https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory/diana-inkpen" target="_blank" rel="noopener" aria-label="Diana Inkpen, University of Ottawa faculty profile (opens in a new tab)">University of Ottawa faculty profile</a></small>
      </p>
    </div>
  </li>
  <li>
    <time class="entry-meta" datetime="2007">2007</time>
    <div>
      <h3>M.Sc. in Computer Science</h3>
      <p class="entry-meta">University of Ottawa</p>
      <p><strong>Advisor</strong> Dr. Wail Gueaieb<br>
        <small><a href="https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory/wail-gueaieb" target="_blank" rel="noopener" aria-label="Wail Gueaieb, University of Ottawa faculty profile (opens in a new tab)">University of Ottawa faculty profile</a></small>
      </p>
    </div>
  </li>
</ul>

### Research Mentorship

<ul class="entry-list dated-list">
  <li>
    <span class="entry-meta">2011–2013</span>
    <div>
      <h3>Institute for Intelligent Systems</h3>
      <p class="entry-meta">University of Memphis</p>
      <p><strong>Research advisor</strong> Dr. Arthur C. Graesser<br>
        <small><a href="https://www.memphis.edu/psychology/people/faculty/graesser.php" target="_blank" rel="noopener" aria-label="Arthur C. Graesser, University of Memphis faculty profile (opens in a new tab)">University of Memphis faculty profile</a></small>
      </p>
    </div>
  </li>
</ul>

</div>

<div class="academic-section" markdown="1">

## Research Interests

{{ site.research_interests | join: ' · ' }}. [Research areas]({{ '/research/' | relative_url }}).

<span id="academic-leadership-and-service"></span>

</div>

<div class="academic-section" markdown="1">

## Academic Leadership

- Program Director, M.S. in Computer Science and M.S. in Artificial Intelligence & Data Science, St. John’s University (2025–present).
- Former Program Director, B.S. in Information Technology, St. John’s University (2024–2025).
- [Academic Leadership]({{ '/academic-leadership/' | relative_url }})

</div>

<div class="academic-section" markdown="1">

## Publications

[Recent publications and complete bibliography]({{ '/publications/' | relative_url }})

</div>

<div class="academic-section" markdown="1">

## Grants & Awards
{: #grants--awards}

{% for item in site.data.funding limit: 5 -%}
- **{{ item.award_title | default: item.title }}** <span class="entry-meta">· {{ item.sponsor }}{% if item.cv_date %} · {{ item.cv_date }}{% endif %}{% if item.amount %} · {{ item.amount }}{% endif %}</span>
{% endfor %}

[View All Grants & Awards]({{ '/grants-awards/' | relative_url }})

</div>

<div class="academic-section" markdown="1">

## Professional Service

{% assign conferences = site.data.service | where: 'category', 'Conferences' | first %}
{% assign aimlsystems = conferences.entries | where: 'id', 'aimlsystems-2026' | first %}
- **[{{ aimlsystems.role }}]({{ aimlsystems.url }})** <span class="entry-meta">· {{ aimlsystems.period }}</span>
- **Applied Natural Language Processing session chair** <span class="entry-meta">· FLAIRS-39 · May 2026</span>
- **Faculty Development Committee member** <span class="entry-meta">· St. John’s Teaching Café · December 2024</span>
- **Program co-chair and Applied Natural Language Processing track organizer** <span class="entry-meta">· FLAIRS-35 · 2022</span>

[Professional Service]({{ '/service/' | relative_url }}) · [Invited Talks & Workshops]({{ '/service/' | relative_url }}#talks-and-workshops)

</div>

<div class="academic-section" markdown="1">

## Teaching & Mentoring

- **Graduate thesis supervision** <span class="entry-meta">· St. John’s University · Programming tutor evaluation and multi-agent conversational analytics</span>
- **AI tutoring demonstration** <span class="entry-meta">· St. John’s Teaching Café · April 2025</span>
- **Workshop on AI tools for course slides** <span class="entry-meta">· St. John’s Teaching Café · December 2024</span>
- **Machine Learning (graduate)** <span class="entry-meta">· St. John’s University · Spring 2020</span>
- **Advanced Data Structures and Algorithms (undergraduate)** <span class="entry-meta">· St. John’s University · Spring 2020</span>

[Teaching]({{ '/teaching/' | relative_url }}) · [People & Research Mentoring]({{ '/people/' | relative_url }}) · [AI Tutors & ITS]({{ '/research/ai-tutors/' | relative_url }})

</div>

{% include related-pages.html %}
