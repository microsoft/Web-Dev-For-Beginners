# Záznam změn

Tento záznam zdůrazňuje změny, které ovlivňují způsob, jakým studenti a přispěvatelé používají kurz angličtiny. Podrobný audit včetně zdrojů závislostí a výsledků testů najdete v [zprávě o validaci](./VALIDATION_REPORT.md).

## Nepublikováno

- Kvízy nyní stahují pouze vybraný jazyk a zobrazují perské otázky zprava doleva. Obnovení řídicího panelu banky zachová zobrazený účet. Hra na paměť se sestaví bez stahování písem.
- Aktualizovali jsme PDF ke stažení se všemi 24 základními lekcemi. CI kurzu nyní také ukládá PDF, které sestaví. Aktualizovali jsme soubory ikon, názvy souborů hry na psaní, odkazy Microsoft Learn a pokyny k testování rozšíření.
- Přidali jsme možnost procvičování bez účtu a bez stahování modelu pro projekty s AI a nastavení Pythonu specifické pro shell. Úplné CI nyní testuje backendy ve Windows a macOS a sestavuje nakonfigurovaný vývojový kontejner.

- Přidali jsme volitelný týdenní studijní seznam úkolů a umožnili snadno najít editor kódu i oba projekty s AI z rejstříku kurzu. Prvních pět lekcí nyní obsahuje přímé odkazy na vlastní kvízy před lekcí a po ní.
- Nahradili jsme zástupné pokyny ke hrám, opravili nefunkční ukázky kódu v Markdownu a sladili průvodce nastavením chatu a řešením problémů s řešením FastAPI.
- Aktualizovali jsme [pokyny pro přispěvatele pracující s agenty](./AGENTS.md) a zahrnuli šablony Markdownu pro přispěvatele a GitHub do kontrol dokumentace kurzu.

## 2026-12-09 — Ověření osnov ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Přidali jsme kontroly jednotlivých lekcí při vytváření žádostí o začlenění a týdenní úplný běh. V [průvodci testováním](./tests/README.md) je vysvětleno, jak stejné kontroly spustit lokálně.
- Přešli jsme u rozšíření prohlížeče na bezplatné zjišťování uhlíkové intenzity pro Velkou Británii, které nevyžaduje klíč. Laboratoře AI nyní podporují koncový bod kompatibilní s OpenAI, včetně místního Ollama.
- Propojili jsme řešení banky s API kurzu, zachovali dostupnost dat kvízů i v neúplných výběrech repozitáře a opravili interakce her a kvízů určené studentům.
- Nahradili jsme generátor PDF, připnuli prostředky webu Docsify a aktualizovali závislosti. V [auditních výsledcích](./VALIDATION_REPORT.md) jsou zaznamenána zjištění z doby ověření.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->