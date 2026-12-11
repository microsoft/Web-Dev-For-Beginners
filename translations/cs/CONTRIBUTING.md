# Přispívání

Tento projekt vítá příspěvky a návrhy. Většina příspěvků vyžaduje, abyste
souhlasili s licenční smlouvou pro přispěvatele (CLA), která potvrzuje, že máte právo nám
udělit práva k použití vašeho příspěvku a že nám je skutečně udělujete. Další informace najdete na
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

Když odešlete žádost o začlenění změn, bot CLA automaticky určí, zda potřebujete
poskytnout CLA, a náležitě označí PR (např. štítkem nebo komentářem). Jednoduše postupujte podle
pokynů od bota. Bude to potřeba udělat pouze jednou pro všechna úložiště, která používají naše CLA. Pokuste se nám také vysvětlit, proč jste tuto změnu provedli, abychom vašemu požadavku lépe porozuměli.

Tento projekt přijal [Kodex chování pro open source projekty Microsoftu](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
Další informace najdete v [často kladených otázkách ke Kodexu chování](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
nebo se s případnými dalšími dotazy či komentáři obraťte na [opencode@microsoft.com](mailto:opencode@microsoft.com).

## CI a testování

Každá lekce má automatizované kontroly v [pracovním postupu CI pro lekce](../../.github/workflows/lesson-ci.yml). U lekcí obsahujících pouze obsah se kontroluje syntaxe Markdownu a místní odkazy. Spustitelné projekty navíc procházejí kroky instalace, sestavení a testování, které se na ně vztahují: Chromium pro interakce v prohlížeči, pytest pro příklady v Pythonu a testy API pro banku. Týdenní běh testuje každou lekci. Kontrola **souhrnu CI** zobrazuje výsledky podle lekcí.

- Testy jsou umístěny v [`tests/`](./tests/README.md), nikoli ve složkách lekcí, takže kód, který si studenti otevírají, zůstává jednoduchý.
- Chcete-li je spustit na svém počítači, postupujte podle pokynů v části [Spuštění testů na vašem počítači](./tests/README.md#run-the-tests-on-your-computer).
- Pokud přidáte lekci nebo spustitelný projekt, postupujte podle pokynů v části [Přidání testu pro novou lekci](./tests/README.md#add-a-test-for-a-new-lesson).
- Žádosti o začlenění změn nikdy nepotřebují tajné údaje. Testy, které volají skutečný LLM, se spouštějí pouze při týdenních nebo ručních bězích.
- Externí odkazy se kontrolují každý týden pomocí [pracovního postupu pro odkazy](../../.github/workflows/links.yml), který vytvoří problém se seznamem nefunkčních odkazů.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->