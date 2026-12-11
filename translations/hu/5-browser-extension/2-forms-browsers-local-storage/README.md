# Böngészőbővítmény-projekt, 2. rész: API-hívás és a helyi tárhely használata

```mermaid
journey
    title Your API Integration & Storage Journey
    section Foundation
      Setup DOM references: 3: Student
      Add event listeners: 4: Student
      Handle form submission: 4: Student
    section Data Management
      Implement local storage: 4: Student
      Build API calls: 5: Student
      Handle async operations: 5: Student
    section User Experience
      Add error handling: 5: Student
      Create loading states: 4: Student
      Polish interactions: 5: Student
```

## Előadás előtti kvíz

[Előadás előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/25)

## Bevezetés

Emlékszel arra a böngészőbővítményre, amelynek az építésébe belekezdtél? Jelenleg van egy mutatós űrlapod, de lényegében még statikus. Ma életre keltjük: valódi adatokhoz kapcsoljuk, és memóriát adunk neki.

Gondolj az Apollo-küldetés irányítóközpontjának számítógépeire – nem csupán rögzített információkat jelenítettek meg. Folyamatosan kommunikáltak az űrhajókkal, telemetriai adatokkal frissültek, és megjegyezték a küldetés kritikus paramétereit. Ma ilyen dinamikus működést építünk. A bővítményed csatlakozik az internethez, valódi környezeti adatokat kér le, és legközelebbre is megjegyzi a beállításaidat.

Az API-integráció bonyolultnak hangozhat, de valójában csak azt tanítjuk meg a kódodnak, hogyan kommunikáljon más szolgáltatásokkal. Akár időjárási adatokat, közösségimédia-hírfolyamokat vagy – ahogy ma tesszük – szénlábnyommal kapcsolatos információkat kérsz le, a lényeg minden esetben digitális kapcsolatok létrehozása. Azt is megvizsgáljuk, hogyan őrizhetnek meg információkat a böngészők – hasonlóan ahhoz, ahogy a könyvtárak katalóguscédulákkal tartották számon, melyik könyv hová tartozik.

A lecke végére olyan böngészőbővítményed lesz, amely valódi adatokat kér le, tárolja a felhasználói beállításokat, és zökkenőmentes élményt nyújt. Vágjunk bele!

```mermaid
mindmap
  root((Dynamic Extensions))
    DOM Manipulation
      Element Selection
      Event Handling
      State Management
      UI Updates
    Local Storage
      Data Persistence
      Key-Value Pairs
      Session Management
      User Preferences
    API Integration
      HTTP Requests
      URL Building
      Data Parsing
      Error Handling
    Async Programming
      Promises
      Async/Await
      Error Catching
      Non-blocking Code
    User Experience
      Loading States
      Error Messages
      Smooth Transitions
      Data Validation
```

✅ Kövesd a megfelelő fájlokban a számozott részeket, hogy tudd, hová kell elhelyezned a kódot

## A bővítményben kezelendő elemek beállítása

Mielőtt a JavaScripted kezelni tudná a felületet, hivatkozásokat kell kapnia a megfelelő HTML-elemekre. Képzeld el úgy, mintha egy távcsövet meghatározott csillagokra kellene irányítani – mielőtt Galileo megvizsgálhatta volna a Jupiter holdjait, előbb meg kellett találnia és fókuszba kellett állítania magát a Jupitert.

A `index.js` fájlban létrehozunk `const` változókat, amelyek hivatkozásokat tárolnak az összes fontos űrlapelemre. Ez ahhoz hasonlít, ahogy a tudósok felcímkézik a felszerelésüket: nem kell minden alkalommal az egész laboratóriumban keresgélniük, közvetlenül elérhetik, amire szükségük van.

```mermaid
flowchart LR
    A[JavaScript Code] --> B[document.querySelector]
    B --> C[CSS Selectors]
    C --> D[HTML Elements]
    
    D --> E[".form-data"]
    D --> F[".region-name"]
    D --> H[".loading"]
    D --> I[".errors"]
    D --> J[".result-container"]
    
    E --> K[Form Element]
    F --> L[Input Field]
    H --> N[UI Element]
    I --> O[UI Element]
    J --> P[UI Element]
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style K fill:#fff3e0
    style L fill:#fff3e0
```

```javascript
// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');
```

**A kód a következőket végzi:**
- **Rögzíti az** űrlapelemeket a `document.querySelector()` CSS-osztálykijelölők használatával
- **Létrehoz** egy hivatkozást az irányítószámkörzet mezőjére
- **Kapcsolatot létesít** a szén-dioxid-kibocsátási adatok eredményét megjelenítő elemekkel
- **Beállítja** a felületi elemek – például a betöltésjelzők és hibaüzenetek – elérését
- **Eltárolja** az egyes elemekre mutató hivatkozásokat egy `const` változóban, hogy a kódodban könnyen újra felhasználhasd őket

## Eseményfigyelők hozzáadása

Most elérjük, hogy a bővítményed reagáljon a felhasználói műveletekre. Az eseményfigyelők segítségével követi a kódod a felhasználói interakciókat. Gondolj rájuk úgy, mint a régi telefonközpontok kezelőire: figyelték a bejövő hívásokat, és összekapcsolták a megfelelő áramköröket, amikor valaki kapcsolatot akart létesíteni.

```mermaid
sequenceDiagram
    participant User
    participant Form
    participant JavaScript
    participant API
    participant Storage
    
    User->>Form: Fills out postcode area
    User->>Form: Clicks submit
    Form->>JavaScript: Triggers submit event
    JavaScript->>JavaScript: handleSubmit(e)
    JavaScript->>Storage: Save user preferences
    JavaScript->>API: Fetch carbon data
    API->>JavaScript: Returns data
    JavaScript->>Form: Update UI with results
    
    User->>Form: Clicks clear button
    Form->>JavaScript: Triggers click event
    JavaScript->>Storage: Clear saved data
    JavaScript->>Form: Reset to initial state
```

```javascript
form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));
init();
```

**Ezeknek a fogalmaknak a megértése:**
- **Egy** beküldési eseményfigyelőt kapcsol az űrlaphoz, amely akkor aktiválódik, amikor a felhasználók megnyomják az Entert vagy a beküldés gombra kattintanak
- **Egy** kattintási eseményfigyelőt kapcsol a törlés gombhoz, amellyel visszaállítható az űrlap
- **Továbbadja** az eseményobjektumot `(e)` a kezelőfüggvényeknek a további vezérlés érdekében
- **Meghívja** a `init()` függvényt, hogy azonnal beállítsa a bővítmény kezdeti állapotát

✅ Figyeld meg az itt használt rövidített nyílfüggvény-szintaxist. Ez a modern JavaScript-megoldás letisztultabb a hagyományos függvénykifejezéseknél, de mindkettő ugyanúgy működik!

### 🔄 **Tanulási ellenőrzőpont**
**Az eseménykezelés megértése**: Az inicializálás előtt győződj meg róla, hogy tudod:
- ✅ El tudod magyarázni, hogyan `addEventListener` kapcsolja össze a felhasználói műveleteket a JavaScript-függvényekkel
- ✅ Megérted, miért adjuk át az eseményobjektumot `(e)` a kezelőfüggvényeknek
- ✅ Felismered a különbséget a `submit` és a `click` események között
- ✅ El tudod mondani, mikor fut le a `init()` függvény, és miért

**Gyors önellenőrzés**: Mi történne, ha elfelejtenéd a `e.preventDefault()` űrlapbeküldéskor?
*Válasz: Az oldal újratöltődne, elveszne az összes JavaScript-állapot, és megszakadna a felhasználói élmény*

## Az inicializáló és a visszaállító függvények létrehozása

Hozzuk létre a bővítményed inicializálási logikáját. A `init()` függvény olyan, mint egy hajó navigációs rendszere, amely ellenőrzi a műszereit: meghatározza az aktuális állapotot, és ennek megfelelően módosítja a felületet. Megnézi, hogy valaki használta-e már a bővítményt, és betölti a korábbi beállításokat.

A `reset()` függvény újrakezdési lehetőséget ad a felhasználóknak – ahhoz hasonlóan, ahogy a tudósok két kísérlet között visszaállítják a műszereiket, hogy tiszta adatokkal dolgozhassanak.

```javascript
function init() {
	// Check if the user has already saved a postcode area
	const storedRegion = localStorage.getItem('regionName');

	// Set extension icon to generic green (placeholder for future lesson)
	// TODO: Implement icon update in next lesson

	if (storedRegion === null) {
		// First-time user: show the setup form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		// Returning user: load their saved data automatically
		displayCarbonUsage(storedRegion);
		results.style.display = 'none';
		form.style.display = 'none';
		clearBtn.style.display = 'block';
	}
}

function reset(e) {
	e.preventDefault();
	// Clear stored region to allow user to choose a new location
	localStorage.removeItem('regionName');
	// Restart the initialization process
	init();
}
```

**A történtek részletesen:**
- **Lekéri** a böngésző helyi tárhelyén tárolt irányítószámkörzetet
- **Ellenőrzi** hogy először használja-e valaki a bővítményt (még nincs tárolva semmi) vagy visszatérő felhasználóról van-e szó
- **Megjeleníti** az új felhasználóknak a beállítási űrlapot, és elrejti a többi felületi elemet
- **Betölti** a visszatérő felhasználók mentett adatait, és megjeleníti a visszaállítási lehetőséget
- **Kezeli** a felhasználói felület állapotát az elérhető adatok alapján

**Fontos tudnivalók a Local Storage-ról:**
- **Megőrzi** az adatokat a böngésző-munkamenetek között (a munkamenet-tárolótól eltérően)
- **Az adatokat** kulcs-érték párokként tárolja, a `getItem()` és a `setItem()`
- **Értékkel tér vissza** `null` ha az adott kulcshoz nem tartozik adat
- **Egyszerű módot kínál** a felhasználói beállítások és preferenciák megjegyzésére

> 💡 **A böngésző tárhelyének megértése**: [A LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) olyan, mintha tartós memóriát adnál a bővítményednek. Gondolj arra, hogyan tárolta az ókori alexandriai könyvtár a tekercseket: az információ akkor is elérhető maradt, amikor a tudósok távoztak, majd visszatértek.
>
> **Fő jellemzők:**
> - **Megőrzi** az adatokat még a böngésző bezárása után is
> - **Túléli** a számítógép újraindítását és a böngésző összeomlását
> - **Jelentős tárhelyet biztosít** a felhasználói beállítások számára
> - **Azonnali hozzáférést kínál** hálózati késleltetés nélkül

> **Fontos megjegyzés**: A böngészőbővítményed saját, elkülönített helyi tárhellyel rendelkezik, amely különálló a hagyományos weboldalakétól. Ez biztonságot nyújt, és megelőzi a más webhelyekkel való ütközéseket.

A tárolt adatokat a böngésző fejlesztői eszközeinek megnyitásával tekintheted meg (F12), majd lépj az **Alkalmazás** lapra, és nyisd le a **Local Storage** szakaszt.

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Extension starts
    CheckStorage --> FirstTime: No stored data
    CheckStorage --> Returning: Data found
    
    FirstTime --> ShowForm: Display setup form
    ShowForm --> UserInput: User enters data
    UserInput --> SaveData: Store in localStorage
    SaveData --> FetchAPI: Get carbon data
    
    Returning --> LoadData: Read from localStorage
    LoadData --> FetchAPI: Get carbon data
    
    FetchAPI --> ShowResults: Display data
    ShowResults --> UserAction: User interacts
    
    UserAction --> Reset: Clear button clicked
    UserAction --> ShowResults: View data
    
    Reset --> ClearStorage: Remove saved data
    ClearStorage --> FirstTime: Back to setup
```

A beküldés után `SW1A`a **Local Storage** szakaszban egy bejegyzés jelenik meg a bővítményedhez:

| Kulcs | Érték |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Biztonsági megfontolás**: Az irányítószámkörzet nem titkos adat, ezért a LocalStorage megfelelő hely a tárolására. Sok API-nak viszont API-kulcsra van szüksége, a weboldalon futó JavaScript pedig bármikor kiolvashatja a LocalStorage tartalmát. A valódi alkalmazások a kulcsokat és más hitelesítő adatokat biztonságos, szerveroldali tárhelyen tárolják.

## Űrlapbeküldés kezelése

Most azt kezeljük, mi történjen az űrlap beküldésekor. Alapértelmezés szerint a böngészők újratöltik az oldalt az űrlap beküldésekor, de ezt a működést felülbíráljuk, hogy gördülékenyebb élményt nyújtsunk.

Ez a megközelítés ahhoz hasonlít, ahogyan az irányítóközpont kezeli az űrhajókkal folytatott kommunikációt: minden egyes üzenetváltásnál a teljes rendszer újraindítása helyett folyamatosan működnek, miközben feldolgozzák az új információkat.

Hozz létre egy függvényt, amely elkapja az űrlapbeküldési eseményt, és kinyeri a felhasználó által megadott értéket:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**A fenti kódban:**
- **Megakadályozza** az alapértelmezett űrlapbeküldési működést, amely frissítené az oldalt
- **Megtisztítja** az irányítószámkörzet mezőjének értékét: `trim()` eltávolítja a fölösleges szóközöket, és `toUpperCase()` nagybetűssé alakítja a betűket
- **Továbbadja** az űrlap adatait a `setUpUser()` feldolgozó függvénynek
- **Megőrzi** az egyoldalas alkalmazás működését az oldal újratöltésének elkerülésével

✅ Ne feledd, hogy a HTML-űrlap mezői tartalmazzák a `required` attribútumot, így a böngésző automatikusan ellenőrzi, hogy a felhasználó beírta-e az irányítószámkörzetet, mielőtt ez a függvény lefut.

## Felhasználói beállítások megadása

A `setUpUser` függvény feladata a felhasználó irányítószámkörzetének mentése és az első API-hívás kezdeményezése. Ez zökkenőmentes átmenetet teremt a beállítások megadása és az eredmények megjelenítése között.

```javascript
function setUpUser(regionName) {
	// Save the postcode area for future sessions
	localStorage.setItem('regionName', regionName);
	
	// Update UI to show loading state
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	
	// Fetch carbon usage data for that area
	displayCarbonUsage(regionName);
}
```

**Lépésről lépésre a következő történik:**
- **Elmenti** az irányítószámkörzetet a helyi tárhelyre későbbi felhasználásra
- **Megjelenít** egy betöltésjelzőt, hogy tájékoztassa a felhasználókat az adatok lekéréséről
- **Töröl** minden korábbi hibaüzenetet a megjelenítőről
- **Láthatóvá teszi** a törlés gombot, amellyel a felhasználók később visszaállíthatják a beállításaikat
- **Kezdeményezi** a valódi szén-dioxid-kibocsátási adatok lekérésére szolgáló API-hívást

Ez a függvény gördülékeny felhasználói élményt teremt azáltal, hogy egyetlen összehangolt műveletben kezeli az adatok megőrzését és a felhasználói felület frissítését.

## A szén-dioxid-kibocsátási adatok megjelenítése

Most API-kon keresztül külső adatforrásokhoz kapcsoljuk a bővítményedet. Így az önálló eszközből olyanná válik, amely valós idejű információkat érhet el az internet minden részéről.

**Az API-k megértése**

[Az API-k](https://developer.mozilla.org/en-US/docs/Glossary/API) teszik lehetővé a különböző alkalmazások közötti kommunikációt. Gondolj rájuk úgy, mint a 19. században távoli városokat összekötő távíróhálózatra: a kezelők kéréseket küldtek távoli állomásoknak, majd választ kaptak a kért információkkal. Valahányszor megnézed a közösségi médiát, kérdést teszel fel egy hangasszisztensnek vagy ételkiszállító alkalmazást használsz, az API-k segítik ezeket az adatcseréket.

```mermaid
flowchart TD
    A[Your Extension] --> B[HTTP Request]
    B --> C[Carbon Intensity API]
    C --> D{Valid Request?}
    D -->|Yes| E[Query Database]
    D -->|No| F[Return Error]
    E --> G[Carbon Data]
    G --> H[JSON Response]
    H --> I[Your Extension]
    F --> I
    I --> J[Update UI]
    
    subgraph "API Request"
        K["Path: /regional/postcode/SW1A"]
        L["Header: Accept: application/json"]
        M[Method: GET]
    end
    
    subgraph "API Response"
        N[Carbon Intensity]
        O[Generation Mix]
        P[Time Period]
    end
    
    style C fill:#e8f5e8
    style G fill:#fff3e0
    style I fill:#e1f5fe
```

**Fontos tudnivalók a REST API-król:**
- **A REST** a „Representational State Transfer” (reprezentációs állapotátvitel) rövidítése
- **Szabványos HTTP-metódusokat használ** szabványos HTTP-metódusokat (GET, POST, PUT, DELETE) az adatokkal való műveletekhez
- **Kiszámítható formátumú adatokat ad vissza** jellemzően JSON formátumban
- **Egységes, URL-alapú végpontokat biztosít** a különböző típusú kérésekhez

✅ Az általunk használt [Carbon Intensity API-t](https://carbon-intensity.github.io/api-definitions/) Nagy-Britannia Nemzeti Energiarendszer-üzemeltetője működteti (NESO). Ingyenesen használható, nem igényel API-kulcsot, és megadja Nagy-Britannia egyes régióinak szén-dioxid-intenzitását, valamint az elektromos áram előállításához használt energiahordozók összetételét; az adatokat félóránként frissítik. Ez segít a felhasználóknak megérteni az áramfogyasztásuk környezeti hatását!

> 💡 **Az aszinkron JavaScript megértése**: Az [`async` kulcsszó](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) lehetővé teszi, hogy a kódod egyszerre több műveletet kezeljen. Amikor adatot kérsz egy szervertől, nem szeretnéd, hogy az egész bővítmény lefagyjon – ez olyan lenne, mintha a légiforgalmi irányítás minden tevékenységet leállítana, amíg választ vár egy repülőgéptől.
>
> **Fő előnyök:**
> - **Működőképesen tartja** a bővítményt az adatok betöltése közben
> - **Lehetővé teszi** hogy hálózati kérések alatt is futhasson a többi kód
> - **Javítja** a kód olvashatóságát a hagyományos visszahívási mintákhoz képest
> - **Lehetővé teszi** a hálózati problémák elegáns kezelését

Íme egy rövid videó erről: `async`:

[![Async és Await az ígéretek kezeléséhez](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 Kattints a fenti képre az async és az/await használatáról szóló videóért.

### 🔄 **Tanulási ellenőrzőpont**
**Az aszinkron programozás megértése**: Az API-függvény részletes vizsgálata előtt ellenőrizd, hogy érted-e a következőket:
- ✅ Miért használjuk a `async/await` megoldást a teljes bővítmény blokkolása helyett
- ✅ Hogyan kezelik a `try/catch` blokkok a hálózati hibákat
- ✅ A szinkron és az aszinkron műveletek közötti különbség
- ✅ Miért hiúsulhatnak meg az API-hívások, és hogyan kezeljük ezeket a hibákat

**Kapcsolat a való világgal**: Gondolj a mindennapokban előforduló aszinkron példákra:
- **Ételrendelés**: Nem várakozol a konyha mellett – kapsz egy nyugtát, és közben más teendőiddel foglalkozol
- **E-mailek küldése**: Az e-mail-alkalmazásod nem fagy le küldés közben – további leveleket is megírhatsz
- **Weboldalak betöltése**: A képek fokozatosan töltődnek be, miközben te már olvashatod a szöveget

**Az API-kérés folyamata**:
```mermaid
sequenceDiagram
    participant Ext as Extension
    participant API as Carbon Intensity API
    participant DB as Database
    
    Ext->>API: GET /regional/postcode/SW1A
    API->>API: Look up the region for SW1A
    API->>DB: Query carbon data
    DB->>API: Return data
    API->>Ext: JSON response
    Ext->>Ext: Update UI
```

Hozd létre a szén-dioxid-kibocsátási adatok lekérésére és megjelenítésére szolgáló függvényt:

```javascript
// Modern fetch API approach (no external dependencies needed)
async function displayCarbonUsage(regionName) {
	try {
		// Fetch carbon intensity data for the postcode area (no API key needed)
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		// Check if the API request was successful
		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		// The region and its latest reading are the first items in two arrays
		const regionData = data.data[0];
		const reading = regionData.data[0];

		const carbonIntensity = reading.intensity.forecast;
		// Add up the share of electricity made from gas and coal
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		// Update the user interface with fetched data
		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';

		// TODO: calculateColor(carbonIntensity) - implement in next lesson

	} catch (error) {
		console.error('Error fetching carbon data:', error);
		
		// Show user-friendly error message
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
}
```

Íme egy példa arra a JSON-adatra, amelyet az API küldött vissza `SW1A` 2026. december 9-én. Az értékek félóránként változnak:

```json
{
  "data": [
    {
      "regionid": 13,
      "dnoregion": "UKPN London",
      "shortname": "London",
      "postcode": "SW1A",
      "data": [
        {
          "from": "2026-12-09T13:00Z",
          "to": "2026-12-09T13:30Z",
          "intensity": { "forecast": 224, "index": "high" },
          "generationmix": [
            { "fuel": "biomass", "perc": 4.4 },
            { "fuel": "coal", "perc": 0 },
            { "fuel": "imports", "perc": 6.2 },
            { "fuel": "gas", "perc": 48.1 },
            { "fuel": "nuclear", "perc": 8.7 },
            { "fuel": "other", "perc": 0 },
            { "fuel": "hydro", "perc": 0.1 },
            { "fuel": "solar", "perc": 4.3 },
            { "fuel": "wind", "perc": 28.2 }
          ]
        }
      ]
    }
  ]
}
```

A földgáz és a szén együtt 48,1%-ot tesz ki, ezért a bővítmény 48,10% fosszilis tüzelőanyagot jelez London esetében. A `index` az API saját értékelése, a „nagyon alacsony” és a „nagyon magas” közötti skálán.

**A történtek részletesen:**
- **A modern** használja `fetch()` API-t, külső könyvtárak – például az Axios – helyett, így a kód letisztultabb, és nem igényel függőségeket
- **Megvalósítja** a megfelelő hibavizsgálatot a `response.ok` segítségével, hogy korán felismerje az API-hibákat
- **Kezeli** az aszinkron műveleteket a `async/await` használatával, így a kód folyamata olvashatóbb
- **Összeállítja** az irányítószámkörzetből a kérés URL-jét egy sablonsztring segítségével, a `encodeURIComponent()` használatával, hogy az érték biztonságosan szerepelhessen az URL-ben
- **Feldolgozza** a JSON-választ, és kinyeri belőle a szén-dioxid-intenzitásra vonatkozó adatokat
- **Összeadja** a földgáz és a szén arányát az energiatermelési összetételben a `filter()` és a `reduce()`
- **Frissít** több felületi elemet formázott környezeti adatokkal
- **Felhasználóbarát hibaüzeneteket jelenít meg** ha az API-hívások meghiúsulnak

**A bemutatott modern JavaScript fontos fogalmai:**
- **Sablonsztringek** a `${}` szintaxissal a karakterláncok egyszerű formázásához
- **Hibakezelés** try és/catch blokkokkal a robusztus alkalmazásokért
- **Az async/await** minta a hálózati kérések gördülékeny kezelésére
- **Tömbmetódusok** például a `filter()` és a `reduce()` adatlisták kezeléséhez
- **Metódusláncolás** több DOM-módosításhoz

✅ Ez a függvény számos fontos webfejlesztési fogalmat mutat be: kommunikációt külső szerverekkel, adatfeldolgozást, felületek frissítését és a hibák megfelelő kezelését. Ezek olyan alapvető készségek, amelyeket a profi fejlesztők rendszeresen használnak.

```mermaid
flowchart TD
    A[Start API Call] --> B[Fetch Request]
    B --> C{Network Success?}
    C -->|No| D[Network Error]
    C -->|Yes| E{Response OK?}
    E -->|No| F[API Error]
    E -->|Yes| G[Parse JSON]
    G --> H{Valid Data?}
    H -->|No| I[Data Error]
    H -->|Yes| J[Update UI]
    
    D --> K[Show Error Message]
    F --> K
    I --> K
    J --> L[Hide Loading]
    K --> L
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style K fill:#ffebee
    style L fill:#f3e5f5
```

### 🔄 **Pedagógiai ellenőrzőpont**
**A teljes rendszer megértése**: Ellenőrizd, hogy átlátod-e a teljes folyamatot:
- ✅ Hogyan teszik lehetővé a DOM-hivatkozások, hogy a JavaScript vezérelje a felületet
- ✅ Miért biztosít állandóságot a local storage a böngésző-munkamenetek között
- ✅ Hogyan teszi lehetővé az async/await az API-hívásokat anélkül, hogy lefagyna a bővítmény
- ✅ Mi történik, ha az API-hívások sikertelenek, és hogyan kezeljük a hibákat
- ✅ Miért része a felhasználói élménynek a betöltési állapotok és hibaüzenetek megjelenítése

🎉 **Amit elértél:** Létrehoztál egy böngészőbővítményt, amely:
- **Kapcsolódik** az internethez, és valós környezeti adatokat kér le
- **Megőrzi** a felhasználói beállításokat a munkamenetek között
- **Kezeli** a hibákat, ahelyett hogy összeomlana
- **Biztosít** zökkenőmentes, professzionális felhasználói élményt

Teszteld a munkádat a futtatásával `npm run build` majd frissítsd a böngészőben a bővítményt. Most már van egy működő karbonlábnyom-követőd. A következő leckében dinamikus ikonfunkciót adunk hozzá a bővítmény teljessé tételéhez.

---

## GitHub Copilot Agent kihívás 🚀

Az Agent mód használatával oldd meg a következő kihívást:

**Leírás:** Bővítsd a böngészőbővítményt a hibakezelés továbbfejlesztésével és a felhasználói élmény javításával. Ezzel a kihívással gyakorolhatod az API-k, a helyi tárhely és a DOM-manipuláció használatát modern JavaScript-mintákkal.

**Utasítás:** Készítsd el a displayCarbonUsage függvény továbbfejlesztett változatát, amely tartalmazza a következőket: 1) újrapróbálkozási mechanizmus sikertelen API-hívásokhoz, exponenciális várakozással, 2) a régiókód ellenőrzése az API-hívás előtt, 3) betöltési animáció folyamatjelzőkkel, 4) az API-válaszok gyorsítótárazása localStorage-ban lejárati időbélyegekkel (30 perces gyorsítótár), valamint 5) egy funkció, amely megjeleníti a korábbi API-hívások előzményeit. Egészítsd ki megfelelő, TypeScript-stílusú JSDoc-megjegyzésekkel, amelyek dokumentálják az összes függvényparamétert és visszatérési típust.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Bővítsd az API-kkal kapcsolatos ismereteidet a webfejlesztéshez elérhető, böngészőalapú API-k széles választékának felfedezésével. Válassz egyet ezek közül a böngésző-API-k közül, és készíts egy kis bemutatót:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - A felhasználó aktuális helyzetének lekérése
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Asztali értesítések küldése
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Interaktív, húzással kezelhető felületek létrehozása
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Fejlett helyi tárolási technikák
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Az XMLHttpRequest modern alternatívája

**Megfontolandó kutatási kérdések:**
- Milyen valós problémákat old meg ez az API?
- Hogyan kezeli az API a hibákat és a szélsőséges eseteket?
- Milyen biztonsági szempontokat kell figyelembe venni az API használatakor?
- Milyen széles körben támogatják ezt az API-t a különböző böngészők?

A kutatás után határozd meg, milyen jellemzőktől lesz egy API fejlesztőbarát és megbízható.

## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/26)

## Áttekintés és önálló tanulás

Ebben a leckében a LocalStorage-ról és az API-król tanultál, amelyek mindkettő nagyon hasznosak a professzionális webfejlesztők számára. El tudod képzelni, hogyan működik együtt ez a két dolog? Gondold át, hogyan építenél fel egy olyan webhelyet, amely olyan elemeket tárol, amelyeket egy API használ majd fel.

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a DevTools Application lapját, és fedezd fel bármely webhely localStorage-tárhelyét
- [ ] Készíts egy egyszerű HTML-űrlapot, és teszteld a böngészőben az űrlapellenőrzést
- [ ] Próbálj adatokat tárolni és lekérni a böngésző konzoljában a localStorage használatával
- [ ] Vizsgáld meg a Network lap használatával az elküldött űrlapadatokat

### 🎯 **Amit ezen az órán elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és értsd meg az űrlapkezelés alapelveit
- [ ] Készíts olyan böngészőbővítmény-űrlapot, amely menti a felhasználói beállításokat
- [ ] Valósíts meg kliensoldali űrlapellenőrzést hasznos hibaüzenetekkel
- [ ] Gyakorold a chrome.storage API használatát a bővítményadatok megőrzésére
- [ ] Készíts olyan felhasználói felületet, amely reagál a mentett felhasználói beállításokra

### 📅 **Egyhetes bővítményfejlesztési terved**
- [ ] Készíts teljes funkcionalitású böngészőbővítményt űrlapfunkciókkal
- [ ] Sajátítsd el a különböző tárolási lehetőségeket: local, sync és session storage
- [ ] Valósíts meg fejlett űrlapfunkciókat, például automatikus kiegészítést és ellenőrzést
- [ ] Adj hozzá importálási/és exportálási funkciókat a felhasználói adatokhoz
- [ ] Alaposan teszteld a bővítményt különböző böngészőkben
- [ ] Finomítsd a bővítmény felhasználói élményét és hibakezelését

### 🌟 **Egy hónapos terv a webes API-k mesteri elsajátításához**
- [ ] Készíts összetett alkalmazásokat különféle böngészőtárolási API-k használatával
- [ ] Ismerd meg az offline működést előtérbe helyező fejlesztési mintákat
- [ ] Járulj hozzá az adatmegőrzéssel foglalkozó nyílt forráskódú projektekhez
- [ ] Sajátítsd el az adatvédelem-központú fejlesztést és a GDPR-megfelelést
- [ ] Készíts újrafelhasználható könyvtárakat az űrlapkezeléshez és az adatkezeléshez
- [ ] Oszd meg a webes API-kkal és a bővítményfejlesztéssel kapcsolatos tudásodat

## 🎯 A bővítményfejlesztési készségeid fejlődésének ütemterve

```mermaid
timeline
    title API Integration & Storage Learning Progression
    
    section DOM Fundamentals (15 minutes)
        Element References: querySelector mastery
                          : Event listener setup
                          : State management basics
        
    section Local Storage (20 minutes)
        Data Persistence: Key-value storage
                        : Session management
                        : User preference handling
                        : Storage inspection tools
        
    section Form Handling (25 minutes)
        User Input: Form validation
                  : Event prevention
                  : Data extraction
                  : UI state transitions
        
    section API Integration (35 minutes)
        External Communication: HTTP requests
                              : Building request URLs
                              : JSON data parsing
                              : Response handling
        
    section Async Programming (40 minutes)
        Modern JavaScript: Promise handling
                         : Async/await patterns
                         : Error management
                         : Non-blocking operations
        
    section Error Handling (30 minutes)
        Robust Applications: Try/catch blocks
                           : User-friendly messages
                           : Graceful degradation
                           : Debugging techniques
        
    section Advanced Patterns (1 week)
        Professional Development: Caching strategies
                                : Rate limiting
                                : Retry mechanisms
                                : Performance optimization
        
    section Production Skills (1 month)
        Enterprise Features: Security best practices
                           : API versioning
                           : Monitoring & logging
                           : Scalable architecture
```

### 🛠️ A teljes körű fejlesztői eszköztárad összefoglalója

A lecke elvégzése után már rendelkezel a következőkkel:
- **DOM-ismeretek**: Elemek pontos megkeresése és módosítása
- **Tárolási szakértelem**: Tartós adatkezelés localStorage használatával
- **API-integráció**: Valós idejű adatlekérés és JSON-elemzés
- **Aszinkron programozás**: Nem blokkoló műveletek modern JavaScripttel
- **Hibakezelés**: Robusztus alkalmazások, amelyek megfelelően kezelik a hibákat
- **Felhasználói élmény**: Betöltési állapotok, ellenőrzés és gördülékeny interakciók
- **Modern minták**: fetch API, async/await és ES6+-funkciók

**Megszerzett szakmai készségek**: Az alábbi területeken használt mintákat valósítottál meg:
- **Webalkalmazások**: Egyoldalas alkalmazások külső adatforrásokkal
- **Mobilfejlesztés**: API-vezérelt alkalmazások offline képességekkel
- **Asztali szoftverek**: Electron-alkalmazások tartós tárhellyel
- **Vállalati rendszerek**: Hitelesítés, gyorsítótárazás és hibakezelés
- **Modern keretrendszerek**: React/Vue/Angular adatkezelési minták

**Következő lépés**: Készen állsz a fejlettebb témák felfedezésére, például a gyorsítótárazási stratégiákra, a valós idejű WebSocket-kapcsolatokra vagy az összetett állapotkezelésre!

## Feladat

[Használj egy API-t](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->