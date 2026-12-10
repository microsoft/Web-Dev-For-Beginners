# Grunderna i JavaScript: metoder och funktioner

![Grunderna i JavaScript – funktioner](../../../../translated_images/sv/webdev101-js-functions.be049c4726e94f8b.webp)
> Sketchnote av [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Functions Adventure
    section Foundation
      Function Syntax: 5: You
      Calling Functions: 4: You
      Parameters & Arguments: 5: You
    section Advanced Concepts
      Return Values: 4: You
      Default Parameters: 5: You
      Function Composition: 4: You
    section Modern JavaScript
      Arrow Functions: 5: You
      Anonymous Functions: 4: You
      Higher-Order Functions: 5: You
```

## Quiz före lektionen
[Quiz före lektionen](https://ff-quizzes.netlify.app/web/quiz/9)

Att skriva samma kod om och om igen är en av de vanligaste frustrationskällorna inom programmering. Funktioner löser problemet genom att låta dig samla kod i återanvändbara block. Tänk på funktioner som standardiserade delar som gjorde Henry Fords löpande band revolutionerande – när du väl har skapat en tillförlitlig komponent kan du använda den där den behövs utan att bygga om den från grunden.

Med funktioner kan du samla kodavsnitt så att du kan återanvända dem i programmet. I stället för att kopiera och klistra in samma logik överallt kan du skapa en funktion en gång och anropa den när du behöver den. Det här arbetssättet håller koden välorganiserad och gör uppdateringar mycket enklare.

I den här lektionen får du lära dig att skapa egna funktioner, skicka information till dem och få användbara resultat tillbaka. Du får upptäcka skillnaden mellan funktioner och metoder, lära dig moderna syntaxvarianter och se hur funktioner kan samverka med andra funktioner. Vi går igenom de här begreppen steg för steg.

[![Metoder och funktioner](https://img.youtube.com/vi/XgKsD6Zwvlc/0.jpg)](https://youtube.com/watch?v=XgKsD6Zwvlc "Methods and Functions")

> 🎥 Klicka på bilden ovan för att se en video om metoder och funktioner.

> Du kan gå den här lektionen på [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-functions/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((JavaScript Functions))
    Basic Concepts
      Declaration
        Traditional syntax
        Arrow function syntax
      Calling
        Using parentheses
        Parentheses required
    Parameters
      Input Values
        Multiple parameters
        Default values
      Arguments
        Values passed in
        Can be any type
    Return Values
      Output Data
        return statement
        Exit function
      Use Results
        Store in variables
        Chain functions
    Advanced Patterns
      Higher-Order
        Functions as parameters
        Callbacks
      Anonymous
        No name needed
        Inline definition
```

## Funktioner

En funktion är ett fristående kodblock som utför en viss uppgift. Den kapslar in logik som du kan köra när du behöver den.

I stället för att skriva samma kod flera gånger i programmet kan du samla den i en funktion och anropa funktionen när du behöver den. Det här arbetssättet håller koden ren och gör uppdateringar mycket enklare. Tänk på vilken underhållsutmaning det skulle innebära om du behövde ändra logik som fanns utspridd på 20 olika ställen i kodbasen.

Det är viktigt att ge funktionerna beskrivande namn. En funktion med ett bra namn beskriver tydligt sitt syfte – när du ser `cancelTimer()`förstår du genast vad den gör, precis som en tydligt märkt knapp talar om exakt vad som händer när du klickar på den. 

## Skapa och anropa en funktion

Vi ska titta på hur man skapar en funktion. Syntaxen följer ett enhetligt mönster:

```javascript
function nameOfFunction() { // function definition
 // function definition/body
}
```

Vi går igenom detta steg för steg:
- Nyckelordet `function` säger till JavaScript: ”Hej, jag skapar en funktion!"
- `nameOfFunction` är där du ger funktionen ett beskrivande namn
- Parenteserna `()` är där du kan lägga till parametrar (vi kommer snart till det)
- Klammerparenteserna `{}` innehåller själva koden som körs när du anropar funktionen

Vi skapar en enkel hälsningsfunktion för att se hur det fungerar:

```javascript
function displayGreeting() {
  console.log('Hello, world!');
}
```

Den här funktionen skriver ut ”Hello, world!” i konsolen. När du har definierat den kan du använda den så många gånger du behöver.

För att köra (eller ”anropa”) funktionen skriver du dess namn följt av parenteser. I JavaScript kan du definiera funktionen före eller efter att du anropar den – JavaScript-motorn hanterar körordningen.

```javascript
// calling our function
displayGreeting();
```

När du kör den här raden körs all kod inuti din `displayGreeting` funktion och ”Hello, world!” visas i webbläsarens konsol. Du kan anropa funktionen flera gånger.

### 🧠 **Kontroll av funktionernas grunder: skapa dina första funktioner**

**Vi ska se hur det går för dig med grundläggande funktioner:**
- Kan du förklara varför vi använder klammerparenteser `{}` i funktionsdefinitioner?
- Vad händer om du skriver `displayGreeting` utan parenteserna?
- Varför kan det vara bra att anropa samma funktion flera gånger?

```mermaid
flowchart TD
    A["✏️ Define Function"] --> B["📦 Package Code"]
    B --> C["🏷️ Give it a Name"]
    C --> D["📞 Call When Needed"]
    D --> E["🔄 Reuse Anywhere"]
    
    F["💡 Benefits"] --> F1["No code repetition"]
    F --> F2["Easy to maintain"]
    F --> F3["Clear organization"]
    F --> F4["Easier testing"]
    
    style A fill:#e3f2fd
    style E fill:#e8f5e8
    style F fill:#fff3e0
```

> **Obs:** Du har använt **metoder** i de här lektionerna. `console.log()` är en metod – i princip en funktion som hör till objektet `console` . Den viktigaste skillnaden är att metoder är kopplade till objekt, medan funktioner står för sig själva. Många utvecklare använder termerna omväxlande i vardagliga samtal.

### Bästa praxis för funktioner

Här är några tips som hjälper dig att skriva bra funktioner:

- Ge funktionerna tydliga, beskrivande namn – ditt framtida jag kommer att tacka dig!
- Använd **camelCase** för namn med flera ord (som `calculateTotal` i stället för `calculate_total`)
- Se till att varje funktion fokuserar på att göra en sak bra

## Skicka information till en funktion

Vår `displayGreeting` funktion är begränsad – den kan bara visa ”Hello, world!” för alla. Med parametrar kan vi göra funktionerna mer flexibla och användbara.

**Parametrar** fungerar som platshållare där du kan infoga olika värden varje gång du använder funktionen. På så sätt kan samma funktion hantera olika information vid varje anrop.

Du anger parametrarna inom parenteserna när du definierar funktionen och skiljer flera parametrar åt med kommatecken:

```javascript
function name(param, param2, param3) {

}
```

Varje parameter fungerar som en platshållare – när någon anropar funktionen anger personen de faktiska värdena som fylls i på dessa platser.

Vi uppdaterar hälsningsfunktionen så att den tar emot någons namn:

```javascript
function displayGreeting(name) {
  const message = `Hello, ${name}!`;
  console.log(message);
}
```

Lägg märke till att vi använder bakåtcitattecken (`` ` ``) och `${}` för att infoga namnet direkt i meddelandet – det kallas en mallsträng och är ett mycket praktiskt sätt att skapa strängar med variabler inblandade.

Nu kan vi skicka in valfritt namn när vi anropar funktionen:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher!" when run
```

JavaScript tar strängen `'Christopher'`, tilldelar den till parametern `name` och skapar det personliga meddelandet ”Hello, Christopher!"

```mermaid
flowchart LR
    A["🎯 Function Call"] --> B["📥 Parameters"]
    B --> C["⚙️ Function Body"]
    C --> D["📤 Result"]
    
    A1["displayGreeting('Alice')"] --> A
    B1["name = 'Alice'"] --> B
    C1["Template literal\n\`Hello, \${name}!\`"] --> C
    D1["'Hello, Alice!'"] --> D
    
    E["🔄 Parameter Types"] --> E1["Strings"]
    E --> E2["Numbers"]
    E --> E3["Booleans"]
    E --> E4["Objects"]
    E --> E5["Functions"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#f3e5f5
```

## Standardvärden

Vad gör vi om vi vill att vissa parametrar ska vara valfria? Då kommer standardvärden väl till pass!

Säg att vi vill att användarna ska kunna anpassa hälsningsfrasen, men att vi använder ”Hello” som reservvärde om de inte anger någon. Du kan ange standardvärden med likhetstecknet, precis som när du tilldelar en variabel ett värde:

```javascript
function displayGreeting(name, salutation='Hello') {
  console.log(`${salutation}, ${name}`);
}
```

Här är `name` fortfarande obligatorisk, men `salutation` har reservvärdet `'Hello'` om ingen anger en annan hälsningsfras.

Nu kan vi anropa funktionen på två olika sätt:

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher"

displayGreeting('Christopher', 'Hi');
// displays "Hi, Christopher"
```

I det första anropet använder JavaScript standardvärdet ”Hello” eftersom vi inte angav någon hälsningsfras. I det andra anropet används i stället vårt anpassade ”Hi”. Den här flexibiliteten gör funktioner användbara i olika situationer.

### 🎛️ **Bemästra parametrar: gör funktioner flexibla**

**Testa dina kunskaper om parametrar:**
- Vad är skillnaden mellan en parameter och ett argument?
- Varför är standardvärden användbara i praktisk programmering?
- Kan du förutsäga vad som händer om du skickar fler argument än det finns parametrar?

```mermaid
stateDiagram-v2
    [*] --> NoParams: function greet() {}
    [*] --> WithParams: function greet(name) {}
    [*] --> WithDefaults: function greet(name, greeting='Hi') {}
    
    NoParams --> Static: Same output always
    WithParams --> Dynamic: Changes with input
    WithDefaults --> Flexible: Optional customization
    
    Static --> [*]
    Dynamic --> [*]
    Flexible --> [*]
    
    note right of WithDefaults
        Most flexible approach
        Backwards compatible
    end note
```

> **Proffstips**: Standardparametrar gör funktionerna mer användarvänliga. Användarna kan komma igång snabbt med rimliga standardvärden och ändå anpassa dem vid behov!

## Returvärden

Hittills har våra funktioner bara skrivit ut meddelanden i konsolen, men tänk om du vill att en funktion ska beräkna något och ge dig resultatet?

Då kommer **returvärden** in i bilden. I stället för att bara visa något kan en funktion lämna tillbaka ett värde som du kan lagra i en variabel eller använda på andra ställen i koden.

Om du vill skicka tillbaka ett värde använder du nyckelordet `return` följt av det du vill returnera:

```javascript
return myVariable;
```

Här är något viktigt: när en funktion når en `return` sats slutar den genast att köras och skickar tillbaka värdet till den som anropade den.

Vi ändrar hälsningsfunktionen så att den returnerar meddelandet i stället för att skriva ut det:

```javascript
function createGreetingMessage(name) {
  const message = `Hello, ${name}`;
  return message;
}
```

Nu skapar funktionen meddelandet och lämnar tillbaka det till oss i stället för att skriva ut hälsningen.

Om vi vill använda returvärdet kan vi lagra det i en variabel, precis som vilket annat värde som helst:

```javascript
const greetingMessage = createGreetingMessage('Christopher');
```

Nu `greetingMessage` innehåller ”Hello, Christopher”, och vi kan använda det var som helst i koden – visa det på en webbsida, ta med det i ett e-postmeddelande eller skicka det till en annan funktion.

```mermaid
flowchart TD
    A["🔧 Function Processing"] --> B{"return statement?"}
    B -->|Yes| C["📤 Return Value"]
    B -->|No| D["📭 Return undefined"]
    
    C --> E["💾 Store in Variable"]
    C --> F["🔗 Use in Expression"]
    C --> G["📞 Pass to Function"]
    
    D --> H["⚠️ Usually not useful"]
    
    I["📋 Return Value Uses"] --> I1["Calculate results"]
    I --> I2["Validate input"]
    I --> I3["Transform data"]
    I --> I4["Create objects"]
    
    style C fill:#e8f5e8
    style D fill:#ffebee
    style I fill:#e3f2fd
```

### 🔄 **Kontroll av returvärden: få tillbaka resultat**

**Utvärdera dina kunskaper om returvärden:**
- Vad händer med koden efter en `return` sats i en funktion?
- Varför är det ofta bättre att returnera värden än att bara skriva ut dem i konsolen?
- Kan en funktion returnera olika typer av värden (sträng, tal, booleskt värde)?

```mermaid
pie title "Common Return Value Types"
    "Strings" : 30
    "Numbers" : 25
    "Objects" : 20
    "Booleans" : 15
    "Arrays" : 10
```

> **Viktig insikt**: Funktioner som returnerar värden är mer mångsidiga eftersom den som anropar dem bestämmer vad resultatet ska användas till. Det gör koden mer modulär och återanvändbar!

## Funktioner som parametrar till funktioner

Funktioner kan skickas som parametrar till andra funktioner. Det kan verka komplicerat i början, men det är en kraftfull funktion som möjliggör flexibla programmeringsmönster.

Det här mönstret är mycket vanligt när du vill säga ”gör det här när något händer”. Till exempel: ”kör den här koden när timern är klar” eller ”anropa den här funktionen när användaren klickar på knappen”.

Vi ska titta på `setTimeout`som är en inbyggd funktion som väntar en viss tid och sedan kör kod. Vi måste ange vilken kod som ska köras – ett perfekt tillfälle att skicka in en funktion!

Prova den här koden – efter 3 sekunder visas ett meddelande:

```javascript
function displayDone() {
  console.log('3 seconds has elapsed');
}
// timer value is in milliseconds
setTimeout(displayDone, 3000);
```

Lägg märke till hur vi skickar `displayDone` (utan parenteser) till `setTimeout`. Vi anropar inte funktionen själva – vi lämnar över den till `setTimeout` och säger ”anropa den här om 3 sekunder”.

### Anonyma funktioner

Ibland behöver du en funktion för bara en sak och vill inte ge den något namn. Tänk efter – om du bara använder en funktion en gång, varför belasta koden med ett extra namn?

Med JavaScript kan du skapa **anonyma funktioner** – funktioner utan namn som du kan definiera precis där du behöver dem.

Så här kan vi skriva om timerexemplet med en anonym funktion:

```javascript
setTimeout(function() {
  console.log('3 seconds has elapsed');
}, 3000);
```

Det här ger samma resultat, men funktionen definieras direkt i anropet till `setTimeout` så att du inte behöver en separat funktionsdeklaration.

### Pilfunktioner

I modern JavaScript finns ett ännu kortare sätt att skriva funktioner som kallas **pilfunktioner**. De använder `=>` (som liknar en pil – fattar du?) och är mycket populära bland utvecklare.

Med pilfunktioner kan du hoppa över nyckelordet `function` och skriva mer kompakt kod.

Här är timerexemplet med en pilfunktion:

```javascript
setTimeout(() => {
  console.log('3 seconds has elapsed');
}, 3000);
```

Här `()` skulle parametrarna stå (i det här fallet tomma), följt av pilen `=>`och till sist funktionskroppen inom klammerparenteser. Det ger samma funktionalitet med en mer kompakt syntax.

```mermaid
flowchart LR
    A["📝 Function Styles"] --> B["Traditional"]
    A --> C["Arrow"]
    A --> D["Anonymous"]
    
    B --> B1["function name() {}"]
    B --> B2["Hoisted"]
    B --> B3["Named"]
    
    C --> C1["const name = () => {}"]
    C --> C2["Concise syntax"]
    C --> C3["Modern style"]
    
    D --> D1["function() {}"]
    D --> D2["No name"]
    D --> D3["One-time use"]
    
    E["⏰ When to Use"] --> E1["Traditional: Reusable functions"]
    E --> E2["Arrow: Short callbacks"]
    E --> E3["Anonymous: Event handlers"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### När du ska använda de olika varianterna

När ska du använda de olika varianterna? En praktisk riktlinje: Om du ska använda funktionen flera gånger bör du ge den ett namn och definiera den separat. Om den bara ska användas en gång kan du överväga en anonym funktion. Både pilfunktioner och traditionell syntax är giltiga alternativ, men pilfunktioner är vanliga i moderna JavaScript-kodbaser.

### 🎨 **Bemästra funktionsstilar: välj rätt syntax**

**Testa dina kunskaper om syntax:**
- När kan det vara bättre att använda pilfunktioner än traditionell funktionssyntax?
- Vilken är den största fördelen med anonyma funktioner?
- Kan du komma på en situation där en namngiven funktion är bättre än en anonym?

```mermaid
quadrantChart
    title Function Choice Decision Matrix
    x-axis Simple --> Complex
    y-axis One-time use --> Reusable
    quadrant-1 Arrow Functions
    quadrant-2 Named Functions
    quadrant-3 Anonymous Functions
    quadrant-4 Traditional Functions
    
    Event Handlers: [0.3, 0.2]
    Utility Functions: [0.7, 0.8]
    Callbacks: [0.2, 0.3]
    Class Methods: [0.8, 0.7]
    Mathematical Operations: [0.4, 0.6]
```

> **Modern trend**: Pilfunktioner håller på att bli förstahandsvalet för många utvecklare tack vare den kompakta syntaxen, men traditionella funktioner har fortfarande sin plats!

---



## 🚀 Utmaning

Kan du med en mening förklara skillnaden mellan funktioner och metoder? Försök!!

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att slutföra följande utmaning:

**Beskrivning:** Skapa ett verktygsbibliotek med matematiska funktioner som demonstrerar olika funktionsbegrepp från den här lektionen, däribland parametrar, standardvärden, returvärden och pilfunktioner.

**Prompt:** Skapa en JavaScript-fil med namnet `mathUtils.js` som innehåller följande funktioner:
1. En funktion `add` som tar två parametrar och returnerar summan av dem
2. En funktion `multiply` med standardvärden för parametrarna (den andra parametern har standardvärdet 1)
3. En pilfunktion `square` som tar ett tal och returnerar dess kvadrat
4. En funktion `calculate` som tar emot en annan funktion som parameter och två tal och sedan tillämpar funktionen på talen
5. Demonstrera anrop av varje funktion med lämpliga testfall

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## Quiz efter lektionen
[Quiz efter lektionen](https://ff-quizzes.netlify.app/web/quiz/10)

## Repetition och självstudier

Det är värt att [läsa på lite mer om pilfunktioner](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions), eftersom de används allt oftare i kodbaser. Öva på att skriva en funktion och sedan skriva om den med den här syntaxen.

## Uppgift

[Lek med funktioner](assignment.md)

---

## 🧰 **Sammanfattning av din verktygslåda för JavaScript-funktioner**

```mermaid
graph TD
    A["🎯 JavaScript Functions"] --> B["📋 Function Declaration"]
    A --> C["📥 Parameters"]
    A --> D["📤 Return Values"]
    A --> E["🎨 Modern Syntax"]
    
    B --> B1["function name() {}"]
    B --> B2["Descriptive naming"]
    B --> B3["Reusable code blocks"]
    
    C --> C1["Input data"]
    C --> C2["Default values"]
    C --> C3["Multiple parameters"]
    
    D --> D1["return statement"]
    D --> D2["Exit function"]
    D --> D3["Pass data back"]
    
    E --> E1["Arrow functions: () =>"]
    E --> E2["Anonymous functions"]
    E --> E3["Higher-order functions"]
    
    F["⚡ Key Benefits"] --> F1["Code reusability"]
    F --> F2["Better organization"]
    F --> F3["Easier testing"]
    F --> F4["Modular design"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 Tidslinje över dina kunskaper om JavaScript-funktioner

### ⚡ **Vad du kan göra under de kommande 5 minuterna**
- [ ] Skriv en enkel funktion som returnerar ditt favoritnummer
- [ ] Skapa en funktion med två parametrar som adderar dem
- [ ] Prova att omvandla en traditionell funktion till pilfunktionssyntax
- [ ] Öva på utmaningen: förklara skillnaden mellan funktioner och metoder

### 🎯 **Vad du kan åstadkomma under den här timmen**
- [ ] Gör klart quizet efter lektionen och gå igenom alla begrepp som känns förvirrande
- [ ] Bygg biblioteket med matematikverktyg från GitHub Copilot-utmaningen
- [ ] Skapa en funktion som använder en annan funktion som parameter
- [ ] Öva på att skriva funktioner med standardparametrar
- [ ] Experimentera med mallsträngar i funktioners returvärden

### 📅 **Din veckolånga resa mot att bemästra funktioner**
- [ ] Gör klart uppgiften ”Kul med funktioner” på ett kreativt sätt
- [ ] Refaktorisera repetitiv kod som du har skrivit till återanvändbara funktioner
- [ ] Bygg en liten miniräknare med enbart funktioner (inga globala variabler)
- [ ] Öva på pilfunktioner med arraymetoder som `map()` och `filter()`
- [ ] Skapa en samling verktygsfunktioner för vanliga uppgifter
- [ ] Läs på om högre ordningens funktioner och koncept inom funktionell programmering

### 🌟 **Din månadslånga förvandling**
- [ ] Bemästra avancerade funktionskoncept som closures och räckvidd
- [ ] Bygg ett projekt som i stor utsträckning använder funktionskomposition
- [ ] Bidra till öppen källkod genom att förbättra dokumentationen av funktioner
- [ ] Lär någon annan om funktioner och olika syntaxstilar
- [ ] Utforska paradigmer inom funktionell programmering i JavaScript
- [ ] Skapa ett eget bibliotek med återanvändbara funktioner för framtida projekt

### 🏆 **Avslutande avstämning för funktionsmästare**

**Fira att du har bemästrat funktioner:**
- Vilken är den mest användbara funktionen du har skapat hittills?
- Hur har kunskapen om funktioner förändrat ditt sätt att tänka kring kodorganisation?
- Vilken syntax för funktioner föredrar du, och varför?
- Vilket verkligt problem skulle du lösa genom att skriva en funktion?

```mermaid
journey
    title Your Function Confidence Evolution
    section Today
      Confused by Syntax: 3: You
      Understanding Basics: 4: You
      Writing Simple Functions: 5: You
    section This Week
      Using Parameters: 4: You
      Returning Values: 5: You
      Modern Syntax: 5: You
    section Next Month
      Function Composition: 5: You
      Advanced Patterns: 5: You
      Teaching Others: 5: You
```

> 🎉 **Du har bemästrat ett av programmeringens mest kraftfulla koncept!** Funktioner är byggstenarna i större program. Alla program du någonsin kommer att bygga använder funktioner för att organisera, återanvända och strukturera kod. Nu förstår du hur du kan paketera logik i återanvändbara komponenter, vilket gör dig till en effektivare och skickligare programmerare. Välkommen till den modulära programmeringens värld! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->