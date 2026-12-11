# Böngészőbővítmény-projekt, 3. rész: Ismerkedés a háttérfeladatokkal és a teljesítménnyel

```mermaid
journey
    title Your Performance Optimization Journey
    section Foundation
      Learn browser tools: 3: Student
      Understand profiling: 4: Student
      Identify bottlenecks: 4: Student
    section Extension Features
      Build color system: 4: Student
      Create background tasks: 5: Student
      Update icons dynamically: 5: Student
    section Optimization
      Monitor performance: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

Gondolkodtál már azon, mitől érződnek egyes böngészőbővítmények gyorsnak és reszponzívnak, míg mások lomhának? A titok a háttérben zajló folyamatokban rejlik. Miközben a felhasználók a bővítmény felületén kattintgatnak, a háttérben folyamatok kezelik az adatok lekérését, az ikonok frissítését és a rendszererőforrásokat.

Ez a böngészőbővítményekről szóló sorozatunk utolsó leckéje, amelyben gördülékenyen működő szénlábnyom-követőt készítünk. Dinamikus ikonfrissítéseket adsz hozzá, és megtanulod felismerni a teljesítményproblémákat, mielőtt gondot okoznának. Olyan ez, mint egy versenyautó finomhangolása: apró optimalizálások is óriási különbséget jelenthetnek a működésben.

A lecke végére egy kifinomult bővítményed lesz, és megérted azokat a teljesítményelveket, amelyek megkülönböztetik a jó webalkalmazásokat a kiválóaktól. Merüljünk el a böngészők optimalizálásának világában!

## Óra előtti kvíz

[Óra előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/27)

### Bevezetés

Az előző leckékben űrlapot készítettél, API-hoz csatlakoztattad, és foglalkoztál az aszinkron adatlekéréssel. A bővítményed szépen kezd formát ölteni.

Most jöhetnek az utolsó simítások – például az, hogy a bővítmény ikonja a szén-dioxid-adatok alapján változtassa a színét. Ez arra emlékeztet, ahogyan a NASA-nak minden rendszert optimalizálnia kellett az Apollo űrhajón. Nem engedhették meg maguknak az elvesztegetett ciklusokat vagy memóriát, hiszen életek múlottak a teljesítményen. A böngészőbővítményünk nem ennyire kritikus, de ugyanazok az elvek érvényesek: a hatékony kód jobb felhasználói élményt teremt.

```mermaid
mindmap
  root((Performance & Background Tasks))
    Browser Performance
      Rendering Pipeline
      Asset Optimization
      DOM Manipulation
      JavaScript Execution
    Profiling Tools
      Developer Tools
      Performance Tab
      Timeline Analysis
      Bottleneck Detection
    Extension Architecture
      Background Scripts
      Content Scripts
      Message Passing
      Icon Management
    Optimization Strategies
      Code Splitting
      Lazy Loading
      Caching
      Resource Compression
    Visual Feedback
      Dynamic Icons
      Color Coding
      Real-time Updates
      User Experience
```

## A webes teljesítmény alapjai

Ha a kódod hatékonyan fut, az emberek ténylegesen *érzik* a különbséget. Ismerős az az érzés, amikor egy oldal azonnal betöltődik, vagy egy animáció gördülékenyen fut? Ez a jó teljesítmény hatása.

A teljesítmény nem csak a sebességről szól – hanem arról is, hogy a webes élmények természetesnek hassanak, ne nehézkesnek és frusztrálónak. A számítástechnika korai időszakában Grace Hopper híresen egy nanomásodpercet jelképező tárgyat tartott az asztalán: (egy nagyjából egy láb hosszú drótdarabot) hogy megmutassa, mekkora utat tesz meg a fény a másodperc egy milliárdod része alatt. Ezzel szemléltette, miért számít a számítástechnikában minden mikroszekundum. Ismerkedjünk meg azokkal a nyomozóeszközökkel, amelyek segítenek kideríteni, mi lassítja a dolgokat.

> „A webhely teljesítményének két összetevője van: milyen gyorsan töltődik be az oldal, és milyen gyorsan fut rajta a kód.” — [Zack Grossbart](https://www.smashingmagazine.com/2012/06/javascript-profiling-chrome-developer-tools/)

Nem meglepő, hogy hatalmas téma, miként tehetjük villámgyorssá a webhelyeinket mindenféle eszközön, mindenféle felhasználó számára, mindenféle helyzetben. Íme néhány szempont, amelyet érdemes észben tartanod, akár hagyományos webes projektet, akár böngészőbővítményt készítesz.

A webhely optimalizálásának első lépése, hogy megértsd, mi történik valójában a háttérben. Szerencsére a böngésződben hatékony nyomozóeszközök vannak beépítve.

```mermaid
flowchart LR
    A[HTML] --> B[Parse]
    B --> C[DOM Tree]
    D[CSS] --> E[Parse]
    E --> F[CSSOM]
    G[JavaScript] --> H[Execute]
    
    C --> I[Render Tree]
    F --> I
    H --> I
    
    I --> J[Layout]
    J --> K[Paint]
    K --> L[Composite]
    L --> M[Display]
    
    subgraph "Critical Rendering Path"
        N["1. Parse HTML"]
        O["2. Parse CSS"]
        P["3. Execute JS"]
        Q["4. Build Render Tree"]
        R["5. Layout Elements"]
        S["6. Paint Pixels"]
        T["7. Composite Layers"]
    end
    
    style M fill:#e8f5e8
    style I fill:#fff3e0
    style H fill:#ffebee
```

Az Edge fejlesztői eszközeinek megnyitásához kattints a jobb felső sarokban lévő három pontra, majd válaszd a További eszközök lehetőséget > Fejlesztői eszközök. Használhatod a billentyűparancsot is: `Ctrl` + `Shift` + `I` Windows rendszeren, vagy `Option` + `Command` + `I` Macen. Ha megnyitottad, kattints a Teljesítmény lapra – itt végezheted a vizsgálatot.

**Íme a teljesítménynyomozó eszköztárad:**
- **Nyisd meg** a Fejlesztői eszközöket (fejlesztőként folyamatosan használni fogod őket!)
- **Lépj** a Teljesítmény lapra – gondolj rá úgy, mint a webalkalmazásod fitneszkövetőjére
- **Kattints** a Felvétel gombra, és figyeld meg az oldal működését
- **Tanulmányozd** az eredményeket, hogy észrevedd, mi lassítja a dolgokat

Próbáljuk ki. Nyiss meg egy webhelyet (a Microsoft.com megfelelő erre) majd kattints a „Felvétel” gombra. Ezután frissítsd az oldalt, és figyeld meg, ahogy a profilozó rögzíti a történteket. A felvétel leállításakor részletes bontást látsz arról, hogyan „futtat parancsfájlokat”, „jelenít meg” és „rajzol ki” tartalmat a böngésző. Ez arra emlékeztet, ahogyan az irányítóközpont egy rakétaindítás során minden rendszert figyel: valós idejű adatokat kapsz arról, pontosan mi és mikor történik.

![Edge-profilozó](../../../../translated_images/hu/profiler.5a4a62479c5df01c.webp)

✅ A [Microsoft dokumentációjában](https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/performance/?WT.mc_id=academic-77807-sagibbon) rengeteg további részletet találsz, ha mélyebben is elmerülnél a témában

> Profi tipp: Tesztelés előtt ürítsd ki a böngésző gyorsítótárát, hogy lásd, hogyan teljesít a webhelyed az első látogatók számára – ez általában egészen más, mint az ismételt látogatások esetében!

Jelöld ki a profil idővonalának elemeit, hogy ráközelíts az oldal betöltése közben történő eseményekre.

Készíts pillanatképet az oldalad teljesítményéről a profil idővonalának egy részét kijelölve, majd nézd meg az összefoglaló panelt:

![Az Edge-profilozó pillanatképe](../../../../translated_images/hu/snapshot.97750180ebcad737.webp)

Az Eseménynapló panelen ellenőrizd, hogy valamelyik esemény 15 ms-nál tovább tartott-e:

![Edge-eseménynapló](../../../../translated_images/hu/log.804026979f3707e0.webp)

✅ Ismerkedj meg a profilozóval! Nyisd meg ezen a webhelyen a fejlesztői eszközöket, és nézd meg, vannak-e szűk keresztmetszetek. Melyik erőforrás töltődik be a leglassabban? És a leggyorsabban?

```mermaid
flowchart TD
    A[Open DevTools] --> B[Navigate to Performance Tab]
    B --> C[Click Record Button]
    C --> D[Perform Actions]
    D --> E[Stop Recording]
    E --> F{Analyze Results}
    
    F --> G[Check Timeline]
    F --> H[Review Network]
    F --> I[Examine Scripts]
    F --> J[Identify Paint Events]
    
    G --> K{Long Tasks?}
    H --> L{Large Assets?}
    I --> M{Render Blocking?}
    J --> N{Expensive Paints?}
    
    K -->|Yes| O[Optimize JavaScript]
    L -->|Yes| P[Compress Assets]
    M -->|Yes| Q[Add Async/Defer]
    N -->|Yes| R[Simplify Styles]
    
    O --> S[Test Again]
    P --> S
    Q --> S
    R --> S
    
    style A fill:#e1f5fe
    style F fill:#fff3e0
    style S fill:#e8f5e8
```

## Mire figyelj a profilozás során

A profilozó futtatása csak a kezdet – az igazi tudás annak felismerése, hogy mit jelentenek valójában a színes diagramok. Ne aggódj, bele fogsz jönni az értelmezésükbe. A tapasztalt fejlesztők megtanulják felismerni a figyelmeztető jeleket, mielőtt komoly problémává válnának.

Nézzük meg a gyakori gyanúsítottakat – azokat a teljesítményproblémákat, amelyek hajlamosak észrevétlenül bekerülni a webes projektekbe. Ahogy Marie Curie-nek is gondosan figyelnie kellett a laboratóriumában a sugárzás szintjét, nekünk is érdemes ügyelnünk bizonyos, közelgő gondokra utaló mintákra. Ha időben észrevesszük őket, sok (neked és a felhasználóidnak) bosszúságot megspórolhatunk.

**Erőforrások mérete**: A webhelyek az évek során egyre „nehezebbé” váltak, és a többletterhelés jelentős részét a képek okozzák. Olyan, mintha egyre többet pakolnánk a digitális bőröndjeinkbe.

✅ Nézd meg az [Internet Archive-ot](https://httparchive.org/reports/page-weight) és figyeld meg, hogyan nőttek az oldalak méretei az idők során – tanulságos látvány.

**Így tarthatod optimalizált állapotban az erőforrásaidat:**
- **Tömörítsd** a képeket! Az olyan modern formátumok, mint a WebP, jelentősen csökkenthetik a fájlméretet
- **Kiszolgáláskor használj** minden eszközhöz megfelelő képméretet – ne küldj hatalmas, asztali gépre szánt képeket a telefonokra
- **Tömörítsd** a CSS- és JavaScript-fájlokat – minden bájt számít
- **Használj** lusta betöltést, hogy a képek csak akkor töltődjenek le, amikor a felhasználók ténylegesen odagörgetnek hozzájuk

**DOM-bejárások**: A böngészőnek az általad írt kód alapján kell felépítenie a Document Object Modelt, ezért a jó oldalteljesítmény érdekében érdemes minimálisra csökkenteni a tagek számát, és csak azt használni, illetve stílusozni, amire az oldalnak szüksége van. Ennek megfelelően optimalizálható az oldalhoz tartozó felesleges CSS is; például azokat a stílusokat, amelyek csak egyetlen oldalon szükségesek, nem kell beletenni a fő stíluslapba.

**A DOM optimalizálásának főbb stratégiái:**
- **Csökkentsd** a HTML-elemek és a beágyazási szintek számát
- **Távolítsd el** a nem használt CSS-szabályokat, és vond össze hatékonyan a stíluslapokat
- **Rendezd úgy** a CSS-t, hogy minden oldal csak a szükséges stílusokat töltse be
- **Strukturáld** szemantikusan a HTML-t, hogy a böngésző könnyebben feldolgozhassa

**JavaScript**: Minden JavaScript-fejlesztőnek ügyelnie kell a „megjelenítést blokkoló” parancsfájlokra, amelyeket még a DOM bejárása és kirajzolása előtt be kell tölteni. Fontold meg a `defer` használatát a beágyazott parancsfájlokkal (ahogyan a Terrarium modulban is történik).

**Modern JavaScript-optimalizálási technikák:**
- **Használd** a `defer` attribútumot, hogy a parancsfájlok a DOM feldolgozása után töltődjenek be
- **Alkalmazz** kódfelosztást, hogy csak a szükséges JavaScript töltődjön be
- **Használj** lusta betöltést a nem kritikus funkciókhoz
- **Csökkentsd** a nehéz könyvtárak és keretrendszerek használatát, amikor csak lehet

✅ Próbálj ki néhány webhelyet egy [webhelysebesség-tesztelő oldalon](https://www.webpagetest.org/) hogy többet tudj meg azokról az általános ellenőrzésekről, amelyekkel a webhelyek teljesítményét mérik.

### 🔄 **Pedagógiai ellenőrzőpont**
**A teljesítmény megértése**: A bővítmény funkcióinak elkészítése előtt győződj meg róla, hogy képes vagy:
- ✅ Elmagyarázni a HTML-től a képpontokig tartó kritikus megjelenítési útvonalat
- ✅ Felismerni a webalkalmazások gyakori teljesítménybeli szűk keresztmetszeteit
- ✅ Böngészőfejlesztői eszközökkel profilozni az oldalak teljesítményét
- ✅ Megérteni, hogyan befolyásolja a sebességet az erőforrások mérete és a DOM összetettsége

**Gyors önellenőrzés**: Mi történik, ha megjelenítést blokkoló JavaScriptet használsz?
*Válasz: A böngészőnek le kell töltenie és végre kell hajtania a parancsfájlt, mielőtt folytathatná a HTML feldolgozását és az oldal megjelenítését*

**A teljesítmény valós hatása**:
- **100 ms késés**: A felhasználók észreveszik a lassulást
- **1 másodperces késés**: A felhasználók kezdenek elkalandozni
- **3+ másodperc**: A felhasználók 40%-a elhagyja az oldalt
- **Mobilhálózatokon**: még fontosabb a teljesítmény

Most, hogy már tudod, hogyan jeleníti meg a böngésző az elküldött erőforrásokat, nézzük meg, mi az a néhány utolsó teendő, amellyel befejezheted a bővítményt:

### Függvény létrehozása a szín kiszámításához

Most létrehozunk egy függvényt, amely a numerikus adatokat jelentéssel bíró színekké alakítja. Gondolj rá úgy, mint egy közlekedési lámpára: zöld a tiszta energiához, piros a nagy szén-dioxid-intenzitáshoz.

Ez a függvény lekéri az API-ból a CO2-adatokat, és meghatározza, melyik szín képviseli legjobban a környezeti hatást. Hasonlóan ahhoz, ahogyan a tudósok színkódokat használnak a hőtérképeken összetett adatok mintázatainak – például az óceánok hőmérsékletének vagy a csillagok kialakulásának – ábrázolására. Adjuk hozzá ezt a `/src/index.js`fájlhoz, közvetlenül azután a `const` változók után, amelyeket korábban hoztunk létre:

```mermaid
flowchart LR
    A[CO2 Value] --> B[Find Closest Scale Point]
    B --> C[Get Scale Index]
    C --> D[Map to Color]
    D --> E[Send to Background]
    
    subgraph "Color Scale"
        F["0-150: Green (Clean)"]
        G["150-600: Yellow (Moderate)"]
        H["600-750: Orange (High)"]
        I["750+: Brown (Very High)"]
    end
    
    subgraph "Message Passing"
        J[Content Script]
        K[chrome.runtime.sendMessage]
        L[Background Script]
        M[Icon Update]
    end
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style E fill:#fff3e0
```

```javascript
function calculateColor(value) {
	// Define CO2 intensity scale (grams per kWh)
	const co2Scale = [0, 150, 600, 750, 800];
	// Corresponding colors from green (clean) to dark brown (high carbon)
	const colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	// Find the closest scale value to our input
	const closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	
	console.log(`${value} is closest to ${closestNum}`);
	
	// Find the index for color mapping
	const num = (element) => element > closestNum;
	const scaleIndex = co2Scale.findIndex(num);

	const closestColor = colors[scaleIndex];
	console.log(scaleIndex, closestColor);

	// Send color update message to background script
	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
}
```

**Nézzük meg részletesebben ezt az ügyes kis függvényt:**
- **Létrehoz** két tömböt – az egyiket a CO2-szintekhez, a másikat a színekhez (a zöld tisztát, a barna szennyezőt jelent!)
- **Megkeresi** a tényleges CO2-értékünkhöz legközelebb eső értéket egy ügyes tömbrendezési módszerrel
- **Lekéri** a hozzá tartozó színt a findIndex() metódussal
- **Üzenetet küld** a Chrome háttérparancsfájljának a kiválasztott színnel
- **Sablonliterálokat** használ (ezeket a fordított ékezeteket) a karakterláncok tisztább formázásához
- **A kódot** const deklarációkkal tartja rendezetten

Az `chrome.runtime` [API](https://developer.chrome.com/extensions/runtime) olyan, mint a bővítményed idegrendszere: minden háttérben zajló kommunikációt és feladatot kezel:

> „A chrome.runtime API-val lekérheted a háttéroldalt, visszaadhatod a manifest adatait, valamint figyelheted az alkalmazás vagy a bővítmény életciklusa során felmerülő eseményeket, és válaszolhatsz rájuk. Ezzel az API-val az URL-ek relatív útvonalait teljes URL-ekké is alakíthatod.”

**Miért olyan hasznos a Chrome Runtime API?:**
- **Lehetővé teszi** hogy a bővítmény különböző részei kommunikáljanak egymással
- **Kezeli** a háttérben végzett munkát anélkül, hogy lefagyasztaná a felhasználói felületet
- **Kezeli** a bővítmény életciklus-eseményeit
- **Lehetővé teszi** a szkriptek közötti üzenetküldést, méghozzá rendkívül egyszerűen

✅ Ha ezt a böngészőbővítményt Edge-re fejleszted, meglephet, hogy Chrome API-t használsz. Az Edge böngésző újabb verziói a Chromium böngészőmotoron futnak, így te is kihasználhatod ezeket az eszközöket.

```mermaid
architecture-beta
    group browser(logos:chrome)[Browser]
    
    service popup(logos:html5)[Popup UI] in browser
    service content(logos:javascript)[Content Script] in browser
    service background(database)[Background Script] in browser
    service api(logos:api)[External API] in browser
    
    popup:R -- L:content
    content:R -- L:background
    background:T -- B:api
    content:T -- B:api
    
    junction junctionCenter in browser
    popup:R -- L:junctionCenter
    junctionCenter:R -- L:background
```

> **Profi tipp**: Ha egy böngészőbővítményt szeretnél profilozni, a fejlesztői eszközöket magából a bővítményből indítsd el, mivel az különálló böngészőpéldányként működik. Így hozzáférhetsz a bővítményspecifikus teljesítménymutatókhoz.

### Alapértelmezett ikonszín beállítása

Mielőtt valódi adatokat kezdenénk lekérni, adjunk a bővítménynek egy kiindulási állapotot. Senki sem szeret üresnek vagy hibásnak látszó ikont nézegetni. Kezdjük zöld színnel, így a felhasználók már a telepítéstől kezdve látják, hogy a bővítmény működik.

A `init()` függvényben állítsuk be az alapértelmezett zöld ikont:

```javascript
chrome.runtime.sendMessage({
	action: 'updateIcon',
	value: {
		color: 'green',
	},
});
```

**Mit ér el ez az inicializálás?:**
- **Beállít** egy semleges zöld színt alapértelmezett állapotként
- **Azonnali vizuális visszajelzést ad** a bővítmény betöltésekor
- **Kialakítja** a háttérparancsfájllal való kommunikáció módját
- **Biztosítja** hogy a felhasználók működő bővítményt lássanak az adatok betöltése előtt
### A függvény meghívása és a hívás végrehajtása

Most kössünk össze mindent, hogy az új CO2-adatok megérkezésekor az ikon automatikusan a megfelelő színre váltson. Olyan ez, mint egy elektronikus eszköz utolsó áramkörének bekötése: hirtelen minden alkatrész egyetlen rendszerként működik.

A `displayCarbonUsage()`fájlban cseréld le a `// TODO: calculateColor(carbonIntensity)` megjegyzést erre a sorra, közvetlenül az API-ból származó CO2-adatok beolvasása után:

```javascript
// carbonIntensity comes from reading.intensity.forecast
calculateColor(carbonIntensity);
```

**Ezzel az integrációval:**
- **Összekapcsolod** az API adatfolyamát a vizuális jelzőrendszerrel
- **Elindítod** az ikon automatikus frissítését, amikor új adat érkezik
- **Biztosítod** az aktuális szén-dioxid-intenzitáson alapuló, valós idejű vizuális visszajelzést
- **Fenntartod** az adatlekérés és a megjelenítési logika elkülönítését

Végül a `/dist/background.js`fájlban add hozzá a háttérműveletek hívásainak figyelőjét:

```javascript
// Listen for messages from the content script
chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
	if (msg.action === 'updateIcon') {
		chrome.action.setIcon({ imageData: drawIcon(msg.value) });
	}
});

// Draw dynamic icon using Canvas API
// Borrowed from energy lollipop extension - nice feature!
function drawIcon(value) {
	// Create an offscreen canvas for better performance
	const canvas = new OffscreenCanvas(200, 200);
	const context = canvas.getContext('2d');

	// Draw a colored circle representing carbon intensity
	context.beginPath();
	context.fillStyle = value.color;
	context.arc(100, 100, 50, 0, 2 * Math.PI);
	context.fill();

	// Return the image data for the browser icon
	return context.getImageData(50, 50, 100, 100);
}
```

**Ezt végzi a háttérparancsfájl:**
- **Figyeli** a fő parancsfájlból érkező üzeneteket (akárcsak egy telefonhívásokat fogadó recepciós)
- **Feldolgozza** az „updateIcon” kéréseket, amelyek megváltoztatják az eszköztár ikonját
- **Új ikonokat hoz létre** menet közben, a Canvas API használatával
- **Kirajzol** egy egyszerű, színes kört, amely az aktuális szén-dioxid-intenzitást mutatja
- **Frissíti** a böngésző eszköztárát az új ikonnal
- **Az** OffscreenCanvas használatával sima működést biztosít (a felhasználói felület blokkolása nélkül)

✅ A Canvas API-ról többet tanulhatsz a [Űrjáték leckékben](../../6-space-game/2-drawing-to-canvas/README.md).

```mermaid
sequenceDiagram
    participant CS as Content Script
    participant BG as Background Script
    participant Canvas as OffscreenCanvas
    participant Browser as Browser Icon
    
    CS->>BG: sendMessage({action: 'updateIcon', color})
    BG->>Canvas: new OffscreenCanvas(200, 200)
    Canvas->>Canvas: getContext('2d')
    Canvas->>Canvas: beginPath() + fillStyle + arc()
    Canvas->>Canvas: fill() + getImageData()
    Canvas->>BG: Return image data
    BG->>Browser: chrome.action.setIcon(imageData)
    Browser->>Browser: Update toolbar icon
```

### 🔄 **Pedagógiai ellenőrzőpont**
**A bővítmény teljes körű megértése**: Ellenőrizd, hogy elsajátítottad-e a teljes rendszert:
- ✅ Hogyan működik az üzenetküldés a bővítmény különböző parancsfájljai között?
- ✅ Miért használunk teljesítménybeli okokból OffscreenCanvas-t a hagyományos Canvas helyett?
- ✅ Milyen szerepet tölt be a Chrome Runtime API a bővítmények architektúrájában?
- ✅ Hogyan alakítja át az adatok vizuális visszajelzéssé a színszámítási algoritmus?

**Teljesítménnyel kapcsolatos megfontolások**: A bővítményed most a következőket mutatja be:
- **Hatékony üzenetküldés**: Tiszta kommunikáció a szkriptek kontextusai között
- **Optimalizált megjelenítés**: Az OffscreenCanvas megakadályozza a felhasználói felület blokkolását
- **Valós idejű frissítések**: Dinamikus ikonváltozások az élő adatok alapján
- **Memóriakezelés**: Megfelelő tisztítás és erőforrás-kezelés

**Ideje tesztelni a bővítményedet:**
- **Készítsd el** mindent a következővel: `npm run build`
- **Töltsd újra** a bővítményedet a böngészőben (ne feledkezz meg erről a lépésről)
- **Nyisd meg** a bővítményedet, és figyeld, ahogy megváltozik az ikon színe
- **Ellenőrizd,** hogyan reagál a valós szén-dioxid-adatokra: módosítsd a régiót más irányítószám-területekre, például `RG41` vagy `TF8`

Mostantól egy pillantással meg tudod állapítani, hogy jó alkalom-e egy adag ruha kimosására, vagy érdemesebb megvárni, amíg tisztább energiából származik az áram. Most készítettél valami igazán hasznosat, és közben a böngészők teljesítményéről is tanultál.

## GitHub Copilot Agent kihívás 🚀

Az Agent mód segítségével teljesítsd a következő kihívást:

**Leírás:** Bővítsd a böngészőbővítmény teljesítményfigyelési képességeit egy olyan funkció hozzáadásával, amely nyomon követi és megjeleníti a bővítmény különböző összetevőinek betöltési idejét.

**Utasítás:** Hozz létre egy teljesítményfigyelő rendszert a böngészőbővítményhez, amely méri és naplózza, mennyi időbe telik a CO2-adatok API-ból való lekérése, a színek kiszámítása és az ikon frissítése. Adj hozzá egy `performanceTracker` nevű függvényt, amely a Performance API segítségével méri ezeket a műveleteket, majd időbélyegekkel és időtartam-adatokkal jeleníti meg az eredményeket a böngésző konzoljában.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Íme egy érdekes nyomozói küldetés: válassz ki néhány, évek óta működő nyílt forráskódú webhelyet (gondolj például a Wikipédiára, a GitHubra vagy a Stack Overflow-ra) és nézd át a commitelőzményeiket. Meg tudod találni, hol javítottak a teljesítményen? Milyen problémák tértek vissza újra és újra?

**A nyomozás menete:**
- **Keress** a commitüzenetekben olyan szavakra, mint az „optimalizálás”, a „teljesítmény” vagy a „gyorsabb”
- **Figyeld** a mintázatokat – újra és újra ugyanazokat a problématípusokat javítják?
- **Azonosítsd** azokat a gyakori tényezőket, amelyek lelassítják a webhelyeket
- **Oszd meg** a felfedezéseidet – más fejlesztők is tanulhatnak a valós példákból

## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/28)

## Ismétlés és önálló tanulás

Fontold meg, hogy feliratkozol egy [teljesítményről szóló hírlevélre](https://perf.email/)

Vizsgáld meg, hogyan mérik a böngészők a webes teljesítményt: nézd át a fejlesztői eszközök teljesítményfüleit. Találsz jelentős különbségeket?

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a böngésző Feladatkezelőjét (Chrome-ban Shift+Esc) a bővítmények erőforrás-használatának megtekintéséhez
- [ ] A DevTools Performance lapján rögzítsd és elemezd a weboldal teljesítményét
- [ ] Nézd meg a böngésző Bővítmények oldalán, mely bővítmények befolyásolják az indítási időt
- [ ] Próbáld meg ideiglenesen letiltani a bővítményeket, hogy lásd, hogyan változik a teljesítmény

### 🎯 **Amit egy óra alatt elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és értsd meg a teljesítmény fogalmait
- [ ] Készíts háttérszkriptet a böngészőbővítményedhez
- [ ] Tanuld meg a browser.alarms használatát a hatékony háttérfeladatokhoz
- [ ] Gyakorold az üzenetküldést a tartalomszkriptek és a háttérszkriptek között
- [ ] Mérd és optimalizáld a bővítményed erőforrás-használatát

### 📅 **Egyhetes teljesítményfejlesztési utad**
- [ ] Készíts nagy teljesítményű, háttérfunkciókkal rendelkező böngészőbővítményt
- [ ] Sajátítsd el a service workereket és a modern bővítmény-architektúrát
- [ ] Valósíts meg hatékony adatszinkronizálási és gyorsítótárazási stratégiákat
- [ ] Tanulj haladó hibakeresési technikákat a bővítmények teljesítményének vizsgálatához
- [ ] Optimalizáld a bővítményedet a funkcionalitás és az erőforrás-hatékonyság szempontjából egyaránt
- [ ] Készíts átfogó teszteket a bővítmény teljesítményével kapcsolatos esetekre

### 🌟 **Egy hónapos út az optimalizálás mesterfokú elsajátításához**
- [ ] Készíts vállalati szintű, optimális teljesítményű böngészőbővítményeket
- [ ] Ismerd meg a Web Workereket, a Service Workereket és a modern webes teljesítményt
- [ ] Járulj hozzá a teljesítményoptimalizálásra összpontosító nyílt forráskódú projektekhez
- [ ] Sajátítsd el a böngészők belső működését és a haladó hibakeresési technikákat
- [ ] Készíts teljesítményfigyelő eszközöket és bevált gyakorlatokat bemutató útmutatókat
- [ ] Válj a webalkalmazások optimalizálását segítő teljesítményszakértővé

## 🎯 A böngészőbővítmények mesterszintű fejlesztéséhez vezető utad

```mermaid
timeline
    title Complete Extension Development Progression
    
    section Performance Fundamentals (20 minutes)
        Browser Profiling: DevTools mastery
                         : Timeline analysis
                         : Bottleneck identification
                         : Critical rendering path
        
    section Background Tasks (25 minutes)
        Extension Architecture: Message passing
                              : Background scripts
                              : Runtime API usage
                              : Cross-context communication
        
    section Visual Feedback (30 minutes)
        Dynamic UI: Color calculation algorithms
                  : Canvas API integration
                  : Icon generation
                  : Real-time updates
        
    section Performance Optimization (35 minutes)
        Efficient Code: Async operations
                      : Memory management
                      : Resource cleanup
                      : Performance monitoring
        
    section Production Ready (45 minutes)
        Polish & Testing: Cross-browser compatibility
                        : Error handling
                        : User experience
                        : Performance validation
        
    section Advanced Features (1 week)
        Extension Ecosystem: Chrome Web Store
                           : User feedback
                           : Analytics integration
                           : Update management
        
    section Professional Development (2 weeks)
        Enterprise Extensions: Team collaboration
                             : Code reviews
                             : CI/CD pipelines
                             : Security audits
        
    section Expert Mastery (1 month)
        Platform Expertise: Advanced Chrome APIs
                          : Performance optimization
                          : Architecture patterns
                          : Open source contribution
```

### 🛠️ A bővítményfejlesztés teljes eszköztára

A trilógia elvégzésével mostanra elsajátítottad a következőket:
- **Böngésző-architektúra**: Alaposan érted, hogyan illeszkednek a bővítmények a böngészőrendszerekbe
- **Teljesítményprofilozás**: Képes vagy fejlesztői eszközökkel azonosítani és kijavítani a szűk keresztmetszeteket
- **Aszinkron programozás**: Modern JavaScript-minták a reszponzív, blokkolásmentes műveletekhez
- **API-integráció**: Külső adatok lekérése és hibakezelés
- **Vizuális tervezés**: Dinamikus felhasználói felületfrissítések és Canvas-alapú grafika létrehozása
- **Üzenetküldés**: Szkriptek közötti kommunikáció a bővítmények architektúrájában
- **Felhasználói élmény**: Betöltési állapotok, hibakezelés és intuitív interakciók
- **Éles környezetben használható készségek**: Tesztelés, hibakeresés és optimalizálás éles környezetben való használatra

**Valós alkalmazási területek**: A bővítményfejlesztési készségeidet közvetlenül ezeken a területeken hasznosíthatod:
- **Progresszív webalkalmazások**: Hasonló architektúra és teljesítményminták
- **Electron-alapú asztali alkalmazások**: Webes technológiákat használó, platformfüggetlen alkalmazások
- **Mobil, hibrid alkalmazások**: Cordova- és/PhoneGap-fejlesztés webes API-k használatával
- **Vállalati webalkalmazások**: Összetett irányítópultok és produktivitási eszközök
- **Chrome DevTools-bővítmények**: Haladó fejlesztői eszközök és hibakeresés
- **Webes API-integráció**: Bármely alkalmazás, amely külső szolgáltatásokkal kommunikál

**Szakmai lehetőségek**: Most már képes vagy:
- **Készíteni** éles használatra kész böngészőbővítményeket az ötlettől a telepítésig
- **Optimalizálni** a webalkalmazások teljesítményét iparági szabványoknak megfelelő profilozó eszközökkel
- **Megtervezni** skálázható rendszereket, megfelelő felelősségi körökre bontással
- **Hibakeresést végezni** összetett aszinkron műveletekben és a kontextusok közötti kommunikációban
- **Hozzájárulni** nyílt forráskódú bővítményprojektekhez és böngészőszabványokhoz

**Következő szintű lehetőségek**:
- **Chrome Web Store-fejlesztő**: Tegyél közzé bővítményeket felhasználók milliói számára
- **Webes teljesítménymérnök**: Szakosodj az optimalizálásra és a felhasználói élményre
- **Böngészőplatform-fejlesztő**: Járulj hozzá a böngészőmotorok fejlesztéséhez
- **Bővítménykeretrendszer készítője**: Készíts más fejlesztőket segítő eszközöket
- **Fejlesztői kapcsolatok**: Oszd meg a tudásodat oktatással és tartalomkészítéssel

🌟 **Eredmény feloldva**: Elkészítettél egy teljes, működőképes böngészőbővítményt, amely professzionális fejlesztési gyakorlatokat és modern webes szabványokat mutat be!

## Feladat

[Elemezz egy webhelyet a teljesítménye szempontjából](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->