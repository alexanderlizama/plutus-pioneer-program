# Prototyp: vecka 1–20, januari–juni 2017

Öppna `index.html` i en webbläsare. Allt ligger i en fil. Den hämtar inget från nätet.

- `src/briefs.js`: all text i händelsekorten, ordlistan och kartklottret
- `src/data.js`: siffror och följder, personer, länder och inläggsmallar
- `src/tower.js`: färdighetsträdet Trump Tower, våningarnas effekter, priser och nyheter
- `src/engine.js`: regler och balans, utan gränssnitt
- `src/mapview.js`: ritar världskartan och USA-kartan
- `src/faces.js`: rådgivarnas porträtt och Mount Rushmore
- `src/show.js`: guldstegen, Trump i andras bilder, livet på kartan, stora ögonblick och ljud (allt ljud görs i webbläsaren)
- `src/ui.js`, `src/style.css`, `src/shell.html`: kort, telefon och styrning
- `src/map.json`: världskarta från Natural Earth via world-atlas (fri att använda). `src/us.json`: USA via us-atlas (ISC)
- `src/fonts/`: Archivo och Source Serif 4 (OFL) samt Permanent Marker (Apache 2.0)
- `python3 build.py` bygger `index.html`. Verkliga kort hämtar datum, sammanfattning och källa ur `../research/events.json`.
- `node test.js [spelstil]` spelar upp till 10 000 omgångar och visar hur ofta olika spelstilar klarar sig.

Repliker, inlägg och reaktioner är påhittade. Lojalitet och kompetens är satiriska spelvärden.
