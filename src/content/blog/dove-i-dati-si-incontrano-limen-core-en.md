---
title: "Where two datasets meet: limen-core, Limen's joins in one library"
description: "An episode of the Open Data series. The ten libraries of the series read one source each and do not know each other. What they say together, the rain after an earthquake or a fire inside a perimeter, now lives in one library, limen-core: pure functions, checked against the code they replace. Why we split Limen this way, and where it can still mislead."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen-core", "limen", "landslides", "wildfires", "floods", "python"]
series: "opendata"
project:
  name: "limen-core"
  repo: "https://github.com/agent-engineering-studio/limen-core"
  docs: "https://agentengineering.it/limen-core/"
draft: true
lang: "en"
---

Take a period in which no landslide came down. How many landslides did the warning catch? In its checks, Limen wrote 0. The new library writes **"not measured"**. It looks like a fine point. It is the same trap we found in every episode of this series: a gap read as a zero.

That line now lives in one place, it is called `limen-core`, and it is the piece the series was missing: the one where the datasets meet.

## The library in brief

The ten libraries told in this series read one source each, and stop there. `dpc-radar` reads the Civil Protection radar, `ispra-idrogeo` the landslide inventory, `firms-client` the fires seen by NASA satellites, and so on. **None of them imports another.** It is a choice: each one is installed, tested and released on its own.

But the real questions of [Limen](https://github.com/agent-engineering-studio/limen), the open early-warning engine for landslides, floods and wildfires in Italy, bring two sources together. How much lower is the rain threshold of a slope after an earthquake? How hard did a fire burn, if you look at NASA's fires inside the EFFIS perimeter? Should a flood forecast by GloFAS be believed on its own, or does it need something else? An answer that brings two sources together is called a **join**, and from now on it lives here.

`limen-core` is on [PyPI](https://pypi.org/project/limen-core/), at version 0.10.0, under the Apache-2.0 licence. It is **alpha**: born on 28 November 2026, it still changes often. The [documentation](https://agentengineering.it/limen-core/) and the [code](https://github.com/agent-engineering-studio/limen-core) are open. No account is needed to use it. Some readings, those of the EGMS satellites on moving ground, need the free key of the Copernicus service.

## What it really does

There are three things inside.

**Limen's engines.** The scoring of landslides, floods and wildfires was moved out of Limen as it was, with its 187 tests. Same code, same numbers. One thing did not come along: the thresholds, the weights and the time constants. The library holds none of them. Whoever uses the engines names the folder of their own configuration files. The numbers belong to whoever measured them, not to the code.

**The joins.** Each one is a function that answers one question. `seismic` says how long a slope stays shaken and how much less rain is enough after an earthquake. `post_fire` says for how long, and how much, a burnt slope is more ready to fail. `landslide` puts the rain fallen before an instant against the threshold of the place. `flood` says whether a forecast river peak should be believed, and whether a place was later seen flooded, dry or not seen. `verification` says how good a warning was: how many landslides it caught, how many false alarms it gave, how far ahead.

**The readings.** The `evidence` module asks the libraries what they say about the cells the engine ranks first. There are twelve named readings: the radar rain, the landslides nearby, the earthquakes, the fire danger, the fires seen from space, the river discharge, the Copernicus EMS activations and the water they saw over a place, the ground motion, and the ground motion **before** a given day. Every answer carries its source and its attribution.

There is also `iffi`, which says how far to trust the landslide inventory in a municipality or a region, with a ready sentence in Italian and English. And there are the checks on the numbers of a text: rain numbers that are invented, in the wrong unit or rounded the wrong way, and the IdroGEO ones.

## Why we split Limen this way

Until a few days ago all of this lived inside Limen, next to the database, the scheduler, the API and the map. It worked. But three problems kept coming back.

**Testing was hard.** A function that reads the clock, the database or the network can only be tested by switching everything on. In `limen-core` the functions are pure: no database, no network, no clock. Time is always an argument. So a test can replay a day of 2016 without pretending it is 2016. And the most important landslide rule can be written as a property to check: **an hour of rain that ends after the instant of the landslide is never read.**

**The copies drifted apart.** Limen kept a copy of the verification measures in each test on the past: the area under the curve, the share of events caught, the false alarms. Now they are written once, in plain Python, with no numerical libraries. The same goes for the decay of an earthquake and for the comparison between our fire index and the official one: the moved code calls the rewritten version, and a test checks that they give the same numbers.

**The checks were scattered.** Until a few days ago each of the ten libraries had its own server for AI assistants (an MCP server, the protocol an assistant uses to call outside tools), with its own rules: ten servers to keep in step. Now the libraries give only data and functions, and one place, `evidence`, queries them for the agents. Each reading has a time limit, 20 seconds by default, and all of them together a budget, 60 seconds. A source that does not answer is written to the log and left out: it does not stop the others. The block that reaches the model says of itself that it is **data, not instructions**: a text inside an answer is not an order.

The result is a project split by job. The libraries read the data. `limen-core` joins them. [`limen-agents`](https://github.com/agent-engineering-studio/limen-agents), the subject of the next episode, is where a language model comes in. Limen becomes the application: the database, the scheduler, the API, the alerts and the page. Since the evening of 29 November Limen depends on `limen-core` 0.10 and `limen-agents` 0.5.

## Where it can mislead

**Moved does not mean equal, until you measure it.** Every function that comes from Limen has a test that compares it with Limen's code, frozen in a copy inside the tests, on hundreds of generated inputs: 300 for each verification measure, 2,000 for the judgement on an event. The comparison found two differences, and we kept them on purpose. The first: a rate with an empty denominator is "not measured", where Limen wrote 0. The second: if two fire perimeters have the same day, the library reads the denser one, where Limen's query took either.

**A missing threshold is not a zero threshold.** The library ships no calibration values: if a number is not given, there is no hidden default, except when the default switches something off. The README examples give numbers, for instance a rain threshold 21% lower a month after a magnitude 5.5 earthquake, but they are **made up to show the calls**, and the README says so. They are not a calibration.

**A missing reading does not say "nothing".** If the radar does not answer in time, its reading is simply not there. Whoever writes a summary must say it is missing, not that it did not rain.

**Ground motion before a day is not a warning.** The newest reading compares the ground velocity in the 180 days before a date with the long-term one. The minimums, how many points, how many acquisitions, a year of history, two standard errors, are cautious choices of the library. Nobody has yet measured that a change there tells the cells with a landslide from the others. Every answer carries this note in writing.

## What you can build with it

```bash
pip install limen-core              # engines and joins
pip install "limen-core[evidence]"  # the readings of the libraries too
```

The measure of the opening case, written once for everyone:

```python
from limen_core.verification import Contingency

# A period with no landslides: 12 warnings, 300 quiet cells.
c = Contingency(hits=0, false_alarms=12, misses=0, correct_negatives=300)
c.hit_rate           # None: no events, so not measured
c.false_alarm_ratio  # 1.0: every warning had no landslide
```

And the readings of a cell, for whoever has to explain a score:

```python
from datetime import UTC, datetime
from limen_core.evidence import Cell, gather, plan, render

cells = [Cell("a", lon=16.05, lat=38.91)]
asks = plan("landslide", cells, at=datetime.now(UTC))
evidence = await gather(asks, timeout_s=20, budget_s=60)
print(render(evidence))  # a block for a model, with source and attribution
```

Who gains? A researcher who wants to rerun a test on the past with Limen's own measures, without installing Limen. Another warning application that wants the rule for rain after an earthquake without our database. And an AI agent, which has a single place to ask what the sources say.

## The limits, stated plainly

`limen-core` is not a warning. It gives factors and measures. The official warning is the criticality bulletin of the Civil Protection Department.

The migration is half done. Limen already uses the engines, the readings and the checks. But some joins exist here while Limen still does its own computation: the power of the fires inside the perimeters, which in Limen is a database query, the instant and the rain of a landslide, the decision on rivers. The next step is for Limen to call these functions instead of its own code.

The moved code keeps Limen's names, some of them in Italian, and sits next to the rewritten code. It will be cleaned up a piece at a time.

And a library that joins ten sources inherits the limits of all ten. Everything the previous episodes said about where the data mislead holds here too.

## Why it is worth it

A rule written in one place is tested once and fixed once. When we decided that a rate with no events is "not measured", we decided it for the daily checks, for the tests on the past, and for whoever uses the library tomorrow.

The rest of the work is dull and necessary: move, compare number by number, write down the differences. That is how an open engine becomes something others can reuse.

---

**To go further:** the [limen-core code](https://github.com/agent-engineering-studio/limen-core), the [documentation](https://agentengineering.it/limen-core/) and the [changelog](https://github.com/agent-engineering-studio/limen-core/blob/main/CHANGELOG.md), the package on [PyPI](https://pypi.org/project/limen-core/). The [Limen code](https://github.com/agent-engineering-studio/limen) and the episode that closes the series: [three hazards, ten libraries, one engine](/en/blog/tre-pericoli-dieci-librerie-un-motore-limen/).

**Take part:** is there a verification measure you would like to find here, or a join between two sources that is missing? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Code Apache-2.0. limen-core holds no data: the readings take it from the libraries, and each dataset keeps its own licence and attribution (radar © Civil Protection Department, CC BY-SA 4.0; IFFI © ISPRA, CC BY-SA 4.0; INGV, EFFIS, NASA FIRMS, GloFAS, Copernicus EMS and EGMS as stated in each answer). Version 0.10.0, counts of 30 November 2026. This article and the library are not affiliated with the bodies that publish the data.*
