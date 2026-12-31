# Händelsebank för Trump-spelet

Verkliga händelser från 20 januari 2017 till 28 december 2026, som underlag för spelets händelsekort. Öppna `handelsebank.html` för att söka och filtrera.

| Fil | Innehåll |
|---|---|
| `events.json` | 853 utvalda händelser med datum, spelvecka (`turn`), kategori, länder, tyngd 1–5, status, källor och ett förslag på dilemma |
| `posts.json` | 120 inlägg och plattformshändelser. `quote` är ordagrant citat ur underlaget, annars `null` |
| `files_affair.json` | 70 steg i den politiska striden om Epstein-filerna, med uppskattad effekt på trycket (-3 till +3) |
| `style.json` | 40 mönster i hur Trump skriver, med exempel |
| `raw_events.json` | 6 223 råhändelser som urvalet bygger på |

## Metod
1. Wikipedias kvartalsvisa tidslinjer (2017–jan 2021, 2025–2026) och årsartiklar (2021–2024) hämtades och delades upp per datum tillsammans med sina nyhetskällor.
2. Urvalet gjordes av AI-agenter som bara fick använda underlaget.
3. Luckor kompletterades från ämnesartiklar. Sju av de största händelserna från hösten 2026 söktes upp separat i nyhetsmedier.
4. Ett stickprov på 24 händelser jämfördes med underlaget utan avvikelser.

## Begränsningar
- Källänkarna kommer från Wikipedia. Alla artiklar har **inte** öppnats en och en.
- `status` skiljer på belagt, anklagelse, omtvistat och administrationens egna påståenden. Åtal är anklagelser tills en domstol avgjort dem.
- Åtta händelser har bara Wikipedia som källa, se `via`.
- Åren 2021–2024 är tunnare, eftersom underlaget är allmänna årslistor.
- `scale`, `pressure` och `game_hook` är bedömningar för spelet, inte fakta.
- Epstein-tidslinjen täcker den politiska hanteringen. Att nämnas i filerna är inte bevis för brott.

## Licens
`raw_events.json` bygger på text från Wikipedia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Ange Wikipedia som källa om filen sprids vidare.

## Bygga om sidan
`python3 make_html.py`. (`fetch.py`, `parse.py` och `build.py` visar hur underlaget togs fram.)
