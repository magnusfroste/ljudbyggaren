# Ljudbyggaren

Ljudbyggaren is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://ljudbyggaren.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/ljudbyggaren

> Lyssna på ett ord och bygg det med bokstäverna. Tränar sambandet mellan ljud och bokstav i svenska åk 1–3.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Lyssna på ett ord och bygg det med bokstäverna. Tränar sambandet mellan ljud och bokstav i svenska åk 1–3.

![Ljudbyggaren](public/kort.png)

**Spela:** https://ljudbyggaren.skolappar.org · **På Skolappar:** [skolappar.org/app/ljudbyggaren](https://www.skolappar.org/app/ljudbyggaren) · öppen källkod (MIT)

## Om appen

Ljudbyggaren tränar avkodningens första steg i svenska åk 1–3: att höra hur ett ord är uppbyggt av ljud och att sätta rätt bokstav på rätt plats, i rätt ordning.

Kotten säger ett ord. Barnet trycker på bokstäverna i lådan och de hamnar i rutorna i den ordning de trycks – tryck på en fylld ruta för att ta tillbaka bokstaven. När alla rutor är fyllda kontrolleras ordet direkt. Örat högst upp säger ordet igen, hur många gånger som helst, och varje ord sägs i sin helhet, aldrig bokstav för bokstav, så att barnet själv får göra ljudanalysen.

Nivå 1 tar korta ljudenliga ord (sol, bil, mat, fot, ros). Nivå 2 tar fyra ljud med två konsonanter i rad (fisk, blom, sten, gris, svan). Nivå 3 tar tvåstaviga ord (kanin, banan, fågel, cykel, docka), där fler ljud måste hållas i minnet.

I lådan ligger alltid två lockbeten – bokstäver som ser ut eller låter som en av ordets bokstäver (b och d, m och n, u och n, a och å, e och ä). Rätt ord ger en stjärna och ordet skrivs ut och läses upp. Fel ord kostar ingen stjärna: bokstäverna går tillbaka, och efter två försök pulserar nästa rätta bokstav. Femton ord i tre nivåer, ungefär fem minuter för en hel runda.

Lgr22, svenska åk 1–3: "Gemensam och enskild läsning. Sambandet mellan ljud och bokstav. Strategier för att avkoda, förstå och tolka ord, begrepp och texter." (SV.1-3.1.1)

Alla röster är inlästa på svenska och varje mening som sägs står också skriven, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut, inga uppgifter om barn.

## Läroplanen

Ljudbyggaren följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 1–3 – Läsa och skriva:** Gemensam och enskild läsning. Sambandet mellan ljud och bokstav. Strategier för att avkoda, förstå och tolka ord, begrepp och texter. (SV.1-3.1.1)

## Om Skolappar

Ljudbyggaren är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Ljudbyggaren körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
