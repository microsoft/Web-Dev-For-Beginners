# Webbläsartillägg, projekt del 2: Anropa ett API och använd Local Storage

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

## Förberedande quiz

[Förberedande quiz](https://ff-quizzes.netlify.app/web/quiz/25)

## Introduktion

Kommer du ihåg webbläsartillägget som du började bygga? Just nu har du ett snyggt formulär, men det är i princip statiskt. I dag ska vi ge det liv genom att koppla det till verkliga data och ge det ett minne.

Tänk på datorerna i Apollos kontrollcentral – de visade inte bara fast information. De kommunicerade hela tiden med rymdfarkoster, uppdaterades med telemetridata och kom ihåg viktiga uppdragsparametrar. Det är den typen av dynamiskt beteende vi ska bygga i dag. Tillägget ska ansluta till internet, hämta verkliga miljödata och komma ihåg dina inställningar till nästa gång.

API-integrering kan låta komplicerat, men det handlar egentligen bara om att lära koden att kommunicera med andra tjänster. Oavsett om du hämtar väderdata, flöden från sociala medier eller information om koldioxidavtryck, som vi ska göra i dag, handlar det om att upprätta dessa digitala anslutningar. Vi ska också undersöka hur webbläsare kan spara information – ungefär som bibliotek har använt kortkataloger för att komma ihåg var böcker hör hemma.

När lektionen är slut har du ett webbläsartillägg som hämtar verkliga data, sparar användarinställningar och ger en smidig upplevelse. Då sätter vi igång!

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

✅ Följ de numrerade avsnitten i respektive fil för att se var du ska placera koden

## Konfigurera elementen som ska hanteras i tillägget

Innan JavaScript kan hantera gränssnittet behöver det referenser till specifika HTML-element. Tänk på det som ett teleskop som måste riktas mot särskilda stjärnor – innan Galileo kunde studera Jupiters månar behövde han hitta och fokusera på Jupiter.

I din `index.js` fil skapar vi `const` variabler som fångar referenser till alla viktiga formulärelement. Det liknar hur forskare märker sin utrustning – i stället för att leta igenom hela laboratoriet varje gång kan de komma direkt åt det de behöver.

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

**Det här gör koden:**
- **Fångar** formulärelement med hjälp av `document.querySelector()` med CSS-klassväljare
- **Skapar** en referens till inmatningsfältet för postnummerområdet
- **Upprättar** anslutningar till element som visar resultat för koldioxidutsläpp
- **Konfigurerar** åtkomst till gränssnittselement som laddningsindikatorer och felmeddelanden
- **Lagrar** varje elementreferens i en `const` variabel så att den enkelt kan återanvändas i koden

## Lägg till händelseavlyssnare

Nu ska vi få tillägget att reagera på användaråtgärder. Händelseavlyssnare är kodens sätt att övervaka användarinteraktioner. Tänk på dem som operatörerna i de tidiga telefonväxlarna – de lyssnade efter inkommande samtal och kopplade in rätt kretsar när någon ville ringa.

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

**Så här fungerar begreppen:**
- **Kopplar** en avlyssnare för formulärets skickahändelse, som aktiveras när användare trycker på Enter eller klickar på skicka
- **Kopplar** en klickavlyssnare till rensa-knappen så att formuläret återställs
- **Skickar** händelseobjektet `(e)` till hanteringsfunktioner för ytterligare kontroll
- **Anropar** den `init()` funktionen direkt för att konfigurera tilläggets ursprungliga tillstånd

✅ Lägg märke till den förkortade syntaxen för pilfunktioner som används här. Den här moderna JavaScript-metoden är renare än traditionella funktionsuttryck, men båda fungerar lika bra!

### 🔄 **Pedagogisk avstämning**
**Förstå händelsehantering**: Innan du går vidare till initieringen bör du kunna:
- ✅ Förklara hur `addEventListener` kopplar användaråtgärder till JavaScript-funktioner
- ✅ Förstå varför vi skickar händelseobjektet `(e)` till hanteringsfunktioner
- ✅ Känna igen skillnaden mellan `submit` och `click` händelser
- ✅ Beskriva när `init()` funktionen körs och varför

**Snabb självtest**: Vad skulle hända om du glömde `e.preventDefault()` i en formulärinskickning?
*Svar: Sidan skulle läsas in på nytt, vilket skulle göra att allt JavaScript-tillstånd går förlorat och användarupplevelsen avbryts*

## Skapa initierings- och återställningsfunktionerna

Nu skapar vi initieringslogiken för tillägget. Funktionen `init()` är som ett fartygs navigationssystem som kontrollerar instrumenten – den avgör det aktuella tillståndet och anpassar gränssnittet därefter. Den kontrollerar om någon har använt tillägget tidigare och läser in de tidigare inställningarna.

Funktionen `reset()` ger användarna en ny start – ungefär som när forskare återställer sina instrument mellan experiment för att säkerställa att data är rena.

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

**Så här går det till:**
- **Hämtar** det sparade postnummerområdet från webbläsarens lokala lagring
- **Kontrollerar** om det här är en förstagångsanvändare (inget har sparats ännu) eller en återkommande användare
- **Visar** konfigurationsformuläret för nya användare och döljer övriga gränssnittselement
- **Läser in** sparade data automatiskt för återkommande användare och visar återställningsalternativet
- **Hanterar** gränssnittets tillstånd utifrån vilka data som finns tillgängliga

**Viktiga begrepp om Local Storage:**
- **Bevarar** data mellan webbläsarsessioner (till skillnad från session storage)
- **Lagrar** data som nyckel-värde-par med hjälp av `getItem()` och `setItem()`
- **Returnerar** `null` när det inte finns några data för en viss nyckel
- **Ger** ett enkelt sätt att komma ihåg användarinställningar och preferenser

> 💡 **Förstå webbläsarlagring**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) är som att ge tillägget ett bestående minne. Tänk på hur det forntida biblioteket i Alexandria förvarade skriftrullar – informationen fanns kvar även när forskare gick därifrån och kom tillbaka.
>
> **Viktiga egenskaper:**
> - **Bevarar** data även efter att du stängt webbläsaren
> - **Överlever** omstarter av datorn och webbläsarkrascher
> - **Erbjuder** gott om lagringsutrymme för användarinställningar
> - **Ger** omedelbar åtkomst utan nätverksfördröjningar

> **Viktig information**: Webbläsartillägget har en egen, isolerad lokallagring som är separat från vanliga webbsidor. Det ökar säkerheten och förhindrar konflikter med andra webbplatser.

Du kan visa dina sparade data genom att öppna webbläsarens utvecklarverktyg (F12), gå till fliken **Application** och expandera avsnittet **Local Storage** .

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

När du har skickat formuläret `SW1A`visar avsnittet **Local Storage** en post för tillägget:

| Nyckel | Värde |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Säkerhetsaspekt**: Ett postnummerområde är inte hemligt, så LocalStorage fungerar bra för det. Många API:er behöver däremot en API-nyckel, och all JavaScript-kod som körs på sidan kan läsa LocalStorage. Riktiga program lagrar i stället nycklar och andra autentiseringsuppgifter säkert på serversidan.

## Hantera formulärinskickning

Nu ska vi hantera vad som händer när någon skickar formuläret. Som standard läser webbläsare in sidan på nytt när ett formulär skickas, men vi fångar upp det beteendet för att skapa en smidigare upplevelse.

Det här tillvägagångssättet liknar hur en kontrollcentral hanterar kommunikation med rymdfarkoster – i stället för att återställa hela systemet för varje överföring fortsätter driften medan ny information behandlas.

Skapa en funktion som fångar formulärets skickahändelse och hämtar användarens inmatning:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**I koden ovan har vi:**
- **Förhindrar** formulärets vanliga beteende, som annars skulle uppdatera sidan
- **Rensar upp** värdet från fältet för postnummerområdet: `trim()` tar bort extra blanksteg och `toUpperCase()` gör bokstäverna till versaler
- **Skickar** formulärdata till funktionen `setUpUser()` för behandling
- **Bibehåller** beteendet hos en enkelsidesapplikation genom att undvika att sidan läses in på nytt

✅ Kom ihåg att formulärfälten i HTML innehåller attributet `required` så webbläsaren kontrollerar automatiskt att användaren anger ett postnummerområde innan funktionen körs.

## Konfigurera användarinställningar

Funktionen `setUpUser` ansvarar för att spara användarens postnummerområde och starta det första API-anropet. Det skapar en smidig övergång från konfigurationen till visningen av resultat.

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

**Steg för steg händer följande:**
- **Sparar** postnummerområdet i lokal lagring för framtida bruk
- **Visar** en laddningsindikator som informerar användarna om att data hämtas
- **Rensar** eventuella tidigare felmeddelanden från visningen
- **Visar** rensa-knappen så att användarna kan återställa sina inställningar senare
- **Startar** API-anropet för att hämta verkliga data om koldioxidutsläpp

Funktionen skapar en smidig användarupplevelse genom att samordnat hantera både datalagring och uppdateringar av användargränssnittet.

## Visa data om koldioxidutsläpp

Nu kopplar vi tillägget till externa datakällor via API:er. Det förvandlar tillägget från ett fristående verktyg till något som kan hämta aktuell information från hela internet.

**Förstå API:er**

[API:er](https://developer.mozilla.org/en-US/docs/Glossary/API) är det som gör att olika program kan kommunicera med varandra. Tänk på dem som telegrafsystemet som förband avlägsna städer på 1800-talet – operatörer skickade förfrågningar till stationer långt borta och fick svar med den efterfrågade informationen. Varje gång du kollar sociala medier, ställer en fråga till en röstassistent eller använder en leveransapp förmedlar API:er dessa datautbyten.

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

**Viktiga begrepp om REST-API:er:**
- **REST** står för ”Representational State Transfer”
- **Använder** standardiserade HTTP-metoder (GET, POST, PUT, DELETE) för att interagera med data
- **Returnerar** data i förutsägbara format, vanligtvis JSON
- **Erbjuder** konsekventa, URL-baserade slutpunkter för olika typer av förfrågningar

✅ API:t [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) som vi ska använda drivs av Storbritanniens nationella systemoperatör för energiförsörjningen (NESO). Det är gratis, kräver ingen API-nyckel och visar koldioxidintensiteten och bränslemixen som används för att producera el i varje region i Storbritannien. Uppgifterna uppdateras varje halvtimme. Det hjälper användarna att förstå miljöpåverkan från sin elanvändning!

> 💡 **Förstå asynkron JavaScript**: Nyckelordet [`async` gör det möjligt för koden att hantera flera operationer samtidigt. När du begär data från en server vill du inte att hela tillägget ska frysa – det vore som om flygledningen stoppade all verksamhet medan den väntade på svar från ett enda flygplan.](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) samtidigt.
>
> **Viktiga fördelar:**
> - **Bibehåller** tilläggets responsivitet medan data läses in
> - **Låter** annan kod fortsätta köras under nätverksförfrågningar
> - **Förbättrar** kodens läsbarhet jämfört med traditionella återanropsmönster
> - **Möjliggör** smidig felhantering vid nätverksproblem

Här är en kort video om `async`:

[![Async och Await för hantering av promises](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 Klicka på bilden ovan för en video om async/await.

### 🔄 **Pedagogisk avstämning**
**Förstå asynkron programmering**: Kontrollera att du förstår följande innan du går vidare till API-funktionen:
- ✅ Varför vi använder `async/await` i stället för att blockera hela tillägget
- ✅ Hur `try/catch` block hanterar nätverksfel smidigt
- ✅ Skillnaden mellan synkrona och asynkrona operationer
- ✅ Varför API-anrop kan misslyckas och hur sådana fel hanteras

**Koppling till vardagen**: Tänk på de här vardagliga exemplen på asynkron aktivitet:
- **Beställa mat**: Du väntar inte vid köket – du får ett kvitto och fortsätter med annat
- **Skicka e-post**: E-postappen fryser inte medan meddelandet skickas – du kan skriva fler mejl
- **Läsa in webbsidor**: Bilder läses in stegvis medan du redan kan läsa texten

**Så går en API-förfrågan till**:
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

Skapa funktionen som hämtar och visar data om koldioxidutsläpp:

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

Här är ett exempel på den JSON som API:t skickade tillbaka för `SW1A` den 9 december 2026. Värdena ändras varje halvtimme:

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

Gas och kol står tillsammans för 48,1 %, så tillägget visar 48,10 % fossila bränslen för London. Värdet `index` är API:ts egen bedömning, från ”mycket låg” till ”mycket hög”.

**Så här går det till:**
- **Använder** det moderna `fetch()` API:t i stället för externa bibliotek som Axios, vilket ger renare kod utan beroenden
- **Implementerar** korrekt felkontroll med `response.ok` för att upptäcka API-fel tidigt
- **Hanterar** asynkrona operationer med `async/await` för ett mer lättläst kodflöde
- **Bygger** begärans URL utifrån postnummerområdet med en mallsträng, med hjälp av `encodeURIComponent()` så att värdet kan infogas säkert i en URL
- **Tolkar** JSON-svaret och extraherar information om koldioxidintensiteten
- **Summerar** andelarna för gas och kol i produktionsmixen med `filter()` och `reduce()`
- **Uppdaterar** flera gränssnittselement med formaterade miljödata
- **Ger** användarvänliga felmeddelanden när API-anrop misslyckas

**Viktiga moderna JavaScript-begrepp som visas:**
- **Mallsträngar** med `${}` syntax för tydlig strängformatering
- **Felhantering** med try/catch-block för robusta program
- **Async/await** mönstret för smidig hantering av nätverksförfrågningar
- **Array-metoder** som `filter()` och `reduce()` för att arbeta med listor med data
- **Metodkedjning** för flera DOM-manipuleringar

✅ Funktionen demonstrerar flera viktiga koncept inom webbutveckling – kommunikation med externa servrar, bearbetning av data, uppdatering av gränssnitt och smidig felhantering. Det här är grundläggande färdigheter som professionella utvecklare använder regelbundet.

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

### 🔄 **Pedagogisk avstämning**
**Fullständig förståelse av systemet**: Kontrollera att du behärskar hela flödet:
- ✅ Hur DOM-referenser gör det möjligt för JavaScript att styra gränssnittet
- ✅ Varför localStorage gör att data finns kvar mellan webbläsarsessioner
- ✅ Hur async/await gör API-anrop utan att tillägget låser sig
- ✅ Vad som händer när API-anrop misslyckas och hur fel hanteras
- ✅ Varför användarupplevelsen omfattar laddningstillstånd och felmeddelanden

🎉 **Det här har du åstadkommit:** Du har skapat ett webbläsartillägg som:
- **Ansluter** till internet och hämtar verkliga miljödata
- **Sparar** användarinställningar mellan sessioner
- **Hanterar** fel på ett smidigt sätt i stället för att krascha
- **Ger** en smidig och professionell användarupplevelse

Testa ditt arbete genom att köra `npm run build` och uppdatera tillägget i webbläsaren. Du har nu en fungerande koldioxidavtrycksmätare. Nästa lektion lägger till dynamisk ikonfunktionalitet för att göra tillägget komplett.

---

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att genomföra följande utmaning:

**Beskrivning:** Förbättra webbläsartillägget genom att lägga till förbättrad felhantering och funktioner för en bättre användarupplevelse. Utmaningen hjälper dig att öva på att arbeta med API:er, localStorage och DOM-manipulering med moderna JavaScript-mönster.

**Prompt:** Skapa en förbättrad version av funktionen displayCarbonUsage som innehåller: 1) En mekanism för att försöka igen vid misslyckade API-anrop, med exponentiell backoff, 2) Validering av regionkoden innan API-anropet görs, 3) En laddningsanimation med förloppsindikatorer, 4) Cachelagring av API-svar i localStorage med tidsstämplar för när de upphör att gälla (cache i 30 minuter), och 5) En funktion som visar historiska data från tidigare API-anrop. Lägg också till ordentliga TypeScript-liknande JSDoc-kommentarer som dokumenterar alla funktionsparametrar och returtyper.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning

Fördjupa dina kunskaper om API:er genom att utforska det stora utbudet av webbläsarbaserade API:er för webbutveckling. Välj ett av dessa webbläsar-API:er och bygg en liten demonstration:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Hämta användarens aktuella plats
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Skicka skrivbordsaviseringar
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Skapa interaktiva dra-och-släpp-gränssnitt
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Avancerade tekniker för localStorage
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Modernt alternativ till XMLHttpRequest

**Frågor att fundera över:**
- Vilka problem i verkligheten löser detta API?
- Hur hanterar API:et fel och specialfall?
- Vilka säkerhetsaspekter bör man tänka på när man använder detta API?
- Hur brett stöd har detta API i olika webbläsare?

När du har gjort din undersökning kan du identifiera vilka egenskaper som gör ett API utvecklarvänligt och tillförlitligt.

## Frågesport efter lektionen

[Frågesport efter lektionen](https://ff-quizzes.netlify.app/web/quiz/26)

## Repetition och självstudier

I den här lektionen har du lärt dig om LocalStorage och API:er, som båda är mycket användbara för professionella webbutvecklare. Kan du fundera på hur de här två sakerna fungerar tillsammans? Tänk på hur du skulle utforma en webbplats som lagrar objekt som sedan ska användas av ett API.

### ⚡ **Det här kan du göra på de kommande 5 minuterna**
- [ ] Öppna fliken Application i DevTools och utforska localStorage på valfri webbplats
- [ ] Skapa ett enkelt HTML-formulär och testa formulärvalidering i webbläsaren
- [ ] Prova att lagra och hämta data med localStorage i webbläsarens konsol
- [ ] Granska formulärdata som skickas med hjälp av fliken Network

### 🎯 **Det här kan du åstadkomma under den kommande timmen**
- [ ] Gör frågesporten efter lektionen och förstå grunderna i formulärhantering
- [ ] Bygg ett formulär i ett webbläsartillägg som sparar användarinställningar
- [ ] Implementera validering av formulär på klientsidan med hjälpsamma felmeddelanden
- [ ] Öva på att använda API:et chrome.storage för beständig lagring av tilläggsdata
- [ ] Skapa ett användargränssnitt som reagerar på sparade användarinställningar

### 📅 **Ditt en veckas bygge av webbläsartillägg**
- [ ] Skapa ett komplett webbläsartillägg med formulärfunktionalitet
- [ ] Lär dig olika lagringsalternativ: local, sync och session storage
- [ ] Implementera avancerade formulärfunktioner som autofyllning och validering
- [ ] Lägg till import/och export av användardata
- [ ] Testa tillägget noggrant i olika webbläsare
- [ ] Förbättra användarupplevelsen och felhanteringen i tillägget

### 🌟 **Din månadslånga satsning på att bemästra webb-API:er**
- [ ] Bygg komplexa applikationer med olika API:er för lagring i webbläsaren
- [ ] Lär dig utvecklingsmönster med offline som utgångspunkt
- [ ] Bidra till projekt med öppen källkod som omfattar beständig datalagring
- [ ] Bemästra integritetsfokuserad utveckling och efterlevnad av GDPR
- [ ] Skapa återanvändbara bibliotek för formulärhantering och datahantering
- [ ] Dela med dig av kunskap om webb-API:er och utveckling av tillägg

## 🎯 Tidslinje för att bemästra utveckling av tillägg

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

### 🛠️ Översikt över din verktygslåda för fullstackutveckling

När du har genomfört den här lektionen har du nu:
- **Bemästrat DOM**: Exakt målinriktning och manipulering av element
- **Lagringsexpertis**: Beständig datahantering med localStorage
- **API-integration**: Hämtning av data i realtid och JSON-tolkning
- **Asynkron programmering**: Icke-blockerande operationer med modern JavaScript
- **Felhantering**: Robusta applikationer som hanterar fel på ett smidigt sätt
- **Användarupplevelse**: Laddningstillstånd, validering och smidiga interaktioner
- **Moderna mönster**: fetch API, async/await och ES6+-funktioner

**Professionella färdigheter**: Du har implementerat mönster som används i:
- **Webbapplikationer**: Ensidiga appar med externa datakällor
- **Mobilutveckling**: API-drivna appar med offlinefunktioner
- **Skrivbordsprogram**: Electron-appar med beständig lagring
- **Företagssystem**: Autentisering, cachelagring och felhantering
- **Moderna ramverk**: React/Vue/Mönster för Angular-datahantering

**Nästa steg**: Du är redo att utforska avancerade ämnen som cachelagringsstrategier, WebSocket-anslutningar i realtid eller komplex tillståndshantering!

## Uppgift

[Välj ett API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->