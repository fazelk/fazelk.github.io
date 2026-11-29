---
title: Publications
permalink: /publications/
seo_schema: publications
description: Search Fazel Keshtkar’s academic publications on natural language processing, machine learning, affective computing, and intelligent tutoring systems.
academic_page: true
intro: Recent publications and the complete bibliography, with author lists, venues, and source links.
related:
  - {title: AI Tutors & Intelligent Tutoring Systems, url: /research/ai-tutors/}
  - {title: Research areas, url: /research/}
  - {title: Research projects, url: /projects/}
---

{% assign years = site.data.publications | group_by: 'year' | sort: 'name' | reverse %}
{% assign types = site.data.publications | map: 'category' | uniq | sort %}
{% assign abstracts = site.data.publications | where: 'status', 'Conference abstract' %}
{% assign posters = site.data.publications | where: 'status', 'Poster abstract' %}
<div id="publication-browser">
  <form class="publication-filters" role="search" aria-label="Filter bibliography" hidden>
    <label class="publication-search">Search publications
      <input name="query" type="search" placeholder="Title, author, or keyword">
    </label>
    <label class="publication-category">Research category
      <select name="research">
        <option value="">All research categories</option>
        {% for topic in site.data.publication_topics.categories %}
          <option value="{{ topic.id | escape }}">{{ topic.label | escape }}</option>
        {% endfor %}
      </select>
    </label>
    <label>Year
      <select name="year">
        <option value="">All years</option>
        {% for year in years %}<option value="{{ year.name }}">{{ year.name }}</option>{% endfor %}
      </select>
    </label>
    <label>Publication type
      <select name="type">
        <option value="">All types</option>
        {% for type in types %}<option value="{{ type | escape }}">{{ type | escape }}</option>{% endfor %}
        {% if abstracts.size > 0 or posters.size > 0 %}<option value="Posters &amp; Abstracts">Posters &amp; Abstracts</option>{% endif %}
      </select>
    </label>
    <label>Group by
      <select name="grouping">
        <option value="year">Year</option>
        <option value="research">Research Category</option>
        <option value="type">Publication Type</option>
      </select>
    </label>
    <button type="reset">Clear filters</button>
  </form>
  {% include recent-publications.html %}
  <section class="academic-section" aria-labelledby="bibliography">
  <h2 id="bibliography">All Publications</h2>
  <span id="all-publications"></span>
  <p class="entry-meta" role="status" data-publication-status></p>
  <div data-publication-results>
  {% for year in years %}
    <section data-year="{{ year.name }}" aria-labelledby="publication-year-{{ year.name }}">
      <h3 class="bibliography-year" id="publication-year-{{ year.name }}">{{ year.name }}</h3>
      <ul class="bibliography-list">
      {% for paper in year.items %}
        {% include publication-citation.html paper=paper filterable=true %}
      {% endfor %}
      </ul>
    </section>
  {% endfor %}
  </div>
  </section>
</div>

<script src="{{ '/assets/publication-filters.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>

<span id="publication-indexes-and-citation-metrics"></span>

<div class="academic-section" markdown="1">

## Academic Profiles

{% include academic-profiles.html %}

[Earlier publication listings](https://sites.google.com/view/fazel/publications)

</div>

{% include related-pages.html %}
