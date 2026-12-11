# Űrjáték készítése, 2. rész: Hősök és szörnyek rajzolása a vászonra

```mermaid
journey
    title Your Canvas Graphics Journey
    section Foundation
      Understand Canvas API: 3: Student
      Learn coordinate system: 4: Student
      Draw basic shapes: 4: Student
    section Image Handling
      Load game assets: 4: Student
      Handle async loading: 5: Student
      Position sprites: 5: Student
    section Game Rendering
      Create game screen: 5: Student
      Build formations: 5: Student
      Optimize performance: 4: Student
```

A Canvas API a webfejlesztés egyik leghatékonyabb eszköze: segítségével dinamikus, interaktív grafikákat készíthetsz közvetlenül a böngésződben. Ebben a leckében ezt az üres HTML `<canvas>` elemet hősökkel és szörnyekkel teli játékvilággá alakítjuk. Képzeld el a vásznat digitális rajztáblaként, ahol a kód láthatóvá válik.

Az előző leckében tanultakra építünk, most pedig elmerülünk a vizuális részletekben. Megtanulod betölteni és megjeleníteni a játékbeli sprite-okat, pontosan elhelyezni az elemeket, és megteremteni az űrjátékod vizuális alapját. Ezzel áthidalod a statikus weboldalak és a dinamikus, interaktív élmények közötti szakadékot.

A lecke végére elkészül a teljes játékjelenet: a hőshajó a megfelelő helyre kerül, az ellenséges alakzatok pedig készen állnak a csatára. Megérted, hogyan jelenítik meg a modern játékok a grafikát a böngészőkben, és olyan készségekre teszel szert, amelyekkel saját interaktív vizuális élményeket alkothatsz. Fedezzük fel a vászongrafikát, és keltsük életre az űrjátékodat!

```mermaid
mindmap
  root((Canvas Graphics))
    Canvas Element
      HTML5 Feature
      2D Context
      Coordinate System
      Pixel Control
    Drawing Operations
      Basic Shapes
      Text Rendering
      Image Display
      Path Drawing
    Asset Management
      Image Loading
      Async Operations
      Error Handling
      Performance
    Game Rendering
      Sprite Positioning
      Formation Layout
      Scene Composition
      Frame Updates
    Visual Effects
      Colors & Styles
      Transformations
      Animations
      Layering
```

## Lecke előtti kvíz

[Lecke előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/31)

## A vászon

Tehát pontosan mi is ez az `<canvas>` elem? A HTML5 megoldása dinamikus grafikák és animációk létrehozására a webböngészőkben. A statikus, hagyományos képekkel és videókkal ellentétben a vásznon a képernyő minden egyes képpontját szabályozhatod. Ez ideálissá teszi játékokhoz, adatvizualizációkhoz és interaktív művészeti alkotásokhoz. Gondolj rá úgy, mint egy programozható rajzfelületre, ahol a JavaScript az ecseted.

Alapértelmezés szerint a vászon elem üres, átlátszó téglalapként jelenik meg az oldalon. A lehetőségek azonban éppen ebben rejlenek! Az igazi ereje akkor mutatkozik meg, amikor JavaScript segítségével alakzatokat rajzolsz, képeket töltesz be, animációkat készítesz, és reagálsz a felhasználói interakciókra. Ez hasonlít ahhoz, ahogyan az 1960-as években a Bell Labs korai számítógépes grafikai úttörőinek minden egyes képpontot le kellett programozniuk az első digitális animációk elkészítéséhez.

✅ Olvass [bővebben a Canvas API-ról](https://developer.mozilla.org/docs/Web/API/Canvas_API) az MDN-en.

Így szokás deklarálni az oldal törzsében:

```html
<canvas id="myCanvas" width="200" height="100"></canvas>
```

**Íme, mit csinál ez a kód:**
- **Beállítja** a `id` attribútumot, hogy JavaScriptben hivatkozhass erre a konkrét vászon elemre
- **Meghatározza** a `width` értékét képpontban, ezzel szabályozva a vászon vízszintes méretét
- **Megadja** a `height` értékét képpontban, ezzel meghatározva a vászon függőleges méretét

## Egyszerű geometriai alakzatok rajzolása

Most, hogy már tudod, mi a vászon elem, nézzük meg, hogyan rajzolhatsz rá! A vászon olyan koordinátarendszert használ, amely ismerős lehet a matematikaórákról, de van egy fontos, kifejezetten a számítógépes grafikára jellemző különbség.

A vászon derékszögű koordinátarendszert használ: az x tengely (vízszintes,) az y tengely pedig (függőleges,) így helyezheted el a rajzolt elemeket. A legfontosabb különbség azonban a következő: a matematikaóráról ismert koordinátarendszertől eltérően a kezdőpont `(0,0)` a bal felső sarokban van; az x értékei jobbra, az y értékei pedig lefelé haladva nőnek. Ez a megközelítés a korai számítógép-kijelzők korából ered, amikor az elektronnyalábok felülről lefelé pásztázták a képernyőt, így a bal felső sarok lett a természetes kezdőpont.

```mermaid
quadrantChart
    title Canvas Coordinate System
    x-axis Left --> Right
    y-axis Top --> Bottom
    quadrant-1 Quadrant 1
    quadrant-2 Quadrant 2  
    quadrant-3 Quadrant 3
    quadrant-4 Quadrant 4
    
    Origin Point: [0.1, 0.1]
    Hero Center: [0.5, 0.8]
    Enemy Formation: [0.3, 0.2]
    Power-up: [0.7, 0.6]
    UI Elements: [0.9, 0.1]
```

![a vászon rácsa](../../../../translated_images/hu/canvas_grid.5f209da785ded492.webp)
> Kép forrása: [MDN](https://developer.mozilla.org/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes)

A vászon elemre rajzoláshoz ugyanazt a háromlépéses folyamatot kell követned, amely minden vászongrafika alapját képezi. Néhány alkalom után már magától értetődővé válik:

```mermaid
flowchart LR
    A[HTML Canvas Element] --> B[Get Canvas Reference]
    B --> C[Get 2D Context]
    C --> D[Drawing Operations]
    
    D --> E[Draw Shapes]
    D --> F[Draw Text]
    D --> G[Draw Images]
    D --> H[Apply Styles]
    
    E --> I[Render to Screen]
    F --> I
    G --> I
    H --> I
    
    style A fill:#e1f5fe
    style C fill:#e8f5e8
    style I fill:#fff3e0
```

1. **Hivatkozás lekérése** a DOM-ból a vászon elemre (ahogyan bármely más HTML-elemnél)
2. **A 2D renderelési kontextus lekérése** – ez biztosítja az összes rajzolási metódust
3. **Kezdj rajzolni!** A kontextus beépített metódusaival hozd létre a grafikát

Így néz ki ez kódban:

```javascript
// Step 1: Get the canvas element
const canvas = document.getElementById("myCanvas");

// Step 2: Get the 2D rendering context
const ctx = canvas.getContext("2d");

// Step 3: Set fill color and draw a rectangle
ctx.fillStyle = 'red';
ctx.fillRect(0, 0, 200, 200); // x, y, width, height
```

**Nézzük végig lépésről lépésre:**
- Mi **lekérjük** a vászon elemet az azonosítójával, és elmentjük egy változóba
- Mi **lekérjük** a 2D renderelési kontextust – ez a rajzolási metódusokat tartalmazó eszköztárunk
- Mi **megadjuk** a vászonnak, hogy pirossal szeretnénk kitölteni az alakzatokat a `fillStyle` tulajdonság használatával
- Mi **rajzolunk** egy téglalapot a bal felső sarokból indulva (0,0) amely 200 képpont széles és magas

✅ A Canvas API főként 2D-s alakzatokra összpontosít, de 3D-s elemeket is rajzolhatsz weboldalra; ehhez például a [WebGL API-t](https://developer.mozilla.org/docs/Web/API/WebGL_API).

A Canvas API-val mindenféle dolgot rajzolhatsz, például:

- **Geometriai alakzatok**, már megmutattuk, hogyan rajzolj téglalapot, de ennél sokkal több mindent rajzolhatsz.
- **Szöveg**, bármilyen kívánt betűtípussal és színnel rajzolhatsz szöveget.
- **Képek**, képfájlból, például .jpg vagy .png formátumú fájlból is rajzolhatsz képet.

✅ Próbáld ki! Már tudsz téglalapot rajzolni. Tudsz kört is rajzolni az oldalra? Nézz meg néhány érdekes vászonrajzot a CodePenen. Íme egy [különösen látványos példa](https://codepen.io/dissimulate/pen/KrAwx).

### 🔄 **Tanulási ellenőrzőpont**
**A vászon alapjainak megértése**: Mielőtt továbblépnél a képek betöltésére, győződj meg róla, hogy tudod:
- ✅ Elmagyarázni, miben különbözik a vászon koordinátarendszere a matematikaitól
- ✅ Megérteni a vászonra rajzolás háromlépéses folyamatát
- ✅ Azonosítani, mit biztosít a 2D renderelési kontextus
- ✅ Leírni, hogyan működik együtt a fillStyle és a fillRect

**Gyors önellenőrzés**: Hogyan rajzolnál egy kék kört a (100, 50) pozícióba, 25-ös sugárral?
```javascript
ctx.fillStyle = 'blue';
ctx.beginPath();
ctx.arc(100, 50, 25, 0, 2 * Math.PI);
ctx.fill();
```

**Az általad már ismert vászonrajzoló metódusok**:
- **fillRect()**: Kitöltött téglalapokat rajzol
- **fillStyle**: Színeket és mintázatokat állít be
- **beginPath()**: Új rajzolási útvonalat kezd
- **arc()**: Köröket és görbéket hoz létre

## Kép betöltése és rajzolása

Az egyszerű alakzatok rajzolása hasznos kezdésként, de a legtöbb játéknak valódi képekre van szüksége! A sprite-ok, hátterek és textúrák adják meg a játékok vizuális vonzerejét. A képek betöltése és vászonra rajzolása másképp működik, mint a geometriai alakzatok rajzolása, de a folyamat megértése után egyszerű.

Létre kell hoznunk egy `Image` objektumot, be kell töltenünk a képfájlt (ez aszinkron módon, vagyis „a háttérben” történik)majd ha elkészült, rá kell rajzolnunk a vászonra. Ez a megközelítés biztosítja, hogy a képek megfelelően jelenjenek meg, miközben a betöltésük nem akadályozza az alkalmazás működését.

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Img as Image Object
    participant Server as File Server
    participant Canvas as Canvas Context
    
    JS->>Img: new Image()
    JS->>Img: Set src property
    Img->>Server: Request image file
    Server->>Img: Return image data
    Img->>JS: Trigger onload event
    JS->>Canvas: drawImage(img, x, y)
    Canvas->>Canvas: Render to screen
    
    Note over JS,Canvas: Async loading prevents UI blocking
```

### Alapvető képbetöltés

```javascript
const img = new Image();
img.src = 'path/to/my/image.png';
img.onload = () => {
  // Image loaded and ready to be used
  console.log('Image loaded successfully!');
};
```

**Íme, mi történik ebben a kódban:**
- Mi **létrehozunk** egy vadonatúj Image objektumot a sprite vagy textúra tárolásához
- Mi **megadjuk** neki a betöltendő képfájlt a forrásútvonal beállításával
- Mi **figyeljük** a betöltési eseményt, így pontosan tudjuk, mikor használható a kép

### A képek betöltésének jobb módja

Íme, egy robusztusabb módszer a képbetöltés kezelésére, amelyet gyakran használnak a professzionális fejlesztők. A kép betöltését Promise-alapú függvénybe csomagoljuk – ez a megközelítés a JavaScript Promise-ok ES6-beli szabványossá válásával terjedt el, rendezettebbé teszi a kódot, és elegánsan kezeli a hibákat:

```javascript
function loadAsset(path) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = path;
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${path}`));
    };
  });
}

// Modern usage with async/await
async function initializeGame() {
  try {
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');
    // Images are now ready to use
  } catch (error) {
    console.error('Failed to load game assets:', error);
  }
}
```

**Ezt csináltuk:**
- **A képbetöltés teljes logikáját** Promise-ba csomagoltuk, így jobban tudjuk kezelni
- **Hozzáadtunk** olyan hibakezelést, amely jelzi, ha valami probléma történik
- **A modern async** await/szintaxist használtuk, mert sokkal áttekinthetőbb
- **try** és/catch blokkokkal egészítettük ki, hogy kezelni tudjuk a betöltés közben felmerülő problémákat

A képek betöltése után a vászonra rajzolásuk meglehetősen egyszerű:

```javascript
async function renderGameScreen() {
  try {
    // Load game assets
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');

    // Get canvas and context
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");

    // Draw images to specific positions
    ctx.drawImage(heroImg, canvas.width / 2, canvas.height / 2);
    ctx.drawImage(monsterImg, 0, 0);
  } catch (error) {
    console.error('Failed to render game screen:', error);
  }
}
```

**Nézzük végig lépésről lépésre:**
- Mi **betöltjük** a hős és a szörny képeit a háttérben, az await használatával
- Mi **lekérjük** a vászon elemet és a szükséges 2D renderelési kontextust
- Mi **elhelyezzük** a hős képét pontosan középre egy gyors koordinátaszámítással
- Mi **odarakjuk** a szörny képét a bal felső sarokba, hogy elkezdjük felállítani az ellenséges alakzatot
- Mi **elkapjuk** a betöltés vagy a megjelenítés során felmerülő hibákat

```mermaid
flowchart TD
    A[Load Assets] --> B{All Images Loaded?}
    B -->|No| C[Show Loading]
    B -->|Yes| D[Get Canvas Context]
    C --> B
    D --> E[Clear Screen]
    E --> F[Draw Background]
    F --> G[Draw Enemy Formation]
    G --> H[Draw Hero Ship]
    H --> I[Apply Visual Effects]
    I --> J[Render Frame]
    
    subgraph "Rendering Pipeline"
        K[Asset Management]
        L[Scene Composition]
        M[Drawing Operations]
        N[Frame Output]
    end
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style I fill:#fff3e0
```

## Most kezdődik a játéképítés

Most mindent összerakunk, hogy létrehozzuk az űrjátékod vizuális alapját. Már biztosan ismered a vászon alapjait és a képek betöltésének technikáit, így ez a gyakorlatias rész végigvezet egy teljes játék képernyőjének elkészítésén, megfelelően elhelyezett sprite-okkal.

### Mit kell elkészítened

Készíts egy weboldalt egy vászon elemmel. Fekete képernyőt kell megjelenítenie `1024*768`. Két képet biztosítunk hozzá:

- Hőshajó

   ![Hőshajó](../../../../translated_images/hu/player.dd24c1afa8c71e9b.webp)

- 5*5 szörny

   ![Szörnyhajó](../../../../translated_images/hu/enemyShip.5df2a822c16650c2.webp)

### Ajánlott lépések a fejlesztés megkezdéséhez

Keresd meg az előkészített kezdőfájlokat a `your-work` almappában. A projekted mappaszerkezetében a következőknek kell szerepelniük:

```bash
your-work/
├── assets/
│   ├── enemyShip.png
│   └── player.png
├── index.html
├── app.js
└── package.json
```

**Íme, mivel dolgozol:**
- **A játék sprite-jai** ebben a `assets/` mappában vannak, hogy minden rendezett maradjon
- **A fő HTML-fájlod** hozza létre a vászon elemet, és előkészíti a szükséges dolgokat
- **Egy JavaScript-fájl** amelyben megírhatod a játék megjelenítéséhez szükséges kódot
- **Egy package.json** amely beállítja a fejlesztői szervert, hogy helyben tesztelhess

A fejlesztés megkezdéséhez nyisd meg ezt a mappát a Visual Studio Code-ban. Telepítsd a [Node.js-t](https://nodejs.org/en/download) ha még nem tetted meg; a `npm`.

fejlesztői szerver elindításához lépj a `your-work` mappába:

```bash
cd your-work
npm start
```

**Ez a parancs néhány igazán hasznos dolgot végez:**
- **Elindít** egy helyi szervert itt: `http://localhost:5000` így tesztelheted a játékodat
- **Megfelelően kiszolgálja** az összes fájlodat, hogy a böngésződ helyesen betölthesse őket
- **Figyeli** a fájljaid módosításait, hogy zökkenőmentesen fejleszthess
- **Biztosít** egy professzionális fejlesztői környezetet, ahol mindent tesztelhetsz

> 💡 **Megjegyzés**: A böngésződ először üres oldalt jelenít meg – ez így van rendjén! A kód hozzáadása után frissítsd a böngészőt, hogy lásd a módosításokat. Ez az iteratív fejlesztési megközelítés hasonlít ahhoz, ahogyan a NASA megépítette az Apollo irányítószámítógépét: minden egyes komponenst teszteltek, mielőtt a nagyobb rendszerbe illesztették volna.

### Kód hozzáadása

Add hozzá a szükséges kódot a `your-work/app.js` fájlhoz a következő feladatok elvégzéséhez:

1. **Rajzolj fekete hátterű vásznat**
   > 💡 **Így csináld**: Keresd meg a TODO megjegyzést a `/app.js` fájlban, és adj hozzá mindössze két sort. Állítsd a `ctx.fillStyle` értékét feketére, majd használd a `ctx.fillRect()` metódust a (0,0) kezdőpontból, a vászon méreteivel. Egyszerű!

2. **Játéktextúrák betöltése**
   > 💡 **Így csináld**: Használd a `await loadAsset()` metódust a játékos és az ellenségek képeinek betöltéséhez. Tárold őket változókban, hogy később használhasd őket. Ne feledd: addig nem jelennek meg, amíg ténylegesen le nem rajzolod őket!

3. **Rajzold a hőshajót alul, középre**
   > 💡 **Így csináld**: Használd a `ctx.drawImage()` metódust a hős elhelyezéséhez. Az x-koordinátához próbáld a `canvas.width / 2 - 45` értéket a középre igazításhoz, az y-koordinátához pedig használd a `canvas.height - canvas.height / 4` értéket, hogy az alsó területre kerüljön.

4. **Rajzolj 5×5-ös ellenséges hajóalakzatot**
   > 💡 **Így csináld**: Keresd meg a `createEnemies` függvényt, és állíts be egy egymásba ágyazott ciklust. Ki kell számítanod a térközöket és az elhelyezést, de ne aggódj – pontosan megmutatom, hogyan!

Először hozz létre konstansokat az ellenséges alakzat megfelelő elrendezéséhez:

```javascript
const ENEMY_TOTAL = 5;
const ENEMY_SPACING = 98;
const FORMATION_WIDTH = ENEMY_TOTAL * ENEMY_SPACING;
const START_X = (canvas.width - FORMATION_WIDTH) / 2;
const STOP_X = START_X + FORMATION_WIDTH;
```

**Nézzük meg, mit csinálnak ezek a konstansok:**
- Mi **beállítjuk** az ellenségeket soronként és oszloponként 5-ösével (így egy szép 5×5-ös rácsot kapunk)
- Mi **meghatározzuk** az ellenségek közötti távolságot, hogy ne tűnjenek zsúfoltnak
- Mi **kiszámítjuk** az egész alakzat szélességét
- Mi **kiszámoljuk** a kezdő- és végpontot, hogy az alakzat középre kerüljön

```mermaid
flowchart LR
    A["Canvas Width: 1024px"] --> B["Formation Width: 490px"]
    B --> C["Start X: 267px"]
    C --> D["Enemy Spacing: 98px"]
    
    subgraph "5x5 Enemy Formation"
        E["Row 1: Y=0"]
        F["Row 2: Y=50"]
        G["Row 3: Y=100"]
        H["Row 4: Y=150"]
        I["Row 5: Y=200"]
    end
    
    subgraph "Column Spacing"
        J["Col 1: X=267"]
        K["Col 2: X=365"]
        L["Col 3: X=463"]
        M["Col 4: X=561"]
        N["Col 5: X=659"]
    end
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
```

Ezután hozz létre egymásba ágyazott ciklusokat az ellenséges alakzat megrajzolásához:

```javascript
for (let x = START_X; x < STOP_X; x += ENEMY_SPACING) {
  for (let y = 0; y < 50 * 5; y += 50) {
    ctx.drawImage(enemyImg, x, y);
  }
}
```

**Íme, mit csinál ez az egymásba ágyazott ciklus:**
- A külső ciklus **halad** balról jobbra az alakzaton
- A belső ciklus **halad** fentről lefelé, rendezett sorokat hozva létre
- Mi **megrajzoljuk** az egyes ellenséges sprite-okat a kiszámított pontos x,y koordinátákon
- Minden **egyenletesen helyezkedik el** így a végeredmény rendezett és professzionális

### 🔄 **Tanulási ellenőrzőpont**
**A játék megjelenítésének mesterfokú ismerete**: Ellenőrizd, hogy érted-e a teljes megjelenítési rendszert:
- ✅ Hogyan akadályozza meg az aszinkron képbetöltés, hogy a játék indításakor lefagyjon a felhasználói felület?
- ✅ Miért konstansokkal számítjuk ki az ellenséges alakzat pozícióit ahelyett, hogy rögzített értékeket írnánk be?
- ✅ Mi a 2D renderelési kontextus szerepe a rajzolási műveletekben?
- ✅ Hogyan hoznak létre az egymásba ágyazott ciklusok rendezett sprite-alakzatokat?

**Teljesítménnyel kapcsolatos szempontok**: A játékod most már bemutatja a következőket:
- **Hatékony eszközbetöltés**: Promise-alapú képkezelés
- **Rendezett megjelenítés**: Strukturált rajzolási műveletek
- **Matematikai pozicionálás**: Kiszámított sprite-elhelyezés
- **Hibakezelés**: A hibák elegáns kezelése

**Vizuális programozási fogalmak**: Ezeket tanultad meg:
- **Koordinátarendszerek**: A matematika képernyőpozíciókká alakítása
- **Sprite-kezelés**: Játékgrafikák betöltése és megjelenítése
- **Alakzatképző algoritmusok**: Matematikai minták rendezett elrendezésekhez
- **Aszinkron műveletek**: Modern JavaScript a zökkenőmentes felhasználói élményért

## Eredmény

A kész eredménynek így kell kinéznie:

![Fekete képernyő egy hőssel és 5*5 szörnnyel](../../../../translated_images/hu/partI-solution.36c53b48c9ffae2a.webp)

## Megoldás

Először próbáld meg önállóan megoldani, de ha elakadsz, tekintsd meg a [megoldást](../../../../6-space-game/2-drawing-to-canvas/solution/app.js)

---

## GitHub Copilot Agent kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Fejleszd tovább az űrjátékod vásznát vizuális effektekkel és interaktív elemekkel, az elsajátított Canvas API-technikák segítségével.

**Utasítás:** Hozz létre egy új, `enhanced-canvas.html` nevű fájlt, amelyben egy vászon animált csillagokat jelenít meg a háttérben, pulzáló életerősávot a hős hajójának, valamint lassan lefelé mozgó ellenséges hajókat. Írj hozzá JavaScript-kódot, amely véletlenszerű pozíciójú és átlátszatlanságú, csillogó csillagokat rajzol, az életerő szintje alapján változtatja a sáv színét (zöld > sárga > piros), és különböző sebességgel mozgatja lefelé a képernyőn az ellenséges hajókat.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Megtanultál rajzolni a 2D-re összpontosító Canvas API-val; tekintsd meg a [WebGL API-t](https://developer.mozilla.org/docs/Web/API/WebGL_API), és próbálj meg egy 3D-s objektumot rajzolni.

## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/32)

## Ismétlés és önálló tanulás

Tudj meg többet a Canvas API-ról: [olvass róla](https://developer.mozilla.org/docs/Web/API/Canvas_API).

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a böngésző konzolját, és hozz létre egy vászonelemet a következővel: `document.createElement('canvas')`
- [ ] Próbálj téglalapot rajzolni a vászon kontextusán a következővel: `fillRect()`
- [ ] Kísérletezz különböző színekkel a következő tulajdonság használatával: `fillStyle`
- [ ] Rajzolj egy egyszerű kört a következő metódussal: `arc()`

### 🎯 **Amit ezen az órán elérhetsz**
- [ ] Töltsd ki az óra utáni kvízt, és ismerd meg a vászon alapjait
- [ ] Készíts vászonrajzoló alkalmazást több alakzattal és színnel
- [ ] Valósítsd meg a képek betöltését és a sprite-ok megjelenítését a játékodhoz
- [ ] Készíts egyszerű animációt, amely objektumokat mozgat a vásznon
- [ ] Gyakorold a vászon transzformációit, például a méretezést, az elforgatást és az eltolást

### 📅 **Egyhetes vászonkalandod**
- [ ] Fejezd be az űrjátékot kidolgozott grafikával és sprite-animációkkal
- [ ] Sajátítsd el a haladó vászontechnikákat, például a színátmeneteket, a mintákat és a kompozitálást
- [ ] Készíts interaktív adatvizualizációkat vászon használatával
- [ ] Ismerd meg a zökkenőmentes működést biztosító vászonoptimalizálási technikákat
- [ ] Készíts rajzoló- vagy festőalkalmazást különféle eszközökkel
- [ ] Fedezd fel a kreatív programozási mintákat és a generatív művészetet vászon használatával

### 🌟 **Egy hónap alatt mestere lehetsz a grafikának**
- [ ] Készíts összetett vizuális alkalmazásokat a Canvas 2D és a WebGL használatával
- [ ] Ismerd meg a grafikus programozás alapfogalmait és a shaderek alapjait
- [ ] Járulj hozzá nyílt forráskódú grafikai könyvtárak és vizualizációs eszközök fejlesztéséhez
- [ ] Sajátítsd el a grafikaigényes alkalmazások teljesítményoptimalizálását
- [ ] Készíts oktatási tartalmat a vászonprogramozásról és a számítógépes grafikáról
- [ ] Válj olyan grafikusprogramozási szakértővé, aki másoknak is segít vizuális élmények létrehozásában

## 🎯 A vászongrafika elsajátításának ütemterve

```mermaid
timeline
    title Canvas API Learning Progression
    
    section Canvas Fundamentals (15 minutes)
        Basic Operations: Element reference
                        : 2D context access
                        : Coordinate system
                        : Simple shape drawing
        
    section Drawing Techniques (20 minutes)
        Graphics Primitives: Rectangles and circles
                           : Colors and styles
                           : Text rendering
                           : Path operations
        
    section Image Handling (25 minutes)
        Asset Management: Image object creation
                        : Async loading patterns
                        : Error handling
                        : Performance optimization
        
    section Game Graphics (30 minutes)
        Sprite Rendering: Positioning algorithms
                        : Formation calculations
                        : Scene composition
                        : Frame rendering
        
    section Advanced Techniques (40 minutes)
        Visual Effects: Transformations
                      : Animations
                      : Layering
                      : State management
        
    section Performance (35 minutes)
        Optimization: Efficient drawing
                    : Memory management
                    : Frame rate control
                    : Asset caching
        
    section Professional Skills (1 week)
        Production Graphics: WebGL integration
                           : Canvas libraries
                           : Game engines
                           : Cross-platform considerations
        
    section Advanced Graphics (1 month)
        Specialized Applications: Data visualization
                                : Interactive art
                                : Real-time effects
                                : 3D graphics
```

### 🛠️ A vászongrafikai eszköztárad összefoglalója

A lecke elvégzése után már rendelkezel a következőkkel:
- **A Canvas API magas szintű ismerete**: A 2D-s grafikus programozás teljes körű ismerete
- **Koordinátageometria**: Pontos pozicionálás és elrendezési algoritmusok
- **Eszközkezelés**: Professzionális képbetöltés és hibakezelés
- **Renderelési folyamat**: A jelenetkompozíció strukturált megközelítése
- **Játékgrafika**: Sprite-ok pozicionálása és alakzatképző számítások
- **Aszinkron programozás**: Modern JavaScript-minták a zökkenőmentes teljesítményért
- **Vizuális programozás**: Matematikai fogalmak képernyőn megjelenő grafikává alakítása

**Valós alkalmazások**: A Canvas-ismereteidet közvetlenül felhasználhatod a következő területeken:
- **Adatvizualizáció**: Diagramok, grafikonok és interaktív vezérlőpultok
- **Játékfejlesztés**: 2D-s játékok, szimulációk és interaktív élmények
- **Digitális művészet**: Kreatív programozás és generatív művészeti projektek
- **UI/UX-tervezés**: Egyedi grafikák és interaktív elemek
- **Oktatószoftverek**: Vizuális tanulási eszközök és szimulációk
- **Webalkalmazások**: Dinamikus grafikák és valós idejű vizualizációk

**Elsajátított szakmai készségek**: Most már képes vagy:
- **Készíteni** egyedi grafikai megoldásokat külső könyvtárak nélkül
- **Optimalizálni** a renderelési teljesítményt a zökkenőmentes felhasználói élményért
- **Hibakeresni** összetett vizuális problémákat a böngésző fejlesztői eszközeivel
- **Megtervezni** skálázható grafikai rendszereket matematikai alapelvek használatával
- **Integrálni** a Canvas grafikáit modern webalkalmazás-keretrendszerekkel

**Elsajátított Canvas API-metódusok**:
- **Elemkezelés**: getElementById, getContext
- **Rajzolási műveletek**: fillRect, drawImage, fillStyle
- **Eszközök betöltése**: Image objektumok, Promise-minták
- **Matematikai pozicionálás**: Koordinátaszámítások, alakzatképző algoritmusok

**Következő szint**: Készen állsz animációk, felhasználói interakció, ütközésérzékelés hozzáadására, vagy a WebGL felfedezésére a 3D-s grafikákhoz!

🌟 **Teljesítmény feloldva**: Elkészítettél egy teljes játékrenderelő rendszert az alapvető Canvas API-technikák használatával!

## Feladat

[Kísérletezz a Canvas API-val](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->