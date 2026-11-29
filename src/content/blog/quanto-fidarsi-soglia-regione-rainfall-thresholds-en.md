---
title: "The same threshold is not equally good everywhere: how much to trust it, region by region"
description: "An update to the third episode of the Open Data column. The rainfall threshold for landslides leaves 5% of past landslides below it, but in Valle d'Aosta it is 16% and in Calabria 1%. What rainfall-thresholds 0.5 says about how much to trust it, how much rain is still missing, and where it can mislead."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "landslides", "rainfall", "e-italica", "python"]
series: "opendata"
lang: "en"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: true
---

In the third episode I wrote that the rainfall threshold is built to leave 5% of past landslides below it. That is true for Italy as a whole. Then I counted region by region.

In Valle d'Aosta 11 landslides out of 68 are below the threshold: 16.2%. In Calabria 4 out of 298: 1.3%. The threshold is the same formula, but it does not weigh the same everywhere.

This episode is about what changed in rainfall-thresholds from version 0.3 to 0.5: how much to trust the threshold in each region, how much rain is still missing to reach it, and the logic that came over from Limen.

## The data in brief

The data are those of the earlier episode. The **e-ITALICA** catalogue, kept by researchers of the CNR, lists Italian landslides triggered by rain between 1996 and 2021. For 5,974 of them we know how long the rain lasted and how many millimetres fell, measured at the nearest rain gauge. The licence is CC BY 4.0. No account is needed.

From those landslides the library fits four thresholds: one for Italy and one for each of three large areas, North, Centre and South. The library calls them **macroregions**. Each threshold leaves 5% of the landslides of its area below it. That is why it is called T5.

What is new is a second, smaller list: **44 thresholds published** by other research groups, for a region or for an alert zone. They come from four scientific papers, each with its own open licence. They used to live inside Limen, the system the library came from. Now they are a file of the library, every entry with its citation and link.

## What it really measures

A macroregion is not one place. The North holds together Liguria, with 1,603 landslides in the catalogue, and Valle d'Aosta, with 68. The threshold of the North is fitted on all of them, and so mostly on Liguria.

The library now counts, for each region, how many of its landslides are below the threshold of its macroregion. If the threshold fitted well, it would be 5%.

![Twenty rows, one per region: a dot for the share of landslides below the threshold and a bar for the interval. Six regions are to the right of 5%, three to the left](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/trust-regions-en.png)

*In brackets, the landslides of each region in the catalogue. The bar says where the real share can be, with that many landslides. Data: e-ITALICA v4, CC BY 4.0.*

The dot alone is not enough. With few landslides, a high share can be chance. So next to each share there is an **interval**: the values the real share can lie between, given the number of landslides. In Valle d'Aosta it runs from 9.3% to 26.7%: all above 5. In Molise, which has 17 landslides, it runs from 1% to 27%: nothing can be said.

The library sums it up like this. In **six regions** the threshold is high: Valle d'Aosta, Emilia-Romagna, Trentino-Alto Adige, Sardegna, Basilicata and Umbria. There, more landslides than expected came down with rain below the threshold, and the threshold misses more of them. In **three** it is low: Liguria, Toscana and Calabria. There, rain crosses it more easily. In the other **eleven** the landslides are too few to tell.

The second new thing is a subtraction. During a storm, the useful question is not only "are we above the threshold?". It is also "how much rain is missing?". The threshold asks more millimetres of a longer rain. So the library works out how many it would ask if the rain lasted one, three, six more hours, and takes away those that have already fallen.

![Two curves from 10:00 to 22:00 of 9 October: the rain fallen goes up, the rain missing goes down to zero at 15:00](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-margin-en.png)

*Melito di Porto Salvo, 9 October 2026. At 14:00, 14.1 millimetres had fallen and 2.4 were missing to cross the threshold in the next three hours. At 15:00 nothing was missing. Data: radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## Where it can mislead

**"Well fitted" does not mean "few false alarms".** The count by region looks only at past landslides. It says how many the threshold would have missed. It does not say how often rain crosses the threshold with nothing coming down: for that you need the rain of ordinary days, which every public body has on its own rain gauge. In Calabria the threshold misses only 1.3% of the landslides, but that number is silent about empty alarms.

**A region in grey is not a region that passed.** Molise is at 5.9%, close to the 5 expected. But that is one landslide in 17. The library writes "the landslides are too few to tell", not "the threshold is fine here".

**The rain still missing is not a forecast.** At Melito, at 14:00 on 9 October, 2.4 millimetres were missing. The sum supposes the rain does not stop, and does not know whether it will. Put it next to a forecast, not in its place. And after six dry hours the event is closed: the count starts again from zero.

**The radar reads less than the rain gauge.** On 971 landslides from 2018 to 2021, the rain is above the threshold for 95.6% at the gauge and for 66.0% on the radar. In the events that triggered landslides the radar read 0.68 times the gauge. The library now takes that ratio as a number and lowers the threshold by it. It does not choose it: 0.68 is a measure of those years, not a value good for ever.

**A landslide with a day and no hour.** To compare it with rain you need an instant. In Limen I found three different rules: noon, 23 hours later, 24 hours later. Now there is one rule in all the libraries of the project: the end of the day, Rome time. A landslide of 1 January 2010 takes 23:00 UTC, one of 1 July takes 22:00. It is a convention, not the hour of the landslide.

## What you build with it

Install it with `pip install rainfall-thresholds`. It has no dependencies.

```python
from datetime import UTC, datetime, timedelta

from rainfall_thresholds import (
    ITALICA_T5,
    calibration_of,
    event_against_threshold,
    rain_to_threshold,
)

# How much to trust the threshold in a region
c = calibration_of("Valle d'Aosta")
print(c.events, c.below, c.position)  # 68 11 high

# Three hours of rain at Melito, 9 October 2026 (None = an hour not measured)
start = datetime(2026, 10, 9, 12, tzinfo=UTC)
hours = {start + timedelta(hours=k): mm for k, mm in enumerate([4.0, 6.1, 4.0])}
line = ITALICA_T5["southern"]

a = event_against_threshold(
    hours, line, no_rain_break_hours=6, min_event_mm=2.0, source="DPC radar"
)
print(a.event.total_mm, round(a.ratio, 2), a.at_least)  # 14.1 1.09 True

# How much rain is missing if it goes on 1, 3, 6 hours
print(rain_to_threshold(a.event, line, more_hours=(1, 3, 6)))  # 0.2, 2.4 and 5.0 mm
```

`at_least` says the 14.1 millimetres are a lower bound: the series ends before six dry hours close the event, so the rain may go on.

The fifth notebook, [How much to trust the line](https://github.com/agent-engineering-studio/rainfall-thresholds/blob/main/notebooks/05_trust_and_margin.ipynb), does these sums again with no network, on data that is in the repository.

For those who work with an AI assistant there are three more functions, in `rainfall_thresholds.facts`: how much to trust, how much rain is missing, the published thresholds. They are `trust_facts`, `margin_facts` and `published_facts`. The rules to give the model are a constant, `ANSWER_RULES`. The server for assistants will be a single one for the whole project, in Limen's AI module: it is being built. The rule is the usual one: the code computes the numbers, the model may explain them but not invent them. A check, `check_answer`, reads the text again and finds numbers that are invented or in the wrong unit. On ten answers written by hand, five faithful and five with faults put there on purpose, it finds them all.

For Limen one practical thing changes. The rainfall logic that lived in its code now lives in the library: the event against the threshold, the index of the rain of the days before, the rain compared with the climate of the place. For every function moved, a test runs Limen's old code next to the new one, on the same data, and the numbers must be the same.

## The limits, said plainly

The count by region uses landslides up to 2021, measured at rain gauges. On radar or model rain it says nothing.

The 44 published thresholds are there to compare. The library does not apply them: a threshold for an alert zone needs the boundary of the zone, which the library does not have. And two thresholds for the same region need not agree: in 24 hours the one published for Calabria asks 31.7 millimetres, ours for the South 27.1.

The fourth notebook joins the landslides of ISPRA with the radar rain. On 28 November it read 7 landslides dated since July 2026: of the 6 with a rain event, 5 had it above the threshold. Seven landslides are an anecdote, not a measure. And 5 events touch the edge of the 48 hours read: they may be longer, and the notebook marks it.

The measures already published in the repository were made before the end-of-day rule. I have not recomputed them: next to each one it is written which rule it used.

And the usual sentence stays: **a threshold exceeded is not an alert**. The official alert is the criticality bulletin of the Dipartimento della Protezione Civile.

## Why it is worth it

A technician in Valle d'Aosta who uses the threshold of the North now knows that it misses one landslide in six there, not one in twenty. They can fit their own, with the calibration bench the library offers to public bodies. A technician in Molise knows that 17 landslides are too few to decide.

A threshold is worth more when next to the number it says how much to trust it, place by place.

---

**Read more:** [repository](https://github.com/agent-engineering-studio/rainfall-thresholds), [documentation](https://agentengineering.it/rainfall-thresholds/), [notebooks](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/notebooks), [the earlier episode](/en/blog/soglie-pioggia-frane-rainfall-thresholds).

**Join in:** [discussions on GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: e-ITALICA v4 (Brunetti et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0. Published thresholds: Vennari et al. 2014 and Segoni et al. 2015 (CC BY 3.0), Peruccacci et al. 2017 and Nocentini et al. 2024 (CC BY 4.0).*
