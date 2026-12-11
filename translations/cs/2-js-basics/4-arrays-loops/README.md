# Základy JavaScriptu: pole a cykly

![Základy JavaScriptu – pole](../../../../translated_images/cs/webdev101-js-arrays.439d7528b8a29455.webp)
> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Arrays & Loops Adventure
    section Array Fundamentals
      Creating Arrays: 5: You
      Accessing Elements: 4: You
      Array Methods: 5: You
    section Loop Mastery
      For Loops: 4: You
      While Loops: 5: You
      Modern Syntax: 4: You
    section Data Processing
      Array + Loops: 5: You
      Real-world Applications: 4: You
      Performance Optimization: 5: You
```

## Kvíz před lekcí
[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/13)

Přemýšleli jste někdy nad tím, jak webové stránky sledují položky v nákupním košíku nebo zobrazují seznam vašich přátel? Právě k tomu slouží pole a cykly. Pole jsou jako digitální kontejnery, které uchovávají více informací, zatímco cykly vám umožňují efektivně pracovat se všemi těmito daty bez opakovaného psaní kódu.

Tyto dva koncepty společně tvoří základ pro práci s informacemi ve vašich programech. Naučíte se přejít od ručního vypisování každého jednotlivého kroku k tvorbě chytrého a efektivního kódu, který dokáže rychle zpracovat stovky, nebo dokonce tisíce položek.

Na konci této lekce budete vědět, jak zvládnout složité úlohy se zpracováním dat pomocí několika řádků kódu. Pojďme prozkoumat tyto základní programátorské koncepty.

[![Pole](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Pole")

[![Cykly](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Cykly")

> 🎥 Kliknutím na obrázky výše zobrazíte videa o polích a cyklech.

> Tuto lekci můžete absolvovat na [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Data Processing))
    Arrays
      Structure
        Square brackets syntax
        Zero-based indexing
        Dynamic sizing
      Operations
        push/pop
        shift/unshift
        indexOf/includes
      Types
        Numbers array
        Strings array
        Mixed types
    Loops
      For Loops
        Counting iterations
        Array processing
        Predictable flow
      While Loops
        Condition-based
        Unknown iterations
        User input
      Modern Syntax
        for...of
        forEach
        Functional methods
    Applications
      Data Analysis
        Statistics
        Filtering
        Transformations
      User Interfaces
        Lists
        Menus
        Galleries
```

## Pole

Představte si pole jako digitální kartotéku – místo ukládání jednoho dokumentu do každé zásuvky můžete uspořádat více souvisejících položek do jediného strukturovaného kontejneru. V programování vám pole umožňují uchovávat více informací v jednom uspořádaném celku.

Ať už vytváříte galerii fotografií, spravujete seznam úkolů nebo sledujete nejvyšší skóre ve hře, pole tvoří základ pro uspořádávání dat. Podívejme se, jak fungují.

✅ Pole jsou všude kolem nás! Napadá vás skutečný příklad pole, například pole solárních panelů?

### Vytváření polí

Vytvořit pole je velmi jednoduché – stačí použít hranaté závorky!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**Co se tu děje?**
Právě jste vytvořili prázdný kontejner pomocí hranatých závorek `[]`. Představte si ho jako prázdnou polici v knihovně – čeká, až na ni umístíte knihy, které chcete uspořádat.

Pole můžete rovnou na začátku naplnit také počátečními hodnotami:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**Zajímavosti:**
- Do stejného pole můžete ukládat text, čísla nebo dokonce hodnoty true/false
- Jednotlivé položky stačí oddělit čárkou – snadné!
- Pole se skvěle hodí k uchovávání souvisejících informací pohromadě

```mermaid
flowchart LR
    A["📦 Arrays"] --> B["Create [ ]"]
    A --> C["Store Multiple Items"]
    A --> D["Access by Index"]
    
    B --> B1["const arr = []"]
    B --> B2["const arr = [1,2,3]"]
    
    C --> C1["Numbers"]
    C --> C2["Strings"]
    C --> C3["Booleans"]
    C --> C4["Mixed Types"]
    
    D --> D1["arr[0] = first"]
    D --> D2["arr[1] = second"]
    D --> D3["arr[2] = third"]
    
    E["📊 Array Index"] --> E1["Index 0: First"]
    E --> E2["Index 1: Second"]
    E --> E3["Index 2: Third"]
    E --> E4["Index n-1: Last"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Indexování polí

Tady je něco, co se vám může zpočátku zdát neobvyklé: pole číslují své položky od 0, nikoli od 1. Toto indexování od nuly má původ ve způsobu, jakým funguje paměť počítače – jedná se o programátorskou konvenci již od počátků programovacích jazyků, jako je C. Každá pozice v poli má vlastní adresní číslo zvané **index**.

| Index | Hodnota | Popis |
|-------|-------|-------------|
| 0 | "Chocolate" | První prvek |
| 1 | "Strawberry" | Druhý prvek |
| 2 | "Vanilla" | Třetí prvek |
| 3 | "Pistachio" | Čtvrtý prvek |
| 4 | "Rocky Road" | Pátý prvek |

✅ Překvapuje vás, že pole začínají indexem nula? V některých programovacích jazycích začínají indexy hodnotou 1. S tím souvisí zajímavá historie, o které si můžete [přečíst na Wikipedii](https://en.wikipedia.org/wiki/Zero-based_numbering).

**Přístup k prvkům pole:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**Co se tu přesně děje:**
- K přístupu k prvkům **používá** zápis s hranatými závorkami a číslem indexu
- **Vrací** hodnotu uloženou na dané pozici v poli
- **Začíná** počítat od 0, takže první prvek má index 0

**Úprava prvků pole:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**Výše jsme:**
- **Změnili** prvek na indexu 4 z "Rocky Road" na "Butter Pecan"
- **Přidali** nový prvek "Cookie Dough" na index 5
- **Automaticky zvětšili** délku pole přidáním prvku za jeho současné hranice

### Délka polí a běžné metody

Pole mají vestavěné vlastnosti a metody, které výrazně usnadňují práci s daty.

**Zjištění délky pole:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**Důležité body k zapamatování:**
- **Vrací** celkový počet prvků v poli
- **Automaticky se aktualizuje**, když se prvky přidají nebo odeberou
- **Poskytuje** dynamický počet, užitečný pro cykly a ověřování

**Základní metody polí:**

```javascript
const fruits = ["apple", "banana", "orange"];

// Add elements
fruits.push("grape");           // Adds to end: ["apple", "banana", "orange", "grape"]
fruits.unshift("strawberry");   // Adds to beginning: ["strawberry", "apple", "banana", "orange", "grape"]

// Remove elements
const lastFruit = fruits.pop();        // Removes and returns "grape"
const firstFruit = fruits.shift();     // Removes and returns "strawberry"

// Find elements
const index = fruits.indexOf("banana"); // Returns 1 (position of "banana")
const hasApple = fruits.includes("apple"); // Returns true
```

**Jak těmto metodám rozumět:**
- **Přidává** prvky pomocí `push()` (na konec) a `unshift()` (na začátek)
- **Odebírá** prvky pomocí `pop()` (z konce) a `shift()` (ze začátku)
- **Vyhledává** prvky pomocí `indexOf()` a ověřuje jejich existenci pomocí `includes()`
- **Vrací** užitečné hodnoty, například odebrané prvky nebo indexy pozic

✅ Vyzkoušejte si to! Pomocí konzole prohlížeče vytvořte a upravujte vlastní pole.

### 🧠 **Ověření základů polí: uspořádání dat**

**Ověřte si, jak rozumíte polím:**
- Proč si myslíte, že pole začínají počítat od 0, a ne od 1?
- Co se stane, když se pokusíte přistoupit k neexistujícímu indexu (například `arr[100]` v poli s 5 prvky)?
- Napadají vás tři situace z reálného života, ve kterých by se pole hodila?

```mermaid
stateDiagram-v2
    [*] --> EmptyArray: const arr = []
    EmptyArray --> WithItems: Add elements
    WithItems --> Accessing: Use indexes
    Accessing --> Modifying: Change values
    Modifying --> Processing: Use methods
    
    WithItems --> WithItems: push(), unshift()
    Processing --> Processing: pop(), shift()
    
    note right of Accessing
        Zero-based indexing
        arr[0] = first element
    end note
    
    note right of Processing
        Built-in methods
        Dynamic operations
    end note
```

> **Poznatky z praxe**: Pole jsou v programování všude! Příspěvky na sociálních sítích, nákupní košíky, galerie fotografií, skladby v seznamech – to všechno jsou v zákulisí pole!

## Cykly

Vzpomeňte si na slavný trest z románů Charlese Dickense, při kterém žáci museli opakovaně psát řádky na břidlicovou tabulku. Představte si, že byste mohli někomu jednoduše říct „napiš tuto větu 100krát“ a ono by se to provedlo automaticky. Přesně to dělají cykly ve vašem kódu.

Cykly jsou jako neúnavný pomocník, který dokáže opakovat úkoly bez chyb. Ať už potřebujete zkontrolovat každou položku v nákupním košíku nebo zobrazit všechny fotografie v albu, cykly zvládnou opakování efektivně.

JavaScript nabízí několik typů cyklů, z nichž si můžete vybrat. Prozkoumejme každý z nich a zjistěme, kdy se hodí.

```mermaid
flowchart TD
    A["🔄 Loop Types"] --> B["For Loop"]
    A --> C["While Loop"]
    A --> D["For...of Loop"]
    A --> E["forEach Method"]
    
    B --> B1["Known iterations"]
    B --> B2["Counter-based"]
    B --> B3["for(init; condition; increment)"]
    
    C --> C1["Unknown iterations"]
    C --> C2["Condition-based"]
    C --> C3["while(condition)"]
    
    D --> D1["Modern ES6+"]
    D --> D2["Array iteration"]
    D --> D3["for(item of array)"]
    
    E --> E1["Functional style"]
    E --> E2["Array method"]
    E --> E3["array.forEach(callback)"]
    
    F["⏰ When to Use"] --> F1["For: Counting, indexes"]
    F --> F2["While: User input, searching"]
    F --> F3["For...of: Simple iteration"]
    F --> F4["forEach: Functional programming"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Cyklus for

Cyklus `for` je jako nastavení časovače – přesně víte, kolikrát se má něco stát. Je přehledný a předvídatelný, takže se skvěle hodí při práci s poli nebo když potřebujete něco počítat.

**Struktura cyklu for:**

| Část | Účel | Příklad |
|-----------|---------|----------|
| **Inicializace** | Nastavuje počáteční bod | `let i = 0` |
| **Podmínka** | Určuje, kdy pokračovat | `i < 10` |
| **Inkrementace** | Určuje, jak aktualizovat | `i++` |

```javascript
// Counting from 0 to 9
for (let i = 0; i < 10; i++) {
  console.log(`Count: ${i}`);
}

// More practical example: processing scores
const testScores = [85, 92, 78, 96, 88];
for (let i = 0; i < testScores.length; i++) {
  console.log(`Student ${i + 1}: ${testScores[i]}%`);
}
```

**Krok za krokem:**
- Na začátku **inicializuje** proměnnou čítače `i` na hodnotu 0
- Před každou iterací **kontroluje** podmínku `i < 10`
- Pokud je podmínka pravdivá, **provede** blok kódu
- Po každé iteraci **zvýší** `i` o 1 pomocí `i++`
- **Zastaví se**, když podmínka přestane platit (když `i` dosáhne hodnoty 10)

✅ Spusťte tento kód v konzoli prohlížeče. Co se stane, když mírně změníte čítač, podmínku nebo výraz iterace? Dokážete ho spustit pozpátku a vytvořit odpočítávání?

### 🗓️ **Ověření zvládnutí cyklu for: řízené opakování**

**Ověřte si, jak rozumíte cyklu for:**
- Jaké jsou tři části cyklu for a co každá z nich dělá?
- Jak byste prošli pole pozpátku?
- Co se stane, když zapomenete část pro inkrementaci (`i++`)?

```mermaid
flowchart TD
    A["🚀 Start For Loop"] --> B["Initialize: let i = 0"]
    B --> C{"Condition: i < array.length?"}
    C -->|true| D["Execute code block"]
    D --> E["Increment: i++"]
    E --> C
    C -->|false| F["✅ Exit loop"]
    
    G["📋 Common Patterns"] --> G1["for(let i=0; i<n; i++)"]
    G --> G2["for(let i=n-1; i>=0; i--)"]
    G --> G3["for(let i=0; i<arr.length; i+=2)"]
    
    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style G fill:#fff3e0
```

> **Moudrost o cyklech**: Cyklus for se skvěle hodí, když přesně víte, kolikrát potřebujete něco opakovat. Při zpracování polí se používá nejčastěji!

### Cyklus while

Cyklus `while` je jako pokyn „opakuj to, dokud…“ – možná nevíte přesně, kolikrát se spustí, ale víte, kdy má skončit. Skvěle se hodí například pro opakované vyžadování vstupu od uživatele, dokud neposkytne to, co potřebujete, nebo pro prohledávání dat, dokud nenajdete hledanou položku.

**Vlastnosti cyklu while:**
- **Pokračuje** v provádění, dokud je podmínka pravdivá
- **Vyžaduje** ruční správu případných proměnných čítače
- **Kontroluje** podmínku před každou iterací
- **Hrozí** nekonečnými cykly, pokud podmínka nikdy nepřestane platit

```javascript
// Basic counting example
let i = 0;
while (i < 10) {
  console.log(`While count: ${i}`);
  i++; // Don't forget to increment!
}

// More practical example: processing user input
let userInput = "";
let attempts = 0;
const maxAttempts = 3;

while (userInput !== "quit" && attempts < maxAttempts) {
  userInput = prompt(`Enter 'quit' to exit (attempt ${attempts + 1}):`);
  attempts++;
}

if (attempts >= maxAttempts) {
  console.log("Maximum attempts reached!");
}
```

**Jak těmto příkladům rozumět:**
- Ručně **spravuje** proměnnou čítače `i` uvnitř těla cyklu
- **Zvyšuje** hodnotu čítače, aby zabránil nekonečným cyklům
- **Ukazuje** praktické použití se vstupem od uživatele a omezením počtu pokusů
- **Zahrnuje** bezpečnostní mechanismy, které brání nekonečnému provádění

### ♾️ **Ověření znalostí o cyklu while: opakování na základě podmínky**

**Ověřte si, jak rozumíte cyklu while:**
- Jaké je hlavní riziko při používání cyklů while?
- Kdy byste dali přednost cyklu while před cyklem for?
- Jak můžete zabránit nekonečným cyklům?

```mermaid
flowchart LR
    A["🔄 While vs For"] --> B["While Loop"]
    A --> C["For Loop"]
    
    B --> B1["Unknown iterations"]
    B --> B2["Condition-driven"]
    B --> B3["User input, searching"]
    B --> B4["⚠️ Risk: infinite loops"]
    
    C --> C1["Known iterations"]
    C --> C2["Counter-driven"]
    C --> C3["Array processing"]
    C --> C4["✅ Safe: predictable end"]
    
    D["🛡️ Safety Tips"] --> D1["Always modify condition variable"]
    D --> D2["Include escape conditions"]
    D --> D3["Set maximum iteration limits"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
```

> **Bezpečnost především**: Cykly while jsou mocné, ale vyžadují pečlivou správu podmínek. Vždy se ujistěte, že vaše podmínka cyklu nakonec přestane platit!

### Moderní alternativy cyklů

JavaScript nabízí moderní zápis cyklů, díky kterému může být váš kód přehlednější a méně náchylný k chybám.

**Cyklus for...of (ES6+):**

```javascript
const colors = ["red", "green", "blue", "yellow"];

// Modern approach - cleaner and safer
for (const color of colors) {
  console.log(`Color: ${color}`);
}

// Compare with traditional for loop
for (let i = 0; i < colors.length; i++) {
  console.log(`Color: ${colors[i]}`);
}
```

**Hlavní výhody for...of:**
- **Odstraňuje** nutnost spravovat index a předchází možným chybám o jedna
- **Poskytuje** přímý přístup k prvkům pole
- **Zlepšuje** čitelnost kódu a snižuje složitost syntaxe

**Metoda forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**Co byste měli vědět o forEach:**
- **Spouští** funkci pro každý prvek pole
- **Předává** jako parametry hodnotu prvku i jeho index
- **Nelze ji** předčasně ukončit (na rozdíl od tradičních cyklů)
- **Vrací** hodnotu undefined (nevytváří nové pole)

✅ Kdy byste zvolili cyklus `for` místo cyklu `while`? Porovnejte oba příklady v [průvodci MDN cykly a iterací](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). Který byste zvolili pro procházení všech položek v poli?

### 🎨 **Ověření znalostí moderní syntaxe cyklů: využití ES6+**

**Ověřte si, jak rozumíte modernímu JavaScriptu:**
- Jaké výhody má `for...of` oproti tradičním cyklům for?
- Kdy byste i nadále dali přednost tradičním cyklům for?
- Jaký je rozdíl mezi `forEach` a `map`?

```mermaid
quadrantChart
    title Loop Selection Guide
    x-axis Traditional --> Modern
    y-axis Simple --> Complex
    quadrant-1 Modern Complex
    quadrant-2 Traditional Complex
    quadrant-3 Traditional Simple
    quadrant-4 Modern Simple
    
    Traditional For: [0.2, 0.7]
    While Loop: [0.3, 0.6]
    For...of: [0.8, 0.3]
    forEach: [0.9, 0.4]
    Array Methods: [0.8, 0.8]
```

> **Moderní trend**: Syntaxe ES6+ jako `for...of` a `forEach` se stává upřednostňovaným způsobem iterace přes pole, protože je přehlednější a méně náchylná k chybám!

## Cykly a pole

Kombinací polí a cyklů získáte výkonné možnosti zpracování dat. Toto spojení je základem mnoha programátorských úloh, od zobrazování seznamů až po výpočty statistik.

**Tradiční zpracování polí:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Classic for loop approach
for (let i = 0; i < iceCreamFlavors.length; i++) {
  console.log(`Flavor ${i + 1}: ${iceCreamFlavors[i]}`);
}

// Modern for...of approach
for (const flavor of iceCreamFlavors) {
  console.log(`Available flavor: ${flavor}`);
}
```

**Pojďme si vysvětlit jednotlivé přístupy:**
- **Používá** vlastnost délky pole k určení hranice cyklu
- V tradičních cyklech for **přistupuje** k prvkům podle indexu
- V cyklech for...of **poskytuje** přímý přístup k prvkům
- **Zpracuje** každý prvek pole právě jednou

**Praktický příklad zpracování dat:**

```javascript
const studentGrades = [85, 92, 78, 96, 88, 73, 89];
let total = 0;
let highestGrade = studentGrades[0];
let lowestGrade = studentGrades[0];

// Process all grades with a single loop
for (let i = 0; i < studentGrades.length; i++) {
  const grade = studentGrades[i];
  total += grade;
  
  if (grade > highestGrade) {
    highestGrade = grade;
  }
  
  if (grade < lowestGrade) {
    lowestGrade = grade;
  }
}

const average = total / studentGrades.length;
console.log(`Average: ${average.toFixed(1)}`);
console.log(`Highest: ${highestGrade}`);
console.log(`Lowest: ${lowestGrade}`);
```

**Jak tento kód funguje:**
- **Inicializuje** proměnné pro sledování součtu a krajních hodnot
- **Zpracuje** každou známku pomocí jediného efektivního cyklu
- **Sčítá** hodnoty pro výpočet průměru
- Během iterace **sleduje** nejvyšší a nejnižší hodnoty
- Po dokončení cyklu **vypočítá** konečné statistiky

✅ Vyzkoušejte si v konzoli prohlížeče procházení vlastního pole pomocí cyklu.

```mermaid
flowchart TD
    A["📦 Array Data"] --> B["🔄 Loop Processing"]
    B --> C["📈 Results"]
    
    A1["[85, 92, 78, 96, 88]"] --> A
    
    B --> B1["Calculate total"]
    B --> B2["Find min/max"]
    B --> B3["Count conditions"]
    B --> B4["Transform data"]
    
    C --> C1["Average: 87.8"]
    C --> C2["Highest: 96"]
    C --> C3["Passing: 5/5"]
    C --> C4["Letter grades"]
    
    D["⚡ Processing Patterns"] --> D1["Accumulation (sum)"]
    D --> D2["Comparison (min/max)"]
    D --> D3["Filtering (conditions)"]
    D --> D4["Mapping (transformation)"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#f3e5f5
```

---

## Výzva GitHub Copilot Agent 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Vytvořte komplexní funkci pro zpracování dat, která kombinuje pole a cykly, analyzuje datovou sadu a vytváří užitečné poznatky.

**Zadání:** Vytvořte funkci s názvem `analyzeGrades`, která přijímá pole objektů se známkami studentů (každý obsahuje vlastnosti name a score) a vrací objekt se statistikami zahrnujícími nejvyšší známku, nejnižší známku, průměrnou známku, počet studentů, kteří uspěli (score >= 70), a pole jmen studentů, jejichž známka je nadprůměrná. Ve svém řešení použijte alespoň dva různé typy cyklů.

Více informací o [režimu Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

JavaScript nabízí několik moderních metod polí, které lze u konkrétních úloh použít místo tradičních cyklů. Prozkoumejte [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) a [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**Vaše výzva:** Refaktorujte příklad se známkami studentů pomocí alespoň tří různých metod polí. Všimněte si, o kolik čistší a čitelnější je kód díky moderní syntaxi JavaScriptu.

## Kvíz po lekci
[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/14)


## Opakování a samostudium

Pole v JavaScriptu mají mnoho metod, které jsou mimořádně užitečné pro manipulaci s daty. [Přečtěte si o těchto metodách](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) a některé si vyzkoušejte (například push, pop, slice a splice) na poli, které sami vytvoříte.

## Zadání

[Procházení pole](assignment.md)

---

## 📊 **Shrnutí vaší sady nástrojů pro pole a cykly**

```mermaid
graph TD
    A["🎯 Arrays & Loops Mastery"] --> B["📦 Array Fundamentals"]
    A --> C["🔄 Loop Types"]
    A --> D["🔗 Data Processing"]
    A --> E["🎨 Modern Techniques"]
    
    B --> B1["Creation: [ ]"]
    B --> B2["Indexing: arr[0]"]
    B --> B3["Methods: push, pop"]
    B --> B4["Properties: length"]
    
    C --> C1["For: Known iterations"]
    C --> C2["While: Condition-based"]
    C --> C3["For...of: Direct access"]
    C --> C4["forEach: Functional"]
    
    D --> D1["Statistics calculation"]
    D --> D2["Data transformation"]
    D --> D3["Filtering & searching"]
    D --> D4["Real-time processing"]
    
    E --> E1["Arrow functions"]
    E --> E2["Method chaining"]
    E --> E3["Destructuring"]
    E --> E4["Template literals"]
    
    F["💡 Key Benefits"] --> F1["Efficient data handling"]
    F --> F2["Reduced code repetition"]
    F --> F3["Scalable solutions"]
    F --> F4["Cleaner syntax"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Časová osa vašeho mistrovství v polích a cyklech

### ⚡ **Co zvládnete během příštích 5 minut**
- [ ] Vytvořit pole svých oblíbených filmů a získat konkrétní prvky
- [ ] Napsat cyklus for, který počítá od 1 do 10
- [ ] Vyzkoušet výzvu s moderními metodami polí z lekce
- [ ] Procvičit si indexování polí v konzoli prohlížeče

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončit kvíz po lekci a zopakovat si náročné koncepty
- [ ] Vytvořit komplexní analyzátor známek z výzvy GitHub Copilot
- [ ] Vytvořit jednoduchý nákupní košík, do kterého lze přidávat a z něj odebírat položky
- [ ] Procvičit si převádění mezi různými typy cyklů
- [ ] Experimentovat s metodami polí, jako jsou `push`, `pop`, `slice` a `splice`

### 📅 **Vaše týdenní cesta zpracováním dat**
- [ ] Dokončit zadání „Procházení pole“ s kreativními vylepšeními
- [ ] Vytvořit aplikaci se seznamem úkolů pomocí polí a cyklů
- [ ] Vytvořit jednoduchou kalkulačku statistik pro číselná data
- [ ] Procvičit si práci s [metodami polí na MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] Vytvořit rozhraní galerie fotografií nebo hudebního playlistu
- [ ] Prozkoumat funkcionální programování pomocí `map`, `filter` a `reduce`

### 🌟 **Vaše měsíční proměna**
- [ ] Osvojit si pokročilé operace s poli a optimalizaci výkonu
- [ ] Vytvořit kompletní řídicí panel pro vizualizaci dat
- [ ] Přispívat do open-source projektů zaměřených na zpracování dat
- [ ] Naučit někoho dalšího pracovat s poli a cykly na praktických příkladech
- [ ] Vytvořit si vlastní knihovnu opakovaně použitelných funkcí pro zpracování dat
- [ ] Prozkoumat algoritmy a datové struktury založené na polích

### 🏆 **Závěrečné hodnocení šampiona ve zpracování dat**

**Oslavte své mistrovství v práci s poli a cykly:**
- Jaká operace s polem, kterou jste se naučili, je nejužitečnější pro aplikace z reálného světa?
- Který typ cyklu vám připadá nejpřirozenější a proč?
- Jak změnilo porozumění polím a cyklům váš přístup k organizaci dat?
- Jaký složitý úkol zpracování dat byste chtěli vyřešit příště?

```mermaid
journey
    title Your Data Processing Evolution
    section Today
      Array Confusion: 3: You
      Loop Basics: 4: You
      Index Understanding: 5: You
    section This Week
      Method Mastery: 4: You
      Efficient Processing: 5: You
      Modern Syntax: 5: You
    section Next Month
      Complex Algorithms: 5: You
      Performance Optimization: 5: You
      Teaching Others: 5: You
```

> 📦 **Odemkli jste sílu organizace a zpracování dat!** Pole a cykly jsou základem téměř každé aplikace, kterou kdy vytvoříte. Od jednoduchých seznamů až po komplexní analýzu dat máte nyní k dispozici nástroje pro efektivní a elegantní práci s informacemi. Každý dynamický web, mobilní aplikace i aplikace založená na datech se opírá o tyto základní koncepty. Vítejte ve světě škálovatelného zpracování dat! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->