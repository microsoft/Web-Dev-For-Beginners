# Érvényesítési jelentés: leckék, minták és CI

| | |
|---|---|
| Adattár | microsoft/Web-Dev-For-Beginners, ág `main` ekkor `93b9967a` |
| Munkavégzési ágak | Eredeti audit: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). A dokumentációs utómunka egyesítve ebbe: [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); a későbbi javítások ezen történtek: `docs/course-validation-2026-12-09`. |
| Minden ellenőrzés és verziólekérdezés dátuma | 2026-12-09 (UTC) |
| Hatókör | Angol nyelvű leckék és kód. `translations/` és `translated_images/` nem lettek lekérve vagy szerkesztve. |

## Összefoglaló

**Jelenlegi állapot:** Lásd [a 16 megállapítást és a hozzájuk tartozó bizonyítékokat](#disposition-of-the-16-validation-findings). Egy sikeres mintafuttatás vagy egy tiszta npm audit nem bizonyítja, hogy minden harmadik féltől származó URL működik, a védett ág be van kapcsolva, vagy az upstream biztonsági irányítópult üres.

| Utóellenőrzés (2026-12-09 UTC) | Ellenőrzött eredmény |
| --- | --- |
| [A teljes fork futtatása](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Mind a 14 lecke-feladat sikeres volt, az élő szén-dioxid-lekérdezéssel együtt. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) sikeresen lefuttatta a bank tesztjeit és mind a 11, Pythonhoz készült mock tesztet. A [tényleges kurzuskonténer](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) Node v26.15.0-val és GitHub CLI 2.106.1-gyel indult. UTC szerint 15:23-kor a [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) még várta a futtatót; az összesített futtatás még **nem** volt zöld. |
| Legfrissebb PDF és tanulói útmutató | A Chromium megerősítette, hogy a megjelenített kurzusindex-hivatkozás ezt szolgálja ki: `application/pdf`, nem Docsify-útvonalat, és mind a 24 alaplecke megjelenik. [Célzott fork-futtatás](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) a teljes futtatás mögött állt sorban. Mind a 98 angol Markdown-fájl sikeresen átment a helyi ellenőrzésen. |
| Biztonság és útválasztás | Hét lockfile-ban nulla npm-megállapítás. A rögzített paths-filter művelet nem választott ki leckéket a csak generált vagy nem kapcsolódó módosításokhoz, csak a kvízt a perzsa kvízadatokhoz, és csak a konténert ehhez: `.devcontainer/devcontainer.json`. Mindkét generált README-blokk megegyezik az upstream változattal. |
| [Legfrissebb külső hivatkozásjelentés](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 hiba, 0 időtúllépés** 1 071 előfordulásból: 954 sikeres, 97 kizárt, 5 nem támogatott. Tizenkét esetben HTTP 403, két esetben kijelentkezett GitHub-jelvény (404), egy esetben pedig a generált IoT-rövid hivatkozás (400). A külső ellenőrzés továbbra is sikertelen. |

| | Előtte | Utána |
|---|---|---|
| A CI által követett leckék és projektek ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Build- és teszt-CI-vel rendelkező leckék, amely pull requesteknél fut | **0 / 14** | **14 / 14** |
| Futtatható egységek, amelyek települnek, lefordulnak és átmennek a böngészős vagy API-ellenőrzéseken | 4 / 15 | **15 / 15** |
| Böngészőtesztek (Playwright, Chromium) | nincs | 40: 39 helyben sikeres; a valódi karbon-API-ellenőrzés heti és kézi CI-futtatásra van fenntartva |
| Python-tesztek mockolt LLM-mel | nincs | 11 sikeres, 4 élő teszt, amelyek titkok hiányában hibamentesen kihagyásra kerülnek |
| npm audit megállapítások a tanulói csomagokban (extension start és solution, bank API, quiz-app, memory-game) | 56 (0 alacsony, 26 közepes, 24 magas, 6 kritikus) | 0 |
| npm audit megállapítások a gyökércsomagban (PDF-eszközök) | 17 (1 alacsony, 5 közepes, 11 magas, 0 kritikus) | 0 |
| Megszűnt külső szolgáltatástól függő leckék | 3 (5, 9, 10) | 0 |
| Kifejezett `permissions` blokkolással rendelkező munkafolyamatok | 3 / 5 | 6 / 6 (tartalmazza `curriculum-build-validation.yml`, az audit során upstream hozzáadva) |
| Elavult Node-futtatókörnyezetet használó műveleteket kézzel definiáló munkafolyamatok (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Minden művelet teljes SHA-val rögzített munkafolyamatok | 5 / 5 | 6 / 6 |

- **Javítva:** A 15 futtatható egységből 11-ben volt legalább egy hiba, amely megakadályozta a telepítést, a megjelenítést vagy a működést. Ezeket a [Mintánkénti eredmények](#per-sample-results)sorolja fel. Minden javítás külön commit, és a `tests/`.
- **részben szereplő teszt fedi le.:** Eltávolítva [a soha el nem induló Azure-telepítést és a hibás napi adattárállapot-automatizálást. Utóbbi generált munkafolyamata és Markdown-forrása is törölve lett; nem végzett leckeellenőrzéseket. Lásd:](#workflow-inventory) Munkafolyamatok leltára
- **a hibák bizonyítékaiért és az eltávolítás okáért.:** Továbbra is hibás
- **egy egység sem bukik el az ellenőrzéseken.** (Megszűnt szolgáltatások lecserélve [második kör, lásd:](#second-round-top-risks)):
  - Második kör: fő kockázatok `LLM_BASE_URL`, `LLM_API_KEY` A 9. és 10. lecke a GitHub Modelst használta, amely 2026-07-30-án megszűnt. Most ezeket olvassák be: `LLM_MODEL` és (és dokumentálják a Microsoft Foundryt és az Ollamát).
  - ingyenes, helyi [Az 5. lecke a CO2 Signal API-t használta, amely már nem érhető el. Most az ingyenes, kulcs nélküli](https://carbon-intensity.github.io/api-definitions/).

### Carbon Intensity API-t

1. **használja..** Az ellenőrzés módja (`npm ci`)Helyben (Minden egységet tiszta állapotból telepítettünk).
2. **[, majd linteltünk, buildeltünk és teszteltünk. A teljes Playwright- és pytest-tesztcsomagot a következő környezetben futtattuk:](https://github.com/nektos/act) Node v26.13.0, Ubuntu 24.04.** act `lesson-ci.yml` v0.2.99 `workflow_dispatch`A(z)
   - minden lecke-feladatát **futtattuk,**: egyszerre egy leckével: mind a 14 sikeres, egyenként 61–127 másodperc alatt. Két további act-futtatás: `<script>` Egy `playwright-06-space-game` negatív teszt `❌ failure`.
   - a **tag eltávolítása az űrjáték 2. lecke megoldásából azt eredményezi, hogy a feladat a „Böngészőtesztek” lépésnél elbukik. Feltölti a** nyomkövetési műterméket is, az összefoglaló pedig megjeleníti: `dorny/paths-filter`Egy `00-docsify-site`push-szimuláció `quiz-app`.
3. **ennek a(z).** esetében: csak a README-t érintő push kizárólag ezt választja ki: `leestott/Web-Dev-For-Beginners`, a csak kvízadatokat érintő push pedig kizárólag ezt választja ki: [Valódi GitHub-futtatás/Az ágat feltoltuk a forkba#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) , és a(z) `pull_request`. [leestott](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (Web-Dev-For-Beginners `f0608119`) draft PR elindította a(z) `microsoft/Web-Dev-For-Beginners` (48306290037. számú Lesson CI-futtatást).
4. **2. próbálkozás, head.** [mind a 16 feladaton sikeresen ment át körülbelül 2 perc alatt: Pick lessons, 14 lecke és CI summary. Az ágat nem lehetett feltolni ide:](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`HTTP 403: a token nincs SAML-lel engedélyezve ehhez a szervezethez `04f9b8c6`) A végső GitHub-futtatás a második kör után: [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) 48318451537. számú Lesson CI-futtatás `31a8fc33`, head `SW1`; `04f9b8c6` mind a 16 feladaton sikeresen ment át, beleértve a valódi API-val végzett élő Carbon Intensity tesztet is. Az előző futtatás,
5. **ennél:.** [, kizárólag az élő teszten bukott el, mert az API elutasítja ezt:](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`A javítás megoldotta. `9bb3257d`) A biztonsági kör után [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) 48324959775. számú Lesson CI-futtatás `6c7d3933`: [, head](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) mind a 16 feladaton sikeresen ment át, beleértve az élő tesztet is. A fork PR mindkét pull requestes munkafolyamatot sikeresen futtatta itt: [48320004383. számú Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### és #1988 (2026-12-09)

48320004291. számú Curriculum build validation [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) Dokumentációs utómunka a(z) `b48f085c`után

Az upstream egyesítette ezt: [. Az utómunka mind a 98 angol Markdown-fájlra kiterjed, beleértve a változásnaplót, az ügynök útmutatóját, a GitHub-sablonokat és a tesztelési útmutatót. A generált fordítások kimaradtak. Mind a 98 fájl megfelelt a kurzus lint-szabályainak és a helyi fájl-, kép- és címsortöredék-ellenőrzésnek. Mind a 24 alaplecke megjelent Chromiumban, a megfelelő 48 kvízre mutató hivatkozásokkal. A csevegési lecke két dokumentált Python-fájlját együtt futtattuk egy hamis szolgáltatóval, két egymást követő üzenettel és egy üresüzenet-hibával együtt.](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) Az ellenőrzések olyan problémákat is feltártak, amelyeket pusztán a fájlok létezésének vizsgálata nem találna meg: tíz kvízhivatkozás az indexre mutatott a kvíz helyett, a játék kódblokkjai elnyelték a további útmutatásokat, a csevegési példák pedig Flask-függvényeket hívtak egy FastAPI-alkalmazásban. A javított játékpéldákat együtt is futtattuk, és a hajó a dokumentált eseményekre reagálva mozgott. `0b932011`.

A fork Lesson CI **16 feladaton ment át** sikeresen, itt: [. Egy sikeres helyi ellenőrzés](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) nem (bizonyítja, hogy egy külső szolgáltatás elérhető, vagy hogy minden szemléltető kódrészlet önálló programként futtatható. A #futtató teljes hivatkozásjelentése)a Markdown- és HTML-hivatkozásokat ellenőrizte: 1 047 hivatkozás-előfordulás, 24 hiba és egy időtúllépés. A legtöbb hiba HTTP 403 vagy 429 volt; egy helyi fejlesztési URL-re mutatott. A kijelentkezett állapotban vizsgált két jelvénycél 404-et adott

**lásd az alábbi 1968-at `b48f085c`:** , az IoT-rövid hivatkozás pedig a generált kurzuslistában 400-at adott. A blokkolt kéréseket ne tekintsd ellenőrzött hivatkozásnak. A forkon le vannak tiltva az issue-k, ezért a jelentés a futtatás összefoglalójában, nem pedig egy forkon létrehozott issue-ban található. #Upstream triázs ekkor: #A korábban azonosított issue-k közül 43-at lezártak; abban az állapotfelvételben 16 maradt nyitva. Ne zárj le egy kérést pusztán azért, mert módosították az érintett fájlokat. Például a kvízadatok áthelyezése nem biztosította az alábbi issue-ban kért nyelveket: [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) 1681. Az alábbihoz tartozó választható önálló tanulási ellenőrzőlista: `1a2f0e4d`1840 később egyesítve ebbe:

| ennek időpontjában: | . Az egyesítés nem tartalmazta az alábbi javításokat. | Átnézett nyitott PR-ek `main` |
| --- | --- | --- |
| #1971 | Javasolt teendő | Bizonyíték az upstream adattárban `codepen.io`. |
| #1969, #1936, #1961, #1798 | Lezárás elavultként | A bankos lecke már a működő Narrator-útmutatóra és a KF6 Konsole kézikönyvére hivatkozik. |
| #1962, #1802, #1775 | Lezárás elavultként | A csevegési lecke már nem használja a Models playgroundot; a Docsify elején doctype szerepel, és HTTPS-szkriptet használ; az érintett munkafolyamatokat eltávolították, vagy már nincsenek bennük rögzítetlen lépések. |
| #1968 | Egyesítésre jelölt, az upstream szükséges ellenőrzései és felülvizsgálata után | A teljes diff két jelvény cél-URL-jét módosítja. Mindkét régi URL 404-et adott kijelentkezett állapotban; a javasolt adattár-kezdőlap elérhető. A javítás tisztán alkalmazható. |
| #1799, #1931 | Ne zárd le duplikátumként | Az első az elavult hibastílust is törli; a második a lefordított hivatkozásokat is módosítja az angol mellett. Ezek a változtatások nem mind találhatók meg itt: `main`. |

Ez triázsrekord, nem állítás arról, hogy módosultak a PR-ek állapotai: az upstream hitelesítő adatokkal még az ellenőrzött CodePen-duplikátumot sem lehetett lezárni (HTTP 403). Mielőtt intézkedsz, ellenőrizd az aktuális állapotot, különösen az automatikusan lezáródó Dependabot PR-ek esetében.

## Munkafolyamat-tervezés

**Választás: egy mátrix-munkafolyamat `dorny/paths-filter` használatával, valamint egy újrahasznosítható munkafolyamattal, nem pedig leckénként külön hívó fájllal.**

- [`tests/lessons.json`](../../tests/lessons.json) a leckék egyetlen listája. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) Ebből állítja elő a paths-filter szűrőit és a feladatmátrixot, így egy lecke hozzáadása egy JSON-bejegyzésből és egy specifikációs fájlból áll. A tizennégy, majdnem azonos hívófájl idővel eltérne egymástól.
- Minden pull request egyetlen **CI summary**. jelentést küld. A karbantartók ezt követelhetik meg 14 feladatnév helyett. A nem módosított leckék nem futnak.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) kötelező bemenetként kapja meg `lesson-path`, `type`, `node-version` és `python-version`, valamint `lesson`, `spec`, `pytest`, `packages`, `markdown` és `live`. A lépései ebben a sorrendben futnak:
  1. A Markdown lintelése.
  2. Fájlok közötti hivatkozások ellenőrzése (offline).
  3. Telepítés ezzel: `npm ci` (vagy pip).
  4. A kód lintelése.
  5. Build.
  6. Egységtesztek.
  7. Playwright.
  8. Éles szolgáltatástesztelés (csak ütemezés és kézi indítás): az LLM-tesztek és a `@live` böngészőtesztek.
  9. Hiba esetén töltse fel a nyomkövetéseket.
  10. Rögzítse az eredményt.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **Indítók:** minden PR; útvonal alapján szűrt pushok a következőre: `main`; hétfőnként 03:17 UTC-kor; valamint opcionális `lessons` listát megadó kézi indítás. A munkafolyamaton belül a `some-with-excludes` kiválasztja az érintett leckéket, miközben figyelmen kívül hagyja a generált fordításokat. A csak fordítást érintő vagy nem kapcsolódó PR összefoglalót kap, nem marad örökre függőben lévő ellenőrzése.
  - **Feladatok:** `changes` kiválasztja a `lesson` mátrixot; `native` teljes ütemezett/és kézi futtatások során Windows és macOS rendszeren teszteli a háttérrendszereket; `devcontainer` teljes futtatások és konténermódosítások esetén elindítja a tényleges kurzusképet. `ci-summary` jelenti az eredményeket, és meghiúsul, ha egy környezeti ellenőrzés sikertelen, vagy hiányzik egy/sikertelen lecke.
  - Minden művelet teljes commit SHA-hoz van rögzítve, verziómegjegyzéssel.
  - Engedélyek: `contents: read` a fájl tetején. A `changes` feladat emellett megkapja a `pull-requests: read`jogosultságot is, amelyre a paths-filternek szüksége van a PR fájljainak listázásához.
  - `concurrency` megszakítja a felülírt PR-futtatásokat.
  - Az npm- és pip-gyorsítótárak kulcsai a lockfile-ok és a requirements fájlok alapján készülnek.
  - A checkoutok a következőt használják: `persist-credentials: false` és kihagyják a fordítási mappákat.
- **Éles szolgáltatástesztelés** csak a következőn fut: `schedule` és `workflow_dispatch`, ezzel: `LIVE_NETWORK=1`. Az LLM-tesztek beolvassák a következőt: `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` és `vars.LLM_MODEL`, és indoklással kihagyják a futást, ha bármelyik hiányzik. A `@live` böngészőteszt a valódi Carbon Intensity API-t hívja, amelyhez nem kell kulcs. A pull requestekhez soha nincs szükség titkos adatokra, és soha nem hívnak valódi szolgáltatásokat.
- A docsify feladat elkészíti a leckék PDF-fájlját (`npm run convert`) és 30 napig megőrzi a `english-course-pdf` artefaktumot. A [commitolt PDF](../../pdf/readme.pdf) nem igényel bejelentkezést, és nem jár le.

A tesztek helyi futtatásának és egy lecke hozzáadásának módja: [`tests/README.md`](tests/README.md) és az új „CI és tesztelés” szakasz a [CONTRIBUTING.md fájlban](CONTRIBUTING.md).

## Munkafolyamat-lefedettségi mátrix

### Előtte

Az egyetlen munkafolyamat, amely a leckék tartalmát érintette, a `links.yml`volt. Hetente fut, nem pull requestekre, és az összes fordítást is ellenőrizte, ezért egy futtatás körülbelül 1 óra 27 percig tartott. Egyetlen munkafolyamat sem telepített, buildelt, lintelt vagy tesztelt leckét.

| Lecke / egység | Build | Teszt | Lint | Hivatkozás-ellenőrzés | PR-indítású | Munkafolyamat-fájl | Utolsó futtatás állapota |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify webhely (gyökér) | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ✅ sikeres, 2026-12-06 ([47682495482. futtatás](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 2-js-basics | n/a | n/a | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 3-terrarium | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 4-typing-game | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 5-browser-extension | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 6-space-game | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 8-code-editor | n/a | n/a | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 9-chat-project | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| 10-ai-framework-project | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |
| Git-Basics | n/a | n/a | ❌ | hetente | ❌ | links.yml | ugyanaz |
| quiz-app | ❌ | ❌ | ❌ | hetente | ❌ | links.yml; az SWA-munkafolyamat soha nem futott le | 0 futtatás |
| memory-game | ❌ | ❌ | ❌ | hetente | ❌ | links.yml | ugyanaz |

### Utána

Minden sor a következőt használja: `lesson-ci.yml` → `_lesson-ci.yml`. Az eredeti GitHub/act-bizonyíték a szolgáltatóváltás utáni [első teljes futtatásból származik](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). A [javítás utáni futtatás](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) a frissített kódot teszteli. A heti külső hivatkozás-ellenőrzés különálló ezektől a lecke-feladatoktól.

| Lecke / egység | Típus | Build | Teszt | Lint | Hivatkozás-ellenőrzés | PR-indítású | Utolsó futtatás |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (gyökér) + `npm run convert` (PDF) | 3 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | tartalom | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | tartalom | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | statikus | n/a (nincs build) | 1 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | statikus | n/a (nincs build) | 2 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | bővítmény | `npm ci` + webpack build (kezdő és megoldás) | 3 Playwright (kicsomagolt MV3), +1 éles | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | statikus | n/a (nincs build) | 12 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint, Prettier + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | tartalom | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | pip install | 8 pytest + 2 Playwright (+1 éles) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | pip install | 3 pytest (+3 éles) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| git-basics | tartalom | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub; az act eredetileg 7-et tesztelt |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |

A 7-bank-project 1–4. alleckéi és az 5-browser-extension 1–3. leckéi csak tartalmat tartalmaznak. Ezekre az adott lecke markdown- és hivatkozás-ellenőrzése terjed ki; a futtatható kód itt található: `api/`, `solution/` és `start/`.

## Munkafolyamatok leltára

| Munkafolyamat | Cél | Műveletmódosítások | Engedélyek | Állapot |
|---|---|---|---|---|
| `_lesson-ci.yml` | Újrafelhasználható telepítési, lintelési, buildelési és tesztelési feladat egy leckéhez | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (mind SHA-hoz rögzítve, node24 futtatókörnyezet) | `contents: read` | **Hozzáadva** |
| `lesson-ci.yml` | Kiválasztja a módosult leckéket, futtatja a mátrixot, hozzáadja a natív/háttérrendszer- és konténerellenőrzéseket, és minden PR-nél jelenti az összefoglalót | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2; a natív feladatok újrahasználják a rögzített setup-node-ot/setup-python | `contents: read`; `pull-requests: read` bekapcsolva `changes` csak | **Hozzáadva** |
| `links.yml` | Heti külső hivatkozás-ellenőrzés; csak ott nyit issue-t, ahol az issue-k engedélyezettek | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; a lychee-action v2.9.0 változatlan. Csak angol nyelvű sparse checkout, `--root-dir`, 30 perces időkorlát. A fel nem oldott hivatkozások a futtatást forkokon is sikertelenné teszik. | feladatszintű volt `issues: write` csak → legfelső szintű `contents: read`, feladat `contents: read` + `issues: write` | **A jelentés javítva**; a külső találatok megmaradnak |
| `lock.yml` | Lezárt issue-k zárolása | `OSDKDev/lock-issues` v1.1 (node12 futtatókörnyezet, nem karbantartott) → `gh issue lock` az előre telepített GitHub CLI-vel | nem volt (a tároló alapértelmezése) → legfelső szintű `{}`, feladat `issues: write` | **Javítva** |
| `stale.yml` | Elavult issue-k és PR-ek megjelölése | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | csak feladatszintű volt → legfelső szintű `{}`, feladat `issues`/`pull-requests: write` | **Javítva** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | quiz-app telepítése Azure SWA-ra | — | nem volt | **Eltávolítva.** Egyetlen indítója ez volt: `workflow_dispatch`, de a feladatának `if` egy `push` vagy `pull_request` eseményre volt szüksége, így soha nem futhatott le (soha nem volt futtatása). Emellett checkout v3-at használt. A lecke CI most már buildeli és teszteli a quiz-appot. |
| `daily-repo-status.lock.yml` / `.md` | gh-aw ügynökalapú napi állapot-issue; napi ütemezés és kézi indítás, útvonalszűrők nélkül; aktiválási, ügynök-, észlelési, safe_outputs és következtetési feladatok | Eltávolítottuk a generált munkafolyamatot és a forrását, beleértve az elavult Node 20-as download-artifact műveletét | legfelső szintű volt `{}`, az ügynök olvasási jogosultságai, a biztonságos kimenetek `issues: write`és a következtetés `discussions`/`issues`/`pull-requests: write` → eltávolítva | **Eltávolítva.** [48169467772. futtatás](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) 2026-12-08-án meghiúsult: „The action 'Execute GitHub Copilot CLI' has timed out after 20 minutes”, ezt hiányzó `agent-output` artefaktum követte. Ez az opcionális jelentési munkafolyamat nem biztosított lecke-buildelési vagy tesztlefedettséget. |
| `curriculum-build-validation.yml` | Felfelé irányban hozzáadva itt: [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) amíg ez az ág nyitva volt. A quiz-appot, memory-game-et vagy a bővítményt érintő PR-eknél újra buildeli az egyes éles csomagokat, és ellenőrzi a kimenetet a következővel: `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 és Node 22.23.5 → 26, hogy illeszkedjen a többi munkafolyamathoz és a `engines` mezőkhöz | `contents: read` (változatlan) | **Javítva.** A 2026-12-09-i mind a 10 upstream futtatás meghiúsult, köztük a #1982 sajátja is: a kezdő bővítmény `src/index.js` csak megjegyzéseket tartalmaz a tanulók számára, ezért a webpack üres `dist/main.js` fájlt állít elő, és az üres fájl ellenőrzése meghiúsult. A kezdő lecke sora most a következőt állítja be: `allow-empty`, ami továbbra is megköveteli, hogy a build újragenerálja a fájlt. Ez átfedésben van a lecke CI-vel, amely szintén buildeli és böngészőben teszteli ezeket az egységeket. |
| `.github/dependabot.yml` | Heti frissítések | **Hozzáadva:** github-actions; npm esetében `/`, a bővítmény `start` és `solution`, a banki alkalmazás `api`, `memory-game`, `quiz-app` és `tests` (a kisebb és javító verziók összevonva; a CDN-álnevek és a docsify főverziói figyelmen kívül hagyva); pip esetében `tests/python`; devcontainer. 7 napos várakozási idő. | n/a | **Hozzáadva** |

Minden munkafolyamat megfelel az actionlint 1.7.12 és a shellcheck ellenőrzésének.

### Miért távolítottuk el a napi állapotjelentések automatizálását

A fent hivatkozott upstream futtatást 2026-12-09-én újra ellenőriztük. 21 perc 58 másodperc után sikertelenül zárult, a Copilot CLI 20 perces időkorlátja és egy későbbi hiányzó artefakthiba miatt. Érvénytelen checkout `depth` bemenetekről és egy elavult Node 20 műveletről is beszámolt. A célja egy AI által írt állapotjelentő issue létrehozása volt, nem pedig a tananyag tartalmának ellenőrzése.

Mindkettőt `.github/workflows/daily-repo-status.lock.yml` és `.github/workflows/daily-repo-status.md` eltávolítottuk. A Markdown-forrás megtartása lehetővé tenné, hogy egy későbbi `gh aw compile` újra létrehozza a hibás ütemezést. Az eltávolítás megszünteti az ismétlődő hibákat anélkül, hogy találgatnánk egy hosszabb időkorlátról, megkövetelnénk a `COPILOT_GITHUB_TOKEN`vagy egy nem ellenőrzött megvalósítással helyettesítenénk a jelentéskészítési funkciót. A tananyag CI-je, valamint a hivatkozásokat, elavult elemeket és issue-zárolást kezelő munkafolyamatok megmaradnak.

Az eltávolítás után mind az öt megmaradt munkafolyamat-definíció megfelelt az actionlint és a shellcheck ellenőrzésének, a jelentés megfelelt a markdownlint ellenőrzésének, és a `.github/workflows` keresése nem talált további hivatkozásokat a törölt automatizálásra. A javítás során nem változott a tanulói kód és egyetlen fordítási fájl sem.

Ez eltávolítás, nem pedig a régi munkafolyamat sikeres javítása. A korábbi sikertelen futtatások továbbra is láthatók, az upstream napi ütemezés pedig mindaddig folytatódik, amíg az eltávolítás be nem kerül a `main`ágba. Nem történt push az alapértelmezett ágra, és nem változott a repository munkafolyamat-beállítása. Az opcionális AI-állapotjelentések újbóli bevezetése külön, ellenőrzött karbantartási módosítás legyen.

## Verziótáblázat

A „legújabb” értékeket 2026-12-09-én olvastuk le:

| Forrás | Leolvasás módja |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (a legújabb bejegyzés, amelynél `lts` van beállítva; a legújabb nem előzetes kiadású bejegyzés verziója megegyezik) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | az egyes műveletek GitHub-kiadási címkéje által feloldott commit SHA |
| **devcontainer** | a devcontainers/images jegyzéke és a `ghcr.io/devcontainers/features` címkék |

### Futtatókörnyezetek és környezet

| Összetevő | Korábban | Jelenleg | Legújabb elérhető | Forrás |
|---|---|---|---|---|
| Node.js (CI `node-version`) | nincs tananyag-CI | `26` | 26.15.0 „Lithium”, aktív LTS, kiadva 2026-12-07-én | nodejs.org |
| Node `engines` (a bővítmény indulása/megoldás) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (banki API) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, tesztek) | nincs | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | nincs tananyag-CI | `3.15` (Linux); `3.12` (natív háttérrendszer-mátrix) | 3.15.3 | python-versions jegyzék |
| Python (tananyagok README-fájljai) | nincs megadva | 3.12 vagy újabb; héjspecifikus virtuális környezeteket is tartalmaz | 3.15.3 | python-versions jegyzék |
| Dev container-lemezkép | `universal:2` | `universal:6` | 6.1.16 | devcontainers/images jegyzéke |
| Dev container Node-funkció | nincs | `node:2` a következővel `version: 26` (Node 26.15.0, npm 11.21.3 ellenőrizve) | 2.1.2-es funkció | ghcr.io címkék; `@devcontainers/cli` 0.92.0-s build a következőn `base:noble` |
| Dev container-bővítmények | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | A Copilot 2026 elején egyesült a Copilot Chattel; az Azure Account 2025 januárjában elavulttá vált | VS Code blog, 2025-11-04; vscode-azure-account README |
| Böngészőbővítmény-jegyzék | MV3 | MV3 (nincs szükség változtatásra) | Az MV3 a Chrome jelenlegi jegyzékverziója | Chrome-bővítmények dokumentációja (a developer.chrome.com nem érhető el a sandboxból, ezért ezen a napon nem olvastuk újra) |

Az első helyi ellenőrzés a `base:noble` használatával történt, mert a gépen nem volt elég lemezterület. A [hosztolt dev-container-feladat](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) ezt követően felépítette és elindította a tényleges `universal:6` konfigurációt, valamint ellenőrizte a Node 26-ot és a `gh` környezeten belül.

### npm-csomagok

| Összetevő | Korábban | Jelenleg | Legújabb elérhető | Forrás |
|---|---|---|---|---|
| express (banki API) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (banki API, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Blokkolja: az eslint-plugin-react peer függősége `eslint` az `^3 … ^9.7` | npm |
| prettier (banki API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (bővítmény) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (bővítmény) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (bővítmény) | ^1.15.0 | eltávolítva (első kör: ^1.22.0). A bővítmény most a beépített `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (3.4.38-as lock) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, gyökéroldal) | verziómegjelölés nélkül `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`. A docsify 5.x verziójában a `lib/` egy régi 4.13.1-es buildet tartalmaz, ezért az oldal a docsify 4-es kódját futtatta | `docsify@5.1.0/dist/docsify.min.js`, SRI-vel rögzítve (az első körben a 4.13.1-es verziót rögzítették) | 5.1.0 | npm `docsify` dist-tags és az 5.1.0-s tarball, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (változó verziójú) | SRI-vel rögzítve a 0.9.0-s verzióra | 0.9.0 | npm |
| docsify-to-pdf (gyökérszintű devDependency) | 0.0.5 | eltávolítva: helyette a `scripts/build-pdf.mjs` | 0.0.5-ös verzió, utolsó közzététel: 2020-04-03 (nem karbantartott) | npm |
| marked (gyökér, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (gyökér, PDF) | — | 1.65.2 (pontos, ugyanaz, mint a `tests/`, ezért mindkettő a 1255-ös Chromium-revíziót használja) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 és három 6.x-es verzió | 7.3.1 a jsDelivr-ről, az npm-tükörrel és az SRI-vel egyezően | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [kiadás](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Banki statikus kiszolgáló | lite-server 2.6.1 | http-server SPA-visszaesési lehetőséggel | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Python-csomagok, AI-modell és műveletek

| Összetevő | Korábban | Jelenleg | Legújabb elérhető | Forrás |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | a README-fájlokban nincs verzió rögzítve | A README-fájlok változatlanok; a CI a 3.66.0-s verziót rögzíti / 0.166.0 / 0.56.0 / 1.2.4 | ugyanaz | PyPI |
| langchain / langchain-openai / requests | nincs verzió rögzítve | a CI az 1.5.3-as verziót rögzíti / 1.8.8 / 2.34.2 | ugyanaz | PyPI |
| AI-végpont és modell (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. A README-fájlok a Microsoft Foundryt mutatják be (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) és az Ollamát (`http://localhost:11434/v1/`, `gemma4:e4b`) | A GitHub Models 2026-07-30-án teljesen megszűnt | GitHub changelog, 2026-07-01; Foundry `/openai/v1` végpont és `gpt-5-mini`: langchain-ai/: ollama `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, valamint `gemma4:e4b` az ő `integration/reg_release_test.go` (mindegyik 2026-12-09-i állapotú) |
| Carbon-adat API (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (a DNS már nem oldja fel) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: ingyenes, nem kell kulcs, CORS (`access-control-allow-origin: *`), CC BY 4.0. Példaterület `SW1A` | Az Electricity Maps, a CO2 Signal utódja, fizetős csomagot vagy 14 napos próbaidőszakot igényel | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), leolvasva 2026-12-09-én; élő válaszok egy GitHub-futtatótól, 2026-12-09-én |
| Tesztelési eszközök (új) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | ugyanaz | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub-kiadások |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub-kiadások |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub-kiadások |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | GitHub-kiadások |
| OSDKDev/lock-issues | v1.1 (node12) | eltávolítva (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | ugyanaz | GitHub-kiadások |

## Eredmények mintánként

A „Before” a következő eredménye: `main` a `93b9967a`. A telepítés és a build tiszta mappából futott. A böngésző-ellenőrzések a következő Playwright-specifikációk: [`tests/specs/`](../../tests/specs).

| Útvonal | Telepítés | Build | Futtatás | Böngésző-ellenőrzés | Előtte → utána, és mi volt a hiba |
|---|---|---|---|---|---|
| `index.html` + `docs/` (docsify-webhely) | gyökér `npm ci`: ❌ EINTEGRITY → ✅ | leckék PDF-je: `npm run convert` ✅ (24 lecke, 449 oldal) | ✅ | 3/3 ✅ | ❌ → ✅. Egy Google Fonts-betűkészlet `<link>` korábban `<!DOCTYPE>` kényszerített quirks módot. A konfigurációban lévő HTML-címke `<script>` megakadályozta `window.$docsify` (a név, a navigációs sáv és az aliasok) futását. Mind a 18 nem angol navigációs hivatkozás a 404-es oldalra vezetett. A docsify verziója nem volt rögzítve, (most 5.1.0-s `dist/` SRI-vel). A PDF-eszközt lecseréltük (root npm audit: 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (a növények betöltődnek, behúzhatók az üvegbe) | ✅ → ✅. SRI került a Font Awesome-hoz. A README-ben a Windows-alternatíva `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (kétszeri játék, hibás betűről szóló üzenet) | ❌ → ✅. Ismétlődő `<body>`/`<h1>` és `...existing code...` helyőrzők; az első játék után a beviteli mező letiltva maradt. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (betöltődik kibontva, az előugró ablak megjelenik) | ✅ → ✅. npm audit: 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (az előugró ablak megjeleníti a szén-dioxid-adatokat egy szimulált API-ból; barátságos üzenet, ha az API elutasítja az irányítószámot) + 1 `@live` teszt a valódi API-val | ❌ → ✅. `calculateColor is not defined` a szigorú módú csomagban, ezért a beküldés nem csinált semmit. npm audit: 8 → 0. A hívott CO2 Signal API már nem létezik: most az ingyenes Carbon Intensity API-t használja, `fetch` az axios helyett, és `host_permissions` csak arra a gazdagépre, a következő helyett: `<all_urls>`. Az API dokumentációja példaként ezt adja meg, `SW1` de az éles API elutasítja (400 „Nem található egyező irányítószám.”); a leckék a következőt használják: `SW1A`, ami működik. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (a főhős és az ellenségek megjelennek) | ❌ → ✅. `<script src="app.js">` hiányzott, ezért a vászon üres maradt. A csillag olyan betűtípust használt, amely sosem jelent meg. |
| `6-space-game/{3,4,5,6}-*/solution` és az összes `your-work` kezdő | n/a | n/a | ✅ | 10/10 ✅ (megjelennek, a nyílbillentyűk mozgatják a főhőst, a játék véget ér és újraindul) | ✅ → ✅. |
| `6-space-game/solution` (továbbfejlesztett) | n/a | n/a | ✅ | 1/1 ✅ (elindul, reagál a billentyűkre, szüneteltethető) | ❌ → ✅. Hibás SRI-hash blokkolta a Font Awesome-ot; a manifest és 3 mp3-fájl 404-es hibát adott; `<style>` kívül volt `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (érvénytelen lockfile) → ✅ | n/a | ✅ | `npm test`, API-regisztráció/bejelentkezés/tranzakció és CORS ✅ | Express 5, ESLint 10, audit: 5 → 0. `npm run lint` most megköveteli a sikeres Prettier-ellenőrzést. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | Regisztráció, bejelentkezés, frissítés `/dashboard`, fióknév ellenőrzése, tranzakció hozzáadása és ismeretlen felhasználó kezelése ✅ | Az oktatási API-t használja, nem egy helyi tárhelyen lévő fiókadatbázist. Eltávolítottuk az ismétlődő űrlapkezelőket, a működésképtelen témaváltót és a pénznemfüggő Amount ikont. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ kilépési kód 3 → ✅ | 8 pytest ✅ (az LLM-et egy helyi hamis szerver szimulálta) | ❌ → ✅. `uvicorn.run(app, reload=True)` kilép; `.env` sosem töltődött be. A második körben a megszűnt GitHub Models-végpontot lecseréltük a következőre: `LLM_*` beállításokat, az opcionális mintavételezési paramétereket pedig csak akkor küldjük el, ha be vannak állítva (az érvelő modellek elutasítják őket). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (üzenetküldés, válasz megjelenik; Enter; üres üzenet elutasítva) | ❌ → ✅. `BASE_URL` egy közreműködő Codespace-URL-je volt perjellel a végén. Hiányzó manifest 404-es hibát adott. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ a hamis szerverrel | 3 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. A beégetett GitHub Models-végpont megszűnt, ezért a tanulóknál nem működött. A parancsfájlok most innen olvassák be `LLM_BASE_URL`, `LLM_API_KEY` és `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, 95,29 kB-os belépési pont a 777,21 kB helyett | ✅ | 8/8 ✅: adatintegritás, befejezés, mélyhivatkozás, regionális egyezések, angol tartaléknyelv, pontosan egy perzsa nyelvi csomag és RTL-tartalom | Mind a 16 nyelvi fájl elérhető ritkított checkoutban. A böngésző csak a kiválasztottat tölti le. Nincs túlméretes csomagra figyelmeztetés vagy hibakeresési kimenet. Audit: 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, nincs betűtípus-letöltés és nincs figyelmeztetés a kikövetkeztetett gyökérútvonalra | ✅ | 4/4 ✅ (kezdőtábla, győzelem, egyező pár újbóli kattintása, páratlan rácsméret) | `next dev` úgy szolgálta ki a játékot, hogy nem hozott létre `AGENTS.md`. Megtartja az ESLint 9-et a bővítmények által támogatott peer-tartományokon belül. Audit: 18 → 0. |

A csak tartalmat tartalmazó leckék megfelelnek a Markdown-lintnek és az offline hivatkozás-ellenőrzésnek:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- a banki al leckék
- az 1–3. bővítménylecke

Két Markdown-hibát javítottunk:
- Két banki lecke táblázatából kimaradt a teljes második oszlop a GitHubon (MD056).
- Hat Git-alapok képernyőképhez nem volt alternatív szöveg (MD045).

### Parancsok a README-kben Windows, macOS és Linux rendszerekhez

| README-parancs | Probléma | Állapot |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | PowerShellben és a Parancssorban nem működik | **Javítva** (Windows-alternatíva hozzáadva) |
| `9-chat-project`: venv aktiválása | Csak ezt mutatta: `source ./venv/bin/activate` | **Javítva**: Bash `source`, PowerShell `Activate.ps1`, Parancssor `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Csak Bash | **Javítva**: PowerShell (`$env:LLM_…`) mindegyik mellett feltüntetve, valamint egy `.env` fájlopció |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | Sok macOS- és Linux-rendszeren a parancs `python3` | **Javítva**: `python3 -m venv` vagy Windows `py -3 -m venv`; `python -m pip` aktiválás után |

A PR-mátrix Linuxon fut. A teljes heti/manuális futtatások emellett natív Windows- és macOS-rendszeren is telepítik és futtatják a banki API-teszteket, valamint a szimulált 9–10. leckét. Ez a háttérrendszereket teszteli, nem az összes szemléltető shell-parancsot vagy böngészőt ezeken az operációs rendszereken.

## Biztonság

### npm audit (összesen, alacsony / közepes / magas / kritikus)

Mind a hét npm lockfile újbóli ellenőrzése 2026-12-09-én, az ikonfrissítés után: **0 találat** a root, a bővítmény kezdőcsomagja, a bővítmény megoldása, a banki API, a kvíz, a memóriajáték és a tesztek esetében is. Ez a csomagregiszter auditja, nem hozzáférés a Microsoft privát Dependabot-riasztásaihoz.

| Csomag | Előtte | Utána | Megjegyzések |
|---|---|---|---|
| root (PDF-eszközök) | 17 (1 / 5 / 11 / 0) | **0** | Minden találat a docsify-to-pdf 0.0.5-ből származott (Puppeteer 1.x) és a docsify-cli 4.4.4, valamint a docsify 4 függőségeiből, továbbá `npm audit fix` súlyosbította a helyzetet. A docsify-to-pdf helyett ezt használjuk: `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | köztük egy kritikus találat a next csomagban |
| `tests` (új) | — | **0** | A második körös audit 6 találatot talált (4 / 1 / 1 / 0): a `cdn-docsify-4.13.1` alias behúzta a marked 1.2.9-et (három ReDoS-tanács, például: [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), a markdownlint-cli2 pedig behúzta a katex 0.16.47-et ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), amelyet a 0.18.2-ben javítottak). A webhely és az alias docsify 5.1.0-ra frissült (marked 18-ra), egy npm- `overrides` bejegyzés pedig a katex 0.19.1-et rögzíti, amíg a micromark-extension-math nem engedélyezi. |

### Munkafolyamat-engedélyek

| Munkafolyamat | Előtte | Utána |
|---|---|---|
| links.yml | job `issues: write` | legfelső szintű `contents: read`; job `contents: read`, `issues: write` |
| lock.yml | **nincs korlátozás** (a tároló alapértelmezett tokenje) | legfelső szintű `{}`; job `issues: write` |
| stale.yml | job `issues`, `pull-requests: write` | legfelső szintű `{}`; a job változatlan |
| SWA-telepítés | **nincs korlátozás** | eltávolítva |
| daily-repo-status | legfelső szintű `{}`; ügynök olvasási engedélyei; biztonságos kimenetek `issues: write`; következtetés `discussions`/`issues`/`pull-requests: write` | a generált munkafolyamat és a forrás eltávolítva, a Copilot titkos adatától és az írási engedélyektől való függéssel együtt |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` a paths-filterhez) |

Egyéb biztonsági megerősítések:
- Egyetlen munkafolyamatnak sincs szüksége titkos adatra pull requestek esetén.
- A módosított munkafolyamatok minden checkoutja ezt használja: `persist-credentials: false`.
- Minden action-hivatkozás teljes SHA-t használ.
- A böngészőbővítmény `host_permissions` erről `<all_urls>` erre `https://api.carbonintensity.org.uk/*` csökkent.

### Subresource Integrity

Minden rögzített CDN-hivatkozás `<link>`/`<script>` az angol HTML-ben most már tartalmaz `integrity` és `crossorigin`.

A docsify webhely betöltődik `docsify@5.1.0/dist/docsify.min.js`csomag `lib/docsify.min.js` a 4.13.1-es verziót jelzi: ez egy örökölt v4-es build, amely továbbra is a régi marked csomagot tartalmazza, ezért az 5.1.0 verzió rögzítése a `lib/` útvonallal teljesítené a követelményt `npm audit` anélkül, hogy eltávolítaná a sebezhető kódot. A kezdőlapról és egy leckéről készült képernyőképek a 4.13.1-es és az 5.1.0-s verzióval megegyeznek, kivéve, hogy a docsify 5 már nem rejti el a tartalom első sorát a navigációs sáv alatt. A Google Fonts CSS-hez szándékosan nem tartozik SRI: böngészőnként eltér, ezért nem lehet hozzá illő, rögzített hash-t megadni. Nem töltünk be elavult könyvtárakat CDN-ekről.

## Talált hibás hivatkozások

Csak az angol nyelvű fájlok. A helyi hivatkozásokat (fájlról fájlra): **0 hibás**, a lychee 0.24.2 verziójával ellenőrizve `--offline` a dokumentumokban `--include-fragments` alatt.

| Hivatkozás | Helye | Állapot |
|---|---|---|
| `/translations/<lang>/README` (18 navigációs sávbeli bejegyzés) | `docs/_navbar.md` | **Javítva**: minden nem angol nyelvű bejegyzés a docsify 404-es oldalát nyitotta meg |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` 27. és 133. sor | 404 (A GitHub Models szolgáltatás megszűnt). **Javítva**: Microsoft Foundryra és Ollama-beállításokra cserélve |
| `https://models.github.ai/inference` | 9-chat README (×6), `llm.py`; 10-ai README (×10), `app.py`, `app-chat.py`, `app-tools.py` | A szolgáltatás 2026-07-30-án megszűnt; a DNS-név nem oldható fel. **Javítva**: erre cserélve: `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` 412. és 420. sor; `solution/src/index.js` 37. sor | A DNS-név nem oldható fel. Utódja, az Electricity Maps, fizetős előfizetést vagy 14 napos próbaverziót igényel. **Javítva**: az ingyenes Carbon Intensity API-ra cserélve |
| `channel9.msdn.com` JavaScript- és Node.js-tanfolyamsorozat | Tanfolyamok jegyzéke | **Lecserélve** a megfelelő Microsoft Learn-bemutatókra. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` 56. sor („Open in VS Code” jelvény, probléma #1587) | A GitHub-futtató nem kapott DNS-rekordot. **Javítva**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | 1-1. lecke, 668. sor | 404. **Javítva**: `docs.kde.org/stable_kf6/…` (200; `stable5` szintén 404-et ad) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | 1-3. lecke, 78. sor | 404 a `/` előtti rész miatt `?`. **Javítva**: perjel eltávolítva (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` 956. sor | 404. **Javítva**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` 654. sor | 404-es hiba a Nomensa márkaváltása után. **Javítva**: a WebAIM szemantikus szerkezetekről szóló útmutatójára (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | 5-2. lecke feladata | A Numbers API minden útvonalon 404-et ad; a Quotable tanúsítványa lejárt. **Javítva**: a Useless Facts API-ra és a DummyJSON Quotes-ra cserélve; mindkettő ingyenes, és nem igényel kulcsot (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | 5. lecke (5 fájl), `tests/` | 2026-12-09-én három futtató-ellenőrzés időtúllépést vagy kapcsolatmegszakadást tapasztalt. **Javítva**: a GitHub Pages-en közzétett hivatalos dokumentációs build `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | Generált „Other courses” blokk | **Enyhítve**, forráskódban nem javítva: közvetlen hivatkozás erre: [az IoT-tanfolyamra](https://github.com/microsoft/IoT-For-Beginners) most a blokk elé került. Az átirányítást a gyorshivatkozás tulajdonosának kell kijavítania. |
| `…/stargazers/`, `…/watchers/` | Gyökérszintű jelvények | Kijelentkezve 404-et ad. A javítás az [eredeti projektbe #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968)tartozik; a közreműködő munkájának lecserélése helyett a szokásos felülvizsgálati folyamaton keresztül kell beolvasztani. |
| `docs.microsoft.com` | Angol tanterv és biztonsági útmutatók | A hivatkozásokat áthelyeztük a Microsoft Learnre, beleértve a következőket: `/training/` és a Chromium DevTools elérési útjai. A jelentésben szereplő korábbi URL-ek bizonyítékok, nem tanulóknak szóló utasítások. |

Az első futtató-ellenőrzés 29 hibát jelzett 1007 előfordulásban. A [1988 utáni#ellenőrzés](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) 24 hibát és egy időtúllépést jelzett. Az [első javítás utáni ellenőrzés](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) 22 hibát és egy időtúllépést jelzett 1054 előfordulásban; a Microsoft Learnre áthelyezett URL-ek egyike sem szerepelt a hibák között. A [következő ellenőrzés](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) 16 hibára csökkent, időtúllépés nélkül, miután közvetlenül a Node.js-letöltésre, az IBM ellenőrzőjére és az MDN útmutatóira hivatkoztunk. A CERN történetét bemutató új oldal 404-es hibáját is észlelte; ezt az oldal eredetéről szóló MDN-cikkre cseréltük.

Azokon a forkokon, ahol le vannak tiltva a problémák, a munkafolyamat kihagyja a probléma létrehozását, az összefoglalóban teszi közzé az eredményeket, és sikertelenül lép ki, ha maradnak feloldatlan hivatkozások. Nem vettünk fel engedélyezőlistát a 403-as vagy 429-es válaszokra. A fennmaradó külső hivatkozásokat, interaktív peneket és Azure-telepítési gombokat megtartjuk: az automatizált tiltás nem bizonyítja, hogy ezek a tanulóknál nem működnek, ahogy azt sem, hogy működnek.

## A 16 ellenőrzési megállapítás kezelése

**11 javítva, 4 enyhítve, 1-hez adattárgazdai intézkedés szükséges.** A „Javítva” azt jelenti, hogy a jelentett hibát ezen az ágon kijavítottuk. Az „Enyhítve” azt jelenti, hogy a tanulók számára kipróbált megoldást biztosítunk, de az alapul szolgáló szolgáltatás- vagy függőségkorlátozás továbbra is fennáll. Ezek a számok az eredeti 16 megállapításra vonatkoznak, nem a GitHub-problémák számára vagy a külső hivatkozások mennyiségére.

| # | Megállapítás | Állapot | Változtatás és bizonyíték |
|---|---|---|---|
| 1 | A modell szolgáltatójának költsége és hardverigénye | Enyhítve | A [helyi echo-gyakorlat](10-ai-framework-project/solution/README.md#practice-without-a-model) nem igényel sem fiókot, sem modellletöltést. Üzeneteket dolgoz fel, nem valódi nyelvi generálást végez. Mindkét projekt továbbra is támogatja a Foundryt és az Ollamát; a szimulált tesztcsomag számlázás nélkül fedi le az eszközhívásokat. |
| 2 | A szén-dioxid-adatok csak Nagy-Britanniára vonatkoznak | Enyhítve | A [bővítmény áttekintése](5-browser-extension/README.md) most különbséget tesz az előrejelzett kibocsátás és a háztartási fogyasztás között. A tanulók bárhol összehasonlíthatják a `SW1A` és a `RG41` értékeket cím megadása és kulcs megvásárlása nélkül. Nem állítjuk, hogy az adatok világszerte elérhetők. |
| 3 | Hiányzó vagy egymásnak ellentmondó projektutasítások | Javítva | Az AI-megoldás most a tényleges szkripteket futtatja; a memóriaútmutató ismerteti a táblát; a gépelési útmutató a megoldás `index.js` és `index.css`használja. Az űrjáték útmutatóit a #1989. |
| 4 | 2021-es keltezésű közzétett PDF | Javítva | Lecseréltük a [beküldött PDF-et](../../pdf/readme.pdf): 24 alaplecke, 449 oldal. A Chromium ellenőrizte mind a 44 helyi illusztrációt; 13 külső előnézetből leíró, kattintható videóhivatkozás lett. A CI új, letölthető artefaktumot készít, és hiányzó képek esetén hibával leáll. |
| 5 | Python-beállítás és operációsrendszer-különbségek | Javítva | Megadtuk a Python 3.12 minimális verzióját, a platformonkénti indítóprogramokat és az aktiválást. A natív CI valódi kulcs nélkül telepíti és teszteli a banki API-t és a két Python-projektet. |
| 6 | Működésképtelen banki vezérlők és félrevezető pénznem | Javítva | Eltávolítottuk a nem működő kapcsolót; a színek továbbra is követik a rendszerbeállítást. Az irányítópult a tényleges fiókfelhasználót jeleníti meg, az „Amount” mezőt pedig pénznem feltételezése nélkül címkézi. A böngészőteszt bejelentkezik, majd frissíti az irányítópultot. |
| 7 | A Font Awesome főverziójának frissítése | Javítva | Hét angol HTML-belépési pont és az önéletrajz-feladat ugyanazt a 7.3.1-es CSS-t használja/SRI-vel. Mind a 62 hivatkozott ikonosztály megtalálható a rögzített stíluslapban. A canvas-teszt megfelelő v7-es solid betűkészletet követel meg, nem csupán tartalék karakterjelet. |
| 8 | Hiányzó perzsa nyelv, korán betöltődő kvízcsomag és elavult állapot | Javítva | Mind a 16 területi beállítás igény szerint töltődik be. A perzsa teszt a tényleges kérdést, az RTL-irányt és egyetlen területi beállítási kérést ellenőriz. A belépési fájl mérete 777.21-ről 95.29 kB-ra csökkent; a legnagyobb nyelvi rész 74.06 kB volt. |
| 9 | Következő gyökérszintű figyelmeztetés, generált útmutató és ESLint-függőségek | Enyhítve | A játéknak most kifejezett gyökéreleme van, nincs build közben online betöltött betűkészlete, és nincs generált `AGENTS.md` valódi `next dev` indításkor. Tartsuk meg az ESLint 9-et, amíg a `eslint-plugin-react`, `eslint-plugin-import` és a `eslint-plugin-jsx-a11y` nem jelenti be az ESLint 10 támogatását (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 és régi Microsoft Docs-tartományok | Javítva | Lecseréltük a két Channel 9-hivatkozást és a régi tartományokra mutató linkeket az angol tanfolyamfájlokban. Lásd: [hibás hivatkozások és a fennmaradó külső ellenőrzések](#dead-links-found); a HTTP-tiltásokat nem tekintjük igazolt sikernek. |
| 11 | A fordító újragenerálhatja a horgony nélküli ritka mintákat | Enyhítve | A kvíz adatai itt találhatók: `locales/`: mind a generált, mind a horgonyzott ritka minták megőrzik őket. A CI csak a generált útvonalakat zárja ki, a kvízadatok változásait továbbra is kiválasztja. Nem módosítottunk generált blokkot vagy fordítást. |
| 12 | A banki formázó hibái | Javítva | Formáztuk a két hibás API-fájlt. `npm run lint` most az ESLintet és a Prettiert is ellenőrzi a CI-ben. |
| 13 | A bővítmény tesztszkriptje mindig hibával leáll | Javítva | Eltávolítottuk a helyőrzőt mindkét csomagból. Az áttekintő a tényleges, kicsomagolt Chromium-felugróablak tesztjeire hivatkozik, és ismerteti a build előfeltételeit. |
| 14 | Elavult banki fejlesztőkiszolgáló | Javítva | Mindkét útmutató a következőt használja: `http-server` egyetlen oldalas tartalékmegoldással. A megoldás tesztje ugyanezeket a beállításokat használja, és ellenőrzi, hogy a `/dashboard` frissítés után is megmarad. |
| 15 | Letiltott címsorszabályok | Javítva | Engedélyeztük az MD001-et és az MD023-at, és kijavítottuk a hat jelzett fájlt. Mind a 98 nyomon követett angol Markdown-fájl megfelel a kibővített szabályoknak. |
| 16 | Felsőbb szintű beállítások és kézi hivatkozásellenőrzés | **Rendszergazdai intézkedés** | Elindítottuk a külső munkafolyamatot. Most minden PR jelenti a következőt: `CI summary`, akkor is, ha egyetlen lecke sem változott. Egy Microsoft-karbantartónak ellenőriznie kell a kötelező ellenőrzést és a Dependabot-riasztás/biztonsági frissítési beállításait. A védelem és a riasztások végpontja HTTP 403-at adott; egyetlen beállítást sem módosítottunk, és nem állítjuk, hogy bármely riasztást lezártunk. |

### Megjegyzések az act-et használó közreműködőknek

Az act v0.2.99 három problémát okoz ezekkel a munkafolyamatokkal. Ezek egyike sem jelentkezik a GitHub futtatóin.

- `actions/upload-artifact` A v7 meghiúsul az act artefaktumkiszolgálójával (ismeretlen `mime_type` mezővel; a kitöltetlen `sig`). A megoldás egy két soros javítás az act-hez, amelyet még nem építettek be a fő projektbe.
- Gazda módú (`-P ubuntu-latest=-self-hosted`)futtatáskor az újrafelhasználható munkafolyamatok mátrixfeladatai párhuzamosan futnak, még `--concurrent-jobs 1`esetén is, ezért a `playwright install --with-deps` feladatok összeütközhetnek az apt zárolásán. Egy act-futtatásban csak egy leckét futtassunk a következővel: `--input lessons=<id>`.
- Az act nem futtat le olyan feladatot, amelyben `if: always()` szerepel egy sikertelen `needs` feladat után, ezért a CI-összefoglaló csak sikeres futásoknál jelenik meg. A GitHubon mindig lefut.

## Második kör: legnagyobb kockázatok

Az első jelentés után az öt legnagyobb kockázatú nyitott problémát ugyanazon az ágon javítottuk.

| Kockázat | Módosítás | Ellenőrizte |
|---|---|---|
| A 9. és 10. leckében használt GitHub Models 2026-07-30-án megszűnt | `llm.py` és a három 10. leckebeli szkript beolvassa a `LLM_BASE_URL`, `LLM_API_KEY` és a `LLM_MODEL` értékét, és egyértelmű hibaüzenettel leáll, ha valamelyik hiányzik. A 9. lecke `call_llm` küldi el a `temperature`, `max_tokens` és a `top_p` értékeket, de csak ha be vannak állítva, mert az érvelő modellek elutasítják ezeket. A README-fájlok a tokent és a játszótéri lépéseket Microsoft Foundry- és Ollama-beállításokra cserélik, bash és PowerShell használatához. A gyökérszintű `.gitignore` figyelmen kívül hagyja `.env`. | 11 pytest-teszt helyi, hamis OpenAI-kiszolgálóval; 4 éles teszt heti és kézi futtatáskor |
| Az 5. leckében használt CO2 Signal API már nem létezik | A bővítmény az ingyenes [Carbon Intensity API-t](https://carbon-intensity.github.io/api-definitions/) használja a `fetch`, így nincs szükség API-kulcsra vagy axiosra. A felugró ablak egyetlen brit irányítószám-körzetet kér, amelyet így ment el: `regionName`. `host_permissions` csak erre a gazdagépre vonatkozik. Az 1–3. leckék, valamint az áttekintő, a kezdő és a megoldás README-fájljai megfelelnek a kódnak, a két felugró ablakról készült képernyőképet pedig újrageneráltuk. | 2 mockolt böngészőteszt, valamint egy `@live` teszt az éles API-val heti és kézi futtatáskor. Az első éles futtatás sikertelen volt: a dokumentációban szereplő példa `SW1` az éles API elutasítja. Egy GitHub-futtatóból végzett próba kimutatta, hogy `SW1A`, `RG41`, `TF8` és további 19 körzet működik, míg `SW1` és Észak-Írország `BT1` nem, ezért a leckék átálltak erre: `SW1A` és a mock egy valódi választ használ |
| A „Clone without translations” kihagyta a kvízadatokat | `quiz-app/src/assets/translations/` át lett nevezve erre: `locales/`, így a horgonyt tartalmazó és a fordító horgony nélküli mintája is megtalálja. Eltávolítottuk a régi mappára vonatkozó kivételt a CI-útvonalból. | Egy ritka klón a `'/*' '!translations' '!translated_images'` megtartja mind a 17 kvízadatfájlt, és a quiz-app ebben is lefordul; a quiz-app 7. specifikációja/7 |
| A banki megoldás nem egyezett a 2–4. leckével | A megoldás ismét meghívja a banki API-t, ahogy a leckék tanítják, és csak a következőt tartja meg: `savedAccount` a `localStorage`. A bejelentkezési és regisztrációs űrlapok kétszer voltak bekötve, ezért minden beküldés két kérést küldött; most már csak egyet. Eltávolítottuk a láthatatlan Pro ikont. | Banki 4. specifikáció/4: az adatok eljutnak az API-hoz, a minta `test` fiók bejelentkezik, az ismeretlen felhasználók pedig az API hibaüzenetét látják |
| A gyökérkönyvtár PDF-eszközeiben 17 npm audit-találat volt | `docsify-to-pdf` és `docsifytopdf.js` helyére ez került: `scripts/build-pdf.mjs` (marked + Playwright), ugyanazzal a `npm run convert` paranccsal. A leckék CI-folyamata a docsify-feladatban állítja elő a PDF-et. | Gyökérkönyvtár `npm audit`: 0. Helyi futtatás: 24 lecke, 449 oldal, 57 beágyazott kép |

## A branchen található commitok

| Commit | Változás |
|---|---|
| `15a179b9` fix(docsify) | webhelykonfiguráció, szabványos mód, rögzített docsify-verzió |
| `da4d9c57` fix(4-typing-game) | duplikált jelölés, újrajátszás |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, függőségek, motorok |
| `68100be0` fix(6-space-game) | 2. lecke szkriptje, Font Awesome SRI, hiányzó eszközök |
| `a0ee0f7d` fix(7-bank-project) | API-zárolófájl, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | regisztráció a megoldásalkalmazásban |
| `0bd07c01` fix(9-chat-project) | `python api.py`, frontend URL |
| `b458db92` fix(quiz-app) | nyelvi tartalékmegoldás és adatok |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | fordítási útmutató, példa-munkafolyamat |
| `e48b21e8` fix(memory-game) | párosított kártyákra kattintás |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(gyökérkönyvtár) | zárolófájl |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | navigációs sáv |
| `fefd3870` fix(docs) | banki táblázatok, alternatív szöveg |
| `8dab9d74` test | Playwright- és pytest-tesztkörnyezet |
| `1b39c04e` ci | leckék CI-folyamata |
| `528828cb` ci | meglévő munkafolyamatok |
| `f72655c4` chore(függőségek) | Dependabot |
| `404d679a` docs | CI és tesztelés |
| `da0cb08b` fix(readme) | ritka klón mintái |
| `f0608119` ci(quiz-app) | a CI fusson le a kvízadatok módosításakor |
| `c901322e` docs(3-terrarium) | Windows-parancs |
| `98bdebb7` docs | érvényesítési jelentés |
| `0aa2734b` ci(daily-repo-status) | a hibás napi jelentéskészítési munkafolyamat és a forrásának eltávolítása |
| `5890587b` fix(9-chat-project) | Microsoft Foundry vagy Ollama a GitHub Models helyett |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` beállítások |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tesztek) | `@live` böngészőtesztek heti és kézi futtatáskor |
| `682af5cc` fix(quiz-app) | kvízadatok a `locales/` |
| `6b61167b` fix(7-bank-project) | a megoldás a banki API-t használja |
| `d37ddec2` chore(gyökérkönyvtár) | a PDF-szkript a docsify-to-pdf helyébe lép |
| `31a8fc33` docs | jelentés frissítése a második körhöz |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, egy olyan körzet, amelyet az éles API elfogad |
| `c9d339b6` docs | végső futtatás és az SW1A-ra vonatkozó megállapítás |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | az üres kezdőcsomag engedélyezése, Node 26 |
| `141460f1` docs | a tananyag-összeállítás érvényesítésének javítása |
| (biztonsági kör) fix(docsify-site) | docsify 5.1.0 `dist/` fordítása és egy katex-felülírás megszünteti az `tests/` audit-találatokat |
| (biztonsági kör) fix(docs) | a futtató linkellenőrzése által talált hibás angol hivatkozások, köztük a VS Code-jelvény (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->