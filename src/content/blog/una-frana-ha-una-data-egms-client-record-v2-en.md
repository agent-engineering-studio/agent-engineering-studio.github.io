---
title: "A landslide has a date, not a measurement: the format that puts open data together"
description: "Update of the fourth episode of the Open Data series. What changed in egms-client: a smaller file for those who build a model, and version 2 of the format the libraries of the series use to exchange data, dated landslides included."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "egms-client", "copernicus", "egms", "landslides", "json-schema", "python"]
series: "opendata"
project:
  name: "egms-client"
  repo: "https://github.com/agent-engineering-studio/egms-client"
  docs: "https://agentengineering.it/egms-client/"
draft: true
lang: "en"
---

In the landslide inventory of ISPRA, the Italian environment agency, there is a landslide in Valle d'Aosta dated "2010". Not a day: a whole year, 365 days. There is another, in Liguria, dated 6 November 2014 at 08:41, with its point known within 100 metres. They are two real landslides, read on 28 November 2026.

In the fourth episode I had written a common format for open data: a measurement, with its source, its date, its place and how far to trust it. That format could not write either landslide. A landslide is not a measurement. It is something that happened, with a date that may be an hour wide or a year wide.

This episode is about version 2 of that format, and one more thing that changed in egms-client since then.

## The data in brief

The data of the library is still the **European Ground Motion Service**, EGMS: the velocity of Europe's ground, measured by the Copernicus satellites. Nothing changed there. The latest release runs from 9 December 2020 to 19 November 2025, the data are free with attribution, and downloading them needs a free key.

Two things changed around the data.

The first is a file. For every square of 100 kilometres the archive gives a text file of about 250 megabytes. It has **316 columns**: 302 are dates, one for each pass of the satellite, and 14 describe the point. Since version 0.10 the library can keep the 14 only, and drop the rest.

The second is a format. egms-client is the home of the **record**: one way to write a piece of open data, whatever its source. Every library of the series writes records, and none imports the code of another. Version 0.11 adds version 2 of the format.

## What it really measures

A **record** is a small document in JSON, the text format most used to exchange data between programs. It says a number and, next to it, five things: the source, the licence, the time, the place and how far to trust it. A file, the **schema**, sets the rules, and a program checks that every record keeps them.

Version 1 knew three kinds of record: a measurement, an answer already computed, a map. It was enough for the velocity of the ground, for rain, for a threshold.

Then came a decision. The libraries of the series will also exchange ISPRA's **dated landslides**, as records. The inventory has 721,457 landslides; 28,076 of them have a date. Apart from those there are 1,744 recent events, nearly all since 2018. They serve one precise purpose: checking a rainfall threshold. To know how much rain fell before a landslide, you need to know when it slid.

Version 2 adds what was missing, in five points.

A fourth kind of record, the **event**: something that happened, such as a landslide or a rainfall event.

**How wide the date is.** It may be known to the hour, to the day, or only as an interval, and the record says how many days.

**The time as the source writes it.** "08:41", with no time zone, because the source gives none.

**How wide the place is**, in metres. Zero means exact. Empty means the source does not state it. And the place itself may be missing.

**Values that are not numbers.** A yes or a no, such as "it is the main event of a series". Or a code, such as the type of movement or the ISTAT code of the municipality, with the name of the list it comes from.

![A landslide of the IFFI inventory dated 2010, written as a record: next to each field, what it says](https://raw.githubusercontent.com/agent-engineering-studio/egms-client/main/docs/images/blog/record-v2-en.png)

*The landslide of Valle d'Aosta dated "2010", written as a record. Data: ISPRA – Regioni e Province Autonome, Inventario dei Fenomeni Franosi in Italia (IFFI), idrogeo.isprambiente.it, CC BY-SA 4.0.*

To know whether version 2 is enough, I tried it on two real contracts. The first is the dated landslide of ispra-idrogeo: it has 16 fields, and all 16 find a place, on five real landslides. The second is the comparison between a rainfall event and its threshold, from rainfall-thresholds: in version 1 it lost its two yes/no values, in version 2 it does not.

Version 1 was not touched. A record says which version it follows, and a version 1 record is checked with the rules of version 1. Version 2 only adds: every example of version 1 is also valid as a version 2 record.

## Where it can mislead

**A date one year wide is not a day.** The landslide of Valle d'Aosta is dated "2010". A program that compares it with rain needs one instant. If it takes 1 January, it looks at the rain of December 2009. The record keeps both things: the interval, from 1 January to 31 December, 365 days, and an instant. And it says that the instant is a convention, not a measurement.

**"The end of the day" must be said precisely.** The convention chosen is the next midnight, Rome time. For a landslide of 1 January 2010 that is 23:00 universal time. For one of 1 July it is 22:00, because of summer time. It is not "24 hours later": 31 October 2010 lasted 25 hours. And it is not 23:59:59. The rain is hourly, every hour ends at its time stamp, and one minute before midnight falls inside an hour instead of on its edge.

**A time zone is not a fixed number.** Among ISPRA's events there is a landslide of 9 June 1545, in Emilia-Romagna. Before 1893 Italy had no national time: Rome kept its own local time. For that day, midnight in Rome falls at 23:10:04 universal time, not at 23:00. Whoever computes with "one hour less" is ten minutes off. It is an edge case, but it tells which way is right: use the zone, not a fixed offset.

**Not known is not "no".** For the landslides of the inventory the source does not say whether they are the main event of a series. The record writes empty. Writing "no" would be inventing. It is the same rule as in the previous episode, where a forest with no measurements is not still ground: here it holds for a yes/no.

**The point of the inventory does not say how exact it is.** The recent events state it: exact, 100 metres, one kilometre, ten. The landslides of the inventory write "exact" for every record, so the field tells nothing apart. ISPRA's library leaves it empty, and so does the record.

There is also a mistake of mine to correct. In the documentation of version 0.10 I had written that the file with the 14 columns weighs "a few megabytes". I counted: in a row of the 2020-2025 release the 14 columns are 75 characters out of 1,494, a twentieth. Out of 250 megabytes that is about **13**. It is a twentieth of the space, but it is not a few megabytes. The documentation now says 13.

## What you can build

The check of records installs with one line:

```bash
pip install "egms-client[records]"
```

To check a file, from the terminal:

```bash
egms records landslide.json
```

And from Python, to know what is wrong with a record:

```python
from egms_client.records import problems

landslide = {
    "schema": "opendata-record/v2",
    "kind": "event",            # something that happened
    "event": "landslide",
    "source": {"name": "IdroGEO, IFFI", "licence": "CC BY-SA 4.0"},
    "made_by": {"name": "my script"},
    "time": {
        "first": "2010-01-01", "last": "2010-12-31", "exact": True,
        "precision": "interval", "days": 300,   # wrong: they are 365
    },
    "where": None,              # the source gives no place
    "reliability": None,        # nobody says how far to trust it
}
print(problems(landslide))  # ['time/days: 300, but first to last are 365 days']
```

The check finds what a schema alone cannot say: an interval of one day, days that do not match the dates, an accuracy stated for a place that is missing. And it refuses, as before, any field named alert or risk.

On top of this there are three uses.

**Exchanging data between libraries without tying them together.** Whoever writes a library copies the schema file into its tests and checks what it produces. It does not import egms-client. This is how ispra-idrogeo and rainfall-thresholds will write their records.

**A model that reads less.** Statistics per square kilometre need the position, the acceleration and the seasonality of every cell, not the whole series. With `keep=("tiff", "attributes")` the library keeps only the 14 columns beside the map, and does not leave the 250-megabyte file on the disk. Limen did the same thing on its own, with a copy of the library's rules. A test checks that the two ways give the same grids, cell by cell.

**Writing a fact, not only a measurement.** A municipality can also write a reported subsidence or a site visit as a record, and check it with the same command. The page of egms-client does not show it yet, though: I say so among the limits.

## The limits, stated clearly

**The page still shows version 1 only.** A version 2 record is valid, but the page sets it aside and says so among the sources. A record with no place has nowhere to go on a map, and drawing an event is work still to do.

**The schema does not guarantee the convention.** The record carries the sentence "end of the day, Europe/Rome". No check can verify that two libraries computed the same instant for the same day. The tests of each library guarantee it, not the format.

**The records of the other libraries do not exist yet.** I verified that their data fit the format, on five real landslides and on a rainfall event computed by the library. The functions that write them, in the two libraries, are the next step.

**A code names its list in words.** "ISTAT region code" is a text, not a link to an official list. A program cannot verify that the code exists.

**None of this, alone, improves the prediction of landslides.** In the previous episode I wrote that the velocity of the ground tells cells with landslides from the others no better than chance. I did not measure that number again, and there is no reason to think it changed. A common format serves to run the test again with the right dates, not to win it.

And the usual rule stays: a record is not an alert. It says what was measured or what happened. The official word on risk belongs to the Civil Protection and the Regions.

## Why it is worth it

Four libraries read four public datasets: rain, thresholds, landslides, the ground. Each is made to stand alone. There are two ways to put them together. One is to make them depend on each other, and then changing one breaks the others. The other is to agree on how a piece of data is written.

The second way costs something dull: deciding what "the end of the day" means, and writing it down. But whoever comes next, a municipality, a regional agency, a researcher, finds a file of rules and real examples, and can write their data the same way without asking anyone's permission.

---

**Read more:** the [egms-client site](https://agentengineering.it/egms-client/), the [design of the format](https://agentengineering.it/egms-client/design/open-data-schema/), the [version 2 schema](https://agentengineering.it/egms-client/schema/opendata-record-v2.json), the [real examples](https://github.com/agent-engineering-studio/egms-client/tree/main/examples/records-v2) and the [previous episode](/en/blog/suolo-che-si-muove-copernicus-egms-client).

**Join in:** do you have data that does not fit this format? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions): version 2 came from two pieces of data that did not fit version 1.

*Ground motion data: EGMS, Copernicus Land Monitoring Service, © European Union. Landslides: ISPRA – Regioni e Province Autonome, Inventario dei Fenomeni Franosi in Italia (IFFI), idrogeo.isprambiente.it, CC BY-SA 4.0. This article and the library are not affiliated with the European Commission, the European Environment Agency or ISPRA.*
