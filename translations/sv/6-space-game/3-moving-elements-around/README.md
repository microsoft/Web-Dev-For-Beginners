# Bygg ett rymdspel, del 3: Lägg till rörelse

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

Tänk på dina favoritspel – det som gör dem fängslande är inte bara snygg grafik, utan hur allting rör sig och reagerar på dina handlingar. Just nu är ditt rymdspel som en vacker målning, men snart ska vi lägga till rörelser som ger det liv.

När NASA:s ingenjörer programmerade navigationsdatorn för Apollouppdragen ställdes de inför en liknande utmaning: hur får man ett rymdskepp att reagera på pilotens inmatning och samtidigt automatiskt korrigera kursen? Principerna vi lär oss i dag påminner om samma idéer – att hantera spelarkontrollerade rörelser tillsammans med automatiska systembeteenden.

I den här lektionen lär du dig att få rymdskepp att glida över skärmen, reagera på spelarens kommandon och röra sig mjukt. Vi delar upp allt i hanterbara koncept som naturligt bygger vidare på varandra.

När du är klar kommer spelarna att kunna flyga sitt hjälteskepp runt på skärmen medan fiendeskepp patrullerar ovanför. Ännu viktigare är att du kommer att förstå grundprinciperna bakom spelsystem för rörelse.

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## Kunskapskontroll före lektionen

[Kunskapskontroll före lektionen](https://ff-quizzes.netlify.app/web/quiz/33)

## Förstå rörelser i spel

Spel får liv när saker börjar röra sig, och det finns i grunden två sätt som det kan ske på:

- **Spelarstyrd rörelse**: När du trycker på en tangent eller klickar med musen börjar något röra sig. Det här är den direkta kopplingen mellan dig och spelvärlden.
- **Automatisk rörelse**: När spelet självt bestämmer sig för att flytta saker – som fiendeskeppen som behöver patrullera skärmen oavsett om du gör något eller inte.

Att få objekt att röra sig på en datorskärm är enklare än du kanske tror. Minns du x- och y-koordinaterna från mattelektionerna? Det är precis det vi arbetar med här. När Galileo följde Jupiters månar år 1610 gjorde han i princip samma sak – han ritade upp positioner över tid för att förstå rörelsemönster.

Att flytta saker på skärmen är som att skapa en blädderboksanimation – du behöver följa de här tre enkla stegen:

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. **Uppdatera positionen** – Ändra var objektet ska vara (kanske flytta det 5 pixlar åt höger)
2. **Sudda ut den gamla bildrutan** – Rensa skärmen så att du slipper se spöklika spår överallt
3. **Rita den nya bildrutan** – Placera objektet på sin nya plats

Gör detta tillräckligt snabbt, och vips! har du en mjuk rörelse som känns naturlig för spelarna.

Så här kan det se ut i kod:

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**Det här gör koden:**
- **Uppdaterar** hjältens x-koordinat med 5 pixlar för att flytta den horisontellt
- **Rensar** hela canvasområdet för att ta bort den föregående bildrutan
- **Fyller** canvasen med en svart bakgrundsfärg
- **Ritar om** hjältebilden på dess nya position

✅ Kan du komma på varför det kan kosta prestanda att rita om hjälten många gånger per sekund? Läs om [alternativ till det här mönstret](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Hantera tangentbordshändelser

Här kopplar vi spelarens inmatning till handlingar i spelet. När någon trycker på mellanslagstangenten för att avfyra en laser eller på en piltangent för att väja för en asteroid måste spelet upptäcka inmatningen och reagera på den.

Tangentbordshändelser sker på fönsternivå, vilket betyder att hela webbläsarfönstret lyssnar efter tangenttryckningar. Musklick kan däremot kopplas till specifika element (som att klicka på en knapp). I vårt rymdspel fokuserar vi på tangentbordskontroller eftersom de ger spelarna den där klassiska arkadkänslan.

Det här påminner mig om hur telegrafister på 1800-talet behövde översätta morsekodsinmatning till meningsfulla meddelanden – vi gör något liknande och översätter tangenttryckningar till spelkommandon.

För att hantera en händelse behöver du använda fönstrets `addEventListener()` metod och ange två indataparametrar. Den första parametern är händelsens namn, till exempel `keyup`. Den andra parametern är funktionen som ska anropas när händelsen inträffar.

Här är ett exempel:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Så här fungerar det:**
- **Lyssnar** efter tangentbordshändelser i hela fönstret
- **Fångar** händelseobjektet, som innehåller information om vilken tangent som trycktes ned
- **Kontrollerar** om den nedtryckta tangenten motsvarar en viss tangent (i det här fallet uppåtpilen)
- **Kör** kod när villkoret är uppfyllt

För tangentbordshändelser finns det två egenskaper i händelsen som du kan använda för att se vilken tangent som trycktes ned:

- `key` – detta är en strängrepresentation av den nedtryckta tangenten, till exempel `'ArrowUp'`
- `keyCode` – detta är en numerisk representation, till exempel `37`, motsvarar `ArrowLeft`

✅ Hantering av tangentbordshändelser är användbar även utanför spelutveckling. Vilka andra användningsområden för den här tekniken kan du komma på?

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### Särskilda tangenter: viktigt att veta!

Vissa tangenter har inbyggda funktioner i webbläsaren som kan störa spelet. Piltangenterna rullar sidan och mellanslagstangenten hoppar nedåt – beteenden du inte vill ha när någon försöker styra sitt rymdskepp.

Vi kan förhindra dessa standardbeteenden och låta spelet hantera inmatningen i stället. Det liknar hur tidiga datorprogrammerare behövde åsidosätta systemavbrott för att skapa egna beteenden – vi gör det bara på webbläsarnivå. Så här gör du:

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**Förstå den här koden för att förhindra standardbeteenden:**
- **Kontrollerar** om tangentkoderna är några av dem som kan orsaka oönskat beteende i webbläsaren
- **Förhindrar** webbläsarens standardåtgärd för piltangenterna och mellanslagstangenten
- **Tillåter** att andra tangenter fungerar som vanligt
- **Använder** `e.preventDefault()` för att stoppa webbläsarens inbyggda beteende

### 🔄 **Pedagogisk avstämning**
**Förstå händelsehantering**: Innan du går vidare till automatisk rörelse bör du kunna:
- ✅ Förklara skillnaden mellan `keydown` och `keyup` händelser
- ✅ Förstå varför vi förhindrar webbläsarens standardbeteenden
- ✅ Beskriva hur händelseavlyssnare kopplar användarinmatning till spellogik
- ✅ Identifiera vilka tangenter som kan störa spelkontrollerna

**Snabb självtest**: Vad händer om du inte förhindrar piltangenternas standardbeteende?
*Svar: Webbläsaren rullar sidan, vilket stör spelets rörelser*

**Händelsesystemets arkitektur**: Nu förstår du:
- **Avlyssning på fönsternivå**: Att fånga händelser på webbläsarnivå
- **Egenskaper hos händelseobjekt**: `key` strängar kontra `keyCode` tal
- **Förhindra standardbeteenden**: Stoppa oönskade beteenden i webbläsaren
- **Villkorslogik**: Reagera på specifika tangentkombinationer

## Rörelse som styrs av spelet

Nu ska vi prata om objekt som rör sig utan spelarens inmatning. Tänk på fiendeskepp som glider över skärmen, kulor som flyger i raka linjer eller moln som driver förbi i bakgrunden. Den här autonoma rörelsen får spelvärlden att kännas levande även när ingen rör kontrollerna.

Vi använder JavaScripts inbyggda timers för att uppdatera positioner med regelbundna intervall. Det påminner om hur pendelklockor fungerar – en regelbunden mekanism som utlöser återkommande, tidsbestämda handlingar. Så här enkelt kan det vara:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Det här gör rörelsekoden:**
- **Skapar** en timer som körs var 100:e millisekund
- **Uppdaterar** fiendens y-koordinat med 10 pixlar varje gång
- **Sparar** intervall-ID:t så att vi vid behov kan stoppa timern senare
- **Flyttar** fienden automatiskt nedåt på skärmen

## Spellopen

Här är konceptet som knyter ihop allt – spellopen. Om spelet vore en film skulle spellopen vara filmprojektorn, som visar bildruta efter bildruta så snabbt att allt verkar röra sig mjukt.

Varje spel har en sådan loop som körs i bakgrunden. Det är en funktion som uppdaterar alla spelobjekt, ritar om skärmen och upprepar processen kontinuerligt. Den håller reda på hjälten, alla fiender, alla lasrar som flyger omkring – hela spelets tillstånd.

Det här konceptet påminner mig om hur tidiga animatörer som Walt Disney behövde rita om figurer bildruta för bildruta för att skapa en illusion av rörelse. Vi gör samma sak, fast med kod i stället för pennor.

Så här kan en spellop vanligtvis se ut i kod:

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**Förstå spellopens struktur:**
- **Rensar** hela canvasen för att ta bort den föregående bildrutan
- **Fyller** bakgrunden med en enfärgad färg
- **Ritar** alla spelobjekt på deras aktuella positioner
- **Upprepar** processen var 200:e millisekund för att skapa en mjuk animation
- **Hanterar** bildfrekvensen genom att styra intervalltimingen

## Fortsätt med rymdspelet

Nu ska vi lägga till rörelse i den statiska scen som du skapade tidigare. Vi ska göra om den från en skärmbild till en interaktiv upplevelse. Vi går igenom stegen ett i taget så att varje del bygger vidare på den föregående.

Hämta koden där vi slutade i föregående lektion (eller börja med koden i [mappen Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) om du vill börja om från början).

**Det här ska vi bygga i dag:**
- **Hjältekontroller**: Piltangenterna styr rymdskeppet runt på skärmen
- **Fienderörelser**: De främmande skeppen börjar rycka fram

Nu börjar vi implementera de här funktionerna.

## Rekommenderade steg

Leta reda på filerna som har skapats åt dig i `your-work` undermappen. Den bör innehålla följande:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

Starta projektet i mappen `your-work` genom att skriva:

```bash
cd your-work
npm start
```

**Det här gör kommandot:**
- **Går** till projektkatalogen
- **Startar** en HTTP-server på adressen `http://localhost:5000`
- **Tillhandahåller** spelfilerna så att du kan testa dem i en webbläsare

Detta startar en HTTP-server på adressen `http://localhost:5000`. Öppna en webbläsare och ange adressen. Just nu bör hjälten och alla fiender visas, men ingenting rör sig – än!

### Lägg till kod

1. **Lägg till dedikerade objekt** för `hero`, `enemy` och `game object`. De bör ha egenskaperna `x` och `y` . Gå tillbaka till [introduktionen till arv och komposition](../1-introduction/README.md) om du behöver fräscha upp minnet.

   *TIPS* `game object` bör vara den som har `x` och `y` samt förmågan att rita sig själv på en canvas.

   > **Tips**: Börja med att lägga till en ny `GameObject` klass med en konstruktor utformad som nedan, och rita sedan ut den på canvasen:

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **Förstå basklassen:**
    - **Definierar** gemensamma egenskaper som alla spelobjekt delar (position, storlek, bild)
    - **Innehåller** en `dead` flagga som håller reda på om objektet ska tas bort
    - **Tillhandahåller** en `draw()` metod som ritar objektet på canvasen
    - **Anger** standardvärden för alla egenskaper som underklasser kan åsidosätta

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    Utöka nu den här `GameObject` för att skapa `Hero` och `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **Viktiga begrepp i dessa klasser:**
    - **Ärver** från `GameObject` med hjälp av nyckelordet `extends` keyword
    - **Anropar** föräldrakonstruktorn med `super(x, y)`
    - **Anger** specifika mått och egenskaper för varje objekttyp
    - **Implementerar** automatisk rörelse för fiender med hjälp av `setInterval()`

2. **Lägg till händelsehanterare för tangenter** för att hantera tangentbordsnavigering (flytta hjälten uppåt/nedåt och åt vänster/åt höger)

   *KOM IHÅG* att det är ett kartesiskt koordinatsystem, där det övre vänstra hörnet är `0,0`. Kom också ihåg att lägga till kod för att stoppa *standardbeteendet*

   > **Tips**: Skapa din `onKeyDown` funktion och koppla den till fönstret:

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **Det här gör händelsehanteraren:**
   - **Lyssnar** efter keydown-händelser i hela fönstret
   - **Loggar** tangentkoden så att du kan felsöka vilka tangenter som trycks ned
   - **Förhindrar** webbläsarens standardbeteende för piltangenterna och mellanslagstangenten
   - **Tillåter** att andra tangenter fungerar som vanligt
   
   Titta i webbläsarens konsol nu och se hur tangenttryckningarna loggas. 

3. **Implementera** det [publicerings- och prenumerationsmönstret](../README.md), så håller du koden ren medan du går igenom de återstående delarna.

   Publicerings- och prenumerationsmönstret hjälper till att organisera koden genom att skilja händelseupptäckt från händelsehantering. Det gör koden mer modulär och enklare att underhålla.

   För att göra den här sista delen kan du:

   1. **Lägga till en händelseavlyssnare** på fönstret:

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **Det här gör händelsesystemet:**
   - **Upptäcker** tangentbordsinmatning och omvandlar den till anpassade spelhändelser
   - **Skiljer** inmatningsupptäckt från spellogik
   - **Gör** det enkelt att ändra kontrollerna senare utan att påverka spelkoden
   - **Gör det möjligt för** flera system att reagera på samma inmatning

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **Skapa en EventEmitter-klass** för att publicera och prenumerera på meddelanden:

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. **Lägg till konstanter** och konfigurera EventEmitter:

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **Förstå konfigurationen:**
   - **Definierar** meddelandekonstanter för att undvika stavfel och göra omstrukturering enklare
   - **Deklarerar** variabler för bilder, canvas-kontext och spelstatus
   - **Skapar** en global händelseutskickare för pub/sub-systemet
   - **Initierar** en array för att lagra alla spelobjekt

   4. **Initiera spelet**

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. **Konfigurera spelloopen**

   Refaktorera `window.onload` funktionen så att den initierar spelet och ställer in en spellopp med ett lämpligt intervall. Du lägger också till en laserstråle:

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **Förstå spelkonfigurationen:**
   - **Väntar** på att sidan ska laddas helt innan starten
   - **Hämtar** canvas-elementet och dess 2D-renderingskontext
   - **Laddar** alla bildresurser asynkront med `await`
   - **Startar** spelloopen med 100 ms intervall (10 FPS)
   - **Rensar** och ritar om hela skärmen för varje bildruta

5. **Lägg till kod** som flyttar fiender med ett visst intervall

    Refaktorera `createEnemies()` funktionen så att den skapar fienderna och lägger till dem i den nya gameObjects-klassen:

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **Vad fiendeskapandet gör:**
    - **Beräknar** positioner för att centrera fienderna på skärmen
    - **Skapar** ett rutnät av fiender med hjälp av nästlade loopar
    - **Tilldelar** fiendebilden till varje fiendeobjekt
    - **Lägger till** varje fiende i den globala arrayen med spelobjekt
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **Vad hjältens skapande gör:**
    - **Placerar** hjälten längst ned i mitten av skärmen
    - **Tilldelar** hjältebilden till hjälteobjektet
    - **Lägger till** hjälten i arrayen med spelobjekt för rendering

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **Förstå ritfunktionen:**
    - **Går igenom** alla spelobjekt i arrayen
    - **Anropar** den `draw()` -metoden för varje objekt
    - **Skickar med** canvas-kontexten så att objekten kan rendera sig själva

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## GitHub Copilot-agentutmaning 🚀

Här är en utmaning som gör ditt spel mer polerat: att lägga till gränser och smidiga kontroller. Just nu kan hjälten flyga utanför skärmen, och rörelsen kan kännas ryckig.

**Ditt uppdrag:** Få ditt rymdskepp att kännas mer realistiskt genom att implementera skärmgränser och följsamma rörelser. Det här liknar hur NASA:s flygkontrollsystem hindrar rymdfarkoster från att överskrida säkra driftsgränser.

**Det här ska du bygga:** Skapa ett system som håller hjälterymdskeppet på skärmen och gör kontrollerna smidiga. När spelare håller ned en piltangent ska skeppet glida kontinuerligt i stället för att flyttas i separata steg. Fundera på att lägga till visuell återkoppling när skeppet når skärmens gränser – kanske en diskret effekt som visar spelområdets kant.

Läs mer om [agentläget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning

Kodorganisation blir allt viktigare när projekten växer. Du kanske har märkt att filen börjar bli full av funktioner, variabler och klasser som blandas ihop. Det påminner mig om hur ingenjörerna som organiserade Apollo-uppdragets kod behövde skapa tydliga och underhållbara system som flera team kunde arbeta med samtidigt.

**Ditt uppdrag:**
Tänk som en programvaruarkitekt. Hur skulle du organisera koden så att du om sex månader (eller en lagkamrat) kan förstå vad som händer? Även om allt tills vidare ligger i en enda fil kan du skapa en bättre struktur:

- **Gruppera relaterade funktioner** tillsammans med tydliga kommentarrubriker
- **Separera ansvarsområden** – håll spellogiken åtskild från renderingen
- **Använd konsekventa namngivnings** konventioner för variabler och funktioner
- **Skapa moduler** eller namnrymder för att organisera olika delar av spelet
- **Lägg till dokumentation** som förklarar syftet med varje större avsnitt

**Reflektionsfrågor:**
- Vilka delar av koden är svårast att förstå när du återvänder till den?
- Hur kan du organisera koden så att det blir enklare för någon annan att bidra?
- Vad skulle hända om du ville lägga till nya funktioner som bonusföremål eller olika fiendetyper?

## Kunskapsquiz efter lektionen

[Kunskapsquiz efter lektionen](https://ff-quizzes.netlify.app/web/quiz/34)

## Repetition och självstudier

Vi har byggt allt från grunden, vilket är fantastiskt för lärandet, men här är en liten hemlighet – det finns några fantastiska JavaScript-ramverk som kan göra mycket av grovjobbet åt dig. När du känner dig bekväm med grunderna vi har gått igenom är det värt att [utforska vad som finns tillgängligt](https://github.com/collections/javascript-game-engines).

Tänk på ramverk som en välutrustad verktygslåda i stället för att tillverka varje verktyg själv. De kan lösa många av kodorganiseringsproblemen vi pratade om och dessutom erbjuda funktioner som skulle ta veckor att bygga på egen hand.

**Saker värda att utforska:**
- Hur spelmotorer organiserar kod – du kommer att häpna över de smarta mönster de använder
- Prestandaknep för att få canvas-spel att flyta på riktigt smidigt  
- Moderna JavaScript-funktioner som kan göra koden renare och enklare att underhålla
- Olika metoder för att hantera spelobjekt och deras relationer

## 🎯 Tidslinje för att bemästra spelanimation

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ Sammanfattning av din verktygslåda för spelutveckling

När du har slutfört den här lektionen har du nu bemästrat:
- **Animationsprinciper**: Bildruterörelser och mjuka övergångar
- **Händelsestyrd programmering**: Hantering av tangentbordsinmatning med korrekt händelsehantering
- **Objektorienterad design**: Arvshierarkier och polymorfa gränssnitt
- **Kommunikationsmönster**: Pub/sub-arkitektur för underhållbar kod
- **Spelloopens arkitektur**: Uppdaterings- och renderingscykler i realtid
- **Inmatningssystem**: Mappning av användarkontroller med förhindrande av standardbeteenden
- **Resurshantering**: Inläsning av sprites och effektiv rendering

### ⚡ **Det här kan du göra under de närmaste 5 minuterna**
- [ ] Öppna webbläsarkonsolen och prova `addEventListener('keydown', console.log)` för att se tangentbordshändelser
- [ ] Skapa ett enkelt div-element och flytta runt det med piltangenterna
- [ ] Experimentera med `setInterval` för att skapa kontinuerliga rörelser
- [ ] Prova att förhindra standardbeteendet med `event.preventDefault()`

### 🎯 **Det här kan du åstadkomma under den här timmen**
- [ ] Gör kunskapsquizet efter lektionen och förstå händelsestyrd programmering
- [ ] Bygg ett rörligt hjälterymdskepp med fullständiga tangentbordskontroller
- [ ] Implementera mjuka rörelsemönster för fiender
- [ ] Lägg till gränser som hindrar spelobjekt från att lämna skärmen
- [ ] Skapa grundläggande kollisionsdetektering mellan spelobjekt

### 📅 **Din veckolånga animationsresa**
- [ ] Färdigställ hela rymdspelet med välpolerade rörelser och interaktioner
- [ ] Lägg till avancerade rörelsemönster som kurvor, acceleration och fysik
- [ ] Implementera mjuka övergångar och easing-funktioner
- [ ] Skapa partikeleffekter och system för visuell återkoppling
- [ ] Optimera spelets prestanda för jämnt spelande i 60 fps
- [ ] Lägg till pekskärmskontroller för mobiler och responsiv design

### 🌟 **Din månadslånga resa inom interaktiv utveckling**
- [ ] Bygg komplexa interaktiva program med avancerade animationssystem
- [ ] Lär dig animationsbibliotek som GSAP eller skapa din egen animationsmotor
- [ ] Bidra till projekt med öppen källkod inom spelutveckling och animation
- [ ] Bemästra prestandaoptimering för grafikintensiva program
- [ ] Skapa utbildningsmaterial om spelutveckling och animation
- [ ] Bygg en portfolio som visar upp avancerade färdigheter inom interaktiv programmering

**Tillämpningar i verkligheten**: Dina kunskaper i spelanimation kan användas direkt inom:
- **Interaktiva webbapplikationer**: Dynamiska instrumentpaneler och gränssnitt i realtid
- **Datavisualisering**: Animerade diagram och interaktiv grafik
- **Utbildningsprogramvara**: Interaktiva simuleringar och läromedel
- **Mobilutveckling**: Pekskärmsbaserade spel och gesthantering
- **Skrivbordsprogram**: Electron-appar med mjuka animationer
- **Webbanimationer**: CSS- och JavaScript-bibliotek för animation

**Yrkesfärdigheter du har utvecklat**: Nu kan du:
- **Utforma** händelsestyrda system som kan skalas upp när komplexiteten ökar
- **Implementera** mjuka animationer med hjälp av matematiska principer
- **Felsöka** komplexa interaktionssystem med hjälp av webbläsarens utvecklarverktyg
- **Optimera** spelprestanda för olika enheter och webbläsare
- **Utforma** underhållbara kodstrukturer med hjälp av beprövade mönster

**Spelutvecklingskoncept du har bemästrat**:
- **Hantering av bildfrekvens**: Förståelse för FPS och tidsstyrning
- **Inmatningshantering**: Plattformsoberoende tangentbords- och händelsesystem
- **Objektlivscykel**: Mönster för skapande, uppdatering och destruktion
- **Tillståndssynkronisering**: Hålla spelets tillstånd konsekvent mellan bildrutorna
- **Händelsearkitektur**: Frånkopplad kommunikation mellan spelsystem

**Nästa nivå**: Du är redo att lägga till kollisionsdetektering, poängsystem och ljudeffekter eller utforska moderna spelramverk som Phaser eller Three.js!

🌟 **Prestation upplåst**: Du har byggt ett komplett interaktivt spelsystem med professionella arkitekturmönster!

## Uppgift

[Kommentera koden din](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->