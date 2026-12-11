# JavaScript-alapok: tömbök és ciklusok

![JavaScript-alapok – tömbök](../../../../translated_images/hu/webdev101-js-arrays.439d7528b8a29455.webp)
> Vázlatrajz: [Tomomi Imura](https://twitter.com/girlie_mac)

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

## Előzetes kvíz
[Előzetes kvíz](https://ff-quizzes.netlify.app/web/quiz/13)

Elgondolkodtál már azon, hogyan tartják számon a weboldalak a bevásárlókosár elemeit, vagy hogyan jelenítik meg az ismerőseid listáját? Ehhez tömbökre és ciklusokra van szükség. A tömbök olyan digitális tárolók, amelyek több információt is őriznek, a ciklusok pedig lehetővé teszik, hogy ismétlődő kód nélkül, hatékonyan dolgozzunk fel minden adatot.

Ez a két fogalom együtt alkotja a programokban történő adatkezelés alapját. Megtanulhatod, hogyan léphetsz túl az egyes lépések kézi leírásán, és hogyan készíthetsz olyan okos, hatékony kódot, amely gyorsan képes akár több száz vagy ezer elemet is feldolgozni.

A lecke végére megérted, hogyan végezhetsz el összetett adatfeldolgozási feladatokat mindössze néhány sor kóddal. Fedezzük fel ezeket az alapvető programozási fogalmakat.

[![Tömbök](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arrays")

[![Ciklusok](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Loops")

> 🎥 A tömbökről és ciklusokról szóló videókért kattints a fenti képekre.

> Ezt a leckét a [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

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

## Tömbök

Képzeld el a tömböket digitális irattartóként: ahelyett, hogy minden dokumentumot külön fiókban tárolnál, több kapcsolódó elemet is rendszerezhetsz egyetlen, strukturált tárolóban. A programozásban a tömbök segítségével több információt tárolhatsz egyetlen rendezett csomagban.

Akár fotógalériát készítesz, akár teendőlistát kezelsz, akár egy játékban követed a legmagasabb pontszámokat, a tömbök biztosítják az adatok rendszerezésének alapját. Nézzük meg, hogyan működnek.

✅ A tömbök mindenütt ott vannak! Tudsz mondani egy való életből vett példát tömbre, például egy napelemparkot?

### Tömbök létrehozása

Tömböt létrehozni nagyon egyszerű – csak szögletes zárójeleket kell használni!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**Mi történik itt?**
Ezekkel a szögletes zárójelekkel épp most hoztál létre egy üres tárolót `[]`. Képzeld el úgy, mint egy üres könyvtári polcot: készen áll arra, hogy elhelyezd rajta a rendszerezni kívánt könyveket.

A tömböt már kezdettől fogva feltöltheted kezdeti értékekkel is:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**Érdekességek:**
- Szöveget, számokat, sőt true/és false értékeket is tárolhatsz ugyanabban a tömbben
- Csak vesszővel válaszd el az elemeket – ilyen egyszerű!
- A tömbök tökéletesek a kapcsolódó információk egy helyen történő tárolására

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

### Tömbindexelés

Elsőre talán szokatlannak tűnhet, de a tömbök elemeinek számozása 0-val kezdődik, nem 1-gyel. Ez a nullától induló indexelés a számítógép memóriájának működésében gyökerezik – a programozási nyelvek, például a C korai időszaka óta bevett szokás. A tömb minden egyes helyének saját címértéke van, amelyet **indexnek**.

| Index | Érték | Leírás |
|-------|-------|-------------|
| 0 | „Csokoládé” | Első elem |
| 1 | „Eper” | Második elem |
| 2 | „Vanília” | Harmadik elem |
| 3 | „Pisztácia” | Negyedik elem |
| 4 | „Rocky Road” | Ötödik elem |

✅ Meglep, hogy a tömbök indexelése nullával kezdődik? Egyes programozási nyelvekben az indexek 1-től indulnak. Ennek érdekes története van, amelyről [a Wikipédián olvashatsz](https://en.wikipedia.org/wiki/Zero-based_numbering).

**Tömbelemek elérése:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**Nézzük meg, mi történik:**
- **A** szögletes zárójeles jelölés az indexszámmal együtt az elemek elérésére szolgál
- **Visszaadja** a tömb adott pozícióján tárolt értéket
- **A számozás** 0-tól indul, így az első elem indexe 0

**Tömbelemek módosítása:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**A fenti példában:**
- **módosítottuk** a 4-es indexű elemet: a „Rocky Road” helyett „Vajas pekándió” került oda
- **hozzáadtunk** egy új elemet, a „Cookie Dough”-t, az 5-ös indexhez
- **automatikusan megnöveltük** a tömb hosszát, amikor az aktuális tartományon túl adtunk hozzá elemet

### A tömb hossza és gyakori metódusai

A tömbök beépített tulajdonságokkal és metódusokkal rendelkeznek, amelyek sokkal könnyebbé teszik az adatokkal való munkát.

**A tömb hosszának meghatározása:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**Fontos tudnivalók:**
- **Visszaadja** a tömb elemeinek teljes számát
- **Automatikusan frissül** elemek hozzáadásakor vagy eltávolításakor
- **Dinamikus elemszámot biztosít** ami hasznos a ciklusoknál és az ellenőrzésnél

**Alapvető tömbmetódusok:**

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

**Ezeknek a metódusoknak a megértése:**
- **Hozzáad** elemeket a `push()` (végére) és a `unshift()` (elejére)
- **Eltávolít** elemeket a `pop()` (végéről) és az `shift()` (elejéről)
- **Megkeresi** az elemeket `indexOf()` és ellenőrzi, hogy léteznek-e `includes()`
- **Visszaad** hasznos értékeket, például az eltávolított elemeket vagy azok indexét

✅ Próbáld ki te is! Hozz létre és módosíts egy általad készített tömböt a böngésződ konzoljában.

### 🧠 **A tömbök alapjai – az adatok rendszerezése**

**Tedd próbára a tömbökről szerzett tudásodat:**
- Szerinted miért 0-tól indul a tömbök számozása 1 helyett?
- Mi történik, ha olyan indexet próbálsz elérni, amely nem létezik (például `arr[100]` egy 5 elemű tömbben)?
- Tudsz mondani három olyan valós életből vett helyzetet, amelyben hasznosak lennének a tömbök?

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

> **Gyakorlati tudnivaló**: A tömbök mindenütt jelen vannak a programozásban! A közösségi oldalak hírfolyamai, a bevásárlókosarak, a fotógalériák és a lejátszási listák dalai – a háttérben mind tömbök!

## Ciklusok

Gondolj Charles Dickens regényeinek híres büntetésére, amikor a diákoknak újra és újra sorokat kellett írniuk egy palatáblára. Képzeld el, hogy egyszerűen utasíthatnál valakit: „írd le ezt a mondatot 100-szor”, és a feladat automatikusan elkészülne. Pontosan ezt teszik a ciklusok a kódoddal.

A ciklusok olyanok, mint egy fáradhatatlan segítő, aki hibázás nélkül képes ismételni a feladatokat. Akár a bevásárlókosár minden elemét kell ellenőrizned, akár egy album összes fényképét kell megjelenítened, a ciklusok hatékonyan kezelik az ismétlést.

A JavaScript többféle ciklust kínál. Nézzük meg mindegyiket, és értsük meg, mikor érdemes használni őket.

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

### For ciklus

A `for` ciklus olyan, mint egy időzítő beállítása: pontosan tudod, hányszor szeretnéd, hogy valami megtörténjen. Jól rendszerezett és kiszámítható, ezért tökéletes tömbök feldolgozására vagy dolgok megszámlálására.

**A for ciklus felépítése:**

| Összetevő | Célja | Példa |
|-----------|---------|----------|
| **Inicializálás** | Beállítja a kezdőértéket | `let i = 0` |
| **Feltétel** | Meghatározza, hogy folytatódjon-e | `i < 10` |
| **Növelés** | Meghatározza, hogyan frissüljön az érték | `i++` |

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

**Lépésről lépésre, ez történik:**
- **Inicializálja** a számlálóváltozót `i` 0-ra a ciklus elején
- **Ellenőrzi** a feltételt `i < 10` minden iteráció előtt
- **Végrehajtja** a kódblokkot, ha a feltétel igaz
- **Növeli** `i` az értéket 1-gyel minden iteráció után a `i++`
- **Leáll** amikor a feltétel hamissá válik (amikor `i` eléri a 10-et)

✅ Futtasd ezt a kódot a böngésződ konzoljában. Mi történik, ha kis változtatásokat végzel a számlálón, a feltételen vagy az iterációs kifejezésen? Meg tudod fordítani a futását, hogy visszaszámlálást hozz létre?

### 🗓️ **A for ciklus mesterfokon – szabályozott ismétlés**

**Mérd fel, mennyire érted a for ciklusokat:**
- Mi a for ciklus három része, és melyik mire való?
- Hogyan járnál végig visszafelé egy tömbön?
- Mi történik, ha elfelejted a növelést (`i++`)?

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

> **Ciklusbölcsesség**: A for ciklusok tökéletesek, ha pontosan tudod, hányszor kell megismételni valamit. Tömbfeldolgozásnál ez a leggyakoribb választás!

### While ciklus

A `while` ciklus olyan, mintha azt mondanád: „folytasd, amíg...” – lehet, hogy nem tudod pontosan, hányszor fut le, de azt tudod, mikor kell leállnia. Tökéletes például arra, hogy addig kérj be adatot a felhasználótól, amíg meg nem adja a szükséges információt, vagy addig keress az adatok között, amíg meg nem találod, amit keresel.

**A while ciklus jellemzői:**
- **Addig folytatja** a végrehajtást, amíg a feltétel igaz
- **Kézi kezelést igényel** bármely számlálóváltozó esetében
- **Ellenőrzi** a feltételt minden iteráció előtt
- **Fennáll a veszélye** a végtelen ciklusnak, ha a feltétel soha nem válik hamissá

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

**Példák értelmezése:**
- **Kezeli** a számlálóváltozót `i` kézzel a ciklus törzsén belül
- **Növeli** a számláló értékét a végtelen ciklus elkerülése érdekében
- **Bemutat** egy gyakorlati példát felhasználói adatbevitellel és próbálkozásszám-korláttal
- **Tartalmaz** biztonsági mechanizmusokat a végtelen futás elkerülésére

### ♾️ **A while ciklus bölcs használata – feltételalapú ismétlés**

**Tedd próbára a while ciklusról szerzett tudásodat:**
- Mi a fő veszély a while ciklusok használatakor?
- Mikor választanál while ciklust for ciklus helyett?
- Hogyan kerülheted el a végtelen ciklusokat?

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

> **Első a biztonság**: A while ciklusok hatékonyak, de a feltételek gondos kezelését igénylik. Mindig gondoskodj arról, hogy a ciklus feltétele idővel hamissá váljon!

### Modern ciklusalternatívák

A JavaScript modern ciklusszintaxist is kínál, amely olvashatóbbá és kevésbé hibalehetőségessé teheti a kódot.

**For...of ciklus (ES6+):**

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

**A for...of legfontosabb előnyei:**
- **Megszünteti** az indexek kezelését és az eggyel való eltévesztésből adódó hibákat
- **Közvetlen hozzáférést biztosít** a tömb elemeihez
- **Javítja** a kód olvashatóságát, és csökkenti a szintaxis összetettségét

**forEach metódus:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**Amit a forEach metódusról tudni kell:**
- **Végrehajt** egy függvényt a tömb minden elemére
- **Átadja** paraméterként az elem értékét és az indexét is
- **Nem lehet** idő előtt leállítani (a hagyományos ciklusokkal ellentétben)
- **Visszatérési értéke** undefined (nem hoz létre új tömböt)

✅ Mikor választanál egy `for` ciklust egy `while` ciklus helyett? Hasonlítsd össze a két példát az [MDN ciklusokról és iterációról szóló útmutatójában](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). Melyiket választanád egy tömb minden elemének bejárásához?

### 🎨 **Modern ciklusszintaxis – az ES6 felkarolása+**

**Mérd fel, mennyire érted a modern JavaScriptet:**
- Milyen előnyei vannak a `for...of` a hagyományos for ciklusokkal szemben?
- Mikor választanád mégis a hagyományos for ciklust?
- Mi a különbség a `forEach` és a `map`?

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

> **Modern irányzat**: Az olyan ES6+ szintaxisok, mint a `for...of` és a `forEach` egyre inkább a tömbök bejárásának előnyben részesített módszerévé válnak, mert tisztábbak és kevesebb hibalehetőséget rejtenek!

## Ciklusok és tömbök

A tömbök és ciklusok kombinálásával hatékony adatfeldolgozás valósítható meg. Ez a párosítás számos programozási feladat alapja, a listák megjelenítésétől a statisztikák kiszámításáig.

**Hagyományos tömbfeldolgozás:**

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

**Nézzük meg az egyes megközelítéseket:**
- **A** tömb hosszának tulajdonságát használja a ciklus határának meghatározására
- **Eléri** az elemeket index alapján a hagyományos for ciklusokban
- **Közvetlen hozzáférést biztosít** az elemekhez a for...of ciklusokban
- **Feldolgoz** minden tömbelemet pontosan egyszer

**Gyakorlati példa adatfeldolgozásra:**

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

**Így működik ez a kód:**
- **Inicializálja** az összeget és a szélsőértékeket követő változókat
- **Feldolgoz** minden jegyet egyetlen hatékony ciklussal
- **Összegzi** az értékeket az átlag kiszámításához
- **Nyilvántartja** a legmagasabb és legalacsonyabb értékeket az iteráció során
- **Kiszámítja** a végső statisztikákat a ciklus befejezése után

✅ Kísérletezz a saját készítésű tömböd elemein való végighaladással a böngésződ konzoljában.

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

## GitHub Copilot Agent-kihívás 🚀

Az alábbi kihívás teljesítéséhez használd az Agent módot:

**Leírás:** Készíts átfogó adatfeldolgozó függvényt, amely tömbök és ciklusok kombinálásával elemez egy adathalmazt, és hasznos következtetéseket von le belőle.

**Utasítás:** Hozz létre egy `analyzeGrades` nevű függvényt, amely tanulói jegyek objektumainak tömbjét kapja meg (melynek minden eleme name és score tulajdonságot tartalmaz) és olyan objektumot ad vissza, amely statisztikákat tartalmaz, köztük a legmagasabb jegyet, a legalacsonyabb jegyet, az átlagjegyet, a sikeresen teljesítő tanulók számát (jegy >= 70)és az átlag feletti eredményt elérő tanulók nevének tömbjét. A megoldásban legalább két különböző ciklustípust használj.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

A JavaScript számos modern tömbmetódust kínál, amelyek bizonyos feladatoknál kiválthatják a hagyományos ciklusokat. Fedezd fel a következőket: [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter), valamint a [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**A kihívásod:** Refaktoráld a tanulói jegyeket kezelő példát legalább három különböző tömbmetódus használatával. Figyeld meg, mennyivel letisztultabb és olvashatóbb lesz a kód a modern JavaScript-szintaxissal.

## Előadás utáni kvíz
[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/14)


## Áttekintés és önálló tanulás

A JavaScript-tömbök számos metódussal rendelkeznek, amelyek rendkívül hasznosak az adatok kezeléséhez. [Olvass ezekről a metódusokról](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) és próbálj ki néhányat (például a push, pop, slice és splice metódusokat) egy általad létrehozott tömbön.

## Feladat

[Tömb bejárása](assignment.md)

---

## 📊 **A tömbökről és ciklusokról szóló összefoglalód**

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

## A tömbök és ciklusok mesterévé válásod ütemterve

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Hozz létre egy tömböt a kedvenc filmjeiddel, és kérd le belőle a megadott elemeket
- [ ] Írj egy for ciklust, amely 1-től 10-ig számol
- [ ] Próbáld ki az órán tanult modern tömbmetódusokkal kapcsolatos kihívást
- [ ] Gyakorold a tömbindexelést a böngésződ konzoljában

### 🎯 **Amit egy óra alatt elérhetsz**
- [ ] Töltsd ki az előadás utáni kvízt, és nézd át a nehéznek bizonyult témákat
- [ ] Készítsd el a GitHub Copilot-kihívás átfogó jegyelemzőjét
- [ ] Készíts egy egyszerű bevásárlókosarat, amelyhez elemeket adhatsz hozzá és amelyből eltávolíthatod őket
- [ ] Gyakorold az átalakítást a különböző ciklustípusok között
- [ ] Kísérletezz olyan tömbmetódusokkal, mint a `push`, `pop`, `slice`és `splice`

### 📅 **Egyhetes adatfeldolgozási kalandod**
- [ ] Egészítsd ki kreatív fejlesztésekkel a „Tömb bejárása” feladatot
- [ ] Készíts teendőlista-alkalmazást tömbök és ciklusok használatával
- [ ] Készíts egyszerű statisztikai számológépet számszerű adatokhoz
- [ ] Gyakorolj a következőkkel: [MDN-tömbmetódusok](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] Készíts fotógaléria- vagy zenelejátszófelületet
- [ ] Fedezd fel a funkcionális programozást a(z) `map`, `filter`és `reduce`

### 🌟 **Egy hónap alatt elért átalakulásod**
- [ ] Sajátítsd el a haladó tömbműveleteket és a teljesítményoptimalizálást
- [ ] Készíts teljes adatvizualizációs irányítópultot
- [ ] Járulj hozzá adatfeldolgozással foglalkozó nyílt forráskódú projektekhez
- [ ] Taníts meg valaki mást a tömbök és ciklusok használatára gyakorlati példákon keresztül
- [ ] Hozz létre újrafelhasználható adatfeldolgozó függvényekből álló személyes gyűjteményt
- [ ] Ismerkedj meg a tömbökre épülő algoritmusokkal és adatstruktúrákkal

### 🏆 **Végső adatfeldolgozó bajnokként való bejelentkezés**

**Ünnepeld meg, hogy mestere lettél a tömböknek és a ciklusoknak:**
- Melyik megtanult tömbművelet bizonyult a leghasznosabbnak a valós alkalmazásokban?
- Melyik ciklustípus használata tűnik a legtermészetesebbnek számodra, és miért?
- Hogyan változtatta meg az adatok rendszerezését az, hogy megértetted a tömbök és ciklusok működését?
- Milyen összetett adatfeldolgozási feladatot szeretnél legközelebb megoldani?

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

> 📦 **Feloldottad az adatok rendszerezésének és feldolgozásának erejét!** A tömbök és a ciklusok szinte minden alkalmazás alapját képezik, amelyet valaha készíteni fogsz. Az egyszerű listáktól az összetett adatelemzésig most már minden eszköz a rendelkezésedre áll az információk hatékony és elegáns kezeléséhez. Minden dinamikus weboldal, mobilalkalmazás és adatvezérelt alkalmazás ezekre az alapvető fogalmakra épül. Üdv az adatfeldolgozás skálázható világában! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->