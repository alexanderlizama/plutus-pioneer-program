# Prototyperna

Tre små filer som uppdateras var för sig. Spelet rörs inte förrän du säger till.

| Fil | Vad den ska svara på | Behåll om | Släng om |
|---|---|---|---|
| `prov-kort.html` | Är det roligare att dra ett kort till en ledare än att öppna en ruta? | Du drar utan att läsa instruktionen, och vill göra det igen | Du hellre läser listan, eller träffar fel ledare |
| `prov-meny.html` | Får menyn en att vilja börja? | Du vet direkt vad du ska trycka på, och ler | Bilden är i vägen för valen |
| `prov-handelser.html` | Förstår man en händelse genom bilden och ansiktena? | Du väljer utan att läsa allt, och minns vad som hände | Du måste läsa texten två gånger |

Den svarta raden överst hör inte till spelet. Där byter man läge.

**Resultat:** inte provspelat än.

## Uppdatera en av dem

    python3 bygg.py kort          # eller meny, handelser. Utan namn byggs alla
    node kontroll.js kort         # fel, tryckytor, textstorlek, kontrast

- Utseendet ligger i `src/<namn>.css`, det som händer i `src/<namn>.js`. Det som delas ligger i `src/gemensam.*`.
- Regler, texter, figurer och platser lånas från `../prototype`. Ändras en text där ändras den här också.
- **Nytt kort:** en rad i `UT` i `src/kort.js`, och kortets namn i `ORD`.
- **Ny händelse:** en rad i `V` i `src/handelser.js`. Texten hämtas från `DEED` i `../prototype/kort/world.js`.
- **Nytt menyläge:** en rad i `LAGE` i `src/meny.js`.
