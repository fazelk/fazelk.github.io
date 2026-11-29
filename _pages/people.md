---
title: People
permalink: /people/
academic_page: true
editorial_sections: true
intro: Research leadership, student mentoring, alumni, and faculty collaborators.
people:
  - heading: Research Group Leadership
    anchor: research-leadership
    members:
      - name: Dr. Fazel Keshtkar, Ph.D.
        photo: /assets/images/fazel-keshtkar.jpeg
        role: Professor of Computer Science and AI Faculty Fellow, St. John’s University
        detail: Leads the Natural Language Processing Group.
        contribution: Studies how Codify can adapt programming guidance and feedback to individual learners.
        links:
          - {title: Academic biography, url: '/biography-contact/#about'}
          - {title: Codify research project, url: '/projects/codify/'}
  - heading: Current Graduate Students
    note: The original People page lists these students as current, in the order shown. Current enrollment and thesis completion are pending confirmation. Project details for Even Cortez are also pending confirmation.
    profile_list_id: masters-thesis-students
    members:
      - name: Vincent Dimitri Onguene Fouda
        role: M.S. in Artificial Intelligence and Data Science
        detail: 'Same Error, Different Learner: Evaluating Pedagogical Calibration in LLM Programming Tutors'
        links:
          - {title: AI Tutors & ITS research, url: '/research/ai-tutors/'}
      - name: Besjana Kukaj
        role: Graduate research, Computer Science
        detail: 'Conversational Data Analytics Assistant: Design and Evaluation of a Multi-Agent LLM-Based System'
        links:
          - {title: Conversational Data Analytics Assistant, url: '/projects/#conversational-data-analytics-assistant'}
      - {name: Even Cortez, role: M.S. in Artificial Intelligence and Data Science}
  - heading: Current Undergraduate Research Students
    note: The original People page listed these students as current. Enrollment and active research status are pending confirmation.
    members:
      - name: Janece
        role: Undergraduate, Computer Science
        note: The archive gives a first name only. Full name and project details are pending confirmation.
      - name: Giovanna Guerriero
        role: Undergraduate, Communication
        detail: Automated Résumé Screening and Employment Barriers for Low-Income Job Seekers
  - heading: Former Students & Alumni
    anchor: former-students-and-alumni
    members:
      - {name: Iram Wajahat, role: M.S. in Biomedical Science, detail: Machine learning for early disease prediction.}
      - name: Sebastian Torres
        role: Graduate research in Data Science
        detail: DevOps and generative AI for programming tutors.
        contribution: Co-authored the 2026 FLAIRS paper on Codify’s Socratic programming tutor.
        links:
          - {title: Codify research project, url: '/projects/codify/'}
      - name: Allan Ilyasov
        role: Graduate research in Data Science
        detail: DevOps and generative AI for programming tutors.
        contribution: Co-authored the 2026 FLAIRS paper on Codify’s Socratic programming tutor.
        links:
          - {title: LinkedIn, url: 'https://www.linkedin.com/in/allanily/'}
          - {title: Codify research project, url: '/projects/codify/'}
      - name: Giulio Bardelli
        role: Graduate research in Data Science
        detail: DevOps and generative AI for programming tutors.
        contribution: Co-authored the 2026 FLAIRS paper on Codify’s Socratic programming tutor.
        links:
          - {title: Codify research project, url: '/projects/codify/'}
      - {name: Sebastian Chalarca, role: M.S. in Computer Science, detail: Adapting large language models for intelligent programming tutors.}
      - {name: Avinash Bisram, role: Computer Science, detail: Semantically project at St. John’s University. Co-supervised with Syed Ahmad Chan Bukhari.}
      - name: Faizan Ahmed
        role: Computer Science
        links:
          - {title: LinkedIn, url: 'https://www.linkedin.com/in/faizan-ahmed-7ab0/'}
      - {name: Shiromani Neerudu, role: M.S. in Data Science}
      - name: Neelesh Rastogi
        role: Undergraduate research contributor
        detail: Public-health signals in social media and robot dialogue in healthcare.
        links:
          - {title: LinkedIn, url: 'https://www.linkedin.com/in/neeleshrastogi/'}
          - {title: Public-health research, url: '/projects/#public-health-signals-in-social-media'}
          - {title: Robot dialogue research, url: '/projects/#robot-dialogue-in-healthcare'}
      - name: Sayef Iqbal
        detail: Research on aggression and trolling in social media text.
        links:
          - {title: LinkedIn, url: 'https://www.linkedin.com/in/sayef-iqbal/'}
      - name: Vincent L. Monteleone
        links:
          - {title: LinkedIn, url: 'https://www.linkedin.com/in/vince-monte/'}
      - {name: Ledong Shi, detail: Research on semantics and collocations in food reviews.}
  - heading: Research Assistants
    note: Research assistant appointments are pending confirmation.
  - heading: Research Collaborators
    members:
      - name: Syed Ahmad Chan Bukhari
        role: Faculty collaborator, St. John’s University
        detail: Biomedical informatics and co-supervision on the Semantically project.
        contribution: Co-authored research on identifying clinician burnout indicators in clinical narratives.
        links:
          - {title: University profile, url: 'https://www.stjohns.edu/academics/faculty/syed-ahmad-chan-bukhari'}
          - {title: Clinician burnout research, url: '/projects/#clinician-burnout-surveillance'}
      - name: Christoforos Christoforou
        role: Faculty collaborator, St. John’s University
        detail: Human–robot interaction research comparing users’ perceptions of Alexa and Pepper.
        links:
          - {title: University faculty listing, url: 'https://www.stjohns.edu/academics/programs/artificial-intelligence-and-data-science-master-science-ms'}
          - {title: University profile, url: 'https://www.stjohns.edu/academics/faculty/christoforos-christoforou'}
related:
  - {title: NLP Group & Research, url: /nlp-group-research/}
  - {title: Research Projects, url: /projects/}
  - {title: Original People archive, url: 'https://sites.google.com/view/fazel/people'}
---

{% for group in page.people %}
<div class="people-group" markdown="1">

## {{ group.heading }}
{% if group.anchor %}{: #{{ group.anchor }}}{% endif %}

{% if group.note %}{{ group.note }}{% endif %}

{% if group.members %}
<ul class="people-profiles"{% if group.profile_list_id %} id="{{ group.profile_list_id | escape }}"{% endif %}>
{% for person in group.members %}
  {% include person-row.html person=person %}
{% endfor %}
</ul>
{% endif %}

</div>

{% endfor %}
<div class="academic-section" markdown="1">

## Prospective Students & Researchers
{: #students-and-mentoring}

{% include students-and-mentoring.html %}

</div>

{% include related-pages.html %}
