---
title: "La stessa soglia non vale uguale dappertutto: quanto fidarsi, regione per regione"
description: "Aggiornamento della terza puntata della rubrica Open Data. La soglia di pioggia delle frane lascia sotto di sé il 5% delle frane del passato, ma in Valle d'Aosta sono il 16% e in Calabria l'1%. Che cosa dice rainfall-thresholds 0.5 su quanto fidarsi, quanta pioggia manca ancora, e dove può ingannare."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "frane", "pioggia", "e-italica", "python"]
series: "opendata"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: true
---

Nella terza puntata scrivevo che la soglia di pioggia è costruita per lasciare sotto di sé il 5% delle frane del passato. È vero per l'Italia intera. Poi ho contato regione per regione.

In Valle d'Aosta sotto la soglia stanno 11 frane su 68: il 16,2%. In Calabria 4 su 298: l'1,3%. La soglia è la stessa formula, ma non pesa uguale dappertutto.

Questa puntata racconta che cosa è cambiato in rainfall-thresholds, dalla versione 0.3 alla 0.5: quanto fidarsi della soglia in ogni regione, quanta pioggia manca ancora per raggiungerla, e la logica che è arrivata da Limen.

## Il dato in breve

I dati sono gli stessi della puntata di prima. Il catalogo **e-ITALICA**, curato da ricercatori del CNR, elenca le frane italiane innescate dalla pioggia tra il 1996 e il 2021. Per 5.974 conosciamo la durata della pioggia e i millimetri caduti, misurati dal pluviometro più vicino. La licenza è CC BY 4.0. Non serve un account.

Da quelle frane la libreria ricava quattro soglie: una per l'Italia e una per ciascuna di tre grandi aree, Nord, Centro e Sud. La libreria le chiama **macroregioni**. Ogni soglia lascia sotto di sé il 5% delle frane della sua area. Per questo si chiama T5.

Di nuovo c'è un secondo elenco, più piccolo: **44 soglie pubblicate** da altri gruppi di ricerca, per una regione o per una zona di allerta. Vengono da quattro lavori scientifici, ognuno con la sua licenza aperta. Prima stavano dentro Limen, il sistema da cui la libreria è nata. Ora sono un file della libreria, ogni voce con la citazione e il link.

## Che cosa misura davvero

Una macroregione non è un posto solo. Il Nord tiene insieme la Liguria, con 1.603 frane nel catalogo, e la Valle d'Aosta, con 68. La soglia del Nord è tarata su tutte, e quindi soprattutto sulla Liguria.

La libreria ora conta, per ogni regione, quante delle sue frane stanno sotto la soglia della sua macroregione. Se la soglia calzasse bene, sarebbero il 5%.

![Venti righe, una per regione: un punto per la quota di frane sotto la soglia e una barra per l'intervallo. Sei regioni sono a destra del 5%, tre a sinistra](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/trust-regions-it.png)

*Tra parentesi le frane di ogni regione nel catalogo. La barra dice dove può stare la quota vera, con quel numero di frane. Dati: e-ITALICA v4, CC BY 4.0.*

Il punto da solo non basta. Con poche frane, una quota alta può essere un caso. Per questo accanto a ogni quota c'è un **intervallo**: i valori tra cui la quota vera può stare, dato il numero di frane. In Valle d'Aosta va dal 9,3% al 26,7%: tutto sopra il 5. In Molise, che ha 17 frane, va dall'1% al 27%: non si può dire niente.

La libreria riassume così. In **sei regioni** la soglia è alta: Valle d'Aosta, Emilia-Romagna, Trentino-Alto Adige, Sardegna, Basilicata e Umbria. Lì più frane del previsto sono scese con una pioggia sotto la soglia, e la soglia ne perde di più. In **tre** è bassa: Liguria, Toscana e Calabria. Lì la pioggia la supera più facilmente. Nelle altre **undici** le frane non bastano a dirlo.

La seconda novità è una sottrazione. Durante una pioggia, la domanda utile non è solo «siamo sopra la soglia?». È anche «quanta pioggia manca?». La soglia chiede più millimetri a una pioggia più lunga. Quindi la libreria calcola quanti ne chiederebbe se la pioggia durasse un'ora, tre ore, sei ore in più, e toglie quelli già caduti.

![Due curve dalle 10 alle 22 del 9 ottobre: la pioggia caduta sale, quella che manca scende fino a zero alle 15](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-margin-it.png)

*Melito di Porto Salvo, 9 ottobre 2026. Alle 14 erano caduti 14,1 millimetri e ne mancavano 2,4 per superare la soglia nelle tre ore dopo. Alle 15 non mancava più niente. Dati: radar del Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## Dove può ingannare

**«Tarata bene» non vuol dire «pochi falsi allarmi».** Il conteggio per regione guarda solo le frane del passato. Dice quante la soglia ne avrebbe perse. Non dice quante volte la pioggia supera la soglia senza che scenda niente: per quello servono le piogge dei giorni qualunque, che ogni ente ha sul proprio pluviometro. In Calabria la soglia perde solo l'1,3% delle frane, ma questo numero tace sugli allarmi a vuoto.

**Una regione in grigio non è una regione promossa.** Il Molise sta al 5,9%, vicino al 5 atteso. Ma è una frana su 17. La libreria scrive «le frane non bastano a dirlo», non «la soglia qui va bene».

**La pioggia che manca non è una previsione.** A Melito, alle 14 del 9 ottobre, mancavano 2,4 millimetri. Il conto suppone che la pioggia non si fermi, e non sa se lo farà. Va messo accanto a una previsione, non al suo posto. E dopo sei ore asciutte l'evento è chiuso: il conto riparte da zero.

**Il radar legge meno del pluviometro.** Su 971 frane dal 2018 al 2021, la pioggia è sopra la soglia per il 95,6% al pluviometro e per il 66,0% sul radar. Negli eventi che hanno innescato frane il radar ha letto 0,68 volte il pluviometro. La libreria ora accetta quel rapporto come un numero e abbassa la soglia di conseguenza. Non lo sceglie lei: 0,68 è una misura di quegli anni, non un valore buono per sempre.

**Una frana con il giorno e senza l'ora.** Per confrontarla con la pioggia serve un istante. In Limen ne ho trovate tre regole diverse: mezzogiorno, 23 ore dopo, 24 ore dopo. Ora la regola è una in tutte le librerie del progetto: la fine del giorno, ora di Roma. Una frana del 1° gennaio 2010 prende le 23:00 UTC, una del 1° luglio le 22:00. È una convenzione, non l'ora della frana.

## Che cosa ci costruisci

Si installa con `pip install rainfall-thresholds`. Non ha dipendenze.

```python
from datetime import UTC, datetime, timedelta

from rainfall_thresholds import (
    ITALICA_T5,
    calibration_of,
    event_against_threshold,
    rain_to_threshold,
)

# Quanto fidarsi della soglia in una regione
c = calibration_of("Valle d'Aosta")
print(c.events, c.below, c.position)  # 68 11 high

# Tre ore di pioggia a Melito, il 9 ottobre 2026 (None = ora non misurata)
inizio = datetime(2026, 10, 9, 12, tzinfo=UTC)
ore = {inizio + timedelta(hours=k): mm for k, mm in enumerate([4.0, 6.1, 4.0])}
soglia = ITALICA_T5["southern"]

a = event_against_threshold(
    ore, soglia, no_rain_break_hours=6, min_event_mm=2.0, source="radar DPC"
)
print(a.event.total_mm, round(a.ratio, 2), a.at_least)  # 14.1 1.09 True

# Quanta pioggia manca se continua 1, 3, 6 ore
print(rain_to_threshold(a.event, soglia, more_hours=(1, 3, 6)))  # 0.2, 2.4 e 5.0 mm
```

`at_least` dice che i 14,1 millimetri sono un minimo: la serie finisce prima che sei ore asciutte chiudano l'evento, quindi la pioggia può continuare.

Il quinto notebook, [Quanto fidarsi della soglia](https://github.com/agent-engineering-studio/rainfall-thresholds/blob/main/notebooks/05_trust_and_margin.ipynb), rifà questi conti senza rete, con i dati che stanno nel repository.

Per chi lavora con un assistente AI ci sono tre funzioni in più, in `rainfall_thresholds.facts`: quanto fidarsi, quanta pioggia manca, le soglie pubblicate. Si chiamano `trust_facts`, `margin_facts` e `published_facts`. Le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. La regola è quella di sempre: i numeri li calcola il codice, il modello li può spiegare ma non inventare. Un controllo, `check_answer`, rilegge il testo e trova i numeri inventati o con l'unità sbagliata. Su dieci risposte scritte a mano, cinque fedeli e cinque con errori messi apposta, li trova tutti.

Per Limen cambia una cosa pratica. La logica sulla pioggia che stava nel suo codice ora sta nella libreria: l'evento contro la soglia, l'indice di pioggia dei giorni prima, la pioggia confrontata con il clima del posto. Per ogni funzione spostata un test fa girare il codice di Limen di prima accanto a quello nuovo, sugli stessi dati, e i numeri devono essere uguali.

## I limiti, detti chiaramente

Il conteggio per regione usa le frane fino al 2021, misurate al pluviometro. Su pioggia da radar o da modello non dice niente.

Le 44 soglie pubblicate sono lì per il confronto. La libreria non le applica: una soglia per zona di allerta ha bisogno del confine della zona, che la libreria non ha. E due soglie per la stessa regione non devono coincidere: in 24 ore quella pubblicata per la Calabria chiede 31,7 millimetri, la nostra del Sud 27,1.

Il quarto notebook unisce le frane dell'ISPRA alla pioggia del radar. Il 28 novembre ha letto 7 frane datate da luglio 2026: delle 6 con un evento di pioggia, 5 lo avevano sopra la soglia. Sette frane sono un aneddoto, non una misura. E 5 eventi toccano il bordo delle 48 ore lette: possono essere più lunghi, e il notebook lo segna.

Le misure già pubblicate nel repository sono nate prima della regola sulla fine del giorno. Non le ho ricalcolate: accanto a ognuna è scritto quale regola ha usato.

E resta la frase di sempre: **una soglia superata non è un'allerta**. L'allerta ufficiale è il bollettino di criticità del Dipartimento della Protezione Civile.

## Perché ne vale la pena

Un tecnico della Valle d'Aosta che usa la soglia del Nord ora sa che lì perde una frana su sei, non una su venti. Può tararne una sua, con il banco di taratura che la libreria offre agli enti. Un tecnico del Molise sa che 17 frane sono poche per decidere.

Una soglia serve di più quando accanto al numero c'è scritto quanto fidarsi, posto per posto.

---

**Per approfondire:** [repository](https://github.com/agent-engineering-studio/rainfall-thresholds), [documentazione](https://agentengineering.it/rainfall-thresholds/), [notebook](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/notebooks), [la puntata di prima](/blog/soglie-pioggia-frane-rainfall-thresholds).

**Partecipa:** [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati: e-ITALICA v4 (Brunetti et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Radar del Dipartimento della Protezione Civile, CC BY-SA 4.0. Soglie pubblicate: Vennari et al. 2014 e Segoni et al. 2015 (CC BY 3.0), Peruccacci et al. 2017 e Nocentini et al. 2024 (CC BY 4.0).*
