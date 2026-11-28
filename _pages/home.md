---
title: Home
permalink: /
---

## About
{: #about}

I am a Professor in the Division of Computer Science, Mathematics, and Science at St. John’s University. I earned my M.Sc. and Ph.D. in computer science at the University of Ottawa and worked with Art Graesser on intelligent tutoring systems at the University of Memphis. Before joining St. John’s, I taught computer science at Southeast Missouri State University. I also hold an adjunct appointment in the University of Ottawa’s School of Electrical Engineering and Computer Science. [Academic appointments and education]({{ '/cv/' | relative_url }})

My research lies at the intersection of artificial intelligence, natural language processing, machine learning, and human-centered computing. My research has focused on sentiment analysis, emotion recognition, personality trait modeling, and computational analysis of human behavior. My current work extends these foundations to generative AI, large language models, intelligent tutoring systems, personalized AI agents, and affective computing, with an emphasis on developing adaptive, responsible, and human-centered AI systems.

## Research Areas
{: #research-areas}

[Explore the five areas of my research]({{ '/research/' | relative_url }}).

{% include recent-publications.html %}

## Academic Leadership
{: #academic-leadership}

I direct the [M.S. in Artificial Intelligence and Data Science](https://www.stjohns.edu/academics/programs/artificial-intelligence-and-data-science-master-science-ms) and the [M.S. in Computer Science](https://www.stjohns.edu/academics/programs/computer-science-master-science) at St. John’s University. I previously directed the university’s Information Technology program.

The graduate Data Science program earned ABET accreditation in 2025. St. John’s also announced its participation in the AI Alliance and the AAC&U Institute on AI, Pedagogy, and the Curriculum during my Information Technology directorship. [Accreditation announcement](https://www.stjohns.edu/news-media/news/2025-09-25/st-johns-graduate-programs-cyber-security-and-data-science-earn-prestigious-accreditation) · [University AI initiatives](https://www.stjohns.edu/news-media/news/2024-10-02/st-johns-university-joins-ai-organizations)

## Grants & Awards
{: #grants-and-awards}

{% for award in site.data.funding %}- **[{{ award.title }}]({{ award.url }})** — {{ award.sponsor }}{% if award.period %}, {{ award.period }}{% endif %}. {{ award.detail }}
{% endfor %}

## Students & Mentoring
{: #students-and-mentoring}

Prospective students, postdoctoral researchers, and visiting scholars are welcome to [email me](mailto:keshtkaf@stjohns.edu). Please include your CV, a brief description of your research interests and programming experience, and the project or area you would like to pursue. Funding is competitive and depends on availability.

### Research supervision and mentorship

The [public People page](https://sites.google.com/view/fazel/people) lists graduate thesis work by Vincent Dimitri Onguene Fouda on pedagogical calibration in programming tutors and by Besjana Kukaj on conversational data analytics with multi-agent language models. It also records undergraduate mentoring on automated résumé screening and employment barriers with Giovanna Guerriero.

Earlier work includes mentoring Allan Ilyasov, Giulio Bardelli, and Sebastian Torres on Codify, Sebastian Chalarca on language models for coding tutors, and Iram Wajahat on machine learning in biomedicine. I co-supervised Avinash Bisram with Syed Ahmad Chan Bukhari on the Semantically project. [Codify paper](https://doi.org/10.32473/flairs.39.1.141554) · [People and alumni archive](https://sites.google.com/view/fazel/people)

## Professional Service
{: #professional-service}

{% for group in site.data.service %}
### {{ group.category }}

{% for entry in group.entries %}- **[{{ entry.role }}]({{ entry.url }})** — {{ entry.detail }}
{% endfor %}
{% endfor %}

### Talks and workshops

- **April 2025** — AI Tutor demonstration at the St. John’s Teaching Café.
- **December 2024** — Co-presented a Teaching Café workshop on using AI to prepare course slides.
- **December 2021** — [Speech Act Classification in Intelligent Tutoring Systems](https://www.uwindsor.ca/science/computerscience/100765/school-computer-science-colloquium-presentation-dr-fazel-keshtkarspeech-act-classification), University of Windsor computer science colloquium.
- **July 2019** — VOICE Summit speaker, New Jersey, as recorded in the [legacy service archive](https://sites.google.com/view/fazel/service).

## News
{: #news}

{% for item in site.data.news %}- **{{ item.date }}** — {{ item.text }} [{{ item.source }}]({{ item.url }})
{% endfor %}

[Earlier news archive](https://sites.google.com/view/fazel/previous_news)

## Contact
{: #contact}

[keshtkaf@stjohns.edu](mailto:keshtkaf@stjohns.edu)

St. John’s University · 8000 Utopia Parkway · Queens, NY 11439

[University faculty profile](https://www.stjohns.edu/academics/faculty/fazel-keshtkar)
