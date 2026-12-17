---
title: "Basta questa pioggia per far franare? Le soglie di pioggia delle frane italiane"
description: "Terza puntata della rubrica Open Data. Che cosa dice una soglia di pioggia, come nasce dalle frane del catalogo e-ITALICA, dove può ingannare e che cosa ci si costruisce con la libreria aperta rainfall-thresholds, unita alla pioggia del radar e alle frane dell'ISPRA. Aggiornata con rainfall-thresholds 0.8: soglie per regione e per pioggia, la misura sul radar dal 2018 e un banco di taratura che si apre sulla mappa delle frane vere."
pubDate: 2026-12-17
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "frane", "pioggia", "e-italica", "python"]
series: "opendata"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: false
---

Tra il pomeriggio del 9 e la notte del 10 ottobre 2026, a Melito di Porto Salvo, in Calabria, il radar della Protezione Civile ha misurato 166 millimetri di pioggia in 35 ore. Nella zona di Reggio sono scese frane.

Nella prima puntata di questa rubrica abbiamo visto come si misura quella pioggia. Nella seconda, dove sono le frane d'Italia. Resta la domanda che unisce le due: **quanta pioggia basta per far franare un versante?**

Non esiste una risposta esatta. Esiste però un modo, usato da più di quarant'anni, per dire se una pioggia somiglia a quelle che in passato hanno fatto franare. Si chiama **soglia di pioggia**, ed è il tema di quest'ultima puntata.

## Il dato in breve

Una soglia nasce da un catalogo: un elenco di frane, ognuna con la pioggia che l'ha innescata. Per l'Italia il catalogo è **e-ITALICA**, curato da ricercatori del CNR. Raccoglie 6.312 frane innescate dalla pioggia, tra il 1996 e il 2021. Per 5.974 di queste conosciamo due numeri misurati dal pluviometro più vicino: **quanto è durata la pioggia**, in ore, e **quanta ne è caduta**, in millimetri.

Il catalogo è pubblicato su Zenodo, un archivio aperto per i dati della ricerca, con licenza **CC BY 4.0**: si può usare liberamente, citando gli autori. Non serve un account né una chiave.

La libreria **rainfall-thresholds** porta quel catalogo dentro un programma Python. Dipende solo da `limen-common`, i mattoni comuni della famiglia, che a sua volta non dipende da nulla: niente NumPy. Ne ricava le soglie per l'Italia e le ricalcola da zero a ogni test, così nessun numero è copiato a mano.

Dalla versione 0.7 c'è un secondo catalogo, fatto in casa: la pioggia del **radar** della Protezione Civile, dal 2018 al 2025, letta sul punto di 1.294 frane innescate dalla pioggia. Le soglie tarate su quella pioggia sono nella libreria, accanto a quelle dei pluviometri.

## Che cosa misura davvero

Nel 1980 il geografo Nels Caine notò una cosa semplice. Se si mettono su un grafico la **durata** della pioggia e la sua **intensità media**, cioè i millimetri per ora, le piogge che hanno fatto franare stanno quasi tutte sopra una linea. Una pioggia breve deve essere violenta; una pioggia lunga può essere più debole. Quella linea è la soglia.

![Un grafico a doppia scala logaritmica: migliaia di punti grigi, ognuno una frana italiana, sopra una linea blu, la soglia T5](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/id-plane-light.png)

*Ogni punto grigio è una frana del catalogo e-ITALICA. La linea blu è la soglia: solo il 5% delle frane sta sotto. Dati: e-ITALICA v4, CC BY 4.0.*

La linea si sceglie in modo che solo il **5% delle frane** del passato stia sotto. Per questo si chiama **T5**. È una soglia bassa per scelta: preferisce cogliere una frana in più che una in meno.

In millimetri, per tutta l'Italia, la T5 chiede **28,3 millimetri in 24 ore** e 45,5 in 72. Al Nord ne chiede un po' di più, 30 in 24 ore; al Sud un po' meno, 27,1. Per le piogge brevi le regioni si somigliano; per quelle di più giorni, il Nord chiede più acqua prima che i versanti cedano.

Le macroregioni però sono larghe. Dalla versione 0.7 ogni regione con almeno **100 frane** ha una linea sua: sui pluviometri sono 15. La Liguria, su 1.603 frane, chiede 32,5 millimetri in 24 ore invece dei 30 del Nord. La Calabria, su 298, ne chiede **35,5** invece dei 27,1 del Sud. Una riga di codice, `choose_threshold("Calabria")`, sceglie la linea giusta.

Ogni linea, poi, è una **scala** di quattro gradini: T1, T5, T10 e T50, cioè la linea sotto cui sta l'1%, il 5%, il 10% e la metà delle frane. In Calabria, in 24 ore, i gradini chiedono 26,6, 35,5, 41,4 e 79,2 millimetri. Ogni gradino porta con sé la sua incertezza, calcolata ricampionando le frane mille volte: dove le frane sono poche, la forchetta è larga, e la libreria lo dice.

Per dire quanto una pioggia sta sopra la linea, la libreria usa le **decadi**: +0,3 vuol dire il doppio dell'intensità della soglia, +1 dieci volte. A Melito la pioggia di quelle 35 ore stava a **+0,73** sulla soglia del Sud: più di cinque volte. Sulla linea della Calabria, che chiede 41 millimetri in 35 ore invece di 31, sta a **+0,61**: comunque quattro volte.

![La pioggia accumulata a Melito cresce fino a 166 millimetri in 35 ore, mentre la soglia del Sud ne chiede 31](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-storm-it.png)

*Melito di Porto Salvo, 9-10 ottobre 2026: in rosso la pioggia accumulata, in blu quella che la soglia chiede man mano che la pioggia dura. Dati: radar del Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## Dove può ingannare

Usare le soglie in un sistema vero, [Limen](https://github.com/agent-engineering-studio/limen), ha insegnato cinque lezioni.

**Una soglia vale per la pioggia su cui è tarata.** Le soglie di e-ITALICA nascono dai pluviometri. Messe su un'altra pioggia, cambiano significato. Sulla pioggia di un modello meteo, che lungo le frane del catalogo legge circa un terzo di quella del pluviometro, la soglia nazionale è stata superata solo nel 40,7% delle frane. E il motore di Limen, che la usa, nelle sei regioni tenute da parte per la verifica ha colto **zero frane su 286**. Anche il radar non è un pluviometro. Limen ha letto lo storico del radar, dal 2018 al 2025, sul punto di 4.200 frane. Sulle 971 per cui il catalogo conosce anche il pluviometro, la pioggia del pluviometro supera la T5 nel 95,6% dei casi, quella del radar nel 66,0%: il radar legge circa due terzi della pioggia. La soglia separa ancora le frane dai giorni tranquilli: l'area sotto la curva ROC, un voto da 0,5, il caso, a 1, sulla pioggia del radar vale 0,85 per le frane di e-ITALICA e 0,73 per quelle dell'ISPRA.

Per questo dalla versione 0.7 la libreria tiene le linee **per pioggia**. Sul radar la T5 dell'Italia chiede 6,9 millimetri in 24 ore, quattro volte meno dei 28,3 del pluviometro. E rifiuta di confrontare una serie radar con una linea tarata sui pluviometri, a meno che chi la usa non lo chieda in modo esplicito. Sulla pioggia «Merging», corretta con i pluviometri, nessuna linea: le frane per tararla sono nove, e la libreria lo scrive.

**L'ultimo evento non è quello che conta.** Un programma taglia la pioggia in eventi: sei ore asciutte, e l'evento è finito. Se dopo un nubifragio arrivano sei ore asciutte e poi due millimetri e mezzo di pioggerella, l'ultimo evento è la pioggerella. Un programma che guarda solo quello dimentica il nubifragio. La prima versione della libreria faceva così, e Limen con lei. Ora c'è una funzione che prende l'evento più forte. E dalla 0.7 la pausa asciutta può cambiare con la stagione, come nel catalogo: 48 ore da aprile a ottobre, 96 nel resto dell'anno. Così il nubifragio di Melito resta un evento solo, di 44 ore, con la pioggerella che lo segue.

![Un nubifragio di 109 millimetri in 8 ore, sei ore asciutte, poi 2,5 millimetri di pioggerella: l'ultimo evento dice -0,65 decadi, il più forte +0,78](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/drizzle-trap-it.png)

*Un caso costruito con le ore vere del nubifragio di Melito. Dati: radar del Dipartimento della Protezione Civile, CC BY-SA 4.0.*

**Un'ora mancante non è un'ora asciutta.** Se il radar non vede, o un'ora di dati si perde, un programma distratto scrive zero. Quello zero può spezzare un evento in due e nascondere una pioggia forte. Con tre ore mancanti nel cuore del nubifragio di Melito, quello che resta misurato sono 59,6 millimetri in 8 ore: già sopra la soglia. La libreria lo dice, e aggiunge che quel totale è un minimo.

**Una soglia dice quante frane coglie, non quanti falsi allarmi costa.** Per costruzione la T5 lascia sotto il 5% delle frane del passato. Ma quante volte viene superata quando non succede niente? Il catalogo non lo sa: contiene solo la pioggia delle frane. Per saperlo serve la pioggia dei giorni tranquilli, e una misura fatta su quella. Dalla versione 0.8 la libreria ha gli strumenti che usa la letteratura italiana: il **TSS**, frane colte meno quota di allarmi, da 0, il caso, a 1, la perfezione; la curva ROC; e la soglia che rende il TSS più alto, il criterio di Gariano e colleghi (2015). Un primo assaggio sul 2026, con 9 frane, dà 9,4 allarmi per ogni frana colta con il «Merging» e 12,25 con il solo radar.

**Le frane datate sono poche, e non dappertutto.** Per verificare una soglia servono frane con il giorno. e-ITALICA ne ha 1.603 in Liguria e 1.131 nelle Marche, ma 17 in Molise e 55 in Basilicata. L'archivio degli eventi dell'ISPRA, dal 2018, ne ha 1.608 con il punto noto entro un chilometro, e in testa c'è l'Emilia-Romagna, dove pesano le alluvioni del 2023. In Puglia, due. Una regione con meno di 100 frane non riceve una linea inventata: riceve quella della sua macroregione, segnata **«non tarata»**, con il motivo scritto. Al Molise la libreria risponde che ha 17 frane e che quella è la linea dell'Italia centrale.

![Due mappe a caselle delle regioni italiane: le frane di e-ITALICA con la loro pioggia, e quelle dell'ISPRA datate al giorno dal 2018](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/regions-map-it.png)

*Una casella per Regione. A sinistra le frane di e-ITALICA, a destra gli eventi dell'ISPRA datati al giorno con il punto entro 1 km. Dati: e-ITALICA v4, CC BY 4.0; ISPRA IdroGEO, CC BY-SA 4.0.*

## Che cosa ci costruisci

La libreria si installa con una riga, e porta con sé solo `limen-common`.

```bash
pip install rainfall-thresholds
```

Con una serie oraria di pioggia, da un pluviometro, da un radar o da un modello, servono poche righe:

```python
from rainfall_thresholds import choose_threshold, reconstruct_events, seasonal_dry_gap, strongest_event

scelta = choose_threshold("Calabria", rain="gauges")  # la linea della Calabria, su 298 frane
soglia = scelta.threshold                             # scelta.calibrated, scelta.reasons: quanto fidarsi
eventi = reconstruct_events(serie, no_rain_break_hours=seasonal_dry_gap, min_event_mm=2.0)  # None = non misurato
evento = strongest_event(eventi, soglia)              # l'evento più forte, non l'ultimo
print(soglia.exceedance(evento.intensity_mm_h, evento.duration_hours))  # decadi sopra o sotto
```

Sopra questo ci sono quattro usi.

**Unire le tre librerie.** rainfall-thresholds non scarica la pioggia e non cerca le frane: lo fanno le sue due sorelle, [dpc-radar](https://agentengineering.it/dpc-radar/) e [ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/). Nessuna delle tre dipende dalle altre. Le unisce chi le usa: Limen, un notebook, una pagina. Così ognuna può crescere per conto suo senza fermare le altre.

![Schema: dpc-radar dà la serie oraria, ispra-idrogeo le frane datate, rainfall-thresholds risponde con un numero che non è un'allerta](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/three-libraries-it.png)

*Come si incontrano le tre librerie della rubrica.*

Un notebook del progetto le mette insieme: prende le frane datate dall'ISPRA da giugno 2026, legge 48 ore di radar sul punto di ognuna e le confronta con la soglia. Delle 9 frane per scivolamento o colata, 8 hanno un evento di pioggia, e **7 su 8** stanno sopra la soglia. È un esempio, non una prova: nove frane, quasi tutte al Nord.

**Una pagina per l'ente.** Il progetto include un **banco di taratura**, in italiano, con il kit grafico della Pubblica Amministrazione. Dalla versione 0.6 si apre su una mappa di OpenStreetMap con **1.170 frane vere**: quelle dell'ISPRA datate al giorno, dal 2018 al 2025. Ogni punto è colorato dalla pioggia del radar nei due giorni prima, confrontata con la linea nazionale: 538 sopra, 377 sotto, 224 senza pioggia vista dal radar, 31 non misurate. Un clic apre la scheda della frana: dove, quando, che tipo, quanti millimetri in quante ore, che cosa chiedeva la linea, e che il radar legge meno pioggia del pluviometro. Un clic su una regione apre la sua scheda: quanto le sta bene la linea nazionale, in cento puntini.

![La mappa del banco di taratura: l'Italia su OpenStreetMap con i confini delle regioni e centinaia di punti colorati, uno per frana, fitti sull'Appennino emiliano e in Liguria](/images/blog/banco-taratura-mappa-frane.jpg)

*La mappa con cui si apre il banco: in verde le frane con la pioggia del radar sopra la soglia, in arancio quelle sotto, in grigio quelle senza pioggia vista dal radar. Dati: ISPRA IdroGEO, CC BY-SA 4.0; radar del Dipartimento della Protezione Civile, CC BY-SA 4.0; © OpenStreetMap; confini ISTAT.*

![La scheda di una frana a Genova, 15 ottobre 2019: il radar ha stimato 295,9 millimetri in 37 ore, la soglia del Nord ne chiedeva 37,1](/images/blog/banco-taratura-scheda-frana.jpg)

*Un clic su un punto: la frana di Genova del 15 ottobre 2019, con la pioggia del radar accanto a quella che la soglia chiedeva, e l'avvertenza che il radar non è un pluviometro.*

Chi non è del mestiere segue un percorso guidato di tre domande: dove sei, se la soglia nazionale lì regge, se te ne serve una tua. La modalità tecnica tiene tutti i controlli: tara una soglia sulle frane che contano, la confronta con quella nazionale e la esporta. Una pagina a parte spiega il metodo in quattordici sezioni, ognuna con un riassunto in parole semplici prima del dettaglio. Per la Puglia, su 140 frane, la soglia locale chiede 26,4 millimetri in 24 ore, quella nazionale del Sud 27,1. Il costo in falsi allarmi resta scritto **«non misurato»** finché l'ente non carica la pioggia di un suo pluviometro: mai zero.

![La scheda della Puglia: 6 frane su 100 sotto la soglia nazionale, vicino alle 5 attese; la soglia nazionale chiede 27 millimetri in un giorno, quella della Puglia 26](/images/blog/banco-taratura-scheda-puglia.jpg)

*La scheda della Puglia nel percorso guidato, aperta sul Comune di Gioia del Colle: la soglia nazionale qui regge, e una soglia regionale cambierebbe poco. Dati: e-ITALICA v4, CC BY 4.0.*

**Una pagina per capire.** Sul sito della libreria c'è [una pagina da provare](https://agentengineering.it/rainfall-thresholds/explainer/): si sceglie una regione, una durata e la pioggia caduta, e si vede dove cade rispetto alla soglia e alle frane del passato. Gira nel browser, senza server. Va bene per una scuola o un incontro pubblico.

**Un assistente AI che non scambia le unità.** Per un assistente come Claude la libreria ha funzioni Python, in `rainfall_thresholds.facts`, come `threshold_facts` e `assess_facts`. Le regole da dare al modello sono una costante, `ANSWER_RULES`. La libreria non ha un server suo, dalla versione 0.6: chi costruisce un assistente chiama le funzioni direttamente, una per strumento, e il server sarà uno solo per tutta la famiglia. L'errore più facile, con le soglie, è scambiare il totale con l'intensità: scrivere «30,9 millimetri all'ora» dove la soglia chiede 30,9 millimetri in tutto. Un controllo del testo, `check_answer`, trova i numeri inventati, arrotondati male o con l'unità sbagliata. È provato su dieci risposte scritte apposta, ognuna con i suoi errori noti: li trova tutti, dieci su dieci.

Il banco di taratura lo usa davvero. Se l'ente lo vuole, Claude scrive una bozza di relazione tecnica. Il banco ricalcola prima la soglia e il costo, e a Claude passa solo quei numeri riassuntivi: mai la serie del pluviometro né le date delle frane. Il controllo verifica ogni numero con la sua unità. Se sbaglia, una riscrittura; se sbaglia ancora, nessuna bozza. La frase «da leggere e firmare» la aggiunge il codice, non il modello.

## I limiti, detti chiaramente

**Una soglia superata non è un'allerta.** Dice che la pioggia somiglia a quella che in passato ha fatto franare. L'allerta ufficiale è il bollettino di criticità del Dipartimento della Protezione Civile e della protezione civile regionale.

**Non dice dove cadrà una frana.** Pendenza, suolo, vegetazione, la pioggia delle settimane prima: contano quanto il temporale di oggi.

**Le soglie del radar sono giovani.** Sono piatte e, dove le frane sono poche, incerte: sul radar solo la Liguria e il Trentino-Alto Adige hanno una linea loro. Vanno lette come una misura sulla pioggia del radar, non come la linea del pluviometro abbassata. Sui modelli meteo, nessuna soglia è validata.

**Il costo in falsi allarmi è misurato solo in piccolo.** Gli strumenti ci sono, dal TSS alla curva ROC, e danno gli stessi numeri di quelli di Limen. Ma la prova sul 2026 conta nove frane, quasi tutte al Nord: è un primo sguardo, non una validazione.

## Perché ne vale la pena

Questa rubrica è partita da una domanda semplice: che cosa si può fare con i dati pubblici sul dissesto idrogeologico? Il radar della Protezione Civile dice quanto è piovuto. L'inventario dell'ISPRA dice dove la montagna si è già mossa. Il catalogo e-ITALICA dice quanta pioggia, in passato, è bastata.

Sono tre lavori pubblici, fatti da persone diverse in decenni. Messi insieme, con i loro limiti scritti accanto, permettono a un Comune, a un ricercatore o a un giornalista di fare una domanda precisa e di ricevere un numero onesto. Non una previsione, non un'allerta: un numero, con la sua unità e la sua fonte.

---

**Per approfondire:** il [sito di rainfall-thresholds](https://agentengineering.it/rainfall-thresholds/), il [codice su GitHub](https://github.com/agent-engineering-studio/rainfall-thresholds), i [cinque notebook](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/notebooks), il [banco di taratura](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/app) e la pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/rainfall-thresholds/riuso/).

**Partecipa:** hai una soglia locale, frane datate della tua zona, o hai trovato una trappola nei dati? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati: e-ITALICA v4 (Brunetti M.T. et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Pioggia radar © Dipartimento della Protezione Civile, CC BY-SA 4.0. Eventi di frana © ISPRA — IdroGEO, CC BY-SA 4.0. Questo articolo e la libreria non sono affiliati al CNR, all'ISPRA o al Dipartimento.*
