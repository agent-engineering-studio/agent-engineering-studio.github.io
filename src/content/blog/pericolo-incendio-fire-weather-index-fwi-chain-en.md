---
title: "How ready a forest is to burn: the fire weather index, day by day"
description: "Seventh episode of the Open Data series. What the Fire Weather Index measures, which open weather it can be computed from, where it can mislead, and what you can build with the open fwi-chain library, including a page for a municipality that says what moved the index."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "fwi-chain", "wildfires", "fire-weather-index", "weather", "python"]
series: "opendata"
project:
  name: "fwi-chain"
  repo: "https://github.com/agent-engineering-studio/fwi-chain"
  docs: "https://agentengineering.it/fwi-chain/"
draft: true
lang: "en"
---

On 14 October 2026, at Montegiordano, on the Ionian coast of Calabria, a calculation said the forest was as ready to burn as in midsummer: index 50, where the class "extreme" begins. It was not true. In the month before, between 35 and 45 millimetres of rain had fallen there. The calculation had seen 9. Done again with the measured rain, the index came down to 26.

That index is the **Fire Weather Index**, FWI. In the fifth episode we saw fires from a satellite, once they are burning. This episode is about before: how far the weather has prepared the ground.

## The data in brief

Here the data is not an archive to download. It is a calculation, and the real data is the weather you feed it.

The calculation was published in 1987 by the Canadian Forest Service, in a report by C.E. Van Wagner. It is used in many countries. In Europe it is published every day by **EFFIS**, the European Forest Fire Information System of Copernicus.

It asks for four numbers a day, read at noon: temperature, air humidity, wind, and the rain of the previous 24 hours. Anyone with a weather station has them. Anyone without can take them from an open source. **Open-Meteo** offers an API with no key, free for non-commercial use up to 10,000 calls a day, with hourly weather since 1940: it is the ERA5 reanalysis of Copernicus, that is, past weather rebuilt with a model. Regional networks, where they publish their stations, are closer to the place.

The **fwi-chain** library does the calculation and nothing else. It downloads nothing, it has no dependencies, it does not even read the clock: the caller tells it the day.

## What it really measures

The index does not measure fire. It measures how dry the things that can burn are, and how much the wind would help.

It keeps three accounts of moisture, one for each layer of the ground. It calls them **codes**. The first is the needles and leaves on the surface: it dries and wets in less than a day. The second is the layer below, with a memory of about 12 days. The third is the deep, compact layer: it remembers about 52 days. It is the drought code.

![Three curves: after rain the surface code recovers in a few days, the deep one stays low for weeks](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/memory.svg)

*The three codes after rain: the surface forgets quickly, the deep layer does not. Computed by fwi-chain on a constructed season, not an observed one.*

The word that matters is **memory**. Today's value is computed from yesterday's. That is why the library is called a "chain": each day is a link, and if one is skipped the chain changes.

From the three codes and the wind come three more numbers, and the last is the FWI. EFFIS divides it into six classes, the same for all of Europe: low below 11.2, then moderate, high from 21.3, very high from 38, extreme from 50 and very extreme above 70. The last class was added in 2021.

## Where it can mislead

**The wrong rain leaves the chain in summer.** This is the Montegiordano case. The weather came from a model with a grid of about 9 kilometres, which does not see thunderstorms. The drought codes come down only when it rains: without that rain they had stayed in September. The library redoes the last days with the measured rain, keeping the temperature, humidity and wind already used. Where the measurement is missing, the earlier rain stays: a hole in the data is not a dry day.

**A chain that has just started says nothing.** It starts from three standard values, the same for everyone. The drought code takes weeks to forget them. In a season constructed for the documentation, restarting from scratch on 1 July reads an FWI up to 48 points lower, for weeks. This is why the state must be saved every day, and why the library hands it to you instead of hiding it.

![Two FWI curves in summer: the one restarted in July stays far below the one that carries its state from April](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/restart.svg)

*The same summer computed twice: with the state carried from April, and restarting on 1 July. A constructed season, not an observed one.*

**A state too old is not a state.** If the weather is missing for many days, resuming from the old state invents a history. Limen, the system the library came from, had a limit: past that many days, start again. Moving the code into the library, we found that the daily update kept the state up to twice the limit. With a limit of 7 days, a state 10 days old got through. There is now a function that discards it on the right day, and a case in the benchmark that checks it.

**The hour matters.** "Noon" is the sun's, which in Italy falls around 11 universal time. In Limen, reading the weather at that hour instead of an hour later, the mean gap from the FWI of Copernicus came down from 3.2 to 1.3 points too high, and the days in the same class rose from 51 to 56%. It was measured between 15 September and 14 October 2026.

**A missing hour is not a dry hour.** A model's weather comes hour by hour, and the noon reading has to be taken from it. Limen took the nearest hour, however far: in one test case, 5 in the morning counted as noon. And it summed the rain of the hours that were there, so a missing hour counted as an hour without rain. Since version 1.3 the library takes this reading itself, and always says which hour it read and how many hours of rain are missing. How far from noon to accept, and how many missing hours, is up to the user: there is no default.

**The same number does not mean the same everywhere.** An FWI of 30 is an ordinary August day in Sicily and a rare day in the Alps. The class is a convention. To know whether a value is unusual in a place you need its history: the library sums up years of chain in 21 numbers per month and says where today's value falls.

## What you can build

It installs with one line, and brings nothing else with it.

```bash
pip install fwi-chain
```

With each day's noon weather, and the last state you saved, the update is one call:

```python
from datetime import date
from fwi_chain import STANDARD_PARAMS, catch_up, effis_class

# weather: one NoonObservation per day; a day with no data is simply absent
days = catch_up(weather, date(2026, 7, 20), start=saved_state,
                params=STANDARD_PARAMS, max_gap_days=7)
today = days[-1]
print(today.outputs.fwi, effis_class(today.outputs.fwi))   # the number and the EFFIS class
save(today.point)                                           # the state for tomorrow
```

On top of this there are three uses.

**Knowing what moved the index.** This is what is new in this version. In the test series that has gone with the calculation for decades, 48 days in Canada in 1985, on 7 May the index goes from 21.7 to 52.6. The library divides those 30.9 points: 18.0 from the wind, up from 12 to 27 kilometres an hour; 11.1 from drier air, from 33 to 17% humidity; 0.6 from the temperature. And 1.2 from memory: even with the same weather as the day before the index would have risen, because what is drying keeps drying. The parts add up to the total.

![Horizontal bars: the chain's memory +1.2, wind +18.0, humidity +11.1, temperature +0.6, rain 0](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/blog/what-moved-en.png)

*What moved the index on 7 May 1985. Data: the test series of the cffdrs package, from Van Wagner and Pickett (1985).*

**A page for a public body.** The project includes a **fire danger diary**, in Italian, with the design kit of the Italian public administration. The body pastes the weather of one place, one row per day. The page shows the chain, the class of each day and, for a chosen day, what moved it. It marks the days when the chain is still spinning up. It downloads no weather, shows no fires and no perimeters, and makes no forecast.

![The diary page: for 15 July 2025 the bars of memory, wind, humidity, temperature and rain](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/diario-che-cosa-ha-mosso.png)

*The diary open on the sample that comes with it: Gioia del Colle, 15 July 2025, the index from 46.3 to 66.6, mostly from the wind (+25.9 points). Weather rebuilt by the ERA5 reanalysis, distributed by Open-Meteo (CC BY 4.0): a model, not a station.*

**An AI assistant that does not invent the numbers.** The library also gives its answers as data, for an assistant such as Claude: they are Python functions, in `fwi_chain.facts`, such as `walk_readings_facts` and `explain_day_facts`. The rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. There is one rule: the numbers come from the calculation; the model may explain them, never invent them. A check of the text, `check_answer` in `fwi_chain.check`, finds numbers that are invented, rounded wrong or in the wrong unit, such as "27%" where the wind was 27 kilometres an hour. It is tested on eight answers written on purpose: the four correct ones pass, and in the four wrong ones it finds the errors put there.

## The limits, stated plainly

**A fire weather index is not an alert, and not a forecast of fires.** It says how easily a fire would start and run, not that there will be one. In Italy the Civil Protection Department issues a bulletin every day, by province, on three levels; in Europe the reference is EFFIS.

**It does not see the fuel, the slope, the ignition.** A meadow and a pine wood with the same weather have the same index.

**It does not give the same digits as the reference implementation, and until yesterday we said it did.** The documentation claimed the library was verified against cffdrs, the reference package in R, to nine decimal places. That was not accurate: those values were our own. Measured on the 48 test days, the difference reaches 0.25 FWI points. The cause is known: two constants printed differently in the program of 1985 and in the report of 1987. With those two constants changed, the digits agree: since version 1.4.0 that is an option, for whoever wants cffdrs's digits. The default stays the report. The danger class is the same on all 48 days. The documentation has been corrected, and the comparison now runs on every change. The cffdrs test files are no longer in the repository: they are under the GPL-2 licence, and the library is Apache-2.0. The benchmark downloads them from a fixed address and refuses a file different from the one recorded. With no network the comparison reads "skipped", never "passed".

![Two FWI curves on top of each other for 48 days and, below, their difference, never above 0.25 points](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/blog/against-cffdrs-en.png)

*fwi-chain and cffdrs on the same 48 days. Data: the test series of the cffdrs package.*

**No comparison with a real fire, here.** The benchmark says the calculation is done right, not that the index catches fires. That comparison, with the FWI of Copernicus and the perimeters of EFFIS, is made in Limen.

**The day-length tables are the Canadian ones, for 46° of latitude.** Limen uses them for all of Italy, from 36 to 47 degrees: it is an approximation. Far from there they must be replaced. And the chain does not stop in winter: when to restart it is the user's choice.

## Why it is worth it

The calculation is almost forty years old and public. The weather to feed it is open. What was missing was small: a version that a municipality, a school or a programmer could read line by line, run without installing anything else, and question. Not only "how high is the index", but "why is it higher today than yesterday".

A number that explains itself is easier to discuss than a colour on a map.

---

**To go deeper:** the [fwi-chain site](https://agentengineering.it/fwi-chain/), the [code on GitHub](https://github.com/agent-engineering-studio/fwi-chain), the [seven notebooks](https://github.com/agent-engineering-studio/fwi-chain/tree/main/notebooks), the [benchmark](https://agentengineering.it/fwi-chain/benchmark/), the [fire danger diary](https://github.com/agent-engineering-studio/fwi-chain/tree/main/app) and the page on [reuse in the public administration](https://agentengineering.it/fwi-chain/riuso/) (in Italian).

**Take part:** do you have a weather station, years of data for your area, or a day when the index does not add up? Tell us in the [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*The calculation: Van Wagner C.E. (1987), Development and structure of the Canadian Forest Fire Weather Index System, Forestry Technical Report 35. The test series: the cffdrs package, from Van Wagner and Pickett (1985). The danger classes: EFFIS, Copernicus. This article and the library are not affiliated with the Canadian Forest Service, Copernicus or the Italian Civil Protection Department.*
