# Prototyp: vecka 1–20, januari–juni 2017

Öppna `index.html` i en webbläsare. Allt ligger i en fil. Typsnitten hämtas från Google Fonts om det finns nät.

- `src/data.js`: händelser, personer, länder och inläggsmallar
- `src/engine.js`: regler och balans, utan gränssnitt
- `src/ui.js`, `src/style.css`, `src/shell.html`: telefonen
- `src/map.json`: världskarta från Natural Earth via world-atlas (fri att använda)
- `python3 build.py` bygger `index.html`. Verkliga kort hämtar datum, sammanfattning och källa ur `../research/events.json`.
- `node test.js` spelar 8 500 omgångar och visar hur ofta olika spelstilar klarar sig.

Repliker, inlägg och reaktioner är påhittade. Lojalitet och kompetens är satiriska spelvärden.
