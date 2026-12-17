---
# Modello per una puntata della rubrica Open Data.
# Il nome inizia con "_": Astro lo ignora e non lo pubblica.
# Copia questo file con un nome nuovo, senza "_" iniziale.
title: "Titolo: il dato, detto in parole semplici"
description: "Puntata della rubrica Open Data. Che cosa misura <dato>, dove può ingannare e che cosa ci si costruisce con <repository>."
pubDate: 2026-01-01
author: "Giuseppe Zileni"
tags: ["open-data", "<repository>", "<ente o tema>"]
series: "opendata"
project:
  name: "<repository>"
  repo: "https://github.com/agent-engineering-studio/<repository>"
  docs: "https://agentengineering.it/<repository>/"
# Le fonti di dati aperti: compaiono nel riquadro "Dati aperti" dell'articolo
# e nella scheda della puntata nella pagina della rubrica. Una voce per fonte.
datasets:
  - name: "<nome del dataset>"
    publisher: "<ente che lo pubblica>"
    url: "https://<pagina dei dati aperti>"
    license: "<licenza, es. CC BY 4.0>"
draft: true
---

<!-- Apertura: un fatto concreto e verificabile, preso dal repository. Due o tre frasi. -->

## Il dato in breve

<!-- Chi lo pubblica, ogni quanto si aggiorna, per quanto tempo resta disponibile,
     licenza e attribuzione richiesta. Serve un account o una chiave? -->

## Che cosa misura davvero

<!-- Come nasce il numero. Una parola tecnica per volta, spiegata la prima volta.
     Un'immagine dal repository, con la didascalia e la fonte dei dati. -->

## Dove può ingannare

<!-- Tre o quattro trappole reali, ognuna con un caso e un numero.
     In grassetto la regola, poi il caso. -->

## Che cosa ci costruisci

<!-- Installazione in una riga, uno snippet breve e commentato in italiano,
     il link al notebook o alla demo. Poi gli usi possibili, per chi. -->

## I limiti, detti chiaramente

<!-- Che cosa il dato non può dirti. Quale fonte ufficiale non sostituisce. -->

## Perché ne vale la pena

<!-- Chi ci guadagna, in concreto. Chiusura breve. -->

---

**Per approfondire:** repository, documentazione, notebook.

**Partecipa:** [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Fonte dei dati e licenza.*
