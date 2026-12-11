# Créer un jeu spatial, partie 3 : ajouter du mouvement

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

Pensez à vos jeux préférés : ce qui les rend captivants, ce ne sont pas seulement leurs jolis graphismes, mais aussi la façon dont tout bouge et réagit à vos actions. Pour l'instant, votre jeu spatial ressemble à une belle peinture, mais nous allons bientôt y ajouter du mouvement pour lui donner vie.

Lorsque les ingénieurs de la NASA ont programmé l'ordinateur de guidage des missions Apollo, ils ont dû relever un défi similaire : comment faire réagir un vaisseau spatial aux commandes du pilote tout en corrigeant automatiquement sa trajectoire ? Les principes que nous allons découvrir aujourd'hui font écho à ces mêmes concepts : gérer les mouvements contrôlés par le joueur en parallèle des comportements automatiques du système.

Dans cette leçon, vous apprendrez à faire glisser les vaisseaux spatiaux à l'écran, à les faire réagir aux commandes du joueur et à créer des mouvements fluides. Nous décomposerons tout en concepts faciles à assimiler qui s'enchaînent naturellement.

À la fin, les joueurs pourront piloter leur vaisseau héroïque à l'écran tandis que les vaisseaux ennemis patrouilleront au-dessus. Plus important encore, vous comprendrez les principes fondamentaux qui régissent les systèmes de mouvement des jeux.

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## Quiz avant la leçon

[Quiz avant la leçon](https://ff-quizzes.netlify.app/web/quiz/33)

## Comprendre les mouvements dans un jeu

Les jeux prennent vie lorsque les éléments commencent à bouger, et cela se produit essentiellement de deux façons :

- **Mouvement contrôlé par le joueur**: Lorsque vous appuyez sur une touche ou cliquez avec la souris, quelque chose bouge. C'est le lien direct entre vous et l'univers de votre jeu.
- **Mouvement automatique**: Lorsque le jeu décide lui-même de déplacer des éléments, par exemple ces vaisseaux ennemis qui doivent patrouiller à l'écran, que vous fassiez quelque chose ou non.

Faire bouger des objets sur un écran d'ordinateur est plus simple que vous ne le pensez. Vous vous souvenez des coordonnées x et y en cours de maths ? C'est exactement ce que nous utilisons ici. Lorsque Galilée a suivi les lunes de Jupiter en 1610, il faisait essentiellement la même chose : représenter des positions au fil du temps pour comprendre les mouvements.

Déplacer des éléments à l'écran, c'est comme créer un folioscope animé : il suffit de suivre ces trois étapes simples :

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. **Mettre à jour la position** – Changer l'emplacement où doit se trouver l'objet (par exemple, le déplacer de 5 pixels vers la droite)
2. **Effacer l'ancienne image** – Effacer l'écran pour éviter de voir des traînées fantomatiques partout
3. **Dessiner la nouvelle image** – Placer l'objet à son nouvel emplacement

Faites cela assez rapidement et, hop! vous obtenez un mouvement fluide qui semble naturel aux joueurs.

Voici à quoi cela peut ressembler en code :

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**Voici ce que fait ce code:**
- **Met à jour** la coordonnée x du héros de 5 pixels pour le déplacer horizontalement
- **Efface** toute la zone du canevas pour supprimer l'image précédente
- **Remplit** le canevas d'une couleur de fond noire
- **Redessine** l'image du héros à sa nouvelle position

✅ Pourquoi le fait de redessiner votre héros plusieurs fois par seconde pourrait-il entraîner des coûts en performances ? Lisez l'article sur les [alternatives à cette approche](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Gérer les événements clavier

C'est ici que nous relions les commandes du joueur aux actions du jeu. Lorsqu'une personne appuie sur la barre d'espace pour tirer un laser ou sur une touche fléchée pour esquiver un astéroïde, votre jeu doit détecter cette entrée et y réagir.

Les événements clavier se produisent au niveau de la fenêtre, ce qui signifie que la fenêtre entière de votre navigateur écoute ces frappes. Les clics de souris, en revanche, peuvent être associés à des éléments spécifiques (comme le fait de cliquer sur un bouton). Pour notre jeu spatial, nous nous concentrerons sur les commandes au clavier, car elles donnent aux joueurs cette sensation classique de jeu d'arcade.

Cela me rappelle les opérateurs télégraphiques du XIXe siècle, qui devaient traduire les entrées en code Morse en messages compréhensibles : nous faisons quelque chose de semblable en traduisant les frappes en commandes de jeu.

Pour gérer un événement, vous devez utiliser la `addEventListener()` méthode de l'objet window et lui fournir deux paramètres d'entrée. Le premier paramètre est le nom de l'événement, par exemple `keyup`. Le deuxième paramètre est la fonction qui doit être appelée lorsque l'événement se produit.

Voici un exemple :

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Voici ce qui se passe, en détail:**
- **Écoute** les événements clavier dans toute la fenêtre
- **Capture** l'objet événement, qui contient des informations sur la touche enfoncée
- **Vérifie** si la touche enfoncée correspond à une touche spécifique (dans ce cas, la flèche vers le haut)
- **Exécute** le code lorsque la condition est remplie

Pour les événements clavier, vous pouvez utiliser deux propriétés de l'événement pour savoir quelle touche a été enfoncée :

- `key` - il s'agit d'une représentation sous forme de chaîne de la touche enfoncée, par exemple `'ArrowUp'`
- `keyCode` - il s'agit d'une représentation numérique, par exemple `37`, correspond à `ArrowLeft`

✅ La manipulation des événements clavier est utile en dehors du développement de jeux. À quelles autres utilisations de cette technique pouvez-vous penser ?

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### Touches spéciales : attention!

Certaines touches ont des comportements intégrés au navigateur qui peuvent perturber votre jeu. Les touches fléchées font défiler la page et la barre d'espace la fait défiler vers le bas : ce n'est pas ce que vous voulez lorsqu'une personne essaie de piloter son vaisseau spatial.

Nous pouvons empêcher ces comportements par défaut et laisser notre jeu gérer les entrées à la place. Cela ressemble à la façon dont les premiers programmeurs informatiques devaient remplacer les interruptions système pour créer des comportements personnalisés : nous faisons simplement cela au niveau du navigateur. Voici comment :

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**Comprendre ce code de prévention:**
- **Vérifie** la présence de codes de touche spécifiques susceptibles de provoquer un comportement indésirable du navigateur
- **Empêche** l'action par défaut du navigateur pour les touches fléchées et la barre d'espace
- **Permet** aux autres touches de fonctionner normalement
- **Utilise** `e.preventDefault()` pour arrêter le comportement intégré du navigateur

### 🔄 **Point de contrôle pédagogique**
**Compréhension de la gestion des événements**: Avant de passer aux mouvements automatiques, assurez-vous de pouvoir :
- ✅ Expliquer la différence entre les événements `keydown` et `keyup` événements
- ✅ Comprendre pourquoi nous empêchons les comportements par défaut du navigateur
- ✅ Décrire comment les écouteurs d'événements relient les entrées de l'utilisateur à la logique du jeu
- ✅ Déterminer quelles touches peuvent perturber les commandes du jeu

**Petit test d'autoévaluation**: Que se passerait-il si vous n'empêchiez pas le comportement par défaut des touches fléchées ?
*Réponse : le navigateur ferait défiler la page, ce qui perturberait les mouvements du jeu*

**Architecture du système d'événements**: Vous comprenez maintenant :
- **Écoute au niveau de la fenêtre**: Capturer les événements au niveau du navigateur
- **Propriétés de l'objet événement**: `key` chaînes de caractères contre `keyCode` nombres
- **Prévention du comportement par défaut**: Arrêter les comportements indésirables du navigateur
- **Logique conditionnelle**: Réagir à des combinaisons de touches spécifiques

## Mouvement généré par le jeu

Parlons maintenant des objets qui bougent sans intervention du joueur. Pensez aux vaisseaux ennemis qui traversent l'écran, aux balles qui filent en ligne droite ou aux nuages qui dérivent en arrière-plan. Ces mouvements autonomes donnent vie à l'univers de votre jeu, même lorsque personne ne touche aux commandes.

Nous utilisons les minuteries intégrées de JavaScript pour mettre à jour les positions à intervalles réguliers. Ce concept ressemble au fonctionnement des horloges à pendule : un mécanisme régulier déclenche des actions constantes à intervalles précis. Voici à quel point cela peut être simple :

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Voici ce que fait ce code de mouvement:**
- **Crée** une minuterie qui s'exécute toutes les 100 millisecondes
- **Met à jour** la coordonnée y de l'ennemi de 10 pixels à chaque exécution
- **Stocke** l'identifiant de l'intervalle afin de pouvoir l'arrêter plus tard si nécessaire
- **Déplace** automatiquement l'ennemi vers le bas de l'écran

## La boucle de jeu

Voici le concept qui relie tout : la boucle de jeu. Si votre jeu était un film, la boucle de jeu serait le projecteur, qui affiche les images les unes après les autres si rapidement que tout semble bouger de façon fluide.

Chaque jeu possède une boucle qui s'exécute en arrière-plan. Il s'agit d'une fonction qui met à jour tous les objets du jeu, redessine l'écran et répète continuellement ce processus. Elle suit votre héros, tous les ennemis, les lasers qui volent dans tous les sens : l'état complet du jeu.

Ce concept me rappelle les premiers animateurs de cinéma, comme Walt Disney, qui devaient redessiner les personnages image par image pour créer l'illusion du mouvement. Nous faisons la même chose, mais avec du code plutôt que des crayons.

Voici à quoi peut généralement ressembler une boucle de jeu, exprimée en code :

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**Comprendre la structure de la boucle de jeu:**
- **Efface** tout le canevas pour supprimer l'image précédente
- **Remplit** l'arrière-plan avec une couleur unie
- **Dessine** tous les objets du jeu à leur position actuelle
- **Répète** ce processus toutes les 200 millisecondes pour créer une animation fluide
- **Gère** la fréquence d'images en contrôlant le minutage de l'intervalle

## Poursuivre le jeu spatial

Nous allons maintenant ajouter du mouvement à la scène statique créée précédemment. Nous allons la transformer, en passant d'une capture d'écran à une expérience interactive. Nous allons procéder étape par étape pour nous assurer que chaque élément s'appuie sur le précédent.

Récupérez le code de la leçon précédente, là où nous nous sommes arrêtés (ou commencez avec le code du dossier [de démarrage de la partie II](../../../../6-space-game/3-moving-elements-around/your-work) si vous souhaitez repartir de zéro).

**Voici ce que nous allons créer aujourd'hui:**
- **Commandes du héros**: Les touches fléchées permettront de piloter votre vaisseau spatial à l'écran
- **Mouvement des ennemis**: Les vaisseaux extraterrestres commenceront leur avancée

Commençons à mettre en œuvre ces fonctionnalités.

## Étapes recommandées

Repérez les fichiers qui ont été créés pour vous dans le `your-work` sous-dossier. Il devrait contenir les éléments suivants :

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

Vous démarrez votre projet dans le dossier `your-work` en saisissant :

```bash
cd your-work
npm start
```

**Voici ce que fait cette commande:**
- **Accède** au répertoire de votre projet
- **Démarre** un serveur HTTP à l'adresse `http://localhost:5000`
- **Diffuse** les fichiers de votre jeu afin que vous puissiez le tester dans un navigateur

La commande ci-dessus démarrera un serveur HTTP à l'adresse `http://localhost:5000`. Ouvrez un navigateur et saisissez cette adresse ; pour le moment, le héros et tous les ennemis devraient s'afficher, mais rien ne bouge encore!

### Ajouter le code

1. **Ajouter des objets dédiés** pour `hero`, `enemy` et `game object`. Ils devraient avoir des propriétés `x` et `y` . Consultez de nouveau l' [introduction à l'héritage et à la composition](../1-introduction/README.md) si vous avez besoin d'un rappel.

   *CONSEIL* `game object` devrait être celui qui possède `x` et `y` ainsi que la capacité de se dessiner lui-même sur un canevas.

   > **Astuce**: Commencez par ajouter une nouvelle classe `GameObject` avec son constructeur défini comme ci-dessous, puis dessinez-la sur le canevas :

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **Comprendre cette classe de base:**
    - **Définit** les propriétés communes à tous les objets du jeu (position, taille, image)
    - **Inclut** un indicateur `dead` permettant de savoir si l'objet doit être supprimé
    - **Fournit** une méthode `draw()` qui dessine l'objet sur le canevas
    - **Définit** des valeurs par défaut pour toutes les propriétés que les classes enfants peuvent remplacer

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    Maintenant, étendez cette `GameObject` pour créer les `Hero` et `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **Concepts clés de ces classes:**
    - **Hérite** de `GameObject` à l'aide du mot-clé `extends` keyword
    - **Appelle** le constructeur parent avec `super(x, y)`
    - **Définit** des dimensions et des propriétés spécifiques à chaque type d'objet
    - **Met en œuvre** le mouvement automatique des ennemis à l'aide de `setInterval()`

2. **Ajouter des gestionnaires d'événements clavier** pour gérer les déplacements au clavier (déplacer le héros vers le haut/vers le bas et vers la gauche/vers la droite)

   *À RETENIR* il s'agit d'un système cartésien, le coin supérieur gauche est `0,0`. Pensez également à ajouter du code pour empêcher le *comportement par défaut*

   > **Astuce**: Créez votre fonction `onKeyDown` et associez-la à l'objet window :

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **Voici ce que fait ce gestionnaire d'événements:**
   - **Écoute** les événements keydown dans toute la fenêtre
   - **Enregistre** le code de la touche pour vous aider à déboguer et à identifier les touches enfoncées
   - **Empêche** le comportement par défaut du navigateur pour les touches fléchées et la barre d'espace
   - **Permet** aux autres touches de fonctionner normalement
   
   À ce stade, vérifiez la console de votre navigateur et observez les frappes qui y sont enregistrées. 

3. **Implémenter** le [modèle de publication-abonnement](../README.md), cela permettra de garder votre code propre pendant que vous poursuivez les étapes suivantes.

   Le modèle de publication-abonnement aide à organiser votre code en séparant la détection des événements de leur gestion. Votre code devient ainsi plus modulaire et plus facile à maintenir.

   Pour réaliser cette dernière partie, vous pouvez :

   1. **Ajouter un écouteur d'événements** sur l'objet window :

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **Voici ce que fait ce système d'événements:**
   - **Détecte** les entrées clavier et les convertit en événements de jeu personnalisés
   - **Sépare** la détection des entrées de la logique du jeu
   - **Permet** de modifier facilement les commandes plus tard, sans affecter le code du jeu
   - **Permet** à plusieurs systèmes de réagir à la même entrée

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **Créer une classe EventEmitter** pour publier et s'abonner à des messages :

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. **Ajouter des constantes** et configurer EventEmitter :

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **Comprendre la configuration:**
   - **Définit** des constantes de message pour éviter les fautes de frappe et faciliter la refactorisation
   - **Déclare** des variables pour les images, le contexte du canevas et l’état du jeu
   - **Crée** un émetteur d’événements global pour le système de publication/abonnement
   - **Initialise** un tableau pour contenir tous les objets du jeu

   4. **Initialiser le jeu**

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. **Configurer la boucle de jeu**

   Refactorisez la `window.onload` fonction pour initialiser le jeu et configurer une boucle de jeu à intervalle régulier. Vous allez également ajouter un rayon laser :

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **Comprendre la configuration du jeu:**
   - **Attend** que la page soit entièrement chargée avant de démarrer
   - **Récupère** l’élément canevas et son contexte de rendu 2D
   - **Charge** toutes les ressources image de manière asynchrone à l’aide de `await`
   - **Lance** la boucle de jeu à intervalles de 100 ms (10 images par seconde)
   - **Efface** et redessine tout l’écran à chaque image

5. **Ajouter du code** pour déplacer les ennemis à intervalles réguliers

    Refactorisez la `createEnemies()` fonction pour créer les ennemis et les ajouter à la nouvelle classe gameObjects :

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **Ce que fait la création des ennemis:**
    - **Calcule** les positions permettant de centrer les ennemis à l’écran
    - **Crée** une grille d’ennemis à l’aide de boucles imbriquées
    - **Attribue** l’image de l’ennemi à chaque objet ennemi
    - **Ajoute** chaque ennemi au tableau global des objets du jeu
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **Ce que fait la création du héros:**
    - **Positionne** le héros en bas, au centre de l’écran
    - **Attribue** l’image du héros à l’objet héros
    - **Ajoute** le héros au tableau des objets du jeu pour le rendu

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **Comprendre la fonction de dessin:**
    - **Parcourt** tous les objets du jeu dans le tableau
    - **Appelle** la `draw()` méthode sur chaque objet
    - **Transmet** le contexte du canevas afin que les objets puissent se dessiner eux-mêmes

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## Défi de l’agent GitHub Copilot 🚀

Voici un défi qui améliorera les finitions de votre jeu : ajouter des limites et des commandes fluides. Pour l’instant, votre héros peut sortir de l’écran et ses déplacements peuvent sembler saccadés.

**Votre mission:** Rendez votre vaisseau spatial plus réaliste en mettant en place des limites d’écran et des déplacements fluides. C’est comparable aux systèmes de contrôle de vol de la NASA, qui empêchent les engins spatiaux de dépasser les paramètres opérationnels sécuritaires.

**Voici ce que vous allez créer:** Créez un système qui maintient votre vaisseau spatial à l’écran et rend les commandes plus fluides. Lorsque les joueurs maintiennent une touche fléchée enfoncée, le vaisseau doit glisser continuellement plutôt que d’avancer par à-coups. Envisagez d’ajouter un retour visuel lorsque le vaisseau atteint les limites de l’écran, par exemple un effet subtil indiquant le bord de la zone de jeu.

En savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ici.

## 🚀 Défi

L’organisation du code prend de plus en plus d’importance à mesure que les projets grandissent. Vous avez peut-être remarqué que votre fichier se remplit de fonctions, de variables et de classes mélangées. Cela me rappelle comment les ingénieurs qui organisaient le code de la mission Apollo ont dû créer des systèmes clairs et faciles à maintenir sur lesquels plusieurs équipes pouvaient travailler simultanément.

**Votre mission:**
Pensez comme un architecte logiciel. Comment organiseriez-vous votre code pour que, dans six mois, vous (ou un coéquipier) puissiez comprendre ce qui se passe ? Même si tout reste dans un seul fichier pour le moment, vous pouvez mieux l’organiser :

- **Regrouper les fonctions apparentées** avec des commentaires d’en-tête clairs
- **Séparer les responsabilités** — séparer la logique du jeu du rendu
- **Utiliser des conventions de nommage** cohérentes pour les variables et les fonctions
- **Créer des modules** ou des espaces de noms pour organiser les différents aspects de votre jeu
- **Ajouter de la documentation** qui explique le rôle de chaque grande section

**Questions de réflexion:**
- Quelles parties de votre code sont les plus difficiles à comprendre lorsque vous y revenez ?
- Comment pourriez-vous organiser votre code pour faciliter la contribution d’une autre personne ?
- Que se passerait-il si vous vouliez ajouter de nouvelles fonctionnalités, comme des bonus ou différents types d’ennemis ?

## Quiz après le cours

[Quiz après le cours](https://ff-quizzes.netlify.app/web/quiz/34)

## Révision et étude autonome

Nous avons tout construit à partir de zéro, ce qui est formidable pour apprendre, mais voici un petit secret : il existe d’excellents frameworks JavaScript qui peuvent se charger d’une grande partie du travail. Une fois que vous maîtriserez les notions fondamentales abordées, cela vaut la peine d’ [explorer les possibilités](https://github.com/collections/javascript-game-engines).

Imaginez les frameworks comme une boîte à outils bien garnie, au lieu de devoir fabriquer chaque outil vous-même. Ils peuvent résoudre bon nombre des problèmes d’organisation du code dont nous avons parlé et offrir des fonctionnalités qui vous prendraient des semaines à développer vous-même.

**Quelques pistes à explorer:**
- Comment les moteurs de jeu organisent le code — vous serez étonné par l’ingéniosité des modèles qu’ils utilisent
- Les astuces de performance qui rendent les jeux sur canevas parfaitement fluides  
- Les fonctionnalités JavaScript modernes qui peuvent rendre votre code plus clair et plus facile à maintenir
- Les différentes approches de gestion des objets du jeu et de leurs relations

## 🎯 Votre parcours vers la maîtrise de l’animation de jeux

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ Récapitulatif de votre boîte à outils de développement de jeux

Après avoir terminé cette leçon, vous maîtrisez désormais :
- **Principes d’animation**: Déplacements basés sur les images et transitions fluides
- **Programmation événementielle**: Gestion des entrées clavier avec une bonne gestion des événements
- **Conception orientée objet**: Hiérarchies d’héritage et interfaces polymorphes
- **Modèles de communication**: Publication//abonnement pour un code facile à maintenir
- **Architecture de boucle de jeu**: Cycles de mise à jour et de rendu en temps réel
- **Systèmes de saisie**: Association des commandes utilisateur avec prévention des comportements par défaut
- **Gestion des ressources**: Chargement des sprites et techniques de rendu efficaces

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Ouvrez la console du navigateur et essayez `addEventListener('keydown', console.log)` pour voir les événements du clavier
- [ ] Créez un élément div simple et déplacez-le à l’aide des touches fléchées
- [ ] Expérimentez avec `setInterval` pour créer un déplacement continu
- [ ] Essayez d’empêcher le comportement par défaut avec `event.preventDefault()`

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Terminez le quiz de fin de leçon et comprenez la programmation événementielle
- [ ] Créez le vaisseau spatial du héros mobile avec toutes les commandes clavier
- [ ] Mettez en œuvre des trajectoires de déplacement fluides pour les ennemis
- [ ] Ajoutez des limites pour empêcher les objets du jeu de sortir de l’écran
- [ ] Créez une détection de collision élémentaire entre les objets du jeu

### 📅 **Votre parcours d’animation sur une semaine**
- [ ] Terminez le jeu spatial avec des déplacements et des interactions soignés
- [ ] Ajoutez des trajectoires de déplacement avancées, comme des courbes, de l’accélération et de la physique
- [ ] Mettez en œuvre des transitions fluides et des fonctions d’accélération
- [ ] Créez des effets de particules et des systèmes de retour visuel
- [ ] Optimisez les performances du jeu pour obtenir un gameplay fluide à 60 images par seconde
- [ ] Ajoutez des commandes tactiles pour mobile et une conception adaptative

### 🌟 **Votre parcours de développement interactif sur un mois**
- [ ] Créez des applications interactives complexes dotées de systèmes d’animation avancés
- [ ] Apprenez à utiliser des bibliothèques d’animation comme GSAP ou créez votre propre moteur d’animation
- [ ] Contribuez au développement de jeux et à des projets d’animation open source
- [ ] Maîtrisez l’optimisation des performances pour les applications gourmandes en graphismes
- [ ] Créez du contenu pédagogique sur le développement de jeux et l’animation
- [ ] Constituez un portfolio mettant en valeur vos compétences avancées en programmation interactive

**Applications concrètes**: Vos compétences en animation de jeux s’appliquent directement aux domaines suivants :
- **Applications Web interactives**: Tableaux de bord dynamiques et interfaces en temps réel
- **Visualisation des données**: Graphiques animés et éléments visuels interactifs
- **Logiciels éducatifs**: Simulations interactives et outils d’apprentissage
- **Développement mobile**: Jeux tactiles et gestion des gestes
- **Applications de bureau**: Applications Electron avec des animations fluides
- **Animations Web**: Bibliothèques d’animation CSS et JavaScript

**Compétences professionnelles acquises**: Vous pouvez désormais :
- **Concevoir l’architecture de** systèmes événementiels capables de s’adapter à une complexité croissante
- **Mettre en œuvre** des animations fluides fondées sur des principes mathématiques
- **Déboguer** des systèmes d’interaction complexes à l’aide des outils de développement du navigateur
- **Optimiser** les performances du jeu sur différents appareils et navigateurs
- **Concevoir** des structures de code faciles à maintenir à l’aide de modèles éprouvés

**Concepts de développement de jeux maîtrisés**:
- **Gestion de la fréquence d’images**: Comprendre les images par seconde et les commandes de chronométrage
- **Gestion des entrées**: Systèmes clavier et événementiels multiplateformes
- **Cycle de vie des objets**: Modèles de création, de mise à jour et de destruction
- **Synchronisation de l’état**: Maintenir la cohérence de l’état du jeu d’une image à l’autre
- **Architecture événementielle**: Communication découplée entre les systèmes du jeu

**Étape suivante**: Vous êtes prêt à ajouter la détection des collisions, des systèmes de score, des effets sonores ou à explorer des frameworks de jeu modernes comme Phaser ou Three.js!

🌟 **Succès débloqué**: Vous avez créé un système de jeu interactif complet reposant sur des modèles d’architecture professionnels!

## Devoir

[Commentez votre code](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->