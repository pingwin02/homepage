---
layout: base.njk
lang: "en"
title: "Pingwiniasty"
---

<h4 class="mt-3">{{ i18n.en.about }}</h4>

<p>{{ i18n.en.aboutText }}</p>

<h4 class="mt-3">{{ i18n.en.usefulLinks }}</h4>

<ul class="list-group mt-3">
  {% resourceLink "https://github.com/pingwin02" "Github" "/gh.svg"%}
  {% resourceLink "https://youtube.com/@pingwiniasty" "YouTube" "/yt.png"%}
  {% resourceLink "https://blog.pingwiniasty.pl" "Blog" "/favicon-32x32.png"%}
  {% resourceLink "https://git.pingwiniasty.pl" "Git" %}
  {% resourceLink "https://overleaf.pingwiniasty.pl" "Overleaf" "/overleaf.svg"%}
  {% resourceLink "https://files.pingwiniasty.pl" "Files" "/files.png"%}
</ul>

<h4 class="mt-3">{{ i18n.en.projects }}</h4>

<ul class="list-group mt-3">
  {% resourceLink "https://kosmicznezdjecia.ct8.pl" "Cosmic Photos" "static/images/favicon.ico"%}
  {% resourceLink "https://literalniesolver.ct8.pl" "Literalnie Solver"%}
</ul>

<h4 class="mt-3">{{ i18n.en.games }}</h4>

<ul class="list-group mt-3">
  {% resourceLink "/assets/game/FoxRush_v1.2.zip" "Fox Rush v1.2" "/FoxRush.png"%}
</ul>

<h4 class="mt-3">{{ i18n.en.old }}</h4>

<ul class="list-group mt-3">
  {% resourceLink "/assets/mat" "Mathematics – Queen of Sciences"%}
  {% resourceLink "/assets/pk" "Polish Landscapes"%}
  {% resourceLink "/assets/us" "Solar System"%}
  {% resourceLink "/assets/lol" "LOL" "barka.png"%}
</ul>

<a id="hiddenLink" target="_blank" href="https://www.youtube.com/watch?v=Bd2eBm9Lou0" style="display: none; position: fixed; bottom: 10px; right: 10px; background: #333; color: #fff; padding: 5px 10px; border-radius: 50%; text-decoration: none;">?</a>
