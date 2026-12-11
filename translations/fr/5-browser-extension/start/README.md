# Extension de navigateur Carbon Trigger : code de démarrage

Créez une fenêtre contextuelle qui recherche les prévisions d’intensité carbone de l’électricité dans une zone de code postal en Grande-Bretagne. La [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/), gratuite, indique les grammes de CO₂ par kilowattheure, et non la quantité d’électricité consommée par votre foyer.

![l’extension terminée affichant les données carbone de Londres (SW1A)](../../../../translated_images/fr/2.1dae52ff08042246.webp)

## Pour commencer

Installez [Node.js et npm](https://nodejs.org/en/download), puis ouvrez un terminal dans ce dossier.

Installez tous les packages requis :

```
npm ci
```

Générer l’extension avec webpack

```
npm run build
```

Dans Edge, ouvrez le panneau Extensions, activez le **Mode développeur**, choisissez **Charger l’extension non empaquetée**, puis sélectionnez le dossier `dist`. Le code de démarrage affiche la fenêtre contextuelle, mais l’envoi du formulaire ne récupère pas encore de relevé. Suivez la [leçon sur les formulaires et le stockage local](../2-forms-browsers-local-storage/README.md) pour ajouter cette fonctionnalité.

![installation](../../../../translated_images/fr/install-on-edge.78634f02842c4828.webp)

Pour comparer votre travail à un exemple en cours d’exécution, essayez l’[extension terminée](../solution/README.md) avec la zone de code postal `SW1A`. Vous n’avez besoin ni d’une clé API ni d’une adresse locale.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->