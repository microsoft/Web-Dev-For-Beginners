# Lektionstester

Automatiserade kontroller för varje lektion. De finns här, inte i lektionsmapparna, så att koden som eleverna öppnar slipper testverktyg.

| Vad | Verktyg | Var |
|---|---|---|
| Webbläsarkontroller: sidan laddas, inga konsolfel och kärnfunktionen fungerar | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Python-bakändor där LLM-anropet ersatts med en lokal ersättning | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Markdown-regler för stil som påverkar hur en sida återges | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Länkar mellan filer i arkivet | [lychee](https://lychee.cli.rs/) | körs av CI |
| Vilka lektioner som finns och hur CI körs | | `lessons.json` |

Arbetsflödet för [lektions-CI](../../../.github/workflows/lesson-ci.yml) kör dessa kontroller för varje pull-begäran för de lektioner som ändrats, och för varje lektion varje måndag. Dess **CI-sammanfattnings** jobb visar en tabell med godkänt eller/underkänt för varje lektion.

## Kör testerna på din dator

Du behöver [Node.js](https://nodejs.org/) 26 (den aktuella LTS-versionen) och Python 3.12 eller senare för Python-lektionerna. Kommandona fungerar i PowerShell, Kommandotolken, macOS Terminal och Linux-skal.

```bash
cd tests
npm ci
npx playwright install chromium
```

Vissa lektioner måste installeras eller byggas innan deras webbläsartest kan köras:

| Lektion | Kör först (från arkivets rotmapp) |
|---|---|
| `5-browser-extension` | `npm ci` och `npm run build` i `5-browser-extension/start` och `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` i `7-bank-project/api` |
| `quiz-app` | `npm ci` i `npm run build` i `quiz-app` |
| `memory-game` | `npm ci` i `npm run build` i `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Gå sedan till `tests` mappen:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Python-lektioner, från arkivets rotmapp:

```bash
python -m pytest tests/python -m "not live"
```

Lint Markdown och kontrollera lokala länkar för en lektion, från arkivets rotmapp:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Installera lychee från dess [releases-sida](https://github.com/lycheeverse/lychee/releases). Docsify-jobbet kontrollerar också rotguider, GitHub Markdown-mallar och den här README-filen; genererade översättningar ingår inte. Webbläsartestet öppnar kärnlektionerna från sidofältet och kontrollerar quizlänkarna mot kursordningen.

### Tester som anropar en riktig LLM

Tester märkta med `live` skickar en riktig begäran till en OpenAI-kompatibel slutpunkt. De hoppas över om inte alla tre miljövariablerna är inställda:

| Variabel | Exempel |
|---|---|
| `LLM_API_KEY` | din nyckel (checka aldrig in den) |
| `LLM_BASE_URL` | slutpunktens `/v1` bas-URL |
| `LLM_MODEL` | ett modellnamn som slutpunkten tillhandahåller |

```bash
python -m pytest tests/python -m live -rs
```

CI kör dem endast enligt veckoschemat och vid manuella körningar, aldrig för pull-begäranden. Lägg till en arkivhemlighet `LLM_API_KEY` och arkivvariabler `LLM_BASE_URL` och `LLM_MODEL`. Utan dem rapporteras testerna som ”hoppade över”, inte ”misslyckade”.

### Webbläsartester som anropar ett riktigt API

Playwright-tester märkta med `@live` använder det riktiga nätverket i stället för mockar. Webbläsartilläggets live-test frågar det kostnadsfria [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) om `SW1A` postnummerområdet. Det kräver ingen nyckel och hoppas över om inte `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Kör först `$env:LIVE_NETWORK = "1"` i Windows PowerShell `npx playwright test --grep @live`. CI kör dem enligt veckoschemat och vid manuella körningar.

### Arbeta offline

- CDN-filer (Font Awesome, docsify) hämtas från `node_modules`, så webbläsartesterna behöver inte internet. Varje CDN-version som en lektion läser in behöver ett motsvarande alias i `package.json`, till exempel `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot ignorerar avsiktligt dessa alias: uppdatera dem tillsammans med lektionens HTML och integritetshash.
- Minnesspelet använder systemteckensnitt, så `npm run build` behöver inte ladda ner teckensnitt efter `npm ci`.

## Lägg till ett test för en ny lektion

1. Lägg till lektionen i `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` avgör vilka CI-steg som körs:

   | Typ | Installera | Lint kod | Bygg | Enhetstester | Webbläsartest |
   |---|---|---|---|---|---|
   | `content` (ingen kod) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (webbplatsen) | `npm ci` i rotmappen | | `npm run convert` (lektionernas PDF) | | ✓ |
   | `extension` | `npm ci` i var och en av `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` i var och en av `packages` | `npm run lint` (ESLint och Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` i var och en av `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` fil i `pytest` | om `spec` är inställd |

   Varje lektion får också markdown-lint och länkkontrollen. Valfria fält: `packages` (npm-projektmappar), `pytest` (en fil i `python/`), `markdown` (globmönster för lint, standardvärde `<path>/**/*.md`) och `watch` (globmönster som utlöser lektionen, standardvärde `<path>/**`).

2. Skriv `specs/11-my-lesson.spec.ts`. Importera `test` och `expect` från `../helpers/fixtures`: testfixturen får testet att misslyckas vid alla ohanterade fel eller konsolfel och serverar CDN-filer lokalt. Kontrollera att sidan laddas och att det viktigaste som lektionen bygger fungerar. Kopiera den befintliga specifikation som ligger närmast som utgångspunkt.

3. Lägg till `'11-my-lesson/**'` i push `paths` listan i [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Alla PR:er startar arbetsflödet; manifestet väljer endast berörda lektioner, och en orelaterad PR eller PR med enbart översättningar får ändå en **CI-sammanfattning**.

4. Kör den nya specifikationen lokalt och öppna sedan din pull-begäran. Tabellen för **CI-sammanfattning** visar din lektion.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->