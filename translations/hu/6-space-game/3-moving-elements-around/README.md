# Űrjáték készítése, 3. rész: mozgás hozzáadása

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

Gondolj a kedvenc játékaidra – nem csupán a szép grafika teszi őket magával ragadóvá, hanem az is, ahogyan minden mozog, és reagál a cselekedeteidre. Az űrjátékod most még olyan, mint egy gyönyörű festmény, de hamarosan mozgást adunk hozzá, amitől életre kel.

Amikor a NASA mérnökei az Apollo-küldetések irányítógépét programozták, hasonló kihívással szembesültek: hogyan érhetik el, hogy egy űrhajó reagáljon a pilóta utasításaira, miközben automatikusan korrigálja a pályáját? A ma megismert alapelvek visszaköszönnek ezekben a fogalmakban – a játékos által irányított mozgás kezelése mellett az automatikus rendszerviselkedések megvalósításában is.

Ebben a leckében megtanulod, hogyan siklanak át az űrhajók a képernyőn, hogyan reagálnak a játékos utasításaira, és hogyan hozhatsz létre egyenletes mozgásmintákat. Mindent könnyen kezelhető fogalmakra bontunk, amelyek természetesen épülnek egymásra.

A lecke végére a játékosok a képernyőn repülhetnek majd a hős űrhajójukkal, miközben ellenséges hajók járőröznek felettük. Ennél is fontosabb, hogy megérted a játékmenet mozgásrendszereinek alapelveit.

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## Lecke előtti kvíz

[Lecke előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/33)

## A játékbeli mozgás megértése

A játékok akkor kelnek életre, amikor a dolgok mozogni kezdenek, ennek pedig alapvetően két módja van:

- **A játékos által irányított mozgás**: Amikor megnyomsz egy billentyűt vagy kattintasz az egérrel, valami megmozdul. Ez a közvetlen kapcsolat közted és a játékvilág között.
- **Automatikus mozgás**: Amikor maga a játék mozgat dolgokat – például az ellenséges hajókat, amelyeknek akkor is járőrözniük kell a képernyőn, ha te éppen semmit sem csinálsz.

A képernyőn megjelenő objektumok mozgatása egyszerűbb, mint gondolnád. Emlékszel az x és y koordinátákra a matekóráról? Pontosan ezekkel dolgozunk. Amikor Galilei 1610-ben megfigyelte a Jupiter holdjait, lényegében ugyanezt csinálta – az idő függvényében rögzítette a pozíciókat, hogy megértse a mozgásmintákat.

A képernyőn látható objektumok mozgatása olyan, mint egy lapozható animáció készítése – három egyszerű lépést kell követned:

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. **Frissítsd a pozíciót** – Változtasd meg, hogy hol legyen az objektum (például mozgasd 5 képponttal jobbra)
2. **Töröld a régi képkockát** – Töröld a képernyőt, hogy ne maradjanak mindenütt szellemképszerű nyomok
3. **Rajzold meg az új képkockát** – Helyezd az objektumot az új pozíciójába

Ha ezt elég gyorsan csinálod, máris! olyan egyenletes mozgást kapsz, amely természetesnek hat a játékosok számára.

Így nézhet ki mindez kódban:

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**Ezt csinálja a kód:**
- **Növeli** a hős x-koordinátáját 5 képponttal, így vízszintesen mozgatja
- **Törli** a teljes vásznat, eltávolítva az előző képkockát
- **Kitölti** a vásznat fekete háttérszínnel
- **Újrarajzolja** a hős képét az új pozíciójában

✅ Eszedbe jut valamilyen ok, amiért a hős másodpercenként sokszori újrarajzolása teljesítménybeli költségekkel járhat? Olvass az alábbiakról: [a minta alternatívái](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Billentyűzetesemények kezelése

Itt kapcsoljuk össze a játékos bemenetét a játékmenettel. Amikor valaki megnyomja a szóközt egy lézer kilövéséhez, vagy lenyom egy nyílbillentyűt, hogy kitérjen egy aszteroida elől, a játéknak észlelnie kell a bemenetet, és reagálnia kell rá.

A billentyűzetesemények ablak szinten történnek, vagyis a teljes böngészőablak figyeli ezeket a billentyűleütéseket. Az egérkattintások ezzel szemben konkrét elemekhez köthetők, (például egy gombra kattintáshoz). Az űrjátékunkban a billentyűzetes vezérlésre összpontosítunk, mert ez adja meg a klasszikus játéktermi hangulatot.

Ez arra emlékeztet, ahogyan az 1800-as évek távírászainak a Morse-kódos bemenetet kellett értelmes üzenetekké alakítaniuk – mi is valami hasonlót csinálunk: a billentyűleütéseket játékbeli utasításokká alakítjuk.

Egy esemény kezeléséhez a window `addEventListener()` metódusát kell használnod, és két bemeneti paramétert kell megadnod neki. Az első paraméter az esemény neve, például `keyup`. A második paraméter az a függvény, amelyet az esemény bekövetkezésekor meg kell hívni.

Íme egy példa:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Nézzük meg, mi történik itt:**
- **Figyeli** a teljes ablakon a billentyűzeteseményeket
- **Rögzíti** az eseményobjektumot, amely információt tartalmaz arról, melyik billentyűt nyomták meg
- **Ellenőrzi** hogy a lenyomott billentyű megfelel-e egy adott billentyűnek (ebben az esetben a felfelé nyílnak)
- **Végrehajtja** a kódot, ha a feltétel teljesül

A billentyűeseményeknél az eseménynek két olyan tulajdonsága van, amellyel megállapíthatod, melyik billentyűt nyomták meg:

- `key` - ez a lenyomott billentyű szöveges megjelenítése, például `'ArrowUp'`
- `keyCode` - ez egy számmal jelzi a lenyomott billentyűt, például `37`, ennek felel meg: `ArrowLeft`

✅ A billentyűesemények kezelése a játékfejlesztésen kívül is hasznos. Milyen más felhasználási módjai jutnak eszedbe ennek a technikának?

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### Speciális billentyűk: egy fontos tudnivaló!

Egyes billentyűkhöz olyan böngészőműveletek tartoznak, amelyek zavarhatják a játékot. A nyílbillentyűk görgetik az oldalt, a szóköz pedig lefelé ugrik – ezeket a műveleteket nem szeretnéd, ha valaki éppen az űrhajóját próbálja irányítani.

Megakadályozhatjuk ezeket az alapértelmezett műveleteket, és hagyhatjuk, hogy helyettük a játékunk kezelje a bemenetet. Ez hasonlít ahhoz, ahogyan a korai számítógépes programozóknak felül kellett bírálniuk a rendszermegszakításokat egyéni működés létrehozásához – mi csak a böngésző szintjén tesszük ezt. Így csináld:

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**A megelőző kód megértése:**
- **Ellenőrzi** azokat a konkrét billentyűkódokat, amelyek nem kívánt böngészőműveleteket okozhatnak
- **Megakadályozza** a nyílbillentyűk és a szóköz alapértelmezett böngészőműveletét
- **Engedélyezi** a többi billentyű normál működését
- **Használja** `e.preventDefault()` a böngésző beépített működésének leállítására

### 🔄 **Pedagógiai ellenőrzőpont**
**Az eseménykezelés megértése**: Mielőtt továbblépsz az automatikus mozgásra, győződj meg arról, hogy képes vagy:
- ✅ Elmagyarázni a különbséget a `keydown` és a `keyup` események között
- ✅ Megérteni, miért akadályozzuk meg a böngésző alapértelmezett műveleteit
- ✅ Elmondani, hogyan kapcsolják össze az eseményfigyelők a felhasználói bemenetet a játékmenet logikájával
- ✅ Felismerni, mely billentyűk zavarhatják a játék irányítását

**Gyors önellenőrzés**: Mi történne, ha nem akadályoznád meg a nyílbillentyűk alapértelmezett működését?
*Válasz: A böngésző görgetné az oldalt, ami zavarná a játékbeli mozgást*

**Az eseményrendszer felépítése**: Most már érted a következőket:
- **Figyelés ablak szinten**: Események rögzítése a böngésző szintjén
- **Az eseményobjektum tulajdonságai**: `key` szöveges értékek kontra `keyCode` számok
- **Az alapértelmezett működés megakadályozása**: A nem kívánt böngészőműveletek leállítása
- **Feltételes logika**: Reagálás meghatározott billentyűkombinációkra

## A játék által vezérelt mozgás

Most beszéljünk azokról az objektumokról, amelyek a játékos közreműködése nélkül mozognak. Gondolj a képernyőn átsuhanó ellenséges hajókra, az egyenes vonalban repülő lövedékekre vagy a háttérben sodródó felhőkre. Ez az önálló mozgás akkor is élettel tölti meg a játékvilágot, amikor senki sem nyúl az irányításhoz.

A JavaScript beépített időzítőit használjuk a pozíciók rendszeres időközönkénti frissítésére. Ez hasonlít az ingaórák működéséhez – egy szabályos mechanizmus következetesen, meghatározott időközönként indít műveleteket. Ilyen egyszerű is lehet:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Ezt csinálja ez a mozgáskód:**
- **Létrehoz** egy időzítőt, amely 100 ezredmásodpercenként fut
- **Frissíti** az ellenség y-koordinátáját minden alkalommal 10 képponttal
- **Eltárolja** az időköz azonosítóját, hogy később szükség esetén leállíthassuk
- **Lefelé mozgatja** automatikusan az ellenséget a képernyőn

## A játékciklus

Íme az a fogalom, amely mindent összeköt – a játékciklus. Ha a játékod film lenne, a játékciklus lenne a filmvetítő: olyan gyorsan mutatná egymás után a képkockákat, hogy minden egyenletes mozgásnak tűnne.

Minden játékban fut egy ilyen ciklus a háttérben. Ez egy függvény, amely frissíti az összes játékobjektumot, újrarajzolja a képernyőt, majd folyamatosan ismétli ezt a folyamatot. Nyomon követi a hősödet, az összes ellenséget, a levegőben repülő lézereket – a teljes játékállapotot.

Ez a fogalom arra emlékeztet, ahogyan a korai animációsfilm-készítőknek, például Walt Disneynek képkockáról képkockára újra kellett rajzolniuk a szereplőket, hogy megteremtsék a mozgás illúzióját. Mi is ugyanezt csináljuk, csak ceruza helyett kóddal.

Így nézhet ki általában egy játékciklus kódban:

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**A játékciklus felépítésének megértése:**
- **Törli** a teljes vásznat, eltávolítva az előző képkockát
- **Kitölti** a hátteret egyszínűre
- **Kirajzolja** az összes játékobjektumot a pillanatnyi pozíciójában
- **Megismétli** a folyamatot 200 ezredmásodpercenként, egyenletes animációt létrehozva
- **Szabályozza** a képkockasebességet az időközök vezérlésével

## Az űrjáték folytatása

Most mozgást adunk a korábban elkészített statikus jelenethez. Képernyőképből interaktív élményt alakítunk ki. Lépésről lépésre haladunk, hogy minden új rész az előzőre épüljön.

Szerezd be a kódot ott, ahol az előző leckében abbahagytuk (vagy kezdésként használd az előző lecke kódját tartalmazó [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) mappát, ha tiszta lappal szeretnél indulni).

**Ezt fogjuk ma elkészíteni:**
- **A hős irányítása**: A nyílbillentyűkkel irányíthatod az űrhajódat a képernyőn
- **Az ellenség mozgása**: Az idegen hajók megkezdik az előrenyomulást

Kezdjük is el megvalósítani ezeket a funkciókat.

## Javasolt lépések

Keresd meg az előkészített fájlokat a `your-work` almappában. A következőket kell tartalmaznia:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

A projektet a `your-work` mappában indíthatod el a következő beírásával:

```bash
cd your-work
npm start
```

**Mit csinál ez a parancs?:**
- **A projektkönyvtárba** lép
- **Elindít** egy HTTP-kiszolgálót a következő címen: `http://localhost:5000`
- **Kiszolgálja** a játékfájljaidat, hogy tesztelhesd őket böngészőben

A fentiek elindítanak egy HTTP-kiszolgálót a következő címen: `http://localhost:5000`. Nyiss meg egy böngészőt, és írd be ezt a címet. Most a hősnek és az összes ellenségnek kell megjelennie – de még semmi sem mozog.!

### Kód hozzáadása

1. **Hozz létre különálló objektumokat** a következőkhöz: `hero`, `enemy` és `game object`. Ezeknek rendelkezniük kell `x` és `y` tulajdonságokkal. Ha felfrissítenéd a tudásod, nézd át a [öröklésről és kompozícióról szóló bevezetőt](../1-introduction/README.md) .

   *TIPP* `game object` annak kell lennie, amely rendelkezik `x` és `y` tulajdonságokkal, és képes kirajzolni magát egy vászonra.

   > **Tipp**: Kezdd egy új `GameObject` osztály létrehozásával, és add meg benne az alábbiak szerint a konstruktort, majd rajzold ki az objektumot a vászonra:

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **Az alaposztály megértése:**
    - **Meghatároz** olyan közös tulajdonságokat, amelyekkel minden játékobjektum rendelkezik (pozíciót, méretet, képet)
    - **Tartalmaz** egy `dead` jelzőt annak nyomon követésére, hogy el kell-e távolítani az objektumot
    - **Biztosít** egy `draw()` metódust, amely kirajzolja az objektumot a vászonra
    - **Beállít** minden tulajdonsághoz alapértelmezett értéket, amelyet a gyermekosztályok felülírhatnak

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    Most terjeszd ki ezt a `GameObject` a következők létrehozásához: `Hero` és `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **Az osztályok fontos fogalmai:**
    - **Örököl** a `GameObject` osztályból a `extends` kulcsszó használatával
    - **Meghívja** a szülőosztály konstruktorát a következővel: `super(x, y)`
    - **Beállítja** az egyes objektumtípusokhoz tartozó konkrét méreteket és tulajdonságokat
    - **Megvalósítja** az ellenségek automatikus mozgását a következő használatával: `setInterval()`

2. **Billentyűesemény-kezelők hozzáadása** a billentyűzetes navigáció kezeléséhez (a hős felfelé mozgatása/lefelé, balra/jobbra mozgatása)

   *NE FELEDD* hogy ez derékszögű koordináta-rendszer, ahol a bal felső sarok `0,0`. Ne feledd azt sem, hogy kódot kell hozzáadnod az *alapértelmezett működés*

   > **Tipp**: Hozd létre a `onKeyDown` függvényt, és rendeld hozzá a window objektumhoz:

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **Mit csinál ez az eseménykezelő?:**
   - **Figyeli** a teljes ablakon a keydown eseményeket
   - **Naplózza** a billentyűkódot, hogy könnyebben kiderítsd, mely billentyűket nyomják le
   - **Megakadályozza** a nyílbillentyűk és a szóköz alapértelmezett böngészőműveletét
   - **Engedélyezi** a többi billentyű normál működését
   
   Most nézd meg a böngésző konzolját, és figyeld a naplózott billentyűleütéseket. 

3. **Valósítsd meg** a [Pub sub mintát](../README.md), ez tisztán tartja majd a kódodat a további részek során.

   A Publish-Subscribe minta az események észlelésének és kezelésének szétválasztásával segít rendszerezni a kódot. Ettől a kód modulárisabbá és könnyebben karbantarthatóvá válik.

   Az utolsó rész megvalósításához a következőket teheted:

   1. **Adj hozzá egy eseményfigyelőt** a window objektumhoz:

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **Mit csinál ez az eseményrendszer?:**
   - **Észleli** a billentyűzetes bemenetet, és egyéni játékeseményekké alakítja
   - **Szétválasztja** a bemenet észlelését a játékmenet logikájától
   - **Lehetővé teszi** az irányítás későbbi módosítását a játékkód megváltoztatása nélkül
   - **Lehetővé teszi** hogy több rendszer is reagáljon ugyanarra a bemenetre

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **Hozz létre egy EventEmitter osztályt** az üzenetek közzétételéhez és figyeléséhez:

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. **Adj hozzá konstansokat** és állítsd be az EventEmittert:

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **A beállítás megértése:**
   - **Meghatározza** az üzenetkonstansokat az elgépelések elkerülése és a későbbi átalakítás megkönnyítése érdekében
   - **Deklarálja** a képekhez, a vászon kontextusához és a játék állapotához tartozó változókat
   - **Létrehoz** egy globális eseménykibocsátót a pub/sub rendszerhez
   - **Inicializál** egy tömböt az összes játékobjektum tárolására

   4. **A játék inicializálása**

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. **A játékciklus beállítása**

   Alakítsd át a `window.onload` függvényt a játék inicializálására és a játékciklus megfelelő időközönkénti elindítására. Lézersugarat is hozzáadsz:

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **A játék beállításának megértése:**
   - **Megvárja** az oldal teljes betöltését, mielőtt elindulna
   - **Lekéri** a vászonelemet és annak 2D-s rajzolási kontextusát
   - **Aszinkron módon betölti** az összes képeszközt a(z) használatával `await`
   - **Elindítja** a játékciklust, amely 100 ms-os időközönként fut (10 képkocka/másodperc)
   - **Törli** majd minden képkockánál újrarajzolja a teljes képernyőt

5. **Adj hozzá kódot** az ellenségek meghatározott időközönkénti mozgatásához

    Alakítsd át a `createEnemies()` függvényt az ellenségek létrehozására, majd add hozzá őket az új gameObjects osztályhoz:

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **Mit végez az ellenségek létrehozása:**
    - **Kiszámítja** a pozíciókat, hogy az ellenségek a képernyő közepére kerüljenek
    - **Létrehoz** egy ellenségrácsot egymásba ágyazott ciklusokkal
    - **Hozzárendeli** az ellenség képét az egyes ellenségobjektumokhoz
    - **Hozzáadja** az egyes ellenségeket a globális játékobjektum-tömbhöz
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **Mit végez a hős létrehozása:**
    - **Elhelyezi** a hőst a képernyő alsó részének közepén
    - **Hozzárendeli** a hős képét a hősobjektumhoz
    - **Hozzáadja** a hőst a játékobjektumok tömbjéhez, hogy meg lehessen rajzolni

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **A rajzolófüggvény megértése:**
    - **Végigiterál** a tömb összes játékobjektumán
    - **Meghívja** a(z) `draw()` metódust minden objektumon
    - **Átadja** a vászon kontextusát, hogy az objektumok maguk rajzolhassák meg magukat

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## GitHub Copilot-ügynök kihívás 🚀

Íme egy kihívás, amely még kifinomultabbá teszi a játékodat: adj hozzá képernyőhatárokat és folyamatos irányítást. Jelenleg a hősöd kirepülhet a képernyőről, a mozgás pedig akadozónak tűnhet.

**A küldetésed:** Tedd valósághűbbé az űrhajódat képernyőhatárok és folyamatos mozgás bevezetésével. Ez hasonlít ahhoz, ahogyan a NASA repülésirányító rendszerei megakadályozzák, hogy az űrhajók túllépjék a biztonságos működési határértékeket.

**Ezt kell megépítened:** Hozz létre egy rendszert, amely a képernyőn tartja a hős űrhajóját, és tedd gördülékennyé az irányítást. Ha a játékosok nyomva tartanak egy nyílbillentyűt, a hajó folyamatosan siklásban legyen, ne különálló lépésekben mozogjon. Megfontolhatod vizuális visszajelzés hozzáadását is, amikor a hajó eléri a képernyő szélét – például egy visszafogott effektust, amely jelzi a játéktér határát.

Tudj meg többet erről: [ügynökmód](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

A projektek növekedésével a kód rendszerezése egyre fontosabbá válik. Talán észrevetted, hogy a fájlod kezd megtelni egymással keveredő függvényekkel, változókkal és osztályokkal. Ez arra emlékeztet, ahogyan az Apollo-program kódját rendszerező mérnököknek világos, karbantartható rendszereket kellett létrehozniuk, amelyeken több csapat is dolgozhatott egyszerre.

**A küldetésed:**
Gondolkodj szoftverarchitektúraként. Hogyan rendszereznéd a kódodat úgy, hogy hat hónap múlva te (vagy egy csapattársad) is megértsétek, mi történik? Még ha egyelőre minden egyetlen fájlban marad is, átláthatóbbá teheted a rendszert:

- **Kapcsolódó függvények csoportosítása** együtt, egyértelmű megjegyzéscímekkel
- **A feladatkörök szétválasztása** – a játéklogikát különítsd el a kirajzolástól
- **Következetes elnevezési** konvenciók használata a változókhoz és függvényekhez
- **Modulok létrehozása** vagy névterek használata a játék különböző részeinek rendszerezéséhez
- **Dokumentáció hozzáadása** amely ismerteti az egyes főbb részek célját

**Gondolkodtató kérdések:**
- A kódod mely részeit a legnehezebb megértened, amikor később visszatérsz hozzájuk?
- Hogyan rendszerezhetnéd a kódodat, hogy mások könnyebben közreműködhessenek?
- Mi történne, ha új funkciókat, például erősítőket vagy különböző ellenségtípusokat szeretnél hozzáadni?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/34)

## Ismétlés és önálló tanulás

Mindent az alapoktól építettünk fel, ami nagyszerű a tanuláshoz, de elárulunk egy kis titkot: léteznek igazán remek JavaScript-keretrendszerek, amelyek a munka nehezének nagy részét elvégzik helyetted. Ha már magabiztosan használod az eddig tanult alapokat, érdemes [körülnézni, milyen lehetőségek állnak rendelkezésre](https://github.com/collections/javascript-game-engines).

Gondolj úgy a keretrendszerekre, mintha egy jól felszerelt szerszámosládát kapnál ahelyett, hogy minden szerszámot magad készítenél el. Sok, a kódszervezéssel kapcsolatos problémát is megoldhatnak, emellett olyan funkciókat kínálnak, amelyek saját megépítése hetekig tartana.

**Érdemes utánanézni:**
- Hogyan rendszerezik a játékmotorok a kódot – meg fogsz lepődni az általuk használt ötletes megoldásokon
- Teljesítménytrükkök, amelyekkel a vászonra rajzolt játékok vajsimán futnak  
- Modern JavaScript-funkciók, amelyek átláthatóbbá és könnyebben karbantarthatóvá teszik a kódodat
- A játékobjektumok és kapcsolataik kezelésének különböző módszerei

## 🎯 A játékanimáció elsajátításának ütemterve

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ A játékfejlesztési eszköztárad összefoglalója

A lecke elvégzése után már elsajátítottad a következőket:
- **Az animáció alapelvei**: Képkockaalapú mozgás és gördülékeny átmenetek
- **Eseményvezérelt programozás**: Billentyűzetbevitel kezelése megfelelő eseménykezeléssel
- **Objektumorientált tervezés**: Öröklési hierarchiák és polimorf interfészek
- **Kommunikációs minták**: Pub/sub architektúra a karbantartható kódért
- **Játékhurok-architektúra**: Valós idejű frissítési és kirajzolási ciklusok
- **Beviteli rendszerek**: Felhasználói vezérlők hozzárendelése az alapértelmezett viselkedés megakadályozásával
- **Eszközkezelés**: Sprite-ok betöltése és hatékony kirajzolási technikák

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a böngésző konzolját, és próbáld ki a(z) `addEventListener('keydown', console.log)` billentyűzetesemények megtekintéséhez
- [ ] Hozz létre egy egyszerű div elemet, és mozgasd a nyílbillentyűkkel
- [ ] Kísérletezz a(z) `setInterval` használatával a folyamatos mozgás létrehozásához
- [ ] Próbáld megakadályozni az alapértelmezett viselkedést a(z) használatával `event.preventDefault()`

### 🎯 **Amit ezen az órán belül elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és értsd meg az eseményvezérelt programozást
- [ ] Építs mozgó hős űrhajót teljes billentyűzetes vezérléssel
- [ ] Valósíts meg gördülékeny ellenségmozgási mintákat
- [ ] Adj hozzá határokat, amelyek megakadályozzák, hogy a játékobjektumok elhagyják a képernyőt
- [ ] Készíts egyszerű ütközésérzékelést a játékobjektumok között

### 📅 **Az animáció egyhetes utazása**
- [ ] Készítsd el a teljes űrjátékot kidolgozott mozgással és interakciókkal
- [ ] Adj hozzá fejlett mozgásmintákat, például görbéket, gyorsulást és fizikát
- [ ] Valósíts meg gördülékeny átmeneteket és gyorsítási függvényeket
- [ ] Készíts részecskeeffekteket és vizuális visszajelző rendszereket
- [ ] Optimalizáld a játék teljesítményét a gördülékeny, 60 képkocka/másodperces játékmenethez
- [ ] Adj hozzá mobilos érintésvezérlést és reszponzív kialakítást

### 🌟 **Egy hónapnyi interaktív fejlesztés**
- [ ] Készíts összetett interaktív alkalmazásokat fejlett animációs rendszerekkel
- [ ] Tanulj meg olyan animációs könyvtárakat használni, mint a GSAP, vagy készíts saját animációs motort
- [ ] Járulj hozzá nyílt forráskódú játékfejlesztési és animációs projektekhez
- [ ] Sajátítsd el a grafikaigényes alkalmazások teljesítményoptimalizálását
- [ ] Készíts oktatási tartalmat a játékfejlesztésről és az animációról
- [ ] Készíts portfóliót, amely bemutatja fejlett interaktív programozási készségeidet

**Gyakorlati alkalmazások**: A játékanimációs készségeidet közvetlenül alkalmazhatod a következő területeken:
- **Interaktív webalkalmazások**: Dinamikus vezérlőpultok és valós idejű felületek
- **Adatvizualizáció**: Animált diagramok és interaktív grafikák
- **Oktatási szoftverek**: Interaktív szimulációk és tanulási eszközök
- **Mobilfejlesztés**: Érintésvezérelt játékok és gesztuskezelés
- **Asztali alkalmazások**: Electron-alkalmazások gördülékeny animációkkal
- **Webes animációk**: CSS- és JavaScript-animációs könyvtárak

**Elsajátított szakmai készségek**: Most már képes vagy:
- **Megtervezni** az összetettséggel együtt bővíthető eseményvezérelt rendszereket
- **Megvalósítani** gördülékeny animációkat matematikai elvek alkalmazásával
- **Hibakeresést végezni** összetett interakciós rendszerekben a böngésző fejlesztői eszközeivel
- **Optimalizálni** a játék teljesítményét különböző eszközökön és böngészőkben
- **Megtervezni** karbantartható kódszerkezeteket bevált minták felhasználásával

**Elsajátított játékfejlesztési fogalmak**:
- **Képkockasebesség kezelése**: Az FPS és az időzítési vezérlők megértése
- **Bemenetkezelés**: Platformfüggetlen billentyűzet- és eseményrendszerek
- **Objektum-életciklus**: Létrehozási, frissítési és megsemmisítési minták
- **Állapotszinkronizálás**: A játék állapotának következetesen tartása a képkockák között
- **Eseményarchitektúra**: Lazán csatolt kommunikáció a játékrendszerek között

**Következő szint**: Készen állsz arra, hogy ütközésérzékelést, pontozási rendszereket vagy hangeffekteket adj hozzá, illetve felfedezd az olyan modern játékkönyvtárakat, mint a Phaser vagy a Three.js!

🌟 **Teljesítmény feloldva**: Teljes interaktív játékrendszert építettél professzionális architektúraminták alkalmazásával!

## Feladat

[Írj megjegyzéseket a kódodhoz](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->