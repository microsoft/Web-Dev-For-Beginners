# Exécuter les exemples du framework d’IA

Les programmes terminés se trouvent dans [`code/python`](../../../../10-ai-framework-project/code/python). Utilisez Python 3.12 ou une version ultérieure. Depuis la racine du dépôt, créez un environnement virtuel avec `python3 -m venv .venv` sur macOS/Linux ou `py -3 -m venv .venv` sur Windows. Activez-le avec `source .venv/bin/activate` sur macOS/Linux, `.\.venv\Scripts\Activate.ps1` dans PowerShell ou `.venv\Scripts\activate.bat` dans l’invite de commandes.

Installez les bibliothèques nécessaires à ces exemples avec `python -m pip install langchain-openai requests`. Le premier exemple envoie une question, le deuxième envoie l’historique de la conversation et le troisième laisse un modèle choisir une fonction.

## S’entraîner sans modèle

Dans un terminal ouvert à la racine du dépôt, exécutez `python tests/python/fake_llm.py --port 5099` avec l’environnement activé. Ce serveur local d’entraînement renvoie votre message tel quel ; il ne génère pas de réponses, ne mémorise pas les conversations et ne décide pas quel outil appeler. Aucun compte, téléchargement de modèle ni matériel spécial n’est nécessaire.

Dans un deuxième terminal, activez le même environnement. Définissez les variables suivantes dans **ce deuxième terminal** :

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` est un simple espace réservé, pas un secret. Depuis la racine du dépôt, exécutez :

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

La première commande affiche `Echo: What is the capital of France`. La deuxième envoie deux messages l’un après l’autre. Vous pouvez également utiliser les mêmes trois valeurs dans le [fichier `.env` du backend de chat](../../9-chat-project/solution/backend/python/README.md). Lorsque vous avez terminé, arrêtez le serveur d’entraînement avec Ctrl+C.

## Essayer un vrai modèle

Utilisez la [configuration du modèle dans la leçon](../README.md#connecting-to-an-ai-model) pour remplacer les trois valeurs d’entraînement. Avec un modèle qui prend en charge les appels d’outils, exécutez `python 10-ai-framework-project/code/python/app-tools.py`. Son outil de blagues nécessite également une connexion Internet. Pour tester la branche de l’outil sans appeler un vrai modèle, suivez les [instructions pour les tests Python simulés](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->