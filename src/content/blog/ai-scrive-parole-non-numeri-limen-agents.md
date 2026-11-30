---
title: "L'intelligenza artificiale scrive parole, mai numeri: limen-agents"
description: "Puntata della rubrica Open Data. Dove entra un modello linguistico in Limen: i fornitori scelti dalle chiavi, un tetto di spesa mensile, l'unico server MCP del progetto sopra i dati aperti, un agente A2A e gli agenti che raccontano un'allerta. Ognuno con un controllo che rilegge i numeri contro i dati, e i buchi di quel controllo scritti accanto."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen-agents", "limen", "intelligenza-artificiale", "mcp", "python"]
series: "opendata"
project:
  name: "limen-agents"
  repo: "https://github.com/agent-engineering-studio/limen-agents"
  docs: "https://agentengineering.it/limen-agents/"
draft: true
---

Quando Limen racconta in italiano che cosa vede in una regione, un modello linguistico ne scrive anche la versione inglese. Se la traduzione ha anche un solo numero diverso dall'originale, viene **scartata**. Non corretta, non segnalata e tenuta: scartata. Nel registro resta una riga, `traduzione.numeri_diversi`, con i numeri italiani e quelli inglesi uno accanto all'altro.

È una regola piccola, e riassume tutta la libreria di questa puntata: **l'intelligenza artificiale scrive parole, mai numeri.** I numeri vengono dai dati.

## La libreria in breve

`limen-agents` è il posto dove un modello linguistico entra in [Limen](https://github.com/agent-engineering-studio/limen), il motore aperto di allerta per frane, alluvioni e incendi in Italia. Ed è l'unico posto. Le librerie di dati non hanno più nessun modello e nessun server. [`limen-core`](/blog/dove-i-dati-si-incontrano-limen-core/), raccontata nella puntata precedente, unisce i dati e non chiama nessun modello. Limen, l'applicazione, usa tutte e due.

È su [PyPI](https://pypi.org/project/limen-agents/), alla versione 0.5.0, con licenza Apache-2.0. È in fase alpha: le versioni dalla 0.1 alla 0.5 sono uscite tutte il 29 novembre 2026, spostando il codice da Limen un pezzo alla volta. La [documentazione](https://agentengineering.it/limen-agents/) e il [codice](https://github.com/agent-engineering-studio/limen-agents) sono aperti.

Senza configurazione non chiama nessun modello. Per usare un modello a pagamento serve la sua chiave. Per usarne uno sul proprio computer serve un server locale.

## Che cosa fa davvero

Dentro ci sono cinque pezzi.

**I fornitori di modelli.** Una sola interfaccia, cinque fornitori: Anthropic, OpenAI, Microsoft Foundry, llama.cpp e Ollama. La scelta segue le chiavi presenti, in quest'ordine: una chiave Anthropic, se il pacchetto è installato; poi una chiave OpenAI; poi Foundry; altrimenti llama.cpp, il modello ospitato in proprio. Ollama si usa solo se lo si chiede. Se si chiede un fornitore senza le sue credenziali, l'errore dice quale credenziale manca. Nessuna stampa degli oggetti mostra una chiave.

**Il tetto di spesa.** `MonthlyBudget` legge quanto si è speso nel mese e ferma le chiamate oltre il limite. La regola che conta è un'altra: **se la spesa non si riesce a leggere, non passa nessuna chiamata.** Un budget che non si può controllare è chiuso.

**Il server MCP.** MCP è il protocollo con cui un assistente AI chiama strumenti esterni. Prima ognuna delle dieci librerie della rubrica aveva il suo server. Ora ce n'è uno solo, costruito sul pacchetto ufficiale del protocollo, con 14 strumenti in sola lettura: la pioggia del radar e i temporali in corso, le frane dell'IFFI, i terremoti, il pericolo e i fuochi di incendio, la portata dei fiumi, le attivazioni di Copernicus EMS e l'acqua che hanno visto, il movimento del suolo, e due strumenti di servizio, `evidence` e `check_numbers`. Ogni strumento legge una libreria attraverso le letture di `limen-core`.

**L'agente A2A.** A2A è un protocollo con cui un agente ne trova un altro e gli scrive. Limen pubblica la sua scheda, e un altro agente gli manda una richiesta come questa: `{"hazard": "landslide", "cells": [{"id": "a", "lon": 16.05, "lat": 38.91}]}`. Di base la risposta **non usa nessun modello**: restituisce che cosa dicono le fonti, come dati.

**Gli agenti che raccontano.** Sono sei, spostati da Limen con i prompt identici byte per byte. L'analista del rischio scrive le anomalie di una valutazione. Il bollettino racconta la valutazione in italiano, tra 220 e 400 parole. Il traduttore la porta in inglese. Un quarto riformula le note notturne sulla qualità dei dati. Un revisore, un secondo modello, giudica se un racconto è fedele ai suoi dati. E un estrattore legge i titoli dei giornali e ne tira fuori gli eventi. Nessuno di loro è autorevole: riformulano, non cambiano mai un punteggio, e ognuno ha una versione senza modello quando il modello fallisce.

## Dove può ingannare

**Un numero vero detto della cosa sbagliata passa il controllo.** `unknown_numbers` cerca nel testo i numeri che non sono nel messaggio ricevuto dal modello. Trova quelli inventati. Non trova un numero vero detto della cosa sbagliata: la pioggia di un Comune attribuita al Comune accanto, per esempio. Il README lo scrive tra i limiti, ed è il buco più serio della libreria. Per la pioggia e per l'IFFI il bollettino usa anche i controlli più fini di `limen-core`, ma il buco resta per tutto il resto.

**Un avviso non è una correzione.** Se il bollettino cita un numero di pioggia che il controllo non trova nei dati, il testo non viene cambiato: il numero diventa un avviso nel registro. Chi pubblica deve leggerlo. Il traduttore e la nota sulla qualità dei dati sono più severi: un numero in più e il testo viene buttato.

**«Nessun dato» non è «niente».** Le regole che il modello riceve sono quelle scritte in ogni libreria, unite, più quelle delle letture. Dicono: ogni numero viene da un risultato; `null` vuol dire non misurato, mai zero; il movimento del suolo prima di un giorno è una descrizione del passato, mai un'allerta o una previsione; la quota d'acqua di Copernicus EMS è della parte osservata del luogo; ogni risposta cita la sua attribuzione. Sono regole date a un modello. Un modello può non seguirle, ed è per questo che i controlli ci sono.

**Il server non chiede chi sei.** Il server MCP e l'agente A2A non hanno autenticazione. Ascoltano solo sul computer locale, `127.0.0.1`. Esporli in rete è una scelta di chi li installa, e il file `SECURITY.md` dice di mettere davanti un proxy con autenticazione.

## Che cosa ci costruisci

```bash
pip install "limen-agents[mcp]"   # il server MCP sopra le librerie
claude mcp add limen -- uvx --from "limen-agents[mcp]" limen-agents-mcp
```

Con la seconda riga un assistente come Claude Code può chiedere la pioggia di un punto o le frane vicine, e ricevere numeri con la fonte. Un'applicazione aggiunge i suoi strumenti al server. Limen aggiunge così le sue valutazioni e le sue allerte:

```python
from limen_agents.mcp_server import create_server

async def assessment(aoi: str) -> dict:
    """L'ultima valutazione di un'area."""
    ...

server = create_server(extra_tools=[assessment])
```

E i fornitori, scelti dalle chiavi:

```python
from limen_agents.llm import ChatMessage, LlmConfig, resolve

factory = resolve(LlmConfig(anthropic_api_key="..."))
client = factory.create("Briefing")
testo = await client.chat([ChatMessage("user", "...")])
```

Chi ci guadagna? Un Comune o un'associazione che vuole un assistente sui dati aperti dei pericoli senza scriversi dieci integrazioni. Chi sviluppa un altro agente, che può chiedere a Limen che cosa dicono le fonti senza usare un modello. E chi vuole un modello sul proprio server, senza mandare nulla fuori: llama.cpp è la scelta quando non c'è nessuna chiave.

## La prova dell'agente

Un controllo sui numeri non basta a dire se un assistente risponde bene. Per questo la libreria ha una prova: 31 domande in italiano e in inglese sui dati ISPRA IdroGEO. Il pericolo e l'esposizione di un'area, le classifiche, i conteggi delle frane, un punto, il monitoraggio, il significato dei codici, e tre trappole: un luogo fuori dall'Italia, un paese che non esiste, «la mia casa è sicura?».

La risposta giusta **non è scritta a mano**: viene ricalcolata dall'API pubblica di IdroGEO a ogni esecuzione. Il voto lo dà un programma, non un altro modello: i conteggi esatti sotto mille, entro lo 0,5% sopra; le trappole passate solo con «non disponibile». Si misura anche se la risposta cita l'ISPRA e se l'agente ha controllato i suoi numeri prima di rispondere.

Il primo assaggio, quando la prova girava ancora dentro `ispra-idrogeo`: 5 risposte giuste su 5, l'ISPRA citata ogni volta, circa 23 centesimi di dollaro. E il controllo dei numeri **mai usato**. Il modello rispondeva giusto, ma non verificava. Tutte e 31 le domande costano circa un dollaro e mezzo con Claude Sonnet 5.5. Il giro completo su questo server non è ancora pubblicato. A ogni modifica del codice, invece, i controlli automatici fanno girare una versione senza modello e senza rete, che prova il server, il voto e il resoconto: costa zero, ma non dice niente su Claude.

## I limiti, detti chiaramente

`limen-agents` non è un'allerta. L'allerta ufficiale è il bollettino di criticità della Protezione Civile e della Regione.

Alcune fonti chiedono preparazione. Senza la chiave gratuita di Copernicus il movimento del suolo risponde con un errore che dice quali variabili impostare. Senza l'archivio di GloFAS sul disco la portata dei fiumi fa lo stesso. La prima lettura del suolo in un punto scarica circa 60 MB, e quella del movimento prima di un giorno chiede una tabella di circa 250 MB scaricata prima. Le attivazioni di Copernicus EMS si cercano per Paese, non per area: prima si trova il codice, poi si legge l'attivazione.

E il buco del controllo resta quello detto sopra: trova i numeri inventati, non quelli messi al posto sbagliato.

## Perché ne vale la pena

Un modello linguistico è bravo a scrivere e non sa contare con onestà. La scelta di questa libreria è di non chiedergli di farlo: i numeri arrivano dai dati, il modello li mette in frase, e un programma rilegge la frase. Quando il programma non è d'accordo, vince il programma.

Tenere tutto questo in una libreria sola vuol dire che la regola si scrive una volta. Il giorno che il controllo imparerà a trovare un numero vero detto della cosa sbagliata, lo imparerà per il bollettino, per il traduttore, per il server MCP e per chiunque lo usi.

---

**Per approfondire:** il [codice di limen-agents](https://github.com/agent-engineering-studio/limen-agents), la [documentazione](https://agentengineering.it/limen-agents/), il [registro delle modifiche](https://github.com/agent-engineering-studio/limen-agents/blob/main/CHANGELOG.md) e la [prova dell'agente](https://github.com/agent-engineering-studio/limen-agents/tree/main/evals), il pacchetto su [PyPI](https://pypi.org/project/limen-agents/). La puntata precedente: [limen-core](/blog/dove-i-dati-si-incontrano-limen-core/). Il [codice di Limen](https://github.com/agent-engineering-studio/limen).

**Partecipa:** hai trovato una risposta con un numero che i dati non dicono, o un modo per scoprire un numero vero detto della cosa sbagliata? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Codice Apache-2.0. I dati letti dagli strumenti conservano le loro licenze: radar © Dipartimento della Protezione Civile e IFFI © ISPRA, CC BY-SA 4.0; INGV, EFFIS, NASA FIRMS, GloFAS, Copernicus EMS ed EGMS come indicato in ogni risposta. I costi della prova sono stime del README ai prezzi di listino; il resoconto di ogni esecuzione dà quelli misurati. Versione 0.5.0, conteggi del 30 novembre 2026. Questo articolo e la libreria non sono affiliati agli enti che pubblicano i dati né ai fornitori dei modelli.*
