# Créer un jeu à l'aide d'événements

Vous êtes-vous déjà demandé comment les sites Web savent que vous cliquez sur un bouton ou que vous saisissez du texte dans une zone de texte ? C'est la magie de la programmation événementielle ! Quoi de mieux pour apprendre cette compétence essentielle que de créer quelque chose d'utile : un jeu de vitesse de frappe qui réagit à chaque touche que vous appuyez.

Vous allez voir de vos propres yeux comment les navigateurs Web « communiquent » avec votre code JavaScript. Chaque fois que vous cliquez, saisissez du texte ou déplacez votre souris, le navigateur envoie de petits messages (que nous appelons des événements) à votre code, et c'est à vous de décider comment y répondre !

À la fin de cette leçon, vous aurez créé un véritable jeu de frappe qui mesure votre vitesse et votre précision. Plus important encore, vous comprendrez les concepts fondamentaux qui donnent vie à chaque site Web interactif que vous avez utilisé. C'est parti !

## Quiz pré-cours

[Quiz pré-cours](https://ff-quizzes.netlify.app/web/quiz/21)

## Programmation événementielle

Pensez à votre application ou site Web préféré : qu'est-ce qui le rend vivant et réactif ? Tout dépend de la façon dont il réagit à vos actions ! Chaque toucher, clic, glissement ou frappe crée ce que nous appelons un « événement », et c'est là que la véritable magie du développement Web opère.

Voici ce qui rend la programmation Web si intéressante : nous ne savons jamais quand quelqu'un cliquera sur ce bouton ou commencera à saisir du texte dans une zone de texte. Il peut cliquer immédiatement, attendre cinq minutes, ou ne jamais cliquer ! Cette imprévisibilité signifie que nous devons réfléchir différemment à la manière d'écrire notre code.

Au lieu d'écrire du code qui s'exécute de haut en bas comme une recette, nous écrivons du code qui attend patiemment qu'il se passe quelque chose. C'est un peu comme les opérateurs télégraphiques des années 1800, qui restaient près de leurs appareils, prêts à répondre dès qu'un message arrivait par le fil.

Alors, qu'est-ce qu'un « événement » exactement ? Tout simplement, c'est quelque chose qui se produit ! Quand vous cliquez sur un bouton, c'est un événement. Quand vous tapez une lettre, c'est un événement. Quand vous déplacez votre souris, c'est encore un autre événement.

La programmation événementielle nous permet de configurer notre code pour qu'il écoute et réponde. Nous créons des fonctions spéciales appelées **écouteurs d'événements** qui attendent patiemment que des événements précis se produisent, puis se mettent en action lorsqu'ils surviennent.

Voyez les écouteurs d'événements comme une sonnette pour votre code. Vous installez la sonnette (`addEventListener()`), lui indiquez quel son écouter (comme un « click » ou un « keypress »), puis précisez ce qui doit se passer lorsque quelqu'un sonne (votre fonction personnalisée).

**Voici comment fonctionnent les écouteurs d'événements :**
- **Écoutent** des actions précises de l'utilisateur, comme les clics, les frappes ou les mouvements de la souris
- **Exécutent** votre code personnalisé lorsque l'événement spécifié se produit
- **Réagissent** immédiatement aux interactions de l'utilisateur, créant une expérience fluide
- **Gèrent** plusieurs événements sur le même élément à l'aide de différents écouteurs

> **REMARQUE :** Il convient de souligner qu'il existe de nombreuses façons de créer des écouteurs d'événements. Vous pouvez utiliser des fonctions anonymes ou en créer des nommées. Vous pouvez utiliser différents raccourcis, comme définir la propriété `click` ou utiliser `addEventListener()`. Dans notre exercice, nous allons nous concentrer sur `addEventListener()` et les fonctions anonymes, car il s'agit probablement de la technique la plus couramment utilisée par les développeurs Web. C'est aussi la plus flexible, car `addEventListener()` fonctionne pour tous les événements, et le nom de l'événement peut être fourni en tant que paramètre.

### Événements courants

Bien que les navigateurs Web proposent des dizaines d'événements différents à écouter, la plupart des applications interactives reposent sur seulement quelques événements essentiels. Comprendre ces événements fondamentaux vous donnera les bases nécessaires pour créer des interactions utilisateur sophistiquées.

Il existe [des dizaines d'événements](https://developer.mozilla.org/docs/Web/Events) que vous pouvez écouter lorsque vous créez une application. En gros, toute action effectuée par un utilisateur sur une page déclenche un événement, ce qui vous donne beaucoup de possibilités pour lui offrir l'expérience souhaitée. Heureusement, vous n'aurez généralement besoin que de quelques événements. En voici quelques-uns parmi les plus courants (y compris les deux que nous utiliserons pour créer notre jeu) :

| Événement | Description | Cas d'utilisation courants |
|-------|-------------|------------------|
| `click` | L'utilisateur a cliqué sur un élément | Boutons, liens, éléments interactifs |
| `contextmenu` | L'utilisateur a cliqué avec le bouton droit de la souris | Menus contextuels personnalisés |
| `select` | L'utilisateur a sélectionné du texte | Édition de texte, opérations de copie |
| `input` | L'utilisateur a saisi du texte | Validation de formulaire, recherche en temps réel |

**Comprendre ces types d'événements :**
- **Se déclenchent** lorsque les utilisateurs interagissent avec des éléments précis de votre page
- **Fournissent** des informations détaillées sur l'action de l'utilisateur par l'intermédiaire d'objets événement
- **Permettent** de créer des applications Web réactives et interactives
- **Fonctionnent** de manière cohérente dans différents navigateurs et appareils

## Créer le jeu

Maintenant que vous comprenez le fonctionnement des événements, mettons ces connaissances en pratique en créant quelque chose d'utile. Nous allons créer un jeu de vitesse de frappe qui illustre la gestion des événements tout en vous aidant à développer une compétence importante pour les développeurs.

Nous allons créer un jeu pour explorer le fonctionnement des événements en JavaScript. Notre jeu testera les capacités de frappe du joueur, l'une des compétences les plus sous-estimées que tous les développeurs devraient posséder. Fait amusant : la disposition de clavier QWERTY que nous utilisons aujourd'hui a été conçue dans les années 1870 pour les machines à écrire, et une bonne vitesse de frappe est toujours aussi précieuse pour les programmeurs ! Le déroulement général du jeu ressemblera à ceci :

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**Voici comment notre jeu fonctionnera :**
- **Démarre** lorsque le joueur clique sur le bouton de démarrage et affiche une citation aléatoire
- **Suit** la progression du joueur mot par mot, en temps réel
- **Met en évidence** le mot en cours pour guider l'attention du joueur
- **Fournit** un retour visuel immédiat en cas d'erreur de frappe
- **Calcule** et affiche le temps total une fois la citation terminée

Construisons notre jeu et découvrons les événements !

### Structure des fichiers

Avant de commencer à coder, organisons-nous ! Une structure de fichiers bien organisée dès le départ vous évitera des problèmes plus tard et donnera à votre projet une apparence plus professionnelle. 😊

Nous allons faire simple et n'utiliser que trois fichiers : `index.html` pour la structure de notre page, `index.js` pour toute la logique du jeu et `index.css` pour lui donner une belle apparence. C'est le trio classique qui fait fonctionner la majeure partie du Web !

**Créez un nouveau dossier pour votre travail en ouvrant une fenêtre de console ou de terminal et en exécutant la commande suivante :**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**Voici ce que font ces commandes :**
- **Crée** un nouveau répertoire appelé `typing-game` pour les fichiers de votre projet
- **Accède** automatiquement au répertoire nouvellement créé
- **Configure** un espace de travail propre pour le développement de votre jeu

**Ouvrez Visual Studio Code :**

```bash
code .
```

**Cette commande :**
- **Lance** Visual Studio Code dans le répertoire actuel
- **Ouvre** le dossier de votre projet dans l'éditeur
- **Donne accès** à tous les outils de développement dont vous aurez besoin

**Ajoutez trois fichiers au dossier dans Visual Studio Code en leur donnant les noms suivants :**
- `index.html` - Contient la structure et le contenu de votre jeu
- `index.js` - Gère toute la logique du jeu et les écouteurs d'événements
- `index.css` - Définit l'apparence visuelle et le style

## Créer l'interface utilisateur

Construisons maintenant la scène où se déroulera toute l'action de notre jeu ! Imaginez que vous concevez le panneau de commande d'un vaisseau spatial : nous devons nous assurer que tout ce dont les joueurs ont besoin se trouve exactement là où ils s'attendent à le trouver.

Voyons ce dont notre jeu a réellement besoin. Si vous jouiez à un jeu de frappe, que voudriez-vous voir à l'écran ? Voici ce qu'il nous faudra :

| Élément d'interface | Fonction | Élément HTML |
|------------|---------|-------------|
| Affichage de la citation | Affiche le texte à saisir | `<p>` avec `id="quote"` |
| Zone de message | Affiche l'état et les messages de réussite | `<p>` avec `id="message"` |
| Saisie de texte | Zone où les joueurs saisissent la citation | `<input>` avec `id="typed-value"` |
| Bouton de démarrage | Lance le jeu | `<button>` avec `id="start"` |

**Comprendre la structure de l'interface :**
- **Organise** le contenu de manière logique, de haut en bas
- **Attribue** des identifiants uniques aux éléments pour les cibler avec JavaScript
- **Offre** une hiérarchie visuelle claire pour améliorer l'expérience utilisateur
- **Inclut** des éléments HTML sémantiques pour l'accessibilité

Chacun de ces éléments aura besoin d'un identifiant pour que nous puissions les manipuler en JavaScript. Nous ajouterons également des références aux fichiers CSS et JavaScript que nous allons créer.

Créez un nouveau fichier nommé `index.html`. Ajoutez le code HTML suivant :

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**Voici ce que permet cette structure HTML :**
- **Lie** la feuille de style CSS dans le `<head>` pour appliquer le style
- **Crée** un titre clair et des instructions pour les utilisateurs
- **Établit** des paragraphes de remplacement avec des identifiants spécifiques pour le contenu dynamique
- **Inclut** un champ de saisie avec des attributs d'accessibilité
- **Fournit** un bouton de démarrage pour lancer le jeu
- **Charge** le fichier JavaScript à la fin pour optimiser les performances

### Lancer l'application

Tester fréquemment votre application pendant son développement vous aide à détecter les problèmes rapidement et à suivre votre progression en temps réel. Live Server est un outil précieux qui actualise automatiquement votre navigateur chaque fois que vous enregistrez des modifications, ce qui rend le développement beaucoup plus efficace.

Il est toujours préférable de développer de manière itérative afin de voir à quoi ressemble le résultat. Lançons notre application. Il existe une formidable extension pour Visual Studio Code appelée [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) qui hébergera votre application en local et actualisera le navigateur chaque fois que vous enregistrez vos modifications.

**Installez [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) en suivant le lien et en cliquant sur Install :**

**Voici ce qui se passe pendant l'installation :**
- **Vous invite** à ouvrir Visual Studio Code dans votre navigateur
- **Vous guide** tout au long du processus d'installation de l'extension
- **Peut nécessiter** le redémarrage de Visual Studio Code pour terminer la configuration

**Une fois l'installation terminée, dans Visual Studio Code, cliquez sur Ctrl-Shift-P (ou Cmd-Shift-P) pour ouvrir la palette de commandes :**

**Comprendre la palette de commandes :**
- **Donne accès** rapidement à toutes les commandes de VS Code
- **Recherche** les commandes au fur et à mesure que vous tapez
- **Propose** des raccourcis clavier pour accélérer le développement

**Saisissez « Live Server: Open with Live Server » :**

**Fonctionnement de Live Server :**
- **Démarre** un serveur de développement local pour votre projet
- **Actualise automatiquement** le navigateur lorsque vous enregistrez des fichiers
- **Diffuse** vos fichiers depuis une URL locale (généralement `localhost:5500`)

**Ouvrez un navigateur et accédez à l'URL indiquée par Live Server (généralement `http://localhost:5500`) :**

Vous devriez maintenant voir la page que vous avez créée ! Ajoutons quelques fonctionnalités.

## Ajouter le CSS

Rendons maintenant notre page attrayante ! Le retour visuel est essentiel aux interfaces utilisateur depuis les débuts de l'informatique. Dans les années 1980, des chercheurs ont découvert qu'un retour visuel immédiat améliore considérablement les performances des utilisateurs et réduit les erreurs. C'est exactement ce que nous allons créer.

Notre jeu doit indiquer clairement ce qui se passe. Les joueurs doivent savoir immédiatement quel mot ils sont censés saisir et, s'ils font une erreur, la voir tout de suite. Créons un style simple, mais efficace :

Créez un nouveau fichier nommé `index.css` et ajoutez le code suivant.

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**Comprendre ces classes CSS :**
- **Met en évidence** le mot en cours avec un arrière-plan jaune pour guider clairement l'utilisateur
- **Signale** les erreurs de frappe avec une couleur d'arrière-plan corail clair
- **Fournit** un retour immédiat sans perturber le rythme de saisie de l'utilisateur
- **Utilise** des couleurs contrastées pour l'accessibilité et une communication visuelle claire

✅ En matière de CSS, vous pouvez mettre en page votre document comme vous le souhaitez. Prenez un peu de temps pour rendre la page plus attrayante :

- Choisissez une autre police
- Colorez les en-têtes
- Redimensionnez les éléments

## JavaScript

C'est ici que les choses deviennent intéressantes ! 🎉 Nous avons notre structure HTML et notre style CSS, mais pour l'instant, notre jeu ressemble à une belle voiture sans moteur. JavaScript va jouer le rôle du moteur : c'est lui qui fera réellement fonctionner le tout et réagir aux actions des joueurs.

C'est ici que vous verrez votre création prendre vie. Nous allons procéder étape par étape pour que rien ne vous semble insurmontable :

| Étape | Fonction | Ce que vous apprendrez |
|------|---------|------------------|
| [Créer les constantes](#add-the-constants) | Configurer les citations et les références au DOM | Gestion des variables et sélection du DOM |
| [Écouteur d'événement pour démarrer le jeu](#add-start-logic) | Gérer l'initialisation du jeu | Gestion des événements et mises à jour de l'interface |
| [Écouteur d'événement pour la saisie](#add-typing-logic) | Traiter la saisie de l'utilisateur en temps réel | Validation de la saisie et retour dynamique |

**Cette approche structurée vous aide à :**
- **Organiser** votre code en sections logiques et faciles à gérer
- **Développer** progressivement les fonctionnalités pour faciliter le débogage
- **Comprendre** comment les différentes parties de votre application fonctionnent ensemble
- **Créer** des modèles réutilisables pour vos futurs projets

Mais d'abord, créez un nouveau fichier nommé `index.js`.

### Ajouter les constantes

Avant de passer à l'action, rassemblons toutes nos ressources ! Tout comme le centre de contrôle d'une mission de la NASA met en place tous ses systèmes de surveillance avant le lancement, il est beaucoup plus facile de tout préparer à l'avance. Cela nous évite de chercher des éléments plus tard et permet de prévenir les fautes de frappe.

Voici ce que nous devons d'abord configurer :

| Type de données | Fonction | Exemple |
|-----------|---------|--------|
| Tableau de citations | Stocker toutes les citations possibles du jeu | `['Quote 1', 'Quote 2', ...]` |
| Tableau de mots | Diviser la citation actuelle en mots individuels | `['When', 'you', 'have', ...]` |
| Index du mot | Suivre le mot que le joueur est en train de saisir | `0, 1, 2, 3...` |
| Heure de début | Calculer le temps écoulé pour le calcul du score | `Date.now()` |

**Nous aurons également besoin de références à nos éléments d'interface utilisateur :**
| Élément | ID | Rôle |
|---------|----|---------|
| Champ de saisie | `typed-value` | Là où les joueurs saisissent du texte |
| Affichage de la citation | `quote` | Affiche la citation à saisir |
| Zone de message | `message` | Affiche les mises à jour d'état |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**Voici ce que fait ce code de configuration :**
- **Stocke** un tableau de citations de Sherlock Holmes avec `const` puisque les citations ne changeront pas
- **Initialise** les variables de suivi avec `let` puisque ces valeurs seront mises à jour pendant le jeu
- **Récupère** des références aux éléments du DOM avec `document.getElementById()` pour y accéder efficacement
- **Met en place** les bases de toutes les fonctionnalités du jeu avec des noms de variables clairs et descriptifs
- **Organise** logiquement les données et les éléments associés pour faciliter la maintenance du code

✅ N'hésitez pas à ajouter d'autres citations à votre jeu

> 💡 **Conseil de pro** : Nous pouvons récupérer les éléments quand nous le souhaitons dans le code en utilisant `document.getElementById()`. Comme nous allons faire référence régulièrement à ces éléments, nous éviterons les fautes de frappe dans les littéraux de chaîne en utilisant des constantes. Des frameworks tels que [Vue.js](https://vuejs.org/) ou [React](https://reactjs.org/) peuvent vous aider à mieux centraliser votre code.
>
**Voici pourquoi cette approche fonctionne si bien :**
- **Prévient** les erreurs d'orthographe lors de références répétées aux éléments
- **Améliore** la lisibilité du code grâce à des noms de constantes descriptifs
- **Permet** une meilleure prise en charge par l'IDE grâce à la saisie semi-automatique et à la vérification des erreurs
- **Facilite** la refactorisation si les ID des éléments changent plus tard

Prenez une minute pour regarder une vidéo sur l'utilisation de `const`, `let` et `var`

[![Types de variables](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Types de variables")

> 🎥 Cliquez sur l'image ci-dessus pour regarder une vidéo sur les variables.

### Ajouter la logique de démarrage

C'est là que tout se met en place ! 🚀 Vous allez écrire votre premier véritable écouteur d'événement, et il est très satisfaisant de voir votre code réagir à un clic de bouton.

Pensez-y : quelque part, un joueur va cliquer sur le bouton « Démarrer », et votre code doit être prêt. Nous ne savons pas quand il cliquera : cela peut être immédiatement ou après être allé se chercher un café ; mais dès qu'il le fera, votre jeu prendra vie.

Lorsque l'utilisateur clique sur `start`, nous devons sélectionner une citation, configurer l'interface utilisateur et mettre en place le suivi du mot actuel et du temps. Voici le code JavaScript à ajouter ; nous en parlerons juste après le bloc de script.

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**Décortiquons le code en sections logiques :**

**📊 Configuration du suivi des mots :**
- **Sélectionne** une citation au hasard à l'aide de `Math.floor()` et `Math.random()` pour varier
- **Convertit** la citation en tableau de mots individuels à l'aide de `split(' ')`
- **Réinitialise** `wordIndex` à 0, puisque les joueurs commencent par le premier mot
- **Prépare** l'état du jeu pour une nouvelle manche

**🎨 Configuration et affichage de l'interface :**
- **Crée** un tableau d'éléments `<span>` en enveloppant chaque mot pour pouvoir le styliser individuellement
- **Assemble** les éléments span en une seule chaîne pour mettre à jour le DOM efficacement
- **Met en évidence** le premier mot en ajoutant la classe CSS `highlight`
- **Efface** les messages de jeu précédents pour repartir sur une base propre

**⌨️ Préparation du champ de texte :**
- **Efface** tout texte déjà présent dans le champ de saisie
- **Place le focus** sur le champ de texte pour que les joueurs puissent commencer à taper immédiatement
- **Prépare** la zone de saisie pour la nouvelle partie

**⏱️ Initialisation du minuteur :**
- **Récupère** l'horodatage actuel à l'aide de `new Date().getTime()`
- **Permet** de calculer avec précision la vitesse de frappe et le temps d'achèvement
- **Démarre** le suivi des performances pour la partie

### Ajouter la logique de saisie

C'est ici que nous nous attaquons au cœur de notre jeu ! Ne vous inquiétez pas si cela semble beaucoup au premier abord : nous allons examiner chaque élément et, à la fin, vous verrez à quel point tout cela est logique.

Ce que nous construisons ici est assez sophistiqué : chaque fois qu'une personne saisit une lettre, notre code va vérifier ce qu'elle a saisi, lui donner un retour et décider de la suite. C'est similaire à la façon dont les premiers traitements de texte comme WordStar, dans les années 1970, fournissaient un retour en temps réel aux dactylographes.

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**Comprendre le fonctionnement de la logique de saisie :**

Cette fonction suit une approche en cascade, en vérifiant les conditions des plus spécifiques aux plus générales. Examinons chaque scénario :

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 Citation terminée (scénario 1) :**
- **Vérifie** si la valeur saisie correspond au mot actuel ET si nous sommes sur le dernier mot
- **Calcule** le temps écoulé en soustrayant l'heure de début de l'heure actuelle
- **Convertit** les millisecondes en secondes en divisant par 1 000
- **Affiche** un message de félicitations avec le temps d'achèvement

**✅ Mot terminé (scénario 2) :**
- **Détecte** la fin d'un mot lorsque la saisie se termine par un espace
- **Vérifie** que la saisie sans espaces superflus correspond exactement au mot actuel
- **Efface** le champ de saisie pour le mot suivant
- **Passe** au mot suivant en incrémentant `wordIndex`
- **Met à jour** la mise en évidence visuelle en supprimant toutes les classes et en mettant en évidence le nouveau mot

**📝 Saisie en cours (scénario 3) :**
- **Vérifie** que le mot actuel commence par ce qui a été saisi jusqu'à présent
- **Supprime** tout style d'erreur pour indiquer que la saisie est correcte
- **Permet** de continuer à taper sans interruption

**❌ État d'erreur (scénario 4) :**
- **Se déclenche** lorsque le texte saisi ne correspond pas au début du mot attendu
- **Applique** la classe CSS d'erreur pour fournir un retour visuel immédiat
- **Aide** les joueurs à repérer et corriger rapidement leurs erreurs

## Tester votre application

Regardez ce que vous avez accompli ! 🎉 Vous venez de créer de toutes pièces un jeu de dactylographie fonctionnel en utilisant la programmation événementielle. Prenez un instant pour apprécier cela : ce n'est pas une mince affaire !

Place maintenant aux tests ! Fonctionnera-t-il comme prévu ? Avons-nous oublié quelque chose ? Voici ce qu'il faut savoir : si quelque chose ne fonctionne pas parfaitement du premier coup, c'est tout à fait normal. Même les développeurs expérimentés trouvent régulièrement des bogues dans leur code. Cela fait partie du processus de développement !

Cliquez sur `start` et commencez à taper ! Le résultat devrait ressembler un peu à l'animation que nous avons vue précédemment.

![Animation du jeu en action](../../../../4-typing-game/images/demo.gif)

**Éléments à tester dans votre application :**
- **Vérifie** qu'un clic sur Démarrer affiche une citation au hasard
- **Confirme** que la saisie met correctement en évidence le mot actuel
- **Vérifie** que le style d'erreur apparaît en cas de saisie incorrecte
- **S'assure** que la fin d'un mot déplace correctement la mise en évidence
- **Teste** que la fin de la citation affiche le message d'achèvement avec le temps écoulé

**Conseils de débogage courants :**
- **Vérifiez** la console du navigateur (F12) pour repérer les erreurs JavaScript
- **Vérifiez** que tous les noms de fichiers correspondent exactement (en respectant la casse)
- **Assurez-vous** que Live Server est en cours d'exécution et actualise correctement la page
- **Testez** différentes citations pour vérifier que la sélection aléatoire fonctionne

---

## Défi de l'agent GitHub Copilot 🎮

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Améliorez le jeu de dactylographie en implémentant un système de difficulté qui adapte le jeu aux performances du joueur. Ce défi vous aidera à vous exercer à la gestion avancée des événements, à l'analyse des données et aux mises à jour dynamiques de l'interface utilisateur.

**Consigne :** Créez un système d'ajustement de la difficulté pour le jeu de dactylographie qui :
1. Suit la vitesse de frappe du joueur (mots par minute) et son pourcentage de précision
2. S'adapte automatiquement à trois niveaux de difficulté : Facile (citations simples), Moyen (citations actuelles), Difficile (citations complexes avec ponctuation)
3. Affiche le niveau de difficulté actuel et les statistiques du joueur dans l'interface utilisateur
4. Implémente un compteur de séries qui augmente la difficulté après 3 bonnes performances consécutives
5. Ajoute des retours visuels (couleurs, animations) pour indiquer les changements de difficulté

Ajoutez les éléments HTML, les styles CSS et les fonctions JavaScript nécessaires à l'implémentation de cette fonctionnalité. Prévoyez une gestion appropriée des erreurs et veillez à ce que le jeu reste accessible grâce à des libellés ARIA adaptés.

Pour en savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## 🚀 Défi

Prêt à faire passer votre jeu de dactylographie au niveau supérieur ? Essayez d'implémenter ces fonctionnalités avancées pour approfondir votre compréhension de la gestion des événements et de la manipulation du DOM :

**Ajouter des fonctionnalités :**

| Fonctionnalité | Description | Compétences que vous exercerez |
|---------|-------------|------------------------|
| **Contrôle de la saisie** | Désactiver l'écouteur d'événement `input` à la fin, puis le réactiver lorsque le bouton est cliqué | Gestion des événements et contrôle de l'état |
| **Gestion de l'état de l'interface** | Désactiver le champ de texte lorsque le joueur termine la citation | Manipulation des propriétés du DOM |
| **Boîte de dialogue modale** | Afficher une boîte de dialogue modale contenant le message de réussite | Modèles d'interface avancés et accessibilité |
| **Système de meilleurs scores** | Stocker les meilleurs scores à l'aide de `localStorage` | API de stockage du navigateur et persistance des données |

**Conseils d'implémentation :**
- **Recherchez** `localStorage.setItem()` et `localStorage.getItem()` pour le stockage persistant
- **Entraînez-vous** à ajouter et à supprimer des écouteurs d'événements de manière dynamique
- **Explorez** les éléments de dialogue HTML ou les modèles de fenêtres modales CSS
- **Tenez compte** de l'accessibilité lorsque vous désactivez et réactivez les contrôles de formulaire

## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 Votre parcours vers la maîtrise du jeu de dactylographie

### ⚡ **Ce que vous pouvez faire au cours des 5 prochaines minutes**
- [ ] Testez votre jeu de dactylographie avec différentes citations pour vérifier qu'il fonctionne bien
- [ ] Essayez différents styles CSS : modifiez les couleurs de mise en évidence et d'erreur
- [ ] Ouvrez les outils de développement de votre navigateur (F12) et observez la console pendant que vous jouez
- [ ] Lancez-vous le défi de terminer une citation aussi vite que possible

### ⏰ **Ce que vous pouvez accomplir en une heure**
- [ ] Ajoutez d'autres citations au tableau (peut-être tirées de vos livres ou films préférés)
- [ ] Implémentez le système de meilleurs scores avec localStorage présenté dans la section des défis
- [ ] Créez un calculateur de mots par minute qui s'affiche après chaque partie
- [ ] Ajoutez des effets sonores pour les saisies correctes, les erreurs et la fin de la partie

### 📅 **Votre aventure d'une semaine**
- [ ] Créez une version multijoueur où vos amis peuvent s'affronter côte à côte
- [ ] Créez différents niveaux de difficulté avec des citations plus ou moins complexes
- [ ] Ajoutez une barre de progression indiquant la partie de la citation qui a été saisie
- [ ] Implémentez des comptes utilisateur avec suivi des statistiques personnelles
- [ ] Concevez des thèmes personnalisés et laissez les utilisateurs choisir leur style préféré

### 🗓️ **Votre transformation en un mois**
- [ ] Créez un cours de dactylographie avec des leçons qui enseignent progressivement le bon placement des doigts
- [ ] Créez des analyses montrant quelles lettres ou quels mots provoquent le plus d'erreurs
- [ ] Ajoutez la prise en charge de différentes langues et dispositions de clavier
- [ ] Intégrez des API éducatives pour récupérer des citations de bases de données littéraires
- [ ] Publiez votre jeu de dactylographie amélioré pour que d'autres puissent l'utiliser et en profiter

### 🎯 **Bilan final**

**Avant de poursuivre, prenez un instant pour célébrer votre réussite :**
- Quel a été le moment le plus satisfaisant pendant la création de ce jeu ?
- Que pensez-vous de la programmation événementielle maintenant, comparé au début ?
- Quelle fonctionnalité avez-vous hâte d'ajouter pour rendre ce jeu unique ?
- Comment pourriez-vous appliquer les concepts de gestion des événements à d'autres projets ?

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 **N'oubliez pas** : Vous venez de maîtriser l'un des concepts fondamentaux qui alimentent tous les sites Web et toutes les applications interactives. La programmation événementielle donne au Web son caractère vivant et réactif. Chaque fois que vous voyez un menu déroulant, un formulaire qui se valide pendant la saisie ou un jeu qui réagit à vos clics, vous comprenez maintenant la magie qui se cache derrière. Vous n'apprenez pas seulement à coder : vous apprenez à créer des expériences intuitives et captivantes ! 🎉

---

## Révision et étude autonome

Renseignez-vous sur [tous les événements disponibles](https://developer.mozilla.org/docs/Web/Events) pour les développeurs dans le navigateur Web, et réfléchissez aux situations dans lesquelles vous utiliseriez chacun d'eux.

## Devoir

[Créer un nouveau jeu de clavier](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->