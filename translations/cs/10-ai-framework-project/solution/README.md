# Spuštění příkladů frameworku AI

Hotové programy jsou v [`code/python`](../../../../10-ai-framework-project/code/python). Začněte s Pythonem 3.12 nebo novějším. V kořenovém adresáři repozitáře vytvořte virtuální prostředí pomocí `python3 -m venv .venv` v systému macOS/Linux nebo `py -3 -m venv .venv` ve Windows. Aktivujte ho pomocí `source .venv/bin/activate` v systému macOS/Linux, `.\.venv\Scripts\Activate.ps1` v PowerShellu nebo `.venv\Scripts\activate.bat` v příkazovém řádku.

Nainstalujte knihovny pro tyto příklady pomocí `python -m pip install langchain-openai requests`. První příklad odešle jednu otázku, druhý odešle historii konverzace a třetí umožní modelu vybrat funkci.

## Procvičování bez modelu

V jednom terminálu v kořenovém adresáři repozitáře spusťte `python tests/python/fake_llm.py --port 5099` v aktivovaném prostředí. Tento místní cvičný server zopakuje vaši zprávu; negeneruje odpovědi, nepamatuje si konverzace ani nerozhoduje, který nástroj zavolat. Není potřeba žádný účet, stažení modelu ani speciální hardware.

V druhém terminálu aktivujte stejné prostředí. Nastavte následující proměnné **v tomto druhém terminálu**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` je pouze zástupná hodnota, nejde o tajný údaj. V kořenovém adresáři repozitáře spusťte:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

První příkaz vypíše `Echo: What is the capital of France`. Druhý odešle dvě zprávy za sebou. Stejné tři hodnoty můžete použít také v [souboru `.env` chatovacího backendu](../../9-chat-project/solution/backend/python/README.md). Až skončíte, zastavte cvičný server pomocí Ctrl+C.

## Vyzkoušejte skutečný model

Tři cvičné hodnoty nahraďte podle [nastavení modelu v lekci](../README.md#connecting-to-an-ai-model). S modelem, který podporuje volání nástrojů, spusťte `python 10-ai-framework-project/code/python/app-tools.py`. Jeho nástroj pro vtipy také potřebuje připojení k internetu. Chcete-li si vyzkoušet větev s nástrojem bez volání skutečného modelu, postupujte podle [pokynů k testování Pythonu s napodobeným modelem](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->