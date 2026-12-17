---
title: "Is this rain enough to trigger landslides? The rainfall thresholds of Italian landslides"
description: "Third episode of the Open Data series. What a rainfall threshold says, how it comes from the landslides of the e-ITALICA catalogue, where it can mislead, and what you can build with the open rainfall-thresholds library, joined with radar rain and the landslides of ISPRA. Updated to rainfall-thresholds 0.8: thresholds by region and by rain, the measure on radar since 2018, and a calibration bench that opens on a map of real landslides."
pubDate: 2026-12-17
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "landslides", "rainfall", "e-italica", "python"]
series: "opendata"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: false
lang: "en"
---

Between the afternoon of 9 October 2026 and the night of the 10th, at Melito di Porto Salvo in Calabria, the radar of the Civil Protection measured 166 millimetres of rain in 35 hours. Landslides came down around Reggio.

In the first episode of this series we saw how that rain is measured. In the second, where Italy's landslides are. One question joins the two: **how much rain does it take to make a slope give way?**

There is no exact answer. There is a way, used for more than forty years, to say whether a rain looks like the rains that triggered landslides before. It is called a **rainfall threshold**, and it is the subject of this last episode.

## The data in brief

A threshold comes from a catalogue: a list of landslides, each with the rain that triggered it. For Italy the catalogue is **e-ITALICA**, kept by researchers of the CNR. It lists 6,312 rainfall-induced landslides between 1996 and 2021. For 5,974 of them we know two numbers measured at the nearest rain gauge: **how long it rained**, in hours, and **how much**, in millimetres.

The catalogue is on Zenodo, an open archive for research data, under **CC BY 4.0**: free to use, crediting the authors. No account and no key.

The **rainfall-thresholds** library brings that catalogue into a Python program. Its only dependency is `limen-common`, the shared building blocks of the family, which itself depends on nothing: no NumPy. It derives the thresholds for Italy and refits them from scratch on every test, so no number is copied by hand.

Since version 0.7 there is a second catalogue, made in house: the Civil Protection **radar** rain, from 2018 to 2025, read at the point of 1,294 rainfall-induced landslides. The thresholds fitted on that rain ship with the library, beside the gauge ones.

## What it really measures

In 1980 the geographer Nels Caine noticed something simple. Put the **duration** of the rain and its **mean intensity**, millimetres per hour, on a chart: the rains that triggered landslides sit almost all above a line. A short rain must be violent; a long rain can be gentler. That line is the threshold.

![A log-log chart: thousands of grey dots, each an Italian landslide, above a blue line, the T5 threshold](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/id-plane-light.png)

*Every grey dot is a landslide of the e-ITALICA catalogue. The blue line is the threshold: only 5% of the landslides sit below it. Data: e-ITALICA v4, CC BY 4.0.*

The line is placed so that only **5% of past landslides** sit below it. Hence its name, **T5**. It is low on purpose: it prefers to catch one landslide too many rather than one too few.

In millimetres, for the whole of Italy, T5 asks for **28.3 millimetres in 24 hours** and 45.5 in 72. The north asks a little more, 30 in 24 hours; the south a little less, 27.1. For short bursts the regions are alike; over several days, the north needs more water before its slopes give way.

Macroregions are wide, though. Since version 0.7 every region with at least **100 landslides** has a line of its own: on rain gauges there are 15. Liguria, on 1,603 landslides, asks 32.5 millimetres in 24 hours instead of the north's 30. Calabria, on 298, asks **35.5** instead of the south's 27.1. One line of code, `choose_threshold("Calabria")`, picks the right line.

Each line is also a **ladder** of four rungs: T1, T5, T10 and T50, the lines below which 1%, 5%, 10% and half of the landslides sit. In Calabria, over 24 hours, the rungs ask 26.6, 35.5, 41.4 and 79.2 millimetres. Each rung carries its uncertainty, computed by resampling the landslides a thousand times: where landslides are few the range is wide, and the library says so.

To say how far a rain is above the line, the library uses **decades**: +0.3 means twice the intensity of the threshold, +1 ten times. At Melito, the rain of those 35 hours stood at **+0.73** on the threshold of the south: more than five times. On the line of Calabria, which asks 41 millimetres in 35 hours instead of 31, it stands at **+0.61**: still four times.

![The rain accumulated at Melito climbs to 166 millimetres in 35 hours, while the threshold of the south asks for 31](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-storm-en.png)

*Melito di Porto Salvo, 9-10 October 2026: in red the rain so far, in blue the rain the threshold asks as the rain goes on. Data: radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## Where it can mislead

Using thresholds in a real system, [Limen](https://github.com/agent-engineering-studio/limen), taught five lessons.

**A threshold holds for the rain it was fitted on.** The e-ITALICA thresholds come from rain gauges. Applied to other rain, they mean something else. On the rain of a weather model, which at the catalogue's landslides reads about a third of the gauges, the national threshold was passed at only 40.7% of the landslides. And Limen's engine, which uses it, caught **zero of 286 landslides** in the six regions held out for checking. Radar is not a gauge either. Limen read the radar history, from 2018 to 2025, at the point of 4,200 landslides. On the 971 for which the catalogue also knows the gauge, gauge rain passes T5 in 95.6% of the cases, radar rain in 66.0%: the radar reads about two thirds of the rain. The threshold still separates landslides from quiet days: the area under the ROC curve, a score from 0.5, chance, to 1, is 0.85 on radar rain for the e-ITALICA landslides and 0.73 for the ISPRA ones.

That is why since version 0.7 the library keeps lines **per rain**. On radar, Italy's T5 asks 6.9 millimetres in 24 hours, four times less than the gauges' 28.3. And it refuses to compare a radar series with a line fitted on gauges, unless whoever uses it asks explicitly. On «Merging» rain, corrected with the gauges, no line: there are nine landslides to fit it, and the library says so.

**The last event is not the one that matters.** A program cuts the rain into events: six dry hours, and the event is over. If a storm is followed by six dry hours and then two and a half millimetres of drizzle, the last event is the drizzle. A program that looks only at that one forgets the storm. The first version of the library did so, and Limen with it. Now a function takes the strongest event. And since 0.7 the dry gap can change with the season, as in the catalogue: 48 hours from April to October, 96 in the rest of the year. So the Melito storm stays one event, 44 hours long, with the drizzle that follows it.

![A 109-millimetre storm in 8 hours, six dry hours, then 2.5 millimetres of drizzle: the last event says -0.65 decades, the strongest +0.78](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/drizzle-trap-en.png)

*A case built from the real hours of the Melito storm. Data: radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0.*

**A missing hour is not a dry hour.** When the radar cannot see, or an hour of data is lost, a careless program writes zero. That zero can split an event in two and hide a heavy rain. With three hours missing in the middle of the Melito storm, what is still measured is 59.6 millimetres in 8 hours: already above the threshold. The library says so, and adds that the total is a lower bound.

**A threshold says how many landslides it catches, not how many false alarms it costs.** By construction T5 leaves 5% of past landslides below it. But how often is it passed when nothing happens? The catalogue cannot tell: it holds only the rain of the landslides. That needs the rain of quiet days, and a measure made on it. Since version 0.8 the library has the tools of the Italian literature: the **TSS**, landslides caught minus share of alerts, from 0, chance, to 1, perfect; the ROC curve; and the cutoff that makes the TSS highest, the criterion of Gariano and colleagues (2015). A first taste on 2026, with 9 landslides, gives 9.4 alerts for each landslide caught with the «Merging» and 12.25 with radar alone.

**Dated landslides are few, and not everywhere.** To check a threshold you need landslides with a day. e-ITALICA has 1,603 in Liguria and 1,131 in the Marche, but 17 in Molise and 55 in Basilicata. The ISPRA events archive, since 2018, has 1,608 with the point known within a kilometre, led by Emilia-Romagna, where the floods of 2023 weigh in. In Apulia, two. A region with fewer than 100 landslides does not get a made-up line: it gets its macroregion's, marked **"not calibrated"**, with the reason written down. To Molise the library answers that it has 17 landslides and that this is the line of central Italy.

![Two tile maps of the Italian regions: the e-ITALICA landslides with their rain, and the ISPRA landslides dated to the day since 2018](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/regions-map-en.png)

*One tile per region. Left, the e-ITALICA landslides; right, the ISPRA events dated to the day with the point within 1 km. Data: e-ITALICA v4, CC BY 4.0; ISPRA IdroGEO, CC BY-SA 4.0.*

## What you can build

The library installs in one line, and brings only `limen-common` with it.

```bash
pip install rainfall-thresholds
```

With an hourly rain series, from a gauge, a radar or a model, a few lines are enough:

```python
from rainfall_thresholds import choose_threshold, reconstruct_events, seasonal_dry_gap, strongest_event

choice = choose_threshold("Calabria", rain="gauges")  # the line of Calabria, on 298 landslides
threshold = choice.threshold                          # choice.calibrated, choice.reasons: how far to trust it
events = reconstruct_events(series, no_rain_break_hours=seasonal_dry_gap, min_event_mm=2.0)  # None = not measured
event = strongest_event(events, threshold)            # the strongest event, not the last
print(threshold.exceedance(event.intensity_mm_h, event.duration_hours))  # decades above or below
```

On top of this, four uses.

**Joining the three libraries.** rainfall-thresholds does not download rain and does not look for landslides: its two sisters do, [dpc-radar](https://agentengineering.it/dpc-radar/) and [ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/). None of the three depends on the others. Whoever uses them joins them: Limen, a notebook, a page. So each one grows on its own without holding the others back.

![Diagram: dpc-radar gives the hourly series, ispra-idrogeo the dated landslides, rainfall-thresholds answers with a number that is not an alert](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/three-libraries-en.png)

*How the three libraries of the series meet.*

A notebook of the project puts them together: it takes the landslides ISPRA dated since June 2026, reads 48 hours of radar at the point of each and compares them with the threshold. Of the 9 slides and flows, 8 have a rain event, and **7 of 8** sit above the threshold. It is an example, not a proof: nine landslides, almost all in the north.

**A page for public bodies.** The project includes a **calibration bench**, in Italian, built with the design kit of the Italian public administration. Since version 0.6 it opens on an OpenStreetMap map with **1,170 real landslides**: the ISPRA ones dated to the day, from 2018 to 2025. Each point is coloured by the radar rain of the two days before, against the national line: 538 above, 377 below, 224 with no rain seen by the radar, 31 not measured. A click opens the landslide's card: where, when, which type, how many millimetres in how many hours, what the line asked, and that the radar reads less rain than a gauge. A click on a region opens its card: how well the national line fits it, in a hundred dots.

![The map of the calibration bench: Italy on OpenStreetMap with the regional boundaries and hundreds of coloured points, one per landslide, dense on the Emilian Apennines and in Liguria](/images/blog/banco-taratura-mappa-frane.jpg)

*The map the bench opens on: in green the landslides with radar rain above the threshold, in orange those below, in grey those with no rain seen by the radar. Data: ISPRA IdroGEO, CC BY-SA 4.0; radar of the Dipartimento della Protezione Civile, CC BY-SA 4.0; © OpenStreetMap; ISTAT boundaries.*

![The card of a landslide in Genoa, 15 October 2019: the radar estimated 295.9 millimetres in 37 hours, the threshold of the north asked 37.1](/images/blog/banco-taratura-scheda-frana.jpg)

*One click on a point: the Genoa landslide of 15 October 2019, with the radar rain next to what the threshold asked, and the warning that radar is not a rain gauge. The bench is in Italian.*

People outside the field follow a guided path of three questions: where you are, whether the national threshold holds there, whether you need your own. The technical mode keeps every control: it fits a threshold on the landslides that matter, compares it with the national one and exports it. A separate page explains the method in fourteen sections, each with a plain-words summary before the detail. For Apulia, on 140 landslides, the local threshold asks 26.4 millimetres in 24 hours, the national one for the south 27.1. The cost in false alarms stays **"not measured"** until the body loads the rain of one of its gauges: never zero.

![The card of Apulia: 6 landslides in 100 below the national threshold, close to the 5 expected; the national threshold asks 27 millimetres in a day, Apulia's own 26](/images/blog/banco-taratura-scheda-puglia.jpg)

*The card of Apulia in the guided path, open on the Comune di Gioia del Colle: the national threshold holds here, and a regional one would change little. Data: e-ITALICA v4, CC BY 4.0.*

**A page to understand.** The library's site has [a page to try](https://agentengineering.it/rainfall-thresholds/explainer/): pick a region, a duration and the rain that fell, and see where it stands against the threshold and the landslides of the past. It runs in the browser, with no server. Good for a school or a public meeting.

**An AI assistant that does not swap units.** For an assistant like Claude the library has Python functions, in `rainfall_thresholds.facts`, such as `threshold_facts` and `assess_facts`. The rules to give the model are a constant, `ANSWER_RULES`. Since version 0.6 the library has no server of its own: whoever builds an assistant calls the functions directly, one per tool, and the server will be a single one for the whole family. The easiest mistake with thresholds is swapping the total for the intensity: writing "30.9 millimetres per hour" where the threshold asks for 30.9 millimetres in all. A check of the text, `check_answer`, finds numbers that are invented, badly rounded or in the wrong unit. It is tested on ten answers written on purpose, each with its known mistakes: it finds them all, ten out of ten.

The calibration bench really uses it. If the body wants, Claude writes a draft technical report. The bench first recomputes the threshold and the cost, and passes Claude only those summary numbers: never the gauge series nor the landslide dates. The check verifies every number with its unit. One mistake, one rewrite; another, no draft. The "to be read and signed" note is added by the code, not by the model.

## The limits, said plainly

**A threshold exceeded is not an alert.** It says the rain looks like the rain that triggered landslides before. The official alert is the criticality bulletin of the Civil Protection Department and of the regional civil protection.

**It does not say where a landslide will fall.** Slope, soil, vegetation, the rain of the weeks before: they matter as much as today's storm.

**The radar thresholds are young.** They are flat and, where landslides are few, uncertain: on radar only Liguria and Trentino-Alto Adige have a line of their own. Read them as a measure on radar rain, not as the gauge line moved down. On weather models, no threshold is validated.

**The cost in false alarms is measured only on a small scale.** The tools are there, from TSS to the ROC curve, and give the same numbers as Limen's own. But the test on 2026 counts nine landslides, almost all in the north: a first look, not a validation.

## Why it is worth it

This series started from a simple question: what can you do with public data on landslides and floods? The Civil Protection radar says how much it rained. The ISPRA inventory says where the mountain has already moved. The e-ITALICA catalogue says how much rain, in the past, was enough.

They are three public works, made by different people over decades. Put together, with their limits written next to them, they let a town, a researcher or a journalist ask a precise question and get an honest number. Not a forecast, not an alert: a number, with its unit and its source.

---

**Read more:** the [rainfall-thresholds site](https://agentengineering.it/rainfall-thresholds/), the [code on GitHub](https://github.com/agent-engineering-studio/rainfall-thresholds), the [five notebooks](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/notebooks), the [calibration bench](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/app) and the page on [reuse in the public administration](https://agentengineering.it/rainfall-thresholds/riuso/) (in Italian).

**Join in:** do you have a local threshold, dated landslides of your area, or did you find a trap in the data? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Data: e-ITALICA v4 (Brunetti M.T. et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Radar rain © Dipartimento della Protezione Civile, CC BY-SA 4.0. Landslide events © ISPRA — IdroGEO, CC BY-SA 4.0. This article and the library are not affiliated with the CNR, ISPRA or the Department.*
