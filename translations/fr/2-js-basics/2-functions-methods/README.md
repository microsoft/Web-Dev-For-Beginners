# Les bases de JavaScript : méthodes et fonctions

![Les bases de JavaScript - Fonctions](../../../../translated_images/fr/webdev101-js-functions.be049c4726e94f8b.webp)
> Croquis de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Functions Adventure
    section Foundation
      Function Syntax: 5: You
      Calling Functions: 4: You
      Parameters & Arguments: 5: You
    section Advanced Concepts
      Return Values: 4: You
      Default Parameters: 5: You
      Function Composition: 4: You
    section Modern JavaScript
      Arrow Functions: 5: You
      Anonymous Functions: 4: You
      Higher-Order Functions: 5: You
```

## Quiz avant le cours
[Quiz avant le cours](https://ff-quizzes.netlify.app/web/quiz/9)

Écrire le même code à répétition est l'une des frustrations les plus courantes en programmation. Les fonctions résolvent ce problème en vous permettant de regrouper du code dans des blocs réutilisables. Pensez aux fonctions comme aux pièces standardisées qui ont rendu révolutionnaire la chaîne de montage d'Henry Ford : une fois que vous avez créé un composant fiable, vous pouvez l'utiliser où vous en avez besoin sans devoir le reconstruire à partir de zéro.

Les fonctions vous permettent de regrouper des morceaux de code afin de pouvoir les réutiliser dans votre programme. Au lieu de copier et coller la même logique partout, vous pouvez créer une fonction une seule fois et l'appeler dès que nécessaire. Cette approche permet de garder votre code organisé et facilite grandement les mises à jour.

Dans cette leçon, vous apprendrez à créer vos propres fonctions, à leur transmettre des informations et à récupérer des résultats utiles. Vous découvrirez la différence entre les fonctions et les méthodes, apprendrez des approches syntaxiques modernes et verrez comment les fonctions peuvent travailler avec d'autres fonctions. Nous allons construire ces concepts étape par étape.

[![Méthodes et fonctions](https://img.youtube.com/vi/XgKsD6Zwvlc/0.jpg)](https://youtube.com/watch?v=XgKsD6Zwvlc "Méthodes et fonctions")

> 🎥 Cliquez sur l'image ci-dessus pour regarder une vidéo sur les méthodes et les fonctions.

> Vous pouvez suivre cette leçon sur [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-functions/?WT.mc_id=academic-77807-sagibbon) !

```mermaid
mindmap
  root((JavaScript Functions))
    Basic Concepts
      Declaration
        Traditional syntax
        Arrow function syntax
      Calling
        Using parentheses
        Parentheses required
    Parameters
      Input Values
        Multiple parameters
        Default values
      Arguments
        Values passed in
        Can be any type
    Return Values
      Output Data
        return statement
        Exit function
      Use Results
        Store in variables
        Chain functions
    Advanced Patterns
      Higher-Order
        Functions as parameters
        Callbacks
      Anonymous
        No name needed
        Inline definition
```

## Fonctions

Une fonction est un bloc de code autonome qui effectue une tâche spécifique. Elle encapsule une logique que vous pouvez exécuter dès que nécessaire.

Au lieu d'écrire le même code plusieurs fois dans votre programme, vous pouvez le regrouper dans une fonction et appeler cette fonction chaque fois que vous en avez besoin. Cette approche permet de garder votre code propre et facilite grandement les mises à jour. Imaginez les difficultés de maintenance si vous deviez modifier une logique dispersée à 20 endroits différents de votre base de code.

Il est essentiel de donner des noms descriptifs à vos fonctions. Une fonction bien nommée communique clairement son objectif : lorsque vous voyez `cancelTimer()`, vous comprenez immédiatement ce qu'elle fait, tout comme un bouton clairement étiqueté vous indique exactement ce qui se passera lorsque vous cliquerez dessus.

## Créer et appeler une fonction

Examinons comment créer une fonction. La syntaxe suit un modèle cohérent :

```javascript
function nameOfFunction() { // function definition
 // function definition/body
}
```

Décomposons cela :
- Le mot-clé `function` indique à JavaScript « Hé, je crée une fonction ! »
- `nameOfFunction` est l'endroit où vous donnez un nom descriptif à votre fonction
- Les parenthèses `()` permettent d'ajouter des paramètres (nous y reviendrons bientôt)
- Les accolades `{}` contiennent le code qui s'exécute lorsque vous appelez la fonction

Créons une fonction de salutation simple pour voir cela en action :

```javascript
function displayGreeting() {
  console.log('Hello, world!');
}
```

Cette fonction affiche « Hello, world! » dans la console. Une fois que vous l'avez définie, vous pouvez l'utiliser autant de fois que nécessaire.

Pour exécuter (ou « appeler ») votre fonction, écrivez son nom suivi de parenthèses. JavaScript vous permet de définir votre fonction avant ou après son appel : le moteur JavaScript se chargera de l'ordre d'exécution.

```javascript
// calling our function
displayGreeting();
```

Lorsque vous exécutez cette ligne, tout le code de votre fonction `displayGreeting` s'exécute et affiche « Hello, world! » dans la console de votre navigateur. Vous pouvez appeler cette fonction plusieurs fois.

### 🧠 **Vérification des bases des fonctions : créer vos premières fonctions**

**Voyons où vous en êtes avec les fonctions de base :**
- Pouvez-vous expliquer pourquoi nous utilisons des accolades `{}` dans les définitions de fonctions ?
- Que se passe-t-il si vous écrivez `displayGreeting` sans les parenthèses ?
- Pourquoi voudriez-vous appeler plusieurs fois la même fonction ?

```mermaid
flowchart TD
    A["✏️ Define Function"] --> B["📦 Package Code"]
    B --> C["🏷️ Give it a Name"]
    C --> D["📞 Call When Needed"]
    D --> E["🔄 Reuse Anywhere"]
    
    F["💡 Benefits"] --> F1["No code repetition"]
    F --> F2["Easy to maintain"]
    F --> F3["Clear organization"]
    F --> F4["Easier testing"]
    
    style A fill:#e3f2fd
    style E fill:#e8f5e8
    style F fill:#fff3e0
```

> **Remarque :** Vous avez utilisé des **méthodes** tout au long de ces leçons. `console.log()` est une méthode, c'est-à-dire une fonction qui appartient à l'objet `console`. La principale différence est que les méthodes sont rattachées à des objets, tandis que les fonctions sont autonomes. Beaucoup de développeurs emploient ces termes de manière interchangeable dans une conversation informelle.

### Bonnes pratiques pour les fonctions

Voici quelques conseils pour écrire de bonnes fonctions :

- Donnez à vos fonctions des noms clairs et descriptifs : votre futur vous en sera reconnaissant !
- Utilisez le **camelCase** pour les noms composés de plusieurs mots (comme `calculateTotal` au lieu de `calculate_total`)
- Veillez à ce que chaque fonction se concentre sur une seule tâche et l'accomplisse bien

## Transmettre des informations à une fonction

Notre fonction `displayGreeting` est limitée : elle ne peut afficher que « Hello, world! » pour tout le monde. Les paramètres nous permettent de rendre les fonctions plus flexibles et utiles.

Les **paramètres** servent d'emplacements réservés où vous pouvez insérer différentes valeurs chaque fois que vous utilisez la fonction. Ainsi, la même fonction peut traiter différentes informations à chaque appel.

Vous indiquez les paramètres entre parenthèses lorsque vous définissez votre fonction, en séparant les paramètres multiples par des virgules :

```javascript
function name(param, param2, param3) {

}
```

Chaque paramètre sert d'emplacement réservé : lorsque quelqu'un appelle votre fonction, cette personne fournit les valeurs réelles qui viendront occuper ces emplacements.

Modifions notre fonction de salutation pour qu'elle accepte le nom d'une personne :

```javascript
function displayGreeting(name) {
  const message = `Hello, ${name}!`;
  console.log(message);
}
```

Remarquez que nous utilisons des accents graves (`` ` ``) et `${}` pour insérer le nom directement dans notre message : cela s'appelle un littéral de gabarit, et c'est une façon très pratique de créer des chaînes de caractères en y intégrant des variables.

Nous pouvons maintenant transmettre n'importe quel nom lors de l'appel de notre fonction :

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher!" when run
```

JavaScript prend la chaîne `'Christopher'`, l'affecte au paramètre `name` et crée le message personnalisé « Hello, Christopher! »

```mermaid
flowchart LR
    A["🎯 Function Call"] --> B["📥 Parameters"]
    B --> C["⚙️ Function Body"]
    C --> D["📤 Result"]
    
    A1["displayGreeting('Alice')"] --> A
    B1["name = 'Alice'"] --> B
    C1["Template literal\n\`Hello, \${name}!\`"] --> C
    D1["'Hello, Alice!'"] --> D
    
    E["🔄 Parameter Types"] --> E1["Strings"]
    E --> E2["Numbers"]
    E --> E3["Booleans"]
    E --> E4["Objects"]
    E --> E5["Functions"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#f3e5f5
```

## Valeurs par défaut

Et si nous voulons rendre certains paramètres facultatifs ? C'est là que les valeurs par défaut sont utiles !

Imaginons que nous voulions permettre aux utilisateurs de personnaliser le mot de salutation, mais que nous souhaitions utiliser « Hello » par défaut s'ils n'en indiquent pas. Vous pouvez définir des valeurs par défaut à l'aide du signe égal, comme pour l'affectation d'une valeur à une variable :

```javascript
function displayGreeting(name, salutation='Hello') {
  console.log(`${salutation}, ${name}`);
}
```

Ici, `name` reste obligatoire, mais `salutation` possède une valeur de remplacement, `'Hello'`, si personne ne fournit une salutation différente.

Nous pouvons maintenant appeler cette fonction de deux façons différentes :

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher"

displayGreeting('Christopher', 'Hi');
// displays "Hi, Christopher"
```

Lors du premier appel, JavaScript utilise la valeur par défaut « Hello » puisque nous n'avons pas indiqué de salutation. Lors du second appel, il utilise notre « Hi » personnalisé. Cette flexibilité permet aux fonctions de s'adapter à différents scénarios.

### 🎛️ **Maîtrise des paramètres : rendre les fonctions flexibles**

**Vérifiez votre compréhension des paramètres :**
- Quelle est la différence entre un paramètre et un argument ?
- Pourquoi les valeurs par défaut sont-elles utiles dans la programmation du monde réel ?
- Pouvez-vous prédire ce qui se passe si vous transmettez plus d'arguments que de paramètres ?

```mermaid
stateDiagram-v2
    [*] --> NoParams: function greet() {}
    [*] --> WithParams: function greet(name) {}
    [*] --> WithDefaults: function greet(name, greeting='Hi') {}
    
    NoParams --> Static: Same output always
    WithParams --> Dynamic: Changes with input
    WithDefaults --> Flexible: Optional customization
    
    Static --> [*]
    Dynamic --> [*]
    Flexible --> [*]
    
    note right of WithDefaults
        Most flexible approach
        Backwards compatible
    end note
```

> **Conseil de pro** : Les paramètres par défaut rendent vos fonctions plus conviviales. Les utilisateurs peuvent commencer rapidement avec des valeurs par défaut pertinentes, tout en ayant la possibilité de les personnaliser au besoin !

## Valeurs de retour

Jusqu'à présent, nos fonctions ne faisaient qu'afficher des messages dans la console. Mais que faire si vous voulez qu'une fonction effectue un calcul et vous renvoie le résultat ?

C'est là qu'interviennent les **valeurs de retour**. Au lieu de simplement afficher quelque chose, une fonction peut vous renvoyer une valeur que vous pouvez stocker dans une variable ou utiliser dans d'autres parties de votre code.

Pour renvoyer une valeur, utilisez le mot-clé `return` suivi de ce que vous souhaitez renvoyer :

```javascript
return myVariable;
```

Voici un point important : lorsqu'une fonction rencontre une instruction `return`, elle cesse immédiatement son exécution et renvoie cette valeur à la personne qui l'a appelée.

Modifions notre fonction de salutation pour qu'elle renvoie le message au lieu de l'afficher :

```javascript
function createGreetingMessage(name) {
  const message = `Hello, ${name}`;
  return message;
}
```

Au lieu d'afficher la salutation, cette fonction crée maintenant le message et nous le renvoie.

Pour utiliser la valeur renvoyée, nous pouvons la stocker dans une variable comme n'importe quelle autre valeur :

```javascript
const greetingMessage = createGreetingMessage('Christopher');
```

`greetingMessage` contient maintenant « Hello, Christopher » et nous pouvons l'utiliser n'importe où dans notre code : pour l'afficher sur une page web, l'inclure dans un courriel ou la transmettre à une autre fonction.

```mermaid
flowchart TD
    A["🔧 Function Processing"] --> B{"return statement?"}
    B -->|Yes| C["📤 Return Value"]
    B -->|No| D["📭 Return undefined"]
    
    C --> E["💾 Store in Variable"]
    C --> F["🔗 Use in Expression"]
    C --> G["📞 Pass to Function"]
    
    D --> H["⚠️ Usually not useful"]
    
    I["📋 Return Value Uses"] --> I1["Calculate results"]
    I --> I2["Validate input"]
    I --> I3["Transform data"]
    I --> I4["Create objects"]
    
    style C fill:#e8f5e8
    style D fill:#ffebee
    style I fill:#e3f2fd
```

### 🔄 **Vérification des valeurs de retour : récupérer les résultats**

**Évaluez votre compréhension des valeurs de retour :**
- Que devient le code qui suit une instruction `return` dans une fonction ?
- Pourquoi est-il souvent préférable de renvoyer des valeurs plutôt que de simplement les afficher dans la console ?
- Une fonction peut-elle renvoyer différents types de valeurs (chaîne, nombre, booléen) ?

```mermaid
pie title "Common Return Value Types"
    "Strings" : 30
    "Numbers" : 25
    "Objects" : 20
    "Booleans" : 15
    "Arrays" : 10
```

> **Point essentiel** : Les fonctions qui renvoient des valeurs sont plus polyvalentes, car c'est à l'appelant de décider quoi faire du résultat. Votre code devient ainsi plus modulaire et réutilisable !

## Les fonctions comme paramètres d'autres fonctions

Des fonctions peuvent être transmises en tant que paramètres à d'autres fonctions. Bien que ce concept puisse sembler complexe au premier abord, c'est une fonctionnalité puissante qui permet des modèles de programmation flexibles.

Ce modèle est très courant lorsque vous voulez dire : « quand quelque chose se produit, fais ceci ». Par exemple : « quand le minuteur se termine, exécute ce code » ou « quand l'utilisateur clique sur le bouton, appelle cette fonction ».

Voyons `setTimeout`, une fonction intégrée qui attend un certain temps, puis exécute du code. Nous devons lui indiquer quel code exécuter : c'est le cas idéal pour lui transmettre une fonction !

Essayez ce code : un message s'affichera au bout de 3 secondes :

```javascript
function displayDone() {
  console.log('3 seconds has elapsed');
}
// timer value is in milliseconds
setTimeout(displayDone, 3000);
```

Remarquez que nous transmettons `displayDone` (sans parenthèses) à `setTimeout`. Nous n'appelons pas nous-mêmes la fonction : nous la confions à `setTimeout` en lui disant « appelle-la dans 3 secondes ».

### Fonctions anonymes

Parfois, vous avez besoin d'une fonction pour une seule tâche et ne souhaitez pas lui donner de nom. Réfléchissez : si vous n'utilisez une fonction qu'une seule fois, pourquoi encombrer votre code d'un nom supplémentaire ?

JavaScript vous permet de créer des **fonctions anonymes**, c'est-à-dire des fonctions sans nom que vous pouvez définir directement là où vous en avez besoin.

Voici comment réécrire notre exemple de minuteur à l'aide d'une fonction anonyme :

```javascript
setTimeout(function() {
  console.log('3 seconds has elapsed');
}, 3000);
```

Le résultat est le même, mais la fonction est définie directement dans l'appel à `setTimeout`, ce qui évite de devoir la déclarer séparément.

### Fonctions fléchées

JavaScript moderne propose une façon encore plus courte d'écrire des fonctions, appelée **fonctions fléchées**. Elles utilisent `=>` (qui ressemble à une flèche : vous voyez ?) et sont très populaires auprès des développeurs.

Les fonctions fléchées vous permettent d'omettre le mot-clé `function` et d'écrire un code plus concis.

Voici notre exemple de minuteur utilisant une fonction fléchée :

```javascript
setTimeout(() => {
  console.log('3 seconds has elapsed');
}, 3000);
```

`()` est l'endroit où se trouveraient les paramètres (vide dans ce cas), suivi de la flèche `=>`, puis du corps de la fonction entre accolades. Cette syntaxe plus concise offre les mêmes fonctionnalités.

```mermaid
flowchart LR
    A["📝 Function Styles"] --> B["Traditional"]
    A --> C["Arrow"]
    A --> D["Anonymous"]
    
    B --> B1["function name() {}"]
    B --> B2["Hoisted"]
    B --> B3["Named"]
    
    C --> C1["const name = () => {}"]
    C --> C2["Concise syntax"]
    C --> C3["Modern style"]
    
    D --> D1["function() {}"]
    D --> D2["No name"]
    D --> D3["One-time use"]
    
    E["⏰ When to Use"] --> E1["Traditional: Reusable functions"]
    E --> E2["Arrow: Short callbacks"]
    E --> E3["Anonymous: Event handlers"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Quand utiliser chaque approche

Quand faut-il utiliser chaque approche ? Voici une recommandation pratique : si vous utilisez la fonction plusieurs fois, donnez-lui un nom et définissez-la séparément. Si elle sert à un usage précis, envisagez une fonction anonyme. Les fonctions fléchées et la syntaxe traditionnelle sont toutes deux valides, même si les fonctions fléchées sont très répandues dans les bases de code JavaScript modernes.

### 🎨 **Maîtrise des styles de fonctions : choisir la bonne syntaxe**

**Vérifiez votre compréhension de la syntaxe :**
- Dans quels cas préféreriez-vous les fonctions fléchées à la syntaxe traditionnelle des fonctions ?
- Quel est le principal avantage des fonctions anonymes ?
- Pouvez-vous imaginer une situation où une fonction nommée serait préférable à une fonction anonyme ?

```mermaid
quadrantChart
    title Function Choice Decision Matrix
    x-axis Simple --> Complex
    y-axis One-time use --> Reusable
    quadrant-1 Arrow Functions
    quadrant-2 Named Functions
    quadrant-3 Anonymous Functions
    quadrant-4 Traditional Functions
    
    Event Handlers: [0.3, 0.2]
    Utility Functions: [0.7, 0.8]
    Callbacks: [0.2, 0.3]
    Class Methods: [0.8, 0.7]
    Mathematical Operations: [0.4, 0.6]
```

> **Tendance actuelle** : Les fonctions fléchées deviennent le choix par défaut de nombreux développeurs grâce à leur syntaxe concise, mais les fonctions traditionnelles ont toujours leur utilité !

---



## 🚀 Défi

Pouvez-vous expliquer en une phrase la différence entre les fonctions et les méthodes ? Essayez !

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Créez une bibliothèque utilitaire de fonctions mathématiques qui illustre différents concepts de fonctions abordés dans cette leçon, notamment les paramètres, les valeurs par défaut, les valeurs de retour et les fonctions fléchées.

**Consigne :** Créez un fichier JavaScript appelé `mathUtils.js` qui contient les fonctions suivantes :
1. Une fonction `add` qui prend deux paramètres et renvoie leur somme
2. Une fonction `multiply` avec des valeurs de paramètres par défaut (le deuxième paramètre vaut 1 par défaut)
3. Une fonction fléchée `square` qui prend un nombre et renvoie son carré
4. Une fonction `calculate` qui accepte une autre fonction comme paramètre et deux nombres, puis applique la fonction à ces nombres
5. Appelez chaque fonction avec des cas de test appropriés

Pour en savoir plus sur le [mode Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.

## Quiz après le cours
[Quiz après le cours](https://ff-quizzes.netlify.app/web/quiz/10)

## Révision et étude autonome

Il vaut la peine de [lire un peu plus sur les fonctions fléchées](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions), car elles sont de plus en plus utilisées dans les bases de code. Entraînez-vous à écrire une fonction, puis à la réécrire avec cette syntaxe.

## Devoir

[Amusons-nous avec les fonctions](assignment.md)

---

## 🧰 **Résumé de votre boîte à outils des fonctions JavaScript**

```mermaid
graph TD
    A["🎯 JavaScript Functions"] --> B["📋 Function Declaration"]
    A --> C["📥 Parameters"]
    A --> D["📤 Return Values"]
    A --> E["🎨 Modern Syntax"]
    
    B --> B1["function name() {}"]
    B --> B2["Descriptive naming"]
    B --> B3["Reusable code blocks"]
    
    C --> C1["Input data"]
    C --> C2["Default values"]
    C --> C3["Multiple parameters"]
    
    D --> D1["return statement"]
    D --> D2["Exit function"]
    D --> D3["Pass data back"]
    
    E --> E1["Arrow functions: () =>"]
    E --> E2["Anonymous functions"]
    E --> E3["Higher-order functions"]
    
    F["⚡ Key Benefits"] --> F1["Code reusability"]
    F --> F2["Better organization"]
    F --> F3["Easier testing"]
    F --> F4["Modular design"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Votre parcours vers la maîtrise des fonctions JavaScript

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Écrire une fonction simple qui renvoie votre nombre préféré
- [ ] Créer une fonction avec deux paramètres qui les additionne
- [ ] Essayer de convertir une fonction traditionnelle en syntaxe de fonction fléchée
- [ ] Faire le défi : expliquer la différence entre les fonctions et les méthodes

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Répondre au quiz de fin de leçon et revoir les notions qui prêtent à confusion
- [ ] Créer la bibliothèque d’utilitaires mathématiques du défi GitHub Copilot
- [ ] Créer une fonction qui utilise une autre fonction comme paramètre
- [ ] Vous entraîner à écrire des fonctions avec des paramètres par défaut
- [ ] Expérimenter avec les littéraux de gabarit dans les valeurs renvoyées par une fonction

### 📅 **Maîtrisez les fonctions en une semaine**
- [ ] Réaliser avec créativité le devoir « Fun with Functions »
- [ ] Refactoriser en fonctions réutilisables une partie du code répétitif que vous avez écrit
- [ ] Créer une petite calculatrice en utilisant uniquement des fonctions (sans variables globales)
- [ ] Vous entraîner aux fonctions fléchées avec des méthodes de tableau comme `map()` et `filter()`
- [ ] Créer une collection de fonctions utilitaires pour les tâches courantes
- [ ] Étudier les fonctions d’ordre supérieur et les concepts de programmation fonctionnelle

### 🌟 **Votre transformation en un mois**
- [ ] Maîtriser des concepts avancés sur les fonctions, comme les fermetures et la portée
- [ ] Créer un projet qui utilise largement la composition de fonctions
- [ ] Contribuer à des projets open source en améliorant la documentation des fonctions
- [ ] Enseigner à quelqu’un d’autre les fonctions et les différents styles de syntaxe
- [ ] Explorer les paradigmes de programmation fonctionnelle en JavaScript
- [ ] Créer une bibliothèque personnelle de fonctions réutilisables pour de futurs projets

### 🏆 **Bilan final du champion des fonctions**

**Célébrez votre maîtrise des fonctions :**
- Quelle est la fonction la plus utile que vous ayez créée jusqu’à présent ?
- En quoi l’apprentissage des fonctions a-t-il changé votre façon de penser l’organisation du code ?
- Quelle syntaxe de fonction préférez-vous et pourquoi ?
- Quel problème du monde réel résoudriez-vous en écrivant une fonction ?

```mermaid
journey
    title Your Function Confidence Evolution
    section Today
      Confused by Syntax: 3: You
      Understanding Basics: 4: You
      Writing Simple Functions: 5: You
    section This Week
      Using Parameters: 4: You
      Returning Values: 5: You
      Modern Syntax: 5: You
    section Next Month
      Function Composition: 5: You
      Advanced Patterns: 5: You
      Teaching Others: 5: You
```

> 🎉 **Vous maîtrisez l’un des concepts les plus puissants de la programmation !** Les fonctions sont les éléments constitutifs des programmes de plus grande envergure. Toutes les applications que vous créerez utiliseront des fonctions pour organiser, réutiliser et structurer le code. Vous comprenez maintenant comment regrouper la logique dans des composants réutilisables, ce qui fait de vous un programmeur plus efficace et plus performant. Bienvenue dans le monde de la programmation modulaire ! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->