---
title: "Il fiume è alto? La portata dei fiumi secondo Copernicus, e l'alluvione che il modello non vede"
description: "Ottava puntata della rubrica Open Data. Che cosa misura GloFAS, il modello dei fiumi di Copernicus, dove può ingannare e che cosa ci si costruisce con la libreria aperta glofas-ewds. Con un limite misurato su 41 alluvioni italiane: le piene lampo non ci sono."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "glofas-ewds", "copernicus", "alluvioni", "fiumi", "python"]
series: "opendata"
project:
  name: "glofas-ewds"
  repo: "https://github.com/agent-engineering-studio/glofas-ewds"
  docs: "https://agentengineering.it/glofas-ewds/"
draft: true
---

Il 16 maggio 2023, a Faenza, il modello dei fiumi di Copernicus dà al Lamone 162,7 metri cubi al secondo. La piena che quel modello si aspetta una volta ogni vent'anni, in quel punto, è 112,1. L'alluvione della Romagna nel modello c'è, ed è enorme.

Il 15 settembre 2022, a Senigallia, il Misa esce dagli argini dopo poche ore di temporale. Lo stesso modello, in quei giorni, dà al Misa **0,4 metri cubi al secondo**. La piena che si aspetta una volta ogni due anni, lì, è 33,4. Quell'alluvione nel modello non c'è.

Questa puntata parla di un dato aperto che risponde bene a una domanda, «il fiume è alto?», e male a un'altra. Sapere quale delle due si sta facendo è tutto.

## Il dato in breve

Il dato si chiama **GloFAS**, Global Flood Awareness System. Lo produce il servizio Copernicus per la gestione delle emergenze. Per ogni fiume del mondo calcola la **portata**: quanta acqua passa in un secondo, in metri cubi.

Esce ogni giorno, con la previsione per i giorni seguenti. Lo storico parte dal 1979. Si scarica dall'**Early Warning Data Store**, l'archivio di Copernicus per le allerte: serve un account gratuito, bisogna accettare la licenza di ogni raccolta di dati una volta sola, e ogni richiesta aspetta in coda, spesso alcuni minuti.

C'è una seconda porta, senza account. Il servizio **Open-Meteo** distribuisce gli stessi numeri, punto per punto, senza chiave. È un servizio terzo, con una sua licenza (CC BY 4.0, uso non commerciale) e un tetto di 10.000 chiamate al giorno. Il suo storico parte dal 1° gennaio 1997. La fonte ufficiale resta Copernicus.

Le soglie di piena, cioè la portata attesa una volta ogni 2, 5 e 20 anni, non stanno nell'archivio. Le pubblica il centro meteorologico europeo ECMWF, in tre file pubblici da 173 megabyte l'uno.

Chi pubblica dati ricavati da GloFAS deve scriverlo: «Contiene informazioni modificate del Copernicus Emergency Management Service».

## Che cosa misura davvero

GloFAS non misura niente. È un **modello**: prende la pioggia, la fa scorrere su una mappa del terreno e calcola quanta acqua arriva in ogni punto. Nessuno strumento è nel fiume.

La mappa è una **griglia**: quadrati di 0,05 gradi, circa 5 chilometri di lato. Per ogni quadrato, che qui chiamiamo cella, il modello dà un numero al giorno: la portata **media** di quel giorno.

Da qui la prima regola. Un numero da solo non dice niente. Il 27 novembre 2026 il modello dà 10,7 metri cubi al secondo al Lamone a Faenza e 1.526,6 al Po vicino a Ferrara. Quale dei due è alto? La libreria confronta ogni fiume con la sua storia. A Faenza quei 10,7 sono più alti di 86 giorni su 100 degli ultimi cinque anni, e valgono 0,76 volte la portata alta ordinaria del Lamone, che è 14. A Ferrara i 1.526,6 valgono 0,52 volte quella del Po. Era più alto il Lamone.

La seconda regola riguarda le soglie. Per la cella del Lamone a Faenza la piena da 2 anni è 49,2 metri cubi al secondo, quella da 5 anni 76,6, quella da 20 anni 112,1. Sono soglie del mondo del modello, non del fiume vero: servono a leggere i numeri del modello, non a confrontarli con un idrometro.

## Dove può ingannare

**La cella sotto il paese non è il fiume.** Sul Toce, vicino a Candoglia, la cella sotto il punto porta 16 metri cubi al secondo. Quella accanto, a ovest, ne porta 147. Stesso fiume, cinque chilometri, un fattore nove. La libreria cerca il fiume fra le celle intorno a un luogo, usando la piena da 2 anni di ogni cella.

![Una griglia di 49 celle intorno al Toce vicino a Candoglia: la cella sotto il punto vale 16, quella accanto 147](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/cells-light.png)

*Un fiume, 49 celle. In ogni cella la portata alta ordinaria del Toce vicino a Candoglia, da novembre 2024 a ottobre 2026. Dati: GloFAS 4, Copernicus Emergency Management Service, via Open-Meteo.*

Anche questa ricerca può sbagliare. Cerca il fiume più grande entro 10 chilometri. A Campi Bisenzio trova l'Arno, che passa 5 chilometri più a sud con una piena da 2 anni di 349,9. Il Bisenzio, sotto il paese, ne ha 32,4. Per questo la libreria dice sempre a che distanza ha trovato il fiume, e accetta un raggio più stretto.

**Due servizi chiamano la stessa cella con due nomi.** I numeri che Open-Meteo restituisce per un punto sono quelli che Copernicus etichetta una cella più a est. L'abbiamo misurato su 28 punti in Italia: con lo spostamento coincidono 28 su 28, senza zero su 28. Sul Toce sono 2 metri cubi al secondo contro 22. Nessun errore lo segnala. La libreria lo ricontrolla ogni settimana sui servizi veri.

**La media di un giorno non contiene una piena lampo.** Abbiamo preso 41 alluvioni italiane note, dal 2000 al 2024, e per ognuna abbiamo chiesto: nei giorni dell'alluvione, nella cella del fiume, il modello ha raggiunto la sua piena da 2 anni? Per le alluvioni da piogge di più giorni la risposta è sì in **25 casi su 28**. Per quelle da temporali di poche ore, in **4 su 13**.

![Due grafici affiancati: il Lamone a Faenza a maggio 2023 supera la piena da 20 anni, il Misa a Senigallia a settembre 2022 resta piatto sotto la piena da 2 anni](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/blog/two-floods-it.png)

*A sinistra giorni di pioggia su tutta la Romagna, a destra poche ore di temporale su un bacino piccolo. Dati: GloFAS 4, Copernicus Emergency Management Service, via Open-Meteo; soglie ECMWF.*

A Senigallia il fiume nel modello c'è: nella stessa cella l'alluvione del 3 maggio 2014 vale 41,2, cioè 1,23 volte la soglia. È quel temporale a mancare. Una media giornaliera, su una cella di 5 chilometri, alimentata da una pioggia ancora più grossolana, non può contenere poche ore di nubifragio su un bacino piccolo. E nessuna soglia trova un'alluvione che nei dati non c'è.

![Un grafico con 41 punti: quelli blu, piogge di più giorni, stanno quasi tutti sopra la linea della piena da 2 anni; quelli arancioni, temporali di poche ore, quasi tutti sotto](https://raw.githubusercontent.com/agent-engineering-studio/glofas-ewds/main/docs/images/blog/floods-it.png)

*Ogni punto è un'alluvione nota. Sopra la linea, il modello la contiene. Dati come sopra.*

**Una sola previsione sopra soglia è l'allarme più debole che esista.** La previsione di GloFAS non è una: sono 51 scenari, calcolati ogni giorno con un meteo leggermente diverso. Tre scenari sopra la piena da 2 anni e quaranta scenari sopra sono notizie diverse. La libreria li conta, e conta per quanti giorni di fila la previsione ha detto la stessa cosa. Se in archivio c'è una sola previsione, la risposta è «non noto», non zero.

## Che cosa ci costruisci

La libreria si installa con una riga. Due comandi bastano per il fiume di un paese, senza account.

```bash
pip install "glofas-ewds[netcdf]"
glofas-ewds init --place "Faenza,11.88,44.29"   # trova il fiume, scarica i dati
glofas-ewds facts faenza --about forecast       # il picco previsto, con fonte ed età
```

Il primo comando scarica una volta le soglie ufficiali, circa 520 megabyte, trova la cella del fiume e scarica cinque anni di storia e la previsione. Tutto resta sul disco. Da Python:

```python
from glofas_ewds import Facts, Store, local, trust

cartella = local.data_folder()
soglie = local.download_thresholds(cartella)                 # 520 MB, una volta
luogo = local.locate("Senigallia", 13.215, 43.713, soglie)   # la cella del fiume
local.fill_from_open_meteo([luogo], years=5)                 # storia e previsione
Store(cartella).save(luogo)

trust(luogo.river).level                    # 'poor': fiume piccolo, fiducia scarsa
Facts(Store(cartella)).forecast("senigallia")   # picco, giorno, scenari, età del dato
```

Per ogni fiume la libreria dà un **livello di fiducia**, con il conto delle alluvioni note dietro. Su un fiume piccolo come il Misa dice «scarsa», e scrive il perché: sui fiumi di quella taglia il modello ha visto 5 piene su 5 da piogge lunghe e 4 su 11 da temporali.

C'è una **pagina per il sito di un Comune**, in italiano e in inglese, costruita con Bootstrap Italia: il fiume più vicino, la portata rispetto alla sua storia, il picco previsto. Legge dati già scaricati, perché una pagina pubblica non può aspettare la coda di Copernicus, e dice per prima cosa quanto sono vecchi. Si avvia con `docker compose up`.

E c'è la parte per gli **assistenti di intelligenza artificiale**. La regola è una: i numeri vengono dai dati, un modello può spiegarli, mai inventarli. La classe `Facts`, in `glofas_ewds.facts`, risponde solo con numeri calcolati, ognuno con la fonte e l'età. Le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. Un controllo, `Facts.check_text`, rifiuta un testo che contiene numeri assenti dai dati. Lo abbiamo messo alla prova su 15 errori scritti apposta: trova i 10 numeri inventati o arrotondati male, e nessuno dei 5 numeri veri attribuiti alla cosa sbagliata.

Quattro [notebook](https://github.com/agent-engineering-studio/glofas-ewds/tree/main/notebooks), salvati con i risultati, rifanno tutto questo passo per passo.

## I limiti, detti chiaramente

Il conto delle 41 alluvioni è fatto sulla **rianalisi**: il modello rifatto girare con il meteo conosciuto dopo. Dice che cosa il modello può contenere di un evento. Non dice che cosa era stato previsto in quei giorni: per saperlo serve l'archivio delle previsioni passate, e non l'abbiamo ancora usato.

Le alluvioni sono 41, tutte italiane, e solo tre al Sud. Sono poche: si leggono i conti, non le percentuali.

Il modello non conosce le dighe. Due delle tre piene lunghe mancate per poco sono sul Tevere, a 0,86 della soglia, e sull'Adige, a 0,85: due fiumi regolati a monte.

Nessuno ha ancora misurato quanto spesso un picco confermato da molti scenari è seguito da un'alluvione vera. Il conto degli scenari serve a ordinare gli allarmi, non a dare una probabilità.

E soprattutto: una portata di un modello **non è un'allerta**. L'allerta ufficiale è il bollettino della protezione civile. Su un torrente, quando piove forte, questo dato può restare fermo mentre l'acqua è già in strada.

## Perché ne vale la pena

Per un grande fiume e una pioggia di più giorni, GloFAS è un buon testimone: 16 piene su 18. È aperto, copre tutto il mondo e dà una settimana di anticipo. Un Comune sul Po o sull'Arno può guardarlo ogni mattina.

Per un torrente, vale la cosa opposta, ed è utile altrettanto: sapere che lì questo dato non basta, e che servono la pioggia del radar e le soglie di pioggia delle puntate precedenti.

Un dato che dice dove non vede è più utile di uno che sembra vedere dappertutto.

---

**Per approfondire:** [il repository](https://github.com/agent-engineering-studio/glofas-ewds), [la documentazione](https://agentengineering.it/glofas-ewds/), [le 41 alluvioni una per una](https://agentengineering.it/glofas-ewds/benchmark/), [i notebook](https://github.com/agent-engineering-studio/glofas-ewds/tree/main/notebooks).

**Partecipa:** [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Portate: GloFAS, Copernicus Emergency Management Service, licenza CEMS-FLOODS; distribuite anche da Open-Meteo (CC BY 4.0). Soglie: GloFAS v4 flood thresholds, ECMWF. Contiene informazioni modificate del Copernicus Emergency Management Service 2026.*
