# Banki alkalmazás készítése, 3. rész: Adatok lekérésének és használatának módszerei

Gondolj a Star Trek Enterprise-ának számítógépére – amikor Picard kapitány a hajó állapotáról kérdez, az információ azonnal megjelenik, anélkül, hogy a teljes felület leállna és újraépülne. Pontosan ilyen zökkenőmentes információáramlást hozunk létre itt dinamikus adatlekéréssel.

Jelenleg a banki alkalmazásod olyan, mint egy nyomtatott újság – informatív, de statikus. Valami olyanná alakítjuk, ami inkább a NASA irányítóközpontjára hasonlít, ahol az adatok folyamatosan áramlanak és valós időben frissülnek, anélkül, hogy megszakítanák a felhasználó munkafolyamatát.

Megtanulod, hogyan kommunikálj aszinkron módon a szerverekkel, hogyan kezeld a különböző időpontokban érkező adatokat, és hogyan alakítsd át a nyers információkat a felhasználóid számára értékes tartalommá. Ez a különbség egy bemutató és az éles használatra kész szoftver között.

## ⚡ Mit végezhetsz el a következő 5 percben

**Gyors kezdési útvonal elfoglalt fejlesztőknek**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **1–2. perc**: Indítsd el az API-kiszolgálót (`cd api && npm start`), és teszteld a kapcsolatot
- **3. perc**: Hozz létre egy alapvető `getAccount()` függvényt a fetch használatával
- **4. perc**: Kapcsold össze a bejelentkezési űrlapot a `action="javascript:login()"` segítségével
- **5. perc**: Teszteld a bejelentkezést, és figyeld, ahogy a fiókadatok megjelennek a konzolon

**Gyors tesztparancsok**:
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

**Miért fontos ez**: 5 perc alatt megtapasztalhatod az aszinkron adatlekérés varázsát, amely minden modern webalkalmazás működésének alapja. Ez az az alap, amitől az alkalmazások reszponzívnak és élettelinek érződnek.

## 🗺️ Tanulási utad az adatvezérelt webalkalmazások világában

```mermaid
journey
    title From Static Pages to Dynamic Applications
    section Understanding the Evolution
      Traditional page reloads: 3: You
      Discover AJAX/SPA benefits: 5: You
      Master Fetch API patterns: 7: You
    section Building Authentication
      Create login functions: 4: You
      Handle async operations: 6: You
      Manage user sessions: 8: You
    section Dynamic UI Updates
      Learn DOM manipulation: 5: You
      Build transaction displays: 7: You
      Create responsive dashboards: 9: You
    section Professional Patterns
      Template-based rendering: 6: You
      Error handling strategies: 7: You
      Performance optimization: 8: You
```

**Az utad célja**: A lecke végére megérted, hogyan kérnek le, dolgoznak fel és jelenítenek meg dinamikusan adatokat a modern webalkalmazások, létrehozva azokat a zökkenőmentes felhasználói élményeket, amelyeket a professzionális alkalmazásoktól elvárunk.

## Előzetes kvíz

[Előzetes kvíz](https://ff-quizzes.netlify.app/web/quiz/45)

### Előfeltételek

Mielőtt belevágnál az adatlekérésbe, győződj meg arról, hogy a következő összetevők rendelkezésedre állnak:

- **Előző lecke**: Végezze el a [Bejelentkezési és regisztrációs űrlap](../2-forms/README.md) leckét – erre az alapra építünk
- **Helyi kiszolgáló**: Telepítsd a [Node.js](https://nodejs.org)-t, és [indítsd el a kiszolgáló API-ját](../api/README.md), hogy fiókadatokat szolgáltasson
- **API-kapcsolat**: Teszteld a kiszolgálóval való kapcsolatot ezzel a paranccsal:

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

Ezzel a gyors teszttel meggyőződhetsz arról, hogy minden összetevő megfelelően kommunikál:
- Ellenőrzi, hogy a Node.js megfelelően fut-e a rendszereden
- Megerősíti, hogy az API-kiszolgáló aktív és válaszol
- Ellenőrzi, hogy az alkalmazásod eléri-e a kiszolgálót (mint amikor egy küldetés előtt ellenőrizzük a rádiókapcsolatot)

## 🧠 Az adatkezelési ökoszisztéma áttekintése

```mermaid
mindmap
  root((Data Management))
    Authentication Flow
      Login Process
        Form Validation
        Credential Verification
        Session Management
      User State
        Global Account Object
        Navigation Guards
        Error Handling
    API Communication
      Fetch Patterns
        GET Requests
        POST Requests
        Error Responses
      Data Formats
        JSON Processing
        URL Encoding
        Response Parsing
    Dynamic UI Updates
      DOM Manipulation
        Safe Text Updates
        Element Creation
        Template Cloning
      User Experience
        Real-time Updates
        Error Messages
        Loading States
    Security Considerations
      XSS Prevention
        textContent Usage
        Input Sanitization
        Safe HTML Creation
      CORS Handling
        Cross-Origin Requests
        Header Configuration
        Development Setup
```

**Alapelv**: A modern webalkalmazások adatkoordinációs rendszerek – összehangolják a felhasználói felületek, a kiszolgáló-API-k és a böngésző biztonsági modelljei közötti működést, hogy zökkenőmentes, reszponzív élményt nyújtsanak.

---

## Az adatlekérés megértése a modern webalkalmazásokban

A webalkalmazások adatkezelési módszerei drámai változáson mentek keresztül az elmúlt két évtizedben. Ennek a fejlődésnek a megértése segít értékelni, miért olyan hatékonyak a modern technikák, például az AJAX és a Fetch API, és miért váltak nélkülözhetetlen eszközökké a webfejlesztők számára.

Nézzük meg, hogyan működtek a hagyományos webhelyek a ma épített dinamikus, reszponzív alkalmazásokhoz képest.

### Hagyományos többoldalas alkalmazások (MPA)

A web korai időszakában minden kattintás olyan volt, mint csatornát váltani egy régi televízión – a képernyő elsötétült, majd lassan ráhangolódott az új tartalomra. Ez volt a korai webalkalmazások valósága: minden interakció azt jelentette, hogy az egész oldalt teljesen elölről kellett felépíteni.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    
    User->>Browser: Clicks link or submits form
    Browser->>Server: Requests new HTML page
    Note over Browser: Page goes blank
    Server->>Browser: Returns complete HTML page
    Browser->>User: Displays new page (flash/reload)
```

![Frissítési munkafolyamat egy többoldalas alkalmazásban](../../../../translated_images/hu/mpa.7f7375a1a2d4aa77.webp)

**Miért tűnt nehézkesnek ez a megközelítés:**
- Minden kattintás azt jelentette, hogy az egész oldalt elölről kellett felépíteni
- A bosszantó oldalvillanások megszakították a felhasználók gondolatmenetét
- Az internetkapcsolatod túlórázott, miközben újra és újra letöltötte ugyanazt a fejlécet és láblécet
- Az alkalmazások inkább egy irattárban való kattintgatásnak tűntek, mint szoftverhasználatnak

### Modern egyoldalas alkalmazások (SPA)

Az AJAX (Asynchronous JavaScript and XML) teljesen megváltoztatta ezt a paradigmát. A Nemzetközi Űrállomás moduláris felépítéséhez hasonlóan, ahol az űrhajósok az egész szerkezet újraépítése nélkül cserélhetnek ki egyes alkatrészeket, az AJAX lehetővé teszi, hogy egy weboldal bizonyos részeit frissítsük anélkül, hogy mindent újratöltenénk. Bár a név az XML-t említi, ma többnyire JSON-t használunk, de az alapelv ugyanaz marad: csak azt frissítsük, amin változtatni kell.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JavaScript
    participant Server
    
    User->>Browser: Interacts with page
    Browser->>JavaScript: Triggers event handler
    JavaScript->>Server: Fetches only needed data
    Server->>JavaScript: Returns JSON data
    JavaScript->>Browser: Updates specific page elements
    Browser->>User: Shows updated content (no reload)
```

![Frissítési munkafolyamat egy egyoldalas alkalmazásban](../../../../translated_images/hu/spa.268ec73b41f992c2.webp)

**Miért sokkal jobb élmény az SPA-k használata:**
- Csak azok a részek frissülnek, amelyek valóban megváltoztak (okos megoldás, ugye?)
- Nincsenek többé zavaró megszakítások – a felhasználók zavartalanul folytathatják a munkájukat
- Kevesebb adat utazik a hálózaton, így gyorsabb a betöltés
- Minden gördülékenynek és reszponzívnak érződik, akár a telefonodon lévő alkalmazások

### A fejlődés a modern Fetch API-ig

A modern böngészők biztosítják a [`Fetch` API-t](https://developer.mozilla.org/docs/Web/API/Fetch_API), amely felváltja a régebbi [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest) megoldást. A távíró kezeléséhez és az e-mailezéshez hasonló különbség, hogy a Fetch API promise-okat használ az átláthatóbb aszinkron kódhoz, és természetes módon kezeli a JSON-t.

| Szolgáltatás | XMLHttpRequest | Fetch API |
|---------|----------------|----------|
| **Szintaxis** | Összetett, visszahívásokon alapuló | Letisztult, promise-alapú |
| **JSON kezelése** | Kézi elemzés szükséges | Beépített `.json()` metódus |
| **Hibakezelés** | Korlátozott hibainformáció | Részletes hibainformációk |
| **Modern támogatás** | Örökölt kompatibilitás | ES6+ promise-ok és async/await |

> 💡 **Böngésző-kompatibilitás**: Jó hír – a Fetch API minden modern böngészőben működik! Ha kíváncsi vagy a konkrét verziókra, a [caniuse.com](https://caniuse.com/fetch) oldalon megtalálod a teljes kompatibilitási áttekintést.
> 
**A lényeg:**
- Remekül működik Chrome-ban, Firefoxban, Safariban és Edge-ben (gyakorlatilag mindenhol, ahol a felhasználóid vannak)
- Csak az Internet Explorernek van szüksége extra segítségre (és őszintén szólva, ideje elengedni az IE-t)
- Tökéletes alapot biztosít az elegáns async/await mintákhoz, amelyeket később használunk

### Felhasználói bejelentkezés és adatlekérés megvalósítása

Most valósítsuk meg azt a bejelentkezési rendszert, amely statikus felületből működő alkalmazássá alakítja a banki alkalmazásodat. A biztonságos katonai létesítményekben használt hitelesítési protokollokhoz hasonlóan ellenőrizzük a felhasználói hitelesítő adatokat, majd hozzáférést biztosítunk a felhasználó saját adataihoz.

Lépésenként építjük fel: először az alapvető hitelesítést hozzuk létre, majd hozzáadjuk az adatlekérési képességeket.

#### 1. lépés: A bejelentkezési függvény alapjainak létrehozása

Nyisd meg a `app.js` fájlt, és adj hozzá egy új `login` függvényt. Ez kezeli majd a felhasználó hitelesítési folyamatát:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**Nézzük meg részletesebben:**
- Az `async` kulcsszó azt jelzi a JavaScriptnek, hogy „hé, ennek a függvénynek várnia kellhet valamire”
- Lekérjük az űrlapot az oldalról (semmi bonyolult, egyszerűen megkeressük az azonosítója alapján)
- Ezután kiolvassuk a felhasználónévként beírt értéket
- Íme egy ügyes trükk: az űrlap bármelyik bemeneti mezőjét elérheted a `name` attribútuma alapján – nincs szükség további getElementById-hívásokra!

> 💡 **Űrlapelérési minta**: Minden űrlapvezérlő elérhető a neve alapján (amelyet a HTML-ben a `name` attribútummal állítunk be), az űrlapelem tulajdonságaként. Így letisztult és jól olvasható módon férhetsz hozzá az űrlap adataihoz.

#### 2. lépés: A fiókadatokat lekérő függvény létrehozása

Ezután létrehozunk egy külön függvényt a fiókadatok kiszolgálóról való lekéréséhez. Ez ugyanazt a mintát követi, mint a regisztrációs függvényed, de az adatok lekérésére összpontosít:

```javascript
async function getAccount(user) {
  try {
    const response = await fetch('//localhost:5000/api/accounts/' + encodeURIComponent(user));
    return await response.json();
  } catch (error) {
    return { error: error.message || 'Unknown error' };
  }
}
```

**Ezzel mit ér el ez a kód:**
- **A modern** `fetch` API-t használja az adatok aszinkron lekérésére
- **Összeállít** egy GET-kérést tartalmazó URL-t a felhasználónév paraméterrel
- **Alkalmazza** az `encodeURIComponent()` függvényt az URL-ekben előforduló speciális karakterek biztonságos kezelésére
- **JSON formátumúvá alakítja** a választ, így könnyen kezelhetők az adatok
- **Kezeli** a hibákat: összeomlás helyett hibaobjektumot ad vissza

> ⚠️ **Biztonsági megjegyzés**: Az `encodeURIComponent()` függvény kezeli az URL-ekben előforduló speciális karaktereket. A haditengerészeti kommunikációban használt kódolási rendszerekhez hasonlóan biztosítja, hogy az üzenet pontosan a kívánt módon érkezzen meg, és megakadályozza az olyan karakterek félreértelmezését, mint a „#” vagy az „&”.
> 
**Miért fontos ez:**
- Megakadályozza, hogy a speciális karakterek tönkretegyék az URL-eket
- Véd az URL-manipulációs támadások ellen
- Biztosítja, hogy a kiszolgáló a szándék szerinti adatokat kapja meg
- Követi a biztonságos kódolás bevált gyakorlatait

#### A HTTP GET-kérések megértése

Íme valami, ami talán meglep: ha a `fetch` függvényt további beállítások nélkül használod, automatikusan [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET) kérést hoz létre. Ez tökéletes arra, amit most csinálunk – megkérdezzük a kiszolgálótól: „Hé, megnézhetem ennek a felhasználónak a fiókadatait?”

Gondolj a GET-kérésekre úgy, mint amikor udvariasan kölcsönkérsz egy könyvet a könyvtárból – egy már létező dolgot szeretnél megtekinteni. A POST-kérések (amelyeket a regisztrációnál használtunk) inkább olyanok, mint amikor új könyvet ajánlasz fel a gyűjteménybe.

| Szempont | GET-kérés | POST-kérés |
|--------|-------------|-------------|
| **Cél** | Meglévő adatok lekérése | Új adatok küldése a kiszolgálónak |
| **Paraméterek** | Az URL útvonalában/lekérdezési karakterláncában | A kérés törzsében |
| **Gyorsítótárazás** | A böngészők gyorsítótárazhatják | Általában nincs gyorsítótárazva |
| **Biztonság** | Látható az URL-ben/naplókban | Rejtve van a kérés törzsében |

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    
    Note over B,S: GET Request (Data Retrieval)
    B->>S: GET /api/accounts/test
    S-->>B: 200 OK + Account Data
    
    Note over B,S: POST Request (Data Submission)
    B->>S: POST /api/accounts + New Account Data
    S-->>B: 201 Created + Confirmation
    
    Note over B,S: Error Handling
    B->>S: GET /api/accounts/nonexistent
    S-->>B: 404 Not Found + Error Message
```

#### 3. lépés: Az egész összeállítása

Most jön az igazán kielégítő rész – kapcsoljuk össze a fiókadatokat lekérő függvényt a bejelentkezési folyamattal. Itt kerül minden a helyére:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
  const data = await getAccount(user);

  if (data.error) {
    return console.log('loginError', data.error);
  }

  account = data;
  navigate('/dashboard');
}
```

A függvény egyértelmű sorrendet követ:
- Kiolvassa a felhasználónevet az űrlap bemeneti mezőjéből
- Lekéri a felhasználó fiókadatait a kiszolgálóról
- Kezeli a folyamat során felmerülő hibákat
- Siker esetén eltárolja a fiókadatokat, és a vezérlőpultra navigál

> 🎯 **Async/await minta**: Mivel a `getAccount` aszinkron függvény, az `await` kulcsszóval felfüggesztjük a végrehajtást, amíg a kiszolgáló nem válaszol. Így a kód nem folytatódik meghatározatlan adatokkal.

#### 4. lépés: Otthon készítése az adataidnak

Az alkalmazásodnak szüksége van egy helyre, ahol megjegyezheti a fiókadatokat azok betöltése után. Gondolj erre úgy, mint az alkalmazásod rövid távú memóriájára – egy helyre, ahol kéznél tarthatja az aktuális felhasználó adatait. Add hozzá ezt a sort a `app.js` fájl elejéhez:

```javascript
// This holds the current user's account data
let account = null;
```

**Miért van erre szükség:**
- Az alkalmazás bármely pontjáról elérhetővé teszi a fiókadatokat
- A `null` érték azt jelenti, hogy „még senki sem jelentkezett be”
- Sikeres bejelentkezés vagy regisztráció esetén frissül
- Egyetlen hiteles adatforrásként működik – nincs bizonytalanság arról, hogy ki van bejelentkezve

#### 5. lépés: Az űrlap összekapcsolása

Most kapcsoljuk össze az új bejelentkezési függvényt a HTML-űrlappal. Frissítsd az űrlap címkéjét a következőképpen:

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**Mit tesz ez a kis változtatás:**
- Megakadályozza, hogy az űrlap az alapértelmezett „teljes oldal újratöltése” viselkedést alkalmazza
- Ehelyett meghívja az egyéni JavaScript-függvényt
- Gördülékenyen, az egyoldalas alkalmazásokra jellemző módon tartja működésben az egészet
- Teljes irányítást ad afölött, mi történik, amikor a felhasználók a „Bejelentkezés” gombra kattintanak

#### 6. lépés: A regisztrációs függvény továbbfejlesztése

Az egységesség érdekében frissítsd a `register` függvényt úgy, hogy az is eltárolja a fiókadatokat, és a vezérlőpultra navigáljon:

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**Ez a továbbfejlesztés a következőket biztosítja:**
- **Zökkenőmentes** átmenet a regisztrációtól a vezérlőpulthoz
- **Egységes** felhasználói élmény a bejelentkezési és regisztrációs folyamatok között
- **Azonnali** hozzáférés a fiókadatokhoz a sikeres regisztráció után

#### A megvalósítás tesztelése

```mermaid
flowchart TD
    A[User enters credentials] --> B[Login function called]
    B --> C[Fetch account data from server]
    C --> D{Data received successfully?}
    D -->|Yes| E[Store account data globally]
    D -->|No| F[Display error message]
    E --> G[Navigate to dashboard]
    F --> H[User stays on login page]
```

**Ideje kipróbálni:**
1. Hozz létre egy új fiókot, hogy meggyőződj róla, minden működik
2. Próbálj bejelentkezni ugyanazokkal a hitelesítő adatokkal
3. Ha valami nem stimmel, nézd meg a böngésződ konzolját (F12)
4. Sikeres bejelentkezés után ellenőrizd, hogy a vezérlőpultra jutsz-e

Ha valami nem működik, ne ess pánikba! A legtöbb problémát olyan egyszerű hibák okozzák, mint az elgépelés vagy az API-kiszolgáló elindításának elfelejtése.

#### Röviden a kereszt-eredetű varázslatról

Talán azon tűnődsz: „Hogyan kommunikál a webalkalmazásom ezzel az API-kiszolgálóval, ha különböző portokon futnak?” Remek kérdés! Ez egy olyan témát érint, amellyel előbb-utóbb minden webfejlesztő találkozik.

> 🔒 **Kereszt-eredetű biztonság**: A böngészők „azonos eredetű házirendet” alkalmaznak, hogy megakadályozzák a különböző tartományok közötti illetéktelen kommunikációt. A Pentagon ellenőrzőpont-rendszeréhez hasonlóan ellenőrzik, hogy a kommunikáció engedélyezett-e, mielőtt lehetővé tennék az adatátvitelt.
> 
**A mi beállításunkban:**
- A webalkalmazásod a `localhost:3000` címen fut (fejlesztőkiszolgáló)
- Az API-kiszolgálód a `localhost:5000` címen fut (háttérkiszolgáló)
- Az API-kiszolgáló olyan [CORS-fejléceket](https://developer.mozilla.org/docs/Web/HTTP/CORS) tartalmaz, amelyek kifejezetten engedélyezik a webalkalmazásod felől érkező kommunikációt

Ez a konfiguráció a való világban zajló fejlesztést tükrözi, ahol az előtér- és háttéralkalmazások jellemzően külön kiszolgálókon futnak.

> 📚 **Tudj meg többet**: Mélyedj el az API-k és az adatlekérés témájában ezzel az átfogó [Microsoft Learn API-modullal](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon).

## Tedd láthatóvá az adataidat HTML-ben

Most a DOM manipulálásával láthatóvá tesszük a lekért adatokat a felhasználók számára. A sötétkamrában történő fényképkidolgozáshoz hasonlóan a láthatatlan adatokat olyan tartalommá alakítjuk, amelyet a felhasználók láthatnak és használhatnak.

A DOM-manipuláció az a technika, amellyel a statikus weboldalakat dinamikus alkalmazásokká alakítjuk, amelyek a felhasználói interakciók és a szerver válaszai alapján frissítik a tartalmukat.

### A megfelelő eszköz kiválasztása a feladathoz

Ha JavaScripttel szeretnéd frissíteni a HTML-t, több lehetőség közül választhatsz. Gondolj ezekre úgy, mint egy szerszámosláda különféle eszközeire: mindegyik más-más feladathoz ideális:

| Módszer | Mire a legalkalmasabb | Mikor használd | Biztonsági szint |
|--------|---------------------|----------------|--------------|
| `textContent` | Felhasználói adatok biztonságos megjelenítése | Bármikor, amikor szöveget jelenítesz meg | ✅ Teljesen biztonságos |
| `createElement()` + `append()` | Összetett elrendezések létrehozása | Új szakaszok létrehozása/listák | ✅ Rendkívül biztonságos |
| `innerHTML` | HTML-tartalom beállítása | ⚠️ Ezt lehetőleg kerüld | ❌ Kockázatos |

#### Szöveg biztonságos megjelenítése: textContent

A [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) tulajdonság a legjobb barátod, amikor felhasználói adatokat jelenítesz meg. Olyan, mint egy biztonsági őr a weboldaladon: semmi káros nem juthat át rajta:

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**A textContent előnyei:**
- Mindent egyszerű szövegként kezel (megakadályozza a szkriptek futtatását)
- Automatikusan törli a meglévő tartalmat
- Hatékonyan használható egyszerű szöveges frissítésekhez
- Beépített védelmet nyújt a rosszindulatú tartalmakkal szemben

#### Dinamikus HTML-elemek létrehozása

Összetettebb tartalom esetén kombináld a [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) metódussal: [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) metódussal:

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**A megközelítés lényege:**
- **Létrehoz** új DOM-elemeket programozottan
- **Biztosítja** az elemek attribútumai és tartalma feletti teljes irányítást
- **Lehetővé teszi** összetett, egymásba ágyazott elemszerkezetek létrehozását
- **Megőrzi** a biztonságot azáltal, hogy elkülöníti a szerkezetet a tartalomtól

> ⚠️ **Biztonsági megfontolás**: Bár a [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) sok oktatóanyagban szerepel, beágyazott szkripteket futtathat. Ahogyan a CERN biztonsági protokolljai megakadályozzák a jogosulatlan kódvégrehajtást, úgy a `textContent` és a `createElement` biztonságosabb alternatívát kínál.
> 
**Az innerHTML kockázatai:**
- Futtat bármilyen `<script>` címkét a felhasználói adatokban
- Kódbefecskendezéses támadásokra sebezhető
- Lehetséges biztonsági réseket hoz létre
- Az általunk használt biztonságosabb alternatívák ugyanazt a funkcionalitást biztosítják

### Felhasználóbarát hibaüzenetek

Jelenleg a bejelentkezési hibák csak a böngésző konzoljában jelennek meg, így a felhasználók nem látják őket. Ez olyan, mint a különbség a pilóta belső diagnosztikája és az utasokat tájékoztató rendszer között: a fontos információkat a megfelelő csatornán kell közölnünk.

A látható hibaüzenetek azonnali visszajelzést adnak a felhasználóknak arról, hogy mi történt, és hogyan léphetnek tovább.

#### 1. lépés: Helyet biztosítunk a hibaüzeneteknek

Először adjunk helyet a hibaüzeneteknek a HTML-ben. Tedd ezt közvetlenül a bejelentkezési gomb elé, hogy a felhasználók természetesen észrevegyék:

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**Mi történik itt?:**
- Létrehozunk egy üres tárolót, amely szükség esetén válik láthatóvá
- Oda helyezzük, ahová a felhasználók természetesen odanéznek a „Bejelentkezés” gombra kattintás után
- Ez a `role="alert"` képernyőolvasók számára is hasznos: jelzi a kisegítő technológiáknak, hogy „hé, ez fontos!"
- Az egyedi `id` könnyen megcélozhatóvá teszi a JavaScript számára

#### 2. lépés: Készítsünk egy hasznos segédfüggvényt

Készítsünk egy kis segédfüggvényt, amellyel bármely elem szövegét frissíthetjük. Ez az a fajta „egyszer írd meg, használd bárhol” függvény, amellyel időt takaríthatsz meg:

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**A függvény előnyei:**
- Egyszerű felület, amelyhez csak egy elemazonosító és a szöveges tartalom szükséges
- Biztonságosan megkeresi és frissíti a DOM-elemeket
- Újrafelhasználható minta, amely csökkenti a kódismétlést
- Az alkalmazás egészében egységes frissítési viselkedést biztosít

#### 3. lépés: Jelenítsük meg a hibákat a felhasználók számára

Most cseréljük le a rejtett konzolüzenetet valamire, amit a felhasználók is láthatnak. Frissítsd a bejelentkezési függvényt:

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**Ez a kis változtatás nagy különbséget jelent:**
- A hibaüzenetek közvetlenül ott jelennek meg, ahová a felhasználók néznek
- Nincs több rejtélyes, csendes hiba
- A felhasználók azonnali, hasznos visszajelzést kapnak
- Az alkalmazásod professzionálisabbnak és figyelmesebbnek hat

Mostantól, ha érvénytelen fiókkal próbálkozol, hasznos hibaüzenet jelenik meg közvetlenül az oldalon!

![Képernyőkép a bejelentkezés közben megjelenő hibaüzenetről](../../../../translated_images/hu/login-error.416fe019b36a6327.webp)

#### 4. lépés: Gondoljunk a hozzáférhetőségre

Van még valami klassz a korábban hozzáadott `role="alert"` résszel kapcsolatban: ez nem pusztán díszítés! Ez a kis attribútum egy úgynevezett [élő régiót](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions) hoz létre, amely azonnal bejelenti a változásokat a képernyőolvasóknak:

```html
<div id="loginError" role="alert"></div>
```

**Miért fontos ez?:**
- A képernyőolvasót használók azonnal hallják a hibaüzenetet, amint megjelenik
- Mindenki ugyanazt a fontos információt kapja, függetlenül attól, hogyan navigál
- Egyszerű módja annak, hogy az alkalmazásod több ember számára legyen használható
- Megmutatja, hogy fontosnak tartod a befogadó élmények létrehozását

Az ilyen apró figyelmességek különböztetik meg a jó fejlesztőket a kiválóaktól!

### 🎯 Tanulási ellenőrzőpont: Hitelesítési minták

**Állj meg, és gondold át**: Most valósítottál meg egy teljes hitelesítési folyamatot. Ez a webfejlesztés egyik alapvető mintája.

**Gyors önellenőrzés**:
- El tudod magyarázni, miért használjuk az async/és az await kulcsszavakat API-hívásokhoz?
- Mi történne, ha elfelejtenénk a `encodeURIComponent()` függvényt?
- Hogyan javítja a hibakezelés a felhasználói élményt?

**Kapcsolat a való világgal**: Az itt megismert mintákat (aszinkron adatlekérést, hibakezelést és felhasználói visszajelzést) minden jelentős webalkalmazás használja a közösségi platformoktól az e-kereskedelmi oldalakig. Most már éles környezetben hasznosítható készségeket sajátítasz el!

**Kihívást jelentő kérdés**: Hogyan módosítanád ezt a hitelesítési rendszert több felhasználói szerepkör kezeléséhez (ügyfél, rendszergazda, pénztáros)? Gondold át, milyen adatstruktúra- és felhasználói felületbeli változtatásokra lenne szükség.

#### 5. lépés: Alkalmazzuk ugyanezt a mintát a regisztrációra

Az egységesség érdekében valósítsd meg ugyanezt a hibakezelést a regisztrációs űrlapon is:

1. **Adj** egy hibaüzenet-megjelenítő elemet a regisztráció HTML-kódjához:
```html
<div id="registerError" role="alert"></div>
```

2. **Frissítsd** a regisztrációs függvényt, hogy ugyanezt a hibaüzenet-megjelenítési mintát használja:
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**Az egységes hibakezelés előnyei:**
- **Biztosítja** az egységes felhasználói élményt az összes űrlapon
- **Csökkenti** a megszokott minták használatával a kognitív terhelést
- **Egyszerűsíti** az újrafelhasználható kód karbantartását
- **Biztosítja** a hozzáférhetőségi szabványok betartását az alkalmazás egészében

## Dinamikus irányítópult létrehozása

Most statikus irányítópultodat dinamikus felületté alakítjuk, amely valós fiókadatokat jelenít meg. Olyan ez, mint a különbség egy nyomtatott menetrend és a repülőterek élő indulási táblái között: statikus információkról valós idejű, dinamikusan frissülő megjelenítésre váltunk.

A megtanult DOM-manipulációs technikákkal olyan irányítópultot hozunk létre, amely automatikusan frissül a fiók aktuális adataival.

### Ismerkedés az adatokkal

Mielőtt nekilátunk az építésnek, nézzük meg, milyen adatokat küld vissza a szerver. Sikeres bejelentkezéskor a következő rengeteg információ áll majd rendelkezésedre:

```json
{
  "user": "test",
  "currency": "$",
  "description": "Test account",
  "balance": 75,
  "transactions": [
    { "id": "1", "date": "2020-10-01", "object": "Pocket money", "amount": 50 },
    { "id": "2", "date": "2020-10-03", "object": "Book", "amount": -10 },
    { "id": "3", "date": "2020-10-04", "object": "Sandwich", "amount": -5 }
  ]
}
```

**Ez az adatstruktúra a következőket teszi lehetővé::**
- **`user`**: Tökéletes az élmény személyre szabásához („Üdv újra, Sarah!”!")
- **`currency`**: Gondoskodik a pénzösszegek helyes megjelenítéséről
- **`description`**: A fiók könnyen felismerhető neve
- **`balance`**: A jelenlegi egyenleg, amely mindig fontos
- **`transactions`**: A teljes tranzakciós előzmény minden részlettel együtt

Minden adott egy professzionális megjelenésű banki irányítópult létrehozásához!

```mermaid
flowchart TD
    A[User Login] --> B[Fetch Account Data]
    B --> C{Data Valid?}
    C -->|Yes| D[Store in Global Variable]
    C -->|No| E[Show Error Message]
    D --> F[Navigate to Dashboard]
    F --> G[Update UI Elements]
    G --> H[Display Balance]
    G --> I[Show Description]
    G --> J[Render Transactions]
    J --> K[Create Table Rows]
    K --> L[Format Currency]
    L --> M[User Sees Live Data]
```

> 💡 **Profi tipp**: Szeretnéd azonnal működés közben látni az irányítópultot? Bejelentkezéskor használd a `test` felhasználónevet: ehhez előre betöltött mintadatok tartoznak, így már azelőtt láthatod, hogyan működik minden, hogy tranzakciókat hoznál létre.
> 
**Miért hasznos a tesztfiók?:**
- Előre betöltött, valósághű mintadatokkal rendelkezik
- Tökéletes annak megtekintésére, hogyan jelennek meg a tranzakciók
- Nagyszerű az irányítópult funkcióinak tesztelésére
- Megkímél a tesztadatok kézi létrehozásától

### Az irányítópult megjelenítési elemeinek létrehozása

Építsük fel lépésről lépésre az irányítópult felületét: először a fiók összesítő adataival, majd az olyan összetettebb elemekkel, mint a tranzakciólista.

#### 1. lépés: Frissítsd a HTML-struktúrát

Először cseréld le a statikus „Egyenleg” részt dinamikus helyőrző elemekre, amelyeket a JavaScript tölthet fel:

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

Ezután adj hozzá egy részt a fiók leírásának. Mivel ez az irányítópult tartalmának címeként szolgál, használj szemantikus HTML-t:

```html
<h2 id="description"></h2>
```

**A HTML-struktúra megértése:**
- **Külön** használ `<span>` elemeket az egyenleghez és a pénznemhez, így külön-külön kezelhetők
- **Egyedi** azonosítókat ad minden elemnek, hogy a JavaScript megcélozhassa őket
- **Követi** a szemantikus HTML előírásait, és a fiók leírásához a `<h2>` elemet használja
- **Létrehoz** egy logikus hierarchiát a képernyőolvasók és a keresőoptimalizálás számára

> ✅ **Hozzáférhetőségi tipp**: A fiók leírása az irányítópult tartalmának címeként szolgál, ezért szemantikusan címsorként jelöljük meg. Tudj meg többet arról, hogyan befolyásolja a [címsorok szerkezete](https://webaim.org/techniques/semanticstructure/) a hozzáférhetőséget. Találsz más elemeket is az oldaladon, amelyeknél hasznos lehet címsorcímkét használni?

#### 2. lépés: Hozzuk létre az irányítópult frissítőfüggvényét

Most hozz létre egy függvényt, amely valós fiókadatokkal tölti fel az irányítópultot:

```javascript
function updateDashboard() {
  if (!account) {
    return navigate('/login');
  }

  updateElement('description', account.description);
  updateElement('balance', account.balance.toFixed(2));
  updateElement('currency', account.currency);
}
```

**Íme, mit csinál a függvény lépésről lépésre:**
- **Ellenőrzi** hogy léteznek-e fiókadatok, mielőtt folytatná
- **Visszairányítja** a be nem jelentkezett felhasználókat a bejelentkezési oldalra
- **Frissíti** a fiók leírását az újrafelhasználható `updateElement` függvény segítségével
- **Formázza** az egyenleget úgy, hogy mindig két tizedesjegyet mutasson
- **Megjeleníti** a megfelelő pénznemszimbólumot

> 💰 **Pénzösszegek formázása**: Ez a [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) metódus valóságos életmentő! Biztosítja, hogy az egyenleg mindig valódi pénzösszegnek tűnjön – „75.00” legyen, ne csupán „75”. A felhasználók értékelni fogják az ismerős pénznemformátumot.

#### 3. lépés: Gondoskodjunk az irányítópult frissítéséről

Ahhoz, hogy az irányítópult minden látogatáskor az aktuális adatokkal frissüljön, össze kell kapcsolnunk a navigációs rendszerrel. Ha elvégezted az [1. leckéhez tartozó feladatot](../1-template-route/assignment.md), ez ismerősnek tűnhet. Ha nem, ne aggódj – íme, amit tenned kell:

Add hozzá ezt a `updateRoute()` függvény végéhez:

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

Ezután frissítsd az útvonalakat, hogy azok tartalmazzák az irányítópult inicializálását:

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**Mit csinál ez az ügyes megoldás?:**
- Ellenőrzi, hogy tartozik-e speciális inicializáló kód egy útvonalhoz
- Automatikusan lefuttatja ezt a kódot az útvonal betöltésekor
- Biztosítja, hogy az irányítópult mindig friss, aktuális adatokat jelenítsen meg
- Tisztán és rendezetten tartja az útválasztási logikát

#### Az irányítópult tesztelése

A módosítások megvalósítása után teszteld az irányítópultot:

1. **Jelentkezz be** egy tesztfiókkal
2. **Ellenőrizd** hogy átirányít-e az irányítópultra
3. **Nézd meg** hogy helyesen jelenik-e meg a fiók leírása, az egyenleg és a pénznem
4. **Próbálj kijelentkezni, majd újra bejelentkezni** hogy megbizonyosodj róla, az adatok megfelelően frissülnek

Az irányítópultnak mostantól dinamikus fiókadatokat kell megjelenítenie, amelyek a bejelentkezett felhasználó adatai alapján frissülnek!

## Intelligens tranzakciólisták létrehozása sablonokkal

Ahelyett, hogy minden tranzakcióhoz kézzel készítenénk HTML-kódot, sablonokkal automatikusan, egységes formázással állítjuk elő őket. A sablonok – az űrjármű-gyártás szabványosított alkatrészeihez hasonlóan – gondoskodnak arról, hogy minden tranzakciósor ugyanazt a szerkezetet és megjelenést kövesse.

Ez a technika néhány tranzakciótól akár több ezerig is hatékonyan skálázható, miközben megőrzi a teljesítmény és a megjelenítés egységességét.

```mermaid
graph LR
    A[HTML Template] --> B[JavaScript Clone]
    B --> C[Populate with Data]
    C --> D[Add to Fragment]
    D --> E[Batch Insert to DOM]
    
    subgraph "Performance Benefits"
        F[Single DOM Update]
        G[Consistent Formatting]
        H[Reusable Pattern]
    end
    
    E --> F
    E --> G
    E --> H
```

```mermaid
flowchart LR
    A[Transaction Data] --> B[HTML Template]
    B --> C[Clone Template]
    C --> D[Populate with Data]
    D --> E[Add to DOM]
    E --> F[Repeat for Each Transaction]
```

### 1. lépés: Hozd létre a tranzakciósablont

Először adj hozzá egy újrafelhasználható sablont a tranzakciósorokhoz a HTML-ben `<body>`:

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**A HTML-sablonok megértése:**
- **Meghatározza** egy táblázatsor szerkezetét
- **Láthatatlan marad** amíg JavaScripttel le nem másoljuk és fel nem töltjük tartalommal
- **Három cellát tartalmaz** a dátum, a leírás és az összeg számára
- **Újrafelhasználható mintát biztosít** az egységes formázáshoz

### 2. lépés: Készítsd elő a táblázatot a dinamikus tartalomhoz

Ezután adj hozzá egy `id` elemet a táblázat törzséhez, hogy a JavaScript könnyen megcélozhassa:

```html
<tbody id="transactions"></tbody>
```

**Mit érünk el ezzel?:**
- **Létrehoz** egy egyértelmű célt a tranzakciósorok beszúrásához
- **Elkülöníti** a táblázat szerkezetét a dinamikus tartalomtól
- **Lehetővé teszi** a tranzakciós adatok egyszerű törlését és újbóli feltöltését

### 3. lépés: Hozd létre a tranzakciósorokat előállító függvényt

Most hozz létre egy függvényt, amely a tranzakciós adatokat HTML-elemekké alakítja:

```javascript
function createTransactionRow(transaction) {
  const template = document.getElementById('transaction');
  const transactionRow = template.content.cloneNode(true);
  const tr = transactionRow.querySelector('tr');
  tr.children[0].textContent = transaction.date;
  tr.children[1].textContent = transaction.object;
  tr.children[2].textContent = transaction.amount.toFixed(2);
  return transactionRow;
}
```

**A sorokat előállító függvény részei:**
- **Lekéri** a sablonelemet az azonosítója alapján
- **Lemásolja** a sablon tartalmát a biztonságos módosítás érdekében
- **Kiválasztja** a táblázatsort a lemásolt tartalomban
- **Feltölti** az egyes cellákat tranzakciós adatokkal
- **Formázza** az összeget a megfelelő tizedesjegyekkel
- **Visszaadja** a kész sort, amely már beszúrható

### 4. lépés: Több tranzakciósor hatékony létrehozása

Add hozzá ezt a kódot a `updateDashboard()` függvényhez az összes tranzakció megjelenítéséhez:

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**Ennek a hatékony megközelítésnek a lényege:**
- **Létrehoz** egy dokumentumtöredéket a DOM-műveletek csoportosításához
- **Végighalad** a fiók összes tranzakcióján
- **Létrehoz** minden tranzakcióhoz egy sort a sorokat előállító függvény segítségével
- **Összegyűjti** az összes sort a töredékben, mielőtt hozzáadná őket a DOM-hoz
- **Végez** egyetlen DOM-frissítést több különálló beszúrás helyett

> ⚡ **Teljesítményoptimalizálás**: [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) úgy működik, mint a Boeing összeszerelési folyamata: az alkatrészeket a fő gyártósoron kívül készítik elő, majd egyetlen egységként szerelik be. Ez a kötegelési megközelítés minimalizálja a DOM újrarajzolásait azzal, hogy több külön művelet helyett egyetlen beszúrást hajt végre.

### 5. lépés: A frissítőfüggvény bővítése vegyes tartalom kezelésére

A `updateElement()` függvényed jelenleg csak szöveges tartalmat kezel. Módosítsd úgy, hogy szöveggel és DOM-csomópontokkal is működjön:

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**A frissítés főbb fejlesztései:**
- **Törli** a meglévő tartalmat, mielőtt új tartalmat ad hozzá
- **Elfogad** paraméterként szöveges karakterláncokat és DOM-csomópontokat egyaránt
- **Használja** a [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) metódust a rugalmasság érdekében
- **Fenntartja** a meglévő, szövegalapú használattal való visszamenőleges kompatibilitást

### Próbáld ki az irányítópultodat

Eljött az igazság pillanata! Nézzük meg működés közben a dinamikus irányítópultodat:

1. Jelentkezz be a `test` fiókkal (amely már tartalmaz mintaadatokat)
2. Lépj az irányítópultodra
3. Ellenőrizd, hogy a tranzakciós sorok megfelelő formázással jelennek-e meg
4. Győződj meg róla, hogy a dátumok, leírások és összegek mind megfelelően jelennek meg

Ha minden működik, az irányítópultodon egy teljesen használható tranzakciólista jelenik meg! 🎉

**Amit megvalósítottál:**
- Olyan irányítópultot készítettél, amely bármennyi adathoz alkalmazkodik
- Újrafelhasználható sablonokat készítettél az egységes formázáshoz
- Hatékony DOM-manipulációs technikákat alkalmaztál
- A produkciós banki alkalmazásokéhoz mérhető funkcionalitást fejlesztettél

Sikeresen alakítottál át egy statikus weboldalt dinamikus webalkalmazássá.

### 🎯 Pedagógiai visszatekintés: Dinamikus tartalomgenerálás

**Az architektúra megértése**: Egy kifinomult adat–felhasználói felület folyamatot valósítottál meg, amely a React, Vue és Angular keretrendszerekben használt mintákat követi.

**Elsajátított alapfogalmak**:
- **Sablonalapú megjelenítés**: Újrafelhasználható felhasználói felületi komponensek létrehozása
- **Dokumentumtöredékek**: A DOM teljesítményének optimalizálása
- **Biztonságos DOM-manipuláció**: Biztonsági rések megelőzése
- **Adatátalakítás**: Szerveradatok átalakítása felhasználói felületté

**Kapcsolódás az iparághoz**: Ezek a technikák képezik a modern frontend-keretrendszerek alapját. A React virtuális DOM-ja, a Vue sablonrendszere és az Angular komponensarchitektúrája egyaránt ezekre az alapfogalmakra épül.

**Gondolatébresztő kérdés**: Hogyan bővítenéd ezt a rendszert valós idejű frissítések kezelésével (például új tranzakciók automatikus megjelenítésével)? Gondolj a WebSocketekre vagy a Server-Sent Eventsre.

---

## 📈 Az adatkezelési készségeid fejlődésének mérföldkövei

```mermaid
timeline
    title Data-Driven Development Journey
    
    section Foundation Building
        API Setup & Testing
            : Understand client-server communication
            : Master HTTP request/response cycle
            : Learn debugging techniques
    
    section Authentication Mastery
        Async Function Patterns
            : Write clean async/await code
            : Handle promises effectively
            : Implement error boundaries
        User Session Management
            : Create global state patterns
            : Build navigation guards
            : Design user feedback systems
    
    section Dynamic UI Development
        Safe DOM Manipulation
            : Prevent XSS vulnerabilities
            : Use textContent over innerHTML
            : Create accessibility-friendly interfaces
        Template Systems
            : Build reusable UI components
            : Optimize performance with fragments
            : Scale to handle large datasets
    
    section Professional Patterns
        Production-Ready Code
            : Implement comprehensive error handling
            : Follow security best practices
            : Create maintainable architectures
        Modern Web Standards
            : Master Fetch API patterns
            : Understand CORS configurations
            : Build responsive, accessible UIs
```

**🎓 A képzés mérföldköve**: Sikeresen elkészítettél egy teljes, adatvezérelt webalkalmazást modern JavaScript-minták használatával. Ezek a készségek közvetlenül hasznosíthatók a React, Vue vagy Angular keretrendszerekkel végzett munkában.

**🔄 Következő szintű képességek**:
- Készen állsz olyan frontend-keretrendszerek felfedezésére, amelyek ezekre az alapelvekre épülnek
- Felkészültél valós idejű funkciók megvalósítására WebSocketekkel
- Felvértezve a kapcsolat nélküli működésre is képes progresszív webalkalmazások készítéséhez szükséges tudással
- Megteremtetted az alapokat a haladó állapotkezelési minták elsajátításához

## GitHub Copilot Agent-kihívás 🚀

Az Agent mód használatával teljesítsd a következő kihívást:

**Leírás:** Bővítsd a banki alkalmazást olyan tranzakciókeresési és -szűrési funkcióval, amellyel a felhasználók dátumtartomány, összeg vagy leírás alapján kereshetnek konkrét tranzakciókat.

**Utasítás:** Hozz létre keresési funkciót a banki alkalmazáshoz, amely tartalmazza a következőket: 1) Keresőűrlap dátumtartományhoz tartozó beviteli mezőkkel (ettől/eddig), minimum/és maximum összeghez, valamint a tranzakció leírásának kulcsszavaihoz, 2) Egy `filterTransactions()` függvény, amely a keresési feltételek alapján szűri az account.transactions tömböt, 3) Módosítsd a `updateDashboard()` függvényt úgy, hogy a szűrt eredményeket jelenítse meg, és 4) Adj hozzá egy „Szűrők törlése” gombot a nézet alaphelyzetbe állításához. Használj modern JavaScript-tömbmetódusokat, például a `filter()` metódust, és kezeld az üres keresési feltételek szélső eseteit.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Készen állsz, hogy a következő szintre emeld a banki alkalmazásodat? Tegyük olyan megjelenésűvé és működésűvé, amit valóban szívesen használnál. Íme néhány ötlet, amely beindíthatja a kreativitásodat:

**Tedd széppé**: Adj hozzá CSS-stílusokat, hogy a működő irányítópultod látványosabb legyen. Törekedj letisztult vonalakra, megfelelő térközökre, és akár néhány visszafogott animációt is használhatsz.

**Tedd reszponzívvá**: Próbáld ki a [médialekérdezéseket](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) egy olyan [reszponzív dizájn](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks) kialakításához, amely telefonon, táblagépen és asztali gépen is remekül működik. A felhasználóid hálásak lesznek érte!

**Tegyél bele egy kis egyediséget**: Fontold meg a tranzakciók színkódolását (zölddel a bevételeket, pirossal a kiadásokat), ikonok hozzáadását vagy olyan rámutatási effektusok létrehozását, amelyek interaktívabbá teszik a felületet.

Így nézhet ki egy igényesen kialakított irányítópult:

![A stílusokkal ellátott irányítópult egy lehetséges végeredményének képernyőképe](../../../../translated_images/hu/screen2.123c82a831a1d14a.webp)

Nem kell pontosan ezt lemásolnod – tekints rá inspirációként, és alakítsd a saját ízlésed szerint!

## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/46)

## Feladat

[Refaktoráld és kommentáld a kódodat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->