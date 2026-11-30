---
title: "AI writes words, never numbers: limen-agents"
description: "An episode of the Open Data series. Where a language model enters Limen: providers chosen by the keys, a monthly spending cap, the project's one MCP server over the open data, an A2A agent and the agents that put a warning into words. Each with a check that rereads the numbers against the data, and the holes in that check written alongside."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen-agents", "limen", "artificial-intelligence", "mcp", "python"]
series: "opendata"
project:
  name: "limen-agents"
  repo: "https://github.com/agent-engineering-studio/limen-agents"
  docs: "https://agentengineering.it/limen-agents/"
draft: true
lang: "en"
---

When Limen tells in Italian what it sees in a region, a language model also writes the English version. If the translation has even one number different from the original, it is **thrown away**. Not corrected, not flagged and kept: thrown away. The log keeps one line, `traduzione.numeri_diversi`, with the Italian numbers and the English ones side by side.

It is a small rule, and it sums up the whole library of this episode: **AI writes words, never numbers.** The numbers come from the data.

## The library in brief

`limen-agents` is the place where a language model enters [Limen](https://github.com/agent-engineering-studio/limen), the open early-warning engine for landslides, floods and wildfires in Italy. And it is the only place. The data libraries no longer have any model or any server. [`limen-core`](/en/blog/dove-i-dati-si-incontrano-limen-core/), told in the previous episode, joins the data and calls no model. Limen, the application, uses both.

It is on [PyPI](https://pypi.org/project/limen-agents/), at version 0.5.0, under the Apache-2.0 licence. It is alpha: versions 0.1 to 0.5 all came out on 29 November 2026, moving the code out of Limen one piece at a time. The [documentation](https://agentengineering.it/limen-agents/) and the [code](https://github.com/agent-engineering-studio/limen-agents) are open.

Without configuration it calls no model. A paid model needs its key. A model on your own machine needs a local server.

## What it really does

There are five pieces inside.

**The model providers.** One interface, five providers: Anthropic, OpenAI, Microsoft Foundry, llama.cpp and Ollama. The choice follows the keys that are present, in this order: an Anthropic key, if its package is installed; then an OpenAI key; then Foundry; otherwise llama.cpp, the self-hosted model. Ollama is used only when asked for. If you ask for a provider without its credentials, the error says which credential is missing. No printout of the objects shows a key.

**The spending cap.** `MonthlyBudget` reads how much was spent in the month and stops calls beyond the limit. The rule that matters is another one: **if the spend cannot be read, no call goes through.** A budget that cannot be checked is closed.

**The MCP server.** MCP is the protocol an AI assistant uses to call outside tools. Before, each of the ten libraries of the series had its own server. Now there is one, built on the official package of the protocol, with 14 read-only tools: radar rain and storms in progress, IFFI landslides, earthquakes, fire danger and active fires, river discharge, the Copernicus EMS activations and the water they saw, ground motion, and two service tools, `evidence` and `check_numbers`. Each tool reads a library through the readings of `limen-core`.

**The A2A agent.** A2A is a protocol an agent uses to find another agent and write to it. Limen publishes its card, and another agent sends it a request like this one: `{"hazard": "landslide", "cells": [{"id": "a", "lon": 16.05, "lat": 38.91}]}`. By default the answer **uses no model**: it returns what the sources say, as data.

**The agents that tell the story.** There are six, moved from Limen with prompts identical byte for byte. The risk analyst writes the anomalies of an assessment. The briefing tells the assessment in Italian, between 220 and 400 words. The translator takes it into English. A fourth rewords the nightly notes on data quality. A reviewer, a second model, judges whether a story is faithful to its data. And an extractor reads newspaper headlines and pulls out the events. None of them is authoritative: they reword, never change a score, and each has a version without a model for when the model fails.

## Where it can mislead

**A true number said of the wrong thing passes the check.** `unknown_numbers` looks in the text for the numbers that are not in the message the model received. It finds invented ones. It does not find a true number said of the wrong thing: the rain of one municipality attributed to the one next door, for instance. The README lists it among the limits, and it is the most serious hole in the library. For rain and for IFFI the briefing also uses the finer checks of `limen-core`, but the hole remains for everything else.

**A warning is not a correction.** If the briefing quotes a rain number that the check does not find in the data, the text is not changed: the number becomes a warning in the log. Whoever publishes must read it. The translator and the data-quality note are stricter: one number too many and the text is thrown away.

**"No data" is not "nothing".** The rules the model receives are the ones written in each library, joined, plus those of the readings. They say: every number comes from a result; `null` means not measured, never zero; ground motion before a day is a description of the past, never a warning or a forecast; the water share of Copernicus EMS is of the observed part of the place; every answer quotes its attribution. They are rules given to a model. A model may not follow them, and that is why the checks exist.

**The server does not ask who you are.** The MCP server and the A2A agent have no authentication. They listen only on the local machine, `127.0.0.1`. Exposing them to a network is the choice of whoever installs them, and the `SECURITY.md` file says to put a proxy with authentication in front.

## What you can build with it

```bash
pip install "limen-agents[mcp]"   # the MCP server over the libraries
claude mcp add limen -- uvx --from "limen-agents[mcp]" limen-agents-mcp
```

With the second line an assistant like Claude Code can ask for the rain at a point or the landslides nearby, and get numbers with their source. An application adds its own tools to the server. This is how Limen adds its assessments and alerts:

```python
from limen_agents.mcp_server import create_server

async def assessment(aoi: str) -> dict:
    """The latest assessment of an area."""
    ...

server = create_server(extra_tools=[assessment])
```

And the providers, chosen by the keys:

```python
from limen_agents.llm import ChatMessage, LlmConfig, resolve

factory = resolve(LlmConfig(anthropic_api_key="..."))
client = factory.create("Briefing")
text = await client.chat([ChatMessage("user", "...")])
```

Who gains? A municipality or an association that wants an assistant on open hazard data without writing ten integrations. Whoever builds another agent, which can ask Limen what the sources say without using a model. And whoever wants a model on their own server, sending nothing outside: llama.cpp is the choice when there is no key.

## Testing the agent

A check on numbers is not enough to say whether an assistant answers well. That is why the library has a test: 31 questions in Italian and English on ISPRA IdroGEO data. The hazard and exposure of an area, rankings, landslide counts, a point, monitoring, the meaning of codes, and three traps: a place outside Italy, a town that does not exist, "is my house safe?".

The right answer is **not written by hand**: it is recomputed from the public IdroGEO API on every run. The grade is given by a program, not by another model: counts exact below a thousand, within 0.5% above; traps passed only with "not available". It also measures whether the answer cites ISPRA and whether the agent checked its numbers before answering.

The first taste, when the test still ran inside `ispra-idrogeo`: 5 right answers out of 5, ISPRA cited every time, about 23 US cents. And the number check **never used**. The model answered right, but did not verify. All 31 questions cost about one and a half dollars with Claude Sonnet 5.5. The full run on this server has not been published yet. On every change to the code, instead, the automatic checks run a version with no model and no network, which tests the server, the grading and the report: it costs nothing, but says nothing about Claude.

## The limits, stated plainly

`limen-agents` is not a warning. The official warning is the criticality bulletin of the Civil Protection Department and of the Region.

Some sources need set-up. Without the free Copernicus key, ground motion answers with an error that names the variables to set. Without the GloFAS store on disk, river discharge does the same. The first ground reading at a point downloads about 60 MB, and the motion before a day needs a table of about 250 MB fetched beforehand. Copernicus EMS activations are searched by country, not by area: first you find the code, then you read the activation.

And the hole in the check is the one stated above: it finds invented numbers, not ones put in the wrong place.

## Why it is worth it

A language model is good at writing and cannot count honestly. The choice of this library is not to ask it to: the numbers come from the data, the model puts them into sentences, and a program rereads the sentence. When the program disagrees, the program wins.

Keeping all this in one library means the rule is written once. The day the check learns to catch a true number said of the wrong thing, it will learn it for the briefing, for the translator, for the MCP server and for whoever uses it.

---

**To go further:** the [limen-agents code](https://github.com/agent-engineering-studio/limen-agents), the [documentation](https://agentengineering.it/limen-agents/), the [changelog](https://github.com/agent-engineering-studio/limen-agents/blob/main/CHANGELOG.md) and the [agent test](https://github.com/agent-engineering-studio/limen-agents/tree/main/evals), the package on [PyPI](https://pypi.org/project/limen-agents/). The previous episode: [limen-core](/en/blog/dove-i-dati-si-incontrano-limen-core/). The [Limen code](https://github.com/agent-engineering-studio/limen).

**Take part:** found an answer with a number the data do not say, or a way to catch a true number said of the wrong thing? Tell us in the [GitHub discussions](https://github.com/orgs/agent-engineering-studio/discussions).

*Code Apache-2.0. The data read by the tools keep their own licences: radar © Civil Protection Department and IFFI © ISPRA, CC BY-SA 4.0; INGV, EFFIS, NASA FIRMS, GloFAS, Copernicus EMS and EGMS as stated in each answer. The test costs are README estimates at list prices; the report of each run gives the measured ones. Version 0.5.0, counts of 30 November 2026. This article and the library are not affiliated with the bodies that publish the data or with the model providers.*
