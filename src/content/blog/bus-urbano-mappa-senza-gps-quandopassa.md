---
title: "Dov'è il bus, senza un GPS sul bus: QuandoPassa"
shortTitle: "Dov'è il bus, senza un GPS sul bus"
description: "Un piccolo Comune non può permettersi i sistemi che localizzano i bus. Ma ha già l'orario. QuandoPassa è una proposta open source che lo trasforma in una mappa: dove si trova ogni bus secondo l'orario, la fermata più vicina, se fai in tempo, come arrivi. E lo dice sempre, che sono stime."
pubDate: 2026-12-09
author: "Giuseppe Zileni"
tags: ["civic-tech", "quandopassa", "pubblica-amministrazione", "trasporto-pubblico", "gtfs", "ai"]
project:
  name: "quandopassa"
  repo: "https://github.com/agent-engineering-studio/quandopassa"
  docs: "https://agentengineering.it/quandopassa/"
draft: false
---

Alla fermata, la domanda è sempre la stessa: quando passa?

Nelle grandi città la risposta arriva da un sistema che sa dov'è ogni bus. Si chiama AVM: un GPS a bordo, una scheda telefonica, una centrale che raccoglie le posizioni, un contratto di manutenzione. Per un servizio urbano di due linee, come quello di Gioia del Colle, in provincia di Bari, sono costi fuori portata.

Però il Comune una cosa ce l'ha già: **l'orario**. Se so a che ora il bus parte dal capolinea, quanto ci mette tra una fermata e l'altra e che strada fa, so anche dove *dovrebbe* essere adesso.

È l'idea di **QuandoPassa**: il bus urbano sulla mappa, senza mettere un GPS sul bus.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/01_mappa.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-demo.mp4" type="video/mp4">
</video>

*La demo, con un orologio fisso su un mercoledì mattina. Le posizioni dei bus sono stime dall'orario.*

## Che cosa vede chi aspetta il bus

Una pagina web, dal telefono o dal computer. Niente app da installare, niente registrazione.

**I bus sulla mappa.** Le due linee, la Circolare A e la Circolare B, con i bus in servizio che si muovono lungo le strade. Ogni bus ha la sua linea e la sua direzione.

**La fermata più vicina.** Tocchi «Usa la mia posizione» e vedi le fermate vicine, con i minuti a piedi. Per ogni bus in arrivo, una parola sola: «fai in tempo», «affrettati» o «non fai in tempo».

**Il bus in arrivo.** Apri una fermata e vedi tra quanti minuti arriva il prossimo bus, a quante fermate è e dove si trova adesso.

![La scheda di una fermata: sei a 117 metri, circa 2 minuti a piedi; il bus della Circolare A arriva tra circa 10 minuti, a 5 fermate; ritardo non rilevabile](/images/blog/quandopassa/03_fermata.jpg)

*La scheda della fermata. Sotto il bus in arrivo c'è la frase più importante della pagina: «Ritardo: non rilevabile».*

**Come arrivo.** Scegli da dove parti e dove vuoi andare: una fermata, un indirizzo, un luogo o un punto sulla mappa. Come su un navigatore, vedi quanto camminare, quale bus prendere, dove cambiare e a che ora arrivi.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/08_come_arrivo.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-come-arrivo.mp4" type="video/mp4">
</video>

**Gli avvisi.** Lavori, scioperi, una deviazione per il mercato: l'avviso compare in alto. La fermata sospesa è segnata in rosso, e «Come arrivo» la evita.

**Le bici.** Se in città c'è un servizio di bike sharing, le stazioni compaiono accanto alle fermate, con le bici libere. Per noleggiarle si passa all'app del gestore.

**Il biglietto.** QuandoPassa non vende biglietti. Un pulsante porta alla biglietteria online dell'azienda di trasporto.

## L'onestà di una stima

Senza un GPS a bordo, il ritardo non si può misurare. Se il bus è fermo dietro un camion, la mappa non lo sa.

Si poteva far finta di niente, e scrivere «in orario». Abbiamo scelto il contrario: l'app scrive **«Ritardo: non rilevabile»**, e in alto dice sempre che le posizioni sono stimate dall'orario. Chi la usa sa che cosa sta guardando.

È la stessa regola che seguiamo nelle librerie di dati aperti: dire che cosa il dato non sa è parte del dato.

## L'assistente

C'è anche un assistente che risponde in italiano. Gli chiedi «quando passa il prossimo bus da piazza Plebiscito?», «come arrivo al cimitero?», «dov'è adesso la linea B?».

I compiti sono divisi in tre, e nessuno sconfina:

1. l'assistente **capisce** la domanda: che cosa vuoi sapere, da dove, quale linea;
2. l'app **calcola** la risposta dall'orario, con lo stesso codice della mappa, e scrive una bozza;
3. un modello linguistico, se il Comune lo collega, **può solo riscrivere** la bozza in modo più naturale.

Se la riscrittura cambia un orario, un minuto, una distanza o un nome, viene scartata, e resta la bozza. Gli orari non li inventa nessuno.

![L'assistente di QuandoPassa alla domanda «come arrivo al cimitero?»: cammina 117 metri fino alla fermata, prendi la linea A alle 9:10, scendi alle 9:17, cammina 172 metri; arrivo previsto alle 9:20](/images/blog/quandopassa/04_assistente.jpg)

*«Come arrivo al cimitero?»: minuti, metri e orari vengono dal calcolo dell'app, e sotto la risposta c'è la versione dell'orario usato.*

Di serie l'assistente non usa nessun modello: funziona con regole scritte per l'italiano, sul server del Comune, e nessun dato va a terzi. La posizione, se la condividi, resta sul telefono e serve solo alla domanda del momento.

E per chi costruisce altri assistenti c'è un server MCP, il protocollo con cui gli assistenti AI usano strumenti esterni: sette strumenti in sola lettura, dalla fermata più vicina alle prossime partenze, al percorso.

## Che cosa vede l'ufficio trasporti

L'ufficio ha un backoffice. Da lì cambia fermate, linee, orari e calendari senza chiamare un tecnico. Le fermate si spostano trascinandole sulla mappa.

Pubblica gli avvisi: una fermata sospesa, una deviazione, un giorno senza servizio. Li vede subito sulla mappa dei cittadini.

<video controls muted playsinline preload="metadata" poster="/images/blog/quandopassa/10_backoffice_avviso.jpg">
  <source src="https://agentengineering.it/quandopassa/demo/quandopassa-backoffice.mp4" type="video/mp4">
</video>

*L'ufficio pubblica un avviso, e la fermata sospesa compare in rosso sulla mappa.*

A ogni salvataggio, il file dell'orario in formato GTFS viene rigenerato e controllato. GTFS è lo standard con cui le aziende di trasporto pubblicano gli orari: lo stesso file che usano Google Maps e Moovit. Così il lavoro dell'ufficio non resta chiuso in QuandoPassa: il Comune può pubblicarlo come dato aperto.

Le fermate sono le 20 aree della proposta per le nuove pensiline. La mappa serve anche a discuterle.

## Fatto per essere riusato

Un altro Comune cambia il file dell'orario e qualche impostazione, e ha il suo QuandoPassa. Il codice è open source, con la licenza europea EUPL-1.2, ed è già nel [Catalogo del software a riuso](https://catalogo-software.developers.italia.it/) di Developers Italia, la vetrina dove la Pubblica Amministrazione cerca programmi già pronti invece di ricomprarli: ecco [la scheda di QuandoPassa](https://catalogo-software.developers.italia.it/software/67b540d5-8e38-46fe-8260-a627e4325145). Vuol dire che qualsiasi Comune può prenderlo, installarlo e adattarlo, senza gare e senza licenze da pagare, come prevede il Codice dell'amministrazione digitale. E se lo migliora, il miglioramento torna a disposizione di tutti gli altri.

L'aspetto è quello dei siti pubblici italiani, con Bootstrap Italia, e caratteri e icone sono serviti dal server stesso. Il controllo automatico di accessibilità non ha trovato errori. Basta una piccola macchina virtuale Linux, con Docker o con uno script che installa tutto con un comando.

## I limiti, detti chiaramente

**Sono stime, non rilevazioni.** Se il bus è in ritardo o cambia strada, la mappa non lo sa. L'app lo dice sempre.

**Le fermate sono in posizione indicativa.** Le coordinate vengono da OpenStreetMap. Dopo un sopralluogo si scrivono quelle vere, e restano fisse.

**«Come arrivo» fa al massimo un cambio**, e i tratti a piedi sono stimati in linea d'aria, non lungo le strade.

**È una proposta, non un servizio del Comune.** L'orario del pilota è costruito dalla proposta delle pensiline e da un orario tipo, non da un orario ufficiale dell'azienda.

**Prima di collegare un modello linguistico serve una valutazione.** Le linee guida per l'IA nella PA la chiedono, con un modello interno all'ente o un fornitore qualificato.

La strada per andare oltre la stima esiste già. Se l'azienda di trasporto pubblica un feed GTFS-Realtime, anche da un semplice localizzatore sul bus, QuandoPassa può mostrare posizioni e ritardi veri al posto delle stime. Il resto non cambia.

Tutto il resto, guide per i cittadini e per il Comune, installazione e video, è sul [sito del progetto](https://agentengineering.it/quandopassa/). Si prova sul proprio computer con `make up`.

Un orario è un dato che quasi ogni Comune ha già. Messo su una mappa, e detto con onestà, risponde alla domanda che si fa chiunque aspetti a una fermata.
