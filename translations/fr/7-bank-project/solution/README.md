# Application bancaire

> Exemple de solution pour le projet d’application bancaire, réalisée avec HTML5, CSS et JavaScript natifs (sans framework ni bibliothèque).

## Exécuter l’application

Commencez par vérifier que le [serveur API](../api/README.md) est en cours d’exécution.

Utilisez un serveur web qui redirige les routes inconnues vers `index.html`. Vous avez déjà [Node.js](https://nodejs.org) depuis le démarrage de l’API :

1. Ouvrez un deuxième terminal dans `7-bank-project/solution`.
2. Exécutez `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Si npm vous demande d’installer `http-server`, confirmez. Le proxy redirige les chemins inconnus vers la page d’accueil afin que l’actualisation de `/dashboard` charge l’application.
3. Ouvrez `http://localhost:3000` dans votre navigateur. Le tableau de bord affiche le nom du compte et formate les montants dans la devise du compte. Ses couleurs suivent le thème clair ou sombre de votre appareil.

Pour essayer tout de suite, connectez-vous avec le compte d’exemple `test`. Les comptes que vous créez sont enregistrés par l’API en mémoire ; ils disparaissent donc lorsque vous arrêtez le serveur API. L’application conserve uniquement le compte connecté dans le `localStorage` de votre navigateur, comme dans la [leçon sur la gestion d’état](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->