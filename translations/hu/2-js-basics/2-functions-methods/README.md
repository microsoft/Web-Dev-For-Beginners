# JavaScript-alapok: metódusok és függvények

![JavaScript-alapok – függvények](../../../../translated_images/hu/webdev101-js-functions.be049c4726e94f8b.webp)
> Sketchnote: [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Functions Adventure
    section Foundation
      Function Syntax: 5: You
      Calling Functions: 4: You
      Parameters & Arguments: 5: You
    section Advanced Concepts
      Return Values: 4: You
      Default Parameters: 5: You
      Function Composition: 4: You
    section Modern JavaScript
      Arrow Functions: 5: You
      Anonymous Functions: 4: You
      Higher-Order Functions: 5: You
```

## Óra előtti kvíz
[Óra előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/9)

Ugyanannak a kódnak az ismételt megírása a programozás egyik leggyakoribb bosszúsága. A függvények úgy oldják meg ezt a problémát, hogy lehetővé teszik a kód újrafelhasználható blokkokba csomagolását. Gondolj a függvényekre úgy, mint azokra a szabványosított alkatrészekre, amelyek forradalmivá tették Henry Ford futószalagját – ha egyszer létrehozol egy megbízható alkatrészt, bárhol felhasználhatod, ahol szükség van rá, anélkül hogy mindent elölről kellene kezdened.

A függvények lehetővé teszik, hogy kódrészleteket csomagolj össze, így újra felhasználhatod őket a programodban. Ahelyett, hogy mindenhol ugyanazt a logikát másolnád és illesztenéd be, egyszer létrehozhatsz egy függvényt, majd bármikor meghívhatod, amikor szükséged van rá. Ez a megközelítés rendezetten tartja a kódodat, és jelentősen megkönnyíti a frissítéseket.

Ebben a leckében megtanulod, hogyan hozhatsz létre saját függvényeket, hogyan adhatsz át nekik információt, és hogyan kaphatsz vissza hasznos eredményeket. Felfedezed a függvények és a metódusok közötti különbséget, megismered a modern szintaktikai megoldásokat, és megnézed, hogyan működhetnek együtt a függvények. Lépésről lépésre építjük fel ezeket a fogalmakat.

[![Metódusok és függvények](https://img.youtube.com/vi/XgKsD6Zwvlc/0.jpg)](https://youtube.com/watch?v=XgKsD6Zwvlc "Metódusok és függvények")

> 🎥 Kattints a fenti képre a metódusokról és függvényekről szóló videó megtekintéséhez.

> Ezt a leckét a [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-functions/?WT.mc_id=academic-77807-sagibbon) webhelyen is elvégezheted!

```mermaid
mindmap
  root((JavaScript Functions))
    Basic Concepts
      Declaration
        Traditional syntax
        Arrow function syntax
      Calling
        Using parentheses
        Parentheses required
    Parameters
      Input Values
        Multiple parameters
        Default values
      Arguments
        Values passed in
        Can be any type
    Return Values
      Output Data
        return statement
        Exit function
      Use Results
        Store in variables
        Chain functions
    Advanced Patterns
      Higher-Order
        Functions as parameters
        Callbacks
      Anonymous
        No name needed
        Inline definition
```

## Függvények

A függvény egy önálló kódblokk, amely egy adott feladatot hajt végre. Olyan logikát foglal magába, amelyet bármikor végrehajthatsz, amikor szükséges.

Ahelyett, hogy többször is ugyanazt a kódot írnád meg a programodban, becsomagolhatod egy függvénybe, majd bármikor meghívhatod, amikor szükséged van rá. Ez a megközelítés tisztán tartja a kódodat, és jelentősen megkönnyíti a frissítéseket. Gondolj bele, milyen karbantartási kihívást jelentene, ha a kódbázisod 20 különböző pontján szétszórt logikát kellene módosítanod.

Elengedhetetlen, hogy a függvényeidnek beszédes neveket adj. Egy jól elnevezett függvény egyértelműen jelzi a célját – amikor meglátod a `cancelTimer()` kifejezést, azonnal megérted, mit csinál, ahogy egy jól feliratozott gomb is pontosan megmutatja, mi történik, ha rákattintasz.

## Függvény létrehozása és meghívása

Nézzük meg, hogyan hozhatunk létre egy függvényt. A szintaxis következetes mintát követ:

```javascript
function nameOfFunction() { // function definition
 // function definition/body
}
```

Bontsuk ezt részekre:
- A `function` kulcsszó azt mondja a JavaScriptnek: „Hé, függvényt hozok létre!”
- A `nameOfFunction` helyére írod a függvény beszédes nevét
- A zárójelek `()` közé adhatod meg a paramétereket (mindjárt erre is kitérünk)
- A kapcsos zárójelek `{}` tartalmazzák a függvény meghívásakor lefutó tényleges kódot

Hozzunk létre egy egyszerű üdvözlő függvényt, hogy lássuk, hogyan működik:

```javascript
function displayGreeting() {
  console.log('Hello, world!');
}
```

Ez a függvény kiírja a „Hello, world!” szöveget a konzolra. Miután definiáltad, annyiszor használhatod, ahányszor szükséges.

A függvény végrehajtásához (vagy „meghívásához”) írd le a nevét, majd tedd utána a zárójeleket. A JavaScript lehetővé teszi, hogy a függvényt a meghívása előtt vagy után definiáld – a JavaScript-motor gondoskodik a végrehajtás sorrendjéről.

```javascript
// calling our function
displayGreeting();
```

Amikor lefuttatod ezt a sort, végrehajtódik a `displayGreeting` függvényben található összes kód, és a böngésződ konzoljában megjelenik a „Hello, world!” szöveg. A függvényt többször is meghívhatod.

### 🧠 **Függvényalapok ellenőrzése: az első függvények létrehozása**

**Nézzük meg, hogyan boldogulsz az alapvető függvényekkel:**
- El tudod magyarázni, miért használunk kapcsos zárójeleket `{}` a függvénydefiníciókban?
- Mi történik, ha a zárójelek nélkül írod le ezt: `displayGreeting`?
- Miért lehet hasznos többször meghívni ugyanazt a függvényt?

```mermaid
flowchart TD
    A["✏️ Define Function"] --> B["📦 Package Code"]
    B --> C["🏷️ Give it a Name"]
    C --> D["📞 Call When Needed"]
    D --> E["🔄 Reuse Anywhere"]
    
    F["💡 Benefits"] --> F1["No code repetition"]
    F --> F2["Easy to maintain"]
    F --> F3["Clear organization"]
    F --> F4["Easier testing"]
    
    style A fill:#e3f2fd
    style E fill:#e8f5e8
    style F fill:#fff3e0
```

> **Megjegyzés:** Ezekben a leckékben végig **metódusokat** használtál. A `console.log()` egy metódus – lényegében egy függvény, amely a `console` objektumhoz tartozik. A legfontosabb különbség, hogy a metódusok objektumokhoz kapcsolódnak, míg a függvények önállóak. A fejlesztők közül sokan hétköznapi beszélgetésekben felváltva használják ezeket a kifejezéseket.

### Ajánlott függvényhasználati gyakorlatok

Íme néhány tipp, amelyek segítenek kiváló függvényeket írni:

- Adj a függvényeidnek világos, beszédes neveket – a jövőbeli éned hálás lesz érte!
- Több szóból álló neveknél használd a **camelCase** írásmódot (például `calculateTotal` a `calculate_total` helyett)
- Minden függvény egyetlen feladatra összpontosítson, és azt végezze jól

## Információ átadása egy függvénynek

A `displayGreeting` függvényünk korlátozott – csak a „Hello, world!” szöveget tudja megjeleníteni mindenkinek. A paraméterek rugalmasabbá és hasznosabbá teszik a függvényeket.

A **paraméterek** helyőrzőként szolgálnak, amelyekbe a függvény használatakor különböző értékeket helyezhetsz. Így ugyanaz a függvény minden meghíváskor más információval dolgozhat.

A paramétereket a függvény definíciójakor, a zárójelek között sorolod fel; több paramétert vesszővel választasz el:

```javascript
function name(param, param2, param3) {

}
```

Minden paraméter helyőrzőként működik – amikor valaki meghívja a függvényedet, tényleges értékeket ad meg, amelyek ezekre a helyekre kerülnek.

Módosítsuk az üdvözlő függvényt úgy, hogy elfogadja valakinek a nevét:

```javascript
function displayGreeting(name) {
  const message = `Hello, ${name}!`;
  console.log(message);
}
```

Figyeld meg, hogy backtickeket (`` ` ``) és `${}`-t használunk, hogy közvetlenül beillesszük a nevet az üzenetünkbe – ezt sablonliterálnak nevezzük, és nagyon praktikus módja annak, hogy változókat tartalmazó karakterláncokat hozzunk létre.

Most már bármilyen nevet átadhatunk a függvénynek a meghívásakor:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher!" when run
```

A JavaScript fogja a `'Christopher'` karakterláncot, hozzárendeli a `name` paraméterhez, majd létrehozza a személyre szabott „Hello, Christopher!” üzenetet.

```mermaid
flowchart LR
    A["🎯 Function Call"] --> B["📥 Parameters"]
    B --> C["⚙️ Function Body"]
    C --> D["📤 Result"]
    
    A1["displayGreeting('Alice')"] --> A
    B1["name = 'Alice'"] --> B
    C1["Template literal\n\`Hello, \${name}!\`"] --> C
    D1["'Hello, Alice!'"] --> D
    
    E["🔄 Parameter Types"] --> E1["Strings"]
    E --> E2["Numbers"]
    E --> E3["Booleans"]
    E --> E4["Objects"]
    E --> E5["Functions"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#f3e5f5
```

## Alapértelmezett értékek

Mi van akkor, ha néhány paramétert opcionálissá szeretnénk tenni? Ilyenkor jönnek jól az alapértelmezett értékek!

Tegyük fel, hogy szeretnénk lehetővé tenni, hogy az emberek személyre szabják az üdvözlőszót, de ha nem adnak meg ilyet, tartalékként a „Hello” szót használjuk. Az alapértelmezett értékeket az egyenlőségjel használatával állíthatod be, ugyanúgy, mint egy változó értékének megadásakor:

```javascript
function displayGreeting(name, salutation='Hello') {
  console.log(`${salutation}, ${name}`);
}
```

Itt a `name` továbbra is kötelező, de a `salutation` alapértelmezett értéke a `'Hello'`, ha senki nem ad meg másik üdvözlést.

Most két különböző módon hívhatjuk meg ezt a függvényt:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher"

displayGreeting('Christopher', 'Hi');
// displays "Hi, Christopher"
```

Az első meghívásnál a JavaScript az alapértelmezett „Hello” szót használja, mivel nem adtunk meg üdvözlést. A második meghívásnál helyette az egyéni „Hi” szót használja. Ez a rugalmasság lehetővé teszi, hogy a függvények különböző helyzetekhez alkalmazkodjanak.

### 🎛️ **Paraméterek mesterfokon: rugalmas függvények**

**Ellenőrizd, mennyire érted a paramétereket:**
- Mi a különbség a paraméter és az argumentum között?
- Miért hasznosak az alapértelmezett értékek a valós programozásban?
- Meg tudod jósolni, mi történik, ha több argumentumot adsz át, mint ahány paraméter van?

```mermaid
stateDiagram-v2
    [*] --> NoParams: function greet() {}
    [*] --> WithParams: function greet(name) {}
    [*] --> WithDefaults: function greet(name, greeting='Hi') {}
    
    NoParams --> Static: Same output always
    WithParams --> Dynamic: Changes with input
    WithDefaults --> Flexible: Optional customization
    
    Static --> [*]
    Dynamic --> [*]
    Flexible --> [*]
    
    note right of WithDefaults
        Most flexible approach
        Backwards compatible
    end note
```

> **Profi tipp**: Az alapértelmezett paraméterek felhasználóbarátabbá teszik a függvényeidet. A felhasználók gyorsan elkezdhetik a használatukat az ésszerű alapértelmezett értékekkel, de szükség esetén továbbra is testre szabhatják őket!

## Visszatérési értékek

Az eddigi függvényeink csak üzeneteket írtak ki a konzolra, de mi van akkor, ha azt szeretnéd, hogy egy függvény kiszámítson valamit, majd visszaadja az eredményt?

Erre valók a **visszatérési értékek**. Ahelyett, hogy csak megjelenítene valamit, egy függvény visszaadhat egy értéket, amelyet eltárolhatsz egy változóban, vagy felhasználhatsz a kódod más részeiben.

Érték visszaadásához használd a `return` kulcsszót, amelyet a visszaadni kívánt érték követ:

```javascript
return myVariable;
```

Fontos tudnivaló: amikor egy függvény elér egy `return` utasítást, azonnal leáll, és visszaadja az értéket a függvény meghívójának.

Módosítsuk az üdvözlő függvényt úgy, hogy kiírás helyett visszaadja az üzenetet:

```javascript
function createGreetingMessage(name) {
  const message = `Hello, ${name}`;
  return message;
}
```

Most az üdvözlés kiírása helyett ez a függvény létrehozza az üzenetet, és visszaadja nekünk.

A visszaadott értéket ugyanúgy eltárolhatjuk egy változóban, mint bármely más értéket:

```javascript
const greetingMessage = createGreetingMessage('Christopher');
```

Most a `greetingMessage` változó a „Hello, Christopher” értéket tartalmazza, és bárhol felhasználhatjuk a kódunkban – megjeleníthetjük egy weboldalon, beilleszthetjük egy e-mailbe, vagy átadhatjuk egy másik függvénynek.

```mermaid
flowchart TD
    A["🔧 Function Processing"] --> B{"return statement?"}
    B -->|Yes| C["📤 Return Value"]
    B -->|No| D["📭 Return undefined"]
    
    C --> E["💾 Store in Variable"]
    C --> F["🔗 Use in Expression"]
    C --> G["📞 Pass to Function"]
    
    D --> H["⚠️ Usually not useful"]
    
    I["📋 Return Value Uses"] --> I1["Calculate results"]
    I --> I2["Validate input"]
    I --> I3["Transform data"]
    I --> I4["Create objects"]
    
    style C fill:#e8f5e8
    style D fill:#ffebee
    style I fill:#e3f2fd
```

### 🔄 **A visszatérési értékek ellenőrzése: eredmények visszakapása**

**Mérd fel, mennyire érted a visszatérési értékeket:**
- Mi történik egy függvényben a `return` utasítás utáni kóddal?
- Miért jobb gyakran az értékek visszaadása, mint a konzolra való egyszerű kiírás?
- Visszaadhat egy függvény különböző típusú értékeket (karakterláncot, számot, logikai értéket)?

```mermaid
pie title "Common Return Value Types"
    "Strings" : 30
    "Numbers" : 25
    "Objects" : 20
    "Booleans" : 15
    "Arrays" : 10
```

> **Lényeges felismerés**: A visszatérési értékkel rendelkező függvények sokoldalúbbak, mert a hívó dönti el, mit kezd az eredménnyel. Ettől a kódod modulárisabbá és újrafelhasználhatóbbá válik!

## Függvények átadása függvények paramétereként

A függvényeket paraméterként is átadhatjuk más függvényeknek. Bár ez a fogalom elsőre bonyolultnak tűnhet, olyan hatékony lehetőség, amely rugalmas programozási mintákat tesz lehetővé.

Ez a minta nagyon gyakori, amikor azt szeretnéd mondani: „ha történik valami, csináld ezt a másik dolgot”. Például: „amikor lejár az időzítő, futtasd le ezt a kódot”, vagy „amikor a felhasználó rákattint a gombra, hívd meg ezt a függvényt”.

Nézzük meg a `setTimeout` függvényt, amely egy beépített függvény: vár egy bizonyos ideig, majd lefuttat egy kódrészletet. Meg kell adnunk neki, hogy milyen kódot futtasson – erre tökéletes megoldás egy függvény átadása!

Próbáld ki ezt a kódot – 3 másodperc múlva megjelenik egy üzenet:

```javascript
function displayDone() {
  console.log('3 seconds has elapsed');
}
// timer value is in milliseconds
setTimeout(displayDone, 3000);
```

Figyeld meg, hogy a `displayDone` függvényt (zárójelek nélkül) adjuk át a `setTimeout` függvénynek. Nem mi magunk hívjuk meg a függvényt – átadjuk a `setTimeout` függvénynek, és azt mondjuk: „hívd meg ezt 3 másodperc múlva”.

### Névtelen függvények

Néha csak egyetlen feladatra van szükséged egy függvényre, és nem akarsz nevet adni neki. Gondolj bele – ha csak egyszer használod a függvényt, miért zsúfolnád tele a kódodat egy fölösleges névvel?

A JavaScript lehetővé teszi **névtelen függvények** létrehozását – ezeknek nincs nevük, és közvetlenül ott definiálhatók, ahol szükséged van rájuk.

Így írhatjuk át az időzítő példáját névtelen függvény használatával:

```javascript
setTimeout(function() {
  console.log('3 seconds has elapsed');
}, 3000);
```

Ugyanazt az eredményt kapjuk, de a függvényt közvetlenül a `setTimeout` hívásán belül definiáljuk, így nincs szükség külön függvénydeklarációra.

### Nyílfüggvények

A modern JavaScriptben a függvények írásának van egy még rövidebb módja is: ezeket **nyílfüggvényeknek** nevezzük. A `=>` jelet használják (ami egy nyílra hasonlít – érted?), és nagyon népszerűek a fejlesztők körében.

A nyílfüggvényekkel elhagyhatod a `function` kulcsszót, és tömörebb kódot írhatsz.

Íme az időzítő példánk nyílfüggvény használatával:

```javascript
setTimeout(() => {
  console.log('3 seconds has elapsed');
}, 3000);
```

A `()` helyére kerülnek a paraméterek (ebben az esetben üres), ezt követi a nyíl `=>`, végül pedig a függvénytörzs kapcsos zárójelek között. Ez ugyanazt a funkcionalitást biztosítja tömörebb szintaxissal.

```mermaid
flowchart LR
    A["📝 Function Styles"] --> B["Traditional"]
    A --> C["Arrow"]
    A --> D["Anonymous"]
    
    B --> B1["function name() {}"]
    B --> B2["Hoisted"]
    B --> B3["Named"]
    
    C --> C1["const name = () => {}"]
    C --> C2["Concise syntax"]
    C --> C3["Modern style"]
    
    D --> D1["function() {}"]
    D --> D2["No name"]
    D --> D3["One-time use"]
    
    E["⏰ When to Use"] --> E1["Traditional: Reusable functions"]
    E --> E2["Arrow: Short callbacks"]
    E --> E3["Anonymous: Event handlers"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Mikor melyik megoldást használd?

Mikor érdemes az egyes megközelítéseket használnod? Gyakorlati irányelv: ha többször használod a függvényt, adj neki nevet, és külön definiáld. Ha csak egy konkrét célra szolgál, fontold meg egy névtelen függvény használatát. A nyílfüggvények és a hagyományos szintaxis egyaránt érvényes megoldások, bár a nyílfüggvények elterjedtek a modern JavaScript-kódbázisokban.

### 🎨 **A függvénystílusok mesterfokon: a megfelelő szintaxis kiválasztása**

**Ellenőrizd, mennyire érted a szintaxist:**
- Mikor részesítenéd előnyben a nyílfüggvényeket a hagyományos függvényszintaxissal szemben?
- Mi a névtelen függvények legfőbb előnye?
- Tudsz olyan helyzetet mondani, amikor egy névvel ellátott függvény jobb választás egy névtelen függvénynél?

```mermaid
quadrantChart
    title Function Choice Decision Matrix
    x-axis Simple --> Complex
    y-axis One-time use --> Reusable
    quadrant-1 Arrow Functions
    quadrant-2 Named Functions
    quadrant-3 Anonymous Functions
    quadrant-4 Traditional Functions
    
    Event Handlers: [0.3, 0.2]
    Utility Functions: [0.7, 0.8]
    Callbacks: [0.2, 0.3]
    Class Methods: [0.8, 0.7]
    Mathematical Operations: [0.4, 0.6]
```

> **Modern irányzat**: Tömör szintaxisuk miatt sok fejlesztő számára a nyílfüggvények válnak az alapértelmezett választássá, de a hagyományos függvényeknek is megvan a maguk helye!

---



## 🚀 Kihívás

El tudod mondani egy mondatban, mi a különbség a függvények és a metódusok között? Próbáld meg!

## GitHub Copilot Agent-kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Hozz létre egy matematikai függvényeket tartalmazó segédkönyvtárat, amely bemutatja a leckében tárgyalt különböző függvényfogalmakat, köztük a paramétereket, az alapértelmezett értékeket, a visszatérési értékeket és a nyílfüggvényeket.

**Utasítás:** Hozz létre egy `mathUtils.js` nevű JavaScript-fájlt, amely a következő függvényeket tartalmazza:
1. Egy `add` nevű függvényt, amely két paramétert kap, és visszaadja az összegüket
2. Egy `multiply` nevű függvényt alapértelmezett paraméterértékekkel (a második paraméter alapértelmezett értéke 1)
3. Egy `square` nevű nyílfüggvényt, amely egy számot kap, és visszaadja a négyzetét
4. Egy `calculate` nevű függvényt, amely paraméterként egy másik függvényt és két számot kap, majd alkalmazza a függvényt ezekre a számokra
5. Mutasd be az egyes függvények meghívását megfelelő tesztesetekkel

Itt tudhatsz meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode).

## Óra utáni kvíz
[Óra utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/10)

## Ismétlés és önálló tanulás

Érdemes [kicsit többet olvasni a nyílfüggvényekről](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions), mivel egyre gyakrabban használják őket a kódbázisokban. Gyakorold egy függvény megírását, majd írd át ezzel a szintaxissal.

## Feladat

[Játék a függvényekkel](assignment.md)

---

## 🧰 **A JavaScript-függvények eszköztárának összefoglalása**

```mermaid
graph TD
    A["🎯 JavaScript Functions"] --> B["📋 Function Declaration"]
    A --> C["📥 Parameters"]
    A --> D["📤 Return Values"]
    A --> E["🎨 Modern Syntax"]
    
    B --> B1["function name() {}"]
    B --> B2["Descriptive naming"]
    B --> B3["Reusable code blocks"]
    
    C --> C1["Input data"]
    C --> C2["Default values"]
    C --> C3["Multiple parameters"]
    
    D --> D1["return statement"]
    D --> D2["Exit function"]
    D --> D3["Pass data back"]
    
    E --> E1["Arrow functions: () =>"]
    E --> E2["Anonymous functions"]
    E --> E3["Higher-order functions"]
    
    F["⚡ Key Benefits"] --> F1["Code reusability"]
    F --> F2["Better organization"]
    F --> F3["Easier testing"]
    F --> F4["Modular design"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 A JavaScript-függvények elsajátításának ütemterve

### ⚡ **Amit a következő 5 percben tehetsz**
- [ ] Írj egy egyszerű függvényt, amely visszaadja a kedvenc számodat
- [ ] Hozz létre egy két paraméteres függvényt, amely összeadja őket
- [ ] Próbálj meg egy hagyományos függvényt nyílfüggvény-szintaxisra átírni
- [ ] Gyakorold a kihívást: magyarázd el a függvények és metódusok közötti különbséget

### 🎯 **Amit ezen az órán elérhetsz**
- [ ] Töltsd ki az óra utáni kvízt, és nézd át az esetleges zavaros fogalmakat
- [ ] Építsd meg a GitHub Copilot-kihívás matematikai segédfüggvényeket tartalmazó könyvtárát
- [ ] Hozz létre egy függvényt, amely egy másik függvényt használ paraméterként
- [ ] Gyakorold az alapértelmezett paramétereket használó függvények írását
- [ ] Kísérletezz sablonliterálokkal a függvények visszatérési értékeiben

### 📅 **Egyhetes függvénymesteri programod**
- [ ] Kreatívan oldd meg a „Játék a függvényekkel” feladatot
- [ ] Alakítsd át újrafelhasználható függvényekké az általad írt ismétlődő kód egy részét
- [ ] Építs egy kis számológépet kizárólag függvényekkel (globális változók nélkül)
- [ ] Gyakorold a nyílfüggvényeket olyan tömbmetódusokkal, mint a `map()` és a `filter()`
- [ ] Hozz létre segédfüggvény-gyűjteményt gyakori feladatokhoz
- [ ] Tanulmányozd a magasabb rendű függvényeket és a funkcionális programozás fogalmait

### 🌟 **Egy hónapos átalakulásod**
- [ ] Sajátítsd el a haladó függvényfogalmakat, például a closure-öket és a hatókört
- [ ] Építs egy olyan projektet, amely nagymértékben használja a függvénykompozíciót
- [ ] Járulj hozzá a nyílt forráskódú projektekhez a függvények dokumentációjának fejlesztésével
- [ ] Taníts meg valaki mást a függvényekre és a különböző szintaxisstílusokra
- [ ] Ismerkedj meg a funkcionális programozási paradigmákkal JavaScriptben
- [ ] Hozz létre saját újrafelhasználható függvénykönyvtárat a jövőbeli projektjeidhez

### 🏆 **Záró bejelentkezés a függvénybajnokoknak**

**Ünnepeld meg, hogy mesterien bánsz a függvényekkel:**
- Mi a leghasznosabb függvény, amit eddig létrehoztál?
- Hogyan változtatta meg a függvények megismerése a kódszervezésről alkotott gondolkodásodat?
- Melyik függvényszintaxist részesíted előnyben, és miért?
- Milyen valós problémát oldanál meg egy függvény megírásával?

```mermaid
journey
    title Your Function Confidence Evolution
    section Today
      Confused by Syntax: 3: You
      Understanding Basics: 4: You
      Writing Simple Functions: 5: You
    section This Week
      Using Parameters: 4: You
      Returning Values: 5: You
      Modern Syntax: 5: You
    section Next Month
      Function Composition: 5: You
      Advanced Patterns: 5: You
      Teaching Others: 5: You
```

> 🎉 **Elsajátítottad a programozás egyik leghatékonyabb fogalmát!** A függvények a nagyobb programok építőkövei. Minden alkalmazás, amit valaha készítesz, függvényeket fog használni a kód rendszerezésére, újrafelhasználására és strukturálására. Most már érted, hogyan csomagolhatod a logikát újrafelhasználható komponensekbe, így hatékonyabb programozóvá válhatsz. Üdv a moduláris programozás világában! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->