---
title: "Una frana ha una data, non una misura: il formato che mette insieme i dati aperti"
description: "Aggiornamento della quarta puntata della rubrica Open Data. Che cosa è cambiato in egms-client: un file più piccolo per chi costruisce un modello, e la versione 2 del formato con cui le librerie della rubrica si scambiano i dati, frane datate comprese."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "egms-client", "copernicus", "egms", "frane", "json-schema", "python"]
series: "opendata"
project:
  name: "egms-client"
  repo: "https://github.com/agent-engineering-studio/egms-client"
  docs: "https://agentengineering.it/egms-client/"
draft: true
---

Nell'inventario delle frane dell'ISPRA c'è una frana in Valle d'Aosta datata «2010». Non un giorno: un anno intero, 365 giorni. Ce n'è un'altra, in Liguria, datata 6 novembre 2014 alle 08:41, con il punto noto entro 100 metri. Sono due frane vere, lette il 28 novembre 2026.

Nella quarta puntata avevo scritto un formato comune per i dati aperti: una misura, con la sua fonte, la sua data, il suo luogo e quanto fidarsi. Quel formato non sapeva scrivere nessuna delle due frane. Una frana non è una misura. È un fatto accaduto, con una data che può essere larga un'ora o un anno.

Questa puntata racconta la versione 2 di quel formato, e un'altra cosa cambiata in egms-client da allora.

## Il dato in breve

Il dato della libreria è sempre l'**European Ground Motion Service**, EGMS: la velocità del suolo d'Europa misurata dai satelliti Copernicus. Su questo non è cambiato niente. L'ultima release va dal 9 dicembre 2020 al 19 novembre 2025, i dati sono liberi con la citazione della fonte, e per scaricarli serve una chiave gratuita.

Sono cambiate due cose intorno al dato.

La prima è un file. Per ogni riquadro di 100 chilometri l'archivio dà un file di testo da circa 250 megabyte. Ha **316 colonne**: 302 sono date, una per ogni passaggio del satellite, e 14 descrivono il punto. Dalla versione 0.10 la libreria può tenere solo le 14, e buttare il resto.

La seconda è un formato. In egms-client vive il **record**: un modo unico di scrivere un dato aperto, qualunque sia la fonte. Ogni libreria della rubrica scrive record, e nessuna importa il codice di un'altra. La versione 0.11 aggiunge la versione 2 del formato.

## Che cosa misura davvero

Un **record** è un piccolo documento in JSON, il formato di testo più usato per scambiare dati tra programmi. Dice un numero e, accanto, cinque cose: la fonte, la licenza, il tempo, il luogo e quanto fidarsi. Le regole le fissa un file, lo **schema**, e un programma controlla che ogni record le rispetti.

La versione 1 conosceva tre tipi di record: una misura, una risposta già calcolata, una mappa. Bastava per la velocità del suolo, per la pioggia, per una soglia.

Poi è arrivata una decisione. Le librerie della rubrica si scambieranno anche le **frane datate** dell'ISPRA, come record. L'inventario ne ha 721.457; di queste, 28.076 hanno una data. A parte ci sono 1.744 eventi recenti, quasi tutti dal 2018. Servono a una cosa precisa: controllare una soglia di pioggia. Per sapere quanta pioggia è caduta prima di una frana bisogna sapere quando è franato.

La versione 2 aggiunge quello che mancava, in cinque punti.

Un quarto tipo di record, l'**evento**: un fatto accaduto, come una frana o un episodio di pioggia.

**Quanto è larga la data.** Può essere nota all'ora, al giorno, o solo come intervallo, e il record dice di quanti giorni.

**L'ora come la scrive la fonte.** «08:41», senza fuso orario, perché la fonte non lo dice.

**Quanto è largo il luogo**, in metri. Zero vuol dire esatto. Vuoto vuol dire che la fonte non lo dichiara. E il luogo stesso può mancare.

**Valori che non sono numeri.** Un sì o un no, come «è l'evento principale di una serie». Oppure un codice, come il tipo di movimento o il codice ISTAT del Comune, con il nome dell'elenco da cui viene.

![Una frana dell'inventario IFFI datata 2010, scritta come record: accanto a ogni campo, che cosa dice](https://raw.githubusercontent.com/agent-engineering-studio/egms-client/main/docs/images/blog/record-v2-it.png)

*La frana della Valle d'Aosta datata «2010», scritta come record. Dati: ISPRA – Regioni e Province Autonome, Inventario dei Fenomeni Franosi in Italia (IFFI), idrogeo.isprambiente.it, CC BY-SA 4.0. Questo articolo e la libreria non sono affiliati alla Commissione europea, all'Agenzia europea dell'ambiente o all'ISPRA.*

Per sapere se la versione 2 basta, l'ho provata su due contratti veri. Il primo è la frana datata di ispra-idrogeo: ha 16 campi, e tutti e 16 trovano posto, su cinque frane reali. Il secondo è il confronto tra un episodio di pioggia e la sua soglia, di rainfall-thresholds: nella versione 1 perdeva i suoi due sì/no, nella 2 no.

La versione 1 non è stata toccata. Un record dice quale versione segue, e un record della versione 1 si controlla con le regole della 1. La versione 2 aggiunge soltanto: ogni esempio della 1 è valido anche come record della 2.

## Dove può ingannare

**Una data larga un anno non è un giorno.** La frana della Valle d'Aosta è datata «2010». Un programma che la confronta con la pioggia ha bisogno di un istante solo. Se prende il 1° gennaio, guarda la pioggia di dicembre 2009. Il record tiene tutte e due le cose: l'intervallo, dal 1° gennaio al 31 dicembre, 365 giorni, e un istante. E dice che l'istante è una convenzione, non una misura.

**«La fine del giorno» va detta con precisione.** La convenzione scelta è la mezzanotte successiva, ora di Roma. Per una frana del 1° gennaio 2010 sono le 23:00 del tempo universale. Per una del 1° luglio sono le 22:00, perché d'estate c'è l'ora legale. Non è «24 ore dopo»: il 31 ottobre 2010 il giorno è durato 25 ore. E non è 23:59:59. La pioggia è oraria, ogni ora finisce al suo orario, e un minuto prima di mezzanotte cade dentro un'ora invece che sul suo bordo.

**Un fuso orario non è un numero fisso.** Tra gli eventi dell'ISPRA c'è una frana del 9 giugno 1545, in Emilia-Romagna. Prima del 1893 l'Italia non aveva un'ora nazionale: Roma teneva la sua ora locale. Per quel giorno la mezzanotte di Roma cade alle 23:10:04 del tempo universale, non alle 23:00. Chi calcola con «un'ora in meno» sbaglia di dieci minuti. È un caso limite, ma dice quale strada è giusta: usare il fuso, non uno scarto fisso.

**Non noto non è «no».** Per le frane dell'inventario la fonte non dice se sono l'evento principale di una serie. Il record scrive vuoto. Scrivere «no» sarebbe inventare. È la stessa regola della puntata precedente, dove un bosco senza misure non è un terreno fermo: qui vale per un sì/no.

**Il punto dell'inventario non dice quanto è preciso.** Gli eventi recenti lo dichiarano: esatto, 100 metri, un chilometro, dieci. Le frane dell'inventario scrivono «esatta» per ogni record, quindi il campo non distingue niente. La libreria dell'ISPRA lo lascia vuoto, e il record pure.

C'è anche un errore mio da correggere. Nella documentazione della versione 0.10 avevo scritto che il file con le 14 colonne pesa «pochi megabyte». Ho contato: in una riga della release 2020-2025 le 14 colonne sono 75 caratteri su 1.494, un ventesimo. Su 250 megabyte fanno circa **13**. È un ventesimo dello spazio, ma non sono pochi megabyte. Ora la documentazione dice 13.

## Che cosa ci costruisci

Il controllo dei record si installa con una riga:

```bash
pip install "egms-client[records]"
```

Per controllare un file, da terminale:

```bash
egms records frana.json
```

E da Python, per sapere che cosa non va in un record:

```python
from egms_client.records import problems

frana = {
    "schema": "opendata-record/v2",
    "kind": "event",            # un fatto accaduto
    "event": "landslide",
    "source": {"name": "IdroGEO, IFFI", "licence": "CC BY-SA 4.0"},
    "made_by": {"name": "il mio script"},
    "time": {
        "first": "2010-01-01", "last": "2010-12-31", "exact": True,
        "precision": "interval", "days": 300,   # sbagliato: sono 365
    },
    "where": None,              # la fonte non dà un luogo
    "reliability": None,        # nessuno dice quanto fidarsi
}
print(problems(frana))  # ['time/days: 300, but first to last are 365 days']
```

Il controllo trova quello che uno schema da solo non sa dire: un intervallo di un giorno solo, i giorni che non tornano con le date, una precisione dichiarata per un luogo che manca. E rifiuta, come prima, ogni campo che si chiami allerta o rischio.

Sopra questo ci sono tre usi.

**Scambiare dati tra librerie senza legarle.** Chi scrive una libreria copia il file dello schema nei suoi test e controlla quello che produce. Non importa egms-client. È così che ispra-idrogeo e rainfall-thresholds scriveranno i loro record.

**Un modello che legge meno.** Per le statistiche per chilometro quadrato servono la posizione, l'accelerazione e la stagionalità di ogni cella, non la serie intera. Con `keep=("tiff", "attributes")` la libreria tiene accanto alla mappa solo le 14 colonne, e non lascia sul disco il file da 250 megabyte. Limen faceva la stessa cosa per conto suo, con una copia delle regole della libreria. Un test verifica che le due strade diano le stesse griglie, cella per cella.

**Scrivere un fatto, non solo una misura.** Un Comune può scrivere come record anche un cedimento segnalato o un sopralluogo, e controllarlo con lo stesso comando. La pagina di egms-client però non lo mostra ancora: lo dico tra i limiti.

## I limiti, detti chiaramente

**La pagina mostra ancora solo la versione 1.** Un record della versione 2 è valido, ma la pagina lo mette da parte e lo scrive tra le fonti. Un record senza luogo non ha un posto su una mappa, e disegnare un evento è un lavoro ancora da fare.

**Lo schema non garantisce la convenzione.** Il record porta la frase «fine del giorno, Europe/Rome». Nessun controllo può verificare che due librerie abbiano calcolato lo stesso istante per lo stesso giorno. Lo garantiscono i test di ogni libreria, non il formato.

**I record delle altre librerie non esistono ancora.** Ho verificato che i loro dati entrano nel formato, su cinque frane vere e su un episodio di pioggia calcolato dalla libreria. Le funzioni che li scrivono, nelle due librerie, sono il passo successivo.

**Un codice dice il suo elenco a parole.** «Codice ISTAT della Regione» è un testo, non un collegamento a un elenco ufficiale. Un programma non può verificare che il codice esista.

**Niente di questo migliora, da solo, la previsione delle frane.** Nella puntata precedente scrivevo che la velocità del suolo distingue le celle con frane dalle altre come il caso. Quel numero non l'ho rimisurato, e non c'è motivo di pensare che sia cambiato. Un formato comune serve a rifare la prova con le date giuste, non a vincerla.

E resta la regola di sempre: un record non è un'allerta. Dice che cosa è stato misurato o che cosa è accaduto. La parola ufficiale sul rischio è della Protezione Civile e delle Regioni.

## Perché ne vale la pena

Quattro librerie leggono quattro dati pubblici: la pioggia, le soglie, le frane, il suolo. Ognuna è fatta per stare da sola. Per metterle insieme ci sono due strade. Una è farle dipendere l'una dall'altra, e allora cambiarne una rompe le altre. L'altra è accordarsi su come si scrive un dato.

La seconda strada costa una cosa noiosa: decidere che cosa vuol dire «fine del giorno», e scriverlo. Ma chi viene dopo, un Comune, un'ARPA, un ricercatore, trova un file di regole e degli esempi veri, e può scrivere i suoi dati nello stesso modo senza chiedere il permesso a nessuno.

---

**Per approfondire:** il [sito di egms-client](https://agentengineering.it/egms-client/), il [progetto del formato](https://agentengineering.it/egms-client/design/open-data-schema/), lo [schema della versione 2](https://agentengineering.it/egms-client/schema/opendata-record-v2.json), gli [esempi veri](https://github.com/agent-engineering-studio/egms-client/tree/main/examples/records-v2) e la [puntata precedente](/blog/suolo-che-si-muove-copernicus-egms-client).

**Partecipa:** hai un dato che in questo formato non entra? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions): la versione 2 è nata da due dati che nella 1 non entravano.

*Dati sul movimento del suolo: EGMS, Copernicus Land Monitoring Service, © Unione europea. Frane: ISPRA – Regioni e Province Autonome, Inventario dei Fenomeni Franosi in Italia (IFFI), idrogeo.isprambiente.it, CC BY-SA 4.0.*
