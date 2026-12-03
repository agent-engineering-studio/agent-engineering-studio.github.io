---
title: "Rain in the dark: the new interface of dpc-radar"
description: "Lab notes. Why the rain map of dpc-radar turned dark, what changed on the page and how we designed it: first on a canvas, then in the code, with the help of Claude."
pubDate: 2026-12-02
author: "Giuseppe Zileni"
lang: "en"
tags: ["lab-notes", "dpc-radar", "ui", "design", "open-data", "claude"]
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: false
---

On a rain map, one thing only should catch the eye: the rain.

The first demo of [dpc-radar](https://agentengineering.it/dpc-radar/) did not work that way. It was a light page, built with Bootstrap Italia, the design kit of the Italian public administration: a blue header, a full-colour OpenStreetMap background, the layer buttons above the map and a white legend at the bottom. It worked, but the rain had to make its way through roads, town names, green fields and the blue of the sea. A yellow storm over a pale yellow field is hard to see.

These are the lab notes of how we made it again.

## What changed

The page is now dark, and the map fills the window.

![The new interface of dpc-radar: the dark map filling the page, the layers on top, the legend on the left, the bar of frames at the bottom and the card of Gioia del Colle on the right](/images/blog/dpc-radar-nuova-interfaccia.jpg)

*The new page with sample values: in this capture the OpenStreetMap background is not loaded, and the patch of rain is made up. On the real page, under the rain, there are roads and towns in dark grey.*

**The background goes dark.** The OpenStreetMap tiles are the same as before, but the page inverts them and takes almost all of their colour away. Roads and borders stay, in grey. The colours of the rain, from the blue of a drizzle to the red of a downpour, are the only bright things left. A municipality that puts the page on its site with its own tiles sees them as they are: the page darkens only the OpenStreetMap ones.

**The controls float over the map.** At the top, the six layers: the rain of now and of the last 1, 3, 6, 12 and 24 hours. Beside them, four switches: rain, alert zones, storms, radars. Each carries its own number, such as «3 on alert», so you know what is going on before you even look at the map.

**The legend stands up.** It used to be a horizontal strip of colours. Now it is a column on the left, the millimetres rising as the intensity rises. At its foot there is always the hatched square with the sentence we care about most: «not measured, which is not dry».

**The film becomes a bar.** At the bottom, the Play button runs the last thirteen radar frames. Above the slider, thirteen ticks: one per frame, taller when the frame has arrived, dashed when the Department did not publish it. Beside it, the source («radar only» or «Merging», the radar corrected with the rain gauges) and the Live button to go back to the newest.

*Update of 3 December: Play no longer looks back. It shows the next 24 hours, from the radar to the weather model ICON-2I. The update on IRENE and ICON-2I in the Open Data column tells the story.*

**The card of a place has an order.** On the right is what dpc-radar knows about the point that was clicked. At the top, large, how hard it rains now, coloured like the map. Below, the millimetres of the last 1, 3, 6, 12 and 24 hours: when one of these sums is rare for that place, coming back once in two years or more, its box turns orange and the sentence below says so, for example «67 mm in 6 h comes back here once in about 25 years». Then the next two hours, the official alert of the bulletin, and a ring that fills up as far as the radar sees that place well.

**On a phone, one thing under the other.** The map takes two thirds of the screen, the legend hides, the film fits on one line. The card goes under the map.

![The new interface on a phone: the map with the layers on top and the bar of frames at the bottom](/images/blog/dpc-radar-nuova-interfaccia-telefono.jpg)

*The same page as wide as a phone, with sample values.*

## What we took away

Bootstrap Italia is gone. It was the hardest choice, because that kit says «this is a public service» at a glance, and the demo is made to sit on the site of a municipality.

We weighed the two. The kit is made for pages of text, forms and menus: a full-window map with panels over it fought it in every line of style. And it was not the kit that made the page trustworthy, but what the page says: where the data comes from, that it is not an alert, that «not measured» is not zero. Those sentences all stayed, in Italian and in English.

In place of the kit's fonts there are Inter for the words and Space Grotesk for the numbers, with digits all of the same width, so a column of millimetres stays aligned. They are served by the page itself, no CDN: the only call the browser makes to someone else is still the one for the map tiles. Removing the kit also removed 31 packages from the dependencies.

## How we designed it

The work came in two steps, both with Claude, the assistant by Anthropic.

**First the design.** On a design canvas, Claude read the code of the demo, the words of the page and the types of the API's answers, and proposed two screens: one for a computer and one for a phone. Not generated pictures, but real HTML pages, with real buttons and the words of the demo, a rough Italy and sample numbers. Before drawing it asked two things: whether to use an existing design system or a new look, and whether to stay close to the identity of the public administration or to go towards a modern, dark weather app. We chose the second road.

**Then the code.** Once the design was approved, Claude Code rewrote the page inside the repository: the style from scratch, the layout of the main component, a few touches to the card and to the colours of the map. The logic stayed what it was: how the page asks for the data every two minutes, how it downloads the frames of the film, how it drops the answer to an older click. The change touches 12 files, and the documentation that spoke of Bootstrap Italia (the README, the page on reuse in the public administration, the `publiccode.yml`) was corrected in the same commit.

The assistant did not check its own work alone. The types were checked and the page was built; then we opened it in a browser with made-up answers from the API, at the size of a computer and of a phone, and looked at it. Two things were wrong, and were fixed: the sections of the card were stuck to each other, and on a phone the film wrapped over three lines.

## The limits, said plainly

**The captures in this article have made-up numbers.** The environment we worked in could reach neither the Civil Protection Department nor OpenStreetMap. The page was tried with invented answers, shaped like the real ones. Pictures with real rain will come in the README of the project.

**A dark page is not for everyone.** By day, in the sun, on a phone, light reads better. For now the page is dark only; a light theme is the next thing to do, if the people who use it need it.

**Accessibility is not verified yet.** Real buttons, labels for screen readers, text that passes the minimum contrast: we took care of them, but the WCAG 2.1 AA check, the level asked of public sites, is still to be done, and it is on the list of the reuse page.

**The assistant does not write the numbers.** That holds for the page as for the library: every number on screen is computed from the radar maps by open code. Claude designed and wrote the interface; the millimetres belong to the radar.

The code is in the [`demo`](https://github.com/agent-engineering-studio/dpc-radar/tree/main/demo) folder of the repository. Try it on your machine with `docker compose up`, and open http://localhost:3000.
