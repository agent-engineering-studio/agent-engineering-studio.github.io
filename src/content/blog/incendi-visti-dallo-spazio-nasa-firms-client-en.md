---
title: "Fire seen from space: Italy's wildfires in the NASA FIRMS data"
description: "Fifth episode of the Open Data series. What NASA's active fires measure, where they can mislead, and what you can build with the open firms-client library, including a page for the site of a municipality."
pubDate: 2026-11-27
author: "Giuseppe Zileni"
tags: ["open-data", "firms-client", "nasa", "firms", "wildfires", "viirs", "python"]
series: "opendata"
project:
  name: "firms-client"
  repo: "https://github.com/agent-engineering-studio/firms-client"
  docs: "https://agentengineering.it/firms-client/"
draft: true
lang: "en"
---

The square kilometre of Italy that has "burnt" on the most days in the last fourteen years is not a forest. It is the steelworks in Taranto: **3,308 fire-days** seen by NASA's satellites. There is no fire there. There is a blast furnace, hot every day of the year, and a satellite sees heat, not fire.

The first four episodes of this series told the story of landslides: **how much it rains**, **where the ground has already slid**, **how much rain is enough**, **where the ground is moving**. This one opens the chapter on wildfires, starting from the most used data in the world for seeing them.

## The data in brief

The data is **FIRMS**, NASA's Fire Information for Resource Management System. It collects every active fire seen by satellites since 2000, over the whole Earth, a few hours after the overpass.

There are two ways to read it. The **yearly archives per country** are open files: no account, no key. For Italy there are those of the MODIS instrument from 2000 and those of VIIRS S-NPP from 2012. A year comes out once it is over. For the last days there is a **near-real-time** service, which asks for a free key, the MAP_KEY: an e-mail address is enough.

The data are free. Whoever publishes them must acknowledge NASA, with a sentence the **firms-client** library already carries. The library downloads each archive once, catches the error pages the service sends with "all is well", and above all tells a fire from a factory.

## What it really measures

Some satellites look at the whole Earth a few times a day with **thermal infrared** sensors, which see heat. When a pixel is much hotter than those around it, FIRMS reports it as a **hotspot**: a position, a time, a temperature, the power of the fire in megawatts and a confidence. A VIIRS pixel is about 375 metres across, a MODIS one a kilometre.

A hotspot, then, is not a fire. A large fire is made of dozens of hotspots, on different days. And a hotspot may not be a fire at all. That is why FIRMS gives every detection a **type**: vegetation fire, volcano, static source on land (industry, refinery flares), offshore platform.

![Italy in 2025 as seen by VIIRS: vegetation fires in the South and on the islands, industrial sources in the Po valley and in Taranto](https://raw.githubusercontent.com/agent-engineering-studio/firms-client/main/docs/images/map.png)

*VIIRS S-NPP detections over Italy in 2025, coloured by type. Data: NASA FIRMS.*

In 2025 VIIRS recorded **23,349 detections** over Italy. Without volcanoes, industry, the sea and the low-confidence ones, **14,805 vegetation fires** are left. About one detection in four was not a fire in fields or woods.

To know whether the library tells the truth, we tested it on cases where the answer is known from sources other than FIRMS: two large wildfires (Montiferru 2021, Palermo 2023), the Taranto steelworks, an Etna lava flow, the open sea, the two worst seasons, and ten burnt areas mapped by EFFIS, the European fire service, on land almost all agricultural or almost all natural. **Of 41 checks, 39 pass.** The two that fail stay in the table, and we tell them below.

## Where it can mislead

**Hot does not mean fire.** The Taranto steelworks passes every confidence filter, because it really is hot. Only the FIRMS type removes it: with the type, 3.4% of the detections around the steelworks are kept. The trouble is that the near-real-time service **does not give the type**. There a steelworks looks like a fire. So the library builds a mask of the static sources from the archives of past years, and with it the detections kept in Taranto drop to zero. On 2025 in six more countries, from Greece to the United States, the same mask finds 96.5 to 99.7% of the static sources. Where the mask has no history, a model estimates from the detection alone whether it is a static source: on Greece and Portugal, with no archive year, it finds 86.6% of them. With one year or more it does no better than the mask.

**Type 0 is not always vegetation.** Italy's largest "vegetation fire" of 2025, 16 to 21 February, was a lava flow on the flank of Etna. FIRMS typed 44% of its detections as vegetation, and the mask still let 15% through. Now the library drops what falls within 8 kilometres of the summit of a volcano that has erupted since 2012, according to the Smithsonian Global Volcanism Program: in Italy, Etna and Stromboli. The event is now called "volcanic". The radius is measured: in Italy 80% of vegetation hotspots fall between June and September, within 8 kilometres of Etna only 33%. The price is written down: 157 summer detections in fourteen years, inside the radius, may be real fires. Vesuvius is not on the list, its last eruption was in 1944: the 543 vegetation hotspots around its summit, 369 of them in July 2017 and August 2025, stay fires.

**No hotspot does not mean no fire.** FIRMS only says where it saw something. Clouds, smoke and the time of the overpass hide fires. We counted how many of the 10,290 burnt areas mapped by EFFIS in Italy have at least one VIIRS detection inside: between 2022 and 2025, **one in five** under 30 hectares, **almost nine in ten** between 300 and 1,000. At Polizzi Generosa, on 6 July 2022, 876 hectares burnt and VIIRS did not see a single hotspot in three days.

**Some days the satellite is silent.** From 27 July to 10 August 2022, in the middle of the fire season, VIIRS S-NPP sent no data. On those days the right answer is not "no fire", it is **"not measured"**. The library lists them, and an analysis that treats them as zero goes wrong in the most dangerous direction: it makes a period nobody looked at seem calm.

It happens now too. On 3 December 2026, checked with a real key, the near-real-time service of S-NPP had no data after 2 November, and FIRMS's table of missing days did not say so. Whoever asked for the last two days got zero detections, and no error. The library and the municipality page now read NOAA-20, another satellite with the same instrument, which ran to that day.

**A fire in the fields is a real fire.** Burning stubble gives vegetation hotspots, like a forest fire. To tell them apart the library looks at the land around, with the ESA WorldCover map. The thresholds are now measured on the EFFIS burnt areas: chosen on 2016-2020, tested on 2021-2025. On 1,196 areas seen by VIIRS, the rule holds on forests: when it says "wildfire" it is right 94.5 times in a hundred. On fields it goes worse: when it says "field" it is right two times in three, but of the 88 agricultural fires it finds 25. Before, it found 3. The reason is in the map: under the agricultural perimeters WorldCover sees 49% grassland, that is pasture and fallow land. Counting grassland as field would lose 16 wildfires in a hundred, so it stays natural. The continuous number says more than the label: the share of cropland under the fire-days goes from **0.58 to 0.86** on the agricultural fires and from **0 to 0.004** on the forest ones. A model can use that number; a yes-or-no throws it away.

## What you can build with it

The library installs with one line:

```bash
pip install firms-client
```

A year of Italy, with no key, in a few lines:

```python
import asyncio

import httpx

from firms_client import VIIRS_SNPP, cluster, fetch_archive, select


async def main() -> None:
    async with httpx.AsyncClient(timeout=120) as client:
        rows = await fetch_archive(client, VIIRS_SNPP, 2025, "Italy")  # 23,349 detections
        fires = select(rows)  # 14,805: no industry, volcanoes or sea
        events = cluster(fires)  # neighbouring points in space and time, largest first
        print(len(rows), len(fires), events[0])


asyncio.run(main())
```

On top of this there are four uses.

**A page for the site of a municipality.**

The project includes a ready page, in Italian and in English, with the design kit of the Italian public administration. It installs with Docker and is set with the name and coordinates of the municipality; it can be embedded in the authority's site. For each archive year it shows the largest fires in the area and the land under them, with a bar per year to compare the seasons. With the MAP_KEY it adds the fires of the last seven days. The key never ends up in an error message or a log: the library writes three asterisks in its place, and a test checks it. Without a key the page shows only the archives and says so: the last days are "not measured", not "zero fires". Click a point on the map and the page says how far to trust a detection there, and why.

At the top, always visible, it says it is not an alert. Below, that a satellite does not see every fire.

Set on Palermo, for the 2023 season the page counts 46 separate fires on 20 days. The largest is that of 25 and 26 July, which reached the houses: 84 detections, on woods and scrub. A point clicked in that area has trust 1: a detection there is most likely a vegetation fire.

![The page set on Palermo, 2023 season: the points of the 25-26 July fire above Tommaso Natale, a bar per year, and the trust of the clicked point](https://raw.githubusercontent.com/agent-engineering-studio/firms-client/main/docs/images/ui-comune-en.jpg)

*The page open on the Comune di Palermo. Data: NASA FIRMS; land cover: ESA WorldCover 2021, CC BY 4.0; map: © OpenStreetMap contributors.*

**Statistics for a model.** For each cell of any grid, including Limen's one-kilometre grid, the library counts the fire-days, the share of cropland under them and how far to trust the place. Where nothing ever burnt the share stays empty, not zero: there is no land *under a fire* to describe there. In the table for training a model, one row per cell per day, the days without data are "not observed": over Italy 1.06% of the rows, with the fire left empty, never 0.

**An AI assistant that does not invent numbers.** The readings for an assistant like Claude are Python functions, in `firms_client.answers`. Next to them are the rules to give the model, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. Every answer arrives as data: the numbers with the period, the satellite, the sources, the licence and the notes, and "not measured" where there was nothing to read. Then a check, `check_answer`, rereads the assistant's text, in Italian or in English, and finds the numbers that are not in the data. Of 21 errors written on purpose into nine answers, the check alone finds **13**: every invented number, every bad rounding, every "not measured" written as zero. It does not find swaps, a true number said of the wrong thing: 318 "fires" when 318 is the number of detections. Those must be reread.

**A bulletin for the operator.** For a new fire, Claude can write the few lines the person on duty needs. The code computes the facts, including the nearby towns with distance and direction; the model only writes, and a check rereads every number and every place. Tested on 3 December 2026 on 24 real events, it costs about 3 US cents a bulletin. The test found mistakes of our own too. The check rejected percentages: the 46 problems it reported in the first 24 drafts were all a "46%" written for 0.463. And the model sometimes turned directions around, "west of the town" with the fire to the east: with one more line in the instructions, on eight events, from 5 wrong out of 40 to 0 out of 41. It stays a draft to reread, not an alert.

**A test for Limen.** Limen, the platform that uses these data, computes the weather fire danger every day. In Italy, between 2024 and 2026, at the "high" level it catches within 72 hours 62-68% of the cells that then burn, where chance would catch 11-14%. The North lags behind, though: in Lombardy, even at the "moderate" level, it catches one in five. Are agricultural fires the missing signal? Limen now writes for each cell the share of cropland under its fires, and the answer will come from a measurement, before the model is touched.

## The limits, stated clearly

**A hotspot is not an alert.** It says a satellite saw something hot, at a given time. Fire alerts are issued by the Civil Protection and the Regions.

**FIRMS does not say how much land burnt.** A pixel is not an area: burnt areas are mapped by EFFIS, from images of the land after the fire. And MODIS and VIIRS counts cannot be compared, because their pixels differ in size.

**It does not say why it burnt.** The land around suggests whether it was a field or a forest, not whether it was an accident, stubble burning or arson.

**How far to trust it is our own estimate.** FIRMS publishes no reliability map. The library derives one from outside, from the static sources, the volcanoes and the land around, and says so. How many fires the satellite sees is measured on Italy and on VIIRS S-NPP: the near-real-time service also uses NOAA-20 and NOAA-21.

**A country's mask knows only that country.** In five days over a box around Italy, 40 of the 56 NOAA-20 detections left without a type were in Algeria, Tunisia, Croatia and Bosnia: the box must be clipped to the country.

**On fields the rule still misses a lot.** Most agricultural fires come out "wildfire" or "mixed". And the test of the thresholds is not fully blind: a constraint used to choose them was added after the first test.

## Why it is worth it

Fire seen from space is the most open wildfire data there is: twenty-six years, the whole planet, free. But read carelessly it puts a steelworks at the top of Italy's fires, makes a day without data a day without fires, and mistakes lava for a forest.

This episode opens the wildfire chapter with the **signal**: where the satellite saw fire. The next ones will bring the **ground truth**, the EFFIS burnt areas, and the **danger index** computed from the weather, compared with the official European one.

---

**Read more:** the [firms-client site](https://agentengineering.it/firms-client/), the [code on GitHub](https://github.com/agent-engineering-studio/firms-client), the [table of known cases](https://github.com/agent-engineering-studio/firms-client#known-cases-what-the-library-gets-right-and-what-it-does-not), the [notebooks](https://github.com/agent-engineering-studio/firms-client/tree/main/notebooks) and the page on [reuse in the Italian public administration](https://github.com/agent-engineering-studio/firms-client/blob/main/docs/riuso.md) (in Italian).

**Join in:** do you know a fire FIRMS did not see, or a heat source it mistakes for a fire? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: We acknowledge the use of data and imagery from LANCE FIRMS operated by NASA's Earth Science Data and Information System (ESDIS) with funding provided by NASA Headquarters. Burnt areas: EFFIS, © European Union, 1995-2025, CC BY 4.0. Land cover: ESA WorldCover 2021, CC BY 4.0. This article and the library are not affiliated with NASA, the European Commission or ESA.*
