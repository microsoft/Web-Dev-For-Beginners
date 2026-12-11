# Bygg en bankapp, del 3: Metoder för att hämta och använda data

Tänk på Företagets dator i Star Trek – när kapten Picard frågar om skeppets status visas informationen direkt, utan att hela gränssnittet stängs ned och byggs upp igen. Det här smidiga informationsflödet är precis vad vi ska bygga här med dynamisk datahämtning.

Just nu är din bankapp som en tryckt tidning – informativ men statisk. Vi ska förvandla den till något som mer liknar NASA:s kontrollcenter, där data flödar kontinuerligt och uppdateras i realtid utan att avbryta användarens arbetsflöde.

Du får lära dig att kommunicera med servrar asynkront, hantera data som anländer vid olika tidpunkter och omvandla rå information till något meningsfullt för dina användare. Det är skillnaden mellan en demo och programvara som är redo för produktion.

## ⚡ Vad du kan göra på 5 minuter

**Snabbstart för upptagna utvecklare**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **Minut 1–2**: Starta din API-server (`cd api && npm start`) och testa anslutningen
- **Minut 3**: Skapa en enkel `getAccount()` funktion med fetch
- **Minut 4**: Koppla inloggningsformuläret till `action="javascript:login()"`
- **Minut 5**: Testa inloggningen och se hur kontouppgifter visas i konsolen

**Snabba testkommandon**:
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

**Varför det här är viktigt**: På 5 minuter får du se magin med asynkron datahämtning, som driver alla moderna webbapplikationer. Det här är grunden som gör att appar känns responsiva och levande.

## 🗺️ Din läranderesa genom datadrivna webbapplikationer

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

**Resans mål**: När lektionen är slut förstår du hur moderna webbapplikationer hämtar, bearbetar och visar data dynamiskt och skapar de sömlösa användarupplevelser vi förväntar oss av professionella applikationer.

## Quiz före lektionen

[Quiz före lektionen](https://ff-quizzes.netlify.app/web/quiz/45)

### Förkunskaper

Innan du börjar med datahämtning bör du se till att du har följande komponenter redo:

- **Föregående lektion**: Slutför [inloggnings- och registreringsformuläret](../2-forms/README.md) – vi bygger vidare på den grunden
- **Lokal server**: Installera [Node.js](https://nodejs.org) och [starta API-servern](../api/README.md) för att tillhandahålla kontouppgifter
- **API-anslutning**: Testa serveranslutningen med det här kommandot:

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

Det här snabba testet säkerställer att alla komponenter kommunicerar som de ska:
- Kontrollerar att Node.js körs som det ska på ditt system
- Bekräftar att API-servern är aktiv och svarar
- Kontrollerar att din app kan nå servern (ungefär som att kontrollera radiokontakten före ett uppdrag)

## 🧠 Översikt över datahanteringens ekosystem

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

**Grundprincip**: Moderna webbapplikationer är system för dataorkestrering – de samordnar användargränssnitt, server-API:er och webbläsarens säkerhetsmodeller för att skapa smidiga och responsiva upplevelser.

---

## Förstå datahämtning i moderna webbappar

Sättet som webbapplikationer hanterar data på har förändrats dramatiskt under de senaste två decennierna. Om du förstår den här utvecklingen kommer du att uppskatta varför moderna tekniker som AJAX och Fetch API är så kraftfulla och varför de har blivit oumbärliga verktyg för webbutvecklare.

Vi ska utforska hur traditionella webbplatser fungerade jämfört med de dynamiska, responsiva applikationer vi bygger i dag.

### Traditionella flersidiga applikationer (MPA)

I webbens barndom var varje klick som att byta kanal på en gammal tv – skärmen blev tom och ställde sedan långsamt in sig på det nya innehållet. Så såg verkligheten ut för de tidiga webbapplikationerna, där varje interaktion innebar att hela sidan byggdes om från grunden.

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

![Uppdateringsflöde i en flersidig applikation](../../../../translated_images/sv/mpa.7f7375a1a2d4aa77.webp)

**Varför det här kändes klumpigt:**
- Varje klick innebar att hela sidan byggdes om från grunden
- Användarna blev avbrutna mitt i tankegången av de irriterande sidblinkningarna
- Din internetanslutning fick jobba övertid med att upprepade gånger hämta samma sidhuvud och sidfot
- Det kändes mer som att klicka sig igenom ett arkivskåp än att använda programvara

### Moderna enkelsidiga applikationer (SPA)

AJAX (Asynkron JavaScript och XML) förändrade hela det här paradigmet. Precis som den modulära utformningen av den internationella rymdstationen, där astronauter kan byta ut enskilda komponenter utan att bygga om hela konstruktionen, gör AJAX att vi kan uppdatera delar av en webbsida utan att läsa in allt på nytt. Trots att namnet nämner XML använder vi oftast JSON i dag, men grundprincipen är densamma: uppdatera bara det som behöver ändras.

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

![Uppdateringsflöde i en enkelsidig applikation](../../../../translated_images/sv/spa.268ec73b41f992c2.webp)

**Varför SPA:er känns så mycket bättre:**
- Bara de delar som faktiskt har ändrats uppdateras (smart, eller hur?)
- Inga fler störande avbrott – användarna kan behålla fokus
- Mindre data som skickas över nätverket ger snabbare inläsning
- Allt känns snabbt och responsivt, som apparna i din telefon

### Utvecklingen fram till det moderna Fetch API

Moderna webbläsare tillhandahåller [`Fetch` API:et](https://developer.mozilla.org/docs/Web/API/Fetch_API), som ersätter det äldre [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest). Precis som skillnaden mellan att använda telegraf och e-post använder Fetch API promises för renare asynkron kod och hanterar JSON på ett naturligt sätt.

| Funktion | XMLHttpRequest | Fetch API |
|---------|----------------|----------|
| **Syntax** | Komplex, callback-baserad | Ren och promise-baserad |
| **JSON-hantering** | Manuell parsning krävs | Inbyggd `.json()` metod |
| **Felhantering** | Begränsad felinformation | Omfattande feldetaljer |
| **Modernt stöd** | Kompatibilitet med äldre system | ES6+ promises och async/await |

> 💡 **Webbläsarkompatibilitet**: Goda nyheter – Fetch API fungerar i alla moderna webbläsare! Om du är nyfiken på specifika versioner [caniuse.com](https://caniuse.com/fetch) har all information om kompatibilitet.
> 
**Sammanfattningsvis:**
- Fungerar utmärkt i Chrome, Firefox, Safari och Edge (i princip överallt där dina användare finns)
- Det är bara Internet Explorer som behöver extra hjälp (och ärligt talat är det dags att släppa IE)
- Förbereder dig perfekt för de eleganta async/await-mönster vi använder senare

### Implementera användarinloggning och datahämtning

Nu ska vi implementera inloggningssystemet som förvandlar din bankapp från en statisk visning till en fungerande applikation. Precis som autentiseringsprotokollen i säkra militära anläggningar verifierar vi användaruppgifterna och ger sedan åtkomst till användarens specifika data.

Vi bygger upp detta stegvis, med början i grundläggande autentisering och därefter funktioner för datahämtning.

#### Steg 1: Skapa grunden till inloggningsfunktionen

Öppna din `app.js` fil och lägg till en ny `login` funktion. Den hanterar autentiseringen av användaren:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**Vi går igenom vad koden gör:**
- Det där `async` nyckelordet? Det säger till JavaScript: ”Hallå, den här funktionen kanske behöver vänta på saker.”
- Vi hämtar formuläret från sidan (inget märkvärdigt, vi letar bara upp det med dess ID)
- Sedan hämtar vi det användaren skrev som användarnamn
- Här är ett smart knep: du kan komma åt alla formulärelement via deras `name` attribut – du behöver inte anropa getElementById separat!

> 💡 **Mönster för formuläråtkomst**: Du kan komma åt alla formulärkontroller via deras namn (som anges i HTML med hjälp av attributet `name` som en egenskap på formulärelementet. Det ger ett rent och lättläst sätt att hämta formulärdata.) på formulärelementet. Det ger ett rent och lättläst sätt att hämta formulärdata.

#### Steg 2: Skapa funktionen för att hämta kontouppgifter

Därefter skapar vi en särskild funktion för att hämta kontouppgifter från servern. Den följer samma mönster som registreringsfunktionen, men fokuserar på att hämta data:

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

**Det här gör koden:**
- **Använder** det moderna `fetch` API:et för att begära data asynkront
- **Skapar** en URL för en GET-begäran med användarnamnsparametern
- **Använder** `encodeURIComponent()` för att hantera specialtecken i URL:er på ett säkert sätt
- **Omvandlar** svaret till JSON-format för att göra det enkelt att bearbeta data
- **Hanterar** fel på ett smidigt sätt genom att returnera ett felobjekt i stället för att krascha

> ⚠️ **Säkerhetsinformation**: Funktionen `encodeURIComponent()` hanterar specialtecken i URL:er. Precis som kodningssystemen som används inom marin kommunikation ser den till att meddelandet kommer fram exakt som avsett och förhindrar att tecken som ”#” eller ”&” misstolkas.
> 
**Därför är det viktigt:**
- Förhindrar att specialtecken förstör URL:er
- Skyddar mot attacker som manipulerar URL:er
- Säkerställer att servern får avsedda data
- Följer säkra kodningsrutiner

#### Förstå HTTP GET-begäranden

Här är något som kanske överraskar dig: när du använder `fetch` utan några extra alternativ skapar den automatiskt en [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET) begäran. Det passar perfekt för det vi gör – vi frågar servern: ”Hej, kan jag få se den här användarens kontouppgifter?”

Tänk på GET-begäranden som att artigt be om att få låna en bok från biblioteket – du ber om att få se något som redan finns. POST-begäranden (som vi använde för registrering) är mer som att lämna in en ny bok för att lägga till den i samlingen.

| Aspekt | GET-begäran | POST-begäran |
|--------|-------------|-------------|
| **Syfte** | Hämta befintliga data | Skicka nya data till servern |
| **Parametrar** | I URL-sökvägen/frågesträngen | I begärandekroppen |
| **Cachning** | Kan cachas av webbläsare | Cachas vanligtvis inte |
| **Säkerhet** | Synliga i URL:en/loggar | Dolda i begärandekroppen |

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

#### Steg 3: Sätt ihop allt

Nu kommer den roliga delen – vi kopplar funktionen för att hämta kontouppgifter till inloggningsprocessen. Här faller allt på plats:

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

Funktionen följer en tydlig ordningsföljd:
- Hämta användarnamnet från formulärfältet
- Begär användarens kontouppgifter från servern
- Hantera eventuella fel som uppstår under processen
- Spara kontouppgifterna och gå till instrumentpanelen om allt lyckas

> 🎯 **Async/await-mönstret**: Eftersom `getAccount` är en asynkron funktion använder vi nyckelordet `await` för att pausa körningen tills servern svarar. Då fortsätter inte koden med odefinierade data.

#### Steg 4: Skapa en plats för dina data

Appen behöver någonstans att spara kontouppgifterna när de har lästs in. Tänk på det som appens korttidsminne – en plats där den aktuella användarens data finns nära till hands. Lägg till den här raden högst upp i din `app.js` fil:

```javascript
// This holds the current user's account data
let account = null;
```

**Därför behöver vi detta:**
- Gör kontouppgifterna tillgängliga var som helst i appen
- Att börja med `null` betyder ”ingen är inloggad än”
- Uppdateras när någon loggar in eller registrerar sig
- Fungerar som en enda källa till sanning – ingen förvirring om vem som är inloggad

#### Steg 5: Koppla in formuläret

Nu kopplar vi den nya inloggningsfunktionen till HTML-formuläret. Uppdatera formulärtaggen så här:

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**Det här lilla ändrar följande:**
- Hindrar formuläret från att utföra standardbeteendet ”läs in hela sidan igen”
- Anropar din anpassade JavaScript-funktion i stället
- Håller allt smidigt och likt en enkelsidig app
- Ger dig full kontroll över vad som händer när användarna klickar på ”Logga in”

#### Steg 6: Förbättra registreringsfunktionen

För enhetlighetens skull uppdaterar du `register` funktionen så att den också sparar kontouppgifter och går till instrumentpanelen:

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**Den här förbättringen ger:**
- **Smidig** övergång från registrering till instrumentpanelen
- **Enhetlig** användarupplevelse vid inloggning och registrering
- **Omedelbar** åtkomst till kontouppgifter efter en lyckad registrering

#### Testa implementationen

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

**Dags att provköra:**
1. Skapa ett nytt konto och kontrollera att allt fungerar
2. Testa att logga in med samma uppgifter
3. Titta i webbläsarens konsol (F12) om något verkar fel
4. Kontrollera att du kommer till instrumentpanelen när du har loggat in

Få inte panik om något inte fungerar! De flesta problem är enkla att lösa, till exempel stavfel eller att API-servern inte har startats.

#### Lite kort om magin bakom olika ursprung

Du kanske undrar: ”Hur kan webbappen prata med API-servern när de körs på olika portar?” Bra fråga! Det här handlar om något som alla webbutvecklare stöter på förr eller senare.

> 🔒 **Säkerhet mellan olika ursprung**: Webbläsare tillämpar en ”same-origin-policy” för att förhindra otillåten kommunikation mellan olika domäner. Precis som kontrollsystemet vid Pentagon kontrollerar de att kommunikationen är godkänd innan dataöverföring tillåts.
> 
**I vår konfiguration:**
- körs webbappen på `localhost:3000` (utvecklingsservern)
- körs API-servern på `localhost:5000` (servern för backend)
- API-servern innehåller [CORS-rubriker](https://developer.mozilla.org/docs/Web/HTTP/CORS) som uttryckligen tillåter kommunikation från webbappen

Den här konfigurationen återspeglar verklig utveckling, där frontend- och backendapplikationer vanligtvis körs på separata servrar.

> 📚 **Läs mer**: Fördjupa dig i API:er och datahämtning med den här omfattande [Microsoft Learn-modulen om API:er](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon).

## Gör dina data synliga i HTML

Nu ska vi göra hämtade data synliga för användarna genom DOM-manipulering. Precis som när man framkallar fotografier i ett mörkrum omvandlar vi osynliga data till något som användarna kan se och interagera med.

DOM-manipulation är tekniken som förvandlar statiska webbsidor till dynamiska applikationer som uppdaterar sitt innehåll utifrån användarinteraktioner och svar från servern.

### Välj rätt verktyg för jobbet

När du vill uppdatera HTML med JavaScript har du flera alternativ. Tänk på dem som olika verktyg i en verktygslåda – vart och ett passar perfekt för särskilda uppgifter:

| Metod | Vad den passar bäst för | När du ska använda den | Säkerhetsnivå |
|--------|---------------------|----------------|--------------|
| `textContent` | Visa användardata på ett säkert sätt | Varje gång du visar text | ✅ Helt säker |
| `createElement()` + `append()` | Skapa komplexa layouter | Skapa nya avsnitt/listor | ✅ Bergsäker |
| `innerHTML` | Ange HTML-innehåll | ⚠️ Försök att undvika det här | ❌ Riskabelt |

#### Det säkra sättet att visa text: textContent

Egenskapen [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) är din bästa vän när du visar användardata. Den fungerar som en dörrvakt för webbsidan – inget skadligt släpps igenom:

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**Fördelar med textContent:**
- Behandlar allt som vanlig text (förhindrar att skript körs)
- Rensar automatiskt befintligt innehåll
- Effektivt för enkla textuppdateringar
- Ger inbyggt skydd mot skadligt innehåll

#### Skapa dynamiska HTML-element

För mer komplext innehåll kan du kombinera [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) med metoden [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) :

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**Så fungerar metoden:**
- **Skapar** nya DOM-element programmatiskt
- **Ger** full kontroll över elementens attribut och innehåll
- **Möjliggör** komplexa, nästlade elementstrukturer
- **Bevarar** säkerheten genom att skilja struktur från innehåll

> ⚠️ **Säkerhetsaspekt**: Även om [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) förekommer i många handledningar kan den köra inbäddade skript. Precis som säkerhetsprotokollen på CERN förhindrar obehörig kodkörning ger användning av `textContent` och `createElement` säkrare alternativ.
> 
**Risker med innerHTML:**
- Kör alla `<script>` -taggar i användardata
- Sårbart för kodinjektionsattacker
- Skapar potentiella säkerhetsbrister
- De säkrare alternativen vi använder ger motsvarande funktionalitet

### Gör felmeddelanden användarvänliga

Just nu visas inloggningsfel bara i webbläsarens konsol, som användarna inte kan se. Ungefär som skillnaden mellan en pilots interna diagnostik och informationssystemet för passagerare behöver vi förmedla viktig information via rätt kanal.

Synliga felmeddelanden ger användarna omedelbar återkoppling om vad som gick fel och hur de kan gå vidare.

#### Steg 1: Skapa en plats för felmeddelanden

Börja med att ge felmeddelanden en plats i HTML-koden. Lägg till det här precis före inloggningsknappen så att användarna naturligt ser det:

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**Det här händer:**
- Vi skapar en tom behållare som förblir osynlig tills den behövs
- Den placeras där användarna naturligt tittar efter att ha klickat på ”Logga in”
- Attributet `role="alert"` är en fin detalj för skärmläsare – det talar om för hjälpmedel att ”det här är viktigt!"
- Det unika `id` ger vår JavaScript-kod ett enkelt sätt att hitta elementet

#### Steg 2: Skapa en praktisk hjälpfunktion

Vi skapar en liten hjälpfunktion som kan uppdatera texten i vilket element som helst. Det här är en sådan funktion som man ”skriver en gång och använder överallt” och som sparar tid:

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**Fördelar med funktionen:**
- Enkelt gränssnitt som bara kräver ett element-ID och textinnehåll
- Hittar och uppdaterar DOM-element på ett säkert sätt
- Återanvändbart mönster som minskar duplicerad kod
- Ger ett konsekvent uppdateringsbeteende i hela applikationen

#### Steg 3: Visa fel där användarna kan se dem

Nu byter vi ut det dolda konsolmeddelandet mot något som användarna faktiskt kan se. Uppdatera inloggningsfunktionen:

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**Den här lilla ändringen gör stor skillnad:**
- Felmeddelanden visas precis där användarna tittar
- Inga fler mystiska, tysta fel
- Användarna får omedelbar och användbar återkoppling
- Appen känns mer professionell och genomtänkt

När du nu testar med ett ogiltigt konto visas ett hjälpsamt felmeddelande direkt på sidan!

![Skärmbild som visar felmeddelandet vid inloggning](../../../../translated_images/sv/login-error.416fe019b36a6327.webp)

#### Steg 4: Inkludera alla med tillgänglighet

Här är en smart sak med det `role="alert"` som vi lade till tidigare – det är inte bara dekoration! Det här lilla attributet skapar något som kallas en [live-region](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions) som omedelbart meddelar ändringar till skärmläsare:

```html
<div id="loginError" role="alert"></div>
```

**Därför är det viktigt:**
- Användare av skärmläsare hör felmeddelandet så snart det visas
- Alla får samma viktiga information, oavsett hur de navigerar
- Det är ett enkelt sätt att göra appen användbar för fler
- Visar att du bryr dig om att skapa inkluderande upplevelser

Små detaljer som den här skiljer bra utvecklare från riktigt bra!

### 🎯 Pedagogisk avstämning: autentiseringsmönster

**Pausa och reflektera**: Du har just implementerat ett komplett autentiseringsflöde. Det här är ett grundläggande mönster inom webbutveckling.

**Snabb självbedömning**:
- Kan du förklara varför vi använder async/await för API-anrop?
- Vad skulle hända om vi glömde `encodeURIComponent()` funktionen?
- Hur förbättrar felhanteringen användarupplevelsen?

**Koppling till verkligheten**: Mönstren du har lärt dig här (asynkron datahämtning, felhantering, återkoppling till användaren) används i alla större webbapplikationer, från sociala medier till e-handelsplatser. Du utvecklar färdigheter på produktionsnivå!

**Utmanande fråga**: Hur skulle du kunna ändra det här autentiseringssystemet för att hantera flera användarroller (kund, administratör, kassör)? Fundera på vilka ändringar som behövs i datastrukturen och användargränssnittet.

#### Steg 5: Använd samma mönster för registrering

Implementera samma felhantering i registreringsformuläret för att hålla det konsekvent:

1. **Lägg till** ett element för felmeddelanden i registreringens HTML-kod:
```html
<div id="registerError" role="alert"></div>
```

2. **Uppdatera** registreringsfunktionen så att den använder samma mönster för att visa fel:
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**Fördelar med konsekvent felhantering:**
- **Ger** en enhetlig användarupplevelse i alla formulär
- **Minskar** den kognitiva belastningen genom att använda välbekanta mönster
- **Förenklar** underhållet med återanvändbar kod
- **Säkerställer** att tillgänglighetsstandarder uppfylls i hela appen

## Skapa din dynamiska kontrollpanel

Nu förvandlar vi den statiska kontrollpanelen till ett dynamiskt gränssnitt som visar verkliga kontouppgifter. Ungefär som skillnaden mellan ett tryckt flygschema och flygplatsens avgångstavlor i realtid går vi från statisk information till uppdaterade, responsiva vyer.

Med hjälp av DOM-manipulationsteknikerna du har lärt dig skapar vi en kontrollpanel som automatiskt uppdateras med aktuell kontoinformation.

### Lär känna dina data

Innan vi börjar bygga tar vi en titt på vilken sorts data servern skickar tillbaka. När någon loggar in utan problem får du en hel skattkista med information att arbeta med:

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

**Den här datastrukturen ger:**
- **`user`**: Perfekt för att anpassa upplevelsen (”Välkommen tillbaka, Sarah”!")
- **`currency`**: Ser till att belopp visas korrekt
- **`description`**: Ett lättbegripligt namn för kontot
- **`balance`**: Det mycket viktiga aktuella saldot
- **`transactions`**: Den fullständiga transaktionshistoriken med alla detaljer

Allt du behöver för att skapa en professionell bankkontopanel!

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

> 💡 **Proffstips**: Vill du se kontrollpanelen direkt? Använd användarnamnet `test` när du loggar in – det har exempeldata förinlästa så att du kan se allt fungera utan att först behöva skapa transaktioner.
> 
**Därför är testkontot praktiskt:**
- Innehåller redan inlästa, realistiska exempeldata
- Perfekt för att se hur transaktioner visas
- Utmärkt för att testa funktionerna i kontrollpanelen
- Du slipper skapa exempeldata manuellt

### Skapa visningselementen för kontrollpanelen

Vi bygger gränssnittet för kontrollpanelen steg för steg, med början i kontots sammanfattningsinformation och sedan mer komplexa funktioner som transaktionslistor.

#### Steg 1: Uppdatera HTML-strukturen

Börja med att ersätta det statiska avsnittet ”Saldo” med dynamiska platshållare som JavaScript kan fylla i:

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

Lägg sedan till ett avsnitt för kontobeskrivningen. Eftersom det fungerar som en rubrik för innehållet i kontrollpanelen använder du semantisk HTML:

```html
<h2 id="description"></h2>
```

**Så fungerar HTML-strukturen:**
- **Använder** separata `<span>` element för saldo och valuta så att de kan styras var för sig
- **Tilldelar** unika ID:n till varje element så att JavaScript kan hitta dem
- **Följer** semantisk HTML genom att använda `<h2>` för kontobeskrivningen
- **Skapar** en logisk hierarki för skärmläsare och SEO

> ✅ **Tillgänglighetstips**: Kontobeskrivningen fungerar som en rubrik för innehållet i kontrollpanelen, så den märks upp semantiskt som en rubrik. Läs mer om hur [rubrikstrukturen](https://webaim.org/techniques/semanticstructure/) påverkar tillgängligheten. Kan du hitta andra element på sidan som skulle ha nytta av rubriktaggar?

#### Steg 2: Skapa funktionen som uppdaterar kontrollpanelen

Skapa nu en funktion som fyller kontrollpanelen med verkliga kontouppgifter:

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

**Så här fungerar funktionen, steg för steg:**
- **Kontrollerar** att kontouppgifter finns innan den fortsätter
- **Omdirigerar** oautentiserade användare tillbaka till inloggningssidan
- **Uppdaterar** kontobeskrivningen med den återanvändbara `updateElement` funktionen
- **Formaterar** saldot så att det alltid visas med två decimaler
- **Visar** rätt valutasymbol

> 💰 **Valutaformatering**: Den här [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) metoden är ovärderlig! Den ser till att saldot alltid ser ut som ett riktigt penningbelopp – ”75,00” i stället för bara ”75”. Användarna uppskattar att se välbekant valutaformatering.

#### Steg 3: Se till att kontrollpanelen uppdateras

För att kontrollpanelen ska uppdateras med aktuella uppgifter varje gång någon besöker den behöver vi koppla in den i navigeringssystemet. Om du har gjort uppgiften från [lektion 1](../1-template-route/assignment.md), bör det kännas bekant. Om inte, oroa dig inte – här är det du behöver:

Lägg till detta i slutet av din `updateRoute()` funktion:

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

Uppdatera sedan dina rutter så att initieringen av kontrollpanelen inkluderas:

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**Det här gör den smarta lösningen:**
- Kontrollerar om en rutt har särskild initieringskod
- Kör koden automatiskt när rutten läses in
- Ser till att kontrollpanelen alltid visar aktuell information
- Håller routningslogiken ren och välorganiserad

#### Testa kontrollpanelen

Testa kontrollpanelen efter att du har genomfört ändringarna:

1. **Logga in** med ett testkonto
2. **Kontrollera** att du omdirigeras till kontrollpanelen
3. **Kontrollera** att kontobeskrivning, saldo och valuta visas korrekt
4. **Prova att logga ut och in igen** för att säkerställa att uppgifterna uppdateras som de ska

Kontrollpanelen bör nu visa dynamisk kontoinformation som uppdateras utifrån den inloggade användarens uppgifter!

## Skapa smarta transaktionslistor med mallar

I stället för att skapa HTML manuellt för varje transaktion använder vi mallar för att automatiskt skapa en enhetlig formatering. Precis som standardiserade komponenter i rymdfarkosttillverkning ser mallar till att varje transaktionsrad följer samma struktur och utseende.

Den här tekniken fungerar effektivt för allt från några få transaktioner till tusentals, samtidigt som prestanda och presentation förblir enhetliga.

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

### Steg 1: Skapa transaktionsmallen

Lägg först till en återanvändbar mall för transaktionsrader i HTML-koden `<body>`:

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**Så fungerar HTML-mallar:**
- **Definierar** strukturen för en enskild tabellrad
- **Förblir** osynlig tills den klonas och fylls i med JavaScript
- **Innehåller** tre celler för datum, beskrivning och belopp
- **Ger** ett återanvändbart mönster för enhetlig formatering

### Steg 2: Förbered tabellen för dynamiskt innehåll

Lägg sedan till en `id` i tabellens innehåll så att JavaScript enkelt kan hitta den:

```html
<tbody id="transactions"></tbody>
```

**Det här åstadkommer du:**
- **Skapar** ett tydligt mål för att infoga transaktionsrader
- **Skiljer** tabellstrukturen från det dynamiska innehållet
- **Möjliggör** enkel rensning och återfyllning av transaktionsuppgifter

### Steg 3: Skapa en fabriksfunktion för transaktionsrader

Skapa nu en funktion som omvandlar transaktionsdata till HTML-element:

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

**Så fungerar fabriksfunktionen:**
- **Hämtar** mallens element med hjälp av dess ID
- **Klonar** mallinnehållet för säker bearbetning
- **Väljer** tabellraden i det klonade innehållet
- **Fyller i** varje cell med transaktionsdata
- **Formaterar** beloppet så att det visas med rätt antal decimaler
- **Returnerar** den färdiga raden, redo att infogas

### Steg 4: Skapa flera transaktionsrader effektivt

Lägg till den här koden i din `updateDashboard()` funktion för att visa alla transaktioner:

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**Så fungerar den här effektiva metoden:**
- **Skapar** ett dokumentfragment för att gruppera DOM-åtgärder
- **Itererar** igenom alla transaktioner i kontouppgifterna
- **Skapar** en rad för varje transaktion med hjälp av fabriksfunktionen
- **Samlar** alla rader i fragmentet innan det läggs till i DOM:en
- **Utför** en enda DOM-uppdatering i stället för flera enskilda infogningar

> ⚡ **Prestandaoptimering**: [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) fungerar ungefär som monteringsprocessen hos Boeing – komponenter förbereds vid sidan av huvudlinjen och installeras sedan som en komplett enhet. Den här satsvisa metoden minimerar omflöden i DOM genom att göra en enda infogning i stället för flera enskilda operationer.

### Steg 5: Förbättra uppdateringsfunktionen för blandat innehåll

Din `updateElement()` funktion

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**Viktiga förbättringar i den här uppdateringen:**
- **Rensar** befintligt innehåll innan nytt innehåll läggs till
- **Accepterar** antingen textsträngar eller DOM-noder som parametrar
- **Använder** den [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) metoden för flexibilitet
- **Bibehåller** bakåtkompatibilitet med befintlig textbaserad användning

### Testkör din instrumentpanel

Dags för sanningens ögonblick! Så här fungerar din dynamiska instrumentpanel:

1. Logga in med `test` kontot (det innehåller exempeldata som redan är färdiga att användas)
2. Gå till instrumentpanelen
3. Kontrollera att transaktionsraderna visas med rätt formatering
4. Se till att datum, beskrivningar och belopp ser bra ut

Om allt fungerar som det ska bör du se en fullt fungerande transaktionslista på instrumentpanelen! 🎉

**Det här har du åstadkommit:**
- Byggt en instrumentpanel som kan hantera hur mycket data som helst
- Skapat återanvändbara mallar för konsekvent formatering
- Implementerat effektiva tekniker för DOM-manipulering
- Utvecklat funktioner som kan mäta sig med produktionsklara bankapplikationer

Du har nu omvandlat en statisk webbsida till en dynamisk webbapplikation.

### 🎯 Pedagogisk avstämning: Generering av dynamiskt innehåll

**Förståelse för arkitekturen**: Du har implementerat en avancerad pipeline från data till gränssnitt som liknar mönster i ramverk som React, Vue och Angular.

**Viktiga begrepp du har lärt dig**:
- **Mallbaserad rendering**: Skapa återanvändbara UI-komponenter
- **Dokumentfragment**: Optimera DOM-prestanda
- **Säker DOM-manipulering**: Förebygga säkerhetsbrister
- **Datatransformering**: Omvandla serverdata till användargränssnitt

**Koppling till branschen**: De här teknikerna utgör grunden för moderna frontend-ramverk. Reacts virtuella DOM, Vues mallsystem och Angulars komponentarkitektur bygger alla på dessa grundläggande begrepp.

**Reflektionsfråga**: Hur skulle du utöka det här systemet så att det hanterar uppdateringar i realtid (som när nya transaktioner visas automatiskt)? Fundera på WebSockets eller Server-Sent Events.

---

## 📈 Din utvecklingsresa inom datahantering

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

**🎓 Milstolpe på vägen mot examen**: Du har framgångsrikt byggt en komplett datadriven webbapplikation med moderna JavaScript-mönster. De här kunskaperna är direkt användbara när du arbetar med ramverk som React, Vue eller Angular.

**🔄 Nästa nivå**:
- Redo att utforska frontend-ramverk som bygger vidare på de här koncepten
- Förberedd på att implementera realtidsfunktioner med WebSockets
- Redo att bygga progressiva webbappar med funktioner som fungerar offline
- Har lagt grunden för att lära dig avancerade mönster för tillståndshantering

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att genomföra följande utmaning:

**Beskrivning:** Utöka bankappen med en funktion för att söka efter och filtrera transaktioner, så att användarna kan hitta specifika transaktioner utifrån datumintervall, belopp eller beskrivning.

**Prompt:** Skapa en sökfunktion för bankappen som innehåller: 1) Ett sökformulär med inmatningsfält för datumintervall (från/till), minsta belopp/, högsta belopp och nyckelord i transaktionsbeskrivningen, 2) En `filterTransactions()` funktion som filtrerar arrayen account.transactions utifrån sökkriterierna, 3) Uppdatera `updateDashboard()` funktionen så att den visar filtrerade resultat, och 4) Lägg till en knapp med texten ”Rensa filter” för att återställa vyn. Använd moderna JavaScript-arraymetoder som `filter()` och hantera specialfall där sökkriterier saknas.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning

Redo att ta bankappen till nästa nivå? Vi ska få den att se ut och kännas som något du faktiskt skulle vilja använda. Här är några idéer som kan sätta fart på kreativiteten:

**Gör den snygg**: Lägg till CSS-formatering för att förvandla din fungerande instrumentpanel till något som är visuellt tilltalande. Satsa på rena linjer, bra avstånd och kanske några diskreta animationer.

**Gör den responsiv**: Prova att använda [mediefrågor](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) för att skapa en [responsiv design](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks) som fungerar utmärkt på telefoner, surfplattor och datorer. Användarna kommer att tacka dig!

**Lägg till lite finess**: Fundera på att färgkoda transaktioner (grönt för inkomster, rött för utgifter), lägga till ikoner eller skapa hovringseffekter som gör gränssnittet interaktivt.

Så här skulle en välpolerad instrumentpanel kunna se ut:

![Skärmbild av ett exempel på instrumentpanelen efter formatering](../../../../translated_images/sv/screen2.123c82a831a1d14a.webp)

Du behöver inte få den att se exakt likadan ut – använd den som inspiration och gör den till din egen!

## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://ff-quizzes.netlify.app/web/quiz/46)

## Uppgift

[Refaktorisera och kommentera koden din](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->