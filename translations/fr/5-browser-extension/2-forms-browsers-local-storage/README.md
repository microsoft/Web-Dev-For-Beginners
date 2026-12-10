# Projet d’extension de navigateur, partie 2 : Appeler une API, utiliser le stockage local

```mermaid
journey
    title Your API Integration & Storage Journey
    section Foundation
      Setup DOM references: 3: Student
      Add event listeners: 4: Student
      Handle form submission: 4: Student
    section Data Management
      Implement local storage: 4: Student
      Build API calls: 5: Student
      Handle async operations: 5: Student
    section User Experience
      Add error handling: 5: Student
      Create loading states: 4: Student
      Polish interactions: 5: Student
```

## Quiz pré-cours

[Quiz pré-cours](https://ff-quizzes.netlify.app/web/quiz/25)

## Introduction

Vous vous souvenez de cette extension de navigateur que vous avez commencé à créer ? Pour l’instant, vous avez un joli formulaire, mais il est essentiellement statique. Aujourd’hui, nous allons lui donner vie en la connectant à de vraies données et en lui donnant une mémoire.

Pensez aux ordinateurs du centre de contrôle de la mission Apollo : ils ne se contentaient pas d’afficher des informations fixes. Ils communiquaient constamment avec les vaisseaux spatiaux, se mettaient à jour avec les données de télémétrie et mémorisaient les paramètres essentiels de la mission. C’est ce genre de comportement dynamique que nous allons créer aujourd’hui. Votre extension va se connecter à Internet, récupérer de vraies données environnementales et mémoriser vos paramètres pour la prochaine fois.

L’intégration d’API peut sembler complexe, mais il s’agit simplement d’apprendre à votre code à communiquer avec d’autres services. Que vous récupériez des données météorologiques, des flux de réseaux sociaux ou des informations sur l’empreinte carbone comme nous le ferons aujourd’hui, tout repose sur l’établissement de ces connexions numériques. Nous verrons aussi comment les navigateurs peuvent conserver des informations, comme les bibliothèques utilisaient des catalogues sur fiches pour se souvenir de l’emplacement des livres.

À la fin de cette leçon, vous disposerez d’une extension de navigateur qui récupère de vraies données, enregistre les préférences des utilisateurs et offre une expérience fluide. Commençons !

```mermaid
mindmap
  root((Dynamic Extensions))
    DOM Manipulation
      Element Selection
      Event Handling
      State Management
      UI Updates
    Local Storage
      Data Persistence
      Key-Value Pairs
      Session Management
      User Preferences
    API Integration
      HTTP Requests
      URL Building
      Data Parsing
      Error Handling
    Async Programming
      Promises
      Async/Await
      Error Catching
      Non-blocking Code
    User Experience
      Loading States
      Error Messages
      Smooth Transitions
      Data Validation
```

✅ Suivez les segments numérotés dans les fichiers correspondants pour savoir où placer votre code

## Configurer les éléments à manipuler dans l’extension

Avant que votre JavaScript puisse manipuler l’interface, il a besoin de références vers des éléments HTML spécifiques. Imaginez un télescope qu’il faut pointer vers certaines étoiles : avant que Galilée puisse étudier les lunes de Jupiter, il a dû repérer Jupiter et faire la mise au point sur la planète.

Dans votre fichier `index.js`, nous allons créer des variables `const` qui enregistrent des références à chaque élément important du formulaire. C’est comme lorsque les scientifiques étiquettent leur équipement : plutôt que de chercher dans tout le laboratoire à chaque fois, ils peuvent accéder directement à ce dont ils ont besoin.

```mermaid
flowchart LR
    A[JavaScript Code] --> B[document.querySelector]
    B --> C[CSS Selectors]
    C --> D[HTML Elements]
    
    D --> E[".form-data"]
    D --> F[".region-name"]
    D --> H[".loading"]
    D --> I[".errors"]
    D --> J[".result-container"]
    
    E --> K[Form Element]
    F --> L[Input Field]
    H --> N[UI Element]
    I --> O[UI Element]
    J --> P[UI Element]
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style K fill:#fff3e0
    style L fill:#fff3e0
```

```javascript
// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');
```

**Voici ce que fait ce code :**
- **Récupère** les éléments du formulaire à l’aide de `document.querySelector()` et de sélecteurs de classe CSS
- **Crée** une référence au champ de saisie de la zone de code postal
- **Établit** des connexions aux éléments d’affichage des résultats concernant les données de consommation de carbone
- **Configure** l’accès aux éléments de l’interface utilisateur, comme les indicateurs de chargement et les messages d’erreur
- **Stocke** la référence de chaque élément dans une variable `const` pour faciliter sa réutilisation dans votre code

## Ajouter des écouteurs d’événements

Nous allons maintenant faire en sorte que votre extension réagisse aux actions de l’utilisateur. Les écouteurs d’événements permettent à votre code de surveiller les interactions des utilisateurs. Imaginez les opérateurs des premiers centraux téléphoniques : ils écoutaient les appels entrants et connectaient les bons circuits lorsqu’une personne souhaitait établir une communication.

```mermaid
sequenceDiagram
    participant User
    participant Form
    participant JavaScript
    participant API
    participant Storage
    
    User->>Form: Fills out postcode area
    User->>Form: Clicks submit
    Form->>JavaScript: Triggers submit event
    JavaScript->>JavaScript: handleSubmit(e)
    JavaScript->>Storage: Save user preferences
    JavaScript->>API: Fetch carbon data
    API->>JavaScript: Returns data
    JavaScript->>Form: Update UI with results
    
    User->>Form: Clicks clear button
    Form->>JavaScript: Triggers click event
    JavaScript->>Storage: Clear saved data
    JavaScript->>Form: Reset to initial state
```

```javascript
form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));
init();
```

**Comprendre ces concepts :**
- **Associe** au formulaire un écouteur d’événement de soumission qui se déclenche lorsque les utilisateurs appuient sur Entrée ou cliquent sur le bouton de soumission
- **Associe** au bouton d’effacement un écouteur de clic qui réinitialise le formulaire
- **Transmet** l’objet événement `(e)` aux fonctions de gestion pour un contrôle supplémentaire
- **Appelle** immédiatement la fonction `init()` pour configurer l’état initial de votre extension

✅ Remarquez ici la syntaxe abrégée des fonctions fléchées. Cette approche moderne de JavaScript est plus claire que les expressions de fonction traditionnelles, mais les deux fonctionnent tout aussi bien !

### 🔄 **Point pédagogique**
**Compréhension de la gestion des événements** : Avant de passer à l’initialisation, assurez-vous de pouvoir :
- ✅ Expliquer comment `addEventListener` relie les actions de l’utilisateur aux fonctions JavaScript
- ✅ Comprendre pourquoi nous transmettons l’objet événement `(e)` aux fonctions de gestion
- ✅ Reconnaître la différence entre les événements `submit` et `click`
- ✅ Décrire quand la fonction `init()` s’exécute et pourquoi

**Petit test** : Que se passerait-il si vous oubliiez `e.preventDefault()` lors de la soumission d’un formulaire ?
*Réponse : La page se rechargerait, ce qui ferait perdre tout l’état JavaScript et interromprait l’expérience utilisateur*

## Créer les fonctions d’initialisation et de réinitialisation

Créons la logique d’initialisation de votre extension. La fonction `init()` est comme le système de navigation d’un navire qui vérifie ses instruments : elle détermine l’état actuel et ajuste l’interface en conséquence. Elle vérifie si quelqu’un a déjà utilisé votre extension et charge ses paramètres précédents.

La fonction `reset()` permet aux utilisateurs de repartir de zéro, comme les scientifiques réinitialisent leurs instruments entre les expériences pour garantir la fiabilité des données.

```javascript
function init() {
	// Check if the user has already saved a postcode area
	const storedRegion = localStorage.getItem('regionName');

	// Set extension icon to generic green (placeholder for future lesson)
	// TODO: Implement icon update in next lesson

	if (storedRegion === null) {
		// First-time user: show the setup form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		// Returning user: load their saved data automatically
		displayCarbonUsage(storedRegion);
		results.style.display = 'none';
		form.style.display = 'none';
		clearBtn.style.display = 'block';
	}
}

function reset(e) {
	e.preventDefault();
	// Clear stored region to allow user to choose a new location
	localStorage.removeItem('regionName');
	// Restart the initialization process
	init();
}
```

**Voici ce qui se passe :**
- **Récupère** la zone de code postal enregistrée dans le stockage local du navigateur
- **Vérifie** s’il s’agit d’un nouvel utilisateur (aucune donnée enregistrée) ou d’un utilisateur qui revient
- **Affiche** le formulaire de configuration aux nouveaux utilisateurs et masque les autres éléments de l’interface
- **Charge** automatiquement les données enregistrées des utilisateurs qui reviennent et affiche l’option de réinitialisation
- **Gère** l’état de l’interface utilisateur en fonction des données disponibles

**Concepts clés concernant le stockage local :**
- **Conserve** les données entre les sessions du navigateur (contrairement au stockage de session)
- **Stocke** les données sous forme de paires clé-valeur à l’aide de `getItem()` et `setItem()`
- **Renvoie** `null` lorsqu’aucune donnée n’existe pour une clé donnée
- **Permet** de mémoriser facilement les préférences et paramètres des utilisateurs

> 💡 **Comprendre le stockage du navigateur** : [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage), c’est comme offrir une mémoire persistante à votre extension. Imaginez comment l’ancienne bibliothèque d’Alexandrie conservait ses rouleaux : les informations restaient disponibles même lorsque les érudits partaient puis revenaient.
>
> **Caractéristiques principales :**
> - **Conserve** les données même après la fermeture du navigateur
> - **Résiste** aux redémarrages de l’ordinateur et aux plantages du navigateur
> - **Offre** un espace de stockage important pour les préférences des utilisateurs
> - **Permet** un accès instantané, sans délai réseau

> **Remarque importante** : Votre extension de navigateur dispose de son propre stockage local isolé, distinct de celui des pages Web classiques. Cela garantit la sécurité et évite les conflits avec d’autres sites Web.

Vous pouvez consulter les données enregistrées en ouvrant les outils de développement du navigateur (F12), en accédant à l’onglet **Application**, puis en développant la section **Stockage local**.

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Extension starts
    CheckStorage --> FirstTime: No stored data
    CheckStorage --> Returning: Data found
    
    FirstTime --> ShowForm: Display setup form
    ShowForm --> UserInput: User enters data
    UserInput --> SaveData: Store in localStorage
    SaveData --> FetchAPI: Get carbon data
    
    Returning --> LoadData: Read from localStorage
    LoadData --> FetchAPI: Get carbon data
    
    FetchAPI --> ShowResults: Display data
    ShowResults --> UserAction: User interacts
    
    UserAction --> Reset: Clear button clicked
    UserAction --> ShowResults: View data
    
    Reset --> ClearStorage: Remove saved data
    ClearStorage --> FirstTime: Back to setup
```

Après avoir soumis `SW1A`, la section **Stockage local** affiche une entrée pour votre extension :

| Clé | Valeur |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Considération de sécurité** : Une zone de code postal n’est pas secrète, le stockage local convient donc parfaitement. Cependant, de nombreuses API nécessitent une clé API, et tout JavaScript exécuté sur la page peut lire le stockage local. Les applications réelles conservent plutôt les clés et autres identifiants dans un stockage sécurisé côté serveur.

## Gérer la soumission du formulaire

Nous allons maintenant gérer ce qui se passe lorsqu’une personne soumet votre formulaire. Par défaut, les navigateurs rechargent la page lors de la soumission d’un formulaire, mais nous allons intercepter ce comportement pour offrir une expérience plus fluide.

Cette approche rappelle la façon dont le centre de contrôle gère les communications des vaisseaux spatiaux : au lieu de réinitialiser tout le système à chaque transmission, il poursuit ses opérations tout en traitant les nouvelles informations.

Créez une fonction qui récupère l’événement de soumission du formulaire et extrait la saisie de l’utilisateur :

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**Dans le code ci-dessus, nous avons :**
- **Empêché** le comportement de soumission par défaut du formulaire, qui aurait actualisé la page
- **Nettoyé** la valeur du champ de la zone de code postal : `trim()` supprime les espaces superflus et `toUpperCase()` met les lettres en majuscules
- **Transmis** les données du formulaire à la fonction `setUpUser()` pour traitement
- **Conservé** le comportement d’une application monopage en évitant les rechargements de page

✅ N’oubliez pas que les champs de votre formulaire HTML comprennent l’attribut `required`. Le navigateur vérifie donc automatiquement que les utilisateurs saisissent une zone de code postal avant l’exécution de cette fonction.

## Configurer les préférences utilisateur

La fonction `setUpUser` est chargée d’enregistrer la zone de code postal de l’utilisateur et de lancer le premier appel à l’API. Elle assure une transition fluide entre la configuration et l’affichage des résultats.

```javascript
function setUpUser(regionName) {
	// Save the postcode area for future sessions
	localStorage.setItem('regionName', regionName);
	
	// Update UI to show loading state
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	
	// Fetch carbon usage data for that area
	displayCarbonUsage(regionName);
}
```

Voici ce qui se passe, étape par étape :
- **Enregistre** la zone de code postal dans le stockage local pour une utilisation ultérieure
- **Affiche** un indicateur de chargement pour informer les utilisateurs que les données sont en cours de récupération
- **Efface** les messages d’erreur précédents de l’affichage
- **Affiche** le bouton d’effacement pour permettre aux utilisateurs de réinitialiser leurs paramètres ultérieurement
- **Lance** l’appel à l’API pour récupérer de vraies données de consommation de carbone

Cette fonction offre une expérience utilisateur fluide en gérant à la fois la persistance des données et les mises à jour de l’interface utilisateur dans une seule action coordonnée.

## Afficher les données de consommation de carbone

Nous allons maintenant connecter votre extension à des sources de données externes au moyen d’API. Votre extension devient ainsi un outil capable d’accéder à des informations en temps réel sur Internet, au lieu d’être un outil autonome.

**Comprendre les API**

Les [API](https://developer.mozilla.org/en-US/docs/Glossary/API) permettent à différentes applications de communiquer entre elles. Imaginez le télégraphe qui reliait des villes éloignées au XIXe siècle : les opérateurs envoyaient des demandes à des stations distantes et recevaient en retour les informations demandées. Chaque fois que vous consultez les réseaux sociaux, posez une question à un assistant vocal ou utilisez une application de livraison, les API facilitent ces échanges de données.

```mermaid
flowchart TD
    A[Your Extension] --> B[HTTP Request]
    B --> C[Carbon Intensity API]
    C --> D{Valid Request?}
    D -->|Yes| E[Query Database]
    D -->|No| F[Return Error]
    E --> G[Carbon Data]
    G --> H[JSON Response]
    H --> I[Your Extension]
    F --> I
    I --> J[Update UI]
    
    subgraph "API Request"
        K["Path: /regional/postcode/SW1A"]
        L["Header: Accept: application/json"]
        M[Method: GET]
    end
    
    subgraph "API Response"
        N[Carbon Intensity]
        O[Generation Mix]
        P[Time Period]
    end
    
    style C fill:#e8f5e8
    style G fill:#fff3e0
    style I fill:#e1f5fe
```

**Concepts clés concernant les API REST :**
- **REST** signifie « Representational State Transfer » (transfert d’état représentationnel)
- **Utilise** les méthodes HTTP standard (GET, POST, PUT, DELETE) pour interagir avec les données
- **Renvoie** les données dans des formats prévisibles, généralement JSON
- **Fournit** des points de terminaison cohérents basés sur des URL pour différents types de requêtes

✅ L’[API Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) que nous allons utiliser est exploitée par l’opérateur national du système énergétique de Grande-Bretagne (NESO). Elle est gratuite, ne nécessite aucune clé API et fournit l’intensité carbone ainsi que la répartition des combustibles utilisés pour produire de l’électricité dans chaque région de Grande-Bretagne, avec une mise à jour toutes les demi-heures. Elle aide les utilisateurs à comprendre l’impact environnemental de leur consommation d’électricité !

> 💡 **Comprendre le JavaScript asynchrone** : Le [mot-clé `async`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) permet à votre code de gérer plusieurs opérations simultanément. Lorsque vous demandez des données à un serveur, vous ne voulez pas que toute votre extension se fige : ce serait comme si le contrôle aérien arrêtait toutes ses opérations en attendant la réponse d’un seul avion.
>
> **Avantages clés :**
> - **Maintient** la réactivité de l’extension pendant le chargement des données
> - **Permet** aux autres portions du code de continuer à s’exécuter pendant les requêtes réseau
> - **Améliore** la lisibilité du code par rapport aux modèles traditionnels de fonctions de rappel
> - **Facilite** la gestion des erreurs réseau

Voici une courte vidéo sur `async` :

[![Async et Await pour gérer les promesses](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async et Await pour gérer les promesses")

> 🎥 Cliquez sur l’image ci-dessus pour voir une vidéo sur async/await.

### 🔄 **Point pédagogique**
**Compréhension de la programmation asynchrone** : Avant de passer à la fonction API, vérifiez que vous comprenez :
- ✅ Pourquoi nous utilisons `async/await` au lieu de bloquer toute l’extension
- ✅ Comment les blocs `try/catch` gèrent les erreurs réseau
- ✅ La différence entre les opérations synchrones et asynchrones
- ✅ Pourquoi les appels à l’API peuvent échouer et comment gérer ces échecs

**Lien avec la vie quotidienne** : Pensez à ces exemples d’asynchronisme de tous les jours :
- **Commander à manger** : Vous n’attendez pas dans la cuisine ; vous recevez un reçu et passez à d’autres activités
- **Envoyer des courriels** : Votre application de messagerie ne se fige pas pendant l’envoi ; vous pouvez rédiger d’autres courriels
- **Charger des pages Web** : Les images se chargent progressivement pendant que vous pouvez déjà lire le texte

**Flux d’une requête API** :
```mermaid
sequenceDiagram
    participant Ext as Extension
    participant API as Carbon Intensity API
    participant DB as Database
    
    Ext->>API: GET /regional/postcode/SW1A
    API->>API: Look up the region for SW1A
    API->>DB: Query carbon data
    DB->>API: Return data
    API->>Ext: JSON response
    Ext->>Ext: Update UI
```

Créez la fonction qui récupère et affiche les données de consommation de carbone :

```javascript
// Modern fetch API approach (no external dependencies needed)
async function displayCarbonUsage(regionName) {
	try {
		// Fetch carbon intensity data for the postcode area (no API key needed)
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		// Check if the API request was successful
		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		// The region and its latest reading are the first items in two arrays
		const regionData = data.data[0];
		const reading = regionData.data[0];

		const carbonIntensity = reading.intensity.forecast;
		// Add up the share of electricity made from gas and coal
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		// Update the user interface with fetched data
		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';

		// TODO: calculateColor(carbonIntensity) - implement in next lesson

	} catch (error) {
		console.error('Error fetching carbon data:', error);
		
		// Show user-friendly error message
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
}
```

Voici un exemple du JSON renvoyé par l’API pour `SW1A` le 9 décembre 2026. Les chiffres changent toutes les demi-heures :

```json
{
  "data": [
    {
      "regionid": 13,
      "dnoregion": "UKPN London",
      "shortname": "London",
      "postcode": "SW1A",
      "data": [
        {
          "from": "2026-12-09T13:00Z",
          "to": "2026-12-09T13:30Z",
          "intensity": { "forecast": 224, "index": "high" },
          "generationmix": [
            { "fuel": "biomass", "perc": 4.4 },
            { "fuel": "coal", "perc": 0 },
            { "fuel": "imports", "perc": 6.2 },
            { "fuel": "gas", "perc": 48.1 },
            { "fuel": "nuclear", "perc": 8.7 },
            { "fuel": "other", "perc": 0 },
            { "fuel": "hydro", "perc": 0.1 },
            { "fuel": "solar", "perc": 4.3 },
            { "fuel": "wind", "perc": 28.2 }
          ]
        }
      ]
    }
  ]
}
```

Le gaz et le charbon représentent ensemble 48,1 %, l’extension affiche donc 48.10 % de combustibles fossiles pour Londres. Le `index` est l’évaluation propre à l’API, allant de « très faible » à « très élevé ».

**Voici ce qui se passe :**
- **Utilise** l’API moderne `fetch()` plutôt que des bibliothèques externes comme Axios pour obtenir un code plus simple et sans dépendances
- **Met en œuvre** une vérification correcte des erreurs avec `response.ok` afin de détecter rapidement les échecs de l’API
- **Gère** les opérations asynchrones avec `async/await` pour rendre le déroulement du code plus lisible
- **Construit** l’URL de la requête à partir de la zone de code postal avec un littéral de gabarit, en utilisant `encodeURIComponent()` pour que la valeur puisse être intégrée sans risque à une URL
- **Analyse** la réponse JSON et extrait les informations sur l’intensité carbone
- **Additionne** les parts du gaz et du charbon dans le bouquet de production avec `filter()` et `reduce()`
- **Met à jour** plusieurs éléments de l’interface avec des données environnementales formatées
- **Fournit** des messages d’erreur clairs pour les utilisateurs lorsque les appels à l’API échouent

**Concepts clés de JavaScript moderne présentés :**
- **Littéraux de gabarit** avec la syntaxe `${}` pour formater proprement des chaînes
- **Gestion des erreurs** avec des blocs try/catch pour des applications robustes
- **Modèle async/await** pour gérer efficacement les requêtes réseau
- **Méthodes de tableau** comme `filter()` et `reduce()` pour travailler avec des listes de données
- **Chaînage de méthodes** pour effectuer plusieurs manipulations du DOM

✅ Cette fonction illustre plusieurs concepts importants du développement Web : communiquer avec des serveurs externes, traiter des données, mettre à jour des interfaces et gérer les erreurs avec élégance. Ce sont des compétences fondamentales que les développeurs professionnels utilisent régulièrement.

```mermaid
flowchart TD
    A[Start API Call] --> B[Fetch Request]
    B --> C{Network Success?}
    C -->|No| D[Network Error]
    C -->|Yes| E{Response OK?}
    E -->|No| F[API Error]
    E -->|Yes| G[Parse JSON]
    G --> H{Valid Data?}
    H -->|No| I[Data Error]
    H -->|Yes| J[Update UI]
    
    D --> K[Show Error Message]
    F --> K
    I --> K
    J --> L[Hide Loading]
    K --> L
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style K fill:#ffebee
    style L fill:#f3e5f5
```

### 🔄 **Point pédagogique**
**Compréhension complète du système** : vérifiez votre maîtrise de l'ensemble du flux :
- ✅ Comment les références DOM permettent à JavaScript de contrôler l'interface
- ✅ Pourquoi le stockage local assure la persistance entre les sessions du navigateur
- ✅ Comment async/await permet d'effectuer des appels API sans bloquer l'extension
- ✅ Ce qui se passe lorsque les appels API échouent et comment les erreurs sont gérées
- ✅ Pourquoi l'expérience utilisateur inclut des états de chargement et des messages d'erreur

🎉 **Ce que vous avez accompli :** vous avez créé une extension de navigateur qui :
- **Se connecte** à Internet et récupère des données environnementales réelles
- **Conserve** les paramètres utilisateur entre les sessions
- **Gère** les erreurs avec élégance au lieu de planter
- **Offre** une expérience utilisateur fluide et professionnelle

Testez votre travail en exécutant `npm run build` et en actualisant votre extension dans le navigateur. Vous disposez maintenant d'un outil fonctionnel de suivi de l'empreinte carbone. La prochaine leçon ajoutera une fonctionnalité d'icône dynamique pour compléter l'extension.

---

## Défi de l'agent GitHub Copilot 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** améliorez l'extension de navigateur en ajoutant des améliorations à la gestion des erreurs et des fonctionnalités d'expérience utilisateur. Ce défi vous permettra de vous entraîner à utiliser les API, le stockage local et la manipulation du DOM avec des modèles JavaScript modernes.

**Prompt :** créez une version améliorée de la fonction displayCarbonUsage qui inclut : 1) un mécanisme de nouvelle tentative pour les appels API échoués avec un délai exponentiel, 2) une validation de l'entrée pour le code de région avant d'effectuer l'appel API, 3) une animation de chargement avec des indicateurs de progression, 4) la mise en cache des réponses API dans localStorage avec des horodatages d'expiration (cache de 30 minutes) et 5) une fonctionnalité permettant d'afficher les données historiques des appels API précédents. Ajoutez également des commentaires JSDoc de style TypeScript appropriés pour documenter tous les paramètres et types de retour des fonctions.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), consultez cette page.

## 🚀 Défi

Approfondissez votre compréhension des API en explorant la richesse des API de navigateur disponibles pour le développement Web. Choisissez l'une de ces API de navigateur et créez une petite démonstration :

- [API de géolocalisation](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Obtenir la position actuelle de l'utilisateur
- [API de notification](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Envoyer des notifications sur le bureau
- [API HTML Glisser-déposer](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Créer des interfaces interactives de glisser-déposer
- [API Web Storage](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Techniques avancées de stockage local
- [API Fetch](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Alternative moderne à XMLHttpRequest

**Questions de recherche à prendre en compte :**
- Quels problèmes du monde réel cette API résout-elle ?
- Comment l'API gère-t-elle les erreurs et les cas particuliers ?
- Quelles considérations de sécurité faut-il prendre en compte lors de l'utilisation de cette API ?
- Dans quelle mesure cette API est-elle prise en charge par les différents navigateurs ?

Après vos recherches, déterminez quelles caractéristiques rendent une API conviviale pour les développeurs et fiable.

## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/26)

## Révision et étude personnelle

Dans cette leçon, vous avez découvert localStorage et les API, deux outils très utiles pour les développeurs Web professionnels. Pouvez-vous réfléchir à la façon dont ces deux éléments fonctionnent ensemble ? Réfléchissez à la manière dont vous concevriez un site Web qui stockerait des éléments destinés à être utilisés par une API.

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez l'onglet Application des outils de développement et explorez localStorage sur n'importe quel site Web
- [ ] Créez un formulaire HTML simple et testez la validation du formulaire dans le navigateur
- [ ] Essayez de stocker et de récupérer des données à l'aide de localStorage dans la console du navigateur
- [ ] Examinez les données du formulaire envoyées à l'aide de l'onglet Réseau

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminez le quiz de fin de leçon et comprenez les concepts de gestion des formulaires
- [ ] Créez un formulaire d'extension de navigateur qui enregistre les préférences utilisateur
- [ ] Implémentez la validation des formulaires côté client avec des messages d'erreur utiles
- [ ] Entraînez-vous à utiliser l'API chrome.storage pour assurer la persistance des données de l'extension
- [ ] Créez une interface utilisateur qui réagit aux paramètres utilisateur enregistrés

### 📅 **Votre semaine de création d'extensions**
- [ ] Créez une extension de navigateur complète dotée de fonctionnalités de formulaire
- [ ] Maîtrisez les différentes options de stockage : local, sync et session
- [ ] Implémentez des fonctionnalités avancées de formulaire, comme la saisie semi-automatique et la validation
- [ ] Ajoutez des fonctionnalités d'importation et d'exportation des données utilisateur
- [ ] Testez votre extension de manière approfondie sur différents navigateurs
- [ ] Peaufinez l'expérience utilisateur et la gestion des erreurs de votre extension

### 🌟 **Votre mois de maîtrise des API Web**
- [ ] Créez des applications complexes à l'aide de diverses API de stockage de navigateur
- [ ] Découvrez les modèles de développement privilégiant le mode hors ligne
- [ ] Contribuez à des projets open source impliquant la persistance des données
- [ ] Maîtrisez le développement axé sur la confidentialité et la conformité au RGPD
- [ ] Créez des bibliothèques réutilisables pour la gestion des formulaires et des données
- [ ] Partagez vos connaissances sur les API Web et le développement d'extensions

## 🎯 Votre parcours vers la maîtrise du développement d'extensions

```mermaid
timeline
    title API Integration & Storage Learning Progression
    
    section DOM Fundamentals (15 minutes)
        Element References: querySelector mastery
                          : Event listener setup
                          : State management basics
        
    section Local Storage (20 minutes)
        Data Persistence: Key-value storage
                        : Session management
                        : User preference handling
                        : Storage inspection tools
        
    section Form Handling (25 minutes)
        User Input: Form validation
                  : Event prevention
                  : Data extraction
                  : UI state transitions
        
    section API Integration (35 minutes)
        External Communication: HTTP requests
                              : Building request URLs
                              : JSON data parsing
                              : Response handling
        
    section Async Programming (40 minutes)
        Modern JavaScript: Promise handling
                         : Async/await patterns
                         : Error management
                         : Non-blocking operations
        
    section Error Handling (30 minutes)
        Robust Applications: Try/catch blocks
                           : User-friendly messages
                           : Graceful degradation
                           : Debugging techniques
        
    section Advanced Patterns (1 week)
        Professional Development: Caching strategies
                                : Rate limiting
                                : Retry mechanisms
                                : Performance optimization
        
    section Production Skills (1 month)
        Enterprise Features: Security best practices
                           : API versioning
                           : Monitoring & logging
                           : Scalable architecture
```

### 🛠️ Récapitulatif de votre boîte à outils de développement full stack

Après avoir terminé cette leçon, vous maîtrisez désormais :
- **Maîtrise du DOM** : ciblage et manipulation précis des éléments
- **Expertise du stockage** : gestion des données persistantes avec localStorage
- **Intégration d'API** : récupération de données en temps réel et analyse du JSON
- **Programmation asynchrone** : opérations non bloquantes avec le JavaScript moderne
- **Gestion des erreurs** : applications robustes qui gèrent les échecs avec élégance
- **Expérience utilisateur** : états de chargement, validation et interactions fluides
- **Modèles modernes** : API fetch, async/await et fonctionnalités ES6+

**Compétences professionnelles acquises** : vous avez mis en œuvre des modèles utilisés dans :
- **Applications Web** : applications monopages avec des sources de données externes
- **Développement mobile** : applications pilotées par des API avec des fonctionnalités hors ligne
- **Logiciels de bureau** : applications Electron avec stockage persistant
- **Systèmes d'entreprise** : authentification, mise en cache et gestion des erreurs
- **Frameworks modernes** : modèles de gestion des données de React/Vue/Angular

**Étape suivante** : vous êtes prêt à explorer des sujets avancés tels que les stratégies de mise en cache, les connexions WebSocket en temps réel ou la gestion complexe de l'état !

## Devoir

[Adopter une API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->