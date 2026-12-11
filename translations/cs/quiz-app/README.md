# Kvízová aplikace

Tyto kvízy jsou kvízy před přednáškou a po přednášce pro osnovy webového vývoje na https://aka.ms/webdev-beginners

## Přidání přeložené sady kvízů

Přidejte překlad kvízů vytvořením odpovídajících struktur kvízů ve složce `src/assets/locales`. Kanonické kvízy jsou ve složce `src/assets/locales/en.json`. Kvízy jsou rozděleny do několika skupin. Dbejte na správné číslování podle příslušné části kvízu. V těchto osnovách je celkem 48 kvízů, číslovaných od 1, a každý kvíz obsahuje přesně 3 otázky, z nichž každá má jednu správnou odpověď.

  
<details>
<summary>Takhle vypadá soubor s překladem:</summary>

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

> Zadejte `isCorrect` jako řetězec `"true"` nebo `"false"`, jako v `en.json`. Aplikace jej porovnává s řetězcem `"true"`.

Soubor pojmenujte podle jazyka prohlížeče (například `fr.json` nebo `pt-BR.json`). [Načítání lokalizací](../../../quiz-app/src/assets/locales/index.js) vyhledá soubory JSON při sestavení. Stáhne pouze odpovídající soubor: nejprve vyhledá úplný jazykový tag, pak jazyk a nakonec použije angličtinu jako výchozí. Perský text kvízů se čte zprava doleva; anglická navigace má vlastní směr.

## Spuštění kvízové aplikace místně

### Předpoklady

- [Node.js](https://nodejs.org/) 26 (aktuální verze Active LTS) nebo novější a [Git](https://git-scm.com/)

### Instalace a nastavení

1. V kořenové složce stažených souborů kurzu přejděte do aplikace kvízů:

   ```bash
   cd quiz-app
   ```

1. Nainstalujte balíčky a závislosti npm

   ```bash
   npm ci
   ```

### Sestavení aplikace

1. Řešení sestavíte spuštěním příkazu:

   ```bash
   npm run build
   ```

### Spuštění aplikace

1. Řešení spustíte příkazem:

    ```bash
    npm run dev
    ```

### [Volitelné] Kontrola stylu kódu

1. Kontrolu stylu kódu spustíte příkazem:

    ```bash
    npm run lint
    ```

## Nasazení kvízové aplikace do Azure 

### Předpoklady
- Předplatné Azure. Zde si ho můžete zdarma [zaregistrovat](https://aka.ms/azure-free).

    _Odhadované náklady na nasazení této kvízové aplikace: ZDARMA_

[![Nasadit do Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Po přihlášení do Azure prostřednictvím výše uvedeného odkazu vyberte předplatné a skupinu prostředků a potom:

- Podrobnosti o Static Web App: Zadejte název a vyberte plán hostování
- Přihlášení ke GitHubu: Jako zdroj nasazení nastavte GitHub, přihlaste se a vyplňte požadovaná pole ve formuláři:
    - *Organizace* – Vyberte svou organizaci.
    - *Úložiště* – Vyberte úložiště osnov Web Dev for Beginners. 
    - *Větev* - Vyberte větev (main) 
- Předvolby sestavení: Azure Static Web Apps používá detekční algoritmus k určení frameworku použitého ve vaší aplikaci. 
    - *Umístění aplikace* - ./quiz-app
    - *Umístění rozhraní API* -
    - *Umístění výstupu* - dist
- Nasazení: Klikněte na „Zkontrolovat a vytvořit“ a potom na „Vytvořit“

    Po nasazení se v adresáři *.github* vašeho úložiště vytvoří soubor pracovního postupu. Tento soubor obsahuje pokyny k událostem, které spustí opětovné nasazení aplikace do Azure, například _**push** do větve **main**_ atd.

    <details>
    <summary>Ukázkový soubor pracovního postupu</summary>

    Tady je příklad toho, jak může vypadat soubor pracovního postupu GitHub Actions. Azure vygeneruje skutečný soubor, takže názvy a verze se mohou lišit.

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

- Po nasazení: Po dokončení nasazení klikněte na „Přejít k nasazení“ a potom na „Zobrazit aplikaci v prohlížeči“.

Po úspěšném spuštění akce GitHub (pracovního postupu) obnovte živou stránku a zobrazte svou aplikaci.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->