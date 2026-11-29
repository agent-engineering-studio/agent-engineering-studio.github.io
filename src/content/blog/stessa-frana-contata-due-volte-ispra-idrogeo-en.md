---
title: "The same landslide, counted twice: what changed in ispra-idrogeo"
description: "An update to the episode on the ISPRA IdroGEO data. Landslides that sit in two archives, places where the inventory is thin for the hazard mapped, the time to give a landslide that only has a day, what set it off, a clearer map for towns, and a library that now does data only."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "ispra-idrogeo", "ispra", "landslides", "hydrogeological-hazard", "python"]
series: "opendata"
project:
  name: "ispra-idrogeo"
  repo: "https://github.com/agent-engineering-studio/ispra-idrogeo"
  docs: "https://agentengineering.it/ispra-idrogeo/"
draft: true
lang: "en"
---

On 28 November 2026 I counted Italy's landslides dated to the day since 2018, with a point on the map. There were 3,143. Then I took out the ones that appeared twice, once in the inventory and once in the archive of events. 3,030 were left.

One hundred and thirteen landslides counted twice, 3.6%. It is not a number that changes the story. But anyone checking a rainfall threshold on those landslides was giving them double weight, without knowing.

This is an update to the [episode on ispra-idrogeo](/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo/), the open library that reads ISPRA's data on landslides and hazard. Since then the library went from version 0.10 to 0.17. Here are the things the data taught me, and what changed for those who use it.

## The data in short

The data is the same: the Italian Landslide Inventory (IFFI), with 721,457 landslides, the hazard maps and the risk indicators, published by ISPRA on the IdroGEO platform. The licences did not change: inventory and events CC BY-SA 4.0, the 2024 hazard map and the indicators CC BY 4.0.

What changed is what the library can say on top of that data. In the first episode two things were not measured: whether an event and a landslide of the inventory are the same landslide, and how complete the inventory is. Neither has become a measurement. For both, though, there is now a clue computed from the data, with its limit written next to it.

## What it really measures

**Two archives, few landslides in common.** ISPRA keeps dated landslides in two places: the inventory and a smaller archive of events. The published events do not carry the code of the landslide in the inventory, so nothing says they are the same thing.

The library now pairs them by a simple rule: both dated to the day, at most one day apart, at most one kilometre apart. On 28 November it found **120 pairs**, 115 since 2018, among 1,621 inventory landslides dated to the day and 1,710 events.

The result that matters is the other one: the two archives almost always hold different landslides. I looked at the 1,641 events whose point is known to one kilometre. For 52% the inventory has no landslide within that distance. For 16% it has one. For 32% it has more than one, and nobody can say which.

**Landslides mapped per kilometre of hazard.** The second question was: do few landslides in a place mean little hazard, or little surveying? There is no reference archive to answer. But one comparison is possible. The hazard maps are drawn by the river basin authorities, the inventory is filled in by the Regions: two different jobs on the same land.

So the library divides the landslides mapped by the square kilometres in high or very high landslide hazard. In Italy that is **25 landslides per square kilometre**. In Sardinia 0.9. In Puglia 1.4. Among provinces it goes from 0.8 to 422.

Where the ratio is under a fifth of Italy's, the library says so: a low density here may mean that little was surveyed. It happens in 3 Regions, 13 provinces out of 107 and 835 municipalities out of 7,899.

![The Mappa dei dati open on Cagliari, Landslides tab: 50 landslides mapped, none dated, and the note on the thin inventory in the province](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-cagliari-affidabilita.jpg)

*The "Frane" tab for Cagliari: 2.9 landslides mapped per km² of hazard land in the province, against 25 in Italy. Data: ISPRA IdroGEO, IFFI CC BY-SA 4.0, indicators CC BY 4.0.*

## Where it can mislead

**A municipality alone misleads.** The first version judged each municipality by its own ratio. It flagged 646 of them, Sarno included: 53 landslides mapped, but only 3.1 per square kilometre of hazard land. Sarno is not poorly surveyed, though. 43% of its land is in hazard, and its map is wide. The ratio followed the shape of the map, not the survey.

Now a municipality is judged by its province. The province of Salerno has 28.4 landslides per square kilometre of hazard land, more than Italy: no note for Sarno. Cagliari is the opposite case: the municipality has 39.1, but the province 2.9. The note appears.

**A pair is not a proof.** Two landslides of the same storm on the same slope fall on the same day, less than a kilometre apart. The rule pairs them as if they were one. This is why the library calls them "twins" and not "duplicates", and leaves the choice of dropping them to whoever uses it.

**A landslide with a day has no hour.** To compare a landslide with the rain you need an instant. Most dates only give the day. Every program chose on its own: some noon, some midnight. Now there is one rule, the same in every library of the project: a landslide with no time stands at the **end of its day, Rome time**. The landslide of 3 October 2020 becomes 22:00 UTC of that day.

It is the last moment it can have happened. The limit is written down: if the landslide came down at three in the morning, the afternoon rain is counted even though it fell later.

**What set a landslide off.** For many dated landslides the inventory also records the cause, and which of the causes triggered it. Since version 0.16 the library reads it: rain, earthquake, works, other, or unknown. On 28 November, 43% of the landslides dated to the day marked a triggering cause, and in four cases out of five it was rain. The events of the other archive have none. The reading is done with a table of codes, not with a model. Two traps are written next to it: the same field is sometimes true and false, sometimes the text "true" and "false", and one code, 65, is not in the code list.

It matters to whoever checks a rain threshold. A landslide set off by an earthquake or a dig says nothing about rain, and can now be left out of the count.

**A true number said of the wrong thing.** In the first episode I wrote that the check on an AI assistant's text verifies that a number exists in the data, not that it is said of the right thing. "Bari has 4,038 residents" passed, because 4,038 exists: it is the people in flood hazard. Now a second check reads what the number is about. On 18 answers labelled by hand, the first check found 0 swaps out of 6. With the second, 5 out of 6, and no false alarm on the 8 good answers.

## What you can build

```bash
pip install ispra-idrogeo
```

The dated landslides, without the twins, each with its instant:

```python
from datetime import date

from ispra_idrogeo import IdroGEO
from ispra_idrogeo.dated import dated_landslides, instant_utc

async with IdroGEO() as idrogeo:
    landslides = await dated_landslides(
        idrogeo,
        since=date(2018, 1, 1),
        max_interval_days=1,  # only dates known to the day
        drop_twins=True,      # a landslide in two archives counts once
    )

for landslide in landslides[:3]:
    print(landslide.start, instant_utc(landslide))  # the day, and the instant in UTC
```

Four things changed for those who build.

**Plain records.** Every dated landslide also comes as a record of basic types only, with sixteen fixed keys, and as an event of a schema shared with the other libraries of the project. A program can join ISPRA's landslides with the radar's rain without knowing the classes of either. A test checks that the library imports none of the others: each one stands alone.

**Everything in one command.** `idrogeo init` downloads the national data needed to work offline, and asks again only for the files ISPRA has changed.

**A clearer map for towns.** The map for a town's website now fills the window. Next to it stay the two predisposition classes, and the rest is in four tabs: people and assets exposed, landslides, data, AI assistants. The last one explains how to ask an assistant the same questions. The page itself uses no model: it only shows the data. And when ISPRA is slow it no longer hangs: it reads Italy once an hour, and after twenty seconds says "not yet available" instead of making you wait. On 28 November a request had waited more than 280 seconds.

**No more server for assistants.** The first episode described an MCP server inside the library: nineteen tools an assistant such as Claude could call. Since version 0.17 it is gone. The library handles data only, and those nineteen readings are Python functions, in `ispra_idrogeo.facts`, each with the source and the time of the reading. Next to them are the rules to give the model, `ANSWER_RULES`, and the check on the numbers of a text, `check_answer`. The server for assistants will be a single one for all the project's libraries, in Limen's AI module, and will call these functions: it is being built. There is a cost: the test with real questions, the 23-cent one, ran on the old server and was removed with it. It will have to be run again on the new one.

```python
from ispra_idrogeo import IdroGEO
from ispra_idrogeo.facts import ANSWER_RULES, landslides_near

async with IdroGEO() as idrogeo:
    nearby = await landslides_near(idrogeo, 40.74, 13.90, radius_m=1000)  # Casamicciola
```

## The limits, said clearly

**The twins are a rule, not a fact.** No public data says whether an event and a landslide of the inventory are the same landslide. The list of what is not measured still says so.

**The thin inventory is a clue.** The ratio compares two jobs done by different bodies. Where it is low there may be little surveying, a wide hazard map, or both. It does not measure how complete the inventory is.

**The end of the day is a choice.** It holds for every landslide with no time, and every record declares it. It is not the hour of the landslide.

**The rain measurements must be redone.** Limen, the project that joins rain, thresholds and hazard, already uses the landslides without the twins. Its published measurement of the threshold on radar rain is from 23 November, though, with the 113 double landslides inside. It has to be run again.

**The assistant test is gone.** Until the new server, no measure says how well an assistant answers with these functions.

**It is not a warning system.** As before: no rain, no alert. What counts is the criticality bulletin of the Civil Protection Department and of the Region.

## Why it is worth it

A public inventory is worth more when you know how far to trust it, place by place. This month I added no data: I added four sentences the data allowed me to write. These two landslides are probably the same one. Here the landslides mapped are few for the hazard mapped. This landslide only has a day, and its hour is a convention. This landslide was set off by rain, according to whoever mapped it.

They are small sentences. But whoever studies a rainfall threshold in Sardinia, or prepares the civil protection plan in Cagliari, now finds them written next to the number.

---

**To go further:** the [ispra-idrogeo site](https://agentengineering.it/ispra-idrogeo/), the [code on GitHub](https://github.com/agent-engineering-studio/ispra-idrogeo), the [changelog](https://agentengineering.it/ispra-idrogeo/changelog/) and the [first episode](/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo/).

**Take part:** do you know a municipality where the note on the thin inventory is wrong? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Data © ISPRA — IdroGEO: IFFI inventory and events CC BY-SA 4.0, 2024 landslide hazard map and risk indicators CC BY 4.0. Counts of 28 November 2026, library 0.17. This article and the library are not affiliated with ISPRA.*
