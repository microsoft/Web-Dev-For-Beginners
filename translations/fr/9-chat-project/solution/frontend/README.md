# Exécuter l’interface de chat

Démarrez d’abord le [backend Python](../backend/python/README.md). Ouvrez un deuxième terminal dans le dossier de cette interface et exécutez :

```sh
npx http-server -p 3000
```

Ouvrez `http://localhost:3000` et envoyez un message. La valeur `BASE_URL` par défaut dans `app.js` pointe déjà vers `http://localhost:5000`. Modifiez-la uniquement si votre backend écoute à une adresse différente.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->