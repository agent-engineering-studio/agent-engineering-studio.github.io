---
title: "Quanto ha tremato qui? Le mappe di scuotimento dell'INGV"
description: "Decima puntata della rubrica Open Data. Che cosa dice una ShakeMap dell'INGV, quanto ci si può fidare del numero in un punto, dove può ingannare e che cosa ci si costruisce con la libreria aperta ingv-shakemap."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "ingv-shakemap", "ingv", "terremoti", "python"]
series: "opendata"
project:
  name: "ingv-shakemap"
  repo: "https://github.com/agent-engineering-studio/ingv-shakemap"
  docs: "https://agentengineering.it/ingv-shakemap/"
draft: true
---

Il 24 agosto 2016, alle 3:36, la terra ha tremato ad Amatrice. La mappa di scuotimento dell'INGV dice che nel centro del paese l'accelerazione del suolo è arrivata a 0,486 g, quasi metà della forza di gravità. A un chilometro di distanza una stazione, la AMT, ha registrato 0,868 g.

Sono due numeri diversi per lo stesso posto, e sono giusti tutti e due. Uno è uno strumento in un punto. L'altro è una stima su una griglia.

La magnitudo dice quanto è stato grande un terremoto. Non dice quanto ha tremato casa tua. Per questo esiste un secondo dato, pubblico e gratuito, che quasi nessuno guarda: la mappa di scuotimento. È il dato di questa puntata.

## Il dato in breve

L'Istituto Nazionale di Geofisica e Vulcanologia pubblica due cose che qui servono.

La prima è il **catalogo dei terremoti**: ogni scossa con data, magnitudo, profondità ed epicentro. Parte dal 1985 e si aggiorna in continuo.

La seconda è la **ShakeMap**, la mappa di scuotimento. Dopo ogni terremoto significativo l'INGV calcola quanto ha tremato il suolo in ogni punto intorno all'epicentro, su una griglia che di solito ha un passo di circa 900 metri. Per ogni mappa pubblica quattro file: la griglia dei valori, la griglia dell'incertezza, l'elenco delle stazioni usate e una scheda di poche righe con la versione.

Non serve un account né una chiave. I dati del catalogo sono sotto licenza CC BY 4.0: chi li usa cita l'INGV. Il sito delle ShakeMap non dichiara una licenza propria (controllato il 28 novembre 2026): noi citiamo l'INGV allo stesso modo.

Due limiti da conoscere subito. **Non tutti i terremoti hanno una mappa**: le due scosse di Colfiorito del 26 settembre 1997, di magnitudo 5,8 e 5,6, sono nel catalogo ma la mappa non c'è. E **l'INGV pubblica solo l'ultima versione** di ogni mappa: quando esce la quinta, la quarta non si trova più.

![Mappa del Tirreno meridionale e della Sicilia colorata secondo l'accelerazione di picco del terremoto del 23 ottobre 2026](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/pga-light.png)

*La ShakeMap del terremoto di magnitudo 5,5 del 23 ottobre 2026 nel Tirreno meridionale. Dati: INGV.*

## Che cosa misura davvero

Il numero principale si chiama **accelerazione di picco**, in sigla PGA. È la spinta più forte che il suolo ha dato durante la scossa. Si misura in **g**, la forza di gravità: 1 g è la spinta che ti tiene a terra. A Ustica, il 23 ottobre 2026, la mappa dà 0,014 g. Ad Amatrice, quella notte, 0,486 g: trentaquattro volte tanto.

La mappa dà anche la velocità di picco e l'**intensità**, il numero che descrive gli effetti: 8,5 ad Amatrice.

Come nasce il numero? Da due ingredienti. Dove c'è una stazione che ha registrato, c'è una misura. Dove non c'è, c'è un **modello**: una formula che dice quanto si attenua la scossa allontanandosi dall'epicentro, corretta con le stazioni vicine. La mappa cuce le due cose in una superficie liscia.

Quindi una ShakeMap non è un elenco di misure. È una stima, più sicura vicino alle stazioni e meno lontano. L'INGV lo dice in modo esplicito: nel secondo file c'è, punto per punto, quanto è incerta la stima.

Abbiamo confrontato la mappa con le registrazioni. Per cinque terremoti noti (L'Aquila 2009, Emilia 2012, Amatrice e Norcia 2016, Tirreno 2026) abbiamo letto la mappa nel punto di ognuna delle 119 stazioni che avevano registrato, in una finestra intorno all'epicentro.

![Grafico: l'accelerazione letta sulla mappa nel punto di ogni stazione contro quella registrata dalla stazione, per 119 stazioni di cinque terremoti](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/records-it.png)

*Ogni punto è una stazione. Sulla linea continua mappa e registrazione coincidono; le linee tratteggiate sono il doppio e la metà. Dati: ShakeMap INGV.*

Tutte le 119 stazioni stanno tra la metà e il doppio della registrazione. Ma non sulla linea. La distanza tipica va da un 5% a L'Aquila a un 39% nel Tirreno. E gli scarti più grandi sono proprio dove ha tremato di più: la AMT di Amatrice, 0,868 g registrati e 0,514 g sulla mappa nello stesso punto; la AQV dell'Aquila, 0,657 contro 0,421.

## Dove può ingannare

Leggere questi file in un programma ha insegnato qualche lezione.

**L'accelerazione è scritta in percento di g, non in g.** Nel file, ad Amatrice, c'è scritto 48,58. Vuol dire 0,4858 g. Chi lo legge come «48 g» sbaglia di cento volte, e nessun errore lo avvisa. Nel nostro confronto, un lettore che fa questo errore dà valori da 98 a 139 volte la registrazione.

**L'incertezza non è in g: è un fattore.** Il file dell'incertezza dà per Amatrice 0,55. Non vuol dire «0,486 più o meno 0,55»: verrebbe un'accelerazione negativa. È l'incertezza sul logaritmo, cioè un fattore: il valore vero sta, 68 volte su 100, tra 0,281 e 0,840 g. Quasi il triplo da un capo all'altro.

**Lontano dalle stazioni l'intervallo si allarga.** Nel terremoto dell'Emilia del 20 maggio 2012, Mirandola aveva una stazione a un chilometro: la stima è 0,248 g, tra 0,155 e 0,396. Finale Emilia aveva la stazione più vicina a 19 chilometri: 0,275 g, tra 0,143 e 0,529. Il numero al centro è simile. La fiducia no.

**La mappa cambia, e quella di prima sparisce.** La mappa del terremoto del 23 ottobre 2026 è alla quinta elaborazione: l'ultima è del 18 novembre, 26 giorni dopo la scossa. Quella di Norcia del 2016 è stata rielaborata il 17 novembre 2026, dieci anni dopo. E tutte e cinque le mappe che abbiamo studiato sono ancora marcate «automatica»: nessun sismologo le ha riviste, nemmeno la più vecchia.

**«Non calcolato» non vuol dire «zero».** Fuori dalla mappa, o per un terremoto senza mappa, non c'è un numero. Un programma distratto ci scrive zero, cioè «qui non ha tremato». È la stessa trappola che abbiamo trovato nei radar della pioggia e nelle mappe delle alluvioni.

## Che cosa ci costruisci

**[ingv-shakemap](https://agentengineering.it/ingv-shakemap/)** è una libreria Python aperta, con licenza Apache-2.0, che legge questi file e ne evita le trappole.

```bash
pip install ingv-shakemap
```

Ecco che cosa ha sentito Amatrice, e quanto fidarsi:

```python
import asyncio
from ingv_shakemap import IngvClient, find_place, trust_at

async def main() -> None:
    amatrice = find_place("Amatrice")[0]             # il centro del Comune, per nome
    async with IngvClient() as ingv:
        mappa = await ingv.shakemap(7073641)         # il terremoto del 24 agosto 2016
        incertezza = await ingv.uncertainty(7073641)
        stazioni = await ingv.stations(7073641)
    t = trust_at(mappa, amatrice.longitude, amatrice.latitude,
                 uncertainty=incertezza, stations=stazioni, radius_km=20)
    print(t.pga_g, t.pga_low_g, t.pga_high_g)        # 0,486 g, tra 0,281 e 0,840
    print(t.nearest_station_km, t.stations_within)   # stazione a 1,0 km; 7 entro 20 km
    print(t.map_version, t.map_status)               # versione 1, automatica

asyncio.run(main())
```

La risposta non ha un'etichetta come «affidabile» o «scarso». Un'etichetta ha bisogno di una soglia, e una soglia dipende da che cosa ci fai con il numero. La libreria dà i numeri dell'INGV; il giudizio resta a chi li usa.

**Lo stesso paese in più terremoti.** Amatrice ha tremato per L'Aquila nel 2009, il 24 agosto 2016 e di nuovo il 30 ottobre 2016. Quale scossa è stata la più forte, lì?

![Amatrice in tre terremoti: per ognuno la stima dell'accelerazione e l'intervallo che la contiene 68 volte su 100](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/amatrice-it.png)

*Il punto è la stima, il tratto è l'intervallo. Dati: ShakeMap INGV.*

La mappa dice 0,486 g per agosto e 0,452 g per ottobre. Ma i due intervalli si sovrappongono quasi del tutto: queste mappe non bastano a dire quale delle due ha scosso di più il paese. L'Aquila, con 0,048 g, è chiaramente sotto.

**Una pagina per un Comune.** Nel repository c'è una pagina in italiano, in Docker: un Comune, un terremoto alla volta, che cosa ha sentito il centro abitato, quanto fidarsi, e il confronto con i terremoti precedenti. È stretta apposta: niente danni, niente frane, niente rischio, niente allerta.

![La pagina per il Comune di Amatrice: a sinistra la mappa con il paese, l'epicentro e le stazioni; a destra il valore, l'intervallo e la stazione più vicina](https://raw.githubusercontent.com/agent-engineering-studio/ingv-shakemap/main/docs/images/page-amatrice.jpg)

*La pagina, aperta su Amatrice per il terremoto del 30 ottobre 2016. Dati: INGV; mappa di sfondo © OpenStreetMap.*

**Le versioni, conservate.** La libreria tiene sul disco ogni versione di una mappa che scarica, in una cartella per versione. E ha una funzione che dice che cosa è cambiato tra due versioni per i tuoi punti: quali sono entrati sopra una soglia, quali ne sono usciti. Un limite, detto subito: questa funzione è provata su coppie di mappe costruite apposta. Una coppia vera non l'avevamo, proprio perché l'INGV aveva già sostituito le versioni vecchie.

**Un assistente AI che non scambia le unità.** Per un assistente come Claude la libreria ha funzioni Python, in `ingv_shakemap.facts`, come `place_facts` e la classe `Facts`. Le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. La regola è una: i numeri vengono dai dati, un modello può spiegarli, mai inventarli. Un controllo, `check_facts` in `ingv_shakemap.check`, rilegge il testo e trova i numeri inventati, arrotondati male o con l'unità sbagliata, come «48,6 g» al posto di 48,6 percento di g. È provato su 21 testi, 13 scritti a mano e 8 scritti dalla libreria stessa: in tutti trova esattamente gli errori messi apposta, e nessuno in quelli corretti.

## I limiti, detti chiaramente

**Non misura i danni e non è un'allerta.** Lo scuotimento non è il danno: dipende dagli edifici, che la mappa non conosce. Dopo un terremoto valgono le indicazioni del Dipartimento della Protezione Civile e del Comune.

**Un Comune qui è un punto.** La libreria legge il valore nel centro abitato sede del municipio. Amatrice ha decine di frazioni: possono aver tremato in modo diverso.

**Il confronto con le stazioni non è una prova indipendente.** Le stazioni sono i dati con cui la mappa è stata costruita. Il confronto dice che la libreria legge bene il file, e quanto un punto della griglia dista da uno strumento. Non dice se la mappa è giusta *tra* le stazioni: lì non c'è una registrazione con cui confrontarla.

**Il controllo dei testi sa quali numeri esistono, non di che cosa si parla.** «Intensità 9» ad Amatrice passa, perché 9,4 è un numero vero: sono i chilometri dall'epicentro. E nessun modello ha ancora risposto alle domande del nostro insieme di prova: per ora verifica il controllo, non un assistente.

**Una mappa può cambiare dopo che l'hai letta.** Per questo ogni risposta della libreria porta la versione e lo stato della mappa da cui viene.

## Perché ne vale la pena

Dopo un terremoto si parla di magnitudo. Ma la domanda di un sindaco, di un tecnico comunale, di chi abita in un paese è un'altra: quanto ha tremato qui?

La risposta dell'INGV esiste, è pubblica, ed è onesta: un numero, con accanto quanto è incerto e quali stazioni lo sostengono. Il lavoro di questa libreria è non perdere quella onestà per strada: non scambiare l'unità, non leggere l'incertezza al contrario, non scrivere zero dove nessuno ha calcolato, non dimenticare la versione.

Due proposte all'INGV, da chi usa questi dati con gratitudine: tenere in linea anche le versioni precedenti di ogni mappa, e scrivere una licenza sul sito delle ShakeMap. Con la prima, chiunque potrebbe dire che cosa è cambiato in una revisione. Con la seconda, un ente saprebbe con certezza come riusarle.

---

**Per approfondire:** il [sito di ingv-shakemap](https://agentengineering.it/ingv-shakemap/), il [codice su GitHub](https://github.com/agent-engineering-studio/ingv-shakemap), i [quattro notebook](https://github.com/agent-engineering-studio/ingv-shakemap/tree/main/notebooks), il [benchmark dei cinque terremoti](https://agentengineering.it/ingv-shakemap/benchmark/) e la pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/ingv-shakemap/riuso/).

**Partecipa:** hai trovato una trappola in questi dati, o conservi versioni vecchie di una ShakeMap? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Terremoti e ShakeMap © Istituto Nazionale di Geofisica e Vulcanologia (INGV); i dati di terremoti.ingv.it sono sotto CC BY 4.0. Elenco dei Comuni da GeoNames, CC BY 4.0. Questo articolo e la libreria non sono affiliati all'INGV.*
