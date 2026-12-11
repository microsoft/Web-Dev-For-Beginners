# Práce na vývoji webu pro začátečníky

Začněte s [přehledem kurzu](./README.md) a [pokyny pro přispěvatele](./CONTRIBUTING.md). 24 hlavních lekcí je seřazeno v [postranním panelu](./docs/_sidebar.md). Editor kódu, projekty s AI, kvízová aplikace a hra na procvičení paměti mají vlastní vstupní body. Každý projekt je samostatný: kořenový adresář `npm ci` nainstaluje nástroje pro PDF, nikoli všechny ukázky.

## Upravujte zdrojové materiály pro studenty

- Pracujte ve vlastní větvi. Než změníte pokyny, přečtěte si lekci, její zadání a odpovídající výchozí i řešenou verzi. Zajistěte soulad příkazů, názvů souborů, ukázek kódu a toho, co student vidí.
- Lekce HTML, CSS a JavaScriptu ponechte bez frameworků. `your-work/` Složka může být záměrně neúplná; nenahrazujte ji řešením. Testovací nástroje ponechte v [`tests/`](./tests/README.md).
- Upravujte anglický zdrojový text, **nikoli** generovaný `translations/`, `translation/`, `translated_images/` ani bloky označené Co-op Translator. Data kvízu jsou jiná: [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) obsahuje vstupy aplikace a musí zůstat dostupná i při instalaci obsahující pouze anglickou verzi.
- Používejte relativní odkazy na skutečný soubor README lekce nebo na její prostředky (a zachovávejte velikost písmen). Obrázkům doplňujte alternativní text. Ověřte příklad v bloku kódu v zamýšleném kontextu; pokud patří do funkce nebo třídy, uveďte to.
- Nikdy neukládejte přihlašovací údaje do commitu. Pro procvičování a testy používejte [místní echo server](./10-ai-framework-project/solution/README.md#practice-without-a-model) ; volání živých služeb jsou dobrovolná. Nezpřístupňujte veřejně vývojový server studenta, který vyžaduje jeho přihlašovací údaje.

## Spuštění příslušného projektu

Použijte hlavní verzi Node uvedenou v [vývojovém kontejneru](../../.devcontainer/devcontainer.json) a spusťte `npm ci` v projektu, který obsahuje soubor se zámkem závislostí. Při opravě instalace tyto soubory nemažte. Požadavky a postup prvního spuštění najdete v odkazovaných pokynech.

| Projekt | Kde začít |
| --- | --- |
| Web Docsify | Spusťte kořenový adresář repozitáře, nikoli `docs/`. Spusťte například `python -m http.server 3000 --bind 127.0.0.1` a otevřete `http://127.0.0.1:3000/`. |
| Terárium a hra na psaní | Otevřete soubor `index.html` řešení pomocí statického serveru, například VS Code Live Serveru. Není třeba instalovat balíčky ani provádět sestavení. |
| Vesmírná hra | V [`6-space-game/solution`](./6-space-game/solution/README.md)spusťte `npm start`. Jednotlivé lekce mají také vlastní složky s výchozí verzí a řešením. |
| Rozšíření prohlížeče | V [`5-browser-extension/solution`](./5-browser-extension/solution/README.md)spusťte `npm ci` a `npm run build`. Načtěte `dist/` rozbalené v režimu pro vývojáře. Při kontrole výchozí verze sestavujte `start/` samostatně. |
| Banka | Spusťte [API](./7-bank-project/api/README.md) a ve druhém terminálu spusťte [frontend](./7-bank-project/solution/README.md) . Spusťte `npm test` v `7-bank-project/api`. |
| Kvíz a hra na procvičení paměti | V [`quiz-app`](./quiz-app/README.md) nebo [`memory-game`](./memory-game/README.md)spusťte `npm ci`, poté `npm run dev`. Oba projekty mají produkční sestavení (`npm run build`). |
| Projekty s AI | Použijte [chatovací backend a frontend](./9-chat-project/solution/README.md) nebo [řešení s frameworkem AI](./10-ai-framework-project/solution/README.md). Nastavte `LLM_BASE_URL`, `LLM_MODEL` a `LLM_API_KEY` pouze pro vybraného poskytovatele. |

## Před otevřením žádosti o začlenění

Postupujte podle [místních pokynů k testování](./tests/README.md) dotčené jednotky. [`tests/lessons.json`](../../tests/lessons.json) určuje, které soubory spouštějí jednotlivé lekce a které kontroly se na ně vztahují. U lekcí obsahujících pouze text se kontroluje Markdown a místní odkazy; spustitelné jednotky navíc podléhají příslušným sestavením a testům. Při změně chování se řiďte existující specifikací dané jednotky.

Při přidání nové lekce aktualizujte odkazy v kurzu, manifest testů a filtry workflow podle pokynů v [Přidání testu pro novou lekci](./tests/README.md#add-a-test-for-a-new-lesson). [Týdenní kontrola odkazů](../../.github/workflows/links.yml) navštěvuje také externí weby; zablokovaný požadavek není důkazem, že byla stránka odstraněna. Změny viditelné pro studenty zaznamenejte do [protokolu změn](./CHANGELOG.md). V žádosti o začlenění popište, co se změnilo a co jste ověřili.

Při aktualizaci publikovaného PDF kurzu spusťte z kořenového adresáře `npm run convert` po instalaci jeho závislostí a Playwright Chromium. Commitněte `pdf/readme.pdf` společně s odpovídajícími změnami lekce. Generátor skončí chybou, pokud chybí ilustrace; miniatury odkazovaných videí se vytisknou jako odkazy na videa. V žádosti o začlenění popište, co se změnilo a co jste ověřili.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->