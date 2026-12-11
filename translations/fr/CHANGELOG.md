# Journal des modifications

Ce journal met en évidence les changements qui affectent la façon dont les apprenants et les contributeurs utilisent le cours d’anglais. Pour l’audit détaillé, y compris les sources des dépendances et les résultats des tests, consultez le [rapport de validation](./VALIDATION_REPORT.md).

## Non publié

- Les questionnaires ne téléchargent désormais que la langue sélectionnée et affichent les questions en persan de droite à gauche. L’actualisation du tableau de bord de la banque de questions permet de garder le compte visible. Le jeu de mémoire se construit sans récupérer de polices.
- Actualisation du PDF téléchargeable des 24 leçons principales. L’intégration continue du cours enregistre également le PDF qu’elle génère. Mise à jour des ressources d’icônes, des noms de fichiers du jeu de dactylographie, des liens Microsoft Learn et des instructions de test de l’extension.
- Ajout d’un parcours d’entraînement sans compte ni téléchargement de modèle pour les projets d’IA, ainsi que d’une configuration Python propre à chaque shell. L’intégration continue complète teste désormais les backends sur Windows et macOS et construit le conteneur de développement configuré.

- Ajout d’une liste de contrôle facultative pour les études hebdomadaires et amélioration de la visibilité de l’éditeur de code et des deux projets d’IA depuis l’index du cours. Les cinq premières leçons renvoient désormais directement vers leurs propres questionnaires avant et après la leçon.
- Remplacement des instructions de jeu provisoires, réparation des exemples de code Markdown cassés et harmonisation du guide de configuration et de dépannage du chat avec la solution FastAPI.
- Mise à jour des [instructions destinées aux agents contributeurs](./AGENTS.md) et inclusion des modèles Markdown et GitHub des contributeurs dans les vérifications de la documentation du cours.

## 2026-12-09 — Validation du programme ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Ajout de vérifications des demandes de fusion pour chaque leçon et d’une exécution complète hebdomadaire. Le [guide de test](./tests/README.md) explique comment exécuter les mêmes vérifications localement.
- Passage de l’extension de navigateur à une recherche gratuite de l’intensité carbone sans clé pour la Grande-Bretagne. Les laboratoires d’IA prennent désormais en charge un point de terminaison compatible avec OpenAI, y compris Ollama en local.
- Connexion de la solution bancaire à l’API du cours, maintien de la disponibilité des données des questionnaires dans les extractions partielles et correction des interactions des jeux et questionnaires destinées aux apprenants.
- Remplacement du générateur de PDF, épinglage des ressources du site Docsify et mise à jour des dépendances. Les [résultats de l’audit](./VALIDATION_REPORT.md) consignent les constats au moment de la validation.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->