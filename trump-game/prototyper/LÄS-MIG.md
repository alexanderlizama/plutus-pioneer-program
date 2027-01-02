# Spelet och prototyperna

**`kampanj.html` är spelet: The Greatness.** Januari 2017 till januari 2021, månad för månad, i en enda fil med sparat spel. Besluten står i `../BESLUT.md` och reglerna för koden i `KONTRAKT.md`.

    python3 bygg.py kampanj               # bygger filen
    node kolla-data.js && node kolla-kort.js   # händelser, källor, lockelser och kort
    node kampanj-prov.js 300 blandat      # räknar på balansen. Också rike, nobel, kung, slarv, hot och snäll3
    ./webb.sh node kampanj-spela.js 390x844 3 bilder 7   # spelar tre månader med riktiga tryck

### Händelserna ligger i egna filer

Man kan byta eller lägga till händelser utan att röra resten av spelet.

| Fil | Vad som står där | Kontroll |
|---|---|---|
| `src/handelser-2017.js` till `handelser-2020.js` | Det verkliga, år för år: stora händelser med tre val och små nyheter till tidningen | `node kolla-data.js 2018` |
| `src/handelser-2020b.js` | Viruset och den sjätte januari | `node kolla-data.js 2020` |
| `src/ater-vader.js`, `src/ater-pengar.js` | Det som kommer tillbaka: stormar och bränder, staten som stänger, börsen och priserna, högtider och sport | `node kolla-data.js ater` |
| `src/din-hemma.js`, `src/din-varlden.js` | Det påhittade, som bara kommer när spelaren har orsakat det | `node kolla-data.js din` |

- **Ny verklig händelse:** två verkliga val och ett galet, rak rubrik, `han` (0 eller 1), `förslag` (vem som föreslog det andra) och en källa man har läst.
- **Ny påhittad händelse:** `om` är orsaken (till exempel `äger_canada`) och `grad` är hur galen den är, 1 till 3. Ingen källa och inget datum.
- **Hur ofta de kommer** står i `påhitt`, `GRAD` och `rubbad` i `src/kampanj-regler.js`.
- **Nya platser och väder:** `src/scener-vader.js` och `src/scener-langt.js`.
- Alla fält och regler för språket: `KONTRAKT.md`, avsnittet ”Verkligt, återkommande och din värld”.
- Bygg om med `python3 bygg.py kampanj` efteråt.

`spelet.html` är den förra versionen, tolv veckor från 2017. Den byggs av samma delar som proven, så det man ändrar i ett prov kommer med.

De fem proven visar en del i taget och uppdateras var för sig.

| Fil | Vad den ska svara på | Behåll om | Släng om |
|---|---|---|---|
| `prov-figurer.html` | Är figurerna rätt stil? Byt mellan Nu och Före i den svarta raden | Du känner igen dem direkt, och de ser ut att höra ihop | De ser ut som dockor, eller du saknar de gamla |
| `prov-kort.html` | Är det roligare att dra ett kort till en ledare än att öppna en ruta? | Du drar utan att läsa instruktionen, och vill göra det igen | Du hellre läser listan, eller träffar fel ledare |
| `prov-meny.html` | Får menyn en att vilja börja? | Du vet direkt vad du ska trycka på, och ler | Bilden är i vägen för valen |
| `prov-handelser.html` | Förstår man en händelse genom bilden och ansiktena? | Du väljer utan att läsa allt, och minns vad som hände | Du måste läsa texten två gånger |
| `prov-match.html` | Är det roligt att ta ett land genom en match med kort? | Du vill spela en vecka till utan att någon ber dig, och tänker på vad motståndaren ska göra | Du trycker på korten i tur och ordning utan att titta på bubblan |

Den svarta raden överst hör inte till spelet. Där byter man läge.

**Resultat:** inte provspelat än.

## Uppdatera en av dem

    python3 bygg.py kort          # eller figurer, meny, handelser, match, spel. Utan namn byggs allt
    node kontroll.js kort         # fel, tryckytor, textstorlek, kontrast
    DEL=1/4 node kontroll.js match # en fjärdedel, ungefär en minut. Kör två samtidigt, sedan 3/4 och 4/4
    VAL=tillfinal node kontroll.js match # bara de lägen som har ordet i något steg

    node spel-prov.js rike        # spelar spelet.html från menyn till slutet och laddar om sidan hela tiden. Också nobel, kung, allt, real, rörelse, 360x640

- Utseendet ligger i `src/<namn>.css`, det som händer i `src/<namn>.js`. Det som delas ligger i `src/gemensam.*`.
- Regler och texter lånas från `../prototype`. Ändras en text där ändras den här också.
- **Nytt kort:** en rad i `UT` i `src/kort.js`, och kortets namn i `ORD`.
- **Ny händelse:** en rad i `V` i `src/handelser.js`. Texten hämtas från `DEED` i `../prototype/kort/world.js`.
- **Matchen:** reglerna och korten står i `src/match-regler.js`, de verkliga veckorna i `src/match-data.js`, kortens bilder i `src/kortbilder.js` och kartans brickor i `src/karta3.js`. `node match-prov.js` räknar på balansen och kontrollerar att varje händelse har en källa. Reglerna i klartext: `../MATCHER.md`, och `node match-dok.js` skriver om tabellerna där.
- **Nytt kort:** en rad i `KORT` i `src/match-regler.js`, en andra starkare version i `ANDRA`, och en bild i `src/kortbilder.js`. `stay:1` ligger kvar, `vem` och `hp` är någon som hjälper till (personen ritas i `MÄN` i `src/tre.js`), `om` och `mer` hänger ihop med kortet innan, `jämt` görs varje runda, `hum` ändrar humöret.
- **Nytt tornkort:** en rad i `KORT` med `niv:'stor'`, `'liten'` eller `'regel'`. En regel har `ger` i stället för vad kortet gör. Nivåerna står i `NIVÅ`, vad som ger Greatness i `GR`, och segrarna i `VINST`.
- **Nytt land:** en rad i `MOT`, grannarna i `GRANNAR`, ett kort med `land`, platsen i `ORT` i `src/karta3.js` eller `src/match.js`, ledaren i `MÄN` i `src/tre.js`, och rubriker i `SVAR` och `VÄN` i `src/match-tidning.js`.
- **Spela igenom många spel:** `PLAN=nobel,kung node match-prov.js 260 kampanj`. Planerna heter deal, threat, blandat, hans, nobel, kung, säljer och slarv.
- **Tidningen** ligger i `src/match-tidning.js`: en rubrik och en underrad för varje val. **Boken** ligger i `src/bok.js` och hämtar allt från `src/match-data.js`.
- **Ny händelse i matchen:** en rad i `HEMMA` eller `LAND` i `src/match-data.js`, med tre val i ordningen klokt, fräckt, galet, vilket han gjorde (`han`) och källan. Lägg tre rubriker i `src/match-tidning.js` också. Något där människor dog läggs i `TYST`.
- **Nytt kort från en händelse:** en rad i `KORT` med `ev:1`, en bild i `src/kortbilder.js`, och kortets namn som `kort` på händelsen.
- **Halvtid, plats och rådgivare:** `VÄND`, `PLATS` och `RÅD` i `src/match-regler.js`. En ny plats är en rad. Vad siffrorna gör står i kommentaren ovanför.
- **Finalen:** vem man möter står i `finalen` och `uppställ`, kommittén i `OSLO`, texterna i `FINT`, `SEGT` och `FÖRL` i `src/match.js`.
- **Sparat spel:** `packa` och `packaupp` i `src/match-regler.js` gör om spelet till text och tillbaka. `src/spel.js` lägger det i webbläsaren. Nytt som ska sparas läggs i `s` eller `g`, då kommer det med av sig själv.
- **Nytt tips:** en rad i `TIPS` i `src/match.js`.
- **Nytt menyläge:** en rad i `LAGE` i `src/meny.js`.

## Det nya utseendet

Allt ritas i 3D med three.js (MIT, `src/lib/three-liten.js`). Inga bilder är hämtade någonstans ifrån, alla former byggs i kod.

- `src/tre.js`: figurerna, havet, himlen, öarna, tornet, fartyget och ljuset. **Ny person:** en rad i `MÄN` (hudfärg, hår, ögon, kostym, hållning).
- **Trump** har tre saker till. Guldet, `guld:0` till `3` i hans rad: vardag, guldknappar, guldslips, mantel och krona. Kepsen, `frisyr:'vindkeps'`. Rörelserna i `GEST`: `dans`, `drag` (händerna som ett dragspel), `tumme`, `sur`, `telefon`, `penna` och `slå`. De startas med `figur.userData.gör('dans', 3)`, där siffran är sekunder. Sakerna han håller i ligger i `SAK`, armarnas lägen i `HÅLL`.
- `src/platser.js`: händelsernas platser. **Ny plats:** en funktion i `P`. Platsen blir ett foto första gången den visas.
- Går det trögt på en telefon sänks skärpan av sig själv. Den som har valt mindre rörelse får en stilla bild.
- Syrien har inga figurer och inga skämt, bara tomma rum och ett stilla hav i grått.
