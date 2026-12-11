# Run code

## Set up

Use Python 3.12 or newer. Open a terminal in this folder and create a virtual environment. On macOS or Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

On Windows, run `py -3 -m venv venv`, then `.\venv\Scripts\Activate.ps1` in PowerShell or `venv\Scripts\activate.bat` in Command Prompt.

## Install dependencies

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Choose an AI model provider

Create a `.env` file in this folder with the settings for your provider. See [Choosing an AI model provider](../../../README.md#choosing-an-ai-model-provider) for how to get them. To try the frontend and backend without a subscription or model download, follow the [local echo exercise](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) and use its three practice values instead.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (free, runs on your computer):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Run API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Test API

Visit the interactive API documentation at: `http://localhost:5000/docs`

## Run frontend

Leave the backend running and follow the [frontend instructions](../../frontend/README.md) in a second terminal. With the default local ports, you don't need to edit any JavaScript.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->