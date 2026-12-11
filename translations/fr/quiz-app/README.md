# Application de quiz

Ces quiz sont les quiz avant et après les cours du programme de développement web à https://aka.ms/webdev-beginners

## Ajouter un ensemble de quiz traduit

Ajoutez une traduction de quiz en créant des structures de quiz correspondantes dans le dossier `src/assets/locales`. Les quiz de référence se trouvent dans `src/assets/locales/en.json`. Les quiz sont répartis en plusieurs groupes. Veillez à faire correspondre la numérotation à la bonne section de quiz. Ce programme comprend 48 quiz au total, numérotés à partir de 1, et chaque quiz comporte exactement 3 questions, chacune avec une seule bonne réponse.

  
<details>
<summary>Voici la structure d’un fichier de traduction :</summary>

```
[
    {
        "title": "A title",
        "complete": "A complete button title",
        "error": "An error message upon selecting the wrong answer",
        "quizzes": [
            {
                "id": 1,
                "title": "Title",
                "quiz": [
                    {
                        "questionText": "The question asked",
                        "answerOptions": [
                            {
                                "answerText": "Option 1 title",
                                "isCorrect": "true"
                            },
                            {
                                "answerText": "Option 2 title",
                                "isCorrect": "false"
                            }
                        ]
                    }
                ]
            }
        ]
    }
]
```
</details>

> Écrivez `isCorrect` sous forme de chaîne `"true"` ou `"false"`, comme dans `en.json`. L’application la compare à la chaîne `"true"`.

Nommez le fichier selon la langue du navigateur (par exemple `fr.json` ou `pt-BR.json`). Le [chargeur de paramètres régionaux](../../../quiz-app/src/assets/locales/index.js) détecte les fichiers JSON lors de la compilation. Il télécharge uniquement le fichier correspondant, en recherchant d’abord la balise de langue complète, puis la langue, et en utilisant finalement l’anglais par défaut. Le texte des quiz en persan se lit de droite à gauche ; la navigation en anglais conserve son propre sens de lecture.

## Exécuter l’application de quiz localement

### Prérequis

- [Node.js](https://nodejs.org/) 26 (la version actuelle Active LTS) ou ultérieure, et [Git](https://git-scm.com/)

### Installation et configuration

1. Depuis la racine de votre copie du cours, accédez à l’application de quiz :

   ```bash
   cd quiz-app
   ```

1. Installez les packages npm et les dépendances

   ```bash
   npm ci
   ```

### Compiler l’application

1. Pour compiler la solution, exécutez :

   ```bash
   npm run build
   ```

### Démarrer l’application

1. Pour exécuter la solution, exécutez :

    ```bash
    npm run dev
    ```

### [Facultatif] Analyse statique

1. Pour vérifier le code avec l’analyse statique, exécutez :

    ```bash
    npm run lint
    ```

## Déployer l’application de quiz sur Azure 

### Prérequis
- Un abonnement Azure. Inscrivez-vous gratuitement [ici](https://aka.ms/azure-free).

    _Estimation du coût de déploiement de cette application de quiz : GRATUIT_

[![Déployer sur Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Une fois connecté à Azure via le lien ci-dessus, sélectionnez un abonnement et un groupe de ressources, puis :

- Détails de l’application web statique : indiquez un nom et sélectionnez un plan d’hébergement
- Connexion à GitHub : définissez GitHub comme source de déploiement, puis connectez-vous et renseignez les champs obligatoires du formulaire :
    - *Organisation* – Choisissez votre organisation.
    - *Dépôt* – Sélectionnez le dépôt du programme Web Dev for Beginners. 
    - *Branche* - Sélectionnez une branche (main) 
- Préréglages de compilation : Azure Static Web Apps utilise un algorithme de détection pour identifier le framework utilisé dans votre application. 
    - *Emplacement de l’application* - ./quiz-app
    - *Emplacement de l’API* -
    - *Emplacement de sortie* - dist
- Déploiement : cliquez sur « Review + Create », puis sur « Create »

    Une fois le déploiement effectué, un fichier de workflow sera créé dans le répertoire *.github* de votre dépôt. Ce fichier de workflow contient des instructions concernant les événements qui déclencheront un redéploiement de l’application sur Azure, par exemple, _un **push** sur la branche **main**_, etc.

    <details>
    <summary>Exemple de fichier de workflow</summary>

    Voici un exemple de fichier de workflow GitHub Actions. Azure génère le fichier réel, les noms et les versions peuvent donc différer.

    ```yaml
    name: Azure Static Web Apps CI/CD

    on:
      push:
        branches:
          - main
      pull_request:
        types: [opened, synchronize, reopened, closed]
        branches:
          - main

    jobs:
      build_and_deploy_job:
        runs-on: ubuntu-latest
        name: Build and Deploy Job
        steps:
          - uses: actions/checkout@v7
          - name: Build And Deploy
            id: builddeploy
            uses: Azure/static-web-apps-deploy@v1
            with:
              azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
              repo_token: ${{ secrets.GITHUB_TOKEN }}
              action: "upload"
              app_location: "quiz-app" # App source code path
              api_location: "" # API source code path - optional
              output_location: "dist" # Built app content directory - optional
    ```

    </details>

- Après le déploiement : une fois le déploiement terminé, cliquez sur « Go to Deployment », puis sur « View app in browser ».

Une fois votre GitHub Action (workflow) exécutée avec succès, actualisez la page en ligne pour afficher votre application.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->