# Projekt rozšíření prohlížeče, část 2: volání API a použití místního úložiště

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

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/25)

## Úvod

Vzpomínáte si na rozšíření prohlížeče, které jste začali vytvářet? Zatím máte pěkně vypadající formulář, ale v podstatě je statický. Dnes ho oživíme tím, že ho připojíme ke skutečným datům a přidáme mu paměť.

Představte si počítače řídicího střediska mise Apollo – nezobrazovaly jen neměnné informace. Neustále komunikovaly s kosmickými loděmi, aktualizovaly telemetrická data a uchovávaly důležité parametry mise. Právě takové dynamické chování dnes vytvoříme. Vaše rozšíření se připojí k internetu, získá skutečná data o životním prostředí a zapamatuje si vaše nastavení pro příště.

Integrace API může znít složitě, ale ve skutečnosti jde jen o to naučit kód komunikovat s dalšími službami. Ať už načítáte údaje o počasí, příspěvky ze sociálních sítí nebo informace o uhlíkové stopě, jako dnes, vždy jde o navázání těchto digitálních spojení. Podíváme se také na to, jak prohlížeče uchovávají informace – podobně jako knihovny používaly katalogy lístků k zapamatování, kam patří knihy.

Na konci této lekce budete mít rozšíření prohlížeče, které načítá skutečná data, ukládá uživatelské předvolby a nabízí plynulé používání. Pusťme se do toho!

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

✅ Podle číselných označení v příslušných souborech zjistěte, kam vložit kód

## Připravte prvky, se kterými bude rozšíření pracovat

Než může JavaScript pracovat s rozhraním, potřebuje odkazy na konkrétní prvky HTML. Představte si dalekohled, který je třeba namířit na konkrétní hvězdy – než mohl Galileo zkoumat Jupiterovy měsíce, musel nejprve najít a zaostřit na samotný Jupiter.

Ve svém `index.js` souboru vytvoříme `const` proměnné, které uchovají odkazy na jednotlivé důležité prvky formuláře. Je to podobné jako označování vědeckého vybavení – místo abyste pokaždé hledali v celé laboratoři, můžete přímo sáhnout po tom, co potřebujete.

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

**Co tento kód dělá:**
- **Získá** prvky formuláře pomocí `document.querySelector()` selektorů CSS tříd
- **Vytvoří** odkaz na vstupní pole pro oblast PSČ
- **Naváže** spojení s prvky zobrazujícími výsledky údajů o uhlíkové stopě
- **Zajistí** přístup k prvkům uživatelského rozhraní, jako jsou indikátory načítání a chybové zprávy
- **Uloží** odkaz na každý prvek do `const` proměnné, kterou lze snadno opakovaně použít v celém kódu

## Přidání posluchačů událostí

Teď zajistíme, aby vaše rozšíření reagovalo na akce uživatele. Posluchače událostí používá váš kód ke sledování interakcí uživatele. Představte si je jako operátory v prvních telefonních ústřednách – čekali na příchozí hovory a propojovali správné okruhy, když se někdo chtěl spojit.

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

**Vysvětlení těchto pojmů:**
- **Připojí** posluchač události odeslání k formuláři, který se spustí, když uživatel stiskne Enter nebo klikne na tlačítko Odeslat
- **Propojí** posluchač události kliknutí s tlačítkem pro vymazání, které resetuje formulář
- **Předá** objekt události `(e)` obslužným funkcím, aby měly větší kontrolu
- **Zavolá** funkci `init()` okamžitě a nastaví tak počáteční stav rozšíření

✅ Všimněte si zde použité zkrácené syntaxe šipkových funkcí. Tento moderní přístup k JavaScriptu je přehlednější než tradiční zápis funkcí, ale oba způsoby fungují stejně dobře!

### 🔄 **Pedagogická kontrola**
**Porozumění zpracování událostí**: Než přejdete k inicializaci, ujistěte se, že dokážete:
- ✅ Vysvětlit, jak `addEventListener` propojuje akce uživatele s funkcemi JavaScriptu
- ✅ Pochopit, proč předáváme objekt události `(e)` obslužným funkcím
- ✅ Rozpoznat rozdíl mezi `submit` a `click` událostmi
- ✅ Popsat, kdy se spustí funkce `init()` a proč

**Rychlý test pro sebe**: Co by se stalo, kdybyste při odeslání formuláře zapomněli `e.preventDefault()` ?
*Odpověď: Stránka by se znovu načetla, čímž by se ztratil veškerý stav JavaScriptu a přerušilo by se používání stránky*

## Vytvoření inicializační a resetovací funkce

Vytvořme inicializační logiku vašeho rozšíření. Funkce `init()` je jako navigační systém lodi, který kontroluje přístroje – zjišťuje aktuální stav a podle něj upravuje rozhraní. Kontroluje, zda už někdo vaše rozšíření použil, a načte jeho předchozí nastavení.

Funkce `reset()` umožňuje uživatelům začít znovu – podobně jako vědci před experimentem resetují své přístroje, aby měli čistá data.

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

**Co se zde děje:**
- **Načte** uloženou oblast PSČ z místního úložiště prohlížeče
- **Zkontroluje** zda jde o nového uživatele (zatím nejsou uložena žádná data) nebo o vracejícího se uživatele
- **Zobrazí** novým uživatelům úvodní formulář a skryje ostatní prvky rozhraní
- **Načte** vracejícím se uživatelům automaticky uložená data a zobrazí možnost resetování
- **Spravuje** stav uživatelského rozhraní podle dostupných dat

**Důležité informace o Local Storage:**
- **Uchovává** data mezi relacemi prohlížeče (na rozdíl od úložiště relace)
- **Ukládá** data ve dvojicích klíč–hodnota pomocí `getItem()` a `setItem()`
- **Vrací** `null` v případě, že pro daný klíč neexistují žádná data
- **Poskytuje** jednoduchý způsob, jak si zapamatovat uživatelské předvolby a nastavení

> 💡 **Informace o úložišti prohlížeče**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) je jako trvalá paměť pro vaše rozšíření. Představte si, jak starověká Alexandrijská knihovna uchovávala svitky – informace zůstaly dostupné, i když učenci odešli a později se vrátili.
>
> **Hlavní vlastnosti:**
> - **Uchovává** data i po zavření prohlížeče
> - **Přežije** restart počítače i pád prohlížeče
> - **Poskytuje** dostatek prostoru pro ukládání uživatelských předvoleb
> - **Nabízí** okamžitý přístup bez síťového zpoždění

> **Důležitá poznámka**: Rozšíření prohlížeče má vlastní izolované místní úložiště, oddělené od běžných webových stránek. To zvyšuje bezpečnost a předchází konfliktům s jinými weby.

Uložená data si můžete zobrazit otevřením vývojářských nástrojů prohlížeče (F12), přechodem na kartu **Aplikace** a rozbalením sekce **Místní úložiště** .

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

Po odeslání `SW1A`se v sekci **Místní úložiště** zobrazí jedna položka pro vaše rozšíření:

| Klíč | Hodnota |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Bezpečnostní upozornění**: Oblast PSČ není tajná, takže LocalStorage je pro její uložení vhodné. Mnoho rozhraní API však vyžaduje klíč API a každý JavaScript spuštěný na stránce může číst LocalStorage. Skutečné aplikace proto uchovávají klíče a další přihlašovací údaje v zabezpečeném úložišti na straně serveru.

## Zpracování odeslání formuláře

Teď se budeme věnovat tomu, co se stane, když někdo odešle váš formulář. Prohlížeče při odeslání formuláře ve výchozím nastavení znovu načtou stránku, ale tomuto chování zabráníme a zajistíme plynulejší používání.

Tento přístup připomíná způsob, jakým řídicí středisko zpracovává komunikaci s kosmickými loděmi – místo resetování celého systému při každém přenosu se systém nepřetržitě používá a zároveň zpracovává nové informace.

Vytvořte funkci, která zachytí událost odeslání formuláře a získá vstup uživatele:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**V uvedeném kódu jsme:**
- **Zabránili** výchozímu chování při odeslání formuláře, které by obnovilo stránku
- **Upravili** hodnotu pole pro oblast PSČ: `trim()` odstranili přebytečné mezery a `toUpperCase()` změnili písmena na velká
- **Předali** data formuláře funkci `setUpUser()` ke zpracování
- **Zachovali** chování jednostránkové aplikace tím, že jsme zabránili opětovnému načtení stránky

✅ Nezapomeňte, že pole formuláře HTML obsahují atribut `required` , takže prohlížeč automaticky zkontroluje, zda uživatel zadal oblast PSČ, než se tato funkce spustí.

## Nastavení uživatelských předvoleb

Funkce `setUpUser` uloží oblast PSČ uživatele a spustí první volání API. Tím se zajistí plynulý přechod od nastavení k zobrazení výsledků.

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

**Co se děje krok za krokem:**
- **Uloží** oblast PSČ do místního úložiště pro pozdější použití
- **Zobrazí** indikátor načítání, aby uživatelé věděli, že se načítají data
- **Vymaže** všechny předchozí chybové zprávy zobrazené na stránce
- **Zobrazí** tlačítko pro vymazání, aby uživatelé mohli později resetovat nastavení
- **Spustí** volání API, které načte skutečná data o uhlíkové stopě

Tato funkce zajišťuje plynulé používání tím, že koordinovaně spravuje ukládání dat i aktualizace uživatelského rozhraní.

## Zobrazení údajů o uhlíkové stopě

Teď propojíme vaše rozšíření s externími zdroji dat prostřednictvím API. Díky tomu se z něj stane nástroj, který není samostatný, ale dokáže získávat aktuální informace z celého internetu.

**Informace o API**

[API](https://developer.mozilla.org/en-US/docs/Glossary/API) umožňují různým aplikacím vzájemně komunikovat. Představte si je jako telegrafní síť, která v 19. století spojovala vzdálená města – operátoři posílali požadavky na vzdálené stanice a dostávali zpět požadované informace. Pokaždé, když kontrolujete sociální sítě, položíte otázku hlasovému asistentovi nebo použijete aplikaci pro doručování, zajišťují API výměnu dat.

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

**Důležité informace o REST API:**
- **REST** je zkratka pro Representational State Transfer
- **Používá** standardní metody HTTP (GET, POST, PUT, DELETE) pro práci s daty
- **Vrací** data v předvídatelných formátech, obvykle JSON
- **Poskytuje** konzistentní koncové body s adresami URL pro různé typy požadavků

✅ Rozhraní API [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) které použijeme, provozuje britský provozovatel národní energetické soustavy (NESO). Je zdarma, nevyžaduje klíč API a poskytuje údaje o uhlíkové intenzitě i skladbě paliv používaných k výrobě elektřiny v jednotlivých oblastech Velké Británie. Aktualizuje se každou půlhodinu a pomáhá uživatelům porozumět dopadu spotřeby elektřiny na životní prostředí!

> 💡 **Informace o asynchronním JavaScriptu**: Klíčové slovo [`async` keyword](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) umožňuje vašemu kódu zpracovávat více operací současně. Když požádáte server o data, nechcete, aby se celé rozšíření zaseklo – bylo by to jako zastavit veškerý provoz řízení letového provozu, dokud se neozve jedno letadlo.
>
> **Hlavní výhody:**
> - **Zachovává** responzivitu rozšíření během načítání dat
> - **Umožňuje** pokračovat ve vykonávání dalšího kódu během síťových požadavků
> - **Zlepšuje** čitelnost kódu ve srovnání s tradičním přístupem založeným na zpětných voláních
> - **Umožňuje** elegantně zpracovávat chyby sítě

Zde je krátké video o `async`:

[![asynchronním zpracování příslibů pomocí Async a Await](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 Kliknutím na obrázek výše spustíte video o async/await.

### 🔄 **Pedagogická kontrola**
**Porozumění asynchronnímu programování**: Než přejdete k funkci API, ověřte si, že rozumíte těmto bodům:
- ✅ Proč používáme `async/await` místo zablokování celého rozšíření
- ✅ Jak bloky `try/catch` umožňují elegantně zpracovat síťové chyby
- ✅ Rozdíl mezi synchronními a asynchronními operacemi
- ✅ Proč volání API mohou selhat a jak tyto chyby zpracovat

**Souvislost s praxí**: Zamyslete se nad těmito každodenními příklady asynchronního zpracování:
- **Objednávání jídla**: Nečekáte u kuchyně – dostanete účtenku a věnujete se jiným činnostem
- **Odesílání e-mailů**: E-mailová aplikace během odesílání nezamrzne – můžete psát další e-maily
- **Načítání webových stránek**: Obrázky se načítají postupně, zatímco vy už můžete číst text

**Průběh požadavku API**:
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

Vytvořte funkci, která načte a zobrazí údaje o uhlíkové stopě:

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

Zde je příklad JSONu, který API vrátilo pro `SW1A` 9. prosince 2026. Čísla se mění každou půlhodinu:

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

Plyn a uhlí dohromady tvoří 48,1 %, takže rozšíření v Londýně zobrazuje 48,10 % elektřiny z fosilních paliv. Hodnota `index` je vlastní hodnocení API od velmi nízkého po velmi vysoké.

**Co se zde děje:**
- **Používá** moderní rozhraní `fetch()` místo externích knihoven, jako je Axios, takže je kód čistší a nezávislý na dalších závislostech
- **Zajišťuje** správnou kontrolu chyb pomocí `response.ok` k včasnému zachycení selhání API
- **Zpracovává** asynchronní operace pomocí `async/await` pro přehlednější tok kódu
- **Sestavuje** adresu URL požadavku z oblasti PSČ pomocí šablonového řetězce, přičemž používá `encodeURIComponent()` aby byla hodnota bezpečná pro vložení do adresy URL
- **Analyzuje** data odpovědi JSON a získává z nich údaje o uhlíkové intenzitě
- **Sčítá** podíly plynu a uhlí ve skladbě výroby pomocí `filter()` a `reduce()`
- **Aktualizuje** více prvků uživatelského rozhraní pomocí formátovaných údajů o životním prostředí
- **Zobrazuje** uživatelsky srozumitelné chybové zprávy při selhání volání API

**Předvedené důležité moderní koncepty JavaScriptu:**
- **Šablonové řetězce** se syntaxí `${}` pro přehledné formátování řetězců
- **Zpracování chyb** pomocí bloků try/catch pro robustní aplikace
- **Async/await** přístup pro elegantní zpracování síťových požadavků
- **Metody polí** jako `filter()` a `reduce()` pro práci se seznamy dat
- **Řetězení metod** pro vícenásobné úpravy DOM

✅ Tato funkce předvádí několik důležitých konceptů vývoje webu – komunikaci s externími servery, zpracování dat, aktualizaci rozhraní a elegantní správu chyb. Jde o základní dovednosti, které profesionální vývojáři pravidelně používají.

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

### 🔄 **Pedagogická kontrola**
**Kompletní porozumění systému**: Ověřte si, že ovládáte celý průběh:
- ✅ Jak reference na DOM umožňují JavaScriptu ovládat rozhraní
- ✅ Proč místní úložiště zajišťuje uchování dat mezi relacemi prohlížeče
- ✅ Jak async/await umožňuje volání API, aniž by došlo k zamrznutí rozšíření
- ✅ Co se stane, když volání API selžou, a jak se zpracovávají chyby
- ✅ Proč uživatelská zkušenost zahrnuje indikátory načítání a chybové zprávy

🎉 **Co jste dokázali:** Vytvořili jste rozšíření prohlížeče, které:
- **Se připojuje** k internetu a získává skutečná data o životním prostředí
- **Uchovává** nastavení uživatele mezi relacemi
- **Zvládá** chyby elegantně, místo aby spadlo
- **Poskytuje** plynulou a profesionální uživatelskou zkušenost

Otestujte svou práci spuštěním `npm run build` a obnovením rozšíření v prohlížeči. Nyní máte funkční nástroj pro sledování uhlíkové stopy. V příští lekci přidáte dynamickou funkčnost ikon, abyste rozšíření dokončili.

---

## Výzva pro agenta GitHub Copilot 🚀

Pomocí režimu Agent splňte následující výzvu:

**Popis:** Vylepšete rozšíření prohlížeče přidáním lepšího zpracování chyb a funkcí pro zlepšení uživatelské zkušenosti. Tato výzva vám pomůže procvičit práci s API, místním úložištěm a manipulací s DOM pomocí moderních vzorů JavaScriptu.

**Zadání:** Vytvořte vylepšenou verzi funkce displayCarbonUsage, která zahrnuje: 1) Mechanismus opakování neúspěšných volání API s exponenciálním prodlužováním prodlevy, 2) Ověření vstupu pro kód regionu před voláním API, 3) Animaci načítání s indikátory průběhu, 4) Ukládání odpovědí API do mezipaměti v localStorage s časovými razítky vypršení platnosti (ukládejte do mezipaměti po dobu 30 minut) a 5) Funkci pro zobrazení historických údajů z předchozích volání API. Přidejte také odpovídající komentáře JSDoc ve stylu TypeScriptu, které dokumentují všechny parametry funkcí a návratové typy.

Více informací o [režimu Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Rozšiřte své znalosti o API tím, že prozkoumáte širokou škálu API dostupných v prohlížečích pro vývoj webových aplikací. Vyberte si jedno z těchto API prohlížeče a vytvořte malou ukázku:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Získejte aktuální polohu uživatele
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Odesílejte oznámení na plochu
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Vytvářejte interaktivní rozhraní pro přetahování
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Pokročilé techniky práce s místním úložištěm
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Moderní alternativa k XMLHttpRequest

**Otázky k zamyšlení při průzkumu:**
- Jaké problémy z reálného světa toto API řeší?
- Jak API zpracovává chyby a okrajové případy?
- Jaká bezpečnostní hlediska je třeba vzít v úvahu při používání tohoto API?
- Jak široce je toto API podporováno v různých prohlížečích?

Po průzkumu určete, jaké vlastnosti dělají API přívětivým pro vývojáře a spolehlivým.

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/26)

## Opakování a samostudium

V této lekci jste se dozvěděli o LocalStorage a API, které jsou pro profesionálního webového vývojáře velmi užitečné. Dokážete si představit, jak tyto dvě věci spolupracují? Zamyslete se nad tím, jak byste navrhli web, který by ukládal položky určené k použití prostřednictvím API.

### ⚡ **Co můžete udělat během příštích 5 minut**
- [ ] Otevřete v DevTools kartu Application a prozkoumejte localStorage na libovolném webu
- [ ] Vytvořte jednoduchý formulář HTML a vyzkoušejte ověřování formuláře v prohlížeči
- [ ] Zkuste v konzoli prohlížeče ukládat a načítat data pomocí localStorage
- [ ] Prohlédněte si odesílaná data formuláře pomocí karty Network

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a osvojte si koncepty zpracování formulářů
- [ ] Vytvořte formulář v rozšíření prohlížeče, který ukládá uživatelské předvolby
- [ ] Implementujte ověřování formuláře na straně klienta s užitečnými chybovými zprávami
- [ ] Procvičte si používání rozhraní chrome.storage API pro uchovávání dat v rozšíření
- [ ] Vytvořte uživatelské rozhraní, které reaguje na uložená nastavení uživatele

### 📅 **Týden budování rozšíření**
- [ ] Dokončete plnohodnotné rozšíření prohlížeče s funkcemi formulářů
- [ ] Osvojte si různé možnosti ukládání: local, sync a session storage
- [ ] Implementujte pokročilé funkce formulářů, jako je automatické doplňování a ověřování
- [ ] Přidejte funkce importu a exportu uživatelských dat
- [ ] Důkladně otestujte rozšíření v různých prohlížečích
- [ ] Vylaďte uživatelskou zkušenost a zpracování chyb ve svém rozšíření

### 🌟 **Měsíc zvládání webových API**
- [ ] Vytvářejte komplexní aplikace s využitím různých rozhraní API pro ukládání dat v prohlížeči
- [ ] Seznamte se se vzory vývoje s důrazem na fungování offline
- [ ] Přispívejte do open source projektů, které se zabývají uchováváním dat
- [ ] Osvojte si vývoj zaměřený na ochranu soukromí a dodržování GDPR
- [ ] Vytvářejte opakovaně použitelné knihovny pro zpracování formulářů a správu dat
- [ ] Sdílejte znalosti o webových API a vývoji rozšíření

## 🎯 Časová osa zvládnutí vývoje rozšíření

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

### 🛠️ Přehled vaší sady nástrojů pro full-stack vývoj

Po dokončení této lekce nyní ovládáte:
- **Zvládnutí DOM**: Přesné vyhledávání a manipulaci s prvky
- **Odbornost v ukládání dat**: Trvalou správu dat pomocí localStorage
- **Integraci API**: Získávání dat v reálném čase a parsování JSON
- **Asynchronní programování**: Neblokující operace s moderním JavaScriptem
- **Zpracování chyb**: Robustní aplikace, které elegantně zvládají selhání
- **Uživatelskou zkušenost**: Indikátory načítání, ověřování a plynulé interakce
- **Moderní vzory**: Fetch API, async/await a funkce ES6+

**Získané profesionální dovednosti**: Implementovali jste vzory používané v:
- **Webových aplikacích**: Jednostránkových aplikacích s externími zdroji dat
- **Vývoji mobilních aplikací**: Aplikacích řízených API s možností fungovat offline
- **Desktopovém softwaru**: Aplikacích Electron s trvalým ukládáním dat
- **Podnikových systémech**: Autentizaci, ukládání do mezipaměti a zpracování chyb
- **Moderních frameworkech**: Vzorech správy dat v React/Vue/Angular

**Další úroveň**: Jste připraveni prozkoumat pokročilá témata, jako jsou strategie ukládání do mezipaměti, připojení WebSocket v reálném čase nebo komplexní správa stavu!

## Zadání

[Osvojte si API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->