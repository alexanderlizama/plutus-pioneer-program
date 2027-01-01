# Spelmekaniken jämförd med stora spel

Jämfört med Slay the Spire, Crusader Kings 3, Civilization och Hades, som är spelen du gillar. Reigns, Suzerain och Into the Breach är med där de löser något som de andra inte gör.

Siffrorna om vårt spel kommer från koden och från simulerade spel: 1 500 världar med slumpade vanor och 120 spel per enkel strategi. De är robotar, inte människor. De visar vad reglerna tillåter, inte hur roligt det är.

## Kort svar

Spelet är bra på **berättelse, minne och variation**. Det är svagt på **spänning och planering**. Man reagerar på det som händer, men bygger sällan något över flera veckor, och det är för lätt att klara sig.

## Det som redan är bra

| Vad | Varför det håller |
|---|---|
| Valen är tydliga | Varje val visar vad det påverkar och vilken risk det har, innan man väljer. |
| Världen minns | Ledare kommer ihåg, dörrar stängs, regler bryts för gott. Det ger samma sorts egna historier som Crusader Kings. |
| Spelen blir olika | Två hela spel delar ungefär 65 % av händelserna. Fyra livsmål och slumpade starter. |
| Makten har ett pris | De översta våningarna i Trump Tower tar bort något. Bilden blir mörkare. |
| The Real One | Att försöka göra som verkligheten, och se hur ovanlig man är, har inget av de andra spelen. |

## Det som är svagt

| Vad | Vad vi ser |
|---|---|
| **För lätt att överleva** | 94 % av världarna klarar hela året, även med slumpade vanor. Att bara ringa vänliga samtal varje vecka klarar 100 %. |
| **Samma inlägg fungerar alltid** | Att skryta om sig själv varje vecka klarar 100 %. Det finns ingen anledning att variera sig. |
| **Höga mätare är aldrig farliga** | Base och Ego kan ligga på 100 utan nackdel. |
| **Krig är nästan självmord** | Den som alltid invaderar klarar 4 % av spelen. Den vägen är en fälla, inte ett val. |
| **Lite att planera** | Ett drag i veckan, och nästan inget som tar flera veckor att bli klart. |
| **Hoten syns dåligt** | Ledarna har planer i fyra steg, men man måste öppna varje land för att se dem. |
| **Få fördröjda följder** | Bara 20 av 130 kort har en följd som kommer senare. |
| **Förlusten ger inget** | Man börjar om från noll. |

## Spel för spel

### Slay the Spire

- **Gör bra:** fienderna visar vad de tänker göra, så förlusten känns som ens eget fel. Man väljer väg på en karta där farligare väg ger bättre belöning. Man får hela tiden välja en sak av flera, och sakerna förstärker varandra.
- **Hur de balanserar:** de mäter hur ofta ett kort väljs och hur ofta det finns i en vinnande lek. Målet är att allt ska ha en plats, inte att allt ska vara lika starkt.
- **Vi har:** tornet, där ett vanligt spel bygger 9 av 25 våningar.
- **Vi saknar:** synliga avsikter, en väg att välja, och saker som ändrar reglerna oftare.

### Crusader Kings 3

- **Gör bra:** personerna är spelet. Hållhakar tvingar någon att göra det man vill, en gång. Planer tar tid och kan avslöjas. Den som handlar mot sin natur blir stressad.
- **Vi har:** lojalitet, minne, löften, böcker efter sparken, och ett Ego som låser förnuftiga val när det är lågt.
- **Vi saknar:** hållhakar och tjänster, åt båda håll. Det passar Trump bättre än något annat i listan.

### Civilization

- **Gör bra:** "en omgång till". Något är alltid nästan klart. Många mål löper samtidigt och i olika takt.
- **Kritiken:** siffror som stiger varje omgång kan hålla kvar en spelare utan att vara roliga.
- **Vi har:** veckomål, månadsmål och livsmål.
- **Vi saknar:** byggen som tar flera veckor och syns på kartan.

### Hades

- **Gör bra:** förlusten för historien framåt. Figurerna har något nytt att säga varje gång. Man får välja mellan några få gåvor, och man ser vad man är på väg mot. Den som vill ha det svårare skruvar upp det själv och får mer.
- **Vi har:** figurerna, rösterna och fyra slut.
- **Vi saknar:** att nästa spel minns det förra, och ett svårighetsreglage.

### Tre korta lån

- **Reigns:** en mätare som blir för hög är lika farlig som en som blir för låg.
- **Suzerain:** nästan varje val har en hake, och det är raden av val som fäller en.
- **Into the Breach:** tydlighet går före häftiga idéer.

## Förslag, i den ordning jag skulle bygga

**Läget nu:** 1, 3, 4, 5, 6, 7 och 8 är byggda. Kvar är hållhakarna (2) och svårighetsreglaget (9). Under arbetet blev också Money en plånbok, Greatness nycklar, och fyra saker dolda. Se `BESLUT.md`.

1. **Världen visar sina avsikter.** På kartan syns vad två, tre ledare gör nästa vecka. Man kan stoppa det, utnyttja det eller låta det hända. Planerna finns redan i motorn, så detta ger mest för minst arbete.
2. **Lådan: hållhakar och tjänster.** Man samlar på små hemligheter, benådningar och gentjänster, och lägger en för att tvinga fram ett ja. Andra har hållhakar på dig också. Alla hemligheter är påhittade och fåniga, aldrig brott som en verklig person inte är känd för.
3. **Byggen som tar tid.** Muren, en bas, ett avtal, ett torn i Panama. De syns på kartan, räknar ned och kan saboteras.
4. **För mycket är också farligt.** Ego över 90: mätarna visar fel, för att ingen vågar säga sanningen. Base över 90: de vill ha mer varje vecka. Power över 90: rådgivarna slutar varna.
5. **Välj månadens väg.** Turné, toppmöte eller domstol. Varje väg visar risk och belöning.
6. **Gåvor som ändrar reglerna.** Välj en av tre efter varje månad, till exempel ett flygplan, en egen tv-kanal eller en domare.
7. **Nästa spel minns det förra.** Förlorar man får man ett slut som låser upp en ny start, en ny person eller ett nytt föremål.
8. **Lika starka vägar** (redan beslutat). Krig och makt ska gå att överleva för den som förbereder sig.
9. **Svårighetsreglage.** Man väljer egna nackdelar och får mer storhet.

## Det vi inte ska låna

- Civilizations mängd av småsysslor. En vecka ska gå på någon minut.
- Crusader Kings alla fönster. En hållhake ska vara ett kort, inte ett system att läsa på om.
- Rena strider med siffror, som i Slay the Spire. Här är det valen som är striden.

Alla regeländringar (1–9) gör att de simulerade världarna måste räknas om. Därför bör flera byggas samtidigt.

## Källor

- Slay the Spire: [hur de använder mätdata](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder), [föredraget på GDC](https://gdconf.com/news/learn-slay-spires-successful-metrics-driven-approach-game-balancing-gdc-2019), [om avsikterna](https://nintygamer.com/slay-the-spire-war-stories/), [studie om risk på kartan](https://arxiv.org/html/2504.03918v1)
- Crusader Kings 3: [planer, hemligheter och hållhakar](https://forum.paradoxplaza.com/forum/threads/ck3-dev-diary-5-schemes-secrets-and-hooks.1289167), [stress](https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-31-a-stressful-situation.1399764/page-3)
- Civilization: [Sid Meier om "en omgång till"](https://www.gamedeveloper.com/game-platforms/just-one-more-turn---game-development-tips-and-tricks-from-the-creator-of-civilization-sid-meier-), [kritiken](https://aftermath.site/podcasts/aftermath-hours-podcast-civilization-vii-one-more-turn.md)
- Hades: [döden som berättelse](https://inlander.com/culture/hades-writer-greg-kasavin-on-how-he-made-video-game-deaths-drive-a-feel-good-story-22725237), [belöningar i historien](https://gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death), [svårighetsreglaget](https://rpgsite.net/feature/10287-hades-pact-of-punishment-heat-modifiers-and-how-to-maximize-your-rewards)
- [Reigns](https://gamedeveloper.com/design/game-design-deep-dive-creating-an-adaptive-narrative-in-i-reigns-i-), [Suzerain](https://gamingtrend.com/reviews/youve-got-my-vote-suzerain-review/), [Into the Breach](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-)

Källorna är lästa som sökträffar och sammanfattningar, inte i sin helhet. Att något "alltid nästan är klart" i Civilization, att man ser nästa gåva i Hades och att man väljer en sak av flera i Slay the Spire är allmän kunskap om spelen.

## Tillägg: dolda värden

Efter det första spelet på en riktig telefon doldes Power, Base och Ego. De syns nu i kartan, i bilderna under ögat och i ansiktena på valen. Det gör spelet svårare att läsa av, så ett sista varsel kommer alltid före ett slut.

## Tillägg: vad simuleringarna lärde oss

Mätt på 1 500 simulerade spel före och efter, med samma sorts spelare:

| | Före | Efter |
|---|---|---|
| Väljarnas bild byts per spel | 4,7–4,9 gånger | 8,5 gånger |
| Veckor med något värde i fara | 3 % | 8 % |
| Klarar hela året | 98,7 % | 94 % |
| Riksrättsutredning | fanns inte | 53 % av spelen |
| Huset röstar | 23–45 % | 17 % |
| Senaten röstar | fanns inte | 6 % |
| Krockande texter på kartan, vecka 39 | 8–9 | 0 |

Den som struntar i riksrätten når senaten i 15 % av spelen och avsätts i 2 %. Den som försöker rädda sig når dit i 2,5 %, och avsätts nästan aldrig.
