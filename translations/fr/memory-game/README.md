# Jeu de mémoire

Retournez deux cartes à la fois. Si elles correspondent, elles restent visibles ; sinon, retenez où vous les avez vues et réessayez. Commencez avec un plateau de 2 × 2, puis essayez une grille plus grande de dimensions paires.

## Lancer le jeu

Installez [Node.js](https://nodejs.org/) 26. Depuis la racine du dépôt :

```bash
cd memory-game
npm ci
npm run dev
```

Ouvrez `http://localhost:3000` (ou l’adresse affichée dans votre terminal). Pour essayer la version de production, arrêtez le serveur de développement avec Ctrl+C, exécutez `npm run build`, puis `npm start`.

Le [composant du jeu](../../../memory-game/components/MemoryGame.jsx) utilise les tableaux et les gestionnaires d’événements présentés dans [les bases de JavaScript](../2-js-basics/README.md). Essayez de suivre ce qui arrive au tableau des cartes retournées après le deuxième clic. Le [guide de test du cours](../tests/README.md) explique comment lancer les vérifications de correspondance et de nouvelle partie.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->