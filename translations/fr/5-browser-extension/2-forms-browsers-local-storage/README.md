# Projet d’extension de navigateur, partie 2 : appeler une API et utiliser le stockage local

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

## Quiz préalable au cours

[Quiz préalable au cours](https://ff-quizzes.netlify.app/web/quiz/25)

## Introduction

Vous vous souvenez de l’extension de navigateur que vous avez commencé à créer ? Pour l’instant, vous avez un joli formulaire, mais il est essentiellement statique. Aujourd’hui, nous allons lui donner vie en la connectant à des données réelles et en lui donnant une mémoire.

Pensez aux ordinateurs du centre de contrôle de la mission Apollo : ils ne se contentaient pas d’afficher des informations fixes. Ils communiquaient constamment avec les vaisseaux spatiaux, se mettaient à jour avec les données de télémétrie et mémorisaient les paramètres essentiels de la mission. C’est ce type de comportement dynamique que nous allons créer aujourd’hui. Votre extension se connectera à Internet, récupérera des données environnementales réelles et mémorisera vos paramètres pour la prochaine fois.

L’intégration d’API peut sembler complexe, mais il s’agit simplement d’apprendre à votre code à communiquer avec d’autres services. Que vous récupériez des données météorologiques, des fils d’actualité des réseaux sociaux ou des informations sur l’empreinte carbone, comme nous le ferons aujourd’hui, tout consiste à établir ces connexions numériques. Nous verrons aussi comment les navigateurs peuvent conserver des informations, comme les bibliothèques qui utilisaient des catalogues sur fiches pour mémoriser l’emplacement des livres.

À la fin de cette leçon, vous aurez une extension de navigateur qui récupère des données réelles, enregistre les préférences des utilisateurs et offre une expérience fluide. C’est parti!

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

✅ Suivez les sections numérotées dans les fichiers appropriés pour savoir où placer votre code

## Configurer les éléments à manipuler dans l’extension

Avant que votre JavaScript puisse manipuler l’interface, il doit disposer de références à des éléments HTML spécifiques. Imaginez qu’il faille pointer un télescope vers des étoiles précises : avant d’étudier les lunes de Jupiter, Galilée devait d’abord localiser Jupiter et faire la mise au point dessus.

Dans votre `index.js` fichier, nous allons créer `const` des variables qui stockent des références à chaque élément important du formulaire. Cela ressemble à la façon dont les scientifiques étiquettent leur équipement : au lieu de fouiller tout le laboratoire à chaque fois, ils peuvent accéder directement à ce dont ils ont besoin.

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

**Voici ce que fait ce code:**
- **Capture** les éléments du formulaire à l’aide de `document.querySelector()` sélecteurs de classe CSS
- **Crée** une référence au champ de saisie de la zone de code postal
- **Établit** des liens vers les éléments d’affichage des résultats relatifs aux données de consommation de carbone
- **Configure** l’accès aux éléments de l’interface, comme les indicateurs de chargement et les messages d’erreur
- **Stocke** chaque référence à un élément dans une `const` variable pour pouvoir la réutiliser facilement dans votre code

## Ajouter des écouteurs d’événements

Nous allons maintenant faire en sorte que votre extension réagisse aux actions des utilisateurs. Les écouteurs d’événements permettent à votre code de surveiller les interactions des utilisateurs. Imaginez les opérateurs des premiers centraux téléphoniques : ils écoutaient les appels entrants et connectaient les bons circuits lorsqu’une personne souhaitait établir une communication.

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

**Comprendre ces concepts:**
- **Attache** un écouteur de soumission au formulaire, déclenché lorsque les utilisateurs appuient sur Entrée ou cliquent sur le bouton de soumission
- **Relie** un écouteur de clic au bouton d’effacement pour réinitialiser le formulaire
- **Transmet** l’objet événement `(e)` aux fonctions de gestion pour un contrôle accru
- **Appelle** la `init()` fonction immédiatement afin de configurer l’état initial de votre extension

✅ Remarquez la syntaxe abrégée de la fonction fléchée utilisée ici. Cette approche moderne de JavaScript est plus concise que les expressions de fonction traditionnelles, mais les deux fonctionnent aussi bien!

### 🔄 **Point de réflexion pédagogique**
**Comprendre la gestion des événements**: Avant de passer à l’initialisation, assurez-vous de pouvoir :
- ✅ Expliquer comment `addEventListener` relie les actions des utilisateurs aux fonctions JavaScript
- ✅ Comprendre pourquoi nous transmettons l’objet événement `(e)` aux fonctions de gestion
- ✅ Reconnaître la différence entre les événements `submit` et `click` les événements
- ✅ Décrire quand la fonction `init()` est exécutée et pourquoi

**Auto-évaluation rapide**: Que se passerait-il si vous oubliiez `e.preventDefault()` lors de la soumission d’un formulaire ?
*Réponse : La page serait rechargée, ce qui ferait perdre tout l’état JavaScript et interromprait l’expérience utilisateur*

## Créer les fonctions d’initialisation et de réinitialisation

Créons la logique d’initialisation de votre extension. La fonction `init()` est comme le système de navigation d’un navire qui vérifie ses instruments : elle détermine l’état actuel et ajuste l’interface en conséquence. Elle vérifie si quelqu’un a déjà utilisé votre extension et charge ses paramètres précédents.

La fonction `reset()` permet aux utilisateurs de repartir de zéro, comme les scientifiques qui réinitialisent leurs instruments entre les expériences afin de garantir la fiabilité des données.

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

**Voici ce qui se passe, étape par étape:**
- **Récupère** la zone de code postal enregistrée dans le stockage local du navigateur
- **Vérifie** s’il s’agit d’un nouvel utilisateur (aucune donnée n’est encore enregistrée) ou d’un utilisateur qui revient
- **Affiche** le formulaire de configuration pour les nouveaux utilisateurs et masque les autres éléments de l’interface
- **Charge** automatiquement les données enregistrées pour les utilisateurs qui reviennent et affiche l’option de réinitialisation
- **Gère** l’état de l’interface utilisateur en fonction des données disponibles

**Concepts clés concernant le stockage local:**
- **Conserve** les données d’une session de navigateur à l’autre (contrairement au stockage de session)
- **Stocke** les données sous forme de paires clé-valeur à l’aide de `getItem()` et de `setItem()`
- **Renvoie** `null` lorsqu’aucune donnée n’existe pour une clé donnée
- **Offre** un moyen simple de mémoriser les préférences et les paramètres des utilisateurs

> 💡 **Comprendre le stockage du navigateur**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) équivaut à doter votre extension d’une mémoire persistante. Pensez à la manière dont l’ancienne bibliothèque d’Alexandrie conservait les rouleaux : les informations restaient disponibles même lorsque les érudits partaient puis revenaient.
>
> **Caractéristiques principales:**
> - **Conserve** les données même après la fermeture du navigateur
> - **Résiste** aux redémarrages de l’ordinateur et aux plantages du navigateur
> - **Offre** un espace de stockage important pour les préférences des utilisateurs
> - **Permet** un accès instantané, sans délai réseau

> **Remarque importante**: Votre extension de navigateur dispose de son propre stockage local isolé, séparé de celui des pages Web ordinaires. Cela renforce la sécurité et évite les conflits avec d’autres sites Web.

Vous pouvez consulter les données enregistrées en ouvrant les outils de développement du navigateur (F12), puis en accédant à l’onglet **Application** et en développant la section **Stockage local** .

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

Après avoir soumis le formulaire `SW1A`, la section **Stockage local** affiche une entrée pour votre extension :

| Clé | Valeur |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Considération relative à la sécurité**: Une zone de code postal n’est pas secrète ; le stockage local convient donc parfaitement. Cependant, de nombreuses API nécessitent une clé API, et tout JavaScript exécuté sur la page peut lire le stockage local. Dans les applications réelles, les clés et autres identifiants sont conservés dans un stockage sécurisé côté serveur.

## Gérer la soumission du formulaire

Nous allons maintenant gérer ce qui se passe lorsqu’une personne soumet votre formulaire. Par défaut, les navigateurs rechargent la page lors de la soumission d’un formulaire, mais nous allons intercepter ce comportement pour offrir une expérience plus fluide.

Cette approche rappelle la façon dont le centre de contrôle gère les communications avec les vaisseaux spatiaux : au lieu de réinitialiser tout le système à chaque transmission, il maintient un fonctionnement continu tout en traitant les nouvelles informations.

Créez une fonction qui intercepte l’événement de soumission du formulaire et récupère la saisie de l’utilisateur :

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**Dans le code ci-dessus, nous avons:**
- **Empêché** le comportement par défaut de soumission du formulaire, qui aurait actualisé la page
- **Nettoyé** la valeur du champ de zone de code postal : `trim()` supprime les espaces superflus et `toUpperCase()` met les lettres en majuscules
- **Transmis** les données du formulaire à la fonction `setUpUser()` pour traitement
- **Maintenu** le comportement d’une application monopage en évitant le rechargement de la page

✅ N’oubliez pas que les champs de votre formulaire HTML comportent l’attribut `required` , ce qui permet au navigateur de vérifier automatiquement que les utilisateurs saisissent une zone de code postal avant l’exécution de cette fonction.

## Configurer les préférences des utilisateurs

La fonction `setUpUser` est chargée d’enregistrer la zone de code postal de l’utilisateur et de lancer le premier appel à l’API. Cela permet de passer en douceur de la configuration à l’affichage des résultats.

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

**Voici ce qui se passe, étape par étape:**
- **Enregistre** la zone de code postal dans le stockage local pour une utilisation ultérieure
- **Affiche** un indicateur de chargement pour informer les utilisateurs que des données sont en cours de récupération
- **Efface** les éventuels messages d’erreur précédemment affichés
- **Affiche** le bouton d’effacement pour permettre aux utilisateurs de réinitialiser leurs paramètres ultérieurement
- **Lance** l’appel à l’API pour récupérer des données réelles sur la consommation de carbone

Cette fonction offre une expérience utilisateur fluide en gérant à la fois la persistance des données et les mises à jour de l’interface dans une seule action coordonnée.

## Afficher les données de consommation de carbone

Nous allons maintenant connecter votre extension à des sources de données externes par l’intermédiaire d’API. Votre extension ne sera plus un outil autonome : elle pourra accéder à des informations en temps réel provenant de tout Internet.

**Comprendre les API**

[Les API](https://developer.mozilla.org/en-US/docs/Glossary/API) permettent à différentes applications de communiquer entre elles. Imaginez le réseau télégraphique qui reliait des villes éloignées au XIXe siècle : les opérateurs envoyaient des demandes à des stations distantes et recevaient en réponse les informations demandées. Chaque fois que vous consultez les réseaux sociaux, posez une question à un assistant vocal ou utilisez une application de livraison, les API facilitent ces échanges de données.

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

**Concepts clés concernant les API REST:**
- **REST** signifie « Representational State Transfer »
- **Utilise** les méthodes HTTP standard (GET, POST, PUT, DELETE) pour interagir avec les données
- **Renvoie** des données dans des formats prévisibles, généralement JSON
- **Fournit** des points de terminaison cohérents, basés sur des URL, pour différents types de requêtes

✅ L’API [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) que nous allons utiliser est gérée par l’opérateur national du système énergétique de Grande-Bretagne (NESO). Elle est gratuite, ne nécessite aucune clé API et fournit, pour chaque région de Grande-Bretagne, l’intensité carbone et la répartition des combustibles utilisés pour produire l’électricité, mises à jour toutes les demi-heures. Cela aide les utilisateurs à comprendre l’impact environnemental de leur consommation d’électricité!

> 💡 **Comprendre le JavaScript asynchrone**: Le mot-clé [`async` keyword](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) permet à votre code de gérer plusieurs opérations simultanément. Lorsque vous demandez des données à un serveur, vous ne voulez pas que toute votre extension se fige : ce serait comme si le contrôle aérien interrompait toutes ses opérations en attendant la réponse d’un seul avion.
>
> **Principaux avantages:**
> - **Maintient** la réactivité de l’extension pendant le chargement des données
> - **Permet** à d’autres éléments de code de continuer à s’exécuter pendant les requêtes réseau
> - **Améliore** la lisibilité du code par rapport aux modèles traditionnels fondés sur les fonctions de rappel
> - **Permet** une gestion élégante des erreurs liées au réseau

Voici une courte vidéo sur `async`:

[![Async et Await pour gérer les promesses](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 Cliquez sur l’image ci-dessus pour voir une vidéo sur async/await.

### 🔄 **Point de réflexion pédagogique**
**Comprendre la programmation asynchrone**: Avant d’aborder la fonction d’API, vérifiez que vous comprenez :
- ✅ Pourquoi nous utilisons `async/await` au lieu de bloquer toute l’extension
- ✅ Comment les blocs `try/catch` gèrent les erreurs réseau de manière élégante
- ✅ La différence entre les opérations synchrones et asynchrones
- ✅ Pourquoi les appels API peuvent échouer et comment gérer ces échecs

**Lien avec la vie quotidienne**: Pensez à ces exemples courants d’asynchronisme :
- **Commander à manger**: Vous n’attendez pas dans la cuisine : vous recevez un reçu et poursuivez vos autres activités
- **Envoyer des courriels**: Votre application de messagerie ne se fige pas pendant l’envoi : vous pouvez rédiger d’autres courriels
- **Charger des pages Web**: Les images se chargent progressivement pendant que vous pouvez déjà lire le texte

**Flux d’une requête API**:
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

Le gaz et le charbon totalisent 48,1 %, l’extension affiche donc 48,10 % d’énergies fossiles pour Londres. La `index` est la propre évaluation de l’API, allant de « très faible » à « très élevée ».

**Voici ce qui se passe, étape par étape:**
- **Utilise** l’API moderne `fetch()` plutôt que des bibliothèques externes comme Axios, pour obtenir un code plus simple et sans dépendances
- **Met en œuvre** une vérification correcte des erreurs avec `response.ok` pour détecter rapidement les échecs de l’API
- **Gère** les opérations asynchrones avec `async/await` pour un flux de code plus lisible
- **Construit** l’URL de la requête à partir de la zone de code postal à l’aide d’un littéral de gabarit, en utilisant `encodeURIComponent()` pour que la valeur puisse être insérée sans risque dans une URL
- **Analyse** la réponse JSON et extrait les informations sur l’intensité carbone
- **Additionne** les parts du gaz et du charbon dans le mix de production à l’aide de `filter()` et de `reduce()`
- **Met à jour** plusieurs éléments de l’interface avec des données environnementales formatées
- **Fournit** des messages d’erreur faciles à comprendre lorsque les appels API échouent

**Concepts clés du JavaScript moderne illustrés:**
- **Littéraux de gabarit** avec la syntaxe `${}` pour formater les chaînes de caractères proprement
- **Gestion des erreurs** avec des blocs try/catch pour créer des applications robustes
- **Async/await** pour gérer élégamment les requêtes réseau
- **Méthodes de tableau** comme `filter()` et `reduce()` pour manipuler des listes de données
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

### 🔄 **Bilan pédagogique**
**Compréhension complète du système**: Vérifiez que vous maîtrisez l’ensemble du processus :
- ✅ Comment les références DOM permettent à JavaScript de contrôler l’interface
- ✅ Pourquoi le stockage local permet de conserver les données entre les sessions du navigateur
- ✅ Comment async/await permet d’effectuer des appels API sans bloquer l’extension
- ✅ Ce qui se passe lorsque les appels API échouent et comment les erreurs sont gérées
- ✅ Pourquoi l’expérience utilisateur comprend des états de chargement et des messages d’erreur

🎉 **Ce que vous avez accompli:** Vous avez créé une extension de navigateur qui :
- **Se connecte** à Internet et récupère de véritables données environnementales
- **Conserve** les paramètres utilisateur entre les sessions
- **Gère** les erreurs avec élégance au lieu de planter
- **Offre** une expérience utilisateur fluide et professionnelle

Testez votre travail en exécutant `npm run build` puis en actualisant votre extension dans le navigateur. Vous disposez maintenant d’un outil fonctionnel de suivi de l’empreinte carbone. La prochaine leçon ajoutera une fonctionnalité d’icône dynamique pour compléter l’extension.

---

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description:** Améliorez l’extension de navigateur en perfectionnant la gestion des erreurs et en ajoutant des fonctionnalités d’expérience utilisateur. Ce défi vous permettra de vous exercer à utiliser les API, le stockage local et la manipulation du DOM selon les pratiques modernes de JavaScript.

**Invite:** Créez une version améliorée de la fonction displayCarbonUsage qui comprend : 1) Un mécanisme de nouvelle tentative pour les appels API échoués, avec un délai exponentiel, 2) La validation du code de région avant d’effectuer l’appel API, 3) Une animation de chargement avec des indicateurs de progression, 4) La mise en cache des réponses API dans localStorage avec des horodatages d’expiration (pour un cache de 30 minutes), et 5) Une fonctionnalité permettant d’afficher les données historiques des appels API précédents. Ajoutez également des commentaires JSDoc de style TypeScript appropriés pour documenter les paramètres et les types de retour de toutes les fonctions.

Pour en savoir plus sur [le mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) cliquez ici.

## 🚀 Défi

Approfondissez votre compréhension des API en explorant la grande variété d’API de navigateur disponibles pour le développement Web. Choisissez l’une de ces API de navigateur et créez une petite démonstration :

- [API de géolocalisation](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Récupérer la position actuelle de l’utilisateur
- [API Notifications](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Envoyer des notifications sur le bureau
- [API HTML Drag and Drop](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Créer des interfaces de glisser-déposer interactives
- [API Web Storage](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Techniques avancées de stockage local
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Alternative moderne à XMLHttpRequest

**Questions à prendre en compte pour vos recherches:**
- Quels problèmes concrets cette API permet-elle de résoudre ?
- Comment l’API gère-t-elle les erreurs et les cas particuliers ?
- Quelles considérations de sécurité faut-il prendre en compte lors de l’utilisation de cette API ?
- Dans quelle mesure cette API est-elle prise en charge par les différents navigateurs ?

Après vos recherches, déterminez quelles caractéristiques rendent une API conviviale pour les développeurs et fiable.

## Quiz de fin de leçon

[Quiz de fin de leçon](https://ff-quizzes.netlify.app/web/quiz/26)

## Révision et étude personnelle

Dans cette leçon, vous avez découvert localStorage et les API, deux outils très utiles pour les développeurs Web professionnels. Réfléchissez à la façon dont ces deux éléments fonctionnent ensemble. Imaginez comment vous concevriez un site Web qui stockerait des éléments destinés à être utilisés par une API.

### ⚡ **Ce que vous pouvez faire en 5 minutes**
- [ ] Ouvrez l’onglet Application des outils de développement et explorez localStorage sur n’importe quel site Web
- [ ] Créez un formulaire HTML simple et testez la validation du formulaire dans le navigateur
- [ ] Essayez d’enregistrer et de récupérer des données avec localStorage dans la console du navigateur
- [ ] Inspectez les données du formulaire envoyées à l’aide de l’onglet Réseau

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminez le quiz de fin de leçon et comprenez les concepts de gestion des formulaires
- [ ] Créez un formulaire d’extension de navigateur qui enregistre les préférences utilisateur
- [ ] Mettez en œuvre une validation des formulaires côté client avec des messages d’erreur utiles
- [ ] Entraînez-vous à utiliser l’API chrome.storage pour assurer la persistance des données de l’extension
- [ ] Créez une interface utilisateur qui réagit aux paramètres utilisateur enregistrés

### 📅 **Votre projet d’extension sur une semaine**
- [ ] Créez une extension de navigateur complète dotée de fonctionnalités de formulaire
- [ ] Maîtrisez différentes options de stockage : local, sync et session
- [ ] Mettez en œuvre des fonctionnalités de formulaire avancées, comme la saisie semi-automatique et la validation
- [ ] Ajoutez des fonctionnalités d’importation/et d’exportation des données utilisateur
- [ ] Testez minutieusement votre extension sur différents navigateurs
- [ ] Peaufinez l’expérience utilisateur et la gestion des erreurs de votre extension

### 🌟 **Votre mois de maîtrise des API Web**
- [ ] Créez des applications complexes à l’aide de diverses API de stockage de navigateur
- [ ] Découvrez les modèles de développement privilégiant le fonctionnement hors ligne
- [ ] Contribuez à des projets open source impliquant la persistance des données
- [ ] Maîtrisez le développement axé sur la confidentialité et la conformité au RGPD
- [ ] Créez des bibliothèques réutilisables pour la gestion des formulaires et des données
- [ ] Partagez vos connaissances sur les API Web et le développement d’extensions

## 🎯 Votre parcours vers la maîtrise du développement d’extensions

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

À la fin de cette leçon, vous maîtrisez désormais :
- **Maîtrise du DOM**: Ciblage et manipulation précis des éléments
- **Expertise du stockage**: Gestion des données persistantes avec localStorage
- **Intégration des API**: Récupération de données en temps réel et analyse JSON
- **Programmation asynchrone**: Opérations non bloquantes avec JavaScript moderne
- **Gestion des erreurs**: Applications robustes qui gèrent élégamment les défaillances
- **Expérience utilisateur**: États de chargement, validation et interactions fluides
- **Modèles modernes**: API fetch, async/await et fonctionnalités ES6+

**Compétences professionnelles acquises**: Vous avez mis en œuvre des modèles utilisés dans :
- **Applications Web**: Applications monopages avec des sources de données externes
- **Développement mobile**: Applications pilotées par des API et dotées de fonctionnalités hors ligne
- **Logiciels de bureau**: Applications Electron avec stockage persistant
- **Systèmes d’entreprise**: Authentification, mise en cache et gestion des erreurs
- **Frameworks modernes**: React/Vue/Modèles de gestion des données Angular

**Étape suivante**: Vous êtes prêt à explorer des sujets avancés comme les stratégies de mise en cache, les connexions WebSocket en temps réel ou la gestion complexe de l’état!

## Devoir

[Adopter une API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->