# Programu ya Maswali

Maswali haya ni maswali ya kabla na baada ya mihadhara kwa mtaala wa ukuzaji wa wavuti katika https://aka.ms/webdev-beginners

## Kuongeza seti ya maswali iliyotafsiriwa

Ongeza tafsiri ya maswali kwa kuunda miundo ya maswali inayolingana katika folda ya `src/assets/locales`. Maswali ya msingi yako katika `src/assets/locales/en.json`. Maswali yamegawanywa katika vikundi kadhaa. Hakikisha nambari zinaendana na sehemu sahihi ya maswali. Kuna maswali 48 kwa jumla katika mtaala huu, yakiwa na nambari kuanzia 1, na kila swali lina maswali madogo 3 haswa, kila moja likiwa na jibu moja sahihi.

  
<details>
<summary>Huu hapa muundo wa faili ya tafsiri:</summary>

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

> Andika `isCorrect` kama mfuatano `"true"` au `"false"`, kama ilivyo katika `en.json`. Programu huulinganisha na mfuatano `"true"`.

Taja faili kwa lugha ya kivinjari (kwa mfano `fr.json` au `pt-BR.json`). [Kipakiaji cha lugha na eneo](../../../quiz-app/src/assets/locales/index.js) hutambua faili za JSON wakati wa ujenzi. Hupakua faili inayolingana pekee, ikitafuta kwanza lebo kamili ya lugha, kisha lugha, na hatimaye kutumia Kiingereza kama mbadala. Maandishi ya maswali ya Kiajemi husomwa kutoka kulia kwenda kushoto; menyu ya Kiingereza hubakiza mwelekeo wake.

## Kuendesha Programu ya Maswali kwenye kompyuta yako

### Mahitaji ya awali

- [Node.js](https://nodejs.org/) 26 (toleo la sasa la Active LTS) au la baadaye, na [Git](https://git-scm.com/)

### Usakinishaji na usanidi

1. Kutoka kwenye mzizi wa nakala ya hazina ya kozi yako, nenda kwenye programu ya maswali:

   ```bash
   cd quiz-app
   ```

1. Sakinisha vifurushi na vitegemezi vya npm

   ```bash
   npm ci
   ```

### Jenga programu

1. Ili kujenga suluhisho, endesha:

   ```bash
   npm run build
   ```

### Anzisha programu

1. Ili kuendesha suluhisho, endesha:

    ```bash
    npm run dev
    ```

### [Hiari] Ukaguzi wa msimbo

1. Ili kuhakikisha msimbo umekaguliwa, endesha:

    ```bash
    npm run lint
    ```

## Sambaza Programu ya Maswali kwenye Azure 

### Mahitaji ya awali
- Usajili wa Azure. Jisajili bila malipo [hapa](https://aka.ms/azure-free).

    _Makadirio ya gharama ya kusambaza programu hii ya maswali: BILA MALIPO_

[![Sambaza kwenye Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Baada ya kuingia kwenye Azure kupitia kiungo kilicho hapo juu, chagua usajili na kikundi cha rasilimali kisha:

- Maelezo ya Static Web App: Toa jina na uchague mpango wa upangishaji
- Kuingia kwa GitHub: Weka chanzo chako cha usambazaji kuwa GitHub, kisha ingia na ujaze sehemu zinazohitajika kwenye fomu:
    - *Shirika* – Chagua shirika lako.
    - *Hazina* – Chagua hazina ya mtaala wa Web Dev for Beginners. 
    - *Tawi* - Chagua tawi (main) 
- Mipangilio ya awali ya ujenzi: Azure Static Web Apps hutumia algoriti ya utambuzi ili kutambua mfumo uliotumika katika programu yako. 
    - *Mahali pa programu* - ./quiz-app
    - *Mahali pa Api* -
    - *Mahali pa matokeo* - dist
- Usambazaji: Bofya 'Kagua + Unda', kisha 'Unda'

    Baada ya kusambazwa, faili ya mtiririko wa kazi itaundwa katika saraka ya *.github* ya hazina yako. Faili hii ya mtiririko wa kazi ina maagizo kuhusu matukio yatakayosababisha usambazaji upya wa programu kwenye Azure, kwa mfano, _**kusukuma** kwenye tawi la **main**_ n.k.

    <details>
    <summary>Mfano wa faili ya mtiririko wa kazi</summary>

    Huu hapa mfano wa jinsi faili ya mtiririko wa kazi ya GitHub Actions inavyoweza kuonekana. Azure hutengeneza faili halisi, kwa hivyo majina na matoleo yanaweza kutofautiana.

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

- Baada ya usambazaji: Usambazaji ukikamilika, bofya 'Nenda kwenye Usambazaji' kisha 'Tazama programu kwenye kivinjari'.

Mara tu GitHub Action (mtiririko wa kazi) yako itakapotekelezwa kwa mafanikio, onyesha upya ukurasa wa moja kwa moja ili kutazama programu yako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->