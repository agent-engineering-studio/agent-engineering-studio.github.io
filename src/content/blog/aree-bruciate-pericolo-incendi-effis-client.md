---
title: "Quanto è bruciato davvero: le aree percorse dal fuoco e il pericolo incendi nei dati EFFIS"
description: "Sesta puntata della rubrica Open Data. Che cosa misurano i perimetri delle aree bruciate e l'indice di pericolo incendi di EFFIS, dove possono ingannare e che cosa ci si costruisce con la libreria aperta effis-client, compresa una pagina per il sito del Comune."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "effis-client", "copernicus", "effis", "incendi", "fwi", "python"]
series: "opendata"
project:
  name: "effis-client"
  repo: "https://github.com/agent-engineering-studio/effis-client"
  docs: "https://agentengineering.it/effis-client/"
draft: true
---

Nel 2026, tra la Basilicata e i suoi dintorni, sono bruciati **50.277 ettari**. Oppure **15.488**. I due numeri vengono dallo stesso servizio pubblico, sullo stesso riquadro di territorio, letti lo stesso giorno. Cambia solo l'elenco da cui si leggono.

Nella puntata scorsa abbiamo visto **dove il satellite ha visto il fuoco**, con i punti caldi della NASA. Quella puntata si chiudeva con una promessa: la verità a terra, cioè le aree bruciate. Questa sesta puntata la mantiene, e scopre che la verità a terra ha due versioni.

## Il dato in breve

Il dato è di **EFFIS**, il Sistema europeo di informazione sugli incendi boschivi. Fa parte di Copernicus, il programma europeo di osservazione della Terra, ed è gestito dal Centro comune di ricerca della Commissione europea.

EFFIS pubblica due cose che qui ci servono. La prima sono i **perimetri delle aree bruciate**: per ogni incendio mappato, il contorno sul terreno, la data di inizio e gli ettari. La seconda è l'**indice meteorologico di pericolo incendi**, una mappa al giorno su tutta l'Europa.

I dati sono aperti, con licenza CC BY 4.0: basta citare la fonte. Non serve un account né una chiave. I perimetri si aggiornano durante la stagione: il 28 novembre 2026 gli incendi più recenti nel riquadro erano del 18 e del 28 ottobre, secondo l'elenco. Le mappe del pericolo vanno dal 31 maggio 2024 fino a dopodomani.

Il servizio che li distribuisce non è documentato bene e sbaglia in silenzio. La libreria **effis-client** nasconde questi problemi e dice, per ogni numero, da dove viene.

## Che cosa misura davvero

Un **perimetro** nasce da immagini di satellite: dopo l'incendio, il terreno bruciato si vede, e qualcuno ne traccia il contorno. Gli ettari sono quelli dichiarati da EFFIS: la libreria non li ricalcola.

L'elenco più ricco dice anche il Comune, che cosa è bruciato e quando la riga è stata rivista l'ultima volta. A Matera EFFIS elenca **5 incendi**, 421 ettari in tutto: 129 nel 2020, 160 nel 2023, 16 nel 2024 e 116 in due incendi nel 2026. Di quegli ettari il 43% erano aree agricole e il 30% arbusteto e bosco rado.

![Gli ettari bruciati a Matera anno per anno: 129 nel 2020, 160 nel 2023, 16 nel 2024, 116 nel 2026; negli altri anni nessun incendio in elenco](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/matera-anni-it.png)

*Gli ettari bruciati a Matera, come li elenca EFFIS. Un anno vuoto non ha incendi nell'elenco: non vuol dire che non sia bruciato niente. Dati: EFFIS, Copernicus EMS, CC BY 4.0.*

L'**indice di pericolo** si chiama FWI, Fire Weather Index. È un numero calcolato dal meteo: temperatura, umidità, vento e pioggia dei giorni passati. Dice quanto sarebbe facile per un fuoco partire e correre, non se un fuoco c'è. EFFIS lo divide in **sei classi ufficiali**, uguali in tutta Europa: basso sotto 11,2, poi moderato, alto da 21,3, molto alto da 38, estremo da 50, molto estremo da 70.

A Matera abbiamo letto l'indice un giorno ogni tre, da giugno a ottobre 2026: 51 giorni. In 15 era molto alto, in 14 alto, in 10 estremo, in 7 molto estremo. Solo in 5 era basso o moderato. Il massimo, 77,0, è del 30 agosto.

## Dove può ingannare

**Due elenchi non contano gli stessi incendi.** Lo stesso server pubblica le aree bruciate due volte. Un elenco parte dal 2012 e ha solo incendi grandi: il più piccolo è di 73 ettari. L'altro parte dal 2016, arriva fino a un ettaro e porta il Comune. Sul nostro riquadro, nel 2026, il primo ha 158 perimetri e 50.277 ettari, il secondo 203 perimetri e 15.488 ettari. Dei 203, solo 62 toccano un perimetro dell'altro elenco iniziato negli stessi giorni. Dei 158, ben 99 non ne toccano nessuno, e uno di questi è di 882 ettari. Dove tutti e due mappano lo stesso incendio, non concordano sulla misura: per il più grande, 3.455 ettari contro 4.271. 

Il totale più alto non è più fuoco. Sulla cima dell'Etna il primo elenco ha **255 «aree bruciate»** tra il 2012 e il 2026, 135.917 ettari in tutto. La più grande, 8.924 ettari, è del 16 febbraio 2021: pieno inverno, e piena eruzione. Il secondo elenco, lì, ha 6 incendi, sui versanti con i boschi. A Stromboli sono 18 contro 3. Il primo elenco conta anche il calore della lava, come i punti caldi della puntata scorsa. Nessuno a EFFIS ce lo ha confermato: è quello che mostrano le sue righe. Nell'altro verso, al primo elenco mancano 1.501 incendi italiani del 2026 che il secondo ha, ma sono piccoli: in mediana 8 ettari. Per sapere quanta vegetazione è bruciata si legge il secondo. E ogni numero deve dire da quale elenco viene.

![Ettari bruciati per anno nello stesso riquadro secondo i due elenchi: il primo è sempre più alto, nel 2026 oltre 50.000 ettari contro circa 15.000](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/due-layer-it.png)

*Lo stesso riquadro (Basilicata e dintorni), i due elenchi di EFFIS. Dati: EFFIS, Copernicus EMS, CC BY 4.0.*

**Una mappa di zeri non è un giorno calmo.** Se si chiede il pericolo di un giorno che il servizio non ha, la risposta non è un errore: è una mappa tutta a zero. Letta così com'è, dice «nessun pericolo». Succede per i giorni oltre dopodomani, e per tutti quelli prima del 31 maggio 2024, anche se il servizio dichiara di partire dal 2018. La libreria risponde «non disponibile», mai zero.

**La colonna della data cambia nome.** Lo stesso elenco si può scaricare in più formati. In uno la data di inizio si chiama `initialdate`, in un altro `FIREDATE`, in un terzo `initialdat`: il formato taglia i nomi a dieci lettere. Chi filtra per data con il nome sbagliato non riceve un errore: riceve zero incendi. È successo anche a noi. La versione 0.2.0 di questa libreria, su un file vero, scartava tutte le righe. Lo abbiamo scoperto solo provando su un file scaricato da EFFIS, non su uno costruito da noi.

**Una riga cambia nel tempo.** Nell'elenco più ricco ogni incendio ha la data dell'ultima revisione. Per gli incendi di questa stagione arriva dopo 3 giorni. Per quelli del 2017 arriva, in mediana, 1.648 giorni dopo: le stagioni passate vengono rifatte. Un numero letto oggi può essere diverso tra un anno.

**Un anno vuoto non è un anno senza incendi.** EFFIS dichiara che sotto i 30 ettari mappa solo una parte degli incendi. Nel nostro riquadro il 59% dei perimetri sta sotto quella soglia: sono quelli visti, non tutti. E a Gioia del Colle l'elenco non ha nessun incendio. Non è la prova che non ce ne siano stati.

Abbiamo messo queste trappole in un banco di prova: dodici controlli su risposte vere del servizio, salvate una volta. La libreria ne passa 12. Uno script scritto con cura, ma senza conoscere le trappole, ne passa 7. I cinque che sbaglia non danno errore: danno un numero sbagliato.

## Che cosa ci costruisci

L'installazione è una riga: `pip install "effis-client[raster]"`.

```python
import httpx
import effis_client as effis

async with httpx.AsyncClient(timeout=60) as client:
    fatti = effis.Facts(client)
    # Gli incendi che EFFIS assegna a un Comune, anno per anno.
    await fatti.burnt_areas(municipality="Matera")
    # Il pericolo ufficiale di oggi e dei due giorni seguenti, in un punto.
    await fatti.danger(16.6043, 40.6664)
    # Un incendio, e il pericolo degli otto giorni che lo hanno preceduto.
    await fatti.fire_context_of("740998")
```

L'ultima riga è la cosa nuova: unisce le due metà del dato. Prendiamo l'incendio partito vicino a Matera il 13 settembre 2026, 67 ettari. Nei giorni prima il pericolo ufficiale era molto alto dal 6 al 9 settembre, estremo il 10 con un indice di 59,7, alto l'11. Il 12 è sceso a 7,8, basso. Il giorno dell'incendio era di nuovo alto, 30,5. La scheda dice anche quante richieste ha fatto per saperlo: 22.

![L'indice di pericolo negli otto giorni fino all'incendio del 13 settembre 2026: molto alto per quattro giorni, estremo il 10, alto l'11, basso il 12, alto il 13](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/blog/contesto-incendio-it.png)

*Il pericolo ufficiale al centro del perimetro, giorno per giorno. Dati: EFFIS, Copernicus EMS, CC BY 4.0.*

Per un **Comune** c'è una pagina pronta, che parte con Docker e una riga di configurazione. Mostra il pericolo ufficiale di oggi e dei due giorni seguenti, gli ettari bruciati anno per anno, la mappa, che cosa è bruciato e fin dove arriva l'elenco. È stretta apposta: niente punti caldi, nessun rischio calcolato, nessuna allerta.

![La pagina per il Comune di Matera: il pericolo ufficiale di tre giorni, gli ettari bruciati per anno, la mappa dei perimetri, l'elenco degli incendi e quanto fidarsi](https://raw.githubusercontent.com/agent-engineering-studio/effis-client/main/docs/images/demo-comune.png)

*La pagina per il sito di un Comune. Dati: EFFIS, Copernicus EMS, CC BY 4.0; mappa di sfondo © OpenStreetMap.*

Per chi usa un **assistente AI** le letture sono metodi della classe `Facts`, in `effis_client.facts`. Le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. La regola è una: i numeri vengono dai dati. Un modello può spiegarli, non inventarli. Un controllo, `check_text` in `effis_client.check`, rilegge un testo e dice quali numeri non sono nei dati. L'abbiamo misurato su risposte scritte a mano, giuste e sbagliate. Vede il numero inventato. Non vede il numero vero detto della cosa sbagliata: una risposta con 3 numeri sbagliati su 6 passa il controllo, perché tutti e tre stanno da qualche parte nella scheda. Un testo su un incendio va ancora riletto da una persona.

## I limiti, detti chiaramente

La classe di pericolo è una classe del **meteo**. Non dice che cosa può bruciare in un posto, e non è un'allerta: l'allerta è quella della protezione civile regionale.

La scheda di un incendio arriva solo fino al 31 maggio 2024. Per l'incendio di Matera del 23 agosto 2020 tutti gli otto giorni sono «non disponibili». E il pericolo del meteo non spiega da solo un incendio: il 12 settembre era basso, il 13 è bruciato.

Per gli incendi piccoli il riferimento non è EFFIS: è il catasto delle aree percorse dal fuoco, che la legge 353 del 2000 chiede ai Comuni.

Limen, la piattaforma che usa questi dati per verificare le sue previsioni sugli incendi, oggi legge il primo elenco, quello che conta anche la lava. È una scelta da cambiare, e lo diciamo qui. Il secondo elenco però parte dal 2016, e per i suoi incendi non abbiamo trovato una superficie misurata da qualcun altro con cui confrontarlo.

Il banco di prova è piccolo: dodici controlli, tutti intorno a Matera. Misura se leggiamo bene il servizio, non se EFFIS ha mappato bene un incendio. E il controllo sui testi è provato solo su risposte scritte a mano: come se la cava un modello vero non l'abbiamo ancora misurato.

## Perché ne vale la pena

Chiedere «quanto è bruciato» sembra una domanda con una risposta sola. Il dato pubblico ne dà due, perché i due elenchi contano cose diverse. Il guaio è usarne uno senza sapere che esiste l'altro.

Un Comune che apre questa pagina non riceve un'allerta. Riceve la storia degli incendi mappati nel suo territorio, il pericolo ufficiale di oggi, e accanto a ogni numero quanto fidarsi.

Il capitolo sugli incendi continua con l'indice di pericolo calcolato in proprio dal meteo.

---

**Per approfondire:** il [sito di effis-client](https://agentengineering.it/effis-client/), il [codice su GitHub](https://github.com/agent-engineering-studio/effis-client), il [banco di prova](https://agentengineering.it/effis-client/benchmark/), i [quattro notebook](https://github.com/agent-engineering-studio/effis-client/tree/main/notebooks) e la pagina sul [riuso nella Pubblica Amministrazione](https://agentengineering.it/effis-client/riuso/).

**Partecipa:** conosci un incendio che in un elenco c'è e nell'altro no, o un Comune dove il catasto regionale racconta un'altra storia? Raccontalo nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati: European Forest Fire Information System (EFFIS), Copernicus Emergency Management Service, © Unione europea, CC BY 4.0. I numeri sono stati letti dal servizio il 28 novembre 2026 e possono cambiare. Questo articolo e la libreria non sono affiliati alla Commissione europea né al Centro comune di ricerca.*
