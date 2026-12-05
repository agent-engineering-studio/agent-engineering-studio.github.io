---
title: "La pioggia al buio: la nuova interfaccia di dpc-radar"
description: "Lab notes. Perché la mappa della pioggia di dpc-radar è diventata scura, che cosa è cambiato nella pagina e come l'abbiamo disegnata: prima su un canvas, poi nel codice, con l'aiuto di Claude."
pubDate: 2026-12-02
author: "Giuseppe Zileni"
tags: ["lab-notes", "dpc-radar", "ui", "design", "open-data", "claude"]
project:
  name: "dpc-radar"
  repo: "https://github.com/agent-engineering-studio/dpc-radar"
  docs: "https://agentengineering.it/dpc-radar/"
draft: false
---

Su una mappa della pioggia c'è una sola cosa che deve saltare all'occhio: la pioggia.

La prima demo di [dpc-radar](https://agentengineering.it/dpc-radar/) non faceva così. Era una pagina chiara, costruita con Bootstrap Italia, il kit grafico della pubblica amministrazione: testata blu, sfondo OpenStreetMap a colori, i pulsanti degli strati sopra la mappa e una legenda bianca in basso. Funzionava, ma la pioggia doveva farsi largo tra strade, nomi dei paesi, prati verdi e azzurro del mare. Un temporale giallo su un campo giallino si vede poco.

Questa è la nota di laboratorio di come l'abbiamo rifatta.

## Che cosa è cambiato

La pagina adesso è scura, e la mappa occupa tutta la finestra.

![La nuova interfaccia di dpc-radar: la mappa scura a tutta pagina, gli strati in alto, la legenda a sinistra, la barra delle immagini in basso e la scheda di Gioia del Colle a destra](/images/blog/dpc-radar-nuova-interfaccia.jpg)

*La nuova pagina con valori di esempio: in questa cattura lo sfondo di OpenStreetMap non è caricato, e la macchia di pioggia è finta. Nella pagina vera, sotto la pioggia, ci sono le strade e i paesi in grigio scuro.*

**Lo sfondo si spegne.** Le tessere di OpenStreetMap sono le stesse di prima, ma la pagina le inverte e ne toglie quasi tutto il colore. Strade e confini restano, in grigio. Così i colori della pioggia, dal blu della pioggerella al rosso dei nubifragi, sono le uniche cose accese. Chi mette la pagina sul sito del proprio Comune con tessere sue le vede invece come sono: la pagina scurisce solo quelle di OpenStreetMap.

**I comandi galleggiano sulla mappa.** In alto, i sei strati: la pioggia di adesso e quella delle ultime 1, 3, 6, 12 e 24 ore. Accanto, quattro interruttori: pioggia, zone di allerta, temporali, radar. Ognuno porta il suo numero, per esempio «3 in allerta», così si capisce che cosa succede prima ancora di guardare la mappa.

**La legenda sta in piedi.** Prima era una striscia orizzontale di colori. Adesso è una colonna a sinistra, con i millimetri che salgono come sale l'intensità. In fondo c'è sempre il quadratino tratteggiato con la frase a cui teniamo di più: «non misurato, che non vuol dire asciutto».

**Il film diventa una barra.** In basso c'è il pulsante Play, che fa scorrere le ultime tredici immagini radar. Sopra il cursore, tredici trattini: uno per immagine, più alto quando l'immagine è arrivata, tratteggiato quando il Dipartimento non l'ha pubblicata. Accanto, la fonte («solo radar» o «Merging», cioè radar corretto con i pluviometri) e il pulsante Diretta per tornare all'ultima.

*Aggiornamento del 3 dicembre: Play adesso non guarda più indietro. Mostra le prossime 24 ore, dal radar al modello meteorologico ICON-2I. Lo racconta l'aggiornamento su IRENE e ICON-2I della rubrica Open Data.*

**La scheda del luogo ha una gerarchia.** A destra c'è quello che dpc-radar sa del punto cliccato. In cima, grande, quanto piove adesso, colorato come la mappa. Sotto, i millimetri delle ultime 1, 3, 6, 12 e 24 ore: quando una di queste somme è rara per quel posto, cioè torna una volta ogni due anni o più, il suo riquadro diventa arancione e la frase sotto lo dice, per esempio «67 mm in 6 ore tornano qui una volta ogni 25 anni circa». Poi le prossime due ore, l'allerta ufficiale del bollettino e un anello che si riempie quanto il radar vede bene quel posto.

**Sul telefono, una cosa sotto l'altra.** La mappa prende due terzi dello schermo, la legenda si nasconde, il film sta su una riga sola. La scheda scende sotto la mappa.

![La nuova interfaccia su un telefono: la mappa con gli strati in alto e la barra delle immagini in basso](/images/blog/dpc-radar-nuova-interfaccia-telefono.jpg)

*La stessa pagina larga quanto un telefono, con valori di esempio.*

## Che cosa abbiamo tolto

Bootstrap Italia non c'è più. È stata la scelta più difficile, perché quel kit dice subito «questo è un servizio pubblico», e la demo è fatta per stare sul sito di un Comune.

Abbiamo pesato le due cose. Il kit è pensato per pagine di testo, moduli e menu: una mappa a tutta finestra con pannelli sopra lo combatteva a ogni riga di stile. E non era il kit a rendere la pagina affidabile, ma quello che c'è scritto: da dove vengono i dati, che non è un'allerta, che «non misurato» non vuol dire zero. Quelle frasi sono rimaste tutte, in italiano e in inglese.

Al posto dei caratteri del kit ci sono Inter per le parole e Space Grotesk per i numeri, con le cifre tutte della stessa larghezza, così una colonna di millimetri resta allineata. Sono serviti dalla pagina stessa, senza CDN: l'unica chiamata che il browser fa a qualcun altro resta quella per le tessere della mappa. Togliere il kit ha tolto anche 31 pacchetti dalle dipendenze.

## Come l'abbiamo disegnata

Il lavoro è stato in due tempi, tutti e due con Claude, l'assistente di Anthropic.

**Prima il disegno.** Su un canvas di design, Claude ha letto il codice della demo, le parole della pagina e i tipi delle risposte dell'API, e ha proposto due schermate: una per il computer e una per il telefono. Non immagini generate, ma pagine HTML vere, con i pulsanti veri e le scritte della demo, una Italia approssimata e numeri di esempio. Prima di disegnare ha chiesto due cose: se usare un design system già esistente o un aspetto nuovo, e se restare vicini all'identità della PA o andare verso un'app meteo moderna e scura. Abbiamo scelto la seconda strada.

**Poi il codice.** Approvato il disegno, Claude Code ha riscritto la pagina dentro il repository: lo stile da capo, l'impaginazione del componente principale, qualche ritocco alla scheda e ai colori della mappa. La logica è rimasta quella di prima: come la pagina chiede i dati ogni due minuti, come scarica le immagini del film, come scarta la risposta a un clic vecchio. Il cambio tocca 12 file, e la documentazione che parlava di Bootstrap Italia (il README, la pagina sul riuso nella PA, il `publiccode.yml`) è stata corretta nello stesso commit.

Il controllo non l'ha fatto l'assistente da solo. Il tipo del codice è stato verificato e la pagina compilata; poi l'abbiamo aperta in un browser con risposte finte dell'API, a misura di computer e di telefono, e guardata. Due cose non andavano, e sono state corrette: le sezioni della scheda erano attaccate l'una all'altra, e sul telefono il film andava a capo su tre righe.

## I limiti, detti chiaramente

**Le catture di questo articolo hanno numeri finti.** L'ambiente in cui abbiamo lavorato non raggiungeva né il Dipartimento della Protezione Civile né OpenStreetMap. La pagina è stata provata con risposte inventate, della stessa forma di quelle vere. Le immagini con la pioggia reale arriveranno nel README del progetto.

**Una pagina scura non piace a tutti.** Di giorno, al sole, su un telefono, il chiaro si legge meglio. Per ora la pagina è solo scura; un tema chiaro è la prossima cosa da fare, se servirà a chi la usa.

**Non è ancora verificata l'accessibilità.** Pulsanti veri, etichette per chi usa un lettore di schermo, testi che passano il contrasto minimo: li abbiamo curati, ma la verifica WCAG 2.1 AA, il livello che si chiede ai siti pubblici, è ancora da fare, ed è nell'elenco della pagina sul riuso.

**L'assistente non scrive i numeri.** Vale per la pagina come per la libreria: ogni numero che si vede è calcolato dalle mappe radar con codice aperto. Claude ha disegnato e scritto l'interfaccia; i millimetri restano del radar.

Il codice è nella cartella [`demo`](https://github.com/agent-engineering-studio/dpc-radar/tree/main/demo) del repository. Si prova sul proprio computer con `docker compose up`, e si apre su http://localhost:3000.
