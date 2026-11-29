---
title: "Where the water went: floods seen by the Copernicus satellites"
description: "Ninth episode of the Open Data column. What the maps of Copernicus EMS Rapid Mapping measure, where they can mislead and what you can build with the open library copernicus-ems, including a page for a municipality's website."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "copernicus-ems", "copernicus", "floods", "rapid-mapping", "python"]
series: "opendata"
lang: "en"
project:
  name: "copernicus-ems"
  repo: "https://github.com/agent-engineering-studio/copernicus-ems"
  docs: "https://agentengineering.it/copernicus-ems/"
draft: true
---

In May 2023 the satellites saw **12.26 square kilometres of water** inside the municipality of Faenza. The municipality covers 215.7: almost 6% of its land. Two weeks earlier, for the flood of 2 May, the same count gives **0.40 square kilometres**.

It looks like a large flood and a small one. It is not. On 2 May the satellites had looked at only **7% of Faenza**. Of the rest nothing is known.

The episodes on landslides said how much it rains, how much rain is enough and where the ground moves. This one is about floods, and a simpler question: **after the flood, where did the water actually go?**

## The data in short

The data is **Copernicus EMS Rapid Mapping**: the European service that, when a disaster strikes, draws maps from satellite images within hours or days. The civil protection authorities of a country activate it. Each emergency is an **activation**, with a code: EMSR664 is the Emilia-Romagna flood of May 2023.

The public service lists activations **from 2023 on**. Earlier ones are on a historical site, with no access for programs. The maps do not expire: they stay.

The data is open. No account and no key are needed. Whoever uses it must credit the source: "Copernicus Emergency Management Service, © European Union".

The obvious way to download it is a package of about 100 megabytes per activation. For some, such as EMSR664, that package answers "access denied". The single layers of the maps, though, are open: EMSR664 alone has **6,334 polygons** of water. The library **copernicus-ems** reads those, and downloads each one once. Every Italian flood since 2023 fits in about 200 megabytes.

## What it really measures

For each activation the analysts choose one or more **areas of interest**: the boxes the satellite must look at. Inside each box they draw the polygons of the water they see in the image.

The box is not the flood. It is where someone looked. In the first area of EMSR762 the box covers about **1,846 square kilometres**. The water seen inside is **1.19**.

So every point of the map is in one of three states, not two. Inside a polygon: **seen flooded**. Inside the box, outside the polygons: **seen dry**. Outside the box: **not looked at**. The box is called the **observation mask**, and it is the most useful thing in the whole data.

![The panel for the municipality of Faenza: for EMSR664 12 km² of water with the whole area observed, for EMSR659 0.4 km² with 6.8% observed and a bar almost entirely hatched](https://raw.githubusercontent.com/agent-engineering-studio/copernicus-ems/main/docs/images/blog/faenza-en.png)

*The water observed over the municipality of Faenza in the two floods of May 2023. Data: Copernicus Emergency Management Service, © European Union; boundary: © OpenStreetMap contributors.*

## Where it can mislead

**The box is not the water.** Take the area of interest as the flooded zone and on EMSR762 you are wrong by about 1,500 times. A forecast model compared with that box would always fall short.

**Not looked at does not mean dry.** That is the case of Faenza: 0.40 square kilometres of water in 7% of the municipality. The library always gives the two numbers together. And if no map touches a place, that activation does not appear at all: an empty list means "nobody looked here", never "no water".

**The maps of the following days are not added.** After the first map come the monitoring ones: the same place, drawn again on another day. Over Faenza, for EMSR664, there are three. Adding them counts the same flood several times. The library lists them and does not add them.

**Many floods are not called floods.** The category of an activation describes the cause. Several Italian floods are filed as "Storm". Search only for "Flood" and you lose them. And the same activation also holds the landslides the same rain caused: they must be left out.

**A confirmation may confirm nothing.** We compared 24 Italian maps with the radar of the Sentinel-1 satellite. Eight had been drawn on a Sentinel-1 image. There the radar agrees with the map because it is the same image. The library marks them "not assessable" and does not use their numbers as proof.

## What you can build

The library installs with one line:

```bash
pip install "copernicus-ems[geo]"
```

After downloading the floods once (`copernicus-ems init`), a few lines tell how much water was seen over an area. The boundary is yours: a file with the perimeter of the municipality.

```python
import json

from copernicus_ems.places import water_over_place

boundary = json.load(open("faenza.geojson"))  # the perimeter of the municipality
for a in water_over_place(boundary):  # reads the saved copy, no network
    print(a.activation_code, f"{a.water_km2:.2f} km² of water,",
          f"{a.observed_share:.0%} of the area observed")
```

It answers: EMSR664, 12.26 square kilometres, 100% observed. EMSR659, 0.40 square kilometres, 7% observed.

On top of this there are four uses.

**A page for the municipality's website.** The project has a ready page, in Italian and English, that starts with Docker. You set the boundary and the name of the municipality. It shows one panel: the water observed over the area, activation by activation. Next to the square kilometres there is a bar: how much was water, how much was seen dry, how much was not looked at. It shows no hazard maps, no risk and no alerts: that is the job of Limen, the platform that brings all the sources together.

**How far to trust a map.** For each map the library asks the radar whether it tells the same story, and answers in three words: coherent, to check, not assessable. On the 24 Italian maps: 13 coherent, 3 to check, 8 not assessable. Trust them all without looking and you are right 13 times out of 24. These 24 maps are a fixed check: if a change to the code moves a single verdict, the automatic verification stops.

**An AI assistant that does not invent numbers.** There is one rule: the numbers come from the data, a model may explain them, never invent them. The readings for an assistant such as Claude are Python functions, in `copernicus_ems.facts`, and the rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. And when a model writes the description of a flood, a check reads the text again: every number, every date and every name must be in the data or in the official text. Of 13 errors written on purpose it finds **11**. The two it misses are swaps: "135.3 square kilometres of water in Faenza", where 135.3 is the real figure of Lugo.

**Ground truth for Limen.** A model that forecasts flooding must be compared with the water actually seen, and only where someone looked. Limen uses these maps that way. The rules it had written on its own are now in the library, with a test that they give the same results.

## The limits, stated clearly

**It is a lower bound.** A short flood in a town, or water under trees, may not appear in a satellite map. The real water is at least what was drawn.

**It is not an alert.** It is water observed afterwards. It does not say where it will rain, nor which zones are at risk. For that there are the bulletins of the Civil Protection and the hazard maps of the river basin authorities.

**It exists only where someone asked.** Without an activation there is no map. A flood nobody had mapped does not exist here. And before 2023 the public service lists nothing.

**The radar's verdict is a first look.** "To check" means a person should look at that map, not that it is wrong. The thresholds are tuned on 24 maps of one country, with one known suspect. And the radar alone cannot draw a flood: against maps made with other satellites its best score stays under 0.16, where 1 is perfect agreement.

**Swapped numbers pass.** The check on texts knows which numbers exist. It does not know which place is meant. That is the next piece of work, and the two cases that fail today are already its test.

## Why it is worth it

After a flood, a municipality receives many maps and few answers. This data gives one, precisely: here the satellite saw water, here it saw dry land, here it did not look.

Keeping these three states apart costs little. Whoever confuses them writes that a neighbourhood was dry when nobody had looked at it.

---

**To go further:** the [copernicus-ems site](https://agentengineering.it/copernicus-ems/), the [code on GitHub](https://github.com/agent-engineering-studio/copernicus-ems), the page on [water over a place](https://agentengineering.it/copernicus-ems/places/), the [check on the 24 maps](https://agentengineering.it/copernicus-ems/benchmark/) and the [eight notebooks](https://github.com/agent-engineering-studio/copernicus-ems/tree/main/notebooks).

**Take part:** do you know a flood the maps saw only in part? Tell it in the [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: Copernicus Emergency Management Service, © European Union. Boundary of Faenza: © OpenStreetMap contributors, ODbL.*
