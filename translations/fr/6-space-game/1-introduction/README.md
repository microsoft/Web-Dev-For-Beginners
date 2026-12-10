# Créer un jeu spatial, partie 1 : Introduction

```mermaid
journey
    title Your Game Development Journey
    section Foundation
      Learn game architecture: 3: Student
      Understand inheritance: 4: Student
      Explore composition: 4: Student
    section Communication
      Build pub/sub system: 4: Student
      Design event flow: 5: Student
      Connect components: 5: Student
    section Application
      Create game objects: 5: Student
      Implement patterns: 5: Student
      Plan game structure: 5: Student
```

![Animation d'un jeu spatial montrant une partie](../../../../6-space-game/images/pewpew.gif)

Tout comme le centre de contrôle de la NASA coordonne plusieurs systèmes pendant un lancement spatial, nous allons créer un jeu spatial qui montre comment différentes parties d'un programme peuvent fonctionner ensemble harmonieusement. En créant quelque chose auquel vous pourrez réellement jouer, vous apprendrez des concepts de programmation essentiels qui s'appliquent à tout projet logiciel.

Nous allons explorer deux approches fondamentales pour organiser le code : l'héritage et la composition. Il ne s'agit pas seulement de concepts théoriques : ce sont les mêmes modèles qui sont à la base de tout, des jeux vidéo aux systèmes bancaires. Nous allons également implémenter un système de communication appelé pub/sub, qui fonctionne comme les réseaux de communication utilisés dans les engins spatiaux et permet à différents composants de partager des informations sans créer de dépendances.

À la fin de cette série, vous comprendrez comment créer des applications évolutives qui peuvent évoluer, que vous développiez des jeux, des applications web ou tout autre système logiciel.

```mermaid
mindmap
  root((Game Architecture))
    Object Organization
      Inheritance
      Composition
      Class Hierarchies
      Behavior Mixing
    Communication Patterns
      Pub/Sub System
      Event Emitters
      Message Passing
      Loose Coupling
    Game Objects
      Properties (x, y)
      Behaviors (move, collide)
      Lifecycle Management
      State Management
    Design Patterns
      Factory Functions
      Observer Pattern
      Component System
      Event-Driven Architecture
    Scalability
      Modular Design
      Maintainable Code
      Testing Strategies
      Performance Optimization
```

## Quiz préalable au cours

[Quiz préalable au cours](https://ff-quizzes.netlify.app/web/quiz/29)

## Héritage et composition dans le développement de jeux

À mesure que les projets gagnent en complexité, l'organisation du code devient essentielle. Ce qui commence comme un simple script peut devenir difficile à maintenir sans une structure adéquate, un peu comme les missions Apollo, qui exigeaient une coordination minutieuse entre des milliers de composants.

Nous allons explorer deux approches fondamentales pour organiser le code : l'héritage et la composition. Chacune présente des avantages distincts, et comprendre les deux vous aidera à choisir la bonne approche selon la situation. Nous illustrerons ces concepts avec notre jeu spatial, où les héros, les ennemis, les bonus et d'autres objets doivent interagir efficacement.

✅ L'un des livres de programmation les plus célèbres jamais écrits traite des [patrons de conception](https://en.wikipedia.org/wiki/Design_Patterns).

Dans n'importe quel jeu, il y a des `game objects` : les éléments interactifs qui peuplent votre univers de jeu. Les héros, les ennemis, les bonus et les effets visuels sont tous des objets de jeu. Chacun se trouve à des coordonnées précises à l'écran, à l'aide des valeurs `x` et `y`, comme lorsqu'on place des points sur un plan cartésien.

Malgré leurs différences visuelles, ces objets partagent souvent des comportements fondamentaux :

- **Ils existent quelque part** – Chaque objet a des coordonnées x et y pour que le jeu sache où l'afficher
- **Beaucoup peuvent se déplacer** – Les héros courent, les ennemis poursuivent, les balles traversent l'écran
- **Ils ont une durée de vie** – Certains restent pour toujours, d'autres (comme les explosions) apparaissent brièvement puis disparaissent
- **Ils réagissent aux événements** – Quand des objets entrent en collision, les bonus sont ramassés et les barres de santé sont mises à jour

✅ Pensez à un jeu comme Pac-Man. Pouvez-vous repérer dans ce jeu les quatre types d'objets énumérés ci-dessus ?

```mermaid
classDiagram
    class GameObject {
        +x: number
        +y: number
        +type: string
        +exists_somewhere()
    }
    
    class MovableObject {
        +moveTo(x, y)
        +can_move_around()
    }
    
    class TemporaryObject {
        +lifespan: number
        +has_lifespan()
    }
    
    class InteractiveObject {
        +onCollision()
        +reacts_to_stuff()
    }
    
    GameObject <|-- MovableObject
    GameObject <|-- TemporaryObject
    GameObject <|-- InteractiveObject
    
    MovableObject <|-- Hero
    MovableObject <|-- Enemy
    MovableObject <|-- Bullet
    
    TemporaryObject <|-- PowerUp
    TemporaryObject <|-- Explosion
    
    InteractiveObject <|-- Collectible
    InteractiveObject <|-- Obstacle
```

### Exprimer le comportement avec du code

Maintenant que vous comprenez les comportements communs aux objets de jeu, voyons comment les implémenter en JavaScript. Vous pouvez exprimer le comportement d'un objet au moyen de méthodes associées à des classes ou à des objets individuels, et vous avez plusieurs approches possibles.

**L'approche fondée sur les classes**

Les classes et l'héritage offrent une approche structurée pour organiser les objets de jeu. Comme le système de classification taxonomique élaboré par Carl Linnaeus, vous commencez par une classe de base contenant des propriétés communes, puis créez des classes spécialisées qui héritent de ces éléments fondamentaux tout en ajoutant des capacités spécifiques.

✅ L'héritage est un concept important à comprendre. Pour en savoir plus, consultez [l'article de MDN sur l'héritage](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain).

Voici comment implémenter des objets de jeu à l'aide de classes et de l'héritage :

```javascript
// Step 1: Create the base GameObject class
class GameObject {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
  }
}
```

**Décomposons cela étape par étape :**
- Nous créons un modèle de base que chaque objet de jeu peut utiliser
- Le constructeur enregistre la position de l'objet (`x`, `y`) et son type
- Cela constitue la base sur laquelle s'appuieront tous vos objets de jeu

```javascript
// Step 2: Add movement capability through inheritance
class Movable extends GameObject {
  constructor(x, y, type) {
    super(x, y, type); // Call parent constructor
  }

  // Add the ability to move to a new position
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
}
```

**Dans ce qui précède, nous avons :**
- **Étendu** la classe GameObject pour ajouter une fonctionnalité de déplacement
- **Appelé** le constructeur parent avec `super()` pour initialiser les propriétés héritées
- **Ajouté** une méthode `moveTo()` qui met à jour la position de l'objet

```javascript
// Step 3: Create specific game object types
class Hero extends Movable {
  constructor(x, y) {
    super(x, y, 'Hero'); // Set type automatically
  }
}

class Tree extends GameObject {
  constructor(x, y) {
    super(x, y, 'Tree'); // Trees don't need movement
  }
}

// Step 4: Use your game objects
const hero = new Hero(0, 0);
hero.moveTo(5, 5); // Hero can move!

const tree = new Tree(10, 15);
// tree.moveTo() would cause an error - trees can't move
```

**Comprendre ces concepts :**
- **Crée** des types d'objets spécialisés qui héritent des comportements appropriés
- **Montre** comment l'héritage permet d'inclure certaines fonctionnalités de manière sélective
- **Montre** que les héros peuvent se déplacer tandis que les arbres restent immobiles
- **Illustre** comment la hiérarchie des classes empêche les actions inappropriées

✅ Prenez quelques minutes pour imaginer à nouveau un héros de Pac-Man (Inky, Pinky ou Blinky, par exemple) et réfléchir à la façon dont il serait écrit en JavaScript.

**L'approche par composition**

La composition suit une philosophie de conception modulaire, similaire à la manière dont les ingénieurs conçoivent des engins spatiaux avec des composants interchangeables. Au lieu d'hériter d'une classe parente, vous combinez des comportements spécifiques pour créer des objets dotés exactement des fonctionnalités dont ils ont besoin. Cette approche offre de la flexibilité sans les contraintes rigides d'une hiérarchie.

```javascript
// Step 1: Create base behavior objects
const gameObject = {
  x: 0,
  y: 0,
  type: ''
};

const movable = {
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
};
```

**Voici ce que fait ce code :**
- **Définit** un `gameObject` de base avec des propriétés de position et de type
- **Crée** un objet comportemental `movable` distinct, doté de fonctionnalités de déplacement
- **Sépare** les responsabilités en maintenant indépendantes les données de position et la logique de déplacement

```javascript
// Step 2: Compose objects by combining behaviors
const movableObject = { ...gameObject, ...movable };

// Step 3: Create factory functions for different object types
function createHero(x, y) {
  return {
    ...movableObject,
    x,
    y,
    type: 'Hero'
  };
}

function createStatic(x, y, type) {
  return {
    ...gameObject,
    x,
    y,
    type
  };
}
```

**Dans ce qui précède, nous avons :**
- **Combiné** les propriétés de l'objet de base avec le comportement de déplacement à l'aide de la syntaxe de décomposition
- **Créé** des fonctions de fabrique qui renvoient des objets personnalisés
- **Permis** une création flexible d'objets sans hiérarchies de classes rigides
- **Permis** aux objets de disposer précisément des comportements dont ils ont besoin

```javascript
// Step 4: Create and use your composed objects
const hero = createHero(10, 10);
hero.moveTo(5, 5); // Works perfectly!

const tree = createStatic(0, 0, 'Tree');
// tree.moveTo() is undefined - no movement behavior was composed
```

**Points importants à retenir :**
- **Compose** les objets en mélangeant leurs comportements plutôt qu'en les faisant hériter
- **Offre** plus de flexibilité que les hiérarchies d'héritage rigides
- **Permet** aux objets d'avoir précisément les fonctionnalités dont ils ont besoin
- **Utilise** la syntaxe moderne de décomposition de JavaScript pour combiner proprement les objets

**Quel modèle choisir ?**

```mermaid
quadrantChart
    title Code Organization Patterns
    x-axis Simple --> Complex
    y-axis Rigid --> Flexible
    quadrant-1 Advanced Composition
    quadrant-2 Hybrid Approaches
    quadrant-3 Basic Inheritance
    quadrant-4 Modern Composition
    
    Class Inheritance: [0.3, 0.2]
    Interface Implementation: [0.6, 0.4]
    Mixin Patterns: [0.7, 0.7]
    Pure Composition: [0.8, 0.9]
    Factory Functions: [0.5, 0.8]
    Prototype Chain: [0.4, 0.3]
```

> 💡 **Conseil de pro** : Les deux modèles ont leur place dans le développement JavaScript moderne. Les classes conviennent bien aux hiérarchies clairement définies, tandis que la composition se démarque lorsque vous avez besoin d'une flexibilité maximale.
> 
**Voici quand utiliser chaque approche :**
- **Choisissez** l'héritage lorsque les relations « est-un » sont clairement établies (un Hero *est un* objet Movable)
- **Optez pour** la composition lorsque vous avez des relations « possède-un » (un Hero *possède* des capacités de déplacement)
- **Tenez compte** des préférences de votre équipe et des exigences du projet
- **N'oubliez pas** que vous pouvez combiner les deux approches dans la même application

### 🔄 **Point pédagogique**
**Comprendre l'organisation des objets** : Avant de passer aux modèles de communication, assurez-vous de pouvoir :
- ✅ Expliquer la différence entre l'héritage et la composition
- ✅ Déterminer quand utiliser des classes plutôt que des fonctions de fabrique
- ✅ Comprendre le fonctionnement du mot-clé `super()` dans l'héritage
- ✅ Reconnaître les avantages de chaque approche pour le développement de jeux

**Petit test** : Comment créeriez-vous un Enemy volant capable à la fois de se déplacer et de voler ?
- **Approche par héritage** : `class FlyingEnemy extends Movable`
- **Approche par composition** : `{ ...movable, ...flyable, ...gameObject }`

**Lien avec le monde réel** : Ces modèles sont partout :
- **Composants React** : les propriétés (composition) par opposition à l'héritage de classes
- **Moteurs de jeu** : les systèmes à entités-composants utilisent la composition
- **Applications mobiles** : les frameworks d'interface utilisateur utilisent souvent des hiérarchies d'héritage

## Modèles de communication : le système pub/sub

À mesure que les applications gagnent en complexité, la gestion de la communication entre les composants devient difficile. Le modèle publication-abonnement (pub/sub) résout ce problème grâce à des principes similaires à ceux de la radiodiffusion : un émetteur peut atteindre plusieurs récepteurs sans savoir qui écoute.

Voyons ce qui se passe quand un héros subit des dégâts : la barre de santé se met à jour, des effets sonores sont joués et un retour visuel apparaît. Au lieu de coupler directement l'objet héros à ces systèmes, pub/sub permet au héros de diffuser un message « dégâts subis ». Tout système qui doit y réagir peut s'abonner à ce type de message et réagir en conséquence.

✅ **Pub/Sub** signifie « publication-abonnement »

```mermaid
flowchart TD
    A[Hero Takes Damage] --> B[Publish: HERO_DAMAGED]
    B --> C[Event System]
    
    C --> D[Health Bar Subscriber]
    C --> E[Sound System Subscriber]
    C --> F[Visual Effects Subscriber]
    C --> G[Achievement System Subscriber]
    
    D --> H[Update Health Display]
    E --> I[Play Damage Sound]
    F --> J[Show Red Flash]
    G --> K[Check Survival Achievements]
    
    style A fill:#ffebee
    style B fill:#e1f5fe
    style C fill:#e8f5e8
    style H fill:#fff3e0
    style I fill:#fff3e0
    style J fill:#fff3e0
    style K fill:#fff3e0
```

### Comprendre l'architecture pub/sub

Le modèle pub/sub maintient un faible couplage entre les différentes parties de votre application, ce qui signifie qu'elles peuvent fonctionner ensemble sans dépendre directement les unes des autres. Cette séparation rend votre code plus facile à maintenir, à tester et à adapter aux changements.

**Les acteurs clés du modèle pub/sub :**
- **Messages** – De simples libellés textuels comme `'PLAYER_SCORED'` qui décrivent ce qui s'est passé (ainsi que toute information supplémentaire)
- **Éditeurs** – Les objets qui annoncent « Quelque chose s'est passé ! » à toutes les personnes à l'écoute
- **Abonnés** – Les objets qui indiquent « Cet événement m'intéresse » et réagissent lorsqu'il se produit
- **Système d'événements** – L'intermédiaire qui veille à ce que les messages parviennent aux bons destinataires

### Créer un système d'événements

Créons un système d'événements simple mais puissant qui illustre ces concepts :

```javascript
// Step 1: Create the EventEmitter class
class EventEmitter {
  constructor() {
    this.listeners = {}; // Store all event listeners
  }
  
  // Register a listener for a specific message type
  on(message, listener) {
    if (!this.listeners[message]) {
      this.listeners[message] = [];
    }
    this.listeners[message].push(listener);
  }
  
  // Send a message to all registered listeners
  emit(message, payload = null) {
    if (this.listeners[message]) {
      this.listeners[message].forEach(listener => {
        listener(message, payload);
      });
    }
  }
}
```

**Décomposons ce qui se passe ici :**
- **Crée** un système central de gestion des événements à l'aide d'une classe simple
- **Stocke** les écouteurs dans un objet organisé par type de message
- **Enregistre** de nouveaux écouteurs à l'aide de la méthode `on()`
- **Diffuse** les messages à tous les écouteurs concernés à l'aide de `emit()`
- **Prend en charge** des données utiles facultatives pour transmettre les informations pertinentes

### Tout assembler : un exemple pratique

Très bien, voyons cela en action ! Nous allons créer un système de déplacement simple qui montre à quel point pub/sub peut être clair et flexible :

```javascript
// Step 1: Define your message types
const Messages = {
  HERO_MOVE_LEFT: 'HERO_MOVE_LEFT',
  HERO_MOVE_RIGHT: 'HERO_MOVE_RIGHT',
  ENEMY_SPOTTED: 'ENEMY_SPOTTED'
};

// Step 2: Create your event system and game objects
const eventEmitter = new EventEmitter();
const hero = createHero(0, 0);
```

**Voici ce que fait ce code :**
- **Définit** un objet de constantes pour éviter les fautes de frappe dans les noms de messages
- **Crée** une instance d'émetteur d'événements pour gérer toutes les communications
- **Initialise** un objet héros à sa position de départ

```javascript
// Step 3: Set up event listeners (subscribers)
eventEmitter.on(Messages.HERO_MOVE_LEFT, () => {
  hero.moveTo(hero.x - 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});

eventEmitter.on(Messages.HERO_MOVE_RIGHT, () => {
  hero.moveTo(hero.x + 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});
```

**Dans ce qui précède, nous avons :**
- **Enregistré** des écouteurs d'événements qui réagissent aux messages de déplacement
- **Mis à jour** la position du héros en fonction de la direction du déplacement
- **Ajouté** des journaux dans la console pour suivre les changements de position du héros
- **Séparé** la logique de déplacement de la gestion des entrées

```javascript
// Step 4: Connect keyboard input to events (publishers)
window.addEventListener('keydown', (event) => {
  switch(event.key) {
    case 'ArrowLeft':
      eventEmitter.emit(Messages.HERO_MOVE_LEFT);
      break;
    case 'ArrowRight':
      eventEmitter.emit(Messages.HERO_MOVE_RIGHT);
      break;
  }
});
```

**Comprendre ces concepts :**
- **Relie** les entrées du clavier aux événements du jeu sans couplage étroit
- **Permet** au système de gestion des entrées de communiquer indirectement avec les objets du jeu
- **Permet** à plusieurs systèmes de réagir aux mêmes événements du clavier
- **Facilite** la modification des touches ou l'ajout de nouvelles méthodes de saisie

```mermaid
sequenceDiagram
    participant User
    participant Keyboard
    participant EventEmitter
    participant Hero
    participant SoundSystem
    participant Camera
    
    User->>Keyboard: Presses ArrowLeft
    Keyboard->>EventEmitter: emit('HERO_MOVE_LEFT')
    EventEmitter->>Hero: Move left 5 pixels
    EventEmitter->>SoundSystem: Play footstep sound
    EventEmitter->>Camera: Follow hero
    
    Hero->>Hero: Update position
    SoundSystem->>SoundSystem: Play audio
    Camera->>Camera: Adjust viewport
```

> 💡 **Conseil de pro** : La beauté de ce modèle réside dans sa flexibilité ! Vous pouvez facilement ajouter des effets sonores, des secousses d'écran ou des effets de particules en ajoutant simplement d'autres écouteurs d'événements : inutile de modifier le code existant du clavier ou du déplacement.
> 
**Voici pourquoi cette approche vous plaira :**
- L'ajout de nouvelles fonctionnalités devient très simple : il suffit d'écouter les événements qui vous intéressent
- Plusieurs éléments peuvent réagir au même événement sans se gêner
- Les tests sont bien plus simples, car chaque élément fonctionne indépendamment
- En cas de problème, vous savez exactement où chercher

### Pourquoi pub/sub s'adapte efficacement à grande échelle

Le modèle pub/sub reste simple à mesure que les applications gagnent en complexité. Qu'il s'agisse de gérer des dizaines d'ennemis, des mises à jour dynamiques de l'interface utilisateur ou des systèmes sonores, ce modèle gère une charge accrue sans nécessiter de changements architecturaux. Les nouvelles fonctionnalités s'intègrent au système d'événements existant sans affecter les fonctionnalités déjà en place.

> ⚠️ **Erreur courante** : Ne créez pas trop tôt un grand nombre de types de messages très spécifiques. Commencez par des catégories générales et affinez-les à mesure que les besoins de votre jeu se précisent.
> 
**Bonnes pratiques à suivre :**
- **Regroupez** les messages associés dans des catégories logiques
- **Utilisez** des noms descriptifs qui indiquent clairement ce qui s'est passé
- **Gardez** les données utiles des messages simples et ciblées
- **Documentez** vos types de messages pour faciliter la collaboration en équipe

### 🔄 **Point pédagogique**
**Comprendre l'architecture événementielle** : Vérifiez que vous maîtrisez l'ensemble du système :
- ✅ Comment le modèle pub/sub évite-t-il le couplage étroit entre les composants ?
- ✅ Pourquoi est-il plus facile d'ajouter de nouvelles fonctionnalités avec une architecture événementielle ?
- ✅ Quel rôle joue EventEmitter dans le flux de communication ?
- ✅ Comment les constantes de message évitent-elles les bogues et améliorent-elles la maintenabilité ?

**Défi de conception** : Comment géreriez-vous les situations suivantes dans un jeu avec pub/sub ?
1. **Un ennemi meurt** : mettre à jour le score, jouer un son, faire apparaître un bonus, le retirer de l'écran
2. **Niveau terminé** : arrêter la musique, afficher l'interface, enregistrer la progression, charger le niveau suivant
3. **Un bonus est ramassé** : améliorer les capacités, mettre à jour l'interface, jouer un effet, démarrer un minuteur

**Lien avec le monde professionnel** : Ce modèle apparaît dans :
- **Frameworks front-end** : les systèmes d'événements de React/Vue
- **Services back-end** : la communication entre microservices
- **Moteurs de jeu** : le système d'événements de Unity
- **Développement mobile** : les systèmes de notifications iOS/Android

---

## Défi de l'agent GitHub Copilot 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Créez un système simple d'objets de jeu utilisant à la fois l'héritage et le modèle pub/sub. Vous allez implémenter un jeu de base dans lequel différents objets peuvent communiquer par des événements sans savoir directement les uns ce que font les autres.

**Prompt :** Créez un système de jeu JavaScript répondant aux exigences suivantes : 1) Créez une classe GameObject de base avec des coordonnées x et y ainsi qu'une propriété type. 2) Créez une classe Hero qui étend GameObject et peut se déplacer. 3) Créez une classe Enemy qui étend GameObject et peut poursuivre le héros. 4) Implémentez une classe EventEmitter pour le modèle pub/sub. 5) Configurez des écouteurs d'événements afin que, lorsque le héros se déplace, les ennemis proches reçoivent un événement 'HERO_MOVED' et mettent à jour leur position pour se diriger vers le héros. Ajoutez des instructions console.log pour montrer la communication entre les objets.

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## 🚀 Défi

Réfléchissez à la façon dont le modèle pub/sub peut améliorer l’architecture d’un jeu. Identifiez les composants qui devraient émettre des événements et la manière dont le système devrait y répondre. Concevez un concept de jeu et cartographiez les modes de communication entre ses composants.

## Quiz après le cours

[Quiz après le cours](https://ff-quizzes.netlify.app/web/quiz/30)

## Révision et autoformation

Pour en savoir plus sur Pub/Sub, [lisez cet article](https://learn.microsoft.com/azure/architecture/patterns/publisher-subscriber/?WT.mc_id=academic-77807-sagibbon).

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez un jeu HTML5 en ligne et inspectez son code à l’aide des DevTools
- [ ] Créez un élément HTML5 Canvas simple et dessinez une forme de base
- [ ] Essayez d’utiliser `setInterval` pour créer une boucle d’animation simple
- [ ] Explorez la documentation de l’API Canvas et essayez une méthode de dessin

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminez le quiz de fin de leçon et comprenez les concepts du développement de jeux
- [ ] Configurez la structure de votre projet de jeu avec des fichiers HTML, CSS et JavaScript
- [ ] Créez une boucle de jeu de base qui effectue continuellement les mises à jour et le rendu
- [ ] Dessinez vos premiers sprites de jeu sur le canevas
- [ ] Mettez en place le chargement de base des images et des sons

### 📅 **Votre création de jeu en une semaine**
- [ ] Terminez le jeu spatial avec toutes les fonctionnalités prévues
- [ ] Ajoutez des graphismes soignés, des effets sonores et des animations fluides
- [ ] Implémentez les états du jeu (écran de démarrage, jeu, fin de partie)
- [ ] Créez un système de score et un suivi de la progression du joueur
- [ ] Rendez votre jeu adaptatif et accessible sur différents appareils
- [ ] Partagez votre jeu en ligne et recueillez les commentaires des joueurs

### 🌟 **Votre développement de jeux sur un mois**
- [ ] Créez plusieurs jeux explorant différents genres et mécanismes
- [ ] Apprenez un framework de développement de jeux comme Phaser ou Three.js
- [ ] Contribuez à des projets open source de développement de jeux
- [ ] Maîtrisez les modèles avancés de programmation de jeux et l’optimisation
- [ ] Créez un portfolio mettant en valeur vos compétences en développement de jeux
- [ ] Accompagnez d’autres personnes intéressées par le développement de jeux et les médias interactifs

## 🎯 Votre parcours vers la maîtrise du développement de jeux

```mermaid
timeline
    title Game Architecture Learning Progression
    
    section Object Patterns (20 minutes)
        Code Organization: Class inheritance
                         : Composition patterns
                         : Factory functions
                         : Behavior mixing
        
    section Communication Systems (25 minutes)
        Event Architecture: Pub/Sub implementation
                          : Message design
                          : Event emitters
                          : Loose coupling
        
    section Game Object Design (30 minutes)
        Entity Systems: Property management
                      : Behavior composition
                      : State handling
                      : Lifecycle management
        
    section Architecture Patterns (35 minutes)
        System Design: Component systems
                     : Observer pattern
                     : Command pattern
                     : State machines
        
    section Advanced Concepts (45 minutes)
        Scalable Architecture: Performance optimization
                             : Memory management
                             : Modular design
                             : Testing strategies
        
    section Game Engine Concepts (1 week)
        Professional Development: Scene graphs
                                 : Asset management
                                 : Rendering pipelines
                                 : Physics integration
        
    section Framework Mastery (2 weeks)
        Modern Game Development: React game patterns
                               : Canvas optimization
                               : WebGL basics
                               : PWA games
        
    section Industry Practices (1 month)
        Professional Skills: Team collaboration
                           : Code reviews
                           : Game design patterns
                           : Performance profiling
```

### 🛠️ Résumé de votre boîte à outils d’architecture de jeu

À l’issue de cette leçon, vous disposez maintenant des compétences suivantes :
- **Maîtrise des modèles de conception** : compréhension des compromis entre héritage et composition
- **Architecture événementielle** : mise en œuvre de pub/sub pour une communication évolutive
- **Conception orientée objet** : hiérarchies de classes et composition des comportements
- **JavaScript moderne** : fonctions factory, syntaxe spread et modèles ES6+
- **Architecture évolutive** : principes de couplage faible et de conception modulaire
- **Fondements du développement de jeux** : systèmes d’entités et modèles de composants
- **Modèles professionnels** : approches standard du secteur pour organiser le code

**Applications concrètes** : ces modèles s’appliquent directement aux domaines suivants :
- **Frameworks frontend** : architecture des composants et gestion d’état de React/Vue
- **Services backend** : communication entre microservices et systèmes événementiels
- **Développement mobile** : architecture des applications iOS/Android et systèmes de notification
- **Moteurs de jeu** : Unity, Unreal et développement de jeux sur le Web
- **Logiciels d’entreprise** : event sourcing et conception de systèmes distribués
- **Conception d’API** : services RESTful et communication en temps réel

**Compétences professionnelles acquises** : vous pouvez maintenant :
- **Concevoir** des architectures logicielles évolutives à l’aide de modèles éprouvés
- **Mettre en œuvre** des systèmes événementiels capables de gérer des interactions complexes
- **Choisir** des stratégies d’organisation du code adaptées à différents scénarios
- **Déboguer** et maintenir efficacement des systèmes faiblement couplés
- **Communiquer** des décisions techniques à l’aide de la terminologie standard du secteur

**Niveau supérieur** : vous êtes prêt à mettre en œuvre ces modèles dans un vrai jeu, à explorer des sujets avancés du développement de jeux ou à appliquer ces concepts architecturaux à des applications Web !

🌟 **Succès débloqué** : vous maîtrisez les modèles fondamentaux d’architecture logicielle qui alimentent tout, des jeux simples aux systèmes d’entreprise complexes !

## Devoir

[Réalisez une maquette de jeu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->