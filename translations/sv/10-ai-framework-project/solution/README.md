# Kör exemplen med AI-ramverket

De färdiga programmen finns i [`code/python`](../../../../10-ai-framework-project/code/python). Börja med Python 3.12 eller senare. Från repositoryts rotkatalog skapar du en virtuell miljö med `python3 -m venv .venv` på macOS/Linux eller `py -3 -m venv .venv` på Windows. Aktivera den med `source .venv/bin/activate` på macOS/Linux, `.\.venv\Scripts\Activate.ps1` i PowerShell eller `.venv\Scripts\activate.bat` i Kommandotolken.

Installera biblioteken för de här exemplen med `python -m pip install langchain-openai requests`. Det första exemplet skickar en fråga, det andra skickar konversationshistorik och det tredje låter en modell välja en funktion.

## Öva utan en modell

Kör följande i en terminal från repositoryts rotkatalog `python tests/python/fake_llm.py --port 5099` med den aktiverade miljön. Den här lokala övningsservern upprepar ditt meddelande; den genererar inte svar, kommer inte ihåg konversationer och avgör inte vilket verktyg som ska anropas. Du behöver inget konto, ingen modellnedladdning och ingen särskild maskinvara.

Aktivera samma miljö i en andra terminal. Ange följande variabler i **den här andra terminalen**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` är bara en platshållare, inte en hemlighet. Kör följande från repositoryts rotkatalog:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

Det första kommandot skriver ut `Echo: What is the capital of France`. Det andra skickar två meddelanden i följd. Du kan också använda samma tre värden i [chattbackendens `.env` fil](../../9-chat-project/solution/backend/python/README.md). Stoppa övningsservern med Ctrl+C när du är klar.

## Prova en riktig modell

Använd [modellkonfigurationen i lektionen](../README.md#connecting-to-an-ai-model) för att ersätta de tre övningsvärdena. Kör följande med en modell som stöder verktygsanrop `python 10-ai-framework-project/code/python/app-tools.py`. Dess skämtverktyg behöver också en internetanslutning. Följ instruktionerna för [mockade Python-tester](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->