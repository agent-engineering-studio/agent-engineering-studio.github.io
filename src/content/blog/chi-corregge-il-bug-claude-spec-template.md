---
title: "Chi corregge il bug non si dà ragione da solo"
description: "Lab Notes. claude-spec-template è un punto di partenza open source per i progetti scritti con Claude Code. Divide il lavoro tra agenti diversi: chi cerca la causa, chi scrive il test, chi corregge, chi rivede. E a fine turno un controllo automatico esegue i test, cerca i segreti e chiede una revisione di sicurezza dove serve. Gli obiettivi, da dove vengono le idee, e i limiti."
pubDate: 2026-12-28
author: "Giuseppe Zileni"
tags: ["lab-notes", "claude-spec-template", "claude-code", "spec-kit", "code-review", "agenti-ai"]
project:
  name: "claude-spec-template"
  repo: "https://github.com/gzileni/claude-spec-template"
  docs: "https://gzileni.github.io/claude-spec-template/it/"
draft: false
---

Due articoli nel carrello, uno da 20 euro e uno da 30. Sconto del 10 per cento. Il totale giusto è 45 euro. Il programma dice **-450**.

L'errore è piccolo: qualcuno ha scritto `1 - sconto` e si è dimenticato che lo sconto è in percentuale. Un agente AI lo corregge in pochi secondi. Poi scrive un test, rilegge il proprio lavoro e dice che va tutto bene.

Ma chi l'ha controllato? Lo stesso che l'ha scritto.

Questa Lab Note racconta **claude-spec-template**, un punto di partenza per i progetti scritti con [Claude Code](https://code.claude.com/docs), l'assistente di Anthropic che lavora sul codice. L'obiettivo sta in una frase: chi corregge il bug non deve darsi ragione da solo.

<video controls muted playsinline preload="metadata" poster="/images/blog/claude-spec-template-poster-it.jpg">
  <source src="/videos/claude-spec-template-it.mp4" type="video/mp4">
</video>

*Il template in 95 secondi, senza audio: la logica del repository, il percorso di un bug, il controllo di fine turno, la sicurezza, le funzioni nuove. I messaggi nei riquadri colorati sono quelli che scrive il controllo.*

## Il problema in breve

Se un agente ha capito male la causa di un errore, scriverà una correzione sbagliata. Poi scriverà un test che conferma la sua idea sbagliata. Il test passa, la revisione è buona, e l'errore è ancora lì.

Succede anche alle persone. Per questo nei gruppi di lavoro il codice lo rilegge un collega. Con un agente il collega spesso manca: fa tutto lui, nella stessa conversazione, con le stesse convinzioni.

Il template prova a rimettere il collega al suo posto. Ha tre obiettivi:

- **dividere i compiti**, così chi scrive non è chi giudica;
- **rendere automatico il controllo**, così non dipende dalla buona volontà del modello;
- **partire da una specifica** quando si costruisce qualcosa di nuovo.

## La logica del repository

Il repository non contiene un'applicazione. Contiene le regole, i ruoli e i controlli che Claude Code trova quando si apre la cartella. Funziona così.

**Una frase in ingresso.** Si scrive che cosa serve, con parole normali. Il file `CLAUDE.md`, che Claude legge all'inizio, dice quale strada prendere:

- un **errore** va dimostrato: prima la causa, poi un test che fallisce, poi la correzione;
- una **funzione nuova** va progettata: prima la specifica, poi il piano, poi il codice;
- una **modifica piccola** e chiara si fa subito;
- una **domanda** riceve una risposta, senza altri passaggi.

**Ognuno al suo posto.** Le strade sono descritte in `.claude/skills/`, una cartella di procedure. Chi le percorre è descritto in `.claude/agents/`: per ogni agente c'è scritto che cosa fa e che cosa non può toccare.

**Un'unica uscita.** Se il codice è cambiato, da qualunque strada arrivi, passa dallo stesso controllo: prima i test, poi la revisione. Che cosa vuol dire «funziona» è scritto in un posto solo, il file `scripts/check`. Lo usano gli agenti, il controllo automatico e GitHub.

**Una memoria.** Quando un errore potrebbe ripetersi, una riga finisce in `.claude/review-context.md`. Chi cerca le cause e chi rivede il codice la leggono ogni volta. Così il progetto impara dai propri sbagli, anche se la conversazione è finita da un pezzo.

Il resto dell'articolo guarda da vicino i singoli pezzi.

## Dividere i compiti

Un **subagent** è un agente a cui se ne affida una parte: riceve un compito, lavora per conto suo e riporta il risultato. Non vede la conversazione principale, quindi non ne eredita le convinzioni. Il template ne ha sette.

Quando si segnala un bug, il primo cerca la causa e la dimostra con delle prove, ma non corregge niente. Il secondo scrive un test che deve fallire: se passa, la diagnosi era sbagliata e si ricomincia. Il terzo fa la correzione più piccola possibile, e i test non li può modificare. Il quarto esegue i controlli e riferisce il risultato.

Poi tocca alla revisione. Più revisori leggono lo stesso codice, su modelli diversi, senza vedersi tra loro. L'ultimo agente prende le loro segnalazioni e va a controllarle una per una nel codice. Se un difetto è vero, si torna alla correzione. Il settimo agente entra in gioco solo quando la modifica tocca parti delicate, e lo incontriamo più avanti.

Tutto questo parte da una frase normale, come «il login dà errore dopo l'aggiornamento della pagina». Alla fine il progetto ha un test in più, che resta lì a fare la guardia.

## Perché più revisori

L'idea viene da un articolo del blog di GitHub, [*More agents, fewer blind spots*](https://blog.github.com/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/), che racconta come funziona la revisione del codice in Copilot.

Il ragionamento è semplice. Mettiamo che un revisore trovi un certo bug 60 volte su 100. Due revisori indipendenti lo trovano 84 volte su 100, tre revisori 94. Però lo stesso modello, ripetuto, tende a non vedere sempre le stesse cose. Per questo conviene mescolare modelli diversi: nelle prove di GitHub, a parità di spesa, i bug critici trovati passano dal 61,3 al 66,2 per cento.

Questi numeri riguardano Copilot, non questo template. E c'è una differenza importante: GitHub mescola modelli di aziende diverse, qui sono tutti modelli Claude. È probabile che abbiano più punti ciechi in comune.

Il numero di revisori cambia con il rischio. Sono due per una modifica fino a 60 righe. Sono tre se la modifica è più lunga, o se tocca parti delicate come accessi, pagamenti o segreti. Arrivano a cinque per le modifiche molto grandi.

## Un controllo che non si dimentica

Le istruzioni date a un modello sono consigli: di solito le segue, a volte no. Per la parte più importante serviva qualcosa di più solido.

Claude Code permette di usare gli **hook**: piccoli programmi che partono da soli in un momento preciso, qualunque cosa abbia deciso il modello. Il template ne usa uno alla fine di ogni turno in cui è cambiato del codice. Lo chiamiamo **gate**, cancello.

Il gate fa due domande. La prima: i test passano? Ecco che cosa risponde sul carrello dell'inizio:

```
scripts/check failed (exit 1). Find the root cause [...]
Do not weaken, skip or delete tests to get a pass.

AssertionError: -450 != 45
```

Claude riceve questo messaggio e torna al lavoro. Corretto il calcolo, arriva la seconda domanda: qualcuno ha rivisto questo codice?

```
Checks pass. This code has not been reviewed yet: run the quality-gate skill.
```

Non basta che i test passino. E se il codice cambia dopo la revisione, la revisione va rifatta, ma solo sulla parte nuova.

Dopo cinque tentativi a vuoto il gate si arrende e avverte che il controllo **non** è passato. Meglio saperlo che restare bloccati, o credere che sia tutto a posto.

## Anche la sicurezza passa dal controllo

*Aggiornamento del 31 dicembre 2026.*

All'inizio la sicurezza era una riga tra le istruzioni: «non scrivere segreti nel codice». Una raccomandazione, appunto. La versione 0.2 la tratta come i test: una parte resta scritta nelle regole, la parte che conta la verifica il gate.

**I segreti.** Un **segreto** è una chiave, un token o una password: chi lo legge può entrare al posto tuo. Il gate li cerca nelle righe aggiunte, in tre momenti: quando Claude sta per scrivere un file, a fine turno e su GitHub. Se ne trova uno, risponde così:

```
Possible secret in the change: src/conf.py:2 (AWS access key).
Remove it and read the value from the environment or the secret store. [...]
```

Il messaggio dice dove e che tipo di segreto è. Il valore non lo ripete mai.

**Le parti delicate.** Quando la modifica tocca accessi, permessi, pagamenti o infrastruttura, ai revisori se ne aggiunge uno: `security-reviewer`. Legge il codice come farebbe chi vuole attaccarlo: da dove arriva ogni dato, chi può controllarlo, dove finisce. Se manca, il gate non registra la revisione:

```
This change touches sensitive files: run the security-reviewer
on the same diff, then record with --security.
```

**Le librerie.** Il file `scripts/check` controlla anche se le librerie usate dal progetto hanno difetti di sicurezza già noti. Usa lo strumento del linguaggio, per esempio `npm audit` o `pip-audit`. Se lo strumento non è installato lo scrive, con la parola `SKIPPED`: un controllo saltato non vale come superato.

**Le specifiche.** Alla costituzione si aggiunge un principio, «sicuro per impostazione predefinita». Un piano che tratta dati personali, credenziali o denaro deve elencare i **casi di abuso**: che cosa proverebbe a fare chi vuole approfittarne. Ogni caso diventa un test.

L'ho provato sul template stesso. La modifica che aggiunge questi controlli è stata rivista sei volte, ogni volta da tre o cinque revisori più quello di sicurezza. Hanno trovato difetti veri proprio nei controlli nuovi. Il più istruttivo: su un computer in italiano l'esame delle librerie .NET dava «tutto a posto» anche con una libreria vulnerabile, perché cercava una frase in inglese. È il problema da cui parte questo articolo, visto da un'altra parte: anche un controllo va controllato da qualcun altro.

## Le funzioni nuove partono da una specifica

Un bug ha una risposta giusta. Una funzione nuova no: bisogna prima decidere che cosa deve fare.

Per questo il template include [**Spec Kit**](https://github.com/github/spec-kit), il progetto open source di GitHub per lo *spec-driven development*: prima si scrive che cosa si vuole, poi il codice. Si chiede «aggiungi l'esportazione in CSV» e il lavoro procede a tappe. Prima la specifica, con i dubbi chiariti. Poi il piano, l'elenco dei compiti e il codice. Alla fine, un controllo di quello che manca.

Il template aggiunge una regola. Nei modelli di Spec Kit i test sono facoltativi, qui sono obbligatori e si scrivono prima del codice. È uno dei sei principi scritti nella **costituzione** del progetto, il documento che ogni piano deve rispettare. Gli altri cinque: trovare la causa prima di correggere, far verificare a qualcun altro, scegliere la soluzione più semplice, raccontare i risultati con onestà, essere sicuro per impostazione predefinita.

## Provarlo

Servono git, Python 3.9 o successivo, la [CLI di GitHub](https://cli.github.com) e Claude Code.

```bash
gh repo create mio-progetto --template gzileni/claude-spec-template --private --clone
cd mio-progetto
claude "/project-setup API ordini, FastAPI"
```

L'ultimo comando adatta il template al progetto: al posto di «API ordini, FastAPI» si scrive che cosa si vuole costruire. Alla prima apertura Claude Code chiede se ci si fida della cartella. Prima di dire sì, conviene leggere `.claude/settings.json`: è il file che dice quali programmi partono da soli.

Il template si può aggiungere anche a un progetto che esiste già. I passi sono nel [README](https://github.com/gzileni/claude-spec-template/blob/main/README.it.md#per-iniziare).

## I limiti, detti chiaramente

**È provato, ma non misurato.** L'ho già usato su progetti veri. Non ci sono però numeri pubblicati: non posso dire quanti bug in più trovi, né quanto tempo faccia risparmiare. I test automatici del repository controllano il gate e la coerenza dei file, non il comportamento degli agenti.

**Il gate sa che una revisione è stata registrata, non se è stata fatta bene.** Controlla che i revisori siano abbastanza e che il codice sia proprio quello. La qualità del giudizio resta affidata ai modelli.

**Il percorso lo sceglie il modello, e può sbagliare.** Se non riconosce un bug come tale, si può avviare il flusso a mano, scrivendo `/bugfix`.

**I divieti non sono una cassaforte.** L'agente che corregge non può modificare i test con gli strumenti normali, ma un comando di shell potrebbe farlo. Servono a ridurre gli errori, non a fermare chi vuole aggirarli.

**La ricerca dei segreti conosce i formati comuni, non tutti.** Riconosce le chiavi dei servizi più diffusi e le password scritte in chiaro, con regole semplici. Può sbagliare in tutti e due i sensi: non vedere un segreto dal formato insolito, o scambiare per segreto un nome qualunque. Non sostituisce la scansione che fa GitHub sul server.

**Costa di più.** Ogni modifica al codice usa da due a cinque revisori, quindi più token. Sulle parti delicate se ne aggiunge uno. Per una prova veloce il gate si può spegnere.

## Perché ne vale la pena

Gli agenti scrivono codice sempre più in fretta. Quello che non cresce alla stessa velocità è il tempo di chi deve controllarlo.

claude-spec-template non toglie la persona dal giro. Prova a farle arrivare un lavoro che qualcun altro ha già messo in dubbio: con una causa dimostrata, un test che prima falliva, e un elenco onesto di quello che non è stato verificato.

Sul carrello, vuol dire 45 euro. E un test che se ne ricorda.

---

**Per approfondire:** il [sito del progetto](https://gzileni.github.io/claude-spec-template/it/), il [codice](https://github.com/gzileni/claude-spec-template), l'[articolo di GitHub sulla revisione con più agenti](https://blog.github.com/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/) e [Spec Kit](https://github.com/github/spec-kit).

**Partecipa:** se lo provi su un tuo progetto, raccontaci come va e dove sbaglia. Basta [aprire una issue](https://github.com/gzileni/claude-spec-template/issues): in questo momento è il contributo più utile.

*claude-spec-template è open source con licenza MIT. Spec Kit è di GitHub, licenza MIT. Progetto indipendente, non affiliato ad Anthropic o GitHub.*
