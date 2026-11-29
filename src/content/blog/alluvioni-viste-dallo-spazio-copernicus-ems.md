---
title: "Dove è arrivata l'acqua: le alluvioni viste dai satelliti di Copernicus"
description: "Nona puntata della rubrica Open Data. Che cosa misurano le mappe di Copernicus EMS Rapid Mapping, dove possono ingannare e che cosa ci si costruisce con la libreria aperta copernicus-ems, compresa una pagina per il sito del Comune."
pubDate: 2026-11-28
author: "Giuseppe Zileni"
tags: ["open-data", "copernicus-ems", "copernicus", "alluvioni", "rapid-mapping", "python"]
series: "opendata"
project:
  name: "copernicus-ems"
  repo: "https://github.com/agent-engineering-studio/copernicus-ems"
  docs: "https://agentengineering.it/copernicus-ems/"
draft: true
---

Nel maggio 2023 i satelliti hanno visto **12,26 chilometri quadrati d'acqua** dentro il Comune di Faenza. Il Comune ne misura 215,7: quasi il 6% del territorio. Due settimane prima, per l'alluvione del 2 maggio, lo stesso conto dà **0,40 chilometri quadrati**.

Sembra una piena grande e una piccola. Non è così. Il 2 maggio i satelliti avevano guardato solo il **7% di Faenza**. Del resto non si sa niente.

Le puntate sulle frane dicevano quanto piove, quanta pioggia basta e dove il terreno si muove. Questa parla di alluvioni, e di una domanda più semplice: **dopo la piena, dove è arrivata davvero l'acqua?**

## Il dato in breve

Il dato è **Copernicus EMS Rapid Mapping**: il servizio europeo che, quando arriva un disastro, disegna mappe da immagini satellitari nel giro di ore o giorni. Lo attivano le autorità di protezione civile di un Paese. Ogni emergenza è un'**attivazione**, con un codice: EMSR664 è l'alluvione dell'Emilia-Romagna del maggio 2023.

Il servizio pubblico elenca le attivazioni **dal 2023 in poi**. Quelle di prima stanno su un sito storico, senza un accesso per i programmi. Le mappe non hanno una scadenza: restano.

I dati sono aperti. Non serve un account né una chiave. Chi li usa deve citare la fonte: «Copernicus Emergency Management Service, © Unione europea».

Il modo ovvio di scaricarli è un pacchetto da circa 100 megabyte per attivazione. Per alcune, come EMSR664, quel pacchetto risponde «accesso negato». I singoli strati delle mappe, invece, sono aperti: solo EMSR664 ha **6.334 poligoni** d'acqua. La libreria **copernicus-ems** legge quelli, e li scarica una volta sola. Tutte le alluvioni italiane dal 2023 stanno in circa 200 megabyte.

## Che cosa misura davvero

Per ogni attivazione gli analisti scelgono una o più **aree di interesse**: i riquadri che il satellite deve guardare. Dentro ogni riquadro disegnano i poligoni dell'acqua che vedono nell'immagine.

Il riquadro non è l'alluvione. È dove qualcuno ha guardato. Nella prima area di EMSR762 il riquadro misura circa **1.846 chilometri quadrati**. L'acqua vista dentro è **1,19**.

Per questo ogni punto della mappa sta in uno di tre stati, non due. Dentro un poligono: **visto allagato**. Dentro il riquadro, fuori dai poligoni: **visto asciutto**. Fuori dal riquadro: **non guardato**. Il riquadro si chiama **maschera di osservazione**, ed è la cosa più utile di tutto il dato.

![Il riquadro per il Comune di Faenza: per EMSR664 12 km² d'acqua con tutto il territorio osservato, per EMSR659 0,4 km² con il 6,8% osservato e una barra quasi tutta tratteggiata](https://raw.githubusercontent.com/agent-engineering-studio/copernicus-ems/main/docs/images/blog/faenza-it.png)

*L'acqua osservata sul Comune di Faenza nelle due alluvioni del maggio 2023. Dati: Copernicus Emergency Management Service, © Unione europea; confine: © OpenStreetMap contributors.*

## Dove può ingannare

**Il riquadro non è l'acqua.** Chi prende l'area di interesse come zona allagata, su EMSR762 sbaglia di circa 1.500 volte. Un modello di previsione confrontato con quel riquadro risulterebbe sempre in difetto.

**Non guardato non vuol dire asciutto.** È il caso di Faenza: 0,40 chilometri quadrati d'acqua nel 7% del Comune. La libreria dà sempre i due numeri insieme. E se nessuna mappa tocca un luogo, quell'attivazione non compare affatto: una lista vuota vuol dire «nessuno ha guardato qui», mai «niente acqua».

**Le mappe dei giorni dopo non si sommano.** Dopo la prima mappa arrivano quelle di monitoraggio: lo stesso posto, ridisegnato un altro giorno. Su Faenza, per EMSR664, ce ne sono tre. Sommarle conta la stessa piena più volte. La libreria le elenca e non le aggiunge.

**Molte alluvioni non si chiamano alluvione.** La categoria di un'attivazione descrive la causa. Diverse piene italiane sono archiviate come «Storm», tempesta. Chi cerca solo «Flood» le perde. E nella stessa attivazione ci sono anche le frane fatte dalla stessa pioggia: vanno tolte.

**Una conferma può non confermare niente.** Abbiamo confrontato 24 mappe italiane con il radar del satellite Sentinel-1. Otto erano state disegnate proprio su un'immagine Sentinel-1. Lì il radar è d'accordo con la mappa perché è la stessa immagine. La libreria le segna «non valutabile» e non ne usa i numeri come prova.

## Che cosa ci costruisci

La libreria si installa con una riga:

```bash
pip install "copernicus-ems[geo]"
```

Dopo aver scaricato le alluvioni una volta (`copernicus-ems init`), bastano poche righe per sapere quanta acqua è stata vista sopra un territorio. Il confine lo porti tu: un file con il perimetro del Comune.

```python
import json

from copernicus_ems.places import water_over_place

confine = json.load(open("faenza.geojson"))  # il perimetro del Comune
for a in water_over_place(confine):  # legge la copia salvata, senza rete
    print(a.activation_code, f"{a.water_km2:.2f} km² d'acqua,",
          f"{a.observed_share:.0%} del territorio osservato")
```

Risponde: EMSR664, 12,26 chilometri quadrati, 100% osservato. EMSR659, 0,40 chilometri quadrati, 7% osservato.

Sopra questo ci sono quattro usi.

**Una pagina per il sito del Comune.** Il progetto ha una pagina pronta, in italiano e in inglese, che parte con Docker. Si imposta con il confine e il nome del Comune. Mostra un riquadro solo: l'acqua osservata sul territorio, attivazione per attivazione. Accanto ai chilometri quadrati c'è una barra: quanto era acqua, quanto è stato visto asciutto, quanto non è stato guardato. Non mostra mappe di pericolosità, né rischio, né allerte: quello è il lavoro di Limen, la piattaforma che mette insieme tutte le fonti.

**Quanto fidarsi di una mappa.** Per ogni mappa la libreria chiede al radar se racconta la stessa storia, e risponde con tre parole: coerente, da riguardare, non valutabile. Sulle 24 mappe italiane: 13 coerenti, 3 da riguardare, 8 non valutabili. Chi si fida di tutte senza guardare ha ragione 13 volte su 24. Queste 24 mappe sono un controllo fisso: se una modifica al codice cambia un solo giudizio, la verifica automatica si ferma.

**Un assistente AI che non inventa numeri.** La regola è una: i numeri vengono dai dati, un modello può spiegarli, mai inventarli. Le letture per un assistente come Claude sono funzioni Python, in `copernicus_ems.facts`, e le regole da dare al modello sono una costante, `ANSWER_RULES`. Il server per gli assistenti sarà uno solo per tutto il progetto, nel modulo AI di Limen: è in preparazione. E quando un modello scrive la descrizione di un'alluvione, un controllo rilegge il testo: ogni numero, ogni data e ogni nome deve stare nei dati o nel testo ufficiale. Su 13 errori scritti apposta ne trova **11**. I due che non trova sono scambi: «135,3 chilometri quadrati d'acqua a Faenza», dove 135,3 è il numero vero di Lugo.

**La verità a terra per Limen.** Un modello che prevede allagamenti va confrontato con l'acqua vista davvero, e solo dove qualcuno ha guardato. Limen usa queste mappe così. Le regole che aveva scritto per conto suo ora stanno nella libreria, con una prova che danno gli stessi risultati.

## I limiti, detti chiaramente

**È un limite inferiore.** Un'alluvione breve in città, o l'acqua sotto gli alberi, può non comparire in una mappa satellitare. L'acqua vera è almeno quella disegnata.

**Non è un'allerta.** È acqua osservata dopo. Non dice dove pioverà, né quali zone sono a rischio. Per quello ci sono i bollettini della Protezione Civile e le mappe di pericolosità delle Autorità di bacino.

**C'è solo dove qualcuno ha chiesto.** Senza un'attivazione non c'è mappa. Un'alluvione che nessuno ha fatto mappare qui non esiste. E prima del 2023 il servizio pubblico non elenca niente.

**Il giudizio del radar è un primo sguardo.** «Da riguardare» vuol dire che una persona dovrebbe guardare quella mappa, non che è sbagliata. Le soglie sono tarate su 24 mappe di un solo Paese, con un solo caso sospetto noto. E il radar da solo non sa disegnare un'alluvione: contro mappe fatte con altri satelliti il suo punteggio migliore resta sotto 0,16, dove 1 è l'accordo perfetto.

**Gli scambi di numeri passano.** Il controllo sui testi sa quali numeri esistono. Non sa di quale luogo si parla. È il prossimo lavoro, e i due casi che oggi non passano sono già la sua prova.

## Perché ne vale la pena

Dopo una piena, un Comune riceve molte mappe e poche risposte. Questo dato ne dà una, precisa: qui il satellite ha visto l'acqua, qui ha visto asciutto, qui non ha guardato.

Tenere separati questi tre stati costa poco. Chi li confonde scrive che un quartiere era asciutto quando nessuno lo aveva guardato.

---

**Per approfondire:** il [sito di copernicus-ems](https://agentengineering.it/copernicus-ems/), il [codice su GitHub](https://github.com/agent-engineering-studio/copernicus-ems), la pagina sull'[acqua sopra un luogo](https://agentengineering.it/copernicus-ems/places/), il [controllo sulle 24 mappe](https://agentengineering.it/copernicus-ems/benchmark/) e gli [otto notebook](https://github.com/agent-engineering-studio/copernicus-ems/tree/main/notebooks).

**Partecipa:** conosci un'alluvione che le mappe hanno visto solo in parte? Raccontala nelle [discussioni su GitHub](https://github.com/orgs/agent-engineering-studio/discussions).

*Dati: Copernicus Emergency Management Service, © Unione europea. Confine di Faenza: © OpenStreetMap contributors, ODbL.*
