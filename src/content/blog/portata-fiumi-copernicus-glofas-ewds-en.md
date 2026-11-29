---
title: "Is the river high? River discharge according to Copernicus, and the flood the model does not see"
description: "Eighth episode of the Open Data series. What GloFAS, the river model of Copernicus, measures, where it can mislead, and what you can build with the open glofas-ewds library. With a limit measured on 41 Italian floods: flash floods are not in it."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "glofas-ewds", "copernicus", "floods", "rivers", "python"]
series: "opendata"
project:
  name: "glofas-ewds"
  repo: "https://github.com/agent-engineering-studio/glofas-ewds"
  docs: "https://agentengineering.it/glofas-ewds/"
draft: true
lang: "en"
---

On 16 May 2023, at Faenza, the river model of Copernicus gives the Lamone 162.7 cubic metres per second. The flood that model expects once in twenty years, at that place, is 112.1. The flood of Romagna is in the model, and it is huge.

On 15 September 2022, at Senigallia, the Misa breaks its banks after a few hours of storm. The same model, in those days, gives the Misa **0.4 cubic metres per second**. The flood it expects once in two years, there, is 33.4. That flood is not in the model.

This episode is about an open dataset that answers one question well, "is the river high?", and another one badly. Knowing which one you are asking is everything.

## The data in brief

The dataset is **GloFAS**, the Global Flood Awareness System. It is produced by the Copernicus Emergency Management Service. For every river on Earth it computes the **discharge**: how much water passes in one second, in cubic metres.

It comes out every day, with a forecast for the days ahead. The history starts in 1979. You download it from the **Early Warning Data Store**, the Copernicus archive for early warnings: you need a free account, you accept the licence of each dataset once, and every request waits in a queue, often for minutes.

There is a second door, with no account. **Open-Meteo** serves the same numbers, point by point, with no key. It is a third party, with its own licence (CC BY 4.0, non-commercial use) and a cap of 10,000 calls a day. Its history starts on 1 January 1997. The source of record stays Copernicus.

The flood thresholds, the discharge expected once in 2, 5 and 20 years, are not in the archive. The European weather centre ECMWF publishes them, as three public files of 173 megabytes each.

Whoever publishes data derived from GloFAS must say so: "Contains modified Copernicus Emergency Management Service information".

## What it really measures

GloFAS measures nothing. It is a **model**: it takes the rain, lets it run over a map of the land and computes how much water reaches each place. No instrument is in the river.

The map is a **grid**: squares of 0.05 degrees, about 5 kilometres across. For each square, which we call a cell here, the model gives one number a day: the **mean** discharge of that day.

Hence the first rule. A number alone says nothing. On 27 November 2026 the model gives 10.7 cubic metres per second to the Lamone at Faenza and 1,526.6 to the Po near Ferrara. Which of the two is high? The library compares each river with its own history. At Faenza those 10.7 are higher than 86 days in 100 of the last five years, and are 0.76 times the Lamone's ordinary high flow, which is 14. At Ferrara the 1,526.6 are 0.52 times that of the Po. The Lamone was the higher one.

The second rule is about thresholds. For the cell of the Lamone at Faenza the 2-year flood is 49.2 cubic metres per second, the 5-year flood 76.6, the 20-year flood 112.1. They are thresholds of the model's world, not of the real river: they are for reading the model's numbers, not for comparing them with a gauge.

## Where it can mislead

**The cell under the town is not the river.** On the Toce, near Candoglia, the cell under the point carries 16 cubic metres per second. The one beside it, to the west, carries 147. Same river, five kilometres, a factor of nine. The library looks for the river among the cells around a place, using the 2-year flood of each cell.

![A grid of 49 cells around the Toce near Candoglia: the cell under the point reads 16, the one beside it 147](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/cells-light.png)

*One river, 49 cells. In each cell the ordinary high flow of the Toce near Candoglia, November 2024 to October 2026. Data: GloFAS 4, Copernicus Emergency Management Service, via Open-Meteo.*

This search can be wrong too. It looks for the largest river within 10 kilometres. At Campi Bisenzio it finds the Arno, which flows 5 kilometres to the south with a 2-year flood of 349.9. The Bisenzio, under the town, has 32.4. This is why the library always says how far away it found the river, and takes a smaller radius.

**Two services call the same cell by two names.** The numbers Open-Meteo returns for a point are the ones Copernicus labels one cell further east. We measured it on 28 points in Italy: with the shift 28 of 28 match, without it 0 of 28. On the Toce that is 2 cubic metres per second against 22. No error tells you. The library checks it again every week against the real services.

**The mean of a day does not hold a flash flood.** We took 41 known Italian floods, from 2000 to 2024, and asked of each: in the days of the flood, in the cell of the river, did the model reach its own 2-year flood? For floods from days of rain the answer is yes in **25 cases of 28**. For floods from a storm of a few hours, in **4 of 13**.

![Two charts side by side: the Lamone at Faenza in May 2023 goes over the 20-year flow, the Misa at Senigallia in September 2022 stays flat under the 2-year flow](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/blog/two-floods-en.png)

*On the left days of rain over the whole of Romagna, on the right a few hours of storm on a small basin. Data: GloFAS 4, Copernicus Emergency Management Service, via Open-Meteo; thresholds ECMWF.*

At Senigallia the river is in the model: in the same cell the flood of 3 May 2014 reads 41.2, which is 1.23 times the threshold. It is that storm that is missing. A daily mean, on a cell of 5 kilometres, fed with rain that is coarser still, cannot hold a few hours of downpour on a small basin. And no threshold finds a flood that is not in the data.

![A chart with 41 points: the blue ones, days of rain, are almost all above the line of the 2-year flow; the orange ones, storms of a few hours, almost all below](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/blog/floods-en.png)

*Each point is a known flood. Above the line, the model holds it. Data as above.*

**One forecast over the threshold is the weakest alarm there is.** The GloFAS forecast is not one: it is 51 scenarios, computed every day with slightly different weather. Three scenarios over the 2-year flood and forty scenarios over it are different news. The library counts them, and counts for how many days in a row the forecast said the same. With a single forecast stored, the answer is "not known", not zero.

## What you can build

The library installs with one line. Two commands are enough for the river of a town, with no account.

```bash
pip install "glofas-ewds[netcdf]"
glofas-ewds init --place "Faenza,11.88,44.29"   # finds the river, downloads the data
glofas-ewds facts faenza --about forecast       # the forecast peak, with source and age
```

The first command downloads the official thresholds once, about 520 megabytes, finds the cell of the river and downloads five years of history and the forecast. Everything stays on disk. From Python:

```python
from glofas_ewds import Facts, Store, local, trust

folder = local.data_folder()
files = local.download_thresholds(folder)                    # 520 MB, once
place = local.locate("Senigallia", 13.215, 43.713, files)    # the cell of the river
local.fill_from_open_meteo([place], years=5)                 # history and forecast
Store(folder).save(place)

trust(place.river).level                    # 'poor': a small river
Facts(Store(folder)).forecast("senigallia")     # peak, day, scenarios, age of the data
```

For every river the library gives a **trust level**, with the count of known floods behind it. On a small river like the Misa it says "poor", and writes why: on rivers of that size the model saw 5 floods of 5 from long rain and 4 of 11 from storms.

There is a **page for the site of a municipality**, in Italian and in English, built with Bootstrap Italia, the design kit of Italian public bodies: the nearest river, its discharge against its own history, the forecast peak. It reads data already downloaded, because a public page cannot wait for the Copernicus queue, and it says first how old they are. It starts with `docker compose up`.

And there is the part for **AI assistants**. The rule is one: the numbers come from the data, a model may explain them, never invent them. The `Facts` class, in `glofas_ewds.facts`, answers only with computed numbers, each with its source and its age. The rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. A check, `Facts.check_text`, refuses a text that holds numbers absent from the data. We tested it on 15 faults written on purpose: it finds the 10 numbers that are invented or wrongly rounded, and none of the 5 real numbers said of the wrong thing.

Four [notebooks](https://github.com/agent-engineering-studio/glofas-ewds/tree/main/notebooks), saved with their results, redo all of this step by step.

## The limits, stated plainly

The count of the 41 floods is made on the **reanalysis**: the model run again with the weather as it was later known. It says what the model can hold of an event. It does not say what was forecast in those days: that needs the archive of past forecasts, and we have not used it yet.

The floods are 41, all Italian, and only three in the south. They are few: read the counts, not percentages.

The model does not know about dams. Two of the three near misses on long rain are on the Tiber, at 0.86 of the threshold, and on the Adige, at 0.85: two rivers regulated upstream.

Nobody has measured yet how often a peak confirmed by many scenarios is followed by a real flood. The count of scenarios is for ranking alarms, not for giving a probability.

And above all: a model's discharge **is not an alert**. The official alert is the bulletin of the civil protection. On a small stream, in heavy rain, this number can stay still while the water is already in the street.

## Why it is worth it

For a large river and days of rain, GloFAS is a good witness: 16 floods of 18. It is open, it covers the whole world and it gives a week of notice. A town on the Po or on the Arno can look at it every morning.

For a small stream the opposite holds, and it is just as useful: knowing that this dataset is not enough there, and that you need the radar rain and the rainfall thresholds of the earlier episodes.

A dataset that says where it does not see is more useful than one that seems to see everywhere.

---

**Read more:** [the repository](https://github.com/agent-engineering-studio/glofas-ewds), [the documentation](https://agentengineering.it/glofas-ewds/), [the 41 floods one by one](https://agentengineering.it/glofas-ewds/benchmark/), [the notebooks](https://github.com/agent-engineering-studio/glofas-ewds/tree/main/notebooks).

**Join in:** [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Discharge: GloFAS, Copernicus Emergency Management Service, CEMS-FLOODS licence; also served by Open-Meteo (CC BY 4.0). Thresholds: GloFAS v4 flood thresholds, ECMWF. Contains modified Copernicus Emergency Management Service information 2026.*
