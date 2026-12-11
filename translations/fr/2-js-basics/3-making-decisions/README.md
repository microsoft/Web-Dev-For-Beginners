# Bases de JavaScript : prendre des décisions

![Bases de JavaScript - Prendre des décisions](../../../../translated_images/fr/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Sketchnote de [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

Vous êtes-vous déjà demandé comment les applications prennent des décisions intelligentes ? Par exemple, comment un système de navigation choisit l'itinéraire le plus rapide ou comment un thermostat décide quand allumer le chauffage ? C'est le concept fondamental de la prise de décision en programmation.

Tout comme le moteur analytique de Charles Babbage a été conçu pour suivre différentes séquences d'opérations en fonction de conditions, les programmes JavaScript modernes doivent faire des choix en fonction de circonstances variables. Cette capacité à créer des embranchements et à prendre des décisions transforme le code statique en applications réactives et intelligentes.

Dans cette leçon, vous apprendrez à implémenter une logique conditionnelle dans vos programmes. Nous explorerons les instructions conditionnelles, les opérateurs de comparaison et les expressions logiques qui permettent à votre code d'évaluer des situations et d'y répondre de manière appropriée.

## Quiz avant la leçon

[Quiz avant la leçon](https://ff-quizzes.netlify.app/web/quiz/11)

La capacité à prendre des décisions et à contrôler le flux d'exécution d'un programme est un aspect fondamental de la programmation. Cette section explique comment contrôler le chemin d'exécution de vos programmes JavaScript à l'aide de valeurs booléennes et de logique conditionnelle.

[![Prendre des décisions](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Prendre des décisions")

> 🎥 Cliquez sur l'image ci-dessus pour regarder une vidéo sur la prise de décision.

> Vous pouvez suivre cette leçon sur [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon) !

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## Bref rappel sur les booléens

Avant d'explorer la prise de décision, revenons sur les valeurs booléennes de notre leçon précédente. Nommées d'après le mathématicien George Boole, ces valeurs représentent des états binaires : soit `true`, soit `false`. Il n'y a aucune ambiguïté, aucun juste milieu.

Ces valeurs binaires constituent le fondement de toute logique informatique. Chaque décision prise par votre programme se ramène finalement à une évaluation booléenne.

La création de variables booléennes est simple :

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Cela crée deux variables avec des valeurs booléennes explicites.

✅ Les booléens sont nommés d'après le mathématicien, philosophe et logicien anglais George Boole (1815–1864).

## Opérateurs de comparaison et booléens

En pratique, vous définirez rarement des valeurs booléennes manuellement. Vous les produirez plutôt en évaluant des conditions : « Ce nombre est-il supérieur à cet autre ? » ou « Ces valeurs sont-elles égales ? »

Les opérateurs de comparaison permettent ces évaluations. Ils comparent des valeurs et renvoient des résultats booléens selon la relation entre les opérandes.

| Symbole | Description                                                                                                                                                   | Exemple            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Inférieur à** : compare deux valeurs et renvoie le type de données booléen `true` si la valeur de gauche est inférieure à celle de droite                              | `5 < 6 // true`    |
| `<=`   | **Inférieur ou égal à** : compare deux valeurs et renvoie le type de données booléen `true` si la valeur de gauche est inférieure ou égale à celle de droite      | `5 <= 6 // true`   |
| `>`    | **Supérieur à** : compare deux valeurs et renvoie le type de données booléen `true` si la valeur de gauche est supérieure à celle de droite                         | `5 > 6 // false`   |
| `>=`   | **Supérieur ou égal à** : compare deux valeurs et renvoie le type de données booléen `true` si la valeur de gauche est supérieure ou égale à celle de droite | `5 >= 6 // false`  |
| `===`  | **Égalité stricte** : compare deux valeurs et renvoie le type de données booléen `true` si les valeurs de droite et de gauche sont égales ET sont du même type de données.       | `5 === 6 // false` |
| `!==`  | **Inégalité** : compare deux valeurs et renvoie la valeur booléenne opposée à celle que renverrait un opérateur d'égalité stricte                                    | `5 !== 6 // true`  |

✅ Vérifiez vos connaissances en écrivant quelques comparaisons dans la console de votre navigateur. Certaines des données renvoyées vous surprennent-elles ?

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **Vérification de la maîtrise des comparaisons : comprendre la logique booléenne**

**Testez votre compréhension des comparaisons :**
- Pourquoi pensez-vous que `===` (égalité stricte) est généralement préféré à `==` (égalité faible) ?
- Pouvez-vous prédire ce que renvoie `5 === '5'` ? Et `5 == '5'` ?
- Quelle est la différence entre `!==` et `!=` ?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> **Conseil de pro** : utilisez toujours `===` et `!==` pour les vérifications d'égalité, sauf si vous avez spécifiquement besoin d'une conversion de type. Cela évite les comportements inattendus !

## Instruction If

L'instruction `if` revient à poser une question dans votre code : « Si cette condition est vraie, alors fais ceci. » C'est probablement l'outil le plus important que vous utiliserez pour prendre des décisions en JavaScript.

Voici comment cela fonctionne :

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

La condition se trouve entre les parenthèses et, si elle est `true`, JavaScript exécute le code entre les accolades. Si elle est `false`, JavaScript ignore simplement tout ce bloc.

Vous utiliserez souvent des opérateurs de comparaison pour créer ces conditions. Voyons un exemple pratique :

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Puisque `1000 >= 800` s'évalue à `true`, le code à l'intérieur du bloc s'exécute et affiche « Getting a new laptop! » dans la console.

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## Instruction If..Else

Mais que faire si vous voulez que votre programme fasse autre chose lorsque la condition est fausse ? C'est là qu'intervient `else` : c'est comme avoir un plan de secours.

L'instruction `else` vous permet de dire : « Si cette condition n'est pas vraie, fais plutôt ceci. »

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

Comme `500 >= 800` est `false`, JavaScript ignore le premier bloc et exécute plutôt le bloc `else`. Vous verrez « Can't afford a new laptop, yet! » dans la console.

✅ Vérifiez votre compréhension de ce code et du code suivant en les exécutant dans la console d'un navigateur. Modifiez les valeurs des variables currentMoney et laptopPrice pour changer le `console.log()` renvoyé.

### 🎯 **Vérification de la logique If-Else : chemins de branchement**

**Évaluez votre compréhension de la logique conditionnelle :**
- Que se passe-t-il si `currentMoney` est exactement égal à `laptopPrice` ?
- Pouvez-vous imaginer un scénario réel où une logique if-else serait utile ?
- Comment pourriez-vous étendre cela pour gérer plusieurs tranches de prix ?

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> **Idée clé** : if-else garantit qu'un seul chemin est emprunté. Ainsi, votre programme répond toujours à chaque condition !

## Instruction Switch

Parfois, vous devez comparer une valeur à plusieurs options. Vous pourriez enchaîner plusieurs instructions `if..else`, mais cette approche devient difficile à gérer. L'instruction `switch` offre une structure plus claire pour traiter plusieurs valeurs distinctes.

Ce concept rappelle les systèmes de commutation mécaniques utilisés dans les premiers centraux téléphoniques : une valeur d'entrée détermine le chemin précis que suit l'exécution.

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

Voici comment sa structure fonctionne :
- JavaScript évalue l'expression une seule fois
- Il parcourt chaque `case` à la recherche d'une correspondance
- Lorsqu'il trouve une correspondance, il exécute ce bloc de code
- Le `break` indique à JavaScript de s'arrêter et de quitter le switch
- Si aucun cas ne correspond, il exécute le bloc `default` (si vous en avez un)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

Dans cet exemple, JavaScript constate que `dayNumber` est `2`, trouve le `case 2` correspondant, définit `dayName` sur « Tuesday », puis sort du switch. Le résultat ? « Today is Tuesday » s'affiche dans la console.

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ Vérifiez votre compréhension de ce code et du code suivant en les exécutant dans la console d'un navigateur. Modifiez la valeur de la variable a pour changer le `console.log()` renvoyé.

### 🔄 **Maîtriser l'instruction Switch : plusieurs options**

**Testez votre compréhension de switch :**
- Que se passe-t-il si vous oubliez une instruction `break` ?
- Quand utiliseriez-vous `switch` plutôt que plusieurs instructions `if-else` ?
- Pourquoi le cas `default` est-il utile, même si vous pensez avoir couvert toutes les possibilités ?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Bonne pratique** : utilisez `switch` lorsque vous comparez une variable à plusieurs valeurs précises. Utilisez `if-else` pour les vérifications de plages ou les conditions complexes !

## Opérateurs logiques et booléens

Les décisions complexes nécessitent souvent d'évaluer plusieurs conditions simultanément. Tout comme l'algèbre booléenne permet aux mathématiciens de combiner des expressions logiques, la programmation fournit des opérateurs logiques pour relier plusieurs conditions booléennes.

Ces opérateurs permettent de créer une logique conditionnelle sophistiquée en combinant de simples évaluations vrai/faux.

| Symbole | Description                                                                                     | Exemple                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **ET logique** : compare deux expressions booléennes. Renvoie vrai **uniquement** si les deux côtés sont vrais | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **OU logique** : compare deux expressions booléennes. Renvoie vrai si au moins un côté est vrai     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **NON logique** : renvoie la valeur opposée d'une expression booléenne                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Ces opérateurs permettent de combiner des conditions de manière utile :
- ET (`&&`) signifie que les deux conditions doivent être vraies
- OU (`||`) signifie qu'au moins une condition doit être vraie  
- NON (`!`) inverse vrai en faux (et vice versa)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## Conditions et décisions avec les opérateurs logiques

Voyons ces opérateurs logiques en action avec un exemple plus réaliste :

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

Dans cet exemple : nous calculons un prix avec une réduction de 20 % (640), puis vérifions si les fonds disponibles couvrent le prix total OU le prix réduit. Puisque 600 atteint le seuil du prix réduit de 640, la condition s'évalue à vrai.

### 🧮 **Vérification des opérateurs logiques : combiner des conditions**

**Testez votre compréhension des opérateurs logiques :**
- Dans l'expression `A && B`, que se passe-t-il si A est faux ? B est-il évalué malgré tout ?
- Pouvez-vous imaginer une situation où vous auriez besoin des trois opérateurs (&&, ||, !) à la fois ?
- Quelle est la différence entre `!user.isActive` et `user.isActive !== true` ?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> **Conseil de performance** : JavaScript utilise l'« évaluation à court-circuit » : dans `A && B`, si A est faux, B n'est même pas évalué. Profitez-en !

### Opérateur de négation

Parfois, il est plus facile de raisonner en se demandant quand quelque chose n'est PAS vrai. Au lieu de demander « L'utilisateur est-il connecté ? », vous pourriez demander « L'utilisateur n'est-il PAS connecté ? » L'opérateur du point d'exclamation (`!`) inverse la logique pour vous.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

L'opérateur `!` revient à dire « le contraire de... » : si quelque chose est `true`, `!` le rend `false`, et vice versa.

### Expressions ternaires

Pour les affectations conditionnelles simples, JavaScript propose l'**opérateur ternaire**. Cette syntaxe concise permet d'écrire une expression conditionnelle sur une seule ligne ; elle est utile lorsque vous devez attribuer l'une de deux valeurs en fonction d'une condition.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Cela se lit comme une question : « Cette condition est-elle vraie ? Si oui, utilise cette valeur. Sinon, utilise l'autre valeur. »

Voici un exemple plus concret :

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Prenez un instant pour lire plusieurs fois ce code. Comprenez-vous le fonctionnement de ces opérateurs ?

Voici ce que dit cette ligne : « `firstNumber` est-il supérieur à `secondNumber` ? Si oui, place `firstNumber` dans `biggestNumber`. Sinon, place `secondNumber` dans `biggestNumber`. »

L'opérateur ternaire est simplement une manière plus courte d'écrire cette instruction `if..else` traditionnelle :

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Les deux approches produisent des résultats identiques. L'opérateur ternaire est concis, tandis que la structure if-else traditionnelle peut être plus lisible pour les conditions complexes.

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 Défi

Créez un programme en utilisant d'abord des opérateurs logiques, puis réécrivez-le sous la forme d'une expression ternaire. Quelle syntaxe préférez-vous ?

---

## Défi GitHub Copilot Agent 🚀

Utilisez le mode Agent pour relever le défi suivant :

**Description :** Créez un calculateur de notes complet qui illustre plusieurs concepts de prise de décision de cette leçon, notamment les instructions if-else, les instructions switch, les opérateurs logiques et les expressions ternaires.

**Consigne :** Écrivez un programme JavaScript qui prend la note chiffrée d'un étudiant (0-100) et détermine sa note alphabétique selon les critères suivants :
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: Moins de 60

Exigences :
1. Utilisez une instruction if-else pour déterminer la note en lettres
2. Utilisez des opérateurs logiques pour vérifier si l'étudiant réussit (note >= 60) ET obtient une mention d'honneur (note >= 90)
3. Utilisez une instruction switch pour fournir des commentaires précis pour chaque note en lettres
4. Utilisez un opérateur ternaire pour déterminer si l'étudiant est admissible au cours suivant (note >= 70)
5. Incluez une validation de saisie pour vous assurer que le score est compris entre 0 et 100

Testez votre programme avec différents scores, y compris des cas limites comme 59, 60, 89, 90 et des saisies non valides.

Pour en savoir plus sur le [mode agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode), cliquez ici.


## Quiz de fin de cours

[Quiz de fin de cours](https://ff-quizzes.netlify.app/web/quiz/12)

## Révision et étude autonome

Pour en savoir plus sur les nombreux opérateurs à la disposition de l'utilisateur, consultez [MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Découvrez le remarquable [outil de recherche d'opérateurs](https://joshwcomeau.com/operator-lookup/) de Josh Comeau !

## Devoir

[Opérateurs](assignment.md)

---

## 🧠 **Résumé de votre boîte à outils de prise de décision**

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Votre parcours vers la maîtrise de la prise de décision en JavaScript

### ⚡ **Ce que vous pouvez faire dans les 5 prochaines minutes**
- [ ] Entraînez-vous aux opérateurs de comparaison dans la console de votre navigateur
- [ ] Écrivez une instruction if-else simple qui vérifie votre âge
- [ ] Essayez le défi : réécrivez une instruction if-else avec un opérateur ternaire
- [ ] Testez ce qui se passe avec différentes valeurs « truthy » et « falsy »

### 🎯 **Ce que vous pouvez accomplir en une heure**
- [ ] Répondez au quiz de fin de leçon et révisez les concepts qui vous semblent confus
- [ ] Créez le calculateur de notes complet proposé dans le défi GitHub Copilot
- [ ] Créez un arbre de décision simple pour une situation réelle (comme choisir quoi porter)
- [ ] Entraînez-vous à combiner plusieurs conditions avec des opérateurs logiques
- [ ] Expérimentez avec les instructions switch pour différents cas d'utilisation

### 📅 **Votre maîtrise de la logique en une semaine**
- [ ] Terminez le devoir sur les opérateurs en créant des exemples originaux
- [ ] Créez une mini-application de quiz à l'aide de diverses structures conditionnelles
- [ ] Créez un validateur de formulaire qui vérifie plusieurs conditions de saisie
- [ ] Entraînez-vous avec les exercices de l'[outil de recherche d'opérateurs](https://joshwcomeau.com/operator-lookup/) de Josh Comeau
- [ ] Refactorisez du code existant pour utiliser des structures conditionnelles plus adaptées
- [ ] Étudiez l'évaluation en court-circuit et ses conséquences sur les performances

### 🌟 **Votre transformation en un mois**
- [ ] Maîtrisez les conditions imbriquées complexes tout en préservant la lisibilité du code
- [ ] Créez une application avec une logique décisionnelle sophistiquée
- [ ] Contribuez à des projets open source en améliorant la logique conditionnelle de projets existants
- [ ] Expliquez à quelqu'un d'autre les différentes structures conditionnelles et quand utiliser chacune
- [ ] Découvrez les approches de la programmation fonctionnelle appliquées à la logique conditionnelle
- [ ] Créez un guide de référence personnel sur les bonnes pratiques liées aux conditions

### 🏆 **Bilan final du champion de la prise de décision**

**Célébrez votre maîtrise du raisonnement logique :**
- Quelle est la logique décisionnelle la plus complexe que vous ayez implémentée avec succès ?
- Quelle structure conditionnelle vous semble la plus naturelle, et pourquoi ?
- En quoi votre apprentissage des opérateurs logiques a-t-il modifié votre approche de la résolution de problèmes ?
- Quelle application réelle bénéficierait d'une logique décisionnelle sophistiquée ?

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **Vous maîtrisez l'art de la prise de décision numérique !** Chaque application interactive s'appuie sur la logique conditionnelle pour réagir intelligemment aux actions de l'utilisateur et aux changements de situation. Vous comprenez maintenant comment faire réfléchir vos programmes, évaluer les situations et choisir des réponses appropriées. Ces bases logiques alimenteront chaque application dynamique que vous créerez ! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->