# Adoptez une API

## Vue d’ensemble

Les API ouvrent des possibilités infinies pour le développement Web créatif ! Dans ce projet, vous choisirez une API externe et créerez une extension de navigateur qui résout un problème réel ou offre des fonctionnalités utiles aux utilisateurs.

## Instructions

### Étape 1 : Choisissez votre API
Sélectionnez une API dans cette [liste organisée d’API publiques gratuites](https://github.com/public-apis/public-apis). Tenez compte des catégories suivantes :

**Options populaires pour les débutants :**
- **Divertissement** : [Dog CEO API](https://dog.ceo/dog-api/) pour des photos de chiens aléatoires
- **Météo** : [OpenWeatherMap](https://openweathermap.org/api) pour les données météorologiques actuelles
- **Citations** : [DummyJSON Quotes](https://dummyjson.com/docs/quotes) pour des citations aléatoires
- **Actualités** : [NewsAPI](https://newsapi.org/) pour les titres de l’actualité
- **Anecdotes amusantes** : [Useless Facts API](https://uselessfacts.jsph.pl/) pour des anecdotes aléatoires

### Étape 2 : Planifiez votre extension
Avant de coder, répondez aux questions de planification suivantes :
- Quel problème votre extension résout-elle ?
- Qui est votre utilisateur cible ?
- Quelles données allez-vous stocker dans le stockage local ?
- Comment allez-vous gérer les défaillances de l’API ou les limites de requêtes ?

### Étape 3 : Créez votre extension
Votre extension doit inclure :

**Fonctionnalités requises :**
- Des champs de formulaire pour tous les paramètres d’API requis
- L’intégration de l’API avec une gestion appropriée des erreurs
- Le stockage local des préférences utilisateur ou des clés d’API
- Une interface utilisateur claire et adaptative
- Des états de chargement et des retours pour l’utilisateur

**Exigences relatives au code :**
- Utilisez les fonctionnalités modernes de JavaScript (ES6+)
- Implémentez async/await pour les appels d’API
- Incluez une gestion appropriée des erreurs avec des blocs try/catch
- Ajoutez des commentaires pertinents expliquant votre code
- Respectez une mise en forme cohérente du code

### Étape 4 : Testez et peaufinez
- Testez votre extension avec diverses données saisies
- Gérez les cas particuliers (absence de connexion Internet, réponses d’API non valides)
- Assurez-vous que votre extension fonctionne après le redémarrage du navigateur
- Ajoutez des messages d’erreur faciles à comprendre

## Défis bonus

Faites passer votre extension au niveau supérieur :
- Ajoutez plusieurs points de terminaison d’API pour enrichir les fonctionnalités
- Implémentez la mise en cache des données afin de réduire les appels d’API
- Créez des raccourcis clavier pour les actions courantes
- Ajoutez des fonctionnalités d’exportation et d’importation des données
- Implémentez des options de personnalisation pour les utilisateurs

## Exigences de remise

1. **Une extension de navigateur fonctionnelle** qui s’intègre correctement à l’API choisie
2. **Un fichier README** expliquant :
   - Quelle API vous avez choisie et pourquoi
   - Comment installer et utiliser votre extension
   - Les clés d’API ou la configuration nécessaires
   - Des captures d’écran de votre extension en action
3. **Un code clair et commenté** respectant les pratiques modernes de JavaScript

## Barème

| Critères | Excellent (90-100 %) | Compétent (80-89 %) | En développement (70-79 %) | Débutant (60-69 %) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **Intégration de l’API** | Intégration parfaite de l’API avec une gestion complète des erreurs et des cas particuliers | Intégration réussie de l’API avec une gestion de base des erreurs | L’API fonctionne, mais la gestion des erreurs est limitée | L’intégration de l’API présente des problèmes importants |
| **Qualité du code** | Code JavaScript moderne, clair et bien commenté, respectant les bonnes pratiques | Bonne structure de code avec des commentaires adéquats | Le code fonctionne, mais nécessite une meilleure organisation | Code de mauvaise qualité avec peu de commentaires |
| **Expérience utilisateur** | Interface soignée avec d’excellents états de chargement et retours pour l’utilisateur | Bonne interface avec des retours de base pour l’utilisateur | Interface de base qui fonctionne correctement | Expérience utilisateur médiocre avec une interface déroutante |
| **Stockage local** | Utilisation sophistiquée du stockage local avec validation et gestion des données | Mise en œuvre appropriée du stockage local pour les fonctionnalités clés | Mise en œuvre de base du stockage local | Utilisation minimale ou incorrecte du stockage local |
| **Documentation** | README complet avec des instructions de configuration et des captures d’écran | Bonne documentation couvrant la plupart des exigences | Documentation de base à laquelle il manque certains détails | Documentation médiocre ou manquante |

## Conseils pour bien démarrer

1. **Commencez simplement** : choisissez une API qui ne nécessite pas d’authentification complexe
2. **Lisez la documentation** : comprenez en détail les points de terminaison et les réponses de l’API choisie
3. **Planifiez votre interface** : esquissez l’interface de votre extension avant de coder
4. **Testez fréquemment** : développez progressivement et testez chaque fonctionnalité au fur et à mesure que vous l’ajoutez
5. **Gérez les erreurs** : partez toujours du principe que les appels d’API peuvent échouer et prévoyez les mesures nécessaires

## Ressources

- [Documentation sur les extensions de navigateur](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Guide de l’API Fetch](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [Tutoriel sur le stockage local](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [Analyse et gestion du JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

Amusez-vous à créer quelque chose d’utile et de créatif ! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->