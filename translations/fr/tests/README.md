# Tests des leçons

Vérifications automatisées pour chaque leçon. Elles se trouvent ici, et non dans les dossiers des leçons, afin que le code ouvert par les apprenants reste exempt d’outils de test.

| Quoi | Outil | Emplacement |
|---|---|---|
| Vérifications dans le navigateur : la page se charge, aucune erreur dans la console, l’interaction principale fonctionne | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Backends Python avec l’appel au LLM remplacé par un faux service local | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Règles de style Markdown qui modifient le rendu d’une page | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Liens entre les fichiers du dépôt | [lychee](https://lychee.cli.rs/) | exécuté par CI |
| Leçons existantes et manière dont CI les exécute | | `lessons.json` |

Le [workflow CI des leçons](../../../.github/workflows/lesson-ci.yml) exécute ces vérifications à chaque pull request pour les leçons modifiées, et pour chaque leçon tous les lundis. Sa tâche **Résumé CI** affiche un tableau réussite/échec pour chaque leçon.

## Exécuter les tests sur votre ordinateur

Vous avez besoin de [Node.js](https://nodejs.org/) 26 (la version LTS actuelle) et, pour les leçons Python, de Python 3.12 ou d’une version ultérieure. Les commandes fonctionnent dans PowerShell, l’invite de commandes, le Terminal macOS et les shells Linux.

```bash
cd tests
npm ci
npx playwright install chromium
```

Certaines leçons doivent être installées ou compilées avant de pouvoir exécuter leur test dans le navigateur :

| Leçon | À exécuter d’abord (depuis la racine du dépôt) |
|---|---|
| `5-browser-extension` | `npm ci` et `npm run build` dans `5-browser-extension/start` et `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` dans `7-bank-project/api` |
| `quiz-app` | `npm ci` et `npm run build` dans `quiz-app` |
| `memory-game` | `npm ci` et `npm run build` dans `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Ensuite, depuis le dossier `tests` :

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Leçons Python, depuis la racine du dépôt :

```bash
python -m pytest tests/python -m "not live"
```

Vérifier le style Markdown et les liens locaux pour une leçon, depuis la racine du dépôt :

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Installez lychee depuis sa [page des versions](https://github.com/lycheeverse/lychee/releases). La tâche Docsify vérifie également les guides à la racine, les modèles Markdown GitHub et ce fichier README ; les traductions générées ne sont pas concernées. Le test dans le navigateur ouvre les leçons principales depuis la barre latérale et vérifie que leurs liens vers les quiz respectent l’ordre du cours.

### Tests qui appellent un LLM réel

Les tests marqués `live` envoient une véritable requête à un point de terminaison compatible avec OpenAI. Ils sont ignorés sauf si les trois variables d’environnement sont définies :

| Variable | Exemple |
|---|---|
| `LLM_API_KEY` | votre clé (ne la validez jamais dans le dépôt) |
| `LLM_BASE_URL` | URL de base `/v1` du point de terminaison |
| `LLM_MODEL` | nom d’un modèle pris en charge par ce point de terminaison |

```bash
python -m pytest tests/python -m live -rs
```

CI ne les exécute que selon la planification hebdomadaire et lors des exécutions manuelles, jamais à l’occasion des pull requests. Pour les activer, ajoutez un secret de dépôt `LLM_API_KEY` et les variables de dépôt `LLM_BASE_URL` et `LLM_MODEL`. Sans ces éléments, les tests indiquent « ignoré », et non « échec ».

### Tests dans le navigateur qui appellent une API réelle

Les tests Playwright étiquetés `@live` utilisent le réseau réel au lieu de mocks. Le test en direct de l’extension de navigateur interroge l’[API Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) gratuite pour la zone de codes postaux `SW1A`. Aucune clé n’est nécessaire ; le test est ignoré sauf si `LIVE_NETWORK=1` :

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Dans Windows PowerShell, exécutez d’abord `$env:LIVE_NETWORK = "1"`, puis `npx playwright test --grep @live`. CI les exécute selon la planification hebdomadaire et lors des exécutions manuelles.

### Travailler hors ligne

- Les fichiers CDN (Font Awesome, docsify) sont servis depuis `node_modules`, de sorte que les tests dans le navigateur n’ont pas besoin d’Internet. Chaque version de CDN chargée par une leçon doit avoir un alias correspondant dans `package.json`, par exemple `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot ignore volontairement ces alias : mettez-les à jour en même temps que le HTML de la leçon et son hash d’intégrité.
- Le jeu de mémoire utilise les polices système ; `npm run build` n’a donc pas besoin de télécharger de police après `npm ci`.

## Ajouter un test pour une nouvelle leçon

1. Ajoutez la leçon à `lessons.json` :

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` détermine les étapes CI exécutées :

   | Type | Installation | Vérification du code | Compilation | Tests unitaires | Test dans le navigateur |
   |---|---|---|---|---|---|
   | `content` (sans code) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (le site) | `npm ci` à la racine | | `npm run convert` (PDF des leçons) | | ✓ |
   | `extension` | `npm ci` dans chacun des `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` dans chacun des `packages` | `npm run lint` (ESLint et Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` dans chacun des `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | fichier `pytest` dans `pytest` | si `spec` est défini |

   Chaque leçon bénéficie également de la vérification du style Markdown et de la vérification des liens. Champs facultatifs : `packages` (dossiers de projets npm), `pytest` (un fichier dans `python/`), `markdown` (motifs glob pour la vérification, par défaut `<path>/**/*.md`) et `watch` (motifs glob qui déclenchent la leçon, par défaut `<path>/**`).

2. Écrivez `specs/11-my-lesson.spec.ts`. Importez `test` et `expect` depuis `../helpers/fixtures` : le fixture fait échouer le test en cas d’erreur non interceptée ou d’erreur dans la console, et sert les fichiers CDN localement. Vérifiez que la page se charge et que l’élément principal créé par la leçon fonctionne. Pour commencer, copiez la spécification existante la plus proche.

3. Ajoutez `'11-my-lesson/**'` à la liste `paths` de push dans [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Toutes les PR lancent le workflow ; le manifeste ne sélectionne que les leçons concernées, et même une PR sans rapport ou portant uniquement sur des traductions affiche un **Résumé CI**.

4. Exécutez la nouvelle spécification localement, puis ouvrez votre pull request. Le tableau du **Résumé CI** affiche votre leçon.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->