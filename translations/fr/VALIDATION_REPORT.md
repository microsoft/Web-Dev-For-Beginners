# Rapport de validation : leçons, exemples et CI

| | |
|---|---|
| Dépôt | microsoft/Web-Dev-For-Beginners, branche `main` à `93b9967a` |
| Branches de travail | Audit initial : `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). Le suivi de la documentation a été fusionné dans [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); les corrections ultérieures se trouvent sur `docs/course-validation-2026-12-09`. |
| Date de chaque vérification et consultation des versions | 2026-12-09 (UTC) |
| Portée | Leçons et code en anglais. `translations/` et `translated_images/` n’ont pas été extraits ni modifiés. |

## Résumé

**État actuel:** Voir [les 16 constats et leurs éléments de preuve](#disposition-of-the-16-validation-findings). Un exemple réussi ou un audit npm sans problème ne prouve pas que toutes les URL tierces fonctionnent, que la protection des branches est activée ou que le tableau de bord de sécurité en amont est vide.

| Vérification de suivi (2026-12-09 UTC) | Résultat vérifié |
| --- | --- |
| [Exécution complète sur le fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Les 14 tâches des leçons ont réussi, y compris la consultation en direct des données de carbone. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) a réussi les tests du module et les 11 tests Python simulés. Le [conteneur réel du cours](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) a démarré avec Node v26.15.0 et GitHub CLI 2.106.1. À 15:23 UTC, [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) était toujours en attente d’un exécuteur ; l’exécution globale n’était **pas** encore au vert. |
| Dernier PDF et instructions pour les apprenants | Chromium a confirmé que le lien rendu vers l’index du cours mène à `application/pdf`, et non à une route Docsify, et que les 24 leçons principales s’affichent. [Exécution ciblée sur le fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) était en attente derrière l’exécution complète. Les 98 fichiers Markdown en anglais ont tous réussi les vérifications en local. |
| Sécurité et routage | Aucun problème npm dans les sept fichiers de verrouillage. L’action paths-filter épinglée n’a sélectionné aucune leçon pour les modifications générées uniquement ou sans rapport, seulement le quiz pour les données du quiz en persan, et seulement le conteneur pour `.devcontainer/devcontainer.json`. Les deux blocs README générés sont inchangés par rapport à la version en amont. |
| [Dernier rapport sur les liens externes](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 erreurs, 0 délai d’attente dépassé** sur 1 071 occurrences : 954 réussies, 97 exclues, 5 non prises en charge. Douze erreurs correspondaient à des réponses HTTP 403, deux à des badges GitHub consultés sans connexion (404), et une au raccourci IoT généré (400). La vérification externe reste en échec. |

| | Avant | Après |
|---|---|---|
| Leçons et projets suivis par la CI ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Leçons avec une CI de compilation et de tests exécutée lors des pull requests | **0 / 14** | **14 / 14** |
| Unités exécutables qui s’installent, se compilent et réussissent leurs vérifications navigateur ou API | 4 / 15 | **15 / 15** |
| Tests navigateur (Playwright, Chromium) | aucun | 40 : 39 réussis en local ; la véritable vérification de l’API carbone est réservée à la CI hebdomadaire et manuelle |
| Tests Python avec le LLM simulé | aucun | 11 réussis, 4 tests réels ignorés proprement en l’absence de secrets |
| Constats de l’audit npm dans les paquets destinés aux apprenants (démarrage de l’extension et solution, API du module, quiz-app, memory-game) | 56 (0 faible, 26 modérés, 24 élevés, 6 critiques) | 0 |
| Constats de l’audit npm dans le paquet racine (Outils PDF) | 17 (1 faible, 5 modérés, 11 élevés, 0 critique) | 0 |
| Leçons qui dépendent d’un service externe retiré | 3 (5, 9, 10) | 0 |
| Flux de travail avec un `permissions` blocage | 3 / 5 | 6 / 6 (comprend `curriculum-build-validation.yml`, ajouté en amont pendant l’audit) |
| Flux de travail rédigés à la main utilisant des actions sur des environnements d’exécution Node obsolètes (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Flux de travail dont chaque action est épinglée à un SHA complet | 5 / 5 | 6 / 6 |

- **Corrigé:** 11 des 15 unités exécutables présentaient au moins un bogue qui les empêchait de s’installer, de s’afficher ou de fonctionner. Elles sont répertoriées dans [Résultats par exemple](#per-sample-results). Chaque correction fait l’objet d’un commit distinct et est couverte par un test dans `tests/`.
- **Supprimé:** le déploiement Azure qui ne se déclenchait jamais et l’automatisation quotidienne défaillante de l’état du dépôt. Le flux de travail généré de cette dernière et sa source Markdown ont tous deux été supprimés ; il ne vérifiait aucune leçon. Voir [Inventaire des flux de travail](#workflow-inventory) pour connaître les éléments attestant l’échec et les raisons de la suppression.
- **Toujours en échec:** aucune unité n’échoue à ses vérifications.
- **Remplacement des services retirés** (deuxième série, voir [Deuxième série : principaux risques](#second-round-top-risks)):
  - Les leçons 9 et 10 utilisaient GitHub Models, retiré le 2026-07-30. Elles lisent désormais `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` et présentent Microsoft Foundry et Ollama (gratuits et locaux).
  - La leçon 5 utilisait l’API CO2 Signal, qui n’est plus résolue. Elle appelle désormais l’API gratuite, sans clé, [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### Méthode de validation

1. **En local.** Chaque unité a été installée à partir d’un état vierge (`npm ci`), puis soumise au lint, compilée et testée. Les suites complètes Playwright et pytest ont été exécutées (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Chaque tâche de leçon de `lesson-ci.yml` a été exécutée avec `workflow_dispatch`, une leçon par exécution : 14 sur 14 réussies, de 61 à 127 s chacune. Deux exécutions act supplémentaires :
   - Un **test négatif**: la suppression de la `<script>` balise de la solution de la leçon 2 du jeu spatial fait échouer la tâche à l’étape « Browser tests ». Elle téléverse également l’artefact de trace, et le résumé s’affiche `playwright-06-space-game` L’artefact de trace est également téléversé, et le résumé s’affiche `❌ failure`.
   - Une **simulation de push** de `dorny/paths-filter`: un push contenant uniquement un README ne sélectionne que `00-docsify-site`, et un push ne contenant que les données du quiz sélectionne uniquement `quiz-app`.
3. **Une véritable exécution GitHub.** La branche a été poussée vers le fork `leestott/Web-Dev-For-Beginners`, et la PR brouillon [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) a déclenché `pull_request`. [l’exécution Lesson CI 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (tentative 2, tête `f0608119`) a réussi les 16 tâches en environ 2 minutes : Pick lessons, 14 leçons et CI summary. La branche n’a pas pu être poussée vers `microsoft/Web-Dev-For-Beginners` (HTTP 403 : le jeton n’est pas autorisé par SAML pour l’organisation).
4. **La dernière exécution GitHub, après la deuxième série.** [l’exécution Lesson CI 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, tête `04f9b8c6`) a réussi les 16 tâches, y compris le test en direct de Carbon Intensity contre la véritable API. L’exécution précédente, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) à `31a8fc33`, n’a échoué que sur ce test en direct, car l’API rejette `SW1`; `04f9b8c6` a corrigé le problème.
5. **Après la série consacrée à la sécurité.** [l’exécution Lesson CI 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, tête `9bb3257d`) a réussi les 16 tâches, y compris le test en direct. La PR du fork [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) a également fait réussir les deux flux de travail de pull request à `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) et [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Suivi de la documentation après #1988 (2026-12-09)

La version en amont a fusionné [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) à `b48f085c`. Le suivi couvre les 98 fichiers Markdown en anglais, y compris le journal des modifications, le guide des agents, les modèles GitHub et le guide de test. Les traductions générées sont exclues. Les 98 fichiers ont tous réussi les règles de lint du cours ainsi qu’une vérification locale des fichiers, images et fragments de titre. Les 24 leçons principales ont toutes été affichées dans Chromium, avec des liens vers les 48 quiz correspondants. Nous avons exécuté ensemble les deux fichiers Python documentés de la leçon sur le clavardage avec un fournisseur factice, notamment deux messages successifs et une erreur de message vide.

Les vérifications ont détecté des problèmes qu’une simple vérification de l’existence des fichiers ne suffit pas à repérer : dix liens de quiz menaient à un index au lieu du quiz, des blocs de code de jeu englobaient les instructions suivantes et des exemples de clavardage appelaient des fonctions Flask dans une application FastAPI. Les exemples de jeu corrigés ont également été exécutés ensemble et ont déplacé le vaisseau en réponse aux événements documentés. [Lesson CI du fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) a réussi les 16 tâches à `0b932011`.

Une vérification locale réussie **ne** permet pas d’établir qu’un service externe est joignable ni que chaque fragment de code illustratif constitue un programme autonome. Le [rapport complet des liens de l’exécuteur](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) a vérifié le Markdown et le HTML : 1 047 occurrences de liens, 24 erreurs et un délai d’attente dépassé. La plupart des erreurs correspondaient à des réponses HTTP 403 ou 429 ; l’une d’elles était une URL de développement local. Les deux destinations des badges consultés sans connexion ont renvoyé une erreur 404 (voir #1968 ci-dessous), et le lien court IoT de la liste de cours générée a renvoyé une erreur 400. Ne considérez pas les requêtes bloquées comme des liens vérifiés. Les issues sont désactivées sur le fork ; le rapport figure donc dans le résumé de l’exécution plutôt que dans une issue du fork.

**Tri des problèmes en amont au `b48f085c`:** 43 problèmes identifiés précédemment avaient été fermés ; 16 étaient toujours ouverts à ce moment-là. Ne fermez pas une demande simplement parce que ses fichiers ont été modifiés. Par exemple, le déplacement des données du quiz n’a pas ajouté les langues demandées dans #1681. La liste de contrôle facultative pour l’autoformation de #1840 a ensuite été fusionnée dans [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) à `1a2f0e4d`. Cette fusion ne comprenait pas les corrections ci-dessous.

| PR ouvertes examinées | Disposition recommandée | Éléments probants en amont `main` |
| --- | --- | --- |
| #1971 | Fermer comme remplacée | La leçon sur le module renvoie déjà vers `codepen.io`. |
| #1969, #1936, #1961, #1798 | Fermer comme remplacée | Les leçons en anglais renvoient déjà vers le guide Narrator fonctionnel et le manuel KF6 Konsole. |
| #1962, #1802, #1775 | Fermer comme remplacée | La leçon sur le clavardage n’utilise plus le terrain de jeu Models ; Docsify comporte un doctype en tête et un script HTTPS ; les flux de travail concernés ont été supprimés ou ne comportent plus les étapes non épinglées. |
| #1968 | Fusionner après les vérifications et l’examen requis en amont | Le diff complet ne modifie que deux destinations de badge. Les deux anciennes URL renvoyaient une erreur 404 sans connexion ; la page d’accueil du dépôt proposée est accessible. Le correctif s’applique proprement. |
| #1799, #1931 | Ne pas fermer comme doublons | La première corrige aussi un style d’erreur obsolète ; la seconde modifie également des liens traduits, en plus des liens anglais. Ces modifications ne figurent pas toutes sur `main`. |

Il s’agit d’un relevé de triage, et non d’une affirmation selon laquelle l’état des PR a été modifié : les identifiants en amont n’ont pas permis de fermer même le doublon CodePen vérifié (HTTP 403). Vérifiez l’état actuel avant toute action, en particulier pour les PR Dependabot qui se ferment automatiquement.

## Conception des flux de travail

**Choix : un flux de travail matriciel avec `dorny/paths-filter` et un flux de travail réutilisable, plutôt qu’un fichier appelant par leçon.**

- [`tests/lessons.json`](../../tests/lessons.json) est la seule liste des leçons. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) le transforme en filtres paths-filter et en matrice de tâches ; l’ajout d’une leçon se résume donc à une entrée JSON et un fichier de spécification. Quatorze fichiers appelants presque identiques finiraient par diverger.
- Chaque pull request publie un **résumé de CI**. Les responsables peuvent l’exiger au lieu de 14 noms de tâches. Les leçons inchangées ne sont pas exécutées.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) prend les paramètres requis `lesson-path`, `type`, `node-version` et `python-version`, ainsi que `lesson`, `spec`, `pytest`, `packages`, `markdown` et `live`. Ses étapes s’exécutent dans cet ordre :
  1. Vérifier le lint du Markdown.
  2. Vérifier les liens entre les fichiers (hors ligne).
  3. Installer avec `npm ci` (ou pip).
  4. Vérifier le code avec le linter.
  5. Construire.
  6. Tests unitaires.
  7. Playwright.
  8. Tests des services en production (schedule et dispatch uniquement) : les tests LLM et les tests du navigateur `@live`.
  9. Téléverser les traces en cas d’échec.
  10. Enregistrer le résultat.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml) :
  - **Déclencheurs :** toutes les PR ; les pushes filtrés par chemin vers `main` ; les lundis à 03:17 UTC ; et le déclenchement manuel avec une liste `lessons` facultative. Dans le workflow, `some-with-excludes` sélectionne les leçons concernées en ignorant les traductions générées. Une PR ne touchant que des traductions ou sans rapport avec les leçons obtient un résumé, plutôt qu’un contrôle restant indéfiniment en attente.
  - **Tâches :** `changes` sélectionne la matrice `lesson` ; `native` teste les backends sur Windows et macOS lors des exécutions complètes planifiées/manuelles ; `devcontainer` démarre l’image réelle du cours lors des exécutions complètes et des modifications de conteneur. `ci-summary` rapporte les résultats et échoue en cas d’échec d’un contrôle d’environnement ou de leçon manquante/en échec.
  - Chaque action est épinglée à un SHA de commit complet accompagné d’un commentaire de version.
  - Autorisations : `contents: read` au niveau supérieur. La tâche `changes` reçoit également `pull-requests: read`, dont paths-filter a besoin pour répertorier les fichiers d’une PR.
  - `concurrency` annule les exécutions de PR remplacées.
  - Les caches npm et pip sont indexés sur les fichiers de verrouillage et les fichiers de dépendances.
  - Les extractions utilisent `persist-credentials: false` et ignorent les dossiers de traduction.
- Les **tests des services en production** s’exécutent uniquement sur `schedule` et `workflow_dispatch`, avec `LIVE_NETWORK=1`. Les tests LLM lisent `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` et `vars.LLM_MODEL`, et sont ignorés avec une explication si l’un d’eux est manquant. Le test de navigateur `@live` appelle la véritable API Carbon Intensity, qui ne nécessite aucune clé. Les demandes de fusion ne nécessitent jamais de secrets et n’appellent jamais de services réels.
- La tâche docsify génère le PDF des leçons (`npm run convert`) et enregistre l’artefact `english-course-pdf` pendant 30 jours. Le [PDF versionné](../../pdf/readme.pdf) ne nécessite pas de connexion et n’expire pas.

Pour savoir comment exécuter les tests localement et ajouter une leçon : [`tests/README.md`](tests/README.md) et la nouvelle section « CI et tests » de [CONTRIBUTING.md](CONTRIBUTING.md).

## Matrice de couverture des workflows

### Avant

Le seul workflow qui touchait au contenu des leçons était `links.yml`. Il s’exécute chaque semaine, pas sur les demandes de fusion, et vérifiait aussi toutes les traductions ; une exécution prenait donc environ 1 h 27 min. Aucun workflow n’installait, ne construisait, ne vérifiait avec un linter ou ne testait de leçon.

| Leçon / unité | Génération | Test | Vérification avec un linter | Vérification des liens | Déclenché par une PR | Fichier du workflow | État de la dernière exécution |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (racine) | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | ✅ réussite, 2026-12-06 ([exécution 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | s.o. | s.o. | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 2-js-basics | s.o. | s.o. | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 3-terrarium | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 4-typing-game | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 5-browser-extension | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 6-space-game | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 8-code-editor | s.o. | s.o. | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 9-chat-project | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| 10-ai-framework-project | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |
| Git-Basics | s.o. | s.o. | ❌ | hebdomadaire | ❌ | links.yml | idem |
| quiz-app | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml ; le workflow SWA ne s’est jamais exécuté | 0 exécution |
| memory-game | ❌ | ❌ | ❌ | hebdomadaire | ❌ | links.yml | idem |

### Après

Toutes les lignes utilisent `lesson-ci.yml` → `_lesson-ci.yml`. Les éléments de preuve originaux de GitHub/act proviennent de la [première exécution complète après la migration du fournisseur](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). L’[exécution de remédiation](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) teste le code mis à jour. La vérification hebdomadaire des liens externes est distincte de ces tâches liées aux leçons.

| Leçon / unité | Type | Génération | Test | Vérification avec un linter | Vérification des liens | Déclenché par une PR | Dernière exécution |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (racine) + `npm run convert` (PDF) | 3 Playwright | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | contenu | s.o. | s.o. | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | contenu | s.o. | s.o. | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | statique | s.o. (pas de génération) | 1 Playwright | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | statique | s.o. (pas de génération) | 2 Playwright | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extension | `npm ci` + génération webpack (démarrage et solution) | 3 Playwright (MV3 décompressée), +1 en production | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | statique | s.o. (pas de génération) | 12 Playwright | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint, Prettier + markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | contenu | s.o. | s.o. | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | installation pip | 8 pytest + 2 Playwright (+1 en production) | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | installation pip | 3 pytest (+3 en production) | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| git-basics | contenu | s.o. | s.o. | markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + markdown | hors ligne | ✅ | ✅ GitHub ; act en a initialement testé 7 |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | hors ligne | ✅ | ✅ GitHub, ✅ act |

Les sous-leçons 1 à 4 de 7-bank-project et les leçons 1 à 3 de 5-browser-extension ne contiennent que du contenu. Elles sont couvertes par les vérifications markdown et de liens de leur leçon ; le code exécutable se trouve dans `api/`, `solution/` et `start/`.

## Inventaire des workflows

| Workflow | Objectif | Modifications des actions | Autorisations | État |
|---|---|---|---|---|
| `_lesson-ci.yml` | Tâche réutilisable d’installation, de vérification avec un linter, de génération et de test pour une leçon | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (toutes épinglées à un SHA, environnement d’exécution node24) | `contents: read` | **Ajouté** |
| `lesson-ci.yml` | Sélectionne les leçons modifiées, exécute la matrice, ajoute les vérifications natives/backend et de conteneur, et publie le résumé sur chaque PR | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2 ; les tâches natives réutilisent setup-node/setup-python épinglés | `contents: read` ; `pull-requests: read` sur `changes` uniquement | **Ajouté** |
| `links.yml` | Vérification hebdomadaire des liens externes ; ouvre un ticket uniquement lorsque les tickets sont activés | checkout v4.4.0 → v7.0.1 ; create-issue-from-file v5.0.1 → v6.0.0 ; lychee-action v2.9.0 inchangé. Extraction partielle limitée à l’anglais, `--root-dir`, délai maximal de 30 min. Les liens non résolus font échouer l’exécution, même sur les forks. | était uniquement `issues: write` au niveau de la tâche → `contents: read` au niveau supérieur, tâche `contents: read` + `issues: write` | **Rapports corrigés** ; les problèmes externes persistent |
| `lock.yml` | Verrouille les tickets fermés | `OSDKDev/lock-issues` v1.1 (environnement d’exécution node12, non maintenu) → `gh issue lock` avec l’interface de ligne de commande GitHub préinstallée | aucune auparavant (paramètre par défaut du dépôt) → `{}` au niveau supérieur, tâche `issues: write` | **Corrigé** |
| `stale.yml` | Marque les tickets et PR obsolètes | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | auparavant uniquement au niveau de la tâche → `{}` au niveau supérieur, tâche `issues`/`pull-requests: write` | **Corrigé** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Déploie quiz-app sur Azure SWA | — | aucune auparavant | **Supprimé.** Son seul déclencheur était `workflow_dispatch`, mais `if` de sa tâche exigeait un événement `push` ou `pull_request` ; il ne pouvait donc jamais s’exécuter (0 exécution au total). Il utilisait aussi checkout v3. La CI des leçons génère et teste maintenant quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | Ticket quotidien de statut d’agent gh-aw ; planification quotidienne et déclenchement manuel, sans filtres de chemin ; tâches d’activation, d’agent, de détection, de safe_outputs et de conclusion | Workflow généré et sa source supprimés, y compris son action download-artifact obsolète pour Node 20 | `{}` au niveau supérieur, autorisations de lecture de l’agent, safe outputs `issues: write`, et conclusion `discussions`/`issues`/`pull-requests: write` auparavant → supprimés | **Supprimé.** L’[exécution 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) a échoué le 2026-12-08 : « L’action “Exécuter l’interface de ligne de commande GitHub Copilot” a dépassé le délai de 20 minutes », puis l’artefact `agent-output` manquait. Ce workflow de rapport facultatif ne fournissait aucune couverture de génération ni de test des leçons. |
| `curriculum-build-validation.yml` | Ajouté en amont dans [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) pendant que cette branche était ouverte. Pour les PR qui touchent quiz-app, memory-game ou l’extension, il génère à nouveau chaque bundle de production et vérifie le résultat avec `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 et Node 22.23.5 → 26, pour correspondre aux autres workflows et aux champs `engines` | `contents: read` (inchangé) | **Corrigé.** Les 10 exécutions en amont du 2026-12-09 ont échoué, y compris celle de la PR #1982 : le `src/index.js` de l’extension de démarrage ne contient que des commentaires pour les apprenants, donc webpack génère un `dist/main.js` vide et la vérification de contenu non vide échoue. La ligne de démarrage définit maintenant `allow-empty`, ce qui exige toujours que la génération recrée le fichier. Cela chevauche la CI des leçons, qui génère également ces unités et les teste dans un navigateur. |
| `.github/dependabot.yml` | Mises à jour hebdomadaires | **Ajouté :** github-actions ; npm pour `/`, l’extension `start` et `solution`, bank `api`, `memory-game`, `quiz-app` et `tests` (versions mineures et correctifs regroupés ; alias CDN et versions majeures de docsify ignorés) ; pip pour `tests/python` ; devcontainers. Délai de refroidissement de 7 jours. | n/a | **Ajouté** |

Tous les workflows passent actionlint 1.7.12 avec shellcheck.

### Pourquoi l’automatisation quotidienne du statut a été supprimée

L’exécution en amont indiquée ci-dessus a été vérifiée à nouveau le 2026-12-09. Elle a échoué après 21 minutes et 58 secondes, avec un délai d’expiration de 20 minutes pour Copilot CLI et une erreur en aval liée à un artefact manquant. Elle a également signalé des entrées `depth` invalides pour checkout et une action Node 20 obsolète. Son objectif était de créer un ticket de statut rédigé par l’IA, et non de valider le contenu du programme pédagogique.

`.github/workflows/daily-repo-status.lock.yml` et `.github/workflows/daily-repo-status.md` ont été supprimés. Conserver la source Markdown permettrait à un `gh aw compile` ultérieur de régénérer la planification défectueuse. La suppression met fin aux échecs récurrents sans deviner un délai d’expiration plus long, sans exiger `COPILOT_GITHUB_TOKEN`, ni remplacer la fonctionnalité de rapport par une implémentation non vérifiée. La CI des leçons et les workflows de liens, d’éléments obsolètes et de verrouillage des tickets sont conservés.

Après la suppression, les cinq définitions de workflow restantes ont toutes passé actionlint avec shellcheck, le rapport a passé markdownlint et une recherche dans `.github/workflows` n’a trouvé aucune référence restante à l’automatisation supprimée. Aucun code d’apprenant ni fichier de traduction n’a été modifié dans cette réparation.

Il s’agit d’une suppression, et non d’une réparation réussie de l’ancien workflow. Les exécutions historiques ayant échoué restent visibles, et la planification quotidienne en amont se poursuit jusqu’à ce que la suppression soit fusionnée dans `main`. Aucune branche par défaut n’a été poussée et aucun paramètre de workflow du dépôt n’a été modifié. La réintroduction de rapports de statut facultatifs générés par l’IA devrait faire l’objet d’une modification de maintenance distincte et validée.

## Tableau des versions

Les valeurs « Latest » ont été relevées le 2026-12-09 :

| Source | Méthode de consultation |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (entrée la plus récente avec `lts` défini ; l’entrée la plus récente hors préversion correspond à la même version) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | le tag de publication GitHub de chaque action a été résolu en SHA de commit |
| **devcontainer** | le manifeste devcontainers/images et les tags `ghcr.io/devcontainers/features` |

### Environnements d’exécution et environnement

| Composant | Avant | Maintenant | Dernière version disponible | Source |
|---|---|---|---|---|
| Node.js (CI `node-version`) | aucune CI des leçons | `26` | 26.15.0 « Lithium », LTS active, publiée le 2026-12-07 | nodejs.org |
| Node `engines` (démarrage/solution de l’extension) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (API bancaire) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, tests) | aucun | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | aucune CI des leçons | `3.15` (Linux) ; `3.12` (matrice de backends natifs) | 3.15.3 | manifeste python-versions |
| Python (fichiers README des leçons) | non indiqué | 3.12 ou version ultérieure ; inclut des environnements virtuels spécifiques au shell | 3.15.3 | manifeste python-versions |
| Image du conteneur de développement | `universal:2` | `universal:6` | 6.1.16 | manifeste devcontainers/images |
| Fonctionnalité Node du conteneur de développement | aucune | `node:2` avec `version: 26` (Node 26.15.0, npm 11.21.3 vérifiés) | fonctionnalité 2.1.2 | tags ghcr.io ; compilation de `@devcontainers/cli` 0.92.0 sur `base:noble` |
| Extensions du conteneur de développement | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot a été intégré à Copilot Chat début 2026 ; Azure Account a été déprécié en janvier 2025 | blog VS Code du 2025-11-04 ; README de vscode-azure-account |
| Manifeste de l’extension de navigateur | MV3 | MV3 (aucune modification nécessaire) | MV3 est la version actuelle du manifeste de Chrome | Documentation des extensions Chrome (developer.chrome.com est bloqué depuis l’environnement isolé, donc la page n’a pas été consultée à nouveau à cette date) |

La première vérification locale a utilisé `base:noble` car l’hôte manquait d’espace disque. Le [travail sur le conteneur de développement hébergé](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) a ensuite construit et démarré la configuration réelle `universal:6` et vérifié Node 26 et `gh` à l’intérieur.

### Paquets npm

| Composant | Avant | Maintenant | Dernière version disponible | Source |
|---|---|---|---|---|
| express (API bancaire) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (API bancaire, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Blocage : la dépendance homologue `eslint` de eslint-plugin-react est `^3 … ^9.7` | npm |
| prettier (API bancaire) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (extension) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (extension) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (extension) | ^1.15.0 | supprimé (première série : ^1.22.0). L’extension utilise désormais `fetch` intégré. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, site racine) | `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js` sans version. Dans docsify 5.x, `lib/` contient une version 4.13.1 héritée, de sorte que le site exécutait le code docsify 4 | `docsify@5.1.0/dist/docsify.min.js`, épinglé avec SRI (première série : version 4.13.1 épinglée) | 5.1.0 | dist-tags npm `docsify` et archive tar 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (flottant) | version 0.9.0 épinglée avec SRI | 0.9.0 | npm |
| docsify-to-pdf (dépendance de développement à la racine) | 0.0.5 | supprimé : remplacé par `scripts/build-pdf.mjs` | 0.0.5, dernière publication le 2020-04-03 (non maintenu) | npm |
| marked (racine, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (racine, PDF) | — | 1.65.2 (version exacte, identique à `tests/`, donc les deux utilisent la révision Chromium 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 et trois versions 6.x | 7.3.1 depuis jsDelivr, correspondant au miroir npm et à SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [publication](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Serveur statique bancaire | lite-server 2.6.1 | http-server avec prise en charge de repli SPA | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Paquets Python, modèle d’IA et actions

| Composant | Avant | Maintenant | Dernière version disponible | Source |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | non épinglés dans les README | README inchangés ; la CI épingle 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | identique | PyPI |
| langchain / langchain-openai / requests | non épinglés | la CI épingle 1.5.3 / 1.8.8 / 2.34.2 | identique | PyPI |
| Point de terminaison et modèle d’IA (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. Les README présentent Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) et Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models entièrement retiré le 2026-07-30 | journal des modifications GitHub, 2026-07-01 ; point de terminaison Foundry `/openai/v1` et `gpt-5-mini` : langchain-ai/langchain-azure `libs/azure-ai/README.md` ; `gemma4` : ollama/ollama `README.md`, et `gemma4:e4b` dans son `integration/reg_release_test.go` (tous consultés le 2026-12-09) |
| API de données carbone (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (la résolution DNS ne fonctionne plus) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}` : gratuite, sans clé, CORS (`access-control-allow-origin: *`), CC BY 4.0. Exemple de zone `SW1A` | Electricity Maps, le successeur de CO2 Signal, nécessite un forfait payant ou un essai de 14 jours | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), consulté le 2026-12-09 ; réponses en direct d’un exécuteur GitHub le 2026-12-09 |
| Outils de test (nouveaux) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | identique | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | publications GitHub |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | publications GitHub |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | publications GitHub |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | Versions GitHub |
| OSDKDev/lock-issues | v1.1 (node12) | supprimée (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | idem | Versions GitHub |

## Résultats par échantillon

« Avant » désigne le résultat sur `main` à `93b9967a`. L’installation et la compilation ont été lancées depuis un dossier vierge. Les vérifications du navigateur sont les spécifications Playwright dans [`tests/specs/`](../../tests/specs).

| Chemin | Installation | Compilation | Exécution | Vérification du navigateur | Avant → après, et problème rencontré |
|---|---|---|---|---|---|
| `index.html` + `docs/` (site docsify) | racine `npm ci` : ❌ EINTEGRITY → ✅ | PDF des leçons : `npm run convert` ✅ (24 leçons, 449 pages) | ✅ | 3/3 ✅ | ❌ → ✅. Un `<link>` Google Fonts avant `<!DOCTYPE>` forçait le mode quirks. Une balise HTML dans la configuration `<script>` empêchait `window.$docsify` (nom, barre de navigation, alias) de s’exécuter. Les 18 liens de la barre de navigation non anglophones ouvraient la page 404. docsify n’était pas épinglé (maintenant 5.1.0 `dist/` avec SRI). L’outil PDF a été remplacé (audit npm racine : 17 → 0). |
| `3-terrarium/solution` | s.o. | s.o. | ✅ | 1/1 ✅ (les plantes se chargent, glisser dans le bocal) | ✅ → ✅. SRI ajouté à Font Awesome. README : alternative Windows à `touch`. |
| `4-typing-game/solution` | s.o. | s.o. | ✅ | 2/2 ✅ (jouer deux fois, message de lettre incorrecte) | ❌ → ✅. Espaces réservés `<body>`/`<h1>` et `...existing code...` dupliqués ; la saisie restait désactivée après la première partie. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (chargement décompressé, fenêtre contextuelle affichée) | ✅ → ✅. Audit npm : 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (la fenêtre contextuelle s’affiche et présente les données carbone d’une API simulée ; message convivial lorsque l’API rejette le code postal) + 1 test `@live` contre l’API réelle | ❌ → ✅. `calculateColor is not defined` dans le bundle en mode strict, donc l’envoi ne faisait rien. Audit npm : 8 → 0. L’API CO2 Signal appelée n’existe plus : le projet utilise maintenant l’API gratuite Carbon Intensity, `fetch` au lieu d’axios, et `host_permissions` uniquement pour cet hôte au lieu de `<all_urls>`. La documentation de l’API donne `SW1` comme exemple, mais l’API en production le rejette (400 « No postcode match can be found ») ; les leçons utilisent `SW1A`, qui fonctionne. |
| `6-space-game/2-drawing-to-canvas/solution` | s.o. | s.o. | ✅ | ✅ (héros et ennemis dessinés) | ❌ → ✅. `<script src="app.js">` manquait, le canevas restait donc vide. L’étoile utilisait une police qui ne s’affichait jamais. |
| `6-space-game/{3,4,5,6}-*/solution` et tous les projets de démarrage `your-work` | s.o. | s.o. | ✅ | 10/10 ✅ (affichage, les touches fléchées déplacent le héros, fin et redémarrage du jeu) | ✅ → ✅. |
| `6-space-game/solution` (amélioré) | s.o. | s.o. | ✅ | 1/1 ✅ (démarre, réagit aux touches, se met en pause) | ❌ → ✅. Un hachage SRI incorrect bloquait Font Awesome ; le manifeste et 3 fichiers mp3 renvoyaient 404 ; `<style>` se trouvait hors de `<head>`. |
| `7-bank-project/api` | `npm ci` : ❌ (fichier de verrouillage invalide) → ✅ | s.o. | ✅ | `npm test`, inscription/connexion API/transaction et CORS ✅ | Express 5, ESLint 10, audit : 5 → 0. `npm run lint` impose maintenant la vérification Prettier réussie. |
| `7-bank-project/solution` (frontend) | s.o. | s.o. | ✅ | Inscription, connexion, actualisation de `/dashboard`, vérification du nom du compte, ajout d’une transaction et gestion d’un utilisateur inconnu ✅ | Utilise l’API pédagogique, pas une base de données de comptes dans le stockage local. Suppression des gestionnaires de formulaire en double, du sélecteur de thème inactif et de l’icône Amount propre à la devise. |
| `9-chat-project/solution/backend/python` | pip ✅ | s.o. | `python api.py` : ❌ code de sortie 3 → ✅ | 8 tests pytest ✅ (LLM simulé par un serveur factice local) | ❌ → ✅. `uvicorn.run(app, reload=True)` se termine ; `.env` n’a jamais été chargé. Deuxième série : le point de terminaison GitHub Models retiré a été remplacé par les paramètres `LLM_*`, et les paramètres d’échantillonnage facultatifs ne sont envoyés que s’ils sont définis (les modèles de raisonnement les rejettent). |
| `9-chat-project/solution/frontend` | s.o. | s.o. | ✅ | 2/2 ✅ (envoyer un message, réponse affichée ; Entrée ; message vide rejeté) | ❌ → ✅. `BASE_URL` était l’URL Codespace d’un contributeur avec une barre oblique finale. Un manifeste manquant renvoyait 404. |
| `10-ai-framework-project/code/python` | pip ✅ | s.o. | ✅ contre le serveur factice | 3 tests pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. Le point de terminaison GitHub Models codé en dur est retiré, il échouait donc pour les apprenants. Les scripts lisent maintenant `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL`. |
| `quiz-app` | `npm ci` : ❌ ERESOLVE → ✅ | `vite build` ✅, entrée de 95,29 kB au lieu de 777,21 kB | ✅ | 8/8 ✅ : intégrité des données, achèvement, lien profond, correspondances régionales, repli en anglais, exactement un fragment de langue persan et contenu RTL | Les 16 fichiers de langue sont disponibles dans une extraction partielle. Le navigateur ne télécharge que celui sélectionné. Aucun avertissement de fragment trop volumineux ni vidage de débogage. Audit : 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, aucun téléchargement de police ni avertissement de racine déduite | ✅ | 4/4 ✅ (plateau initial, victoire, clic sur une paire déjà associée, taille de grille impaire) | `next dev` servait le jeu sans créer `AGENTS.md`. Conserve ESLint 9 dans les plages de versions homologues prises en charge par les plugins. Audit : 18 → 0. |

Les leçons composées uniquement de contenu passent le lint Markdown et la vérification des liens hors ligne :
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- les sous-leçons bancaires
- les leçons d’extension 1–3

Deux problèmes Markdown ont été corrigés :
- Sur GitHub, les tableaux de deux leçons bancaires perdaient toute leur deuxième colonne (MD056).
- Six captures d’écran de Git-Basics n’avaient pas de texte alternatif (MD045).

### Commandes dans les fichiers README sur Windows, macOS et Linux

| Commande du README | Problème | État |
|---|---|---|
| `3-terrarium/1-intro-to-html` : `touch index.html` | Échoue dans PowerShell et l’invite de commandes | **Corrigé** (alternative Windows ajoutée) |
| `9-chat-project` : activation de venv | Affichait uniquement `source ./venv/bin/activate` | **Corrigé** : Bash `source`, PowerShell `Activate.ps1`, invite de commandes `activate.bat` |
| `9-chat-project`, `10-ai-framework-project` : `export LLM_…=…` | Réservé à Bash | **Corrigé** : PowerShell (`$env:LLM_…`) indiqué à côté de chaque commande, et option de fichier `.env` |
| `9-chat-project`, `10-ai-framework-project` : `python -m venv` | Sur de nombreux systèmes macOS et Linux, la commande est `python3` | **Corrigé** : `python3 -m venv` ou `py -3 -m venv` sous Windows ; `python -m pip` après l’activation |

La matrice de la PR s’exécute sous Linux. Les exécutions complètes hebdomadaires/manuelles installent et exécutent également les tests de l’API bancaire et les leçons 9–10 simulées sur Windows et macOS natifs. Cela teste les backends, et non chaque commande shell illustrative ou navigateur sur ces systèmes d’exploitation.

## Sécurité

### npm audit (total, faible / modéré / élevé / critique)

Les sept fichiers de verrouillage npm ont été revérifiés le 2026-12-09 après la mise à niveau des icônes : **0 résultat** dans chacun des suivants : racine, projet de démarrage d’extension, solution d’extension, API bancaire, quiz, jeu de mémoire et tests. Il s’agit d’un audit du registre, et non d’un accès aux alertes Dependabot privées de Microsoft.

| Paquet | Avant | Après | Remarques |
|---|---|---|---|
| racine (outils PDF) | 17 (1 / 5 / 11 / 0) | **0** | Tous les résultats provenaient de docsify-to-pdf 0.0.5 (Puppeteer 1.x), de ses dépendances docsify-cli 4.4.4 et docsify 4, et `npm audit fix` aggravait la situation. docsify-to-pdf a été remplacé par `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | dont un résultat critique dans next |
| `tests` (nouveau) | — | **0** | Le deuxième audit a détecté 6 résultats (4 / 1 / 1 / 0) : l’alias `cdn-docsify-4.13.1` tirait marked 1.2.9 (trois avis ReDoS, p. ex. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), et markdownlint-cli2 tirait katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), corrigé dans la version 0.18.2). Le site et l’alias sont passés à docsify 5.1.0 (marked 18), et une entrée npm `overrides` épingle katex 0.19.1 en attendant que micromark-extension-math l’autorise. |

### Permissions des workflows

| Workflow | Avant | Après |
|---|---|---|
| links.yml | tâche `issues: write` | `contents: read` au niveau supérieur ; tâche `contents: read`, `issues: write` |
| lock.yml | **aucun bloc** (jeton par défaut du dépôt) | `{}` au niveau supérieur ; tâche `issues: write` |
| stale.yml | tâche `issues`, `pull-requests: write` | `{}` au niveau supérieur ; tâche inchangée |
| déploiement SWA | **aucun bloc** | supprimé |
| daily-repo-status | `{}` au niveau supérieur ; autorisations de lecture de l’agent ; sorties sécurisées `issues: write` ; conclusion `discussions`/`issues`/`pull-requests: write` | workflow généré et source supprimés, y compris la dépendance au secret Copilot et les autorisations d’écriture |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` pour paths-filter) |

Autres mesures de renforcement :
- Aucun workflow n’a besoin d’un secret sur les demandes de tirage.
- Tous les checkouts des workflows modifiés utilisent `persist-credentials: false`.
- Toutes les références aux actions utilisent un SHA complet.
- Le `host_permissions` de l’extension de navigateur est passé de `<all_urls>` à `https://api.carbonintensity.org.uk/*` uniquement.

### Intégrité des sous-ressources

Chaque `<link>`/`<script>` CDN épinglé dans le HTML anglais possède maintenant `integrity` et `crossorigin`.

Le site docsify charge `docsify@5.1.0/dist/docsify.min.js`. Le `lib/docsify.min.js` du paquet indique la version 4.13.1 : il s’agit d’une compilation héritée v4 qui inclut encore l’ancienne version de marked ; épingler la version 5.1.0 avec le chemin `lib/` satisferait `npm audit` sans supprimer le code vulnérable. Les captures d’écran de la page d’accueil et d’une leçon avec les versions 4.13.1 et 5.1.0 sont identiques, sauf que docsify 5 ne masque plus la première ligne du contenu sous la barre de navigation. Le CSS de Google Fonts est volontairement laissé sans SRI : il varie selon le navigateur, donc aucun hash fixe ne peut correspondre. Aucune bibliothèque retirée n’est chargée depuis des CDN.

## Liens morts trouvés

Fichiers anglais uniquement. Liens locaux (d’un fichier à l’autre) : **0 liens brisés**, vérifiés avec lychee 0.24.2 `--offline` avec `--include-fragments` dans la documentation.

| Lien | Emplacement | Statut |
|---|---|---|
| `/translations/<lang>/README` (18 entrées de la barre de navigation) | `docs/_navbar.md` | **Corrigé** : chaque entrée non anglaise ouvrait la page 404 de docsify |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` lignes 27, 133 | 404 (GitHub Models retiré). **Corrigé** : remplacé par Microsoft Foundry et la configuration d’Ollama |
| `https://models.github.ai/inference` | README 9-chat (×6), `llm.py` ; README 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | Service retiré le 2026-07-30 ; le DNS ne résout pas le nom. **Corrigé** : remplacé par `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` lignes 412, 420 ; `solution/src/index.js` ligne 37 | Le DNS ne résout pas le nom. Son successeur, Electricity Maps, nécessite une formule payante ou un essai de 14 jours. **Corrigé** : remplacé par l’API gratuite Carbon Intensity |
| Séries `channel9.msdn.com` JavaScript et Node.js | Index du cours | **Remplacées** par les émissions correspondantes sur Microsoft Learn. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` ligne 56 (badge Open in VS Code, problème #1587) | Aucun enregistrement DNS depuis un exécuteur GitHub. **Corrigé** : `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | leçon 1-1 ligne 668 | 404. **Corrigé** : `docs.kde.org/stable_kf6/…` (200 ; `stable5` renvoie aussi 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | leçon 1-3 ligne 78 | 404 en raison de `/` avant `?`. **Corrigé** : barre oblique supprimée (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` ligne 956 | 404. **Corrigé** : `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` ligne 654 | 404 après le changement de marque de Nomensa. **Corrigé** : guide sur la structure sémantique de WebAIM (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | devoir de la leçon 5-2 | L’API Numbers renvoie 404 sur tous les chemins ; le certificat de Quotable a expiré. **Corrigé** : Useless Facts API et DummyJSON Quotes, toutes deux gratuites et sans clé (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | leçon 5 (5 fichiers), `tests/` | Délai dépassé ou connexion réinitialisée lors de trois vérifications par exécuteur le 2026-12-09. **Corrigé** : la documentation officielle est hébergée sur GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | Bloc « Other courses » généré | **Atténué**, mais pas corrigé à la source : un lien direct vers [le cours IoT](https://github.com/microsoft/IoT-For-Beginners) précède maintenant le bloc. Le responsable du raccourci doit réparer la redirection. |
| `…/stargazers/`, `…/watchers/` | Badges de la racine | 404 lorsque l’on est déconnecté. Le correctif relève de [l’amont #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968) ; il doit être fusionné après la revue habituelle plutôt que de remplacer le travail du contributeur. |
| `docs.microsoft.com` | Programme d’études en anglais et consignes de sécurité | Références migrées vers Microsoft Learn, notamment `/training/` et les chemins Chromium DevTools. Les URL historiques de ce rapport sont des éléments de preuve, pas des instructions pour les apprenants. |

La première vérification par exécuteur a signalé 29 erreurs sur 1 007 occurrences. La [vérification après #1988](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) a signalé 24 erreurs et un délai dépassé. La [première vérification de correction](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) a signalé 22 erreurs et un délai dépassé sur 1 054 occurrences ; aucune des URL Microsoft Learn migrées ne figurait dans ses erreurs. La [vérification suivante](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) est passée à 16 erreurs et aucun délai dépassé après l’ajout de liens directs vers le téléchargement de Node.js, le vérificateur d’IBM et les guides MDN. Elle a aussi détecté une 404 sur la page de remplacement consacrée à l’histoire du CERN, qui a ensuite été remplacée par l’article de MDN sur les origines du Web.

Sur les forks où les problèmes sont désactivés, le workflow ignore la création de problèmes, publie ses résultats dans le résumé et échoue si des liens restent introuvables. Aucune liste d’autorisation n’a été ajoutée pour les réponses 403 ou 429. Les citations de tiers restantes, les démos interactives et les boutons de déploiement Azure sont conservés : un refus automatisé ne prouve pas qu’ils ne fonctionnent pas pour un apprenant, ni qu’ils fonctionnent.

## Décision concernant les 16 constatations de validation

**11 corrigées, 4 atténuées, 1 nécessitant l’intervention d’un administrateur du dépôt.** « Corrigé » signifie que le défaut signalé a été corrigé sur cette branche. « Atténué » signifie que les apprenants disposent d’une solution de rechange testée, mais que le service concerné ou la restriction liée à la dépendance existe toujours. Ces chiffres concernent les 16 constatations d’origine, et non le nombre de problèmes GitHub ni le nombre de liens externes.

| # | Constatation | Statut | Modification et éléments de preuve |
|---|---|---|---|
| 1 | Coût du fournisseur de modèles et matériel | Atténué | L’[exercice d’écho local](10-ai-framework-project/solution/README.md#practice-without-a-model) ne nécessite ni compte ni téléchargement de modèle. Il met en pratique les messages, pas la génération réelle de langage. Les deux projets prennent toujours en charge Foundry et Ollama ; la suite simulée couvre les appels d’outils sans que personne ait à payer. |
| 2 | Les données sur le carbone ne couvrent que la Grande-Bretagne | Atténué | La [présentation de l’extension](5-browser-extension/README.md) distingue maintenant les émissions prévues de la consommation des ménages. Les apprenants, où qu’ils se trouvent, peuvent comparer `SW1A` et `RG41` sans fournir d’adresse ni payer pour une clé. Aucune affirmation selon laquelle les données couvrent le monde entier. |
| 3 | Instructions de projet manquantes ou incohérentes | Corrigé | La solution d’IA exécute maintenant les véritables scripts ; le guide mémoire explique le tableau ; le guide de saisie utilise `index.js` et `index.css` de la solution. Les guides du jeu spatial ont été corrigés dans #1989. |
| 4 | PDF publié daté de 2021 | Corrigé | Remplacement du [PDF versionné](../../pdf/readme.pdf) : 24 leçons principales, 449 pages. Chromium a vérifié les 44 illustrations locales ; 13 aperçus distants sont devenus des liens vidéo cliquables et descriptifs. La CI génère un nouvel artefact téléchargeable et échoue si des images sont manquantes. |
| 5 | Configuration de Python et différences entre systèmes d’exploitation | Corrigé | Ajout de Python 3.12 comme version minimale, de lanceurs propres à chaque plateforme et des étapes d’activation. La CI native installe et teste l’API bancaire et les deux projets Python sans véritable clé. |
| 6 | Commandes bancaires inactives et devise trompeuse | Corrigé | Suppression du bouton inactif ; les couleurs respectent toujours les préférences du système. Le tableau de bord affiche l’utilisateur réel du compte et indique Amount sans présumer d’une devise. Le test du navigateur se connecte et actualise le tableau de bord. |
| 7 | Mise à niveau majeure de Font Awesome | Corrigé | Les sept points d’entrée HTML anglais et le devoir sur le CV utilisent le même CSS/SRI 7.3.1. Les 62 classes d’icônes référencées existent dans la feuille de style épinglée. Le test du canevas exige une police v7 solid correspondante, et non un simple glyphe de repli. |
| 8 | Persan manquant, bundle de quiz chargé d’emblée et état inutilisé | Corrigé | Les 16 paramètres régionaux sont chargés à la demande. Le test du persan vérifie la question réelle, le sens RTL et une requête de paramètre régional. La taille du point d’entrée est passée de 777.21 à 95.29 kB ; le plus gros fragment linguistique faisait 74.06 kB. |
| 9 | Avertissement à la racine de Next, guide généré et dépendances homologues d’ESLint | Atténué | Le jeu a maintenant une racine explicite, aucune police en ligne au moment de la compilation et aucun `AGENTS.md` généré lors d’un véritable lancement de `next dev`. Conservez ESLint 9 jusqu’à ce que `eslint-plugin-react`, `eslint-plugin-import` et `eslint-plugin-jsx-a11y` déclarent la prise en charge d’ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 et anciens domaines Microsoft Docs | Corrigé | Remplacement des deux références à Channel 9 et des liens vers les anciens domaines dans les fichiers de cours en anglais. Voir [liens morts et vérifications externes restantes](#dead-links-found) ; les blocages HTTP ne sont pas comptés comme des réussites vérifiées. |
| 11 | Le traducteur peut régénérer des modèles clairsemés sans ancres | Atténué | Les données du quiz se trouvent dans `locales/` : les modèles clairsemés générés et ancrés les conservent tous les deux. La CI exclut uniquement les chemins générés et sélectionne toujours les modifications des données du quiz. Aucun bloc généré ni aucune traduction n’a été modifié. |
| 12 | Échecs du formateur bancaire | Corrigé | Mise en forme des deux fichiers d’API en échec. `npm run lint` vérifie maintenant ESLint et Prettier dans la CI. |
| 13 | Le script de test de l’extension échoue toujours | Corrigé | Suppression du code provisoire des deux paquets. La présentation renvoie vers les véritables tests de la fenêtre contextuelle Chromium décompressée et documente les prérequis de compilation. |
| 14 | Serveur de développement bancaire obsolète | Corrigé | Les deux guides utilisent `http-server` avec une solution de repli monopage. Le test de la solution utilise les mêmes options et vérifie que `/dashboard` est conservé après actualisation. |
| 15 | Règles de titre désactivées | Corrigé | Activation de MD001 et MD023 et correction des six fichiers signalés. Les 98 fichiers Markdown anglais suivis passent les règles élargies. |
| 16 | Paramètres en amont et vérification manuelle des liens | **Intervention d’un administrateur** | Le workflow externe a été déclenché. Toutes les PR indiquent maintenant `CI summary`, même si aucune leçon n’a été modifiée. Un responsable Microsoft doit vérifier la vérification obligatoire ainsi que les paramètres Dependabot d’alertes et de mises à jour de sécurité. Les points de terminaison de protection et d’alertes ont renvoyé HTTP 403 ; aucun paramètre n’a été modifié et aucune fermeture d’alerte n’est revendiquée. |

### Notes à l’intention des contributeurs utilisant act

act v0.2.99 présente trois problèmes avec ces workflows. Aucun ne se produit sur les exécuteurs GitHub.

- `actions/upload-artifact` v7 échoue avec le serveur d’artefacts de act (champ `mime_type` inconnu ; `sig` sans remplissage). Le correctif est une modification de deux lignes dans act, qui n’a pas encore été intégrée en amont.
- En mode hôte (`-P ubuntu-latest=-self-hosted`), les tâches matricielles de workflow réutilisable s’exécutent simultanément même avec `--concurrent-jobs 1`, donc `playwright install --with-deps` peut entrer en conflit sur le verrou apt. Exécutez une leçon par invocation de act avec `--input lessons=<id>`.
- act n’exécute pas une tâche avec `if: always()` après l’échec d’une tâche `needs` ; le résumé CI n’apparaît donc que pour les exécutions réussies. Sur GitHub, il s’exécute toujours.

## Deuxième série : principaux risques

Après le premier rapport, les cinq problèmes ouverts présentant les risques les plus élevés ont été corrigés sur la même branche.

| Risque | Modification effectuée | Vérifié par |
|---|---|---|
| GitHub Models, utilisé par les leçons 9 et 10, a été retiré le 2026-07-30 | `llm.py` et les trois scripts de la leçon 10 lisent `LLM_BASE_URL`, `LLM_API_KEY` et `LLM_MODEL` et affichent un message clair lorsqu’un élément manque. Le `call_llm` de la leçon 9 envoie `temperature`, `max_tokens` et `top_p` uniquement lorsqu’ils sont définis, car les modèles de raisonnement les rejettent. Les README remplacent les étapes du jeton et du terrain de jeu par la configuration de Microsoft Foundry et d’Ollama, pour bash et PowerShell. Le `.gitignore` racine ignore `.env`. | 11 tests pytest avec un faux serveur OpenAI local ; 4 tests en direct lors des exécutions hebdomadaires et manuelles |
| L’API CO2 Signal utilisée par la leçon 5 n’existe plus | L’extension appelle la [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) gratuite avec `fetch` ; il n’y a donc ni clé API ni axios. La fenêtre contextuelle demande une zone de code postal britannique, enregistrée dans `regionName`. `host_permissions` ne couvre que cet hôte. Les leçons 1–3 ainsi que les fichiers README de présentation, de démarrage et de solution correspondent au code, et les deux captures d’écran de la fenêtre contextuelle ont été régénérées. | 2 tests de navigateur simulés, plus un test `@live` contre l’API réelle lors des exécutions hebdomadaires et manuelles. La première exécution réelle a échoué : l’exemple `SW1` de la documentation est rejeté par l’API en production. Une vérification effectuée depuis un exécuteur GitHub a montré que `SW1A`, `RG41`, `TF8` et 19 autres zones fonctionnent, tandis que `SW1` et `BT1`, en Irlande du Nord, ne fonctionnent pas ; les leçons utilisent donc désormais `SW1A` et le simulacre utilise une vraie réponse |
| « Cloner sans les traductions » ignorait les données du quiz | `quiz-app/src/assets/translations/` a été renommé en `locales/`, afin que les deux motifs, celui avec ancre et celui du traducteur sans ancre, le conservent. L’exception de chemin de CI pour l’ancien dossier a été supprimée. | Un clone partiel avec `'/*' '!translations' '!translated_images'` conserve les 17 fichiers de données du quiz, et quiz-app s’y compile ; tests de quiz-app : 7/7 |
| La solution bancaire ne correspondait pas aux leçons 2–4 | La solution appelle de nouveau l’API bancaire, comme l’enseignent les leçons, et ne conserve que `savedAccount` dans `localStorage`. Les formulaires de connexion et d’inscription étaient reliés deux fois, donc chaque soumission envoyait deux requêtes ; maintenant, elle n’en envoie qu’une. L’icône Pro invisible a été supprimée. | Tests bancaires : 4/4 : les données parviennent à l’API, le compte d’exemple `test` peut se connecter, et les utilisateurs inconnus voient l’erreur de l’API |
| L’outillage PDF à la racine présentait 17 problèmes signalés par npm audit | `docsify-to-pdf` et `docsifytopdf.js` ont été remplacés par `scripts/build-pdf.mjs` (avec prise en charge de Marked et Playwright), avec la même commande `npm run convert`. La CI des leçons génère le PDF dans la tâche docsify. | `npm audit` à la racine : 0. Exécution locale : 24 leçons, 449 pages, 57 images intégrées |

## Commits de la branche

| Commit | Modification |
|---|---|
| `15a179b9` fix(docsify) | configuration du site, mode standards, docsify épinglé |
| `da4d9c57` fix(4-typing-game) | balisage en double, rejouer |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, dépendances, moteurs |
| `68100be0` fix(6-space-game) | script de la leçon 2, SRI de Font Awesome, ressources manquantes |
| `a0ee0f7d` fix(7-bank-project) | fichier de verrouillage de l’API, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | inscription dans l’application de solution |
| `0bd07c01` fix(9-chat-project) | `python api.py`, URL du frontend |
| `b458db92` fix(quiz-app) | solution de repli pour la langue et données |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | guide de traduction, exemple de workflow |
| `e48b21e8` fix(memory-game) | clics sur les paires correspondantes |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | fichier de verrouillage |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | barre de navigation |
| `fefd3870` fix(docs) | tableaux bancaires, texte alternatif |
| `8dab9d74` test | infrastructure Playwright et pytest |
| `1b39c04e` ci | CI des leçons |
| `528828cb` ci | workflows existants |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI et tests |
| `da0cb08b` fix(readme) | motifs de sparse-checkout |
| `f0608119` ci(quiz-app) | exécuter la CI lorsque les données du quiz changent |
| `c901322e` docs(3-terrarium) | commande Windows |
| `98bdebb7` docs | rapport de validation |
| `0aa2734b` ci(daily-repo-status) | supprimer le workflow quotidien de rapport défectueux et sa source |
| `5890587b` fix(9-chat-project) | Microsoft Foundry ou Ollama à la place de GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | paramètres `LLM_*` |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tests) | `@live` tests de navigateur lors des exécutions hebdomadaires et manuelles |
| `682af5cc` fix(quiz-app) | données du quiz dans `locales/` |
| `6b61167b` fix(7-bank-project) | la solution utilise l’API bancaire |
| `d37ddec2` chore(root) | le script PDF remplace docsify-to-pdf |
| `31a8fc33` docs | mise à jour du rapport pour le deuxième cycle |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, une zone acceptée par l’API en production |
| `c9d339b6` docs | exécution finale et constat concernant SW1A |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | autoriser le bundle de démarrage vide, Node 26 |
| `141460f1` docs | correction de la validation de compilation du programme |
| (cycle de sécurité) fix(docsify-site) | la compilation docsify 5.1.0 `dist/` et une surcharge katex éliminent le problème d’audit `tests/` |
| (cycle de sécurité) fix(docs) | liens anglais morts détectés par la vérification des liens de l’exécuteur, y compris le badge VS Code (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->