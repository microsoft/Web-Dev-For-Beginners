# Mradi wa Kiendelezi cha Kivinjari Sehemu ya 2: Ita API, tumia Hifadhi ya Ndani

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

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/25)

## Utangulizi

Unakumbuka kile kiendelezi cha kivinjari ulichoanza kutengeneza? Kwa sasa una fomu nzuri inayoonekana, lakini kimsingi haibadiliki. Leo tutakihuisha kwa kukiunganisha na data halisi na kukipa kumbukumbu.

Fikiria kompyuta za udhibiti wa misheni ya Apollo - hazikuonyesha tu taarifa zisizobadilika. Ziliwasiliana kila mara na vyombo vya angani, zikisasishwa kwa data za vipimo na kukumbuka vigezo muhimu vya misheni. Huo ndio aina ya tabia inayobadilika tunayojenga leo. Kiendelezi chako kitaunganishwa na intaneti, kupata data halisi za mazingira na kukumbuka mipangilio yako kwa wakati mwingine.

Uunganishaji wa API unaweza kusikika kuwa mgumu, lakini kwa kweli ni kufundisha tu msimbo wako jinsi ya kuwasiliana na huduma nyingine. Iwe unapata data za hali ya hewa, mipasho ya mitandao ya kijamii au taarifa za alama ya kaboni kama tutakavyofanya leo, yote yanahusu kuanzisha miunganisho hii ya kidijitali. Pia tutachunguza jinsi vivinjari vinavyoweza kuhifadhi taarifa - sawa na jinsi maktaba zimetumia katalogi za kadi kukumbuka vitabu vilipo.

Mwishoni mwa somo hili, utakuwa na kiendelezi cha kivinjari kinachopata data halisi, kuhifadhi mapendeleo ya mtumiaji na kutoa utumiaji rahisi. Tuanze!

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

✅ Fuata sehemu zilizo na nambari katika faili husika ili kujua mahali pa kuweka msimbo wako

## Sanidi vipengele vya kudhibiti katika kiendelezi

Kabla JavaScript yako haijaweza kudhibiti kiolesura, inahitaji marejeleo ya vipengele maalum vya HTML. Fikiria kama darubini inayohitaji kuelekezwa kwenye nyota mahususi - kabla Galileo hajaweza kuchunguza miezi ya Jupita, alilazimika kuipata na kuielekeza kwenye Jupita yenyewe.

Katika faili lako la `index.js`, tutaunda vigeu vya `const` vinavyohifadhi marejeleo ya kila kipengele muhimu cha fomu. Hii ni sawa na jinsi wanasayansi wanavyoweka lebo kwenye vifaa vyao - badala ya kutafuta katika maabara nzima kila mara, wanaweza kufikia moja kwa moja wanachohitaji.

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

**Hivi ndivyo msimbo huu unavyofanya:**
- **Hurejelea** vipengele vya fomu kwa kutumia `document.querySelector()` pamoja na viteuzi vya darasa la CSS
- **Huunda** rejeleo la sehemu ya ingizo la eneo la msimbo wa posta
- **Huanzisha** miunganisho na vipengele vya kuonyesha matokeo ya data ya matumizi ya kaboni
- **Huweka** ufikiaji wa vipengele vya kiolesura cha mtumiaji kama viashiria vya upakiaji na ujumbe wa hitilafu
- **Huhifadhi** rejeleo la kila kipengele katika kigeu cha `const` kwa matumizi rahisi tena katika msimbo wako wote

## Ongeza wasikilizaji wa matukio

Sasa tutafanya kiendelezi chako kijibu vitendo vya mtumiaji. Wasikilizaji wa matukio ni njia ya msimbo wako kufuatilia mwingiliano wa mtumiaji. Wafikirie kama waendeshaji wa mitambo ya zamani ya simu - walisikiliza simu zinazoingia na kuunganisha nyaya sahihi mtu alipotaka kupiga simu.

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

**Kuelewa dhana hizi:**
- **Huunganisha** kisikilizaji cha uwasilishaji kwenye fomu kinachowashwa watumiaji wanapobonyeza Enter au kubofya kitufe cha kuwasilisha
- **Huunganisha** kisikilizaji cha kubofya kwenye kitufe cha kufuta ili kuweka upya fomu
- **Hupitisha** kitu cha tukio `(e)` kwa vitendaji vya kushughulikia ili kutoa udhibiti zaidi
- **Huita** kitendaji cha `init()` mara moja ili kusanidi hali ya awali ya kiendelezi chako

✅ Angalia sintaksia fupi ya kitendaji cha mshale iliyotumika hapa. Mbinu hii ya kisasa ya JavaScript ni safi zaidi kuliko vielezi vya kitendaji vya kawaida, lakini zote hufanya kazi vizuri vilevile!

### 🔄 **Ukaguzi wa Kifundishaji**
**Uelewa wa Ushughulikiaji wa Matukio**: Kabla ya kuendelea na uanzishaji, hakikisha unaweza:
- ✅ Kueleza jinsi `addEventListener` inavyounganisha vitendo vya mtumiaji na vitendaji vya JavaScript
- ✅ Kuelewa kwa nini tunapitisha kitu cha tukio `(e)` kwa vitendaji vya kushughulikia
- ✅ Kutambua tofauti kati ya matukio ya `submit` na `click`
- ✅ Kueleza kitendaji cha `init()` kinapoendeshwa na kwa nini

**Jaribio la Haraka la Kujipima**: Nini kingetokea kama ungesahau `e.preventDefault()` wakati wa kuwasilisha fomu?
*Jibu: Ukurasa ungepakia upya, na kupoteza hali yote ya JavaScript na kukatiza utumiaji wa mtumiaji*

## Tengeneza vitendaji vya uanzishaji na kuweka upya

Hebu tutengeneze mantiki ya uanzishaji wa kiendelezi chako. Kitendaji cha `init()` ni kama mfumo wa urambazaji wa meli unaokagua vifaa vyake - huamua hali ya sasa na kurekebisha kiolesura ipasavyo. Hukagua kama mtu amewahi kutumia kiendelezi chako na kupakia mipangilio yake ya awali.

Kitendaji cha `reset()` huwapa watumiaji mwanzo mpya - sawa na jinsi wanasayansi wanavyoweka upya vifaa vyao kati ya majaribio ili kuhakikisha data ni safi.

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

**Haya ndiyo yanayotokea hapa, hatua kwa hatua:**
- **Hupata** eneo la msimbo wa posta lililohifadhiwa katika hifadhi ya ndani ya kivinjari
- **Hukagua** kama huyu ni mtumiaji wa mara ya kwanza (bado hakuna kilichohifadhiwa) au mtumiaji anayerudi
- **Huonyesha** fomu ya usanidi kwa watumiaji wapya na kuficha vipengele vingine vya kiolesura
- **Hupakia** data iliyohifadhiwa kiotomatiki kwa watumiaji wanaorudi na kuonyesha chaguo la kuweka upya
- **Hudhibiti** hali ya kiolesura cha mtumiaji kulingana na data inayopatikana

**Dhana muhimu kuhusu Hifadhi ya Ndani:**
- **Huhifadhi** data kati ya vipindi vya kivinjari (tofauti na hifadhi ya kipindi)
- **Huhifadhi** data kama jozi za ufunguo-thamani kwa kutumia `getItem()` na `setItem()`
- **Hurejesha** `null` wakati hakuna data ya ufunguo fulani
- **Hutoa** njia rahisi ya kukumbuka mapendeleo na mipangilio ya mtumiaji

> 💡 **Kuelewa Hifadhi ya Kivinjari**: [Hifadhi ya Ndani](https://developer.mozilla.org/docs/Web/API/Window/localStorage) ni kama kuipa kiendelezi chako kumbukumbu ya kudumu. Fikiria jinsi Maktaba ya kale ya Alexandria ilivyohifadhi hati-kunjo - taarifa ziliendelea kupatikana hata baada ya wasomi kuondoka na kurudi.
>
> **Sifa muhimu:**
> - **Huhifadhi** data hata baada ya kufunga kivinjari chako
> - **Hubaki** hata baada ya kuwasha upya kompyuta na hitilafu za kivinjari
> - **Hutoa** nafasi kubwa ya kuhifadhi mapendeleo ya mtumiaji
> - **Huwezesha** ufikiaji wa papo hapo bila ucheleweshaji wa mtandao

> **Dokezo Muhimu**: Kiendelezi chako cha kivinjari kina hifadhi yake ya ndani iliyotengwa, tofauti na ile ya kurasa za kawaida za wavuti. Hii huimarisha usalama na kuzuia migongano na tovuti nyingine.

Unaweza kuona data uliyohifadhi kwa kufungua Zana za Wasanidi Programu za kivinjari (F12), kwenda kwenye kichupo cha **Programu**, na kupanua sehemu ya **Hifadhi ya Ndani**.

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

Baada ya kuwasilisha `SW1A`, sehemu ya **Hifadhi ya Ndani** huonyesha ingizo moja la kiendelezi chako:

| Ufunguo | Thamani |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **Jambo la Kuzingatia Kuhusu Usalama**: Eneo la msimbo wa posta si siri, kwa hivyo Hifadhi ya Ndani ni mahali panapofaa kuliweka. Hata hivyo, API nyingi zinahitaji ufunguo wa API, na JavaScript yoyote inayoendeshwa kwenye ukurasa inaweza kusoma Hifadhi ya Ndani. Programu halisi huhifadhi funguo na vitambulisho vingine katika hifadhi salama ya upande wa seva badala yake.

## Shughulikia uwasilishaji wa fomu

Sasa tutashughulikia kinachotokea mtu anapowasilisha fomu yako. Kwa chaguomsingi, vivinjari hupakia upya ukurasa fomu zinapowasilishwa, lakini tutazuia tabia hii ili kufanya utumiaji uwe rahisi zaidi.

Mbinu hii inafanana na jinsi udhibiti wa misheni unavyoshughulikia mawasiliano ya vyombo vya angani - badala ya kuweka upya mfumo mzima kwa kila utumaji, hudumisha utendaji mfululizo huku ikichakata taarifa mpya.

Unda kitendaji kinachonasa tukio la uwasilishaji wa fomu na kutoa ingizo la mtumiaji:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**Katika yaliyo hapo juu, tumefanya yafuatayo:**
- **Huzuia** tabia ya kawaida ya uwasilishaji wa fomu ambayo ingeonyesha upya ukurasa
- **Husafisha** thamani kutoka kwenye sehemu ya eneo la msimbo wa posta: `trim()` huondoa nafasi za ziada na `toUpperCase()` hubadilisha herufi kuwa kubwa
- **Hupitisha** data ya fomu kwenye kitendaji cha `setUpUser()` ili ichakatwe
- **Hudumisha** tabia ya programu ya ukurasa mmoja kwa kuepuka kupakia upya ukurasa

✅ Kumbuka kwamba sehemu za fomu yako ya HTML zina sifa ya `required`, kwa hivyo kivinjari hukagua kiotomatiki kwamba watumiaji wameingiza eneo la msimbo wa posta kabla kitendaji hiki hakijaendeshwa.

## Sanidi mapendeleo ya mtumiaji

Kitendaji cha `setUpUser` kina jukumu la kuhifadhi eneo la msimbo wa posta la mtumiaji na kuanzisha ombi la kwanza la API. Hii huunda mpito rahisi kutoka usanidi hadi kuonyesha matokeo.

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

**Hivi ndivyo kinavyotokea, hatua kwa hatua:**
- **Huhifadhi** eneo la msimbo wa posta kwenye hifadhi ya ndani kwa matumizi ya baadaye
- **Huonyesha** kiashiria cha upakiaji kuwajulisha watumiaji kwamba data inapatikana
- **Hufuta** ujumbe wowote wa awali wa hitilafu kwenye onyesho
- **Huonyesha** kitufe cha kufuta ili watumiaji waweze kuweka upya mipangilio yao baadaye
- **Huanzisha** ombi la API ili kupata data halisi za matumizi ya kaboni

Kitendaji hiki huunda utumiaji rahisi kwa kudhibiti uhifadhi wa data na masasisho ya kiolesura cha mtumiaji kwa pamoja katika kitendo kimoja kilichoratibiwa.

## Onyesha data za matumizi ya kaboni

Sasa tutaunganisha kiendelezi chako na vyanzo vya data vya nje kupitia API. Hii hukibadilisha kiendelezi chako kutoka zana inayojitegemea kuwa kitu kinachoweza kufikia taarifa za wakati halisi kutoka kote kwenye intaneti.

**Kuelewa API**

[API](https://developer.mozilla.org/en-US/docs/Glossary/API) ndizo njia ambazo programu tofauti huwasiliana. Zifikirie kama mfumo wa telegrafu uliounganisha miji ya mbali katika karne ya 19 - waendeshaji walituma maombi kwa vituo vya mbali na kupokea majibu yenye taarifa zilizoombwa. Kila unapoangalia mitandao ya kijamii, kuuliza swali msaidizi wa sauti au kutumia programu ya usafirishaji, API zinawezesha ubadilishanaji huu wa data.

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

**Dhana muhimu kuhusu API za REST:**
- **REST** ni kifupi cha 'Representational State Transfer'
- **Hutumia** mbinu za kawaida za HTTP (GET, POST, PUT, DELETE) kuingiliana na data
- **Hurejesha** data katika miundo inayotabirika, kwa kawaida JSON
- **Hutoa** miisho thabiti inayotumia URL kwa aina tofauti za maombi

✅ [API ya Kiwango cha Kaboni](https://carbon-intensity.github.io/api-definitions/) tutakayotumia inaendeshwa na Mwendeshaji wa Mfumo wa Kitaifa wa Nishati wa Uingereza (NESO). Ni ya bure, haihitaji ufunguo wa API, na hutoa kiwango cha kaboni pamoja na mchanganyiko wa nishati zinazotumika kuzalisha umeme katika kila eneo la Uingereza, ikisasishwa kila nusu saa. Hii huwasaidia watumiaji kuelewa athari za kimazingira za matumizi yao ya umeme!

> 💡 **Kuelewa JavaScript Isiyosawazisha**: [Neno kuu la `async`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) huwezesha msimbo wako kushughulikia shughuli nyingi kwa wakati mmoja. Unapoomba data kutoka kwa seva, hutaki kiendelezi chako kizima kigande - hilo lingekuwa sawa na udhibiti wa trafiki ya angani kusimamisha shughuli zote huku ukisubiri ndege moja ijibu.
>
> **Faida muhimu:**
> - **Hudumisha** mwitikio wa kiendelezi data inapopakiwa
> - **Hurusu** msimbo mwingine kuendelea kutekelezwa wakati wa maombi ya mtandao
> - **Huboresha** usomaji wa msimbo ikilinganishwa na mbinu za kawaida za callback
> - **Huwezesha** ushughulikiaji mzuri wa hitilafu za mtandao

Hii hapa video fupi kuhusu `async`:

[![Async na Await kwa ajili ya kudhibiti promises](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async na Await kwa ajili ya kudhibiti promises")

> 🎥 Bofya picha iliyo hapo juu kutazama video kuhusu async/await.

### 🔄 **Ukaguzi wa Kifundishaji**
**Uelewa wa Upangaji Programu Usiosawazisha**: Kabla ya kuanza na kitendaji cha API, hakikisha unaelewa:
- ✅ Kwa nini tunatumia `async/await` badala ya kukizuia kiendelezi kizima
- ✅ Jinsi bloku za `try/catch` zinavyoshughulikia hitilafu za mtandao kwa ufanisi
- ✅ Tofauti kati ya shughuli sawazishi na zisizosawazisha
- ✅ Kwa nini maombi ya API yanaweza kushindwa na jinsi ya kushughulikia hitilafu hizo

**Uhusiano na Maisha Halisi**: Fikiria mifano hii ya kila siku ya shughuli zisizosawazisha:
- **Kuagiza chakula**: Husubiri karibu na jiko - unapokea risiti na kuendelea na shughuli nyingine
- **Kutuma barua pepe**: Programu yako ya barua pepe haigandi unapotuma - unaweza kuandika barua pepe nyingine
- **Kupakia kurasa za wavuti**: Picha hupakiwa hatua kwa hatua huku ukiweza tayari kusoma maandishi

**Mtiririko wa Ombi la API**:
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

Unda kitendaji cha kupata na kuonyesha data za matumizi ya kaboni:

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

Huu hapa mfano wa JSON ambayo API ilirudisha kwa `SW1A` tarehe 9 Desemba 2026. Nambari hubadilika kila nusu saa:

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

Gesi na makaa ya mawe kwa pamoja ni 48.1%, kwa hivyo kiendelezi huonyesha 48.10% ya nishati ya kisukuku kwa London. `index` ni ukadiriaji wa API yenyewe, kuanzia "chini sana" hadi "juu sana".

**Haya ndiyo yanayotokea hapa, hatua kwa hatua:**
- **Hutumia** API ya kisasa ya `fetch()` badala ya maktaba za nje kama Axios ili kupata msimbo safi usiotegemea vitegemezi
- **Hutekeleza** ukaguzi sahihi wa hitilafu kwa kutumia `response.ok` ili kutambua hitilafu za API mapema
- **Hushughulikia** shughuli zisizosawazisha kwa kutumia `async/await` ili kufanya mtiririko wa msimbo usomeke zaidi
- **Hujenga** URL ya ombi kutoka eneo la msimbo wa posta kwa kutumia kiolezo cha maandishi na `encodeURIComponent()` ili kuhakikisha thamani ni salama kuwekwa kwenye URL
- **Huchanganua** data ya majibu ya JSON na kutoa taarifa za kiwango cha kaboni
- **Hujumlisha** sehemu za gesi na makaa ya mawe katika mchanganyiko wa uzalishaji kwa kutumia `filter()` na `reduce()`
- **Husasisha** vipengele vingi vya kiolesura cha mtumiaji kwa data za mazingira zilizopangiliwa
- **Hutoa** ujumbe wa hitilafu unaoeleweka kwa mtumiaji maombi ya API yanaposhindwa

**Dhana muhimu za kisasa za JavaScript zinazoonyeshwa:**
- **Kiolezo cha maandishi** kwa sintaksia ya `${}` ili kupanga maandishi kwa urahisi
- **Ushughulikiaji wa hitilafu** kwa kutumia bloku za try/catch ili kuunda programu thabiti
- **Mbinu ya Async/await** ya kushughulikia maombi ya mtandao kwa ufanisi
- **Mbinu za safu** kama `filter()` na `reduce()` za kufanya kazi na orodha za data
- **Kuunganisha mbinu** kwa ajili ya udhibiti mwingi wa DOM

✅ Kitendaji hiki kinaonyesha dhana kadhaa muhimu za uundaji wa wavuti - kuwasiliana na seva za nje, kuchakata data, kusasisha violesura na kushughulikia hitilafu kwa ufanisi. Hizi ni stadi za msingi ambazo wasanidi programu wataalamu hutumia mara kwa mara.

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

### 🔄 **Tathmini ya Kialimu**
**Uelewa Kamili wa Mfumo**: Thibitisha umahiri wako wa mtiririko mzima:
- ✅ Jinsi marejeleo ya DOM yanavyowezesha JavaScript kudhibiti kiolesura
- ✅ Kwa nini hifadhi ya ndani huhifadhi data kati ya vipindi vya kivinjari
- ✅ Jinsi async/await inavyowezesha kupiga simu za API bila kufungia kiendelezi
- ✅ Kinachotokea simu za API zinaposhindwa na jinsi makosa yanavyoshughulikiwa
- ✅ Kwa nini uzoefu wa mtumiaji hujumuisha hali za upakiaji na ujumbe wa makosa

🎉 **Ulichokamilisha:** Umeunda kiendelezi cha kivinjari ambacho:
- **Huunganishwa** kwenye intaneti na kupata data halisi ya mazingira
- **Huhifadhi** mipangilio ya mtumiaji kati ya vipindi
- **Hushughulikia** makosa kwa ustadi badala ya kuacha kufanya kazi
- **Hutoa** uzoefu mzuri na wa kitaalamu kwa mtumiaji

Jaribu kazi yako kwa kuendesha `npm run build` na kuonyesha upya kiendelezi chako kwenye kivinjari. Sasa una kifuatiliaji cha kiwango cha kaboni kinachofanya kazi. Somo linalofuata litaongeza utendaji unaobadilika wa ikoni ili kukamilisha kiendelezi.

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha kiendelezi cha kivinjari kwa kuongeza maboresho ya kushughulikia makosa na vipengele vya uzoefu wa mtumiaji. Changamoto hii itakusaidia kujizoeza kufanya kazi na API, hifadhi ya ndani, na udhibiti wa DOM kwa kutumia mifumo ya kisasa ya JavaScript.

**Maelekezo:** Unda toleo lililoboreshwa la kitendakazi cha displayCarbonUsage linalojumuisha: 1) Utaratibu wa kujaribu tena simu za API zilizoshindwa kwa kutumia muda wa kusubiri unaoongezeka kwa kasi, 2) Uthibitishaji wa ingizo la msimbo wa eneo kabla ya kupiga simu ya API, 3) Uhuishaji wa upakiaji wenye viashiria vya maendeleo, 4) Kuhifadhi majibu ya API kwenye localStorage pamoja na mihuri ya muda wa kuisha (yahifadhi kwa dakika 30), na 5) Kipengele cha kuonyesha data ya kihistoria kutoka kwa simu za awali za API. Pia ongeza maoni sahihi ya JSDoc ya mtindo wa TypeScript ili kueleza vigezo vyote vya kitendakazi na aina za thamani zinazorejeshwa.

Jifunze zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Panua uelewa wako wa API kwa kuchunguza API nyingi za kivinjari zinazopatikana kwa ajili ya uundaji wa wavuti. Chagua moja ya API hizi za kivinjari na utengeneze onyesho dogo:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - Pata eneo la sasa la mtumiaji
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - Tuma arifa za kompyuta
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - Unda violesura shirikishi vya kuburuta vitu
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - Mbinu za hali ya juu za hifadhi ya ndani
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Mbadala wa kisasa wa XMLHttpRequest

**Maswali ya utafiti ya kuzingatia:**
- API hii hutatua matatizo gani ya ulimwengu halisi?
- API hii hushughulikiaje makosa na hali zisizo za kawaida?
- Ni mambo gani ya usalama yanayopaswa kuzingatiwa unapotumia API hii?
- API hii inatumika kwa kiwango gani katika vivinjari mbalimbali?

Baada ya utafiti wako, bainisha sifa zinazofanya API iwe rahisi kwa wasanidi programu na ya kuaminika.

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/26)

## Mapitio na Kujisomea

Katika somo hili ulijifunza kuhusu LocalStorage na API, ambazo zote zina manufaa makubwa kwa wasanidi wavuti wa kitaalamu. Je, unaweza kufikiria jinsi vitu hivi viwili vinavyofanya kazi pamoja? Fikiria jinsi ungeunda usanifu wa tovuti inayohifadhi vitu vitakavyotumiwa na API.

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua kichupo cha Application kwenye DevTools na uchunguze localStorage kwenye tovuti yoyote
- [ ] Unda fomu rahisi ya HTML na ujaribu uthibitishaji wa fomu kwenye kivinjari
- [ ] Jaribu kuhifadhi na kupata data ukitumia localStorage kwenye dashibodi ya kivinjari
- [ ] Kagua data ya fomu inayowasilishwa ukitumia kichupo cha Network

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe dhana za kushughulikia fomu
- [ ] Unda fomu ya kiendelezi cha kivinjari inayohifadhi mapendeleo ya mtumiaji
- [ ] Tekeleza uthibitishaji wa fomu upande wa mteja wenye ujumbe wa makosa unaosaidia
- [ ] Jizoeze kutumia chrome.storage API kuhifadhi data ya kiendelezi
- [ ] Unda kiolesura cha mtumiaji kinachoitikia mipangilio iliyohifadhiwa ya mtumiaji

### 📅 **Ujenzi wa Kiendelezi Wako wa Wiki Nzima**
- [ ] Kamilisha kiendelezi kamili cha kivinjari chenye utendaji wa fomu
- [ ] Fahamu vyema chaguo mbalimbali za hifadhi: local, sync, na session storage
- [ ] Tekeleza vipengele vya hali ya juu vya fomu kama vile ukamilishaji otomatiki na uthibitishaji
- [ ] Ongeza utendaji wa kuagiza/kusafirisha data ya mtumiaji
- [ ] Jaribu kiendelezi chako kwa kina kwenye vivinjari mbalimbali
- [ ] Boresha uzoefu wa mtumiaji na ushughulikiaji wa makosa wa kiendelezi chako

### 🌟 **Umahiri Wako wa API za Wavuti wa Mwezi Mzima**
- [ ] Unda programu changamano kwa kutumia API mbalimbali za hifadhi za kivinjari
- [ ] Jifunze kuhusu mifumo ya uundaji inayotanguliza utendaji bila mtandao
- [ ] Changia katika miradi huria inayohusisha uhifadhi wa data
- [ ] Fahamu vyema uundaji unaolenga kulinda faragha na uzingatiaji wa GDPR
- [ ] Unda maktaba zinazoweza kutumika tena za kushughulikia fomu na kudhibiti data
- [ ] Shiriki maarifa kuhusu API za wavuti na uundaji wa viendelezi

## 🎯 Ratiba Yako ya Kufikia Umahiri wa Uundaji wa Viendelezi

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

### 🛠️ Muhtasari wa Zana Zako za Uundaji wa Mifumo Kamili

Baada ya kukamilisha somo hili, sasa una:
- **Umahiri wa DOM**: Kulenga na kudhibiti vipengele kwa usahihi
- **Utaalamu wa Hifadhi**: Usimamizi wa data endelevu kwa kutumia localStorage
- **Uunganishaji wa API**: Upataji wa data wa wakati halisi na uchanganuzi wa JSON
- **Upangaji Programu Asinkroni**: Operesheni zisizozuia utendaji kwa kutumia JavaScript ya kisasa
- **Ushughulikiaji wa Makosa**: Programu imara zinazoshughulikia hitilafu kwa ustadi
- **Uzoefu wa Mtumiaji**: Hali za upakiaji, uthibitishaji, na mwingiliano laini
- **Mifumo ya Kisasa**: fetch API, async/await, na vipengele vya ES6+

**Ujuzi wa Kitaalamu Uliopata**: Umetekeleza mifumo inayotumika katika:
- **Programu za Wavuti**: Programu za ukurasa mmoja zenye vyanzo vya data vya nje
- **Uundaji wa Programu za Simu**: Programu zinazoendeshwa na API zenye uwezo wa kufanya kazi bila mtandao
- **Programu za Kompyuta**: Programu za Electron zenye hifadhi endelevu
- **Mifumo ya Biashara**: Uthibitishaji, uwekaji akiba, na ushughulikiaji wa makosa
- **Mifumo ya Kisasa ya Uundaji**: Mifumo ya usimamizi wa data ya React/Vue/Angular

**Hatua Inayofuata**: Uko tayari kuchunguza mada za hali ya juu kama vile mikakati ya uwekaji akiba, miunganisho ya WebSocket ya wakati halisi, au usimamizi changamano wa hali!

## Kazi

[Tumia API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->