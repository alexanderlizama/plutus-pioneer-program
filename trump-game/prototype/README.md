# Prototyp: hela 2017, 50 veckor

Öppna `index.html` i en webbläsare. Allt ligger i en fil. Den hämtar inget från nätet.

- `src/briefs.js`: all text i händelsekorten, ordlistan och kartklottret
- `src/data.js`: siffror och följder, personer, länder och inläggsmallar
- `src/rules.js`: 24 regler (år, varför, historia, verklighet), arkivets lappar och åtta dörrar som kan stängas
- `src/leaders.js`: tolv nya länder, varje ledares plan, minne, hämnd och tack, och världens egna drag
- `src/year.js`: händelserna juni–december, följdkort som växer ur egna val, och livsmålens egna kort
- `src/life.js`: de fyra livsmålen, etapperna, de slumpade starterna och sluten
- `src/forces.js`: armén, gardet och ICE, med kort och följder. `src/places.js`: bilderna av städerna och märkena på kartorna
- `src/golf.js`: golfen, alltså vad varje rådgivare gör när du inte är där och vad som avbryter dig (`BIG`)
- `src/worlds.js`: The Real One (svit och poäng) och vad som skiljer världar åt (`FACTS`, `CHECK`)
- `src/worlds.json`: resultatet av de simulerade världarna, skapat av `sim.js`
- `src/tower.js`: färdighetsträdet Trump Tower, våningarnas effekter, priser och nyheter
- `src/plan.js`: plånboken och lånen, avsikterna (`foresee`, `s.intent`), byggena (`BUILD`, `s.sites`), månadens väg (`ROAD`), gåvorna (`GIFTS`), för mycket av något (`TOOHIGH`), de extra svaren (`more`), råden i stället för procent (`advise`) och arvet till nästa spel (`KEEP`)
- `src/planui.js`: skärmarna för allt i `plan.js`. Bakas in i slutet av `ui.js`. `src/sites.js`: byggena på kartan
- `src/engine.js`: regler och balans, utan gränssnitt
- `src/mapview.js`: ritar världskartan och USA-kartan
- `src/faces.js`: rådgivarnas och världsledarnas porträtt och Mount Rushmore
- `src/show.js`: guldstegen, Trump i andras bilder, livet på kartan, stora ögonblick och ljud (allt ljud görs i webbläsaren)
- `src/scenes.js`: platserna som återkommer (Ovala rummet, gränsen, Mar-a-Lago med flera), ljuset och föremålen. `SCENEOF` säger vilken plats varje händelse får. En ny händelse behöver en rad där. Ljuset sätts av `lamps`, `ground`, `cast` och `spill`: varje plats har en ljuskälla som lyser på något, och skuggor faller bort från solen.
- `src/desk.js`: skrivbordet, alltså mätarna med nålar, föremålen i nederkanten, affischerna, ansikten som byter min och pilarna på kartan
- `src/ui.js`, `src/style.css`, `src/shell.html`: kort, telefon och styrning
- `src/map.json`: världskarta från Natural Earth via world-atlas (fri att använda). `src/us.json`: USA via us-atlas (ISC)
- `src/figures.js`: helkroppsfigurerna med hård skugga och färgat motljus. `mildh()` och `mjuk()` gör dem runda i början och kantiga mot slutet
- `src/toon.css`: den tecknade stilen. Läggs efter `style.css` och gäller före den. Färgerna överst är ljusa i steg 0 och 1 och mörka i steg 2 och 3. Använd variablerna (`--tx`, `--hi`, `--ac`, `--wash`) och inte vitt direkt
- `src/fonts/`: Archivo, Source Serif 4 och Limelight (OFL 1.1, Limelight av Sorkin Type Co) samt Permanent Marker (Apache 2.0)
- `python3 build.py` bygger `index.html`. Verkliga kort hämtar datum, sammanfattning och källa ur `../research/events.json`.
- `node sim.js <antal> <första frö> <utfil>` spelar hela världar. `node sim.js slå <filer...>` slår ihop delarna till `src/worlds.json`. `node sim.js prov <antal>` skriver bara ut siffror. En miljon spel tar ungefär en halvtimme på tre kärnor.
- **Ändras kort, regler eller motor måste världarna räknas om**, annars stämmer inte siffrorna i spelet. Ändringar i `ui.js`, `show.js`, `mapview.js`, `places.js`, `scenes.js`, `desk.js`, `planui.js`, `sites.js`, `faces.js`, `figures.js`, `toon.css` och `style.css` påverkar dem inte.
- De simulerade spelarna har påhittade vanor. Siffrorna säger hur ovanligt ett spel är, inte hur sannolikt något var i verkligheten.
- Spelet sparas i webbläsaren efter varje drag, med en reservkopia från veckans början. Trasiga sparningar upptäcks (`okSave` i `ui.js`) och fält som saknas i äldre spel fylls i. Ändras sparningens form så att gamla spel inte kan fyllas i: höj `VER` och `v` i `newGame`.
- `node test.js [spelstil]` spelar hundratals omgångar per spelstil, kontrollerar regler, dörrar och minne, och visar hur ofta olika spelstilar klarar sig.

Repliker, inlägg och reaktioner är påhittade. Lojalitet och kompetens är satiriska spelvärden.

Pengarna i `res.m` är miljarder dollar. Ändra dem med `gain` eller `cash`, aldrig med `inc` eller `clamp`. Ett val som är för dyrt låses av `broke`, men aldrig så att ett kort saknar öppna val. Arvet sparas i `trump-legacy` och följer med även när man börjar om. Simuleringarna spelas utan arv.
