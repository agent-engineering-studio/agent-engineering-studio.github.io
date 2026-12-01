---
title: "Un modello che ha imparato la pioggia: IRENE alla prova del radar"
description: "Aggiornamento della prima puntata della rubrica Open Data. IRENE, il nowcast appreso di FBK per l'ARCO Data Hub, misurato su 120 temporali del 2020 contro l'estrapolazione di dpc-radar: dove vince, dove no, quanto costa, e come entra in dpc-radar 0.8 e in Limen."
pubDate: 2026-12-01
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "irene", "nowcast", "radar", "machine-learning", "python"]
series: "opendata"
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: true
---

Nella prima puntata dpc-radar prevedeva la pioggia delle due ore successive in un modo semplice: prende la pioggia di adesso e la sposta nella direzione in cui si muoveva nell'ultima mezz'ora. Si chiama **estrapolazione**. Non sa niente di temporali che nascono o muoiono.

Poi è arrivato IRENE. È un modello di **machine learning**: invece di ricevere una regola, ha imparato da cinque anni di mappe radar come la pioggia cambia. L'ha costruito la Fondazione Bruno Kessler per l'ARCO Data Hub, e i suoi pesi sono pubblici.

La domanda era una sola: è meglio di quello che avevamo? L'ho misurato su 120 temporali, con gli stessi numeri che dpc-radar pubblica per sé. Questa puntata racconta che cosa è venuto fuori, e perché da oggi IRENE è dentro dpc-radar e dentro Limen.

## Il dato in breve

I dati sono quelli della prima puntata: le mappe radar della Protezione Civile, un'immagine ogni cinque minuti, un pixel per ogni chilometro d'Italia. Il prodotto si chiama **SRI**, l'intensità della pioggia al suolo, in millimetri all'ora.

IRENE legge le ultime sei mappe, cioè l'ultima mezz'ora, e restituisce non una previsione ma dieci. Ognuna è un futuro possibile, e si chiama **membro**. Dove nove membri su dieci portano 5 millimetri, la probabilità è alta. Dove ne porta uno solo, è bassa.

IRENE è stato addestrato sulle mappe dal 1° gennaio 2021 all'11 dicembre 2025. Questo conta. Un modello misurato sui giorni che ha già visto sembra più bravo di quello che è. Per questo la prova vera è sul 2020, il primo anno con una mappa ogni cinque minuti: 120 momenti di temporale tra luglio e dicembre, scelti a caso con la stessa regola delle misure già pubblicate.

## Che cosa misura davvero

Per ogni momento ho chiesto a IRENE e a dpc-radar la pioggia dell'ora dopo, e l'ho confrontata con quello che il radar ha visto davvero, pixel per pixel, su tutta Italia.

Il numero principale si chiama **CSI**. Prendi tutti i pixel dove la pioggia sopra una soglia era prevista oppure è caduta: il CSI dice in quanti di questi era sia prevista sia caduta. 1 è perfetto, 0 è sempre sbagliato.

Sulla pioggia diffusa IRENE vince netto. Per la pioggia di almeno 1 millimetro all'ora, a un'ora di distanza, il suo CSI è 0,48. L'estrapolazione di dpc-radar fa 0,36. Lasciare la mappa di adesso ferma dov'è, la previsione che non sa niente del movimento, fa 0,30. Per la pioggia di 5 millimetri all'ora il quadro è lo stesso: 0,24 contro 0,17.

Vince anche sulla probabilità, che è l'uso per cui è nato. Per dire quanto vale una probabilità si usa la **Brier skill**: 0 vuol dire non meglio che ripetere ovunque quanto spesso piove, 1 è perfetto. Per 20 millimetri nell'ora la probabilità di IRENE fa +0,20, quella di dpc-radar +0,10. Per 10 millimetri in due ore, +0,33 contro +0,22. IRENE è meglio a ogni soglia e a ogni distanza di tempo.

## Dove può ingannare

**Sulla pioggia forte non vince.** A 10 millimetri all'ora, a un'ora di distanza, il CSI di IRENE è 0,07 e quello dell'estrapolazione 0,08. E qui c'è il difetto più importante. La media dei dieci membri prevede pioggia forte su un quarto dei pixel che poi la ricevono. Dieci futuri diversi, messi insieme, si annullano proprio dove la pioggia è più intensa: il nucleo del temporale sparisce. Anche un membro solo ne ha la metà. L'estrapolazione, che sposta la pioggia senza toccarla, ne prevede la quantità giusta, anche se spesso nel posto sbagliato.

**Oltre l'ora non va usato.** IRENE è stato addestrato a prevedere 60 minuti. A due ore la pioggia forte nella sua media quasi scompare. Con la misura che perdona un nucleo spostato di qualche chilometro, la **FSS** su quadrati di 20 chilometri, IRENE fa 0,05 e l'estrapolazione 0,23.

**I giorni dell'addestramento non lo aiutano.** Ho rifatto la misura anche sui 120 momenti del 2021-2025 già pubblicati, dentro i suoi anni. Stesso quadro, stesse distanze: 0,46 contro 0,34 sulla pioggia diffusa, 0,06 contro 0,08 su quella forte.

**Costa.** Su un portatile, senza scheda grafica, IRENE impiega circa 18 secondi per membro per due ore di previsione. Dieci membri sono tre minuti. L'estrapolazione impiega 2,6 secondi. Con tre membri e mezz'ora la risposta arriva in circa 9 secondi: abbastanza per una mappa ogni cinque minuti, non per molto di più.

**L'ARCO Data Hub non ha la stessa pioggia dell'API.** IRENE legge le mappe dell'ARCO Data Hub. Alla stessa ora, l'SRI dell'ARCO ha circa l'85% della pioggia dell'SRI servito dall'API della Protezione Civile. A Melito di Porto Salvo, la notte del 10 ottobre 2026, la metà. I numeri della prima puntata e quelli letti dall'ARCO non vanno messi uno accanto all'altro.

**I pesi sono un pickle, con una licenza da chiarire.** Il formato in cui sono pubblicati esegue codice quando li si carica. Per questo IRENE gira in un container a parte, senza privilegi, e la libreria gli parla via rete senza mai caricarlo. Il codice è sotto licenza BSD-2-Clause. Se copra anche i pesi gli autori non l'hanno ancora detto: è la prima delle domande aperte per loro.

## Che cosa ci costruisci

Da dpc-radar 0.8 IRENE è un **motore facoltativo**: non una dipendenza, non quello predefinito. L'estrapolazione resta la previsione di base, e l'unica oltre l'ora. IRENE si aggiunge accanto, fino a 60 minuti, per quello che fa meglio: la probabilità.

Il server si accende con Docker. La prima volta scarica i pesi da Hugging Face, 770 MB, e ne controlla l'impronta. Poi si installa l'estensione:

```bash
docker compose --profile irene up -d irene
pip install "dpc-radar[irene]"
```

```python
from dpc_radar.irene import Irene

irene = Irene()  # http://127.0.0.1:8086
melito = [(15.78, 37.92)]

# frames: le ultime sei mappe SRI, a cinque minuti l'una dall'altra
irene.chance(frames, mm=20, minutes=60).sample(melito)  # la quota dei dieci membri
irene.rain_ahead(frames, minutes=60).sample(melito)  # la media di tre membri, in mm
```

La risposta ha la stessa forma delle previsioni di dpc-radar: si mette accanto alla probabilità dell'estrapolazione e si guardano tutte e due.

In Limen, il sistema che mette insieme queste librerie, IRENE parte con lo stack: `make up` lo avvia alla fine, dopo tutto il resto. Un computer che non ha 7 GB di memoria da dargli lo spegne con una riga nel file di configurazione. Se non parte, Limen va avanti senza.

## I limiti, detti chiaramente

La misura è su momenti di temporale scelti a caso, non sugli eventi più rari. È in millimetri del radar, non dei pluviometri: dove il radar sbaglia, sbagliano tutti e due i modelli. È su una sola stagione fuori dall'addestramento, la seconda metà del 2020. Il 2026 sarà la seconda prova.

E nessuna di queste previsioni è un'allerta. L'allerta la dà il bollettino di criticità della Protezione Civile.

Il risultato, in una riga: IRENE dice meglio *se* pioverà nell'ora dopo, l'estrapolazione dice meglio *quanto* pioverà dove piove forte. Per questo in dpc-radar ci sono tutti e due.

Le tabelle complete, i comandi per rifare la misura e il codice: [la pagina della previsione](https://agentengineering.it/dpc-radar/api/nowcast/#against-irene-a-learned-nowcast) e [la pagina di IRENE](https://agentengineering.it/dpc-radar/api/irene/) nel sito di dpc-radar. La discussione è sulla [issue #55](https://github.com/agent-engineering-studio/dpc-radar/issues/55).
