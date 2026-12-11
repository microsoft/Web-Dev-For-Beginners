# Misingi ya JavaScript: Kufanya Maamuzi

![Misingi ya JavaScript - Kufanya maamuzi](../../../../translated_images/sw/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> Mchoro wa sketchnote na [Tomomi Imura](https://twitter.com/girlie_mac)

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

Umewahi kujiuliza jinsi programu zinavyofanya maamuzi mahiri? Kama vile mfumo wa urambazaji unavyochagua njia ya haraka zaidi, au kidhibiti cha halijoto kinavyoamua wakati wa kuwasha kipasha joto? Hii ndiyo dhana ya msingi ya kufanya maamuzi katika upangaji programu.

Kama vile Injini ya Kichanganuzi ya Charles Babbage ilivyoundwa kufuata mfuatano tofauti wa shughuli kulingana na masharti, programu za kisasa za JavaScript zinahitaji kufanya maamuzi kulingana na hali tofauti. Uwezo huu wa kugawa njia na kufanya maamuzi ndio unaobadilisha msimbo tuli kuwa programu sikivu na zenye akili.

Katika somo hili, utajifunza jinsi ya kutekeleza mantiki ya masharti katika programu zako. Tutachunguza kauli za masharti, viendeshaji vya ulinganishi na vielezi vya kimantiki vinavyowezesha msimbo wako kutathmini hali na kuitikia ipasavyo.

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/11)

Uwezo wa kufanya maamuzi na kudhibiti mtiririko wa programu ni kipengele cha msingi cha upangaji programu. Sehemu hii inahusu jinsi ya kudhibiti njia ya utekelezaji wa programu zako za JavaScript kwa kutumia thamani za Boolean na mantiki ya masharti.

[![Kufanya Maamuzi](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Kufanya Maamuzi")

> 🎥 Bofya picha iliyo hapo juu kutazama video kuhusu kufanya maamuzi.

> Unaweza kujifunza somo hili kwenye [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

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

## Muhtasari Mfupi wa Boolean

Kabla ya kuchunguza kufanya maamuzi, tukumbuke thamani za Boolean kutoka kwenye somo lililotangulia. Zilizopewa jina la mwanahisabati George Boole, thamani hizi huwakilisha hali za mfumo wa jozi – ama `true` au `false`. Hakuna utata wala hali ya katikati.

Thamani hizi za mfumo wa jozi ndizo msingi wa mantiki yote ya kikompyuta. Kila uamuzi unaofanywa na programu yako hatimaye hupunguzwa kuwa tathmini ya Boolean.

Kuunda vigeu vya Boolean ni rahisi:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

Hii huunda vigeu viwili vyenye thamani dhahiri za Boolean.

✅ Boolean zimepewa jina la mwanahisabati, mwanafalsafa na mtaalamu wa mantiki Mwingereza George Boole (1815–1864).

## Viendeshaji vya Ulinganishi na Boolean

Katika matumizi halisi, mara chache utaweka thamani za Boolean wewe mwenyewe. Badala yake, utazalisha thamani hizo kwa kutathmini masharti: "Je, nambari hii ni kubwa kuliko ile?" au "Je, thamani hizi ni sawa?"

Viendeshaji vya ulinganishi huwezesha tathmini hizi. Hulinganisha thamani na kurudisha matokeo ya Boolean kulingana na uhusiano kati ya thamani zinazofanyiwa kazi.

| Alama | Maelezo                                                                                                                                                   | Mfano            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **Chini ya**: Hulinganisha thamani mbili na kurudisha aina ya data ya Boolean ya `true` ikiwa thamani iliyo upande wa kushoto ni ndogo kuliko iliyo kulia                              | `5 < 6 // true`    |
| `<=`   | **Chini ya au sawa na**: Hulinganisha thamani mbili na kurudisha aina ya data ya Boolean ya `true` ikiwa thamani iliyo upande wa kushoto ni ndogo kuliko au sawa na iliyo kulia      | `5 <= 6 // true`   |
| `>`    | **Kubwa kuliko**: Hulinganisha thamani mbili na kurudisha aina ya data ya Boolean ya `true` ikiwa thamani iliyo upande wa kushoto ni kubwa kuliko iliyo kulia                         | `5 > 6 // false`   |
| `>=`   | **Kubwa kuliko au sawa na**: Hulinganisha thamani mbili na kurudisha aina ya data ya Boolean ya `true` ikiwa thamani iliyo upande wa kushoto ni kubwa kuliko au sawa na iliyo kulia | `5 >= 6 // false`  |
| `===`  | **Usawa kamili**: Hulinganisha thamani mbili na kurudisha aina ya data ya Boolean ya `true` ikiwa thamani za kulia na kushoto ni sawa NA ni za aina moja ya data.       | `5 === 6 // false` |
| `!==`  | **Kutokuwa sawa**: Hulinganisha thamani mbili na kurudisha thamani ya Boolean iliyo kinyume na ile ambayo kiendeshaji cha usawa kamili kingerudisha                                    | `5 !== 6 // true`  |

✅ Jipime kwa kuandika ulinganishi kadhaa kwenye dashibodi ya kivinjari chako. Je, kuna data yoyote iliyorejeshwa iliyokushangaza?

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

### 🧠 **Jipime Umahiri wa Ulinganishi: Kuelewa Mantiki ya Boolean**

**Jipime kuhusu uelewa wako wa ulinganishi:**
- Unadhani kwa nini `===` (usawa kamili) kwa kawaida hupendelewa kuliko `==` (usawa legevu)?
- Je, unaweza kutabiri `5 === '5'` hurejesha nini? Vipi kuhusu `5 == '5'`?
- Kuna tofauti gani kati ya `!==` na `!=`?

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

> **Dokezo la kitaalamu**: Tumia kila mara `===` na `!==` kwa ukaguzi wa usawa isipokuwa unahitaji mahsusi ubadilishaji wa aina. Hii huzuia tabia zisizotarajiwa!

## Kauli ya If

Kauli ya `if` ni kama kuuliza swali ndani ya msimbo wako: "Ikiwa sharti hili ni kweli, basi fanya jambo hili." Huenda ndicho kifaa muhimu zaidi utakachotumia kufanya maamuzi katika JavaScript.

Hivi ndivyo inavyofanya kazi:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

Sharti huwekwa ndani ya mabano, na ikiwa ni `true`, JavaScript huendesha msimbo ulio ndani ya mabano ya curly. Ikiwa ni `false`, JavaScript huruka tu sehemu hiyo yote ya msimbo.

Mara nyingi utatumia viendeshaji vya ulinganishi kuunda masharti haya. Tazama mfano wa vitendo:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

Kwa kuwa `1000 >= 800` hutathmini na kuwa `true`, msimbo ulio ndani ya sehemu hiyo hutekelezwa na kuonyesha "Unapata kompyuta mpakato mpya!" kwenye dashibodi.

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

## Kauli ya If..Else

Lakini vipi ikiwa unataka programu yako ifanye jambo tofauti wakati sharti si kweli? Hapo ndipo `else` inapohusika – ni kama kuwa na mpango mbadala.

Kauli ya `else` hukupa njia ya kusema "ikiwa sharti hili si kweli, fanya jambo hili jingine badala yake."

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

Kwa kuwa sasa `500 >= 800` ni `false`, JavaScript huruka sehemu ya kwanza na kuendesha sehemu ya `else` badala yake. Utaona "Bado siwezi kumudu kompyuta mpakato mpya!" kwenye dashibodi.

✅ Jipime uelewa wako wa msimbo huu na msimbo ufuatao kwa kuuendesha kwenye dashibodi ya kivinjari. Badilisha thamani za vigeu currentMoney na laptopPrice ili kubadilisha `console.log()` inayorejeshwa.

### 🎯 **Jipime Mantiki ya If-Else: Njia za Matawi**

**Tathmini uelewa wako wa mantiki ya masharti:**
- Nini hutokea ikiwa `currentMoney` ni sawa kabisa na `laptopPrice`?
- Je, unaweza kufikiria hali halisi ambapo mantiki ya if-else inaweza kuwa na manufaa?
- Unawezaje kupanua hii ili kushughulikia viwango vingi vya bei?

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

> **Dhana muhimu**: If-else huhakikisha kuwa njia moja tu inachukuliwa. Hii huhakikisha kuwa programu yako daima ina jibu kwa sharti lolote!

## Kauli ya Switch

Wakati mwingine unahitaji kulinganisha thamani moja na chaguo nyingi. Ingawa unaweza kuunganisha kauli kadhaa za `if..else`, mbinu hii huwa ngumu kutumia. Kauli ya `switch` hutoa muundo ulio safi zaidi wa kushughulikia thamani nyingi tofauti.

Dhana hii inafanana na mifumo ya kubadilisha miunganisho ya kimitambo iliyotumiwa katika vituo vya simu vya awali – thamani moja ya ingizo huamua njia mahususi ambayo utekelezaji utafuata.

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

Hivi ndivyo ilivyopangwa:
- JavaScript hutathmini kielezi mara moja
- Hukagua kila `case` kutafuta inayolingana
- Inapopata inayolingana, huendesha sehemu hiyo ya msimbo
- `break` huiambia JavaScript isimame na kutoka kwenye switch
- Ikiwa hakuna case inayolingana, huendesha sehemu ya `default` (ikiwa ipo)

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

Katika mfano huu, JavaScript huona kwamba `dayNumber` ni `2`, hupata `case 2` inayolingana, huweka `dayName` kuwa "Jumanne", kisha hutoka kwenye switch. Matokeo yake? "Leo ni Jumanne" huandikwa kwenye dashibodi.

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

✅ Jipime uelewa wako wa msimbo huu na msimbo ufuatao kwa kuuendesha kwenye dashibodi ya kivinjari. Badilisha thamani za kigeu a ili kubadilisha `console.log()` inayorejeshwa.

### 🔄 **Jipime Umahiri wa Kauli ya Switch: Chaguo Nyingi**

**Jipime kuhusu uelewa wako wa switch:**
- Nini hutokea ukisahau kauli ya `break`?
- Ungetumia `switch` lini badala ya kauli nyingi za `if-else`?
- Kwa nini case ya `default` ni muhimu hata kama unadhani umezingatia uwezekano wote?

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **Mbinu bora**: Tumia `switch` unapolinganisha kigeu kimoja na thamani mahususi nyingi. Tumia `if-else` kwa ukaguzi wa masafa au masharti changamano!

## Viendeshaji vya Kimantiki na Boolean

Mara nyingi maamuzi changamano huhitaji kutathmini masharti mengi kwa wakati mmoja. Kama vile aljebra ya Boolean inavyowezesha wanahisabati kuunganisha vielezi vya kimantiki, upangaji programu hutoa viendeshaji vya kimantiki vya kuunganisha masharti mengi ya Boolean.

Viendeshaji hivi huwezesha mantiki ya masharti ya hali ya juu kwa kuunganisha tathmini rahisi za kweli/sivyo kweli.

| Alama | Maelezo                                                                                     | Mfano                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **Kimantiki AND**: Hulinganisha vielezi viwili vya Boolean. Hurejesha kweli **ikiwa tu** pande zote mbili ni kweli | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **Kimantiki OR**: Hulinganisha vielezi viwili vya Boolean. Hurejesha kweli ikiwa angalau upande mmoja ni kweli     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **Kimantiki NOT**: Hurejesha thamani iliyo kinyume na ya kielezi cha Boolean                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

Viendeshaji hivi hukuwezesha kuunganisha masharti kwa njia zenye manufaa:
- AND (`&&`) humaanisha masharti yote mawili lazima yawe kweli
- OR (`||`) humaanisha angalau sharti moja lazima liwe kweli  
- NOT (`!`) hubadilisha kweli kuwa si kweli (na kinyume chake)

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

## Masharti na Maamuzi kwa Viendeshaji vya Kimantiki

Tazama viendeshaji hivi vya kimantiki vikifanya kazi katika mfano halisi zaidi:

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

Katika mfano huu: tunakokotoa bei yenye punguzo la 20% (640), kisha tunatathmini iwapo fedha tulizonazo zinatosha kulipia bei kamili AU bei yenye punguzo. Kwa kuwa 600 inafikia kiwango cha bei yenye punguzo cha 640, sharti hutathmini na kuwa kweli.

### 🧮 **Jipime Viendeshaji vya Kimantiki: Kuunganisha Masharti**

**Jipime kuhusu uelewa wako wa viendeshaji vya kimantiki:**
- Katika kielezi `A && B`, nini hutokea ikiwa A si kweli? Je, B hutathminiwa hata kidogo?
- Je, unaweza kufikiria hali ambayo utahitaji viendeshaji vyote vitatu (&&, ||, !) kwa pamoja?
- Kuna tofauti gani kati ya `!user.isActive` na `user.isActive !== true`?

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

> **Dokezo la utendaji**: JavaScript hutumia "tathmini ya mzunguko mfupi" - katika `A && B`, ikiwa A si kweli, B haitathminiwa hata kidogo. Tumia hili kwa manufaa yako!

### Kiendeshaji cha Kukanusha

Wakati mwingine ni rahisi zaidi kufikiria hali ambapo jambo fulani SI kweli. Kwa mfano, badala ya kuuliza "Je, mtumiaji ameingia?", unaweza kutaka kuuliza "Je, mtumiaji HAKUINGIA?" Kiendeshaji cha alama ya mshangao (`!`) hubadilisha mantiki hiyo kwa ajili yako.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

Kiendeshaji cha `!` ni kama kusema "kinyume cha..." – ikiwa jambo fulani ni `true`, `!` hulifanya kuwa `false`, na kinyume chake.

### Vielezi vya Ternary

Kwa ugawaji rahisi wa thamani kwa masharti, JavaScript hutoa **kiendeshaji cha ternary**. Sintaksia hii fupi hukuwezesha kuandika kielezi cha masharti kwenye mstari mmoja, jambo linalofaa unapohitaji kugawa mojawapo ya thamani mbili kulingana na sharti.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

Husomeka kama swali: "Je, sharti hili ni kweli? Ikiwa ndiyo, tumia thamani hii. Ikiwa sivyo, tumia ile thamani nyingine."

Huu hapa mfano unaoeleweka zaidi:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ Chukua dakika moja kusoma msimbo huu mara kadhaa. Je, unaelewa jinsi viendeshaji hivi vinavyofanya kazi?

Mstari huu unasema: "Je, `firstNumber` ni kubwa kuliko `secondNumber`? Ikiwa ndiyo, weka `firstNumber` ndani ya `biggestNumber`. Ikiwa sivyo, weka `secondNumber` ndani ya `biggestNumber`."

Kiendeshaji cha ternary ni njia fupi tu ya kuandika kauli ya jadi ya `if..else`:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

Mbinu zote mbili hutoa matokeo yanayofanana. Kiendeshaji cha ternary ni kifupi zaidi, ilhali muundo wa jadi wa if-else unaweza kusomeka kwa urahisi zaidi kwa masharti changamano.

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



## 🚀 Changamoto

Unda programu iliyoandikwa kwanza kwa kutumia viendeshaji vya kimantiki, kisha uandike upya kwa kutumia kielezi cha ternary. Unapendelea sintaksia ipi?

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Unda kikokotoo cha kina cha alama kinachoonyesha dhana nyingi za kufanya maamuzi kutoka kwenye somo hili, zikiwemo kauli za if-else, kauli za switch, viendeshaji vya kimantiki na vielezi vya ternary.

**Maelekezo:** Andika programu ya JavaScript inayopokea alama ya nambari ya mwanafunzi (0-100) na kubaini alama yake ya herufi kwa kutumia vigezo vifuatavyo:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: Chini ya 60

Mahitaji:
1. Tumia kauli ya if-else kubaini alama ya herufi
2. Tumia viendeshaji vya kimantiki kuangalia ikiwa mwanafunzi amefaulu (alama >= 60) NA ana tuzo ya heshima (alama >= 90)
3. Tumia kauli ya switch kutoa maoni mahususi kwa kila alama ya herufi
4. Tumia kiendeshaji cha ternary kubaini ikiwa mwanafunzi anastahili kujiunga na kozi inayofuata (alama >= 70)
5. Jumuisha uthibitishaji wa ingizo ili kuhakikisha alama iko kati ya 0 na 100

Jaribu programu yako kwa alama mbalimbali, zikiwemo hali za mipaka kama 59, 60, 89, 90, na ingizo batili.

Jifunze zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.


## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/12)

## Mapitio na Kujisomea

Soma zaidi kuhusu viendeshaji vingi vinavyopatikana kwa mtumiaji [kwenye MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

Jaribu [orodha ya marejeo ya viendeshaji](https://joshwcomeau.com/operator-lookup/) bora ya Josh Comeau!

## Kazi ya Nyumbani

[Viendeshaji](assignment.md)

---

## 🧠 **Muhtasari wa Zana Zako za Kufanya Maamuzi**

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

## 🚀 Ratiba Yako ya Umahiri wa Kufanya Maamuzi katika JavaScript

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fanya mazoezi ya viendeshaji vya ulinganisho kwenye dashibodi ya kivinjari chako
- [ ] Andika kauli rahisi ya if-else inayokagua umri wako
- [ ] Jaribu changamoto: andika upya if-else kwa kutumia kiendeshaji cha ternary
- [ ] Jaribu kuona kinachotokea kwa thamani tofauti za "truthy" na "falsy"

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na upitie dhana zozote zinazokuchanganya
- [ ] Tengeneza kikokotoo kamili cha alama kutoka kwenye changamoto ya GitHub Copilot
- [ ] Unda mti rahisi wa maamuzi kwa hali halisi (kama vile kuchagua mavazi)
- [ ] Fanya mazoezi ya kuchanganya masharti mengi kwa kutumia viendeshaji vya kimantiki
- [ ] Fanya majaribio ya kauli za switch kwa matumizi tofauti

### 📅 **Umahiri Wako wa Mantiki Katika Wiki Moja**
- [ ] Kamilisha kazi ya viendeshaji kwa mifano bunifu
- [ ] Tengeneza programu ndogo ya chemsha bongo kwa kutumia miundo mbalimbali ya masharti
- [ ] Unda kithibitishaji cha fomu kinachokagua masharti mengi ya ingizo
- [ ] Fanya mazoezi ya [orodha ya marejeo ya viendeshaji](https://joshwcomeau.com/operator-lookup/) ya Josh Comeau
- [ ] Rekebisha msimbo uliopo ili utumie miundo ya masharti inayofaa zaidi
- [ ] Jifunze tathmini ya short-circuit na athari zake kwa utendaji

### 🌟 **Mabadiliko Yako Katika Mwezi Mmoja**
- [ ] Fahamu vyema masharti changamano yaliyopachikwa huku ukidumisha usomaji mzuri wa msimbo
- [ ] Tengeneza programu yenye mantiki ya hali ya juu ya kufanya maamuzi
- [ ] Changia kwenye programu huria kwa kuboresha mantiki ya masharti katika miradi iliyopo
- [ ] Mfundishe mtu mwingine kuhusu miundo tofauti ya masharti na wakati wa kutumia kila mmoja
- [ ] Chunguza mbinu za upangaji programu tendaji za mantiki ya masharti
- [ ] Unda mwongozo binafsi wa marejeo wa mbinu bora za masharti

### 🏆 **Tathmini ya Mwisho ya Bingwa wa Kufanya Maamuzi**

**Sherehekea umahiri wako wa kufikiri kimantiki:**
- Ni mantiki gani changamano zaidi ya maamuzi ambayo umefanikiwa kutekeleza?
- Ni muundo gani wa masharti unaohisi kuwa wa kawaida zaidi kwako na kwa nini?
- Kujifunza kuhusu viendeshaji vya kimantiki kumebadilishaje mbinu yako ya kutatua matatizo?
- Ni programu gani ya ulimwengu halisi ingenufaika na mantiki ya hali ya juu ya kufanya maamuzi?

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

> 🧠 **Umebobea katika sanaa ya kufanya maamuzi ya kidijitali!** Kila programu shirikishi hutegemea mantiki ya masharti ili kujibu kwa akili matendo ya mtumiaji na hali zinazobadilika. Sasa unaelewa jinsi ya kufanya programu zako zifikiri, zitathmini na zichague majibu yanayofaa. Msingi huu wa kimantiki utawezesha kila programu badilifu utakayounda! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->