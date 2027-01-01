# worn

PWA personale per catalogare i vestiti, usata su iPhone dalla schermata Home.
Pubblicata con GitHub Pages dal ramo `main`.

L'utente non sa programmare: rispondi sempre in italiano semplice.

## File

- `index.html`: tutta l'app (HTML, CSS e JavaScript insieme)
- `sw.js`: funzionamento offline e versione della cache
- `manifest.json`, `icon.png`, `playwrite.ttf`

## Funzioni

- Armadio: riquadri per categoria, ricerca, "Vedi tutti" con ordinamento
- Aggiungi/modifica capo
- Desideri: lista dei capi da comprare; "L'ho comprato" apre la scheda del capo già compilata
- Riga del giorno (data e scritta scorrevole con frasi calcolate in locale, più il meteo se c'è una città) solo nella prima schermata: dentro una categoria o in "Vedi tutti" restano solo titolo e capi
- Outfit: "Vestimi" (caroselli con lucchetti), "Salvati" e "A o B?" (mini-torneo); "Crea card" genera l'immagine
- Cesto, Statistiche (combinazioni, Color DNA), Impostazioni (tema, meteo, backup), splash animata

## Regole da rispettare sempre

- Tutto locale e offline: nessuna libreria o server esterno.
  Unica eccezione, approvata dall'utente: il meteo di Open-Meteo, solo se ha scelto una città. Mai inviare capi, foto o altri dati.
- Non rompere IndexedDB (`armadio`, versione 2, archivi `capi` e `outfit`) né il formato del backup JSON.
- Non perdere i dati già salvati.
- Stile crema/bordeaux (chiaro) e antracite/rosa antico (scuro), icone SVG, font Playwrite su titoli, splash e scritta scorrevole.
- Niente `alert`, `confirm`, `prompt` o menu nativi: usa i pannelli dell'app (`avviso`, `chiedi`, `menu`).
- A ogni modifica dell'app aumenta la versione della cache in `sw.js` (`armadio-vN`).
- Prima di pubblicare, prova che l'app funzioni e di' all'utente cosa hai controllato.

## Note tecniche

- `sw.js` risponde prima dalla cache: senza una nuova versione, l'iPhone continua a mostrare la vecchia app.
- `salva()` e l'importazione del backup ricostruiscono ogni capo campo per campo: un campo nuovo va aggiunto
  in entrambi, altrimenti si perde. I backup vecchi, senza quel campo, devono restare importabili.
- Nel backup, `app: "il-mio-armadio"` e `versione: 2` identificano il formato: non cambiarli con il nome dell'app.
- `stagione` può contenere valori vecchi ("Tutte", "Mezze stagioni"): leggila con `stagioniDi()`.
- Color DNA usa solo il campo `colore` scelto dall'utente, mai la foto. Il vecchio campo `tinta` può restare nei dati: va ignorato.
- Punteggi di "A o B?" in localStorage (`preferenze`) e, facoltativi, nel backup (`preferenze`).
- Il sito pubblicato è https://gianlucaa107.github.io/armadio/
- Desideri in un database separato (`armadio-desideri`, versione 1, archivio `desideri`) e, facoltativi, nel backup (`desideri`).
- Meteo in localStorage: `citta` (nome e coordinate arrotondate) e `previsione` (ore di oggi: ora, gradi, codice; la frase mostra il tempo di adesso e gli orari della prossima pioggia). Non entrano nel backup. Senza internet la frase non compare.
- Niente grana o texture sullo sfondo: provata nella v26, rallentava l'app sull'iPhone dell'utente anche se nelle prove simulate era fluida.
- Animazioni: muovere solo `transform` e `opacity` (niente `clip-path` o colori animati) e ridisegnare a schermo coperto: su iPhone il resto va a scatti.
