# Travailler sur le développement Web pour les débutants

Commencez par [l’index du cours](./README.md) et [les consignes de contribution](./CONTRIBUTING.md). Les 24 leçons principales sont classées dans la [barre latérale](./docs/_sidebar.md). L’éditeur de code, les projets d’IA, l’application de quiz et le jeu de mémoire ont chacun leur propre point d’entrée. Chaque projet est indépendant : un `npm ci` installe les outils PDF, pas tous les exemples.

## Modifier les sources utilisées par les apprenants

- Travaillez sur une branche. Lisez la leçon, son exercice et les dossiers de démarrage et de solution correspondants avant de modifier les consignes. Veillez à ce que les commandes, les noms de fichiers, les exemples de code et ce que voit l’apprenant restent cohérents.
- Gardez les leçons HTML, CSS et JavaScript exemptes de frameworks. Un dossier `your-work/` peut être volontairement incomplet ; ne le remplacez pas par la solution. Gardez les outils de test dans [`tests/`](./tests/README.md).
- Modifiez la source anglaise, **pas** les fichiers `translations/`, `translation/`, `translated_images/` générés ni les blocs marqués Co-op Translator. Les données de quiz sont différentes : [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) contient des entrées utilisées par l’application et doit rester disponible dans une extraction uniquement en anglais.
- Utilisez des liens relatifs vers le README ou l’élément multimédia réel de la leçon (respectez la casse). Ajoutez un texte alternatif aux images. Vérifiez les exemples délimités par des accents graves dans leur contexte prévu ; s’ils doivent figurer dans une fonction ou une classe, indiquez-le.
- Ne validez jamais d’identifiants. Utilisez le [serveur d’écho local](./10-ai-framework-project/solution/README.md#practice-without-a-model) pour les exercices et les tests ; les appels en direct sont facultatifs. N’exposez pas publiquement le serveur de développement d’un apprenant qui utilise des identifiants.

## Exécuter le projet concerné

Utilisez la version majeure de Node indiquée dans [le conteneur de développement](../../.devcontainer/devcontainer.json) et exécutez `npm ci` dans le projet qui contient le fichier de verrouillage. Ne supprimez pas les fichiers de verrouillage pour réparer une installation. Consultez les instructions liées pour connaître les prérequis et les étapes de première exécution.

| Projet | Où commencer |
| --- | --- |
| Site Docsify | Servez la racine du dépôt, pas `docs/`. Par exemple, exécutez `python -m http.server 3000 --bind 127.0.0.1` et ouvrez `http://127.0.0.1:3000/`. |
| Terrarium et jeu de dactylographie | Ouvrez le fichier `index.html` de la solution avec un serveur statique tel que VS Code Live Server. Aucune installation de paquet ni compilation nécessaire. |
| Jeu spatial | Dans [`6-space-game/solution`](./6-space-game/solution/README.md), exécutez `npm start`. Les leçons individuelles ont également leurs propres dossiers de démarrage et de solution. |
| Extension de navigateur | Dans [`5-browser-extension/solution`](./5-browser-extension/solution/README.md), exécutez `npm ci` et `npm run build`. Chargez `dist/` sans le compresser en mode développeur. Compilez `start/` séparément lorsque vous vérifiez le dossier de démarrage. |
| Banque | Démarrez l’[API](./7-bank-project/api/README.md) et servez le [frontend](./7-bank-project/solution/README.md) dans un deuxième terminal. Exécutez `npm test` dans `7-bank-project/api`. |
| Quiz et jeu de mémoire | Dans [`quiz-app`](./quiz-app/README.md) ou [`memory-game`](./memory-game/README.md), exécutez `npm ci`, puis `npm run dev`. Les deux disposent d’une compilation de production (`npm run build`). |
| Projets d’IA | Utilisez le [backend et le frontend de chat](./9-chat-project/solution/README.md) ou la [solution basée sur le framework d’IA](./10-ai-framework-project/solution/README.md). Définissez `LLM_BASE_URL`, `LLM_MODEL` et `LLM_API_KEY` uniquement pour le fournisseur choisi. |

## Avant d’ouvrir une pull request

Suivez [les instructions de test locales](./tests/README.md) pour l’unité concernée. [`tests/lessons.json`](../../tests/lessons.json) définit les fichiers qui déclenchent les tests de chaque leçon et les vérifications qui s’appliquent. Les leçons dont le contenu est uniquement textuel font l’objet d’une vérification Markdown et de liens locaux ; les unités exécutables font également l’objet des compilations et des tests applicables. Lorsque vous modifiez le comportement, utilisez la spécification existante de l’unité.

Pour ajouter une leçon, mettez à jour les liens du cours, le manifeste de test et les filtres du workflow comme indiqué dans [Ajouter un test pour une nouvelle leçon](./tests/README.md#add-a-test-for-a-new-lesson). La [vérification hebdomadaire des liens](../../.github/workflows/links.yml) consulte également des sites externes ; une requête bloquée ne prouve pas qu’une page a été supprimée. Consignez les changements visibles par les apprenants dans le [journal des modifications](./CHANGELOG.md). Décrivez dans la PR les changements effectués et les vérifications réalisées.

Pour actualiser le PDF du cours publié, exécutez `npm run convert` depuis la racine après avoir installé ses dépendances et Chromium pour Playwright. Validez `pdf/readme.pdf` avec les modifications correspondantes apportées aux leçons. Le générateur échoue si une illustration est manquante ; les miniatures vidéo liées sont imprimées sous forme de liens vidéo. Décrivez dans la PR les changements effectués et les vérifications réalisées.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->