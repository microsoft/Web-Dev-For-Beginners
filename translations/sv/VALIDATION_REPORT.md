# Valideringsrapport: lektioner, exempel och CI

| | |
|---|---|
| Kodförråd | microsoft/Web-Dev-For-Beginners, grenen `main` på `93b9967a` |
| Arbetsgrenar | Ursprunglig granskning: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). Uppföljning av dokumentationen sammanfogades i [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); efterföljande åtgärder finns på `docs/course-validation-2026-12-09`. |
| Datum för varje kontroll och versionsuppslagning | 2026-12-09 (UTC) |
| Omfattning | Engelska lektioner och kod. `translations/` och `translated_images/` kontrollerades eller redigerades inte. |

## Sammanfattning

**Aktuell status:** Se [de 16 fynden och deras belägg](#disposition-of-the-16-validation-findings). Ett godkänt exempel eller en ren npm audit är inget bevis på att alla webbadresser från tredje part fungerar, att grenskydd är aktiverat eller att den uppströms säkerhetsöversikten är tom.

| Uppföljningskontroll (2026-12-09 UTC) | Verifierat resultat |
| --- | --- |
| [Fullständig körning av fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Alla 14 lektionsjobb godkändes, inklusive den direkta koldioxidkontrollen. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) godkändes banktesten och alla 11 simulerade Python-tester. Den [faktiska kurscontainern](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) startade med Node v26.15.0 och GitHub CLI 2.106.1. Kl. 15:23 UTC [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) väntade fortfarande på en runner; den samlade körningen var **inte** grön ännu. |
| Senaste PDF-filen och instruktionerna för deltagare | Chromium bekräftade att den återgivna länken till kursindexet leder till `application/pdf`, inte en Docsify-rutt, och att alla 24 kärnlektioner återges. [Riktad körning av fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) stod i kö bakom den fullständiga körningen. Alla 98 engelska Markdown-filer godkändes lokalt. |
| Säkerhet och routning | Inga npm-fynd i de sju låsfilerna. Den fastlåsta paths-filter-åtgärden valde inga lektioner för ändringar som enbart gällde genererade filer eller inte hörde till, endast frågesporten för persiska frågesportsdata och endast containern för `.devcontainer/devcontainer.json`. Båda genererade README-blocken är oförändrade jämfört med den uppströms versionen. |
| [Senaste rapporten om externa länkar](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 fel, 0 tidsgränsöverskridanden** bland 1 071 förekomster: 954 fungerade, 97 exkluderades och 5 stöddes inte. Tolv hade HTTP 403, två var GitHub-märken som krävde inloggning (404), och en var den genererade IoT-genvägen (400). Den externa kontrollen är fortfarande röd. |

| | Före | Efter |
|---|---|---|
| Lektioner och projekt som CI håller reda på ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Lektioner med bygg- och test-CI som körs vid pull requests | **0 / 14** | **14 / 14** |
| Körbara enheter som installeras, byggs och godkänns i sina webbläsar- eller API-kontroller | 4 / 15 | **15 / 15** |
| Webbläsartester (Playwright, Chromium) | inga | 40: 39 godkändes lokalt; den verkliga koldioxid-API-kontrollen är reserverad för veckovis och manuell CI |
| Python-tester med simulerad LLM | inga | 11 godkända, 4 direkta tester som hoppas över utan problem när hemligheter saknas |
| npm audit-fynd i deltagarpaketen (extension start and solution, bank API, quiz-app, memory-game) | 56 (0 låga, 26 måttliga, 24 höga, 6 kritiska) | 0 |
| npm audit-fynd i rotpaketet (PDF-verktyg) | 17 (1 låg, 5 måttliga, 11 höga, 0 kritiska) | 0 |
| Lektioner som är beroende av en avvecklad extern tjänst | 3 (5, 9, 10) | 0 |
| Arbetsflöden med en uttrycklig `permissions` blockering | 3 / 5 | 6 / 6 (inkluderar `curriculum-build-validation.yml`, tillagt uppströms under granskningen) |
| Handskrivna arbetsflöden som använder åtgärder med föråldrade Node-körtider (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Arbetsflöden där alla åtgärder är låsta till en fullständig SHA | 5 / 5 | 6 / 6 |

- **Åtgärdat:** 11 av de 15 körbara enheterna hade minst ett fel som hindrade installation, återgivning eller funktion. De listas i [Resultat per exempel](#per-sample-results). Varje åtgärd är en separat commit och täcks av ett test i `tests/`.
- **Borttaget:** den distribution till Azure som aldrig utlöstes och den trasiga dagliga automatiseringen av repository-status. Både det genererade arbetsflödet och dess Markdown-källa togs bort; det utförde inga lektionskontroller. Se [Arbetsflödesinventering](#workflow-inventory) för belägg för felen och skälet till borttagningen.
- **Fortfarande underkänt:** ingen enhet underkänns i sina kontroller.
- **Ersatta avvecklade tjänster** (andra omgången, se [Andra omgången: största riskerna](#second-round-top-risks)):
  - Lektion 9 och 10 använde GitHub Models, som avvecklades 2026-07-30. Nu läser de `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` och dokumenterar Microsoft Foundry och Ollama (gratis, lokalt).
  - Lektion 5 använde CO2 Signal API, som inte längre kan nås. Den anropar nu det kostnadsfria API:t [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### Så här validerades det

1. **Lokalt.** Varje enhet installerades från ett rent tillstånd (`npm ci`), och lintades, byggdes och testades sedan. De fullständiga Playwright- och pytest-testsviterna kördes (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Varje lektionsjobb i `lesson-ci.yml` kördes med `workflow_dispatch`, en lektion per körning: 14 av 14 godkända, 61–127 s vardera. Ytterligare två act-körningar:
   - Ett **negativt test**: om man tar bort `<script>` taggen från lösningen till lektion 2 i rymdspelet misslyckas jobbet vid ”Browser tests”. Testspåret laddas också upp som en `playwright-06-space-game` spårningsartefakt, och sammanfattningen återges `❌ failure`.
   - En **simulering av push** av `dorny/paths-filter`: en push med enbart README väljer endast `00-docsify-site`, och en push med enbart frågesportsdata väljer endast `quiz-app`.
3. **En verklig GitHub-körning.** Grenen pushades till forken `leestott/Web-Dev-For-Beginners`, och utkastet till PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) utlöste `pull_request`. [Lesson CI run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (försök 2, head `f0608119`) godkände alla 16 jobb på ungefär 2 minuter: Pick lessons, 14 lektioner och CI summary. Grenen kunde inte pushas till `microsoft/Web-Dev-For-Beginners` (HTTP 403: tokenen är inte SAML-auktoriserad för organisationen).
4. **Den sista GitHub-körningen, efter den andra omgången.** [Lesson CI run 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, head `04f9b8c6`) godkände alla 16 jobb, inklusive den direkta Carbon Intensity-kontrollen mot det verkliga API:t. Körningen före den, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) vid `31a8fc33`, misslyckades endast med den direkta kontrollen eftersom API:t avvisar `SW1`; `04f9b8c6` åtgärdade det.
5. **Efter säkerhetsomgången.** [Lesson CI run 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, head `9bb3257d`) godkände alla 16 jobb, inklusive den direkta kontrollen. Fork-PR [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) körde också båda pull request-arbetsflödena utan fel vid `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) och [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Uppföljning av dokumentationen efter #1988 (2026-12-09)

Den uppströms versionen sammanfogades [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) vid `b48f085c`. Uppföljningen omfattar alla 98 engelska Markdown-filer, inklusive ändringsloggen, agentguiden, GitHub-mallarna och testguiden. Genererade översättningar har uteslutits. Alla 98 klarade kursens lint-regler och en lokal kontroll av filer, bilder och rubrikfragment. Alla 24 kärnlektioner återgavs i Chromium med länkar till de motsvarande 48 frågesporterna. Vi körde chattlektionens två dokumenterade Python-filer tillsammans mot en låtsasleverantör, inklusive två meddelanden i följd och ett fel för tomt meddelande.

Kontrollerna upptäckte problem som kontroller av enbart filförekomst inte kan hitta: tio länkar till frågesporter ledde till ett index i stället för frågesporten, kodstängsel i spel svalde efterföljande instruktioner och chattexempel anropade Flask-funktioner i en FastAPI-app. De korrigerade spelexemplen kördes också tillsammans och flyttade skeppet som svar på de dokumenterade händelserna. [Forkens Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) godkände alla 16 jobb vid `0b932011`.

En lyckad lokal kontroll **fastställer inte** att en extern tjänst går att nå eller att varje illustrativt kodfragment är ett fristående program. Rapporten över [runnerns fullständiga länkkontroll](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) kontrollerade Markdown och HTML: 1 047 länkar, 24 fel och ett tidsgränsöverskridande. De flesta felen var HTTP 403 eller 429; en var en lokal utvecklingsadress. De två måladresserna för märken som krävde inloggning returnerade 404 (se #1968 nedan), och den korta IoT-länken i den genererade kurslistan returnerade 400. Räkna inte blockerade förfrågningar som verifierade länkar. Ärenden är inaktiverade på forken, så rapporten finns i körningssammanfattningen i stället för i ett fork-ärende.

**Uppströms triagering vid `b48f085c`:** 43 tidigare identifierade ärenden hade stängts; 16 var fortfarande öppna vid den ögonblicksbilden. Stäng inte en begäran bara för att dess filer har ändrats. Att till exempel flytta frågesportsdata tillhandahöll inte de språk som efterfrågades i #1681. Den valfria checklistan för självstudier för #1840 sammanfogades senare i [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) vid `1a2f0e4d`. Den sammanfogningen omfattade inte åtgärderna nedan.

| Granskade öppna PR:er | Rekommenderad åtgärd | Belägg i uppströmsversionen `main` |
| --- | --- | --- |
| #1971 | Stäng som överspelad | Banklektionen länkar redan till `codepen.io`. |
| #1969, #1936, #1961, #1798 | Stäng som överspelad | De engelska lektionerna länkar redan till den fungerande Narrator-guiden och handboken för KF6 Konsole. |
| #1962, #1802, #1775 | Stäng som överspelad | Chattlektionen använder inte längre Models-lekplatsen; Docsify har en inledande doctype och ett HTTPS-skript; de berörda arbetsflödena togs bort eller har inte längre de olåsta stegen. |
| #1968 | Kandidat för sammanslagning efter obligatoriska uppströmskontroller och granskning | Hela diffen ändrar två måladresser för märken. Båda de gamla webbadresserna returnerade 404 vid utloggning; det föreslagna repository-hemsidesmålet går att nå. Patchen kan tillämpas utan konflikter. |
| #1799, #1931 | Stäng inte som dubbletter | Den första tar även bort gammal felstil; den andra ändrar även översatta länkar utöver engelska. Alla dessa ändringar finns inte i `main`. |

Detta är en triagerapport, inte ett påstående om att PR-statusar har ändrats: den uppströms autentiseringsuppgiften kunde inte stänga ens den verifierade CodePen-dubbletten (HTTP 403). Kontrollera aktuell status innan du agerar, särskilt för Dependabot-PR:er som stängs automatiskt.

## Utformning av arbetsflödet

**Val: ett matrisarbetsflöde med `dorny/paths-filter` plus ett återanvändbart arbetsflöde, inte en anropsfil per lektion.**

- [`tests/lessons.json`](../../tests/lessons.json) är den enda listan över lektioner. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) omvandlar den till paths-filter-filtren och jobbmatrisen, så att en lektion läggs till genom en JSON-post och en specifikationsfil. Fjorton nästan identiska anropsfiler skulle börja skilja sig åt.
- Varje pull request rapporterar en **CI-sammanfattning**. Underhållare kan kräva den i stället för 14 jobbnamn. Oförändrade lektioner körs inte.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) tar emot de obligatoriska indatafälten `lesson-path`, `type`, `node-version` och `python-version`, samt `lesson`, `spec`, `pytest`, `packages`, `markdown` och `live`. Stegen körs i följande ordning:
  1. Lint Markdown-filerna.
  2. Kontrollera länkar mellan filer (offline).
  3. Installera med `npm ci` (eller pip).
  4. Linta koden.
  5. Bygg.
  6. Enhetstester.
  7. Playwright.
  8. Live-tjänsttester (endast schemaläggning och körning): LLM-testerna och `@live` webbläsartesterna.
  9. Ladda upp spårningsfiler vid fel.
  10. Registrera resultatet.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **Utlösare:** alla PR:er; sökvägsfiltrerade pushar till `main`; måndagar kl. 03.17 UTC; samt manuell körning med en valfri `lessons` lista. Inuti arbetsflödet `some-with-excludes` väljer berörda lektioner och ignorerar genererade översättningar. En PR som bara innehåller översättningar eller saknar relevans får en sammanfattning, inte en kontroll som förblir väntande.
  - **Jobb:** `changes` väljer `lesson` matrisen; `native` testar backend-systemen på Windows och macOS vid fullständiga schemalagda/manuella körningar; `devcontainer` startar den faktiska kursavbildningen vid fullständiga körningar och ändringar i containrar. `ci-summary` rapporterar resultaten och misslyckas om en miljökontroll misslyckas eller om en/misslyckad lektion saknas.
  - Varje åtgärd är låst till en fullständig commit-SHA med en versionskommentar.
  - Behörigheter: `contents: read` längst upp. Jobbet `changes` får också `pull-requests: read`, som paths-filter behöver för att lista filerna i en PR.
  - `concurrency` avbryter ersatta PR-körningar.
  - npm- och pip-cachar nycklas utifrån låsfilerna och requirements-filerna.
  - Utcheckningar använder `persist-credentials: false` och hoppar över översättningsmapparna.
- **Live-tjänsttester** körs endast på `schedule` och `workflow_dispatch`, med `LIVE_NETWORK=1`. LLM-testerna läser `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` och `vars.LLM_MODEL`, och hoppas över med en förklaring om något av dem saknas. Webbläsartestet `@live` anropar det riktiga Carbon Intensity API, som inte behöver någon nyckel. Pull requests behöver aldrig hemligheter och anropar aldrig riktiga tjänster.
- Docsify-jobbet bygger lektions-PDF:en (`npm run convert`) och sparar `english-course-pdf` artefakten i 30 dagar. Den [inskickade PDF:en](../../pdf/readme.pdf) kräver ingen inloggning och upphör aldrig att gälla.

Så här kör du testerna lokalt och lägger till en lektion: [`tests/README.md`](tests/README.md) och det nya avsnittet ”CI och testning” i [CONTRIBUTING.md](CONTRIBUTING.md).

## Matris för arbetsflödestäckning

### Före

Det enda arbetsflödet som berörde lektionsinnehåll var `links.yml`. Det körs varje vecka, inte på pull requests, och kontrollerade även alla översättningar, så en körning tog cirka 1 timme och 27 minuter. Inget arbetsflöde installerade, byggde, lintade eller testade någon lektion.

| Lektion / enhet | Bygg | Test | Lint | Länkkontroll | Utlöses av PR | Arbetsflödesfil | Status för senaste körningen |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (rot) | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | ✅ lyckades, 2026-12-06 ([körning 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | varje vecka | ❌ | links.yml | samma |
| 2-js-basics | n/a | n/a | ❌ | varje vecka | ❌ | links.yml | samma |
| 3-terrarium | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 4-typing-game | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 5-browser-extension | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 6-space-game | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 8-code-editor | n/a | n/a | ❌ | varje vecka | ❌ | links.yml | samma |
| 9-chat-project | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| 10-ai-framework-project | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |
| Git-Basics | n/a | n/a | ❌ | varje vecka | ❌ | links.yml | samma |
| quiz-app | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml; SWA-arbetsflödet kördes aldrig | 0 körningar |
| memory-game | ❌ | ❌ | ❌ | varje vecka | ❌ | links.yml | samma |

### Efter

Alla rader använder `lesson-ci.yml` → `_lesson-ci.yml`. Det ursprungliga GitHub/act-underlaget kommer från den [första fullständiga körningen efter migreringen av leverantör](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). Åtgärdskörningen [testar](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) den uppdaterade koden. Den veckovisa externa länkkontrollen är separat från dessa lektionsjobb.

| Lektion / enhet | Typ | Bygg | Test | Lint | Länkkontroll | Utlöses av PR | Senaste körning |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (rot) + `npm run convert` (PDF) | 3 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | innehåll | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | innehåll | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | statisk | n/a (ingen byggprocess) | 1 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | statisk | n/a (ingen byggprocess) | 2 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | tillägg | `npm ci` + webpack-bygge (start och lösning) | 3 Playwright (uppackad MV3), +1 live | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | statisk | n/a (ingen byggprocess) | 12 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint, Prettier + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | innehåll | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | pip-installation | 8 pytest + 2 Playwright (+1 live) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | pip-installation | 3 pytest (+3 live) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| git-basics | innehåll | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub; act testade ursprungligen 7 |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |

Dellektionerna 1–4 i 7-bank-project och lektionerna 1–3 i 5-browser-extension innehåller bara material. De täcks av respektive lektions markdown- och länkkontroller; den körbara koden finns i `api/`, `solution/` och `start/`.

## Översikt över arbetsflöden

| Arbetsflöde | Syfte | Ändringar i åtgärder | Behörigheter | Status |
|---|---|---|---|---|
| `_lesson-ci.yml` | Återanvändbart installations-, lint-, bygg- och testjobb för en lektion | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (alla låsta till SHA, node24-körmiljö) | `contents: read` | **Tillagt** |
| `lesson-ci.yml` | Väljer ändrade lektioner, kör matrisen, lägger till inbyggda/backend- och containerkontroller samt rapporterar sammanfattningen för varje PR | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2; inbyggda jobb återanvänder den SHA-låsta setup-node/setup-python | `contents: read`; `pull-requests: read` på `changes` endast | **Tillagt** |
| `links.yml` | Veckovis extern länkkontroll; öppnar ett ärende endast där ärenden är aktiverade | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 oförändrad. Gles utcheckning med enbart engelska, `--root-dir`, tidsgräns på 30 minuter. Olösta länkar gör att körningen misslyckas även i forks. | gällde endast jobbnivån `issues: write` endast → toppnivå `contents: read`, jobb `contents: read` + `issues: write` | **Rapporteringen åtgärdad**; externa resultat kvarstår |
| `lock.yml` | Låser avslutade ärenden | `OSDKDev/lock-issues` v1.1 (node12-körmiljö, inte underhållen) → `gh issue lock` med det förinstallerade GitHub CLI | saknades (standardinställning för arkivet) → toppnivå `{}`, jobb `issues: write` | **Åtgärdat** |
| `stale.yml` | Markerar inaktuella ärenden och PR:er | åtgärder/stale v6.0.1 (node16) → v11.0.0 (node24) | gällde endast jobbnivån → toppnivå `{}`, jobb `issues`/`pull-requests: write` | **Åtgärdat** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Distribuera quiz-app till Azure SWA | — | saknade inställning | **Borttaget.** Den enda utlösaren var `workflow_dispatch`, men jobbets `if` krävde en `push` eller `pull_request` händelse, så det kunde aldrig köras (0 körningar någonsin). Det använde också checkout v3. Lektions-CI bygger och testar nu quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | gh-aw agentiskt dagligt statusärende; dagligt schema och manuell körning, inga sökvägsfilter; aktiverings-, agent-, detekterings- safe_outputs och slutsatsjobb | Det genererade arbetsflödet och dess källa togs bort, inklusive dess föråldrade Node 20-åtgärd för download-artifact | gällde toppnivån `{}`, läsbehörigheter för agenten, säkra utdata `issues: write`och slutsats `discussions`/`issues`/`pull-requests: write` → borttaget | **Borttaget.** [Körning 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) misslyckades 2026-12-08: ”Åtgärden ’Execute GitHub Copilot CLI’ nådde tidsgränsen efter 20 minuter”, följt av en saknad `agent-output` artefakt. Det här valfria rapporteringsarbetsflödet bidrog inte med någon lektionsbyggnad eller testtäckning. |
| `curriculum-build-validation.yml` | Tillagt uppströms i [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) medan den här grenen var öppen. På PR:er som berör quiz-app, memory-game eller tillägget bygger det om varje produktionspaket och kontrollerar utdata med `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 och Node 22.23.5 → 26, för att matcha de andra arbetsflödena och `engines` fälten | `contents: read` (oförändrad) | **Åtgärdat.** Alla 10 uppströmskörningar den 2026-12-09 misslyckades, inklusive #1982:s egen: starttilläggets `src/index.js` innehåller endast kommentarer för deltagare, så webpack skapar en tom `dist/main.js` och kontrollen av att den inte är tom misslyckades. Startraden anger nu `allow-empty`, vilket fortfarande kräver att bygget genererar om filen. Det överlappar med Lektions-CI, som också bygger och webbläsartestar dessa enheter. |
| `.github/dependabot.yml` | Veckovisa uppdateringar | **Tillagt:** github-actions; npm för `/`, tillägget `start` och `solution`, bank `api`, `memory-game`, `quiz-app` och `tests` (minor- och patchversioner grupperade; CDN-alias och docsify-huvudversioner ignorerade); pip för `tests/python`; devcontainers. 7 dagars väntetid. | n/a | **Tillagt** |

Alla arbetsflöden klarar actionlint 1.7.12 med shellcheck.

### Varför den dagliga statusautomationen togs bort

Den uppströmskörning som länkats ovan kontrollerades på nytt 2026-12-09. Den misslyckades efter 21 minuter och 58 sekunder, med en tidsgräns på 20 minuter för Copilot CLI och ett efterföljande fel på grund av en saknad artefakt. Den rapporterade även ogiltiga checkout-indata `depth` och en föråldrad Node 20-åtgärd. Syftet var att skapa ett AI-skrivet statusärende, inte att validera kursinnehåll.

Både `.github/workflows/daily-repo-status.lock.yml` och `.github/workflows/daily-repo-status.md` har tagits bort. Om Markdown-källan behålls kan en senare `gh aw compile` återskapa det trasiga schemat. Borttagningen stoppar återkommande fel utan att gissa på en längre tidsgräns, kräva `COPILOT_GITHUB_TOKEN`, eller ersätta rapporteringsfunktionen med en overifierad implementation. CI för lektionerna samt arbetsflödena för länkar, inaktuella ärenden och ärendelås finns kvar.

Efter borttagningen klarade alla fem återstående arbetsflödesdefinitioner actionlint med shellcheck, rapporten klarade markdownlint och en sökning i `.github/workflows` hittade inga återstående referenser till den borttagna automationen. Ingen kod för elever eller några översättningsfiler ändrades i denna korrigering.

Detta är en borttagning, inte en lyckad reparation av det gamla arbetsflödet. Historiska misslyckade körningar är fortfarande synliga, och det dagliga schemat uppströms fortsätter tills borttagningen har slagits samman till `main`. Ingen standardgren har pushats och inga inställningar för repository-arbetsflöden har ändrats. Om valfria AI-statusrapporter återinförs bör det göras som en separat, validerad underhållsändring.

## Versionstabell

Värdena för ”senaste” hämtades 2026-12-09:

| Källa | Så hämtades uppgifterna |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (senaste posten med `lts` angivet; den senaste posten som inte är en förhandsversion har samma version) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Åtgärder** | varje åtgärds GitHub-release-tagg löstes upp till dess commit-SHA |
| **devcontainer** | devcontainers/images-manifestet och `ghcr.io/devcontainers/features` taggarna |

### Körtider och miljö

| Komponent | Då | Nu | Senaste tillgängliga | Källa |
|---|---|---|---|---|
| Node.js (CI `node-version`) | ingen CI för lektionerna | `26` | 26.15.0 ”Lithium”, aktiv LTS, släppt 2026-12-07 | nodejs.org |
| Node `engines` (tilläggsstart/lösning) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (bank-API) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, tester) | inga | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | ingen CI för lektionerna | `3.15` (Linux); `3.12` (inbyggd backend-matris) | 3.15.3 | python-versions-manifestet |
| Python (lektionernas README-filer) | inte angivet | 3.12 eller senare; inkluderar skalbaserade virtuella miljöer | 3.15.3 | python-versions-manifestet |
| Dev container-avbildning | `universal:2` | `universal:6` | 6.1.16 | devcontainers/images-manifestet |
| Dev container Node-funktion | inga | `node:2` med `version: 26` (Node 26.15.0, npm 11.21.3 verifierade) | funktion 2.1.2 | ghcr.io-taggar; `@devcontainers/cli` bygget 0.92.0 på `base:noble` |
| Dev container-tillägg | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot slogs samman med Copilot Chat i början av 2026; Azure Account blev föråldrat i januari 2025 | VS Code-bloggen 2025-11-04; README-filen för vscode-azure-account |
| Manifest för webbläsartillägg | MV3 | MV3 (ingen ändring behövs) | MV3 är den aktuella manifestversionen för Chrome | Chrome-tilläggsdokumentation (developer.chrome.com är blockerat från sandlådan och kunde därför inte kontrolleras på nytt detta datum) |

Den första lokala kontrollen använde `base:noble` eftersom värden saknade diskutrymme. Det [värdbaserade dev-container-jobbet](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) byggde och startade därefter den faktiska `universal:6` konfigurationen och verifierade Node 26 och `gh` inuti den.

### npm-paket

| Komponent | Då | Nu | Senaste tillgängliga | Källa |
|---|---|---|---|---|
| express (bank-API) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (bank-API, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Blockerat: eslint-plugin-react-peerberoendet `eslint` är `^3 … ^9.7` | npm |
| prettier (bank-API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (tillägg) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (tillägg) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (tillägg) | ^1.15.0 | borttaget (första omgången: ^1.22.0). Tillägget använder nu den inbyggda `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (låsfil 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, rotwebbplats) | utan versionsangivelse `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`. I docsify 5.x `lib/` innehåller ett äldre bygge av 4.13.1, så webbplatsen körde docsify 4-kod | `docsify@5.1.0/dist/docsify.min.js`, låst med SRI (första omgången låste till 4.13.1) | 5.1.0 | npm `docsify` dist-tags och tarballen för 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (rörlig) | låst till 0.9.0 med SRI | 0.9.0 | npm |
| docsify-to-pdf (rotens devDependency) | 0.0.5 | borttaget: ersatt av `scripts/build-pdf.mjs` | 0.0.5, senast publicerad 2020-04-03 (underhålls inte) | npm |
| marked (rot, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (rot, PDF) | — | 1.65.2 (exakt, samma som `tests/`, så båda använder Chromium-revision 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 och tre 6.x-versioner | 7.3.1 från jsDelivr, i enlighet med npm-spegeln och SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [version](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Bankens statiska server | lite-server 2.6.1 | http-server med SPA-reservlösning | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Python-paket, AI-modell och åtgärder

| Komponent | Då | Nu | Senaste tillgängliga | Källa |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | ej versionslåsta i README-filerna | README-filerna oförändrade; CI låser till 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | samma | PyPI |
| langchain / langchain-openai / requests | ej versionslåst | CI låser till 1.5.3 / 1.8.8 / 2.34.2 | samma | PyPI |
| AI-slutpunkt och modell (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. README-filerna visar Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) och Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models pensionerades helt 2026-07-30 | GitHubs ändringslogg, 2026-07-01; Foundry `/openai/v1` slutpunkt och `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, och `gemma4:e4b` i dess `integration/reg_release_test.go` (alla kontrollerades 2026-12-09) |
| API för koldioxiddata (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS-namnet kan inte längre slås upp) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: gratis, ingen nyckel, CORS (`access-control-allow-origin: *`), CC BY 4.0. Exempelområde `SW1A` | Electricity Maps, efterföljaren till CO2 Signal, kräver ett betalabonnemang eller en provperiod på 14 dagar | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), läst 2026-12-09; livesvar från en GitHub-runner 2026-12-09 |
| Testverktyg (ny) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | samma | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub-releaser |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub-releaser |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub-releaser |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | GitHub releases |
| OSDKDev/lock-issues | v1.1 (node12) | borttagen (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | samma | GitHub releases |

## Resultat per exempel

”Före” är resultatet på `main` vid `93b9967a`. Installation och bygge kördes från en ren mapp. Webbläsarkontrollerna är Playwright-specifikationerna i [`tests/specs/`](../../tests/specs).

| Sökväg | Installation | Bygge | Körning | Webbläsarkontroll | Före → efter, och vad som var fel |
|---|---|---|---|---|---|
| `index.html` + `docs/` (docsify-webbplats) | roten `npm ci`: ❌ EINTEGRITY → ✅ | PDF med lektioner: `npm run convert` ✅ (24 lektioner, 449 sidor) | ✅ | 3/3 ✅ | ❌ → ✅. Ett Google Fonts- `<link>` tidigare `<!DOCTYPE>` framtvingade quirks-läge. En HTML-tagg i konfigurationen `<script>` hindrade `window.$docsify` (namn, navigeringsfält, alias) från att köras. Alla 18 navigeringslänkar på andra språk öppnade 404-sidan. docsify var inte versionslåst (nu 5.1.0 `dist/` med SRI). PDF-verktyget ersattes (npm audit i roten 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (plantor laddas, dra dem till burken) | ✅ → ✅. SRI lades till för Font Awesome. README: Windows-alternativ till `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (spela två gånger, meddelande om fel bokstav) | ❌ → ✅. Duplicerade `<body>`/`<h1>` och `...existing code...` platshållare; inmatningen förblev inaktiverad efter det första spelet. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (laddas utan paketering, popupen renderas) | ✅ → ✅. npm audit 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (popupen renderas och visar koldioxiddata från ett simulerat API; användarvänligt meddelande när API:et avvisar postnumret) + 1 `@live` testa mot det riktiga API:et | ❌ → ✅. `calculateColor is not defined` i paketet med strict mode, så att det inte hände något när man skickade in. npm audit 8 → 0. CO2 Signal API:et som det anropade finns inte längre: det använder nu det kostnadsfria Carbon Intensity API:et, `fetch` i stället för axios, och `host_permissions` endast för den värden i stället för `<all_urls>`. API-dokumentationen använder `SW1` som exempel, men det aktiva API:et avvisar det (400 ”Ingen matchning för postnumret hittades.”); lektionerna använder `SW1A`, som fungerar. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (hjälten och fienderna ritas upp) | ❌ → ✅. `<script src="app.js">` saknades, så arbetsytan förblev tom. Stjärnan använde ett teckensnitt som aldrig renderades. |
| `6-space-game/{3,4,5,6}-*/solution` och alla `your-work` startprojekt | n/a | n/a | ✅ | 10/10 ✅ (renderas, piltangenterna flyttar hjälten, spelet avslutas och startas om) | ✅ → ✅. |
| `6-space-game/solution` (förbättrad) | n/a | n/a | ✅ | 1/1 ✅ (startar, reagerar på tangenter, pausas) | ❌ → ✅. En felaktig SRI-hash blockerade Font Awesome; manifestet och 3 mp3-filer gav 404; `<style>` låg utanför `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (ogiltig låsfil) → ✅ | n/a | ✅ | `npm test`, API-registrering/inloggning/transaktion och CORS ✅ | Express 5, ESLint 10, audit 5 → 0. `npm run lint` framtvingar nu att Prettier-kontrollen godkänns. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | Registrera, logga in, uppdatera `/dashboard`, verifiera kontonamn, lägg till en transaktion och hantera en okänd användare ✅ | Använder undervisnings-API:et, inte en kontodatabas i lokal lagring. Tog bort duplicerade formulärhanterare, den inaktiva temaväxlaren och den valutaspecifika Amount-ikonen. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ avslutskod 3 → ✅ | 8 pytest ✅ (LLM simulerad av en lokal falsk server) | ❌ → ✅. `uvicorn.run(app, reload=True)` avslutas; `.env` hade aldrig lästs in. I den andra omgången ersattes den avvecklade GitHub Models-slutpunkten med `LLM_*` inställningar, och valfria samplingsparametrar skickas bara när de har angetts (resonemangsmodeller avvisar dem). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (skicka meddelande, svar visas; Enter; tomt värde avvisas) | ❌ → ✅. `BASE_URL` var en bidragsgivares Codespace-URL med ett avslutande snedstreck. Ett manifest som saknades gav 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ mot den falska servern | 3 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. Den hårdkodade GitHub Models-slutpunkten har avvecklats och fungerade därför inte för eleverna. Skripten läser nu `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, 95,29 kB för startposten i stället för 777,21 kB | ✅ | 8/8 ✅: dataintegritet, slutförande, djuplänk, regionala matchningar, engelsk reservlösning, exakt ett persiskt språksegment och RTL-innehåll | Alla 16 språkfiler är tillgängliga i en gles utcheckning. Webbläsaren hämtar bara den valda filen. Ingen varning om för stort segment eller felsökningsdump. Audit 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, ingen hämtning av teckensnitt eller varning om härledd rot | ✅ | 4/4 ✅ (startbräde, vinst, klick på matchat par igen, udda rutnätsstorlek) | `next dev` visade spelet utan att skapa `AGENTS.md`. Behåller ESLint 9 inom pluginernas understödda peer-intervall. Audit 18 → 0. |

Innehållsbaserade lektioner klarar markdown-lint och offlinekontrollen av länkar:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- bankens underlektioner
- tilläggslektionerna 1–3

Två markdown-fel åtgärdades:
- Två tabeller i banklektioner tappade hela sin andra kolumn på GitHub (MD056).
- Sex skärmbilder i Git-Basics saknade alternativtext (MD045).

### Kommandon i README-filer för Windows, macOS och Linux

| README-kommando | Problem | Status |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | Fungerar inte i PowerShell och Kommandotolken | **Åtgärdat** (Windows-alternativ har lagts till) |
| `9-chat-project`: aktivering av venv | Visade bara `source ./venv/bin/activate` | **Åtgärdat**: Bash `source`, PowerShell `Activate.ps1`, Kommandotolken `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Endast Bash | **Åtgärdat**: PowerShell (`$env:LLM_…`) visas bredvid varje, samt ett alternativ med `.env` fil |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | På många macOS- och Linux-system är kommandot `python3` | **Åtgärdat**: `python3 -m venv` eller Windows `py -3 -m venv`; `python -m pip` efter aktivering |

PR-matrisen körs på Linux. Fullständiga veckovisa/manuella körningar installerar och kör dessutom bankens API-tester och de simulerade lektionerna 9–10 på Windows och macOS. Detta testar backend-delarna, inte alla exempelkommandon för skal eller webbläsare på dessa operativsystem.

## Säkerhet

### npm audit (totalt, låga / måttliga / höga / kritiska)

Kontrollerade alla sju npm-låsfilernas status på nytt 2026-12-09 efter ikonuppgraderingen: **0 fynd** i var och en av root, tilläggets startprojekt, tilläggets lösning, bankens API, quiz, minnesspelet och testerna. Detta är en registergranskning, inte åtkomst till Microsofts privata Dependabot-aviseringar.

| Paket | Före | Efter | Kommentarer |
|---|---|---|---|
| root (PDF-verktyg) | 17 (1 / 5 / 11 / 0) | **0** | Alla fynd kom från docsify-to-pdf 0.0.5 (Puppeteer 1.x) och dess docsify-cli 4.4.4 och docsify 4-beroenden, och `npm audit fix` förvärrade läget. docsify-to-pdf ersattes med `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | inklusive ett kritiskt fynd i next |
| `tests` (ny) | — | **0** | Den andra granskningsomgången hittade 6 (4 / 1 / 1 / 0): `cdn-docsify-4.13.1` aliaset drog in marked 1.2.9 (tre ReDoS-meddelanden, t.ex. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), och markdownlint-cli2 drog in katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), åtgärdat i 0.18.2). Webbplatsen och aliaset uppgraderades till docsify 5.1.0 (marked 18), och en npm- `overrides` post låser katex 0.19.1 tills micromark-extension-math tillåter det. |

### Arbetsflödesbehörigheter

| Arbetsflöde | Före | Efter |
|---|---|---|
| links.yml | jobb `issues: write` | överst `contents: read`; jobbet `contents: read`, `issues: write` |
| lock.yml | **ingen blockering** (standardtoken för lagringsplatsen) | överst `{}`; jobbet `issues: write` |
| stale.yml | jobb `issues`, `pull-requests: write` | överst `{}`; jobbet oförändrat |
| SWA-distribution | **ingen blockering** | borttaget |
| daily-repo-status | överst `{}`; agentens läsbehörigheter; säkra utdata `issues: write`; slutsats `discussions`/`issues`/`pull-requests: write` | genererat arbetsflöde och källkod har tagits bort, inklusive beroendet av Copilot-hemligheten och skrivbehörigheterna |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` för paths-filter) |

Övriga säkerhetsförbättringar:
- Inget arbetsflöde behöver en hemlighet vid pull requests.
- Alla utcheckningar i ändrade arbetsflöden använder `persist-credentials: false`.
- Varje åtgärdsreferens är en fullständig SHA.
- Webbläsartilläggets `host_permissions` ändrades från `<all_urls>` till `https://api.carbonintensity.org.uk/*` endast.

### Subresource Integrity

Varje låst CDN- `<link>`/`<script>` i engelsk HTML har nu `integrity` och `crossorigin`.

Docsify-webbplatsen läser in `docsify@5.1.0/dist/docsify.min.js`Paketets `lib/docsify.min.js` rapporterar version 4.13.1: det är ett äldre v4-bygge som fortfarande paketerar gamla marked, så att låsa versionen till 5.1.0 med `lib/` sökvägen skulle uppfylla `npm audit` utan att ta bort den sårbara koden. Skärmbilder av startsidan och en lektion med 4.13.1 och 5.1.0 överensstämmer, förutom att docsify 5 inte längre döljer den första innehållsraden under navigeringsfältet. Google Fonts CSS lämnas avsiktligt utan SRI: den skiljer sig mellan webbläsare, så ingen fast hash kan matcha. Inga utfasade bibliotek läses in från CDN:er.

## Hittade döda länkar

Endast engelska filer. Lokala länkar (fil till fil): **0 trasiga**, kontrollerade med lychee 0.24.2 `--offline` med `--include-fragments` i dokumentationen.

| Länk | Plats | Status |
|---|---|---|
| `/translations/<lang>/README` (18 poster i navigeringsfältet) | `docs/_navbar.md` | **Åtgärdat**: varje icke-engelsk post öppnade docsify 404-sidan |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` raderna 27, 133 | 404 (GitHub Models har lagts ned). **Åtgärdat**: ersatt med Microsoft Foundry och Ollama-konfiguration |
| `https://models.github.ai/inference` | README för 9-chat (×6), `llm.py`; README för 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | Tjänsten lades ned 2026-07-30; DNS-namnet kan inte slås upp. **Åtgärdat**: ersatt med `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` raderna 412, 420; `solution/src/index.js` rad 37 | DNS-namnet kan inte slås upp. Efterföljaren Electricity Maps kräver en betalplan eller en 14-dagars provperiod. **Åtgärdat**: ersatt med det kostnadsfria Carbon Intensity API |
| `channel9.msdn.com` JavaScript- och Node.js-serien | Kursöversikt | **Ersatt** med motsvarande program på Microsoft Learn. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` rad 56 (Öppna i VS Code-märke, ärende #1587) | Ingen DNS-post från en GitHub-runner. **Åtgärdat**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | rad 668 i lektion 1-1 | 404. **Åtgärdat**: `docs.kde.org/stable_kf6/…` (200; `stable5` är också 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | rad 78 i lektion 1-3 | 404 på grund av `/` före `?`. **Åtgärdat**: snedstreck borttaget (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` rad 956 | 404. **Åtgärdat**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` rad 654 | 404 efter Nomensas omprofilering. **Åtgärdat**: WebAIM:s guide till semantisk struktur (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | uppgiften i lektion 5-2 | Numbers API returnerar 404 oavsett sökväg; Quotables certifikat har gått ut. **Åtgärdat**: Useless Facts API och DummyJSON Quotes, båda kostnadsfria och utan API-nyckel (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | lektion 5 (5 filer), `tests/` | Tidsgränsen överskreds eller anslutningen återställdes i tre runner-kontroller 2026-12-09. **Åtgärdat**: det officiella dokumentationsbygget på GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | Genererat block med "Other courses" | **Begränsad påverkan**, inte åtgärdat i källan: en direktlänk till [IoT-kursen](https://github.com/microsoft/IoT-For-Beginners) står nu före blocket. Ägaren till genvägen måste åtgärda omdirigeringen. |
| `…/stargazers/`, `…/watchers/` | Märken på rotnivå | 404 när man inte är inloggad. Ändringen måste göras i [uppströmsprojektet #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968); sammanfoga den genom vanlig granskning i stället för att ersätta bidragsgivarens arbete. |
| `docs.microsoft.com` | Engelskt kursinnehåll och säkerhetsvägledning | Referenserna har flyttats till Microsoft Learn, inklusive `/training/` och Chromium DevTools-sökvägar. Historiska URL:er i den här rapporten är belägg, inte instruktioner för elever. |

Den första runner-kontrollen rapporterade 29 fel bland 1 007 förekomster. Kontrollen [efter#1988](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) rapporterade 24 fel och en tidsgränsöverskridning. Den [första kontrollen efter åtgärderna](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) rapporterade 22 fel och en tidsgränsöverskridning bland 1 054 förekomster; ingen av de flyttade Microsoft Learn-URL:erna förekom bland felen. Den [nästa kontroll](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) visade 16 fel och inga tidsgränsöverskridningar efter att ha länkat direkt till Node.js-nedladdningen, IBMs kontrollverktyg och MDN-guider. Den upptäckte också en 404 på den ersättande CERN-historiksidan, som sedan ersattes med MDN:s artikel om webbens ursprung.

På forkade kodförråd där ärenden är inaktiverade hoppar arbetsflödet över ärendeskapandet, publicerar resultaten i sammanfattningen och avslutas med felstatus om det finns olösta länkar. Ingen tillåtelselista lades till för 403 eller 429. De återstående hänvisningarna till tredje part, interaktiva kodexempel och Azure-distributionsknappar behålls: ett automatiskt avslag bevisar inte att de inte fungerar för en elev, eller att de fungerar.

## Åtgärdsstatus för de 16 valideringsresultaten

**11 åtgärdade, 4 med begränsad påverkan, 1 kräver en administratör för kodförrådet.** ”Åtgärdat” innebär att det rapporterade felet har rättats i den här grenen. ”Begränsad påverkan” innebär att eleverna har ett testat sätt att gå vidare, men att den underliggande tjänsten eller beroendebegränsningen fortfarande finns. Dessa siffror gäller de ursprungliga 16 resultaten, inte antalet GitHub-ärenden eller externa länkar.

| # | Resultat | Status | Ändring och belägg |
|---|---|---|---|
| 1 | Kostnad för modellprovider och maskinvara | Begränsad påverkan | Den [lokala ekoövningen](10-ai-framework-project/solution/README.md#practice-without-a-model) kräver varken ett konto eller nedladdning av en modell. Den testar meddelanden, inte faktisk språk­generering. Båda projekten stöder fortfarande Foundry och Ollama; den simulerade testsviten täcker verktygsanrop utan att någon behöver betala. |
| 2 | Koldioxiddata omfattar bara Storbritannien | Begränsad påverkan | Översikten över [tillägget](5-browser-extension/README.md) skiljer nu prognostiserade utsläpp från hushållens förbrukning. Elever var som helst kan jämföra `SW1A` och `RG41` utan att uppge en adress eller betala för en nyckel. Inga anspråk görs på global datatäckning. |
| 3 | Saknade eller felaktiga projektinstruktioner | Åtgärdat | AI-lösningen kör nu de faktiska skripten; minnesguiden förklarar kortet; skrivguiden använder lösningens `index.js` och `index.css`. Guiderna till rymdspelet korrigerades i #1989. |
| 4 | Publicerad PDF daterad 2021 | Åtgärdat | Ersatte den [incheckade PDF-filen](../../pdf/readme.pdf): 24 grundlektioner, 449 sidor. Chromium verifierade alla 44 lokala illustrationer; 13 externa förhandsvisningar ersattes med beskrivande videolänkar. CI skapar en ny nedladdningsbar artefakt och misslyckas om bilder saknas. |
| 5 | Python-konfiguration och skillnader mellan operativsystem | Åtgärdat | Lade till Python 3.12 som minimiversion, plattformsspecifika startskript och aktivering. Inbyggd CI installerar och testar bank-API:t och de två Python-projekten utan en riktig nyckel. |
| 6 | Inaktiva bankkontroller och vilseledande valuta | Åtgärdat | Tog bort den inaktiva växlingsknappen; färgerna följer fortfarande systeminställningen. Instrumentpanelen visar det faktiska kontot och märker beloppet utan att förutsätta en valuta. Webbläsartestet loggar in och uppdaterar instrumentpanelen. |
| 7 | Större uppgradering av Font Awesome | Åtgärdat | De sju engelska HTML-startsidorna och CV-uppgiften använder identisk CSS för version 7.3.1/SRI. Alla 62 refererade ikonklasser finns i den låsta formatmallen. Canvas-testet kräver ett matchande v7 solid-teckensnitt, inte bara en reservglyf. |
| 8 | Persiska saknas, frågeformuläret läses in direkt och tillståndet är dött | Åtgärdat | Alla 16 språkversioner läses in vid behov. Persisktestet kontrollerar den faktiska frågan, RTL-riktningen och en begäran om språkversionen. Startstorleken minskade från 777.21 till 95.29 kB; det största språkpaketet var 74.06 kB. |
| 9 | Nästa varning på rotnivå, genererad guide och ESLint-peerberoenden | Begränsad påverkan | Spelet har nu en uttrycklig rot, inget byggtypsnitt från nätet och ingen genererad `AGENTS.md` vid en riktig `next dev` start. Behåll ESLint 9 tills `eslint-plugin-react`, `eslint-plugin-import` och `eslint-plugin-jsx-a11y` anger stöd för ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 och gamla Microsoft Docs-domäner | Åtgärdat | Ersatte de två Channel 9-referenserna och länkarna till gamla domäner i engelska kursfiler. Se [döda länkar och återstående externa kontroller](#dead-links-found); HTTP-blockeringar räknas inte som verifierade lyckade anrop. |
| 11 | Översättaren kan återskapa glesa mönster utan ankare | Begränsad påverkan | Frågedata finns i `locales/`: både de genererade och de förankrade glesa mönstren behåller dem. CI undantar endast genererade sökvägar och väljer fortfarande ändringar i frågedata. Inget genererat block eller någon översättning har redigerats. |
| 12 | Formateringsfel i bankprojektet | Åtgärdat | Formaterade de två API-filerna som misslyckades. `npm run lint` kontrollerar nu både ESLint och Prettier i CI. |
| 13 | Testskriptet för tillägget misslyckas alltid | Åtgärdat | Tog bort platshållaren från båda paketen. Översikten länkar till de riktiga Chromium-testerna av popup-fönstret i opaketerat läge och dokumenterar förutsättningarna för bygget. |
| 14 | Inaktuell utvecklingsserver för bankprojektet | Åtgärdat | Båda guiderna använder `http-server` med reservlösning för en ensidig app. Lösningstestet använder samma alternativ och verifierar att `/dashboard` finns kvar efter en uppdatering. |
| 15 | Rubrikregler inaktiverade | Åtgärdat | Aktiverade MD001 och MD023 och korrigerade de sex rapporterade filerna. Alla 98 spårade engelska Markdown-filer följer nu de utökade reglerna. |
| 16 | Inställningar uppströms och manuell länkkontroll | **Administratörsåtgärd** | Det externa arbetsflödet startades. Alla PR:er rapporterar nu `CI summary`, även när ingen lektion har ändrats. En Microsoft-underhållare måste verifiera den obligatoriska kontrollen och Dependabot-varningens/inställningar för säkerhetsuppdateringar. API-ändpunkterna för skydd och aviseringar returnerade HTTP 403; inga inställningar ändrades och det hävdas inte att någon avisering har stängts. |

### Anteckningar för bidragsgivare som använder act

act v0.2.99 har tre problem med dessa arbetsflöden. Inget av dem förekommer på GitHub-runners.

- `actions/upload-artifact` v7 fungerar inte med act:s artefaktserver på grund av ett (okänt `mime_type` fält; utan utfyllnad `sig`). Lösningen är en två rader lång korrigering av act, som ännu inte har införlivats uppströms.
- I värdläge (`-P ubuntu-latest=-self-hosted`)körs återanvändbara arbetsflödens matrisjobb samtidigt även med `--concurrent-jobs 1`, så `playwright install --with-deps` kan krocka om apt-låset. Kör en lektion per act-anrop med `--input lessons=<id>`.
- act kör inte ett jobb med `if: always()` efter ett misslyckat `needs` jobb, så CI-sammanfattningen visas bara när körningarna lyckas. På GitHub körs den alltid.

## Andra omgången: största riskerna

Efter den första rapporten åtgärdades de fem öppna problemen med högst risk i samma gren.

| Risk | Vad som ändrades | Kontrollerat av |
|---|---|---|
| GitHub Models, som användes i lektionerna 9 och 10, lades ned 2026-07-30 | `llm.py` och de tre skripten i lektion 10 läser in `LLM_BASE_URL`, `LLM_API_KEY` och `LLM_MODEL` och ger ett tydligt felmeddelande om någon saknas. Lektion 9:s `call_llm` skickar `temperature`, `max_tokens` och `top_p` endast när de har angetts, eftersom resonemangsmodeller avvisar dem. README-filerna ersätter stegen för token och leksandlåda med instruktioner för Microsoft Foundry och Ollama, för bash och PowerShell. Rotens `.gitignore` ignorerar `.env`. | 11 pytest-tester med en lokal fejkad OpenAI-server; 4 tester mot tjänsten vid veckovisa och manuella körningar |
| CO2 Signal API:et som används i lektion 5 finns inte längre | Tillägget anropar det kostnadsfria [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) med `fetch`, så det behövs ingen API-nyckel eller axios. Popup-fönstret frågar efter ett brittiskt postnummerområde, som sparas som `regionName`. `host_permissions` gäller endast den värden. Lektionerna 1–3 samt översikts-, start- och lösnings-README-filerna stämmer överens med koden, och de två skärmbilderna av popup-fönstret har skapats på nytt. | 2 simulerade webbläsartester samt ett `@live` test mot det riktiga API:et vid veckokörningar och manuella körningar. Den första livekörningen misslyckades: exemplet i dokumentationen `SW1` avvisas av det riktiga API:et. En kontroll från en GitHub-runner visade att `SW1A`, `RG41`, `TF8` och 19 andra områden fungerar, medan `SW1` och Nordirlands `BT1` inte gör det, så lektionerna bytte till `SW1A` och mocken använder ett verkligt svar |
| ”Klona utan översättningar” hoppade över quizdata | `quiz-app/src/assets/translations/` döptes om till `locales/`, så både det förankrade mönstret och översättarens oförankrade mönster hittar det. CI-undantaget för den gamla mappen togs bort. | En gles klon med `'/*' '!translations' '!translated_images'` behåller alla 17 quizdatafiler, och quiz-app byggs i den; quiz-app-specifikation 7/7 |
| Lösningen för bankprojektet stämde inte överens med lektionerna 2–4 | Lösningen anropar bankens API igen, som lektionerna lär ut, och behåller bara `savedAccount` i `localStorage`. Inloggnings- och registreringsformulären var kopplade två gånger, så varje inskickning skickade två förfrågningar; nu skickas bara en. Den osynliga Pro-ikonen togs bort. | Bankprojektspecifikation 4/4: data når API:et, exempelkontot `test` loggar in och okända användare ser API:ets fel |
| PDF-verktygen i roten hade 17 resultat från npm audit | `docsify-to-pdf` och `docsifytopdf.js` ersattes med `scripts/build-pdf.mjs` (marked + Playwright), med samma `npm run convert` kommando. Lektionernas CI bygger PDF-filen i docsify-jobbet. | Roten `npm audit`: 0. Lokal körning: 24 lektioner, 449 sidor, 57 inbäddade bilder |

## Incheckningar på grenen

| Incheckning | Ändring |
|---|---|
| `15a179b9` fix(docsify) | webbplatskonfiguration, standardläge, låst docsify-version |
| `da4d9c57` fix(4-typing-game) | duplicerad uppmärkning, spela om |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, beroenden, motorer |
| `68100be0` fix(6-space-game) | skript för lektion 2, Font Awesome SRI, saknade resurser |
| `a0ee0f7d` fix(7-bank-project) | API-låsfil, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | registrering i lösningsappen |
| `0bd07c01` fix(9-chat-project) | `python api.py`, URL för frontend |
| `b458db92` fix(quiz-app) | reservspråk och data |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | översättningsguide, exempelflöde |
| `e48b21e8` fix(memory-game) | klick på matchade par |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | låsfil |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | navigeringsfält |
| `fefd3870` fix(docs) | banktabeller, alternativtext |
| `8dab9d74` test | Playwright- och pytest-testmiljö |
| `1b39c04e` ci | lektionernas CI |
| `528828cb` ci | befintliga arbetsflöden |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI och testning |
| `da0cb08b` fix(readme) | mönster för sparse-checkout |
| `f0608119` ci(quiz-app) | kör CI när quizdata ändras |
| `c901322e` docs(3-terrarium) | Windows-kommando |
| `98bdebb7` docs | valideringsrapport |
| `0aa2734b` ci(daily-repo-status) | ta bort det trasiga dagliga rapporteringsarbetsflödet och dess källa |
| `5890587b` fix(9-chat-project) | Microsoft Foundry eller Ollama i stället för GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` inställningar |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tester) | `@live` webbläsartester vid veckokörningar och manuella körningar |
| `682af5cc` fix(quiz-app) | quizdata i `locales/` |
| `6b61167b` fix(7-bank-project) | lösningen använder bankens API |
| `d37ddec2` chore(root) | PDF-skriptet ersätter docsify-to-pdf |
| `31a8fc33` docs | uppdaterad rapport för den andra omgången |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, ett område som det riktiga API:et godtar |
| `c9d339b6` docs | slutlig körning och SW1A-resultat |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | tillåt det tomma startpaketet, Node 26 |
| `141460f1` docs | korrigering av validering av läroplansbygget |
| (säkerhetsomgång) fix(docsify-site) | docsify 5.1.0 `dist/` bygge och en katex-åsidosättning tar bort `tests/` resultat från audit |
| (säkerhetsomgång) fix(docs) | döda engelska länkar som hittades av runnerns länkkontroll, inklusive VS Code-märket (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->