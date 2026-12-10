# Skapa ett spel med händelser

Har du någonsin undrat hur webbplatser vet när du klickar på en knapp eller skriver i ett textfält? Det är magin med händelsestyrd programmering! Finns det något bättre sätt att lära sig den här viktiga färdigheten än att bygga något användbart – ett spel som testar skrivhastigheten och reagerar på varje tangenttryckning?

Du kommer själv att se hur webbläsare ”pratar” med din JavaScript-kod. Varje gång du klickar, skriver eller rör musen skickar webbläsaren små meddelanden (som vi kallar händelser) till din kod, och du får bestämma hur du ska reagera!

När vi är klara här har du byggt ett riktigt skrivspel som håller koll på din hastighet och precision. Ännu viktigare är att du kommer att förstå de grundläggande koncepten som driver alla interaktiva webbplatser du har använt. Nu kör vi!

## Quiz före lektionen

[Quiz före lektionen](https://ff-quizzes.netlify.app/web/quiz/21)

## Händelsestyrd programmering

Tänk på din favoritapp eller webbplats – vad får den att kännas levande och responsiv? Allt handlar om hur den reagerar på det du gör! Varje tryck, klick, svep eller tangenttryckning skapar det vi kallar en ”händelse”, och det är här den verkliga magin med webbutveckling sker.

Det här är vad som gör programmering för webben så intressant: vi vet aldrig när någon klickar på knappen eller börjar skriva i ett textfält. Personen kanske klickar direkt, väntar fem minuter eller aldrig klickar alls! Den här oförutsägbarheten innebär att vi måste tänka annorlunda kring hur vi skriver vår kod.

I stället för att skriva kod som körs uppifrån och ned som ett recept skriver vi kod som tålmodigt väntar på att något ska hända. Det liknar hur telegrafister på 1800-talet satt vid sina apparater, redo att reagera så fort ett meddelande kom genom ledningen.

Så vad är egentligen en ”händelse”? Enkelt uttryckt är det något som händer! När du klickar på en knapp – det är en händelse. När du skriver en bokstav – det är en händelse. När du rör musen – det är ännu en händelse.

Händelsestyrd programmering låter oss konfigurera vår kod så att den lyssnar och reagerar. Vi skapar särskilda funktioner som kallas **händelseavlyssnare** som tålmodigt väntar på att specifika saker ska hända och sedan sätter igång när de gör det.

Tänk på händelseavlyssnare som en dörrklocka för din kod. Du installerar dörrklockan (`addEventListener()`), talar om vilket ljud den ska lyssna efter (som ett ”click” eller ”keypress”), och anger sedan vad som ska hända när någon ringer på den (din egen funktion).

**Så här fungerar händelseavlyssnare:**
- **Lyssnar** efter specifika användaråtgärder, som klick, tangenttryckningar eller musrörelser
- **Kör** din egen kod när den angivna händelsen inträffar
- **Reagerar** omedelbart på användarinteraktioner och skapar en smidig upplevelse
- **Hanterar** flera händelser på samma element med hjälp av olika avlyssnare

> **OBS:** Det är värt att nämna att det finns många sätt att skapa händelseavlyssnare. Du kan använda anonyma funktioner eller skapa namngivna funktioner. Du kan använda olika genvägar, till exempel att ange egenskapen `click` eller använda `addEventListener()`. I vår övning ska vi fokusera på `addEventListener()` och anonyma funktioner, eftersom det förmodligen är den vanligaste tekniken som webbutvecklare använder. Den är också mest flexibel, eftersom `addEventListener()` fungerar för alla händelser och händelsenamnet kan anges som en parameter.

### Vanliga händelser

Även om webbläsare erbjuder dussintals olika händelser som du kan lyssna efter, använder de flesta interaktiva program bara en handfull viktiga händelser. Om du förstår dessa grundläggande händelser får du en grund att bygga avancerade användarinteraktioner på.

Det finns [dussintals händelser](https://developer.mozilla.org/docs/Web/Events) som du kan lyssna efter när du skapar ett program. I princip utlöser allt en användare gör på en sida en händelse, vilket ger dig stor möjlighet att se till att användaren får den upplevelse du vill erbjuda. Som tur är behöver du vanligtvis bara en handfull händelser. Här är några vanliga (däribland de två vi ska använda när vi skapar vårt spel):

| Händelse | Beskrivning | Vanliga användningsområden |
|-------|-------------|------------------|
| `click` | Användaren klickade på något | Knappar, länkar, interaktiva element |
| `contextmenu` | Användaren högerklickade | Anpassade högerklicksmenyer |
| `select` | Användaren markerade text | Textredigering, kopiering |
| `input` | Användaren skrev in text | Formulärvalidering, sökning i realtid |

**Förstå de här händelsetyperna:**
- **Utlöses** när användare interagerar med specifika element på din sida
- **Ger** detaljerad information om användarens åtgärd via händelseobjekt
- **Gör det möjligt** för dig att skapa responsiva, interaktiva webbapplikationer
- **Fungerar** konsekvent i olika webbläsare och på olika enheter

## Skapa spelet

Nu när du förstår hur händelser fungerar kan vi omsätta kunskapen i praktiken genom att bygga något användbart. Vi skapar ett spel som testar skrivhastighet och visar hur händelsehantering fungerar, samtidigt som du utvecklar en viktig färdighet för utvecklare.

Vi ska skapa ett spel för att utforska hur händelser fungerar i JavaScript. Spelet testar spelarens skrivförmåga, en av de mest underskattade färdigheterna som alla utvecklare bör ha. Kul fakta: QWERTY-tangentbordslayouten vi använder i dag utformades faktiskt på 1870-talet för skrivmaskiner – och god skrivförmåga är fortfarande lika värdefull för programmerare i dag! Spelets övergripande förlopp ser ut så här:

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**Så här fungerar spelet:**
- **Startar** när spelaren klickar på startknappen och visar ett slumpmässigt citat
- **Håller koll på** spelarens skrivförlopp ord för ord i realtid
- **Markerar** det aktuella ordet för att hjälpa spelaren att fokusera
- **Ger** omedelbar visuell återkoppling vid skrivfel
- **Beräknar** och visar den totala tiden när citatet är färdigskrivet

Nu bygger vi spelet och lär oss om händelser!

### Filstruktur

Innan vi börjar koda organiserar vi projektet! En tydlig filstruktur från början sparar dig huvudvärk senare och gör projektet mer professionellt. 😊

Vi håller det enkelt och använder bara tre filer: `index.html` för sidans struktur, `index.js` för all spellogik och `index.css` för att få allt att se bra ut. Det här är den klassiska trion som driver det mesta på webben!

**Skapa en ny mapp för arbetet genom att öppna ett konsol- eller terminalfönster och köra följande kommando:**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**Så här fungerar kommandona:**
- **Skapar** en ny katalog med namnet `typing-game` för projektfilerna
- **Går till** den nyskapade katalogen automatiskt
- **Skapar** en ren arbetsyta för spelutvecklingen

**Öppna Visual Studio Code:**

```bash
code .
```

**Det här kommandot:**
- **Startar** Visual Studio Code i den aktuella katalogen
- **Öppnar** projektmappen i redigeraren
- **Ger** tillgång till alla utvecklingsverktyg du behöver

**Lägg till tre filer i mappen i Visual Studio Code med följande namn:**
- `index.html` - Innehåller spelets struktur och innehåll
- `index.js` - Hanterar all spellogik och alla händelseavlyssnare
- `index.css` - Definierar det visuella utseendet och formgivningen

## Skapa användargränssnittet

Nu bygger vi scenen där all action i spelet kommer att utspela sig! Tänk på det som att utforma en kontrollpanel till ett rymdskepp – vi måste se till att allt spelarna behöver finns precis där de förväntar sig.

Låt oss fundera på vad spelet faktiskt behöver. Om du spelade ett skrivspel, vad skulle du vilja se på skärmen? Här är vad vi behöver:

| Gränssnittselement | Syfte | HTML-element |
|------------|---------|-------------|
| Visning av citat | Visar texten som ska skrivas | `<p>` med `id="quote"` |
| Meddelandeområde | Visar status- och framgångsmeddelanden | `<p>` med `id="message"` |
| Textfält | Här skriver spelarna citatet | `<input>` med `id="typed-value"` |
| Startknapp | Startar spelet | `<button>` med `id="start"` |

**Förstå gränssnittets struktur:**
- **Organiserar** innehållet logiskt uppifrån och ned
- **Tilldelar** elementen unika ID:n så att JavaScript kan hitta dem
- **Ger** en tydlig visuell hierarki för en bättre användarupplevelse
- **Innehåller** semantiska HTML-element för tillgänglighet

Alla dessa element behöver ID:n så att vi kan använda dem i JavaScript. Vi lägger också till referenser till CSS- och JavaScript-filerna som vi ska skapa.

Skapa en ny fil med namnet `index.html`. Lägg till följande HTML:

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**Så här fungerar den här HTML-strukturen:**
- **Länkar till** CSS-formatmallen i `<head>` för formatering
- **Skapar** en tydlig rubrik och instruktioner för användarna
- **Skapar** platshållarstycken med specifika ID:n för dynamiskt innehåll
- **Innehåller** ett inmatningsfält med tillgänglighetsattribut
- **Tillhandahåller** en startknapp för att starta spelet
- **Laddar** JavaScript-filen sist för bästa prestanda

### Starta programmet

Om du testar programmet ofta under utvecklingen kan du upptäcka problem tidigt och se dina framsteg i realtid. Live Server är ett ovärderligt verktyg som automatiskt uppdaterar webbläsaren varje gång du sparar ändringar, vilket gör utvecklingen mycket effektivare.

Det är alltid bäst att utveckla stegvis så att du ser hur saker och ting ser ut. Nu startar vi programmet. Det finns ett fantastiskt tillägg till Visual Studio Code som heter [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) som både är värd för programmet lokalt och uppdaterar webbläsaren varje gång du sparar.

**Installera [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) genom att följa länken och klicka på Install:**

**Det här händer under installationen:**
- **Uppmanar** webbläsaren att öppna Visual Studio Code
- **Vägleder** dig genom processen för att installera tillägget
- **Kan kräva** att Visual Studio Code startas om för att installationen ska slutföras

**När tillägget har installerats klickar du på Ctrl-Shift-P i Visual Studio Code (eller Cmd-Shift-P) för att öppna kommandopaletten:**

**Så här fungerar kommandopaletten:**
- **Ger** snabb åtkomst till alla VS Code-kommandon
- **Söker igenom** kommandon medan du skriver
- **Erbjuder** tangentbordsgenvägar för snabbare utveckling

**Skriv ”Live Server: Open with Live Server":**

**Vad Live Server gör:**
- **Startar** en lokal utvecklingsserver för projektet
- **Uppdaterar** webbläsaren automatiskt när du sparar filer
- **Visar** filerna från en lokal URL (vanligtvis `localhost:5500`)

**Öppna en webbläsare och gå till URL:en som Live Server visar (vanligtvis `http://localhost:5500`):**

Nu bör du se sidan du skapade! Nu lägger vi till lite funktionalitet.

## Lägg till CSS

Nu får vi allt att se bra ut! Visuell återkoppling har varit avgörande för användargränssnitt sedan datorernas tidiga dagar. På 1980-talet upptäckte forskare att omedelbar visuell återkoppling dramatiskt förbättrar användarnas resultat och minskar antalet fel. Det är precis vad vi ska skapa.

Det måste vara glasklart vad som händer i spelet. Spelarna ska genast veta vilket ord de ska skriva, och om de gör ett misstag ska de se det direkt. Nu skapar vi enkel men effektiv formatering:

Skapa en ny fil med namnet `index.css` och lägg till följande syntax.

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**Förstå de här CSS-klasserna:**
- **Markerar** det aktuella ordet med gul bakgrund så att det tydligt framhävs
- **Visar** skrivfel med en ljus korallfärgad bakgrund
- **Ger** omedelbar återkoppling utan att störa användarens skrivflöde
- **Använder** kontrasterande färger för tillgänglighet och tydlig visuell kommunikation

✅ När det gäller CSS kan du utforma sidans layout precis som du vill. Ta dig lite tid och gör sidan snyggare:

- Välj ett annat teckensnitt
- Färglägg rubrikerna
- Ändra storlek på objekt

## JavaScript

Nu börjar det bli intressant! 🎉 Vi har HTML-strukturen och CSS-formateringen på plats, men just nu är spelet som en vacker bil utan motor. JavaScript blir motorn – det är det som får allt att fungera och reagera på vad spelarna gör.

Nu får du se hur din skapelse får liv. Vi tar det steg för steg så att inget känns överväldigande:

| Steg | Syfte | Det här får du lära dig |
|------|---------|------------------|
| [Skapa konstanterna](#add-the-constants) | Konfigurera citat och DOM-referenser | Variabelhantering och DOM-val |
| [Händelseavlyssnare för att starta spelet](#add-start-logic) | Hantera spelstart | Händelsehantering och uppdateringar av användargränssnittet |
| [Händelseavlyssnare för skrivning](#add-typing-logic) | Bearbeta användarindata i realtid | Indatavalidering och dynamisk återkoppling |

**Det här strukturerade arbetssättet hjälper dig att:**
- **Organisera** koden i logiska, hanterbara avsnitt
- **Bygga** funktionaliteten stegvis så att felsökningen blir enklare
- **Förstå** hur olika delar av programmet samverkar
- **Skapa** återanvändbara mönster för framtida projekt

Men först skapar du en ny fil med namnet `index.js`.

### Lägg till konstanterna

Innan vi sätter igång samlar vi ihop alla resurser! Precis som NASA:s uppdragskontroll ställer i ordning alla övervakningssystem före uppskjutningen blir allt mycket enklare när du har förberett allt i förväg. Då slipper du leta efter saker senare och minskar risken för stavfel.

Här är vad vi behöver förbereda först:

| Datatyp | Syfte | Exempel |
|-----------|---------|--------|
| Citatarray | Lagra alla citat som kan användas i spelet | `['Quote 1', 'Quote 2', ...]` |
| Ordarray | Dela upp det aktuella citatet i enskilda ord | `['When', 'you', 'have', ...]` |
| Ordindex | Hålla reda på vilket ord spelaren skriver | `0, 1, 2, 3...` |
| Starttid | Beräkna förfluten tid för poängsättningen | `Date.now()` |

**Vi behöver också referenser till våra UI-element:**
| Element | ID | Syfte |
|---------|----|---------|
| Textinmatning | `typed-value` | Där spelarna skriver |
| Citatvisning | `quote` | Visar citatet som ska skrivas |
| Meddelandefält | `message` | Visar statusuppdateringar |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**Så här fungerar den här inställningskoden:**
- **Lagrar** en array med citat av Sherlock Holmes med hjälp av `const` eftersom citaten inte kommer att ändras
- **Initierar** spårningsvariabler med `let` eftersom dessa värden uppdateras under spelets gång
- **Hämtar** referenser till DOM-element med hjälp av `document.getElementById()` för effektiv åtkomst
- **Lägger grunden för** all spelfunktionalitet med tydliga, beskrivande variabelnamn
- **Organiserar** relaterade data och element logiskt, så att koden blir enklare att underhålla

✅ Lägg gärna till fler citat i spelet

> 💡 **Proffstips**: Vi kan hämta elementen när vi vill i koden genom att använda `document.getElementById()`. Eftersom vi kommer att referera till de här elementen regelbundet undviker vi stavfel i strängliteraler genom att använda konstanter. Ramverk som [Vue.js](https://vuejs.org/) eller [React](https://reactjs.org/) kan hjälpa dig att samla och hantera koden på ett bättre sätt.
>
**Därför fungerar den här metoden så bra:**
- **Förhindrar** stavfel när element refereras flera gånger
- **Förbättrar** kodens läsbarhet med beskrivande konstantnamn
- **Möjliggör** bättre IDE-stöd med automatisk komplettering och felkontroll
- **Gör** refaktorering enklare om elementens ID:n ändras senare

Ta en minut och titta på en video om hur man använder `const`, `let` och `var`

[![Typer av variabler](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Types of variables")

> 🎥 Klicka på bilden ovan för att se en video om variabler.

### Lägg till startlogik

Nu faller allt på plats! 🚀 Nu ska du skriva din första riktiga händelselyssnare, och det är något särskilt tillfredsställande med att se koden reagera på ett knappklick.

Tänk på det: någonstans kommer en spelare att klicka på knappen ”Start”, och koden måste vara redo. Vi vet inte när spelaren klickar – det kan ske direkt eller efter att hen hämtat en kopp kaffe – men när det väl händer vaknar spelet till liv.

När användaren klickar på `start`, behöver vi välja ett citat, konfigurera användargränssnittet och ställa in spårningen av det aktuella ordet och tiden. Nedan finns JavaScript-koden du behöver lägga till. Vi går igenom den direkt efter kodblocket.

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**Nu delar vi upp koden i logiska avsnitt:**

**📊 Ordspårning:**
- **Väljer** ett slumpmässigt citat med hjälp av `Math.floor()` och `Math.random()` för variation
- **Omvandlar** citatet till en array med enskilda ord med hjälp av `split(' ')`
- **Återställer** till `wordIndex` 0 eftersom spelarna börjar med det första ordet
- **Förbereder** speltillståndet för en ny omgång

**🎨 Konfiguration och visning av UI:**
- **Skapar** en array med `<span>` element och omsluter varje ord för individuell formatering
- **Sammanfogar** span-elementen till en enda sträng för effektiv uppdatering av DOM
- **Markerar** det första ordet genom att lägga till CSS-klassen `highlight` CSS-klass
- **Rensar** eventuella tidigare spelmeddelanden så att allt börjar på nytt

**⌨️ Förberedelse av textrutan:**
- **Rensar** all befintlig text i inmatningsfältet
- **Ger fokus** åt textrutan så att spelarna kan börja skriva direkt
- **Förbereder** inmatningsområdet för den nya spelsessionen

**⏱️ Timerinitiering:**
- **Hämtar** den aktuella tidsstämpeln med hjälp av `new Date().getTime()`
- **Möjliggör** noggrann beräkning av skrivhastighet och sluttid
- **Startar** spårningen av spelsessionens prestanda

### Lägg till skrivlogik

Här tar vi oss an själva kärnan i spelet! Oroa dig inte om det verkar mycket till en början – vi går igenom varje del, och till slut kommer du att se hur logiskt allt är.

Det vi bygger här är ganska avancerat: varje gång någon skriver en bokstav kontrollerar koden vad de skrev, ger återkoppling och avgör vad som ska hända härnäst. Det liknar hur tidiga ordbehandlingsprogram som WordStar på 1970-talet gav skribenter återkoppling i realtid.

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**Förstå flödet i skrivlogiken:**

Den här funktionen använder en stegvis metod och kontrollerar villkoren från de mest specifika till de mest generella. Vi går igenom varje scenario:

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 Citatet är klart (Scenario 1):**
- **Kontrollerar** om den inskrivna texten matchar det aktuella ordet OCH om det är det sista ordet
- **Beräknar** förfluten tid genom att subtrahera starttiden från den aktuella tiden
- **Omvandlar** millisekunder till sekunder genom att dividera med 1 000
- **Visar** ett gratulationsmeddelande med sluttiden

**✅ Ordet är klart (Scenario 2):**
- **Identifierar** att ordet är färdigskrivet när inmatningen avslutas med ett mellanslag
- **Kontrollerar** att den trimmade inmatningen exakt matchar det aktuella ordet
- **Rensar** inmatningsfältet inför nästa ord
- **Går vidare** till nästa ord genom att öka `wordIndex`
- **Uppdaterar** den visuella markeringen genom att ta bort alla klasser och markera det nya ordet

**📝 Skrivning pågår (Scenario 3):**
- **Kontrollerar** att det aktuella ordet börjar med det som har skrivits hittills
- **Tar bort** eventuell felmarkering för att visa att inmatningen är korrekt
- **Tillåter** fortsatt skrivning utan avbrott

**❌ Felläget (Scenario 4):**
- **Aktiveras** när den inskrivna texten inte stämmer med början av det förväntade ordet
- **Lägger till** CSS-klassen för fel för att ge omedelbar visuell återkoppling
- **Hjälper** spelarna att snabbt upptäcka och rätta till misstag

## Testa applikationen

Se vad du har åstadkommit! 🎉 Du har just byggt ett fungerande skrivspel från grunden med händelsestyrd programmering. Ta ett ögonblick och uppskatta det – det är ingen liten bedrift!

Nu är det dags att testa! Fungerar det som förväntat? Har vi missat något? Om något inte fungerar perfekt direkt är det helt normalt. Även erfarna utvecklare hittar regelbundet buggar i sin kod. Det är en del av utvecklingsprocessen!

Klicka på `start`, och börja skriva! Det bör se ungefär ut som animationen vi såg tidigare.

![Animation av spelet i aktion](../../../../4-typing-game/images/demo.gif)

**Det här bör du testa i applikationen:**
- **Kontrollera** att ett klick på Start visar ett slumpmässigt citat
- **Bekräfta** att det aktuella ordet markeras korrekt medan du skriver
- **Kontrollera** att felmarkeringen visas när du skriver fel
- **Säkerställ** att markeringen flyttas korrekt när ord blir färdiga
- **Testa** att ett färdigskrivet citat visar ett slutmeddelande med tidsåtgången

**Vanliga felsökningstips:**
- **Kontrollera** webbläsarens konsol (F12) efter JavaScript-fel
- **Kontrollera** att alla filnamn är exakt rätt (skiftlägeskänsligt)
- **Se till** att Live Server körs och uppdaterar sidan som den ska
- **Testa** olika citat för att kontrollera att slumpmässigt urval fungerar

---

## GitHub Copilot Agent-utmaning 🎮

Använd Agent-läget för att klara följande utmaning:

**Beskrivning:** Utöka skrivspelet genom att införa ett svårighetssystem som anpassar spelet efter spelarens prestation. Den här utmaningen hjälper dig att öva på avancerad händelsehantering, dataanalys och dynamiska UI-uppdateringar.

**Prompt:** Skapa ett system för att justera svårighetsgraden i skrivspelet som:
1. Spårar spelarens skrivhastighet (ord per minut) och träffsäkerhet i procent
2. Justerar automatiskt mellan tre svårighetsgrader: Lätt (enkla citat), Medel (aktuella citat), Svår (komplexa citat med skiljetecken)
3. Visar aktuell svårighetsgrad och spelarstatistik i UI:t
4. Inför en sviträknare som ökar svårighetsgraden efter tre bra prestationer i rad
5. Lägger till visuell återkoppling (färger, animeringar) för att visa ändringar i svårighetsgrad

Lägg till de HTML-element, CSS-formatmallar och JavaScript-funktioner som behövs för att införa den här funktionen. Inkludera lämplig felhantering och se till att spelet förblir tillgängligt med passande ARIA-etiketter.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning

Redo att ta skrivspelet till nästa nivå? Prova att införa de här avancerade funktionerna för att fördjupa dina kunskaper om händelsehantering och DOM-manipulering:

**Lägg till fler funktioner:**

| Funktion | Beskrivning | Färdigheter du övar på |
|---------|-------------|------------------------|
| **Inmatningskontroll** | Inaktivera `input` händelselyssnaren när spelet är klart och aktivera den igen när knappen klickas | Händelsehantering och tillståndskontroll |
| **Hantering av UI-tillstånd** | Inaktivera textrutan när spelaren har skrivit klart citatet | Manipulering av DOM-egenskaper |
| **Modal dialogruta** | Visa en modal dialogruta med ett framgångsmeddelande | Avancerade UI-mönster och tillgänglighet |
| **Rekordsystem** | Lagra rekord med hjälp av `localStorage` | Webbläsarens lagrings-API:er och beständig datalagring |

**Implementeringstips:**
- **Ta reda på mer om** `localStorage.setItem()` och `localStorage.getItem()` för beständig lagring
- **Öva på** att dynamiskt lägga till och ta bort händelselyssnare
- **Utforska** HTML-dialogelement eller CSS-mönster för modala fönster
- **Tänk på** tillgänglighet när du inaktiverar och aktiverar formulärkontroller

## Test efter lektionen

[Test efter lektionen](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 Tidslinje för att bemästra skrivspelet

### ⚡ **Det här kan du göra under de kommande 5 minuterna**
- [ ] Testa skrivspelet med olika citat för att kontrollera att det fungerar smidigt
- [ ] Experimentera med CSS-formaten – prova att ändra färgerna för markering och fel
- [ ] Öppna webbläsarens DevTools (F12) och håll ett öga på konsolen medan du spelar
- [ ] Utmana dig själv att skriva klart ett citat så snabbt som möjligt

### ⏰ **Det här kan du hinna med under den närmaste timmen**
- [ ] Lägg till fler citat i arrayen (kanske från dina favoritböcker eller filmer)
- [ ] Implementera rekordssystemet med localStorage från utmaningsavsnittet
- [ ] Skapa en räknare för ord per minut som visas efter varje spelomgång
- [ ] Lägg till ljudeffekter för korrekt skrivning, fel och slutförande

### 📅 **Ditt äventyr under den kommande veckan**
- [ ] Bygg en flerspelarversion där vänner kan tävla sida vid sida
- [ ] Skapa olika svårighetsgrader med citat av varierande komplexitet
- [ ] Lägg till en förloppsindikator som visar hur stor del av citatet som är färdig
- [ ] Inför användarkonton med spårning av personlig statistik
- [ ] Utforma egna teman och låt användarna välja sin föredragna stil

### 🗓️ **Din förvandling under den kommande månaden**
- [ ] Skapa en skrivkurs med lektioner som stegvis lär ut korrekt fingerplacering
- [ ] Bygg analyser som visar vilka bokstäver eller ord som orsakar flest fel
- [ ] Lägg till stöd för olika språk och tangentbordslayouter
- [ ] Integrera utbildnings-API:er för att hämta citat från litteraturdatabaser
- [ ] Publicera ditt förbättrade skrivspel så att andra kan använda det och ha glädje av det

### 🎯 **Avslutande reflektionsstund**

**Innan du går vidare, ta en stund och fira:**
- Vilket ögonblick var mest tillfredsställande när du byggde spelet?
- Hur ser du på händelsestyrd programmering nu jämfört med när du började?
- Vilken funktion ser du fram emot att lägga till för att göra spelet unikt ditt?
- Hur skulle du kunna använda koncepten inom händelsehantering i andra projekt?

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 **Kom ihåg**: Du har just bemästrat ett av grundkoncepten bakom alla interaktiva webbplatser och applikationer. Händelsestyrd programmering får webben att kännas levande och responsiv. När du ser en rullgardinsmeny, ett formulär som validerar medan du skriver eller ett spel som reagerar på dina klick, förstår du nu magin bakom det. Du lär dig inte bara att koda – du lär dig att skapa intuitiva och engagerande upplevelser! 🎉

---

## Repetition och självstudier

Läs om [alla händelser som är tillgängliga](https://developer.mozilla.org/docs/Web/Events) för utvecklaren via webbläsaren, och fundera på i vilka situationer du skulle använda var och en.

## Uppgift

[Skapa ett nytt tangentbordsspel](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->