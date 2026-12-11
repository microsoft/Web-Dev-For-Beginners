# Kód futtatása

## Beállítás

Használjon Python 3.12-es vagy újabb verziót. Nyisson meg egy terminált ebben a mappában, és hozzon létre egy virtuális környezetet. macOS vagy Linux rendszeren:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Windows rendszeren futtassa a `py -3 -m venv venv` parancsot, majd a `.\venv\Scripts\Activate.ps1` parancsot a PowerShellben, vagy a `venv\Scripts\activate.bat` parancsot a Parancssorban.

## Függőségek telepítése

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Válasszon AI-modellszolgáltatót

Hozzon létre egy `.env` fájlt ebben a mappában a szolgáltatójához tartozó beállításokkal. A beszerzésükről a [AI-modellszolgáltató kiválasztása](../../../README.md#choosing-an-ai-model-provider) oldalon olvashat. Ha előfizetés vagy modell letöltése nélkül szeretné kipróbálni a frontend és a backend működését, végezze el a [helyi visszhanggyakorlatot](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model), és használja helyette a három gyakorlóértéket.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (ingyenes, a számítógépén fut):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## API futtatása

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## API tesztelése

Az interaktív API-dokumentációt itt tekintheti meg: `http://localhost:5000/docs`

## Frontend futtatása

Hagyja futni a backendet, és kövesse a [frontendre vonatkozó utasításokat](../../frontend/README.md) egy második terminálban. Az alapértelmezett helyi portok használatakor nem kell módosítania a JavaScriptet.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->