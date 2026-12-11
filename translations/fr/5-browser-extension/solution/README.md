# Extension de navigateur Carbon Trigger : code terminé

Cette extension utilise l’[API Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) gratuite pour afficher les prévisions d’intensité carbone de l’électricité dans une zone de code postal en Grande-Bretagne. Une valeur exprimée en grammes de CO₂ par kilowattheure estime les émissions liées à la production d’une unité d’électricité. Elle ne mesure pas la consommation d’électricité de votre foyer.

![l’extension terminée affichant les données carbone pour Londres (SW1A)](../../../../translated_images/fr/2.1dae52ff08042246.webp)

## Pour commencer

Installez [Node.js et npm](https://nodejs.org/en/download), puis ouvrez un terminal dans ce dossier.

Installez tous les packages requis :

```
npm ci
```

Compiler l’extension avec webpack

```
npm run build
```

Dans Edge, ouvrez le panneau Extensions, activez le **Mode développeur**, choisissez **Charger l’extension non empaquetée**, puis sélectionnez le dossier `dist`. Ouvrez la fenêtre contextuelle et saisissez une zone de code postal telle que `SW1A`, `RG41` ou `TF8`. L’API ne nécessite ni clé ni inscription. Elle couvre uniquement la Grande-Bretagne ; si vous vivez ailleurs, essayez l’un de ces exemples.

![installation](../../../../translated_images/fr/install-on-edge.78634f02842c4828.webp)

La fenêtre contextuelle affiche la région, les prévisions d’intensité carbone et le pourcentage d’électricité produite à partir du gaz et du charbon. Le point coloré de l’icône représente l’intensité carbone. L’idée du point a été inspirée par l’[extension Energy Lollipop](https://energylollipop.com/), qui concerne les émissions en Californie.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->