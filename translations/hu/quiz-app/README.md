# Kvízalkalmazás

Ezek a kvízek a webfejlesztési tanterv előadásai előtti és utáni kvízek: https://aka.ms/webdev-beginners

## Lefordított kvízkészlet hozzáadása

Kvízfordítást úgy adhatsz hozzá, hogy megfelelő kvízstruktúrákat hozol létre a `src/assets/locales` mappában. Az eredeti kvízek a következő helyen találhatók: `src/assets/locales/en.json`. A kvízek több csoportra vannak bontva. Ügyelj arra, hogy a számozás a megfelelő kvízszakaszhoz igazodjon. A tanterv összesen 48 kvízt tartalmaz, 1-től számozva, és minden kvíz pontosan 3 kérdésből áll, amelyek közül egynek van helyes válasza.

  
<details>
<summary>Így néz ki egy fordítási fájl:</summary>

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

> Írd be a `isCorrect` értéket karakterláncként `"true"` vagy `"false"`, például így: `en.json`. Az alkalmazás ezt a karakterláncot hasonlítja össze ezzel: `"true"`.

Nevezd el a fájlt a böngésző nyelvének megfelelően (például `fr.json` vagy `pt-BR.json`). A [területi beállításokat betöltő](../../../quiz-app/src/assets/locales/index.js) összeállításkor felderíti a JSON-fájlokat. Csak a megfelelő fájlt tölti le: először a teljes nyelvi címkét keresi, majd a nyelvet, végül pedig az angol változatra vált. A perzsa kvíz szövege jobbról balra olvasandó; az angol navigáció iránya változatlan marad.

## A kvízalkalmazás helyi futtatása

### Előfeltételek

- [Node.js](https://nodejs.org/) 26 (az aktuális Active LTS-verzió) vagy újabb, valamint [Git](https://git-scm.com/)

### Telepítés és beállítás

1. A kurzus tárházának gyökérkönyvtárából lépj a kvízalkalmazás könyvtárába:

   ```bash
   cd quiz-app
   ```

1. Telepítsd az npm-csomagokat és a függőségeket

   ```bash
   npm ci
   ```

### Az alkalmazás összeállítása

1. A megoldás összeállításához futtasd a következőt:

   ```bash
   npm run build
   ```

### Az alkalmazás elindítása

1. A megoldás futtatásához futtasd a következőt:

    ```bash
    npm run dev
    ```

### [Optional] Lintelés

1. A kód lintelésének ellenőrzéséhez futtasd a következőt:

    ```bash
    npm run lint
    ```

## A kvízalkalmazás üzembe helyezése az Azure-ban 

### Előfeltételek
- Azure-előfizetés. Itt ingyenesen regisztrálhatsz egyet [itt](https://aka.ms/azure-free).

    _A kvízalkalmazás üzembe helyezésének becsült költsége: INGYENES_

[![Üzembe helyezés az Azure-ban](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Miután a fenti hivatkozáson keresztül bejelentkeztél az Azure-ba, válassz előfizetést és erőforráscsoportot, majd:

- Statikus webalkalmazás adatai: Adj meg egy nevet, és válassz üzemeltetési csomagot
- Bejelentkezés GitHubbal: Állítsd be a GitHubot üzembehelyezési forrásként, majd jelentkezz be, és töltsd ki az űrlap kötelező mezőit:
    - *Szervezet* – Válaszd ki a szervezetedet.
    - *Tárház* – Válaszd ki a Web Dev for Beginners tanterv tárházát. 
    - *Ág* – Válassz egy ágat (main) 
- Összeállítási beállítások: Az Azure Static Web Apps észlelési algoritmussal állapítja meg az alkalmazásban használt keretrendszert. 
    - *Alkalmazás helye* - ./quiz-app
    - *API helye* -
    - *Kimenet helye* - dist
- Üzembe helyezés: Kattints a „Review + Create”, majd a „Create” gombra

    Az üzembe helyezés után létrejön egy munkafolyamatfájl a tárházad *.github* könyvtárában. Ez a munkafolyamatfájl tartalmazza azokat az eseményeket, amelyek az alkalmazás újbóli Azure-beli üzembe helyezését indítják el, például egy _a **push** a következő ágon: **main**_ stb.

    <details>
    <summary>Példa munkafolyamatfájl</summary>

    Így nézhet ki a GitHub Actions munkafolyamatfájlja. A tényleges fájlt az Azure hozza létre, ezért a nevek és a verziók eltérhetnek.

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

- Üzembe helyezés után kattints a „Go to Deployment”, majd a „View app in browser” gombra.

Miután a GitHub Action (munkafolyamata) sikeresen lefutott, frissítsd az élő oldalt az alkalmazás megtekintéséhez.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->