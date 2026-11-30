---
title: "La pioggia prima della frana: che cosa è cambiato in dpc-radar e ispra-idrogeo"
description: "Aggiornamento delle prime due puntate della rubrica Open Data. Le mappe radar dal 2010, le frane contate due volte, l'ora da dare a una frana che ha solo il giorno e che cosa l'ha fatta scendere. E un esempio che unisce le due librerie: la pioggia caduta nelle 72 ore prima di ogni frana."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "dpc-radar", "ispra-idrogeo", "protezione-civile", "ispra", "frane", "meteo", "python"]
series: "opendata"
project:
  - name: "dpc-radar"
    repo: "https://github.com/agent-engineering-studio/dpc-radar"
    docs: "https://agentengineering.it/dpc-radar/"
  - name: "ispra-idrogeo"
    repo: "https://github.com/agent-engineering-studio/ispra-idrogeo"
    docs: "https://agentengineering.it/ispra-idrogeo/"
draft: false
---

Il 22 ottobre 2019 una frana scese su un versante dell'Appennino in provincia di Genova. L'inventario nazionale la registra con il giorno e con una causa: la pioggia. Nelle 72 ore prima, in quel punto, il radar della Protezione Civile aveva misurato **502 millimetri**, con un'ora da 51.

Quei due numeri vengono da due librerie diverse. La data e la causa da [ispra-idrogeo](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/), che legge l'inventario delle frane dell'ISPRA. La pioggia da [dpc-radar](/blog/pioggia-radar-protezione-civile-dpc-radar/), che legge i radar del Dipartimento della Protezione Civile. Erano le prime due puntate di questa rubrica: una diceva **quando** piove, l'altra **dove** il suolo è fragile.

In due settimane tutte e due sono cambiate molto. dpc-radar è passata dalla versione 0.3 alla 0.7, ispra-idrogeo dalla 0.10 alla 0.17. Le novità vanno nella stessa direzione: rendere possibile proprio quel confronto, la pioggia caduta prima di una frana. Questo aggiornamento le racconta insieme, e finisce con il codice che lo fa.

## In breve

- **Le mappe radar non spariscono dopo cinque mesi.** Un archivio le conserva dal 2010, e dpc-radar lo legge. Lo storico 2010-2025 si scarica in ore, non più in giorni.
- **Una frana non si conta due volte.** ispra-idrogeo riconosce le frane presenti sia nell'inventario sia nell'archivio degli eventi.
- **Una frana con il giorno ha un'ora, per convenzione.** Una regola sola, uguale in tutte le librerie del progetto.
- **Si sa che cosa ha fatto scendere una frana**, quando l'inventario lo scrive: pioggia, terremoto, lavori.
- **I numeri dei testi vengono controllati meglio**, in tutte e due: un numero vero detto della cosa sbagliata non passa più.
- **Le librerie fanno solo i dati.** Il server per gli assistenti AI è uscito da tutte e due.

## Il dato in breve

Le fonti sono le stesse delle prime puntate, con un'aggiunta importante.

**Per la pioggia, gli archivi sono diventati tre.** Il primo è quello del «Merging», la pioggia corretta con i pluviometri: il Dipartimento la cancella dopo circa cinque mesi, e l'unico modo di averla nel tempo è salvarla ogni notte. Il secondo è lo **storico IT-DPC-SRI**, quindici anni di mosaico radar dal 2010 al 2025, pubblicato dalla Fondazione Bruno Kessler di Trento. Il terzo è nuovo: l'**ARCO Data Hub**, gestito dalla stessa Fondazione dentro il progetto europeo IT4LIA AI Factory, che conserva le mappe nazionali del radar dal 2010 a pochi minuti fa.

La nuova fonte l'ha segnalata un lettore. Nella prima puntata avevo scritto che le mappe sparivano dopo cinque mesi. Mi ha scritto che qualcuno le conserva tutte. Il 28 novembre ho chiesto all'ARCO Data Hub la mappa delle 3 del mattino del 10 ottobre, la notte di Melito di Porto Salvo, e l'ho confrontata con quella che avevo salvato io dalle API del Dipartimento. Sono uguali, quadretto per quadretto.

Una differenza conta più delle altre: le API del Dipartimento sono aperte a chiunque, **l'ARCO Data Hub chiede un account gratuito** e l'iscrizione a ogni raccolta di dati. Chiede anche di avvisare prima di scaricare molto. La licenza è la stessa, CC BY-SA 4.0.

**Per le frane, gli archivi sono due.** L'ISPRA pubblica sulla piattaforma IdroGEO l'Inventario dei Fenomeni Franosi in Italia (IFFI), con 721.457 frane, e un archivio più piccolo di eventi franosi. Inventario ed eventi sono CC BY-SA 4.0, la mappa di pericolo 2024 e gli indicatori di rischio CC BY 4.0. Nessun account.

## Che cosa misura davvero

**Il temporale visto in altezza.** Le API del Dipartimento danno la pioggia a terra. L'ARCO Data Hub aggiunge come è fatto il temporale lassù. La **riflettività** è la forza dell'eco che torna al radar: più è alta, più acqua c'è. L'**altezza dell'eco** dice fino a dove sale il temporale: alle 13:40 del 28 novembre il punto più alto d'Italia era a 6.740 metri. L'**acqua nella colonna** dice quanta acqua liquida c'è sopra un punto, in millimetri, se cadesse tutta insieme. Sono i dati con cui si riconosce un temporale violento prima che scarichi.

![La stessa ora del 10 ottobre 2026 sull'area di Melito di Porto Salvo, in quattro mappe: pioggia dell'ora, eco più forte nella colonna, altezza dell'eco, acqua nella colonna](https://raw.githubusercontent.com/agent-engineering-studio/dpc-radar/main/docs/images/arco-four-readings.png)

*La notte di Melito, alle 02:00 UTC del 10 ottobre 2026, letta in quattro modi dall'archivio ARCO: la pioggia dell'ultima ora, l'eco più forte della colonna d'aria, l'altezza a cui arriva, l'acqua liquida che contiene. In grigio, dove il radar guardava e non c'era niente. Dati: ARCO Data Hub, FBK con il Dipartimento della Protezione Civile, CC BY-SA 4.0.*

**Quanto fidarsi del radar, punto per punto.** dpc-radar dà a ogni punto d'Italia un punteggio: quanto il radar va d'accordo con i pluviometri. Ma un pluviometro guasto fa sembrare sbagliato un radar giusto. Dalla 0.4 il punteggio lascia fuori i pluviometri guasti, e le zone intorno a quelli che segnano pioggia sotto un radar quasi sempre asciutto. Intorno a Foggia il punteggio passa da 0,18 a 0,93, e i chilometri quadrati affidabili diventano 643.792, 6.002 in più.

**Due archivi di frane, poche frane in comune.** Gli eventi pubblicati dall'ISPRA non portano il codice della frana nell'inventario: niente dice che due righe siano la stessa frana. ispra-idrogeo ora le accoppia con una regola semplice: tutte e due datate al giorno, a un giorno di distanza al più, a un chilometro al più. Il 28 novembre ha trovato 120 coppie. Su 3.143 frane datate al giorno dal 2018 in poi, 113 erano contate due volte. Tolte quelle, ne restano **3.030**.

Il risultato più interessante è l'altro: i due archivi contengono quasi sempre frane diverse. Dei 1.641 eventi con il punto noto entro un chilometro, il 52% non ha nessuna frana dell'inventario entro quella distanza.

**Che cosa ha fatto scendere una frana.** Per molte frane datate l'inventario segna le cause, e quale delle cause l'ha innescata. Dalla 0.16 la libreria la legge con una tabella di codici, non con un modello: pioggia, terremoto, lavori, altro, o sconosciuta. Il 28 novembre il 43% delle frane datate al giorno indicava una causa scatenante, e in quattro casi su cinque era la pioggia. Per chi verifica una soglia di pioggia conta molto: una frana scesa per un terremoto o per uno scavo non dice niente sulla pioggia, e ora si può togliere dal conto.

**Quanto è completo l'inventario, posto per posto.** Poche frane in un posto vogliono dire poco pericolo, o poco rilievo? Non c'è un archivio di riferimento per rispondere, ma c'è un confronto: le mappe di pericolo le disegnano le Autorità di bacino, l'inventario lo riempiono le Regioni. La libreria divide le frane censite per i chilometri quadrati in pericolo frana elevato o molto elevato. In Italia sono 25 per chilometro quadrato, in Sardegna 0,9. Dove il rapporto è sotto un quinto di quello italiano, la libreria scrive che lì si può aver rilevato poco.

![La Mappa dei dati aperta su Cagliari, scheda Frane: 50 frane censite, nessuna datata, e la nota sull'inventario scarso nella provincia](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-cagliari-affidabilita.jpg)

*La scheda «Frane» di Cagliari: 2,9 frane censite per km² in pericolo nella provincia, contro 25 in Italia. Dati: ISPRA IdroGEO, IFFI CC BY-SA 4.0, indicatori CC BY 4.0.*

## Dove può ingannare

**«Nessuna eco» non è «nessun dato».** La prima puntata diceva che un vuoto non è uno zero. Nelle mappe dell'ARCO Data Hub i vuoti sono due: il radar non guardava quel punto, oppure guardava e non c'era niente. Nella mappa delle 13:50 del 28 novembre il 49,8% dei quadretti era fuori dalla vista del radar, il 48,9% era visto e vuoto, solo l'1,3% aveva un'eco. La libreria tiene distinti i tre casi. Prima del 30 aprile 2026 però l'archivio scriveva «nessuna eco» come zero dBZ, che è anche un'eco debole vera: in quelle mappe i due casi non si separano più.

**Lo storico radar non è una serie sola.** Fino al 2017 il mosaico leggeva circa due terzi della pioggia che legge dal 2018. Una tendenza che attraversa quell'anno confronta due strumenti diversi. Una mappa su mille circa è guasta, 752 su 1.039.785, e la libreria la legge come «non misurata».

**La pioggia dell'ultima ora non è il «Merging».** L'ARCO Data Hub la chiama «corretta con i pluviometri». Le stesse mappe il Dipartimento le serve con il nome SRT1, che la libreria descrive come «solo radar». Non so ancora quale descrizione sia giusta. So che non è il «Merging»: su dieci episodi del 2026, tre ore di questo prodotto valgono dal 43% al 118% del «Merging» delle stesse ore. Lo storico del «Merging» non esiste da nessuna parte: si ha solo salvandolo.

**Una frana con il giorno non ha un'ora.** Per confrontare una frana con la pioggia serve un istante, ma quasi tutte le date dicono solo il giorno. Ogni programma sceglieva per conto suo, chi mezzogiorno, chi la mezzanotte. Ora c'è una regola sola, uguale in tutte le librerie del progetto: una frana senza ora vale alla **fine del suo giorno, ora di Roma**. La frana del 3 ottobre 2020 diventa le 22:00 UTC di quel giorno. È l'ultimo momento in cui può essere successa. Il prezzo è scritto: se è scesa alle tre del mattino, la pioggia del pomeriggio entra nel conto anche se è caduta dopo.

**Una coppia di frane non è una prova.** Due frane della stessa tempesta sullo stesso versante cadono nello stesso giorno, a meno di un chilometro. La regola le accoppia come se fossero una. Per questo la libreria le chiama «gemelle» e non «doppioni», e lascia a chi la usa la scelta di toglierle.

**Un Comune da solo inganna.** La prima versione del confronto sull'inventario giudicava ogni Comune dal suo rapporto, e segnalava Sarno: 53 frane censite, solo 3,1 per chilometro quadrato in pericolo. Ma Sarno ha il 43% del territorio in pericolo: il rapporto seguiva la forma della mappa, non il rilievo. Ora un Comune si giudica dalla sua provincia. Salerno ha 28,4 frane per chilometro quadrato in pericolo, più dell'Italia: per Sarno nessuna nota. Cagliari è il caso opposto: il Comune ha 39,1, la provincia 2,9. La nota compare.

**Un numero vero, detto della cosa sbagliata.** Tutte e due le librerie controllano i numeri dei testi scritti da un assistente AI. Il controllo verificava che un numero esistesse nei dati, non che fosse detto della cosa giusta. «Bari ha 4.038 residenti» passava, perché 4.038 esiste: sono le persone in pericolo alluvione. Su dieci risposte scritte a mano sulla notte di Melito, con errori noti, il controllo di dpc-radar lasciava passare 8 numeri sbagliati su 17, tutti cifre vere scambiate fra loro.

Ora in tutte e due c'è un secondo controllo, che lega ogni numero al fatto da cui viene. In ispra-idrogeo, su 18 risposte etichettate a mano, gli scambi trovati sono passati da 0 su 6 a 5 su 6, senza falsi allarmi sulle 8 risposte buone. In dpc-radar l'ho provato su un modello: Claude Opus 5.5 ha risposto a cinque domande con 111 numeri, 110 giusti e nessuno inventato.

## Che cosa ci costruisci

Le due librerie non si conoscono: nessuna importa l'altra, e in ispra-idrogeo un test lo controlla. Si incontrano in un punto e in un istante. ispra-idrogeo dà le frane, ognuna con il suo punto, il suo istante e la sua causa. dpc-radar dà la pioggia di ogni ora in quel punto.

```bash
pip install "dpc-radar[history]" ispra-idrogeo
dpc-radar init --history   # lo storico radar 2010-2025 sul disco: circa 51 GB, qualche ora
```

Le frane scese per la pioggia dal 2018 al 2025, senza le gemelle, e la pioggia delle 72 ore prima di ognuna:

```python
import asyncio
from datetime import date, timedelta

from dpc_radar.history import SriHistory
from ispra_idrogeo import IdroGEO
from ispra_idrogeo.dated import dated_landslides, instant_utc
from ispra_idrogeo.triggers import triggers


async def frane_da_pioggia():
    async with IdroGEO() as idrogeo:
        frane = await dated_landslides(
            idrogeo,
            since=date(2018, 1, 1),
            until=date(2025, 12, 31),  # lo storico radar finisce nel 2025
            max_interval_days=1,       # solo le date note al giorno
            drop_twins=True,           # una frana in due archivi conta una volta
        )
        cause = await triggers(idrogeo)  # che cosa le ha fatte scendere
    return [
        f for f in frane
        if f.source == "iffi" and f.lon is not None  # gli eventi non dicono la causa
        and (t := cause.get(f.id)) and t.label == "rain"
    ]


frane = asyncio.run(frane_da_pioggia())
storico = SriHistory()  # lo storico radar 2010-2025, sul disco

for frana in frane:
    fine = instant_utc(frana).replace(minute=0)  # l'ultima ora intera prima della frana
    ore = storico.hourly([(frana.lon, frana.lat)], fine - timedelta(hours=72), fine)
    misurate = [mm[0] for mm in ore.values() if mm[0] is not None]
    print(frana.start, f"{sum(misurate):.1f} mm in 72 ore,", 72 - len(misurate), "ore non misurate")
```

L'ho eseguito il 30 novembre, con dpc-radar 0.7 e ispra-idrogeo 0.17. Le frane datate al giorno fra il 2018 e il 2025, senza gemelle, sono 3.030. Quelle che l'inventario dice scese per la pioggia, con il punto sulla mappa, sono **455**. Ecco quattro di loro, la più recente di ogni Regione:

| Frana | Provincia | Istante usato (UTC) | Pioggia in 72 ore | Ora più piovosa | Ore non misurate |
|---|---|---|---|---|---|
| 22 ottobre 2019 | Genova | 22 ottobre, 22:00 | 502,2 mm | 51,0 mm | 0 |
| 11 gennaio 2021 | Nuoro | 11 gennaio, 23:00 | 29,0 mm | 2,7 mm | 0 |
| 29 febbraio 2024 | Vicenza | 29 febbraio, 23:00 | 101,7 mm | 6,5 mm | 0 |
| 6 settembre 2025, ore 10:30 | Bolzano | 6 settembre, 08:00 | 10,6 mm | 6,8 mm | 1 |

*Pioggia del solo radar, mediana dei nove quadretti intorno al punto. Dati: IT-DPC-SRI, FBK con il Dipartimento della Protezione Civile, CC BY-SA 4.0; ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

Tre cose si leggono subito.

**La frana di Bolzano ha l'ora**, e l'istante è quello: le 10:30 di Roma, le 08:30 UTC, quindi l'ultima ora intera finisce alle 08:00. Le altre tre hanno solo il giorno, e valgono alla fine del giorno.

**Dieci millimetri non sono un errore, ma nemmeno una spiegazione.** Prima della frana di Bolzano il radar ha visto 10,6 millimetri in tre giorni, con un'ora non misurata. Può darsi che la pioggia che conta sia caduta prima, che il radar fra le montagne veda poco, o che la pioggia sia stata solo l'ultima goccia. Il numero da solo non lo dice.

**Le 455 frane non sono l'Italia.** 434 sono in Trentino-Alto Adige, 19 in Veneto, una in Liguria e una in Sardegna. Non perché altrove non frani con la pioggia: le altre Regioni la causa la scrivono di rado, e gli eventi non la scrivono mai. Una soglia di pioggia verificata su queste frane è una soglia del Trentino-Alto Adige.

Per una frana dopo il 2025 lo storico non basta. Al suo posto va il tuo archivio del «Merging»: `MergingArchive` ha lo stesso metodo `hourly`, con la stessa firma, e le due si scambiano senza toccare il resto del codice. Il limite è uno: comincia il giorno in cui accendi il salvataggio.

**Quale archivio radar usare, allora.** Per sapere quanto è piovuto davvero nelle ultime settimane, con la correzione dei pluviometri, il tuo archivio del «Merging». Per studiare anni di frane senza dipendere dalla rete, lo storico sul disco. Per guardare un giorno qualsiasi, anche di ieri, o il temporale in altezza, l'ARCO Data Hub, una mappa per volta:

```python
from datetime import UTC, datetime
from dpc_radar.arco import ArcoClient   # pip install "dpc-radar[arco]"

async with ArcoClient() as arco:   # account in ARCODATAHUB_USERNAME e ARCODATAHUB_ACCESS_KEY
    pioggia = await arco.frame("SRT1", datetime(2019, 10, 21, 18, tzinfo=UTC))
print(pioggia.sample([(8.93, 44.41)]))   # millimetri a Genova, oppure None
```

Una mappa d'Italia si legge in circa mezzo secondo. Per non pesare su chi offre l'archivio, una richiesta si ferma a 288 mappe, cioè un giorno, salvo dirle esplicitamente di andare oltre.

Altre quattro cose sono cambiate per chi costruisce.

**Record semplici, schema comune.** Ogni frana datata esce anche come un record di soli tipi di base, e come evento di uno schema comune alle librerie del progetto, `opendata-record/v2`. Un programma può unire le frane alla pioggia senza conoscere le classi di nessuna delle due.

**Tutto in un comando.** `dpc-radar init` e `idrogeo init` scaricano ciò che serve per lavorare senza rete, e richiedono solo i file cambiati. I file finiscono in una cartella condivisa da tutte le librerie del progetto: chi ne usa più di una scarica una volta sola.

**Una mappa più leggibile per i Comuni.** La mappa di ispra-idrogeo per il sito di un Comune ora occupa tutta la finestra, con quattro schede: persone e beni esposti, frane, dati, assistenti AI. E quando l'ISPRA è lenta non si blocca più: dopo venti secondi dice «non ancora disponibile». Il 28 novembre una richiesta aveva aspettato più di 280 secondi.

**Niente più server per gli assistenti.** Le prime due puntate raccontavano un server MCP dentro ogni libreria: un modo standard per dare a un assistente come Claude gli strumenti per leggere i dati. Dalla 0.7 di dpc-radar e dalla 0.17 di ispra-idrogeo non c'è più. Non è sparito niente di quello che faceva: gli strumenti sono funzioni Python, in `dpc_radar.facts` e `ispra_idrogeo.facts`, ciascuna con la fonte e l'ora della lettura. Accanto ci sono le regole da dare al modello, `ANSWER_RULES`: i numeri vengono dai dati, un vuoto non è uno zero, niente qui è un'allerta.

Il motivo è di ordine. Le librerie del progetto sono una decina, e ognuna aveva il suo server: troppi programmi da avviare per un assistente solo. Ora le librerie fanno i dati, e il server per gli assistenti è uno solo, in [limen-agents](https://agentengineering.it/limen-agents/), il modulo AI di Limen. Chiama queste stesse funzioni.

## I limiti, detti chiaramente

**La pioggia dello storico è solo radar.** Sottostima la pioggia forte e cambia strumento nel 2018. Il «Merging» del passato non esiste.

**L'ARCO Data Hub non è una fonte del Dipartimento.** Lo gestisce una fondazione di ricerca, senza una garanzia di servizio, e chiede un account. Per questo in dpc-radar è un'aggiunta facoltativa: nient'altro ne dipende.

**Le gemelle sono una regola, non un fatto.** Nessun dato pubblico dice se un evento e una frana dell'inventario sono la stessa frana.

**L'inventario scarso è un indizio.** Il rapporto confronta due lavori fatti da enti diversi. Dove è basso può esserci poco rilievo, una mappa di pericolo larga, o tutte e due.

**La fine del giorno è una scelta.** Vale per tutte le frane senza ora, ed è dichiarata in ogni record. Non è l'ora della frana.

**La causa è quella che scrive chi ha rilevato la frana.** «Sconosciuta» vuol dire «non detta», non «non la pioggia». Toglierle da uno studio è una scelta da dichiarare.

**Il controllo dei numeri lega un numero a una frase che conosce.** Una frase scritta con parole diverse riceve solo il controllo di prima.

**Le misure vanno rifatte.** La misura della soglia sul radar pubblicata da Limen è del 23 novembre, con le 113 frane doppie dentro: va rilanciata. E la prova delle domande vere a un assistente girava sui vecchi server, ed è stata tolta con loro: andrà rifatta su limen-agents.

**Non è un sistema di allerta.** Né la pioggia né le frane lo sono. Vale il bollettino di criticità della Protezione Civile e della Regione.

## Perché ne vale la pena

Sedici anni di mappe radar sono la memoria della pioggia di un Paese. Settecentomila frane sono la memoria del suolo. Separate, rispondono una al quando e l'altra al dove. Unite in un punto e in un istante, permettono la domanda che conta: quanta pioggia serve, qui, perché il versante scenda.

In queste due settimane non sono arrivati dati nuovi sulle frane. Sono arrivate frasi che i dati permettevano di scrivere: queste due frane sono probabilmente la stessa, questa ha solo il giorno e l'ora è una convenzione, questa l'ha fatta scendere la pioggia secondo chi l'ha rilevata, qui le frane censite sono poche per il pericolo mappato. Sono frasi piccole, ma ora stanno scritte accanto al numero.

E una parte di questo aggiornamento esiste perché un lettore ha corretto la prima puntata. È così che i dati aperti dovrebbero funzionare: qualcuno pubblica, qualcun altro sa una cosa in più, e il lavoro di tutti migliora.

---

**Per approfondire:** il [sito di dpc-radar](https://agentengineering.it/dpc-radar/) e la [pagina dell'archivio ARCO](https://agentengineering.it/dpc-radar/api/arco/), il [sito di ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/) e il suo [registro delle modifiche](https://agentengineering.it/ispra-idrogeo/changelog/), il codice su GitHub di [dpc-radar](https://github.com/agent-engineering-studio/dpc-radar) e di [ispra-idrogeo](https://github.com/agent-engineering-studio/ispra-idrogeo), l'[ARCO Data Hub](https://arcodatahub.com/). Le prime due puntate: [la pioggia dai radar](/blog/pioggia-radar-protezione-civile-dpc-radar/) e [le frane dell'ISPRA](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/).

**Partecipa:** hai trovato una trappola nell'archivio radar, sai quale delle due descrizioni di SRT1 è giusta, o conosci un Comune dove la nota sull'inventario scarso sbaglia? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati radar © Dipartimento della Protezione Civile; storico IT-DPC-SRI e ARCO Data Hub a cura della Fondazione Bruno Kessler in collaborazione con il Dipartimento, CC BY-SA 4.0. Dati © ISPRA — IdroGEO: inventario IFFI ed eventi CC BY-SA 4.0, mappa di pericolo frana 2024 e indicatori di rischio CC BY 4.0. Conteggi del 28 e del 30 novembre 2026, dpc-radar 0.7 e ispra-idrogeo 0.17. Questo articolo e le librerie non sono affiliati al Dipartimento, alla Fondazione o all'ISPRA.*
