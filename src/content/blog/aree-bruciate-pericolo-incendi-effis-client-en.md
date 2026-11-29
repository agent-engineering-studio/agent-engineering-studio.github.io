---
title: "How much really burnt: burnt areas and fire danger in the EFFIS data"
description: "Sixth episode of the Open Data series. What the burnt-area perimeters and the fire danger index of EFFIS measure, where they can mislead, and what you can build with the open effis-client library, including a page for the site of a municipality."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "effis-client", "copernicus", "effis", "wildfires", "fwi", "python"]
series: "opendata"
project:
  name: "effis-client"
  repo: "https://github.com/agent-engineering-studio/effis-client"
  docs: "https://agentengineering.it/effis-client/"
draft: true
lang: "en"
---

In 2026, between Basilicata and its surroundings, **50,277 hectares** burnt. Or **15,488**. Both numbers come from the same public service, over the same box of land, read on the same day. Only the list they are read from changes.

In the last episode we saw **where the satellite saw the fire**, with NASA's hotspots. That episode ended with a promise: the truth on the ground, the burnt areas. This sixth episode keeps it, and finds that the truth on the ground comes in two versions.

## The data in brief

The data come from **EFFIS**, the European Forest Fire Information System. It is part of Copernicus, the European Earth observation programme, and is run by the Joint Research Centre of the European Commission.

EFFIS publishes two things we need here. The first is the **burnt-area perimeters**: for every mapped fire, its outline on the ground, the day it started and the hectares. The second is the **fire weather index**, one map a day over all of Europe.

The data are open, under CC BY 4.0: you only have to credit the source. No account and no key. The perimeters are updated during the season: on 28 November 2026 the newest fires in the box were of 18 and 28 October, depending on the list. The danger maps go from 31 May 2024 to the day after tomorrow.

The service that hands them out is poorly documented and fails in silence. The **effis-client** library hides these problems and says, for every number, where it comes from.

## What it really measures

A **perimeter** comes from satellite images: after the fire the burnt ground shows, and someone draws its outline. The hectares are the ones EFFIS states: the library does not compute them again.

The richer list also says the municipality, what burnt and when the row was last revised. In Matera EFFIS lists **5 fires**, 421 hectares in all: 129 in 2020, 160 in 2023, 16 in 2024 and 116 in two fires in 2026. Of those hectares, 43% were farmland and 30% shrubland and sparse woodland.

![Burnt hectares in Matera year by year: 129 in 2020, 160 in 2023, 16 in 2024, 116 in 2026; no fire listed in the other years](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/matera-anni-en.png)

*Burnt hectares in Matera, as EFFIS lists them. An empty year has no fire in the list: it does not mean nothing burnt. Data: EFFIS, Copernicus EMS, CC BY 4.0.*

The **danger index** is called FWI, Fire Weather Index. It is a number computed from the weather: temperature, humidity, wind and the rain of the past days. It says how easily a fire would start and run, not whether there is one. EFFIS splits it into **six official classes**, the same over all of Europe: low under 11.2, then moderate, high from 21.3, very high from 38, extreme from 50, very extreme from 70.

In Matera we read the index one day in three, from June to October 2026: 51 days. On 15 it was very high, on 14 high, on 10 extreme, on 7 very extreme. Only on 5 was it low or moderate. The highest, 77.0, was on 30 August.

## Where it can mislead

**Two lists do not count the same fires.** The same server publishes the burnt areas twice. One list starts in 2012 and has only large fires: the smallest is 73 hectares. The other starts in 2016, goes down to one hectare and carries the municipality. On our box, in 2026, the first has 158 perimeters and 50,277 hectares, the second 203 perimeters and 15,488 hectares. Of the 203, only 62 touch a perimeter of the other list that started in the same days. Of the 158, as many as 99 touch none, and one of those is 882 hectares. Where both map the same fire, they do not agree on its size: for the largest, 3,455 hectares against 4,271. 

The larger total is not more fire. On the summit of Etna the first list has **255 "burnt areas"** between 2012 and 2026, 135,917 hectares in all. The largest, 8,924 hectares, is dated 16 February 2021: midwinter, and mid-eruption. The second list has 6 fires there, on the wooded slopes. On Stromboli it is 18 against 3. The first list also counts the heat of lava, like the hotspots of the last episode. Nobody at EFFIS confirmed this to us: it is what its rows show. The other way round, the first list lacks 1,501 Italian fires of 2026 that the second has, but they are small: 8 hectares as a median. To know how much vegetation burnt, read the second. And every number must say which list it comes from.

![Burnt hectares per year in the same box according to the two lists: the first is always higher, over 50,000 hectares against about 15,000 in 2026](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/due-layer-en.png)

*The same box (Basilicata and its surroundings), the two lists of EFFIS. Data: EFFIS, Copernicus EMS, CC BY 4.0.*

**A map of zeros is not a calm day.** Ask for the danger of a day the service does not have, and the answer is not an error: it is a map of zeros. Read as it is, it says "no danger". It happens for days beyond the day after tomorrow, and for every day before 31 May 2024, although the service says it starts in 2018. The library answers "not available", never zero.

**The date column changes name.** The same list can be downloaded in several formats. In one the start date is called `initialdate`, in another `FIREDATE`, in a third `initialdat`: the format cuts names at ten letters. Filter by date with the wrong name and you get no error: you get zero fires. It happened to us too. Version 0.2.0 of this library, on a real file, dropped every row. We found out only by trying a file downloaded from EFFIS, not one we had built ourselves.

**A row changes over time.** In the richer list every fire has the date of its last revision. For the fires of this season it comes after 3 days. For those of 2017 it comes, as a median, 1,648 days later: past seasons are done again. A number read today can be different in a year.

**An empty year is not a year without fires.** EFFIS states that under 30 hectares it maps only part of the fires. In our box 59% of the perimeters are under that size: they are the ones that were seen, not all of them. And in Gioia del Colle the list has no fire at all. That is not proof there was none.

We put these traps into a benchmark: twelve checks on real answers of the service, saved once. The library passes 12. A script written with care, but without knowing the traps, passes 7. The five it gets wrong give no error: they give a wrong number.

## What you can build

Installing is one line: `pip install "effis-client[raster]"`.

```python
import httpx
import effis_client as effis

async with httpx.AsyncClient(timeout=60) as client:
    facts = effis.Facts(client)
    # The fires EFFIS assigns to a municipality, year by year.
    await facts.burnt_areas(municipality="Matera")
    # The official danger of today and the next two days, at a point.
    await facts.danger(16.6043, 40.6664)
    # One fire, and the danger of the eight days that led to it.
    await facts.fire_context_of("740998")
```

The last line is the new thing: it joins the two halves of the data. Take the fire that started near Matera on 13 September 2026, 67 hectares. In the days before, the official danger was very high from 6 to 9 September, extreme on the 10th with an index of 59.7, high on the 11th. On the 12th it fell to 7.8, low. On the day of the fire it was high again, 30.5. The sheet also says how many requests it made to know it: 22.

![The danger index over the eight days to the fire of 13 September 2026: very high for four days, extreme on the 10th, high on the 11th, low on the 12th, high on the 13th](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/contesto-incendio-en.png)

*The official danger at the centre of the perimeter, day by day. Data: EFFIS, Copernicus EMS, CC BY 4.0.*

For a **municipality** there is a ready page, which starts with Docker and one line of configuration. It shows the official danger of today and the next two days, the burnt hectares year by year, the map, what burnt and how far the list reaches. It is narrow on purpose: no hotspots, no computed risk, no alert.

![The page for the municipality of Matera: the official danger of three days, burnt hectares per year, the map of the perimeters, the list of fires and how much to trust it](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/demo-comune.png)

*The page for the site of a municipality (in Italian). Data: EFFIS, Copernicus EMS, CC BY 4.0; background map © OpenStreetMap.*

For those who use an **AI assistant** the readings are methods of the `Facts` class, in `effis_client.facts`. The rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. There is one rule: the numbers come from the data. A model may explain them, not invent them. A check, `check_text` in `effis_client.check`, reads a text again and says which numbers are not in the data. We measured it on answers written by hand, right and wrong. It sees the invented number. It does not see the true number said of the wrong thing: an answer with 3 wrong numbers out of 6 passes the check, because all three are somewhere in the sheet. A text about a fire still needs a person to read it.

## The limits, stated plainly

The danger class is a class of the **weather**. It does not say what can burn in a place, and it is not an alert: the alert is the one of the regional civil protection.

The sheet of a fire only reaches back to 31 May 2024. For the Matera fire of 23 August 2020 all eight days are "not available". And the danger of the weather does not explain a fire by itself: on 12 September it was low, on the 13th it burnt.

For small fires the reference is not EFFIS: it is the register of burnt areas that Italian law 353 of 2000 asks of the municipalities.

Limen, the platform that uses these data to check its wildfire forecasts, reads the first list today, the one that also counts lava. It is a choice to change, and we say so here. The second list, though, starts in 2016, and for its fires we found no area measured by someone else to compare it with.

The benchmark is small: twelve checks, all around Matera. It measures whether we read the service well, not whether EFFIS mapped a fire well. And the check on texts is tried only on answers written by hand: how a real model fares we have not measured yet.

## Why it is worth it

"How much burnt" sounds like a question with one answer. The public data give two, because the two lists count different things. The trouble is using one without knowing the other exists.

A municipality that opens this page does not get an alert. It gets the history of the fires mapped on its land, the official danger of today, and next to every number how much to trust it.

The chapter on wildfires goes on with the danger index computed on our own from the weather.

---

**To go deeper:** the [effis-client site](https://agentengineering.it/effis-client/), the [code on GitHub](https://github.com/agent-engineering-studio/effis-client), the [benchmark](https://agentengineering.it/effis-client/benchmark/), the [four notebooks](https://github.com/agent-engineering-studio/effis-client/tree/main/notebooks) and the page on [reuse in the public administration](https://agentengineering.it/effis-client/riuso/) (in Italian).

**Take part:** do you know a fire that is in one list and not in the other, or a municipality where the regional register tells another story? Tell it in the [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: European Forest Fire Information System (EFFIS), Copernicus Emergency Management Service, © European Union, CC BY 4.0. The numbers were read from the service on 28 November 2026 and can change. This article and the library are not affiliated with the European Commission or the Joint Research Centre.*
