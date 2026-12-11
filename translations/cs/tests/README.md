# Testy lekcí

Automatizované kontroly pro každou lekci. Jsou uložené zde, nikoli ve složkách lekcí, aby kód, který si studenti otevírají, zůstal bez testovacích nástrojů.

| Co | Nástroj | Kde |
|---|---|---|
| Kontroly v prohlížeči: stránka se načte, v konzoli nejsou chyby a základní interakce funguje | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Python back-endy, ve kterých je volání LLM nahrazeno lokální napodobeninou | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Pravidla stylu Markdownu, která mění vykreslení stránky | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Odkazy mezi soubory v repozitáři | [lychee](https://lychee.cli.rs/) | spouští CI |
| Které lekce existují a jak je CI spouští | | `lessons.json` |

[Pracovní postup CI pro lekce](../../../.github/workflows/lesson-ci.yml) spouští tyto kontroly při každém pull requestu pro změněné lekce a každé pondělí pro všechny lekce. Jeho úloha **Souhrn CI** zobrazuje pro každou lekci tabulku s výsledkem úspěch/neúspěch.

## Spuštění testů na vašem počítači

Potřebujete [Node.js](https://nodejs.org/) 26 (aktuální verzi LTS) a pro lekce v Pythonu také Python 3.12 nebo novější. Příkazy fungují v PowerShellu, Příkazovém řádku, Terminálu macOS a linuxových shellech.

```bash
cd tests
npm ci
npx playwright install chromium
```

Některé lekce je před spuštěním testu v prohlížeči nutné nainstalovat nebo sestavit:

| Lekce | Nejprve spusťte (z kořenové složky repozitáře) |
|---|---|
| `5-browser-extension` | `npm ci` a `npm run build` v `5-browser-extension/start` a `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` v `7-bank-project/api` |
| `quiz-app` | `npm ci` a `npm run build` v `quiz-app` |
| `memory-game` | `npm ci` a `npm run build` v `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Potom ze složky `tests`:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Lekce v Pythonu, z kořenové složky repozitáře:

```bash
python -m pytest tests/python -m "not live"
```

Kontrola stylu Markdownu a místních odkazů pro jednu lekci, z kořenové složky repozitáře:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Nainstalujte lychee z jeho [stránky s vydáními](https://github.com/lycheeverse/lychee/releases). Úloha Docsify také kontroluje průvodce v kořenové složce, šablony Markdownu na GitHubu a tento README; generované překlady jsou mimo rozsah. Test v prohlížeči otevírá základní lekce z postranní nabídky a kontroluje, zda jejich odkazy na kvízy odpovídají pořadí kurzu.

### Testy, které volají skutečný LLM

Testy označené jako `live` odesílají jeden skutečný požadavek na koncový bod kompatibilní s OpenAI. Přeskočí se, pokud nejsou nastavené všechny tři proměnné prostředí:

| Proměnná | Příklad |
|---|---|
| `LLM_API_KEY` | váš klíč (nikdy ho necommitujte) |
| `LLM_BASE_URL` | základní adresa URL `/v1` koncového bodu |
| `LLM_MODEL` | název modelu, který daný koncový bod poskytuje |

```bash
python -m pytest tests/python -m live -rs
```

CI je spouští pouze podle týdenního plánu a při ručním spuštění, nikdy při pull requestech. Chcete-li je zapnout, přidejte tajný klíč repozitáře `LLM_API_KEY` a proměnné repozitáře `LLM_BASE_URL` a `LLM_MODEL`. Bez nich testy hlásí „přeskočeno“, nikoli „neúspěšné“.

### Testy v prohlížeči, které volají skutečné API

Testy Playwright označené jako `@live` používají skutečnou síť namísto simulací. Živý test rozšíření prohlížeče požádá bezplatné [API Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) o oblast poštovního směrovacího čísla `SW1A`. Nepotřebuje klíč a přeskočí se, pokud není nastavena proměnná `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Ve Windows PowerShellu nejprve spusťte `$env:LIVE_NETWORK = "1"` a potom `npx playwright test --grep @live`. CI je spouští podle týdenního plánu a při ručním spuštění.

### Práce offline

- Soubory z CDN (Font Awesome, docsify) se poskytují z `node_modules`, takže testy v prohlížeči nepotřebují internet. Pro každou verzi CDN, kterou lekce načítá, je potřeba odpovídající alias v `package.json`, například `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot tyto aliasy záměrně ignoruje: aktualizujte je společně s HTML lekce a kontrolním součtem integrity.
- Paměťová hra používá systémová písma, takže `npm run build` po `npm ci` nepotřebuje stahovat žádná písma.

## Přidání testu pro novou lekci

1. Přidejte lekci do `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` určuje, které kroky CI se spustí:

   | Typ | Instalace | Kontrola stylu kódu | Sestavení | Jednotkové testy | Test v prohlížeči |
   |---|---|---|---|---|---|
   | `content` (bez kódu) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (web) | `npm ci` v kořenové složce | | `npm run convert` (PDF lekcí) | | ✓ |
   | `extension` | `npm ci` v každé z `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` v každé z `packages` | `npm run lint` (ESLint a Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` v každé z `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | soubor `pytest` v `pytest` | pokud je nastaveno `spec` |

   Každá lekce také prochází kontrolou stylu Markdownu a kontrolou odkazů. Volitelná pole: `packages` (složky npm projektů), `pytest` (soubor v `python/`), `markdown` (vzory souborů ke kontrole, výchozí `<path>/**/*.md`) a `watch` (vzory souborů, které spouštějí kontrolu lekce, výchozí `<path>/**`).

2. Napište `specs/11-my-lesson.spec.ts`. Importujte `test` a `expect` z `../helpers/fixtures`: fixture způsobí selhání testu při jakékoli nezachycené chybě nebo chybě konzole a poskytuje soubory CDN lokálně. Ověřte, že se stránka načte a že funguje hlavní věc, kterou lekce vytváří. Začněte zkopírováním nejbližšího existujícího testu.

3. Přidejte `'11-my-lesson/**'` do seznamu push `paths` v [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Všechny PR spouštějí pracovní postup; manifest vybírá pouze dotčené lekce a i nesouvisející PR nebo PR obsahující pouze překlad získá **souhrn CI**.

4. Spusťte nový test lokálně a potom otevřete pull request. V tabulce **Souhrn CI** se zobrazí vaše lekce.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->