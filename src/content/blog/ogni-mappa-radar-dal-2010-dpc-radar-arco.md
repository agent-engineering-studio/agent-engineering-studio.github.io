---
title: "Ogni mappa del radar dal 2010: l'archivio che mancava a dpc-radar"
description: "Aggiornamento della prima puntata della rubrica Open Data. Le mappe radar della Protezione Civile ora hanno tre archivi: quello che salvi tu, quindici anni di storico, e l'ARCO Data Hub dal 2010 a dieci minuti fa. Come funzionano, quale usare, e come li legge dpc-radar. In più, dalla 0.7, una libreria che fa solo i dati."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "protezione-civile", "meteo", "python"]
series: "opendata"
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: true
---

Nella prima puntata scrivevo che il Dipartimento della Protezione Civile conserva le mappe del radar per circa cinque mesi, e che quello che non salvi in tempo sparisce. Dieci giorni dopo, un lettore mi ha scritto in un commento che le mappe non spariscono affatto: qualcuno le conserva tutte, dal 2010.

Aveva ragione. Il 28 novembre 2026 ho chiesto a quell'archivio la mappa della pioggia delle 3 del mattino del 10 ottobre, la notte di Melito di Porto Salvo, e l'ho confrontata con quella che avevo salvato io dalle API del Dipartimento. Sono uguali, quadretto per quadretto.

Questa puntata racconta che cosa c'è in quell'archivio e come si legge con la versione 0.6 di dpc-radar. In fondo, una cosa che dalla 0.7 la libreria non fa più.

## Il dato in breve

L'archivio si chiama **ARCO Data Hub**. Lo gestisce la Fondazione Bruno Kessler di Trento, sui dati del Dipartimento della Protezione Civile, dentro il progetto europeo IT4LIA AI Factory.

Contiene le mappe nazionali del radar, e cresce ogni cinque minuti. Il 28 novembre l'ultima mappa disponibile aveva tra dieci e dodici minuti.

Le mappe dell'intensità di pioggia partono dal **1° gennaio 2010**. Le altre partono più tardi: la pioggia dell'ultima ora da luglio 2018, quasi tutti gli altri prodotti dal 2018, alcuni dal 2022.

La licenza è la stessa dei dati del Dipartimento, CC BY-SA 4.0. Chi li usa cita «FBK in cooperation with Dipartimento Protezione Civile Nazionale».

Una differenza conta più delle altre. Le API del Dipartimento sono aperte a chiunque, senza registrarsi. **Questo archivio chiede un account gratuito**, e l'iscrizione a ogni raccolta di dati che si vuole leggere. Chiede anche un uso corretto: prima di scaricare molto, bisogna avvisare.

## Che cosa misura davvero

Dentro ci sono due tipi di mappe.

Le prime sono quelle che la libreria leggeva già: l'intensità della pioggia in questo momento e la pioggia dell'ultima ora. Qui l'archivio aggiunge il tempo, non il contenuto.

Le seconde sono nuove. Non misurano la pioggia a terra, ma il temporale visto in altezza.

La **riflettività** è la forza dell'eco che torna al radar. Si misura in dBZ: più è alta, più acqua c'è lassù. L'archivio la dà in due modi: il valore più alto di tutta la colonna d'aria sopra un punto, e il valore a una quota fissa, da 2.000 a 8.000 metri.

L'**altezza dell'eco** dice fino a dove arriva il temporale. Alle 13:40 del 28 novembre il punto più alto d'Italia era a 6.740 metri.

L'**acqua nella colonna** dice quanta acqua liquida c'è sopra un punto, in millimetri, se cadesse tutta insieme.

![La stessa ora del 10 ottobre 2026 sull'area di Melito di Porto Salvo, in quattro mappe: pioggia dell'ora, eco più forte nella colonna, altezza dell'eco, acqua nella colonna](https://raw.githubusercontent.com/agent-engineering-studio/dpc-radar/main/docs/images/arco-four-readings.png)

*La notte di Melito, alle 02:00 UTC del 10 ottobre 2026, letta in quattro modi dall'archivio ARCO: la pioggia dell'ultima ora, l'eco più forte della colonna d'aria, l'altezza a cui arriva, l'acqua liquida che contiene. In grigio, dove il radar guardava e non c'era niente. Dati: ARCO Data Hub, FBK con il Dipartimento della Protezione Civile, CC BY-SA 4.0.*

C'è infine una mappa che esce dall'Italia: la riflettività di tutta l'Europa, a quadretti di due chilometri, da luglio 2024. Serve a vedere la pioggia che sta arrivando da fuori, dove il mosaico italiano finisce.

## Dove può ingannare

Leggere questo archivio ha insegnato cinque cose.

**«Nessuna eco» non è «nessun dato».** La prima puntata diceva che un vuoto non è uno zero. Qui i vuoti sono due. Uno vuol dire che il radar non guardava quel punto. L'altro vuol dire che guardava, e non c'era niente. Nella mappa delle 13:50 del 28 novembre il 49,8% dei quadretti era fuori dalla vista del radar, il 48,9% era visto e vuoto, e solo l'1,3% aveva un'eco. La libreria tiene distinti i tre casi.

**Nei dati più vecchi quella distinzione si perde.** Prima del 30 aprile 2026 «nessuna eco» era scritto come zero dBZ. Ma zero dBZ è anche un'eco debole, vera. In quelle mappe i due casi non si possono separare, e la libreria li lascia come sono.

**Il tempo non ha un passo fisso.** Nel 2010 l'intensità di pioggia ha una mappa ogni quindici minuti, oggi una ogni cinque. La pioggia dell'ultima ora ha una mappa all'ora fino a luglio 2020. Chi calcola la posizione di una mappa contando i passi, sbaglia mappa. Bisogna chiedere all'archivio quali esistono.

**La pioggia dell'ultima ora non è il «Merging».** Speravo che questo archivio contenesse lo storico della pioggia corretta con i pluviometri. Non è così. Su dieci episodi tra giugno e novembre 2026, la somma di tre ore di questo prodotto è andata dal 43% al 118% del «Merging» delle stesse tre ore. Lo storico del «Merging» non esiste nemmeno qui: l'unico modo di averlo resta salvarlo ogni notte.

**Due descrizioni dello stesso dato non coincidono.** L'archivio chiama la pioggia dell'ultima ora «corretta con i pluviometri». Le mappe sono identiche a quelle che il Dipartimento serve con il nome SRT1, che la libreria descrive come «solo radar». Una delle due descrizioni è imprecisa, e non so ancora quale. Il README lo dice.

## Che cosa ci costruisci

Dalla versione 0.6 la libreria legge l'archivio una mappa per volta.

```bash
pip install "dpc-radar[arco]"
```

Il nome utente e la chiave dell'account stanno in due variabili d'ambiente, `ARCODATAHUB_USERNAME` e `ARCODATAHUB_ACCESS_KEY`.

```python
import asyncio
from datetime import UTC, datetime

from dpc_radar.arco import ArcoClient

async def main() -> None:
    async with ArcoClient() as arco:
        # la pioggia di un'ora del 2019, su tutta l'Italia
        pioggia = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
        # l'ultima mappa della riflettività: ha pochi minuti
        ultima = await arco.last("VMI")
        eco = await arco.frame("VMI", ultima)
    print(pioggia.sample([(8.93, 44.41)]))   # millimetri a Genova, oppure None

asyncio.run(main())
```

Quello che torna è lo stesso oggetto delle altre mappe della libreria. Tutto ciò che già funzionava sulla pioggia di oggi, quindi, funziona su quella di sette anni fa.

Una mappa d'Italia si legge in circa mezzo secondo, e la libreria scarica solo quella: non serve copiare l'archivio. Per non pesare su chi lo offre, una richiesta si ferma a 288 mappe, cioè un giorno, salvo dirle esplicitamente di andare oltre.

Con questo si possono fare tre cose che prima non si potevano.

**Guardare un evento del passato.** L'alluvione di un certo giorno del 2019, la grandinata di un'estate: la mappa c'è, e si legge in una riga.

**Sapere quanto è rara una pioggia con lo stesso strumento che la misura.** Oggi la libreria confronta la pioggia di adesso con otto anni di intensità. Con la pioggia dell'ultima ora dal 2018, il confronto si potrà fare tra grandezze uguali.

**Descrivere un temporale, non solo la sua pioggia.** Quanto è alto, quanta acqua porta. Sono i dati con cui si riconosce un temporale violento prima che scarichi.

## Tre archivi, e quale usare

Con la versione 0.6 la libreria legge la pioggia del passato da tre archivi. Sono diversi per quello che contengono, per come si ottengono e per quanto ci si può fidare.

**Il tuo archivio del «Merging».** È l'unico modo di avere nel tempo la pioggia corretta con i pluviometri, che il Dipartimento cancella dopo circa cinque mesi e che nessuno conserva per te. Lo costruisci tu: `dpc-radar archive` scarica ogni notte le mappe che mancano, circa 35 MB al giorno, e salta quelle già salvate. Ne tiene due: la pioggia di tre ore corretta con i pluviometri e la pioggia di ogni ora del solo radar. Da queste due ricava la pioggia di ogni singola ora in un punto: i pluviometri dicono quanto è piovuto nelle tre ore, il radar dice come quella pioggia si è distribuita fra le tre. La notte di Melito, letta così, dà 47,4 millimetri nell'ora delle 01:00 e 63 in quella delle 02:00. Il limite è uno: comincia il giorno in cui accendi il salvataggio.

**Lo storico 2010–2025.** È l'archivio IT-DPC-SRI che la Fondazione Bruno Kessler ha pubblicato su Zenodo: quindici anni di mosaico radar, un milione di mappe. Era un unico file da 50 GB, che si scaricava a 0,1 MB al secondo: giorni. Dalla versione 0.5 la libreria lo copia invece file per file da un archivio di ECMWF, dove ogni mappa arriva in circa 0,14 secondi: `dpc-radar init --history` lo porta sul tuo disco in qualche ora, si può interrompere e riprendere, e da lì si legge senza rete. Due avvertenze. È solo radar, quindi sottostima la pioggia forte. E non è una serie sola: fino al 2017 il mosaico leggeva circa due terzi di quello che legge dal 2018, quindi una soglia o una tendenza che attraversa quell'anno confronta due strumenti diversi. Una mappa su mille circa è guasta, 752 su 1.039.785, e la libreria la legge come «non misurata».

**L'ARCO Data Hub.** È quello raccontato in questa puntata: dal 2010 a pochi minuti fa, senza scaricare nulla, una mappa per volta, con un account. Copre lo stesso periodo dello storico e va oltre, e aggiunge i prodotti del temporale in altezza. Non contiene il «Merging».

Quale usare, allora. Per sapere quanto è piovuto davvero nelle ultime settimane, con la correzione dei pluviometri, serve il tuo archivio. Per studiare anni di temporali senza dipendere dalla rete, lo storico sul disco. Per guardare un giorno qualsiasi, anche di ieri, o i prodotti in altezza, l'ARCO Data Hub. I tre archivi vivono nella stessa cartella della libreria, condivisa con le altre librerie del progetto, e `dpc-radar init` scarica in un colpo ciò che serve per lavorare senza rete.

## Una cosa in meno: il server per gli assistenti

La prima puntata raccontava un server MCP dentro dpc-radar: un modo standard per dare a un assistente come Claude degli strumenti per leggere la pioggia. Dalla versione 0.7 non c'è più.

Non è sparito niente di quello che faceva. Gli otto strumenti erano già metodi di una classe della libreria, `Facts`, e restano lì: la pioggia in un punto, su un'area, i temporali in corso, la pioggia dell'ora dopo, l'allerta ufficiale, quanto è rara una pioggia, quali radar sono accesi. Ogni risposta dice ancora da quale mappa viene. Le istruzioni che il server dava al modello sono ora una costante della libreria, `ANSWER_RULES`: i numeri vengono dalle mappe, un vuoto non è uno zero, niente qui è un'allerta.

```python
from dpc_radar import RadarClient
from dpc_radar.facts import ANSWER_RULES, Facts

async with RadarClient() as radar:
    print(await Facts(radar).rain_at(15.55, 38.19, hours=3))  # Messina, ultime tre ore
```

Il motivo è di ordine. Le librerie del progetto sono dieci, e ognuna aveva il suo server: dieci programmi da avviare e configurare per un assistente solo. Ora le librerie si occupano dei dati. Il server per gli assistenti sarà uno solo, nel modulo AI di Limen, e chiamerà queste funzioni: è in preparazione. Nel frattempo chi usava `dpc-radar mcp` può costruirsi il suo su `Facts`, in poche righe.

## I limiti, detti chiaramente

**Non è una fonte del Dipartimento.** La gestisce una fondazione di ricerca. Non c'è una garanzia di servizio, e le pagine non dicono che sia una distribuzione ufficiale.

**Serve un account.** È l'unica parte di dpc-radar che non funziona senza registrarsi. Per questo è un'aggiunta facoltativa: nient'altro nella libreria ne dipende.

**Non contiene il «Merging».** Per i totali di pioggia del passato, il dato migliore resta quello che hai salvato tu.

**Le mappe d'Europa non sono pioggia.** Sono riflettività, su un'altra griglia. Non si confrontano con le mappe italiane così come sono.

**Non è un sistema di allerta.** Vale quello che valeva nella prima puntata: l'allerta ufficiale è il bollettino di criticità.

## Perché ne vale la pena

Sedici anni di mappe sono la memoria della pioggia di un Paese. Chi studia le frane può chiedere quanto è piovuto prima di ogni frana datata. Chi allena un modello di previsione ha su che cosa allenarlo. Chi amministra un Comune può confrontare il temporale di ieri con quelli degli ultimi anni.

Questa puntata esiste perché un lettore ha corretto la precedente. È il modo in cui i dati aperti dovrebbero funzionare: qualcuno pubblica, qualcun altro sa una cosa in più, e il lavoro di tutti migliora.

---

**Per approfondire:** la [pagina di riferimento del modulo](https://agentengineering.it/dpc-radar/api/arco/), il [codice su GitHub](https://github.com/agent-engineering-studio/dpc-radar), l'[ARCO Data Hub](https://arcodatahub.com/) e la [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar).

**Partecipa:** hai trovato una trappola nell'archivio, o sai quale delle due descrizioni di SRT1 è quella giusta? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati radar © Dipartimento della Protezione Civile; archivio a cura della Fondazione Bruno Kessler in collaborazione con il Dipartimento, CC BY-SA 4.0. Questo articolo e la libreria non sono affiliati né al Dipartimento né alla Fondazione.*
