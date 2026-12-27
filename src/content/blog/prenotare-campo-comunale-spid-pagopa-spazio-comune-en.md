---
title: "Booking a municipal facility in four steps: Spazio Comune"
shortTitle: "Booking a municipal facility in four steps"
description: "In many Italian towns, booking a sports ground, a gym or a hall takes several steps across different portals, and you often pay before you know whether the time is free. Spazio Comune is open-source software, reusable by any town, to do it from a phone in four steps, with SPID, pagoPA, a QR code and an AI assistant that helps but does not decide."
pubDate: 2026-12-09
author: "Giuseppe Zileni"
tags: ["civic-tech", "spazio-comune", "public-administration", "spid", "pagopa", "ai"]
lang: "en"
project:
  name: "spazio-comune"
  repo: "https://github.com/agent-engineering-studio/spazio-comune"
  docs: "https://agentengineering.it/spazio-comune/"
draft: false
---

Friday evening, eight o'clock, five-a-side football. It sounds simple.

Many towns have a sports ground, a gym or a hall that can be booked online. Often, though, the procedure is split into many pieces. Take one example among many: the municipal sports ground of Gioia del Colle, a town near Bari. I followed the procedure from start to finish on the town's website, and counted seven steps across two different portals:

1. read in the service page that you must attach the receipt of a payment you have already made;
2. open the payment portal and fill in the payment by hand, copying the fields from a sample image;
3. pay the fee and download the PDF receipt;
4. go back to the town's booking calendar and click the days one at a time to find out which times are free;
5. type your name, surname, phone and email, and write in the notes whether you play football or tennis;
6. upload the PDF and tick the consent box under a privacy notice several pages long;
7. print the receipt and bring it to the caretaker.

The weak point is the order. **You pay before you know whether the time is free.** If at step 4 Friday at eight is already taken, you paid for nothing and need a refund. And on the other side there is an office opening every PDF by hand to check that the payment is there.

It is not an isolated case: it is how many booking services work when they are built by putting different pieces together. **Spazio Comune** ("common space") was built to put these steps back in order.

## Four steps from a phone

With Spazio Comune the steps become four, on a single page, and you pay **after** choosing.

<video controls muted playsinline preload="metadata" poster="/images/blog/spazio-comune/01_home.jpg">
  <source src="https://agentengineering.it/spazio-comune/demo/spazio-comune-demo.mp4" type="video/mp4">
</video>

*The full demo, from choosing the time to the QR code. The interface is in Italian; SPID and pagoPA are simulated and the data is fake.*

**One: pick the time.** From the calendar, where every hour is free, taken or past, each in its own colour. Or write it to the assistant, the way you would say it to a clerk: "calcetto venerdì sera alle 20", five-a-side Friday evening at 8.

**Two: sign in with SPID or CIE**, Italy's digital identity and electronic identity card. Name, surname and tax code fill themselves in. Nothing to type again.

**Three: pay with pagoPA**, the national payment system for public bodies. The amount is ready, following the fees the town has set for each activity. While you pay, the time stays yours for 15 minutes. If you don't pay, it frees itself.

**Four: show the QR code to the caretaker.** From your phone, nothing to print. If the phone doesn't cooperate, you read out the booking code. And if you change your mind, you cancel online up to 24 hours before.

![The confirmed booking: the facility, the day and time, the QR code to show the caretaker, the booking code and the IUV code of the pagoPA payment](/images/blog/spazio-comune/05_ticket.jpg)

*The ticket: under the QR code is the code to read out to the caretaker, and the IUV code of the payment, the one that ties the money to the booking.*

## The assistant helps, you decide

The assistant does only two things.

The first: it turns a sentence into the nearest free times. Write "five-a-side Friday evening at 8": it works out the sport, the day, the part of the day and the hour, and looks at the real calendar. If 8 o'clock is already taken, it offers 7 or 9. So nobody pays for a time that is taken.

![The Spazio Comune assistant: the sentence "calcetto venerdì sera alle 20" and four free times offered for Friday 13 November, at 7 pm, 9 pm, 5 pm and 3 pm](/images/blog/spazio-comune/02_assistant.jpg)

*Friday at 8 pm was taken: the assistant offers the nearest free times. Under the box, the page says it is an artificial intelligence.*

The second: it answers questions about the service. How much it costs, how to pay, how to cancel. It answers only with the service's official information, and says where it comes from. If the answer isn't there, it says so and points to the office.

What it does **not** do matters as much. It does not book or pay for anyone: it suggests, and the person chooses. It does not receive personal data: tax code, email and phone are removed from the sentence before it reaches a model. The page declares that it is an AI, as the European AI Act requires. And if the assistant stops, the site keeps working with the calendar.

One technical choice makes all of this simpler. Out of the box the assistant **does not use a language model**: it uses a rule engine written for Italian. No graphics card needed, no data leaves the server, and the same question always gets the same answer. A town that wants freer sentences can plug in a model, even one installed on its own servers. But the model only extracts the words of the request: days, times and sports are always checked by the code, and a wrong field is thrown away.

## And the office?

The office keeps its job. It makes the same decisions as before, with fewer checks by hand.

From one page it sees the bookings of the next 14 days. It reserves a time for maintenance, for a school or for a sports club. It records who pays at the counter. It downloads a file for the accounts department, with the code of every payment. The calendar also opens in Outlook.

![The office page: paid bookings and pagoPA takings over 14 days, buttons for the accounts CSV and the calendar, and the grid of times: past, free, booked or reserved](/images/blog/spazio-comune/07_backoffice.jpg)

*The office page with the demo data: every time shows whether it is free, booked (with the booking number) or reserved.*

Opening hours, fees and closures are changed from an admin page, without calling a technician. The time slots of each day as the town's rules say, summer hours, public holidays, the patron saint's day, an extraordinary closure for works. Even an evening fee, when the lights go on. Every change applies at once, and stays written in a log: who, when, what.

![The admin page: the time slots of each weekday according to the town's rules](/images/blog/spazio-comune/11_admin.jpg)

The caretaker, from a phone, sees the day's list and already knows whether to set up the football goals or the tennis net. They scan the QR code: one already used, or a fake, is flagged.

Two bookings on the same time cannot exist. Not because of a check in the program, which could be wrong, but because of a rule in the database: two active bookings cannot overlap in time, even if they last differently.

## What a free hour is worth

As an example: a ground bookable 42 hours a week at 40 euros an hour, a quarter full, is worth about 14,000 euros a year; half full, about 28,000. It is an estimate, not a promise: a real figure needs the actual takings, which every town already has.

But takings can grow for concrete reasons. People who give up today when asked to pay in advance can book in a minute. Every free hour is visible, and can be sold until the last moment. And every payment has its own pagoPA code, so nobody has to eyeball PDFs any more.

## Built to be reused

Spazio Comune is designed for any town. **One installation is one place**: name, logo, hours, fees and payments are set from the admin page. A town with a football ground, a gym and a public hall installs three copies, each with its own address and its own office.

The code is open source, under the European EUPL-1.2 licence, and it is already listed in Developers Italia's [catalogue of software for reuse](https://catalogo-software.developers.italia.it/), where Italian public bodies look for ready-made programs instead of buying them again: here is [the Spazio Comune entry](https://catalogo-software.developers.italia.it/software/4fb691aa-5c1e-4176-8c3c-0134ab35b9e2). It means any town can take it, install it and adapt it, with no tender and no licence fees, as Italy's Digital Administration Code provides. And if a town improves it, the improvement goes back to everyone else. It looks like Italian public websites, built with Bootstrap Italia. The automatic accessibility check found no errors, and there are 149 tests.

It installs with Docker, or on an ordinary Linux virtual machine with a single command. The README also explains the virtual-machine settings for the IT office and how to ask for the SPID and pagoPA credentials.

## The limits, said plainly

**It is ready software, not yet a live service.** No town uses it yet for real bookings.

**SPID, CIE and pagoPA are simulated in the demo.** The real connection needs steps that belong to the town. SPID and CIE need an authorisation from the provider the town already uses. pagoPA needs access to the town's payment service, often the one run by its Region, and the piece of code that talks to that system must be completed with its specifications. Until then, the office can confirm payments at the counter.

**Accessibility has only been checked by a machine.** The automatic check passed, but a test with real people, including people who use a screen reader, still has to be done.

**Before going live it needs paperwork, not just code.** The record of data processing, the appointment of the supplier, the impact assessment that the guidelines require when AI is used in public administration.

The suggested way to start is small: a demonstration, the technical activations, then an 8-week pilot on a single facility, with the old channel still running. Then bookings, takings and office time are counted, before and after. If the numbers add up, it moves on to the other facilities.

Everything else, guides for citizens and for the town, installation and videos, is on the [project site](https://agentengineering.it/spazio-comune/) (in Italian). You can try it on your own computer with `docker compose up`.

An hour of five-a-side is not a big problem. But it is the kind of service citizens actually use, and how it works is how they judge everything else.
