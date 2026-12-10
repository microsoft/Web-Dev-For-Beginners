# JavaScript-grunder: fatta beslut

![JavaScript-grunder – fatta beslut](../../../../translated_images/sv/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Sketchnote av [Tomomi Imura](https://twitter.com/girlie_mac)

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

Har du någonsin undrat hur appar fattar smarta beslut? Till exempel hur ett navigationssystem väljer den snabbaste rutten eller hur en termostat avgör när värmen ska slås på? Detta är det grundläggande konceptet beslutsfattande inom programmering.

Precis som Charles Babbages analytiska maskin utformades för att följa olika sekvenser av operationer beroende på villkor, behöver moderna JavaScript-program fatta beslut utifrån varierande omständigheter. Förmågan att förgrena sig och fatta beslut är det som förvandlar statisk kod till responsiva, intelligenta applikationer.

I den här lektionen får du lära dig att implementera villkorslogik i dina program. Vi går igenom villkorssatser, jämförelseoperatorer och logiska uttryck som låter koden utvärdera situationer och reagera på lämpligt sätt.

## Quiz före lektionen

[Quiz före lektionen](https://ff-quizzes.netlify.app/web/quiz/11)

Förmågan att fatta beslut och styra programmets flöde är en grundläggande aspekt av programmering. I det här avsnittet går vi igenom hur du styr exekveringsvägen för dina JavaScript-program med hjälp av booleska värden och villkorslogik.

[![Fatta beslut](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 Klicka på bilden ovan för att se en video om att fatta beslut.

> Du kan gå den här lektionen på [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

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

## Kort repetition av booleska värden

Innan vi utforskar beslutsfattande repeterar vi de booleska värdena från föregående lektion. Dessa värden, som fått sitt namn efter matematikern George Boole, representerar binära tillstånd – antingen `true` eller `false`. Det finns ingen tvetydighet och inget mellanting.

Dessa binära värden utgör grunden för all beräkningslogik. Alla beslut som programmet fattar reduceras i slutändan till en boolesk utvärdering.

Det är enkelt att skapa booleska variabler:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Detta skapar två variabler med uttryckliga booleska värden.

✅ Booleska värden har fått sitt namn efter den engelske matematikern, filosofen och logikern George Boole (1815–1864).

## Jämförelseoperatorer och booleska värden

I praktiken kommer du sällan att ange booleska värden manuellt. I stället skapar du dem genom att utvärdera villkor: ”Är det här talet större än det där?” eller ”Är dessa värden lika?”

Med jämförelseoperatorer kan du göra dessa utvärderingar. De jämför värden och returnerar booleska resultat utifrån förhållandet mellan operanderna.

| Symbol | Beskrivning                                                                                                                                                   | Exempel            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Mindre än**: Jämför två värden och returnerar datatypen `true` Boolean om värdet till vänster är mindre än värdet till höger                              | `5 < 6 // true`    |
| `<=`   | **Mindre än eller lika med**: Jämför två värden och returnerar datatypen `true` Boolean om värdet till vänster är mindre än eller lika med värdet till höger      | `5 <= 6 // true`   |
| `>`    | **Större än**: Jämför två värden och returnerar datatypen `true` Boolean om värdet till vänster är större än värdet till höger                         | `5 > 6 // false`   |
| `>=`   | **Större än eller lika med**: Jämför två värden och returnerar datatypen `true` Boolean om värdet till vänster är större än eller lika med värdet till höger | `5 >= 6 // false`  |
| `===`  | **Strikt likhet**: Jämför två värden och returnerar datatypen `true` Boolean om värdena till höger och vänster är lika OCH har samma datatyp.       | `5 === 6 // false` |
| `!==`  | **Olikhet**: Jämför två värden och returnerar det booleska värde som är motsatsen till det en strikt likhetsoperator skulle returnera                                    | `5 !== 6 // true`  |

✅ Testa dina kunskaper genom att skriva några jämförelser i webbläsarens konsol. Blir du överraskad av något av resultaten?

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

### 🧠 **Testa dina jämförelsekunskaper: förstå boolesk logik**

**Testa din förståelse för jämförelser:**
- Varför tror du att `===` (strikt likhet) i allmänhet föredras framför `==` (lös likhet)?
- Kan du förutsäga vad `5 === '5'` returnerar? Och vad sägs om `5 == '5'`?
- Vad är skillnaden mellan `!==` och `!=`?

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

> **Proffstips**: Använd alltid `===` och `!==` vid likhetskontroller, såvida du inte specifikt behöver typkonvertering. Det förhindrar oväntat beteende!

## If-sats

En `if` -sats är som att ställa en fråga i koden. ”Om det här villkoret är sant, gör då det här.” Det är förmodligen det viktigaste verktyget du kommer att använda för att fatta beslut i JavaScript.

Så här fungerar det:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

Villkoret står inom parenteserna, och om det är `true`kör JavaScript koden inom klammerparenteserna. Om det är `false`hoppar JavaScript helt enkelt över hela kodblocket.

Du använder ofta jämförelseoperatorer för att skapa sådana villkor. Vi tittar på ett praktiskt exempel:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Eftersom `1000 >= 800` utvärderas till `true`körs koden i blocket och visar ”Getting a new laptop!” i konsolen.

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

## If..Else-sats

Men tänk om du vill att programmet ska göra något annat när villkoret är falskt? Då kommer `else` in i bilden – det är som att ha en reservplan.

Satsen `else` ger dig möjlighet att säga ”om det här villkoret inte är sant, gör något annat i stället”.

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

Eftersom `500 >= 800` nu är `false`hoppar JavaScript över det första blocket och kör blocket `else` i stället. Du ser ”Can't afford a new laptop, yet!” i konsolen.

✅ Testa din förståelse av den här koden och följande kod genom att köra den i webbläsarens konsol. Ändra värdena för variablerna currentMoney och laptopPrice för att ändra det returnerade `console.log()`.

### 🎯 **Test av if-else-logik: förgreningsvägar**

**Utvärdera din förståelse av villkorslogik:**
- Vad händer om `currentMoney` är exakt lika med `laptopPrice`?
- Kan du komma på ett verkligt scenario där if-else-logik skulle vara användbar?
- Hur skulle du kunna utöka detta för att hantera flera prisintervall?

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

> **Viktig insikt**: If-else säkerställer att exakt en väg väljs. Det garanterar att programmet alltid har ett svar på varje villkor!

## Switch-sats

Ibland behöver du jämföra ett värde med flera alternativ. Du kan kedja ihop flera `if..else` -satser, men det blir snabbt otympligt. Satsen `switch` ger en tydligare struktur för hantering av flera distinkta värden.

Konceptet liknar de mekaniska kopplingssystem som användes i de tidiga telefonväxlarna – ett indatavärde avgör vilken specifik väg exekveringen följer.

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

Så här är den uppbyggd:
- JavaScript utvärderar uttrycket en gång
- Det går igenom varje `case` för att hitta en matchning
- När det hittar en matchning körs kodblocket
- Satsen `break` talar om för JavaScript att stanna och avsluta switch-satsen
- Om inget case matchar körs blocket `default` i stället (om du har ett)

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

I det här exemplet ser JavaScript att `dayNumber` är `2`och hittar det matchande `case 2`, sätter `dayName` till ”Tuesday” och lämnar sedan switch-satsen. Resultatet? ”Today is Tuesday” loggas i konsolen.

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

✅ Testa din förståelse av den här koden och följande kod genom att köra den i webbläsarens konsol. Ändra värdena på variabeln a för att ändra det returnerade `console.log()`.

### 🔄 **Bemästra switch-satser: flera alternativ**

**Testa din förståelse av switch-satser:**
- Vad händer om du glömmer en `break` -sats?
- När skulle du använda `switch` i stället för flera `if-else` -satser?
- Varför är `default` -fallet användbart även om du tror att du har täckt alla möjligheter?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Bästa praxis**: Använd `switch` när du jämför en variabel med flera specifika värden. Använd `if-else` för intervallkontroller eller komplexa villkor!

## Logiska operatorer och booleska värden

Komplexa beslut kräver ofta att flera villkor utvärderas samtidigt. Precis som boolesk algebra låter matematiker kombinera logiska uttryck, tillhandahåller programmering logiska operatorer för att koppla samman flera booleska villkor.

Med dessa operatorer kan du skapa avancerad villkorslogik genom att kombinera enkla utvärderingar av sant/och falskt.

| Symbol | Beskrivning                                                                                     | Exempel                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **Logiskt OCH**: Jämför två booleska uttryck. Returnerar sant **endast** om båda sidor är sanna | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **Logiskt ELLER**: Jämför två booleska uttryck. Returnerar sant om minst en sida är sann     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **Logiskt ICKE**: Returnerar motsatsen till värdet för ett booleskt uttryck                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Med dessa operatorer kan du kombinera villkor på användbara sätt:
- OCH (`&&`) betyder att båda villkoren måste vara sanna
- ELLER (`||`) betyder att minst ett villkor måste vara sant  
- ICKE (`!`) vänds sant till falskt (och tvärtom)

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

## Villkor och beslut med logiska operatorer

Vi ser hur de här logiska operatorerna fungerar i ett mer realistiskt exempel:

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

I det här exemplet beräknar vi ett rabatterat pris med 20 % rabatt (640), och utvärderar sedan om våra tillgängliga medel räcker till antingen hela priset ELLER det rabatterade priset. Eftersom 600 når upp till gränsen för det rabatterade priset på 640 utvärderas villkoret till sant.

### 🧮 **Test av logiska operatorer: kombinera villkor**

**Testa din förståelse av logiska operatorer:**
- I uttrycket `A && B`, vad händer om A är falskt? Utvärderas B över huvud taget?
- Kan du komma på en situation där du skulle behöva alla tre operatorerna (&&, ||, !) tillsammans?
- Vad är skillnaden mellan `!user.isActive` och `user.isActive !== true`?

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

> **Prestandatips**: JavaScript använder ”kortslutningsutvärdering” – i `A && B`utvärderas B inte alls om A är falskt. Utnyttja detta!

### Negationsoperatorn

Ibland är det enklare att tänka på när något INTE är sant. I stället för att fråga ”Är användaren inloggad?” kanske du vill fråga ”Är användaren INTE inloggad?” Utropstecknet (`!`) -operator vänder på logiken åt dig.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

Operatorn `!` betyder ungefär ”motsatsen till ...” – om något är `true`, `!` blir det `false`och tvärtom.

### Ternära uttryck

För enkla villkorliga tilldelningar tillhandahåller JavaScript den **ternära operatorn**. Den här koncisa syntaxen låter dig skriva ett villkorsuttryck på en enda rad och är användbar när du behöver tilldela ett av två värden beroende på ett villkor.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Den läses som en fråga: ”Är det här villkoret sant? Om ja, använd det här värdet. Om nej, använd det där värdet.”

Här är ett mer konkret exempel:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Ta en stund och läs igenom den här koden några gånger. Förstår du hur operatorerna fungerar?

Den här raden betyder: ”Är `firstNumber` större än `secondNumber`? Om ja, placera `firstNumber` i `biggestNumber`. Om nej, placera `secondNumber` i `biggestNumber`."

Den ternära operatorn är bara ett kortare sätt att skriva den traditionella `if..else` -satsen:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Båda tillvägagångssätten ger identiska resultat. Den ternära operatorn är kortfattad, medan den traditionella if-else-strukturen kan vara mer lättläst vid komplexa villkor.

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



## 🚀 Utmaning

Skapa ett program som först skrivs med logiska operatorer och sedan skrivs om med ett ternärt uttryck. Vilken syntax föredrar du?

---

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att slutföra följande utmaning:

**Beskrivning:** Skapa en heltäckande betygskalkylator som demonstrerar flera koncept för beslutsfattande från den här lektionen, däribland if-else-satser, switch-satser, logiska operatorer och ternära uttryck.

**Prompt:** Skriv ett JavaScript-program som tar en elevs numeriska poäng (0-100) och avgör elevens bokstavsbetyg med hjälp av följande kriterier:
- A: 90–100
- B: 80–89  
- C: 70–79
- D: 60–69
- F: under 60

Krav:
1. Använd en if-else-sats för att avgöra bokstavsbetyget
2. Använd logiska operatorer för att kontrollera om studenten blir godkänd (betyg >= 60) OCH har utmärkelser (betyg >= 90)
3. Använd en switch-sats för att ge specifik återkoppling för varje bokstavsbetyg
4. Använd en ternär operator för att avgöra om studenten är behörig till nästa kurs (betyg >= 70)
5. Lägg till indatavalidering för att säkerställa att poängen ligger mellan 0 och 100

Testa programmet med olika poäng, inklusive gränsfall som 59, 60, 89 och 90 samt ogiltiga indata.

Läs mer om [agent mode](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.


## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://ff-quizzes.netlify.app/web/quiz/12)

## Repetition och självstudier

Läs mer om de många operatorer som finns tillgängliga [på MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Gå igenom Josh Comeaus fantastiska [operator lookup](https://joshwcomeau.com/operator-lookup/)!

## Uppgift

[Operatorer](assignment.md)

---

## 🧠 **Sammanfattning av dina verktyg för beslutsfattande**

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

## 🚀 Din tidslinje för att bemästra beslutsfattande i JavaScript

### ⚡ **Det här kan du göra under de kommande 5 minuterna**
- [ ] Öva på jämförelseoperatorer i webbläsarens konsol
- [ ] Skriv en enkel if-else-sats som kontrollerar din ålder
- [ ] Prova utmaningen: skriv om en if-else-sats med en ternär operator
- [ ] Testa vad som händer med olika "truthy"- och "falsy"-värden

### 🎯 **Det här kan du åstadkomma under den här timmen**
- [ ] Gör quizet efter lektionen och repetera eventuella begrepp som känns oklara
- [ ] Bygg den omfattande betygskalkylatorn från GitHub Copilot-utmaningen
- [ ] Skapa ett enkelt beslutsträd för en situation i verkliga livet (som att välja vad du ska ha på dig)
- [ ] Öva på att kombinera flera villkor med logiska operatorer
- [ ] Experimentera med switch-satser för olika användningsområden

### 📅 **Bemästra logik under en vecka**
- [ ] Gör uppgiften om operatorer med kreativa exempel
- [ ] Bygg en mini-quizapp med olika villkorliga strukturer
- [ ] Skapa en formulärvalidator som kontrollerar flera inmatningsvillkor
- [ ] Öva på Josh Comeaus [operator lookup](https://joshwcomeau.com/operator-lookup/) övningar
- [ ] Skriv om befintlig kod så att den använder lämpligare villkorliga strukturer
- [ ] Studera kortslutningsutvärdering och dess prestandakonsekvenser

### 🌟 **Din förvandling under en månad**
- [ ] Bemästra komplexa nästlade villkor och håll koden lättläst
- [ ] Bygg en applikation med avancerad beslutslogik
- [ ] Bidra till öppen källkod genom att förbättra villkorslogik i befintliga projekt
- [ ] Lär någon annan om olika villkorliga strukturer och när de bör användas
- [ ] Utforska funktionella programmeringsmetoder för villkorslogik
- [ ] Skapa en personlig referensguide för bästa praxis inom villkorslogik

### 🏆 **Avstämning för den ultimata mästaren i beslutsfattande**

**Fira att du har bemästrat logiskt tänkande:**
- Vilken är den mest komplexa beslutslogik du har implementerat på ett framgångsrikt sätt?
- Vilken villkorlig struktur känns mest naturlig för dig, och varför?
- Hur har kunskapen om logiska operatorer förändrat ditt sätt att lösa problem?
- Vilken verklig applikation skulle ha nytta av avancerad beslutslogik?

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

> 🧠 **Du har bemästrat konsten att fatta digitala beslut!** Alla interaktiva applikationer förlitar sig på villkorslogik för att reagera intelligent på användaråtgärder och förändrade förhållanden. Nu förstår du hur du får dina program att tänka, utvärdera och välja lämpliga svar. Den här logiska grunden kommer att ligga till grund för varje dynamisk applikation du bygger.! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->