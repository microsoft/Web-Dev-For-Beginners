# JavaScript-alapok: döntéshozatal

![JavaScript-alapok – döntéshozatal](../../../../translated_images/hu/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Sketchnote készítette: [Tomomi Imura](https://twitter.com/girlie_mac)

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

Elgondolkodtál már azon, hogyan hoznak okos döntéseket az alkalmazások? Például hogyan választja ki egy navigációs rendszer a leggyorsabb útvonalat, vagy hogyan dönti el egy termosztát, mikor kapcsolja be a fűtést? Ez a programozásban használt döntéshozatal alapvető fogalma.

Ahogy Charles Babbage analitikus gépét úgy tervezték, hogy a feltételektől függően különböző műveletsorokat hajtson végre, a modern JavaScript-programoknak is a körülmények változásától függően kell döntéseket hozniuk. Ez az elágazási és döntéshozatali képesség alakítja át a statikus kódot reszponzív, intelligens alkalmazásokká.

Ebben a leckében megtanulod, hogyan valósíthatsz meg feltételes logikát a programjaidban. Megismerkedünk a feltételes utasításokkal, az összehasonlító operátorokkal és a logikai kifejezésekkel, amelyek lehetővé teszik, hogy a kódod kiértékelje a helyzeteket, és megfelelően reagáljon rájuk.

## Előzetes kvíz

[Előzetes kvíz](https://ff-quizzes.netlify.app/web/quiz/11)

A döntéshozatal és a program végrehajtási folyamatának vezérlése a programozás alapvető elemei. Ez a szakasz azt mutatja be, hogyan vezérelheted JavaScript-programjaid végrehajtási útvonalát logikai értékekkel és feltételes logikával.

[![Döntéshozatal](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 Kattints a fenti képre a döntéshozatalról szóló videó megtekintéséhez.

> Ezt a leckét elvégezheted a [Microsoft Learn felületén](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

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

## Rövid ismétlés a logikai értékekről

Mielőtt megvizsgálnánk a döntéshozatalt, idézzük fel az előző leckéből a logikai értékeket. Ezeket George Boole matematikusról nevezték el, és bináris állapotokat jelölnek – vagy `true` vagy `false`. Nincs kétértelműség, nincs köztes állapot.

Ezek a bináris értékek minden számítási logika alapját képezik. A programod által hozott minden döntés végső soron egy logikai kiértékelésre vezethető vissza.

Logikai változókat létrehozni egyszerű:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Ez két változót hoz létre kifejezett logikai értékekkel.

✅ A Boole-féle logikai értékeket George Boole angol matematikusról, filozófusról és logikusról nevezték el (1815–1864).

## Összehasonlító operátorok és logikai értékek

A gyakorlatban ritkán állítasz be kézzel logikai értékeket. Ehelyett feltételek kiértékelésével állítod elő őket: „Nagyobb ez a szám annál?” vagy „Egyenlő ez a két érték?”

Az összehasonlító operátorok teszik lehetővé ezeket a kiértékeléseket. Összehasonlítják az értékeket, és az operandusok közötti kapcsolat alapján logikai eredményt adnak vissza.

| Jel | Leírás                                                                                                                                                   | Példa            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Kisebb mint**: Két értéket hasonlít össze, és visszaadja a `true` logikai típusú értéket, ha a bal oldali érték kisebb a jobb oldalinál                              | `5 < 6 // true`    |
| `<=`   | **Kisebb vagy egyenlő**: Két értéket hasonlít össze, és visszaadja a `true` logikai típusú értéket, ha a bal oldali érték kisebb vagy egyenlő a jobb oldalinál      | `5 <= 6 // true`   |
| `>`    | **Nagyobb mint**: Két értéket hasonlít össze, és visszaadja a `true` logikai típusú értéket, ha a bal oldali érték nagyobb a jobb oldalinál                         | `5 > 6 // false`   |
| `>=`   | **Nagyobb vagy egyenlő**: Két értéket hasonlít össze, és visszaadja a `true` logikai típusú értéket, ha a bal oldali érték nagyobb vagy egyenlő a jobb oldalinál | `5 >= 6 // false`  |
| `===`  | **Szigorú egyenlőség**: Két értéket hasonlít össze, és visszaadja a `true` logikai típusú értéket, ha a bal és a jobb oldali érték egyenlő ÉS azonos típusú.       | `5 === 6 // false` |
| `!==`  | **Egyenlőtlenség**: Két értéket hasonlít össze, és a szigorú egyenlőségi operátor által visszaadott logikai érték ellentétét adja vissza                                    | `5 !== 6 // true`  |

✅ Teszteld a tudásodat: írj be néhány összehasonlítást a böngésződ konzoljába. Meglep valamelyik visszaadott érték?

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

### 🧠 **Összehasonlítási tudáspróba: a logikai logika megértése**

**Teszteld, mennyire érted az összehasonlításokat:**
- Szerinted miért `===` (a szigorú egyenlőséget) részesítjük általában előnyben a `==` (laza egyenlőséggel)?
- Meg tudod jósolni, mit ad vissza a `5 === '5'` ? És mit a `5 == '5'`?
- Mi a különbség a `!==` és a `!=`?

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

> **Hasznos tipp**: Egyenlőségvizsgálathoz mindig a `===` és a `!==` operátort használd, kivéve, ha kifejezetten típuskonverzióra van szükséged. Így elkerülheted a váratlan viselkedést!

## If utasítás

Az `if` utasítás olyan, mintha kérdést tennél fel a kódodban: „Ha ez a feltétel igaz, akkor hajtsd végre ezt.” Valószínűleg ez a legfontosabb eszköz, amelyet a JavaScript-beli döntéshozatalhoz használni fogsz.

Így működik:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

A feltétel a zárójelek közé kerül, és ha `true`igaz `false`hamis

Gyakran használsz összehasonlító operátorokat ezeknek a feltételeknek a létrehozásához. Nézzünk egy gyakorlati példát:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Mivel a `1000 >= 800` eredménye `true`igaz!a blokkban lévő kód végrehajtódik, és megjeleníti a „Getting a new laptop” szöveget a konzolon.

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

## If..Else utasítás

De mi van, ha azt szeretnéd, hogy a programod mást tegyen, amikor a feltétel hamis? Erre való a `else` – ez olyan, mint egy tartalék terv.

Az `else` utasítással azt mondhatod: „Ha ez a feltétel nem igaz, helyette ezt a másik dolgot tedd.”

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

Mivel most a `500 >= 800` értéke `false`hamis `else` a JavaScript kihagyja az első blokkot, és helyette az!blokkot futtatja. A konzolon a „Can't afford a new laptop, yet” szöveget fogod látni.

✅ Teszteld a kód és a következő kód megértését a böngésző konzoljában való futtatással. Módosítsd a currentMoney és a laptopPrice változó értékét a visszaadott érték megváltoztatásához `console.log()`.

### 🎯 **If-else logikai próba: elágazási útvonalak**

**Mérd fel, mennyire érted a feltételes logikát:**
- Mi történik, ha a `currentMoney` pontosan egyenlő a `laptopPrice`?
- Tudsz mondani egy valós életből vett példát, amikor hasznos lehet az if-else logika?
- Hogyan bővítenéd ezt több árkategória kezelésére?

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

> **Fontos tudnivaló**: Az if-else biztosítja, hogy pontosan az egyik útvonal fusson le. Így a programod minden feltételre választ ad!

## Switch utasítás

Néha egy értéket több lehetőséggel kell összehasonlítanod. Bár több `if..else` utasítást is egymásba fűzhetnél, ez a megközelítés nehézkessé válik. A `switch` utasítás átláthatóbb szerkezetet kínál több különálló érték kezelésére.

Ez a koncepció a korai telefonközpontok mechanikus kapcsolórendszereire hasonlít – egy bemeneti érték határozza meg, hogy a végrehajtás melyik konkrét útvonalat követi.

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

Így épül fel:
- A JavaScript egyszer kiértékeli a kifejezést
- Végignézi az egyes `case` ágakat, hogy egyezést találjon
- Ha talál egyezést, végrehajtja az adott kódblokkot
- A `break` utasítás jelzi a JavaScriptnek, hogy álljon le, és lépjen ki a switch utasításból
- Ha egyik eset sem egyezik, a `default` blokk fut le (ha van ilyen)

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

Ebben a példában a JavaScript azt látja, hogy a `dayNumber` értéke `2`, megkeresi az egyező `case 2`ágat, a `dayName` értékét „Tuesday”-re állítja, majd kilép a switch utasításból. Az eredmény? A „Today is Tuesday” szöveg jelenik meg a konzolon.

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

✅ Teszteld a kód és a következő kód megértését a böngésző konzoljában való futtatással. Módosítsd az a változó értékét a visszaadott érték megváltoztatásához `console.log()`.

### 🔄 **Mesterfokon a switch utasítást: több lehetőség kezelése**

**Teszteld, mennyire érted a switch utasítást:**
- Mi történik, ha kihagysz egy `break` utasítást?
- Mikor használnád a `switch` utasítást több `if-else` utasítás helyett?
- Miért hasznos a `default` ág akkor is, ha úgy gondolod, minden lehetőséget lefedtél?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Bevált gyakorlat**: Akkor használd a `switch` utasítást, ha egy változót több konkrét értékkel hasonlítasz össze. A `if-else` utasítást tartományvizsgálatokhoz vagy összetett feltételekhez használd!

## Logikai operátorok és logikai értékek

Az összetett döntések gyakran több feltétel egyidejű kiértékelését igénylik. Ahogy a Boole-algebra lehetővé teszi a matematikusoknak logikai kifejezések kombinálását, a programozásban logikai operátorok kapcsolják össze a logikai feltételeket.

Ezek az operátorok egyszerű igaz/hamis kiértékelések kombinálásával tesznek lehetővé kifinomult feltételes logikát.

| Jel | Leírás                                                                                     | Példa                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **Logikai ÉS**: Két logikai kifejezést hasonlít össze. Igaz értéket ad vissza **csak** akkor, ha mindkét oldal igaz | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **Logikai VAGY**: Két logikai kifejezést hasonlít össze. Igaz értéket ad vissza, ha legalább az egyik oldal igaz     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **Logikai NEM**: Egy logikai kifejezés ellentétes értékét adja vissza                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Ezek az operátorok hasznos módokon teszik lehetővé a feltételek kombinálását:
- Az ÉS (`&&`) azt jelenti, hogy mindkét feltételnek igaznak kell lennie
- A VAGY (`||`) azt jelenti, hogy legalább az egyik feltételnek igaznak kell lennie  
- A NEM (`!`) az igaz értéket hamisra változtatja (és fordítva)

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

## Feltételek és döntések logikai operátorokkal

Nézzük meg ezeket a logikai operátorokat egy életszerűbb példán keresztül:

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

Ebben a példában kiszámítunk egy 20%-os kedvezményes árat (640), majd ellenőrizzük, hogy a rendelkezésre álló pénzünk fedezi-e a teljes VAGY a kedvezményes árat. Mivel a 600 eléri a 640-es kedvezményes ár küszöbét, a feltétel eredménye igaz.

### 🧮 **Logikai operátorok próbája: feltételek kombinálása**

**Teszteld, mennyire érted a logikai operátorokat:**
- A `A && B`kifejezésben mi történik, ha A hamis? Egyáltalán kiértékelődik B?
- Tudsz olyan helyzetet mondani, amikor mindhárom operátorra szükség lenne (&&, ||, !) egyszerre?
- Mi a különbség a `!user.isActive` és a `user.isActive !== true`?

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

> **Teljesítményre vonatkozó tipp**: A JavaScript „rövidzár-kiértékelést” használ: a `A && B`kifejezésben, ha A hamis, B kiértékelésére sor sem kerül. Használd ezt előnyödre!

### Negációs operátor

Néha könnyebb arra gondolni, amikor valami NEM igaz. Ahelyett például, hogy azt kérdeznéd: „Be van jelentkezve a felhasználó?”, megkérdezheted: „NINCS bejelentkezve a felhasználó?” A felkiáltójel (`!`) operátor megfordítja a logikát.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

A `!` operátor olyasmit jelent, hogy „az ellenkezője annak, hogy…” – ha valami `true`, `!` akkor `false`lesz, és fordítva.

### Ternáris kifejezések

Egyszerű feltételes értékadásokhoz a JavaScript a **ternáris operátort**. kínálja. Ezzel a tömör szintaxissal egyetlen sorban írhatsz feltételes kifejezést; hasznos, ha egy feltétel alapján két érték közül kell választanod.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Úgy olvasható, mint egy kérdés: „Igaz ez a feltétel? Ha igen, ezt az értéket használd. Ha nem, azt az értéket.”

Íme egy kézzelfoghatóbb példa:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Szánj egy percet arra, hogy néhányszor elolvasd ezt a kódot. Érted, hogyan működnek ezek az operátorok?

Ez a sor ezt jelenti: „Nagyobb a `firstNumber` mint `secondNumber`? Ha igen, tedd a `firstNumber` értéket a `biggestNumber`változóba. Ha nem, tedd a `secondNumber` értéket a `biggestNumber`."

változóba.” A ternáris operátor csak egy rövidebb módja a hagyományos `if..else` utasítás megírásának:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Mindkét megközelítés azonos eredményt ad. A ternáris operátor tömörebb, míg a hagyományos if-else szerkezet összetett feltételek esetén olvashatóbb lehet.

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



## 🚀 Kihívás

Készíts egy programot logikai operátorokkal, majd írd át ternáris kifejezéssel. Melyik szintaxist részesíted előnyben?

---

## GitHub Copilot Agent-kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Készíts átfogó jegyszámító programot, amely bemutatja a lecke több döntéshozatali koncepcióját, többek között az if-else utasításokat, a switch utasításokat, a logikai operátorokat és a ternáris kifejezéseket.

**Utasítás:** Írj egy JavaScript-programot, amely megkapja egy diák számszerű pontszámát (0-100) és a következő kritériumok alapján meghatározza az érdemjegyét:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: 60 alatt

Követelmények:
1. Használj if-else utasítást a betűjegy meghatározásához
2. Logikai operátorokkal ellenőrizd, hogy a tanuló átmegy-e (grade >= 60) ÉS kitüntetéses-e (grade >= 90)
3. Használj switch utasítást, hogy konkrét visszajelzést adj minden egyes betűjegyhez
4. Használj ternáris operátort annak meghatározásához, hogy a tanuló jogosult-e a következő kurzusra (grade >= 70)
5. Validáld a bemenetet annak biztosítására, hogy a pontszám 0 és 100 között legyen

Teszteld a programodat különböző pontszámokkal, beleértve a határeseteket, például 59, 60, 89, 90, valamint érvénytelen bemeneteket.

Tudj meg többet az [ügynökmódról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.


## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/12)

## Ismétlés és önálló tanulás

Olvass többet a felhasználó számára elérhető számos operátorról [az MDN-en](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Próbáld ki Josh Comeau nagyszerű [operátorkeresőjét](https://joshwcomeau.com/operator-lookup/)!

## Feladat

[Operátorok](assignment.md)

---

## 🧠 **A döntéshozatali eszköztárad összefoglalója**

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

## 🚀 JavaScript-döntéshozatali készségeid fejlődésének ütemterve

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Gyakorold az összehasonlító operátorokat a böngésződ konzoljában
- [ ] Írj egy egyszerű if-else utasítást, amely ellenőrzi az életkorodat
- [ ] Próbáld ki a kihívást: írj át egy if-else utasítást ternáris operátorral
- [ ] Teszteld, mi történik különböző „truthy” és „falsy” értékekkel

### 🎯 **Amit ezen az órán elérhetsz**
- [ ] Töltsd ki az óra utáni kvízt, és tekintsd át a zavaros fogalmakat
- [ ] Készítsd el a GitHub Copilot kihívás átfogó jegyszámító programját
- [ ] Készíts egyszerű döntési fát egy valós élethelyzethez (például annak kiválasztásához, hogy mit vegyél fel)
- [ ] Gyakorold több feltétel kombinálását logikai operátorokkal
- [ ] Kísérletezz switch utasításokkal különböző felhasználási esetekben

### 📅 **Egy hét a logika mesterszintű elsajátításáig**
- [ ] Készítsd el az operátorokkal kapcsolatos feladatot kreatív példákkal
- [ ] Készíts egy mini kvízalkalmazást különféle feltételes szerkezetek használatával
- [ ] Készíts űrlap-ellenőrzőt, amely több bemeneti feltételt is vizsgál
- [ ] Gyakorold Josh Comeau [operátorkeresőjének](https://joshwcomeau.com/operator-lookup/) feladatait
- [ ] Alakítsd át a meglévő kódot, hogy megfelelőbb feltételes szerkezeteket használjon
- [ ] Tanulmányozd a rövidzár-kiértékelést és annak teljesítményre gyakorolt hatásait

### 🌟 **Egy hónap alatt végbemenő átalakulásod**
- [ ] Sajátítsd el az összetett, egymásba ágyazott feltételeket, és őrizd meg a kód olvashatóságát
- [ ] Készíts alkalmazást kifinomult döntési logikával
- [ ] Járulj hozzá nyílt forráskódú projektekhez a meglévő projektek feltételes logikájának javításával
- [ ] Taníts meg valaki mást a különböző feltételes szerkezetekre, és arra, mikor melyiket érdemes használni
- [ ] Fedezd fel a feltételes logika funkcionális programozási megközelítéseit
- [ ] Készíts személyes útmutatót a feltételek bevált gyakorlatairól

### 🏆 **Végső bejelentkezés a döntéshozatal bajnokaként**

**Ünnepeld meg, hogy mesterien elsajátítottad a logikus gondolkodást:**
- Mi a legösszetettebb döntési logika, amit sikeresen megvalósítottál?
- Melyik feltételes szerkezet tűnik számodra a legtermészetesebbnek, és miért?
- Hogyan változtatta meg a logikai operátorok megismerése a problémamegoldási megközelítésedet?
- Milyen valós alkalmazás profitálna a kifinomult döntési logikából?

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

> 🧠 **Elsajátítottad a digitális döntéshozatal művészetét!** Minden interaktív alkalmazás feltételes logikára támaszkodik, hogy intelligensen reagáljon a felhasználói műveletekre és a változó körülményekre. Most már érted, hogyan gondolkodjanak, értékeljenek és válasszanak megfelelő válaszokat a programjaid. Ez a logikai alap minden dinamikus alkalmazás működését biztosítja, amelyet létrehozol! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->