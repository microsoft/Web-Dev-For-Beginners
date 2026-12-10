# Exécuter le code

## Configuration

Utilisez Python 3.12 ou une version plus récente. Ouvrez un terminal dans ce dossier et créez un environnement virtuel. Sur macOS ou Linux :

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Sous Windows, exécutez `py -3 -m venv venv`, puis `.\venv\Scripts\Activate.ps1` dans PowerShell ou `venv\Scripts\activate.bat` dans l’invite de commandes.

## Installer les dépendances

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Choisir un fournisseur de modèles d’IA

Créez un fichier `.env` dans ce dossier contenant les paramètres de votre fournisseur. Consultez [Choisir un fournisseur de modèles d’IA](../../../README.md#choosing-an-ai-model-provider) pour savoir comment les obtenir. Pour essayer le frontend et le backend sans abonnement ni téléchargement de modèle, suivez [l’exercice d’écho local](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) et utilisez ses trois valeurs d’exercice à la place.

Microsoft Foundry :

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (gratuit, fonctionne sur votre ordinateur) :

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Exécuter l’API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Tester l’API

Consultez la documentation interactive de l’API à l’adresse suivante : `http://localhost:5000/docs`

## Exécuter le frontend

Laissez le backend en cours d’exécution et suivez les [instructions du frontend](../../frontend/README.md) dans un deuxième terminal. Avec les ports locaux par défaut, vous n’avez pas besoin de modifier le JavaScript.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->