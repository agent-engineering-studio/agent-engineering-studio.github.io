---
title: "Prenotare un impianto comunale in quattro passi: Spazio Comune"
shortTitle: "Prenotare un impianto comunale in quattro passi"
description: "In molti Comuni prenotare un campo, una palestra o una sala chiede più passaggi su portali diversi, e spesso si paga prima di sapere se l'orario è libero. Spazio Comune è un software open source, a riuso per qualsiasi Comune, per farlo dal telefono in quattro passi, con SPID, pagoPA, un QR code e un assistente IA che aiuta ma non decide."
pubDate: 2026-12-09
author: "Giuseppe Zileni"
tags: ["civic-tech", "spazio-comune", "pubblica-amministrazione", "spid", "pagopa", "ai"]
project:
  name: "spazio-comune"
  repo: "https://github.com/agent-engineering-studio/spazio-comune"
  docs: "https://agentengineering.it/spazio-comune/"
draft: false
---

Venerdì sera, alle otto, a calcetto. Sembra una cosa semplice.

Molti Comuni hanno un campo sportivo, una palestra o una sala che si prenota online. Spesso, però, il percorso è spezzato in tanti pezzi. Prendo un esempio tra tanti: il campo comunale di Gioia del Colle, in provincia di Bari. Ho seguito il percorso dall'inizio alla fine, sul sito del Comune, e ho contato sette passaggi, su due portali diversi:

1. leggere nella scheda del servizio che bisogna allegare la ricevuta di un pagamento già fatto;
2. aprire il portale dei pagamenti e compilare il pagamento a mano, copiando i campi da un'immagine di esempio;
3. pagare la tariffa e scaricare la ricevuta in PDF;
4. tornare all'agenda del Comune e cliccare i giorni uno alla volta, per scoprire quali orari sono liberi;
5. scrivere a mano nome, cognome, telefono, email, e nelle note se si gioca a calcetto o a tennis;
6. caricare il PDF e spuntare il consenso sotto un'informativa di molte pagine;
7. stampare la ricevuta e portarla al custode.

Il punto debole è l'ordine. **Si paga prima di sapere se l'orario è libero.** Se al passo 4 il venerdì alle otto è già preso, hai pagato per niente e serve un rimborso. E dall'altra parte c'è un ufficio che apre a mano ogni PDF per controllare che il pagamento ci sia.

Non è un caso isolato: è il modo in cui funzionano tanti servizi di prenotazione nati mettendo insieme pezzi diversi. **Spazio Comune** nasce per rimettere in ordine questi passaggi.

## Quattro passi dal telefono

Con Spazio Comune i passaggi diventano quattro, su una sola pagina, e si paga **dopo** aver scelto.

<video controls muted playsinline preload="metadata" poster="/images/blog/spazio-comune/01_home.jpg">
  <source src="https://agentengineering.it/spazio-comune/demo/spazio-comune-demo.mp4" type="video/mp4">
</video>

*La demo completa, dalla scelta dell'orario al QR. SPID e pagoPA sono simulati, i dati sono finti.*

**Uno: scegli l'orario.** Dal calendario, dove ogni ora è libera, occupata o passata, con colori diversi. Oppure lo scrivi all'assistente, come lo diresti a un operatore: «calcetto venerdì sera alle 20».

**Due: entri con SPID o CIE.** Nome, cognome e codice fiscale si compilano da soli. Niente da riscrivere.

**Tre: paghi con pagoPA.** L'importo è già pronto, secondo le tariffe che il Comune ha stabilito per ogni attività. Mentre paghi, l'orario resta tuo per 15 minuti. Se non paghi, si libera da solo.

**Quattro: mostri il QR al custode.** Dal telefono, niente da stampare. Se il telefono non collabora, basta dettare il codice della prenotazione. E se cambi idea, annulli online fino a 24 ore prima.

![La prenotazione confermata: l'impianto, il giorno e l'ora, il QR code da mostrare al custode, il codice della prenotazione e il codice IUV del pagamento pagoPA](/images/blog/spazio-comune/05_ticket.jpg)

*Il ticket: sotto il QR c'è il codice da dettare al custode, e il codice IUV del pagamento, quello che lega l'incasso alla prenotazione.*

## L'assistente aiuta, ma decidi tu

L'assistente fa due cose sole.

La prima: trasforma una frase negli orari liberi più vicini. Scrivi «calcetto venerdì sera alle 20»: capisce lo sport, il giorno, la fascia e l'ora, e guarda il calendario vero. Se le 20 sono già prese, propone le 19 o le 21. Così nessuno paga per un orario occupato.

![L'assistente di Spazio Comune: la frase «calcetto venerdì sera alle 20» e quattro orari liberi proposti per venerdì 13 novembre, alle 19, 21, 17 e 15](/images/blog/spazio-comune/02_assistant.jpg)

*Le 20 di venerdì erano già prese: l'assistente propone gli orari liberi più vicini. Sotto la casella c'è scritto che è un'intelligenza artificiale.*

La seconda: risponde alle domande sul servizio. Quanto costa, come si paga, come si annulla. Risponde solo con le informazioni ufficiali del servizio, e cita da dove vengono. Se la risposta non c'è, lo dice e rimanda all'ufficio.

Quello che **non** fa conta quanto quello che fa. Non prenota e non paga al posto di nessuno: propone, e la persona sceglie. Non riceve i dati personali: codice fiscale, email e telefono vengono tolti dalla frase prima che arrivi a un modello. La pagina dichiara che è un'intelligenza artificiale, come chiede la legge europea sull'IA. E se l'assistente si ferma, il sito continua a funzionare con il calendario.

C'è anche una scelta tecnica che rende tutto questo più semplice. Di serie l'assistente **non usa un modello linguistico**: usa un motore a regole scritto in italiano. Non serve una scheda grafica, nessun dato esce dal server, e la stessa domanda riceve sempre la stessa risposta. Un Comune che vuole frasi più libere può collegare un modello, anche installato sui propri server. Ma il modello estrae soltanto le parole della richiesta: giorni, orari e sport li controlla sempre il codice, e un campo sbagliato viene scartato.

## E l'ufficio?

L'ufficio non cambia mestiere. Prende le stesse decisioni di prima, con meno controlli a mano.

Da una pagina vede le prenotazioni dei prossimi 14 giorni. Riserva un orario per la manutenzione, per una scuola o per una società sportiva. Registra chi paga allo sportello. Scarica un file per la ragioneria, con il codice di ogni incasso. Il calendario si apre anche in Outlook.

![La pagina dell'ufficio: prenotazioni pagate e incassato via pagoPA nei 14 giorni, i pulsanti per il CSV della ragioneria e il calendario, e la griglia degli orari: passato, libero, prenotato o riservato](/images/blog/spazio-comune/07_backoffice.jpg)

*La pagina dell'ufficio con i dati della demo: ogni orario mostra se è libero, prenotato (con il numero della prenotazione) o riservato.*

Orari, tariffe e chiusure si cambiano da una pagina di amministrazione, senza chiamare un tecnico. Le fasce orarie di ogni giorno come dice il regolamento comunale, l'orario estivo, i festivi, la festa del patrono, una chiusura straordinaria per lavori. Anche una tariffa serale, quando si accendono le luci. Ogni modifica vale subito, e resta scritta in un registro: chi, quando, che cosa.

![La pagina di amministrazione: le fasce orarie di ogni giorno della settimana secondo il regolamento comunale](/images/blog/spazio-comune/11_admin.jpg)

Il custode, dal telefono, vede l'elenco del giorno e sa già se deve montare le porte del calcetto o la rete del tennis. Inquadra il QR: un QR già usato o falso viene segnalato.

Due prenotazioni sullo stesso orario non possono esistere. Non per un controllo del programma, che potrebbe sbagliare, ma per una regola del database: due prenotazioni attive non possono sovrapporsi nel tempo, nemmeno se durano in modo diverso.

## Quanto vale un'ora libera

Per fare un esempio: un campo che si prenota 42 ore a settimana a 40 euro l'ora, pieno per un quarto, vale circa 14.000 euro l'anno; pieno per metà, circa 28.000. È una stima, non una promessa: per un numero vero servono gli incassi reali, che ogni Comune ha già.

Le entrate però possono crescere per motivi concreti. Chi oggi rinuncia davanti al pagamento anticipato può prenotare in un minuto. Ogni ora libera si vede, e si può vendere fino all'ultimo momento. E ogni incasso ha il suo codice pagoPA, quindi sparisce il controllo a vista dei PDF.

## Fatto per essere riusato

Spazio Comune è pensato per qualsiasi Comune. **Un'installazione è un luogo**: nome, logo, orari, tariffe e pagamenti si impostano dalla pagina di amministrazione. Un Comune con un campo, una palestra e una sala civica installa tre copie, ognuna con il suo indirizzo e il suo ufficio.

Il codice è open source, con la licenza europea EUPL-1.2, ed è già nel [Catalogo del software a riuso](https://catalogo-software.developers.italia.it/) di Developers Italia, la vetrina dove la Pubblica Amministrazione cerca programmi già pronti invece di ricomprarli: ecco [la scheda di Spazio Comune](https://catalogo-software.developers.italia.it/software/4fb691aa-5c1e-4176-8c3c-0134ab35b9e2). Vuol dire che qualsiasi Comune può prenderlo, installarlo e adattarlo, senza gare e senza licenze da pagare, come prevede il Codice dell'amministrazione digitale. E se lo migliora, il miglioramento torna a disposizione di tutti gli altri. L'aspetto è quello dei siti pubblici italiani, con Bootstrap Italia. Il controllo automatico di accessibilità non ha trovato errori, e i test sono 149.

Si installa con Docker, oppure su una normale macchina virtuale Linux con un solo comando. Il README spiega anche le impostazioni per la macchina virtuale dell'ufficio informatico e come chiedere le credenziali SPID e pagoPA.

## I limiti, detti chiaramente

**È un software pronto, non ancora un servizio attivo.** Nessun Comune lo usa ancora per prenotare davvero.

**SPID, CIE e pagoPA nella demo sono simulati.** Il collegamento vero richiede passaggi che spettano al Comune. Per SPID e CIE serve un'abilitazione dal gestore che il Comune usa già. Per pagoPA serve l'accesso al servizio di pagamento del Comune, spesso quello della propria Regione, e il pezzo di codice che parla con quel sistema va completato con le sue specifiche. Fino ad allora, l'ufficio può confermare i pagamenti allo sportello.

**L'accessibilità è verificata solo da una macchina.** Il controllo automatico è passato, ma un test con persone vere, anche con chi usa un lettore di schermo, va ancora fatto.

**Prima dell'avvio servono atti, non solo codice.** Il registro dei trattamenti dei dati, la nomina del fornitore, la valutazione d'impatto che le linee guida chiedono quando si usa l'IA nella PA.

Il modo suggerito per partire è piccolo: una dimostrazione, le attivazioni tecniche, poi un pilota di 8 settimane su un solo impianto, con il vecchio canale ancora attivo. Poi si contano prenotazioni, incassi e tempo dell'ufficio, prima e dopo. Se i numeri tornano, si passa agli altri impianti.

Tutto il resto, guide per i cittadini e per il Comune, installazione e video, è sul [sito del progetto](https://agentengineering.it/spazio-comune/). Si prova sul proprio computer con `docker compose up`.

Un'ora di calcetto non è un grande problema. Ma è il tipo di servizio che un cittadino usa davvero, e da come funziona giudica tutto il resto.
