# Böngészőbővítmény-projekt, 1. rész: minden a böngészőkről

```mermaid
journey
    title Your Browser Extension Development Journey
    section Foundation
      Understand browsers: 3: Student
      Learn extension types: 4: Student
      Setup development: 4: Student
    section Development
      Build interface: 4: Student
      Add functionality: 5: Student
      Handle data: 5: Student
    section Integration
      Test in browser: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

![Böngészőkről készült sketchnote](../../../../translated_images/hu/browser.60317c9be8b7f84a.webp)
> A sketchnote készítője: [Wassim Chegham](https://dev.to/wassimchegham/ever-wondered-what-happens-when-you-type-in-a-url-in-an-address-bar-in-a-browser-3dob)

## Kvíz az előadás előtt

[Kvíz az előadás előtt](https://ff-quizzes.netlify.app/web/quiz/23)

### Bevezetés

A böngészőbővítmények olyan mini alkalmazások, amelyek jobbá teszik a webböngészés élményét. Ahogy Tim Berners-Lee eredeti elképzelése szerint az internet interaktív, a bővítmények is kibővítik a böngésző képességeit az egyszerű dokumentummegjelenítésen túl. A fiókjaidat biztonságban tartó jelszókezelőktől a tervezőknek tökéletes árnyalatokat kereső színválasztókig a bővítmények a mindennapi böngészés kihívásaira kínálnak megoldást.

Mielőtt elkészítjük az első bővítményedet, nézzük meg, hogyan működnek a böngészők. Ahogy Alexander Graham Bellnek is meg kellett értenie a hangátvitelt a telefon feltalálása előtt, úgy a böngészők működésének ismerete segít olyan bővítményeket készíteni, amelyek zökkenőmentesen illeszkednek a meglévő böngészőrendszerekhez.

A lecke végére megérted a böngészők felépítését, és megkezded az első bővítményed elkészítését.

```mermaid
mindmap
  root((Browser Architecture))
    Core Components
      Rendering Engine
      JavaScript Engine
      Network Stack
      Storage APIs
    User Interface
      Address Bar
      Tab Management
      Bookmarks
      Extension Icons
    Extension System
      Manifest Files
      Content Scripts
      Background Pages
      Popup Windows
    Security Model
      Same-Origin Policy
      Permissions API
      Content Security
      Isolated Worlds
    Development Tools
      DevTools Integration
      Debug Console
      Performance Monitor
      Extension Inspector
```

## A webböngészők megismerése

A webböngésző lényegében egy kifinomult dokumentumértelmező. Amikor beírod a „google.com” címet a címsorba, a böngésző összetett műveletsort hajt végre: világszerte szerverektől kér le tartalmat, majd feldolgozza és megjeleníti a kódot, így jönnek létre az interaktív weboldalak, amelyeket látsz.

Ez a folyamat az első webböngésző, a WorldWideWeb működését idézi, amelyet Tim Berners-Lee tervezett 1990-ben azért, hogy a hivatkozásokkal összekapcsolt dokumentumok mindenki számára elérhetők legyenek.

✅ **Egy kis történelem**: Az első böngésző neve „WorldWideWeb” volt, és Sir Timothy Berners-Lee készítette 1990-ben.

![korai böngészők](../../../../translated_images/hu/earlybrowsers.d984b711cdf3a42d.webp)
> Néhány korai böngésző, forrás: [Karen McGrane](https://www.slideshare.net/KMcGrane/week-4-ixd-history-personal-computing)

### Hogyan dolgozzák fel a böngészők a webes tartalmakat?

Az URL beírása és a weboldal megjelenése közötti folyamat több, másodpercek alatt végbemenő, összehangolt lépésből áll:

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Extension
    participant DNS
    participant Server
    
    User->>Browser: Types URL and presses Enter
    Browser->>Extension: Trigger beforeRequest event
    Extension->>Extension: Check if URL needs modification
    Browser->>DNS: Looks up server IP address
    DNS->>Browser: Returns IP address
    Browser->>Server: Requests web page content
    Server->>Browser: Sends HTML, CSS, and JavaScript
    Browser->>Extension: Trigger beforeResponse event
    Extension->>Extension: Modify content if needed
    Browser->>User: Renders complete web page
    Extension->>User: Show extension UI updates
```

**A folyamat eredménye:**
- **Lefordítja** az ember által olvasható URL-t a szerver IP-címére egy DNS-lekérdezéssel
- **Létrehoz** biztonságos kapcsolatot a webszerverrel HTTP- vagy HTTPS-protokoll használatával
- **Lekéri** a szervertől a kívánt weboldal tartalmát
- **Fogadja** a HTML-jelölést, a CSS-stílusokat és a JavaScript-kódot a szervertől
- **Megjeleníti** az összes tartalmat interaktív weboldalként

### A böngészők alapvető funkciói

A modern böngészők számos olyan funkcióval rendelkeznek, amelyeket a bővítményfejlesztők hasznosíthatnak:

| Funkció | Feladat | Bővítmények lehetőségei |
|---------|---------|------------------------|
| **Megjelenítőmotor** | Megjeleníti a HTML-t, a CSS-t és a JavaScriptet | Tartalom módosítása, stílusok beillesztése |
| **JavaScript-motor** | Végrehajtja a JavaScript-kódot | Egyéni szkriptek, API-interakciók |
| **Helyi tárhely** | Helyben menti az adatokat | Felhasználói beállítások, gyorsítótárazott adatok |
| **Hálózati réteg** | Kezeli a webes kéréseket | Kérések figyelése, adatelemzés |
| **Biztonsági modell** | Védi a felhasználókat a rosszindulatú tartalmaktól | Tartalomszűrés, biztonsági fejlesztések |

**Ezeknek a funkcióknak az ismerete segít:**
- **Felismerni** hol teremthet a legtöbb értéket a bővítményed
- **Kiválasztani** a bővítményed funkcióihoz megfelelő böngésző-API-kat
- **Megtervezni** a böngészőrendszerekkel hatékonyan együttműködő bővítményeket
- **Biztosítani** hogy a bővítményed betartsa a böngészők biztonsági ajánlásait

### A több böngészőre történő fejlesztés szempontjai

A különböző böngészők kisebb eltérésekkel valósítják meg a szabványokat, ahogy a különböző programozási nyelvek is eltérően kezelhetik ugyanazt az algoritmust. A Chrome, a Firefox és a Safari egyedi jellemzőkkel rendelkezik, amelyeket a fejlesztőknek figyelembe kell venniük a bővítmények fejlesztésekor.

> 💡 **Profi tipp**: Használd a [caniuse.com](https://www.caniuse.com) webhelyet annak ellenőrzésére, hogy az egyes webes technológiákat mely böngészők támogatják. Ez felbecsülhetetlen segítség a bővítmény funkcióinak megtervezésekor!

**A bővítményfejlesztés fontos szempontjai:**
- **Teszteld** a bővítményedet Chrome, Firefox és Edge böngészőben
- **Alkalmazkodj** a különböző böngészőbővítmény-API-khoz és manifest-formátumokhoz
- **Kezeld** az eltérő teljesítményjellemzőket és korlátozásokat
- **Biztosíts** alternatív megoldásokat azokhoz a böngészőspecifikus funkciókhoz, amelyek esetleg nem érhetők el

✅ **Elemzési betekintés**: Megtudhatod, mely böngészőket részesítik előnyben a felhasználóid, ha elemzőcsomagokat telepítesz a webfejlesztési projektjeidbe. Ezek az adatok segítenek eldönteni, mely böngészőket támogasd először.

## A böngészőbővítmények megismerése

A böngészőbővítmények úgy oldják meg a gyakori böngészési problémákat, hogy közvetlenül a böngésző felületéhez adnak funkciókat. Külön alkalmazások vagy bonyolult munkafolyamatok helyett a bővítmények azonnali hozzáférést biztosítanak eszközökhöz és funkciókhoz.

Ez az elképzelés arra emlékeztet, ahogyan a számítástechnika úttörői, például Douglas Engelbart, a technológiával kibővített emberi képességekről gondolkodtak: a bővítmények a böngésző alapfunkcióit egészítik ki.

```mermaid
quadrantChart
    title Browser Extension Categories
    x-axis Simple --> Complex
    y-axis Personal Use --> Professional Tools
    quadrant-1 Developer Tools
    quadrant-2 Enterprise Solutions
    quadrant-3 Personal Utilities
    quadrant-4 Productivity Apps
    
    Ad Blockers: [0.3, 0.2]
    Password Managers: [0.7, 0.3]
    Color Pickers: [0.4, 0.8]
    Code Formatters: [0.8, 0.9]
    Note Taking: [0.6, 0.5]
    Video Downloaders: [0.5, 0.2]
    Time Trackers: [0.7, 0.6]
    Screenshot Tools: [0.4, 0.4]
```

**Népszerű bővítménykategóriák és előnyeik:**
- **Produktivitási eszközök**: Feladatkezelők, jegyzetelőalkalmazások és időmérők, amelyek segítenek rendszerezettnek maradni
- **Biztonsági fejlesztések**: Jelszókezelők, reklámblokkolók és adatvédelmi eszközök, amelyek védik az adataidat
- **Fejlesztői eszközök**: Kódformázók, színválasztók és hibakereső eszközök, amelyek egyszerűbbé teszik a fejlesztést
- **Tartalomfejlesztő eszközök**: Olvasási módok, videóletöltők és képernyőkép-készítők, amelyek jobbá teszik a webes élményedet

✅ **Gondolkodtató kérdés**: Melyek a kedvenc böngészőbővítményeid? Milyen konkrét feladatokat látnak el, és hogyan teszik jobbá a böngészési élményedet?

### 🔄 **Tanulási ellenőrzőpont**
**A böngésző felépítésének megértése**: Mielőtt továbblépnél a bővítményfejlesztésre, győződj meg róla, hogy tudod:
- ✅ Elmagyarázni, hogyan dolgozzák fel a böngészők a webes kéréseket és jelenítik meg a tartalmat
- ✅ Azonosítani a böngésző felépítésének fő összetevőit
- ✅ Megérteni, hogyan illeszkednek a bővítmények a böngésző funkcióihoz
- ✅ Felismerni a felhasználókat védő biztonsági modellt

**Gyors önellenőrzés**: Végig tudod követni az utat az URL beírásától a weboldal megjelenéséig?
1. **DNS-lekérdezés** az URL-t IP-címre alakítja
2. **HTTP-kérés** lekéri a tartalmat a szervertől
3. **Feldolgozás** feldolgozza a HTML-t, a CSS-t és a JavaScriptet
4. **Megjelenítés** megjeleníti a kész weboldalt
5. **A bővítmények** több lépésben is módosíthatják a tartalmat

## Bővítmények telepítése és kezelése

A bővítmények telepítési folyamatának ismerete segít előre látni a felhasználói élményt, amikor mások telepítik a bővítményedet. A telepítés menete a modern böngészőkben szabványos, a felület kialakításában csak kisebb eltérések vannak.

![képernyőkép az Edge böngészőről, megnyitva az edge://bővítmények oldalt és a megnyitott beállítási menüt](../../../../translated_images/hu/install-on-edge.d68781acaf0b3d3d.webp)

> **Fontos**: A saját bővítményeid tesztelésekor kapcsold be a fejlesztői módot, és engedélyezd a más áruházakból származó bővítményeket.

### Fejlesztői bővítmény telepítési folyamata

A saját bővítményeid fejlesztésekor és tesztelésekor kövesd ezt a munkafolyamatot:

```mermaid
flowchart TD
    A[Write Code] --> B[Build Extension]
    B --> C{First Install?}
    C -->|Yes| D[Load Unpacked]
    C -->|No| E[Reload Extension]
    D --> F[Test Functionality]
    E --> F
    F --> G{Working Correctly?}
    G -->|No| H[Debug Issues]
    G -->|Yes| I[Ready for Users]
    H --> A
    I --> J[Publish to Store]
    
    style A fill:#e1f5fe
    style F fill:#e8f5e8
    style I fill:#f3e5f5
    style J fill:#fff3e0
```

```bash
# Step 1: Build your extension
npm run build
```

**Mit végez el ez a parancs?:**
- **Lefordítja** a forráskódodat böngészőben használható fájlokká
- **Csomagolja** a JavaScript-modulokat optimalizált csomagokba
- **Létrehozza** a végleges bővítményfájlokat a(z) `/dist` mappában
- **Előkészíti** a bővítményedet telepítésre és tesztelésre

**2. lépés: Nyisd meg a böngésző bővítményeit**
1. **Nyisd meg** a böngésződ bővítménykezelő oldalát
2. **Kattints** a „Beállítások és egyéb lehetőségek” gombra (a `...` ikonra) a jobb felső sarokban
3. **Válaszd ki** a „Bővítmények” lehetőséget a legördülő menüből

**3. lépés: Töltsd be a bővítményt**
- **Új telepítés esetén**: Válaszd ki `load unpacked` a(z) `/dist` mappát
- **Frissítés esetén**: Kattints `reload` a már telepített bővítményed melletti gombra
- **Teszteléshez**: Kapcsold be a „Fejlesztői módot” a további hibakeresési funkciók eléréséhez

### Bővítmény telepítése éles használatra

> ✅ **Megjegyzés**: Ezek a fejlesztési útmutatások kifejezetten a saját készítésű bővítményekre vonatkoznak. Közzétett bővítmény telepítéséhez látogass el a hivatalos böngészőbővítmény-áruházak valamelyikébe, például a [Microsoft Edge-bővítmények áruházába](https://microsoftedge.microsoft.com/addons/Microsoft-Edge-Extensions-Home).

**A különbség megértése:**
- **A fejlesztői telepítések** lehetővé teszik a nem közzétett bővítmények tesztelését fejlesztés közben
- **Az áruházból történő telepítések** ellenőrzött, közzétett bővítményeket biztosítanak automatikus frissítésekkel
- **A külső forrásból történő telepítés** lehetővé teszi a hivatalos áruházakon kívüli bővítmények telepítését (ehhez fejlesztői mód szükséges)

## A szén-dioxid-lábnyomot megjelenítő bővítmény elkészítése

Készítünk egy böngészőbővítményt, amely megjeleníti a régiód energiafelhasználásának szén-dioxid-lábnyomát. A projekt bemutatja a bővítményfejlesztés alapvető fogalmait, miközben egy, a környezettudatosságot segítő, gyakorlatban is hasznos eszközt hoz létre.

Ez a megközelítés a „cselekvés általi tanulás” elvét követi, amely John Dewey oktatási elméletei óta bizonyult hatékonynak: a technikai készségeket érdemi, valós alkalmazásokkal kapcsolja össze.

### A projekt követelményei

A fejlesztés megkezdése előtt gyűjtsük össze a szükséges erőforrásokat és függőségeket:

**Adatforrás (ingyenes, nincs szükség API-kulcsra):**
- **[Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/)**: Nagy-Britannia Nemzeti Energiahálózat-üzemeltetője működteti (NESO). Félóránként frissülő adatokat közöl arról, hogy az egyes régiókban mennyi CO₂-kibocsátással jár az áramtermelés. Nem kell regisztrálnod.
- **Egy brit irányítószám-körzet**: Az irányítószám első része, például `SW1A`, `RG41` vagy `TF8`. Az API csak Nagy-Britanniát fedi le (Angliát, Skóciát és Walest, Észak-Írországot nem), ezért ha máshol élsz, használj egyet ezek közül a példák közül.

**Fejlesztőeszközök:**
- **[Node.js és npm](https://nodejs.org/en/download)**: Telepítsd a Node.js-t, hogy megkapd az npm-et, az eszközt, amellyel telepítheted a projekt függőségeit.
- **[Kezdőkód](../../../../5-browser-extension/start)**: A fejlesztés megkezdéséhez töltsd le a `start` mappát

✅ **Tudj meg többet**: Fejleszd csomagkezelési készségeidet ezzel a [átfogó Learn-modullal](https://learn.microsoft.com/training/modules/create-nodejs-project-dependencies/?WT.mc_id=academic-77807-sagibbon)

### A projekt felépítésének megértése

A projekt felépítésének ismerete segít hatékonyan rendszerezni a fejlesztési munkát. Ahogy az Alexandriai Könyvtárat is a könnyű tudáskeresés érdekében rendezték be, a jól felépített kódbázis hatékonyabbá teszi a fejlesztést:

```
project-root/
├── dist/                    # Built extension files
│   ├── manifest.json        # Extension configuration
│   ├── index.html           # User interface markup
│   ├── background.js        # Background script functionality
│   └── main.js              # Compiled JavaScript bundle
├── src/                     # Source development files
│   └── index.js             # Your main JavaScript code
├── package.json             # Project dependencies and scripts
└── webpack.config.js        # Build configuration
```

**Az egyes fájlok feladata:**
- **`manifest.json`**: **Meghatározza** a bővítmény metaadatait, engedélyeit és belépési pontjait
- **`index.html`**: **Létrehozza** a felhasználói felületet, amely akkor jelenik meg, amikor a felhasználók a bővítményre kattintanak
- **`background.js`**: **Kezeli** a háttérfeladatokat és a böngésző eseményfigyelőit
- **`main.js`**: **Tartalmazza** a végleges, összeállított JavaScriptet a buildfolyamat után
- **`src/index.js`**: **Tartalmazza** a fő fejlesztői kódodat, amelyből a(z) `main.js`

> 💡 **Rendszerezési tipp**: Válaszd ki a teszteléshez használt irányítószám-körzetet, például a `SW1A`-t, és tartsd kéznél. Beírod majd a bővítménybe, hogy ellenőrizd a működését.

✅ **Biztonsági megjegyzés**: Ez az API nyílt, ezért nincs szükséged kulcsra. Sok API-hoz viszont szükség van rá. Ilyenkor soha ne tölts fel API-kulcsokat vagy más hitelesítő adatokat a kódtárolódba.

## A bővítmény felületének létrehozása

Most elkészítjük a felhasználói felület elemeit. A bővítmény két képernyőt használ: egy beállítási képernyőt a kezdeti konfigurációhoz, valamint egy eredményképernyőt az adatok megjelenítéséhez.

Ez a felülettervezésben a számítástechnika korai napjai óta alkalmazott fokozatos feltárás elvét követi: az információkat és lehetőségeket logikus sorrendben tárja fel, hogy ne terhelje túl a felhasználókat.

### A bővítmény nézeteinek áttekintése

**Beállítási nézet** - Első használatkor megadandó beállítások:
![képernyőkép a kész bővítményről, amelyen egy brit irányítószám-körzet megadására szolgáló űrlap látható.](../../../../translated_images/hu/1.b6da8c1394b07491.webp)

**Eredménynézet** - A szén-dioxid-lábnyom adatainak megjelenítése:
![képernyőkép a kész bővítményről, amely a szén-dioxid-kibocsátás és a fosszilis tüzelőanyagok arányának értékeit jeleníti meg a londoni (SW1A) körzethez.](../../../../translated_images/hu/2.1dae52ff08042246.webp)

### A beállítási űrlap elkészítése

A beállítási űrlap első használatkor begyűjti a felhasználói konfigurációs adatokat. A beállítás elvégzése után az adatok a böngésző tárhelyén maradnak a későbbi munkamenetekhez.

A(z) `/dist/index.html` fájlban add hozzá ezt az űrlapstruktúrát:

```html
<form class="form-data" autocomplete="on">
    <div>
        <h2>New? Add your Information</h2>
    </div>
    <div>
        <label for="region">UK postcode area</label>
        <input type="text" id="region" required class="region-name" placeholder="SW1A" />
    </div>
    <button class="search-btn">Submit</button>
</form>
```

**Az űrlap feladatai:**
- **Létrehoz** szemantikus űrlapszerkezetet megfelelő címkékkel és beviteli mezőkhöz rendelt címkékkel
- **Lehetővé teszi** a böngésző automatikus kitöltési funkcióját a jobb felhasználói élmény érdekében
- **Megköveteli** hogy a mezőt beküldés előtt kitöltsék az `required` attribútum használatával
- **Megjelenít** egy példaértéket az `placeholder` attribútum használatával
- **Rendszerezi** a beviteli mezőket leíró osztálynevekkel, amelyek megkönnyítik a stílusozást és a JavaScriptből történő elérést
- **Világos útmutatást ad** a bővítményt első alkalommal beállító felhasználóknak

### Az eredmények megjelenítése

Ezután hozd létre a szén-dioxid-lábnyom adatait megjelenítő eredményterületet. Add hozzá ezt a HTML-t az űrlap alá:

```html
<div class="result">
    <div class="loading">loading...</div>
    <div class="errors"></div>
    <div class="data"></div>
    <div class="result-container">
        <p><strong>Region: </strong><span class="my-region"></span></p>
        <p><strong>Carbon Usage: </strong><span class="carbon-usage"></span></p>
        <p><strong>Fossil Fuel Percentage: </strong><span class="fossil-fuel"></span></p>
    </div>
    <button class="clear-btn">Change region</button>
</div>
```

**Mit biztosít ez a struktúra?:**
- **`loading`**: **Megjelenít** egy betöltési üzenetet, amíg az API-adatok lekérése folyamatban van
- **`errors`**: **Megjelenít** hibaüzeneteket, ha az API-hívások sikertelenek vagy az adatok érvénytelenek
- **`data`**: **Tárolja** a nyers adatokat hibakereséshez a fejlesztés során
- **`result-container`**: **Megjeleníti** a szén-dioxid-lábnyom formázott adatait a felhasználóknak
- **`clear-btn`**: **Lehetővé teszi** a felhasználóknak, hogy módosítsák a régiójukat, és újrakonfigurálják a bővítményt

### A buildfolyamat beállítása

Most telepítsük a projekt függőségeit, és teszteljük a buildfolyamatot:

```bash
npm install
```

**Mit végez el ez a telepítési folyamat?:**
- **Letölti** a Webpacket és a(z) fájlban megadott egyéb fejlesztői függőségeket `package.json`
- **Beállítja** a modern JavaScript fordításához szükséges eszközláncot
- **Előkészíti** a fejlesztői környezetet a bővítmények készítésére és tesztelésére
- **Lehetővé teszi** a kód csomagolását és optimalizálását, valamint a több böngészővel való kompatibilitást

> 💡 **A buildfolyamat áttekintése**: A Webpack a forráskódodat innen: `/src/index.js` ide: `/dist/main.js`. Ez a folyamat éles környezetre optimalizálja a kódodat, és biztosítja a böngészőkkel való kompatibilitást.

### Haladásod tesztelése

Ezen a ponton tesztelheted a bővítményedet:

1. **Futtasd** a build parancsot a kódod lefordításához
2. **Töltsd be** a bővítményt a böngésződbe fejlesztői módban
3. **Ellenőrizd** hogy az űrlap megfelelően jelenik-e meg, és professzionális benyomást kelt-e
4. **Ellenőrizd** hogy minden űrlapelem megfelelően van-e igazítva, és működik-e

**Amit elértél:**
- **Létrehoztad** a bővítmény alapvető HTML-struktúráját
- **Elkészítetted** a beállítási és az eredményeket megjelenítő felületet is, megfelelő szemantikus jelöléssel
- **Kialakítottál** egy modern fejlesztési munkafolyamatot az iparági szabványoknak megfelelő eszközökkel
- **Előkészítetted** az interaktív JavaScript-funkciók hozzáadásának alapjait

### 🔄 **Tanulási ellenőrzőpont**
**A bővítményfejlesztés állása**: Mielőtt továbbmennél, ellenőrizd, hogy érted-e a következőket:
- ✅ El tudod magyarázni, hogy a projektstruktúrában melyik fájl mire való?
- ✅ Érted, hogyan alakítja át a buildfolyamat a forráskódodat?
- ✅ Miért választjuk külön felületi részekre a beállításokat és az eredményeket?
- ✅ Hogyan támogatja az űrlap felépítése a használhatóságot és a hozzáférhetőséget?

**A fejlesztési munkafolyamat megértése**: Mostanra képesnek kell lenned a következőkre:
1. **Módosítsd** a bővítmény felületének HTML- és CSS-kódját
2. **Futtasd** a build parancsot a módosításaid lefordításához
3. **Töltsd újra** a bővítményt a böngésződben, hogy teszteld a frissítéseket
4. **Hárítsd el** a problémákat a böngésző fejlesztői eszközeivel

Elvégezted a böngészőbővítmény-fejlesztés első szakaszát. Ahogy a Wright fivéreknek is először az aerodinamikát kellett megérteniük, mielőtt repülni tudtak volna, ezeknek az alapfogalmaknak az ismerete felkészít arra, hogy a következő leckében összetettebb interaktív funkciókat építs.

## GitHub Copilot Agent kihívás 🚀

Az Agent mód használatával oldd meg a következő kihívást:

**Leírás:** Fejleszd tovább a böngészőbővítményt űrlapellenőrzési és felhasználói visszajelzési funkciókkal, hogy javítsd a felhasználói élményt az irányítószám-körzet megadásakor.

**Utasítás:** Készíts egy JavaScript-ellenőrző függvényt, amely ellenőrzi, hogy az irányítószám-körzet mező értéke megfelel-e egy brit irányítószám első részének: egy vagy két betű, majd egy számjegy, végül pedig egy opcionális betű vagy számjegy, például („SW1A”, „RG41” vagy „TF8”). Adj vizuális visszajelzést: érvényes érték esetén változtasd zöldre, érvénytelen érték esetén pirosra a beviteli mező szegélyét. Jeleníts meg egy rövid súgót is a mező alatt, példákkal az irányítószám-körzetekre.

Tudj meg többet erről: [Agent mód](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) .

## 🚀 Kihívás

Nézz körül egy böngészőbővítmény-áruházban, és telepíts egy bővítményt a böngésződbe. Érdekes módokon is megvizsgálhatod a fájljait. Mit fedezel fel?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/24)

## Ismétlés és önálló tanulás

Ebben a leckében röviden megismerkedtél a webböngészők történetével. Használd ki az alkalmat, hogy többet megtudj arról, hogyan képzelték el a World Wide Web feltalálói a web használatát: olvass utána a történetének. Néhány hasznos oldal:

[A webböngészők története](https://www.mozilla.org/firefox/browsers/browser-history/)

[Hogyan kezdődött és hogyan működik a World Wide Web](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web)

[Interjú Tim Berners-Lee-vel](https://www.theguardian.com/technology/2019/mar/12/tim-berners-lee-on-30-years-of-the-web-if-we-dream-a-little-we-can-get-the-web-we-want)

### ⚡ **Mire juthatsz 5 perc alatt?**
- [ ] Nyisd meg a Chrome-ot/az Edge bővítmények oldalát (chrome://extensions) és nézd meg, miket telepítettél
- [ ] Weboldal betöltése közben nézd meg a böngésződ DevTools eszközének Network lapját
- [ ] Próbáld megtekinteni az oldal forráskódját (Ctrl+U) a HTML-struktúra megtekintéséhez
- [ ] Vizsgálj meg egy tetszőleges webelemét, és módosítsd a CSS-ét a DevToolsban

### 🎯 **Mire juthatsz egy óra alatt?**
- [ ] Töltsd ki a lecke utáni kvízt, és ismerd meg a böngészők alapjait
- [ ] Készíts egy alapvető manifest.json fájlt egy böngészőbővítményhez
- [ ] Készíts egy egyszerű „Hello World” bővítményt, amely előugró ablakot jelenít meg
- [ ] Próbáld ki a bővítmény betöltését fejlesztői módban
- [ ] Nézd át a célböngésződhöz tartozó böngészőbővítmény-dokumentációt

### 📅 **Egyhetes utad a bővítményfejlesztésben**
- [ ] Készíts egy hasznos, működő böngészőbővítményt
- [ ] Ismerkedj meg a tartalomszkriptekkel, a háttérszkriptekkel és az előugró ablakok közötti interakciókkal
- [ ] Sajátítsd el a böngésző-API-kat, például a tárolást, a lapokat és az üzenetküldést
- [ ] Tervezz felhasználóbarát felületeket a bővítményedhez
- [ ] Teszteld a bővítményedet különböző webhelyeken és helyzetekben
- [ ] Tedd közzé a bővítményedet a böngésző bővítményáruházában

### 🌟 **Egy hónapos böngészőfejlesztési terved**
- [ ] Készíts több bővítményt, amelyek különböző felhasználói problémákat oldanak meg
- [ ] Ismerkedj meg a haladó böngésző-API-kkal és a biztonságos fejlesztés bevált gyakorlataival
- [ ] Járulj hozzá nyílt forráskódú böngészőbővítmény-projektekhez
- [ ] Sajátítsd el a böngészők közötti kompatibilitás és a fokozatos továbbfejlesztés alapelveit
- [ ] Készíts bővítményfejlesztési eszközöket és sablonokat mások számára
- [ ] Válj olyan böngészőbővítmény-szakértővé, aki segít más fejlesztőknek

## 🎯 Útiterv a böngészőbővítmények mesteri szintű fejlesztéséhez

```mermaid
timeline
    title Browser Extension Development Progression
    
    section Foundation (15 minutes)
        Browser Understanding: Core architecture
                              : Rendering process
                              : Extension integration points
        
    section Setup (20 minutes)
        Development Environment: Project structure
                               : Build tools configuration
                               : Browser developer mode
                               : Extension loading process
        
    section Interface Design (25 minutes)
        User Experience: HTML structure
                       : CSS styling
                       : Form validation
                       : Responsive design
        
    section Core Functionality (35 minutes)
        JavaScript Integration: Event handling
                              : API interactions
                              : Data storage
                              : Error handling
        
    section Browser APIs (45 minutes)
        Platform Integration: Permissions system
                            : Storage APIs
                            : Tab management
                            : Context menus
        
    section Advanced Features (1 week)
        Professional Extensions: Background scripts
                               : Content scripts
                               : Cross-browser compatibility
                               : Performance optimization
        
    section Publishing (2 weeks)
        Distribution: Store submission
                   : Review process
                   : User feedback
                   : Update management
        
    section Expert Level (1 month)
        Extension Ecosystem: Advanced APIs
                           : Security best practices
                           : Enterprise features
                           : Framework integration
```

### 🛠️ A bővítményfejlesztési eszköztárad összefoglalása

A lecke elvégzése után már rendelkezel a következőkkel:
- **A böngésző felépítésének ismerete**: A megjelenítőmotorok, a biztonsági modellek és a bővítmények integrációjának ismerete
- **Fejlesztői környezet**: Modern eszközkészlet Webpackkel, NPM-mel és hibakeresési lehetőségekkel
- **Felhasználói felület/és felhasználói élmény alapjai**: Szemantikus HTML-struktúra fokozatosan megjelenő tartalommal
- **Biztonságtudatosság**: A böngészőengedélyek és a biztonságos fejlesztési gyakorlatok ismerete
- **Böngészők közötti kompatibilitás**: A kompatibilitási szempontok és a tesztelési módszerek ismerete
- **API-integráció**: Alapok külső adatforrások használatához
- **Professzionális munkafolyamat**: Iparági szabványoknak megfelelő fejlesztési és tesztelési eljárások

**Valós alkalmazási területek**: Ezek a készségek közvetlenül alkalmazhatók a következő területeken:
- **Webfejlesztés**: Egyoldalas alkalmazások és progresszív webalkalmazások
- **Asztali alkalmazások**: Electron és webalapú asztali szoftverek
- **Mobilfejlesztés**: Hibrid alkalmazások és webalapú mobilmegoldások
- **Vállalati eszközök**: Belső hatékonyságnövelő alkalmazások és munkafolyamatok automatizálása
- **Nyílt forráskód**: Közreműködés böngészőbővítmény-projektekben és webes szabványok kidolgozásában

**Következő szint**: Készen állsz interaktív funkciók hozzáadására, a böngésző-API-k használatára és olyan bővítmények készítésére, amelyek valódi felhasználói problémákat oldanak meg!

## Feladat 

[Alakítsd át a bővítményed stílusát](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->