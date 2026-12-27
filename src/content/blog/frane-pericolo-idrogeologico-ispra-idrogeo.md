---
title: "Dove sono le frane d'Italia, e quanto fidarsi della mappa: i dati ISPRA IdroGEO"
shortTitle: "Dove sono le frane d'Italia, e quanto fidarsi della mappa"
description: "Seconda puntata della rubrica Open Data. Che cosa dicono l'inventario delle frane e le mappe di pericolo dell'ISPRA, dove possono ingannare e che cosa ci si costruisce con la libreria aperta ispra-idrogeo, compresa una mappa per il sito del Comune. Aggiornata il 30 novembre con le novità di ispra-idrogeo e dpc-radar e la pioggia caduta prima di ogni frana."
pubDate: 2026-11-23
author: "Giuseppe Zileni"
tags: ["open-data", "ispra-idrogeo", "ispra", "frane", "dissesto-idrogeologico", "python"]
series: "opendata"
project:
  - name: "ispra-idrogeo"
    repo: "https://github.com/agent-engineering-studio/ispra-idrogeo"
    docs: "https://agentengineering.it/ispra-idrogeo/"
  - name: "dpc-radar"
    repo: "https://github.com/agent-engineering-studio/dpc-radar"
    docs: "https://agentengineering.it/dpc-radar/"
draft: false
datasets:
  - name: "IdroGEO: inventario delle frane IFFI ed eventi"
    publisher: "ISPRA"
    url: "https://idrogeo.isprambiente.it/app/page/open-data"
    license: "CC BY-SA 4.0"
---

*Aggiornata il 30 novembre 2026: in fondo trovi [la pioggia caduta prima di ogni frana](#aggiornamento-del-30-novembre-la-pioggia-prima-della-frana), con le novità di ispra-idrogeo e dpc-radar.*

Il 26 novembre 2022 una colata di fango scese dal monte Epomeo su Casamicciola Terme, a Ischia, e uccise dodici persone. In quel Comune l'inventario nazionale delle frane ne contava già 213. La mappa sapeva **dove**. Non poteva sapere **quando**.

È questa la differenza da tenere a mente. Nella [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar/) il radar della Protezione Civile ci diceva quanto piove, ogni cinque minuti. I dati dell'ISPRA raccontano l'altra metà: dove il suolo è già fragile. Sono pubblici, gratuiti, e sono il ritratto più completo del dissesto italiano. Basta sapere che cosa dicono, e che cosa no.

## Il dato in breve

L'[ISPRA](https://www.isprambiente.gov.it/), l'istituto nazionale per l'ambiente, pubblica sulla piattaforma **[IdroGEO](https://idrogeo.isprambiente.it/)** tre cose diverse.

La prima è l'**[Inventario dei Fenomeni Franosi in Italia](https://www.progettoiffi.isprambiente.it/)**, IFFI: tutte le frane che l'ISPRA e le Regioni hanno trovato e cartografato in decenni di rilievi. Oggi sono **721.457**. Ogni frana ha un punto, spesso un contorno, il tipo di movimento e il Comune.

La seconda sono le **mappe di pericolo**, cioè dove il terreno può franare o i fiumi possono esondare. Le disegnano le Autorità di bacino nei Piani di Assetto Idrogeologico, i PAI, in classi da P1 (moderato) a P4 (molto elevato). L'ISPRA le unisce in mappe nazionali chiamate mosaicature. Secondo [l'ultima, del 2024](https://www.isprambiente.gov.it/it/pubblicazioni/rapporti/dissesto-idrogeologico-in-italia-pericolosita-e-indicatori-di-rischio-edizione-2024), il **9,5% dell'Italia** è in pericolo frana elevato o molto elevato.

La terza sono gli **[indicatori di rischio](https://www.isprambiente.gov.it/it/attivita/suolo-e-territorio/dissesto-idrogeologico/indicatori-di-rischio)**: incrociando le mappe con il censimento, l'ISPRA conta le persone, gli edifici e i beni culturali in ogni classe di pericolo, Comune per Comune. In pericolo frana elevato o molto elevato vivono **1,28 milioni** di persone. In aree che possono allagarsi una volta ogni 100-200 anni, **6,8 milioni**.

Non serve un account né una chiave. Le licenze vanno lette bene, perché non sono tutte uguali: l'inventario delle frane è **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it)**, con una citazione diversa per ogni Regione, e chi pubblica dati derivati li deve condividere con la stessa licenza. La mappa di pericolo 2024 e gli indicatori sono **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it)**, più liberi.

![L'inventario IFFI regione per regione: una casella per Regione, colorata per frane ogni 100 km²](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/map.svg)

*Le frane censite in ogni Regione. Dati: ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

## Che cosa misura davvero

L'inventario è una **memoria**: ogni punto è una frana che qualcuno ha visto e disegnato. Non è una previsione. Dove ci sono molti punti, la montagna si è già mossa molte volte.

Le mappe PAI sono una **valutazione**: un tecnico ha guardato pendenze, rocce, frane passate, e ha scritto «qui il pericolo è elevato». Sono il riferimento ufficiale per l'urbanistica, ma l'ISPRA stessa ricorda che le mosaicature nazionali sono un lavoro tecnico-scientifico: le mappe con valore legale sono quelle delle Autorità di bacino.

E poi c'è la cosa che a me interessava di più: **le date**. Per verificare se una certa pioggia fa franare un versante, servono frane di cui si sa il giorno. Qui il dato si fa sottile. Delle 721.457 frane dell'inventario, solo **28.076 hanno una data**, il 3,9%. Quelle datate al giorno sono **10.822**. Le altre hanno al massimo un intervallo: un mese, un anno, a volte solo «1979».

Accanto all'inventario c'è un archivio più piccolo di **eventi**, frane registrate con la data: dal 2018 sono 1.710. Ma 1.466 di queste date hanno solo il giorno, senza l'ora.

## Dove può ingannare

Usare questi dati in un programma ha insegnato quattro lezioni.

**Le date sono quasi tutte nel Nord-Est.** Trentino-Alto Adige, Friuli-Venezia Giulia e Veneto datano al giorno tra un quinto e un quarto delle loro frane. Sedici Regioni ne datano meno dell'1%, sette meno di una su mille. Chi verifica una soglia di pioggia sulle frane datate dell'inventario sta, senza saperlo, studiando soprattutto le Alpi orientali. E **6.814 Comuni su 7.899** non hanno nessuna frana datata al giorno dal 2018.

![Le frane IFFI datate al giorno, regione per regione: il Nord-Est intorno al 20%, sedici Regioni sotto l'1%](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/dates.svg)

*Quante frane hanno una data al giorno, per Regione. Dati: ISPRA IdroGEO, IFFI, CC BY-SA 4.0.*

**Poche frane non vuol dire poco pericolo.** La Lombardia censisce quasi sei frane per chilometro quadrato, la Puglia quattro ogni cento. Una parte è geologia. Un'altra parte è quanto si è cercato: un inventario conta le frane che qualcuno ha rilevato. Nessun dato pubblico permette di separare le due cose, e una mappa con pochi punti non è una prova di sicurezza.

**Un campo può dire «esatta» e non voler dire niente.** Ogni frana ha un campo sull'accuratezza della posizione. Vale «esatta» per tutte le 721.457. Un dato che non cambia mai non informa: la precisione reale dei punti, semplicemente, non è dichiarata. Gli eventi invece la dichiarano davvero, da «esatta» a 10 chilometri.

**Anche la fonte cambia sotto i piedi.** Il 9 novembre 2026 la ricerca delle frane di IdroGEO ha cominciato a rispondere con un errore a chi non indicava i campi da leggere: una tabella interna era stata tolta. Nessun avviso. Un programma che usa un servizio pubblico deve controllarlo ogni giorno, non fidarsi che resti uguale.

E un caso che fa capire i tempi: il 10 ottobre 2026 un nubifragio ha colpito Melito di Porto Salvo, in Calabria. Il 22 novembre IdroGEO non aveva ancora nessun evento franoso registrato per quella tempesta. I dati ufficiali arrivano, ma arrivano dopo.

## Che cosa ci costruisci

Tutto quello che ho raccontato finora si può leggere su IdroGEO, con il browser. Il problema arriva quando servono risposte precise, o tante: il pericolo di cento indirizzi, i numeri di tutti i Comuni di una provincia, le frane con una data per uno studio. A mano vuol dire cliccare sulla mappa un punto alla volta, scaricare file da un gigabyte e decifrare colonne piene di codici.

**[ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/)** fa questo lavoro al posto tuo. È un programma gratuito e aperto, scritto in Python con licenza Apache-2.0: gli fai una domanda, lui chiede i dati all'ISPRA e ti dà la risposta già pronta, con la fonte accanto. Si installa con una riga:

```bash
pip install ispra-idrogeo
```

Poi si usa con il comando `idrogeo`, oppure dentro un proprio programma. Ecco le domande a cui risponde, con le risposte vere su Sarno, il paese della colata del 1998.

**Questo posto è in una zona di pericolo?** Si danno le coordinate di un punto, per esempio una casa o un cantiere:

```bash
idrogeo hazard 40.829 14.617
```

La risposta, in parole: pericolo frana **P4**, la classe più alta. Il punto non è in un'area a pericolo alluvione. Comune di Sarno, pendenza 12,3 gradi. Ci vuole circa un secondo, senza scaricare la mappa nazionale.

**Ci sono frane qui vicino?**

```bash
idrogeo near 40.838 14.630
```

La più vicina è a 398 metri: una colata rapida, lo stesso tipo di frana del 1998, censita nel Comune confinante di Quindici. Il programma restituisce tutte le frane entro il raggio scelto, dalla più vicina, con la distanza misurata dal loro contorno vero.

**Che cosa dicono i dati ufficiali del mio Comune?**

```bash
idrogeo report Sarno
```

Esce una pagina in italiano, pronta da leggere o da mettere sul sito: a Sarno il 43,4% del territorio è in pericolo frana elevato o molto elevato, ci vivono 1.109 persone su 30.652 e ci sono 348 edifici. In pericolo alluvione vivono altre 872 persone. Ogni numero viene controllato sui dati prima di essere scritto, e la pagina elenca le fonti con le loro licenze.

**Quanto mi posso fidare di questi numeri, qui?**

```bash
idrogeo reliability comuni 65135
```

È la domanda che il sito non fa. A Sarno 14 frane su 53 hanno una data precisa al giorno. Dal 2018 l'inventario non ne ha datata nessuna. E il programma elenca anche quello che nessuno ha misurato, per esempio quanto sono precise le posizioni delle frane.

**Che cosa è cambiato dall'ultima volta?** `idrogeo digest` dice quali file, quali frane e quali eventi l'ISPRA ha aggiornato. Chi tiene una copia dei dati, in un ufficio tecnico o in un sistema GIS, scarica solo quello che è cambiato: l'inventario si rigenera ogni giorno, le mappe di pericolo ogni qualche anno.

**Quali frane hanno una data, e quanto è precisa?** È la domanda di chi studia il legame fra pioggia e frane. Il programma raccoglie le frane datate dall'inventario e dagli eventi, e per ognuna dice se si conosce l'ora, il giorno o solo un intervallo, così uno studio può tenere solo quelle di cui si fida.

Chi lo usa, in pratica: il tecnico comunale che prepara il piano di protezione civile e vuole i numeri del suo territorio senza cercarli a mano; il ricercatore che deve sapere su quali frane contare; il giornalista che vuole controllare un dato in un minuto; lo sviluppatore che vuole mettere il pericolo di un indirizzo dentro un'applicazione.

E poi ci sono due usi che vanno oltre lo script.

**Una mappa per il sito del Comune.** Il progetto include una pagina pronta, in italiano, costruita con il kit grafico della Pubblica Amministrazione. Si apre su un Comune e mostra le aree a pericolo frana della mappa 2024, il pericolo alluvione, le frane censite e quelle datate. Accanto, le persone e i beni esposti, e una **classe di predisposizione**: la quota del territorio che le mappe ufficiali mettono in pericolo, in cinque gradini fissi. Sarno, per esempio, ha il 43% del territorio in pericolo frana elevato o molto elevato: predisposizione «molto alta». E soprattutto la pagina dice **quanto fidarsi** di quei dati in quel Comune, e quali dati mancano.

![La Mappa dei dati aperta su Sarno: aree a pericolo frana, pericolo alluvione, frane censite e datate, con la scheda di una frana del 5 maggio 1998](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/mappa-sarno.jpg)

*La mappa aperta su Sarno, con la scheda di una frana del 5 maggio 1998, il giorno della colata. Dati: ISPRA IdroGEO.*

![I 7.899 Comuni per classe di predisposizione a frana e ad alluvione](https://raw.githubusercontent.com/agent-engineering-studio/ispra-idrogeo/main/docs/images/classes.svg)

*Come si distribuiscono i Comuni italiani nelle cinque classi. Dati: ISPRA IdroGEO, indicatori di rischio, CC BY 4.0.*

**Un assistente AI che non inventa i numeri.** La libreria dà a un assistente come Claude diciannove funzioni per leggere i dati, dal pericolo in un punto alla classifica dei Comuni, fino a quanto fidarsi dei dati in un posto. La regola è una sola: i numeri vengono dai dati, le parole dal modello. Ogni risposta porta con sé la fonte, la licenza e l'ora in cui il dato è stato letto, e un controllo confronta ogni numero di un testo con i dati da cui è stato scritto: un numero che nessuna funzione ha restituito viene segnalato.

L'ho messo alla prova con domande vere, la cui risposta giusta si ricalcola dai dati a ogni giro: quante persone vivono in pericolo alluvione a Bari, quante frane ha Trivento, che cosa dice la mappa su Venezia. In un primo giro di cinque domande l'assistente ha risposto bene a tutte e cinque e ha citato l'ISPRA ogni volta, per una spesa di 23 centesimi di dollaro. Ma non ha mai usato il controllo dei numeri, anche se le istruzioni glielo chiedevano: con una risposta di un solo numero, va dritto alla risposta. È il prossimo punto da migliorare.

C'è anche un limite da dire: il controllo verifica che un numero esista nei dati, non che sia detto della cosa giusta. Il resto lo fa chi rilegge.

## I limiti, detti chiaramente

**Non è un sistema di allerta.** La libreria non legge la pioggia: quella la misura [dpc-radar](https://agentengineering.it/dpc-radar/), dalla prima puntata. L'allerta ufficiale è il [bollettino di criticità](https://mappe.protezionecivile.gov.it/it/mappe-rischi/bollettino-di-criticita/) del Dipartimento della Protezione Civile e della Regione. La classe di predisposizione dice quanta parte del territorio è in pericolo, non se una frana sta per arrivare.

**Una mappa di pericolo non è una perizia.** Non dice se una casa è sicura: per un edificio servono studi specifici e le carte ufficiali dell'Autorità di bacino.

**L'inventario è incompleto in modo diseguale.** Dove ci sono poche frane censite può esserci poco pericolo, o poco rilievo. Il dato non distingue.

**Le date sono poche.** Per questo, chi vuole unire le frane alla pioggia deve dichiarare quante ne ha usate e dove. In Agent Engineering Studio lo fa [Limen](https://agentengineering.it/limen/), il progetto che mette insieme pioggia, soglie e pericolo: ispra-idrogeo gli dà le frane e la misura di quanto fidarsi, non prende decisioni al suo posto.

## Perché ne vale la pena

Le frane d'Italia le hanno cercate e disegnate per decenni geologi delle Regioni, dell'ISPRA, delle Università. Quel lavoro è pubblico. Più persone sanno leggerlo, e soprattutto leggerne i limiti, più vale: un tecnico comunale che prepara il piano di protezione civile, un ricercatore che sa su quali frane può contare, un giornalista che racconta una colata con i numeri giusti, un cittadino che guarda la mappa del suo paese e capisce che cosa dice e che cosa no.

Il codice è aperto, i dati sono aperti, i limiti sono scritti. Il resto lo costruisce chi li usa.

## Aggiornamento del 30 novembre: la pioggia prima della frana

Il 22 ottobre 2019 una frana scese su un versante dell'Appennino in provincia di Genova. L'inventario nazionale la registra con il giorno e con una causa: la pioggia. Nelle 72 ore prima, in quel punto, il [radar della Protezione Civile](https://radar.protezionecivile.gov.it/) aveva misurato **502 millimetri**, con un'ora da 51.

Quei due numeri vengono da due librerie diverse. La data e la causa da [ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/), che legge l'inventario delle frane dell'ISPRA. La pioggia da [dpc-radar](/blog/pioggia-radar-protezione-civile-dpc-radar/), che legge i radar del Dipartimento della Protezione Civile. Erano le prime due puntate di questa rubrica: una diceva **quando** piove, l'altra **dove** il suolo è fragile.

In due settimane tutte e due sono cambiate molto. dpc-radar è passata dalla versione 0.3 alla 0.7, ispra-idrogeo dalla 0.10 alla 0.17. Le novità vanno nella stessa direzione: rendere possibile proprio quel confronto, la pioggia caduta prima di una frana. Questo aggiornamento le racconta insieme, e finisce con il codice che lo fa.

### In breve

- **Le mappe radar non spariscono dopo cinque mesi.** Un archivio le conserva dal 2010, e dpc-radar lo legge. Lo storico 2010-2025 si scarica in ore, non più in giorni.
- **Una frana non si conta due volte.** ispra-idrogeo riconosce le frane presenti sia nell'inventario sia nell'archivio degli eventi.
- **Una frana con il giorno ha un'ora, per convenzione.** Una regola sola, uguale in tutte le librerie del progetto.
- **Si sa che cosa ha fatto scendere una frana**, quando l'inventario lo scrive: pioggia, terremoto, lavori.
- **I numeri dei testi vengono controllati meglio**, in tutte e due: un numero vero detto della cosa sbagliata non passa più.
- **Le librerie fanno solo i dati.** Il server per gli assistenti AI è uscito da tutte e due.

### Il dato in breve

Le fonti sono le stesse delle prime puntate, con un'aggiunta importante.

**Per la pioggia, gli archivi sono diventati tre.** Il primo è quello del «Merging», la pioggia corretta con i pluviometri: il Dipartimento la cancella dopo circa cinque mesi, e l'unico modo di averla nel tempo è salvarla ogni notte. Il secondo è lo **[storico IT-DPC-SRI](https://doi.org/10.5281/zenodo.18637608)**, quindici anni di mosaico radar dal 2010 al 2025, pubblicato dalla [Fondazione Bruno Kessler](https://www.fbk.eu/) di Trento. Il terzo è nuovo: l'**[ARCO Data Hub](https://arcodatahub.com/)**, gestito dalla stessa Fondazione dentro il progetto europeo [IT4LIA AI Factory](https://it4lia-aifactory.eu/), che conserva le mappe nazionali del radar dal 2010 a pochi minuti fa.

La nuova fonte l'ha segnalata un lettore. Nella prima puntata avevo scritto che le mappe sparivano dopo cinque mesi. Mi ha scritto che qualcuno le conserva tutte. Il 28 novembre ho chiesto all'ARCO Data Hub la mappa delle 3 del mattino del 10 ottobre, la notte di Melito di Porto Salvo, e l'ho confrontata con quella che avevo salvato io dalle API del Dipartimento. Sono uguali, quadretto per quadretto.

Una differenza conta più delle altre: le API del Dipartimento sono aperte a chiunque, **l'ARCO Data Hub chiede un account gratuito** e l'iscrizione a ogni raccolta di dati. Chiede anche di avvisare prima di scaricare molto. La licenza è la stessa, CC BY-SA 4.0.

**Per le frane, gli archivi sono due.** L'ISPRA pubblica sulla piattaforma [IdroGEO](https://idrogeo.isprambiente.it/app/page/open-data) l'Inventario dei Fenomeni Franosi in Italia (IFFI), con 721.457 frane, e un archivio più piccolo di eventi franosi. Inventario ed eventi sono CC BY-SA 4.0, la mappa di pericolo 2024 e gli indicatori di rischio CC BY 4.0. Nessun account.

### Che cosa misura davvero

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

### Dove può ingannare

**«Nessuna eco» non è «nessun dato».** La [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar/) diceva che un vuoto non è uno zero. Nelle mappe dell'[ARCO Data Hub](https://arcodatahub.com/) i vuoti sono due: il radar non guardava quel punto, oppure guardava e non c'era niente. Nella mappa delle 13:50 del 28 novembre il 49,8% dei quadretti era fuori dalla vista del radar, il 48,9% era visto e vuoto, solo l'1,3% aveva un'eco. La libreria tiene distinti i tre casi. Prima del 30 aprile 2026 però l'archivio scriveva «nessuna eco» come zero dBZ, che è anche un'eco debole vera: in quelle mappe i due casi non si separano più.

**Lo storico radar non è una serie sola.** Fino al 2017 il mosaico leggeva circa due terzi della pioggia che legge dal 2018. Una tendenza che attraversa quell'anno confronta due strumenti diversi. Una mappa su mille circa è guasta, 752 su 1.039.785, e la libreria la legge come «non misurata».

**La pioggia dell'ultima ora non è il «Merging».** L'ARCO Data Hub la chiama «corretta con i pluviometri». Le stesse mappe il Dipartimento le serve con il nome SRT1, che la libreria descrive come «solo radar». Non so ancora quale descrizione sia giusta. So che non è il «Merging»: su dieci episodi del 2026, tre ore di questo prodotto valgono dal 43% al 118% del «Merging» delle stesse ore. Lo storico del «Merging» non esiste da nessuna parte: si ha solo salvandolo.

**Una frana con il giorno non ha un'ora.** Per confrontare una frana con la pioggia serve un istante, ma quasi tutte le date dicono solo il giorno. Ogni programma sceglieva per conto suo, chi mezzogiorno, chi la mezzanotte. Ora c'è una regola sola, uguale in tutte le librerie del progetto: una frana senza ora vale alla **fine del suo giorno, ora di Roma**. La frana del 3 ottobre 2020 diventa le 22:00 UTC di quel giorno. È l'ultimo momento in cui può essere successa. Il prezzo è scritto: se è scesa alle tre del mattino, la pioggia del pomeriggio entra nel conto anche se è caduta dopo.

**Una coppia di frane non è una prova.** Due frane della stessa tempesta sullo stesso versante cadono nello stesso giorno, a meno di un chilometro. La regola le accoppia come se fossero una. Per questo la libreria le chiama «gemelle» e non «doppioni», e lascia a chi la usa la scelta di toglierle.

**Un Comune da solo inganna.** La prima versione del confronto sull'inventario giudicava ogni Comune dal suo rapporto, e segnalava Sarno: 53 frane censite, solo 3,1 per chilometro quadrato in pericolo. Ma Sarno ha il 43% del territorio in pericolo: il rapporto seguiva la forma della mappa, non il rilievo. Ora un Comune si giudica dalla sua provincia. Salerno ha 28,4 frane per chilometro quadrato in pericolo, più dell'Italia: per Sarno nessuna nota. Cagliari è il caso opposto: il Comune ha 39,1, la provincia 2,9. La nota compare.

**Un numero vero, detto della cosa sbagliata.** Tutte e due le librerie controllano i numeri dei testi scritti da un assistente AI. Il controllo verificava che un numero esistesse nei dati, non che fosse detto della cosa giusta. «Bari ha 4.038 residenti» passava, perché 4.038 esiste: sono le persone in pericolo alluvione. Su dieci risposte scritte a mano sulla notte di Melito, con errori noti, il controllo di dpc-radar lasciava passare 8 numeri sbagliati su 17, tutti cifre vere scambiate fra loro.

Ora in tutte e due c'è un secondo controllo, che lega ogni numero al fatto da cui viene. In ispra-idrogeo, su 18 risposte etichettate a mano, gli scambi trovati sono passati da 0 su 6 a 5 su 6, senza falsi allarmi sulle 8 risposte buone. In dpc-radar l'ho provato su un modello: Claude Opus 5.5 ha risposto a cinque domande con 111 numeri, 110 giusti e nessuno inventato.

### Che cosa ci costruisci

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

![Pioggia prima della frana: Genova, 22 ottobre 2019, 502,2 mm in 72 ore con un'ora da 51,0; Nuoro, 11 gennaio 2021, 29,0 mm; Vicenza, 29 febbraio 2024, 101,7 mm; Bolzano, 6 settembre 2025 alle 10:30, 10,6 mm con un'ora non misurata](/images/blog/pioggia-prima-della-frana.jpg)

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

Altre tre cose sono cambiate per chi costruisce.

**Record semplici, schema comune.** Ogni frana datata esce anche come un record di soli tipi di base, e come evento di uno schema comune alle librerie del progetto, `opendata-record/v2`. Un programma può unire le frane alla pioggia senza conoscere le classi di nessuna delle due.

**Tutto in un comando.** `dpc-radar init` e `idrogeo init` scaricano ciò che serve per lavorare senza rete, e richiedono solo i file cambiati. I file finiscono in una cartella condivisa da tutte le librerie del progetto: chi ne usa più di una scarica una volta sola.

**Una mappa più leggibile per i Comuni.** La mappa di ispra-idrogeo per il sito di un Comune ora occupa tutta la finestra, con quattro schede: persone e beni esposti, frane, dati, assistenti AI. E quando l'ISPRA è lenta non si blocca più: dopo venti secondi dice «non ancora disponibile». Il 28 novembre una richiesta aveva aspettato più di 280 secondi.

### I limiti, detti chiaramente

**La pioggia dello storico è solo radar.** Sottostima la pioggia forte e cambia strumento nel 2018. Il «Merging» del passato non esiste.

**L'ARCO Data Hub non è una fonte del Dipartimento.** Lo gestisce una fondazione di ricerca, senza una garanzia di servizio, e chiede un account. Per questo in dpc-radar è un'aggiunta facoltativa: nient'altro ne dipende.

**Le gemelle sono una regola, non un fatto.** Nessun dato pubblico dice se un evento e una frana dell'inventario sono la stessa frana.

**L'inventario scarso è un indizio.** Il rapporto confronta due lavori fatti da enti diversi. Dove è basso può esserci poco rilievo, una mappa di pericolo larga, o tutte e due.

**La fine del giorno è una scelta.** Vale per tutte le frane senza ora, ed è dichiarata in ogni record. Non è l'ora della frana.

**La causa è quella che scrive chi ha rilevato la frana.** «Sconosciuta» vuol dire «non detta», non «non la pioggia». Toglierle da uno studio è una scelta da dichiarare.

**Il controllo dei numeri lega un numero a una frase che conosce.** Una frase scritta con parole diverse riceve solo il controllo di prima.

**Le misure vanno rifatte.** La misura della soglia sul radar pubblicata da Limen è del 23 novembre, con le 113 frane doppie dentro: va rilanciata. E la prova delle domande vere a un assistente girava sui vecchi server, ed è stata tolta con loro: andrà rifatta su [limen-agents](https://agentengineering.it/limen-agents/).

**Non è un sistema di allerta.** Né la pioggia né le frane lo sono. Vale il [bollettino di criticità](https://mappe.protezionecivile.gov.it/it/mappe-rischi/bollettino-di-criticita/) della Protezione Civile e della Regione.

### Perché ne vale la pena

Sedici anni di mappe radar sono la memoria della pioggia di un Paese. Settecentomila frane sono la memoria del suolo. Separate, rispondono una al quando e l'altra al dove. Unite in un punto e in un istante, permettono la domanda che conta: quanta pioggia serve, qui, perché il versante scenda.

In queste due settimane non sono arrivati dati nuovi sulle frane. Sono arrivate frasi che i dati permettevano di scrivere: queste due frane sono probabilmente la stessa, questa ha solo il giorno e l'ora è una convenzione, questa l'ha fatta scendere la pioggia secondo chi l'ha rilevata, qui le frane censite sono poche per il pericolo mappato. Sono frasi piccole, ma ora stanno scritte accanto al numero.

---

**Per approfondire:** il [sito di dpc-radar](https://agentengineering.it/dpc-radar/) e la [pagina dell'archivio ARCO](https://agentengineering.it/dpc-radar/api/arco/), il [sito di ispra-idrogeo](https://agentengineering.it/ispra-idrogeo/) e il suo [registro delle modifiche](https://agentengineering.it/ispra-idrogeo/changelog/), il codice su GitHub di [dpc-radar](https://github.com/agent-engineering-studio/dpc-radar) e di [ispra-idrogeo](https://github.com/agent-engineering-studio/ispra-idrogeo), l'[ARCO Data Hub](https://arcodatahub.com/). La prima puntata: [la pioggia dai radar](/blog/pioggia-radar-protezione-civile-dpc-radar/). La pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/ispra-idrogeo/riuso/).

**Partecipa:** [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati radar © Dipartimento della Protezione Civile; storico IT-DPC-SRI e ARCO Data Hub a cura della Fondazione Bruno Kessler in collaborazione con il Dipartimento, CC BY-SA 4.0. Dati © ISPRA — IdroGEO: inventario IFFI ed eventi CC BY-SA 4.0, mappa di pericolo frana 2024 e indicatori di rischio CC BY 4.0. Conteggi del 28 e del 30 novembre 2026, dpc-radar 0.7 e ispra-idrogeo 0.17. Questo articolo e le librerie non sono affiliati al Dipartimento, alla Fondazione o all'ISPRA.*
