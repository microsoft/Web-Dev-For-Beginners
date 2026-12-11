# Kör kod

## Konfigurera

Använd Python 3.12 eller senare. Öppna en terminal i den här mappen och skapa en virtuell miljö. På macOS eller Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

I Windows kör du `py -3 -m venv venv`, sedan `.\venv\Scripts\Activate.ps1` i PowerShell eller `venv\Scripts\activate.bat` i Kommandotolken.

## Installera beroenden

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Välj en AI-modellleverantör

Skapa en `.env` fil i den här mappen med inställningarna för din leverantör. Se [Välja en AI-modellleverantör](../../../README.md#choosing-an-ai-model-provider) för information om hur du hämtar dem. Om du vill prova frontend och backend utan en prenumeration eller nedladdning av en modell följer du [den lokala ekoövningen](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) och använder dess tre övningsvärden i stället.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (gratis, körs på din dator):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Kör API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Testa API

Besök den interaktiva API-dokumentationen på: `http://localhost:5000/docs`

## Kör frontend

Låt backend fortsätta köras och följ [instruktionerna för frontend](../../frontend/README.md) i en andra terminal. Med standardportarna lokalt behöver du inte ändra någon JavaScript-kod.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->