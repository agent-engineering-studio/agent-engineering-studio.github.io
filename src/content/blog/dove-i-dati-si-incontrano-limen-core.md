---
title: "Dove due dati si incontrano: limen-core, le unioni di Limen in una libreria"
description: "Puntata della rubrica Open Data. Le dieci librerie della rubrica leggono una fonte ciascuna e non si conoscono. Che cosa dicono insieme, la pioggia dopo un terremoto o un incendio dentro un perimetro, ora vive in una libreria sola, limen-core: funzioni pure, provate contro il codice che sostituiscono. Perché abbiamo diviso Limen così, e dove può ancora ingannare."
pubDate: 2026-11-30
author: "Giuseppe Zileni"
tags: ["open-data", "limen-core", "limen", "frane", "incendi", "alluvioni", "python"]
series: "opendata"
project:
  name: "limen-core"
  repo: "https://github.com/agent-engineering-studio/limen-core"
  docs: "https://agentengineering.it/limen-core/"
draft: true
---

Prendiamo un periodo in cui non è caduta nessuna frana. Quante frane ha visto l'allerta? Nei suoi controlli, Limen scriveva 0. La nuova libreria scrive **«non misurato»**. Sembra una sottigliezza. È la stessa trappola che abbiamo trovato in ogni puntata di questa rubrica: un vuoto letto come uno zero.

Quella riga ora sta in un posto solo, si chiama `limen-core`, ed è il pezzo che mancava alla rubrica: quello in cui i dati si incontrano.

## La libreria in breve

Le dieci librerie raccontate in questa rubrica leggono una fonte ciascuna, e lì si fermano. `dpc-radar` legge il radar della Protezione Civile, `ispra-idrogeo` l'inventario delle frane, `firms-client` i fuochi visti dai satelliti della NASA, e così via. **Nessuna importa un'altra.** È una scelta: ognuna si installa, si prova e si rilascia da sola.

Ma le domande vere di [Limen](https://github.com/agent-engineering-studio/limen), il motore aperto di allerta per frane, alluvioni e incendi in Italia, mettono insieme due fonti. Quanto si abbassa la soglia di pioggia di un versante dopo un terremoto? Quanto ha bruciato forte un incendio, se si guardano i fuochi della NASA dentro il perimetro di EFFIS? Una piena prevista da GloFAS va creduta da sola, o serve altro? Una risposta che mette insieme due fonti si chiama **unione**, e da oggi vive qui.

`limen-core` è su [PyPI](https://pypi.org/project/limen-core/), alla versione 0.10.0, con licenza Apache-2.0. È in fase **alpha**: nata il 28 novembre 2026, cambia ancora spesso. La [documentazione](https://agentengineering.it/limen-core/) e il [codice](https://github.com/agent-engineering-studio/limen-core) sono aperti. Non serve nessun account per usarla. Alcune letture, quelle dei satelliti EGMS sul suolo che si muove, chiedono la chiave gratuita del servizio Copernicus.

## Che cosa fa davvero

Dentro ci sono tre cose.

**I motori di Limen.** Il calcolo dei punteggi di frane, alluvioni e incendi è stato spostato da Limen così com'era, con i suoi 187 test. Stesso codice, stessi numeri. Una cosa non è venuta: le soglie, i pesi e le costanti di tempo. La libreria non ne contiene nessuna. Chi usa i motori indica la cartella dei suoi file di configurazione. I numeri appartengono a chi li ha misurati, non al codice.

**Le unioni.** Ognuna è una funzione che risponde a una domanda. `seismic` dice per quanto tempo un versante resta scosso e quanta pioggia in meno basta dopo un terremoto. `post_fire` dice per quanto tempo, e quanto, un versante bruciato è più pronto a franare. `landslide` mette la pioggia caduta prima di un istante contro la soglia del posto. `flood` dice se una piena prevista va creduta, e se un luogo, dopo, è stato visto allagato, asciutto o non visto. `verification` dice quanto è stata buona un'allerta: quante frane ha colto, quanti falsi allarmi ha dato, con quanto anticipo.

**Le letture.** Il modulo `evidence` chiede alle librerie che cosa dicono delle celle che il motore mette in cima. Sono dodici letture con un nome: la pioggia del radar, le frane vicine, i terremoti, il pericolo di incendio, i fuochi visti dallo spazio, la portata dei fiumi, le attivazioni di Copernicus EMS e l'acqua che hanno visto su un luogo, il movimento del suolo, e il movimento del suolo **prima** di un giorno dato. Ogni risposta porta con sé la fonte e l'attribuzione.

C'è anche `iffi`, che dice quanto fidarsi dell'inventario delle frane in un Comune o in una Regione, con una frase pronta in italiano e in inglese. E ci sono i controlli sui numeri di un testo: quelli della pioggia, inventati, nell'unità sbagliata o arrotondati male, e quelli di IdroGEO.

## Perché abbiamo diviso Limen così

Fino a pochi giorni fa tutto questo stava dentro Limen, accanto al database, al pianificatore, alle API e alla mappa. Funzionava. Ma tre problemi tornavano.

**Provare era difficile.** Una funzione che legge l'orologio, il database o la rete si prova solo accendendo tutto. In `limen-core` le funzioni sono pure: niente database, niente rete, niente orologio. Il tempo è sempre un argomento. Così un test può rifare un giorno del 2016 senza fingere che sia il 2016. E la regola più importante delle frane si scrive come una proprietà da verificare: **un'ora di pioggia che finisce dopo l'istante della frana non viene mai letta.**

**Le copie divergevano.** Limen teneva una copia delle misure di verifica in ogni prova sul passato: l'area sotto la curva, la quota di eventi colti, i falsi allarmi. Ora sono scritte una volta, in Python semplice, senza librerie numeriche. Lo stesso per il decadimento del terremoto e per il confronto tra il nostro indice di incendio e quello ufficiale: il codice spostato chiama la versione riscritta, e un test controlla che diano gli stessi numeri.

**I controlli erano sparsi.** Fino a pochi giorni fa ognuna delle dieci librerie aveva il suo server per gli assistenti AI (un server MCP, il protocollo con cui un assistente chiama strumenti esterni), con le sue regole: dieci server da tenere allineati. Adesso le librerie danno solo dati e funzioni, e un posto solo, `evidence`, le interroga per gli agenti. Ogni lettura ha un tempo massimo, 20 secondi di base, e tutte insieme un budget, 60 secondi. Una fonte che non risponde viene scritta nel registro e lasciata fuori: non ferma le altre. Il blocco che arriva al modello dice di sé che è **un dato, non un'istruzione**: un testo dentro una risposta non è un ordine.

Il risultato è un progetto diviso per mestiere. Le librerie leggono i dati. `limen-core` li unisce. [`limen-agents`](https://github.com/agent-engineering-studio/limen-agents), di cui parliamo nella prossima puntata, è il posto dove entra un modello linguistico. Limen diventa l'applicazione: il database, il pianificatore, le API, le allerte e la pagina. Dalla sera del 29 novembre Limen dipende da `limen-core` 0.10 e da `limen-agents` 0.5.

## Dove può ingannare

**Spostato non vuol dire uguale, finché non lo si misura.** Ogni funzione che viene da Limen ha un test che la confronta con il codice di Limen, congelato in una copia dentro i test, su centinaia di input generati: 300 per ogni misura di verifica, 2.000 per il giudizio su un evento. Il confronto ha trovato due differenze, e le abbiamo tenute apposta. La prima: un tasso con il denominatore vuoto è «non misurato», dove Limen scriveva 0. La seconda: se due perimetri di incendio hanno lo stesso giorno, la libreria legge il più denso, dove la query di Limen ne prendeva uno qualsiasi.

**Una soglia mancante non è una soglia zero.** La libreria non spedisce valori di taratura: se un numero non viene dato, non c'è un valore di base nascosto, salvo quando il valore di base spegne qualcosa. Gli esempi del README danno numeri, ad esempio una soglia di pioggia più bassa del 21% un mese dopo un terremoto di magnitudo 5,5, ma sono **inventati per mostrare le chiamate**, e il README lo scrive. Non sono una taratura.

**Una lettura che manca non dice «niente».** Se il radar non risponde in tempo, la sua lettura semplicemente non c'è. Chi scrive un riassunto deve dire che non c'è, non che non ha piovuto.

**Il movimento del suolo prima di un giorno non è un'allerta.** La lettura più nuova confronta la velocità del suolo nei 180 giorni prima di una data con quella di lungo periodo. Le soglie minime, quanti punti, quante acquisizioni, un anno di storia, due errori standard, sono scelte prudenti della libreria. Nessuno ha ancora misurato che un cambiamento lì distingua le celle con una frana dalle altre. Ogni risposta porta questa nota scritta.

## Che cosa ci costruisci

```bash
pip install limen-core              # motori e unioni
pip install "limen-core[evidence]"  # anche le letture delle librerie
```

La misura del caso iniziale, scritta una volta per tutti:

```python
from limen_core.verification import Contingency

# Un periodo senza frane: 12 allerte, 300 celle quiete.
c = Contingency(hits=0, false_alarms=12, misses=0, correct_negatives=300)
c.hit_rate           # None: nessun evento, quindi non misurato
c.false_alarm_ratio  # 1.0: ogni allerta era senza frana
```

E le letture di una cella, per chi deve spiegare un punteggio:

```python
from datetime import UTC, datetime
from limen_core.evidence import Cell, gather, plan, render

celle = [Cell("a", lon=16.05, lat=38.91)]
domande = plan("landslide", celle, at=datetime.now(UTC))
prove = await gather(domande, timeout_s=20, budget_s=60)
print(render(prove))  # un blocco per un modello, con fonte e attribuzione
```

Chi ci guadagna? Un ricercatore che vuole rifare una prova sul passato con le stesse misure di Limen, senza installare Limen. Un'altra applicazione di allerta che vuole la regola della pioggia dopo un terremoto senza il nostro database. E un agente AI, che ha un posto solo dove chiedere che cosa dicono le fonti.

## I limiti, detti chiaramente

`limen-core` non è un'allerta. Dà fattori e misure. L'allerta ufficiale è il bollettino di criticità della Protezione Civile.

La migrazione è a metà. Limen usa già i motori, le letture e i controlli. Ma alcune unioni esistono qui e Limen fa ancora il suo calcolo: la potenza dei fuochi dentro i perimetri, che in Limen è una query sul database, l'istante e la pioggia di una frana, la decisione sui fiumi. Il passo successivo è che Limen chiami queste funzioni al posto del suo codice.

Il codice spostato tiene i nomi di Limen, alcuni in italiano, e convive con quello riscritto. Verrà ripulito un pezzo alla volta.

E una libreria che unisce dieci fonti eredita i limiti di tutte e dieci. Tutto quello che le puntate precedenti hanno detto su dove i dati ingannano vale anche qui.

## Perché ne vale la pena

Una regola scritta in un posto solo si prova una volta e si corregge una volta. Quando abbiamo deciso che un tasso senza eventi è «non misurato», l'abbiamo deciso per i controlli giornalieri, per le prove sul passato e per chiunque usi la libreria domani.

Il resto del lavoro è noioso e necessario: spostare, confrontare numero per numero, scrivere le differenze. È il modo in cui un motore aperto diventa qualcosa che altri possono riusare.

---

**Per approfondire:** il [codice di limen-core](https://github.com/agent-engineering-studio/limen-core), la [documentazione](https://agentengineering.it/limen-core/) e il [registro delle modifiche](https://github.com/agent-engineering-studio/limen-core/blob/main/CHANGELOG.md), il pacchetto su [PyPI](https://pypi.org/project/limen-core/). Il [codice di Limen](https://github.com/agent-engineering-studio/limen) e la puntata che chiude la rubrica: [tre pericoli, dieci librerie, un motore](/blog/tre-pericoli-dieci-librerie-un-motore-limen/).

**Partecipa:** hai una misura di verifica che vorresti trovare qui, o un'unione tra due fonti che manca? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Codice Apache-2.0. limen-core non contiene dati: le letture li prendono dalle librerie, e ognuno conserva la sua licenza e la sua attribuzione (radar © Dipartimento della Protezione Civile, CC BY-SA 4.0; IFFI © ISPRA, CC BY-SA 4.0; INGV, EFFIS, NASA FIRMS, GloFAS, Copernicus EMS ed EGMS come indicato in ogni risposta). Versione 0.10.0, conteggi del 30 novembre 2026. Questo articolo e la libreria non sono affiliati agli enti che pubblicano i dati.*
