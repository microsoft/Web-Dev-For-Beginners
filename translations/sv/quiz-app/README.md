# Quizapp

Dessa frågesporter är frågorna före och efter föreläsningarna i läroplanen för webbutveckling på https://aka.ms/webdev-beginners

## Lägga till en översatt frågeuppsättning

Lägg till en översättning av frågesporten genom att skapa motsvarande frågestrukturer i `src/assets/locales` -mappen. De kanoniska frågesporterna finns i `src/assets/locales/en.json`. Frågesporterna är indelade i flera grupper. Se till att numreringen stämmer överens med rätt frågesportsavsnitt. Det finns totalt 48 frågesporter i den här läroplanen, numrerade från 1, och varje frågesport har exakt 3 frågor med ett korrekt svar vardera.

  
<details>
<summary>Så här ser en översättningsfil ut:</summary>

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

> Skriv `isCorrect` som strängen `"true"` eller `"false"`, som i `en.json`. Appen jämför det med strängen `"true"`.

Namnge filen efter webbläsarens språk (till exempel `fr.json` eller `pt-BR.json`). [Språkinläsaren](../../../quiz-app/src/assets/locales/index.js) hittar JSON-filerna vid byggtillfället. Den hämtar endast den matchande filen och letar först efter den fullständiga språktaggen, sedan efter språket och använder slutligen engelska som reserv. Persiska frågesportstexter läses från höger till vänster; den engelska navigeringen behåller sin egen riktning.

## Kör Quizappen lokalt

### Förutsättningar

- [Node.js](https://nodejs.org/) 26 (den aktuella Active LTS-versionen) eller senare, samt [Git](https://git-scm.com/)

### Installation och konfiguration

1. Gå till quizappen från roten av din kurskatalog:

   ```bash
   cd quiz-app
   ```

1. Installera npm-paketen och beroendena

   ```bash
   npm ci
   ```

### Bygg appen

1. Kör följande för att bygga lösningen:

   ```bash
   npm run build
   ```

### Starta appen

1. Kör följande för att köra lösningen:

    ```bash
    npm run dev
    ```

### [Optional] Lintning

1. Kör följande för att kontrollera att koden är lintad:

    ```bash
    npm run lint
    ```

## Distribuera Quizappen till Azure 

### Förutsättningar
- En Azure-prenumeration. Registrera dig gratis [här](https://aka.ms/azure-free).

    _Kostnadsuppskattning för att distribuera den här quizappen: GRATIS_

[![Distribuera till Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

När du har loggat in på Azure via länken ovan väljer du en prenumeration och en resursgrupp och gör sedan följande:

- Information om Static Web App: Ange ett namn och välj en värdplan
- GitHub-inloggning: Ange GitHub som distributionskälla, logga sedan in och fyll i de obligatoriska fälten i formuläret:
    - *Organisation* – Välj din organisation.
    - *Lagringsplats* – Välj kursens lagringsplats Web Dev for Beginners. 
    - *Gren* – Välj en gren (main) 
- Förinställningar för bygget: Azure Static Web Apps använder en identifieringsalgoritm för att upptäcka vilket ramverk som används i appen. 
    - *Appens plats* - ./quiz-app
    - *API-plats* -
    - *Utdataplats* - dist
- Distribution: Klicka på ”Granska + skapa” och sedan på ”Skapa”

    När appen har distribuerats skapas en arbetsflödesfil i katalogen *.github* i ditt repo. Den här arbetsflödesfilen innehåller instruktioner om vilka händelser som utlöser en ny distribution av appen till Azure, till exempel _en **push** på grenen **main**_ och så vidare.

    <details>
    <summary>Exempel på arbetsflödesfil</summary>

    Här är ett exempel på hur arbetsflödesfilen för GitHub Actions kan se ut. Azure genererar den faktiska filen, så namn och versioner kan skilja sig åt.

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

- Efter distributionen: När distributionen är klar klickar du på ”Gå till distribution” och sedan på ”Visa app i webbläsaren”.

När din GitHub Action (arbetsflöde) har körts utan problem uppdaterar du den publicerade sidan för att visa appen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->