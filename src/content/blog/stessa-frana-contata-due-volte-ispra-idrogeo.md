---
title: "La stessa frana, contata due volte: che cosa è cambiato in ispra-idrogeo"
description: "Aggiornamento della puntata sui dati ISPRA IdroGEO. Le frane presenti in due archivi, i posti dove l'inventario è scarso per il pericolo mappato, l'ora da dare a una frana che ha solo il giorno, che cosa l'ha fatta scendere, una mappa per i Comuni più leggibile, e una libreria che ora fa solo i dati."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "ispra-idrogeo", "ispra", "frane", "dissesto-idrogeologico", "python"]
series: "opendata"
project:
  name: "ispra-idrogeo"
  repo: "https://github.com/agent-engineering-studio/ispra-idrogeo"
  docs: "https://agentengineering.it/ispra-idrogeo/"
draft: true
---

Il 28 novembre 2026 ho contato le frane italiane datate al giorno dal 2018 in poi, con il punto sulla mappa. Erano 3.143. Poi ho tolto quelle che comparivano due volte, una nell'inventario e una nell'archivio degli eventi. Ne sono rimaste 3.030.

Centotredici frane contate doppie, il 3,6%. Non è un numero che cambia la storia. Ma chi verifica una soglia di pioggia su quelle frane le stava pesando il doppio, senza saperlo.

Questo è un aggiornamento della [puntata su ispra-idrogeo](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/), la libreria aperta che legge i dati dell'ISPRA su frane e pericolo. Da allora la libreria è passata dalla versione 0.10 alla 0.17. Racconto le cose che ho imparato dai dati, e che cosa è cambiato per chi la usa.

## Il dato in breve

Il dato è lo stesso: l'Inventario dei Fenomeni Franosi in Italia (IFFI), con 721.457 frane, le mappe di pericolo e gli indicatori di rischio, pubblicati dall'ISPRA sulla piattaforma IdroGEO. Le licenze non sono cambiate: inventario ed eventi CC BY-SA 4.0, mappa di pericolo 2024 e indicatori CC BY 4.0.

È cambiato quello che la libreria sa dire sopra quel dato. Nella prima puntata due cose restavano non misurate: se un evento e una frana dell'inventario sono la stessa frana, e quanto l'inventario è completo. Nessuna delle due è diventata una misura. Per tutte e due, però, oggi c'è un indizio calcolato dai dati, con il suo limite scritto accanto.

## Che cosa misura davvero

**Due archivi, poche frane in comune.** L'ISPRA tiene le frane datate in due posti: l'inventario e un archivio più piccolo di eventi. Gli eventi pubblicati non portano il codice della frana nell'inventario, quindi niente dice che siano la stessa cosa.

La libreria ora le accoppia con una regola semplice: tutte e due datate al giorno, a un giorno di distanza al più, a un chilometro al più. Il 28 novembre ha trovato **120 coppie**, 115 dal 2018, tra 1.621 frane dell'inventario datate al giorno e 1.710 eventi.

Il risultato che conta è l'altro: i due archivi contengono quasi sempre frane diverse. Ho guardato i 1.641 eventi con il punto noto entro un chilometro. Per il 52% l'inventario non ha nessuna frana entro quella distanza. Per il 16% ne ha una. Per il 32% ne ha più di una, e non si può dire quale sia.

**Frane censite per chilometro di pericolo.** La seconda domanda era: poche frane in un posto vogliono dire poco pericolo, o poco rilievo? Non c'è un archivio di riferimento per rispondere. C'è però un confronto possibile. Le mappe di pericolo le disegnano le Autorità di bacino, l'inventario lo riempiono le Regioni: sono due lavori diversi sullo stesso territorio.

Così la libreria divide le frane censite per i chilometri quadrati in pericolo frana elevato o molto elevato. In Italia sono **25 frane per chilometro quadrato**. In Sardegna 0,9. In Puglia 1,4. Tra le province si va da 0,8 a 422.

Dove il rapporto è sotto un quinto di quello italiano, la libreria lo scrive: una densità bassa qui può voler dire che si è rilevato poco. Succede in 3 Regioni, 13 province su 107 e 835 Comuni su 7.899.

![La Mappa dei dati aperta su Cagliari, scheda Frane: 50 frane censite, nessuna datata, e la nota sull'inventario scarso nella provincia](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-cagliari-affidabilita.jpg)

*La scheda «Frane» di Cagliari: 2,9 frane censite per km² in pericolo nella provincia, contro 25 in Italia. Dati: ISPRA IdroGEO, IFFI CC BY-SA 4.0, indicatori CC BY 4.0.*

## Dove può ingannare

**Un Comune da solo inganna.** La prima versione giudicava ogni Comune dal suo rapporto. Segnalava 646 Comuni, e tra questi Sarno: 53 frane censite, ma solo 3,1 per chilometro quadrato in pericolo. Sarno però non è poco rilevato. Ha il 43% del territorio in pericolo, e la sua mappa è larga. Il rapporto seguiva la forma della mappa, non il rilievo.

Ora un Comune si giudica dalla sua provincia. La provincia di Salerno ha 28,4 frane per chilometro quadrato in pericolo, più dell'Italia: nessuna nota per Sarno. Cagliari è il caso opposto: il Comune ha 39,1, ma la provincia 2,9. La nota compare.

**Una coppia non è una prova.** Due frane della stessa tempesta sullo stesso versante cadono nello stesso giorno, a meno di un chilometro. La regola le accoppia come se fossero una. Per questo la libreria le chiama «gemelle» e non «doppioni», e lascia a chi la usa la scelta di toglierle.

**Una frana con il giorno non ha un'ora.** Per confrontare una frana con la pioggia serve un istante. La maggior parte delle date dice solo il giorno. Ogni programma sceglieva per conto suo: chi mezzogiorno, chi la mezzanotte. Ora c'è una regola sola, uguale in tutte le librerie del progetto: una frana senza ora vale alla **fine del suo giorno, ora di Roma**. La frana del 3 ottobre 2020 diventa le 22:00 UTC di quel giorno.

È l'ultimo momento in cui può essere successa. Il limite è scritto: se la frana è scesa alle tre del mattino, la pioggia del pomeriggio entra nel conto anche se è caduta dopo.

**Che cosa ha fatto scendere una frana.** Per molte frane datate l'inventario segna anche la causa, e quale delle cause l'ha innescata. Dalla versione 0.16 la libreria la legge: pioggia, terremoto, lavori, altro, o sconosciuta. Il 28 novembre il 43% delle frane datate al giorno indicava una causa scatenante, e in quattro casi su cinque era la pioggia. Gli eventi dell'altro archivio non ne hanno nessuna. La lettura è fatta con una tabella di codici, non con un modello. Due trappole sono scritte accanto: lo stesso campo vale a volte vero e falso, a volte il testo «true» e «false», e un codice, il 65, non è nell'elenco dei codici.

Conta per chi verifica una soglia di pioggia. Una frana scesa per un terremoto o per uno scavo non dice niente sulla pioggia, e ora si può togliere dal conto.

**Un numero vero detto della cosa sbagliata.** Nella prima puntata scrivevo che il controllo sui testi di un assistente AI verifica che un numero esista nei dati, non che sia detto della cosa giusta. «Bari ha 4.038 residenti» passava, perché 4.038 esiste: sono le persone in pericolo alluvione. Ora c'è un secondo controllo che legge di che cosa si parla. Su 18 risposte etichettate a mano, il primo controllo trovava 0 scambi su 6. Con il secondo, 5 su 6, e nessun falso allarme sulle 8 risposte buone.

## Che cosa ci costruisci

```bash
pip install ispra-idrogeo
```

Le frane datate, senza le gemelle, ognuna con il suo istante:

```python
from datetime import date

from ispra_idrogeo import IdroGEO
from ispra_idrogeo.dated import dated_landslides, instant_utc

async with IdroGEO() as idrogeo:
    frane = await dated_landslides(
        idrogeo,
        since=date(2018, 1, 1),
        max_interval_days=1,  # solo date note al giorno
        drop_twins=True,      # una frana in due archivi conta una volta
    )

for frana in frane[:3]:
    print(frana.start, instant_utc(frana))  # il giorno, e l'istante in UTC
```

Quattro cose sono cambiate per chi costruisce.

**Record semplici.** Ogni frana datata esce anche come un record di soli tipi di base, con sedici chiavi fisse, e come evento di uno schema comune alle altre librerie del progetto. Un programma può unire le frane dell'ISPRA alla pioggia del radar senza conoscere le classi di nessuna delle due. Un test controlla che la libreria non importi le altre: ognuna sta in piedi da sola.

**Tutto in un comando.** `idrogeo init` scarica i dati nazionali che servono per lavorare senza rete, e richiede solo i file che l'ISPRA ha cambiato.

**Una mappa più leggibile per i Comuni.** La mappa per il sito di un Comune ora occupa tutta la finestra. Accanto restano le due classi di predisposizione, e il resto sta in quattro schede: persone e beni esposti, frane, dati, assistenti AI. L'ultima spiega come fare le stesse domande a un assistente. La pagina, da parte sua, non usa nessun modello: mostra solo i dati. E quando l'ISPRA è lenta non si blocca più: legge l'Italia una volta l'ora, e dopo venti secondi dice «non ancora disponibile» invece di far aspettare. Il 28 novembre una richiesta aveva aspettato più di 280 secondi.

**Niente più server per gli assistenti.** La prima puntata raccontava un server MCP dentro la libreria: diciannove strumenti che un assistente come Claude poteva chiamare. Dalla versione 0.17 non c'è più. La libreria si occupa solo dei dati, e quelle diciannove letture sono funzioni Python, in `ispra_idrogeo.facts`, ciascuna con la fonte e l'ora della lettura. Accanto ci sono le regole da dare al modello, `ANSWER_RULES`, e il controllo dei numeri di un testo, `check_answer`. Il server per gli assistenti sarà uno solo per tutte le librerie del progetto, nel modulo AI di Limen, e chiamerà queste funzioni: è in preparazione. Un costo c'è: la prova delle domande vere, quella dei 23 centesimi, girava sul vecchio server, ed è stata tolta con lui. Andrà rifatta sul server nuovo.

```python
from ispra_idrogeo import IdroGEO
from ispra_idrogeo.facts import ANSWER_RULES, landslides_near

async with IdroGEO() as idrogeo:
    vicine = await landslides_near(idrogeo, 40.74, 13.90, radius_m=1000)  # Casamicciola
```

## I limiti, detti chiaramente

**Le gemelle sono una regola, non un fatto.** Nessun dato pubblico dice se un evento e una frana dell'inventario sono la stessa frana. L'elenco delle cose non misurate lo dice ancora.

**L'inventario scarso è un indizio.** Il rapporto confronta due lavori fatti da enti diversi. Dove è basso può esserci poco rilievo, una mappa di pericolo larga, o tutte e due. Non misura quanto l'inventario è completo.

**La fine del giorno è una scelta.** Vale per tutte le frane senza ora, ed è dichiarata in ogni record. Non è l'ora della frana.

**Le misure sulla pioggia vanno rifatte.** Limen, il progetto che unisce pioggia, soglie e pericolo, usa già le frane senza gemelle. La sua misura pubblicata della soglia sul radar è però del 23 novembre, con le 113 frane doppie dentro. Va rilanciata.

**La prova dell'assistente non c'è più.** Fino al server nuovo, nessuna misura dice quanto bene un assistente risponde con queste funzioni.

**Non è un sistema di allerta.** Come prima: nessuna pioggia, nessuna allerta. Vale il bollettino di criticità della Protezione Civile e della Regione.

## Perché ne vale la pena

Un inventario pubblico vale di più quando si sa quanto fidarsi, posto per posto. In questo mese non ho aggiunto dati: ho aggiunto quattro frasi che i dati permettevano di scrivere. Queste due frane sono probabilmente la stessa. Qui le frane censite sono poche per il pericolo mappato. Questa frana ha solo il giorno, e l'ora è una convenzione. Questa frana l'ha fatta scendere la pioggia, secondo chi l'ha rilevata.

Sono frasi piccole. Ma chi studia una soglia di pioggia in Sardegna, o prepara il piano di protezione civile a Cagliari, ora le trova scritte accanto al numero.

---

**Per approfondire:** il [sito di ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/), il [codice su GitHub](https://github.com/agent-engineering-studio/ispra-idrogeo), il [registro delle modifiche](https://agentengineering.it/ispra-idrogeo/changelog/) e la [prima puntata](/blog/frane-pericolo-idrogeologico-ispra-idrogeo/).

**Partecipa:** conosci un Comune dove la nota sull'inventario scarso sbaglia? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati © ISPRA — IdroGEO: inventario IFFI ed eventi CC BY-SA 4.0, mappa di pericolo frana 2024 e indicatori di rischio CC BY 4.0. Conteggi del 28 novembre 2026, libreria 0.17. Questo articolo e la libreria non sono affiliati all'ISPRA.*
