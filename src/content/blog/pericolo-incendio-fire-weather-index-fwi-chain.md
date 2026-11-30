---
title: "Quanto è pronto a bruciare un bosco: l'indice di pericolo d'incendio, giorno per giorno"
description: "Settima puntata della rubrica Open Data. Che cosa misura il Fire Weather Index, da quale meteo aperto si può calcolare, dove può ingannare e che cosa ci si costruisce con la libreria aperta fwi-chain, compresa una pagina per il Comune che dice che cosa ha mosso l'indice."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "fwi-chain", "incendi", "fire-weather-index", "meteo", "python"]
series: "opendata"
project:
  name: "fwi-chain"
  repo: "https://github.com/agent-engineering-studio/fwi-chain"
  docs: "https://agentengineering.it/fwi-chain/"
draft: true
---

Il 14 ottobre 2026, a Montegiordano, sulla costa ionica della Calabria, un calcolo diceva che il bosco era pronto a bruciare come in piena estate: indice 50, la soglia della classe «estremo». Non era vero. Nel mese precedente lì erano caduti fra 35 e 45 millimetri di pioggia. Il calcolo ne aveva visti 9. Rifatto con la pioggia misurata, l'indice scendeva a 26.

Quell'indice si chiama **Fire Weather Index**, FWI. Nella quinta puntata abbiamo visto gli incendi dal satellite, quando ci sono già. Questa puntata parla di prima: di quanto il meteo ha preparato il terreno.

## Il dato in breve

Qui il dato non è un archivio da scaricare. È un calcolo, e il dato vero è il meteo che gli si dà.

Il calcolo lo ha pubblicato nel 1987 il servizio forestale canadese, in un rapporto di C.E. Van Wagner. È usato in molti Paesi. In Europa lo pubblica ogni giorno **EFFIS**, il sistema europeo d'informazione sugli incendi boschivi di Copernicus.

Chiede quattro numeri al giorno, letti a mezzogiorno: la temperatura, l'umidità dell'aria, il vento e la pioggia delle 24 ore precedenti. Chiunque abbia una stazione meteo li ha. Chi non l'ha può prenderli da una fonte aperta. **Open-Meteo** offre un'API senza chiave, gratuita per uso non commerciale fino a 10.000 chiamate al giorno, con il meteo ora per ora dal 1940: è la rianalisi ERA5 di Copernicus, cioè il meteo del passato ricostruito con un modello. Le reti regionali, dove pubblicano le loro stazioni, sono più vicine al posto.

La libreria **fwi-chain** fa solo il calcolo. Non scarica niente, non ha dipendenze, non legge nemmeno l'orologio: il giorno glielo dice chi la usa.

## Che cosa misura davvero

L'indice non misura il fuoco. Misura quanto è secco quello che può bruciare, e quanto il vento lo aiuterebbe.

Tiene tre conti dell'umidità, uno per ogni strato del suolo. Li chiama **codici**. Il primo riguarda gli aghi e le foglie in superficie: si asciuga e si bagna in meno di un giorno. Il secondo lo strato sotto, e ha una memoria di circa 12 giorni. Il terzo lo strato profondo e compatto: ricorda circa 52 giorni. È il codice di siccità.

![Tre curve: dopo una pioggia il codice di superficie risale in pochi giorni, quello profondo resta basso per settimane](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/memory.svg)

*I tre codici dopo una pioggia: la superficie dimentica in fretta, il fondo no. Calcolo di fwi-chain su una stagione costruita, non osservata.*

La parola che conta è **memoria**. Il valore di oggi si calcola da quello di ieri. Per questo la libreria si chiama «catena»: ogni giorno è un anello, e se ne salta uno la catena cambia.

Dai tre codici e dal vento escono altri tre numeri, e l'ultimo è l'FWI. EFFIS lo divide in sei classi, uguali per tutta Europa: basso sotto 11,2, poi moderato, alto da 21,3, molto alto da 38, estremo da 50 e molto estremo sopra 70. L'ultima classe è stata aggiunta nel 2021.

## Dove può ingannare

**La pioggia sbagliata lascia la catena all'estate.** È il caso di Montegiordano. Il meteo veniva da un modello con una maglia di circa 9 chilometri, che non vede i temporali. I codici di siccità scendono solo quando piove: senza quella pioggia erano rimasti a settembre. La libreria rifà gli ultimi giorni con la pioggia misurata, tenendo temperatura, umidità e vento già usati. Dove la misura manca, resta la pioggia di prima: un buco nel dato non è un giorno asciutto.

**Una catena appena partita non dice niente.** Si parte da tre valori standard, gli stessi per tutti. Il codice di siccità ci mette settimane a dimenticarli. In una stagione costruita per la documentazione, ripartire da zero il 1° luglio fa leggere un FWI fino a 48 punti più basso, per settimane. Per questo lo stato va salvato ogni giorno, e la libreria lo consegna invece di nasconderlo.

![Due curve dell'FWI in estate: quella ripartita a luglio resta molto sotto quella che porta lo stato da aprile](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/restart.svg)

*La stessa estate calcolata due volte: con lo stato portato da aprile e ripartendo il 1° luglio. Stagione costruita, non osservata.*

**Uno stato troppo vecchio non è uno stato.** Se il meteo manca per molti giorni, riprendere dal vecchio stato inventa una storia. Limen, il sistema da cui la libreria è nata, aveva un limite: oltre quei giorni si riparte da capo. Spostando il codice nella libreria abbiamo trovato che l'aggiornamento giornaliero teneva lo stato fino al doppio del limite. Con un limite di 7 giorni, uno stato vecchio di 10 passava. Ora c'è una funzione che lo scarta al giorno giusto, e un caso nel banco di prova che lo controlla.

**L'ora conta.** «Mezzogiorno» è quello del sole, che in Italia cade verso le 11 del tempo universale. In Limen, leggendo il meteo a quell'ora invece che un'ora dopo, lo scarto medio dall'FWI di Copernicus è sceso da 3,2 a 1,3 punti in più, e i giorni nella stessa classe sono saliti dal 51 al 56%. È una misura fatta fra il 15 settembre e il 14 ottobre 2026.

**Un'ora che manca non è un'ora asciutta.** Il meteo di un modello arriva ora per ora, e da lì bisogna ricavare la lettura di mezzogiorno. Limen prendeva l'ora più vicina, anche se era lontana: in un caso di prova, le 5 del mattino valevano come mezzogiorno. E sommava la pioggia delle ore che c'erano, così un'ora mancante contava come un'ora senza pioggia. Dalla versione 1.3 la libreria fa questa lettura da sé, e dice sempre quale ora ha letto e quante ore di pioggia mancano. Quanto lontano da mezzogiorno accettare, e quante ore mancanti, lo decide chi la usa: non c'è un valore predefinito.

**Lo stesso numero non vuol dire lo stesso dappertutto.** Un FWI di 30 è un giorno d'agosto qualunque in Sicilia e un giorno raro sulle Alpi. La classe è una convenzione. Per sapere se un valore è insolito in un posto serve la sua storia: la libreria riassume anni di catena in 21 numeri per mese e dice a che punto cade il valore di oggi.

## Che cosa ci costruisci

Si installa con una riga, e non porta con sé nient'altro.

```bash
pip install fwi-chain
```

Con il meteo di mezzogiorno di ogni giorno, e l'ultimo stato salvato, l'aggiornamento è una chiamata:

```python
from datetime import date
from fwi_chain import STANDARD_PARAMS, catch_up, effis_class

# meteo: un NoonObservation per giorno; un giorno senza dato semplicemente non c'è
giorni = catch_up(meteo, date(2026, 7, 20), start=stato_salvato,
                  params=STANDARD_PARAMS, max_gap_days=7)
oggi = giorni[-1]
print(oggi.outputs.fwi, effis_class(oggi.outputs.fwi))   # il numero e la classe EFFIS
salva(oggi.point)                                         # lo stato per domani
```

Sopra questo ci sono tre usi.

**Sapere che cosa ha mosso l'indice.** È la novità di questa versione. Nella serie di prova che accompagna da decenni il calcolo, 48 giorni in Canada nel 1985, il 7 maggio l'indice passa da 21,7 a 52,6. La libreria divide quei 30,9 punti: 18,0 dal vento, salito da 12 a 27 chilometri l'ora; 11,1 dall'aria più secca, dal 33 al 17% di umidità; 0,6 dalla temperatura. E 1,2 dalla memoria: anche con lo stesso meteo del giorno prima l'indice sarebbe salito, perché quello che si sta asciugando continua ad asciugarsi. Le parti, sommate, danno il totale.

![Barre orizzontali: memoria della catena +1,2, vento +18,0, umidità +11,1, temperatura +0,6, pioggia 0](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/blog/what-moved-it.png)

*Che cosa ha mosso l'indice il 7 maggio 1985. Dati: la serie di prova del pacchetto cffdrs, da Van Wagner e Pickett (1985).*

**Una pagina per l'ente.** Il progetto include un **diario del pericolo d'incendio**, in italiano, con il kit grafico della Pubblica Amministrazione. L'ente incolla il meteo di una località, una riga per giorno. La pagina mostra la catena, la classe di ogni giorno e, scelto un giorno, che cosa lo ha mosso. Segna i giorni in cui la catena è ancora in avviamento. Non scarica meteo, non mostra incendi né perimetri, non fa previsioni.

![La pagina del diario: per il 15 luglio 2025 le barre della memoria, del vento, dell'umidità, della temperatura e della pioggia](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/diario-che-cosa-ha-mosso.png)

*Il diario aperto sull'esempio incluso: Gioia del Colle, 15 luglio 2025, l'indice da 46,3 a 66,6, soprattutto per il vento (+25,9 punti). Meteo ricostruito dalla rianalisi ERA5, distribuito da Open-Meteo (CC BY 4.0): un modello, non una stazione.*

**Un assistente AI che non inventa i numeri.** La libreria dà le sue risposte anche come dati, per un assistente come Claude: sono funzioni Python, in `fwi_chain.facts`, come `walk_readings_facts` e `explain_day_facts`. Le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. La regola è una: i numeri vengono dal calcolo; il modello può spiegarli, mai inventarli. Un controllo del testo, `check_answer` in `fwi_chain.check`, trova i numeri inventati, arrotondati male o con l'unità sbagliata, come «27%» dove il vento era a 27 chilometri l'ora. È provato su otto risposte scritte apposta: le quattro corrette passano, nelle quattro sbagliate trova gli errori messi.

## I limiti, detti chiaramente

**Un indice di pericolo non è un'allerta, e non è una previsione di incendi.** Dice quanto facilmente un fuoco partirebbe e correrebbe, non che ce ne sarà uno. In Italia il Dipartimento della Protezione Civile emette ogni giorno un bollettino per provincia, su tre livelli; in Europa il riferimento è EFFIS.

**Non vede il combustibile, la pendenza, l'innesco.** Un prato e una pineta con lo stesso meteo hanno lo stesso indice.

**Non dà le stesse cifre dell'implementazione di riferimento, e fino a ieri dicevamo di sì.** La documentazione sosteneva che la libreria fosse verificata su cffdrs, il pacchetto di riferimento in R, fino a nove cifre decimali. Non era esatto: quei valori erano i nostri. Misurata sui 48 giorni di prova, la differenza arriva a 0,25 punti di FWI. La causa è nota: due costanti stampate in modo diverso nel programma del 1985 e nel rapporto del 1987. Con quelle due costanti cambiate, le cifre coincidono: dalla versione 1.4.0 è un'opzione, per chi vuole le cifre di cffdrs. Il valore predefinito resta il rapporto. La classe di pericolo è la stessa in tutti i 48 giorni. La documentazione è stata corretta, e il confronto ora gira a ogni modifica. I file di prova di cffdrs non stanno più nel repository: sono sotto licenza GPL-2, la libreria è Apache-2.0. Il banco di prova li scarica da un indirizzo fisso e rifiuta un file diverso da quello registrato. Senza rete il confronto risulta «saltato», mai «superato».

![Due curve dell'FWI sovrapposte per 48 giorni e, sotto, la loro differenza, che non supera 0,25 punti](https://raw.githubusercontent.com/agent-engineering-studio/fwi-chain/main/docs/images/blog/against-cffdrs-it.png)

*fwi-chain e cffdrs sugli stessi 48 giorni. Dati: la serie di prova del pacchetto cffdrs.*

**Nessun confronto con un incendio vero, qui.** Il banco di prova dice che il calcolo è fatto bene, non che l'indice colga gli incendi. Quel confronto, con l'FWI di Copernicus e con i perimetri di EFFIS, si fa in Limen.

**Le tabelle della durata del giorno sono quelle canadesi, per 46° di latitudine.** Limen le usa per tutta l'Italia, da 36 a 47 gradi: è un'approssimazione. Lontano da lì vanno sostituite. E la catena non si ferma d'inverno: quando farla ripartire è una scelta di chi la usa.

## Perché ne vale la pena

Il calcolo ha quasi quarant'anni ed è pubblico. Il meteo per alimentarlo è aperto. Quello che mancava era piccolo: una versione che un Comune, una scuola o un programmatore potessero leggere riga per riga, far girare senza installare altro, e interrogare. Non solo «quanto è alto l'indice», ma «perché oggi è più alto di ieri».

Un numero che si spiega da solo si discute meglio di un colore su una mappa.

---

**Per approfondire:** il [sito di fwi-chain](https://agentengineering.it/fwi-chain/), il [codice su GitHub](https://github.com/agent-engineering-studio/fwi-chain), i [sette notebook](https://github.com/agent-engineering-studio/fwi-chain/tree/main/notebooks), il [banco di prova](https://agentengineering.it/fwi-chain/benchmark/), il [diario del pericolo d'incendio](https://github.com/agent-engineering-studio/fwi-chain/tree/main/app) e la pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/fwi-chain/riuso/).

**Partecipa:** hai una stazione meteo, una serie di anni della tua zona, o hai trovato un giorno in cui l'indice non torna? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Il calcolo: Van Wagner C.E. (1987), Development and structure of the Canadian Forest Fire Weather Index System, Forestry Technical Report 35. La serie di prova: pacchetto cffdrs, da Van Wagner e Pickett (1985). Le classi di pericolo: EFFIS, Copernicus. Questo articolo e la libreria non sono affiliati al Canadian Forest Service, a Copernicus o al Dipartimento della Protezione Civile.*
