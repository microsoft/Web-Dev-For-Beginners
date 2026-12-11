# Banki alkalmazás készítése, 2. rész: Bejelentkezési és regisztrációs űrlap készítése

```mermaid
journey
    title Your Form Development Journey
    section HTML Foundation
      Understand form elements: 3: Student
      Learn input types: 4: Student
      Master accessibility: 4: Student
    section JavaScript Integration
      Handle form submission: 4: Student
      Implement AJAX communication: 5: Student
      Process server responses: 5: Student
    section Validation Systems
      Create multi-layer validation: 5: Student
      Enhance user experience: 5: Student
      Ensure data integrity: 5: Student
```

## Előadás előtti kvíz

[Előadás előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/43)

Töltöttél már ki online űrlapot, amely elutasította az e-mail-címed formátumát? Vagy veszett már el minden adatod, amikor a beküldésre kattintottál? Mindannyian találkoztunk már ilyen bosszantó helyzetekkel.

Az űrlapok hidat képeznek a felhasználók és az alkalmazás funkciói között. Ahogy a légiforgalmi irányítók gondosan kidolgozott eljárásokkal vezetik biztonságosan célba a repülőgépeket, úgy a jól megtervezett űrlapok is egyértelmű visszajelzést adnak és megelőzik a költséges hibákat. A rossz űrlapok viszont gyorsabban elriaszthatják a felhasználókat, mint egy félreértés egy forgalmas repülőtéren.

Ebben a leckében a statikus banki alkalmazást interaktív alkalmazássá alakítjuk. Megtanulod, hogyan készíts olyan űrlapokat, amelyek ellenőrzik a felhasználói adatokat, kommunikálnak a szerverekkel és hasznos visszajelzést adnak. Tekints erre úgy, mint egy vezérlőfelület kialakítására, amelyen a felhasználók eligazodhatnak az alkalmazás funkciói között.

A végére egy teljes, ellenőrzéssel ellátott bejelentkezési és regisztrációs rendszered lesz, amely bosszúság helyett sikeres kitöltéshez segíti a felhasználókat.

```mermaid
mindmap
  root((Form Development))
    HTML Foundation
      Semantic Elements
      Input Types
      Accessibility
      Label Association
    User Experience
      Validation Feedback
      Error Prevention
      Loading States
      Success Messaging
    JavaScript Integration
      Event Handling
      AJAX Communication
      Data Processing
      Error Management
    Validation Layers
      HTML5 Validation
      Client-side Logic
      Server-side Security
      Progressive Enhancement
    Modern Patterns
      Fetch API
      Async/Await
      Form Data API
      Promise Handling
```

## Előfeltételek

Mielőtt nekilátnánk az űrlapok készítésének, ellenőrizzük, hogy mindent megfelelően beállítottál-e. Ez a lecke ott folytatódik, ahol az előzőt abbahagytuk, ezért ha előreugrottál, érdemes lehet visszatérned és először működésre bírnod az alapokat.

### Szükséges beállítások

| Összetevő | Állapot | Leírás |
|-----------|--------|-------------|
| [HTML-sablonok](../1-template-route/README.md) | ✅ Szükséges | A banki alkalmazás alapstruktúrája |
| [Node.js](https://nodejs.org) | ✅ Szükséges | JavaScript-futtatókörnyezet a szerverhez |
| [Banki API-szerver](../api/README.md) | ✅ Szükséges | Háttérszolgáltatás az adatok tárolásához |

> 💡 **Fejlesztési tipp**: Két külön szervert fogsz egyszerre futtatni: az egyiket a banki alkalmazás felhasználói felületéhez, a másikat a háttérben működő API-hoz. Ez a felállás a valós fejlesztést tükrözi, ahol a frontend- és backend-szolgáltatások egymástól függetlenül működnek.

### Szerverkonfiguráció

**A fejlesztői környezeted részei:**
- **Frontend-szerver**: Kiszolgálja a banki alkalmazást (jellemzően a következő porton: `3000`)
- **Backend API-szerver**: Kezeli az adatok tárolását és lekérését (port: `5000`)
- **Mindkét szerver** egyidejűleg, ütközés nélkül futhat

**Az API-kapcsolat tesztelése:**
```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

**Ha megjelenik az API verzióját tartalmazó válasz, folytathatod!**

---

## A HTML-űrlapok és vezérlőelemek megértése

A felhasználók HTML-űrlapokon keresztül kommunikálnak a webalkalmazásoddal. Gondolj rájuk úgy, mint a 19. században távoli helyeket összekötő távírórendszerre: kommunikációs protokollt alkotnak a felhasználói szándék és az alkalmazás válasza között. Ha gondosan tervezik meg őket, kiszűrik a hibákat, segítik a bevitt adatok formázását és hasznos javaslatokat adnak.

A modern űrlapok jóval kifinomultabbak az egyszerű szövegmezőknél. A HTML5 olyan speciális beviteli típusokat vezetett be, amelyek automatikusan kezelik az e-mail-címek ellenőrzését, a számok formázását és a dátumválasztást. Ezek a fejlesztések az akadálymentességet és a mobileszközökön nyújtott felhasználói élményt is javítják.

### Alapvető űrlapelemek

**Építőelemek, amelyekre minden űrlapnak szüksége van:**

```html
<!-- Basic form structure -->
<form id="userForm" method="POST">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>
  
  <button type="submit">Submit</button>
</form>
```

**A kód működése:**
- **Létrehoz** egy egyedi azonosítóval rendelkező űrlaptárolót
- **Megadja** az adatok beküldéséhez használt HTTP-metódust
- **Hozzárendeli** a címkéket a beviteli mezőkhöz az akadálymentesség érdekében
- **Meghatároz** egy beküldőgombot az űrlap feldolgozásához

### Modern beviteli típusok és attribútumok

| Beviteli típus | Cél | Példa a használatra |
|------------|---------|---------------|
| `text` | Általános szövegbevitel | `<input type="text" name="username">` |
| `email` | E-mail-cím ellenőrzése | `<input type="email" name="email">` |
| `password` | Rejtett szövegbevitel | `<input type="password" name="password">` |
| `number` | Számbevitel | `<input type="number" name="balance" min="0">` |
| `tel` | Telefonszámok | `<input type="tel" name="phone">` |

> 💡 **A modern HTML5 előnye**: A speciális beviteli típusok további JavaScript nélkül biztosítanak automatikus ellenőrzést, megfelelő mobilbillentyűzetet és jobb akadálymentességi támogatást!

### Gombtípusok és működésük

```html
<!-- Different button behaviors -->
<button type="submit">Save Data</button>     <!-- Submits the form -->
<button type="reset">Clear Form</button>    <!-- Resets all fields -->
<button type="button">Custom Action</button> <!-- No default behavior -->
```

**Az egyes gombtípusok működése:**
- **Beküldőgombok**: Elindítják az űrlap beküldését, és elküldik az adatokat a megadott végpontra
- **Visszaállító gombok**: Az összes űrlapmezőt visszaállítják a kezdeti állapotába
- **Hagyományos gombok**: Nincs alapértelmezett működésük, ezért a funkciójukhoz egyedi JavaScript szükséges

> ⚠️ **Fontos megjegyzés**: A következő `<input>` elem önmagában záródik, és nem igényel zárócímkét. A modern ajánlás szerint a következőt kell írni: `<input>` perjel nélkül.

### A bejelentkezési űrlap elkészítése

Most készítsünk egy gyakorlati bejelentkezési űrlapot, amely bemutatja a modern HTML-űrlapok készítésének módszereit. Egy alapstruktúrával kezdünk, majd fokozatosan kiegészítjük akadálymentességi funkciókkal és ellenőrzéssel.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <h2>Login</h2>
    <form id="loginForm" novalidate>
      <div class="form-group">
        <label for="username">Username</label>
        <input id="username" name="user" type="text" required 
               autocomplete="username" placeholder="Enter your username">
      </div>
      <button type="submit">Login</button>
    </form>
  </section>
</template>
```

**A folyamat részletezése:**
- **Strukturálja** az űrlapot szemantikus HTML5-elemekkel
- **Csoportosítja** az összetartozó elemeket `div` tárolók segítségével, amelyeknek beszédes osztályai vannak
- **Hozzárendeli** a címkéket a beviteli mezőkhöz a `for` és `id` attribútumok segítségével
- **Tartalmaz** modern attribútumokat, például `autocomplete` és `placeholder` attribútumot a jobb felhasználói élmény érdekében
- **Hozzáadja** `novalidate` a böngésző alapértelmezett ellenőrzése helyett JavaScriptben történő ellenőrzéshez

### A megfelelő címkék ereje

**Miért fontosak a címkék a modern webfejlesztésben:**

```mermaid
graph TD
    A[Label Element] --> B[Screen Reader Support]
    A --> C[Click Target Expansion]
    A --> D[Form Validation]
    A --> E[SEO Benefits]
    
    B --> F[Accessible to all users]
    C --> G[Better mobile experience]
    D --> H[Clear error messaging]
    E --> I[Better search ranking]
```

**Mit tesznek lehetővé a megfelelő címkék:**
- **Lehetővé teszik** hogy a képernyőolvasók egyértelműen felolvassák az űrlapmezőket
- **Kibővítik** a kattintható területet (a címkére kattintva a beviteli mező kap fókuszt)
- **Javítják** a mobilos használhatóságot a nagyobb érintési célterületekkel
- **Támogatják** az űrlapellenőrzést beszédes hibaüzenetekkel
- **Javítják** a keresőoptimalizálást azzal, hogy szemantikai jelentést adnak az űrlapelemeknek

> 🎯 **Akadálymentességi cél**: Minden űrlapmezőhöz tartoznia kell egy címkének. Ez az egyszerű gyakorlat mindenki számára használhatóvá teszi az űrlapokat, beleértve a fogyatékossággal élő felhasználókat is, és minden felhasználó számára javítja az élményt.

### A regisztrációs űrlap létrehozása

A regisztrációs űrlap részletesebb adatokat igényel egy teljes felhasználói fiók létrehozásához. Készítsük el modern HTML5-funkciókkal és jobb akadálymentességgel.

```html
<hr/>
<h2>Register</h2>
<form id="registerForm" novalidate>
  <div class="form-group">
    <label for="user">Username</label>
    <input id="user" name="user" type="text" required 
           autocomplete="username" placeholder="Choose a username">
  </div>
  
  <div class="form-group">
    <label for="currency">Currency</label>
    <input id="currency" name="currency" type="text" value="$" 
           required maxlength="3" placeholder="USD, EUR, etc.">
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" placeholder="Personal savings, checking, etc.">
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" value="0" 
           min="0" step="0.01" placeholder="0.00">
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**A fenti kódban:**
- **Elhelyeztük** az egyes mezőket tároló div elemekben a jobb formázás és elrendezés érdekében
- **Hozzáadtuk** a megfelelő `autocomplete` attribútumokat a böngésző automatikus kitöltésének támogatásához
- **Elhelyeztünk** hasznos helyőrző szövegeket a felhasználói adatbevitel segítésére
- **Beállítottunk** észszerű alapértékeket a következő `value` attribútummal
- **Alkalmaztunk** ellenőrző attribútumokat, például `required`, `maxlength`és `min`
- **Használtuk** `type="number"` az egyenlegmezőhöz, a tizedesjegyek támogatásával

### A beviteli típusok és működésük áttekintése

**A modern beviteli típusok kibővített funkciókat biztosítanak:**

| Funkció | Előny | Példa |
|---------|---------|----------|
| `type="number"` | Numerikus billentyűzet mobileszközön | Egyszerűbb egyenlegbevitel |
| `step="0.01"` | A tizedesjegyek pontosságának szabályozása | Lehetővé teszi a pénzösszegek fillérben való megadását |
| `autocomplete` | Böngészős automatikus kitöltés | Gyorsabb űrlapkitöltés |
| `placeholder` | Kontextuális útmutatás | Segít a felhasználónak tudni, mit adjon meg |

> 🎯 **Akadálymentességi kihívás**: Próbálj csak a billentyűzettel navigálni az űrlapokon! Használd a következő billentyűt: `Tab` a mezők közötti lépéshez, ezt: `Space` a jelölőnégyzetek bejelöléséhez, ezt pedig: `Enter` a beküldéshez. Ez segít megérteni, hogyan használják az űrlapjaidat a képernyőolvasót használók.

### 🔄 **Tudásellenőrzés**
**Az űrlapok alapjainak megértése**: A JavaScript megvalósítása előtt győződj meg róla, hogy érted a következőket:
- ✅ Hogyan hoz létre a szemantikus HTML akadálymentes űrlapstruktúrákat
- ✅ Miért fontosak a beviteli típusok a mobilbillentyűzetek és az ellenőrzés szempontjából
- ✅ A címkék és az űrlapvezérlők kapcsolata
- ✅ Hogyan befolyásolják az űrlapattribútumok a böngésző alapértelmezett működését

**Gyors önellenőrzés**: Mi történik, ha egy űrlapot JavaScriptes kezelés nélkül küldesz be?
*Válasz: A böngésző végrehajtja az alapértelmezett beküldést, általában az action URL-re irányítva át*

**A HTML5-űrlapok előnyei**: A modern űrlapok a következőket biztosítják:
- **Beépített ellenőrzés**: Az e-mail-címek és számok formátumának automatikus ellenőrzése
- **Mobiloptimalizálás**: A különböző beviteli típusoknak megfelelő billentyűzetek
- **Akadálymentesség**: Képernyőolvasók támogatása és billentyűzetes navigáció
- **Fokozatos továbbfejlesztés**: Akkor is működik, ha a JavaScript le van tiltva

## Az űrlapbeküldési módszerek megértése

Amikor valaki kitölti és beküldi az űrlapodat, az adatoknak el kell jutniuk valahová – általában egy szerverre, amely el tudja menteni őket. Ez többféleképpen történhet, és ha tudod, melyiket érdemes használni, később sok fejfájástól kímélheted meg magad.

Nézzük meg, mi történik valójában, amikor valaki rákattint a beküldőgombra.

### Az űrlap alapértelmezett működése

Először figyeljük meg, mi történik egy egyszerű űrlapbeküldéskor:

**Teszteld a jelenlegi űrlapjaidat:**
1. Kattints az űrlap *Regisztráció* gombjára
2. Figyeld meg a változásokat a böngésző címsorában
3. Vedd észre, hogy az oldal újratöltődik, és az adatok megjelennek az URL-ben

![Képernyőkép a böngésző URL-jének változásáról a Regisztráció gombra kattintás után](../../../../translated_images/hu/click-register.e89a30bf0d4bc9ca.webp)

### A HTTP-metódusok összehasonlítása

```mermaid
graph TD
    A[Form Submission] --> B{HTTP Method}
    B -->|GET| C[Data in URL]
    B -->|POST| D[Data in Request Body]
    
    C --> E[Visible in address bar]
    C --> F[Limited data size]
    C --> G[Bookmarkable]
    
    D --> H[Hidden from URL]
    D --> I[Large data capacity]
    D --> J[More secure]
```

**A különbségek megértése:**

| Metódus | Felhasználási eset | Az adatok helye | Biztonsági szint | Méretkorlát |
|--------|----------|---------------|----------------|-------------|
| `GET` | Keresések, szűrők | URL-paraméterek | Alacsony (látható) | ~2000 karakter |
| `POST` | Felhasználói fiókok, érzékeny adatok | A kérés törzse | Magasabb (rejtett) | Nincs gyakorlati korlát |

**Az alapvető különbségek megértése:**
- **GET**: Az űrlapadatokat lekérdezési paraméterekként az URL-hez fűzi (keresési műveletekhez megfelelő)
- **POST**: Az adatokat a kérés törzsében helyezi el (érzékeny adatoknál alapvető fontosságú)
- **A GET korlátai**: Méretkorlátok, látható adatok, megmaradó böngészési előzmények
- **A POST előnyei**: Nagy adatkapacitás, adatvédelem, fájlfeltöltés támogatása

> 💡 **Ajánlott gyakorlat**: Használd a következőt: `GET` keresőűrlapokhoz és szűrőkhöz (adatlekérés)a következőt pedig: `POST` felhasználói regisztrációhoz, bejelentkezéshez és adatok létrehozásához.

### Az űrlapbeküldés konfigurálása

Állítsuk be a regisztrációs űrlapot úgy, hogy a POST metódussal megfelelően kommunikáljon a backend API-val:

```html
<form id="registerForm" action="//localhost:5000/api/accounts" 
      method="POST" novalidate>
```

**A konfiguráció működése:**
- **Irányítja** az űrlap beküldését az API-végpontra
- **Használja** a POST metódust a biztonságos adatátvitelhez
- **Tartalmazza** `novalidate` az ellenőrzés JavaScriptben történő kezeléséhez

### Az űrlapbeküldés tesztelése

**Az űrlap teszteléséhez kövesd az alábbi lépéseket:**
1. **Töltsd ki** a regisztrációs űrlapot az adataiddal
2. **Kattints** a „Fiók létrehozása” gombra
3. **Figyeld meg** a szerver válaszát a böngészőben

![Egy böngészőablak a localhost:5000 címen/api/accounts, felhasználói adatokat tartalmazó JSON-szöveggel](../../../../translated_images/hu/form-post.61de4ca1b964d91a.webp)

**Amit látnod kellene:**
- **A böngésző átirányít** az API-végpont URL-jére
- **JSON-válasz** amely az újonnan létrehozott fiók adatait tartalmazza
- **Szerveroldali megerősítés** a fiók sikeres létrehozásáról

> 🧪 **Ideje kísérletezni**: Próbálj meg újra regisztrálni ugyanazzal a felhasználónévvel. Milyen választ kapsz? Ez segít megérteni, hogyan kezeli a szerver az ismétlődő adatokat és a hibahelyzeteket.

### A JSON-válaszok megértése

**Amikor a szerver sikeresen feldolgozza az űrlapot:**
```json
{
  "user": "john_doe",
  "currency": "$",
  "description": "Personal savings",
  "balance": 100,
  "id": "unique_account_id"
}
```

**A válasz a következőket erősíti meg:**
- **Létrehoz** egy új fiókot a megadott adatokkal
- **Hozzárendel** egy egyedi azonosítót a későbbi hivatkozáshoz
- **Visszaadja** az összes fiókadatot ellenőrzés céljából
- **Jelzi** a sikeres adatbázisba mentést

## Modern űrlapkezelés JavaScripttel

A hagyományos űrlapbeküldés az oldal teljes újratöltését okozza, hasonlóan ahhoz, ahogy a korai űrmissziók során a pályakorrekciókhoz a rendszer teljes újraindítására volt szükség. Ez a megközelítés megszakítja a felhasználói élményt, és elveszíti az alkalmazás állapotát.

A JavaScriptes űrlapkezelés a modern űrhajók folyamatos irányítórendszereihez hasonlóan működik: valós idejű módosításokat végez a navigációs kontextus elvesztése nélkül. Elfoghatjuk az űrlapbeküldéseket, azonnali visszajelzést adhatunk, kulturáltan kezelhetjük a hibákat, és a szerver válaszai alapján frissíthetjük a felületet, miközben a felhasználó az alkalmazásban marad.

### Miért kerüljük az oldal újratöltését?

```mermaid
sequenceDiagram
    participant User
    participant SPA
    participant Server
    
    User->>SPA: Submits form
    SPA->>Server: AJAX request
    Server-->>SPA: JSON response
    SPA->>User: Updates interface
    
    Note over User,SPA: No page reload!
```

**A JavaScriptes űrlapkezelés előnyei:**
- **Megőrzi** az alkalmazás állapotát és a felhasználói kontextust
- **Biztosít** azonnali visszajelzést és betöltésjelzőket
- **Lehetővé teszi** a dinamikus hibakezelést és ellenőrzést
- **Teremt** zökkenőmentes, alkalmazásszerű felhasználói élményt
- **Lehetővé teszi** a szerver válaszaitól függő feltételes logikát

### Átállás a hagyományos űrlapokról a modernekre

**A hagyományos megközelítés nehézségei:**
- **Elirányítja** a felhasználókat az alkalmazásból
- **Elveszíti** az alkalmazás aktuális állapotát és kontextusát
- **Megköveteli** az oldal teljes újratöltését egyszerű műveleteknél is
- **Biztosít** korlátozott felügyeletet a felhasználói visszajelzések felett

**A modern JavaScriptes megközelítés előnyei:**
- **Megtartja** a felhasználókat az alkalmazáson belül
- **Megőrzi** az alkalmazás teljes állapotát és adatait
- **Lehetővé teszi** a valós idejű ellenőrzést és visszajelzést
- **Támogatja** a fokozatos továbbfejlesztést és az akadálymentességet

### JavaScriptes űrlapkezelés megvalósítása

Cseréljük le a hagyományos űrlapbeküldést modern JavaScriptes eseménykezelésre:

```html
<!-- Remove the action attribute and add event handling -->
<form id="registerForm" method="POST" novalidate>
```

**Add hozzá a regisztrációs logikát a következő `app.js` fájlhoz:**

```javascript
// Modern event-driven form handling
function register() {
  const registerForm = document.getElementById('registerForm');
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData);
  const jsonData = JSON.stringify(data);
  
  console.log('Form data prepared:', data);
}

// Attach event listener when the page loads
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    register();
  });
});
```

**A folyamat részletezése:**
- **Megakadályozza** az alapértelmezett űrlapbeküldést a következővel: `event.preventDefault()`
- **Lekéri** az űrlapelemet modern DOM-kiválasztással
- **Kinyeri** az űrlapadatokat a sokoldalú `FormData` API segítségével
- **Átalakítja** a FormData objektumot egyszerű objektummá a következővel: `Object.fromEntries()`
- **Szerializálja** az adatokat JSON-formátumba a szerverrel való kommunikációhoz
- **Naplózza** a feldolgozott adatokat hibakereséshez és ellenőrzéshez

### A FormData API megismerése

**A FormData API hatékony űrlapkezelést tesz lehetővé:**

```javascript
// Example of what FormData captures
const formData = new FormData(registerForm);

// FormData automatically captures:
// {
//   "user": "john_doe",
//   "currency": "$", 
//   "description": "Personal account",
//   "balance": "100"
// }
```

**A FormData API előnyei:**
- **Átfogó gyűjtemény**: Az összes űrlapelemet rögzíti, beleértve a szövegeket, fájlokat és összetett beviteli mezőket
- **Típusok felismerése**: Egyéni kódolás nélkül, automatikusan kezeli a különböző beviteli típusokat
- **Hatékonyság**: Egyetlen API-hívással megszünteti a mezők kézi összegyűjtését
- **Rugalmasság**: Az űrlap szerkezetének változása mellett is megőrzi a működőképességet

### A szerverkommunikációs függvény létrehozása

Most készítsünk egy robusztus függvényt, amely modern JavaScript-mintákat használva kommunikál az API-szerverrel:

```javascript
async function createAccount(account) {
  try {
    const response = await fetch('//localhost:5000/api/accounts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: account
    });
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Account creation failed:', error);
    return { error: error.message || 'Network error occurred' };
  }
}
```

**Az aszinkron JavaScript megértése:**

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Fetch as Fetch API
    participant Server as Backend Server
    
    JS->>Fetch: fetch() request
    Fetch->>Server: HTTP POST
    Server-->>Fetch: JSON response
    Fetch-->>JS: await response
    JS->>JS: Process data
```

**Mit valósít meg ez a modern megoldás?:**
- **A következőt használja:** `async/await` az áttekinthető aszinkron kódért
- **Tartalmaz** megfelelő hibakezelést try/catch blokkokkal
- **Ellenőrzi** a válasz állapotát az adatok feldolgozása előtt
- **Beállítja** a JSON-kommunikációhoz szükséges fejléceket
- **Részletes** hibaüzeneteket biztosít a hibakereséshez
- **Egységes** adatszerkezetet ad vissza sikeres és sikertelen esetekben

### A modern Fetch API ereje

**A Fetch API előnyei a régebbi megoldásokkal szemben:**

| Funkció | Előny | Megvalósítás |
|---------|---------|----------------|
| Promise-alapú | Áttekinthető aszinkron kód | `await fetch()` |
| A kérések testreszabása | Teljes körű HTTP-vezérlés | Fejlécek, metódusok, törzs |
| A válasz kezelése | Rugalmas adatelemzés | `.json()`, `.text()`, `.blob()` |
| Hibakezelés | Átfogó hibakezelés | Try/catch blokkok |

> 🎥 **További információ**: [Async/Await oktatóanyag](https://youtube.com/watch?v=YwmlRkrxvkk) – Az aszinkron JavaScript-minták megismerése modern webfejlesztéshez.

**A szerverkommunikáció legfontosabb fogalmai:**
- **Az async függvények** lehetővé teszik a végrehajtás felfüggesztését a szerver válaszára várakozás közben
- **Az await kulcsszó** az aszinkron kódot a szinkron kódhoz hasonlóan olvashatóvá teszi
- **A Fetch API** modern, Promise-alapú HTTP-kéréseket tesz lehetővé
- **A hibakezelés** gondoskodik arról, hogy az alkalmazás megfelelően reagáljon a hálózati problémákra

### A regisztrációs függvény befejezése

Most foglaljunk mindent össze egy teljes, éles használatra kész regisztrációs függvényben:

```javascript
async function register() {
  const registerForm = document.getElementById('registerForm');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  
  try {
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Creating Account...';
    
    // Process form data
    const formData = new FormData(registerForm);
    const jsonData = JSON.stringify(Object.fromEntries(formData));
    
    // Send to server
    const result = await createAccount(jsonData);
    
    if (result.error) {
      console.error('Registration failed:', result.error);
      alert(`Registration failed: ${result.error}`);
      return;
    }
    
    console.log('Account created successfully!', result);
    alert(`Welcome, ${result.user}! Your account has been created.`);
    
    // Reset form after successful registration
    registerForm.reset();
    
  } catch (error) {
    console.error('Unexpected error:', error);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    // Restore button state
    submitButton.disabled = false;
    submitButton.textContent = 'Create Account';
  }
}
```

**Ez a továbbfejlesztett megoldás a következőket tartalmazza:**
- **Vizuális visszajelzést** ad az űrlap elküldése közben
- **Letiltja** az elküldés gombot, hogy megelőzze a többszöri elküldést
- **Kezeli** a várt és a váratlan hibákat is
- **Felhasználóbarát** siker- és hibaüzeneteket jelenít meg
- **Visszaállítja** az űrlapot sikeres regisztráció után
- **Visszaállítja** a felhasználói felület állapotát, az eredménytől függetlenül

### A megvalósítás tesztelése

**Nyisd meg a böngésző fejlesztői eszközeit, és teszteld a regisztrációt:**

1. **Nyisd meg** a böngésző konzolját (F12 → Console lap)
2. **Töltsd ki** a regisztrációs űrlapot
3. **Kattints** a „Fiók létrehozása” gombra
4. **Figyeld meg** a konzolüzeneteket és a felhasználói visszajelzéseket

![Képernyőkép a böngésző konzoljában megjelenő naplóüzenetről](../../../../translated_images/hu/browser-console.efaf0b51aaaf6778.webp)

**A következőket kell látnod:**
- **Betöltési állapot** jelenik meg az elküldés gombon
- **A konzolnaplók** részletes információkat mutatnak a folyamatról
- **Sikerüzenet** jelenik meg, ha sikerül létrehozni a fiókot
- **Az űrlap visszaáll** automatikusan a sikeres elküldés után

> 🔒 **Biztonsági szempont**: Jelenleg az adatok HTTP-n keresztül utaznak, ami éles környezetben nem biztonságos. Valós alkalmazásokban mindig használj HTTPS-t az adatátvitel titkosításához. További információ: [HTTPS-biztonság](https://en.wikipedia.org/wiki/HTTPS) és annak magyarázata, miért nélkülözhetetlen a felhasználói adatok védelméhez.

### 🔄 **Tanulási ellenőrzőpont**
**Modern JavaScript-integráció**: Ellenőrizd, mennyire érted az űrlapkezelés aszinkron működését:
- ✅ Hogyan `event.preventDefault()` változtatja meg az űrlap alapértelmezett működését?
- ✅ Miért hatékonyabb a FormData API a mezők kézi összegyűjtésénél?
- ✅ Hogyan javítják az async/await minták a kód olvashatóságát?
- ✅ Milyen szerepet játszik a hibakezelés a felhasználói élményben?

**Rendszerarchitektúra**: Az űrlapkezelésed a következőket mutatja be:
- **Eseményvezérelt programozás**: Az űrlapok oldalfrissítés nélkül reagálnak a felhasználói műveletekre
- **Aszinkron kommunikáció**: A szerverkérések nem blokkolják a felhasználói felületet
- **Hibakezelés**: Zökkenőmentes működés hálózati kérések sikertelensége esetén
- **Állapotkezelés**: A felhasználói felület frissítései megfelelően tükrözik a szerver válaszait
- **Progresszív továbbfejlesztés**: Az alapfunkciók működnek, a JavaScript pedig továbbfejleszti őket

**Professzionális megoldások**: A következőket valósítottad meg:
- **Egyetlen felelősség elve**: A függvények világos, célzott feladatokat látnak el
- **Hibahatárok**: A try/catch blokkok megelőzik az alkalmazás összeomlását
- **Felhasználói visszajelzés**: Betöltési állapotok és sikerüzenetek/hibaüzenetek
- **Adatátalakítás**: FormData átalakítása JSON-ná a szerverkommunikációhoz

## Átfogó űrlapellenőrzés

Az űrlapellenőrzés megelőzi azt a bosszantó helyzetet, amikor csak az elküldés után derülnek ki a hibák. A Nemzetközi Űrállomás több, egymást kiegészítő rendszeréhez hasonlóan a hatékony ellenőrzés több biztonsági réteget alkalmaz.

Az optimális megközelítés az azonnali visszajelzést adó böngészőszintű ellenőrzést, a jobb felhasználói élményt biztosító JavaScript-ellenőrzést, valamint a biztonságot és az adatok sértetlenségét garantáló szerveroldali ellenőrzést ötvözi. Ez a redundancia egyszerre szolgálja a felhasználók elégedettségét és a rendszer védelmét.

### Az ellenőrzési rétegek megértése

```mermaid
graph TD
    A[User Input] --> B[HTML5 Validation]
    B --> C[Custom JavaScript Validation]
    C --> D[Client-Side Complete]
    D --> E[Server-Side Validation]
    E --> F[Data Storage]
    
    B -->|Invalid| G[Browser Error Message]
    C -->|Invalid| H[Custom Error Display]
    E -->|Invalid| I[Server Error Response]
```

**Többrétegű ellenőrzési stratégia:**
- **HTML5-ellenőrzés**: Azonnali, böngészőalapú ellenőrzések
- **JavaScript-ellenőrzés**: Egyéni logika és felhasználói élmény
- **Szerveroldali ellenőrzés**: Végső biztonsági és adatintegritási ellenőrzések
- **Progresszív továbbfejlesztés**: JavaScript kikapcsolása esetén is működik

### HTML5-ellenőrzési attribútumok

**Modern ellenőrzőeszközök a rendelkezésedre állnak:**

| Attribútum | Cél | Példahasználat | Böngésző viselkedése |
|-----------|---------|---------------|------------------|
| `required` | Kötelező mezők | `<input required>` | Megakadályozza az üres űrlap elküldését |
| `minlength`/`maxlength` | Szöveghossz-korlátok | `<input maxlength="20">` | Korlátozza a karakterek számát |
| `min`/`max` | Numerikus tartományok | `<input min="0" max="1000">` | Ellenőrzi a számértékek határait |
| `pattern` | Egyéni regex-szabályok | `<input pattern="[A-Za-z]+">` | Meghatározott formátumoknak felel meg |
| `type` | Adattípus ellenőrzése | `<input type="email">` | Formátumspecifikus ellenőrzés |

### CSS-alapú ellenőrzési stílusok

**Hozz létre vizuális visszajelzést az ellenőrzési állapotokhoz:**

```css
/* Valid input styling */
input:valid {
  border-color: #28a745;
  background-color: #f8fff9;
}

/* Invalid input styling */
input:invalid {
  border-color: #dc3545;
  background-color: #fff5f5;
}

/* Focus states for better accessibility */
input:focus:valid {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

input:focus:invalid {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
```

**Mit érhetsz el ezekkel a vizuális jelzésekkel?:**
- **Zöld szegélyek**: Sikeres ellenőrzést jeleznek, mint a zöld lámpák az irányítóközpontban
- **Piros szegélyek**: Figyelmet igénylő ellenőrzési hibákat jeleznek
- **Kiemelések fókusz esetén**: Egyértelmű vizuális támpontot adnak arról, hol található az aktuális beviteli mező
- **Egységes stílus**: Kiszámítható felületi mintákat alakít ki, amelyeket a felhasználók megtanulhatnak

> 💡 **Profi tipp**: Használd a `:valid` és a `:invalid` CSS pszeudoosztályokat, hogy a felhasználók gépelés közben azonnali vizuális visszajelzést kapjanak, így a felület reszponzív és segítőkész lesz.

### Átfogó ellenőrzés megvalósítása

Fejlesszük tovább a regisztrációs űrlapot robusztus ellenőrzéssel, amely kiváló felhasználói élményt és jó minőségű adatokat biztosít:

```html
<form id="registerForm" method="POST" novalidate>
  <div class="form-group">
    <label for="user">Username <span class="required">*</span></label>
    <input id="user" name="user" type="text" required 
           minlength="3" maxlength="20" 
           pattern="[a-zA-Z0-9_]+" 
           autocomplete="username"
           title="Username must be 3-20 characters, letters, numbers, and underscores only">
    <small class="form-text">Choose a unique username (3-20 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="currency">Currency <span class="required">*</span></label>
    <input id="currency" name="currency" type="text" required 
           value="$" maxlength="3" 
           pattern="[A-Z$€£¥₹]+" 
           title="Enter a valid currency symbol or code">
    <small class="form-text">Currency symbol (e.g., $, €, £)</small>
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" 
           placeholder="Personal savings, checking, etc.">
    <small class="form-text">Optional description (up to 100 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" 
           value="0" min="0" step="0.01" 
           title="Enter a positive number for your starting balance">
    <small class="form-text">Initial account balance (minimum $0.00)</small>
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**A továbbfejlesztett ellenőrzés megértése:**
- **Ötvözi** a kötelező mezők jelölését hasznos leírásokkal
- **Tartalmaz** `pattern` attribútumokat a formátum ellenőrzéséhez
- **Biztosít** `title` attribútumokat a kisegítő lehetőségekhez és az eszköztippekhez
- **Hozzáad** súgószöveget a felhasználói adatbevitel segítésére
- **Szemantikus** HTML-szerkezetet használ a jobb akadálymentességért

### Speciális ellenőrzési szabályok

**Mit ér el az egyes ellenőrzési szabályok?:**

| Mező | Ellenőrzési szabályok | Felhasználói előny |
|-------|------------------|--------------|
| Felhasználónév | `required`, `minlength="3"`, `maxlength="20"`, `pattern="[a-zA-Z0-9_]+"` | Biztosítja, hogy az azonosítók érvényesek és egyediek legyenek |
| Pénznem | `required`, `maxlength="3"`, `pattern="[A-Z$€£¥₹]+"` | Elfogadja a gyakori pénznemszimbólumokat |
| Egyenleg | `min="0"`, `step="0.01"`, `type="number"` | Megakadályozza a negatív egyenlegeket |
| Leírás | `maxlength="100"` | Ésszerű hosszkorlátok |

### Az ellenőrzés működésének tesztelése

**Próbáld ki a következő ellenőrzési helyzeteket:**
1. **Küldd el** az űrlapot üres kötelező mezőkkel
2. **Adj meg** 3 karakternél rövidebb felhasználónevet
3. **Próbálj** speciális karaktereket írni a felhasználónév mezőjébe
4. **Adj meg** negatív egyenlegértéket

![Képernyőkép az űrlap elküldésekor megjelenő ellenőrzési hibáról](../../../../translated_images/hu/validation-error.8bd23e98d416c22f.webp)

**A következőket fogod tapasztalni:**
- **A böngésző megjeleníti** a beépített ellenőrzési üzeneteket
- **A stílus** az `:valid` és a `:invalid` állapotok szerint változik
- **Az űrlap elküldése** mindaddig le van tiltva, amíg minden ellenőrzés sikeres nem lesz
- **A fókusz automatikusan** az első érvénytelen mezőre ugrik

### Kliensoldali és szerveroldali ellenőrzés

```mermaid
graph LR
    A[Client-Side Validation] --> B[Instant Feedback]
    A --> C[Better UX]
    A --> D[Reduced Server Load]
    
    E[Server-Side Validation] --> F[Security]
    E --> G[Data Integrity]
    E --> H[Business Rules]
    
    A -.-> I[Both Required]
    E -.-> I
```

**Miért van szükség mindkét rétegre?:**
- **Kliensoldali ellenőrzés**: Azonnali visszajelzést ad, és javítja a felhasználói élményt
- **Szerveroldali ellenőrzés**: Biztonságot nyújt, és kezeli az összetett üzleti szabályokat
- **Kombinált megközelítés**: Robusztus, felhasználóbarát és biztonságos alkalmazásokat hoz létre
- **Progresszív továbbfejlesztés**: JavaScript kikapcsolása esetén is működik

> 🛡️ **Biztonsági emlékeztető**: Soha ne hagyatkozz kizárólag a kliensoldali ellenőrzésre! A rosszindulatú felhasználók megkerülhetik a kliensoldali ellenőrzéseket, ezért a biztonság és az adatok sértetlensége érdekében elengedhetetlen a szerveroldali ellenőrzés.

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Teszteld az űrlapot érvénytelen adatokkal, és nézd meg az ellenőrzési üzeneteket
- [ ] Próbáld JavaScript nélkül elküldeni az űrlapot, hogy lásd a HTML5-ellenőrzést
- [ ] Nyisd meg a böngésző fejlesztői eszközeit, és vizsgáld meg a szervernek küldött űrlapadatokat
- [ ] Próbálj ki különböző beviteli típusokat, és figyeld meg a mobilbillentyűzet változásait

### 🎯 **Amit ezen az órán megvalósíthatsz**
- [ ] Töltsd ki az óra utáni kvízt, és értsd meg az űrlapkezelés alapelveit
- [ ] Valósítsd meg az átfogó ellenőrzési feladatot valós idejű visszajelzéssel
- [ ] Adj CSS-stílusokat az űrlapok professzionális megjelenéséhez
- [ ] Kezeld a duplikált felhasználónevekből és szerverhibákból eredő problémákat
- [ ] Adj hozzá jelszó-megerősítő mezőket egyezést ellenőrző szabállyal

### 📅 **Egyhetes út az űrlapkezelés mesterfokú elsajátításához**
- [ ] Készítsd el a teljes banki alkalmazást fejlett űrlapfunkciókkal
- [ ] Valósítsd meg a profilképek vagy dokumentumok feltöltését
- [ ] Adj hozzá több lépésből álló űrlapokat folyamatjelzőkkel és állapotkezeléssel
- [ ] Készíts dinamikus űrlapokat, amelyek a felhasználói választásokhoz igazodnak
- [ ] Valósítsd meg az űrlapok automatikus mentését és visszaállítását a jobb felhasználói élmény érdekében
- [ ] Adj hozzá fejlett ellenőrzéseket, például e-mail-ellenőrzést és telefonszám-formázást

### 🌟 **Egy hónap a frontendfejlesztés mesterfokú elsajátításához**
- [ ] Készíts összetett űrlapalkalmazásokat feltételes logikával és munkafolyamatokkal
- [ ] Tanulj meg űrlapkönyvtárakat és -keretrendszereket használni a gyors fejlesztéshez
- [ ] Sajátítsd el az akadálymentességi irányelveket és az inkluzív tervezés alapelveit
- [ ] Valósíts meg nemzetköziesítést és lokalizációt a globális űrlapokhoz
- [ ] Készíts újrafelhasználható űrlapkomponens-könyvtárakat és dizájnrendszereket
- [ ] Járulj hozzá nyílt forráskódú űrlapprojektekhez, és oszd meg a bevált módszereket

## 🎯 Az űrlapfejlesztés elsajátításának ütemterve

```mermaid
timeline
    title Form Development & User Experience Learning Progression
    
    section HTML Foundation (15 minutes)
        Semantic Forms: Form elements
                      : Input types
                      : Labels and accessibility
                      : Progressive enhancement
        
    section JavaScript Integration (25 minutes)
        Event Handling: Form submission
                      : Data collection
                      : AJAX communication
                      : Async/await patterns
        
    section Validation Systems (35 minutes)
        Multi-layer Security: HTML5 validation
                            : Client-side logic
                            : Server-side verification
                            : Error handling
        
    section User Experience (45 minutes)
        Interface Polish: Loading states
                        : Success messaging
                        : Error recovery
                        : Accessibility features
        
    section Advanced Patterns (1 week)
        Professional Forms: Dynamic validation
                          : Multi-step workflows
                          : File uploads
                          : Real-time feedback
        
    section Enterprise Skills (1 month)
        Production Applications: Form libraries
                               : Testing strategies
                               : Performance optimization
                               : Security best practices
```

### 🛠️ Az űrlapfejlesztési eszköztárad összefoglalása

A lecke elvégzésével mostanra elsajátítottad a következőket:
- **HTML5-űrlapok**: Szemantikus szerkezet, beviteli típusok és akadálymentességi funkciók
- **Űrlapkezelés JavaScripttel**: Eseménykezelés, adatgyűjtés és AJAX-kommunikáció
- **Ellenőrzési architektúra**: Többrétegű ellenőrzés a biztonságért és a jobb felhasználói élményért
- **Aszinkron programozás**: Modern Fetch API és async/await minták
- **Hibakezelés**: Átfogó hibakezelés és felhasználói visszajelzési rendszerek
- **Felhasználóiélmény-tervezés**: Betöltési állapotok, sikerüzenetek és hibák utáni helyreállítás
- **Progresszív továbbfejlesztés**: Minden böngészőben és képességszinten működő űrlapok

**Valós alkalmazások**: Az űrlapfejlesztési készségeidet közvetlenül alkalmazhatod a következő területeken:
- **E-kereskedelmi alkalmazások**: Fizetési folyamatok, fiókregisztráció és fizetési űrlapok
- **Vállalati szoftverek**: Adatbeviteli rendszerek, jelentéskészítő felületek és munkafolyamat-alkalmazások
- **Tartalomkezelés**: Közzétételi platformok, felhasználók által létrehozott tartalmak és adminisztrációs felületek
- **Pénzügyi alkalmazások**: Banki felületek, befektetési platformok és tranzakciós rendszerek
- **Egészségügyi rendszerek**: Páciensportálok, időpontfoglalás és egészségügyi adatlapok
- **Oktatási platformok**: Kurzusregisztráció, felmérőeszközök és tanulásmenedzsment

**Elsajátított szakmai készségek**: Most már képes vagy:
- **Megtervezni** a fogyatékossággal élőket is beleértve minden felhasználó számára akadálymentes űrlapokat
- **Megvalósítani** az adatsérülést és a biztonsági sérülékenységeket megelőző, biztonságos űrlapellenőrzést
- **Létrehozni** reszponzív felhasználói felületeket egyértelmű visszajelzésekkel és útmutatással
- **Hibát keresni** összetett űrlap-interakciókban a böngésző fejlesztői eszközeivel és hálózati elemzéssel
- **Optimalizálni** az űrlapok teljesítményét hatékony adatkezelési és ellenőrzési stratégiákkal

**Elsajátított frontendfejlesztési fogalmak**:
- **Eseményvezérelt architektúra**: Felhasználói interakciók kezelése és válaszrendszerek
- **Aszinkron programozás**: Nem blokkoló szerverkommunikáció és hibakezelés
- **Adatellenőrzés**: Kliensoldali és szerveroldali biztonsági és integritási ellenőrzések
- **Felhasználóiélmény-tervezés**: Intuitív felületek, amelyek a siker felé terelik a felhasználókat
- **Akadálymentességi tervezés**: A különféle felhasználói igényeknek megfelelő inkluzív tervezés

**Következő szint**: Készen állsz arra, hogy megismerkedj a fejlett űrlapkönyvtárakkal, összetett ellenőrzési szabályokat valósíts meg, vagy vállalati szintű adatgyűjtő rendszereket építs!

🌟 **Teljesített eredmény**: Felépítettél egy teljes űrlapkezelő rendszert professzionális ellenőrzéssel, hibakezeléssel és felhasználóiélmény-mintákkal!

---



---

## GitHub Copilot Agent kihívás 🚀

Az Agent mód használatával teljesítsd a következő kihívást:

**Leírás:** Egészítsd ki a regisztrációs űrlapot átfogó, kliensoldali ellenőrzéssel és felhasználói visszajelzésekkel. Ezzel a kihívással gyakorolhatod az űrlapok ellenőrzését, a hibakezelést és a felhasználói élmény javítását interaktív visszajelzésekkel.

**Feladat:** Hozz létre egy teljes űrlapellenőrző rendszert a regisztrációs űrlaphoz, amely a következőket tartalmazza: 1) Valós idejű visszajelzés az egyes mezők ellenőrzéséről gépelés közben, 2) Egyéni ellenőrzési üzenetek, amelyek minden beviteli mező alatt jelennek meg, 3) Jelszó-megerősítő mező egyezésellenőrzéssel, 4) Vizuális jelzések (például zöld pipák az érvényes mezőknél és piros figyelmeztetések az érvényteleneknél), 5) Egy küldés gomb, amely csak akkor válik aktívvá, ha minden ellenőrzés sikeres. Használj HTML5-ös ellenőrzési attribútumokat, CSS-t az ellenőrzési állapotok stílusozásához, és JavaScriptet az interaktív működéshez.

Tudj meg többet az [ügynöki módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Jeleníts meg hibaüzenetet a HTML-ben, ha a felhasználó már létezik.

Íme egy példa arra, hogyan nézhet ki a végleges bejelentkezési oldal egy kis stílusozás után:

![A bejelentkezési oldal képernyőképe a CSS-stílusok hozzáadása után](../../../../translated_images/hu/result.96ef01f607bf856a.webp)

## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/44)

## Áttekintés és önálló tanulás

A fejlesztők rendkívül kreatív megoldásokat találtak az űrlapok összeállítására, különösen az ellenőrzési stratégiák terén. Ismerj meg különböző űrlapfolyamatokat a [CodePen](https://codepen.io) böngészésével; találsz érdekes és inspiráló űrlapokat?

## Feladat

[Stílusozd a banki alkalmazásodat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->