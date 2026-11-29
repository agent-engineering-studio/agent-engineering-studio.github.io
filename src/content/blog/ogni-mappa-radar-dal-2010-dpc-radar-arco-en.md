---
title: "Every radar map since 2010: the archive dpc-radar was missing"
description: "An update to the first episode of the Open Data series. The Italian Civil Protection radar maps now have three archives: the one you keep, fifteen years of history, and the ARCO Data Hub from 2010 to ten minutes ago. How they work, which to use, and how dpc-radar reads them. Plus, since 0.7, a library that does data only."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "civil-protection", "weather", "python"]
series: "opendata"
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: true
lang: "en"
---

In the first episode I wrote that the Italian Civil Protection Department keeps its radar maps for about five months, and that what you do not save in time is gone. Ten days later a reader told me in a comment that the maps are not gone at all: someone keeps every one of them, since 2010.

He was right. On 28 November 2026 I asked that archive for the rain map of 3 a.m. on 10 October, the night of Melito di Porto Salvo, and compared it with the one I had saved from the Department's API. They are the same, pixel by pixel.

This episode is about what that archive holds and how to read it with version 0.6 of dpc-radar. At the end, one thing the library no longer does since 0.7.

## The data in brief

The archive is called the **ARCO Data Hub**. It is run by Fondazione Bruno Kessler in Trento, on the data of the Civil Protection Department, within the European IT4LIA AI Factory project.

It holds the national radar maps, and it grows every five minutes. On 28 November the newest map was between ten and twelve minutes old.

The maps of rain intensity start on **1 January 2010**. The others start later: the rain of the last hour in July 2018, most other products in 2018, a few in 2022.

The licence is that of the Department's data, CC BY-SA 4.0. Whoever uses them credits "FBK in cooperation with Dipartimento Protezione Civile Nazionale".

One difference matters more than the rest. The Department's API is open to anyone, with no sign-up. **This archive asks for a free account**, and a subscription to each dataset you want to read. It also asks for fair use: before a large download, you tell them.

## What it really measures

There are two kinds of maps in it.

The first are the ones the library already read: how hard it is raining now, and the rain of the last hour. Here the archive adds time, not content.

The second are new. They do not measure rain on the ground, but the storm seen in height.

**Reflectivity** is the strength of the echo that comes back to the radar. It is measured in dBZ: the higher it is, the more water is up there. The archive gives it in two ways: the highest value of the whole column of air above a point, and the value at a fixed height, from 2,000 to 8,000 metres.

The **echo top** says how high the storm reaches. At 13:40 on 28 November the highest point over Italy was at 6,740 metres.

The **water in the column** says how much liquid water is above a point, in millimetres, if it all fell at once.

![The same hour of 10 October 2026 over Melito di Porto Salvo, in four maps: rain of the hour, strongest echo in the column, top of the echo, liquid water in the column](https://raw.githubusercontent.com/agent-engineering-studio/dpc-radar/main/docs/images/arco-four-readings.png)

*The night of Melito, at 02:00 UTC on 10 October 2026, read four ways from the ARCO archive: the rain of the last hour, the strongest echo of the column of air, how high it reaches, the liquid water it holds. In grey, where the radar was looking and nothing was there. Data: ARCO Data Hub, FBK with the Civil Protection Department, CC BY-SA 4.0.*

Last, one map leaves Italy: the reflectivity of all of Europe, in two-kilometre pixels, since July 2024. It shows the rain coming in from outside, where the Italian mosaic ends.

## Where it can mislead

Reading this archive taught five things.

**"No echo" is not "no data".** The first episode said that a gap is not a zero. Here there are two kinds of gap. One means the radar was not looking at that point. The other means it was looking, and nothing was there. In the map of 13:50 on 28 November, 49.8% of the pixels were out of the radar's sight, 48.9% were seen and empty, and only 1.3% had an echo. The library keeps the three cases apart.

**In older data that difference is lost.** Before 30 April 2026 "no echo" was written as zero dBZ. But zero dBZ is also a real, weak echo. In those maps the two cases cannot be told apart, and the library leaves them as they are.

**Time has no fixed step.** In 2010 rain intensity has a map every fifteen minutes, today one every five. The rain of the last hour has one map an hour until July 2020. If you find a map by counting steps, you get the wrong map. You have to ask the archive which ones exist.

**The rain of the last hour is not the "Merging".** I hoped this archive held the history of the rain corrected with the rain gauges. It does not. Over ten episodes between June and November 2026, three hours of this product added up to between 43% and 118% of the "Merging" of the same three hours. The history of the "Merging" does not exist here either: the only way to have it is still to save it every night.

**Two descriptions of the same data disagree.** The archive calls the rain of the last hour "adjusted with rain gauges". The maps are identical to the ones the Department serves under the name SRT1, which the library describes as "radar only". One of the two descriptions is imprecise, and I do not know which yet. The README says so.

## What you can build with it

Since version 0.6 the library reads the archive one map at a time.

```bash
pip install "dpc-radar[arco]"
```

The user name and the access key of the account go in two environment variables, `ARCODATAHUB_USERNAME` and `ARCODATAHUB_ACCESS_KEY`.

```python
import asyncio
from datetime import UTC, datetime

from dpc_radar.arco import ArcoClient

async def main() -> None:
    async with ArcoClient() as arco:
        # one hour of rain in 2019, over all of Italy
        rain = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
        # the newest reflectivity map: a few minutes old
        last = await arco.last("VMI")
        echo = await arco.frame("VMI", last)
    print(rain.sample([(8.93, 44.41)]))   # millimetres in Genoa, or None

asyncio.run(main())
```

What comes back is the same object as the library's other maps. So everything that already worked on today's rain works on the rain of seven years ago.

A map of Italy is read in about half a second, and the library downloads only that one: there is no need to copy the archive. To go easy on those who offer it, one request stops at 288 maps, a day's worth, unless you tell it to go further.

This makes three things possible that were not before.

**Looking at a past event.** The flood of a given day in 2019, the hailstorm of a summer: the map is there, and it is one line away.

**Knowing how rare a rain is with the same instrument that measures it.** Today the library compares the rain of now with eight years of intensity. With the rain of the last hour since 2018, the comparison can be made between like quantities.

**Describing a storm, not only its rain.** How high it is, how much water it carries. These are the data that tell a violent storm before it unloads.

## Three archives, and which to use

With version 0.6 the library reads the rain of the past from three archives. They differ in what they hold, in how you get them and in how far they can be trusted.

**Your own archive of the "Merging".** It is the only way to keep, over time, the rain corrected with the rain gauges, which the Department deletes after about five months and nobody keeps for you. You build it: `dpc-radar archive` downloads every night the maps it lacks, about 35 MB a day, and skips those already saved. It keeps two: the three-hour rain corrected with the gauges and the hourly rain of the radar alone. From those two it works out the rain of each single hour at a place: the gauges say how much fell in the three hours, the radar says how that rain was spread across them. Read this way, the night of Melito gives 47.4 millimetres in the hour to 01:00 and 63 in the hour to 02:00. Its one limit: it starts on the day you switch it on.

**The 2010–2025 history.** It is the IT-DPC-SRI archive that Fondazione Bruno Kessler published on Zenodo: fifteen years of the radar mosaic, a million maps. It was one 50 GB file that downloaded at 0.1 MB a second: days. Since version 0.5 the library copies it file by file from an ECMWF store instead, where each map comes in about 0.14 seconds: `dpc-radar init --history` puts it on your disk in a few hours, can stop and resume, and from there it is read with no network. Two warnings. It is radar only, so it under-estimates heavy rain. And it is not one series: until 2017 the mosaic read about two thirds of what it reads since 2018, so a threshold or a trend that crosses that year compares two different instruments. About one map in a thousand is broken, 752 of 1,039,785, and the library reads it as "not measured".

**The ARCO Data Hub.** It is the one this episode is about: from 2010 to a few minutes ago, with nothing to download, one map at a time, with an account. It covers the same years as the history and goes beyond them, and it adds the products that describe the storm in height. It does not hold the "Merging".

So which one. To know how much really fell in the last weeks, corrected with the gauges, you need your own archive. To study years of storms without depending on the network, the history on your disk. To look at any day, yesterday included, or at the products in height, the ARCO Data Hub. The three live in the library's own folder, shared with the other libraries of the project, and `dpc-radar init` downloads in one go what it takes to work offline.

## One thing less: the server for assistants

The first episode described an MCP server inside dpc-radar: a standard way to give an assistant like Claude tools to read the rain. Since version 0.7 it is gone.

Nothing it did has disappeared. The eight tools were already methods of a class of the library, `Facts`, and they stay there: the rain at a point, over an area, the storms under way, the rain of the next hour, the official alert, how rare a rain is, which radars are on. Every answer still says which map it comes from. The instructions the server gave the model are now a constant of the library, `ANSWER_RULES`: numbers come from the maps, a gap is not a zero, nothing here is an alert.

```python
from dpc_radar import RadarClient
from dpc_radar.facts import ANSWER_RULES, Facts

async with RadarClient() as radar:
    print(await Facts(radar).rain_at(15.55, 38.19, hours=3))  # Messina, last three hours
```

The reason is order. The project has ten libraries, and each had its own server: ten programs to start and configure for a single assistant. Now the libraries handle the data. The server for assistants will be a single one, in Limen's AI module, and will call these functions: it is being built. Meanwhile, whoever used `dpc-radar mcp` can build their own on `Facts` in a few lines.

## The limits, stated plainly

**It is not a source of the Department.** A research foundation runs it. There is no service guarantee, and the pages do not say it is an official distribution.

**It needs an account.** It is the only part of dpc-radar that does not work without signing up. That is why it is an optional extra: nothing else in the library depends on it.

**It does not hold the "Merging".** For rain totals of the past, the best data are still the ones you saved yourself.

**The maps of Europe are not rain.** They are reflectivity, on another grid. They do not compare with the Italian maps as they are.

**It is not a warning system.** What held in the first episode still holds: the official warning is the criticality bulletin.

## Why it is worth it

Sixteen years of maps are a country's memory of its rain. Those who study landslides can ask how much it rained before each dated landslide. Those who train a forecasting model have something to train it on. Those who run a town can compare yesterday's storm with those of the last years.

This episode exists because a reader corrected the one before. That is how open data should work: someone publishes, someone else knows one thing more, and everyone's work gets better.

---

**To go deeper:** the [reference page of the module](https://agentengineering.it/dpc-radar/api/arco/), the [code on GitHub](https://github.com/agent-engineering-studio/dpc-radar), the [ARCO Data Hub](https://arcodatahub.com/) and the [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar).

**Take part:** have you found a trap in the archive, or do you know which of the two descriptions of SRT1 is the right one? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Radar data © Dipartimento della Protezione Civile; archive by Fondazione Bruno Kessler in cooperation with the Department, CC BY-SA 4.0. This article and the library are not affiliated with the Department or the Foundation.*
