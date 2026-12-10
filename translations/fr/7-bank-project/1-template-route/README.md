# Créer une application bancaire, partie 1 : modèles HTML et routes dans une application Web

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

Lorsque l'ordinateur de guidage d'Apollo 11 a navigué vers la Lune en 1969, il devait passer d'un programme à un autre sans redémarrer tout le système. Les applications Web modernes fonctionnent de la même manière : elles modifient ce que vous voyez sans tout recharger depuis le début. C'est ce qui crée l'expérience fluide et réactive à laquelle les utilisateurs s'attendent aujourd'hui.

Contrairement aux sites Web traditionnels qui rechargent des pages entières à chaque interaction, les applications Web modernes ne mettent à jour que les parties qui doivent changer. Cette approche, un peu comme le contrôle de mission qui passe d'un affichage à un autre tout en maintenant une communication constante, crée cette expérience fluide à laquelle nous nous sommes habitués.

Voici ce qui explique cette différence spectaculaire :

| Aspect | Applications traditionnelles multipages | Applications modernes monopages |
|--------|----------------------------|-------------------------|
| **Navigation** | Rechargement complet de la page pour chaque écran | Changement instantané du contenu |
| **Performances** | Plus lentes en raison du téléchargement complet du HTML | Plus rapides grâce aux mises à jour partielles |
| **Expérience utilisateur** | Saccades lors du changement de page | Transitions fluides, similaires à celles d'une application |
| **Partage des données** | Difficile entre les pages | Gestion facile de l'état |
| **Développement** | Plusieurs fichiers HTML à maintenir | Un seul fichier HTML avec des modèles dynamiques |

**Comprendre l'évolution :**
- **Les applications traditionnelles** nécessitent des requêtes au serveur pour chaque action de navigation
- **Les applications monopages modernes** se chargent une fois, puis mettent à jour le contenu dynamiquement avec JavaScript
- **Les attentes des utilisateurs** privilégient désormais les interactions instantanées et fluides
- **Les gains de performance** comprennent une réduction de la bande passante et des réponses plus rapides

Dans cette leçon, nous allons créer une application bancaire comportant plusieurs écrans qui s'enchaînent harmonieusement. À l'image des instruments modulaires que les scientifiques reconfigurent pour différentes expériences, nous utiliserons des modèles HTML comme composants réutilisables que l'on peut afficher au besoin.

Vous utiliserez des modèles HTML (des plans réutilisables pour différents écrans), le routage JavaScript (le système qui passe d'un écran à l'autre) et l'API d'historique du navigateur (qui permet au bouton Retour de fonctionner comme prévu). Ce sont les mêmes techniques fondamentales qu'utilisent des frameworks comme React, Vue et Angular.

À la fin, vous aurez une application bancaire fonctionnelle qui illustre les principes professionnels des applications monopages.

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## Quiz avant la leçon

[Quiz avant la leçon](https://ff-quizzes.netlify.app/web/quiz/41)

### Ce dont vous aurez besoin

Nous aurons besoin d'un serveur Web local pour tester notre application bancaire. Installez [Node.js](https://nodejs.org) et exécutez `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` depuis le dossier contenant votre `index.html`. Ouvrez `http://localhost:3000` dans votre navigateur. L'option proxy sert votre application même si vous actualisez une route telle que `/login`.

### Préparation

Sur votre ordinateur, créez un dossier nommé `bank` contenant un fichier nommé `index.html`. Nous allons partir de ce [squelette](https://en.wikipedia.org/wiki/Boilerplate_code) HTML :

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**Voici ce que fournit ce squelette :**
- **Établit** la structure du document HTML5 avec une déclaration DOCTYPE correcte
- **Configure** l'encodage des caractères en UTF-8 pour prendre en charge les textes internationaux
- **Active** le design adaptatif avec la balise meta viewport pour assurer la compatibilité mobile
- **Définit** un titre descriptif qui apparaît dans l'onglet du navigateur
- **Crée** une section body vierge dans laquelle nous construirons notre application

> 📁 **Aperçu de la structure du projet**
> 
> **À la fin de cette leçon, votre projet contiendra :**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Rôle des fichiers :**
> - **index.html** : contient tous les modèles et fournit la structure de l'application
> - **app.js** : gère le routage, la navigation et les modèles
> - **Modèles** : définissent l'interface utilisateur de la connexion, du tableau de bord et des autres écrans

---

## Modèles HTML

Les modèles répondent à un problème fondamental du développement Web. Lorsque Gutenberg a inventé l'imprimerie à caractères mobiles dans les années 1440, il s'est rendu compte qu'au lieu de graver des pages entières, il pouvait créer des blocs de lettres réutilisables et les assembler au besoin. Les modèles HTML reposent sur le même principe : au lieu de créer des fichiers HTML distincts pour chaque écran, vous définissez des structures réutilisables qui peuvent être affichées au besoin.

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

Voyez les modèles comme des plans des différentes parties de votre application. Tout comme un architecte crée un plan et l'utilise plusieurs fois au lieu de redessiner des pièces identiques, nous créons des modèles une seule fois et les instancions au besoin. Le navigateur conserve ces modèles masqués jusqu'à ce que JavaScript les active.

Si vous voulez créer plusieurs écrans pour une page Web, une solution consiste à créer un fichier HTML pour chaque écran que vous souhaitez afficher. Cette solution présente toutefois quelques inconvénients :

- Vous devez recharger tout le HTML lorsque vous passez d'un écran à l'autre, ce qui peut être lent.
- Il est difficile de partager des données entre les différents écrans.

Une autre approche consiste à n'avoir qu'un seul fichier HTML et à définir plusieurs [modèles HTML](https://developer.mozilla.org/docs/Web/HTML/Element/template) à l'aide de l'élément `<template>`. Un modèle est un bloc HTML réutilisable que le navigateur n'affiche pas et qui doit être instancié à l'exécution à l'aide de JavaScript.

### Créons l'application

Nous allons créer une application bancaire comportant deux écrans principaux : une page de connexion et un tableau de bord. Commençons par ajouter un élément d'espace réservé dans le corps de notre HTML : c'est là qu'apparaîtront tous nos différents écrans :

```html
<div id="app">Loading...</div>
```

**Comprendre cet espace réservé :**
- **Crée** un conteneur portant l'ID « app » où tous les écrans seront affichés
- **Affiche** un message de chargement jusqu'à ce que JavaScript initialise le premier écran
- **Fournit** un point d'ancrage unique pour notre contenu dynamique
- **Permet** de le cibler facilement depuis JavaScript à l'aide de `document.getElementById()`

> 💡 **Conseil de pro** : puisque le contenu de cet élément sera remplacé, nous pouvons y mettre un message ou un indicateur de chargement qui sera affiché pendant le chargement de l'application.

Ensuite, ajoutons le modèle HTML de la page de connexion. Pour l'instant, nous allons simplement y mettre un titre et une section contenant un lien qui nous servira à effectuer la navigation.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**Détails de ce modèle de connexion :**
- **Définit** un modèle doté de l'identifiant unique « login » pour permettre son ciblage par JavaScript
- **Inclut** un titre principal qui établit l'image de marque de l'application
- **Contient** un élément `<section>` sémantique qui regroupe le contenu associé
- **Fournit** un lien de navigation qui dirigera les utilisateurs vers le tableau de bord

Ajoutons ensuite un autre modèle HTML pour la page du tableau de bord. Cette page contiendra différentes sections :

- Un en-tête avec un titre et un lien de déconnexion
- Le solde actuel du compte bancaire
- Une liste de transactions affichées dans un tableau

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**Comprenons chaque partie de ce tableau de bord :**
- **Structure** la page à l'aide d'un élément `<header>` sémantique contenant la navigation
- **Affiche** le titre de l'application de façon uniforme sur les écrans pour assurer son image de marque
- **Fournit** un lien de déconnexion qui renvoie à l'écran de connexion
- **Affiche** le solde actuel du compte dans une section dédiée
- **Organise** les données des transactions dans un tableau HTML correctement structuré
- **Définit** les en-têtes de colonnes du tableau : Date, Objet et Montant
- **Laisse** le corps du tableau vide afin d'y insérer du contenu dynamique plus tard

> 💡 **Conseil de pro** : pour voir à quoi ressembleront vos modèles HTML, vous pouvez commenter les lignes `<template>` et `</template>` en les encadrant avec `<!-- -->`.

### 🔄 **Point de contrôle pédagogique**
**Comprendre le système de modèles** : avant d'implémenter JavaScript, assurez-vous de comprendre :
- ✅ En quoi les modèles diffèrent des éléments HTML ordinaires
- ✅ Pourquoi les modèles restent masqués jusqu'à leur activation par JavaScript
- ✅ L'importance d'une structure HTML sémantique dans les modèles
- ✅ Comment les modèles permettent de créer des composants d'interface réutilisables

**Auto-évaluation rapide** : que se passe-t-il si vous retirez les balises `<template>` autour de votre HTML ?
*Réponse : le contenu devient immédiatement visible et perd sa fonctionnalité de modèle*

**Avantages de l'architecture** : les modèles offrent :
- **Réutilisabilité** : une définition, plusieurs instances
- **Performances** : aucune analyse redondante du HTML
- **Facilité de maintenance** : structure de l'interface centralisée
- **Flexibilité** : changement dynamique du contenu

✅ Pourquoi pensez-vous que nous utilisons des attributs `id` sur les modèles ? Pourrions-nous utiliser autre chose, comme des classes ?

## Donner vie aux modèles avec JavaScript

Nous devons maintenant rendre nos modèles fonctionnels. Tout comme une imprimante 3D transforme un plan numérique en objet physique, JavaScript transforme nos modèles masqués en éléments visibles et interactifs que les utilisateurs peuvent voir et utiliser.

Le processus suit trois étapes constantes qui constituent le fondement du développement Web moderne. Une fois ce modèle compris, vous le reconnaîtrez dans de nombreux frameworks et bibliothèques.

Si vous essayez d'ouvrir votre fichier HTML actuel dans un navigateur, vous verrez qu'il reste bloqué sur `Loading...`. C'est parce que nous devons ajouter du code JavaScript pour instancier et afficher les modèles HTML.

L'instanciation d'un modèle se fait généralement en 3 étapes :

1. Récupérez l'élément modèle dans le DOM, par exemple avec [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Clonez l'élément modèle à l'aide de [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Attachez-le au DOM sous un élément visible, par exemple avec [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Détail visuel du processus :**
- **Étape 1** repère le modèle masqué dans la structure du DOM
- **Étape 2** crée une copie de travail qui peut être modifiée sans risque
- **Étape 3** insère la copie dans la zone visible de la page
- **Résultat** : un écran fonctionnel avec lequel les utilisateurs peuvent interagir

✅ Pourquoi devons-nous cloner le modèle avant de l'attacher au DOM ? À votre avis, que se passerait-il si nous sautions cette étape ?

### Tâche

Créez un nouveau fichier nommé `app.js` dans le dossier de votre projet et importez ce fichier dans la section `<head>` de votre HTML :

```html
<script src="app.js" defer></script>
```

**Comprendre cet import de script :**
- **Lie** le fichier JavaScript à notre document HTML
- **Utilise** l'attribut `defer` pour s'assurer que le script s'exécute une fois l'analyse du HTML terminée
- **Permet** d'accéder à tous les éléments du DOM, puisqu'ils sont entièrement chargés avant l'exécution du script
- **Suit** les bonnes pratiques modernes en matière de chargement des scripts et de performances

Maintenant, dans `app.js`, nous allons créer une nouvelle fonction `updateRoute` :

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Voici ce qui se passe, étape par étape :**
- **Repère** l'élément modèle à l'aide de son identifiant unique
- **Crée** une copie complète du contenu du modèle à l'aide de `cloneNode(true)`
- **Trouve** le conteneur de l'application où le contenu sera affiché
- **Efface** tout contenu déjà présent dans le conteneur de l'application
- **Insère** le contenu du modèle cloné dans le DOM visible

Appelez maintenant cette fonction avec l'un des modèles et observez le résultat.

```js
updateRoute('login');
```

**Ce que fait cet appel de fonction :**
- **Active** le modèle de connexion en transmettant son identifiant en paramètre
- **Montre** comment passer par programmation d'un écran de l'application à un autre
- **Affiche** l'écran de connexion à la place du message « Loading... »

✅ À quoi sert ce code `app.innerHTML = '';` ? Que se passe-t-il sans lui ?

## Créer des routes

Le routage consiste essentiellement à associer des URL au contenu approprié. Pensez aux premiers opérateurs téléphoniques qui utilisaient des standards pour mettre en relation les appels : ils recevaient une demande et l'acheminaient vers la bonne destination. Le routage Web fonctionne de la même manière : il reçoit une demande d'URL et détermine quel contenu afficher.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

Traditionnellement, les serveurs Web géraient cela en servant différents fichiers HTML pour différentes URL. Puisque nous créons une application monopage, nous devons gérer ce routage nous-mêmes avec JavaScript. Cette approche nous donne davantage de contrôle sur l'expérience utilisateur et les performances.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**Comprendre le fonctionnement du routage :**
- **Les changements d'URL** déclenchent une recherche dans la configuration de nos routes
- **Les routes valides** correspondent à des identifiants de modèles précis à afficher
- **Les routes invalides** déclenchent un comportement de repli pour éviter les états incohérents
- **L'affichage des modèles** suit le processus en trois étapes que nous avons vu précédemment

Dans une application Web, le *routage* désigne l'association des **URL** aux écrans à afficher. Sur un site Web composé de plusieurs fichiers HTML, cela se fait automatiquement, car les chemins des fichiers sont reflétés dans l'URL. Par exemple, avec ces fichiers dans le dossier de votre projet :

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Si vous créez un serveur Web dont la racine est `mywebsite`, la correspondance avec les URL sera la suivante :

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

Cependant, notre application Web utilise un seul fichier HTML contenant tous les écrans ; ce comportement par défaut ne nous sera donc pas utile. Nous devons créer cette correspondance manuellement et mettre à jour le modèle affiché à l'aide de JavaScript.

### Tâche

Nous utiliserons un objet simple pour créer une [table de correspondance](https://en.wikipedia.org/wiki/Associative_array) entre les chemins d'URL et nos modèles. Ajoutez cet objet en haut de votre fichier `app.js`.

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Comprendre cette configuration des routes :**
- **Définit** une correspondance entre les chemins d'URL et les identifiants des modèles
- **Utilise** la syntaxe des objets, où les clés sont des chemins d'URL et les valeurs contiennent les informations du modèle
- **Permet** de trouver facilement quel modèle afficher pour une URL donnée
- **Fournit** une structure évolutive permettant d’ajouter de nouvelles routes à l’avenir

Modifions maintenant un peu la fonction `updateRoute`. Au lieu de transmettre directement `templateId` en argument, nous voulons le récupérer en examinant d’abord l’URL actuelle, puis utiliser notre map pour obtenir la valeur d’ID de modèle correspondante. Nous pouvons utiliser [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) pour récupérer uniquement la partie chemin de l’URL.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Explication de ce qui se passe ici :**
- **Extrait** le chemin actuel de l’URL du navigateur à l’aide de `window.location.pathname`
- **Recherche** la configuration de route correspondante dans notre objet routes
- **Récupère** l’ID de modèle depuis la configuration de route
- **Suit** le même processus de rendu de modèle qu’auparavant
- **Crée** un système dynamique qui réagit aux changements d’URL

Nous avons ici associé les routes que nous avons déclarées aux modèles correspondants. Vous pouvez vérifier que cela fonctionne correctement en modifiant manuellement l’URL dans votre navigateur.

✅ Que se passe-t-il si vous saisissez un chemin inconnu dans l’URL ? Comment pourrions-nous résoudre ce problème ?

## Ajouter la navigation

Une fois le routage configuré, les utilisateurs ont besoin d’un moyen de naviguer dans l’application. Les sites Web traditionnels rechargent les pages entières lorsque l’on clique sur des liens, mais nous voulons mettre à jour à la fois l’URL et le contenu sans actualiser la page. Cela offre une expérience plus fluide, similaire à la manière dont les applications de bureau passent d’une vue à l’autre.

Nous devons coordonner deux éléments : mettre à jour l’URL du navigateur afin que les utilisateurs puissent ajouter des pages à leurs favoris et partager des liens, et afficher le contenu approprié. Lorsqu’elle est correctement mise en œuvre, cette approche crée la navigation fluide à laquelle les utilisateurs s’attendent dans les applications modernes.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 **Point de contrôle pédagogique**
**Architecture des applications monopages** : vérifiez votre compréhension du système dans son ensemble :
- ✅ En quoi le routage côté client diffère-t-il du routage traditionnel côté serveur ?
- ✅ Pourquoi l’API History est-elle essentielle à la navigation dans une SPA ?
- ✅ Comment les modèles permettent-ils d’afficher du contenu dynamique sans recharger les pages ?
- ✅ Quel rôle la gestion des événements joue-t-elle dans l’interception de la navigation ?

**Intégration du système** : votre SPA illustre :
- **Gestion des modèles** : des composants d’interface utilisateur réutilisables avec du contenu dynamique
- **Routage côté client** : gestion des URL sans requêtes au serveur
- **Architecture événementielle** : navigation réactive et interactions utilisateur
- **Intégration au navigateur** : gestion correcte de l’historique et prise en charge des boutons précédent/suivant
- **Optimisation des performances** : transitions rapides et charge réduite sur le serveur

**Modèles professionnels** : vous avez mis en œuvre :
- **Séparation modèle-vue** : les modèles sont séparés de la logique de l’application
- **Gestion de l’état** : l’état de l’URL est synchronisé avec le contenu affiché
- **Amélioration progressive** : JavaScript améliore les fonctionnalités de base du HTML
- **Expérience utilisateur** : navigation fluide, semblable à celle d’une application, sans actualisation des pages

> � **Éclairage sur l’architecture** : composants du système de navigation
>
> **Ce que vous construisez :**
> - **🔄 Gestion des URL** : met à jour la barre d’adresse du navigateur sans recharger les pages
> - **📋 Système de modèles** : remplace le contenu de façon dynamique selon la route actuelle  
> - **📚 Intégration de l’historique** : conserve la fonctionnalité des boutons précédent/suivant du navigateur
> - **🛡️ Gestion des erreurs** : solutions de repli adaptées pour les routes non valides ou manquantes
>
> **Comment les composants fonctionnent ensemble :**
> - **Écoute** les événements de navigation (clics, changements d’historique)
> - **Met à jour** l’URL à l’aide de l’API History
> - **Affiche** le modèle approprié pour la nouvelle route
> - **Maintient** une expérience utilisateur fluide en permanence

L’étape suivante pour notre application consiste à permettre la navigation entre les pages sans avoir à modifier manuellement l’URL. Cela implique deux choses :

  1. Mettre à jour l’URL actuelle
  2. Mettre à jour le modèle affiché en fonction de la nouvelle URL

Nous nous sommes déjà occupés de la deuxième partie avec la fonction `updateRoute` ; il nous faut donc trouver comment mettre à jour l’URL actuelle.

Nous devrons utiliser JavaScript, et plus précisément [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), qui permet de mettre à jour l’URL et de créer une nouvelle entrée dans l’historique de navigation sans recharger le HTML.

> ⚠️ **Remarque importante** : même si l’élément d’ancrage HTML [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) peut être utilisé seul pour créer des liens hypertexte vers différentes URL, il entraînera par défaut le rechargement du HTML par le navigateur. Il est nécessaire d’empêcher ce comportement lors de la gestion du routage avec du JavaScript personnalisé, en utilisant la fonction preventDefault() sur l’événement de clic.

### Tâche

Créons une nouvelle fonction que nous pourrons utiliser pour naviguer dans notre application :

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**Comprendre cette fonction de navigation :**
- **Met à jour** l’URL du navigateur vers le nouveau chemin à l’aide de `history.pushState`
- **Ajoute** une nouvelle entrée à la pile d’historique du navigateur pour assurer la prise en charge des boutons précédent/suivant
- **Déclenche** la fonction `updateRoute()` pour afficher le modèle correspondant
- **Maintient** l’expérience d’application monopage sans recharger les pages

Cette méthode met d’abord à jour l’URL actuelle en fonction du chemin fourni, puis met à jour le modèle. La propriété `window.location.origin` renvoie la racine de l’URL, ce qui nous permet de reconstruire une URL complète à partir d’un chemin donné.

Maintenant que nous disposons de cette fonction, nous pouvons résoudre le problème qui survient lorsqu’un chemin ne correspond à aucune route définie. Nous allons modifier la fonction `updateRoute` en ajoutant une solution de repli vers l’une des routes existantes si aucune correspondance n’est trouvée.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Points clés à retenir :**
- **Vérifie** si une route existe pour le chemin actuel
- **Redirige** vers la page de connexion lorsqu’une route non valide est utilisée
- **Fournit** un mécanisme de repli qui évite les problèmes de navigation
- **Garantit** que les utilisateurs voient toujours un écran valide, même si l’URL est incorrecte

Si aucune route n’est trouvée, nous allons désormais rediriger vers la page `login`.

Créons maintenant une fonction qui récupère l’URL lors d’un clic sur un lien et empêche le comportement par défaut des liens du navigateur :

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**Explication de ce gestionnaire de clic :**
- **Empêche** le comportement par défaut des liens du navigateur à l’aide de `preventDefault()`
- **Extrait** l’URL de destination depuis l’élément de lien sur lequel on a cliqué
- **Appelle** notre fonction de navigation personnalisée au lieu de recharger la page
- **Maintient** l’expérience fluide de l’application monopage

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Ce que permet cette liaison onclick :**
- **Relie** chaque lien à notre système de navigation personnalisé
- **Transmet** l’événement de clic à notre fonction `onLinkClick` pour traitement
- **Permet** une navigation fluide sans recharger les pages
- **Maintient** une structure d’URL correcte que les utilisateurs peuvent ajouter à leurs favoris ou partager

L’attribut [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) associe l’événement `click` à du code JavaScript, ici l’appel à la fonction `navigate()`.

Essayez de cliquer sur ces liens ; vous devriez maintenant pouvoir naviguer entre les différents écrans de votre application.

✅ La méthode `history.pushState` fait partie de la norme HTML5 et est implémentée dans [tous les navigateurs modernes](https://caniuse.com/?search=pushState). Si vous développez une application Web pour des navigateurs plus anciens, vous pouvez utiliser une astuce à la place de cette API : en utilisant un [caractère dièse (`#`)](https://en.wikipedia.org/wiki/URI_fragment) avant le chemin, vous pouvez mettre en place un routage compatible avec la navigation par ancrage classique et qui ne recharge pas la page, car sa fonction était de créer des liens internes à une page.

## Faire fonctionner les boutons précédent et suivant

Les boutons précédent et suivant sont essentiels à la navigation sur le Web, un peu comme les contrôleurs de mission de la NASA qui peuvent consulter les états précédents du système pendant les missions spatiales. Les utilisateurs s’attendent à ce que ces boutons fonctionnent ; lorsqu’ils ne fonctionnent pas, l’expérience de navigation attendue est compromise.

Notre application monopage nécessite une configuration supplémentaire pour prendre cela en charge. Le navigateur conserve une pile d’historique (que nous alimentons avec `history.pushState`), mais lorsque les utilisateurs parcourent cet historique, notre application doit réagir en mettant à jour le contenu affiché en conséquence.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**Points d’interaction clés :**
- **Les actions des utilisateurs** déclenchent la navigation par des clics ou des boutons du navigateur
- **L’application intercepte** les clics sur les liens pour éviter le rechargement des pages
- **L’API History** gère les changements d’URL et la pile d’historique du navigateur
- **Les modèles** fournissent la structure de contenu de chaque écran
- **Les écouteurs d’événements** garantissent que l’application réagit à tous les types de navigation

L’utilisation de `history.pushState` crée de nouvelles entrées dans l’historique de navigation du navigateur. Vous pouvez le vérifier en maintenant le *bouton Précédent* de votre navigateur enfoncé : une liste similaire à celle-ci devrait s’afficher :

![Capture d’écran de l’historique de navigation](../../../../translated_images/fr/history.7fdabbafa521e064.webp)

Si vous cliquez plusieurs fois sur le bouton Précédent, vous constaterez que l’URL actuelle change et que l’historique est mis à jour, mais que le même modèle continue de s’afficher.

C’est parce que l’application ne sait pas qu’elle doit appeler `updateRoute()` à chaque changement de l’historique. Si vous consultez la [documentation de `history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), vous verrez que si l’état change — c’est-à-dire si nous accédons à une URL différente — l’événement [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) est déclenché. Nous allons l’utiliser pour résoudre ce problème.

### Tâche

Pour nous assurer que le modèle affiché est mis à jour lorsque l’historique du navigateur change, nous allons associer une nouvelle fonction qui appelle `updateRoute()`. Nous allons l’ajouter à la fin de notre fichier `app.js` :

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Comprendre cette intégration de l’historique :**
- **Écoute** les événements `popstate` qui se produisent lorsque les utilisateurs naviguent avec les boutons du navigateur
- **Utilise** une fonction fléchée pour définir un gestionnaire d’événement de manière concise
- **Appelle** automatiquement `updateRoute()` chaque fois que l’état de l’historique change
- **Initialise** l’application en appelant `updateRoute()` au premier chargement de la page
- **Garantit** que le bon modèle s’affiche, quelle que soit la manière dont les utilisateurs naviguent

> 💡 **Conseil de pro** : nous avons utilisé une [fonction fléchée](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) ici pour déclarer notre gestionnaire d’événement `popstate` de manière concise, mais une fonction classique conviendrait tout aussi bien.

Voici une vidéo de révision sur les fonctions fléchées :

[![Fonctions fléchées](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Fonctions fléchées")

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo sur les fonctions fléchées.

Essayez maintenant d’utiliser les boutons précédent et suivant de votre navigateur et vérifiez que la route affichée est correctement mise à jour cette fois-ci.

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Testez la navigation de votre application bancaire avec les boutons précédent/suivant du navigateur
- [ ] Essayez de saisir manuellement différentes URL dans la barre d’adresse pour tester le routage
- [ ] Ouvrez les outils de développement du navigateur et examinez comment les modèles sont clonés dans le DOM
- [ ] Essayez d’ajouter des instructions console.log pour suivre le déroulement du routage

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Répondez au questionnaire de fin de leçon et comprenez les concepts d’architecture des SPA
- [ ] Ajoutez du style CSS pour donner un aspect professionnel aux modèles de votre application bancaire
- [ ] Relevez le défi de créer une page d’erreur 404 avec une gestion correcte des erreurs
- [ ] Relevez le défi de créer une page de crédits avec des fonctionnalités de routage supplémentaires
- [ ] Ajoutez des états de chargement et des transitions lors du changement de modèle

### 📅 **Votre parcours de développement d’une SPA sur une semaine**
- [ ] Terminez l’application bancaire complète avec des formulaires, la gestion des données et leur persistance
- [ ] Ajoutez des fonctionnalités de routage avancées, comme les paramètres de route et les routes imbriquées
- [ ] Mettez en place des gardes de navigation et un routage basé sur l’authentification
- [ ] Créez des composants de modèle réutilisables et une bibliothèque de composants
- [ ] Ajoutez des animations et des transitions pour une expérience utilisateur plus fluide
- [ ] Déployez votre SPA sur une plateforme d’hébergement et configurez correctement le routage

### 🌟 **Maîtriser l’architecture frontend en un mois**
- [ ] Créez des SPA complexes à l’aide de frameworks modernes comme React, Vue ou Angular
- [ ] Apprenez les modèles et bibliothèques avancés de gestion de l’état
- [ ] Maîtrisez les outils de build et les flux de développement pour créer des SPA
- [ ] Mettez en œuvre des fonctionnalités d’application Web progressive et un fonctionnement hors ligne
- [ ] Étudiez les techniques d’optimisation des performances pour les SPA de grande envergure
- [ ] Contribuez à des projets de SPA open source et partagez vos connaissances

## 🎯 Chronologie pour maîtriser votre application monopage

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ Récapitulatif de votre boîte à outils de développement SPA

Après avoir terminé cette leçon, vous maîtrisez désormais :
- **Architecture des modèles** : composants HTML réutilisables avec rendu de contenu dynamique
- **Routage côté client** : gestion des URL et navigation sans recharger les pages
- **Intégration au navigateur** : utilisation de l’API History et prise en charge des boutons précédent/suivant
- **Systèmes événementiels** : gestion de la navigation et des interactions utilisateur
- **Manipulation du DOM** : clonage de modèles, changement de contenu et gestion des éléments
- **Gestion des erreurs** : solutions de repli adaptées en cas de routes non valides ou de contenu manquant
- **Modèles de performance** : stratégies efficaces de chargement et de rendu du contenu

**Applications concrètes** : vos compétences en développement de SPA s’appliquent directement aux domaines suivants :
- **Applications Web modernes** : développement avec React, Vue, Angular et d’autres frameworks
- **Applications Web progressives** : applications fonctionnant hors ligne et offrant une expérience semblable à celle d’une application
- **Tableaux de bord d’entreprise** : applications professionnelles complexes comportant plusieurs vues
- **Plateformes de commerce électronique** : catalogues de produits, paniers et processus de paiement
- **Gestion de contenu** : interfaces de création et de modification de contenu dynamique
- **Développement mobile** : applications hybrides utilisant des technologies Web

**Compétences professionnelles acquises** : Vous pouvez désormais :
- **Concevoir l’architecture** d’applications monopages en séparant correctement les préoccupations
- **Mettre en œuvre** des systèmes de routage côté client qui s’adaptent à la complexité de l’application
- **Déboguer** des flux de navigation complexes à l’aide des outils de développement du navigateur
- **Optimiser** les performances de l’application grâce à une gestion efficace des modèles
- **Concevoir** des expériences utilisateur natives et réactives

**Concepts de développement frontend maîtrisés** :
- **Architecture des composants** : modèles d’interface utilisateur réutilisables et systèmes de modèles
- **Synchronisation de l’état** : gestion de l’état de l’URL et historique du navigateur
- **Programmation événementielle** : gestion des interactions utilisateur et navigation
- **Optimisation des performances** : manipulation efficace du DOM et chargement du contenu
- **Conception de l’expérience utilisateur** : transitions fluides et navigation intuitive

**Étape suivante** : Vous êtes prêt à découvrir les frameworks frontend modernes, la gestion avancée de l’état ou à créer des applications d’entreprise complexes !

🌟 **Succès débloqué** : Vous avez créé les bases d’une application monopage professionnelle en utilisant des modèles d’architecture web moderne !

---

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez l’application bancaire en mettant en œuvre la gestion des erreurs et un modèle de page 404 pour les routes non valides, afin d’améliorer l’expérience utilisateur lors de la navigation vers des pages inexistantes.

**Prompt :** Créez un nouveau modèle HTML avec l’identifiant "not-found" qui affiche une page d’erreur 404 conviviale avec une mise en forme. Modifiez ensuite la logique de routage JavaScript pour afficher ce modèle lorsque les utilisateurs accèdent à des URL non valides, et ajoutez un bouton « Retour à l’accueil » qui renvoie à la page de connexion.

Pour en savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## 🚀 Défi

Ajoutez un nouveau modèle et une route pour une troisième page qui présente les crédits de cette application.

**Objectifs du défi :**
- **Créer** un nouveau modèle HTML avec une structure de contenu adaptée
- **Ajouter** la nouvelle route à l’objet de configuration des routes
- **Inclure** des liens de navigation vers la page des crédits et depuis celle-ci
- **Tester** le bon fonctionnement de toute la navigation avec l’historique du navigateur

## Quiz après le cours

[Quiz après le cours](https://ff-quizzes.netlify.app/web/quiz/42)

## Révision et étude personnelle

Le routage est l’un des aspects étonnamment délicats du développement web, en particulier à mesure que le web passe du rechargement des pages au rechargement des pages des applications monopages. Lisez un peu comment [le service Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) gère le routage. Pouvez-vous expliquer pourquoi certaines des décisions décrites dans ce document sont nécessaires ?

**Ressources d’apprentissage supplémentaires :**
- **Découvrez** comment des frameworks populaires comme React Router et Vue Router mettent en œuvre le routage côté client
- **Recherchez** les différences entre le routage basé sur les fragments et le routage via l’API History
- **Découvrez** le rendu côté serveur (SSR) et son effet sur les stratégies de routage
- **Étudiez** la gestion du routage et de la navigation par les applications web progressives (PWA)

## Devoir

[Améliorer le routage](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->