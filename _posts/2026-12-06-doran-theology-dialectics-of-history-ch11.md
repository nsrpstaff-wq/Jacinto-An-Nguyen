---
title: "Theology and Dialectics of History - Chapter 11"
subtitle: "Robert Doran on cosmopolis and the dialectic of community"
category: doran
summary: >-
  A presentation, with video and slides, on chapter 11 of Robert Doran’s Theology and the
  Dialectics of History: cosmopolis, the tension between belonging and practical
  intelligence, the longer cycle of decline, and theology’s mission in society.
book:
  title: "Theology and the Dialectics of History"
  author: "Robert M. Doran, S.J."
  details: "University of Toronto Press, 1990 · Chapter 11"
tags: [Robert Doran, Bernard Lonergan, cosmopolis, dialectic of community, video]
video_id: hwlMX4nHs1w
video_url: https://www.youtube.com/watch?v=hwlMX4nHs1w
deck_pdf: /assets/slides/doran-tdh-ch11.pdf
deck_dir: /assets/slides/doran-tdh-ch11
slides:
  - "Cosmopolis and the Dialectic of Community"
  - "The question: what is theology for in the world?"
  - "The human person: life as a work of art"
  - "The structure of society: five elements"
  - "A critique of Marx: belonging comes before class"
  - "The heart of the chapter: the dialectic of community"
  - "What breaks the balance: bias and the longer cycle of decline"
  - "The remedy: reorienting the human sciences"
  - "Two responses to a wicked world: Machiavelli or the Suffering Servant?"
  - "Conclusion: theology’s mission today"
---

What is theology for in the world? In chapter 11 of *Theology and the Dialectics of History*, Robert Doran answers that theology serves the church and also belongs to the church’s mission in society. It is an intellectual ministry that helps a sick culture recover its health. Doran borrows Lonergan’s name for this work: *cosmopolis*.

**The dialectic of community** is the heart of the chapter. A healthy society holds two things in creative tension: intersubjectivity, the natural bonds of family, people and custom, and practical intelligence, which shapes technology, the economy and politics. Culture is the higher synthesis that holds both together.

**Bias breaks this balance.** Group bias brings a shorter cycle of decline, which tends to correct itself. General bias, which dismisses theory, the long view and ultimate questions, brings a longer and far more dangerous one. The remedy is to reorient the human sciences, with theology’s help, and to renew culture from the university to everyday common sense, under the law of the cross.

## Watch the presentation

<div class="video-frame">
  <iframe src="https://www.youtube-nocookie.com/embed/{{ page.video_id }}" title="Theology and Dialectic of Community, chapter 11 (video)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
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
