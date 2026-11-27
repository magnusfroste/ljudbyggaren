# Ljudbyggaren – koncept

**Mål (en sak):** Att höra hur ett ord är uppbyggt av ljud och sätta rätt bokstav på rätt plats.
Ingen läsförståelse, ingen stavningsregel, ingen tidspress – bara ljud → bokstav, i ordning.

**Målgrupp:** Svenska åk 1–3 (7–9 år), även åk F för den som möter bokstäverna.

**Kärnmekanik (touch först):** Kotten säger ett ord. Barnet trycker på bokstäverna i lådan, en i taget,
och de hamnar i rutorna i den ordning de trycks. Tryck på en fylld ruta för att ta tillbaka bokstaven.
När alla rutor är fyllda kontrolleras ordet direkt. Örat högst upp säger ordet igen, hur många gånger som helst.
Två brickor i lådan är lockbeten (b/d, m/n, u/n, a/å, e/ä).

**Nivåer:**
1. Tre ljud, ljudenliga ord: sol, bil, mat, fot, ros.
2. Fyra ljud med två konsonanter i rad: fisk, blom, sten, gris, svan.
3. Två stavelser, fem–sex bokstäver: kanin, banan, fågel, cykel, docka.

**5-minuterssession:** 15 ord i tre nivåer à fem ord. Ett ord tar 10–25 sekunder.

**Belöning barnet kan berätta om:** "Jag byggde femton ord. Fågel var svårast." Stjärna per ord,
stjärnräknare i listen, slutruta med antal stjärnor.

**Vad barnet lär:** Ljudsegmentering och bokstav-ljud-koppling – avkodningens första steg. Nivå 2 tränar
att två konsonanter kan stå i rad utan vokal emellan; nivå 3 tränar att hålla fler ljud i arbetsminnet.

**Lgr22 (1–3 punkter, ordagrant):**
- SV.1-3.1.1 – "Gemensam och enskild läsning. Sambandet mellan ljud och bokstav. Strategier för att avkoda, förstå och tolka ord, begrepp och texter."

**Varför det funkar på iPad:** hela ytan är fyra stora tryckytor (örat, rutorna, brickorna), ingen text att
läsa i spelbilden utöver en kort uppmaning, ingen drag, ingen tid, inget som kan förstöras. Fel kostar inget.

## Testplan (mätbara krav)

| Krav | Mått |
|---|---|
| Spelbart med bara fingrar | hela rundan går att spela med `Input.dispatchTouchEvent`, inga drag |
| Allt ryms | `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768, 768×1024, 390×844, 1440×900 |
| Tryckytor | brickor och rutor ≥ 48 px (≥ 88 px på iPad), örat ≥ 72 px, ljudknapp 48 px |
| Svensk text i barnets nivå | en uppmaning i spelbilden ("Lyssna och bygg ordet."), allt annat talat |
| Återkoppling + nytt försök | rätt → grönt + stjärna + ordet utskrivet; fel → rött, bokstaven tillbaka, efter två fel pulserar nästa rätta bokstav |
| Ingen inloggning/reklam/länkar | inga konton, inga externa länkar, endast kodsnutten från skolappar.com |
| Korrekt fakta | ordbanken granskad i `verify.cjs`: riktiga svenska ord, lockbeten finns inte i ordet |
| Ljud | varje mening som sägs har en mp3-fil (mp3 först, talsyntes bara reserv) |
| Rösttäckning | `verify.cjs` kräver 57/57 meningar |

## Granskning innan bygge (egen kritik, delegationsagent fanns inte i körningen)

- (a) Spelar ett barn frivilligt i fem minuter? Ja: loopen är "hör → bygg → stjärna → nästa ord", 15 ord,
  och barnet kan alltid trycka på örat. Risken är att nivå 3 blir långtråkig för den som redan läser –
  därför är nivåknappen alltid synlig.
- (b) Träffar det ett verkligt kunskapskrav? Ja, SV.1-3.1.1 ordagrant: sambandet mellan ljud och bokstav.
- (c) Teknisk risk? Låg: ingen fysik, ingen canvas, bara DOM-brickor. Största risken är röstgenereringen
  (edge-tts rate-limitar) – löst med sekventiell generator och mp3 som primär källa.
