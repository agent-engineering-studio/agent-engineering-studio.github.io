---
title: "A model that learned the rain: IRENE put to the test of the radar, and the next 24 hours"
description: "An update to the first episode of the Open Data column. IRENE, the learned nowcast built by FBK for the ARCO Data Hub, measured on 120 storms of 2020 against the extrapolation of dpc-radar: where it wins, where it does not, what it costs. And past the hour, the national weather model ICON-2I read by the new library icon2i: the Play button of the map now shows the next 24 hours."
pubDate: 2026-12-03
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "irene", "icon2i", "nowcast", "radar", "machine-learning", "python"]
series: "opendata"
lang: "en"
project:
  - name: "dpc-radar"
    repo: "https://github.com/agent-engineering-studio/dpc-radar"
    docs: "https://agentengineering.it/dpc-radar/"
  - name: "icon2i"
    repo: "https://github.com/agent-engineering-studio/icon2i"
    docs: "https://agentengineering.it/icon2i/"
draft: true
---

In the first episode dpc-radar forecast the rain of the next two hours in a simple way: it takes the rain of now and moves it in the direction it was moving over the last half hour. This is called **extrapolation**. It knows nothing of storms that are born or die.

Then came IRENE. It is a **machine learning** model: instead of being given a rule, it learned from five years of radar maps how rain changes. The Bruno Kessler Foundation built it for the ARCO Data Hub, and its weights are public.

There was only one question: is it better than what we had? I measured it on 120 storms, with the same numbers dpc-radar publishes for itself. This episode tells what came out, and why from today IRENE is part of dpc-radar and of Limen.

And it tells the next step. No nowcast, learned or not, goes beyond a couple of hours. Whoever opens a rain map also asks about tonight and tomorrow. That takes a weather model, and Italy has an open one: ICON-2I. A new library, **icon2i**, reads it, and the map of dpc-radar now looks a day ahead.

## The data in short

The data are those of the first episode: the radar maps of the Italian Civil Protection, one image every five minutes, one pixel for every kilometre of Italy. The product is called **SRI**, the intensity of the rain at the ground, in millimetres per hour.

IRENE reads the last six maps, the last half hour, and gives back not one forecast but ten. Each is a possible future, and is called a **member**. Where nine members out of ten bring 5 millimetres, the probability is high. Where only one does, it is low.

IRENE was trained on the maps from 1 January 2021 to 11 December 2025. This matters. A model measured on the days it has already seen looks better than it is. So the real test is on 2020, the first year with a map every five minutes: 120 storm moments between July and December, drawn at random with the same rule as the measures already published.

## What it really measures

For each moment I asked IRENE and dpc-radar for the rain of the next hour, and compared it with what the radar really saw, pixel by pixel, over the whole of Italy.

The main number is called **CSI**. Take all the pixels where rain over a threshold was forecast or fell: the CSI says in how many of them it was both forecast and fell. 1 is perfect, 0 is always wrong.

On widespread rain IRENE wins clearly. For rain of at least 1 millimetre per hour, one hour ahead, its CSI is 0.48. The extrapolation of dpc-radar scores 0.36. Leaving the map of now where it is, the forecast that knows nothing of motion, scores 0.30. For rain of 5 millimetres per hour the picture is the same: 0.24 against 0.17.

It also wins on probability, which is what it was made for. To say how much a probability is worth one uses the **Brier skill**: 0 means no better than repeating everywhere how often it rains, 1 is perfect. For 20 millimetres in the hour IRENE's probability scores +0.20, dpc-radar's +0.10. For 10 millimetres in two hours, +0.33 against +0.22. IRENE is better at every threshold and at every lead time.

## Where it can mislead

**On heavy rain it does not win.** At 10 millimetres per hour, one hour ahead, IRENE's CSI is 0.07 and the extrapolation's 0.08. And here is the most important flaw. The mean of the ten members forecasts heavy rain on a quarter of the pixels that then get it. Ten different futures, put together, cancel out exactly where the rain is most intense: the core of the storm disappears. Even a single member has only half of it. The extrapolation, which moves the rain without touching it, forecasts the right amount, though often in the wrong place.

**Past the hour it should not be used.** IRENE was trained to forecast 60 minutes. At two hours the heavy rain in its mean almost vanishes. With the measure that forgives a core a few kilometres off, the **FSS** over squares of 20 kilometres, IRENE scores 0.05 and the extrapolation 0.23.

**The training years do not help it.** I also repeated the measure on the 120 moments of 2021-2025 already published, inside its years. Same picture, same gaps: 0.46 against 0.34 on widespread rain, 0.06 against 0.08 on heavy rain.

**It costs.** On a laptop, without a graphics card, IRENE takes about 18 seconds per member for two hours of forecast. Ten members are three minutes. The extrapolation takes 2.6 seconds. With three members and half an hour the answer comes in about 9 seconds: enough for a map every five minutes, not for much more.

**The ARCO Data Hub does not have the same rain as the API.** IRENE reads the maps of the ARCO Data Hub. At the same minute, the ARCO SRI has about 85% of the rain of the SRI served by the Civil Protection API. At Melito di Porto Salvo, on the night of 10 October 2026, half. The numbers of the first episode and those read from the ARCO should not be set side by side.

**The weights are a pickle, with a licence to be clarified.** The format they are published in runs code when it is loaded. So IRENE runs in a container of its own, without privileges, and the library talks to it over the network without ever loading it. The code is under the BSD-2-Clause licence. Whether that covers the weights too, the authors have not said yet: it is the first of the open questions for them.

## What you can build with it

From dpc-radar 0.8 IRENE is an **optional engine**: not a dependency, not the default. The extrapolation stays the basic forecast, and the only one past the hour. IRENE is added beside it, up to 60 minutes, for what it does best: probability.

The server starts with Docker. The first time it downloads the weights from Hugging Face, 770 MB, and checks their fingerprint. Then you install the extra:

```bash
docker compose --profile irene up -d irene
pip install "dpc-radar[irene]"
```

```python
from dpc_radar.irene import Irene

irene = Irene()  # http://127.0.0.1:8086
melito = [(15.78, 37.92)]

# frames: the last six SRI maps, five minutes apart
irene.chance(frames, mm=20, minutes=60).sample(melito)  # the share of ten members
irene.rain_ahead(frames, minutes=60).sample(melito)  # the mean of three members, in mm
```

The answer has the same shape as dpc-radar's forecasts: you put it next to the probability of the extrapolation and look at both.

In Limen, the system that brings these libraries together, IRENE starts with the stack: `make up` launches it at the end, after everything else. A computer without 7 GB of memory to spare turns it off with one line in the configuration file. If it does not start, Limen goes on without it.

## Past the hour: the next 24 hours, with ICON-2I

The Play button of the dpc-radar map looked backwards: it ran through the last thirteen radar frames. Now it shows the next 24 hours, from now, and every frame says its day, its time and where it comes from.

![The rain map of dpc-radar with the bar of the next 24 hours: "now" on the left, the next day on the right; the frame shown is a forecast of the ICON-2I model](/images/blog/dpc-radar-prossime-24-ore-en.jpg)

*The map stopped on an hour of the model, on the evening of 3 December 2026. There was almost no rain over Italy: the map is rightly empty.*

**The first frame is the radar**: the newest published, the rain that is falling. **Up to two hours it is dpc-radar's extrapolation**, striped in the bar, one frame every ten minutes: not IRENE, which stays off the map until the licence of its weights is clear. **From two to twenty-four hours it is ICON-2I**, dotted: the rain forecast hour by hour by the national weather model.

The buttons at the top, the rain already fallen in the last 1, 3, 6, 12 and 24 hours, stay where they were. While Play runs they switch off, and come back with Pause: the rain that fell and the rain forecast are never mixed up.

**ICON-2I** is the model of the [Agenzia ItaliaMeteo](https://www.agenziaitaliameteo.it/). It does not move the rain already seen: it computes the atmosphere, and so it also sees the storms yet to be born. It starts twice a day, at 00 and 12 UTC, on a grid of about 2 kilometres, and looks three days ahead. Every run comes out on [MeteoHub](https://meteohub.agenziaitaliameteo.it/nwp/ICON-2I_SURFACE_PRESSURE_LEVELS/) as open data, CC BY 4.0, with no key and no registration.

To read it there is a new library, small like the others of the family: **[icon2i](https://agentengineering.it/icon2i/)**, already on PyPI. It finds the newest run, downloads it once (about 80 MB), keeps two, and returns the rain of every hour as a map or at a list of points.

```bash
pip install icon2i
icon2i rain 15.29 37.08 --hours 24   # the next 24 hours at Siracusa, hour by hour
```

It has the shape of dpc-radar's radar readers: ask the rain of some hours at some points, get a dictionary back. The radar for the hours gone, the model for the hours to come. The two libraries do not import each other: the map uses both, and in the next version of limen-core the forecast rain sits next to the measured rain, at the cells most at risk.

There were traps here too. The file says it holds an "intensity" in kilograms per square metre per second, but the values are the rain since the start of the run: the rain of an hour is the difference of two totals. For about an hour and three quarters after the start, the folder of the new run is there but the file is not. And by rounding a total can go down by a hair: the library reads that as zero, not as negative rain.

## The limits, stated clearly

The measure is on storm moments drawn at random, not on the rarest events. It is in radar millimetres, not rain-gauge millimetres: where the radar is wrong, both models are wrong. It is on a single season outside the training, the second half of 2020. 2026 will be the second test.

ICON-2I is a forecast, not a measure: on 10 October, for Melito di Porto Salvo, the forecast said 20 millimetres and 192 fell. The further ahead it looks, the more it misses the valley and the hour; the map writes "Forecast" on each of its frames. And it is one run: one rain per hour and per point, not how likely it is. The hours to come read better as sums of several hours than as one hour on one pixel.

And none of these forecasts is an alert. The alert comes from the criticality bulletin of the Civil Protection.

The result, in one line: IRENE says better *whether* it will rain in the next hour, the extrapolation says better *how much* it will rain where it rains hard, and past two hours the model speaks. That is why dpc-radar has all three.

The full tables, the commands to repeat the measure and the code: [the forecast page](https://agentengineering.it/dpc-radar/api/nowcast/#against-irene-a-learned-nowcast) and [the IRENE page](https://agentengineering.it/dpc-radar/api/irene/) on the dpc-radar site. The discussion is on [issue #55](https://github.com/agent-engineering-studio/dpc-radar/issues/55). The library of the model is on [GitHub](https://github.com/agent-engineering-studio/icon2i), and the map runs with `docker compose up` in the [dpc-radar repository](https://github.com/agent-engineering-studio/dpc-radar), on http://localhost:3000.
