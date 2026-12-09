# Run code

## Set up

Create virtual environment

```sh
python -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

# On Windows, use:
# venv\Scripts\activate
```

## Install dependencies

```sh
pip install openai fastapi uvicorn python-dotenv
```

## Choose an AI model provider

Create a `.env` file in this folder with the settings for your provider. See [Choosing an AI model provider](../../../README.md#choosing-an-ai-model-provider) for how to get them.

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

Make sure you stand in the frontend folder

Locate *app.js*, change `BASE_URL` to that of your backend URL

Run it

```
npx http-server -p 3000
```

Try typing a message in the chat, you should see a response (providing you've set `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` as shown above).
