---
title: Resources
permalink: /resources/
academic_page: true
intro: Datasets, software, reading, and learning materials for AI, NLP, and machine learning.
resource_groups:
  - heading: Datasets & Corpora
    links:
      - {title: UCI Machine Learning Repository, url: 'https://archive.ics.uci.edu/', description: Datasets for machine learning.}
      - {title: Princeton WordNet, url: 'https://wordnet.princeton.edu/', description: A lexical database of English organized by word meanings.}
      - {title: Google Dataset Search, url: 'https://datasetsearch.research.google.com/', description: Search for publicly described datasets.}
  - heading: Software & Tools
    links:
      - {title: spaCy course, url: 'https://course.spacy.io/en/', description: Practical NLP with spaCy.}
      - {title: PyTorch tutorials, url: 'https://pytorch.org/tutorials/', description: Framework tutorials and examples.}
  - heading: AI & NLP Resources
    links:
      - {title: Speech and Language Processing, url: 'https://web.stanford.edu/~jurafsky/slp3/', description: A text on language technologies.}
      - {title: Introduction to Information Retrieval, url: 'https://www.cis.uni-muenchen.de/publikationen/introduction-to-information-retrieval.html', description: A textbook on search and retrieval.}
  - heading: Educational Resources
    links:
      - {title: Machine Learning Glossary, url: 'https://developers.google.com/machine-learning/glossary', description: Definitions and examples for machine learning concepts.}
      - {title: An Introduction to Statistical Learning, url: 'https://www.statlearning.com/', description: Reading and exercises for statistical learning.}
      - {title: Probabilistic Machine Learning, url: 'https://probml.github.io/pml-book/book1.html', description: A probabilistic approach to machine learning.}
      - {title: Dive into Deep Learning, url: 'https://d2l.ai/', description: Interactive deep learning textbook.}
  - heading: Research References
    links:
      - {title: ACL Anthology, url: 'https://aclanthology.org/', description: Publications in computational linguistics and NLP.}
related:
  - {title: NLP Group & Research, url: /nlp-group-research/}
  - {title: Teaching, url: /teaching/}
  - {title: Complete legacy resource directory, url: 'https://sites.google.com/view/fazel/resources'}
---

{% for group in page.resource_groups %}
<div class="academic-section" markdown="1">

## {{ group.heading }}

<ul class="entry-list">
{% for resource in group.links %}
  {% include resource-row.html resource=resource %}
{% endfor %}
</ul>

</div>

{% endfor %}

The original resource directory includes additional historical links.

{% include related-pages.html %}
