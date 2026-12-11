# Contributions

Ce projet accueille les contributions et les suggestions. La plupart des contributions nécessitent que vous
acceptiez un contrat de licence de contributeur (CLA) déclarant que vous avez le droit de
nous accorder et que vous nous accordez effectivement les droits d’utiliser votre contribution. Pour plus de détails, consultez
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

Lorsque vous soumettez une demande de tirage, un bot CLA déterminera automatiquement si vous devez
fournir un CLA et annotera la PR en conséquence (p. ex., avec une étiquette ou un commentaire). Suivez simplement les
instructions fournies par le bot. Vous n’aurez besoin de le faire qu’une seule fois dans l’ensemble des dépôts utilisant notre CLA. Veuillez également essayer de nous expliquer pourquoi vous avez apporté cette modification, afin que nous comprenions mieux votre demande.

Ce projet a adopté le [Code de conduite pour les logiciels libres de Microsoft](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
Pour plus d’informations, consultez la [FAQ sur le Code de conduite](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
ou contactez [opencode@microsoft.com](mailto:opencode@microsoft.com) pour toute question ou remarque supplémentaire.

## CI et tests

Chaque leçon comporte des vérifications automatisées dans le [workflow CI des leçons](../../.github/workflows/lesson-ci.yml). Les leçons contenant uniquement du contenu font l’objet d’une vérification du lint Markdown et des liens locaux. Les projets exécutables font également l’objet des étapes d’installation, de compilation et de test qui s’appliquent : Chromium pour les interactions avec le navigateur, pytest pour les exemples Python et des tests d’API pour la banque. L’exécution hebdomadaire teste chaque leçon. La vérification **Résumé CI** affiche les résultats par leçon.

- Les tests se trouvent dans [`tests/`](./tests/README.md), et non dans les dossiers des leçons, afin que le code consulté par les apprenants reste simple.
- Pour les exécuter sur votre ordinateur, suivez les instructions de [Exécuter les tests sur votre ordinateur](./tests/README.md#run-the-tests-on-your-computer).
- Si vous ajoutez une leçon ou un projet exécutable, suivez les instructions de [Ajouter un test pour une nouvelle leçon](./tests/README.md#add-a-test-for-a-new-lesson).
- Les demandes de tirage n’ont jamais besoin de secrets. Les tests qui appellent un véritable LLM ne s’exécutent que lors des exécutions hebdomadaires ou manuelles.
- Les liens externes sont vérifiés chaque semaine par le [workflow de vérification des liens](../../.github/workflows/links.yml), qui ouvre une issue répertoriant les liens brisés.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->