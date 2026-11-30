---
title: "Three hazards, ten libraries, one engine: what open data taught us"
description: "Closing episode of the Open Data series. Ten public data services on landslides, wildfires, floods and earthquakes, ten open libraries that read and measure them, and Limen, the engine that brings them together. With the lesson that came back in every episode, and the library we decided to keep switched off."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen", "landslides", "wildfires", "floods", "earthquakes", "python"]
series: "opendata"
project:
  name: "limen"
  repo: "https://github.com/agent-engineering-studio/limen"
  docs: "https://limen-docs.agentengineering.it/"
draft: true
lang: "en"
---

In 2016, after the Amatrice earthquake, 39 rain-triggered landslides came down in the Marche. We asked our engine whether, knowing how hard every square kilometre had shaken, it would have seen more of them. The answer was no. It did not see a single one more. In exchange, for the whole seismic sequence, it would have raised **23 times as many alerts**.

So the tenth library of this series, the one on INGV's shaking maps, works, is measured and is public. But in the engine it stays switched off. It is the most honest way to close a series about how far to trust data.

## Ten datasets, one question

The series started from a simple question: what can you really do with public data on natural hazards in Italy? Each episode took one open data service, read it with a Python library, and told what it measures, where it misleads and what it does not say.

The **landslide chapter** had four episodes. The [Civil Protection radar](/en/blog/pioggia-radar-protezione-civile-dpc-radar/) told how much rain falls: at Melito di Porto Salvo, on 10 October 2026, the forecast said 20 millimetres and 192 fell. The [ISPRA inventory](/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo/) told where the mountain has already come down: at Casamicciola, before the 2022 mudflow, 213 landslides were on record. The [e-ITALICA rainfall thresholds](/en/blog/soglie-pioggia-frane-rainfall-thresholds/) told how much rain was enough in the past. The [EGMS satellites](/en/blog/suolo-che-si-muove-copernicus-egms-client/) told where the ground moves even without rain: at Rione Terra in Pozzuoli it rises by 145 millimetres a year.

The **wildfire chapter** had three. [NASA's active fires](/en/blog/incendi-visti-dallo-spazio-nasa-firms-client/) are the signal, and they put the Taranto steelworks at the top of Italy's fires, with 3,308 days of "fire". [EFFIS burnt areas](/en/blog/aree-bruciate-pericolo-incendi-effis-client/) are the ground truth, and that truth comes in two versions: 50,277 hectares or 15,488, in the same box, depending on which list you read. The [Fire Weather Index](/en/blog/pericolo-incendio-fire-weather-index-fwi-chain/) tells how far the weather has made a forest ready to burn: at Montegiordano, with the wrong rain, it gave 50; with the measured rain, 26.

The **flood chapter** had two. The [GloFAS river model](/en/blog/portata-fiumi-copernicus-glofas-ewds/) sees the 2023 flood of the Lamone at Faenza and misses the 2022 flood of the Misa at Senigallia: 0.4 cubic metres per second against a threshold of 33.4. The [Copernicus EMS maps](/en/blog/alluvioni-viste-dallo-spazio-copernicus-ems/) tell where the water reached, and where nobody looked: on 2 May 2023 the satellites had seen only 7% of Faenza.

Then there was one more episode, on [earthquakes](/en/blog/terremoti-scuotimento-shakemap-ingv-shakemap/). We will come back to it shortly.

## The lesson that kept coming back: not measured is not zero

Ten different services, published by different bodies, in different formats. And yet the most serious trap was almost always the same: **a gap read as a zero.**

FIRMS does not see every fire. We measured it on 10,290 burnt areas in Italy: it sees 20% of fires under 30 hectares and 87% of those between 300 and 1,000. And between 27 July and 10 August 2022 one satellite has no data on any day. An empty answer, there, does not mean "no fire". It means "not measured".

Copernicus EMS does the same with water. Inside the observed area, no polygon means dry. Outside it, it means nothing. Whoever mixes the two writes that a neighbourhood was dry when nobody had looked at it.

GloFAS does it with small rivers. For large floods lasting several days the model is a good witness: 16 out of 18. For a stream that bursts its banks after a few hours of storm it is not there, and no threshold finds a flood that is not in the data.

That is why every library has a function that says **how far to trust it**, place by place. It is not a technical detail. It is the difference between public data used well and public data that reassures by mistake.

## What Limen does with them

The ten libraries were born inside [Limen](https://github.com/agent-engineering-studio/limen), an open engine that splits Italy into 312,550 squares of one kilometre and, every hour, asks each of them three things: can this slope slide? Can water reach this place? Can this forest burn today? Each answer is a score from 0 to 1, with a 72-hour forecast.

The hardest part of Limen was not the calculation. It was **talking to the sources**: undocumented formats, services that answer "all good" with an error page, a steelworks that looks like a wildfire from space. We pulled that work out into small, independent libraries. None of them imports another. Only the engine brings them together.

In every chapter, one library brings the **signal** and another the **ground truth**. The measure between the two is made in Limen, on real past events. For wildfires in Basilicata in 2025, 79% of the days with a real fire were in Limen's high class. That alone is not enough: in the same year the high class was on in 43% of days anyway. The engine's value is the gap between the two numbers.

For landslides, refitting the rainfall threshold on the e-ITALICA landslides put about 95% of real landslides above the threshold, against 64% with the historical one. For floods, the Copernicus EMS maps became the truth the engine is measured against: 14 Italian activations, 3,593 cells in 9 regions.

## The library that stayed switched off

Back to Amatrice. The seismic component of the landslide engine weighs 0.15. The idea was simple: a slope that has just been shaken slides more easily. With the ShakeMap library we finally had the real data, cell by cell.

Before switching it on, we measured it, from August 2016 to February 2017. In the Marche the landslides caught stayed at 0 out of 39, with or without the earthquake. The cells on alert went from 0.55% to 5.35%. In Abruzzo alerts grew by 25%, again without a single landslide more.

The reason is in the data, not in the code. The e-ITALICA catalogue only collects rain-triggered landslides. Landslides triggered by rain on slopes that had just been shaken, the case where the component would help, number 12 in 25 years. The roughly 758 landslides the 2016 earthquakes set off do exist, in an American inventory, but we could not download them.

So the decision was: **off**. Data that does not improve a measure does not go into the engine, however good it is and however available. It will be reopened with better ground truth, or with a different idea: using the earthquake to lower the rainfall threshold, not to light up cells on dry days.

## AI writes words, not numbers

Every library offers its facts as data, with source, date and licence, and the rules to give an assistant written next to them. The rule is one: numbers come from the data; a model can explain them, never invent them.

We put it to the test with errors written on purpose. For NASA's fires, the check recognises all 21 prepared errors, but the text check alone finds 13. For rivers, it finds the 10 invented or badly rounded numbers, and none of the 5 true numbers attributed to the wrong thing. These are real gaps, and they are written down in the repositories. In Limen the model writes a summary per region, but it cannot change a score: a test checks it.

## The limits, stated plainly

Limen is not a warning. The official warning is the Civil Protection's, and the engine sits beside it: the bulletin says which zone; Limen tries to say where inside the zone, and why.

And Limen is still wrong, in one precise place. With rainfall reconstructed by models, the high landslide class catches few landslides: in Liguria, in November 2019, 11% of 131. In the Marche, in May 2014, none of 172. The score ranks cells well within a region, but rainfall, as we read it today, is the limit. It is the next piece of work.

The satellite data on moving ground, for now, feeds the trial models, not the map. And the machine learning models stay on trial: the engine with written-down formulas remains the one that counts, until a model beats it on real cases.

## Why it is worth it

Ten public services. The Civil Protection's radar and rain gauges, ISPRA's inventory, the CNR catalogue, the Copernicus and NASA satellites, the European river models, INGV's stations. We all pay for them, and almost all of them can be used for free, by citing the source.

The work of this series was small and stubborn: read them, measure them on real cases, write next to every number how far to trust it, and switch off what does not help. A municipality, a researcher or a journalist can start again from there.

The code is open, the data is open, the limits are written down. The rest is built by those who use them.

---

**Learn more:** [Limen's code](https://github.com/agent-engineering-studio/limen), the [Limen book](https://limen-docs.agentengineering.it/) (in Italian) and the ten episodes of the [Open Data series](/en/opendata/).

**Join in:** have you used one of these libraries, or do you know an event the engine should have seen? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*The sources and licences of every dataset are in each dedicated episode and in Limen's README. This article and the libraries are not affiliated with the bodies that publish the data.*
