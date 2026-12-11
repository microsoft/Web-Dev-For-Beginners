# Bygg en bankapp, del 1: HTML-mallar och rutter i en webbapp

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

När Apollo 11:s styrdator navigerade mot månen 1969 behövde den växla mellan olika program utan att starta om hela systemet. Moderna webbappar fungerar på liknande sätt – de ändrar det du ser utan att läsa in allt från början. Det ger den smidiga och responsiva upplevelse som användarna förväntar sig i dag.

Till skillnad från traditionella webbplatser, som läser in hela sidor på nytt vid varje interaktion, uppdaterar moderna webbappar bara de delar som behöver ändras. Det här tillvägagångssättet, ungefär som när kontrollcentralen växlar mellan olika vyer samtidigt som kommunikationen upprätthålls, skapar den smidiga upplevelse vi har kommit att förvänta oss.

Det här är vad som gör skillnaden så dramatisk:

| Aspekt | Traditionella webbappar med flera sidor | Moderna ensidiga webbappar |
|--------|----------------------------|-------------------------|
| **Navigering** | Hela sidan läses in på nytt för varje vy | Innehållet växlas direkt |
| **Prestanda** | Långsammare eftersom hela HTML-dokument hämtas | Snabbare med partiella uppdateringar |
| **Användarupplevelse** | Störande sidblinkningar | Smidiga övergångar som i en app |
| **Datadelning** | Svårt mellan sidor | Enkel tillståndshantering |
| **Utveckling** | Flera HTML-filer att underhålla | En HTML-fil med dynamiska mallar |

**Förstå utvecklingen:**
- **Traditionella appar** kräver serverförfrågningar vid varje navigeringsåtgärd
- **Moderna SPA:er** läses in en gång och uppdaterar innehållet dynamiskt med JavaScript
- **Användarnas förväntningar** favoriserar nu omedelbara, sömlösa interaktioner
- **Prestandafördelar** omfattar minskad bandbreddsanvändning och snabbare svar

I den här lektionen bygger vi en bankapp med flera vyer som växlar sömlöst mellan varandra. Precis som forskare använder modulära instrument som kan konfigureras om för olika experiment, använder vi HTML-mallar som återanvändbara komponenter som kan visas vid behov.

Du får arbeta med HTML-mallar (återanvändbara ritningar för olika vyer), JavaScript-routning (systemet som växlar mellan vyer)och webbläsarens historik-API (som ser till att bakåtknappen fungerar som förväntat). Det här är samma grundläggande tekniker som används av ramverk som React, Vue och Angular.

När du är klar har du en fungerande bankapp som demonstrerar professionella principer för ensidiga webbappar.

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## Förkunskapstest

[Förkunskapstest](https://ff-quizzes.netlify.app/web/quiz/41)

### Det här behöver du

Vi behöver en lokal webbserver för att testa bankappen. Installera [Node.js](https://nodejs.org) och kör `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` från mappen där din `index.html`finns. Öppna `http://localhost:3000` i webbläsaren. Proxyalternativet visar appen även om du uppdaterar en rutt, till exempel `/login`.

### Förberedelser

Skapa en mapp med namnet `bank` på datorn och skapa en fil med namnet `index.html` i den. Vi utgår från den här HTML- [grundmallen](https://en.wikipedia.org/wiki/Boilerplate_code):

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**Den här grundmallen innehåller följande:**
- **Skapar** HTML5-dokumentets struktur med en korrekt DOCTYPE-deklaration
- **Konfigurerar** teckenkodningen till UTF-8 för stöd för internationell text
- **Möjliggör** responsiv design med viewport-metataggen för kompatibilitet med mobila enheter
- **Anger** en beskrivande titel som visas på webbläsarfliken
- **Skapar** en ren body-sektion där vi bygger vår app

> 📁 **Förhandsvisning av projektstrukturen**
> 
> **När du är klar med den här lektionen kommer projektet att innehålla:**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Filernas ansvarsområden:**
> - **index.html**: Innehåller alla mallar och tillhandahåller appens struktur
> - **app.js**: Hanterar routning, navigering och mallhantering
> - **Mallar**: Definierar gränssnittet för inloggning, översikt och andra vyer

---

## HTML-mallar

Mallar löser ett grundläggande problem inom webbutveckling. När Gutenberg uppfann tryck med lösa typer på 1440-talet insåg han att han kunde skapa återanvändbara typer och sätta ihop dem efter behov, i stället för att gravera hela sidor. HTML-mallar bygger på samma princip – i stället för att skapa separata HTML-filer för varje vy definierar du återanvändbara strukturer som kan visas när det behövs.

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

Se mallar som ritningar för olika delar av appen. Precis som en arkitekt skapar en ritning och använder den flera gånger i stället för att rita upp identiska rum på nytt, skapar vi mallar en gång och instansierar dem vid behov. Webbläsaren håller mallarna dolda tills JavaScript aktiverar dem.

Om du vill skapa flera vyer för en webbsida kan du skapa en HTML-fil för varje vy som du vill visa. Den här lösningen har dock några nackdelar:

- Du måste läsa in hela HTML-dokumentet på nytt när du växlar mellan vyer, vilket kan gå långsamt.
- Det är svårt att dela data mellan de olika vyerna.

Ett annat alternativ är att bara ha en HTML-fil och definiera flera [HTML-mallar](https://developer.mozilla.org/docs/Web/HTML/Element/template) med hjälp av elementet `<template>` . En mall är ett återanvändbart HTML-block som inte visas av webbläsaren och som måste instansieras vid körning med JavaScript.

### Nu bygger vi

Vi ska skapa en bankapp med två huvudvyer: en inloggningssida och en översikt. Först lägger vi till ett platshållarelement i HTML-dokumentets body – det är här alla våra olika vyer kommer att visas:

```html
<div id="app">Loading...</div>
```

**Förstå platshållaren:**
- **Skapar** en behållare med ID:t ”app” där alla vyer visas
- **Visar** ett laddningsmeddelande tills JavaScript initierar den första vyn
- **Tillhandahåller** en enda monteringspunkt för vårt dynamiska innehåll
- **Möjliggör** enkel åtkomst från JavaScript med `document.getElementById()`

> 💡 **Proffstips**: Eftersom innehållet i det här elementet kommer att ersättas kan vi lägga in ett laddningsmeddelande eller en indikator som visas medan appen laddas.

Nu lägger vi till HTML-mallen för inloggningssidan nedanför. Till att börja med lägger vi bara in en rubrik och ett avsnitt med en länk som vi använder för navigeringen.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**Så här fungerar inloggningsmallen:**
- **Definierar** en mall med den unika identifieraren ”login” som JavaScript kan använda
- **Innehåller** en huvudrubrik som etablerar appens varumärke
- **Innehåller** ett semantiskt `<section>` element för att gruppera relaterat innehåll
- **Tillhandahåller** en navigeringslänk som leder användarna till översikten

Sedan lägger vi till en HTML-mall för översiktssidan. Den här sidan innehåller olika avsnitt:

- En sidhuvudsektion med en titel och en utloggningslänk
- Bankkontots aktuella saldo
- En lista över transaktioner som visas i en tabell

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**Nu går vi igenom varje del av översikten:**
- **Strukturerar** sidan med ett semantiskt `<header>` element som innehåller navigering
- **Visar** apptiteln konsekvent på alla vyer för att stärka varumärket
- **Tillhandahåller** en utloggningslänk som leder tillbaka till inloggningssidan
- **Visar** det aktuella kontosaldot i ett särskilt avsnitt
- **Organiserar** transaktionsdata i en välstrukturerad HTML-tabell
- **Definierar** tabellrubriker för kolumnerna Datum, Objekt och Belopp
- **Lämnar** tabellens body tom så att dynamiskt innehåll kan läggas till senare

> 💡 **Proffstips**: När du skapar HTML-mallar och vill se hur de kommer att se ut kan du kommentera bort `<template>` och `</template>` raderna genom att omsluta dem med `<!-- -->`.

### 🔄 **Pedagogisk avstämning**
**Förståelse för mallsystemet**: Innan du implementerar JavaScript bör du försäkra dig om att du förstår:
- ✅ Hur mallar skiljer sig från vanliga HTML-element
- ✅ Varför mallar förblir dolda tills de aktiveras av JavaScript
- ✅ Vikten av semantisk HTML-struktur i mallar
- ✅ Hur mallar möjliggör återanvändbara gränssnittskomponenter

**Snabbt självtest**: Vad händer om du tar bort `<template>` taggarna runt din HTML?
*Svar: Innehållet blir omedelbart synligt och förlorar sin mallfunktion*

**Arkitekturfördelar**: Mallar ger följande fördelar:
- **Återanvändbarhet**: En definition, flera instanser
- **Prestanda**: Ingen onödig parsning av HTML
- **Underhållbarhet**: Centraliserad gränssnittsstruktur
- **Flexibilitet**: Dynamisk innehållsväxling

✅ Varför tror du att vi använder `id` attribut på mallarna? Skulle vi kunna använda något annat, till exempel klasser?

## Ge mallarna liv med JavaScript

Nu behöver vi göra mallarna funktionella. Precis som en 3D-skrivare omvandlar en digital ritning till ett fysiskt objekt, omvandlar JavaScript våra dolda mallar till synliga, interaktiva element som användarna kan se och använda.

Processen består av tre konsekventa steg som utgör grunden för modern webbutveckling. När du väl förstår det här mönstret kommer du att känna igen det i många ramverk och bibliotek.

Om du öppnar den aktuella HTML-filen i en webbläsare ser du att den fastnar på meddelandet `Loading...`. Det beror på att vi måste lägga till JavaScript-kod för att instansiera och visa HTML-mallarna.

En mall instansieras vanligtvis i tre steg:

1. Hämta mallelementet från DOM, till exempel med [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Klona mallelementet med [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Lägg till det i DOM under ett synligt element, till exempel med [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Visuell genomgång av processen:**
- **Steg 1** hittar den dolda mallen i DOM-strukturen
- **Steg 2** skapar en fungerande kopia som kan ändras utan risk
- **Steg 3** infogar kopian i den synliga delen av sidan
- **Resultat** är en fungerande vy som användarna kan interagera med

✅ Varför måste vi klona mallen innan vi lägger till den i DOM? Vad tror du skulle hända om vi hoppade över det här steget?

### Uppgift

Skapa en ny fil med namnet `app.js` i projektmappen och importera den filen i HTML-dokumentets `<head>` sektion:

```html
<script src="app.js" defer></script>
```

**Så här fungerar skriptimporten:**
- **Länkar** JavaScript-filen till vårt HTML-dokument
- **Använder** attributet `defer` för att se till att skriptet körs när HTML-parsningen är klar
- **Möjliggör** åtkomst till alla DOM-element eftersom de har lästs in helt innan skriptet körs
- **Följer** moderna rekommendationer för skriptinläsning och prestanda

Nu ska vi i `app.js`skapa en ny funktion `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Så här går det till, steg för steg:**
- **Hittar** mallelementet med dess unika ID
- **Skapar** en djup kopia av mallens innehåll med `cloneNode(true)`
- **Hittar** app-behållaren där innehållet ska visas
- **Rensar** allt befintligt innehåll i app-behållaren
- **Infogar** det klonade mallinnehållet i den synliga DOM:en

Anropa nu funktionen med en av mallarna och titta på resultatet.

```js
updateRoute('login');
```

**Det här gör funktionsanropet:**
- **Aktiverar** inloggningsmallen genom att skicka dess ID som parameter
- **Demonstrerar** hur du växlar programmatiskt mellan olika appvyer
- **Visar** inloggningsvyn i stället för meddelandet ”Loading...”

✅ Vad är syftet med den här koden `app.innerHTML = '';`? Vad händer utan den?

## Skapa rutter

Routning handlar i grunden om att koppla URL:er till rätt innehåll. Tänk på hur de tidiga telefonisterna använde kopplingsbord för att koppla samtal – de tog emot en förfrågan och vidarebefordrade den till rätt destination. Webbrountning fungerar på liknande sätt: den tar emot en URL-förfrågan och avgör vilket innehåll som ska visas.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

Traditionellt har webbservrar hanterat detta genom att leverera olika HTML-filer för olika URL:er. Eftersom vi bygger en ensidig webbapp måste vi hantera routningen själva med JavaScript. Det ger oss större kontroll över användarupplevelsen och prestandan.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**Så fungerar routningsflödet:**
- **URL:en ändras** och utlöser en sökning i vår ruttkonfiguration
- **Giltiga rutter** kopplas till specifika mall-ID:n för rendering
- **Ogiltiga rutter** utlöser ett reservbeteende för att undvika trasiga tillstånd
- **Mallrendering** följer processen i tre steg som vi gick igenom tidigare

När vi pratar om en webbapp kallar vi *routning* avsikten att koppla **URL:er** till de specifika vyer som ska visas. På en webbplats med flera HTML-filer sker detta automatiskt eftersom filsökvägarna återspeglas i URL:en. Om du till exempel har följande filer i projektmappen:

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Om du skapar en webbserver med `mywebsite` som rot blir URL-kopplingen följande:

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

Men i vår webbapp använder vi en enda HTML-fil som innehåller alla vyer, så standardbeteendet hjälper oss inte. Vi måste skapa den här kopplingen manuellt och uppdatera den visade mallen med JavaScript.

### Uppgift

Vi använder ett enkelt objekt för att skapa en [mappning](https://en.wikipedia.org/wiki/Associative_array) mellan URL-sökvägar och våra mallar. Lägg till objektet högst upp i filen `app.js` .

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Så fungerar ruttkonfigurationen:**
- **Definierar** en mappning mellan URL-sökvägar och mallidentifierare
- **Använder** objektsyntax där nycklarna är URL-sökvägar och värdena innehåller mallinformation
- **Möjliggör** enkel sökning efter vilken mall som ska visas för en viss URL
- **Ger** en skalbar struktur för att lägga till nya rutter i framtiden

Nu ska vi ändra lite på `updateRoute` funktionen. I stället för att skicka `templateId` direkt som argument vill vi hämta värdet genom att först titta på den aktuella URL:en och sedan använda vår mappning för att få motsvarande mall-ID. Vi kan använda [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) för att bara hämta sökvägsdelen från URL:en.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Så här fungerar det:**
- **Hämtar** den aktuella sökvägen från webbläsarens URL med hjälp av `window.location.pathname`
- **Slår upp** motsvarande ruttkonfiguration i vårt routes-objekt
- **Hämtar** mall-ID:t från ruttkonfigurationen
- **Följer** samma process för mallrendering som tidigare
- **Skapar** ett dynamiskt system som reagerar på URL-ändringar

Här kopplade vi de rutter som vi deklarerade till motsvarande mall. Du kan kontrollera att det fungerar som det ska genom att ändra URL:en manuellt i webbläsaren.

✅ Vad händer om du anger en okänd sökväg i URL:en? Hur skulle vi kunna lösa det?

## Lägga till navigering

När routningen är på plats behöver användarna ett sätt att navigera i appen. Traditionella webbplatser läser in hela sidan på nytt när man klickar på länkar, men vi vill uppdatera både URL:en och innehållet utan att läsa in sidan på nytt. Det ger en smidigare upplevelse, liknande hur skrivbordsprogram växlar mellan olika vyer.

Vi behöver samordna två saker: uppdatera webbläsarens URL så att användarna kan bokmärka sidor och dela länkar, och visa rätt innehåll. När detta implementeras korrekt får vi den sömlösa navigering som användare förväntar sig av moderna appar.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 **Pedagogisk avstämning**
**Ensidig app-arkitektur**: Kontrollera att du förstår hela systemet:
- ✅ Hur skiljer sig routning på klientsidan från traditionell routning på serversidan?
- ✅ Varför är History API avgörande för korrekt SPA-navigering?
- ✅ Hur möjliggör mallar dynamiskt innehåll utan att sidan läses in på nytt?
- ✅ Vilken roll har händelsehantering när navigering fångas upp?

**Systemintegration**: Din SPA visar upp:
- **Mallhantering**: Återanvändbara UI-komponenter med dynamiskt innehåll
- **Routning på klientsidan**: URL-hantering utan serverförfrågningar
- **Händelsestyrd arkitektur**: Responsiv navigering och användarinteraktioner
- **Webbläsarintegration**: Korrekt stöd för historik samt knapparna/Tillbaka och Framåt
- **Prestandaoptimering**: Snabba övergångar och minskad belastning på servern

**Professionella mönster**: Du har implementerat:
- **Separation av modell och vy**: Mallar separerade från programmets logik
- **Tillståndshantering**: URL-tillstånd synkroniserat med det visade innehållet
- **Progressiv förbättring**: JavaScript utökar grundläggande HTML-funktionalitet
- **Användarupplevelse**: Smidig, appliknande navigering utan att sidan läses in på nytt

> � **Arkitekturinsikt**: Navigeringssystemets komponenter
>
> **Det du bygger:**
> - **🔄 URL-hantering**: Uppdaterar webbläsarens adressfält utan att sidan läses in på nytt
> - **📋 Mallsystem**: Byter ut innehåll dynamiskt utifrån den aktuella rutten  
> - **📚 Historikintegration**: Bevarar webbläsarens funktion för Tillbaka-/och Framåt-knapparna
> - **🛡️ Felhantering**: Smidiga reservlösningar för ogiltiga rutter eller rutter som saknas
>
> **Så samverkar komponenterna:**
> - **Lyssnar** efter navigeringshändelser (klick, historikändringar)
> - **Uppdaterar** URL:en med History API
> - **Renderar** rätt mall för den nya rutten
> - **Upprätthåller** en sömlös användarupplevelse hela tiden

Nästa steg för vår app är att lägga till möjligheten att navigera mellan sidor utan att behöva ändra URL:en manuellt. Det innebär två saker:

  1. Uppdatera den aktuella URL:en
  2. Uppdatera den visade mallen utifrån den nya URL:en

Vi har redan tagit hand om den andra delen med `updateRoute` funktionen, så nu behöver vi lista ut hur vi uppdaterar den aktuella URL:en.

Vi behöver använda JavaScript, närmare bestämt [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState) som gör det möjligt att uppdatera URL:en och skapa en ny post i webbläsarhistoriken utan att läsa in HTML-koden på nytt.

> ⚠️ **Viktig anmärkning**: Även om HTML-elementet för ankarlänkar [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) kan användas på egen hand för att skapa hyperlänkar till olika URL:er, läser det som standard in HTML-koden på nytt i webbläsaren. När du hanterar routning med egen JavaScript-kod måste du förhindra detta beteende genom att använda preventDefault() funktionen för klickhändelsen.

### Uppgift

Skapa en ny funktion som vi kan använda för att navigera i appen:

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**Så fungerar den här navigeringsfunktionen:**
- **Uppdaterar** webbläsarens URL till den nya sökvägen med hjälp av `history.pushState`
- **Lägger till** en ny post i webbläsarens historik för korrekt stöd för knapparna Tillbaka-/och Framåt
- **Utlöser** funktionen `updateRoute()` för att visa motsvarande mall
- **Bevarar** upplevelsen av en ensidig app utan att sidan läses in på nytt

Den här metoden uppdaterar först den aktuella URL:en utifrån den angivna sökvägen och uppdaterar sedan mallen. Egenskapen `window.location.origin` returnerar URL-roten, så att vi kan återskapa en fullständig URL från en angiven sökväg.

Nu när vi har den här funktionen kan vi lösa problemet som uppstår när en sökväg inte matchar någon definierad rutt. Vi ändrar `updateRoute` funktionen genom att lägga till en reservrutt bland de befintliga rutterna om vi inte hittar någon matchning.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Viktiga punkter att komma ihåg:**
- **Kontrollerar** om det finns en rutt för den aktuella sökvägen
- **Omdirigerar** till inloggningssidan när en ogiltig rutt används
- **Tillhandahåller** en reservlösning som förhindrar trasig navigering
- **Säkerställer** att användarna alltid ser en giltig vy, även vid felaktiga URL:er

Om en rutt inte kan hittas omdirigerar vi nu till `login` sidan.

Nu skapar vi en funktion som hämtar URL:en när man klickar på en länk och förhindrar webbläsarens standardbeteende för länkar:

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**Så fungerar den här klickhanteraren:**
- **Förhindrar** webbläsarens standardbeteende för länkar med hjälp av `preventDefault()`
- **Hämtar** mål-URL:en från det klickade länkelementet
- **Anropar** vår anpassade navigeringsfunktion i stället för att läsa in sidan på nytt
- **Bevarar** den smidiga upplevelsen av en ensidig app

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Vad den här onclick-kopplingen åstadkommer:**
- **Kopplar** varje länk till vårt anpassade navigeringssystem
- **Skickar** klickhändelsen till vår `onLinkClick` funktion för bearbetning
- **Möjliggör** smidig navigering utan att sidan läses in på nytt
- **Bevarar** en korrekt URL-struktur som användarna kan bokmärka eller dela

Attributet [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) kopplar `click` händelsen till JavaScript-kod, här anropet till `navigate()` funktionen.

Prova att klicka på de här länkarna. Nu bör du kunna navigera mellan appens olika vyer.

✅ Metoden `history.pushState` ingår i HTML5-standarden och stöds av [alla moderna webbläsare](https://caniuse.com/?search=pushState). Om du bygger en webbapp för äldre webbläsare finns det ett knep som kan ersätta det här API:et: använd ett [hashtecken (`#`)](https://en.wikipedia.org/wiki/URI_fragment) före sökvägen. Då kan du implementera routning som fungerar med vanlig ankarnavigering och inte läser in sidan på nytt, eftersom dess syfte var att skapa interna länkar inom en sida.

## Få knapparna Tillbaka och Framåt att fungera

Knapparna Tillbaka och Framåt är grundläggande för webbsurfning, ungefär som att NASA:s uppdragskontrollanter kan granska tidigare systemtillstånd under rymduppdrag. Användarna förväntar sig att de här knapparna ska fungera, och när de inte gör det förstörs den förväntade surfupplevelsen.

Vår ensidiga app behöver ytterligare konfiguration för att stödja detta. Webbläsaren har en historikstack (som vi har lagt till poster i med `history.pushState`), men när användarna navigerar genom historiken måste appen reagera genom att uppdatera det visade innehållet.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**Viktiga interaktionspunkter:**
- **Användaråtgärder** startar navigering via klick eller webbläsarknappar
- **Appen fångar upp** klick på länkar för att förhindra att sidan läses in på nytt
- **History API** hanterar URL-ändringar och webbläsarens historikstack
- **Mallar** tillhandahåller innehållsstrukturen för varje vy
- **Händelseavlyssnare** ser till att appen reagerar på alla typer av navigering

Användning av `history.pushState` skapar nya poster i webbläsarens navigeringshistorik. Du kan kontrollera det genom att hålla ned *tillbakaknappen* i webbläsaren. Då bör något i stil med detta visas:

![Skärmbild av navigeringshistoriken](../../../../translated_images/sv/history.7fdabbafa521e064.webp)

Om du klickar på tillbakaknappen några gånger ser du att den aktuella URL:en ändras och historiken uppdateras, men samma mall fortsätter att visas.

Det beror på att programmet inte vet att vi behöver anropa `updateRoute()` varje gång historiken ändras. Om du tittar på [`history.pushState` dokumentationen](https://developer.mozilla.org/docs/Web/API/History/pushState)ser du att händelsen [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) utlöses om tillståndet ändras – det vill säga när vi går till en annan URL. Vi använder den för att åtgärda problemet.

### Uppgift

För att se till att den visade mallen uppdateras när webbläsarhistoriken ändras kopplar vi en ny funktion som anropar `updateRoute()`. Det gör vi längst ned i vår `app.js` fil:

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Så fungerar den här historikintegrationen:**
- **Lyssnar** efter `popstate` händelser som inträffar när användare navigerar med webbläsarknapparna
- **Använder** en pilfunktion för en kortfattad syntax för händelsehanteraren
- **Anropar** `updateRoute()` automatiskt när historiktillståndet ändras
- **Initierar** appen genom att anropa `updateRoute()` när sidan läses in första gången
- **Säkerställer** att rätt mall visas oavsett hur användarna navigerar

> 💡 **Proffstips**: Vi använde en [pilfunktion](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) här för att deklarera vår `popstate` händelsehanterare på ett kortfattat sätt, men en vanlig funktion skulle fungera likadant.

Här är en uppfriskningsvideo om pilfunktioner:

[![Pilfunktioner](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Arrow Functions")

> 🎥 Klicka på bilden ovan för att se en video om pilfunktioner.

Prova nu att använda webbläsarens knappar Tillbaka och Framåt och kontrollera att den visade rutten uppdateras korrekt den här gången.

### ⚡ **Vad du kan göra under de kommande 5 minuterna**
- [ ] Testa navigeringen i bankappen med webbläsarens Tillbaka-/och Framåt-knappar
- [ ] Prova att skriva in olika URL:er manuellt i adressfältet för att testa routningen
- [ ] Öppna webbläsarens DevTools och undersök hur mallar klonas till DOM:en
- [ ] Prova att lägga till console.log-utskrifter för att följa routningsflödet

### 🎯 **Vad du kan åstadkomma under den här timmen**
- [ ] Gör klart testet efter lektionen och lär dig begreppen bakom SPA-arkitektur
- [ ] Lägg till CSS-stil så att mallarna i bankappen ser professionella ut
- [ ] Implementera utmaningen med en 404-felsida och korrekt felhantering
- [ ] Skapa utmaningen med en credits-sida och ytterligare routningsfunktioner
- [ ] Lägg till laddningstillstånd och övergångar när du växlar mellan mallar

### 📅 **Din veckolånga resa mot att utveckla SPA:er**
- [ ] Färdigställ hela bankappen med formulär, datahantering och beständig lagring
- [ ] Lägg till avancerade routningsfunktioner, till exempel ruttparametrar och nästlade rutter
- [ ] Implementera navigeringsskydd och autentiseringsbaserad routning
- [ ] Skapa återanvändbara mallkomponenter och ett komponentbibliotek
- [ ] Lägg till animationer och övergångar för en smidigare användarupplevelse
- [ ] Distribuera din SPA till en värdplattform och konfigurera routningen korrekt

### 🌟 **Din månadslånga resa mot att bemästra frontend-arkitektur**
- [ ] Bygg komplexa SPA:er med moderna ramverk som React, Vue eller Angular
- [ ] Lär dig avancerade mönster och bibliotek för tillståndshantering
- [ ] Bemästra byggverktyg och utvecklingsflöden för utveckling av SPA:er
- [ ] Implementera funktioner för progressiva webbappar och offlinefunktionalitet
- [ ] Studera tekniker för prestandaoptimering i storskaliga SPA:er
- [ ] Bidra till SPA-projekt med öppen källkod och dela med dig av dina kunskaper

## 🎯 Tidslinje för att bemästra ensidiga appar

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ Sammanfattning av din verktygslåda för SPA-utveckling

När du har slutfört den här lektionen har du nu bemästrat:
- **Mallarkitektur**: Återanvändbara HTML-komponenter med dynamisk innehållsrendering
- **Routning på klientsidan**: URL-hantering och navigering utan att sidan läses in på nytt
- **Webbläsarintegration**: Användning av History API och stöd för knapparna Tillbaka-/och Framåt
- **Händelsestyrda system**: Navigeringshantering och hantering av användarinteraktioner
- **DOM-manipulering**: Kloning av mallar, innehållsväxling och elementhantering
- **Felhantering**: Smidiga reservlösningar för ogiltiga rutter och innehåll som saknas
- **Prestandamönster**: Effektiva strategier för innehållsinhämtning och rendering

**Tillämpningar i verkligheten**: Dina kunskaper i SPA-utveckling kan direkt användas för:
- **Moderna webbapplikationer**: Utveckling med React, Vue, Angular och andra ramverk
- **Progressiva webbappar**: Program som fungerar offline och ger en appliknande upplevelse
- **Företagsinstrumentpaneler**: Komplexa affärsapplikationer med flera vyer
- **E-handelsplattformar**: Produktkataloger, kundvagnar och kassaflöden
- **Innehållshantering**: Gränssnitt för att skapa och redigera dynamiskt innehåll
- **Mobilutveckling**: Hybridappar som använder webbteknik

**Förvärvade yrkeskunskaper**: Nu kan du:
- **Utforma** ensidiga applikationer med tydlig ansvarsfördelning
- **Implementera** klientbaserade routningssystem som kan skalas med applikationens komplexitet
- **Felsöka** komplexa navigeringsflöden med hjälp av webbläsarens utvecklarverktyg
- **Optimera** applikationens prestanda genom effektiv mallhantering
- **Utforma** användarupplevelser som känns inbyggda och responsiva

**Frontendutvecklingskoncept du har bemästrat**:
- **Komponentarkitektur**: Återanvändbara UI-mönster och mallsystem
- **Tillståndssynkronisering**: Hantering av URL-tillstånd och webbläsarhistorik
- **Händelsestyrd programmering**: Hantering av användarinteraktion och navigering
- **Prestandaoptimering**: Effektiv DOM-manipulation och innehållsladdning
- **Användarupplevelsedesign**: Smidiga övergångar och intuitiv navigering

**Nästa nivå**: Du är redo att utforska moderna frontendramverk, avancerad tillståndshantering eller bygga komplexa företagsapplikationer!

🌟 **Prestation upplåst**: Du har byggt en grund för professionella ensidiga applikationer med moderna webbarkitekturmönster!

---

## GitHub Copilot Agent-utmaning 🚀

Använd agentläget för att slutföra följande utmaning:

**Beskrivning:** Förbättra bankappen genom att implementera felhantering och en 404-sidmall för ogiltiga rutter, så att användarupplevelsen förbättras när användare navigerar till sidor som inte finns.

**Prompt:** Skapa en ny HTML-mall med id:t "not-found" som visar en användarvänlig 404-felsida med formatering. Ändra sedan JavaScript-routningslogiken så att den här mallen visas när användare navigerar till ogiltiga URL:er, och lägg till en knapp med texten "Gå till startsidan" som navigerar tillbaka till inloggningssidan.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning

Lägg till en ny mall och en rutt för en tredje sida som visar information om appens upphovspersoner.

**Mål för utmaningen:**
- **Skapa** en ny HTML-mall med en lämplig innehållsstruktur
- **Lägg till** den nya rutten i konfigurationsobjektet för rutter
- **Inkludera** navigeringslänkar till och från sidan med information om upphovspersonerna
- **Testa** att all navigering fungerar korrekt med webbläsarhistoriken

## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://ff-quizzes.netlify.app/web/quiz/42)

## Repetition och självstudier

Routning är en av de förvånansvärt knepiga delarna av webbutveckling, särskilt när webben går från att ladda om sidor till omladdning i ensidiga applikationer. Läs lite om [hur tjänsten Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) hanterar routning. Kan du förklara varför vissa av besluten som beskrivs i det dokumentet är nödvändiga?

**Ytterligare lärresurser:**
- **Utforska** hur populära ramverk som React Router och Vue Router implementerar klientbaserad routning
- **Undersök** skillnaderna mellan hashbaserad routning och routning med History API
- **Lär dig** om rendering på serversidan (SSR) och hur den påverkar routningsstrategier
- **Ta reda på** hur progressiva webbappar (PWA:er) hanterar routning och navigering

## Uppgift

[Förbättra routningen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->