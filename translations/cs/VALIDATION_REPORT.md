# Zpráva o ověření: lekce, ukázky a CI

| | |
|---|---|
| Repozitář | microsoft/Web-Dev-For-Beginners, větev `main` na `93b9967a` |
| Pracovní větve | Původní audit: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). Dokumentační následné úpravy byly sloučeny do [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); následné nápravy jsou ve větvi `docs/course-validation-2026-12-09`. |
| Datum každé kontroly a zjištění verze | 2026-12-09 (UTC) |
| Rozsah | Anglické lekce a kód. `translations/` a `translated_images/` nebyly zkontrolovány ani upraveny. |

## Souhrn

**Aktuální stav:** Viz [16 zjištění a související důkazy](#disposition-of-the-16-validation-findings). Úspěšná ukázka ani čistý výsledek npm audit nedokazují, že fungují všechny adresy URL třetích stran, že je zapnutá ochrana větví nebo že je bezpečnostní panel upstreamu prázdný.

| Následná kontrola (2026-12-09 UTC) | Ověřený výsledek |
| --- | --- |
| [Úplný běh ve forku](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Všech 14 úloh lekcí prošlo, včetně živého dotazu na Carbon Intensity. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) prošlo testy banky a všech 11 simulovaných testů Pythonu. Skutečný [kontejner kurzu](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) se spustil s Node v26.15.0 a GitHub CLI 2.106.1. V 15:23 UTC [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) stále čekal na runner; souhrnný běh ještě nebyl **úspěšný** . |
| Nejnovější PDF a pokyny pro studenty | Chromium potvrdil, že odkaz v renderovaném rejstříku kurzu vede na `application/pdf`, nikoli na trasu Docsify, a že se vykreslí všech 24 základních lekcí. [Cílený běh ve forku](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) čekal ve frontě za úplným během. Všech 98 anglických souborů Markdown prošlo lokálně. |
| Zabezpečení a směrování | Žádné nálezy npm napříč sedmi soubory lock. Připnutá akce paths-filter nevybrala žádné lekce pro změny pouze v generovaných souborech ani nesouvisející změny, pouze kvíz pro perská kvízová data a pouze kontejner pro `.devcontainer/devcontainer.json`. Oba generované bloky README se shodují s upstreamem. |
| [Nejnovější zpráva o externích odkazech](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 chyb, 0 vypršení časového limitu** z 1 071 výskytů: 954 úspěšných, 97 vyloučených, 5 nepodporovaných. Dvanáct odpovědělo HTTP 403, dva byly odznaky GitHubu zobrazené po odhlášení (404), a jeden byla generovaná zkrácená adresa IoT (400). Externí kontrola stále selhává. |

| | Předtím | Poté |
|---|---|---|
| Lekce a projekty sledované CI ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Lekce s CI sestaveními a testy spouštěnými při žádostech o začlenění | **0 / 14** | **14 / 14** |
| Spustitelné jednotky, které se instalují, sestaví a projdou kontrolami prohlížeče nebo API | 4 / 15 | **15 / 15** |
| Testy prohlížeče (Playwright, Chromium) | žádné | 40: 39 prošlo lokálně; skutečná kontrola rozhraní Carbon API je vyhrazena pro týdenní a ruční běhy CI |
| Testy Pythonu se simulovaným LLM | žádné | 11 úspěšných, 4 živé testy, které se korektně přeskočí, pokud chybí tajné údaje |
| Nálezy npm audit v balíčcích pro studenty (spuštění rozšíření a řešení, API banky, quiz-app, memory-game) | 56 (0 nízkých, 26 středních, 24 vysokých, 6 kritických) | 0 |
| Nálezy npm audit v kořenovém balíčku (Nástroje PDF) | 17 (1 nízký, 5 středních, 11 vysokých, 0 kritických) | 0 |
| Lekce závislé na vyřazené externí službě | 3 (5, 9, 10) | 0 |
| Pracovní postupy s výslovným `permissions` blokováním | 3 / 5 | 6 / 6 (zahrnuje `curriculum-build-validation.yml`, přidáno upstreamem během auditu) |
| Ručně psané pracovní postupy používající akce se zastaralými běhovými prostředími Node (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Pracovní postupy, ve kterých jsou všechny akce připnuté na úplný SHA | 5 / 5 | 6 / 6 |

- **Opraveno:** U 11 z 15 spustitelných jednotek byla alespoň jedna chyba, která bránila instalaci, vykreslení nebo funkčnosti. Jsou uvedeny v části [Výsledky jednotlivých ukázek](#per-sample-results). Každá oprava je samostatný commit a je pokryta testem v `tests/`.
- **Odstraněno:** nikdy nespouštěné nasazení Azure a nefunkční automatizace denního stavu repozitáře. Její generovaný pracovní postup i zdrojový soubor Markdown byly odstraněny; neprováděla žádné kontroly lekcí. Viz [Přehled pracovních postupů](#workflow-inventory) s důkazy o selhání a důvodem odstranění.
- **Stále selhává:** žádná jednotka při kontrolách neselhává.
- **Vyřazené služby nahrazeny** (druhé kolo, viz [Druhé kolo: hlavní rizika](#second-round-top-risks)):
  - Lekce 9 a 10 používaly GitHub Models, jehož služba byla ukončena 2026-07-30. Nyní pracují s `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` a dokumentují Microsoft Foundry a Ollama (zdarma, lokálně).
  - Lekce 5 používala CO2 Signal API, které již nelze přeložit. Nyní volá bezplatné rozhraní [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### Jak proběhlo ověření

1. **Lokálně.** Každá jednotka byla nainstalována v čistém prostředí (`npm ci`), poté proběhly lint, sestavení a testy. Spustili jsme úplné sady Playwright a pytest (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Každá úloha lekce v `lesson-ci.yml` byla spuštěna jako `workflow_dispatch`, jedna lekce při každém běhu: 14 ze 14 úspěšných, každá za 61–127 s. Dva další běhy act:
   - A **negativní test**: odstranění `<script>` značky z řešení lekce 2 hry ve vesmíru způsobí selhání úlohy v části „Testy prohlížeče“. Nahraje se také artefakt `playwright-06-space-game` trasování a vykreslí se souhrn `❌ failure`.
   - A **simulace pushnutí** do `dorny/paths-filter`: pushnutí obsahující pouze README vybere pouze `00-docsify-site`, pushnutí obsahující pouze data kvízu vybere pouze `quiz-app`.
3. **Skutečný běh GitHubu.** Větev byla pushnuta do forku `leestott/Web-Dev-For-Beginners`, a koncept PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) spustil `pull_request`. [běh Lesson CI 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (pokus 2, revize `f0608119`) prošlo všech 16 úloh přibližně za 2 minuty: Pick lessons, 14 lekcí a souhrn CI. Větev nešlo pushnout do `microsoft/Web-Dev-For-Beginners` (HTTP 403: token nemá pro organizaci oprávnění SAML).
4. **Závěrečný běh GitHubu po druhém kole.** [běh Lesson CI 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, revize `04f9b8c6`) prošlo všech 16 úloh, včetně živého testu Carbon Intensity vůči skutečnému API. Předchozí běh, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) v `31a8fc33`, selhal pouze tento živý test, protože API odmítá `SW1`; `04f9b8c6` opravilo to.
5. **Po bezpečnostním kole.** [běh Lesson CI 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, revize `9bb3257d`) prošlo všech 16 úloh, včetně živého testu. PR z forku [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) také úspěšně spustilo oba pracovní postupy pro žádosti o začlenění v bězích `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) a [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Dokumentační následné úpravy po #1988 (2026-12-09)

Upstream sloučil [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) v `b48f085c`. Následná kontrola zahrnuje všech 98 anglických souborů Markdown, včetně protokolu změn, průvodce pro agenty, šablon GitHubu a testovací příručky. Generované překlady jsou vyloučeny. Všech 98 souborů prošlo pravidly lint kurzu a místní kontrolou souborů, obrázků a fragmentů nadpisů. Všech 24 základních lekcí se vykreslilo v Chromiu a obsahovalo odkazy na odpovídajících 48 kvízů. Dva dokumentované soubory Pythonu z lekce chatu jsme spustili společně s falešným poskytovatelem, včetně dvou po sobě jdoucích zpráv a chyby při prázdné zprávě.

Kontroly odhalily problémy, které samotné ověření existence souborů odhalit nemůže: deset odkazů na kvízy vedlo na rejstřík namísto kvízu, bloky kódu hry pohltily následující pokyny a příklady chatu volaly funkce Flask v aplikaci FastAPI. Opravené příklady hry se také spustily společně a loď se pohybovala podle popsaných událostí. [Lesson CI ve forku](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) prošlo všech 16 úloh v `0b932011`.

Úspěšná místní kontrola **nedokazuje** dostupnost externí služby ani to, že každý ukázkový fragment kódu tvoří samostatný program. Úplná [zpráva runneru o odkazech](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) zkontrolovala soubory Markdown a HTML: 1 047 výskytů odkazů, 24 chyb a jedno vypršení časového limitu. Většina chyb byla HTTP 403 nebo 429; jedna byla místní vývojová adresa URL. Dva cíle odznaků po odhlášení vrátily 404 (viz #1968 níže), a zkrácený odkaz IoT v generovaném seznamu kurzů vrátil 400. Blokované požadavky nepovažujte za ověřené odkazy. Ve forku jsou issues vypnuté, takže zpráva je v souhrnu běhu, nikoli v issue forku.

**Třídění upstreamových požadavků k `b48f085c`:** 43 dříve identifikovaných issues bylo zavřeno; při tomto snímku jich zůstalo otevřených 16. Nezavírejte požadavek jen proto, že byly upraveny jeho soubory. Například přesunutí dat kvízu nedodalo požadované jazyky v #1681. Volitelný kontrolní seznam pro samostudium v #1840 byl následně sloučen v [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) v `1a2f0e4d`. Toto sloučení nezahrnovalo níže uvedené nápravy.

| Posouzené otevřené PR | Doporučený postup | Důkazy v upstreamu `main` |
| --- | --- | --- |
| #1971 | Zavřít jako nahrazené | Lekce o bance již odkazuje na `codepen.io`. |
| #1969, #1936, #1961, #1798 | Zavřít jako nahrazené | Anglické lekce již odkazují na funkční příručku Narratoru a příručku KF6 Konsole. |
| #1962, #1802, #1775 | Zavřít jako nahrazené | Lekce chatu již nepoužívá prostředí Models; Docsify má úvodní doctype a skript HTTPS; dotčené pracovní postupy byly odstraněny nebo v nich již nejsou kroky bez připnuté verze. |
| #1968 | Kandidát na sloučení po povinných kontrolách a posouzení upstreamem | Celý diff mění cíle dvou odznaků. Obě staré adresy URL vrátily při odhlášení 404; navržená domovská stránka repozitáře je dostupná. Změnu lze čistě aplikovat. |
| #1799, #1931 | Nezavírat jako duplicitní | První také odstraňuje zastaralé chybové stylování; druhý mění kromě anglických také přeložené odkazy. Tyto změny nejsou všechny součástí `main`. |

Jde o záznam třídění, nikoli tvrzení, že byly změněny stavy PR: upstreamové přihlašovací údaje nemohly zavřít ani ověřenou duplicitu CodePen (HTTP 403). Před provedením změn zkontrolujte aktuální stav, zejména u PR Dependabotu, která se zavírají automaticky.

## Návrh pracovních postupů

**Volba: jeden pracovní postup s maticí `dorny/paths-filter` a opakovaně použitelný pracovní postup, nikoli samostatný volající soubor pro každou lekci.**

- [`tests/lessons.json`](../../tests/lessons.json) je jediným seznamem lekcí. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) převádí jej na filtry paths-filter a matici úloh, takže přidání lekce znamená jednu položku JSON a specifikační soubor. Čtrnáct téměř totožných volajících souborů by se postupně rozcházelo.
- Každá žádost o začlenění hlásí jeden **souhrn CI**. Správci jej mohou nastavit jako povinný namísto 14 názvů úloh. U nezměněných lekcí se běhy nespouštějí.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) přebírá požadované vstupy `lesson-path`, `type`, `node-version` a `python-version`, a také `lesson`, `spec`, `pytest`, `packages`, `markdown` a `live`. Jeho kroky probíhají v tomto pořadí:
  1. Zkontrolovat lint souborů Markdown.
  2. Zkontrolovat odkazy mezi soubory (offline).
  3. Instalovat pomocí `npm ci` (nebo pip).
  4. Zkontrolujte kód.
  5. Sestavení.
  6. Jednotkové testy.
  7. Playwright.
  8. Testy živých služeb (pouze plánování a spuštění): testy LLM a `@live` testy v prohlížeči.
  9. Při selhání nahrajte trasování.
  10. Zaznamenejte výsledek.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **Spouštěče:** všechny PR; změny s filtrem cest do `main`; pondělí ve 03:17 UTC; a ruční spuštění s nepovinným `lessons` seznamem. V rámci workflow `some-with-excludes` vybírá dotčené lekce a ignoruje generované překlady. PR obsahující pouze překlady nebo nesouvisející PR získá souhrn, nikoli kontrolu, která zůstane trvale čekající.
  - **Úlohy:** `changes` vybírá `lesson` matici; `native` testuje backendy na Windows a macOS při úplných plánovaných/a ručních spuštěních; `devcontainer` při úplných spuštěních a změnách kontejneru spouští skutečný obraz kurzu. `ci-summary` hlásí výsledky a selže, pokud kontrola prostředí selže nebo chybí/neúspěšná lekce.
  - Každá akce je připnutá na úplné SHA commitu s komentářem verze.
  - Oprávnění: `contents: read` na začátku. Úloha `changes` také získá `pull-requests: read`, které paths-filter potřebuje k výpisu souborů v PR.
  - `concurrency` ruší zastaralá spuštění PR.
  - Mezipaměti npm a pip jsou založené na souborech zámků a souborech requirements.
  - Checkouty používají `persist-credentials: false` a přeskakují složky s překlady.
- **Testy živých služeb** se spouštějí pouze na `schedule` a `workflow_dispatch`, s `LIVE_NETWORK=1`. Testy LLM čtou `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` a `vars.LLM_MODEL`, a pokud některý chybí, přeskočí se s uvedením důvodu. Test `@live` v prohlížeči volá skutečné rozhraní Carbon Intensity API, které nevyžaduje klíč. Pull requesty nikdy nepotřebují tajné údaje a nikdy nevolají skutečné služby.
- Úloha docsify sestaví PDF lekcí (`npm run convert`) a uloží artefakt `english-course-pdf` na 30 dní. Soubor [PDF v repozitáři](../../pdf/readme.pdf) nevyžaduje přihlášení a jeho platnost nevyprší.

Jak spouštět testy místně a přidat lekci: [`tests/README.md`](tests/README.md) a nová část „CI a testování“ v souboru [CONTRIBUTING.md](CONTRIBUTING.md).

## Matice pokrytí workflow

### Předtím

Jediné workflow, které se týkalo obsahu lekcí, bylo `links.yml`. Spouští se jednou týdně, nikoli při pull requestech, a kontrolovalo také všechny překlady, takže spuštění trvalo asi 1 h 27 min. Žádné workflow neinstalovalo, nesestavovalo, nekontrolovalo ani netestovalo žádnou lekci.

| Lekce / jednotkové testy | Sestavení | Test | Lint | Kontrola odkazů | Spuštění při PR | Soubor workflow | Stav posledního spuštění |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (kořen) | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | ✅ úspěšné, 2026-12-06 ([spuštění 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | týdně | ❌ | links.yml | stejné |
| 2-js-basics | n/a | n/a | ❌ | týdně | ❌ | links.yml | stejné |
| 3-terrarium | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 4-typing-game | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 5-browser-extension | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 6-space-game | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 8-code-editor | n/a | n/a | ❌ | týdně | ❌ | links.yml | stejné |
| 9-chat-project | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| 10-ai-framework-project | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |
| Git-Basics | n/a | n/a | ❌ | týdně | ❌ | links.yml | stejné |
| quiz-app | ❌ | ❌ | ❌ | týdně | ❌ | links.yml; workflow SWA se nikdy nespustilo | 0 spuštění |
| memory-game | ❌ | ❌ | ❌ | týdně | ❌ | links.yml | stejné |

### Poté

Všechny řádky používají `lesson-ci.yml` → `_lesson-ci.yml`. Původní důkazy z GitHub/act pocházejí z [prvního úplného spuštění po migraci poskytovatele](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). [Spuštění nápravných opatření](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) testuje aktualizovaný kód. Týdenní kontrola externích odkazů je oddělená od těchto úloh lekcí.

| Lekce / jednotkové testy | Typ | Sestavení | Test | Lint | Kontrola odkazů | Spuštění při PR | Poslední spuštění |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (kořen) + `npm run convert` (PDF) | 3 testy Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | obsah | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | obsah | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | statické | n/a (bez sestavení) | 1 test Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | statické | n/a (bez sestavení) | 2 testy Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | rozšíření | `npm ci` + sestavení webpackem (začátek a řešení) | 3 testy Playwright (rozbalené MV3), +1 živý | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | statické | n/a (bez sestavení) | 12 testů Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 testy Playwright | ESLint, Prettier + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | obsah | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | instalace pip | 8 testů pytest + 2 testy Playwright (+1 živý) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | instalace pip | 3 testy pytest (+3 živé) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| git-basics | obsah | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 testů Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub; act původně testovalo 7 |
| memory-game | next | `npm ci` + `next build` | 4 testy Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |

Podlekce 1–4 projektu 7-bank-project a lekce 1–3 projektu 5-browser-extension obsahují pouze obsah. Pokrývají je kontroly markdownu a odkazů daných lekcí; spustitelný kód se nachází v `api/`, `solution/` a `start/`.

## Přehled workflow

| Workflow | Účel | Změny akcí | Oprávnění | Stav |
|---|---|---|---|---|
| `_lesson-ci.yml` | Opakovaně použitelná úloha instalace, kontroly, sestavení a testování jedné lekce | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (všechny připnuté na SHA, běhové prostředí node24) | `contents: read` | **Přidáno** |
| `lesson-ci.yml` | Vybírá změněné lekce, spouští matici, přidává nativní kontroly/backendů a kontejnerů a hlásí souhrn u každého PR | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2; nativní úlohy znovu používají připnuté setup-node/setup-python | `contents: read`; `pull-requests: read` v `changes` pouze | **Přidáno** |
| `links.yml` | Týdenní kontrola externích odkazů; vytvoří problém pouze tam, kde jsou problémy povolené | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 beze změny. Řídký checkout pouze anglické verze, `--root-dir`, časový limit 30 minut. Nevyřešené odkazy způsobí selhání spuštění i ve forkech. | bylo pouze na úrovni úlohy `issues: write` pouze → nejvyšší úroveň `contents: read`, úloha `contents: read` + `issues: write` | **Opraveno hlášení**; externí nálezy zůstávají |
| `lock.yml` | Uzamkne uzavřené problémy | `OSDKDev/lock-issues` v1.1 (běhové prostředí node12, bez údržby) → `gh issue lock` pomocí předinstalovaného GitHub CLI | nebylo žádné (výchozí nastavení repozitáře) → nejvyšší úroveň `{}`, úloha `issues: write` | **Opraveno** |
| `stale.yml` | Označí zastaralé problémy a PR | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | pouze na úrovni úlohy → nejvyšší úroveň `{}`, úloha `issues`/`pull-requests: write` | **Opraveno** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Nasadí quiz-app do Azure SWA | — | nemělo žádné | **Odebráno.** Jediným spouštěčem bylo `workflow_dispatch`, ale úloha měla `if` vyžadovalo `push` nebo událost `pull_request` , takže se nikdy nemohla spustit (nikdy žádná spuštění). Používalo také checkout v3. CI lekcí nyní sestavuje a testuje quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | gh-aw agentické denní hlášení o stavu; denní plán a ruční spuštění, bez filtrů cest; aktivační, agentní, detekční safe_outputs a závěrečné úlohy | Odebráno generované workflow i jeho zdroj, včetně zastaralé akce download-artifact pro Node 20 | bylo na nejvyšší úrovni `{}`, oprávnění agenta ke čtení, bezpečné výstupy `issues: write`a závěrečná část `discussions`/`issues`/`pull-requests: write` → odebráno | **Odebráno.** [Spuštění 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) selhalo 2026-12-08: „Akce ‚Execute GitHub Copilot CLI‘ vypršela po 20 minutách“, následoval chybějící `agent-output` artefakt. Toto nepovinné workflow pro hlášení neposkytovalo žádné pokrytí sestavení ani testování lekcí. |
| `curriculum-build-validation.yml` | Přidáno upstream v [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) v době, kdy byla tato větev otevřená. U PR, která se týkají quiz-app, memory-game nebo rozšíření, znovu sestaví produkční balíček každého z nich a zkontroluje výstup pomocí `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 a Node 22.23.5 → 26, aby odpovídaly ostatním workflow a `engines` polím | `contents: read` (beze změny) | **Opraveno.** Všech 10 upstream spuštění 2026-12-09 selhalo, včetně vlastního spuštění #1982: startovací rozšíření obsahuje v `src/index.js` pouze komentáře pro studenty, takže webpack vytvoří prázdný `dist/main.js` a kontrola neprázdného souboru selhala. Řádek startovacího rozšíření nyní nastavuje `allow-empty`, což stále vyžaduje nové vygenerování souboru při sestavení. Překrývá se s CI lekcí, které tyto jednotky také sestavuje a testuje v prohlížeči. |
| `.github/dependabot.yml` | Týdenní aktualizace | **Přidáno:** github-actions; npm pro `/`rozšíření `start` a `solution`, bank `api`, `memory-game`, `quiz-app` a `tests` (minor a patch seskupeny; aliasy CDN a hlavní verze docsify ignorovány); pip pro `tests/python`; devcontainers. 7denní prodleva. | n/a | **Přidáno** |

Všechny workflow procházejí kontrolou actionlint 1.7.12 se shellcheck.

### Proč byla odstraněna automatizace denního stavu

Výše odkazované spuštění upstreamu bylo znovu zkontrolováno 2026-12-09. Selhalo po 21 minutách a 58 sekundách kvůli 20minutovému časovému limitu Copilot CLI a následné chybě kvůli chybějícímu artefaktu. Nahlásilo také neplatné vstupy checkout `depth` a zastaralou akci Node 20. Jejím účelem bylo vytvořit issue se stavem napsaným AI, nikoli ověřovat obsah učebních materiálů.

Obě `.github/workflows/daily-repo-status.lock.yml` a `.github/workflows/daily-repo-status.md` jsou odstraněny. Ponechání zdrojového Markdownu by později umožnilo `gh aw compile` znovu vygenerovat nefunkční plán. Odstraněním se zabrání opakovaným selháním, aniž bychom odhadovali delší časový limit, vyžadovali `COPILOT_GITHUB_TOKEN`, nebo nahrazovali funkci reportování neověřenou implementací. CI lekcí a workflow pro odkazy, zastaralé položky a uzamykání issues zůstávají.

Po odstranění všech pět zbývajících definic workflow prošlo kontrolou actionlint se shellcheck, report prošel markdownlint a vyhledávání v `.github/workflows` nenašlo žádné zbývající odkazy na odstraněnou automatizaci. Při této opravě se nezměnil žádný kód pro studenty ani překladové soubory.

Jde o odstranění, nikoli o úspěšnou opravu starého workflow. Historická neúspěšná spuštění zůstávají viditelná a denní plán upstreamu pokračuje, dokud nebude odstranění sloučeno do `main`. Do výchozí větve nebyly odeslány žádné změny ani nebylo změněno nastavení workflow repozitáře. Opětovné zavedení volitelných stavových reportů AI by mělo být samostatnou, ověřenou údržbovou změnou.

## Tabulka verzí

Hodnoty „Latest“ byly zjištěny 2026-12-09:

| Zdroj | Jak byla hodnota zjištěna |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (nejnovější položka s `lts` ; nejnovější položka, která není předběžnou verzí, má stejnou verzi) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | značka vydání každé akce na GitHubu byla rozřešena na její commit SHA |
| **devcontainer** | manifestu obrazů devcontainers/a `ghcr.io/devcontainers/features` značky |

### Prostředí a běhová prostředí

| Komponenta | Předtím | Nyní | Nejnovější dostupná | Zdroj |
|---|---|---|---|---|
| Node.js (CI `node-version`) | žádné CI lekcí | `26` | 26.15.0 „Lithium“, aktivní LTS, vydáno 2026-12-07 | nodejs.org |
| Node `engines` (spuštění rozšíření/řešení) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (API bank) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, testy) | žádné | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | žádné CI lekcí | `3.15` (Linux); `3.12` (matice nativních backendů) | 3.15.3 | manifest verzí Pythonu |
| Python (README lekcí) | neuvedeno | 3.12 nebo novější; zahrnuje virtuální prostředí specifická pro shell | 3.15.3 | manifest verzí Pythonu |
| Obraz devcontaineru | `universal:2` | `universal:6` | 6.1.16 | devcontainers/manifest obrazů |
| Funkce Node pro devcontainer | žádná | `node:2` s `version: 26` (ověřenými verzemi Node 26.15.0 a npm 11.21.3) | funkce 2.1.2 | značky ghcr.io; `@devcontainers/cli` sestavení 0.92.0 na `base:noble` |
| Rozšíření devcontaineru | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot byl začátkem roku 2026 sloučen do Copilot Chat; Azure Account byl v lednu 2025 označen za zastaralý | blog VS Code 2025-11-04; README vscode-azure-account |
| Manifest rozšíření prohlížeče | MV3 | MV3 (není třeba měnit) | MV3 je aktuální verze manifestu Chrome | dokumentace rozšíření Chrome (developer.chrome.com je ze sandboxu blokován, proto nebyl k tomuto datu znovu kontrolován) |

Při první místní kontrole byl použit `base:noble` kvůli nedostatku místa na disku v hostitelském systému. Následně úloha [dev-containeru hostovaná](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) sestavila a spustila skutečnou konfiguraci `universal:6` a ověřila Node 26 a `gh` uvnitř ní.

### Balíčky npm

| Komponenta | Předtím | Nyní | Nejnovější dostupná | Zdroj |
|---|---|---|---|---|
| express (API bank) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (API bank, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Blokováno: peer závislost eslint-plugin-react `eslint` je `^3 … ^9.7` | npm |
| prettier (API bank) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (rozšíření) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (rozšíření) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (rozšíření) | ^1.15.0 | odstraněno (první kolo: ^1.22.0). Rozšíření nyní používá vestavěné `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, kořenový web) | bez verze `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`. V docsify 5.x `lib/` obsahuje starší sestavení 4.13.1, takže web spouštěl kód docsify 4 | `docsify@5.1.0/dist/docsify.min.js`, uzamčeno pomocí SRI (v prvním kole uzamčeno na 4.13.1) | 5.1.0 | npm `docsify` dist-tags a archiv tar verze 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (plovoucí) | uzamčeno na 0.9.0 pomocí SRI | 0.9.0 | npm |
| docsify-to-pdf (závislost rootu pro vývoj) | 0.0.5 | odstraněno: nahrazeno `scripts/build-pdf.mjs` | 0.0.5, naposledy publikováno 2020-04-03 (neudržované) | npm |
| marked (root, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (root, PDF) | — | 1.65.2 (přesně, stejně jako `tests/`, takže oba používají revizi Chromium 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 a tři verze 6.x | 7.3.1 z jsDelivr, odpovídá zrcadlu npm a SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [vydání](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Statický server banky | lite-server 2.6.1 | http-server s náhradním řešením SPA | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Balíčky Pythonu, model AI a akce

| Komponenta | Předtím | Nyní | Nejnovější dostupná | Zdroj |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | v README bez připnutých verzí | README beze změny; CI připíná verzi 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | stejné | PyPI |
| langchain / langchain-openai / requests | bez připnuté verze | CI připíná verzi 1.5.3 / 1.8.8 / 2.34.2 | stejné | PyPI |
| Koncový bod AI a model (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. README uvádějí Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) a Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models byl zcela ukončen 2026-07-30 | záznamy změn GitHubu, 2026-07-01; koncový bod Foundry `/openai/v1` a `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, a `gemma4:e4b` v jeho `integration/reg_release_test.go` (vše bylo zkontrolováno 2026-12-09) |
| API pro uhlíková data (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS již nerozpoznává název) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: zdarma, bez klíče, CORS (`access-control-allow-origin: *`), CC BY 4.0. Příkladová oblast `SW1A` | Electricity Maps, nástupce CO2 Signal, vyžaduje placený tarif nebo 14denní zkušební období | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), zkontrolováno 2026-12-09; živé odpovědi z běhu na GitHubu 2026-12-09 |
| Nástroje pro testování (nové) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | stejné | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | vydání na GitHubu |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | vydání na GitHubu |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | vydání na GitHubu |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | Vydání na GitHubu |
| OSDKDev/lock-issues | v1.1 (node12) | odebrána (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | stejné | Vydání na GitHubu |

## Výsledky jednotlivých vzorků

„Před“ je výsledek na `main` v `93b9967a`. Instalace a sestavení proběhly v čisté složce. Kontroly v prohlížeči jsou specifikace Playwright v [`tests/specs/`](../../tests/specs).

| Cesta | Instalace | Sestavení | Spuštění | Kontrola v prohlížeči | Před → po a co nefungovalo |
|---|---|---|---|---|---|
| `index.html` + `docs/` (web Docsify) | kořenovém adresáři `npm ci`: ❌ EINTEGRITY → ✅ | PDF s lekcemi: `npm run convert` ✅ (24 lekcí, 449 stran) | ✅ | 3/3 ✅ | ❌ → ✅. Písmo Google Fonts `<link>` předtím `<!DOCTYPE>` přepnul stránku do režimu quirks. Značka HTML uvnitř konfigurace `<script>` bránila `window.$docsify` (názvu, navigační liště a aliasům) ve spuštění. Všech 18 odkazů na navigační liště v jiných jazycích vedlo na stránku 404. Verze docsify nebyla připnutá (nyní 5.1.0 `dist/` s SRI). Nástroj pro PDF byl nahrazen (audit npm v kořenovém adresáři: 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (rostliny se načtou a lze je přetáhnout do sklenice) | ✅ → ✅. Do Font Awesome bylo přidáno SRI. README: alternativa pro Windows k `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (dvakrát zahrát, zobrazí se zpráva o nesprávném písmenu) | ❌ → ✅. Duplicitní `<body>`/`<h1>` a `...existing code...` zástupné symboly; po první hře zůstal vstup zakázaný. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (načte rozbalenou verzi, vyskakovací okno se vykreslí) | ✅ → ✅. Audit npm 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (vyskakovací okno se vykreslí a zobrazí uhlíková data z napodobeného API; při odmítnutí PSČ API zobrazí srozumitelnou zprávu) + 1 `@live` test proti skutečnému API | ❌ → ✅. `calculateColor is not defined` v balíčku se strict mode, takže odeslání nic nedělalo. Audit npm 8 → 0. API CO2 Signal, které používal, už neexistuje: nyní používá bezplatné API Carbon Intensity, `fetch` namísto axios a `host_permissions` pouze pro tohoto hostitele namísto `<all_urls>`. Dokumentace API uvádí `SW1` jako příklad, ale živé API jej odmítá (400 „Nebylo nalezeno žádné odpovídající PSČ.“); v lekcích se používá `SW1A`, které funguje. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (hrdina i nepřátelé se vykreslí) | ❌ → ✅. `<script src="app.js">` chyběl, a proto plátno zůstalo prázdné. Hvězda používala písmo, které se nikdy nevykreslilo. |
| `6-space-game/{3,4,5,6}-*/solution` a všechny `your-work` začátečníky | n/a | n/a | ✅ | 10/10 ✅ (vykreslí se, šipkami se hrdina pohybuje, hra končí a lze ji restartovat) | ✅ → ✅. |
| `6-space-game/solution` (vylepšená) | n/a | n/a | ✅ | 1/1 ✅ (spustí se, reaguje na klávesy a pozastaví se) | ❌ → ✅. Nesprávný hash SRI zablokoval Font Awesome; manifest a 3 soubory mp3 vracely 404; `<style>` byl mimo `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (neplatný soubor lock) → ✅ | n/a | ✅ | `npm test`, registrace API/přihlášení/transakce a CORS ✅ | Express 5, ESLint 10, audit 5 → 0. `npm run lint` nyní vynucuje úspěšnou kontrolu Prettier. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | Registrace, přihlášení, obnovení `/dashboard`, ověření názvu účtu, přidání transakce a zpracování neznámého uživatele ✅ | Používá výukové API, nikoli databázi účtů v místním úložišti. Odstraněny duplicitní obslužné funkce formuláře, nefunkční přepínač motivu a ikona Amount závislá na měně. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ ukončení 3 → ✅ | 8 testů pytest ✅ (LLM napodobuje místní falešný server) | ❌ → ✅. `uvicorn.run(app, reload=True)` končí; `.env` se nikdy nenačetl. Ve druhém kole byl zastaralý endpoint GitHub Models nahrazen `LLM_*` nastaveními a volitelné parametry vzorkování se odesílají pouze tehdy, jsou-li nastaveny (modely pro uvažování je odmítají). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (odeslání zprávy, zobrazení odpovědi; Enter; prázdný vstup je odmítnut) | ❌ → ✅. `BASE_URL` byla URL Codespace jednoho z přispěvatelů s koncovým lomítkem. Chybějící manifest vracel 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ proti falešnému serveru | 3 testy pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. Natvrdo zadaný endpoint GitHub Models je zastaralý, takže studentům nefungoval. Skripty nyní načítají `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, vstupní balíček o velikosti 95,29 kB namísto 777,21 kB | ✅ | 8/8 ✅: integrita dat, dokončení, přímý odkaz, regionální shody, anglická záložní varianta, právě jeden jazykový blok perštiny a obsah RTL | Všechny soubory 16 jazykových verzí jsou dostupné v řídkém checkoutu. Prohlížeč stahuje pouze vybranou verzi. Žádné upozornění na příliš velký blok ani výpis ladicích informací. Audit 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, bez stahování písem a upozornění na odvozený kořen | ✅ | 4/4 ✅ (počáteční hrací plocha, výhra, opětovné kliknutí na shodnou dvojici, lichý počet polí) | `next dev` zobrazila hru bez vytvoření `AGENTS.md`. Zachovává ESLint 9 v rámci podporovaných rozsahů peer závislostí pluginů. Audit 18 → 0. |

Lekce obsahující pouze text procházejí kontrolou markdown lint i offline kontrolou odkazů:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- podlekce o bankách
- lekce rozšíření 1–3

Opraveny dvě chyby v markdownu:
- Ve dvou tabulkách lekcí o bankách na GitHubu chyběl celý druhý sloupec (MD056).
- U šesti snímků obrazovky z Git Basics chyběl alternativní text (MD045).

### Příkazy v souborech README pro Windows, macOS a Linux

| Příkaz v README | Problém | Stav |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | Nefunguje v PowerShellu ani v příkazovém řádku | **Opraveno** (Přidána alternativa pro Windows) |
| `9-chat-project`: aktivace venv | Zobrazoval pouze `source ./venv/bin/activate` | **Opraveno**: Bash `source`, PowerShell `Activate.ps1`, příkazový řádek `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Pouze Bash | **Opraveno**: PowerShell (`$env:LLM_…`) zobrazen vedle každého z nich a možnost použít soubor `.env` jako volbu |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | Na mnoha systémech macOS a Linux je příkaz `python3` | **Opraveno**: `python3 -m venv` nebo Windows `py -3 -m venv`; `python -m pip` po aktivaci |

Matice PR se spouští v Linuxu. Úplná týdenní/ruční spuštění navíc nainstalují a spustí testy API banky a napodobené lekce 9–10 v nativním prostředí Windows a macOS. Tím se testují backendy, nikoli každý ukázkový příkaz shellu nebo prohlížeč v těchto operačních systémech.

## Zabezpečení

### audit npm (celkem, nízká závažnost / střední / vysoká / kritická)

Po aktualizaci ikon 2026-12-09 znovu zkontrolováno všech sedm souborů npm lock: **0 nálezů** v každém z nich: kořenový projekt, výchozí rozšíření, řešení rozšíření, API banky, kvíz, paměťová hra a testy. Jde o audit registru, nikoli o přístup k soukromým upozorněním Microsoft Dependabot.

| Balíček | Před | Po | Poznámky |
|---|---|---|---|
| kořenový projekt (Nástroje PDF) | 17 (1 / 5 / 11 / 0) | **0** | Všechny nálezy pocházely z docsify-to-pdf 0.0.5 (Puppeteer 1.x) a jeho závislostí docsify-cli 4.4.4 a docsify 4 a `npm audit fix` situaci ještě zhoršoval. docsify-to-pdf byl nahrazen `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | včetně kritického nálezu v next |
| `tests` (nový) | — | **0** | Audit ve druhém kole našel 6 (4 / 1 / 1 / 0): `cdn-docsify-4.13.1` alias přivedl marked 1.2.9 (tři upozornění na ReDoS, např. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), a markdownlint-cli2 přivedl katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), opraveno ve verzi 0.18.2). Web a alias přešly na docsify 5.1.0 (marked 18)a položka npm `overrides` připíná katex 0.19.1, dokud jej micromark-extension-math nepovolí. |

### Oprávnění workflow

| Workflow | Před | Po |
|---|---|---|
| links.yml | úloha `issues: write` | nejvyšší úroveň `contents: read`; úloha `contents: read`, `issues: write` |
| lock.yml | **bez omezení** (výchozí token repozitáře) | nejvyšší úroveň `{}`; úloha `issues: write` |
| stale.yml | úloha `issues`, `pull-requests: write` | nejvyšší úroveň `{}`; úloha beze změny |
| Nasazení SWA | **bez omezení** | odebráno |
| daily-repo-status | nejvyšší úroveň `{}`; oprávnění agenta pouze ke čtení; bezpečné výstupy `issues: write`; závěr `discussions`/`issues`/`pull-requests: write` | vygenerované workflow a zdrojový kód byly odstraněny, včetně závislosti na tajném klíči Copilotu a oprávnění k zápisu |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` pro paths-filter) |

Další zpřísnění zabezpečení:
- Žádné workflow nepotřebuje při žádosti o začlenění žádný tajný klíč.
- Všechna checkout v upravených workflow používají `persist-credentials: false`.
- Každá reference na akci je plný SHA.
- Rozšíření prohlížeče přešlo `host_permissions` z `<all_urls>` na `https://api.carbonintensity.org.uk/*` pouze.

### Integrita dílčích zdrojů

Každá připnutá CDN `<link>`/`<script>` v anglickém HTML nyní obsahuje `integrity` a `crossorigin`.

Web docsify se načítá `docsify@5.1.0/dist/docsify.min.js`balíček `lib/docsify.min.js` uvádí verzi 4.13.1: jde o starší sestavení v4, které stále obsahuje starý marked, takže připnutí verze 5.1.0 pomocí `lib/` cesty by splnilo `npm audit` aniž by odstranilo zranitelný kód. Snímky domovské stránky a lekce s verzemi 4.13.1 a 5.1.0 se shodují, s výjimkou toho, že docsify 5 už neschovává první řádek obsahu pod navigační lištou. CSS Google Fonts záměrně nemá SRI: v různých prohlížečích se liší, takže mu nemůže odpovídat žádný pevný hash. Zastaralé knihovny se z CDN nenačítají.

## Nalezené nefunkční odkazy

Pouze anglické soubory. Místní odkazy (mezi soubory): **nefunkčních**, ověřeno pomocí lychee 0.24.2 `--offline` v `--include-fragments` dokumentaci.

| Odkaz | Umístění | Stav |
|---|---|---|
| `/translations/<lang>/README` (18 položek navigační nabídky) | `docs/_navbar.md` | **Opraveno**: každá neanglická položka otevřela stránku 404 docsify |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` řádky 27 a 133 | 404 (GitHub Models byl ukončen). **Opraveno**: nahrazeno Microsoft Foundry a nastavením Ollama |
| `https://models.github.ai/inference` | README lekce 9-chat (×6), `llm.py`; README lekce 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | Služba byla ukončena 30. 7. 2026; DNS nepřekládá její doménu. **Opraveno**: nahrazeno službou `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` řádky 412 a 420; `solution/src/index.js` řádek 37 | DNS nepřekládá její doménu. Její nástupce, Electricity Maps, vyžaduje placený tarif nebo 14denní zkušební verzi. **Opraveno**: nahrazeno bezplatným rozhraním Carbon Intensity API |
| `channel9.msdn.com` série o JavaScriptu a Node.js | přehled kurzu | **Nahrazeno** odpovídajícími pořady na Microsoft Learn. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` řádek 56 (odznak Open in VS Code, problém #1587) | Ze spouštěče GitHubu není dostupný žádný záznam DNS. **Opraveno**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | lekce 1-1, řádek 668 | 404. **Opraveno**: `docs.kde.org/stable_kf6/…` (200; `stable5` také vrací 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | lekce 1-3, řádek 78 | 404 kvůli `/` před `?`. **Opraveno**: odstraněnému lomítku (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` řádek 956 | 404. **Opraveno**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` řádek 654 | 404 po změně značky společnosti Nomensa. **Opraveno**: průvodcem sémantickou strukturou od WebAIM (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | zadání lekce 5-2 | Numbers API vrací 404 na každé cestě; certifikát služby Quotable vypršel. **Opraveno**: Useless Facts API a DummyJSON Quotes, obě zdarma a bez klíče (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | lekce 5 (5 souborů), `tests/` | Časový limit vypršel nebo se spojení resetovalo při třech kontrolách ze spouštěče 9. 12. 2026. **Opraveno**: oficiální sestavení dokumentace na GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | vygenerovaný blok „Other courses“ | **Zmírněno**, opraveno ne na zdrojové stránce: přímý odkaz na [kurz IoT](https://github.com/microsoft/IoT-For-Beginners) nyní předchází bloku. Vlastník zkráceného odkazu musí přesměrování opravit. |
| `…/stargazers/`, `…/watchers/` | odznaky na kořenové stránce | Při odhlášení vrací 404. Oprava patří do [nadřazeného projektu #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968); slučte ji běžným procesem kontroly místo nahrazení práce přispěvatele. |
| `docs.microsoft.com` | anglické osnovy a bezpečnostní pokyny | Přesunuty odkazy na Microsoft Learn, včetně cest pro `/training/` a Chromium DevTools. Historické adresy URL v této zprávě jsou důkazem, nikoli pokyny pro studenty. |

První kontrola ze spouštěče nahlásila 29 chyb z 1 007 výskytů. Následná [po-#kontrole](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) bylo nahlášeno 24 chyb a jeden časový limit. První [kontrola po opravách](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) nahlásila 22 chyb a jeden časový limit z 1 054 výskytů; žádná z přesunutých adres URL Microsoft Learn se mezi chybami neobjevila. Při [další kontrole](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) po přímém odkazování na stažení Node.js, nástroj IBM Checker a příručky MDN klesl počet chyb na 16 a nenastaly žádné časové limity. Odhalila také chybu 404 na náhradní stránce s historií CERNu, kterou pak nahradil článek MDN o počátcích webu.

Ve forkech, kde jsou issues vypnuté, pracovní postup přeskočí jejich vytváření, zveřejní svá zjištění v souhrnu a při nevyřešených odkazech skončí neúspěšně. Pro kódy 403 ani 429 nebyl přidán žádný seznam povolených výjimek. Zbývající citace třetích stran, interaktivní ukázky a tlačítka nasazení na Azure zůstávají: automatické odmítnutí není důkazem, že nefungují studentům, ani že fungují.

## Stav 16 zjištění při ověřování

**11 opraveno, 4 zmírněna, 1 vyžaduje správce repozitáře.** „Opraveno“ znamená, že nahlášená chyba byla opravena v této větvi. „Zmírněno“ znamená, že studenti mají ověřený způsob, jak pokračovat, ale omezení podkladové služby nebo závislosti přetrvává. Tato čísla se vztahují k původním 16 zjištěním, nikoli k počtu issues na GitHubu ani k počtu externích odkazů.

| # | Zjištění | Stav | Změna a důkazy |
|---|---|---|---|
| 1 | Cena poskytovatele modelu a hardware | Zmírněno | Cvičení [s místní ozvěnou](10-ai-framework-project/solution/README.md#practice-without-a-model) nevyžaduje účet ani stažení modelu. Procvičuje zprávy, nikoli skutečné generování jazyka. Oba projekty stále podporují Foundry a Ollama; sada simulovaných testů pokrývá volání nástrojů, aniž by někomu účtovala poplatky. |
| 2 | Údaje o uhlíkové intenzitě se týkají pouze Velké Británie | Zmírněno | Přehled [rozšíření](5-browser-extension/README.md) nyní rozlišuje předpovídané emise od spotřeby domácností. Studenti odkudkoli mohou porovnat `SW1A` a `RG41` bez zadání adresy nebo placení za klíč. Netvrdíme, že jsou dostupné údaje z celého světa. |
| 3 | Chybějící nebo neodpovídající pokyny k projektům | Opraveno | Řešení AI nyní spouští skutečné skripty; průvodce pamětí vysvětluje desku; průvodce psaním na klávesnici používá řešení `index.js` a `index.css`. Průvodce vesmírnou hrou byl opraven v #1989. |
| 4 | Vydaný PDF soubor datovaný rokem 2021 | Opraveno | Nahrazen potvrzený [soubor PDF](../../pdf/readme.pdf): 24 základních lekcí, 449 stran. Chromium ověřilo všech 44 místních ilustrací; 13 vzdálených náhledů bylo nahrazeno popisnými odkazy na videa, na které lze kliknout. CI sestavuje nový artefakt ke stažení a při chybějících obrázcích selže. |
| 5 | Nastavení Pythonu a rozdíly mezi operačními systémy | Opraveno | Byla přidána minimální požadovaná verze Pythonu 3.12, spouštěče pro jednotlivé platformy a aktivace. Nativní CI instaluje a testuje rozhraní bankovní služby a dva projekty v Pythonu bez skutečného klíče. |
| 6 | Neaktivní ovládací prvky bankovní aplikace a zavádějící měna | Opraveno | Neaktivní přepínač byl odstraněn; barvy nadále respektují předvolby systému. Na panelu se zobrazuje skutečný uživatel účtu a částka je označena bez předpokladu konkrétní měny. Test v prohlížeči se přihlásí a obnoví panel. |
| 7 | Přechod na novou hlavní verzi Font Awesome | Opraveno | Sedm anglických vstupních souborů HTML a úloha se životopisem používají totožné CSS verze 7.3.1 s/SRI. Ve stylopisu s připnutou verzí existuje všech 62 odkazovaných tříd ikon. Test plátna vyžaduje odpovídající plnou variantu písma v7, nikoli pouze náhradní znak. |
| 8 | Chybějící perština, předčasně načítaný balíček kvízu a nefunkční stav | Opraveno | Všech 16 jazykových verzí se načítá podle potřeby. Test perštiny ověřuje skutečnou otázku, směr RTL a jeden požadavek na jazykovou verzi. Velikost vstupního souboru klesla ze 777,21 na 95,29 kB; největší jazykový blok měl 74,06 kB. |
| 9 | Upozornění Next.js na kořenovou složku, vygenerovaný průvodce a závislosti ESLint | Zmírněno | Hra má nyní výslovně nastavenou kořenovou složku, při sestavení se nepoužívá online písmo a při skutečném spuštění se negeneruje `AGENTS.md` v reálném `next dev` spuštění. Ponechte ESLint 9, dokud `eslint-plugin-react`, `eslint-plugin-import` a `eslint-plugin-jsx-a11y` nepotvrdí podporu ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 a staré domény Microsoft Docs | Opraveno | Ve výukových souborech v angličtině byly nahrazeny dva odkazy na Channel 9 a odkazy na staré domény. Viz [nefunkční odkazy a zbývající externí kontroly](#dead-links-found); blokování HTTP se nepočítá jako ověřené úspěšné načtení. |
| 11 | Překladač může znovu vygenerovat řídké vzory bez kotev | Zmírněno | Data kvízu jsou uložena v `locales/`: zachovávají se v generovaných i ukotvených řídkých vzorech. CI vylučuje pouze generované cesty a změny dat kvízu stále zahrnuje. Nebyl upraven žádný generovaný blok ani překlad. |
| 12 | Chyby formátování bankovní aplikace | Opraveno | Byly naformátovány dva chybující soubory API. `npm run lint` nyní v CI kontroluje ESLint i Prettier. |
| 13 | Testovací skript rozšíření vždy selže | Opraveno | Zástupný obsah byl odstraněn z obou balíčků. Přehled odkazuje na skutečné testy rozbaleného vyskakovacího okna v Chromiu a popisuje předpoklady sestavení. |
| 14 | Zastaralý vývojový server bankovní aplikace | Opraveno | Oba průvodci používají `http-server` s náhradní jednostránkovou obsluhou. Test řešení používá stejné možnosti a ověřuje, že `/dashboard` po obnovení stránky zůstává zachováno. |
| 15 | Vypnutá pravidla nadpisů | Opraveno | Byla zapnuta pravidla MD001 a MD023 a opraveno šest nahlášených souborů. Všech 98 sledovaných anglických souborů Markdown splňuje rozšířená pravidla. |
| 16 | Nastavení nadřazeného projektu a ruční kontrola odkazů | **Zásah správce** | Byl spuštěn externí pracovní postup. Všechny PR nyní uvádějí `CI summary`, i když se nezměnila žádná lekce. Správce Microsoftu musí ověřit požadovanou kontrolu a nastavení/bezpečnostních aktualizací Dependabot. Koncové body nastavení ochrany a upozornění vrátily HTTP 403; žádné nastavení nebylo změněno a netvrdíme, že bylo uzavřeno nějaké upozornění. |

### Poznámky pro přispěvatele používající act

act v0.2.99 má s těmito pracovními postupy tři problémy. Na spouštěčích GitHubu se žádný z nich neprojevuje.

- `actions/upload-artifact` v7 selhává při použití se serverem artefaktů act; pole (unknown `mime_type` nemá doplněné nulové znaky `sig`). Oprava spočívá ve dvouřádkové úpravě act, která zatím nebyla přijata do nadřazeného projektu.
- V režimu hostitele (`-P ubuntu-latest=-self-hosted`)se úlohy matice opakovaně použitelných pracovních postupů spouštějí souběžně i s nastavením `--concurrent-jobs 1`, takže `playwright install --with-deps` mohou kolidovat při zamykání apt. Spouštějte vždy jednu lekci na jedno volání act pomocí `--input lessons=<id>`.
- act nespustí úlohu s `if: always()` po neúspěšné `needs` úloze, takže souhrn CI se zobrazí pouze při úspěšných bězích. Na GitHubu se zobrazí vždy.

## Druhé kolo: hlavní rizika

Po první zprávě bylo pět dosud otevřených problémů s nejvyšším rizikem opraveno v téže větvi.

| Riziko | Provedená změna | Ověřil |
|---|---|---|
| Služba GitHub Models, kterou používaly lekce 9 a 10, byla ukončena 30. 7. 2026 | `llm.py` a tři skripty lekce 10 čtou `LLM_BASE_URL`, `LLM_API_KEY` a `LLM_MODEL` a při chybějící položce zobrazí srozumitelnou zprávu. Skript `call_llm` lekce 9 odesílá `temperature`, `max_tokens` a `top_p` pouze tehdy, jsou-li nastaveny, protože modely pro uvažování je odmítají. Soubory README nahrazují postupy s tokenem a playgroundem nastavením Microsoft Foundry a Ollama pro bash i PowerShell. Kořenový soubor `.gitignore` ignoruje `.env`. | 11 testů pytest s místním falešným serverem OpenAI; 4 živé testy při týdenních a ručních spuštěních |
| Rozhraní CO2 Signal API používané v lekci 5 už neexistuje | Rozšíření volá bezplatné [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) s `fetch`, takže není potřeba klíč API ani axios. Vyskakovací okno požaduje poštovní směrovací oblast ve Spojeném království, která se uloží jako `regionName`. `host_permissions` platí pouze pro tento hostitel. Lekce 1–3 a soubory README s přehledem, úvodem a řešením odpovídají kódu a oba snímky obrazovky vyskakovacího okna byly znovu vytvořeny. | 2 simulované testy prohlížeče a také `@live` test proti skutečnému API při týdenním a ručním spuštění. První živý běh selhal: příklad v dokumentaci `SW1` živé API odmítá. Zkouška z běhového prostředí GitHubu ukázala, že fungují `SW1A`, `RG41`, `TF8` a dalších 19 oblastí, zatímco `SW1` a oblast Severního Irska `BT1` nefungují, takže lekce přešly na `SW1A` a simulace používá skutečnou odpověď |
| „Klonovat bez překladů“ vynechalo data kvízu | `quiz-app/src/assets/translations/` bylo přejmenováno na `locales/`, takže zůstávají zachovány jak ukotvené vzory, tak neukotvené vzory překladatele. Výjimka v cestě CI pro starou složku byla odstraněna. | Řídký klon s `'/*' '!translations' '!translated_images'` obsahuje všech 17 souborů s daty kvízu a lze v něm sestavit quiz-app; specifikace quiz-app 7/7 |
| Řešení bankovní aplikace neodpovídalo lekcím 2–4 | Řešení znovu volá bankovní API, jak se učí v lekcích, a ponechává pouze `savedAccount` v `localStorage`. Formuláře pro přihlášení a registraci byly napojeny dvakrát, takže každé odeslání poslalo dva požadavky; nyní se odešle pouze jeden. Neviditelná ikona Pro byla odstraněna. | Test banky 4/4: data dorazí do API, ukázkový `test` účet se přihlásí a neznámí uživatelé uvidí chybovou zprávu API |
| Nástroje pro tvorbu PDF v kořenové složce měly 17 nálezů npm audit | `docsify-to-pdf` a `docsifytopdf.js` byly nahrazeny `scripts/build-pdf.mjs` (označenými + Playwright), se stejným `npm run convert` příkazem. CI lekcí vytváří PDF v úloze docsify. | Kořenová složka `npm audit`: 0. Místní běh: 24 lekcí, 449 stránek, 57 vložených obrázků |

## Potvrzení změn ve větvi

| Potvrzení změny | Změna |
|---|---|
| `15a179b9` fix(docsify) | konfigurace webu, režim standards, připnutá verze docsify |
| `da4d9c57` fix(4-typing-game) | duplicitní značení, opakované přehrání |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, závislosti, enginy |
| `68100be0` fix(6-space-game) | skript lekce 2, SRI pro Font Awesome, chybějící prostředky |
| `a0ee0f7d` fix(7-bank-project) | zámek API, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | registrace v aplikaci s řešením |
| `0bd07c01` fix(9-chat-project) | `python api.py`, adresa URL frontendu |
| `b458db92` fix(quiz-app) | náhradní nastavení národního prostředí a data |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | průvodce překladem, ukázkový pracovní postup |
| `e48b21e8` fix(memory-game) | kliknutí na spárované dvojice |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | soubor zámku |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | navigační panel |
| `fefd3870` fix(docs) | tabulky bankovní aplikace, alternativní text |
| `8dab9d74` test | testovací prostředí Playwright a pytest |
| `1b39c04e` ci | CI lekcí |
| `528828cb` ci | stávající pracovní postupy |
| `f72655c4` chore(závislosti) | Dependabot |
| `404d679a` docs | CI a testování |
| `da0cb08b` fix(readme) | vzory pro sparse-checkout |
| `f0608119` ci(quiz-app) | spustit CI při změně dat kvízu |
| `c901322e` docs(3-terrarium) | příkaz pro Windows |
| `98bdebb7` docs | validační zpráva |
| `0aa2734b` ci(daily-repo-status) | odstranit nefunkční pracovní postup denního hlášení a jeho zdroj |
| `5890587b` fix(9-chat-project) | Microsoft Foundry nebo Ollama místo GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` nastavení |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(testy) | `@live` testy prohlížeče při týdenním a ručním spuštění |
| `682af5cc` fix(quiz-app) | data kvízu v `locales/` |
| `6b61167b` fix(7-bank-project) | řešení používá bankovní API |
| `d37ddec2` chore(root) | skript PDF nahrazuje docsify-to-pdf |
| `31a8fc33` docs | aktualizace zprávy pro druhé kolo |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, oblast, kterou živé API přijímá |
| `c9d339b6` docs | závěrečný běh a zjištění ohledně SW1A |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | povolit prázdný startovací balíček, Node 26 |
| `141460f1` docs | oprava validace sestavení kurikula |
| (bezpečnostní kolo) fix(docsify-site) | docsify 5.1.0 `dist/` sestavení a přepsání katex odstraňují nálezy z `tests/` auditu |
| (bezpečnostní kolo) fix(docs) | nefunkční anglické odkazy z kontroly odkazů běžící v runneru, včetně odznaku VS Code (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->