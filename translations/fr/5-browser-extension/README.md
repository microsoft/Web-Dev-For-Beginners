# Créer une extension de navigateur

Créer des extensions de navigateur est une façon amusante et intéressante de réfléchir aux performances de vos applications tout en créant un autre type de ressource web. Ce module comprend des leçons sur le fonctionnement des navigateurs et le déploiement d’une extension de navigateur, la création d’un formulaire, l’appel à une API et l’utilisation du stockage local, ainsi que l’évaluation des performances de votre site web et leur amélioration.

Vous allez créer une  extension de navigateur qui fonctionne sur Edge, Chrome et Firefox. Cette extension, qui ressemble à un mini-site web adapté à une tâche très spécifique, consulte la [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/), gratuite, pour obtenir l’intensité carbone et le mix de production d’électricité d’une région, puis renvoie une mesure de l’empreinte carbone de cette région. L’API est gérée par le National Energy System Operator (NESO) de Grande-Bretagne, ne nécessite ni clé API ni inscription et couvre les régions de Grande-Bretagne.

Saisissez un secteur postal tel que `SW1A` pour consulter les émissions prévues liées à la production d’un kilowattheure d’électricité dans cette région. Il ne s’agit pas d’une mesure de la consommation de votre foyer. Si vous vivez en dehors de la Grande-Bretagne, vous pouvez tout de même réaliser l’exercice : comparez `SW1A` et `RG41`. Les deux sont des exemples publics ; vous n’avez pas besoin de saisir votre propre adresse.

## Sujets

1. [À propos du navigateur](1-about-browsers/README.md)
2. [Formulaires et stockage local](2-forms-browsers-local-storage/README.md)
3. [Tâches en arrière-plan et performances](3-background-tasks-and-performance/README.md)

## Essayer l’extension terminée

![l’extension terminée affichant les données carbone pour Londres (SW1A)](../../../translated_images/fr/2.1dae52ff08042246.webp)

Suivez le [guide de l’extension terminée](./solution/README.md) pour la charger dans votre navigateur. Pour exécuter les vérifications automatisées de la fenêtre contextuelle, créez les versions de départ et de solution, puis suivez les [instructions de configuration des tests](../tests/README.md) et exécutez `npx playwright test specs/05-browser-extension.spec.ts` depuis `tests/`.

## Crédits

L’idée de ce déclencheur carbone web a été proposée par Asim Hussain, responsable de l’équipe Green Cloud Advocacy chez Microsoft et auteur des [Green Principles](https://principles.green/). Il s’agissait à l’origine d’un [projet de site web](https://github.com/jlooper/green).

La structure de l’extension de navigateur s’inspire de [l’extension COVID d’Adebola Adeniran](https://github.com/onedebos/covtension).

Le concept du système d’icônes « point » s’inspire de la structure des icônes de l’extension de navigateur [Energy Lollipop](https://energylollipop.com/), qui concerne les émissions de Californie.

Ces leçons ont été écrites avec ♥️ par [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->