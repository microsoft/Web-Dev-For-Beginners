# Základy JavaScriptu: Datové typy

![Základy JavaScriptu – datové typy](../../../../translated_images/cs/webdev101-js-datatypes.4cc470179730702c.webp)
> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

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

Datové typy jsou jedním ze základních konceptů JavaScriptu, se kterými se setkáte v každém programu, který napíšete. Představte si datové typy jako systém třídění, který používali dávní alexandrijští knihovníci – měli vyhrazená místa pro svitky s poezií, matematikou a historickými záznamy. JavaScript organizuje informace podobným způsobem do různých kategorií podle jejich typu.

V této lekci prozkoumáme základní datové typy, díky kterým JavaScript funguje. Naučíte se pracovat s čísly, textem, pravdivými a/nepravdivými hodnotami a pochopíte, proč je pro vaše programy důležité zvolit správný typ. Tyto koncepty se mohou zpočátku zdát abstraktní, ale praxí vám přejdou do krve.

Když porozumíte datovým typům, všechno ostatní v JavaScriptu vám bude mnohem jasnější. Stejně jako architekti potřebují před stavbou katedrály znát různé stavební materiály, i tyto základy budou oporou všemu, co budete v budoucnu vytvářet.

## Kvíz před lekcí
[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/7)

Tato lekce se věnuje základům JavaScriptu, jazyka, který zajišťuje interaktivitu na webu.

> Tuto lekci si můžete projít na [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-variables/?WT.mc_id=academic-77807-sagibbon)!

[![Proměnné](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Variables in JavaScript")

[![Datové typy v JavaScriptu](https://img.youtube.com/vi/AWfA95eLdq8/0.jpg)](https://youtube.com/watch?v=AWfA95eLdq8 "Data Types in JavaScript")

> 🎥 Kliknutím na obrázky výše si přehrajete videa o proměnných a datových typech

Začněme proměnnými a datovými typy, které obsahují!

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

## Proměnné

Proměnné jsou základními stavebními kameny programování. Podobně jako označené nádoby, do kterých středověcí alchymisté ukládali různé látky, umožňují proměnné uchovávat informace a pojmenovat je tak, abyste se na ně mohli později odkazovat. Potřebujete si zapamatovat něčí věk? Uložte ho do proměnné s názvem `age`. Chcete sledovat jméno uživatele? Uchovávejte ho v proměnné s názvem `userName`.

Zaměříme se na moderní způsob vytváření proměnných v JavaScriptu. Postupy, které se zde naučíte, vycházejí z dlouholetého vývoje jazyka a osvědčených postupů programátorské komunity.

Vytvoření a **deklarace** proměnné má následující syntaxi **[keyword] [name]**. Skládá se ze dvou částí:

- **Klíčové slovo**. Použijte `let` pro proměnné, jejichž hodnota se může měnit, nebo `const` pro hodnoty, které zůstávají stejné.
- **Název proměnné**, jde o výstižný název, který si zvolíte sami.

✅ Klíčové slovo `let` bylo zavedeno v ES6 a dává proměnné takzvaný _blokový rozsah platnosti_. Doporučuje se používat `let` nebo `const` namísto staršího klíčového slova `var` . Blokovým rozsahům platnosti se budeme podrobněji věnovat v dalších částech.

### Úkol – práce s proměnnými

1. **Deklarujte proměnnou**. Začněme vytvořením naší první proměnné:

    ```javascript
    let myVariable;
    ```

   **Co se tím provede:**
   - Tím JavaScriptu říkáte, aby vytvořil úložné místo s názvem `myVariable`
   - JavaScript této proměnné vyhradí místo v paměti
   - Proměnná zatím nemá žádnou hodnotu (nedefinováno)

2. **Přiřaďte jí hodnotu**. Teď do proměnné něco vložme:

    ```javascript
    myVariable = 123;
    ```

   **Jak funguje přiřazení:**
   - Operátor `=` přiřadí naší proměnné hodnotu 123
   - Proměnná nyní obsahuje tuto hodnotu, místo aby byla nedefinovaná
   - Na tuto hodnotu se můžete odkazovat v celém kódu pomocí `myVariable`

   > Poznámka: použitím `=` v této lekci máme na mysli použití „operátoru přiřazení“, který slouží k nastavení hodnoty proměnné. Nevyjadřuje rovnost.

3. **Udělejte to chytře**. Ve skutečnosti můžeme oba kroky spojit:

    ```javascript
    let myVariable = 123;
    ```

    **Tento postup je efektivnější:**
    - Proměnnou deklarujete a přiřadíte jí hodnotu v jediném příkazu
    - Jde o běžný postup mezi vývojáři
    - Zkracuje kód a přitom zachovává jeho srozumitelnost

4. **Změňte názor**. Co když chceme uložit jiné číslo?

   ```javascript
   myVariable = 321;
   ```

   **Pochopení opětovného přiřazení:**
   - Proměnná nyní obsahuje hodnotu 321 namísto 123
   - Předchozí hodnota se nahradí – proměnné uchovávají vždy jen jednu hodnotu
   - Právě tato proměnlivost je hlavní vlastností proměnných deklarovaných pomocí `let`

   ✅ Vyzkoušejte si to! JavaScript můžete psát přímo v prohlížeči. Otevřete okno prohlížeče a přejděte do vývojářských nástrojů. V konzoli najdete výzvu; zadejte `let myVariable = 123`, stiskněte Enter a potom zadejte `myVariable`. Co se stane? V dalších lekcích se o těchto konceptech dozvíte více.

### 🧠 **Ověřte si znalosti proměnných: osvojte si základy**

**Ukažme si, jak si s proměnnými rozumíte:**
- Dokážete vysvětlit rozdíl mezi deklarováním a přiřazením hodnoty proměnné?
- Co se stane, když se pokusíte použít proměnnou před její deklarací?
- Kdy byste pro proměnnou zvolili `let` namísto `const` ?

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

> **Rychlý tip**: Představte si proměnné jako označené úložné schránky. Vytvoříte schránku (`let`), něco do ní vložíte (`=`)a později můžete její obsah podle potřeby vyměnit!

## Konstanty

Někdy potřebujete uchovávat informace, které se během běhu programu nikdy nesmějí změnit. Představte si konstanty jako matematické principy, které ustanovil Eukleidés ve starověkém Řecku – jakmile byly dokázány a zaznamenány, zůstaly neměnné pro veškeré budoucí použití.

Konstanty fungují podobně jako proměnné, ale mají jedno důležité omezení: jakmile jim přiřadíte hodnotu, už ji nelze změnit. Tato neměnnost pomáhá předcházet nechtěným úpravám důležitých hodnot ve vašem programu.

Deklarace a inicializace konstanty se řídí stejnými zásadami jako u proměnné, s výjimkou `const` klíčového slova. Konstanty se obvykle deklarují výhradně velkými písmeny.

```javascript
const MY_VARIABLE = 123;
```

**Tento kód dělá následující:**
- **Vytvoří** konstantu s názvem `MY_VARIABLE` a hodnotou 123
- **Používá** konvenci, podle které se názvy konstant zapisují velkými písmeny
- **Zabraňuje** jakýmkoli budoucím změnám této hodnoty

Pro konstanty platí dvě hlavní pravidla:

- **Hned při jejich deklaraci jim musíte přiřadit hodnotu** – prázdné konstanty nejsou povoleny!
- **Tuto hodnotu nikdy nemůžete změnit** – JavaScript vyvolá chybu, pokud se o to pokusíte. Ukažme si, co tím myslím:

   **Jednoduchá hodnota** – Následující není povoleno:
   
      ```javascript
      const PI = 3;
      PI = 4; // not allowed
      ```

   **Co si zapamatovat:**
   - **Pokusy** o opětovné přiřazení hodnoty konstantě způsobí chybu
   - **Chrání** důležité hodnoty před nechtěnými změnami
   - **Zajišťuje** konzistentní hodnotu v celém programu
 
   **Odkaz na objekt je chráněn** – Následující není povoleno:
   
      ```javascript
      const obj = { a: 3 };
      obj = { b: 5 } // not allowed
      ```

   **Pochopení těchto konceptů:**
   - **Zabraňuje** nahrazení celého objektu novým objektem
   - **Chrání** odkaz na původní objekt
   - **Zachovává** identitu objektu v paměti

    **Object value is not protected** - The following IS allowed:
    
      ```javascript
      const obj = { a: 3 };
      obj.a = 5;  // allowed
      ```

      **Breaking down what happens here:**
      - **Modifies** the property value inside the object
      - **Keeps** the same object reference
      - **Demonstrates** that object contents can change while the reference stays constant

   > Poznámka: `const` znamená, že odkaz je chráněn před opětovným přiřazením. Hodnota však není _neměnná_ a může se měnit, zejména jde-li o složitou strukturu, jako je objekt.

## Datové typy

JavaScript organizuje informace do různých kategorií zvaných datové typy. Tento koncept připomíná způsob, jakým dávní učenci třídili vědění – Aristoteles rozlišoval různé druhy uvažování a věděl, že logické principy nelze uplatňovat stejně na poezii, matematiku a přírodní filozofii.

Datové typy jsou důležité, protože různé operace pracují s různými druhy informací. Stejně jako nelze počítat se jménem člověka ani řadit matematickou rovnici podle abecedy, JavaScript vyžaduje pro každou operaci odpovídající datový typ. Když tomu porozumíte, předejdete chybám a váš kód bude spolehlivější.

Proměnné mohou uchovávat mnoho různých druhů hodnot, například čísla a text. Tyto různé druhy hodnot se označují jako **datový typ**. Datové typy jsou důležitou součástí vývoje softwaru, protože pomáhají vývojářům rozhodovat o tom, jak má být kód napsán a jak má software fungovat. Některé datové typy mají navíc jedinečné vlastnosti, které umožňují hodnotu upravovat nebo z ní získávat další informace.

✅ Datové typy se také označují jako primitivní datové typy JavaScriptu, protože jde o nejnižší úroveň datových typů, které jazyk poskytuje. Existuje 7 primitivních datových typů: string, number, bigint, boolean, undefined, null a symbol. Zkuste si představit, co by každá z těchto primitivních hodnot mohla představovat. Co je `zebra`? A co třeba `0`? `true`?

### Čísla

Čísla jsou v JavaScriptu nejjednodušším datovým typem. Ať už pracujete s celými čísly, jako je 42, desetinnými čísly, jako je 3.14, nebo zápornými čísly, jako je -5, JavaScript s nimi zachází jednotně.

Vzpomínáte na naši dřívější proměnnou? Hodnota 123, kterou jsme do ní uložili, byla ve skutečnosti datovým typem číslo:

```javascript
let myVariable = 123;
```

**Klíčové vlastnosti:**
- JavaScript číselné hodnoty rozpoznává automaticky
- S těmito proměnnými můžete provádět matematické operace
- Není nutné výslovně deklarovat typ

Proměnné mohou uchovávat všechny druhy čísel, včetně desetinných a záporných. Čísla lze také používat s aritmetickými operátory, kterým se věnuje [následující část](#arithmetic-operators).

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

### Aritmetické operátory

Aritmetické operátory umožňují provádět matematické výpočty v JavaScriptu. Tyto operátory se řídí stejnými principy, jaké matematici používají už po staletí – jde o stejné symboly, které se objevovaly v dílech učenců, jako byl al-Chvárizmí, jenž rozvinul algebraický zápis.

Operátory fungují podle očekávání vycházejícího z tradiční matematiky: plus pro sčítání, minus pro odčítání a tak dále.

Při provádění aritmetických operací lze použít několik typů operátorů; některé z nich jsou uvedeny zde:

| Symbol | Popis                                                              | Příklad                          |
| ------ | ------------------------------------------------------------------------ | -------------------------------- |
| `+`    | **Sčítání**: Vypočítá součet dvou čísel                          | `1 + 2 //expected answer is 3`   |
| `-`    | **Odčítání**: Vypočítá rozdíl dvou čísel                | `1 - 2 //expected answer is -1`  |
| `*`    | **Násobení**: Vypočítá součin dvou čísel                | `1 * 2 //expected answer is 2`   |
| `/`    | **Dělení**: Vypočítá podíl dvou čísel                     | `1 / 2 //expected answer is 0.5` |
| `%`    | **Zbytek po dělení**: Vypočítá zbytek po dělení dvou čísel | `1 % 2 //expected answer is 1`   |

✅ Vyzkoušejte si to! Vyzkoušejte aritmetickou operaci v konzoli svého prohlížeče. Překvapí vás výsledky?

### 🧮 **Ověřte si matematické dovednosti: počítejte s jistotou**

**Ověřte si, jak rozumíte aritmetice:**
- Jaký je rozdíl mezi `/` (dělením) a `%` (zbytkem po dělení)?
- Dokážete předpovědět, čemu se rovná `10 % 3` ? (Nápověda: není to 3,33...)
- Proč by se operátor zbytku po dělení mohl v programování hodit?

```mermaid
pie title "JavaScript Number Operations Usage"
    "Addition (+)" : 35
    "Subtraction (-)" : 20
    "Multiplication (*)" : 20
    "Division (/)" : 15
    "Remainder (%)" : 10
```

> **Praktické využití**: Operátor zbytku po dělení (%) se skvěle hodí ke zjištění, zda jsou čísla sudá/nebo lichá, k vytváření vzorů či k cyklickému procházení polí!

### Řetězce

Textová data se v JavaScriptu reprezentují jako řetězce. Pojem „řetězec“ vychází z představy znaků navázaných za sebou, podobně jako písaři ve středověkých klášterech spojovali písmena do slov a vět ve svých rukopisech.

Řetězce jsou základem vývoje webu. Každý text zobrazený na webové stránce – uživatelská jména, popisky tlačítek, chybové zprávy i obsah – se zpracovává jako řetězcová data. Porozumění řetězcům je nezbytné pro tvorbu funkčních uživatelských rozhraní.

Řetězce jsou posloupnosti znaků uzavřené mezi jednoduchými nebo dvojitými uvozovkami.

```javascript
'This is a string'
"This is also a string"
let myString = 'This is a string value stored in a variable';
```

**Pochopení těchto konceptů:**
- **Používá** buď jednoduché uvozovky `'` nebo dvojité uvozovky `"` k vymezení řetězců
- **Uchovává** textová data, která mohou obsahovat písmena, čísla i symboly
- **Přiřazuje** řetězcové hodnoty proměnným pro pozdější použití
- **Vyžaduje** uvozovky, které odlišují text od názvů proměnných

Při zápisu řetězce nezapomeňte použít uvozovky, jinak bude JavaScript předpokládat, že jde o název proměnné.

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

### Formátování řetězců

Manipulace s řetězci umožňuje spojovat textové prvky, vkládat proměnné a vytvářet dynamický obsah, který reaguje na stav programu. Díky této technice můžete vytvářet text programově.

Často potřebujete spojit více řetězců dohromady – tomuto procesu se říká konkatenace.

Chcete-li **zřetězit** dva nebo více řetězců, tedy je spojit, použijte operátor `+` .

```javascript
let myString1 = "Hello";
let myString2 = "World";

myString1 + myString2 + "!"; //HelloWorld!
myString1 + " " + myString2 + "!"; //Hello World!
myString1 + ", " + myString2 + "!"; //Hello, World!
```

**Následuje popis jednotlivých kroků:**
- **Spojí** více řetězců pomocí operátoru `+` .
- **Spojí** řetězce přímo za sebou, bez mezer v prvním příkladu
- **Přidá** mezery `" "` mezi řetězce, aby byl výsledek přehlednější
- **Vloží** interpunkční znaménka, například čárky, a vytvoří správně formátovaný text

✅ Proč se `1 + 1 = 2` v JavaScriptu, ale `'1' + '1' = 11?` Zamyslete se nad tím. A co `'1' + 1`?

**Řetězcové literály šablon** jsou dalším způsobem formátování řetězců. Místo uvozovek se používá zpětný apostrof. Vše, co není prostý text, musí být umístěno do zástupných výrazů `${ }`. Patří sem všechny proměnné, které mohou obsahovat řetězce.

```javascript
let myString1 = "Hello";
let myString2 = "World";

`${myString1} ${myString2}!` //Hello World!
`${myString1}, ${myString2}!` //Hello, World!
```

**Pojďme si jednotlivé části vysvětlit:**
- **Používají** zpětné apostrofy `` ` `` místo běžných uvozovek k vytváření řetězcových literálů šablon
- **Vkládají** proměnné přímo pomocí `${}` syntaxe zástupných výrazů
- **Zachovávají** mezery a formátování přesně tak, jak jsou zapsány
- **Nabízejí** čistší způsob vytváření složitých řetězců s proměnnými

Svých cílů při formátování můžete dosáhnout oběma způsoby, ale řetězcové literály šablon zachovávají mezery i zalomení řádků.

✅ Kdy byste použili řetězcový literál šablony a kdy běžný řetězec?

### 🔤 **Ověření zvládnutí řetězců: jistota při práci s textem**

**Ověřte si své znalosti řetězců:**
- Dokážete vysvětlit, proč `'1' + '1'` se rovná `'11'` místo `2`?
- Která metoda práce s řetězci je podle vás přehlednější: konkatenace, nebo řetězcové literály šablon?
- Co se stane, když kolem řetězce zapomenete uvozovky?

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

> **Tip**: U složitějšího sestavování řetězců se obecně upřednostňují řetězcové literály šablon, protože jsou přehlednější a skvěle si poradí s víceřádkovými řetězci!

### Logické hodnoty

Logické hodnoty představují nejjednodušší formu dat: mohou nabývat pouze jedné ze dvou hodnot – `true` nebo `false`. Tento systém binární logiky vychází z práce George Boolea, matematika z 19. století, který vytvořil Booleovu algebru.

Navzdory své jednoduchosti jsou logické hodnoty pro logiku programu nezbytné. Umožňují kódu rozhodovat na základě podmínek – například zda je uživatel přihlášený, zda bylo kliknuto na tlačítko nebo zda jsou splněna určitá kritéria.

Logické hodnoty mohou nabývat pouze dvou hodnot: `true` nebo `false`. Logické hodnoty mohou pomoci rozhodnout, které řádky kódu se mají spustit, když jsou splněny určité podmínky. V mnoha případech [operátory](#arithmetic-operators) pomáhají nastavit hodnotu logické proměnné a často si všimnete, že proměnné inicializujete nebo aktualizujete jejich hodnoty pomocí operátoru.

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

**Ve výše uvedeném příkladu jsme:**
- **Vytvořili** proměnnou, která ukládá logickou hodnotu `true`
- **Ukázali** jak uložit logickou hodnotu `false`
- **Použili** přesná klíčová slova `true` a `false` (bez nutnosti uvozovek)
- **Připravili** tyto proměnné k použití v podmíněných příkazech

✅ Proměnnou lze považovat za „truthy“, pokud se vyhodnotí jako logická hodnota `true`. Zajímavé je, že v JavaScriptu jsou [všechny hodnoty truthy, pokud nejsou definovány jako falsy](https://developer.mozilla.org/docs/Glossary/Truthy).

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

### 🎯 **Ověření logických hodnot: schopnost rozhodovat**

**Ověřte si své znalosti logických hodnot:**
- Proč si myslíte, že JavaScript používá hodnoty „truthy“ a „falsy“ i jiné než jen `true` a `false`?
- Dokážete předpovědět, která z těchto hodnot je falsy: `0`, `"0"`, `[]`, `"false"`?
- Jak mohou být logické hodnoty užitečné při řízení toku programu?

```mermaid
pie title "Common Boolean Use Cases"
    "Conditional Logic" : 40
    "User State" : 25
    "Feature Toggles" : 20
    "Validation" : 15
```

> **Nezapomeňte**: V JavaScriptu existuje pouze 6 hodnot typu falsy: `false`, `0`, `""`, `null`, `undefined`, a `NaN`. Všechny ostatní jsou truthy!

---

## 📊 **Shrnutí sady nástrojů pro práci s datovými typy**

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

## Výzva pro agenta GitHub Copilot 🚀

Pomocí režimu agenta vyřešte následující výzvu:

**Popis:** Vytvořte správce osobních údajů, který předvede všechny datové typy JavaScriptu probírané v této lekci a bude pracovat s daty z reálného světa.

**Zadání:** Vytvořte program v JavaScriptu, který vytvoří objekt uživatelského profilu obsahující jméno osoby (řetězec), věk (číslo), informaci o tom, zda je studentem (logická hodnota), oblíbené barvy jako pole a objekt adresy s vlastnostmi ulice, město a PSČ. Zahrňte funkce pro zobrazení informací profilu a aktualizaci jednotlivých polí. Předveďte konkatenaci řetězců, řetězcové literály šablon, aritmetické operace s věkem a logiku s logickými hodnotami pro informaci o studiu.

Další informace o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Některé způsoby chování JavaScriptu mohou vývojáře zaskočit. Zde je klasický příklad k prozkoumání: zkuste zadat do konzole prohlížeče: `let age = 1; let Age = 2; age == Age` a sledujte výsledek. Vrátí `false` – dokážete zjistit proč?

Jde o jedno z mnoha specifik JavaScriptu, která stojí za to znát. Znalost těchto zvláštností vám pomůže psát spolehlivější kód a efektivněji ladit problémy.

## Kvíz po lekci
[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/8)

## Opakování a samostudium

Podívejte se na [tento seznam cvičení z JavaScriptu](https://css-tricks.com/snippets/javascript/) a zkuste jedno z nich. Co jste se naučili?

## Úkol

[Procvičování datových typů](assignment.md)

## 🚀 Časová osa vašeho zvládnutí datových typů JavaScriptu

### ⚡ **Co zvládnete během příštích 5 minut**
- [ ] Otevřete konzoli prohlížeče a vytvořte 3 proměnné s různými datovými typy
- [ ] Vyzkoušejte výzvu: `let age = 1; let Age = 2; age == Age` a zjistěte, proč je výsledek false
- [ ] Procvičte si konkatenaci řetězce se svým jménem a oblíbeným číslem
- [ ] Vyzkoušejte, co se stane, když k řetězci přičtete číslo

### 🎯 **Čeho můžete dosáhnout během této hodiny**
- [ ] Dokončete kvíz po lekci a zopakujte si všechny nejasné pojmy
- [ ] Vytvořte jednoduchou kalkulačku, která sčítá, odčítá, násobí a dělí dvě čísla
- [ ] Vytvořte jednoduchý formátovač jmen pomocí řetězcových literálů šablon
- [ ] Prozkoumejte rozdíly mezi `==` a `===` porovnávacími operátory
- [ ] Procvičte si převádění mezi různými datovými typy

### 📅 **Váš týdenní základ JavaScriptu**
- [ ] Dokončete úkol s jistotou a kreativně
- [ ] Vytvořte objekt osobního profilu s použitím všech probraných datových typů
- [ ] Procvičujte s využitím [cvičení z JavaScriptu na CSS-Tricks](https://css-tricks.com/snippets/javascript/)
- [ ] Vytvořte jednoduchý validátor formuláře s využitím logických hodnot
- [ ] Experimentujte s datovými typy pole a objekt (ukázka nadcházejících lekcí)
- [ ] Připojte se ke komunitě JavaScriptu a ptejte se na datové typy

### 🌟 **Vaše proměna během měsíce**
- [ ] Využívejte znalosti datových typů ve větších programátorských projektech
- [ ] Zjistěte, kdy a proč používat jednotlivé datové typy v reálných aplikacích
- [ ] Pomozte ostatním začátečníkům porozumět základům JavaScriptu
- [ ] Vytvořte malou aplikaci, která spravuje různé typy uživatelských dat
- [ ] Prozkoumejte pokročilé koncepty datových typů, například koercí typů a striktní rovnost
- [ ] Přispějte k open-source projektům v JavaScriptu vylepšením dokumentace

### 🧠 **Závěrečné ověření zvládnutí datových typů**

**Oslavte své základy JavaScriptu:**
- Který datový typ vás svým chováním nejvíce překvapil?
- Jak jistě se cítíte při vysvětlování rozdílu mezi proměnnými a konstantami kamarádovi?
- Co nejzajímavějšího jste zjistili o typovém systému JavaScriptu?
- Jakou aplikaci z reálného světa si dokážete představit vytvořit pomocí těchto základů?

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

> 💡 **Položili jste základy!** Porozumět datovým typům je jako naučit se abecedu, než začnete psát příběhy. Každý program v JavaScriptu, který kdy napíšete, bude používat tyto základní koncepty. Nyní máte stavební kameny k vytváření interaktivních webů, dynamických aplikací a řešení problémů z reálného světa pomocí kódu. Vítejte v úžasném světě JavaScriptu! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->