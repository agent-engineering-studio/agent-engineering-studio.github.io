---
title: "Where's the bus, without a GPS on the bus: QuandoPassa"
shortTitle: "Where's the bus, without a GPS on the bus"
description: "A small town cannot afford the systems that track buses. But it already has the timetable. QuandoPassa is an open-source proposal that turns it into a map: where each bus is according to the timetable, the nearest stop, whether you can make it, how to get there. And it always says these are estimates."
pubDate: 2026-12-09
author: "Giuseppe Zileni"
tags: ["civic-tech", "quandopassa", "public-administration", "public-transport", "gtfs", "ai"]
lang: "en"
project:
  name: "quandopassa"
  repo: "https://github.com/agent-engineering-studio/quandopassa"
  docs: "https://agentengineering.it/quandopassa/"
draft: false
---

At the bus stop, the question is always the same: when is it coming?

In big cities the answer comes from a system that knows where every bus is. It is called AVM: a GPS on board, a SIM card, a control room that collects the positions, a maintenance contract. For a town service of two lines, like the one in Gioia del Colle, near Bari, those costs are out of reach.

But the town already has one thing: **the timetable**. If I know when the bus leaves the terminus, how long it takes between stops and which road it follows, I also know where it *should* be now.

That is the idea behind **QuandoPassa** ("when does it come"): the town bus on a map, without putting a GPS on the bus.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/01_mappa.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-demo.mp4" type="video/mp4">
</video>

*The demo, with the clock fixed on a Wednesday morning. The interface is in Italian; bus positions are estimates from the timetable.*

## What the person waiting sees

A web page, on a phone or a computer. No app to install, no sign-up.

**The buses on the map.** The two lines, Circolare A and Circolare B, with the buses in service moving along the streets. Each bus shows its line and direction.

**The nearest stop.** Tap "use my location" and you see the nearby stops, with the minutes on foot. For each bus coming, one word: "you'll make it", "hurry" or "you won't make it".

**The bus coming.** Open a stop and see how many minutes until the next bus, how many stops away it is and where it is now.

![A stop's card: you are 117 metres away, about 2 minutes on foot; the Circolare A bus arrives in about 10 minutes, 5 stops away; delay not detectable](/images/blog/quandopassa/03_fermata.jpg)

*The stop's card. Under the bus coming is the most important sentence on the page: "Ritardo: non rilevabile", delay not detectable.*

**How do I get there.** Choose where you start and where you want to go: a stop, an address, a place or a point on the map. Like a satnav, you see how far to walk, which bus to take, where to change and what time you arrive.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/08_come_arrivo.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-come-arrivo.mp4" type="video/mp4">
</video>

**Notices.** Roadworks, strikes, a detour for the market: the notice appears at the top. The suspended stop is marked in red, and trip planning avoids it.

**Bikes.** If the town has a bike-sharing service, the stations appear next to the stops, with the free bikes. To rent one, you go to the operator's app.

**Tickets.** QuandoPassa does not sell tickets. A button opens the transport company's online ticket office.

## The honesty of an estimate

Without a GPS on board, delay cannot be measured. If the bus is stuck behind a lorry, the map doesn't know.

We could have pretended otherwise and written "on time". We chose the opposite: the app says **"delay: not detectable"**, and the top of the page always says the positions are estimated from the timetable. Whoever uses it knows what they are looking at.

It is the same rule we follow in our open-data libraries: saying what the data doesn't know is part of the data.

## The assistant

There is also an assistant that answers in Italian. You ask it "when is the next bus from piazza Plebiscito?", "how do I get to the cemetery?", "where is line B now?".

The work is split in three, and nobody crosses the line:

1. the assistant **understands** the question: what you want to know, from where, which line;
2. the app **computes** the answer from the timetable, with the same code as the map, and writes a draft;
3. a language model, if the town plugs one in, **can only rewrite** the draft more naturally.

If the rewrite changes a time, a minute, a distance or a name, it is thrown away and the draft stays. Nobody makes up the times.

![The QuandoPassa assistant asked "how do I get to the cemetery?": walk 117 metres to the stop, take line A at 9:10, get off at 9:17, walk 172 metres; expected arrival 9:20](/images/blog/quandopassa/04_assistente.jpg)

*"How do I get to the cemetery?": minutes, metres and times come from the app's computation, and under the answer is the version of the timetable used.*

Out of the box the assistant uses no model at all: it runs on rules written for Italian, on the town's server, and no data goes to third parties. Your location, if you share it, stays on the phone and serves only the question of the moment.

And for people building other assistants there is an MCP server, the protocol AI assistants use to call external tools: seven read-only tools, from the nearest stop to the next departures to a route.

## What the transport office sees

The office has a back office. From there it changes stops, lines, timetables and calendars without calling a technician. Stops are moved by dragging them on the map.

It publishes notices: a suspended stop, a detour, a day without service. It sees them at once on the citizens' map.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/10_backoffice_avviso.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-backoffice.mp4" type="video/mp4">
</video>

*The office publishes a notice, and the suspended stop appears in red on the map.*

On every save, the timetable file in GTFS format is regenerated and checked. GTFS is the standard transport companies use to publish timetables: the same file Google Maps and Moovit use. So the office's work doesn't stay locked inside QuandoPassa: the town can publish it as open data.

The stops are the 20 areas of the proposal for new bus shelters. The map also helps to discuss them.

## Built to be reused

Another town changes the timetable file and a few settings, and has its own QuandoPassa. The code is open source, under the European EUPL-1.2 licence, and it is already listed in Developers Italia's [catalogue of software for reuse](https://catalogo-software.developers.italia.it/), where Italian public bodies look for ready-made programs instead of buying them again: here is [the QuandoPassa entry](https://catalogo-software.developers.italia.it/software/67b540d5-8e38-46fe-8260-a627e4325145). It means any town can take it, install it and adapt it, with no tender and no licence fees, as Italy's Digital Administration Code provides. And if a town improves it, the improvement goes back to everyone else.

It looks like Italian public websites, built with Bootstrap Italia, and fonts and icons are served by the server itself. The automatic accessibility check found no errors. A small Linux virtual machine is enough, with Docker or with a script that installs everything in one command.

## The limits, said plainly

**They are estimates, not measurements.** If the bus is late or changes route, the map doesn't know. The app always says so.

**Stop positions are approximate.** The coordinates come from OpenStreetMap. After a site visit, the real ones are written in and stay fixed.

**Trip planning allows at most one change**, and walking legs are estimated as the crow flies, not along the streets.

**It is a proposal, not a town service.** The pilot timetable is built from the bus-shelter proposal and a sample timetable, not from an official timetable of the transport company.

**Plugging in a language model needs an assessment first.** The guidelines for AI in Italian public administration require it, with a model inside the organisation or a qualified provider.

The road beyond estimates already exists. If the transport company publishes a GTFS-Realtime feed, even from a simple tracker on the bus, QuandoPassa can show real positions and delays instead of estimates. Nothing else changes.

Everything else, guides for citizens and for the town, installation and videos, is on the [project site](https://agentengineering.it/quandopassa/) (in Italian). You can try it on your own computer with `make up`.

A timetable is data almost every town already has. Put on a map, and told honestly, it answers the question everyone asks at a bus stop.
