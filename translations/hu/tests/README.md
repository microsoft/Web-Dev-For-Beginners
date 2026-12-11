# Leckék tesztjei

Minden lecke automatizált ellenőrzései. Itt találhatók, nem a leckék mappáiban, így a tanulók által megnyitott kód mentes marad a tesztelési eszközöktől.

| Mi | Eszköz | Hol |
|---|---|---|
| Böngészős ellenőrzések: betöltődik az oldal, nincsenek konzolhibák, működik az alapvető interakció | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Python-háttérrendszerek, ahol az LLM-hívást egy helyi álmegvalósítás helyettesíti | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Markdown-stílusszabályok, amelyek megváltoztatják egy oldal megjelenítését | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| A tárolóban lévő fájlok közötti hivatkozások | [lychee](https://lychee.cli.rs/) | a CI futtatja |
| Mely leckék léteznek, és hogyan futtatja őket a CI | | `lessons.json` |

A [Lecke-CI-munkafolyamat](../../../.github/workflows/lesson-ci.yml) minden pull request esetén lefuttatja ezeket az ellenőrzéseket a módosult leckékre, valamint minden hétfőn az összes leckére. A **CI-összegzés** feladat minden leckéhez megjelenít egy sikeres/sikertelen táblázatot.

## Tesztek futtatása a számítógépeden

Szükséged van a [Node.js](https://nodejs.org/) 26-os verziójára (a jelenlegi LTS-re), a Python-leckékhez pedig Python 3.12-es vagy újabb verziójára. A parancsok PowerShellben, Parancssorban, macOS Terminalban és Linux-shellben is működnek.

```bash
cd tests
npm ci
npx playwright install chromium
```

Néhány leckét telepíteni vagy lefordítani kell, mielőtt lefuthatna a böngészős tesztjük:

| Lecke | Először ezt futtasd (a tároló gyökérkönyvtárából) |
|---|---|
| `5-browser-extension` | `npm ci` és `npm run build` itt: `5-browser-extension/start` és `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` itt: `7-bank-project/api` |
| `quiz-app` | `npm ci` és `npm run build` itt: `quiz-app` |
| `memory-game` | `npm ci` és `npm run build` itt: `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Ezután az `tests` mappából:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Python-leckék, a tároló gyökérkönyvtárából:

```bash
python -m pytest tests/python -m "not live"
```

Markdown lintelése és a helyi hivatkozások ellenőrzése egy leckében, a tároló gyökérkönyvtárából:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Telepítsd a lychee-t a [kiadások oldaláról](https://github.com/lycheeverse/lychee/releases). A Docsify-feladat a gyökérkönyvtár útmutatóit, a GitHub Markdown-sablonokat és ezt a README-t is ellenőrzi; a létrehozott fordítások nem tartoznak ide. A böngészős teszt megnyitja az alapleckéket az oldalsávból, és a kvízhivatkozásaikat ellenőrzi a kurzus sorrendje szerint.

### Valódi LLM-et hívó tesztek

A `live` jelölésű tesztek egy valódi kérést küldenek egy OpenAI-kompatibilis végpontra. Csak akkor futnak le, ha mindhárom környezeti változó be van állítva:

| Változó | Példa |
|---|---|
| `LLM_API_KEY` | a kulcsod (soha ne commitold) |
| `LLM_BASE_URL` | a végpont `/v1` alap-URL-je |
| `LLM_MODEL` | az adott végponton elérhető modell neve |

```bash
python -m pytest tests/python -m live -rs
```

A CI csak a heti ütemezés szerinti és a kézi futtatások során futtatja ezeket, pull requestek esetén soha. Bekapcsolásukhoz adj hozzá egy `LLM_API_KEY` tárolói titkot, valamint `LLM_BASE_URL` és `LLM_MODEL` tárolói változókat. Ezek nélkül a tesztek eredménye „kihagyva”, nem pedig „sikertelen”.

### Valódi API-t hívó böngészős tesztek

A `@live` címkéjű Playwright-tesztek mockok helyett a valódi hálózatot használják. A böngészőbővítmény éles tesztje az ingyenes [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) szolgáltatástól kéri le a `SW1A` irányítószám-terület adatait. Nem kell hozzá kulcs, és csak akkor fut le, ha a `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Windows PowerShellben először futtasd a `$env:LIVE_NETWORK = "1"` parancsot, majd a `npx playwright test --grep @live` parancsot. A CI a heti ütemezés szerinti és a kézi futtatások során futtatja ezeket.

### Munka offline állapotban

- A CDN-fájlokat (Font Awesome, docsify) a `node_modules` szolgálja ki, így a böngészős tesztekhez nem kell internet. Minden, a lecke által betöltött CDN-verzióhoz megfelelő alias szükséges a `package.json` fájlban, például: `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. A Dependabot szándékosan figyelmen kívül hagyja ezeket az aliasokat: frissítsd őket a lecke HTML-fájljával és integritási hashével együtt.
- A memóriajáték rendszerszintű betűtípusokat használ, ezért a `npm run build` számára a `npm ci` után nem kell betűtípust letölteni.

## Teszt hozzáadása egy új leckéhez

1. Add hozzá a leckét a következőhöz: `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   A `type` határozza meg, mely CI-lépések futnak:

   | Típus | Telepítés | Kód lintelése | Fordítás | Egységtesztek | Böngészős teszt |
   |---|---|---|---|---|---|
   | `content` (nincs kód) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (a webhely) | `npm ci` a gyökérkönyvtárban | | `npm run convert` (a leckék PDF-je) | | ✓ |
   | `extension` | `npm ci` mindegyik `packages` mappában | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` mindegyik `packages` mappában | `npm run lint` (ESLint és Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` mindegyik `packages` mappában | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` fájl itt: `pytest` | ha a `spec` be van állítva |

   Minden lecke Markdown-lintet és hivatkozás-ellenőrzést is kap. Választható mezők: `packages` (npm-projektmappák), `pytest` (egy fájl itt: `python/`), `markdown` (lintelendő globminták, alapértelmezés szerint `<path>/**/*.md`) és `watch` (a leckét elindító globminták, alapértelmezés szerint `<path>/**`).

2. Írd meg a `specs/11-my-lesson.spec.ts` fájlt. Importáld a `test` és a `expect` elemet innen: `../helpers/fixtures`: a fixture megbuktatja a tesztet minden el nem kapott hiba vagy konzolhiba esetén, és helyben szolgálja ki a CDN-fájlokat. Ellenőrizd, hogy az oldal betöltődik-e, és működik-e az a fő funkció, amelyet a lecke létrehoz. Kiindulásként másold le a leginkább hasonló meglévő specifikációt.

3. Add hozzá a `'11-my-lesson/**'` elemet a push `paths` listájához ebben: [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Minden PR elindítja a munkafolyamatot; a jegyzék csak az érintett leckéket választja ki, és egy nem kapcsolódó vagy csak fordítást érintő PR is kap **CI-összegzést**.

4. Futtasd helyben az új specifikációt, majd nyisd meg a pull requestet. A **CI-összegzés** táblázatában megjelenik a leckéd.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->