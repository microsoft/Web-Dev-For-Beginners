# Projet d’extension de navigateur, partie 1 : Tout sur les navigateurs

```mermaid
journey
    title Your Browser Extension Development Journey
    section Foundation
      Understand browsers: 3: Student
      Learn extension types: 4: Student
      Setup development: 4: Student
    section Development
      Build interface: 4: Student
      Add functionality: 5: Student
      Handle data: 5: Student
    section Integration
      Test in browser: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

![Croquis de navigateur](../../../../translated_images/fr/browser.60317c9be8b7f84a.webp)
> Croquis de [Wassim Chegham](https://dev.to/wassimchegham/ever-wondered-what-happens-when-you-type-in-a-url-in-an-address-bar-in-a-browser-3dob)

## Quiz préalable au cours

[Quiz préalable au cours](https://ff-quizzes.netlify.app/web/quiz/23)

### Introduction

Les extensions de navigateur sont de mini-applications qui améliorent votre expérience de navigation sur le Web. À l’image de la vision originale d’un Web interactif de Tim Berners-Lee, les extensions étendent les capacités du navigateur au-delà de la simple consultation de documents. Des gestionnaires de mots de passe qui protègent vos comptes aux sélecteurs de couleurs qui aident les designers à trouver les nuances parfaites, les extensions résolvent les difficultés quotidiennes liées à la navigation.

Avant de créer votre première extension, voyons comment fonctionnent les navigateurs. Tout comme Alexander Graham Bell a dû comprendre la transmission du son avant d’inventer le téléphone, connaître les bases des navigateurs vous aidera à créer des extensions qui s’intègrent parfaitement aux systèmes de navigateur existants.

À la fin de cette leçon, vous comprendrez l’architecture des navigateurs et aurez commencé à créer votre première extension.

```mermaid
mindmap
  root((Browser Architecture))
    Core Components
      Rendering Engine
      JavaScript Engine
      Network Stack
      Storage APIs
    User Interface
      Address Bar
      Tab Management
      Bookmarks
      Extension Icons
    Extension System
      Manifest Files
      Content Scripts
      Background Pages
      Popup Windows
    Security Model
      Same-Origin Policy
      Permissions API
      Content Security
      Isolated Worlds
    Development Tools
      DevTools Integration
      Debug Console
      Performance Monitor
      Extension Inspector
```

## Comprendre les navigateurs Web

Un navigateur Web est essentiellement un interpréteur de documents sophistiqué. Lorsque vous saisissez « google.com » dans la barre d’adresse, le navigateur effectue une série complexe d’opérations : il demande du contenu à des serveurs partout dans le monde, puis analyse et affiche ce code sous forme de pages Web interactives.

Ce processus reprend le principe du premier navigateur Web, WorldWideWeb, conçu par Tim Berners-Lee en 1990 pour rendre les documents hypertextes accessibles à tous.

✅ **Un peu d’histoire** : Le premier navigateur s’appelait « WorldWideWeb » et a été créé par Sir Timothy Berners-Lee en 1990.

![premiers navigateurs](../../../../translated_images/fr/earlybrowsers.d984b711cdf3a42d.webp)
> Quelques premiers navigateurs, via [Karen McGrane](https://www.slideshare.net/KMcGrane/week-4-ixd-history-personal-computing)

### Comment les navigateurs traitent le contenu Web

Le processus entre la saisie d’une URL et l’affichage d’une page Web comporte plusieurs étapes coordonnées qui se déroulent en quelques secondes :

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Extension
    participant DNS
    participant Server
    
    User->>Browser: Types URL and presses Enter
    Browser->>Extension: Trigger beforeRequest event
    Extension->>Extension: Check if URL needs modification
    Browser->>DNS: Looks up server IP address
    DNS->>Browser: Returns IP address
    Browser->>Server: Requests web page content
    Server->>Browser: Sends HTML, CSS, and JavaScript
    Browser->>Extension: Trigger beforeResponse event
    Extension->>Extension: Modify content if needed
    Browser->>User: Renders complete web page
    Extension->>User: Show extension UI updates
```

**Voici ce que permet ce processus :**
- **Traduit** l’URL lisible par un humain en adresse IP de serveur grâce à une recherche DNS
- **Établit** une connexion sécurisée avec le serveur Web à l’aide des protocoles HTTP ou HTTPS
- **Demande** au serveur le contenu de la page Web en question
- **Reçoit** du serveur le balisage HTML, les styles CSS et le code JavaScript
- **Affiche** tout le contenu sous forme de page Web interactive

### Fonctionnalités principales des navigateurs

Les navigateurs modernes offrent de nombreuses fonctionnalités dont les développeurs d’extensions peuvent tirer parti :

| Fonctionnalité | Objectif | Possibilités pour les extensions |
|---------|---------|------------------------|
| **Moteur de rendu** | Affiche le HTML, le CSS et le JavaScript | Modification du contenu, injection de styles |
| **Moteur JavaScript** | Exécute le code JavaScript | Scripts personnalisés, interactions avec des API |
| **Stockage local** | Enregistre des données localement | Préférences utilisateur, données mises en cache |
| **Pile réseau** | Gère les requêtes Web | Surveillance des requêtes, analyse des données |
| **Modèle de sécurité** | Protège les utilisateurs contre les contenus malveillants | Filtrage du contenu, améliorations de la sécurité |

**Comprendre ces fonctionnalités vous aide à :**
- **Repérer** les endroits où votre extension peut apporter le plus de valeur
- **Choisir** les API de navigateur adaptées aux fonctionnalités de votre extension
- **Concevoir** des extensions qui fonctionnent efficacement avec les systèmes du navigateur
- **Veiller** à ce que votre extension respecte les bonnes pratiques de sécurité du navigateur

### Considérations relatives au développement multiplateforme

Les différents navigateurs implémentent les normes avec de légères variations, tout comme différents langages de programmation peuvent gérer différemment le même algorithme. Chrome, Firefox et Safari ont chacun des caractéristiques particulières dont les développeurs doivent tenir compte lors de la création d’extensions.

> 💡 **Conseil de pro** : Utilisez [caniuse.com](https://www.caniuse.com) pour vérifier quelles technologies Web sont prises en charge par les différents navigateurs. C’est très utile pour planifier les fonctionnalités de votre extension !

**Principaux éléments à prendre en compte pour développer une extension :**
- **Testez** votre extension sur les navigateurs Chrome, Firefox et Edge
- **Adaptez-vous** aux différentes API d’extension de navigateur et aux différents formats de manifest
- **Gérez** les différences de performances et les limitations
- **Prévoyez** des solutions de repli pour les fonctionnalités propres à certains navigateurs qui pourraient ne pas être disponibles

✅ **Analyse des données** : Vous pouvez déterminer quels navigateurs vos utilisateurs préfèrent en installant des packages d’analyse dans vos projets de développement Web. Ces données vous aident à choisir les navigateurs à prendre en charge en priorité.

## Comprendre les extensions de navigateur

Les extensions de navigateur résolvent les problèmes courants de navigation sur le Web en ajoutant des fonctionnalités directement à l’interface du navigateur. Plutôt que d’exiger des applications distinctes ou des flux de travail complexes, les extensions donnent un accès immédiat à des outils et à des fonctionnalités.

Cette idée reprend la vision de pionniers de l’informatique comme Douglas Engelbart, qui souhaitait augmenter les capacités humaines grâce à la technologie : les extensions augmentent les fonctionnalités de base de votre navigateur.

```mermaid
quadrantChart
    title Browser Extension Categories
    x-axis Simple --> Complex
    y-axis Personal Use --> Professional Tools
    quadrant-1 Developer Tools
    quadrant-2 Enterprise Solutions
    quadrant-3 Personal Utilities
    quadrant-4 Productivity Apps
    
    Ad Blockers: [0.3, 0.2]
    Password Managers: [0.7, 0.3]
    Color Pickers: [0.4, 0.8]
    Code Formatters: [0.8, 0.9]
    Note Taking: [0.6, 0.5]
    Video Downloaders: [0.5, 0.2]
    Time Trackers: [0.7, 0.6]
    Screenshot Tools: [0.4, 0.4]
```

**Catégories d’extensions populaires et leurs avantages :**
- **Outils de productivité** : Gestionnaires de tâches, applications de prise de notes et outils de suivi du temps qui vous aident à rester organisé
- **Améliorations de la sécurité** : Gestionnaires de mots de passe, bloqueurs de publicités et outils de confidentialité qui protègent vos données
- **Outils de développement** : Formateurs de code, sélecteurs de couleurs et utilitaires de débogage qui simplifient le développement
- **Amélioration du contenu** : Modes de lecture, outils de téléchargement de vidéos et outils de capture d’écran qui améliorent votre expérience du Web

✅ **Question de réflexion** : Quelles sont vos extensions de navigateur préférées ? Quelles tâches précises accomplissent-elles et comment améliorent-elles votre expérience de navigation ?

### 🔄 **Point pédagogique**
**Comprendre l’architecture des navigateurs** : Avant de passer au développement d’extensions, assurez-vous de pouvoir :
- ✅ Expliquer comment les navigateurs traitent les requêtes Web et affichent le contenu
- ✅ Repérer les principaux composants de l’architecture des navigateurs
- ✅ Comprendre comment les extensions s’intègrent aux fonctionnalités du navigateur
- ✅ Reconnaître le modèle de sécurité qui protège les utilisateurs

**Auto-évaluation rapide** : Pouvez-vous retracer le chemin entre la saisie d’une URL et l’affichage d’une page Web ?
1. La **recherche DNS** convertit l’URL en adresse IP
2. La **requête HTTP** récupère le contenu du serveur
3. L’**analyse** traite le HTML, le CSS et le JavaScript
4. Le **rendu** affiche la page Web finale
5. Les **extensions** peuvent modifier le contenu à plusieurs étapes

## Installer et gérer des extensions

Comprendre le processus d’installation des extensions vous aide à anticiper l’expérience des utilisateurs lorsqu’ils installent votre extension. Le processus d’installation est normalisé dans les navigateurs modernes, avec de légères différences dans la conception de l’interface.

![capture d’écran du navigateur Edge montrant la page edge://extensions ouverte et le menu des paramètres ouvert](../../../../translated_images/fr/install-on-edge.d68781acaf0b3d3d.webp)

> **Important** : Veillez à activer le mode développeur et à autoriser les extensions provenant d’autres magasins lorsque vous testez vos propres extensions.

### Processus d’installation d’une extension en développement

Lorsque vous développez et testez vos propres extensions, suivez ce processus :

```mermaid
flowchart TD
    A[Write Code] --> B[Build Extension]
    B --> C{First Install?}
    C -->|Yes| D[Load Unpacked]
    C -->|No| E[Reload Extension]
    D --> F[Test Functionality]
    E --> F
    F --> G{Working Correctly?}
    G -->|No| H[Debug Issues]
    G -->|Yes| I[Ready for Users]
    H --> A
    I --> J[Publish to Store]
    
    style A fill:#e1f5fe
    style F fill:#e8f5e8
    style I fill:#f3e5f5
    style J fill:#fff3e0
```

```bash
# Step 1: Build your extension
npm run build
```

**Voici ce que permet cette commande :**
- **Compile** votre code source en fichiers prêts pour le navigateur
- **Regroupe** les modules JavaScript en paquets optimisés
- **Génère** les fichiers finaux de l’extension dans le dossier `/dist`
- **Prépare** votre extension pour l’installation et les tests

**Étape 2 : Accédez aux extensions du navigateur**
1. **Ouvrez** la page de gestion des extensions de votre navigateur
2. **Cliquez** sur le bouton « Paramètres et plus » (l’icône `...`) en haut à droite
3. **Sélectionnez** « Extensions » dans le menu déroulant

**Étape 3 : Chargez votre extension**
- **Pour les nouvelles installations** : Choisissez `load unpacked` et sélectionnez votre dossier `/dist`
- **Pour les mises à jour** : Cliquez sur `reload` à côté de l’extension déjà installée
- **Pour les tests** : Activez le « Mode développeur » pour accéder à des fonctionnalités de débogage supplémentaires

### Installation d’une extension en production

> ✅ **Remarque** : Ces instructions de développement concernent spécifiquement les extensions que vous créez vous-même. Pour installer des extensions publiées, rendez-vous dans les magasins officiels d’extensions de navigateur, comme le [magasin des modules complémentaires Microsoft Edge](https://microsoftedge.microsoft.com/addons/Microsoft-Edge-Extensions-Home).

**Comprendre la différence :**
- Les **installations de développement** vous permettent de tester des extensions non publiées pendant leur développement
- Les **installations depuis un magasin** proposent des extensions vérifiées et publiées, avec des mises à jour automatiques
- Le **chargement latéral** permet d’installer des extensions provenant de sources extérieures aux magasins officiels (nécessite le mode développeur)

## Créer votre extension sur l’empreinte carbone

Nous allons créer une extension de navigateur qui affiche l’empreinte carbone de la consommation énergétique de votre région. Ce projet présente des concepts essentiels du développement d’extensions tout en créant un outil pratique de sensibilisation à l’environnement.

Cette approche suit le principe de « l’apprentissage par la pratique », qui a fait ses preuves depuis les théories éducatives de John Dewey : associer des compétences techniques à des applications concrètes utiles.

### Exigences du projet

Avant de commencer le développement, rassemblons les ressources et les dépendances nécessaires :

**Source de données (gratuite, aucune clé API nécessaire) :**
- **[API Carbon Intensity](https://carbon-intensity.github.io/api-definitions/)** : Exploitée par l’opérateur national du système énergétique de Grande-Bretagne (NESO). Elle indique la quantité de CO₂ produite par l’électricité de chaque région et est mise à jour toutes les demi-heures. Aucune inscription n’est nécessaire.
- **Un secteur postal du Royaume-Uni** : La première partie d’un code postal, par exemple `SW1A`, `RG41` ou `TF8`. L’API couvre uniquement la Grande-Bretagne (Angleterre, Écosse et pays de Galles, mais pas l’Irlande du Nord) ; si vous vivez ailleurs, utilisez l’un de ces exemples.

**Outils de développement :**
- **[Node.js et npm](https://nodejs.org/en/download)** : Installez Node.js pour obtenir npm, l’outil qui installe les dépendances de ce projet.
- **[Code de démarrage](../../../../5-browser-extension/start)** : Téléchargez le dossier `start` pour commencer le développement

✅ **En savoir plus** : Améliorez vos compétences en gestion de paquets grâce à ce [module Learn complet](https://learn.microsoft.com/training/modules/create-nodejs-project-dependencies/?WT.mc_id=academic-77807-sagibbon)

### Comprendre la structure du projet

Comprendre la structure du projet aide à organiser efficacement le travail de développement. Tout comme la bibliothèque d’Alexandrie était organisée pour faciliter la recherche de connaissances, une base de code bien structurée rend le développement plus efficace :

```
project-root/
├── dist/                    # Built extension files
│   ├── manifest.json        # Extension configuration
│   ├── index.html           # User interface markup
│   ├── background.js        # Background script functionality
│   └── main.js              # Compiled JavaScript bundle
├── src/                     # Source development files
│   └── index.js             # Your main JavaScript code
├── package.json             # Project dependencies and scripts
└── webpack.config.js        # Build configuration
```

**Rôle de chaque fichier :**
- **`manifest.json`** : **Définit** les métadonnées, les autorisations et les points d’entrée de l’extension
- **`index.html`** : **Crée** l’interface utilisateur qui apparaît lorsque les utilisateurs cliquent sur votre extension
- **`background.js`** : **Gère** les tâches en arrière-plan et les écouteurs d’événements du navigateur
- **`main.js`** : **Contient** le JavaScript final regroupé après le processus de compilation
- **`src/index.js`** : **Contient** votre code de développement principal, qui est compilé en `main.js`

> 💡 **Conseil d’organisation** : Choisissez le secteur postal que vous allez utiliser pour vos tests, comme `SW1A`, et gardez-le à portée de main. Vous le saisirez dans votre extension pour vérifier qu’elle fonctionne.

✅ **Note de sécurité** : Cette API est ouverte, vous n’avez donc pas besoin de clé. De nombreuses API en exigent une. Dans ce cas, ne validez jamais de clés API ni d’autres identifiants dans votre dépôt de code.

## Créer l’interface de l’extension

Nous allons maintenant créer les composants de l’interface utilisateur. L’extension utilise une approche à deux écrans : un écran de configuration pour la configuration initiale et un écran de résultats pour l’affichage des données.

Cette approche applique le principe de divulgation progressive utilisé dans la conception d’interfaces depuis les débuts de l’informatique : présenter les informations et les options selon un ordre logique afin de ne pas submerger les utilisateurs.

### Aperçu des vues de l’extension

**Vue de configuration** - Configuration initiale de l’utilisateur :
![capture d’écran de l’extension terminée, affichant un formulaire avec un champ de saisie pour un secteur postal du Royaume-Uni.](../../../../translated_images/fr/1.b6da8c1394b07491.webp)

**Vue des résultats** - Affichage des données sur l’empreinte carbone :
![capture d’écran de l’extension terminée affichant les valeurs de la consommation de carbone et du pourcentage de combustibles fossiles pour le secteur de Londres (SW1A).](../../../../translated_images/fr/2.1dae52ff08042246.webp)

### Créer le formulaire de configuration

Le formulaire de configuration recueille les données de configuration de l’utilisateur lors de sa première utilisation. Une fois cette étape effectuée, ces informations sont conservées dans le stockage du navigateur pour les sessions suivantes.

Dans le fichier `/dist/index.html`, ajoutez cette structure de formulaire :

```html
<form class="form-data" autocomplete="on">
    <div>
        <h2>New? Add your Information</h2>
    </div>
    <div>
        <label for="region">UK postcode area</label>
        <input type="text" id="region" required class="region-name" placeholder="SW1A" />
    </div>
    <button class="search-btn">Submit</button>
</form>
```

**Voici ce que permet ce formulaire :**
- **Crée** une structure de formulaire sémantique avec des libellés et des associations avec les champs de saisie adaptés
- **Active** la fonction de saisie automatique du navigateur pour améliorer l’expérience utilisateur
- **Oblige** à remplir le champ avant l’envoi grâce à l’attribut `required`
- **Affiche** une valeur d’exemple avec l’attribut `placeholder`
- **Organise** les champs de saisie à l’aide de noms de classe descriptifs pour faciliter la mise en forme et le ciblage en JavaScript
- **Fournit** des instructions claires aux utilisateurs qui configurent l’extension pour la première fois

### Créer l’affichage des résultats

Ensuite, créez la zone de résultats qui affichera les données sur l’empreinte carbone. Ajoutez ce code HTML sous le formulaire :

```html
<div class="result">
    <div class="loading">loading...</div>
    <div class="errors"></div>
    <div class="data"></div>
    <div class="result-container">
        <p><strong>Region: </strong><span class="my-region"></span></p>
        <p><strong>Carbon Usage: </strong><span class="carbon-usage"></span></p>
        <p><strong>Fossil Fuel Percentage: </strong><span class="fossil-fuel"></span></p>
    </div>
    <button class="clear-btn">Change region</button>
</div>
```

**Voici ce que fournit cette structure :**
- **`loading`** : **Affiche** un message de chargement pendant la récupération des données de l’API
- **`errors`** : **Affiche** des messages d’erreur si les appels à l’API échouent ou si les données sont invalides
- **`data`** : **Contient** les données brutes à des fins de débogage pendant le développement
- **`result-container`** : **Présente** aux utilisateurs des informations formatées sur l’empreinte carbone
- **`clear-btn`** : **Permet** aux utilisateurs de changer de région et de reconfigurer l’extension

### Configurer le processus de compilation

Installons maintenant les dépendances du projet et testons le processus de compilation :

```bash
npm install
```

**Voici ce que permet ce processus d’installation :**
- **Télécharge** Webpack et les autres dépendances de développement indiquées dans `package.json`
- **Configure** la chaîne d’outils de compilation du JavaScript moderne
- **Prépare** l’environnement de développement pour la création et les tests de l’extension
- **Active** le regroupement et l’optimisation du code, ainsi que les fonctionnalités de compatibilité multiplateforme

> 💡 **Aperçu du processus de compilation** : Webpack regroupe votre code source de `/src/index.js` dans `/dist/main.js`. Ce processus optimise votre code pour la production et garantit sa compatibilité avec les navigateurs.

### Tester votre progression

À ce stade, vous pouvez tester votre extension :

1. **Exécutez** la commande de compilation pour compiler votre code
2. **Chargez** l’extension dans votre navigateur en utilisant le mode développeur
3. **Vérifiez** que le formulaire s’affiche correctement et a une apparence professionnelle
4. **Vérifiez** que tous les éléments du formulaire sont correctement alignés et fonctionnels

**Ce que vous avez accompli :**
- **Construit** la structure HTML de base de votre extension
- **Créé** les interfaces de configuration et de résultats avec un balisage sémantique approprié
- **Mis en place** un flux de travail de développement moderne utilisant des outils conformes aux normes du secteur
- **Préparé** les bases pour ajouter des fonctionnalités JavaScript interactives

### 🔄 **Point pédagogique**
**Progression du développement de l’extension** : vérifiez votre compréhension avant de continuer :
- ✅ Pouvez-vous expliquer le rôle de chaque fichier dans la structure du projet ?
- ✅ Comprenez-vous comment le processus de compilation transforme votre code source ?
- ✅ Pourquoi séparons-nous la configuration et les résultats en différentes sections de l’interface utilisateur ?
- ✅ Comment la structure du formulaire favorise-t-elle à la fois l’ergonomie et l’accessibilité ?

**Compréhension du flux de travail de développement** : vous devriez maintenant être en mesure de :
1. **Modifier** le HTML et le CSS de l’interface de votre extension
2. **Exécuter** la commande de compilation pour compiler vos modifications
3. **Recharger** l’extension dans votre navigateur pour tester les mises à jour
4. **Déboguer** les problèmes à l’aide des outils de développement du navigateur

Vous avez terminé la première phase du développement d’extensions de navigateur. Tout comme les frères Wright ont d’abord dû comprendre l’aérodynamique avant de réussir à voler, la compréhension de ces concepts fondamentaux vous prépare à créer des fonctionnalités interactives plus complexes dans la prochaine leçon.

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez l’extension de navigateur en ajoutant la validation du formulaire et des fonctionnalités de retour utilisateur afin d’améliorer l’expérience lors de la saisie d’une zone de code postal.

**Prompt :** Créez une fonction de validation JavaScript qui vérifie si la zone de code postal ressemble à la première partie d’un code postal britannique : une ou deux lettres, puis un chiffre, puis une lettre ou un chiffre facultatif (comme « SW1A », « RG41 » ou « TF8 »). Ajoutez un retour visuel en changeant la couleur de la bordure du champ en vert pour une saisie valide et en rouge pour une saisie invalide. Affichez également sous le champ une courte indication contenant des exemples de zones de code postal.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## 🚀 Défi

Consultez la boutique d’extensions d’un navigateur et installez-en une dans votre navigateur. Vous pouvez examiner ses fichiers de manière intéressante. Qu’avez-vous découvert ?

## Quiz après la leçon

[Quiz après la leçon](https://ff-quizzes.netlify.app/web/quiz/24)

## Révision et étude autonome

Dans cette leçon, vous avez appris quelques éléments sur l’histoire des navigateurs Web ; profitez-en pour découvrir comment les inventeurs du World Wide Web envisageaient son utilisation en approfondissant son histoire. Voici quelques sites utiles :

[L’histoire des navigateurs Web](https://www.mozilla.org/firefox/browsers/browser-history/)

[Comment le World Wide Web a vu le jour et comment il fonctionne](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web)

[Une interview de Tim Berners-Lee](https://www.theguardian.com/technology/2019/mar/12/tim-berners-lee-on-30-years-of-the-web-if-we-dream-a-little-we-can-get-the-web-we-want)

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrir la page des extensions Chrome/Edge (chrome://extensions) et examiner les extensions installées
- [ ] Observer l’onglet Réseau des DevTools de votre navigateur pendant le chargement d’une page Web
- [ ] Essayer d’afficher le code source d’une page (Ctrl+U) pour voir la structure HTML
- [ ] Inspecter un élément d’une page Web et modifier son CSS dans les DevTools

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminer le quiz après la leçon et comprendre les principes fondamentaux des navigateurs
- [ ] Créer un fichier manifest.json de base pour une extension de navigateur
- [ ] Créer une extension simple « Hello World » qui affiche une fenêtre contextuelle
- [ ] Tester le chargement de votre extension en mode développeur
- [ ] Consulter la documentation sur les extensions de navigateur pour le navigateur que vous ciblez

### 📅 **Votre parcours d’une semaine pour créer une extension**
- [ ] Créer une extension fonctionnelle et réellement utile
- [ ] Découvrir les scripts de contenu, les scripts d’arrière-plan et les interactions avec les fenêtres contextuelles
- [ ] Maîtriser les API de navigateur telles que le stockage, les onglets et la messagerie
- [ ] Concevoir des interfaces conviviales pour votre extension
- [ ] Tester votre extension sur différents sites Web et dans différents scénarios
- [ ] Publier votre extension dans la boutique d’extensions du navigateur

### 🌟 **Votre parcours d’un mois en développement pour navigateurs**
- [ ] Créer plusieurs extensions qui répondent à différents besoins des utilisateurs
- [ ] Découvrir les API de navigateur avancées et les bonnes pratiques de sécurité
- [ ] Contribuer à des projets open source d’extensions de navigateur
- [ ] Maîtriser la compatibilité entre navigateurs et l’amélioration progressive
- [ ] Créer des outils et des modèles de développement d’extensions pour les autres
- [ ] Devenir un expert en extensions de navigateur qui aide d’autres développeurs

## 🎯 Chronologie de votre maîtrise des extensions de navigateur

```mermaid
timeline
    title Browser Extension Development Progression
    
    section Foundation (15 minutes)
        Browser Understanding: Core architecture
                              : Rendering process
                              : Extension integration points
        
    section Setup (20 minutes)
        Development Environment: Project structure
                               : Build tools configuration
                               : Browser developer mode
                               : Extension loading process
        
    section Interface Design (25 minutes)
        User Experience: HTML structure
                       : CSS styling
                       : Form validation
                       : Responsive design
        
    section Core Functionality (35 minutes)
        JavaScript Integration: Event handling
                              : API interactions
                              : Data storage
                              : Error handling
        
    section Browser APIs (45 minutes)
        Platform Integration: Permissions system
                            : Storage APIs
                            : Tab management
                            : Context menus
        
    section Advanced Features (1 week)
        Professional Extensions: Background scripts
                               : Content scripts
                               : Cross-browser compatibility
                               : Performance optimization
        
    section Publishing (2 weeks)
        Distribution: Store submission
                   : Review process
                   : User feedback
                   : Update management
        
    section Expert Level (1 month)
        Extension Ecosystem: Advanced APIs
                           : Security best practices
                           : Enterprise features
                           : Framework integration
```

### 🛠️ Récapitulatif de votre boîte à outils de développement d’extensions

Après avoir terminé cette leçon, vous disposez désormais de :
- **Connaissances de l’architecture des navigateurs** : compréhension des moteurs de rendu, des modèles de sécurité et de l’intégration des extensions
- **Environnement de développement** : chaîne d’outils moderne avec Webpack, NPM et des outils de débogage
- **Bases de l’UI/UX** : structure HTML sémantique avec des modèles de divulgation progressive
- **Sensibilisation à la sécurité** : compréhension des autorisations des navigateurs et des pratiques de développement sûres
- **Concepts multiplateformes** : connaissance des considérations de compatibilité et des approches de test
- **Intégration d’API** : bases nécessaires pour travailler avec des sources de données externes
- **Flux de travail professionnel** : procédures de développement et de test conformes aux normes du secteur

**Applications concrètes** : ces compétences s’appliquent directement à :
- **Développement Web** : applications monopages et applications Web progressives
- **Applications de bureau** : Electron et logiciels de bureau basés sur le Web
- **Développement mobile** : applications hybrides et solutions mobiles basées sur le Web
- **Outils d’entreprise** : applications internes de productivité et automatisation des flux de travail
- **Open source** : contribution à des projets d’extensions de navigateur et aux normes du Web

**Étape suivante** : vous êtes prêt à ajouter des fonctionnalités interactives, à utiliser les API de navigateur et à créer des extensions qui répondent à de véritables besoins des utilisateurs !

## Devoir 

[Modifiez le style de votre extension](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->