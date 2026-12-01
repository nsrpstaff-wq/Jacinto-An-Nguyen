---
title: "The Rule of St. Benedict: How Common Life Forms the Monk in Love of Christ"
subtitle: "Prologue, chapters 1–7 and 21–73, read alongside Gregory’s Life of Benedict"
category: reviews
summary: >-
  A presentation, with video, on the Rule of Saint Benedict: how listening, humility,
  and the daily practices of common life form the monk in the love of Christ, with
  stories from Gregory the Great’s Life of Benedict (Dialogues II).
book:
  title: "The Rule of Saint Benedict"
  author: "Saint Benedict of Nursia"
  details: "Prologue, chapters 1–7 and 21–73 · with Gregory the Great, Dialogues, Book II"
tags: [Rule of Saint Benedict, monasticism, humility, obedience, Gregory the Great]
video_id: 7qHTmOtoMZU
video_url: https://www.youtube.com/watch?v=7qHTmOtoMZU
deck_pdf: /assets/slides/rule-of-st-benedict.pdf
deck_dir: /assets/slides/rule-of-st-benedict
slides:
  - "The Rule of St. Benedict: “How common life forms the monk in love of Christ”"
  - "A school where a life is transformed: listen, descend, practice, love"
  - "The invitation: listen with the heart (Prologue)"
  - "The daily practice of discipleship: good works, obedience, speech"
  - "The twelve steps of humility"
  - "Authority and counsel"
  - "Correction and restoration"
  - "Common goods and individual needs"
  - "Prayer and the rhythm of the day"
  - "Labor, reading, and Lent"
  - "Hospitality at the monastery gate"
  - "Discernment, profession, and membership"
  - "Mutual obedience and its limits"
  - "Good zeal and the goal of the Rule: “Prefer nothing whatever to Christ”"
---

Benedict’s Rule is a school where a life is transformed. It organizes daily existence so that grace can reshape desire, conduct, and community, because a life is formed by repeated acts, not by intention alone.

In this presentation I follow the Rule along four movements:

- **Listen** (Prologue): receive the Word with “the ear of your heart”
- **Descend** (chapter 7): learn humility through its twelve steps
- **Practice** (chapters 21–71): live the Rule in authority and counsel, correction, common goods, prayer, labor and reading, hospitality, and mutual obedience
- **Love** (chapters 72–73): good zeal, and preferring nothing whatever to Christ

Throughout, stories from Gregory the Great’s *Life of Benedict* (*Dialogues*, Book II) show how the Rule’s teaching takes flesh in the life of a community.

## Watch the presentation

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/{{ page.video_id }}" title="The Rule of St. Benedict (video)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<p class="downloads">
  <a class="button" href="{{ page.video_url }}">Watch on YouTube</a>
  <a class="button button-ghost" href="{{ page.deck_pdf | relative_url }}">Download the slides (PDF)</a>
</p>

## The slides ({{ page.slides.size }})

<div class="slides">
{% for t in page.slides %}{% assign n = forloop.index | prepend: '0' | slice: -2, 2 %}
  <figure>
    <img src="{{ page.deck_dir | append: '/slide-' | append: n | append: '.jpg' | relative_url }}" alt="Slide {{ forloop.index }}: {{ t }}" loading="lazy" width="1280" height="720">
    <figcaption>{{ forloop.index }}. {{ t }}</figcaption>
  </figure>
{% endfor %}
</div>
