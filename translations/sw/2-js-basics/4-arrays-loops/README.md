# Misingi ya JavaScript: Safu na Vitanzi

![Misingi ya JavaScript - Safu](../../../../translated_images/sw/webdev101-js-arrays.439d7528b8a29455.webp)
> Mchoro wa sketchnote na [Tomomi Imura](https://twitter.com/girlie_mac)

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

## Jaribio la Kabla ya Somo
[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/13)

Umewahi kujiuliza jinsi tovuti zinavyofuatilia bidhaa kwenye kikapu cha ununuzi au kuonyesha orodha ya marafiki zako? Hapo ndipo safu na vitanzi vinapohusika. Safu ni kama vyombo vya kidijitali vinavyohifadhi vipande vingi vya taarifa, huku vitanzi vikikusaidia kufanyia kazi data yote hiyo kwa ufanisi bila kurudia msimbo.

Kwa pamoja, dhana hizi mbili ndizo msingi wa kushughulikia taarifa katika programu zako. Utajifunza kuacha kuandika kila hatua moja moja na badala yake kuunda msimbo mahiri na bora unaoweza kuchakata mamia au hata maelfu ya vipengee kwa haraka.

Mwishoni mwa somo hili, utaelewa jinsi ya kutekeleza kazi changamano za data kwa kutumia mistari michache tu ya msimbo. Hebu tuchunguze dhana hizi muhimu za upangaji programu.

[![Safu](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Safu")

[![Vitanzi](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Vitanzi")

> 🎥 Bofya picha zilizo hapo juu ili kutazama video kuhusu safu na vitanzi.

> Unaweza kujifunza somo hili kwenye [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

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

## Safu

Fikiria safu kama kabati la kidijitali la kuhifadhia faili — badala ya kuhifadhi hati moja katika kila droo, unaweza kupanga vipengee vingi vinavyohusiana kwenye chombo kimoja chenye mpangilio. Katika istilahi za upangaji programu, safu hukuwezesha kuhifadhi vipande vingi vya taarifa katika kifurushi kimoja kilichopangwa.

Iwe unaunda ghala la picha, unasimamia orodha ya mambo ya kufanya, au unafuatilia alama za juu katika mchezo, safu ndizo msingi wa kupanga data. Hebu tuone jinsi zinavyofanya kazi.

✅ Safu zipo kila mahali! Je, unaweza kufikiria mfano wa safu katika maisha halisi, kama vile safu ya paneli za nishati ya jua?

### Kuunda Safu

Kuunda safu ni rahisi sana — tumia tu mabano ya mraba!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**Nini kinaendelea hapa?**
Umeunda chombo tupu kwa kutumia mabano hayo ya mraba `[]`. Fikiria kama rafu tupu ya maktaba — iko tayari kuhifadhi vitabu vyovyote unavyotaka kupanga hapo.

Unaweza pia kujaza safu yako kwa thamani za mwanzo tangu mwanzo:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**Mambo mazuri ya kuzingatia:**
- Unaweza kuhifadhi maandishi, nambari, au hata thamani za kweli/siyo kweli katika safu moja
- Tenganisha tu kila kipengee kwa koma — rahisi!
- Safu ni bora kwa kuweka taarifa zinazohusiana pamoja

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

### Kuorodhesha Vipengee vya Safu

Hili linaweza kuonekana lisilo la kawaida mwanzoni: safu huanza kuhesabu vipengee vyake kuanzia 0, si 1. Uorodheshaji huu unaoanza sifuri unatokana na jinsi kumbukumbu ya kompyuta inavyofanya kazi — umekuwa utaratibu wa upangaji programu tangu siku za mwanzo za lugha za kompyuta kama C. Kila nafasi kwenye safu hupata nambari yake ya anwani inayoitwa **index**.

| Index | Thamani | Maelezo |
|-------|-------|-------------|
| 0 | "Chokoleti" | Kipengee cha kwanza |
| 1 | "Strawberi" | Kipengee cha pili |
| 2 | "Vanila" | Kipengee cha tatu |
| 3 | "Pistachio" | Kipengee cha nne |
| 4 | "Rocky Road" | Kipengee cha tano |

✅ Je, inakushangaza kwamba safu huanza kwenye index sifuri? Katika baadhi ya lugha za upangaji programu, index huanza na 1. Kuna historia ya kuvutia kuhusu jambo hili, ambayo unaweza [kuisoma kwenye Wikipedia](https://en.wikipedia.org/wiki/Zero-based_numbering).

**Kufikia Vipengee vya Safu:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**Maelezo ya kinachotokea hapa:**
- **Hutumia** mabano ya mraba pamoja na nambari ya index ili kufikia vipengee
- **Hurejesha** thamani iliyohifadhiwa kwenye nafasi hiyo mahususi katika safu
- **Huanza** kuhesabu kuanzia 0, hivyo index ya kipengee cha kwanza ni 0

**Kurekebisha Vipengee vya Safu:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**Katika mfano ulio hapo juu, tumefanya yafuatayo:**
- **Tumerekebisha** kipengee kwenye index 4 kutoka "Rocky Road" hadi "Butter Pecan"
- **Tumeongeza** kipengee kipya "Cookie Dough" kwenye index 5
- **Tumepanua** urefu wa safu kiotomatiki tulipoongeza kipengee nje ya mipaka ya sasa

### Urefu wa Safu na Mbinu za Kawaida

Safu zina sifa na mbinu zilizojengewa ndani zinazorahisisha zaidi kufanya kazi na data.

**Kupata Urefu wa Safu:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**Mambo muhimu ya kukumbuka:**
- **Hurejesha** jumla ya idadi ya vipengee katika safu
- **Hujisasisha** kiotomatiki vipengee vinapoongezwa au kuondolewa
- **Hutoa** hesabu inayobadilika na kusaidia katika vitanzi na uthibitishaji

**Mbinu Muhimu za Safu:**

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

**Kuelewa mbinu hizi:**
- **Huongeza** vipengee kwa kutumia `push()` (mwishoni) na `unshift()` (mwanzoni)
- **Huondoa** vipengee kwa kutumia `pop()` (mwishoni) na `shift()` (mwanzoni)
- **Hutafuta** vipengee kwa kutumia `indexOf()` na hukagua kama vipo kwa kutumia `includes()`
- **Hurejesha** thamani muhimu kama vipengee vilivyoondolewa au nafasi za index

✅ Jaribu mwenyewe! Tumia konsoli ya kivinjari chako kuunda na kubadilisha safu yako mwenyewe.

### 🧠 **Jaribio la Misingi ya Safu: Kupanga Data Yako**

**Pima uelewa wako wa safu:**
- Kwa nini unadhani safu huanza kuhesabu kuanzia 0 badala ya 1?
- Nini hutokea ukijaribu kufikia index ambayo haipo (kama `arr[100]` katika safu yenye vipengee 5)?
- Je, unaweza kufikiria hali tatu za maisha halisi ambazo safu zingefaa kutumika?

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

> **Jambo la kukumbuka kuhusu maisha halisi**: Safu zipo kila mahali katika upangaji programu! Milisho ya mitandao ya kijamii, vikapu vya ununuzi, maghala ya picha, nyimbo za orodha za kucheza — zote ni safu zinazofanya kazi kwa siri!

## Vitanzi

Fikiria adhabu maarufu katika riwaya za Charles Dickens ambapo wanafunzi walilazimika kuandika mistari mara kwa mara kwenye ubao wa kibao. Hebu wazia ungeweza kumwambia mtu tu “andika sentensi hii mara 100” na kazi hiyo ikafanyika kiotomatiki. Hivyo ndivyo hasa vitanzi vinavyofanya kwa msimbo wako.

Vitanzi ni kama kuwa na msaidizi asiyechoka anayeweza kurudia kazi bila makosa. Iwe unahitaji kukagua kila kipengee kwenye kikapu cha ununuzi au kuonyesha picha zote kwenye albamu, vitanzi hushughulikia marudio kwa ufanisi.

JavaScript hutoa aina kadhaa za vitanzi unazoweza kuchagua. Hebu tuchunguze kila moja na kuelewa ni wakati gani wa kuitumia.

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

### Kitanzi cha For

Kitanzi cha `for` ni kama kuweka kipima muda — unajua hasa ni mara ngapi unataka jambo litokee. Kina mpangilio na kinaweza kutabirika, jambo linalokifanya kiwe bora unapofanya kazi na safu au unapohitaji kuhesabu vitu.

**Muundo wa Kitanzi cha For:**

| Kipengele | Madhumuni | Mfano |
|-----------|---------|----------|
| **Uanzishaji** | Huweka mahali pa kuanzia | `let i = 0` |
| **Sharti** | Wakati wa kuendelea | `i < 10` |
| **Ongezeko** | Jinsi ya kusasisha | `i++` |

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

**Hatua kwa hatua, haya ndiyo yanayotokea:**
- **Huanzisha** kigezo cha kihesabu `i` kuwa 0 mwanzoni
- **Hukagua** sharti `i < 10` kabla ya kila marudio
- **Hutekeleza** kizuizi cha msimbo sharti linapokuwa kweli
- **Huongeza** `i` kwa 1 baada ya kila marudio kwa kutumia `i++`
- **Husimama** sharti linapokuwa si kweli (wakati `i` inafikia 10)

✅ Tekeleza msimbo huu katika konsoli ya kivinjari. Nini hutokea unapofanya mabadiliko madogo kwenye kigezo cha kihesabu, sharti, au kauli ya marudio? Je, unaweza kuufanya uhesabu kurudi nyuma na kuunda hesabu ya kuhesabu kurudi nyuma?

### 🗓️ **Jaribio la Ujuzi wa Kitanzi cha For: Marudio Yanayodhibitiwa**

**Tathmini uelewa wako wa kitanzi cha for:**
- Kitanzi cha for kina sehemu gani tatu, na kila moja hufanya nini?
- Unawezaje kuzunguka safu ukianzia mwisho kuelekea mwanzo?
- Nini hutokea ukisahau sehemu ya ongezeko (`i++`)?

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

> **Hekima ya vitanzi**: Vitanzi vya for vinafaa kabisa unapojua hasa ni mara ngapi unahitaji kurudia jambo. Ndivyo vinavyotumiwa zaidi kuchakata safu!

### Kitanzi cha While

Kitanzi cha `while` ni kama kusema “endelea kufanya hivi mpaka...” — huenda usijue hasa kitatekelezwa mara ngapi, lakini unajua wakati wa kusimama. Kinafaa kabisa kwa mambo kama kumuuliza mtumiaji aweke taarifa mpaka atoe unachohitaji, au kutafuta kwenye data mpaka upate unachotafuta.

**Sifa za Kitanzi cha While:**
- **Huendelea** kutekelezwa mradi tu sharti ni kweli
- **Huhitaji** usimamie mwenyewe vigezo vyovyote vya kihesabu
- **Hukagua** sharti kabla ya kila marudio
- **Huweza kusababisha** vitanzi visivyo na kikomo ikiwa sharti halitakuwa si kweli kamwe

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

**Kuelewa mifano hii:**
- **Husimamia** kigezo cha kihesabu `i` mwenyewe ndani ya kiini cha kitanzi
- **Huongeza** kigezo cha kihesabu ili kuzuia vitanzi visivyo na kikomo
- **Huonyesha** matumizi ya vitendo yanayohusisha ingizo la mtumiaji na kuweka kikomo cha majaribio
- **Hujumuisha** mbinu za usalama za kuzuia utekelezaji usioisha

### ♾️ **Jaribio la Hekima ya Kitanzi cha While: Marudio Yanayotegemea Sharti**

**Pima uelewa wako wa kitanzi cha while:**
- Hatari kuu ya kutumia vitanzi vya while ni ipi?
- Ni wakati gani ungechagua kitanzi cha while badala ya kitanzi cha for?
- Unawezaje kuzuia vitanzi visivyo na kikomo?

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

> **Usalama kwanza**: Vitanzi vya while vina nguvu lakini vinahitaji usimamizi makini wa masharti. Hakikisha kila mara kwamba sharti la kitanzi chako litakuwa si kweli hatimaye!

### Njia Mbadala za Kisasa za Vitanzi

JavaScript hutoa sintaksia za kisasa za vitanzi zinazoweza kufanya msimbo wako usomeke zaidi na kupunguza uwezekano wa makosa.

**Kitanzi cha For...of (ES6+):**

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

**Faida kuu za for...of:**
- **Huondoa** usimamizi wa index na makosa yanayoweza kutokea ya kuhesabu vibaya kwa kipengee kimoja
- **Hutoa** ufikiaji wa moja kwa moja kwa vipengee vya safu
- **Huboresha** usomaji wa msimbo na kupunguza utata wa sintaksia

**Mbinu ya forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**Unachohitaji kujua kuhusu forEach:**
- **Hutekeleza** kazi kwa kila kipengee cha safu
- **Hutoa** thamani ya kipengee na index kama vigezo
- **Haiwezi** kusimamishwa mapema (tofauti na vitanzi vya kawaida)
- **Hurejesha** undefined (haiundi safu mpya)

✅ Ni wakati gani ungechagua kitanzi cha `for` badala ya kitanzi cha `while`? Linganisha mifano hii miwili katika [mwongozo wa MDN kuhusu vitanzi na marudio](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). Ungechagua kipi kutembelea kila kipengee katika safu?

### 🎨 **Jaribio la Sintaksia ya Kisasa ya Vitanzi: Kukumbatia ES6+**

**Tathmini uelewa wako wa JavaScript ya kisasa:**
- `for...of` ina faida gani ikilinganishwa na vitanzi vya kawaida vya for?
- Ni wakati gani bado unaweza kupendelea vitanzi vya kawaida vya for?
- Kuna tofauti gani kati ya `forEach` na `map`?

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

> **Mwelekeo wa kisasa**: Sintaksia za ES6+ kama `for...of` na `forEach` zinazidi kupendelewa kwa kurudia vipengee vya safu kwa sababu ni safi zaidi na hazina uwezekano mkubwa wa kusababisha makosa!

## Vitanzi na Safu

Kuchanganya safu na vitanzi huwezesha uchakataji wenye nguvu wa data. Mchanganyiko huu ni muhimu kwa kazi nyingi za upangaji programu, kuanzia kuonyesha orodha hadi kukokotoa takwimu.

**Uchakataji wa Kawaida wa Safu:**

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

**Hebu tuelewe kila mbinu:**
- **Hutumia** sifa ya urefu wa safu kubainisha mpaka wa kitanzi
- **Hufikia** vipengee kwa kutumia index katika vitanzi vya kawaida vya for
- **Hutoa** ufikiaji wa moja kwa moja kwa vipengee katika vitanzi vya for...of
- **Huchakata** kila kipengee cha safu mara moja tu

**Mfano wa Vitendo wa Uchakataji wa Data:**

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

**Hivi ndivyo msimbo huu unavyofanya kazi:**
- **Huanzisha** vigezo vya kufuatilia jumla na thamani za juu na za chini
- **Huchakata** kila alama kwa kutumia kitanzi kimoja bora
- **Hujumlisha** thamani zote ili kukokotoa wastani
- **Hufuatilia** thamani za juu na za chini wakati wa marudio
- **Hukokotoa** takwimu za mwisho baada ya kitanzi kukamilika

✅ Jaribu kuzunguka safu uliyojiundia mwenyewe katika konsoli ya kivinjari chako.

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

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Jenga kazi kamili ya kuchakata data inayochanganya safu na vitanzi ili kuchanganua mkusanyiko wa data na kutoa maarifa yenye maana.

**Maagizo:** Unda kazi inayoitwa `analyzeGrades` inayopokea safu ya vitu vya alama za wanafunzi (kila kimoja kikiwa na sifa za jina na alama) na kurejesha kitu chenye takwimu zinazojumuisha alama ya juu zaidi, alama ya chini zaidi, alama ya wastani, idadi ya wanafunzi waliofaulu (alama >= 70), na safu ya majina ya wanafunzi waliopata alama iliyo juu ya wastani. Tumia angalau aina mbili tofauti za vitanzi katika suluhisho lako.

Jifunze zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

JavaScript hutoa mbinu kadhaa za kisasa za safu zinazoweza kuchukua nafasi ya vitanzi vya kawaida kwa kazi mahususi. Chunguza [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter), na [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**Changamoto yako:** Rekebisha mfano wa alama za wanafunzi kwa kutumia angalau mbinu tatu tofauti za array. Angalia jinsi msimbo unavyokuwa safi na rahisi zaidi kusoma kwa kutumia sintaksia ya kisasa ya JavaScript.

## Jaribio la Baada ya Somo
[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/14)


## Mapitio na Kujisomea

Arrays katika JavaScript zina mbinu nyingi zinazohusishwa nazo, ambazo ni muhimu sana kwa kupanga data. [Soma kuhusu mbinu hizi](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) na ujaribu baadhi yake (kama vile push, pop, slice na splice) kwenye array utakayounda.

## Kazi ya Nyumbani

[Pitisha Mzunguko kwenye Array](assignment.md)

---

## 📊 **Muhtasari wa Zana Zako za Arrays na Mizunguko**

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

## 🚀 Ratiba ya Umahiri Wako wa Arrays na Mizunguko

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Unda array ya filamu unazopenda na ufikie vipengele mahususi
- [ ] Andika for loop inayohesabu kuanzia 1 hadi 10
- [ ] Jaribu changamoto ya mbinu za kisasa za array kutoka kwenye somo
- [ ] Fanya mazoezi ya kuorodhesha array katika dashibodi ya kivinjari chako

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na upitie dhana zozote zenye changamoto
- [ ] Tengeneza kichanganuzi kamili cha alama kutoka kwenye changamoto ya GitHub Copilot
- [ ] Unda kikapu rahisi cha ununuzi kinachoongeza na kuondoa bidhaa
- [ ] Fanya mazoezi ya kubadilisha kati ya aina tofauti za mizunguko
- [ ] Jaribu mbinu za array kama vile `push`, `pop`, `slice`, na `splice`

### 📅 **Safari Yako ya Wiki Moja ya Kuchakata Data**
- [ ] Kamilisha kazi ya nyumbani ya "Pitisha Mzunguko kwenye Array" kwa maboresho ya ubunifu
- [ ] Tengeneza programu ya orodha ya kazi ukitumia arrays na mizunguko
- [ ] Unda kikokotoo rahisi cha takwimu za data za nambari
- [ ] Fanya mazoezi kwa kutumia [mbinu za array za MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] Tengeneza kiolesura cha matunzio ya picha au orodha ya kucheza ya muziki
- [ ] Chunguza upangaji programu wa kiutendaji kwa kutumia `map`, `filter`, na `reduce`

### 🌟 **Mabadiliko Yako ya Mwezi Mzima**
- [ ] Bobea katika shughuli za kina za array na uboreshaji wa utendaji
- [ ] Tengeneza dashibodi kamili ya uwasilishaji wa data kwa vielelezo
- [ ] Changia katika miradi huria inayohusu uchakataji wa data
- [ ] Mfundishe mtu mwingine kuhusu arrays na mizunguko kwa mifano ya vitendo
- [ ] Unda maktaba binafsi ya vitendaji vinavyoweza kutumika tena kwa uchakataji wa data
- [ ] Chunguza algoriti na miundo ya data inayotegemea arrays

### 🏆 **Ukaguzi wa Mwisho wa Bingwa wa Uchakataji wa Data**

**Sherehekea umahiri wako wa arrays na mizunguko:**
- Ni operesheni gani ya array uliyojifunza ambayo ni muhimu zaidi katika matumizi ya ulimwengu halisi?
- Ni aina gani ya mzunguko unayoona kuwa ya kawaida zaidi kwako, na kwa nini?
- Kuelewa arrays na mizunguko kumebadilishaje mbinu yako ya kupanga data?
- Ni kazi gani changamano ya uchakataji wa data ungependa kushughulikia baadaye?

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

> 📦 **Umefungua uwezo wa kupanga na kuchakata data!** Arrays na mizunguko ndiyo msingi wa karibu kila programu utakayounda. Kuanzia orodha rahisi hadi uchanganuzi changamano wa data, sasa una zana za kushughulikia taarifa kwa ufanisi na kwa ustadi. Kila tovuti inayobadilika, programu ya simu, na programu inayotegemea data hutumia dhana hizi za msingi. Karibu katika ulimwengu wa uchakataji wa data unaoweza kupanuliwa! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->