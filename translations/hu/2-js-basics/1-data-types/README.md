# JavaScript-alapok: adattípusok

![JavaScript-alapok – adattípusok](../../../../translated_images/hu/webdev101-js-datatypes.4cc470179730702c.webp)
> Sketchnote készítette: [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Data Types Adventure
    section Foundation
      Variables & Constants: 5: You
      Declaration Syntax: 4: You
      Assignment Concepts: 5: You
    section Core Types
      Numbers & Math: 4: You
      Strings & Text: 5: You
      Booleans & Logic: 4: You
    section Apply Knowledge
      Type Conversion: 4: You
      Real-world Examples: 5: You
      Best Practices: 5: You
```

Az adattípusok a JavaScript alapvető fogalmai közé tartoznak, és minden programban találkozni fogsz velük. Gondolj rájuk úgy, mint az ókori alexandriai könyvtárosok által használt rendszerezési módszerre: a verset, matematikát és történelmi feljegyzéseket tartalmazó tekercseknek külön helyük volt. A JavaScript hasonlóan rendezi az információkat: különböző kategóriákat használ az eltérő típusú adatokhoz.

Ebben a leckében megismerkedünk a JavaScript működését lehetővé tevő alapvető adattípusokkal. Megtanulod kezelni a számokat, a szöveget, az igaz/és hamis értékeket, valamint azt is, miért nélkülözhetetlen a megfelelő típus kiválasztása a programjaidhoz. Ezek a fogalmak elsőre elvontnak tűnhetnek, de gyakorlással természetessé válnak.

Az adattípusok megértése sokkal világosabbá teszi a JavaScript többi részét is. Ahogy az építészeknek is ismerniük kell a különféle építőanyagokat, mielőtt katedrálist emelnek, ezek az alapok is mindannak a támaszául szolgálnak, amit a jövőben létrehozol.

## Előzetes kvíz
[Előzetes kvíz](https://ff-quizzes.netlify.app/web/quiz/7)

Ez a lecke a JavaScript alapjait mutatja be. Ez az a nyelv, amely interaktivitást biztosít a weben.

> Ezt a leckét a következő oldalon is elvégezheted: [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-variables/?WT.mc_id=academic-77807-sagibbon)!

[![Változók](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Variables in JavaScript")

[![Adattípusok a JavaScriptben](https://img.youtube.com/vi/AWfA95eLdq8/0.jpg)](https://youtube.com/watch?v=AWfA95eLdq8 "Data Types in JavaScript")

> 🎥 Kattints a fenti képekre a változókról és az adattípusokról szóló videókért

Kezdjük a változókkal és az őket kitöltő adattípusokkal!

```mermaid
mindmap
  root((JavaScript Data))
    Variables
      let myVar
      const PI = 3.14
      var oldStyle
    Primitive Types
      number
        42
        3.14
        -5
      string
        "Hello"
        'World'
        `Template`
      boolean
        true
        false
      undefined
      null
    Operations
      Arithmetic
        + - * / %
      String Methods
        concatenation
        template literals
      Type Conversion
        implicit
        explicit
```

## Változók

A változók a programozás alapvető építőkövei. Hasonlóan azokhoz a címkézett üvegekhez, amelyekben a középkori alkimisták különféle anyagokat tároltak, a változók lehetővé teszik az információk tárolását és egy leíró név hozzárendelését, hogy később hivatkozhass rájuk. Emlékezned kell valakinek a korára? Tárold egy így nevezett változóban: `age`. Szeretnéd nyomon követni egy felhasználó nevét? Tárold egy így nevezett változóban: `userName`.

A változók létrehozásának modern módszerére összpontosítunk. Az itt megismert technikák a nyelv évek során bekövetkezett fejlődését és a programozói közösség által kialakított bevált gyakorlatokat tükrözik.

Egy változó létrehozásának és **deklarálásának** szintaxisa a következő: **[keyword] [name]**. Két részből áll:

- **Kulcsszó**. Használd `let` a változtatható értékű változókhoz, vagy `const` a változatlan értékekhez.
- **A változó neve**, ez egy általad választott, leíró név.

✅ A kulcsszó `let` az ES6-ban jelent meg, és úgynevezett _blokkhatókört_. Érdemes a `let` vagy a `const` kulcsszót használni a régebbi `var` kulcsszó helyett. A későbbi részekben részletesebben foglalkozunk a blokkhatókörökkel.

### Feladat – munka a változókkal

1. **Változó deklarálása**. Kezdjük az első változónk létrehozásával:

    ```javascript
    let myVariable;
    ```

   **Mit csinál ez?:**
   - Ez arra utasítja a JavaScriptet, hogy hozzon létre egy tárolóhelyet ezzel a névvel: `myVariable`
   - A JavaScript memóriaterületet foglal le ennek a változónak
   - A változónak jelenleg nincs értéke (undefined)

2. **Adj neki értéket**. Most tegyünk valamit a változónkba:

    ```javascript
    myVariable = 123;
    ```

   **Hogyan működik az értékadás?:**
   - A `=` operátor a 123 értéket rendeli a változónkhoz
   - A változó most ezt az értéket tartalmazza az undefined helyett
   - Erre az értékre a kódodban bárhol hivatkozhatsz a következő használatával: `myVariable`

   > Megjegyzés: a `=` használata ebben a leckében azt jelenti, hogy „értékadó operátort” használunk egy változó értékének beállítására. Nem egyenlőséget jelöl.

3. **Csináld okosabban**. Tulajdonképpen vonjuk össze ezt a két lépést:

    ```javascript
    let myVariable = 123;
    ```

    **Ez a módszer hatékonyabb:**
    - Egy utasításban deklarálod a változót, és értéket rendelsz hozzá
    - Ez a fejlesztők körében bevett gyakorlat
    - Az egyértelműség megőrzése mellett rövidebbé teszi a kódot

4. **Gondold meg magad**. Mi van akkor, ha egy másik számot szeretnénk tárolni?

   ```javascript
   myVariable = 321;
   ```

   **Az újraértékadás megértése:**
   - A változó most 123 helyett 321-et tartalmaz
   - A korábbi értéket felváltja az új – a változók egyszerre csak egy értéket tárolnak
   - Ez a módosíthatóság a következővel deklarált változók alapvető jellemzője: `let`

   ✅ Próbáld ki! JavaScriptet közvetlenül a böngésződben is írhatsz. Nyiss meg egy böngészőablakot, és navigálj a fejlesztői eszközökhöz. A konzolban találsz egy parancssort; írd be ezt: `let myVariable = 123`, nyomd meg az Entert, majd írd be ezt: `myVariable`. Mi történik? A következő leckékben többet is megtudhatsz ezekről a fogalmakról.

### 🧠 **Változók mesterfokon: ismerkedés a változókkal**

**Nézzük meg, mennyire érzed magad magabiztosnak a változók témájában!:**
- El tudod magyarázni a változó deklarálása és az értékadás közötti különbséget?
- Mi történik, ha a deklarálás előtt próbálsz használni egy változót?
- Mikor választanád a `let` helyett a `const` kulcsszót egy változóhoz?

```mermaid
stateDiagram-v2
    [*] --> Declared: let myVar
    Declared --> Assigned: myVar = 123
    Assigned --> Reassigned: myVar = 456
    Assigned --> [*]: Variable ready!
    Reassigned --> [*]: Updated value
    
    note right of Declared
        Variable exists but
        has no value (undefined)
    end note
    
    note right of Assigned
        Variable contains
        the value 123
    end note
```

> **Gyors tipp**: Gondolj a változókra úgy, mint felcímkézett tárolódobozokra. Létrehozod a dobozt (`let`), beleteszel valamit (`=`), majd később szükség esetén kicserélheted a tartalmát!

## Konstansok

Néha olyan információt kell tárolnod, amelynek a program futása során soha nem szabad megváltoznia. Gondolj a konstansokra úgy, mint az ókori Görögországban Eukleidész által lefektetett matematikai alapelvekre: miután bizonyították és dokumentálták őket, minden későbbi hivatkozás számára változatlanok maradtak.

A konstansok a változókhoz hasonlóan működnek, de egy fontos megkötéssel: miután értéket rendeltél hozzájuk, az nem változtatható meg. Ez a változtathatatlanság segít megelőzni a programod kritikus értékeinek véletlen módosítását.

A konstans deklarálása és inicializálása ugyanazokat az alapelveket követi, mint a változóké, a `const` kulcsszó kivételével. A konstansokat általában csupa nagybetűvel írjuk.

```javascript
const MY_VARIABLE = 123;
```

**Ezt teszi a kód:**
- **Létrehoz** egy nevű konstansot `MY_VARIABLE` 123 értékkel
- **Nagybetűs** névadási konvenciót használ a konstansokhoz
- **Megakadályoz** minden későbbi módosítást

A konstansokra két fő szabály vonatkozik:

- **Azonnal értéket kell adnod nekik** – üres konstans nem megengedett!
- **Az értéküket soha nem változtathatod meg** – a JavaScript hibát jelez, ha megpróbálod. Nézzük, mire gondolok:

   **Egyszerű érték** – A következő NEM megengedett:
   
      ```javascript
      const PI = 3;
      PI = 4; // not allowed
      ```

   **Amit érdemes megjegyezned:**
   - **Megpróbálni** új értéket adni egy konstansnak hibát okoz
   - **Védelmet nyújt** a fontos értékek véletlen módosítása ellen
   - **Biztosítja** hogy az érték a program teljes futása során változatlan maradjon
 
   **Az objektumra mutató hivatkozás védett** – A következő NEM megengedett:
   
      ```javascript
      const obj = { a: 3 };
      obj = { b: 5 } // not allowed
      ```

   **Ezeknek a fogalmaknak a megértése:**
   - **Megakadályozza** hogy az egész objektumot egy új objektumra cseréld
   - **Védi** az eredeti objektumra mutató hivatkozást
   - **Megőrzi** az objektum memóriabeli azonosságát

    **Object value is not protected** - The following IS allowed:
    
      ```javascript
      const obj = { a: 3 };
      obj.a = 5;  // allowed
      ```

      **Breaking down what happens here:**
      - **Modifies** the property value inside the object
      - **Keeps** the same object reference
      - **Demonstrates** that object contents can change while the reference stays constant

   > Megjegyzés: a `const` azt jelenti, hogy a hivatkozás védett az újraértékadástól. Az érték azonban nem _változtathatatlan_ és megváltozhat, különösen akkor, ha összetett szerkezetről, például objektumról van szó.

## Adattípusok

A JavaScript különböző, adattípusoknak nevezett kategóriákba rendezi az információkat. Ez a fogalom arra emlékeztet, ahogyan az ókori tudósok osztályozták a tudást: Arisztotelész különbséget tett az érvelés különböző típusai között, tudva, hogy a logikai alapelvek nem alkalmazhatók egyformán a költészetre, a matematikára és a természetfilozófiára.

Az adattípusok azért fontosak, mert a különböző műveletek eltérő típusú információkkal működnek. Ahogy egy személy nevén nem végezhetsz számtani műveleteket, és egy matematikai egyenletet sem rendezhetsz ábécé szerint, a JavaScript is minden művelethez megfelelő adattípust igényel. Ennek megértése megelőzi a hibákat, és megbízhatóbbá teszi a kódodat.

A változók sokféle értéket tárolhatnak, például számokat és szöveget. Ezeket a különböző értéktípusokat **adattípusnak**. Az adattípusok fontos szerepet játszanak a szoftverfejlesztésben, mert segítenek a fejlesztőknek eldönteni, hogyan írják meg a kódot, és hogyan működjön a szoftver. Emellett egyes adattípusok olyan egyedi tulajdonságokkal rendelkeznek, amelyek segítségével átalakíthatók vagy további információk nyerhetők ki belőlük.

✅ Az adattípusokat JavaScript-primitíveknek is nevezik, mivel ezek a nyelv által biztosított legalacsonyabb szintű adattípusok. Hét primitív adattípus van: string, number, bigint, boolean, undefined, null és symbol. Szánj egy percet arra, hogy elképzeld, mit jelölhetnek ezek a primitívek. Mi az a `zebra`? És mi a helyzet a `0`? `true`?

### Számok

A számok a legegyszerűbb adattípusok a JavaScriptben. Akár olyan egész számokkal dolgozol, mint a 42, olyan tizedes törtekkel, mint a 3.14, vagy negatív számokkal, például a -5-tel, a JavaScript egységesen kezeli őket.

Emlékszel a korábbi változónkra? Az eltárolt 123 valójában number adattípusú érték volt:

```javascript
let myVariable = 123;
```

**Főbb jellemzők:**
- A JavaScript automatikusan felismeri a számértékeket
- Ezekkel a változókkal matematikai műveleteket végezhetsz
- Nincs szükség kifejezett típusdeklarációra

A változók mindenféle számot tárolhatnak, köztük tizedes törteket és negatív számokat is. A számok az aritmetikai operátorokkal is használhatók, amelyekről a [következő részben](#arithmetic-operators).

```mermaid
flowchart LR
    A["🔢 Numbers"] --> B["➕ Addition"]
    A --> C["➖ Subtraction"]
    A --> D["✖️ Multiplication"]
    A --> E["➗ Division"]
    A --> F["📊 Remainder %"]
    
    B --> B1["1 + 2 = 3"]
    C --> C1["5 - 3 = 2"]
    D --> D1["4 * 3 = 12"]
    E --> E1["10 / 2 = 5"]
    F --> F1["7 % 3 = 1"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Aritmetikai operátorok

Az aritmetikai operátorokkal matematikai számításokat végezhetsz a JavaScriptben. Ezek az operátorok ugyanazokat az alapelveket követik, amelyeket a matematikusok évszázadok óta használnak – ugyanazok a jelek szerepeltek olyan tudósok munkáiban is, mint al-Khwarizmi, aki kidolgozta az algebrai jelölésrendszert.

Az operátorok a hagyományos matematikából megszokott módon működnek: az összeadás jele a plusz, a kivonásé a mínusz, és így tovább.

Többféle operátor használható aritmetikai műveletek végrehajtására; ezek közül néhányat az alábbi táblázat sorol fel:

| Jel | Leírás                                                              | Példa                          |
| ------ | ------------------------------------------------------------------------ | -------------------------------- |
| `+`    | **Összeadás**: Két szám összegét számítja ki                          | `1 + 2 //expected answer is 3`   |
| `-`    | **Kivonás**: Két szám különbségét számítja ki                | `1 - 2 //expected answer is -1`  |
| `*`    | **Szorzás**: Két szám szorzatát számítja ki                | `1 * 2 //expected answer is 2`   |
| `/`    | **Osztás**: Két szám hányadosát számítja ki                     | `1 / 2 //expected answer is 0.5` |
| `%`    | **Maradék**: Két szám osztásának maradékát számítja ki | `1 % 2 //expected answer is 1`   |

✅ Próbáld ki! Próbálj ki egy aritmetikai műveletet a böngésződ konzoljában. Meglepnek az eredmények?

### 🧮 **Matematikai készségek felmérése: magabiztos számolás**

**Tedd próbára az aritmetikai ismereteidet:**
- Mi a különbség a `/` (osztás) és a `%` (maradékképzés)?
- Meg tudod jósolni, hogy mennyivel egyenlő `10 % 3` ? (Tipp: nem 3,33...)
- Mire lehet hasznos a maradékképző operátor a programozásban?

```mermaid
pie title "JavaScript Number Operations Usage"
    "Addition (+)" : 35
    "Subtraction (-)" : 20
    "Multiplication (*)" : 20
    "Division (/)" : 15
    "Remainder (%)" : 10
```

> **Gyakorlati tudnivaló**: A maradékképző operátor (%) nagyon hasznos annak ellenőrzésére, hogy egy szám páros-e/vagy páratlan, minták létrehozására, illetve tömbök elemein való körbeléptetésre!

### Karakterláncok

A JavaScriptben a szöveges adatokat karakterláncok jelölik. A „string” kifejezés egymás után felfűzött karakterekre utal, hasonlóan ahhoz, ahogyan a középkori kolostorok írnokai betűket kapcsoltak össze, hogy szavakat és mondatokat alkossanak kézirataikban.

A karakterláncok alapvető fontosságúak a webfejlesztésben. A weboldalon megjelenő minden szöveg – felhasználónevek, gombfeliratok, hibaüzenetek, tartalmak – karakterlánc-adatként van kezelve. A karakterláncok megértése elengedhetetlen a működő felhasználói felületek létrehozásához.

A karakterláncok egyes vagy kettős idézőjelek közé tett karakterekből állnak.

```javascript
'This is a string'
"This is also a string"
let myString = 'This is a string value stored in a variable';
```

**Ezeknek a fogalmaknak a megértése:**
- **Egyes** vagy `'` kettős idézőjeleket `"` használ a karakterláncok megadásához
- **Szöveges** adatokat tárol, amelyek betűket, számokat és szimbólumokat is tartalmazhatnak
- **Karakterlánc-értékeket** rendel változókhoz későbbi felhasználásra
- **Idézőjeleket** igényel, hogy megkülönböztesse a szöveget a változónevektől

Ne felejts el idézőjeleket használni a karakterláncok írásakor, különben a JavaScript változónévnek fogja tekinteni őket.

```mermaid
flowchart TD
    A["📝 Strings"] --> B["Single Quotes"]
    A --> C["Double Quotes"]
    A --> D["Template Literals"]
    
    B --> B1["'Hello World'"]
    C --> C1["\"Hello World\""]
    D --> D1["`Hello \${name}`"]
    
    E["String Operations"] --> F["Concatenation"]
    E --> G["Template Insertion"]
    E --> H["Length & Methods"]
    
    F --> F1["'Hello' + ' ' + 'World'"]
    G --> G1["`Hello \${firstName} \${lastName}`"]
    H --> H1["myString.length"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style D fill:#e8f5e8
    style G fill:#e8f5e8
```

### Karakterláncok formázása

A karakterláncok módosításával szöveges elemeket kapcsolhatsz össze, változókat illeszthetsz be, és dinamikus, a program állapotára reagáló tartalmat hozhatsz létre. Ezzel a technikával programozott módon állíthatsz össze szöveget.

Gyakran több karakterláncot kell összekapcsolnod – ezt a folyamatot konkatenációnak nevezzük.

Két vagy több karakterlánc **összefűzéséhez** vagyis összekapcsolásához használd a `+` operátort.

```javascript
let myString1 = "Hello";
let myString2 = "World";

myString1 + myString2 + "!"; //HelloWorld!
myString1 + " " + myString2 + "!"; //Hello World!
myString1 + ", " + myString2 + "!"; //Hello, World!
```

**Lépésről lépésre a következő történik:**
- **Több karakterláncot** kapcsol össze a `+` operátor használatával
- **Közvetlenül** kapcsolja össze a karakterláncokat, szóköz nélkül az első példában
- **Szóközkaraktereket** ad hozzá `" "` a karakterláncok közé az olvashatóság érdekében
- **Írásjeleket** illeszt be, például vesszőket, a megfelelő formázás érdekében

✅ Miért működik a `1 + 1 = 2` a JavaScriptben, míg a `'1' + '1' = 11?` Gondold végig! És mi a helyzet a `'1' + 1`?

**Sablonliterálok** a karakterláncok formázásának egy másik módját jelentik: idézőjelek helyett a backtick karaktert használjuk. Minden olyan tartalmat, amely nem egyszerű szöveg, helyettesítők közé kell tenni `${ }`. Ez magában foglal minden karakterláncként használt változót is.

```javascript
let myString1 = "Hello";
let myString2 = "World";

`${myString1} ${myString2}!` //Hello World!
`${myString1}, ${myString2}!` //Hello, World!
```

**Nézzük meg az egyes részeket:**
- **Backtick karaktereket** használ `` ` `` a hagyományos idézőjelek helyett sablonliterálok létrehozásához
- **Beágyaz** változókat közvetlenül, a `${}` helyettesítő szintaxisával
- **Pontosan megőrzi** a szóközöket és a formázást úgy, ahogyan megadtad
- **Egy letisztultabb módot kínál** összetett, változókat tartalmazó karakterláncok létrehozására

Mindkét módszerrel elérheted a kívánt formázást, de a sablonliterálok megőrzik a szóközöket és a sortöréseket.

✅ Mikor használnál sablonliterált egyszerű karakterlánc helyett?

### 🔤 **A karakterláncok mesteri kezelése – ellenőrizd a szövegmanipulációs készségeidet**

**Mérd fel, mennyire értesz a karakterláncokhoz:**
- El tudod magyarázni, miért `'1' + '1'` egyenlő `'11'` helyett `2`?
- Melyik karakterlánc-módszert találod olvashatóbbnak: az összefűzést vagy a sablonliterálokat?
- Mi történik, ha elfelejted az idézőjeleket a karakterlánc körül?

```mermaid
stateDiagram-v2
    [*] --> PlainText: "Hello"
    [*] --> Variable: name = "Alice"
    PlainText --> Concatenated: + " " + name
    Variable --> Concatenated
    PlainText --> Template: `Hello ${name}`
    Variable --> Template
    Concatenated --> Result: "Hello Alice"
    Template --> Result
    
    note right of Concatenated
        Traditional method
        More verbose
    end note
    
    note right of Template
        Modern ES6 syntax
        Cleaner & more readable
    end note
```

> **Profi tipp**: Összetett karakterláncok létrehozásakor általában a sablonliterálokat részesítik előnyben, mert olvashatóbbak, és a többsoros karakterláncokat is szépen kezelik!

### Logikai értékek

A logikai értékek az adatok legegyszerűbb formáját képviselik: mindössze két értéket vehetnek fel – `true` vagy `false`. Ez a bináris logikai rendszer George Boole munkásságáig nyúlik vissza; a 19. századi matematikus dolgozta ki a Boole-algebrát.

Egyszerűségük ellenére a logikai értékek elengedhetetlenek a programlogikához. Lehetővé teszik, hogy a kód feltételek alapján hozzon döntéseket – például arról, hogy egy felhasználó be van-e jelentkezve, rákattintottak-e egy gombra, vagy teljesülnek-e bizonyos feltételek.

A logikai értékek csak kétféle értéket vehetnek fel: `true` vagy `false`. A logikai értékek segíthetnek eldönteni, hogy mely kódsorok fussanak le bizonyos feltételek teljesülésekor. Sok esetben a [operátorok](#arithmetic-operators) segítenek beállítani egy logikai értékét, és gyakran láthatsz vagy írhatsz olyan változókat, amelyeket egy operátorral inicializálnak vagy frissítenek.

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

**A fentiekben:**
- **Létrehoztunk** egy változót, amely a logikai értéket tárolja `true`
- **Bemutattuk** a logikai érték tárolásának módját `false`
- **Használtuk** a pontos kulcsszavakat `true` és `false` (nincs szükség idézőjelekre)
- **Előkészítettük** ezeket a változókat a feltételes utasításokban való használatra

✅ Egy változó „truthy”-nak tekinthető, ha logikai értékként kiértékelve igaz `true`. Érdekesség, hogy JavaScriptben [minden érték truthy, kivéve, ha falsy értékként van meghatározva](https://developer.mozilla.org/docs/Glossary/Truthy).

```mermaid
flowchart LR
    A["🔘 Boolean Values"] --> B["true"]
    A --> C["false"]
    
    D["Truthy Values"] --> D1["'hello'"]
    D --> D2["42"]
    D --> D3["[]"]
    D --> D4["{}"]
    
    E["Falsy Values"] --> E1["false"]
    E --> E2["0"]
    E --> E3["''"]
    E --> E4["null"]
    E --> E5["undefined"]
    E --> E6["NaN"]
    
    style B fill:#e8f5e8
    style C fill:#ffebee
    style D fill:#e3f2fd
    style E fill:#fff3e0
```

### 🎯 **Logikai értékek ellenőrzése – döntéshozatali készségek**

**Tedd próbára, mennyire érted a logikai értékeket:**
- Szerinted miért vannak a JavaScriptben „truthy” és „falsy” értékek azon kívül, hogy `true` és `false`?
- Meg tudod jósolni, hogy ezek közül melyik falsy: `0`, `"0"`, `[]`, `"false"`?
- Hogyan segíthetnek a logikai értékek a program futásának vezérlésében?

```mermaid
pie title "Common Boolean Use Cases"
    "Conditional Logic" : 40
    "User State" : 25
    "Feature Toggles" : 20
    "Validation" : 15
```

> **Ne feledd**: JavaScriptben mindössze 6 falsy érték van: `false`, `0`, `""`, `null`, `undefined`, és `NaN`. Minden más truthy!

---

## 📊 **Az adattípus-eszköztárad összefoglalója**

```mermaid
graph TD
    A["🎯 JavaScript Data Types"] --> B["📦 Variables"]
    A --> C["🔢 Numbers"]
    A --> D["📝 Strings"]
    A --> E["🔘 Booleans"]
    
    B --> B1["let mutable"]
    B --> B2["const immutable"]
    
    C --> C1["42, 3.14, -5"]
    C --> C2["+ - * / %"]
    
    D --> D1["'quotes' or \\\"quotes\\\""]
    D --> D2["`template literals`"]
    
    E --> E1["true or false"]
    E --> E2["truthy vs falsy"]
    
    F["⚡ Key Concepts"] --> F1["Type matters for operations"]
    F --> F2["JavaScript is dynamically typed"]
    F --> F3["Variables can change types"]
    F --> F4["Naming is case-sensitive"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

## GitHub Copilot Agent kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Hozz létre egy személyes információkezelőt, amely bemutatja az ebben a leckében megismert összes JavaScript-adattípust, miközben valós adatokkal kapcsolatos helyzeteket kezel.

**Utasítás:** Készíts egy JavaScript-programot, amely létrehoz egy felhasználói profilobjektumot, benne egy személy nevével (karakterlánc), életkorával (szám), tanulói státuszával (logikai érték), kedvenc színeinek tömbjével, valamint egy címobjektummal, amelynek tulajdonságai az utca, a város és az irányítószám. Tartalmazzon függvényeket a profiladatok megjelenítésére és az egyes mezők frissítésére. Mutasd be a karakterláncok összefűzését, a sablonliterálokat, az életkorral végzett aritmetikai műveleteket, valamint a tanulói státuszhoz használt logikai műveleteket.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

A JavaScriptnek vannak olyan viselkedései, amelyek váratlanul érhetik a fejlesztőket. Íme egy klasszikus példa, amit érdemes megvizsgálni: próbáld beírni ezt a böngésződ konzoljába: `let age = 1; let Age = 2; age == Age` és figyeld meg az eredményt. Az eredmény `false` – ki tudod deríteni, miért?

Ez csak egy a sok JavaScript-viselkedés közül, amelyet érdemes megérteni. Ha ismered ezeket a sajátosságokat, megbízhatóbb kódot írhatsz, és hatékonyabban hibakereshetsz.

## Lecke utáni kvíz
[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/8)

## Ismétlés és önálló tanulás

Nézd meg [ezt a JavaScript-gyakorlatokat tartalmazó listát](https://css-tricks.com/snippets/javascript/) és próbálj ki egyet. Mit tanultál?

## Feladat

[Gyakorlat az adattípusokkal](assignment.md)

## 🚀 A JavaScript-adattípusok mesteri elsajátításának ütemterve

### ⚡ **Mit érhetsz el a következő 5 percben?**
- [ ] Nyisd meg a böngésződ konzolját, és hozz létre 3 változót különböző adattípusokkal
- [ ] Próbáld ki a kihívást: `let age = 1; let Age = 2; age == Age` és derítsd ki, miért hamis az eredmény
- [ ] Gyakorold a karakterláncok összefűzését a neveddel és a kedvenc számoddal
- [ ] Teszteld, mi történik, ha egy számot egy karakterlánchoz adsz

### 🎯 **Mit érhetsz el egy óra alatt?**
- [ ] Töltsd ki a lecke utáni kvízt, és ismételd át a nehezen érthető fogalmakat
- [ ] Készíts egy mini számológépet, amely két számot összead, kivon, összeszoroz és eloszt
- [ ] Készíts egyszerű névformázót sablonliterálokkal
- [ ] Vizsgáld meg a különbségeket a `==` és az `===` összehasonlító operátorok között
- [ ] Gyakorold az átalakítást a különböző adattípusok között

### 📅 **JavaScript-alapok egy hét alatt**
- [ ] Teljesítsd a feladatot magabiztosan és kreatívan
- [ ] Hozz létre személyes profilobjektumot az összes megtanult adattípus felhasználásával
- [ ] Gyakorolj a [CSS-Tricks JavaScript-gyakorlataival](https://css-tricks.com/snippets/javascript/)
- [ ] Készíts egyszerű űrlapellenőrzőt logikai műveletekkel
- [ ] Kísérletezz a tömb- és objektum-adattípusokkal (betekintés a következő leckékbe)
- [ ] Csatlakozz egy JavaScript-közösséghez, és tegyél fel kérdéseket az adattípusokról

### 🌟 **Átalakulás egy hónap alatt**
- [ ] Építsd be az adattípusokról szerzett tudásodat nagyobb programozási projektekbe
- [ ] Értsd meg, mikor és miért érdemes az egyes adattípusokat használni a valódi alkalmazásokban
- [ ] Segíts más kezdőknek megérteni a JavaScript alapjait
- [ ] Készíts egy kis alkalmazást, amely különféle felhasználói adatokat kezel
- [ ] Ismerkedj meg olyan haladó adattípus-fogalmakal, mint a típuskonverzió és a szigorú egyenlőség
- [ ] Járulj hozzá nyílt forráskódú JavaScript-projektekhez a dokumentáció fejlesztésével

### 🧠 **Végső ellenőrzés az adattípusok mesteri elsajátításáról**

**Ünnepeld meg, hogy leraktad a JavaScript alapjait:**
- Melyik adattípus viselkedése lepett meg a legjobban?
- Mennyire érzed magad magabiztosnak abban, hogy elmagyarázd egy barátodnak a változók és az állandók közötti különbséget?
- Mi volt a legérdekesebb dolog, amit a JavaScript típusrendszeréről felfedeztél?
- Milyen valós alkalmazást tudnál elképzelni, amelyet ezekkel az alapokkal építenél?

```mermaid
journey
    title Your JavaScript Confidence Journey
    section Today
      Confused: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Understanding: 5: You
      Building: 5: You
    section Next Month
      Problem Solving: 5: You
      Teaching Others: 5: You
      Real Projects: 5: You
```

> 💡 **Leraktad az alapokat!** Az adattípusok megértése olyan, mint megtanulni az ábécét, mielőtt történeteket írnánk. Minden JavaScript-program, amelyet valaha írsz, ezeket az alapvető fogalmakat fogja használni. Most már rendelkezel azokkal az építőelemekkel, amelyekkel interaktív webhelyeket és dinamikus alkalmazásokat hozhatsz létre, valamint valós problémákat oldhatsz meg kóddal. Üdvözlünk a JavaScript csodálatos világában!! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->