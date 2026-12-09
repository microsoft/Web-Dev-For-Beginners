# Quiz app

These quizzes are the pre- and post-lecture quizzes for the web development curriculum at https://aka.ms/webdev-beginners

## Adding a translated quiz set

Add a quiz translation by creating matching quiz structures in the `src/assets/locales` folder. The canonical quizzes are in `src/assets/locales/en.json`. The quizzes are broken into several groupings. Make sure to align the numbering with the proper quiz section. There are 48 quizzes total in this curriculum, numbered from 1, and each quiz has exactly 3 questions with one correct answer each.

  
<details>
<summary>Here's the shape of a translation file:</summary>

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

> Write `isCorrect` as the string `"true"` or `"false"`, as in `en.json`. The app compares it with the string `"true"`.

After creating the file, register it alongside the existing languages in [`src/assets/locales/index.js`](./src/assets/locales/index.js). Keep the other entries in `messages`.

For example, if your translation JSON is in `ex.json`,  make 'ex' the localization key, then enter it as shown below to import it. Use the browser language code as the key (for example `fr` or `pt-BR`): the app picks the file that matches the browser language and falls back to English.

<details>
<summary>index.js</summary>

```
import ex from "./ex.json";

// if 'ex' is localization key then enter it like so in `messages` to expose it 

const messages = {
  ex: ex[0],
};

export default messages;
```

</details>

## Run the Quiz App locally

### Prerequisites

- [Node.js](https://nodejs.org/) 26 (the current Active LTS) or later, and [Git](https://git-scm.com/)

### Install & Setup

1. From the root of your course checkout, navigate to the quiz app:

   ```bash
   cd quiz-app
   ```

1. Install the npm packages & dependencies

   ```bash
   npm ci
   ```

### Build the app

1. To build the solution, run:

   ```bash
   npm run build
   ```

### Start the App

1. To run the solution, run:

    ```bash
    npm run dev
    ```

### [Optional] Linting

1. To ensure the code is linted, run:

    ```bash
    npm run lint
    ```

## Deploy the Quiz-app to Azure 

### Prerequisites
- An Azure Subscription. Sign up for one for free [here](https://aka.ms/azure-free).

    _Cost Estimate to deploy this quiz-app: FREE_

[![Deploy to Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Once you are signed in on Azure through the link above, select a subscription and resource group then:

- Static Web App details: Provide a name and select a hosting plan
- GitHub Login: Set your deployment source as GitHub then log in and fill in the required fields on the form:
    - *Organization* – Choose your organization.
    - *Repository* – Select the Web Dev for Beginners curriculum repository. 
    - *Branch* - Select a branch (main) 
- Build Presets: Azure Static Web Apps uses a detection algorithm to detect the framework used in your application. 
    - *App location* - ./quiz-app
    - *Api location* -
    - *Output location* - dist
- Deployment: Click 'Review + Create', then 'Create'

    Once deployed, a workflow file will be created in the *.github* directory of your repo.  This workflow file contains instructions of events that will trigger a re-deployment of the app to Azure, for example, _a **push** on branch **main**_ etc.

    <details>
    <summary>Example Workflow File</summary>

    Here’s an example of what the GitHub Actions workflow file might look like. Azure generates the real file, so names and versions may differ.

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

- Post-Deployment: After deployment is complete, click on 'Go to Deployment' then 'View app in browser'.

Once your GitHub Action (workflow) is executed successfully, refresh the live page to view your application.
