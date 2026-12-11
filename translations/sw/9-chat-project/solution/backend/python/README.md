# Endesha msimbo

## Sanidi

Tumia Python 3.12 au toleo jipya zaidi. Fungua terminali katika folda hii na uunde mazingira pepe. Kwenye macOS au Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Kwenye Windows, endesha `py -3 -m venv venv`, kisha `.\venv\Scripts\Activate.ps1` katika PowerShell au `venv\Scripts\activate.bat` katika Command Prompt.

## Sakinisha vitegemezi

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Chagua mtoa huduma wa modeli ya AI

Unda faili ya `.env` katika folda hii yenye mipangilio ya mtoa huduma wako. Tazama [Kuchagua mtoa huduma wa modeli ya AI](../../../README.md#choosing-an-ai-model-provider) ili kujua jinsi ya kuipata. Ili kujaribu kiolesura cha mbele na cha nyuma bila usajili au kupakua modeli, fuata [zoezi la mwangwi wa ndani](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) na utumie thamani zake tatu za mazoezi badala yake.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (bila malipo, huendeshwa kwenye kompyuta yako):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Endesha API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Jaribu API

Tembelea nyaraka shirikishi za API hapa: `http://localhost:5000/docs`

## Endesha kiolesura cha mbele

Acha sehemu ya nyuma ikiendelea kufanya kazi na ufuate [maagizo ya kiolesura cha mbele](../../frontend/README.md) katika terminali ya pili. Kwa milango ya ndani chaguomsingi, huhitaji kuhariri JavaScript yoyote.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->