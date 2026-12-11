# Základy JavaScriptu: Rozhodování

![Základy JavaScriptu – Rozhodování](../../../../translated_images/cs/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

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

Přemýšleli jste někdy, jak aplikace dělají chytrá rozhodnutí? Třeba jak navigační systém zvolí nejrychlejší trasu nebo jak termostat rozhodne, kdy zapnout topení? To je základní koncept rozhodování v programování.

Stejně jako byl Analytický stroj Charlese Babbage navržen tak, aby na základě podmínek postupoval podle různých posloupností operací, i moderní programy v JavaScriptu musí volit podle měnících se okolností. Právě tato schopnost větvit a rozhodovat se proměňuje statický kód v responzivní a inteligentní aplikace.

V této lekci se naučíte implementovat podmínkovou logiku ve svých programech. Prozkoumáme podmínkové příkazy, operátory porovnání a logické výrazy, které vašemu kódu umožní vyhodnocovat situace a vhodně na ně reagovat.

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/11)

Schopnost rozhodovat se a řídit tok programu je základním aspektem programování. Tato část se věnuje tomu, jak pomocí booleovských hodnot a podmínkové logiky řídit cestu vykonávání vašich programů v JavaScriptu.

[![Rozhodování](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Rozhodování")

> 🎥 Kliknutím na obrázek výše zobrazíte video o rozhodování.

> Tuto lekci můžete absolvovat na [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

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

## Stručné zopakování booleovských hodnot

Než se pustíme do rozhodování, zopakujme si booleovské hodnoty z předchozí lekce. Tyto hodnoty, pojmenované po matematikovi Georgei Booleovi, představují binární stavy – buď `true`, nebo `false`. Žádné nejasnosti ani něco mezi tím.

Tyto binární hodnoty tvoří základ veškeré výpočetní logiky. Každé rozhodnutí, které váš program učiní, se nakonec redukuje na booleovské vyhodnocení.

Vytváření booleovských proměnných je jednoduché:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Tím se vytvoří dvě proměnné s výslovně zadanými booleovskými hodnotami.

✅ Booleovské hodnoty jsou pojmenovány po anglickém matematikovi, filozofovi a logikovi Georgei Booleovi (1815–1864).

## Operátory porovnání a booleovské hodnoty

V praxi budete booleovské hodnoty nastavovat ručně jen zřídka. Místo toho je vytvoříte vyhodnocováním podmínek: „Je toto číslo větší než tamto?“ nebo „Jsou tyto hodnoty stejné?“

Operátory porovnání tato vyhodnocení umožňují. Porovnávají hodnoty a vracejí booleovské výsledky podle vztahu mezi operandy.

| Symbol | Popis                                                                                                                                                   | Příklad            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Menší než**: Porovná dvě hodnoty a vrátí booleovský datový typ `true`, pokud je hodnota na levé straně menší než hodnota na pravé straně                              | `5 < 6 // true`    |
| `<=`   | **Menší než nebo rovno**: Porovná dvě hodnoty a vrátí booleovský datový typ `true`, pokud je hodnota na levé straně menší než hodnota na pravé straně nebo se jí rovná      | `5 <= 6 // true`   |
| `>`    | **Větší než**: Porovná dvě hodnoty a vrátí booleovský datový typ `true`, pokud je hodnota na levé straně větší než hodnota na pravé straně                         | `5 > 6 // false`   |
| `>=`   | **Větší než nebo rovno**: Porovná dvě hodnoty a vrátí booleovský datový typ `true`, pokud je hodnota na levé straně větší než hodnota na pravé straně nebo se jí rovná | `5 >= 6 // false`  |
| `===`  | **Striktní rovnost**: Porovná dvě hodnoty a vrátí booleovský datový typ `true`, pokud jsou hodnoty na pravé a levé straně stejné A zároveň mají stejný datový typ.       | `5 === 6 // false` |
| `!==`  | **Nerovnost**: Porovná dvě hodnoty a vrátí opačnou booleovskou hodnotu, než jakou by vrátil operátor striktní rovnosti                                    | `5 !== 6 // true`  |

✅ Ověřte si své znalosti zadáním několika porovnání do konzole prohlížeče. Překvapí vás některý z vrácených výsledků?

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

### 🧠 **Ověření zvládnutí porovnávání: porozumění booleovské logice**

**Ověřte si, jak rozumíte porovnávání:**
- Proč si myslíte, že se `===` (striktní rovnost) obecně upřednostňuje před `==` (volná rovnost)?
- Dokážete předpovědět, co vrátí `5 === '5'`? A co `5 == '5'`?
- Jaký je rozdíl mezi `!==` a `!=`?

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

> **Tip od profíka**: Pro kontrolu rovnosti vždy používejte `===` a `!==`, pokud výslovně nepotřebujete převod typů. Předejdete tak neočekávanému chování!

## Příkaz if

Příkaz `if` je jako položit otázku v kódu. „Pokud je tato podmínka pravdivá, proveď tuto akci.“ Je to nejspíš nejdůležitější nástroj, který v JavaScriptu použijete při rozhodování.

Funguje to takto:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

Podmínka se zapisuje do závorek, a pokud je `true`, JavaScript spustí kód uvnitř složených závorek. Pokud je `false`, JavaScript celý blok jednoduše přeskočí.

K vytváření těchto podmínek budete často používat operátory porovnání. Podívejme se na praktický příklad:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Protože se `1000 >= 800` vyhodnotí jako `true`, kód uvnitř bloku se spustí a v konzoli zobrazí „Getting a new laptop!“.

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

## Příkaz if..else

Co když ale chcete, aby váš program při nepravdivé podmínce udělal něco jiného? Právě k tomu slouží `else` – je to jako mít záložní plán.

Příkaz `else` vám umožňuje říct: „Pokud tato podmínka neplatí, proveď místo toho něco jiného.“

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

Protože je nyní `500 >= 800` rovno `false`, JavaScript přeskočí první blok a místo něj spustí blok `else`. V konzoli se zobrazí „Can't afford a new laptop, yet!“.

✅ Ověřte si, jak rozumíte tomuto kódu i následujícímu kódu, spuštěním v konzoli prohlížeče. Změnou hodnot proměnných currentMoney a laptopPrice upravte vrácenou hodnotu `console.log()`.

### 🎯 **Ověření logiky if-else: větvení**

**Ověřte si, jak rozumíte podmínkové logice:**
- Co se stane, když se `currentMoney` přesně rovná `laptopPrice`?
- Napadá vás nějaká situace z reálného života, ve které by se hodila logika if-else?
- Jak byste ji mohli rozšířit tak, aby pracovala s více cenovými rozpětími?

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

> **Klíčový poznatek**: Příkaz if-else zajistí, že se provede právě jedna větev. Díky tomu váš program vždy zareaguje na každou podmínku!

## Příkaz switch

Někdy potřebujete porovnat jednu hodnotu s několika možnostmi. Můžete sice řetězit několik příkazů `if..else`, ale tento přístup se stává nepřehledným. Příkaz `switch` nabízí přehlednější strukturu pro práci s několika konkrétními hodnotami.

Tento koncept připomíná mechanické přepínací systémy používané v prvních telefonních ústřednách – jedna vstupní hodnota určuje, kterou konkrétní cestou bude vykonávání pokračovat.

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

Jeho struktura je následující:
- JavaScript vyhodnotí výraz jednou
- Prohledá jednotlivé případy `case` a hledá shodu
- Když najde shodu, spustí příslušný blok kódu
- Příkaz `break` říká JavaScriptu, aby se zastavil a ukončil příkaz switch
- Pokud se žádný případ neshoduje, spustí blok `default` (pokud jej máte)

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

V tomto příkladu JavaScript zjistí, že `dayNumber` je `2`, najde odpovídající případ `case 2`, nastaví `dayName` na hodnotu „Tuesday“ a poté příkaz switch ukončí. Výsledek? Do konzole se zapíše „Today is Tuesday“.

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

✅ Ověřte si, jak rozumíte tomuto kódu i následujícímu kódu, spuštěním v konzoli prohlížeče. Změnou hodnoty proměnné a upravte vrácenou hodnotu `console.log()`.

### 🔄 **Ověření zvládnutí příkazu switch: více možností**

**Ověřte si, jak rozumíte příkazu switch:**
- Co se stane, když zapomenete příkaz `break`?
- Kdy byste použili `switch` místo několika příkazů `if-else`?
- Proč je případ `default` užitečný, i když si myslíte, že jste zohlednili všechny možnosti?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Osvědčený postup**: Při porovnávání jedné proměnné s několika konkrétními hodnotami použijte `switch`. Pro kontroly rozsahů nebo složité podmínky použijte `if-else`!

## Logické operátory a booleovské hodnoty

Složitá rozhodnutí často vyžadují současné vyhodnocení několika podmínek. Stejně jako booleovská algebra umožňuje matematikům kombinovat logické výrazy, nabízí programování logické operátory, kterými lze propojit více booleovských podmínek.

Tyto operátory umožňují vytvářet propracovanou podmínkovou logiku kombinováním jednoduchých vyhodnocení pravdivosti či nepravdivosti.

| Symbol | Popis                                                                                     | Příklad                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **Logické AND**: Porovná dva booleovské výrazy. Vrátí hodnotu true **pouze**, pokud jsou obě strany pravdivé | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **Logické OR**: Porovná dva booleovské výrazy. Vrátí hodnotu true, pokud je pravdivá alespoň jedna strana     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **Logické NOT**: Vrátí opačnou hodnotu booleovského výrazu                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Tyto operátory umožňují užitečně kombinovat podmínky:
- AND (`&&`) znamená, že musí platit obě podmínky
- OR (`||`) znamená, že musí platit alespoň jedna podmínka  
- NOT (`!`) obrátí true na false (a naopak)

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

## Podmínky a rozhodování s logickými operátory

Podívejme se na tyto logické operátory v praxi na realističtějším příkladu:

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

V tomto příkladu vypočítáme cenu po 20% slevě (640) a poté vyhodnotíme, zda naše dostupné prostředky pokrývají plnou cenu NEBO cenu po slevě. Protože 600 splňuje hranici zlevněné ceny 640, podmínka se vyhodnotí jako pravdivá.

### 🧮 **Ověření logických operátorů: kombinování podmínek**

**Ověřte si, jak rozumíte logickým operátorům:**
- Co se stane ve výrazu `A && B`, pokud je A nepravdivé? Vyhodnotí se vůbec B?
- Napadá vás situace, ve které byste potřebovali použít všechny tři operátory (&&, ||, !) společně?
- Jaký je rozdíl mezi `!user.isActive` a `user.isActive !== true`?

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

> **Tip pro výkon**: JavaScript používá „vyhodnocování se zkráceným obvodem“ – v `A && B` se B při nepravdivém A vůbec nevyhodnotí. Využijte toho!

### Operátor negace

Někdy je jednodušší zamyslet se nad tím, kdy něco NEPLATÍ. Místo otázky „Je uživatel přihlášen?“ se můžete například chtít zeptat „NENÍ uživatel přihlášen?“ Operátor vykřičníku (`!`) za vás logiku obrátí.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

Operátor `!` je jako říct „opak…“ – pokud je něco `true`, operátor `!` z toho udělá `false` a naopak.

### Ternární výrazy

Pro jednoduché podmíněné přiřazení nabízí JavaScript **ternární operátor**. Tato stručná syntaxe umožňuje zapsat podmínkový výraz na jednom řádku a hodí se, když potřebujete na základě podmínky přiřadit jednu ze dvou hodnot.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Čte se jako otázka: „Je tato podmínka pravdivá? Pokud ano, použij tuto hodnotu. Pokud ne, použij tamtu.“

Níže je názornější příklad:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Věnujte chvíli tomu, abyste si tento kód několikrát přečetli. Rozumíte tomu, jak tyto operátory fungují?

Tento řádek říká: „Je `firstNumber` větší než `secondNumber`? Pokud ano, přiřaď `firstNumber` do `biggestNumber`. Pokud ne, přiřaď `secondNumber` do `biggestNumber`.“

Ternární operátor je jen kratší způsob zápisu tradičního příkazu `if..else`:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Oba přístupy vedou ke stejným výsledkům. Ternární operátor nabízí stručnější zápis, zatímco tradiční struktura if-else může být u složitých podmínek čitelnější.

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



## 🚀 Výzva

Vytvořte program nejprve pomocí logických operátorů a potom jej přepište s použitím ternárního výrazu. Který zápis preferujete?

---

## Výzva GitHub Copilot Agent 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Vytvořte komplexní kalkulačku známek, která předvede několik konceptů rozhodování z této lekce, včetně příkazů if-else, příkazů switch, logických operátorů a ternárních výrazů.

**Zadání:** Napište program v JavaScriptu, který přijme číselné skóre studenta (0–100) a podle následujících kritérií určí jeho známku ve formě písmene:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: Méně než 60

Požadavky:
1. Pomocí příkazu if-else určete písmennou známku
2. Pomocí logických operátorů ověřte, zda student prospěl (grade >= 60) A ZÁROVEŇ má vyznamenání (grade >= 90)
3. Pomocí příkazu switch poskytněte konkrétní zpětnou vazbu pro každou písmennou známku
4. Pomocí ternárního operátoru určete, zda student může pokračovat do dalšího kurzu (grade >= 70)
5. Zahrňte validaci vstupu, která zajistí, že skóre je mezi 0 a 100

Otestujte program s různými skóre, včetně hraničních případů, jako jsou 59, 60, 89, 90, a neplatných vstupů.

Více o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) se dozvíte zde.


## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/12)

## Opakování a samostudium

Přečtěte si více o mnoha operátorech dostupných uživatelům [na MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Projděte si skvělý Joshův Comeauův [přehled operátorů](https://joshwcomeau.com/operator-lookup/)!

## Zadání

[Operátory](assignment.md)

---

## 🧠 **Shrnutí vaší sady nástrojů pro rozhodování**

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

## 🚀 Časová osa vašeho mistrovství v rozhodování v JavaScriptu

### ⚡ **Co zvládnete během příštích 5 minut**
- [ ] Procvičte si porovnávací operátory v konzoli prohlížeče
- [ ] Napište jednoduchý příkaz if-else, který ověří váš věk
- [ ] Vyzkoušejte výzvu: přepište příkaz if-else pomocí ternárního operátoru
- [ ] Otestujte, co se stane s různými pravdivými a nepravdivými hodnotami

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Vyplňte kvíz po lekci a zopakujte si všechny nejasné pojmy
- [ ] Vytvořte komplexní kalkulačku známek z výzvy GitHub Copilot
- [ ] Vytvořte jednoduchý rozhodovací strom pro situaci z reálného života (například výběr oblečení)
- [ ] Procvičte si kombinování více podmínek pomocí logických operátorů
- [ ] Experimentujte s příkazy switch pro různé případy použití

### 📅 **Týdenní cesta k mistrovství v logice**
- [ ] Vypracujte zadání o operátorech a doplňte kreativní příklady
- [ ] Vytvořte malou kvízovou aplikaci s použitím různých podmíněných struktur
- [ ] Vytvořte validátor formuláře, který kontroluje více vstupních podmínek
- [ ] Procvičte si cvičení z [přehledu operátorů](https://joshwcomeau.com/operator-lookup/) od Joshe Comeaua
- [ ] Refaktorujte stávající kód a použijte vhodnější podmíněné struktury
- [ ] Prostudujte vyhodnocování zkráceným zápisem a jeho dopady na výkon

### 🌟 **Vaše měsíční proměna**
- [ ] Zvládněte složité vnořené podmínky a zachovejte čitelnost kódu
- [ ] Vytvořte aplikaci se sofistikovanou rozhodovací logikou
- [ ] Přispějte do open source projektů vylepšením podmíněné logiky ve stávajících projektech
- [ ] Vysvětlete někomu jinému různé podmíněné struktury a kdy kterou použít
- [ ] Prozkoumejte přístupy funkcionálního programování k podmíněné logice
- [ ] Vytvořte si vlastní příručku osvědčených postupů pro podmínky

### 🏆 **Závěrečné ohlédnutí mistra rozhodování**

**Oslavte své mistrovství v logickém uvažování:**
- Jakou nejsložitější rozhodovací logiku jste úspěšně implementovali?
- Která podmíněná struktura vám připadá nejpřirozenější a proč?
- Jak učení o logických operátorech změnilo váš přístup k řešení problémů?
- Které aplikaci z reálného světa by prospěla sofistikovaná rozhodovací logika?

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

> 🧠 **Ovládli jste umění digitálního rozhodování!** Každá interaktivní aplikace se spoléhá na podmíněnou logiku, aby inteligentně reagovala na akce uživatelů a měnící se podmínky. Nyní rozumíte tomu, jak nechat své programy přemýšlet, vyhodnocovat a volit vhodné reakce. Tento logický základ bude pohánět každou dynamickou aplikaci, kterou vytvoříte! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->