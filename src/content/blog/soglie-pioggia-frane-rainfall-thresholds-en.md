---
title: "Is this rain enough to trigger landslides? Rainfall thresholds, explained with real landslides"
shortTitle: "Is this rain enough to trigger landslides?"
description: "Third episode of the Open Data series. How much rain does it take for a slope to give way? Past landslides give an answer, the rainfall threshold. With the calibration bench, an open and free page, a town looks at the landslides of its area, sees how much rain fell before them and understands how far to trust the threshold."
pubDate: 2026-12-17
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "landslides", "rainfall", "e-italica", "public-administration"]
series: "opendata"
lang: "en"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: false
datasets:
  - name: "e-ITALICA, catalogue of rainfall-induced landslides"
    publisher: "CNR IRPI"
    url: "https://doi.org/10.5281/zenodo.14204473"
    license: "CC BY 4.0"
  - name: "IdroGEO: IFFI landslide inventory and events"
    publisher: "ISPRA"
    url: "https://idrogeo.isprambiente.it/app/page/open-data"
    license: "CC BY-SA 4.0"
  - name: "National weather radar"
    publisher: "Civil Protection Department"
    url: "https://radar.protezionecivile.gov.it/"
    license: "CC BY-SA 4.0"
---

Between 9 and 10 October 2026, at Melito di Porto Salvo in Calabria, 166 millimetres of rain fell in 35 hours. Landslides came down around Reggio.

In the first episode of this series we saw how rain is measured. In the second, where Italy's landslides are. One question joins the two: **how much rain does it take to make a slope give way?**

There is no exact answer. But past landslides tell us how much rain they started with. That is where the **rainfall threshold** comes from: a number that says whether today's rain looks like the rain that triggered landslides before.

To see it at work we built the **calibration bench**: an open and free page, made for a town or a region.

<video controls muted playsinline preload="metadata" poster="/images/blog/banco-taratura-demo-poster.jpg">
  <source src="/videos/banco-taratura-demo.mp4" type="video/mp4">
</video>

*The demo of the calibration bench: the landslide map, the card of a landslide in Genoa, the card of Calabria, the technical mode and the page that explains the method. The bench is in Italian.*

## The data in brief

This episode stands on two **open datasets**: public data anyone can download and reuse, for free, crediting who produced it.

**e-ITALICA, from the CNR.** To know how much rain it takes, you have to count past landslides and the rain before them. In Italy researchers of the Research Institute for Geo-Hydrological Protection of the CNR (CNR IRPI) did it, in a catalogue called [**e-ITALICA**](https://doi.org/10.5281/zenodo.14204473). It holds about 6,000 landslides, from 1996 to 2021. For each one it says how many hours it rained and how many millimetres fell, measured at the nearest rain gauge. A rain gauge is the instrument on the ground that collects the rain. The catalogue is published on Zenodo, the open archive for research data, under CC BY 4.0: you download it with no account.

**IdroGEO, from ISPRA.** The Italian Institute for Environmental Protection and Research publishes on its [IdroGEO](https://idrogeo.isprambiente.it/app/page/open-data) portal the inventory of Italian landslides, IFFI, and the archive of landslide events, under CC BY-SA 4.0. The bench uses the landslides with an exact date, from 2018 to 2025. We told their story in the [second episode](/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo).

To these it adds the rain seen by the [Civil Protection radar](https://radar.protezionecivile.gov.it/) in the two days before each landslide, open data too, told in the [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar).

The program that puts them together, **rainfall-thresholds**, is open too: anyone can read it, use it and improve it.

## What it really measures

The idea is simple. A short rain, to trigger a landslide, must be violent. A long rain can be gentler, because the ground soaks up slowly. The threshold holds both together: for each duration it says how many millimetres are needed.

The threshold is set cautiously: only **5 landslides in 100**, in the past, started with less rain than that. It prefers one warning too many to one too few.

In numbers, for the whole of Italy the threshold asks about **28 millimetres in a day** and 45 in three days. But every area is different. In Calabria past landslides needed more water: the region's own threshold asks **36 millimetres in a day**.

At Melito, over 35 hours, the threshold of Calabria asked for 41 millimetres. 166 fell: four times as much.

![The rain accumulated at Melito climbs to 166 millimetres in 35 hours, well above the line of what the threshold asks](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-storm-en.png)

*Melito di Porto Salvo, 9-10 October 2026: in red the rain that fell, in blue what the threshold asks as the rain goes on. The chart uses the threshold for the South, 31 millimetres in 35 hours; the one for Calabria alone asks for 41. Data: radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## What you can build: the calibration bench

The bench is a web page in Italian, with the design of the Italian public administration's websites. No expertise needed: it opens on a map and works with the mouse.

**Landslides on the map.** Every point is a landslide that really happened between 2018 and 2025: 1,170 of them. The colour says what the rain was like in the two days before, according to the radar. Green: above the threshold, the threshold would have recognised it. Orange: below. Grey: the radar saw no rain.

![The map of the calibration bench: Italy with the regional boundaries and hundreds of coloured points, one per landslide, dense on the Emilian Apennines and in Liguria](/images/blog/banco-taratura-mappa-frane.jpg)

*The map the bench opens on. Almost all the dated landslides are in the north: elsewhere ISPRA has few landslides with an exact day. Data: ISPRA IdroGEO, CC BY-SA 4.0; radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0; © OpenStreetMap; ISTAT boundaries.*

**The landslide card.** One click on a point opens its story: where, when, what kind of landslide, how much rain had fallen and how much the threshold asked. In Genoa, on 15 October 2019, the radar estimated almost 300 millimetres in 37 hours, against the 37 the threshold asked.

![The card of a landslide in Genoa, 15 October 2019: the radar estimated 295.9 millimetres in 37 hours, the threshold of the north asked 37.1](/images/blog/banco-taratura-scheda-frana.jpg)

*The card of a landslide. At the bottom, the warning that holds for the whole map: radar is not a rain gauge.*

**The region card.** One click on a region answers two questions. First: does the national threshold work here? The answer is one sentence and a hundred dots, one per landslide: the coloured ones are the landslides the threshold would have missed. Second: do you need a threshold of your own?

In Calabria the answer is: *yes, and it is more cautious than needed*. Only 1 landslide in 100 started with less rain than the national threshold, instead of 5. A threshold of Calabria would catch the same landslides while going off for nothing less often.

![The card of Calabria: the national threshold is more cautious than needed; it asks 27 millimetres in a day, the one of Calabria 36](/images/blog/banco-taratura-scheda-calabria.jpg)

*The card of Calabria. The chart at the bottom shows how much rain the two thresholds ask, from one hour to three days. Data: e-ITALICA v4, CC BY 4.0.*

**The technical mode.** For the body's technical staff there is a second view. The map colours each region by how well the national threshold fits it. You can pick seasons, landslide types, or upload the landslides of your own area. With the rain of one of your own gauges, the bench counts how often the threshold would have been passed with nothing happening. At the end you download the threshold, ready for a civil protection plan.

![The technical mode: on the left the map of the regions coloured by how well the national threshold fits them, on the right the chart of the millimetres the threshold asks from one hour to three days](/images/blog/banco-taratura-modalita-tecnica.jpg)

*The technical mode. In green the regions where the national threshold fits, in orange where it is too high, in blue where it is more cautious than needed, in grey where there are too few landslides to tell.*

**A draft report, checked.** If the body wants, an artificial intelligence assistant, Claude, writes the draft of a technical report. The numbers, though, are computed by the program, not by the assistant. Before handing over the draft, the program checks every number and its unit: if something does not add up, no draft.

**How it works, in plain words.** A separate page explains the method in fourteen sections. Each starts with an "In short" box, for those who only want the idea. Below is the detail, for those who must check the sums.

The bench runs on a computer of the body with Docker, a program that starts ready-made applications. You download the project from GitHub, run one command, `make up`, and the bench opens in the browser at `localhost:3001`. The body's landslides and rain stay on its computer.

For a school or a public meeting there is also [a page to try](https://agentengineering.it/rainfall-thresholds/explainer/) right in the browser: pick a region, a duration and the rain that fell, and see where it stands against past landslides.

## Where it can mislead

**Radar is not a rain gauge.** The radar looks at the rain from above and tends to see less of it: where there is also a gauge, the radar reads about two thirds. An orange point on the map, "below the threshold according to the radar", may have been above on the ground.

**Dated landslides are few, and not everywhere.** In Liguria the catalogue has more than 1,600 landslides, in Molise 17. With so few you cannot tell whether the threshold works, and the bench says so: *cannot tell*. It does not make up an answer.

**An hour without data is not a dry hour.** When the radar cannot see or a record is lost, the program does not write zero. It writes "not measured", and warns that the real rain may have been more.

**A threshold says how many landslides it catches, not how often it goes off for nothing.** The catalogue holds only the rain of the landslides, not that of quiet days. To know how many false alarms a threshold costs you need the rain of every day: that is why the bench asks for the body's own gauge. Until then it writes "not measured", never zero.

## The limits, said plainly

**A threshold exceeded is not an alert.** It says the rain looks like the rain that triggered landslides before. The official alert is the criticality bulletin of the Civil Protection. In danger, call 112.

**It does not say where a landslide will fall.** Slope, soil, vegetation and the rain of the weeks before matter as much as today's storm.

**The bench looks at the past.** It does not read today's rain and uses no forecasts. It helps to prepare a plan, calmly, before the emergency, and to check it afterwards.

## Why it is worth it

This series started from a simple question: what can you do with public data on landslides and floods? The Civil Protection radar says how much it rained. The ISPRA inventory says where the mountain has already moved. The e-ITALICA catalogue says how much rain, in the past, was enough.

They are three public works, made by different people over decades. Put together in one page, with their limits written next to them, they let a town look at the landslides of its area and ask a precise question. Not a forecast, not an alert: an honest number, with its source.

---

**For the details:** the method, the numbers region by region and the code examples are in the [project's README](https://github.com/agent-engineering-studio/rainfall-thresholds#readme) and on the [rainfall-thresholds site](https://agentengineering.it/rainfall-thresholds/). The calibration bench is in the [`app` folder](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/app), and the page on [reuse in the public administration](https://agentengineering.it/rainfall-thresholds/riuso/) (in Italian) says what stays with the body.

**Join in:** do you have dated landslides of your area, a local threshold, or did you find something that does not add up? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: e-ITALICA v4 (Brunetti M.T. et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Radar rain © Dipartimento della Protezione Civile, CC BY-SA 4.0. Landslide events © ISPRA — IdroGEO, CC BY-SA 4.0. Map © OpenStreetMap, ISTAT boundaries. This article and the program are not affiliated with the CNR, ISPRA or the Department.*
