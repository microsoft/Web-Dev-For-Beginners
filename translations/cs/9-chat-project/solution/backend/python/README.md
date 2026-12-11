# Spustit kód

## Příprava

Použijte Python 3.12 nebo novější. Otevřete v této složce terminál a vytvořte virtuální prostředí. V systému macOS nebo Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Ve Windows spusťte `py -3 -m venv venv` a potom `.\venv\Scripts\Activate.ps1` v PowerShellu nebo `venv\Scripts\activate.bat` v příkazovém řádku.

## Instalace závislostí

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Výběr poskytovatele modelu AI

V této složce vytvořte soubor `.env` s nastavením vašeho poskytovatele. Informace, jak je získat, najdete v části [Výběr poskytovatele modelu AI](../../../README.md#choosing-an-ai-model-provider). Pokud si chcete vyzkoušet frontend a backend bez předplatného nebo stahování modelu, postupujte podle [místního cvičení s ozvěnou](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) a použijte jeho tři cvičné hodnoty.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (zdarma, běží na vašem počítači):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Spuštění API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Otestování API

Interaktivní dokumentaci API najdete na adrese: `http://localhost:5000/docs`

## Spuštění frontendu

Nechte backend spuštěný a postupujte podle [pokynů pro frontend](../../frontend/README.md) v druhém terminálu. Při použití výchozích místních portů nemusíte upravovat žádný JavaScript.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->