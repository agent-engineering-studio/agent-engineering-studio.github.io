---
title: "What has changed in dpc-radar since the first episode"
description: "An update to the first episode of the Open Data series. The radar maps are not gone after five months: an archive keeps them since 2010. The history downloads in hours, not days. A new check finds numbers said of the wrong thing, and the library now does data only."
pubDate: 2026-11-29
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "civil-protection", "weather", "python"]
series: "opendata"
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: false
lang: "en"
---

The [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar/) of this series came out on 18 November and described version 0.3 of dpc-radar. Eleven days later the library is at 0.7. Four versions in under two weeks is a lot, and some of them change things that episode took for granted.

The most important one came from a reader. I had written that the Italian Civil Protection Department keeps its radar maps for about five months, and that what you do not save in time is gone. The reader told me it is not so: someone keeps every one of them, since 2010.

The reader was right. On 28 November I asked that archive for the rain map of 3 a.m. on 10 October, the night of Melito di Porto Salvo, and compared it with the one I had saved. They are the same, square by square.

This update tells what has changed, and what it means for whoever uses the data.

## In brief

- **The maps of the past can be read.** Since version 0.6 the library reads the ARCO Data Hub, which keeps the national radar maps from 2010 to a few minutes ago.
- **The 2010-2025 history downloads in hours.** Since 0.5 one command puts it on disk without going through the single 50 GB file.
- **Numbers are checked better.** Since 0.4 a new check finds true numbers said of the wrong thing, the kind of error the earlier check let through.
- **The reliability map is fairer.** Faulty rain gauges no longer fool it.
- **The server for assistants is gone.** Since 0.7 the library does data only, and the server lives in a separate module.

## The maps are not gone

The archive is called the **ARCO Data Hub**. It is run by Fondazione Bruno Kessler in Trento, on the Department's data, within the European project IT4LIA AI Factory. The licence is the same, CC BY-SA 4.0.

Rain intensity starts on 1 January 2010, the rain of the last hour in July 2018. On 28 November the newest map available was ten to twelve minutes old.

There is also something the Department's APIs do not give: the storm seen from above. **Reflectivity** is the strength of the echo that comes back to the radar, and says how much water is up there. **Echo top** says how high the storm reaches: at 13:40 on 28 November the highest point in Italy was at 6,740 metres. **Liquid water in the column** says how much liquid water there is above a point. These are the data that tell a violent storm before it unloads.

One difference matters more than the others. The Department's APIs are open to anyone. **This archive asks for a free account**, and a subscription to each dataset. That is why in the library it is an optional extra, and nothing else depends on it.

```bash
pip install "dpc-radar[arco]"
```

```python
from datetime import UTC, datetime
from dpc_radar.arco import ArcoClient

async with ArcoClient() as arco:   # account in ARCODATAHUB_USERNAME and ARCODATAHUB_ACCESS_KEY
    rain = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
print(rain.sample([(8.93, 44.41)]))   # millimetres in Genoa, or None
```

What comes back is the same object as the library's other maps. Everything that worked on today's rain works on the rain of seven years ago. A map of Italy reads in about half a second. Not to weigh on whoever offers the archive, a request stops at 288 maps, one day.

## The history in hours, not days

The first episode mentioned an archive of fifteen years of radar, 2010-2025, published by the same Foundation on Zenodo. It was a single 50 GB file that downloaded at 0.1 MB per second: days.

Since version 0.5 the library copies it file by file from an archive of ECMWF, the European weather centre, where each map arrives in about 0.14 seconds. `dpc-radar init --history` puts it on disk in a few hours, can be stopped and resumed, and from there reads with no network. The same command, with no options, downloads the «Merging» of the last few days, the rain corrected with rain gauges.

The files go into a single folder, shared with the project's other libraries. Whoever works with several libraries downloads once.

## Where it can mislead, again

The new data brought new traps.

**«No echo» is not «no data».** The first episode said a gap is not a zero. In the archive's maps there are two kinds of gap: the radar was not looking at that point, or it was looking and there was nothing. In the map of 13:50 on 28 November, 49.8% of the squares were out of the radar's sight, 48.9% were seen and empty, and only 1.3% had an echo. The library keeps the three cases apart. Before 30 April 2026, though, the archive wrote «no echo» as a weak echo, and in those maps the two cases can no longer be told apart.

**The history is not one series.** Up to 2017 the mosaic read about two thirds of the rain it reads since 2018. A trend that crosses that year compares two different instruments. And about one map in a thousand is broken, 752 of 1,039,785: the library reads it as «not measured».

**Two descriptions of the same data disagree.** The archive calls the rain of the last hour «adjusted with rain gauges». The Department serves the same maps under the name SRT1, which the library describes as «radar only». I do not know yet which description is right. I do know it is not the «Merging»: on ten episodes of 2026, three hours of this product come to between 43% and 118% of the «Merging» of the same hours. The README states it as an open doubt.

**There is no history of the «Merging» here either.** For past totals, the best data is still the data you save yourself, every night.

## The right number, said of the right thing

The first episode said that when the library writes the account of an event, every number in the text is compared with the data. That check verified that a number existed in the data. Not that it was said of the right thing.

To measure the problem I wrote ten answers by hand to five questions on the night of Melito, with known faults. The check of the time let through 8 wrong numbers out of 17, all of one kind: two true figures swapped, such as the «Merging» rain given as the radar's.

Since version 0.4 a second check reads the sentences of the account and ties each number to the fact it comes from. Two swapped figures, or a number rounded the wrong way, are refused.

Then I tried it on a model. Claude Opus 5.5 answered the five questions with 111 numbers: 110 right, none invented. The only one counted as swapped was a 95th percentile read as «the wettest 5%».

## The reliability map, corrected

The library gives every point in Italy a score: how well the radar agrees with the rain gauges. But a faulty gauge makes a right radar look wrong.

Since 0.4 the score leaves out the gauges that went wrong, and the areas around those that report rain under a dry radar most of the time. Around Foggia the score goes from 0.18 to 0.93. The reliable area is 643,792 km², 6,002 more.

One case shows the method well. A square near Verona had been reported as a fixed echo, clutter to be erased. Looked at hour by hour, it is real rain that moves, wet as often as the ground around it. It was not erased: the score says that there the radar reads about twice the «Merging».

## One thing less: the server for assistants

The first episode described an MCP server inside dpc-radar: a standard way to give an assistant such as Claude tools to read the rain. Since version 0.7 it is gone.

Nothing it did has disappeared. The tools were already methods of a class of the library, `Facts`, and they stay there: the rain at a point or over an area, the storms under way, the rain of the next hour, the official alert, how rare a rain is. The instructions the server gave the model are now a constant, `ANSWER_RULES`: numbers come from the maps, a gap is not a zero, nothing here is an alert.

The reason is order. The project has about ten libraries, and each had its own server: too many programs to start for one assistant. Now the libraries do data, and there is a single server for assistants, in [limen-agents](https://agentengineering.it/limen-agents/), the AI module of Limen. It calls these same functions.

## The limits, said plainly

**The ARCO Data Hub is not a Department source.** It is run by a research foundation, with no service guarantee, and asks for an account.

**The history is radar only.** It underestimates heavy rain, and changes instrument in 2018.

**The number check ties a number to a sentence it knows.** A sentence in other words gets only the earlier check.

**It is not a warning system.** What held in the first episode holds now: the official alert is the criticality bulletin.

## Why it is worth it

Sixteen years of maps are the memory of a country's rain. Whoever studies landslides can ask how much it rained before each dated landslide, and that is what the [episode on ISPRA](/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo/) does.

And this update exists because a reader corrected the previous episode. That is how open data should work: someone publishes, someone else knows one thing more, and everyone's work gets better.

---

**To learn more:** the [dpc-radar website](https://agentengineering.it/dpc-radar/), the [ARCO archive page](https://agentengineering.it/dpc-radar/api/arco/), the [code on GitHub](https://github.com/agent-engineering-studio/dpc-radar), the [ARCO Data Hub](https://arcodatahub.com/) and the [first episode](/en/blog/pioggia-radar-protezione-civile-dpc-radar/).

**Join in:** found a trap in the archive, or know which of the two descriptions of SRT1 is right? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Radar data © Dipartimento della Protezione Civile; archive by Fondazione Bruno Kessler in cooperation with the Department, CC BY-SA 4.0. This article and the library are not affiliated with the Department or the Foundation.*
