---
title: "How hard did it shake here? INGV's ShakeMaps"
description: "Tenth episode of the Open Data series. What an INGV ShakeMap says, how far the number at a point can be trusted, where it can mislead, and what you can build with the open ingv-shakemap library."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "ingv-shakemap", "ingv", "earthquakes", "python"]
series: "opendata"
project:
  name: "ingv-shakemap"
  repo: "https://github.com/agent-engineering-studio/ingv-shakemap"
  docs: "https://agentengineering.it/ingv-shakemap/"
draft: true
lang: "en"
---

On 24 August 2016, at 3:36 in the morning, the ground shook at Amatrice. INGV's ShakeMap says that in the centre of the town the ground acceleration reached 0.486 g, almost half the force of gravity. One kilometre away a station, AMT, recorded 0.868 g.

They are two different numbers for the same place, and both are right. One is an instrument at a point. The other is an estimate on a grid.

Magnitude says how big an earthquake was. It does not say how hard your house shook. That is why a second piece of data exists, public and free, that almost nobody looks at: the ShakeMap. It is the data of this episode.

## The data in brief

Italy's National Institute of Geophysics and Volcanology (INGV) publishes two things we need here.

The first is the **earthquake catalogue**: every event with its date, magnitude, depth and epicentre. It starts in 1985 and is updated continuously.

The second is the **ShakeMap**. After every significant earthquake INGV computes how hard the ground shook at every point around the epicentre, on a grid whose step is usually about 900 metres. For each map it publishes four files: the grid of values, the grid of the uncertainty, the list of the stations it used, and a short record with the version.

No account and no key are needed. The catalogue data is under CC BY 4.0: whoever uses it credits INGV. The ShakeMap site states no licence of its own (checked on 28 November 2026): we credit INGV in the same way.

Two limits to know at once. **Not every earthquake has a map**: the two Colfiorito shocks of 26 September 1997, magnitude 5.8 and 5.6, are in the catalogue but there is no map. And **INGV publishes only the latest version** of each map: when the fifth comes out, the fourth can no longer be found.

![Map of the southern Tyrrhenian Sea and Sicily coloured by the peak acceleration of the earthquake of 23 October 2026](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/pga-light.png)

*The ShakeMap of the magnitude 5.5 earthquake of 23 October 2026 in the southern Tyrrhenian Sea. Data: INGV.*

## What it really measures

The main number is called **peak ground acceleration**, PGA for short. It is the strongest push the ground gave during the shock. It is measured in **g**, the force of gravity: 1 g is the push that keeps you on the ground. At Ustica, on 23 October 2026, the map gives 0.014 g. At Amatrice, that night, 0.486 g: thirty-four times as much.

The map also gives the peak velocity and the **intensity**, the number that describes the effects: 8.5 at Amatrice.

Where does the number come from? From two ingredients. Where a station recorded, there is a measurement. Where there is none, there is a **model**: a formula that says how the shaking fades with distance from the epicentre, corrected with the nearby stations. The map sews the two into one smooth surface.

So a ShakeMap is not a list of measurements. It is an estimate, surer near the stations and less so far from them. INGV says so explicitly: the second file holds, point by point, how uncertain the estimate is.

We compared the map with the records. For five known earthquakes (L'Aquila 2009, Emilia 2012, Amatrice and Norcia 2016, Tyrrhenian Sea 2026) we read the map at the place of each of the 119 stations that had recorded, in a window around the epicentre.

![Chart: the acceleration read on the map at the place of each station against the one the station recorded, for 119 stations of five earthquakes](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/records-en.png)

*Each dot is a station. On the solid line the map and the record agree; the dotted lines are twice and half. Data: INGV ShakeMap.*

All 119 stations lie between half and twice their record. But not on the line. The typical distance goes from 5% at L'Aquila to 39% in the Tyrrhenian Sea. And the largest gaps are exactly where it shook most: AMT at Amatrice, 0.868 g recorded and 0.514 g on the map at the same place; AQV at L'Aquila, 0.657 against 0.421.

## Where it can mislead

Reading these files in a program taught a few lessons.

**The acceleration is written in percent of g, not in g.** In the file, at Amatrice, the number is 48.58. It means 0.4858 g. Whoever reads it as "48 g" is wrong by a hundred times, and no error warns them. In our comparison, a reader that makes this mistake gives values 98 to 139 times the record.

**The uncertainty is not in g: it is a factor.** The uncertainty file gives 0.55 for Amatrice. It does not mean "0.486 plus or minus 0.55": that would be a negative acceleration. It is the uncertainty of the logarithm, that is, a factor: the true value lies, 68 times out of 100, between 0.281 and 0.840 g. Almost three times from one end to the other.

**Far from the stations the range widens.** In the Emilia earthquake of 20 May 2012, Mirandola had a station one kilometre away: the estimate is 0.248 g, between 0.155 and 0.396. Finale Emilia had its nearest station 19 kilometres away: 0.275 g, between 0.143 and 0.529. The number in the middle is similar. The trust is not.

**The map changes, and the one before disappears.** The map of the earthquake of 23 October 2026 is at its fifth run: the last is of 18 November, 26 days after the shock. The Norcia map of 2016 was run again on 17 November 2026, ten years later. And all five maps we studied are still marked "automatic": no seismologist reviewed them, not even the oldest.

**"Not computed" does not mean "zero".** Outside the map, or for an earthquake without a map, there is no number. A careless program writes zero there, that is, "it did not shake here". It is the same trap we found in the rain radars and in the flood maps.

## What you can build

**[ingv-shakemap](https://agentengineering.it/ingv-shakemap/)** is an open Python library, under the Apache-2.0 licence, that reads these files and avoids their traps.

```bash
pip install ingv-shakemap
```

Here is what Amatrice felt, and how far to trust it:

```python
import asyncio
from ingv_shakemap import IngvClient, find_place, trust_at

async def main() -> None:
    amatrice = find_place("Amatrice")[0]            # the town of the municipality, by name
    async with IngvClient() as ingv:
        grid = await ingv.shakemap(7073641)         # the earthquake of 24 August 2016
        uncertainty = await ingv.uncertainty(7073641)
        stations = await ingv.stations(7073641)
    t = trust_at(grid, amatrice.longitude, amatrice.latitude,
                 uncertainty=uncertainty, stations=stations, radius_km=20)
    print(t.pga_g, t.pga_low_g, t.pga_high_g)       # 0.486 g, between 0.281 and 0.840
    print(t.nearest_station_km, t.stations_within)  # a station 1.0 km away; 7 within 20 km
    print(t.map_version, t.map_status)              # version 1, automatic

asyncio.run(main())
```

The answer carries no label such as "reliable" or "poor". A label needs a threshold, and a threshold depends on what you do with the number. The library gives INGV's numbers; the judgement stays with whoever uses them.

**The same town in several earthquakes.** Amatrice shook for L'Aquila in 2009, on 24 August 2016 and again on 30 October 2016. Which shock was the strongest, there?

![Amatrice in three earthquakes: for each the estimate of the acceleration and the range that holds it 68 times out of 100](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/amatrice-en.png)

*The dot is the estimate, the bar is the range. Data: INGV ShakeMap.*

The map says 0.486 g for August and 0.452 g for October. But the two ranges overlap almost entirely: these maps are not enough to say which of the two shook the town more. L'Aquila, with 0.048 g, is clearly below.

**A page for a municipality.** The repository has a page in Italian, in Docker: one municipality, one earthquake at a time, what the town felt, how far to trust it, and the comparison with the earthquakes before. It is narrow on purpose: no damage, no landslides, no risk, no alert.

![The page for the municipality of Amatrice: on the left the map with the town, the epicentre and the stations; on the right the value, the range and the nearest station](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/page-amatrice.jpg)

*The page, opened on Amatrice for the earthquake of 30 October 2016. Data: INGV; background map © OpenStreetMap.*

**The versions, kept.** The library keeps on disk every version of a map it downloads, one folder per version. And it has a function that says what changed between two versions at your points: which ones went above a threshold, which ones dropped below. A limit, said at once: this function is tested on pairs of maps built on purpose. We had no real pair, precisely because INGV had already replaced the old versions.

**An AI assistant that does not swap the units.** For an assistant such as Claude the library has Python functions, in `ingv_shakemap.facts`, such as `place_facts` and the `Facts` class. The rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. There is one rule: the numbers come from the data, a model may explain them, never invent them. A check, `check_facts` in `ingv_shakemap.check`, reads the text again and finds the numbers that are invented, wrongly rounded or in the wrong unit, such as "48.6 g" for 48.6 percent of g. It is tested on 21 texts, 13 written by hand and 8 written by the library itself: in all of them it finds exactly the faults put there on purpose, and none in the correct ones.

## The limits, stated clearly

**It does not measure damage and it is not an alert.** Shaking is not damage: that depends on the buildings, which the map does not know. After an earthquake follow the Civil Protection Department and your municipality.

**A municipality here is one point.** The library reads the value at the town that is the seat of the municipality. Amatrice has dozens of hamlets: they may have shaken differently.

**The comparison with the stations is not an independent test.** The stations are the data the map was built with. The comparison says that the library reads the file right, and how far a grid point is from an instrument. It does not say whether the map is right *between* the stations: there is no record there to compare it with.

**The text check knows which numbers exist, not what is being talked about.** "Intensity 9" at Amatrice passes, because 9.4 is a true number: it is the kilometres from the epicentre. And no model has yet answered the questions of our test set: for now it tests the check, not an assistant.

**A map can change after you read it.** That is why every answer of the library carries the version and the status of the map it comes from.

## Why it is worth it

After an earthquake people talk about magnitude. But the question of a mayor, of a municipal engineer, of anyone who lives in a town is another one: how hard did it shake here?

INGV's answer exists, is public, and is honest: a number, with how uncertain it is and which stations support it next to it. The work of this library is not to lose that honesty along the way: not to swap the unit, not to read the uncertainty backwards, not to write zero where nobody computed, not to forget the version.

Two proposals to INGV, from someone who uses this data with gratitude: keep the earlier versions of each map online too, and state a licence on the ShakeMap site. With the first, anyone could say what changed in a revision. With the second, a public body would know for certain how to reuse them.

---

**To go deeper:** the [ingv-shakemap site](https://agentengineering.it/ingv-shakemap/), the [code on GitHub](https://github.com/agent-engineering-studio/ingv-shakemap), the [four notebooks](https://github.com/agent-engineering-studio/ingv-shakemap/tree/main/notebooks), the [benchmark of the five earthquakes](https://agentengineering.it/ingv-shakemap/benchmark/) and the page on [reuse in the public administration](https://agentengineering.it/ingv-shakemap/riuso/) (in Italian).

**Take part:** have you found a trap in this data, or do you keep old versions of a ShakeMap? Tell us in the [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Earthquakes and ShakeMaps © Istituto Nazionale di Geofisica e Vulcanologia (INGV); the data of terremoti.ingv.it is under CC BY 4.0. List of municipalities from GeoNames, CC BY 4.0. This article and the library are not affiliated with INGV.*
