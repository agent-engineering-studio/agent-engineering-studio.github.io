---
title: "Che cosa è cambiato in dpc-radar dalla prima puntata"
description: "Aggiornamento della prima puntata della rubrica Open Data. Le mappe radar non spariscono dopo cinque mesi: un archivio le conserva dal 2010. Lo storico si scarica in ore, non in giorni. Un controllo nuovo trova i numeri detti della cosa sbagliata, e la libreria ora fa solo i dati."
pubDate: 2026-11-29
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "protezione-civile", "meteo", "python"]
series: "opendata"
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: false
---

La [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar/) di questa rubrica è uscita il 18 novembre e raccontava la versione 0.3 di dpc-radar. Undici giorni dopo la libreria è alla 0.7. Quattro versioni in meno di due settimane sono tante, e alcune cambiano cose che quella puntata dava per certe.

La più importante l'ha portata un lettore. Avevo scritto che il Dipartimento della Protezione Civile conserva le mappe del radar per circa cinque mesi, e che quello che non salvi in tempo sparisce. Mi ha scritto che non è così: qualcuno le conserva tutte, dal 2010.

Aveva ragione. Il 28 novembre ho chiesto a quell'archivio la mappa della pioggia delle 3 del mattino del 10 ottobre, la notte di Melito di Porto Salvo, e l'ho confrontata con quella che avevo salvato io. Sono uguali, quadretto per quadretto.

Questo aggiornamento racconta che cosa è cambiato, e che cosa vuol dire per chi usa i dati.

## In breve

- **Le mappe del passato si possono leggere.** Dalla versione 0.6 la libreria legge l'ARCO Data Hub, che conserva le mappe nazionali del radar dal 2010 a pochi minuti fa.
- **Lo storico 2010-2025 si scarica in ore.** Dalla 0.5 un comando lo porta sul disco senza passare dal file unico da 50 GB.
- **I numeri vengono controllati meglio.** Dalla 0.4 un controllo nuovo trova i numeri veri attribuiti alla cosa sbagliata, il tipo di errore che il controllo di prima lasciava passare.
- **La mappa di affidabilità è più giusta.** Non si fa più ingannare dai pluviometri guasti.
- **Non c'è più il server per gli assistenti.** Dalla 0.7 la libreria fa solo i dati, e il server sta in un modulo a parte.

## Le mappe non spariscono

L'archivio si chiama **ARCO Data Hub**. Lo gestisce la Fondazione Bruno Kessler di Trento, sui dati del Dipartimento, dentro il progetto europeo IT4LIA AI Factory. La licenza è la stessa, CC BY-SA 4.0.

L'intensità della pioggia parte dal 1° gennaio 2010, la pioggia dell'ultima ora da luglio 2018. Il 28 novembre l'ultima mappa disponibile aveva tra dieci e dodici minuti.

C'è anche una cosa che le API del Dipartimento non danno: il temporale visto in altezza. La **riflettività** è la forza dell'eco che torna al radar, e dice quanta acqua c'è lassù. L'**altezza dell'eco** dice fino a dove sale il temporale: alle 13:40 del 28 novembre il punto più alto d'Italia era a 6.740 metri. L'**acqua nella colonna** dice quanta acqua liquida c'è sopra un punto. Sono i dati con cui si riconosce un temporale violento prima che scarichi.

Una differenza conta più delle altre. Le API del Dipartimento sono aperte a chiunque. **Questo archivio chiede un account gratuito**, e l'iscrizione a ogni raccolta di dati. Per questo nella libreria è un'aggiunta facoltativa, e nient'altro ne dipende.

```bash
pip install "dpc-radar[arco]"
```

```python
from datetime import UTC, datetime
from dpc_radar.arco import ArcoClient

async with ArcoClient() as arco:   # account in ARCODATAHUB_USERNAME e ARCODATAHUB_ACCESS_KEY
    pioggia = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
print(pioggia.sample([(8.93, 44.41)]))   # millimetri a Genova, oppure None
```

Quello che torna è lo stesso oggetto delle altre mappe della libreria. Tutto ciò che funzionava sulla pioggia di oggi funziona su quella di sette anni fa. Una mappa d'Italia si legge in circa mezzo secondo. Per non pesare su chi offre l'archivio, una richiesta si ferma a 288 mappe, cioè un giorno.

## Lo storico in ore, non in giorni

La prima puntata citava un archivio di quindici anni di radar, il 2010-2025, pubblicato dalla stessa Fondazione su Zenodo. Era un file unico da 50 GB, che si scaricava a 0,1 MB al secondo: giorni.

Dalla versione 0.5 la libreria lo copia file per file da un archivio di ECMWF, il centro meteorologico europeo, dove ogni mappa arriva in circa 0,14 secondi. `dpc-radar init --history` lo porta sul disco in qualche ora, si può interrompere e riprendere, e da lì si legge senza rete. Lo stesso comando, senza opzioni, scarica il «Merging» degli ultimi giorni, la pioggia corretta con i pluviometri.

I file finiscono in una cartella sola, condivisa con le altre librerie del progetto. Chi lavora con più librerie scarica una volta sola.

## Dove può ingannare, di nuovo

I dati nuovi hanno portato trappole nuove.

**«Nessuna eco» non è «nessun dato».** La prima puntata diceva che un vuoto non è uno zero. Nelle mappe dell'archivio i vuoti sono due: il radar non guardava quel punto, oppure guardava e non c'era niente. Nella mappa delle 13:50 del 28 novembre il 49,8% dei quadretti era fuori dalla vista del radar, il 48,9% era visto e vuoto, e solo l'1,3% aveva un'eco. La libreria tiene distinti i tre casi. Prima del 30 aprile 2026 però l'archivio scriveva «nessuna eco» come un'eco debole, e in quelle mappe i due casi non si separano più.

**Lo storico non è una serie sola.** Fino al 2017 il mosaico leggeva circa due terzi della pioggia che legge dal 2018. Una tendenza che attraversa quell'anno confronta due strumenti diversi. E una mappa su mille circa è guasta, 752 su 1.039.785: la libreria la legge come «non misurata».

**Due descrizioni dello stesso dato non coincidono.** L'archivio chiama la pioggia dell'ultima ora «corretta con i pluviometri». Le stesse mappe il Dipartimento le serve con il nome SRT1, che la libreria descrive come «solo radar». Non so ancora quale descrizione sia quella giusta. So che non è il «Merging»: su dieci episodi del 2026, tre ore di questo prodotto valgono dal 43% al 118% del «Merging» delle stesse ore. Il README lo scrive come dubbio aperto.

**Lo storico del «Merging» non esiste nemmeno qui.** Il dato migliore per i totali del passato resta quello che salvi tu, ogni notte.

## Il numero giusto, detto della cosa giusta

La prima puntata diceva che, quando la libreria scrive il resoconto di un evento, ogni numero del testo viene confrontato con i dati. Quel controllo verificava che un numero esistesse nei dati. Non che fosse detto della cosa giusta.

Per misurare il problema ho scritto a mano dieci risposte a cinque domande sulla notte di Melito, con errori noti. Il controllo di allora lasciava passare 8 numeri sbagliati su 17, tutti dello stesso tipo: due cifre vere scambiate fra loro, come la pioggia del «Merging» attribuita al solo radar.

Dalla versione 0.4 un secondo controllo legge le frasi del resoconto e lega ogni numero al fatto da cui viene. Due cifre scambiate, o un numero arrotondato nel verso sbagliato, vengono rifiutati.

Poi l'ho provato su un modello. Claude Opus 5.5 ha risposto alle cinque domande con 111 numeri: 110 giusti, nessuno inventato. L'unico contato come scambiato era un 95° percentile letto come «il 5% più piovoso».

## La mappa di affidabilità, corretta

La libreria dà a ogni punto d'Italia un punteggio: quanto il radar va d'accordo con i pluviometri. Ma un pluviometro guasto fa sembrare sbagliato un radar giusto.

Dalla 0.4 il punteggio lascia fuori i pluviometri che si sono guastati, e le zone intorno a quelli che segnano pioggia sotto un radar asciutto quasi sempre. Intorno a Foggia il punteggio passa da 0,18 a 0,93. I chilometri quadrati affidabili sono 643.792, 6.002 in più.

Un caso dice bene il metodo. Un quadretto vicino a Verona era stato segnalato come un'eco fissa, un disturbo da cancellare. Guardato ora per ora, è una pioggia vera che si muove, bagnata tanto spesso quanto il terreno intorno. Non è stato cancellato: il punteggio dice che lì il radar legge circa il doppio del «Merging».

## Una cosa in meno: il server per gli assistenti

La prima puntata raccontava un server MCP dentro dpc-radar: un modo standard per dare a un assistente come Claude gli strumenti per leggere la pioggia. Dalla versione 0.7 non c'è più.

Non è sparito niente di quello che faceva. Gli strumenti erano già metodi di una classe della libreria, `Facts`, e restano lì: la pioggia in un punto o su un'area, i temporali in corso, la pioggia dell'ora dopo, l'allerta ufficiale, quanto è rara una pioggia. Le istruzioni che il server dava al modello sono ora una costante, `ANSWER_RULES`: i numeri vengono dalle mappe, un vuoto non è uno zero, niente qui è un'allerta.

Il motivo è di ordine. Le librerie del progetto sono una decina, e ognuna aveva il suo server: troppi programmi da avviare per un assistente solo. Ora le librerie fanno i dati, e il server per gli assistenti è uno solo, in [limen-agents](https://agentengineering.it/limen-agents/), il modulo AI di Limen. Chiama queste stesse funzioni.

## I limiti, detti chiaramente

**L'ARCO Data Hub non è una fonte del Dipartimento.** Lo gestisce una fondazione di ricerca, senza una garanzia di servizio, e chiede un account.

**Lo storico è solo radar.** Sottostima la pioggia forte, e cambia strumento nel 2018.

**Il controllo dei numeri lega un numero a una frase che conosce.** Una frase scritta con parole diverse riceve solo il controllo di prima.

**Non è un sistema di allerta.** Vale quello che valeva nella prima puntata: l'allerta ufficiale è il bollettino di criticità.

## Perché ne vale la pena

Sedici anni di mappe sono la memoria della pioggia di un Paese. Chi studia le frane può chiedere quanto è piovuto prima di ogni frana datata, ed è quello che fa la [puntata sull'ISPRA](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/).

E questo aggiornamento esiste perché un lettore ha corretto la puntata precedente. È così che i dati aperti dovrebbero funzionare: qualcuno pubblica, qualcun altro sa una cosa in più, e il lavoro di tutti migliora.

---

**Per approfondire:** il [sito di dpc-radar](https://agentengineering.it/dpc-radar/), la [pagina dell'archivio ARCO](https://agentengineering.it/dpc-radar/api/arco/), il [codice su GitHub](https://github.com/agent-engineering-studio/dpc-radar), l'[ARCO Data Hub](https://arcodatahub.com/) e la [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar/).

**Partecipa:** hai trovato una trappola nell'archivio, o sai quale delle due descrizioni di SRT1 è quella giusta? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati radar © Dipartimento della Protezione Civile; archivio a cura della Fondazione Bruno Kessler in collaborazione con il Dipartimento, CC BY-SA 4.0. Questo articolo e la libreria non sono affiliati né al Dipartimento né alla Fondazione.*
