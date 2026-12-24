---
title: "Where Italy's landslides are, and how far to trust the map: the ISPRA IdroGEO data"
shortTitle: "Where Italy's landslides are, and how far to trust the map"
description: "Second episode of the Open Data series. What the landslide inventory and the hazard maps of ISPRA say, where they can mislead, and what you can build with the open ispra-idrogeo library, a map for a town's website included. Updated on 30 November with what is new in ispra-idrogeo and dpc-radar, and the rain that fell before each landslide."
pubDate: 2026-11-23
author: "Giuseppe Zileni"
tags: ["open-data", "ispra-idrogeo", "ispra", "landslides", "hydrogeological-hazard", "python"]
series: "opendata"
project:
  - name: "ispra-idrogeo"
    repo: "https://github.com/agent-engineering-studio/ispra-idrogeo"
    docs: "https://agentengineering.it/ispra-idrogeo/"
  - name: "dpc-radar"
    repo: "https://github.com/agent-engineering-studio/dpc-radar"
    docs: "https://agentengineering.it/dpc-radar/"
draft: false
lang: "en"
datasets:
  - name: "IdroGEO: IFFI landslide inventory and events"
    publisher: "ISPRA"
    url: "https://idrogeo.isprambiente.it/app/page/open-data"
    license: "CC BY-SA 4.0"
---

*Updated on 30 November 2026: at the end you will find [the rain that fell before each landslide](#update-30-november-the-rain-before-the-landslide), with what is new in ispra-idrogeo and dpc-radar.*

On 26 November 2022 a mudflow came down Mount Epomeo onto Casamicciola Terme, on the island of Ischia, and killed twelve people. The national landslide inventory already counted 213 landslides in that town. The map knew **where**. It could not know **when**.

That is the difference to keep in mind. In the [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar/) the Civil Protection radar told us how much it rains, every five minutes. ISPRA's data tells the other half: where the ground is already fragile. It is public, free, and the most complete picture of Italy's landslides and floods. You only need to know what it says, and what it does not.

## The data in brief

[ISPRA](https://www.isprambiente.gov.it/), Italy's national environmental agency, publishes three different things on its **[IdroGEO](https://idrogeo.isprambiente.it/)** platform.

The first is the **[Italian landslide inventory](https://www.progettoiffi.isprambiente.it/)**, IFFI: every landslide that ISPRA and the regions found and mapped over decades of surveys. Today there are **721,457**. Each has a point, often an outline, its type of movement and its town.

The second are the **hazard maps**: where the ground may slide or rivers may flood. The river basin authorities draw them in their basin plans, the PAI, in classes from P1 (moderate) to P4 (very high). ISPRA joins them into national maps called mosaics. According to [the latest one, from 2024](https://www.isprambiente.gov.it/it/pubblicazioni/rapporti/dissesto-idrogeologico-in-italia-pericolosita-e-indicatori-di-rischio-edizione-2024), **9.5% of Italy** is in high or very high landslide hazard.

The third are the **[risk indicators](https://www.isprambiente.gov.it/it/attivita/suolo-e-territorio/dissesto-idrogeologico/indicatori-di-rischio)**: by crossing the maps with the census, ISPRA counts the people, buildings and cultural heritage in each hazard class, town by town. **1.28 million** people live in high or very high landslide hazard. **6.8 million** live in areas that can flood once every 100 to 200 years.

No account and no key are needed. The licences deserve a careful read, because they are not all the same: the landslide inventory is **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)**, with a different citation for each region, and anyone publishing derived data must share it under the same licence. The 2024 hazard map and the indicators are **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**, freer.

![The IFFI inventory region by region: one square per region, coloured by landslides per 100 km²](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/map.svg)

*The landslides mapped in each region. Data: ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

## What it really measures

The inventory is a **memory**: each point is a landslide that someone saw and drew. It is not a forecast. Where there are many points, the mountain has already moved many times.

The PAI maps are an **assessment**: an expert looked at slopes, rocks and past landslides, and wrote "the hazard here is high". They are the official reference for land planning, but ISPRA itself points out that the national mosaics are a technical and scientific work: the maps with legal value are those of the basin authorities.

And then there is what interested me most: **dates**. To check whether a given rain makes a slope slide, you need landslides whose day is known. Here the data gets thin. Of the 721,457 landslides in the inventory, only **28,076 have a date**, 3.9%. Those dated to the day are **10,822**. The others have at most an interval: a month, a year, sometimes just "1979".

Next to the inventory there is a smaller archive of **events**, landslides recorded with their date: 1,710 since 2018. But 1,466 of those dates give only the day, with no time.

## Where it can mislead

Using this data in a program taught four lessons.

**Dates are almost all in the north-east.** Trentino-Alto Adige, Friuli-Venezia Giulia and Veneto date between a fifth and a quarter of their landslides to the day. Sixteen regions date fewer than 1%, seven fewer than one in a thousand. Anyone checking a rainfall threshold on the inventory's dated landslides is, without knowing it, mostly studying the eastern Alps. And **6,814 of the 7,899 towns** have no landslide dated to the day since 2018.

![IFFI landslides dated to the day, region by region: the north-east around 20%, sixteen regions under 1%](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/dates.svg)

*How many landslides have a date to the day, by region. Data: ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

**Few landslides does not mean little hazard.** Lombardy maps almost six landslides per square kilometre, Apulia four per hundred. Part of it is geology. Part of it is how hard people looked: an inventory counts the landslides someone surveyed. No public data can tell the two apart, and a map with few points is not proof of safety.

**A field can say "exact" and mean nothing.** Every landslide has a field for the accuracy of its position. It says "exact" for all 721,457. A value that never changes tells you nothing: the real precision of the points is simply not stated. The events, instead, really do state it, from "exact" to 10 kilometres.

**The source also changes under your feet.** On 9 November 2026, IdroGEO's landslide search started answering with an error to anyone who did not name the fields to read: an internal table had been removed. No notice. A program that uses a public service must check it every day, not trust that it stays the same.

And one case that shows the timing: on 10 October 2026 a cloudburst hit Melito di Porto Salvo, in Calabria. On 22 November IdroGEO still had no landslide event recorded for that storm. Official data arrives, but it arrives later.

## What you can build

Everything I have described so far can be read on IdroGEO, in a browser. The trouble starts when you need precise answers, or many of them: the hazard at a hundred addresses, the figures of every town in a province, the dated landslides for a study. By hand that means clicking on the map one point at a time, downloading files of a gigabyte and decoding columns full of codes.

**[ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/)** does that work for you. It is a free and open program, written in Python under the Apache-2.0 licence: you ask it a question, it asks ISPRA for the data and gives you the answer ready, with the source next to it. It installs with one line:

```bash
pip install ispra-idrogeo
```

Then you use it with the `idrogeo` command, or inside a program of your own. Here are the questions it answers, with the real answers for Sarno, the town of the 1998 mudflow.

**Is this place in a hazard area?** You give the coordinates of a point, a house or a building site for example:

```bash
idrogeo hazard 40.829 14.617
```

The answer, in words: landslide hazard **P4**, the highest class. The point is not in a flood hazard area. Town of Sarno, slope 12.3 degrees. It takes about a second, with no national map to download.

**Are there landslides near here?**

```bash
idrogeo near 40.838 14.630
```

The nearest is 398 metres away: a rapid flow, the same kind of landslide as in 1998, mapped in the neighbouring town of Quindici. The program returns every landslide within the chosen radius, nearest first, with the distance measured from its real outline.

**What does the official data say about my town?**

```bash
idrogeo report Sarno
```

Out comes a page in Italian, ready to read or to put on a website: in Sarno 43.4% of the land is in high or very high landslide hazard, 1,109 of its 30,652 residents live there, and there are 348 buildings. Another 872 people live in flood hazard. Every number is checked against the data before it is written, and the page lists the sources with their licences.

**How far can I trust these numbers, here?**

```bash
idrogeo reliability comuni 65135
```

This is the question the website does not ask. In Sarno 14 of 53 landslides have a date to the day. Since 2018 the inventory has dated none. And the program also lists what nobody has measured, such as how precise the positions of the landslides are.

**What has changed since last time?** `idrogeo digest` says which files, landslides and events ISPRA has updated. Whoever keeps a copy of the data, in a technical office or in a GIS, downloads only what changed: the inventory is rebuilt every day, the hazard maps every few years.

**Which landslides have a date, and how precise is it?** This is the question of whoever studies the link between rain and landslides. The program gathers the dated landslides from the inventory and the events, and for each one says whether the hour, the day or only an interval is known, so a study can keep only those it trusts.

Who uses it, in practice: the town technician preparing the civil protection plan who wants the figures of their territory without hunting for them; the researcher who must know which landslides to count on; the journalist who wants to check a figure in a minute; the developer who wants to put the hazard of an address inside an app.

And then there are two uses that go beyond the script.

**A map for the town's website.** The project includes a ready page, in Italian, built with the design kit of the Italian public administration. It opens on a town and shows the landslide hazard areas of the 2024 map, flood hazard, the mapped and the dated landslides. Next to them, the people and assets exposed, and a **predisposition class**: the share of the town's land that the official maps put in hazard, in five fixed steps. Sarno, for example, has 43% of its land in high or very high landslide hazard: predisposition "very high". Above all, the page says **how far to trust** that data in that town, and which data is missing.

![The Mappa dei dati opened on Sarno: landslide hazard areas, flood hazard, mapped and dated landslides, with the record of a landslide of 5 May 1998](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-sarno.jpg)

*The map opened on Sarno, with the record of a landslide of 5 May 1998, the day of the mudflow. Data: ISPRA IdroGEO.*

![The 7,899 towns by landslide and flood predisposition class](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/classes.svg)

*How Italian towns fall into the five classes. Data: ISPRA IdroGEO, risk indicators, CC BY 4.0.*

**An AI assistant that does not invent numbers.** The library gives an assistant such as Claude nineteen functions to read the data, from the hazard at a point to rankings of towns, down to how far the data can be trusted in a place. There is only one rule: numbers come from the data, words from the model. Every answer carries its source, its licence and the time the data was read, and a check compares every number of a text with the data it was written from: a number that no function returned is flagged.

I put it to the test with real questions, whose right answer is computed again from the data at every run: how many people live in flood hazard in Bari, how many landslides Trivento has, what the map says about Venice. In a first round of five questions the assistant answered all five right and cited ISPRA every time, for 23 dollar cents. But it never used the number check, although the instructions asked for it: with an answer made of one number, it goes straight to the answer. That is the next thing to improve.

There is also a limit worth saying: the check makes sure a number exists in the data, not that it is said of the right thing. The rest is up to whoever reads it again.

## The limits, said plainly

**It is not an alert system.** The library reads no rain: that is measured by [dpc-radar](https://agentengineering.it/dpc-radar/), from the first episode. The official alert is the [bulletin](https://mappe.protezionecivile.gov.it/it/mappe-rischi/bollettino-di-criticita/) of the Civil Protection Department and of the region. The predisposition class says how much of the land is in hazard, not whether a landslide is coming.

**A hazard map is not a survey of your house.** It does not say whether a building is safe: that takes specific studies and the official maps of the basin authority.

**The inventory is unevenly incomplete.** Where few landslides are mapped there may be little hazard, or little surveying. The data cannot tell.

**Dates are few.** That is why anyone joining landslides with rainfall must say how many they used, and where. At Agent Engineering Studio this is [Limen](https://agentengineering.it/limen/)'s job, the project that brings rain, thresholds and hazard together: ispra-idrogeo gives it the landslides and the measure of how far to trust them, and takes no decision in its place.

## Why it is worth it

Italy's landslides were searched for and drawn over decades by geologists of the regions, of ISPRA, of the universities. That work is public. The more people can read it, and above all read its limits, the more it is worth: a town technician preparing the civil protection plan, a researcher who knows which landslides can be counted on, a journalist telling the story of a mudflow with the right numbers, a citizen who looks at the map of their town and understands what it says and what it does not.

The code is open, the data is open, the limits are written down. The rest is built by those who use them.

## Update, 30 November: the rain before the landslide

On 22 October 2019 a landslide came down a slope of the Apennines in the province of Genoa. The national inventory records it with the day and with a cause: rain. In the 72 hours before, at that point, the [Civil Protection radar](https://radar.protezionecivile.gov.it/) had measured **502 millimetres**, with one hour of 51.

Those two numbers come from two different libraries. The date and the cause from [ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/), which reads ISPRA's landslide inventory. The rain from [dpc-radar](/en/blog/pioggia-radar-protezione-civile-dpc-radar/), which reads the radars of the Civil Protection Department. They were the first two episodes of this series: one said **when** it rains, the other **where** the ground is fragile.

In two weeks both have changed a lot. dpc-radar went from version 0.3 to 0.7, ispra-idrogeo from 0.10 to 0.17. The changes point the same way: they make that very comparison possible, the rain that fell before a landslide. This update tells them together, and ends with the code that does it.

### In brief

- **Radar maps are not gone after five months.** An archive keeps them since 2010, and dpc-radar reads it. The 2010-2025 history downloads in hours, no longer in days.
- **A landslide is not counted twice.** ispra-idrogeo recognises the landslides that are both in the inventory and in the archive of events.
- **A landslide with a day has a time, by convention.** One rule, the same in every library of the project.
- **You know what set a landslide off**, when the inventory says so: rain, earthquake, works.
- **The numbers in texts are checked better**, in both: a true number said of the wrong thing no longer passes.
- **The libraries do data only.** The server for AI assistants has left both.

### The data in short

The sources are those of the first episodes, with one important addition.

**For rain, the archives are now three.** The first is the «Merging», the rain adjusted with rain gauges: the Department deletes it after about five months, and the only way to keep it over time is to save it every night. The second is the **[IT-DPC-SRI history](https://doi.org/10.5281/zenodo.18637608)**, fifteen years of radar mosaic from 2010 to 2025, published by the [Bruno Kessler Foundation](https://www.fbk.eu/) in Trento. The third is new: the **[ARCO Data Hub](https://arcodatahub.com/)**, run by the same Foundation within the European project [IT4LIA AI Factory](https://it4lia-aifactory.eu/), which keeps the national radar maps from 2010 to a few minutes ago.

A reader pointed out the new source. In the first episode I had written that the maps disappear after five months. They wrote to me that someone keeps them all. On 28 November I asked the ARCO Data Hub for the map of 3 a.m. on 10 October, the night of Melito di Porto Salvo, and compared it with the one I had saved myself from the Department's APIs. They are identical, square by square.

One difference matters more than the others: the Department's APIs are open to anyone, **the ARCO Data Hub asks for a free account** and a subscription to each collection of data. It also asks to be told before a large download. The licence is the same, CC BY-SA 4.0.

**For landslides, the archives are two.** On its [IdroGEO](https://idrogeo.isprambiente.it/app/page/open-data) platform ISPRA publishes the Inventory of Landslide Phenomena in Italy (IFFI), with 721,457 landslides, and a smaller archive of landslide events. Inventory and events are CC BY-SA 4.0, the 2024 hazard map and the risk indicators CC BY 4.0. No account.

### What it really measures

**The storm seen from above.** The Department's APIs give the rain on the ground. The ARCO Data Hub adds what the storm looks like up there. **Reflectivity** is the strength of the echo that comes back to the radar: the higher it is, the more water there is. **Echo top** says how high the storm rises: at 13:40 on 28 November the highest point in Italy was at 6,740 metres. **Water in the column** says how much liquid water there is above a point, in millimetres, if it all fell at once. These are the data that tell a violent storm before it breaks.

![The same hour of 10 October 2026 over the Melito di Porto Salvo area, in four maps: rain of the hour, strongest echo in the column, echo top, water in the column](https://raw.githubusercontent.com/agent-engineering-studio/dpc-radar/main/docs/images/arco-four-readings.png)

*The night of Melito, at 02:00 UTC on 10 October 2026, read four ways from the ARCO archive: the rain of the last hour, the strongest echo of the air column, the height it reaches, the liquid water it holds. In grey, where the radar was looking and there was nothing. Data: ARCO Data Hub, FBK with the Civil Protection Department, CC BY-SA 4.0.*

**How far to trust the radar, point by point.** dpc-radar gives every point in Italy a score: how well the radar agrees with the rain gauges. But a broken gauge makes a good radar look wrong. Since 0.4 the score leaves out broken gauges, and the areas around those that record rain under an almost always dry radar. Around Foggia the score goes from 0.18 to 0.93, and the reliable square kilometres become 643,792, 6,002 more.

**Two archives of landslides, few landslides in common.** The events published by ISPRA do not carry the code of the landslide in the inventory: nothing says two rows are the same landslide. ispra-idrogeo now pairs them with a simple rule: both dated to the day, at most one day apart, at most one kilometre apart. On 28 November it found 120 pairs. Of 3,143 landslides dated to the day from 2018 on, 113 were counted twice. Without them, **3,030** remain.

The more interesting result is the other one: the two archives almost always hold different landslides. Of the 1,641 events whose point is known within a kilometre, 52% have no inventory landslide within that distance.

**What set a landslide off.** For many dated landslides the inventory records the causes, and which of them triggered it. Since 0.16 the library reads it with a table of codes, not with a model: rain, earthquake, works, other, or unknown. On 28 November, 43% of the landslides dated to the day marked a triggering cause, and in four cases out of five it was rain. For anyone checking a rainfall threshold this matters a lot: a landslide set off by an earthquake or a dig says nothing about rain, and it can now be left out.

**How complete the inventory is, place by place.** Do few landslides in a place mean little hazard, or little surveying? There is no reference archive to answer, but there is a comparison: the hazard maps are drawn by the river basin authorities, the inventory is filled in by the Regions. The library divides the landslides mapped by the square kilometres in high or very high landslide hazard. In Italy they are 25 per square kilometre, in Sardinia 0.9. Where the ratio is below a fifth of Italy's, the library writes that the area may have been surveyed little.

![The Mappa dei dati open on Cagliari, Landslides tab: 50 landslides mapped, none dated, and the note on the thin inventory in the province](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-cagliari-affidabilita.jpg)

*The «Landslides» tab of Cagliari: 2.9 landslides mapped per km² of hazard land in the province, against 25 in Italy. Data: ISPRA IdroGEO, IFFI CC BY-SA 4.0, indicators CC BY 4.0.*

### Where it can mislead

**«No echo» is not «no data».** The [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar/) said a gap is not a zero. In the [ARCO Data Hub](https://arcodatahub.com/)'s maps there are two kinds of gap: the radar was not looking at that point, or it was looking and there was nothing. In the map of 13:50 on 28 November, 49.8% of the squares were out of the radar's sight, 48.9% were seen and empty, only 1.3% had an echo. The library keeps the three cases apart. Before 30 April 2026, though, the archive wrote «no echo» as zero dBZ, which is also a real weak echo: in those maps the two cases can no longer be told apart.

**The radar history is not one series.** Up to 2017 the mosaic read about two thirds of the rain it reads since 2018. A trend that crosses that year compares two different instruments. About one map in a thousand is broken, 752 of 1,039,785, and the library reads it as «not measured».

**The rain of the last hour is not the «Merging».** The ARCO Data Hub calls it «adjusted with rain gauges». The Department serves the same maps under the name SRT1, which the library describes as «radar only». I do not know yet which description is right. I do know it is not the «Merging»: on ten episodes of 2026, three hours of this product come to between 43% and 118% of the «Merging» of the same hours. A history of the «Merging» exists nowhere: you only have it by saving it.

**A landslide with a day has no time.** To compare a landslide with the rain you need an instant, but almost all dates give only the day. Every program chose on its own, some noon, some midnight. Now there is one rule, the same in every library of the project: a landslide with no time stands at the **end of its day, Rome time**. The landslide of 3 October 2020 becomes 22:00 UTC of that day. It is the last moment it can have happened. The price is written down: if it came down at three in the morning, the afternoon's rain enters the count even though it fell later.

**A pair of landslides is not a proof.** Two landslides of the same storm on the same slope fall on the same day, less than a kilometre apart. The rule pairs them as if they were one. This is why the library calls them «twins» and not «duplicates», and leaves the choice of dropping them to whoever uses it.

**A municipality alone misleads.** The first version of the inventory comparison judged each municipality by its own ratio, and flagged Sarno: 53 landslides mapped, only 3.1 per square kilometre of hazard land. But 43% of Sarno's land is in hazard: the ratio followed the shape of the map, not the survey. Now a municipality is judged by its province. Salerno has 28.4 landslides per square kilometre of hazard land, more than Italy: no note for Sarno. Cagliari is the opposite case: the municipality has 39.1, the province 2.9. The note appears.

**A true number, said of the wrong thing.** Both libraries check the numbers in texts written by an AI assistant. The check verified that a number existed in the data, not that it was said of the right thing. «Bari has 4,038 residents» passed, because 4,038 exists: it is the people in flood hazard. On ten answers written by hand about the night of Melito, with known errors, dpc-radar's check let through 8 wrong numbers out of 17, all true figures swapped with each other.

Now both have a second check, which ties each number to the fact it comes from. In ispra-idrogeo, on 18 answers labelled by hand, the swaps found went from 0 out of 6 to 5 out of 6, with no false alarm on the 8 good answers. In dpc-radar I tried it on a model: Claude Opus 5.5 answered five questions with 111 numbers, 110 right and none made up.

### What you can build

The two libraries do not know each other: neither imports the other, and in ispra-idrogeo a test checks it. They meet at a point and an instant. ispra-idrogeo gives the landslides, each with its point, its instant and its cause. dpc-radar gives the rain of every hour at that point.

```bash
pip install "dpc-radar[history]" ispra-idrogeo
dpc-radar init --history   # the 2010-2025 radar history on disk: about 51 GB, a few hours
```

The landslides set off by rain from 2018 to 2025, without the twins, and the rain of the 72 hours before each:

```python
import asyncio
from datetime import date, timedelta

from dpc_radar.history import SriHistory
from ispra_idrogeo import IdroGEO
from ispra_idrogeo.dated import dated_landslides, instant_utc
from ispra_idrogeo.triggers import triggers


async def rain_triggered_landslides():
    async with IdroGEO() as idrogeo:
        landslides = await dated_landslides(
            idrogeo,
            since=date(2018, 1, 1),
            until=date(2025, 12, 31),  # the radar history ends in 2025
            max_interval_days=1,       # only dates known to the day
            drop_twins=True,           # a landslide in two archives counts once
        )
        causes = await triggers(idrogeo)  # what set them off
    return [
        f for f in landslides
        if f.source == "iffi" and f.lon is not None  # the events state no cause
        and (t := causes.get(f.id)) and t.label == "rain"
    ]


landslides = asyncio.run(rain_triggered_landslides())
history = SriHistory()  # the 2010-2025 radar history, on disk

for landslide in landslides:
    end = instant_utc(landslide).replace(minute=0)  # the last whole hour before the landslide
    hours = history.hourly([(landslide.lon, landslide.lat)], end - timedelta(hours=72), end)
    measured = [mm[0] for mm in hours.values() if mm[0] is not None]
    print(landslide.start, f"{sum(measured):.1f} mm in 72 hours,", 72 - len(measured), "hours not measured")
```

I ran it on 30 November, with dpc-radar 0.7 and ispra-idrogeo 0.17. The landslides dated to the day between 2018 and 2025, without twins, are 3,030. Those the inventory says were set off by rain, with a point on the map, are **455**. Here are four of them, the most recent of each Region:

![Rain before the landslide: Genoa, 22 October 2019, 502.2 mm in 72 hours with one hour of 51.0; Nuoro, 11 January 2021, 29.0 mm; Vicenza, 29 February 2024, 101.7 mm; Bolzano, 6 September 2025 at 10:30, 10.6 mm with one hour not measured](/images/blog/rain-before-the-landslide.jpg)

*Radar-only rain, median of the nine squares around the point. Data: IT-DPC-SRI, FBK with the Civil Protection Department, CC BY-SA 4.0; ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

Three things stand out at once.

**The Bolzano landslide has a time**, and the instant is that one: 10:30 in Rome, 08:30 UTC, so the last whole hour ends at 08:00. The other three only have the day, and stand at the end of the day.

**Ten millimetres are not an error, but not an explanation either.** Before the Bolzano landslide the radar saw 10.6 millimetres in three days, with one hour not measured. Maybe the rain that mattered fell earlier, maybe the radar sees little among the mountains, maybe the rain was only the last drop. The number alone does not say.

**The 455 landslides are not Italy.** 434 are in Trentino-Alto Adige, 19 in Veneto, one in Liguria and one in Sardinia. Not because rain does not bring down slopes elsewhere: the other Regions rarely write the cause, and the events never do. A rainfall threshold checked on these landslides is a threshold of Trentino-Alto Adige.

For a landslide after 2025 the history is not enough. Your «Merging» archive takes its place: `MergingArchive` has the same `hourly` method, with the same signature, and the two swap without touching the rest of the code. There is one limit: it starts on the day you switch the saving on.

**Which radar archive to use, then.** To know how much it really rained in the last weeks, with the gauge adjustment, your «Merging» archive. To study years of landslides without depending on the network, the history on disk. To look at any day, yesterday included, or at the storm from above, the ARCO Data Hub, one map at a time:

```python
from datetime import UTC, datetime
from dpc_radar.arco import ArcoClient   # pip install "dpc-radar[arco]"

async with ArcoClient() as arco:   # account in ARCODATAHUB_USERNAME and ARCODATAHUB_ACCESS_KEY
    rain = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
print(rain.sample([(8.93, 44.41)]))   # millimetres in Genoa, or None
```

A map of Italy reads in about half a second. Not to weigh on whoever offers the archive, a request stops at 288 maps, one day, unless you tell it explicitly to go further.

Three more things changed for whoever builds.

**Plain records, a shared schema.** Every dated landslide also comes as a record of basic types only, and as an event of a schema shared by the project's libraries, `opendata-record/v2`. A program can join the landslides with the rain without knowing the classes of either.

**Everything in one command.** `dpc-radar init` and `idrogeo init` download what is needed to work offline, and ask again only for the files that changed. The files end up in a folder shared by all the project's libraries: whoever uses more than one downloads once.

**A clearer map for towns.** ispra-idrogeo's map for a town's website now fills the window, with four tabs: people and assets exposed, landslides, data, AI assistants. And when ISPRA is slow it no longer hangs: after twenty seconds it says «not yet available». On 28 November a request had waited more than 280 seconds.

### The limits, said clearly

**The history's rain is radar only.** It underestimates heavy rain and changes instrument in 2018. The «Merging» of the past does not exist.

**The ARCO Data Hub is not a Department source.** It is run by a research foundation, with no service guarantee, and asks for an account. This is why in dpc-radar it is an optional extra: nothing else depends on it.

**The twins are a rule, not a fact.** No public data says whether an event and an inventory landslide are the same landslide.

**The thin inventory is a clue.** The ratio compares two jobs done by different bodies. Where it is low there may be little surveying, a wide hazard map, or both.

**The end of the day is a choice.** It holds for every landslide with no time, and every record declares it. It is not the hour of the landslide.

**The cause is the one written by whoever surveyed the landslide.** «Unknown» means «not said», not «not rain». Leaving those out of a study is a choice to declare.

**The number check ties a number to a sentence it knows.** A sentence in other words gets only the earlier check.

**The measurements must be redone.** The threshold measurement on radar rain published by Limen is from 23 November, with the 113 double landslides inside: it has to be run again. And the test with real questions to an assistant ran on the old servers, and was removed with them: it will have to be redone on [limen-agents](https://agentengineering.it/limen-agents/).

**It is not a warning system.** Neither the rain nor the landslides are. What counts is the [criticality bulletin](https://mappe.protezionecivile.gov.it/it/mappe-rischi/bollettino-di-criticita/) of the Civil Protection and of the Region.

### Why it is worth it

Sixteen years of radar maps are the memory of a country's rain. Seven hundred thousand landslides are the memory of its ground. Apart, one answers when and the other where. Joined at a point and an instant, they allow the question that matters: how much rain does it take, here, for the slope to come down.

In these two weeks no new landslide data arrived. What arrived are sentences the data allowed to write: these two landslides are probably the same one, this one only has a day and the time is a convention, rain set this one off according to whoever surveyed it, here the landslides mapped are few for the hazard drawn. They are small sentences, but they are now written next to the number.

---

**To go further:** the [dpc-radar site](https://agentengineering.it/dpc-radar/) and the [ARCO archive page](https://agentengineering.it/dpc-radar/api/arco/), the [ispra-idrogeo site](https://agentengineering.it/ispra-idrogeo/) and its [changelog](https://agentengineering.it/ispra-idrogeo/changelog/), the code on GitHub of [dpc-radar](https://github.com/agent-engineering-studio/dpc-radar) and [ispra-idrogeo](https://github.com/agent-engineering-studio/ispra-idrogeo), the [ARCO Data Hub](https://arcodatahub.com/). The first episode: [rain from the radars](/en/blog/pioggia-radar-protezione-civile-dpc-radar/). The page on [reuse in public administration](https://agentengineering.it/ispra-idrogeo/riuso/) (in Italian).

**Take part:** [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Radar data © Civil Protection Department; IT-DPC-SRI history and ARCO Data Hub by the Bruno Kessler Foundation in cooperation with the Department, CC BY-SA 4.0. Data © ISPRA — IdroGEO: IFFI inventory and events CC BY-SA 4.0, 2024 landslide hazard map and risk indicators CC BY 4.0. Counts of 28 and 30 November 2026, dpc-radar 0.7 and ispra-idrogeo 0.17. This article and the libraries are not affiliated with the Department, the Foundation or ISPRA.*
