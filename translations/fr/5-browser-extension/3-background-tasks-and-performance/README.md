# Projet d’extension de navigateur, partie 3 : découvrir les tâches en arrière-plan et les performances

```mermaid
journey
    title Your Performance Optimization Journey
    section Foundation
      Learn browser tools: 3: Student
      Understand profiling: 4: Student
      Identify bottlenecks: 4: Student
    section Extension Features
      Build color system: 4: Student
      Create background tasks: 5: Student
      Update icons dynamically: 5: Student
    section Optimization
      Monitor performance: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

Vous êtes-vous déjà demandé pourquoi certaines extensions de navigateur semblent réactives et rapides, tandis que d’autres paraissent lentes ? Le secret se cache dans ce qui se passe en coulisses. Pendant que les utilisateurs parcourent l’interface de votre extension, tout un univers de processus d’arrière-plan gère discrètement la récupération des données, la mise à jour des icônes et les ressources système.

Voici la dernière leçon de notre série sur les extensions de navigateur. Nous allons faire en sorte que votre outil de suivi de l’empreinte carbone fonctionne sans accroc. Vous ajouterez des mises à jour dynamiques de l’icône et apprendrez à repérer les problèmes de performance avant qu’ils ne deviennent gênants. C’est comme régler une voiture de course : de petites optimisations peuvent faire une énorme différence dans le fonctionnement global.

À la fin, vous aurez une extension peaufinée et vous comprendrez les principes de performance qui distinguent les bonnes applications Web des excellentes. Plongeons dans l’univers de l’optimisation des navigateurs.

## Quiz avant le cours

[Quiz avant le cours](https://ff-quizzes.netlify.app/web/quiz/27)

### Introduction

Dans les leçons précédentes, vous avez créé un formulaire, l’avez connecté à une API et vous êtes attaqué à la récupération asynchrone des données. Votre extension prend joliment forme.

Il nous faut maintenant apporter les touches finales, comme faire changer de couleur l’icône de l’extension en fonction des données carbone. Cela me rappelle la façon dont la NASA a dû optimiser chaque système du vaisseau spatial Apollo. Elle ne pouvait pas se permettre de gaspiller des cycles de processeur ou de la mémoire, car des vies dépendaient des performances. Notre extension de navigateur n’est pas aussi cruciale, mais les mêmes principes s’appliquent : un code efficace offre une meilleure expérience aux utilisateurs.

```mermaid
mindmap
  root((Performance & Background Tasks))
    Browser Performance
      Rendering Pipeline
      Asset Optimization
      DOM Manipulation
      JavaScript Execution
    Profiling Tools
      Developer Tools
      Performance Tab
      Timeline Analysis
      Bottleneck Detection
    Extension Architecture
      Background Scripts
      Content Scripts
      Message Passing
      Icon Management
    Optimization Strategies
      Code Splitting
      Lazy Loading
      Caching
      Resource Compression
    Visual Feedback
      Dynamic Icons
      Color Coding
      Real-time Updates
      User Experience
```

## Principes de base des performances Web

Quand votre code s’exécute efficacement, les gens peuvent vraiment *ressentir* la différence. Vous voyez ce moment où une page se charge instantanément ou une animation s’enchaîne avec fluidité ? C’est le résultat de bonnes performances.

Les performances ne se résument pas à la vitesse : il s’agit de créer des expériences Web qui semblent naturelles plutôt que lourdes et frustrantes. Aux débuts de l’informatique, Grace Hopper gardait célèbrement une nanoseconde (un morceau de fil d’environ un pied de long) sur son bureau pour montrer la distance parcourue par la lumière en un milliardième de seconde. C’était sa façon d’expliquer pourquoi chaque microseconde compte en informatique. Découvrons les outils de détective qui vous aideront à trouver ce qui ralentit les choses.

> « Les performances d’un site Web dépendent de deux choses : la vitesse de chargement de la page et la vitesse d’exécution du code qu’elle contient. » — [Zack Grossbart](https://www.smashingmagazine.com/2012/06/javascript-profiling-chrome-developer-tools/)

Le sujet de l’optimisation de vos sites Web pour les rendre ultrarapides sur toutes sortes d’appareils, pour tous les types d’utilisateurs et dans toutes les situations est, sans surprise, vaste. Voici quelques points à garder à l’esprit lorsque vous créez un projet Web classique ou une extension de navigateur.

La première étape pour optimiser votre site consiste à comprendre ce qui se passe réellement en coulisses. Heureusement, votre navigateur intègre de puissants outils de détective.

```mermaid
flowchart LR
    A[HTML] --> B[Parse]
    B --> C[DOM Tree]
    D[CSS] --> E[Parse]
    E --> F[CSSOM]
    G[JavaScript] --> H[Execute]
    
    C --> I[Render Tree]
    F --> I
    H --> I
    
    I --> J[Layout]
    J --> K[Paint]
    K --> L[Composite]
    L --> M[Display]
    
    subgraph "Critical Rendering Path"
        N["1. Parse HTML"]
        O["2. Parse CSS"]
        P["3. Execute JS"]
        Q["4. Build Render Tree"]
        R["5. Layout Elements"]
        S["6. Paint Pixels"]
        T["7. Composite Layers"]
    end
    
    style M fill:#e8f5e8
    style I fill:#fff3e0
    style H fill:#ffebee
```

Pour ouvrir les outils de développement dans Edge, cliquez sur les trois points en haut à droite, puis accédez à Plus d’outils > Outils de développement. Vous pouvez aussi utiliser le raccourci clavier : `Ctrl` + `Shift` + `I` sous Windows ou `Option` + `Command` + `I` sous Mac. Une fois dans les outils, cliquez sur l’onglet Performance : c’est là que vous mènerez votre enquête.

**Voici votre trousse d’outils de détective des performances:**
- **Ouvrez** les outils de développement (vous les utiliserez constamment en tant que développeur!)
- **Rendez-vous** dans l’onglet Performance : pensez-y comme au suivi de la forme physique de votre application Web
- **Cliquez** sur le bouton Enregistrer et observez votre page en action
- **Étudiez** les résultats pour repérer ce qui ralentit les choses

Essayons. Ouvrez un site Web (Microsoft.com convient parfaitement) et cliquez sur le bouton « Enregistrer ». Actualisez ensuite la page et observez le profilage enregistrer tout ce qui se passe. Quand vous arrêtez l’enregistrement, vous verrez une analyse détaillée de la façon dont le navigateur exécute les scripts, affiche et peint le site. Cela me rappelle la façon dont le centre de contrôle de mission surveille chaque système pendant le lancement d’une fusée : vous obtenez des données en temps réel sur ce qui se passe précisément et à quel moment.

![Profilage Edge](../../../../translated_images/fr/profiler.5a4a62479c5df01c.webp)

✅ La [documentation Microsoft](https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/performance/?WT.mc_id=academic-77807-sagibbon) contient beaucoup d’autres détails si vous souhaitez approfondir le sujet

> Conseil de pro : videz le cache de votre navigateur avant le test pour voir comment votre site se comporte auprès des nouveaux visiteurs : les résultats sont généralement très différents de ceux des visites répétées!

Sélectionnez des éléments de la chronologie du profil pour zoomer sur les événements qui se produisent pendant le chargement de votre page.

Obtenez un aperçu des performances de votre page en sélectionnant une partie de la chronologie du profil et en consultant le volet récapitulatif :

![Capture du profilage Edge](../../../../translated_images/fr/snapshot.97750180ebcad737.webp)

Consultez le volet Journal des événements pour vérifier si un événement a duré plus de 15 ms :

![Journal des événements Edge](../../../../translated_images/fr/log.804026979f3707e0.webp)

✅ Familiarisez-vous avec l’outil de profilage! Ouvrez les outils de développement sur ce site et cherchez les éventuels goulots d’étranglement. Quelle ressource se charge le plus lentement ? Laquelle se charge le plus rapidement ?

```mermaid
flowchart TD
    A[Open DevTools] --> B[Navigate to Performance Tab]
    B --> C[Click Record Button]
    C --> D[Perform Actions]
    D --> E[Stop Recording]
    E --> F{Analyze Results}
    
    F --> G[Check Timeline]
    F --> H[Review Network]
    F --> I[Examine Scripts]
    F --> J[Identify Paint Events]
    
    G --> K{Long Tasks?}
    H --> L{Large Assets?}
    I --> M{Render Blocking?}
    J --> N{Expensive Paints?}
    
    K -->|Yes| O[Optimize JavaScript]
    L -->|Yes| P[Compress Assets]
    M -->|Yes| Q[Add Async/Defer]
    N -->|Yes| R[Simplify Styles]
    
    O --> S[Test Again]
    P --> S
    Q --> S
    R --> S
    
    style A fill:#e1f5fe
    style F fill:#fff3e0
    style S fill:#e8f5e8
```

## Que rechercher lors du profilage

Lancer le profilage n’est que le début : la vraie compétence consiste à savoir ce que ces graphiques colorés indiquent vraiment. Ne vous inquiétez pas, vous apprendrez à les interpréter. Les développeurs chevronnés savent repérer les signes avant-coureurs avant qu’ils ne se transforment en problèmes majeurs.

Parlons des suspects habituels : ces fauteurs de troubles qui se glissent souvent dans les projets Web. Tout comme Marie Curie devait surveiller attentivement les niveaux de radiation dans son laboratoire, nous devons repérer certains schémas qui annoncent des problèmes. Les détecter tôt vous évitera, à vous (et à vos utilisateurs) beaucoup de frustration.

**Taille des ressources**: Les sites Web sont devenus de plus en plus « lourds » au fil des ans, et les images contribuent largement à ce poids supplémentaire. C’est comme si nous remplissions toujours davantage nos valises numériques.

✅ Consultez les archives [Internet Archive](https://httparchive.org/reports/page-weight) pour voir comment la taille des pages a évolué au fil du temps : c’est très révélateur.

**Voici comment optimiser vos ressources:**
- **Compressez** vos images! Les formats modernes comme WebP peuvent réduire considérablement la taille des fichiers
- **Servez** la bonne taille d’image pour chaque appareil : inutile d’envoyer de grandes images pour ordinateur aux téléphones
- **Minifiez** votre CSS et votre JavaScript : chaque octet compte
- **Utilisez** le chargement différé pour que les images ne soient téléchargées que lorsque les utilisateurs y font défiler la page

**Parcours du DOM**: Le navigateur doit créer son modèle objet de document à partir du code que vous écrivez. Pour obtenir de bonnes performances, mieux vaut donc limiter le nombre de balises et n’utiliser et styliser que les éléments nécessaires à la page. Dans cette optique, le CSS superflu associé à une page peut être optimisé ; par exemple, les styles qui ne servent que sur une seule page n’ont pas besoin de figurer dans la feuille de style principale.

**Stratégies clés pour optimiser le DOM:**
- **Réduisez** le nombre d’éléments HTML et de niveaux d’imbrication
- **Supprimez** les règles CSS inutilisées et regroupez efficacement les feuilles de style
- **Organisez** le CSS pour ne charger que ce qui est nécessaire à chaque page
- **Structurez** le HTML de manière sémantique pour faciliter son analyse par le navigateur

**JavaScript**: Chaque développeur JavaScript devrait surveiller les scripts qui bloquent le rendu et doivent être chargés avant que le reste du DOM puisse être parcouru et affiché dans le navigateur. Pensez à utiliser `defer` avec vos scripts intégrés (comme dans le module Terrarium).

**Techniques modernes d’optimisation JavaScript:**
- **Utilise** l’ `defer` attribut pour charger les scripts après l’analyse du DOM
- **Met en œuvre** le découpage du code pour ne charger que le JavaScript nécessaire
- **Applique** le chargement différé aux fonctionnalités non essentielles
- **Réduit** autant que possible l’utilisation de bibliothèques et de frameworks lourds

✅ Testez quelques sites sur un [site de test de vitesse](https://www.webpagetest.org/) pour en savoir plus sur les vérifications courantes effectuées pour évaluer les performances d’un site.

### 🔄 **Point pédagogique**
**Comprendre les performances**: Avant de créer les fonctionnalités de l’extension, assurez-vous de pouvoir :
- ✅ Expliquer le chemin critique de rendu, du HTML aux pixels
- ✅ Repérer les goulots d’étranglement courants dans les applications Web
- ✅ Utiliser les outils de développement du navigateur pour profiler les performances d’une page
- ✅ Comprendre l’influence de la taille des ressources et de la complexité du DOM sur la vitesse

**Petit test**: Que se passe-t-il lorsque vous avez du JavaScript qui bloque le rendu ?
*Réponse : le navigateur doit télécharger et exécuter le script avant de pouvoir poursuivre l’analyse du HTML et le rendu de la page*

**Impact des performances dans le monde réel**:
- **Un délai de 100 ms**: Les utilisateurs remarquent le ralentissement
- **Un délai d’une seconde**: Les utilisateurs commencent à perdre leur concentration
- **Plus de 3 secondes**: 40 % des utilisateurs abandonnent la page
- **Réseaux mobiles**: Les performances sont encore plus importantes

Maintenant que vous avez une idée de la façon dont le navigateur affiche les ressources que vous lui envoyez, voyons les dernières étapes pour terminer votre extension :

### Créer une fonction de calcul de couleur

Nous allons maintenant créer une fonction qui transforme des données numériques en couleurs significatives. Imaginez un feu de circulation : le vert pour l’énergie propre, le rouge pour une forte intensité carbone.

Cette fonction prendra les données de CO2 provenant de notre API et déterminera la couleur qui représente le mieux l’impact environnemental. C’est comparable à l’utilisation du code couleur par les scientifiques dans des cartes thermiques pour visualiser des motifs complexes, de la température des océans à la formation des étoiles. Ajoutons cela à `/src/index.js`, juste après les `const` variables que nous avons définies plus tôt :

```mermaid
flowchart LR
    A[CO2 Value] --> B[Find Closest Scale Point]
    B --> C[Get Scale Index]
    C --> D[Map to Color]
    D --> E[Send to Background]
    
    subgraph "Color Scale"
        F["0-150: Green (Clean)"]
        G["150-600: Yellow (Moderate)"]
        H["600-750: Orange (High)"]
        I["750+: Brown (Very High)"]
    end
    
    subgraph "Message Passing"
        J[Content Script]
        K[chrome.runtime.sendMessage]
        L[Background Script]
        M[Icon Update]
    end
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style E fill:#fff3e0
```

```javascript
function calculateColor(value) {
	// Define CO2 intensity scale (grams per kWh)
	const co2Scale = [0, 150, 600, 750, 800];
	// Corresponding colors from green (clean) to dark brown (high carbon)
	const colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	// Find the closest scale value to our input
	const closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	
	console.log(`${value} is closest to ${closestNum}`);
	
	// Find the index for color mapping
	const num = (element) => element > closestNum;
	const scaleIndex = co2Scale.findIndex(num);

	const closestColor = colors[scaleIndex];
	console.log(scaleIndex, closestColor);

	// Send color update message to background script
	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
}
```

**Décortiquons cette petite fonction astucieuse:**
- **Configure** deux tableaux : l’un pour les niveaux de CO2, l’autre pour les couleurs (vert = propre, brun = polluant!)
- **Trouve** la valeur la plus proche de notre valeur réelle de CO2 en triant astucieusement les tableaux
- **Récupère** la couleur correspondante avec la méthode findIndex() correspondante
- **Envoie** un message au script d’arrière-plan de Chrome avec la couleur choisie
- **Utilise** les littéraux de gabarit (ces apostrophes inversées) pour formater les chaînes plus proprement
- **Garde** le tout organisé avec des déclarations const

L’ `chrome.runtime` [API](https://developer.chrome.com/extensions/runtime) est comme le système nerveux de votre extension : elle gère toutes les communications et tâches en coulisses :

> « Utilisez l’API chrome.runtime pour récupérer la page d’arrière-plan, renvoyer les détails du manifeste et écouter les événements du cycle de vie de l’application ou de l’extension, ainsi que d’y répondre. Vous pouvez également utiliser cette API pour convertir le chemin relatif des URL en URL absolues. »

**Pourquoi l’API Chrome Runtime est si pratique:**
- **Permet** aux différentes parties de votre extension de communiquer entre elles
- **Gère** les tâches en arrière-plan sans bloquer l’interface utilisateur
- **Gère** les événements du cycle de vie de votre extension
- **Facilite** énormément l’échange de messages entre les scripts

✅ Si vous développez cette extension de navigateur pour Edge, vous serez peut-être surpris d’utiliser une API Chrome. Les versions récentes du navigateur Edge reposent sur le moteur Chromium : vous pouvez donc tirer parti de ces outils.

```mermaid
architecture-beta
    group browser(logos:chrome)[Browser]
    
    service popup(logos:html5)[Popup UI] in browser
    service content(logos:javascript)[Content Script] in browser
    service background(database)[Background Script] in browser
    service api(logos:api)[External API] in browser
    
    popup:R -- L:content
    content:R -- L:background
    background:T -- B:api
    content:T -- B:api
    
    junction junctionCenter in browser
    popup:R -- L:junctionCenter
    junctionCenter:R -- L:background
```

> **Conseil de pro**: Pour profiler une extension de navigateur, lancez les outils de développement depuis l’extension elle-même, car elle s’exécute dans sa propre instance de navigateur. Vous aurez ainsi accès aux indicateurs de performance propres à l’extension.

### Définir une couleur d’icône par défaut

Avant de commencer à récupérer de vraies données, donnons un point de départ à notre extension. Personne n’aime voir une icône vide ou qui semble cassée. Nous allons commencer par une couleur verte, afin que les utilisateurs sachent que l’extension fonctionne dès son installation.

Dans votre `init()` fonction, définissons cette couleur verte par défaut pour l’icône :

```javascript
chrome.runtime.sendMessage({
	action: 'updateIcon',
	value: {
		color: 'green',
	},
});
```

**Cette initialisation permet de:**
- **Définir** une couleur verte neutre comme état par défaut
- **Fournir** un retour visuel immédiat au chargement de l’extension
- **Établir** le modèle de communication avec le script d’arrière-plan
- **Garantir** que les utilisateurs voient une extension fonctionnelle avant le chargement des données
### Appeler la fonction, exécuter l’appel

Relions maintenant tous les éléments afin que votre icône se mette automatiquement à jour avec la bonne couleur dès que de nouvelles données de CO2 arrivent. C’est comme connecter le dernier circuit d’un appareil électronique : soudain, tous les composants fonctionnent ensemble.

Dans `displayCarbonUsage()`, remplacez le `// TODO: calculateColor(carbonIntensity)` commentaire par cette ligne, juste après avoir lu les données de CO2 provenant de l’API :

```javascript
// carbonIntensity comes from reading.intensity.forecast
calculateColor(carbonIntensity);
```

**Cette intégration permet de:**
- **Relier** le flux de données de l’API au système d’indicateur visuel
- **Déclencher** automatiquement la mise à jour de l’icône à l’arrivée de nouvelles données
- **Garantir** un retour visuel en temps réel selon l’intensité carbone actuelle
- **Maintenir** la séparation des responsabilités entre la récupération des données et leur affichage

Enfin, dans `/dist/background.js`, ajoutez l’écouteur pour ces appels d’action en arrière-plan :

```javascript
// Listen for messages from the content script
chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
	if (msg.action === 'updateIcon') {
		chrome.action.setIcon({ imageData: drawIcon(msg.value) });
	}
});

// Draw dynamic icon using Canvas API
// Borrowed from energy lollipop extension - nice feature!
function drawIcon(value) {
	// Create an offscreen canvas for better performance
	const canvas = new OffscreenCanvas(200, 200);
	const context = canvas.getContext('2d');

	// Draw a colored circle representing carbon intensity
	context.beginPath();
	context.fillStyle = value.color;
	context.arc(100, 100, 50, 0, 2 * Math.PI);
	context.fill();

	// Return the image data for the browser icon
	return context.getImageData(50, 50, 100, 100);
}
```

**Voici ce que fait ce script d’arrière-plan:**
- **Écoute** les messages envoyés par votre script principal (comme un réceptionniste qui répond aux appels)
- **Traite** les demandes « updateIcon » pour modifier l’icône de la barre d’outils
- **Crée** des icônes à la volée à l’aide de l’API Canvas
- **Dessine** un simple cercle coloré qui indique l’intensité carbone actuelle
- **Met à jour** la barre d’outils de votre navigateur avec la nouvelle icône
- **Utilise** OffscreenCanvas pour des performances fluides (sans bloquer l’interface utilisateur)

✅ Vous en apprendrez davantage sur l’API Canvas dans les [leçons Space Game](../../6-space-game/2-drawing-to-canvas/README.md).

```mermaid
sequenceDiagram
    participant CS as Content Script
    participant BG as Background Script
    participant Canvas as OffscreenCanvas
    participant Browser as Browser Icon
    
    CS->>BG: sendMessage({action: 'updateIcon', color})
    BG->>Canvas: new OffscreenCanvas(200, 200)
    Canvas->>Canvas: getContext('2d')
    Canvas->>Canvas: beginPath() + fillStyle + arc()
    Canvas->>Canvas: fill() + getImageData()
    Canvas->>BG: Return image data
    BG->>Browser: chrome.action.setIcon(imageData)
    Browser->>Browser: Update toolbar icon
```

### 🔄 **Point pédagogique**
**Comprendre l’extension dans son ensemble**: Vérifiez que vous maîtrisez l’ensemble du système :
- ✅ Comment le transfert de messages fonctionne-t-il entre les différents scripts d’une extension ?
- ✅ Pourquoi utilisons-nous OffscreenCanvas plutôt que Canvas classique pour améliorer les performances ?
- ✅ Quel rôle l’API Chrome Runtime joue-t-elle dans l’architecture des extensions ?
- ✅ Comment l’algorithme de calcul des couleurs transforme-t-il les données en retour visuel ?

**Considérations de performance** : votre extension démontre maintenant :
- **Messagerie efficace** : communication claire entre les contextes de script
- **Rendu optimisé** : OffscreenCanvas évite de bloquer l’interface utilisateur
- **Mises à jour en temps réel** : changements dynamiques de l’icône en fonction des données en direct
- **Gestion de la mémoire** : nettoyage approprié et gestion des ressources

**Il est temps de tester votre extension :**
- **Compilez** tout avec `npm run build`
- **Rechargez** votre extension dans le navigateur (n’oubliez pas cette étape)
- **Ouvrez** votre extension et observez les changements de couleur de l’icône
- **Vérifiez** comment elle réagit aux données carbone réelles en changeant de région pour d’autres zones de codes postaux, comme `RG41` ou `TF8`

Vous saurez maintenant d’un coup d’œil si c’est le bon moment pour faire une lessive ou s’il vaut mieux attendre une énergie plus propre. Vous venez de créer quelque chose de vraiment utile et d’en apprendre davantage sur les performances des navigateurs.

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez les capacités de suivi des performances de l’extension de navigateur en ajoutant une fonctionnalité qui mesure et affiche les temps de chargement des différents composants de l’extension.

**Prompt :** Créez un système de suivi des performances pour l’extension de navigateur qui mesure et consigne le temps nécessaire pour récupérer les données de CO2 depuis l’API, calculer les couleurs et mettre à jour l’icône. Ajoutez une fonction appelée `performanceTracker` qui utilise l’API Performance pour mesurer ces opérations et afficher les résultats dans la console du navigateur avec des horodatages et des mesures de durée.

Pour en savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), consultez cette page.

## 🚀 Défi

Voici une mission d’enquête intéressante : choisissez quelques sites web open source qui existent depuis des années (comme Wikipédia, GitHub ou Stack Overflow) et examinez leur historique de commits. Pouvez-vous repérer les améliorations de performances qu’ils ont apportées ? Quels problèmes revenaient sans cesse ?

**Votre démarche d’enquête :**
- **Recherchez** dans les messages de commit des mots comme « optimize », « performance » ou « faster »
- **Repérez** les tendances : corrigent-ils sans cesse les mêmes types de problèmes ?
- **Identifiez** les causes courantes du ralentissement des sites web
- **Partagez** vos découvertes : les autres développeurs apprennent grâce à des exemples concrets

## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/28)

## Révision et étude autonome

Pensez à vous abonner à une [infolettre sur les performances](https://perf.email/)

Découvrez certaines des méthodes utilisées par les navigateurs pour évaluer les performances Web en parcourant les onglets de performance de leurs outils de développement. Remarquez-vous des différences importantes ?

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez le Gestionnaire des tâches du navigateur (Maj+Échap dans Chrome) pour voir l’utilisation des ressources par les extensions
- [ ] Utilisez l’onglet Performance des DevTools pour enregistrer et analyser les performances d’une page Web
- [ ] Consultez la page Extensions du navigateur pour voir quelles extensions ont une incidence sur le temps de démarrage
- [ ] Essayez de désactiver temporairement les extensions pour observer les différences de performances

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Répondez au quiz de fin de cours et comprenez les concepts liés aux performances
- [ ] Implémentez un script d’arrière-plan pour votre extension de navigateur
- [ ] Apprenez à utiliser browser.alarms pour exécuter efficacement des tâches en arrière-plan
- [ ] Entraînez-vous à transmettre des messages entre les scripts de contenu et les scripts d’arrière-plan
- [ ] Mesurez et optimisez l’utilisation des ressources de votre extension

### 📅 **Votre parcours d’une semaine pour améliorer les performances**
- [ ] Créez une extension de navigateur performante avec des fonctionnalités en arrière-plan
- [ ] Maîtrisez les service workers et l’architecture moderne des extensions
- [ ] Mettez en œuvre des stratégies efficaces de synchronisation des données et de mise en cache
- [ ] Apprenez des techniques avancées de débogage des performances des extensions
- [ ] Optimisez votre extension pour allier fonctionnalités et efficacité des ressources
- [ ] Créez des tests complets pour les scénarios de performance des extensions

### 🌟 **Maîtrisez l’optimisation en un mois**
- [ ] Créez des extensions de navigateur de niveau entreprise aux performances optimales
- [ ] Découvrez les Web Workers, les Service Workers et les performances Web modernes
- [ ] Contribuez à des projets open source axés sur l’optimisation des performances
- [ ] Maîtrisez les composants internes des navigateurs et les techniques avancées de débogage
- [ ] Créez des outils de suivi des performances et des guides de bonnes pratiques
- [ ] Devenez expert en performances et aidez à optimiser les applications Web

## 🎯 Votre parcours de maîtrise des extensions de navigateur

```mermaid
timeline
    title Complete Extension Development Progression
    
    section Performance Fundamentals (20 minutes)
        Browser Profiling: DevTools mastery
                         : Timeline analysis
                         : Bottleneck identification
                         : Critical rendering path
        
    section Background Tasks (25 minutes)
        Extension Architecture: Message passing
                              : Background scripts
                              : Runtime API usage
                              : Cross-context communication
        
    section Visual Feedback (30 minutes)
        Dynamic UI: Color calculation algorithms
                  : Canvas API integration
                  : Icon generation
                  : Real-time updates
        
    section Performance Optimization (35 minutes)
        Efficient Code: Async operations
                      : Memory management
                      : Resource cleanup
                      : Performance monitoring
        
    section Production Ready (45 minutes)
        Polish & Testing: Cross-browser compatibility
                        : Error handling
                        : User experience
                        : Performance validation
        
    section Advanced Features (1 week)
        Extension Ecosystem: Chrome Web Store
                           : User feedback
                           : Analytics integration
                           : Update management
        
    section Professional Development (2 weeks)
        Enterprise Extensions: Team collaboration
                             : Code reviews
                             : CI/CD pipelines
                             : Security audits
        
    section Expert Mastery (1 month)
        Platform Expertise: Advanced Chrome APIs
                          : Performance optimization
                          : Architecture patterns
                          : Open source contribution
```

### 🛠️ Votre boîte à outils complète pour le développement d’extensions

Après avoir terminé cette trilogie, vous maîtrisez désormais :
- **Architecture des navigateurs** : compréhension approfondie de la façon dont les extensions s’intègrent aux systèmes des navigateurs
- **Profilage des performances** : capacité à repérer et corriger les goulots d’étranglement à l’aide des outils de développement
- **Programmation asynchrone** : modèles JavaScript modernes pour des opérations réactives et non bloquantes
- **Intégration d’API** : récupération de données externes et gestion des erreurs
- **Conception visuelle** : mises à jour dynamiques de l’interface utilisateur et génération de graphiques avec Canvas
- **Transmission de messages** : communication entre scripts dans les architectures d’extensions
- **Expérience utilisateur** : états de chargement, gestion des erreurs et interactions intuitives
- **Compétences de production** : tests, débogage et optimisation en vue d’un déploiement dans le monde réel

**Applications concrètes** : vos compétences en développement d’extensions s’appliquent directement aux domaines suivants :
- **Applications Web progressives** : architecture et modèles de performance similaires
- **Applications de bureau Electron** : applications multiplateformes utilisant des technologies Web
- **Applications hybrides mobiles** : développement Cordova/PhoneGap utilisant des API Web
- **Applications Web d’entreprise** : tableaux de bord complexes et outils de productivité
- **Extensions des Chrome DevTools** : outils avancés de développement et de débogage
- **Intégration d’API Web** : toute application qui communique avec des services externes

**Impact professionnel** : vous pouvez désormais :
- **Créer** des extensions de navigateur prêtes pour la production, de la conception au déploiement
- **Optimiser** les performances des applications Web à l’aide d’outils de profilage conformes aux normes du secteur
- **Concevoir l’architecture** de systèmes évolutifs en séparant correctement les responsabilités
- **Déboguer** des opérations asynchrones complexes et des communications entre contextes
- **Contribuer** à des projets d’extensions open source et aux normes des navigateurs

**Possibilités d’évolution** :
- **Développeur du Chrome Web Store** : publiez des extensions pour des millions d’utilisateurs
- **Ingénieur en performances Web** : spécialisez-vous dans l’optimisation et l’expérience utilisateur
- **Développeur de plateformes de navigation** : contribuez au développement des moteurs de navigateur
- **Créateur de frameworks d’extensions** : créez des outils pour aider d’autres développeurs
- **Relations avec les développeurs** : partagez vos connaissances en enseignant et en créant du contenu

🌟 **Réussite débloquée** : vous avez créé une extension de navigateur complète et fonctionnelle, qui témoigne de pratiques de développement professionnelles et respecte les normes Web modernes !

## Devoir

[Analyser les performances d’un site](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->