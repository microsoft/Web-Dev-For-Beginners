# Futtasd az AI-keretrendszer példáit

A kész programok a [`code/python`](../../../../10-ai-framework-project/code/python) mappában találhatók. Használj Python 3.12-t vagy újabbat. A tároló gyökérkönyvtárából hozz létre virtuális környezetet a `python3 -m venv .venv` paranccsal macOS/Linux rendszeren, vagy a `py -3 -m venv .venv` paranccsal Windowson. Aktiváld a `source .venv/bin/activate` paranccsal macOS/Linux rendszeren, a `.\.venv\Scripts\Activate.ps1` paranccsal PowerShellben vagy a `.venv\Scripts\activate.bat` paranccsal a Parancssorban.

Telepítsd a példákhoz szükséges könyvtárakat a `python -m pip install langchain-openai requests` paranccsal. Az első példa egy kérdést küld, a második az előzményeket is elküldi, a harmadik pedig lehetővé teszi, hogy egy modell válasszon egy függvényt.

## Gyakorlás modell nélkül

A tároló gyökérkönyvtárában egy terminálban futtasd a `python tests/python/fake_llm.py --port 5099` parancsot az aktivált környezet használatával. Ez a helyi gyakorlószerver visszhangozza az üzenetedet; nem generál válaszokat, nem jegyzi meg a beszélgetéseket, és nem dönti el, melyik eszközt hívja meg. Nincs szükség fiókra, modellletöltésre vagy speciális hardverre.

Egy második terminálban aktiváld ugyanazt a környezetet. Állítsd be a következő változókat **ebben a második terminálban**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

A `practice` csak helyőrző, nem titkos érték. A tároló gyökérkönyvtárából futtasd:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

Az első parancs kiírja a `Echo: What is the capital of France` értéket. A második két üzenetet küld egymás után. Ugyanezt a három értéket a [csevegési háttérrendszer `.env` fájljában](../../9-chat-project/solution/backend/python/README.md) is használhatod. Ha végeztél, állítsd le a gyakorlószervert a Ctrl+C billentyűkombinációval.

## Próbálj ki egy valódi modellt

Cseréld le a három gyakorlóértéket a [leckében található modellbeállítás](../README.md#connecting-to-an-ai-model) segítségével. Egy eszközhívást támogató modellel futtasd a `python 10-ai-framework-project/code/python/app-tools.py` parancsot. A vicces eszköz használatához internetkapcsolat is szükséges. Ha a valódi modell meghívása nélkül szeretnéd kipróbálni az eszközágat, kövesd a [Python-mocktesztre vonatkozó utasításokat](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->