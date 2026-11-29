---
title: Home
permalink: /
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
