# Prototyperna

Fyra små filer som uppdateras var för sig. Spelet rörs inte förrän du säger till.

| Fil | Vad den ska svara på | Behåll om | Släng om |
|---|---|---|---|
| `prov-figurer.html` | Är figurerna rätt stil? Byt mellan Nu och Före i den svarta raden | Du känner igen dem direkt, och de ser ut att höra ihop | De ser ut som dockor, eller du saknar de gamla |
| `prov-kort.html` | Är det roligare att dra ett kort till en ledare än att öppna en ruta? | Du drar utan att läsa instruktionen, och vill göra det igen | Du hellre läser listan, eller träffar fel ledare |
| `prov-meny.html` | Får menyn en att vilja börja? | Du vet direkt vad du ska trycka på, och ler | Bilden är i vägen för valen |
| `prov-handelser.html` | Förstår man en händelse genom bilden och ansiktena? | Du väljer utan att läsa allt, och minns vad som hände | Du måste läsa texten två gånger |

Den svarta raden överst hör inte till spelet. Där byter man läge.

**Resultat:** inte provspelat än.

## Uppdatera en av dem

    python3 bygg.py kort          # eller figurer, meny, handelser. Utan namn byggs alla
    node kontroll.js kort         # fel, tryckytor, textstorlek, kontrast

- Utseendet ligger i `src/<namn>.css`, det som händer i `src/<namn>.js`. Det som delas ligger i `src/gemensam.*`.
- Regler och texter lånas från `../prototype`. Ändras en text där ändras den här också.
- **Nytt kort:** en rad i `UT` i `src/kort.js`, och kortets namn i `ORD`.
- **Ny händelse:** en rad i `V` i `src/handelser.js`. Texten hämtas från `DEED` i `../prototype/kort/world.js`.
- **Nytt menyläge:** en rad i `LAGE` i `src/meny.js`.

## Det nya utseendet

Allt ritas i 3D med three.js (MIT, `src/lib/three-liten.js`). Inga bilder är hämtade någonstans ifrån, alla former byggs i kod.

- `src/tre.js`: figurerna, havet, himlen, öarna, tornet, fartyget och ljuset. **Ny person:** en rad i `MÄN` (hudfärg, hår, ögon, kostym, hållning).
- `src/platser.js`: händelsernas platser. **Ny plats:** en funktion i `P`. Platsen blir ett foto första gången den visas.
- Går det trögt på en telefon sänks skärpan av sig själv. Den som har valt mindre rörelse får en stilla bild.
- Syrien har inga figurer och inga skämt, bara tomma rum och ett stilla hav i grått.
