# Créer une application bancaire, partie 3 : méthodes de récupération et d’utilisation des données

Pensez à l’ordinateur de l’Enterprise dans Star Trek : lorsque le capitaine Picard demande l’état du vaisseau, les informations apparaissent instantanément, sans que toute l’interface s’arrête puis se reconstruise. C’est exactement ce flux d’informations fluide que nous allons créer ici avec la récupération dynamique des données.

Pour le moment, votre application bancaire ressemble à un journal imprimé : informative, mais statique. Nous allons la transformer en quelque chose qui s’apparente davantage au centre de contrôle de mission de la NASA, où les données circulent en continu et sont mises à jour en temps réel sans interrompre le travail de l’utilisateur.

Vous apprendrez à communiquer avec les serveurs de manière asynchrone, à gérer les données qui arrivent à des moments différents et à transformer des informations brutes en quelque chose d’utile pour vos utilisateurs. C’est ce qui distingue une démo d’un logiciel prêt pour la production.

## ⚡ Ce que vous pouvez faire dans les 5 prochaines minutes

**Parcours de démarrage rapide pour les développeurs pressés**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **Minute 1-2** : Démarrez votre serveur API (`cd api && npm start`) et testez la connexion
- **Minute 3** : Créez une fonction `getAccount()` de base avec fetch
- **Minute 4** : Reliez le formulaire de connexion à l’aide de `action="javascript:login()"`
- **Minute 5** : Testez la connexion et observez les données du compte apparaître dans la console

**Commandes de test rapide** :
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

**Pourquoi c’est important** : En 5 minutes, vous découvrirez la magie de la récupération asynchrone des données qui alimente toutes les applications web modernes. C’est la base qui donne aux applications une apparence réactive et dynamique.

## 🗺️ Votre parcours d’apprentissage des applications web pilotées par les données

```mermaid
journey
    title From Static Pages to Dynamic Applications
    section Understanding the Evolution
      Traditional page reloads: 3: You
      Discover AJAX/SPA benefits: 5: You
      Master Fetch API patterns: 7: You
    section Building Authentication
      Create login functions: 4: You
      Handle async operations: 6: You
      Manage user sessions: 8: You
    section Dynamic UI Updates
      Learn DOM manipulation: 5: You
      Build transaction displays: 7: You
      Create responsive dashboards: 9: You
    section Professional Patterns
      Template-based rendering: 6: You
      Error handling strategies: 7: You
      Performance optimization: 8: You
```

**Votre destination** : À la fin de cette leçon, vous comprendrez comment les applications web modernes récupèrent, traitent et affichent les données de manière dynamique, créant ainsi les expériences utilisateur fluides que nous attendons des applications professionnelles.

## Quiz préalable au cours

[Quiz préalable au cours](https://ff-quizzes.netlify.app/web/quiz/45)

### Prérequis

Avant de vous lancer dans la récupération des données, assurez-vous d’avoir les éléments suivants :

- **Leçon précédente** : Terminez le [formulaire de connexion et d’inscription](../2-forms/README.md) : nous nous appuierons sur ces bases
- **Serveur local** : Installez [Node.js](https://nodejs.org) et [lancez l’API du serveur](../api/README.md) pour fournir les données des comptes
- **Connexion à l’API** : Testez la connexion à votre serveur avec cette commande :

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

Ce test rapide vérifie que tous les composants communiquent correctement :
- Vérifie que Node.js fonctionne correctement sur votre système
- Confirme que votre serveur API est actif et répond
- Vérifie que votre application peut joindre le serveur (comme lorsqu’on vérifie les communications radio avant une mission)

## 🧠 Vue d’ensemble de l’écosystème de gestion des données

```mermaid
mindmap
  root((Data Management))
    Authentication Flow
      Login Process
        Form Validation
        Credential Verification
        Session Management
      User State
        Global Account Object
        Navigation Guards
        Error Handling
    API Communication
      Fetch Patterns
        GET Requests
        POST Requests
        Error Responses
      Data Formats
        JSON Processing
        URL Encoding
        Response Parsing
    Dynamic UI Updates
      DOM Manipulation
        Safe Text Updates
        Element Creation
        Template Cloning
      User Experience
        Real-time Updates
        Error Messages
        Loading States
    Security Considerations
      XSS Prevention
        textContent Usage
        Input Sanitization
        Safe HTML Creation
      CORS Handling
        Cross-Origin Requests
        Header Configuration
        Development Setup
```

**Principe fondamental** : les applications web modernes sont des systèmes d’orchestration des données : elles coordonnent les interfaces utilisateur, les API serveur et les modèles de sécurité des navigateurs pour créer des expériences fluides et réactives.

---

## Comprendre la récupération des données dans les applications web modernes

La manière dont les applications web gèrent les données a considérablement évolué au cours des deux dernières décennies. Comprendre cette évolution vous aidera à apprécier la puissance des techniques modernes comme AJAX et l’API Fetch, et à comprendre pourquoi elles sont devenues des outils indispensables pour les développeurs web.

Voyons comment fonctionnaient les sites web traditionnels, en comparaison avec les applications dynamiques et réactives que nous créons aujourd’hui.

### Applications multipages traditionnelles (MPA)

Aux débuts du web, chaque clic ressemblait à un changement de chaîne sur un vieux téléviseur : l’écran devenait noir, puis se réglait lentement sur le nouveau contenu. C’était la réalité des premières applications web, où chaque interaction impliquait de reconstruire entièrement la page depuis le début.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    
    User->>Browser: Clicks link or submits form
    Browser->>Server: Requests new HTML page
    Note over Browser: Page goes blank
    Server->>Browser: Returns complete HTML page
    Browser->>User: Displays new page (flash/reload)
```

![Flux de mise à jour dans une application multipage](../../../../translated_images/fr/mpa.7f7375a1a2d4aa77.webp)

**Pourquoi cette approche semblait lourde :**
- Chaque clic impliquait de reconstruire toute la page depuis le début
- Les utilisateurs étaient interrompus en pleine réflexion par ces agaçants clignotements de page
- Votre connexion Internet devait télécharger sans cesse le même en-tête et le même pied de page
- Les applications ressemblaient davantage à un classeur à parcourir qu’à un logiciel à utiliser

### Applications monopages modernes (SPA)

AJAX (JavaScript asynchrone et XML) a complètement changé la donne. À l’image de la conception modulaire de la Station spatiale internationale, où les astronautes peuvent remplacer des composants individuels sans reconstruire toute la structure, AJAX nous permet de mettre à jour des parties spécifiques d’une page web sans tout recharger. Malgré son nom qui mentionne XML, nous utilisons surtout JSON aujourd’hui, mais le principe fondamental reste le même : ne mettre à jour que ce qui doit changer.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JavaScript
    participant Server
    
    User->>Browser: Interacts with page
    Browser->>JavaScript: Triggers event handler
    JavaScript->>Server: Fetches only needed data
    Server->>JavaScript: Returns JSON data
    JavaScript->>Browser: Updates specific page elements
    Browser->>User: Shows updated content (no reload)
```

![Flux de mise à jour dans une application monopage](../../../../translated_images/fr/spa.268ec73b41f992c2.webp)

**Pourquoi les SPA sont tellement plus agréables :**
- Seules les parties qui ont réellement changé sont mises à jour (pratique, non ?)
- Fini les interruptions brutales : vos utilisateurs gardent le fil
- Moins de données transitant par le réseau signifie un chargement plus rapide
- Tout semble rapide et réactif, comme les applications sur votre téléphone

### L’évolution vers l’API Fetch moderne

Les navigateurs modernes proposent l’[API `Fetch`](https://developer.mozilla.org/docs/Web/API/Fetch_API), qui remplace l’ancien [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest). C’est comme la différence entre utiliser un télégraphe et envoyer un courriel : l’API Fetch utilise des promesses pour produire un code asynchrone plus clair et gère naturellement JSON.

| Fonctionnalité | XMLHttpRequest | API Fetch |
|---------|----------------|----------|
| **Syntaxe** | Complexe, basée sur les rappels | Claire, basée sur les promesses |
| **Gestion de JSON** | Analyse manuelle requise | Méthode `.json()` intégrée |
| **Gestion des erreurs** | Informations limitées sur les erreurs | Détails complets sur les erreurs |
| **Prise en charge moderne** | Compatibilité héritée | Promesses ES6+ et async/await |

> 💡 **Compatibilité des navigateurs** : Bonne nouvelle : l’API Fetch fonctionne dans tous les navigateurs modernes ! Pour connaître les versions prises en charge, consultez [caniuse.com](https://caniuse.com/fetch), qui présente toutes les informations de compatibilité.
> 
**En résumé :**
- Fonctionne parfaitement dans Chrome, Firefox, Safari et Edge (en gros, partout où se trouvent vos utilisateurs)
- Seul Internet Explorer a besoin d’aide supplémentaire (et franchement, il est temps de laisser IE partir)
- Vous prépare parfaitement aux élégants modèles async/await que nous utiliserons plus tard

### Implémenter la connexion utilisateur et la récupération des données

Nous allons maintenant implémenter le système de connexion qui transformera votre application bancaire, d’un affichage statique en une application fonctionnelle. Comme les protocoles d’authentification utilisés dans les installations militaires sécurisées, nous vérifierons les identifiants des utilisateurs, puis leur donnerons accès à leurs données spécifiques.

Nous allons procéder par étapes, en commençant par une authentification de base, puis en ajoutant les fonctionnalités de récupération des données.

#### Étape 1 : Créer les bases de la fonction de connexion

Ouvrez votre fichier `app.js` et ajoutez une nouvelle fonction `login`. Elle se chargera du processus d’authentification de l’utilisateur :

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**Voyons cela en détail :**
- Ce mot-clé `async` ? Il indique à JavaScript : « Hé, cette fonction pourrait devoir attendre certaines choses »
- Nous récupérons notre formulaire dans la page (rien de compliqué, il suffit de le trouver grâce à son identifiant)
- Ensuite, nous récupérons le nom d’utilisateur saisi par l’utilisateur
- Voici une astuce pratique : vous pouvez accéder à n’importe quel champ de formulaire grâce à son attribut `name`, sans avoir besoin d’appels supplémentaires à getElementById !

> 💡 **Accès aux formulaires** : chaque contrôle de formulaire est accessible par son nom (défini en HTML à l’aide de l’attribut `name`) comme propriété de l’élément de formulaire. C’est une façon claire et lisible de récupérer les données d’un formulaire.

#### Étape 2 : Créer la fonction de récupération des données du compte

Ensuite, nous allons créer une fonction dédiée à la récupération des données du compte depuis le serveur. Elle suit le même modèle que votre fonction d’inscription, mais se concentre sur la récupération des données :

```javascript
async function getAccount(user) {
  try {
    const response = await fetch('//localhost:5000/api/accounts/' + encodeURIComponent(user));
    return await response.json();
  } catch (error) {
    return { error: error.message || 'Unknown error' };
  }
}
```

**Voici ce que fait ce code :**
- **Utilise** l’API moderne `fetch` pour demander des données de manière asynchrone
- **Construit** une URL de requête GET avec le paramètre du nom d’utilisateur
- **Applique** `encodeURIComponent()` pour gérer en toute sécurité les caractères spéciaux dans les URL
- **Convertit** la réponse au format JSON pour faciliter la manipulation des données
- **Gère** les erreurs avec élégance en renvoyant un objet d’erreur plutôt qu’en provoquant un plantage

> ⚠️ **Note de sécurité** : la fonction `encodeURIComponent()` gère les caractères spéciaux dans les URL. Comme les systèmes de codage utilisés dans les communications navales, elle garantit que votre message arrive exactement comme prévu, en empêchant que des caractères comme « # » ou « & » soient mal interprétés.
> 
**Pourquoi c’est important :**
- Empêche les caractères spéciaux de perturber les URL
- Protège contre les attaques de manipulation d’URL
- Garantit que votre serveur reçoit les données prévues
- Respecte les pratiques de codage sécurisées

#### Comprendre les requêtes HTTP GET

Voici quelque chose qui pourrait vous surprendre : lorsque vous utilisez `fetch` sans option supplémentaire, cela crée automatiquement une requête [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET). C’est parfait pour ce que nous faisons : demander au serveur « Hé, est-ce que je peux voir les données du compte de cet utilisateur ? »

Imaginez les requêtes GET comme une demande polie pour emprunter un livre à la bibliothèque : vous demandez à consulter quelque chose qui existe déjà. Les requêtes POST (utilisées pour l’inscription) ressemblent davantage à la soumission d’un nouveau livre à ajouter à la collection.

| Aspect | Requête GET | Requête POST |
|--------|-------------|-------------|
| **Objectif** | Récupérer des données existantes | Envoyer de nouvelles données au serveur |
| **Paramètres** | Dans le chemin de l’URL ou la chaîne de requête | Dans le corps de la requête |
| **Mise en cache** | Peut être mise en cache par les navigateurs | Généralement pas mise en cache |
| **Sécurité** | Visible dans l’URL et les journaux | Cachée dans le corps de la requête |

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    
    Note over B,S: GET Request (Data Retrieval)
    B->>S: GET /api/accounts/test
    S-->>B: 200 OK + Account Data
    
    Note over B,S: POST Request (Data Submission)
    B->>S: POST /api/accounts + New Account Data
    S-->>B: 201 Created + Confirmation
    
    Note over B,S: Error Handling
    B->>S: GET /api/accounts/nonexistent
    S-->>B: 404 Not Found + Error Message
```

#### Étape 3 : Tout assembler

Passons maintenant à la partie gratifiante : relions la fonction de récupération du compte au processus de connexion. C’est là que tout se met en place :

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
  const data = await getAccount(user);

  if (data.error) {
    return console.log('loginError', data.error);
  }

  account = data;
  navigate('/dashboard');
}
```

Cette fonction suit une séquence claire :
- Récupérer le nom d’utilisateur saisi dans le formulaire
- Demander au serveur les données du compte de l’utilisateur
- Gérer les erreurs qui surviennent pendant le processus
- Stocker les données du compte et accéder au tableau de bord en cas de réussite

> 🎯 **Modèle Async/Await** : puisque `getAccount` est une fonction asynchrone, nous utilisons le mot-clé `await` pour suspendre l’exécution jusqu’à ce que le serveur réponde. Cela empêche le code de continuer avec des données non définies.

#### Étape 4 : Créer un espace pour vos données

Votre application a besoin d’un endroit où conserver les informations du compte une fois chargées. Imaginez cela comme la mémoire à court terme de votre application : un endroit où garder à portée de main les données de l’utilisateur actuel. Ajoutez cette ligne en haut de votre fichier `app.js` :

```javascript
// This holds the current user's account data
let account = null;
```

**Pourquoi en avons-nous besoin :**
- Les données du compte restent accessibles depuis n’importe quelle partie de votre application
- Commencer par `null` signifie que personne n’est encore connecté
- La valeur est mise à jour lorsqu’une personne se connecte ou s’inscrit avec succès
- Cela sert de source unique de vérité : aucune confusion sur l’identité de la personne connectée

#### Étape 5 : Relier votre formulaire

Relions maintenant votre toute nouvelle fonction de connexion à votre formulaire HTML. Modifiez la balise de votre formulaire comme suit :

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**Ce petit changement permet de :**
- Empêcher le comportement par défaut du formulaire, qui consiste à « recharger toute la page »
- Appeler votre fonction JavaScript personnalisée à la place
- Garder une expérience fluide, comme dans une application monopage
- Vous donner le contrôle total de ce qui se passe lorsque les utilisateurs cliquent sur « Connexion »

#### Étape 6 : Améliorer votre fonction d’inscription

Par souci de cohérence, modifiez également votre fonction `register` afin qu’elle stocke les données du compte et accède au tableau de bord :

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**Cette amélioration offre :**
- Une transition **fluide** entre l’inscription et le tableau de bord
- Une expérience utilisateur **cohérente** entre les parcours de connexion et d’inscription
- Un accès **immédiat** aux données du compte après une inscription réussie

#### Tester votre implémentation

```mermaid
flowchart TD
    A[User enters credentials] --> B[Login function called]
    B --> C[Fetch account data from server]
    C --> D{Data received successfully?}
    D -->|Yes| E[Store account data globally]
    D -->|No| F[Display error message]
    E --> G[Navigate to dashboard]
    F --> H[User stays on login page]
```

**C’est le moment de faire un essai :**
1. Créez un nouveau compte pour vérifier que tout fonctionne
2. Essayez de vous connecter avec ces mêmes identifiants
3. Consultez la console de votre navigateur (F12) si quelque chose semble anormal
4. Vérifiez que vous arrivez sur le tableau de bord après une connexion réussie

Si quelque chose ne fonctionne pas, pas de panique ! La plupart des problèmes se résolvent facilement : une faute de frappe ou un serveur API qu’on a oublié de démarrer, par exemple.

#### Quelques mots sur la magie du cross-origin

Vous vous demandez peut-être : « Comment mon application web communique-t-elle avec ce serveur API alors qu’ils utilisent des ports différents ? » Excellente question ! Cela concerne un sujet auquel tous les développeurs web finissent par être confrontés.

> 🔒 **Sécurité cross-origin** : les navigateurs appliquent une « politique de même origine » pour empêcher les communications non autorisées entre différents domaines. Comme le système de contrôle d’accès du Pentagone, ils vérifient que les communications sont autorisées avant de permettre le transfert de données.
> 
**Dans notre configuration :**
- Votre application web s’exécute sur `localhost:3000` (serveur de développement)
- Votre serveur API s’exécute sur `localhost:5000` (serveur backend)
- Le serveur API inclut des [en-têtes CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) qui autorisent explicitement les communications provenant de votre application web

Cette configuration reflète les conditions réelles de développement, où les applications frontend et backend s’exécutent généralement sur des serveurs distincts.

> 📚 **Pour en savoir plus** : approfondissez les API et la récupération des données grâce à ce [module complet de Microsoft Learn sur les API](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon).

## Donner vie à vos données en HTML

Nous allons maintenant rendre les données récupérées visibles pour les utilisateurs en manipulant le DOM. Comme lorsqu’on développe des photographies dans une chambre noire, nous transformons des données invisibles en un contenu que les utilisateurs peuvent voir et avec lequel ils peuvent interagir.

La manipulation du DOM est la technique qui transforme les pages web statiques en applications dynamiques dont le contenu est mis à jour en fonction des interactions des utilisateurs et des réponses du serveur.

### Choisir le bon outil pour la tâche

Pour mettre à jour votre HTML avec JavaScript, plusieurs options s'offrent à vous. Voyez-les comme différents outils dans une boîte à outils : chacun est idéal pour des tâches précises :

| Méthode | Idéale pour | Quand l'utiliser | Niveau de sécurité |
|--------|---------------------|----------------|--------------|
| `textContent` | Afficher des données utilisateur en toute sécurité | Chaque fois que vous affichez du texte | ✅ Infaillible |
| `createElement()` + `append()` | Créer des mises en page complexes | Créer de nouvelles sections/listes | ✅ À toute épreuve |
| `innerHTML` | Définir du contenu HTML | ⚠️ À éviter si possible | ❌ Risqué |

#### La façon sécurisée d'afficher du texte : textContent

La propriété [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) est votre meilleure alliée pour afficher des données utilisateur. C'est comme un videur pour votre page web : rien de dangereux ne passe :

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**Avantages de textContent :**
- Traite tout comme du texte brut (empêche l'exécution de scripts)
- Efface automatiquement le contenu existant
- Efficace pour les mises à jour de texte simples
- Offre une protection intégrée contre les contenus malveillants

#### Créer des éléments HTML dynamiques

Pour les contenus plus complexes, combinez [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) avec la méthode [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) :

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**Comprendre cette approche :**
- **Crée** de nouveaux éléments du DOM par programmation
- **Garde** le contrôle total sur les attributs et le contenu des éléments
- **Permet** de créer des structures d'éléments complexes et imbriquées
- **Préserve** la sécurité en séparant la structure du contenu

> ⚠️ **Considération de sécurité** : Bien que [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) soit présent dans de nombreux tutoriels, il peut exécuter des scripts intégrés. À l'instar des protocoles de sécurité du CERN qui empêchent l'exécution de code non autorisée, utiliser `textContent` et `createElement` offre des solutions plus sûres.
> 
**Risques liés à innerHTML :**
- Exécute toutes les balises `<script>` présentes dans les données utilisateur
- Vulnérable aux attaques par injection de code
- Crée des failles de sécurité potentielles
- Les solutions plus sûres que nous utilisons offrent des fonctionnalités équivalentes

### Rendre les erreurs compréhensibles pour l'utilisateur

Pour l'instant, les erreurs de connexion apparaissent uniquement dans la console du navigateur, où les utilisateurs ne peuvent pas les voir. Comme la différence entre les diagnostics internes d'un pilote et le système d'information des passagers, nous devons communiquer les informations importantes par le canal approprié.

L'affichage de messages d'erreur visibles informe immédiatement les utilisateurs de ce qui s'est mal passé et de la marche à suivre.

#### Étape 1 : Ajouter un emplacement pour les messages d'erreur

Commençons par réserver un emplacement aux messages d'erreur dans votre HTML. Ajoutez ceci juste avant votre bouton de connexion pour que les utilisateurs le voient naturellement :

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**Voici ce qui se passe :**
- Nous créons un conteneur vide qui reste invisible jusqu'à ce qu'on en ait besoin
- Il est placé là où les utilisateurs regardent naturellement après avoir cliqué sur « Connexion »
- Cet `role="alert"` est bien pensé pour les lecteurs d'écran : il indique aux technologies d'assistance « attention, ceci est important ! »
- L'`id` unique offre à notre JavaScript une cible facile à repérer

#### Étape 2 : Créer une fonction utilitaire pratique

Créons une petite fonction utilitaire capable de mettre à jour le texte de n'importe quel élément. C'est le genre de fonction qu'on « écrit une fois et qu'on utilise partout » et qui vous fera gagner du temps :

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**Avantages de la fonction :**
- Interface simple qui ne nécessite que l'ID d'un élément et le contenu textuel
- Localise et met à jour les éléments du DOM en toute sécurité
- Modèle réutilisable qui réduit la duplication de code
- Garantit un comportement de mise à jour cohérent dans toute l'application

#### Étape 3 : Afficher les erreurs pour que les utilisateurs puissent les voir

Remplaçons maintenant ce message invisible dans la console par un message que les utilisateurs peuvent réellement voir. Mettez à jour votre fonction de connexion :

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**Ce petit changement fait une grande différence :**
- Les messages d'erreur apparaissent là où les utilisateurs regardent
- Fini les échecs silencieux et mystérieux
- Les utilisateurs reçoivent un retour immédiat et utile
- Votre application paraît plus professionnelle et mieux conçue

Désormais, si vous faites un essai avec un compte invalide, un message d'erreur utile s'affichera directement sur la page !

![Capture d'écran montrant le message d'erreur affiché pendant la connexion](../../../../translated_images/fr/login-error.416fe019b36a6327.webp)

#### Étape 4 : Favoriser l'inclusion grâce à l'accessibilité

Voici quelque chose d'intéressant à propos de cet `role="alert"` que nous avons ajouté plus tôt : ce n'est pas qu'une décoration ! Ce petit attribut crée ce qu'on appelle une [région dynamique](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions), qui annonce immédiatement les changements aux lecteurs d'écran :

```html
<div id="loginError" role="alert"></div>
```

**Pourquoi est-ce important :**
- Les utilisateurs de lecteurs d'écran entendent le message d'erreur dès qu'il apparaît
- Tout le monde reçoit les mêmes informations importantes, quelle que soit sa manière de naviguer
- C'est une façon simple de rendre votre application accessible à davantage de personnes
- Cela montre que vous vous souciez de créer des expériences inclusives

Ce sont ces petites attentions qui distinguent les bons développeurs des excellents !

### 🎯 Point pédagogique : modèles d'authentification

**Prenez un instant pour réfléchir** : Vous venez de mettre en œuvre un flux d'authentification complet. C'est un modèle fondamental du développement web.

**Auto-évaluation rapide** :
- Pouvez-vous expliquer pourquoi nous utilisons async/await pour les appels d'API ?
- Que se passerait-il si nous oubliions la fonction `encodeURIComponent()` ?
- Comment notre gestion des erreurs améliore-t-elle l'expérience utilisateur ?

**Lien avec le monde réel** : Les modèles que vous avez appris ici (récupération de données asynchrone, gestion des erreurs, retour utilisateur) sont utilisés dans toutes les grandes applications web, des réseaux sociaux aux sites de commerce électronique. Vous acquérez des compétences de niveau professionnel !

**Question défi** : Comment pourriez-vous modifier ce système d'authentification pour gérer plusieurs rôles utilisateur (client, administrateur, guichetier) ? Réfléchissez aux modifications nécessaires pour la structure des données et l'interface utilisateur.

#### Étape 5 : Appliquer le même modèle à l'inscription

Pour assurer la cohérence, mettez en œuvre une gestion des erreurs identique dans votre formulaire d'inscription :

1. **Ajoutez** un élément d'affichage des erreurs à votre HTML d'inscription :
```html
<div id="registerError" role="alert"></div>
```

2. **Mettez à jour** votre fonction register pour qu'elle utilise le même modèle d'affichage des erreurs :
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**Avantages d'une gestion cohérente des erreurs :**
- **Offre** une expérience utilisateur uniforme dans tous les formulaires
- **Réduit** la charge cognitive en utilisant des modèles familiers
- **Simplifie** la maintenance grâce à du code réutilisable
- **Garantit** le respect des normes d'accessibilité dans toute l'application

## Créer votre tableau de bord dynamique

Nous allons maintenant transformer votre tableau de bord statique en une interface dynamique qui affiche les données réelles des comptes. Comme la différence entre un horaire de vol imprimé et les panneaux d'affichage des départs en temps réel dans les aéroports, nous passons d'informations statiques à des affichages réactifs et actualisés en temps réel.

À l'aide des techniques de manipulation du DOM que vous avez apprises, nous allons créer un tableau de bord qui se met automatiquement à jour avec les informations actuelles du compte.

### Découvrir vos données

Avant de commencer, jetons un coup d'œil au type de données renvoyées par votre serveur. Lorsqu'une personne se connecte avec succès, voici toutes les précieuses informations à votre disposition :

```json
{
  "user": "test",
  "currency": "$",
  "description": "Test account",
  "balance": 75,
  "transactions": [
    { "id": "1", "date": "2020-10-01", "object": "Pocket money", "amount": 50 },
    { "id": "2", "date": "2020-10-03", "object": "Book", "amount": -10 },
    { "id": "3", "date": "2020-10-04", "object": "Sandwich", "amount": -5 }
  ]
}
```

**Cette structure de données fournit :**
- **`user`** : Idéal pour personnaliser l'expérience (« Bon retour, Sarah ! »)
- **`currency`** : Permet d'afficher correctement les montants
- **`description`** : Un nom convivial pour le compte
- **`balance`** : Le solde actuel, si important
- **`transactions`** : L'historique complet des transactions, avec tous les détails

Tout ce qu'il vous faut pour créer un tableau de bord bancaire à l'apparence professionnelle !

```mermaid
flowchart TD
    A[User Login] --> B[Fetch Account Data]
    B --> C{Data Valid?}
    C -->|Yes| D[Store in Global Variable]
    C -->|No| E[Show Error Message]
    D --> F[Navigate to Dashboard]
    F --> G[Update UI Elements]
    G --> H[Display Balance]
    G --> I[Show Description]
    G --> J[Render Transactions]
    J --> K[Create Table Rows]
    K --> L[Format Currency]
    L --> M[User Sees Live Data]
```

> 💡 **Conseil de pro** : Vous voulez voir immédiatement votre tableau de bord en action ? Utilisez le nom d'utilisateur `test` pour vous connecter : il est préchargé avec des données d'exemple qui vous permettront de voir tout fonctionner sans avoir à créer de transactions au préalable.
> 
**Pourquoi le compte de test est pratique :**
- Il contient déjà des données d'exemple réalistes
- Il est idéal pour voir comment les transactions s'affichent
- Il convient parfaitement pour tester les fonctionnalités de votre tableau de bord
- Il vous évite de créer manuellement des données fictives

### Créer les éléments d'affichage du tableau de bord

Construisons votre interface de tableau de bord étape par étape, en commençant par le résumé du compte, puis en passant à des fonctionnalités plus complexes comme les listes de transactions.

#### Étape 1 : Mettre à jour la structure HTML

Tout d'abord, remplacez la section « Solde » statique par des éléments d'espace réservé dynamiques que JavaScript pourra renseigner :

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

Ensuite, ajoutez une section pour la description du compte. Comme elle sert de titre au contenu du tableau de bord, utilisez du HTML sémantique :

```html
<h2 id="description"></h2>
```

**Comprendre la structure HTML :**
- **Utilise** des éléments `<span>` distincts pour le solde et la devise, afin de les contrôler séparément
- **Applique** des ID uniques à chaque élément pour permettre à JavaScript de les cibler
- **Respecte** les principes du HTML sémantique en utilisant `<h2>` pour la description du compte
- **Crée** une hiérarchie logique pour les lecteurs d'écran et le référencement naturel

> ✅ **À noter sur l'accessibilité** : La description du compte sert de titre au contenu du tableau de bord ; elle est donc balisée sémantiquement comme un titre. Découvrez comment la [structure des titres](https://webaim.org/techniques/semanticstructure/) influe sur l'accessibilité. Pouvez-vous repérer d'autres éléments de votre page qui pourraient bénéficier de balises de titre ?

#### Étape 2 : Créer la fonction de mise à jour du tableau de bord

Créez maintenant une fonction qui remplit votre tableau de bord avec les données réelles du compte :

```javascript
function updateDashboard() {
  if (!account) {
    return navigate('/login');
  }

  updateElement('description', account.description);
  updateElement('balance', account.balance.toFixed(2));
  updateElement('currency', account.currency);
}
```

**Voici ce que fait cette fonction, étape par étape :**
- **Vérifie** que les données du compte existent avant de continuer
- **Redirige** les utilisateurs non authentifiés vers la page de connexion
- **Met à jour** la description du compte à l'aide de la fonction réutilisable `updateElement`
- **Formate** le solde pour toujours afficher deux décimales
- **Affiche** le symbole de devise approprié

> 💰 **Formatage des montants** : La méthode [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) est très pratique ! Elle garantit que votre solde ressemble toujours à un montant réel : « 75.00 » plutôt que « 75 ». Vos utilisateurs apprécieront de voir un formatage familier des montants.

#### Étape 3 : Veiller à la mise à jour du tableau de bord

Pour que votre tableau de bord s'actualise avec les données les plus récentes à chaque visite, nous devons le connecter à votre système de navigation. Si vous avez terminé le [devoir de la leçon 1](../1-template-route/assignment.md), cela devrait vous être familier. Sinon, ne vous inquiétez pas : voici ce qu'il vous faut :

Ajoutez ceci à la fin de votre fonction `updateRoute()` :

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

Puis mettez à jour vos routes pour y inclure l'initialisation du tableau de bord :

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**Voici ce que fait cette configuration astucieuse :**
- Vérifie si une route possède un code d'initialisation particulier
- Exécute automatiquement ce code au chargement de la route
- Garantit que votre tableau de bord affiche toujours des données à jour
- Garde votre logique de routage propre et bien organisée

#### Tester votre tableau de bord

Après avoir effectué ces changements, testez votre tableau de bord :

1. **Connectez-vous** avec un compte de test
2. **Vérifiez** que vous êtes redirigé vers le tableau de bord
3. **Vérifiez** que la description du compte, le solde et la devise s'affichent correctement
4. **Essayez de vous déconnecter puis de vous reconnecter** pour vérifier que les données s'actualisent correctement

Votre tableau de bord devrait maintenant afficher des informations de compte dynamiques, actualisées en fonction des données de l'utilisateur connecté !

## Créer des listes de transactions intelligentes à l'aide de modèles

Au lieu de créer manuellement du HTML pour chaque transaction, nous allons utiliser des modèles pour générer automatiquement une mise en forme cohérente. À l'instar des composants standardisés utilisés dans la fabrication de véhicules spatiaux, les modèles garantissent que chaque ligne de transaction respecte la même structure et la même apparence.

Cette technique s'adapte efficacement à un petit nombre de transactions comme à des milliers, tout en maintenant des performances et une présentation cohérentes.

```mermaid
graph LR
    A[HTML Template] --> B[JavaScript Clone]
    B --> C[Populate with Data]
    C --> D[Add to Fragment]
    D --> E[Batch Insert to DOM]
    
    subgraph "Performance Benefits"
        F[Single DOM Update]
        G[Consistent Formatting]
        H[Reusable Pattern]
    end
    
    E --> F
    E --> G
    E --> H
```

```mermaid
flowchart LR
    A[Transaction Data] --> B[HTML Template]
    B --> C[Clone Template]
    C --> D[Populate with Data]
    D --> E[Add to DOM]
    E --> F[Repeat for Each Transaction]
```

### Étape 1 : Créer le modèle de transaction

Tout d'abord, ajoutez à votre HTML `<body>` un modèle réutilisable pour les lignes de transaction :

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**Comprendre les modèles HTML :**
- **Définit** la structure d'une ligne de tableau
- **Reste** invisible jusqu'à ce qu'il soit cloné et rempli avec JavaScript
- **Comprend** trois cellules pour la date, la description et le montant
- **Fournit** un modèle réutilisable pour une mise en forme cohérente

### Étape 2 : Préparer votre tableau pour le contenu dynamique

Ensuite, ajoutez un `id` au corps de votre tableau afin que JavaScript puisse facilement le cibler :

```html
<tbody id="transactions"></tbody>
```

**Voici ce que cela permet :**
- **Crée** une cible claire pour insérer des lignes de transaction
- **Sépare** la structure du tableau de son contenu dynamique
- **Facilite** l'effacement et le remplissage des données de transaction

### Étape 3 : Créer la fonction génératrice de lignes de transaction

Créez maintenant une fonction qui transforme les données de transaction en éléments HTML :

```javascript
function createTransactionRow(transaction) {
  const template = document.getElementById('transaction');
  const transactionRow = template.content.cloneNode(true);
  const tr = transactionRow.querySelector('tr');
  tr.children[0].textContent = transaction.date;
  tr.children[1].textContent = transaction.object;
  tr.children[2].textContent = transaction.amount.toFixed(2);
  return transactionRow;
}
```

**Décomposition de cette fonction génératrice :**
- **Récupère** l'élément du modèle à partir de son ID
- **Clone** le contenu du modèle pour le manipuler en toute sécurité
- **Sélectionne** la ligne du tableau dans le contenu cloné
- **Remplit** chaque cellule avec les données de transaction
- **Formate** le montant pour afficher le nombre approprié de décimales
- **Renvoie** la ligne terminée, prête à être insérée

### Étape 4 : Générer efficacement plusieurs lignes de transaction

Ajoutez ce code à votre fonction `updateDashboard()` pour afficher toutes les transactions :

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**Comprendre cette approche efficace :**
- **Crée** un fragment de document pour regrouper les opérations sur le DOM
- **Parcourt** toutes les transactions des données du compte
- **Génère** une ligne pour chaque transaction à l'aide de la fonction génératrice
- **Rassemble** toutes les lignes dans le fragment avant de les ajouter au DOM
- **Effectue** une seule mise à jour du DOM au lieu de plusieurs insertions individuelles

> ⚡ **Optimisation des performances** : [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) fonctionne comme le processus d'assemblage chez Boeing : les composants sont préparés en dehors de la chaîne principale, puis installés en une seule unité. Cette approche par lots réduit au minimum les recalculs de mise en page du DOM en effectuant une seule insertion au lieu de plusieurs opérations individuelles.

### Étape 5 : Améliorer la fonction de mise à jour pour le contenu mixte

Votre fonction `updateElement()` ne gère actuellement que le contenu textuel. Mettez-la à jour pour qu'elle fonctionne à la fois avec du texte et des nœuds DOM :

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**Principales améliorations apportées par cette mise à jour :**
- **Efface** le contenu existant avant d'ajouter le nouveau
- **Accepte** des chaînes de texte ou des nœuds DOM comme paramètres
- **Utilise** la méthode [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) pour plus de flexibilité
- **Maintient** la rétrocompatibilité avec l'utilisation textuelle existante

### Faites un essai de votre tableau de bord

C'est le moment de vérité ! Voyons votre tableau de bord dynamique en action :

1. Connectez-vous avec le compte `test` (des données d'exemple sont déjà prêtes)
2. Accédez à votre tableau de bord
3. Vérifiez que les lignes de transactions s'affichent avec une mise en forme appropriée
4. Assurez-vous que les dates, les descriptions et les montants s'affichent correctement

Si tout fonctionne, vous devriez voir une liste de transactions entièrement fonctionnelle sur votre tableau de bord ! 🎉

**Ce que vous avez accompli :**
- Créé un tableau de bord évolutif, quelle que soit la quantité de données
- Créé des modèles réutilisables pour une mise en forme cohérente
- Mis en œuvre des techniques efficaces de manipulation du DOM
- Développé des fonctionnalités comparables à celles des applications bancaires en production

Vous avez réussi à transformer une page Web statique en une application Web dynamique.

### 🎯 Point de vérification pédagogique : génération de contenu dynamique

**Compréhension de l'architecture** : vous avez mis en œuvre un pipeline sophistiqué de données vers l'interface utilisateur qui reprend les modèles utilisés dans des frameworks comme React, Vue et Angular.

**Principaux concepts maîtrisés** :
- **Rendu basé sur des modèles** : création de composants d'interface utilisateur réutilisables
- **Fragments de document** : optimisation des performances du DOM
- **Manipulation sécurisée du DOM** : prévention des vulnérabilités de sécurité
- **Transformation des données** : conversion des données du serveur en interfaces utilisateur

**Lien avec l'industrie** : ces techniques constituent le fondement des frameworks frontend modernes. Le DOM virtuel de React, le système de modèles de Vue et l'architecture à composants d'Angular reposent tous sur ces concepts fondamentaux.

**Question de réflexion** : comment étendriez-vous ce système pour gérer des mises à jour en temps réel (par exemple, l'apparition automatique de nouvelles transactions) ? Pensez aux WebSockets ou aux Server-Sent Events.

---

## 📈 Votre parcours vers la maîtrise de la gestion des données

```mermaid
timeline
    title Data-Driven Development Journey
    
    section Foundation Building
        API Setup & Testing
            : Understand client-server communication
            : Master HTTP request/response cycle
            : Learn debugging techniques
    
    section Authentication Mastery
        Async Function Patterns
            : Write clean async/await code
            : Handle promises effectively
            : Implement error boundaries
        User Session Management
            : Create global state patterns
            : Build navigation guards
            : Design user feedback systems
    
    section Dynamic UI Development
        Safe DOM Manipulation
            : Prevent XSS vulnerabilities
            : Use textContent over innerHTML
            : Create accessibility-friendly interfaces
        Template Systems
            : Build reusable UI components
            : Optimize performance with fragments
            : Scale to handle large datasets
    
    section Professional Patterns
        Production-Ready Code
            : Implement comprehensive error handling
            : Follow security best practices
            : Create maintainable architectures
        Modern Web Standards
            : Master Fetch API patterns
            : Understand CORS configurations
            : Build responsive, accessible UIs
```

**🎓 Étape marquant la fin de votre parcours** : vous avez réussi à créer une application Web complète axée sur les données à l'aide de modèles JavaScript modernes. Ces compétences s'appliquent directement à l'utilisation de frameworks comme React, Vue ou Angular.

**🔄 Compétences pour passer au niveau supérieur** :
- Prêt à explorer les frameworks frontend qui s'appuient sur ces concepts
- Préparé à mettre en œuvre des fonctionnalités en temps réel avec les WebSockets
- En mesure de créer des applications Web progressives avec des fonctionnalités hors ligne
- Bases posées pour apprendre des modèles avancés de gestion d'état

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** améliorez l'application bancaire en mettant en œuvre une fonctionnalité de recherche et de filtrage des transactions qui permet aux utilisateurs de trouver des transactions spécifiques par plage de dates, montant ou description.

**Prompt :** créez une fonctionnalité de recherche pour l'application bancaire qui comprend : 1) un formulaire de recherche avec des champs de saisie pour la plage de dates (de/à), le montant minimum/maximum et les mots-clés de la description de la transaction, 2) une fonction `filterTransactions()` qui filtre le tableau account.transactions en fonction des critères de recherche, 3) une mise à jour de la fonction `updateDashboard()` pour afficher les résultats filtrés, et 4) l'ajout d'un bouton « Effacer les filtres » pour réinitialiser l'affichage. Utilisez des méthodes de tableau JavaScript modernes comme `filter()` et gérez les cas limites lorsque les critères de recherche sont vides.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## 🚀 Défi

Prêt à faire passer votre application bancaire au niveau supérieur ? Donnons-lui l'apparence et le fonctionnement d'une application que vous auriez vraiment envie d'utiliser. Voici quelques idées pour stimuler votre créativité :

**Rendez-la magnifique** : ajoutez des styles CSS pour transformer votre tableau de bord fonctionnel en une interface visuellement attrayante. Pensez à des lignes épurées, à un espacement harmonieux et peut-être même à quelques animations subtiles.

**Rendez-la adaptative** : essayez d'utiliser des [media queries](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) pour créer une [conception adaptative](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks) qui fonctionne parfaitement sur les téléphones, les tablettes et les ordinateurs. Vos utilisateurs vous en remercieront !

**Ajoutez une touche d'originalité** : pensez à différencier les transactions par couleur (vert pour les revenus, rouge pour les dépenses), à ajouter des icônes ou à créer des effets de survol qui donnent une impression d'interactivité à l'interface.

Voici à quoi pourrait ressembler un tableau de bord soigné :

![Capture d'écran d'un exemple de résultat du tableau de bord après l'ajout de styles](../../../../translated_images/fr/screen2.123c82a831a1d14a.webp)

Ne vous sentez pas obligé de reproduire exactement cet exemple : inspirez-vous-en et personnalisez-le !

## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/46)

## Devoir

[Refactorisez et commentez votre code](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->