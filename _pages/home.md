---
title: Home
permalink: /
seo_schema: profile
profile_education:
  - {title: Ph.D. in Computer Science, institution: University of Ottawa, year: 2011}
  - {title: M.Sc. in Computer Science, institution: University of Ottawa, year: 2007}
---

<section class="home-highlights home-frame" aria-labelledby="news">
  <h2 id="news">Recent Highlights</h2>
  <ul>
  {% for item in site.data.news %}
    {% if item.highlight %}
    <li><span class="home-academic-date home-highlight-date">{{ item.date | escape }}</span>
      <a href="{{ item.url | escape }}">{{ item.highlight | escape }}</a></li>
    {% endif %}
  {% endfor %}
  </ul>
  <p><a href="{{ '/news/' | relative_url }}">View all news</a></p>
</section>

<section class="home-frame" aria-labelledby="students-and-mentoring">
  <h2 id="students-and-mentoring">Prospective Students &amp; Researchers</h2>
  {% include students-and-mentoring.html %}
  <p>
    <a href="{{ '/research/' | relative_url }}">Research Areas</a> ·
    <a href="{{ '/projects/' | relative_url }}">Research Projects</a> ·
    <a href="{{ '/people/' | relative_url }}">People</a>
  </p>
</section>
