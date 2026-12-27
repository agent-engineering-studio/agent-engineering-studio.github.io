---
title: "Quanto inquina un data center, e che cosa può dirne un satellite"
description: "Puntata della rubrica Open Data. Che cosa vedono Sentinel-2 e Sentinel-5P di Copernicus attorno ai data center italiani, dove possono ingannare e perché con dc-monitor il satellite può smentire una stima, mai confermarla."
pubDate: 2027-01-10
author: "Giuseppe Zileni"
tags: ["open-data", "dc-monitor", "copernicus", "sentinel-2", "sentinel-5p", "data-center", "emissioni"]
series: "opendata"
project:
  name: "dc-monitor"
  repo: "https://github.com/agent-engineering-studio/dc-monitor"
  docs: "https://agentengineering.it/dc-monitor/"
datasets:
  - name: "Sentinel-2 L2A (riflettanza al suolo, 10 m)"
    publisher: "Copernicus, Commissione europea e ESA"
    url: "https://dataspace.copernicus.eu/explore-data/data-collections/sentinel-data/sentinel-2"
    license: "Copernicus data policy, uso libero e gratuito con attribuzione"
  - name: "Sentinel-5P L2, NO2 troposferico (TROPOMI)"
    publisher: "Copernicus, Commissione europea e ESA"
    url: "https://dataspace.copernicus.eu/explore-data/data-collections/sentinel-data/sentinel-5p"
    license: "Copernicus data policy, uso libero e gratuito con attribuzione"
  - name: "Data center mappati (telecom=data_center e simili)"
    publisher: "OpenStreetMap contributors"
    url: "https://www.openstreetmap.org/copyright"
    license: "ODbL 1.0"
  - name: "Intensità carbonica della rete elettrica per paese"
    publisher: "Ember, via Our World in Data"
    url: "https://github.com/owid/energy-data"
    license: "CC BY 4.0"
draft: true
---

Fino all'ottobre 2023, a Noviglio, a sud di Milano, Sentinel-2 vedeva un campo. Da novembre 2023 l'indice di vegetazione crolla e non risale più. Il data center che oggi sta lì è stato inaugurato il 22 settembre 2026, secondo la stampa locale.

Il satellite ha visto il cantiere **34 mesi prima** dell'inaugurazione. Non ha visto, e non può vedere, quanta CO2 costerà l'elettricità che quel data center consuma.

Questa puntata parla di questa differenza. È la ragione per cui in **dc-monitor** il satellite può smentire una stima, ma non può confermarla.

<!-- SCREENSHOT: la mappa di dc-monitor sull'Italia, pannello con il numero principale e la forbice. -->

## Il dato in breve

dc-monitor mappa i data center italiani presenti su OpenStreetMap, ne **stima** le emissioni e usa due satelliti del programma europeo **Copernicus** come verifica.

**Sentinel-2** fotografa la superficie terrestre con pixel di 10 metri e ripassa sullo stesso punto ogni pochi giorni. Da quelle immagini si calcola l'**NDVI**, un indice che dice quanta vegetazione verde c'è: alto su un prato, vicino a zero su un tetto o sull'asfalto.

**Sentinel-5P** misura ogni giorno il biossido di azoto (NO2) nella bassa atmosfera, con pixel di circa 3,5 per 5,5 chilometri. L'NO2 esce da motori e combustioni: turbine, gruppi elettrogeni, traffico.

I dati sono aperti e gratuiti per chiunque, anche per usi commerciali. Si citano con la frase «Contains modified Copernicus Sentinel data». dc-monitor non scarica le immagini: chiede le medie dentro ogni sito alla **Statistical API** del Copernicus Data Space Ecosystem, che fa il conto sui server europei e restituisce solo i numeri. Serve un account gratuito, con una quota di 10.000 unità di elaborazione al mese.

Quanto costa davvero? La prima verifica completa dell'Italia, dal luglio 2018 al novembre 2026, ha fatto 68 richieste, ha consumato **134 unità** e ha impiegato 18 minuti e mezzo. Il giro successivo, con le serie già in archivio, non ha fatto nessuna richiesta. La quota gratuita di un mese basta a rifare l'Italia da capo più di settanta volte.

## Che cosa misura davvero

Partiamo da quello che il satellite **non** misura. Un data center inquina soprattutto attraverso l'elettricità che consuma. Quelle emissioni escono dalle centrali che alimentano la rete, a decine o centinaia di chilometri, non dall'edificio. Nessun satellite le vede sopra il sito.

Per questo il numero principale è una stima, fatta con un conto che chiunque può rifare:

    emissioni = potenza IT × fattore di carico × PUE × 8760 ore × intensità della rete

La **potenza IT** è quella dei server. Il **fattore di carico** dice quanto lavorano in media rispetto al massimo: qui si suppone la metà, con una forbice dal 35% al 70%. Il **PUE** dice quanta energia in più serve per raffreddarli e alimentarli. L'intensità della rete italiana, secondo Ember, era di 284,78 grammi di CO2 per chilowattora nel 2025; ogni sito la riceve corretta per la sua regione con i fattori dell'ISPRA. Con i 609 MW di potenza IT installata stimati dal Politecnico di Milano, il totale italiano vale **1,14 milioni di tonnellate di CO2 l'anno**, con una forbice da 0,64 a 1,92. La forbice è larga perché le ipotesi sono incerte, e la pagina la mostra sempre accanto al numero. Quanto contano lo dice un caso: fino al 26 dicembre 2026 il fattore di carico era 0,6 invece di 0,5, e lo stesso conto dava 1,36.

Il satellite entra dopo, e controlla due ingredienti del conto.

**C'è un edificio?** Se l'NDVI dell'ultimo anno dentro l'impronta mappata resta sopra 0,40, lì c'è vegetazione: il sito è **smentito** e la sua stima va a zero. Sotto 0,25 la superficie è costruita, o almeno spoglia. Il mese in cui la vegetazione sparisce dà una data.

**C'è una combustione sul posto?** Se dopo l'apertura l'NO2 sopra il sito cresce di almeno il 20% rispetto allo sfondo della regione, è l'indizio di turbine o generatori che la stima dalla rete non contiene. Il sito è **sottostimato**. Il confronto si fa sullo stesso luogo, prima e dopo, così la città vicina non inganna.

Ogni sito finisce in uno di quattro stati: coerente, sottostimato, smentito, non verificabile.

<!-- SCREENSHOT: scheda del sito di Noviglio, sezione «Che cosa ha visto il satellite», con la serie NDVI. -->

## Dove può ingannare

**Un cantiere non è un data center.** L'NDVI distingue un campo da una superficie costruita. Non distingue un edificio finito da un cantiere o da un piazzale. A Noviglio la data che il satellite ricava, novembre 2023, è l'inizio dei lavori, non l'entrata in esercizio. Per questo il controllo può smentire un sito, ma non certificare che sia in funzione.

**Un pixel di cinque chilometri non vede un edificio.** Il controllo NO2 è stato possibile su tre siti sopra i 20 MW e aperti nel periodo osservato. Variazione del rapporto fra sito e sfondo: meno dell'1% in due casi, +3% nel terzo. Nessuna anomalia, come ci si aspetta da siti alimentati dalla rete. Ma «nessuna anomalia» non vuol dire «nessuna emissione diretta»: alla scala di Sentinel-5P un data center si confonde con quello che ha intorno.

**Un punto sulla mappa non ha un'impronta.** Su 72 siti italiani, 24 sono mappati in OpenStreetMap come semplici punti e 14 hanno un'impronta sotto i 1000 metri quadrati, una decina di pixel di Sentinel-2. Per questi 38 siti il satellite non dice niente, e la pagina scrive «non verificabile», mai «coerente».

**Le nuvole contano più del satellite.** Un mese vale solo se almeno metà dei pixel del sito è libera da nubi, ombre e neve. A Noviglio, nel gennaio 2026, i pixel validi erano 10 su 1797. Senza quella regola, un mese nuvoloso avrebbe spostato la data dei lavori.

**Il servizio non risponde sempre come dice la documentazione.** Chiedendo medie mensili, Sentinel-5P usava una sola acquisizione al mese e metà dei mesi risultavano vuoti: ora si chiedono i giorni e la media si calcola dopo. Un filtro sulla versione dei dati faceva partire l'archivio dal luglio 2022 invece che dal 2018. I mesi vuoti arrivano con la parola «NaN» scritta come testo. Ogni comportamento osservato è diventato un test.

## Che cosa ci costruisci

Il risultato del 27 dicembre 2026 sui 72 siti italiani: **34 coerenti, 38 non verificabili**, nessuno smentito né sottostimato. Dei 34, 21 erano già costruiti nel luglio 2018 e 13 mostrano la scomparsa della vegetazione fra dicembre 2018 e maggio 2025.

Sopra questi numeri ci sono quattro cose.

**Una mappa con la scheda di ogni sito.** Ogni cerchio apre una scheda con le emissioni stimate e la loro forbice, l'affidabilità della stima e lo stato di verifica. Una sezione dice che cosa ha visto il satellite, con una frase fissa: il satellite controlla gli ingredienti della stima, non misura le emissioni del sito.

<!-- VIDEO: trenta secondi sulla mappa, dalla vista Italia alla scheda di un sito, con la sezione del satellite. -->

**Una mappa che chiunque può aprire, e rifare.** Il sito del progetto mostra la mappa dell'Italia in sola lettura, con i risultati del 27 dicembre 2026. Chi vuole rifare il conto installa dc-monitor con Docker e usa le sue credenziali Copernicus, che sono personali e non si distribuiscono. Il registro tiene i mesi già letti: un secondo giro non fa nessuna richiesta.

**Soglie tarate su siti veri.** Le soglie dell'NDVI sono state confrontate con 14 data center dalla storia documentata, ciascuno con la sua fonte citata alla lettera, e con 12 controlli negativi: campi, parcheggi, capannoni. I siti veri arrivano al massimo a un NDVI di 0,22, i campi stanno fra 0,39 e 0,51. Dove il satellite può datare il cantiere, la data cade fra 11 e 39 mesi prima dell'entrata in esercizio. Sui controlli negativi gli esiti giusti sono 10 su 12: gli altri due, un campo e un parcheggio, sono finiti in «non verificabile», non in un verdetto sbagliato.

**Un modello che legge, una persona che decide.** Un modello linguistico può leggere un comunicato e proporre la potenza di un sito, con la frase copiata alla lettera. Se la citazione non compare nel documento, la proposta si scarta. Se compare, resta una proposta: entra nella stima solo dopo il controllo di una persona. Il motore del calcolo è deterministico.

## I limiti, detti chiaramente

**È una stima, non una misura.** Nessun dato Copernicus misura le emissioni di un sito. Il satellite può azzerare una stima o segnalarla come incompleta, mai confermarne il valore.

**OpenStreetMap non vede tutto.** La geometria dei siti mappati dà 182,4 MW: per arrivare ai 609 nazionali le potenze vanno più che triplicate. La causa più probabile è che molti data center non siano mappati. Così la potenza di chi manca finisce in gran parte su chi c'è. Non tutta: 151,4 MW restano nel totale nazionale senza essere assegnati a un sito. Di questi, 118,2 sono la quota che il conto darebbe a Noviglio: la stima si riferisce al 31 dicembre 2025, quando il data center non era ancora stato inaugurato, e per questo oggi la sua scheda segna zero.

**La rete è una media.** L'intensità carbonica è un valore annuo, nazionale, corretto per regione. Non distingue le ore, né chi compra energia rinnovabile.

**Non è un giudizio sugli operatori.** Un'anomalia di NO2, se arrivasse, sarebbe una domanda da approfondire, non un'accusa.

## Perché ne vale la pena

Per sapere se in un punto c'è un campo o un edificio, e da quando, prima serviva un sopralluogo o un archivio di foto aeree. Con Copernicus basta una richiesta: lo stesso dato, alla stessa risoluzione, per un ricercatore, un giornalista, un Comune o l'operatore stesso. E con un archivio che torna indietro di anni, così si può guardare il passato invece di fidarsi di un annuncio.

È questo il valore dei dati aperti di Copernicus: non danno la risposta, ma permettono a chiunque di fare la stessa domanda e di ottenere lo stesso numero.

Una proposta, agli operatori: pubblicare la potenza IT installata di ogni sito, con la data e il perimetro a cui si riferisce. È un numero che hanno già. Basterebbe a sostituire una stima geometrica con un fatto, e il satellite tornerebbe a fare il suo lavoro: controllare.

---

**Per approfondire:** il [sito di dc-monitor](https://agentengineering.it/dc-monitor/), la [mappa](https://agentengineering.it/dc-monitor/mappa/), il [codice su GitHub](https://github.com/agent-engineering-studio/dc-monitor), il [manifesto del progetto](https://github.com/agent-engineering-studio/dc-monitor/blob/main/MANIFESTO.md) e la [roadmap](https://github.com/agent-engineering-studio/dc-monitor/issues/15).

**Partecipa:** conosci la data di apertura o la potenza di un data center italiano, con una fonte pubblica? Raccontala nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Contains modified Copernicus Sentinel data (2018-2026), elaborati con il Copernicus Data Space Ecosystem. Siti: © OpenStreetMap contributors, ODbL. Intensità della rete: Ember, CC BY 4.0, via Our World in Data; fattori regionali: ISPRA, Rapporti 430/2026. Potenza IT nazionale: Osservatorio Data Center del Politecnico di Milano.*
