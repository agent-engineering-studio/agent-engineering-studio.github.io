---
title: "Basta questa pioggia per far franare? Le soglie di pioggia, spiegate con le frane vere"
shortTitle: "Basta questa pioggia per far franare?"
description: "Terza puntata della rubrica Open Data. Quanta pioggia serve perché un versante frani? Le frane del passato danno una risposta, la soglia di pioggia. Con il banco di taratura, una pagina aperta e gratuita, un Comune guarda le frane della sua zona, vede quanta pioggia c'era prima e capisce quanto fidarsi della soglia."
pubDate: 2026-12-17
author: "Giuseppe Zileni"
tags: ["open-data", "rainfall-thresholds", "frane", "pioggia", "e-italica", "pubblica-amministrazione"]
series: "opendata"
project:
  name: "rainfall-thresholds"
  repo: "https://github.com/agent-engineering-studio/rainfall-thresholds"
  docs: "https://agentengineering.it/rainfall-thresholds/"
draft: false
datasets:
  - name: "e-ITALICA, catalogo delle frane innescate dalla pioggia"
    publisher: "CNR IRPI"
    url: "https://doi.org/10.5281/zenodo.14204473"
    license: "CC BY 4.0"
  - name: "IdroGEO: inventario delle frane IFFI ed eventi"
    publisher: "ISPRA"
    url: "https://idrogeo.isprambiente.it/app/page/open-data"
    license: "CC BY-SA 4.0"
  - name: "Radar meteorologico nazionale"
    publisher: "Dipartimento della Protezione Civile"
    url: "https://radar.protezionecivile.gov.it/"
    license: "CC BY-SA 4.0"
---

Tra il 9 e il 10 ottobre 2026, a Melito di Porto Salvo, in Calabria, sono caduti 166 millimetri di pioggia in 35 ore. Nella zona di Reggio sono scese frane.

Nella prima puntata di questa rubrica abbiamo visto come si misura la pioggia. Nella seconda, dove sono le frane d'Italia. Resta la domanda che unisce le due: **quanta pioggia basta per far franare un versante?**

Una risposta esatta non c'è. Ma le frane del passato ci dicono con quanta pioggia sono cominciate. Da lì nasce la **soglia di pioggia**: un numero che dice se la pioggia di oggi somiglia a quella che, altre volte, ha fatto franare.

Per vederla all'opera abbiamo costruito il **banco di taratura**: una pagina aperta e gratuita, pensata per un Comune o una Regione.

<video controls muted playsinline preload="metadata" poster="/images/blog/banco-taratura-demo-poster.jpg">
  <source src="/videos/banco-taratura-demo.mp4" type="video/mp4">
</video>

*La demo del banco di taratura: la mappa delle frane, la scheda di una frana a Genova, la scheda della Calabria, la modalità tecnica e la pagina che spiega il metodo.*

## Il dato in breve

Questa puntata si regge su due **dati aperti**: dati pubblici che chiunque può scaricare e riusare, gratis, citando chi li ha prodotti.

**e-ITALICA, dal CNR.** Per sapere quanta pioggia serve, bisogna contare le frane del passato e la pioggia che le ha precedute. In Italia lo hanno fatto i ricercatori dell'Istituto di Ricerca per la Protezione Idrogeologica del CNR (CNR IRPI), con un catalogo che si chiama [**e-ITALICA**](https://doi.org/10.5281/zenodo.14204473). Contiene circa 6.000 frane, dal 1996 al 2021. Per ognuna dice quante ore è durata la pioggia e quanti millimetri ne sono caduti, misurati dal pluviometro più vicino. Il pluviometro è lo strumento a terra che raccoglie la pioggia. Il catalogo è pubblicato su Zenodo, l'archivio aperto dei dati della ricerca, con licenza CC BY 4.0: si scarica senza account.

**IdroGEO, dall'ISPRA.** L'Istituto Superiore per la Protezione e la Ricerca Ambientale pubblica sul portale [IdroGEO](https://idrogeo.isprambiente.it/app/page/open-data) l'inventario delle frane italiane, IFFI, e l'archivio degli eventi di frana, con licenza CC BY-SA 4.0. Il banco usa le frane che hanno una data precisa, dal 2018 al 2025. Le abbiamo raccontate nella [seconda puntata](/blog/frane-pericolo-idrogeologico-ispra-idrogeo).

A queste si aggiunge la pioggia vista dal [radar della Protezione Civile](https://radar.protezionecivile.gov.it/) nei due giorni prima di ogni frana, anche lei un dato aperto, raccontato nella [prima puntata](/blog/pioggia-radar-protezione-civile-dpc-radar).

Il programma che li mette insieme, **rainfall-thresholds**, è aperto anche lui: chiunque può leggerlo, usarlo e migliorarlo.

## Che cosa misura davvero

L'idea è semplice. Una pioggia breve, per far franare, deve essere violenta. Una pioggia lunga può essere più leggera, perché il terreno si impregna piano piano. La soglia tiene insieme le due cose: per ogni durata dice quanti millimetri servono.

La soglia si sceglie in modo prudente: solo **5 frane su 100**, in passato, sono cominciate con meno pioggia di così. Preferisce dare un avviso in più che uno in meno.

In numeri, per l'Italia intera la soglia chiede circa **28 millimetri in un giorno** e 45 in tre giorni. Ma ogni zona è diversa. In Calabria le frane del passato hanno avuto bisogno di più acqua: la soglia della regione chiede **36 millimetri in un giorno**.

A Melito, in 35 ore, la soglia della Calabria chiedeva 41 millimetri. Ne sono caduti 166: quattro volte tanto.

![La pioggia accumulata a Melito cresce fino a 166 millimetri in 35 ore, molto sopra la linea di quella che la soglia chiede](https://raw.githubusercontent.com/agent-engineering-studio/rainfall-thresholds/main/docs/img/blog/melito-storm-it.png)

*Melito di Porto Salvo, 9-10 ottobre 2026: in rosso la pioggia caduta, in blu quella che la soglia chiede man mano che la pioggia continua. Il grafico usa la soglia del Sud, 31 millimetri in 35 ore; quella della sola Calabria ne chiede 41. Dati: radar del Dipartimento della Protezione Civile, CC BY-SA 4.0.*

## Che cosa ci costruisci: il banco di taratura

Il banco è una pagina web in italiano, con la grafica dei siti della Pubblica Amministrazione. Non serve essere esperti: si apre su una mappa e si usa con il mouse.

**Le frane sulla mappa.** Ogni punto è una frana avvenuta davvero tra il 2018 e il 2025: sono 1.170. Il colore dice com'era la pioggia nei due giorni prima, secondo il radar. Verde: sopra la soglia, la soglia l'avrebbe riconosciuta. Arancio: sotto. Grigio: il radar non ha visto pioggia.

![La mappa del banco di taratura: l'Italia con i confini delle regioni e centinaia di punti colorati, uno per frana, fitti sull'Appennino emiliano e in Liguria](/images/blog/banco-taratura-mappa-frane.jpg)

*La mappa con cui si apre il banco. Quasi tutte le frane datate sono al Nord: altrove l'ISPRA ha poche frane con il giorno preciso. Dati: ISPRA IdroGEO, CC BY-SA 4.0; radar del Dipartimento della Protezione Civile, CC BY-SA 4.0; © OpenStreetMap; confini ISTAT.*

**La scheda della frana.** Un clic su un punto e si apre la sua storia: dove, quando, che tipo di frana, quanta pioggia era caduta e quanta ne chiedeva la soglia. A Genova, il 15 ottobre 2019, il radar ha stimato quasi 300 millimetri in 37 ore, contro i 37 chiesti dalla soglia.

![La scheda di una frana a Genova, 15 ottobre 2019: il radar ha stimato 295,9 millimetri in 37 ore, la soglia del Nord ne chiedeva 37,1](/images/blog/banco-taratura-scheda-frana.jpg)

*La scheda di una frana. In fondo, l'avvertenza che vale per tutta la mappa: il radar non è un pluviometro.*

**La scheda della regione.** Un clic su una regione risponde a due domande. La prima: la soglia nazionale va bene qui? La risposta è una frase e cento puntini, uno per frana: quelli colorati sono le frane che la soglia non avrebbe riconosciuto. La seconda: vi serve una soglia vostra?

In Calabria la risposta è: *sì, ed è più prudente del necessario*. Solo 1 frana su 100 è cominciata con meno pioggia della soglia nazionale, invece di 5. Una soglia della Calabria coglierebbe le stesse frane suonando meno spesso a vuoto.

![La scheda della Calabria: la soglia nazionale è più prudente del necessario; chiede 27 millimetri in un giorno, quella della Calabria 36](/images/blog/banco-taratura-scheda-calabria.jpg)

*La scheda della Calabria. Il grafico in fondo mostra quanta pioggia chiedono le due soglie, da un'ora a tre giorni. Dati: e-ITALICA v4, CC BY 4.0.*

**La modalità tecnica.** Per i tecnici dell'ente c'è una seconda vista. La mappa colora ogni regione secondo quanto le sta bene la soglia nazionale. Si possono scegliere le stagioni, i tipi di frana, o caricare le frane del proprio territorio. Con la pioggia di un proprio pluviometro, il banco calcola quante volte la soglia sarebbe stata superata senza che succedesse niente. Alla fine si scarica la soglia, pronta per un piano di protezione civile.

![La modalità tecnica: a sinistra la mappa delle regioni colorata secondo quanto le sta bene la soglia nazionale, a destra il grafico dei millimetri che la soglia chiede da un'ora a tre giorni](/images/blog/banco-taratura-modalita-tecnica.jpg)

*La modalità tecnica. In verde le regioni dove la soglia nazionale va bene, in arancio quelle dove è troppo alta, in blu quelle dove è più prudente del necessario, in grigio quelle con troppe poche frane per dirlo.*

**Una bozza di relazione, controllata.** Se l'ente lo vuole, un assistente di intelligenza artificiale, Claude, scrive la bozza di una relazione tecnica. I numeri però li calcola il programma, non l'assistente. Prima di consegnare la bozza, il programma controlla ogni numero e la sua unità di misura: se qualcosa non torna, la bozza non arriva.

**Come funziona, in parole semplici.** Una pagina a parte spiega il metodo in quattordici sezioni. Ognuna comincia con un riquadro «In breve», per chi vuole solo l'idea. Sotto c'è il dettaglio, per chi deve controllare i conti.

Il banco gira su un computer dell'ente con Docker, un programma che avvia applicazioni già pronte. Si scarica il progetto da GitHub, si lancia un comando, `make up`, e il banco si apre nel browser all'indirizzo `localhost:3001`. Le frane e la pioggia dell'ente restano sul suo computer.

Per una scuola o un incontro pubblico c'è anche [una pagina da provare](https://agentengineering.it/rainfall-thresholds/explainer/) direttamente nel browser: si sceglie una regione, una durata e la pioggia caduta, e si vede dove cade rispetto alle frane del passato.

## Dove può ingannare

**Il radar non è un pluviometro.** Il radar guarda la pioggia dall'alto e tende a vederne meno: dove c'è anche un pluviometro, il radar ne legge circa due terzi. Un punto arancio sulla mappa, «sotto la soglia secondo il radar», a terra può essere stato sopra.

**Le frane datate sono poche, e non dappertutto.** In Liguria il catalogo ha più di 1.600 frane, in Molise 17. Con così poche frane non si può dire se la soglia va bene, e il banco lo scrive: *non si può dire*. Non inventa una risposta.

**Un'ora senza dati non è un'ora asciutta.** Se il radar non vede o un dato si perde, il programma non scrive zero. Scrive «non misurato», e avverte che la pioggia vera può essere stata di più.

**Una soglia dice quante frane coglie, non quante volte suona a vuoto.** Il catalogo contiene solo la pioggia delle frane, non quella dei giorni tranquilli. Per sapere quanti falsi allarmi costa una soglia serve la pioggia di tutti i giorni: per questo il banco chiede il pluviometro dell'ente. Finché non c'è, scrive «non misurato», mai zero.

## I limiti, detti chiaramente

**Una soglia superata non è un'allerta.** Dice che la pioggia somiglia a quella che in passato ha fatto franare. L'allerta ufficiale è il bollettino di criticità della Protezione Civile. In pericolo, si chiama il 112.

**Non dice dove cadrà una frana.** La pendenza, il tipo di terreno, la vegetazione, la pioggia delle settimane prima contano quanto il temporale di oggi.

**Il banco guarda il passato.** Non legge la pioggia di oggi e non usa previsioni. Serve a preparare un piano, con calma, prima dell'emergenza, e a verificarlo dopo.

## Perché ne vale la pena

Questa rubrica è partita da una domanda semplice: che cosa si può fare con i dati pubblici sul dissesto idrogeologico? Il radar della Protezione Civile dice quanto è piovuto. L'inventario dell'ISPRA dice dove la montagna si è già mossa. Il catalogo e-ITALICA dice quanta pioggia, in passato, è bastata.

Sono tre lavori pubblici, fatti da persone diverse in decenni. Messi insieme in una pagina, con i loro limiti scritti accanto, permettono a un Comune di guardare le frane della sua zona e di farsi una domanda precisa. Non una previsione, non un'allerta: un numero onesto, con la sua fonte.

---

**Per chi vuole i dettagli:** il metodo, i numeri regione per regione e gli esempi di codice sono nel [README del progetto](https://github.com/agent-engineering-studio/rainfall-thresholds#readme) e sul [sito di rainfall-thresholds](https://agentengineering.it/rainfall-thresholds/). Il banco di taratura è nella [cartella `app`](https://github.com/agent-engineering-studio/rainfall-thresholds/tree/main/app), e la pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/rainfall-thresholds/riuso/) spiega che cosa resta in mano all'ente.

**Partecipa:** hai frane datate della tua zona, una soglia locale, o hai trovato qualcosa che non torna? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati: e-ITALICA v4 (Brunetti M.T. et al. 2024, doi:10.5281/zenodo.14204473), CC BY 4.0. Pioggia radar © Dipartimento della Protezione Civile, CC BY-SA 4.0. Eventi di frana © ISPRA — IdroGEO, CC BY-SA 4.0. Mappa © OpenStreetMap, confini ISTAT. Questo articolo e il programma non sono affiliati al CNR, all'ISPRA o al Dipartimento.*
