---
title: "Tre pericoli, dieci librerie, un motore: che cosa ci hanno insegnato i dati aperti"
description: "Puntata di chiusura della rubrica Open Data. Dieci servizi pubblici di dati su frane, incendi, alluvioni e terremoti, dieci librerie aperte che li leggono e li misurano, e Limen, il motore che li unisce. Con la lezione che torna in ogni puntata e la libreria che abbiamo deciso di tenere spenta."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen", "frane", "incendi", "alluvioni", "terremoti", "python"]
series: "opendata"
project:
  name: "limen"
  repo: "https://github.com/agent-engineering-studio/limen"
  docs: "https://limen-docs.agentengineering.it/"
draft: true
---

Nel 2016, dopo il terremoto di Amatrice, nelle Marche sono scese 39 frane per la pioggia. Abbiamo chiesto al nostro motore se, sapendo quanto aveva tremato ogni chilometro quadrato, ne avrebbe viste di più. La risposta è stata no. Non ne ha vista nessuna in più. In compenso, per tutta la sequenza sismica, avrebbe acceso **23 volte più allerte**.

Così la decima libreria di questa rubrica, quella sulle mappe di scuotimento dell'INGV, funziona, è misurata ed è pubblica. Ma nel motore resta spenta. È il modo più onesto per chiudere una rubrica che parla di quanto fidarsi dei dati.

## Dieci dati, una domanda sola

La rubrica è partita da una domanda semplice: che cosa si può fare, davvero, con i dati pubblici sui pericoli naturali in Italia? Ogni puntata ha preso un servizio di dati aperti, lo ha letto con una libreria Python e ha raccontato che cosa misura, dove inganna e che cosa non dice.

Il **capitolo sulle frane** ha avuto quattro puntate. Il [radar della Protezione Civile](/blog/pioggia-radar-protezione-civile-dpc-radar/) ha detto quanto piove: a Melito di Porto Salvo, il 10 ottobre 2026, la previsione diceva 20 millimetri e ne sono caduti 192. L'[inventario dell'ISPRA](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/) ha detto dove la montagna è già scesa: a Casamicciola, prima della colata del 2022, le frane censite erano 213. Le [soglie di pioggia di e-ITALICA](/blog/soglie-pioggia-frane-rainfall-thresholds/) hanno detto quanta pioggia, in passato, è bastata. I [satelliti dell'EGMS](/blog/suolo-che-si-muove-copernicus-egms-client/) hanno detto dove il suolo si muove anche senza pioggia: al Rione Terra di Pozzuoli sale di 145 millimetri all'anno.

Il **capitolo sugli incendi** ne ha avute tre. I [fuochi attivi della NASA](/blog/incendi-visti-dallo-spazio-nasa-firms-client/) sono il segnale, e mettono in cima agli incendi d'Italia l'acciaieria di Taranto, con 3.308 giorni di «fuoco». Le [aree bruciate di EFFIS](/blog/aree-bruciate-pericolo-incendi-effis-client/) sono la verità a terra, e ne hanno due versioni: 50.277 ettari o 15.488, nello stesso riquadro, secondo l'elenco che si legge. Il [Fire Weather Index](/blog/pericolo-incendio-fire-weather-index-fwi-chain/) dice quanto il meteo ha preparato il bosco: a Montegiordano, con la pioggia sbagliata, dava 50; con quella misurata, 26.

Il **capitolo sulle alluvioni** ne ha avute due. Il [modello dei fiumi GloFAS](/blog/portata-fiumi-copernicus-glofas-ewds/) vede la piena del Lamone a Faenza nel 2023 e non vede quella del Misa a Senigallia nel 2022: 0,4 metri cubi al secondo contro una soglia di 33,4. Le [mappe di Copernicus EMS](/blog/alluvioni-viste-dallo-spazio-copernicus-ems/) dicono dove è arrivata l'acqua, e dove nessuno ha guardato: il 2 maggio 2023 i satelliti avevano visto solo il 7% di Faenza.

Poi c'è stata una puntata in più, sui [terremoti](/blog/terremoti-scuotimento-shakemap-ingv-shakemap/). Ci torniamo tra poco.

## La lezione che torna: non misurato non è zero

Dieci servizi diversi, pubblicati da enti diversi, con formati diversi. Eppure la trappola più seria è stata quasi sempre la stessa: **un vuoto letto come uno zero.**

FIRMS non vede tutti gli incendi. Lo abbiamo misurato su 10.290 aree bruciate d'Italia: vede il 20% degli incendi sotto i 30 ettari e l'87% di quelli tra 300 e 1.000. E tra il 27 luglio e il 10 agosto 2022 un satellite non ha dati per nessun giorno. Una risposta vuota, lì, non vuol dire «nessun fuoco». Vuol dire «non misurato».

Copernicus EMS fa lo stesso con l'acqua. Dentro l'area osservata, nessun poligono vuol dire asciutto. Fuori, non vuol dire niente. Chi confonde i due stati scrive che un quartiere era asciutto quando nessuno lo aveva guardato.

GloFAS lo fa con i fiumi piccoli. Per le grandi piene di più giorni il modello è un buon testimone: 16 su 18. Per un torrente che esce dopo poche ore di temporale non c'è, e nessuna soglia trova un'alluvione che nei dati non c'è.

Per questo ogni libreria ha una funzione che dice **quanto fidarsi**, luogo per luogo. Non è un dettaglio tecnico. È la differenza tra un dato pubblico usato bene e un dato pubblico che rassicura per sbaglio.

## Che cosa ne fa Limen

Le dieci librerie sono nate dentro [Limen](https://github.com/agent-engineering-studio/limen), un motore aperto che divide l'Italia in 312.550 quadrati da un chilometro e, ogni ora, chiede a ciascuno tre cose: questo versante può franare? Qui può arrivare l'acqua? Questo bosco può bruciare oggi? Ogni risposta è un punteggio da 0 a 1, con una previsione a 72 ore.

Il lavoro più difficile di Limen non è stato il calcolo. È stato **parlare con le fonti**: formati non documentati, servizi che rispondono «tutto bene» con una pagina d'errore, un'acciaieria che dallo spazio sembra un incendio. Quel lavoro lo abbiamo tirato fuori in librerie piccole e indipendenti. Nessuna importa un'altra. Le unisce solo il motore.

In ogni capitolo, una libreria porta il **segnale** e un'altra la **verità a terra**. La misura tra le due si fa in Limen, su eventi veri del passato. Per gli incendi in Basilicata, nel 2025, il 79% dei giorni con un incendio reale era nella classe alta di Limen. Non basta però dirlo da solo: nello stesso anno la classe alta era accesa nel 43% dei giorni comunque. Il valore del motore è la distanza tra i due numeri.

Per le frane, rifare la soglia di pioggia sulle frane di e-ITALICA ha portato sopra soglia circa il 95% delle frane vere, contro il 64% della soglia storica. Per le alluvioni, le mappe di Copernicus EMS sono diventate la verità con cui si misura il motore: 14 attivazioni italiane, 3.593 celle in 9 regioni.

## La libreria che è rimasta spenta

Torniamo ad Amatrice. La componente sismica del motore delle frane pesa 0,15. L'idea era semplice: un versante appena scosso frana più facilmente. Con la libreria sulle ShakeMap avevamo finalmente il dato vero, cella per cella.

Prima di accenderla l'abbiamo misurata, da agosto 2016 a febbraio 2017. Nelle Marche le frane colte sono rimaste 0 su 39, con o senza terremoto. Le celle in allerta sono passate dallo 0,55% al 5,35%. In Abruzzo le allerte sono cresciute del 25%, sempre senza una frana in più.

Il motivo è nei dati, non nel codice. Il catalogo e-ITALICA raccoglie solo frane da pioggia. Le frane innescate dalla pioggia su versanti appena scossi, il caso in cui la componente servirebbe, in 25 anni sono 12. Le circa 758 frane cadute nel 2016 per il terremoto esistono, in un inventario americano, ma non si è riusciti a scaricarle.

Così la decisione è stata: **spenta**. Un dato che non migliora una misura non entra nel motore, anche se è bello e anche se c'è. Si riaprirà con una verità migliore, o con un'idea diversa: usare il terremoto per abbassare la soglia di pioggia, non per accendere celle all'asciutto.

## L'intelligenza artificiale scrive parole, non numeri

Ogni libreria offre i suoi fatti come dati, con la fonte, la data e la licenza, e le regole da dare a un assistente scritte accanto. La regola è una: i numeri vengono dai dati; un modello può spiegarli, mai inventarli.

Lo abbiamo messo alla prova con errori scritti apposta. Per i fuochi della NASA, il controllo riconosce tutti i 21 errori preparati, ma il solo controllo sul testo ne trova 13. Per i fiumi, trova i 10 numeri inventati o arrotondati male, e nessuno dei 5 numeri veri attribuiti alla cosa sbagliata. Sono buchi veri, e sono scritti nei repository. In Limen il modello scrive un riassunto per regione, ma non può cambiare un punteggio: un test lo verifica.

## I limiti, detti chiaramente

Limen non è un'allerta. L'allerta ufficiale è quella della Protezione Civile, e il motore le sta accanto: il bollettino dice quale zona, Limen prova a dire dove, dentro la zona, e perché.

E Limen sbaglia ancora, in un punto preciso. Con la pioggia ricostruita dai modelli, la classe alta delle frane coglie poche frane: in Liguria, nel novembre 2019, l'11% di 131. Nelle Marche, nel maggio 2014, nessuna di 172. Il punteggio ordina bene le celle dentro una regione, ma la pioggia, come la leggiamo oggi, è il limite. È il prossimo lavoro.

I dati dei satelliti sul suolo che si muove, poi, oggi entrano nei modelli di prova, non nella mappa. E i modelli di apprendimento automatico restano in prova: il motore con le formule scritte resta quello che conta, finché un modello non lo batte sui casi veri.

## Perché ne vale la pena

Dieci servizi pubblici. Il radar e i pluviometri della Protezione Civile, l'inventario dell'ISPRA, il catalogo del CNR, i satelliti di Copernicus e della NASA, i modelli dei fiumi europei, le stazioni dell'INGV. Li paghiamo tutti, e quasi tutti si possono usare gratis, citando la fonte.

Il lavoro di questa rubrica è stato piccolo e ostinato: leggerli, misurarli su casi veri, scrivere accanto a ogni numero quanto fidarsi, e spegnere quello che non aiuta. Un Comune, un ricercatore o un giornalista possono ripartire da lì.

Il codice è aperto, i dati sono aperti, i limiti sono scritti. Il resto lo costruisce chi li usa.

---

**Per approfondire:** il [codice di Limen](https://github.com/agent-engineering-studio/limen), il [libro di Limen](https://limen-docs.agentengineering.it/) e le dieci puntate della [rubrica Open Data](/opendata/).

**Partecipa:** hai usato una di queste librerie, o conosci un evento che il motore avrebbe dovuto vedere? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Le fonti e le licenze di ogni dato sono nella puntata dedicata e nel README di Limen. Questo articolo e le librerie non sono affiliati agli enti che pubblicano i dati.*
