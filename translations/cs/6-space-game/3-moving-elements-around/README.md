# Vytvořte vesmírnou hru, část 3: Přidání pohybu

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

Zamyslete se nad svými oblíbenými hrami – poutavými je nedělá jen krásná grafika, ale také způsob, jakým se všechno pohybuje a reaguje na vaše akce. Vaše vesmírná hra je teď jako krásný obraz, ale chystáme se do ní přidat pohyb, který ji oživí.

Když inženýři NASA programovali naváděcí počítač pro mise Apollo, čelili podobné výzvě: jak zajistit, aby kosmická loď reagovala na pokyny pilota a zároveň automaticky upravovala svůj kurz? Principy, které se dnes naučíme, připomínají právě tyto koncepty – řízení pohybu ovládaného hráčem souběžně s automatickým chováním systému.

V této lekci se naučíte, jak nechat vesmírné lodě klouzat po obrazovce, reagovat na pokyny hráče a vytvářet plynulé pohyby. Všechno rozdělíme na zvládnutelné koncepty, které na sebe přirozeně navazují.

Na konci budou hráči létat se svou hlavní lodí po obrazovce, zatímco nepřátelská plavidla budou hlídkovat nad nimi. A co je důležitější, pochopíte základní principy, na kterých fungují systémy pohybu ve hrách.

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

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/33)

## Porozumění pohybu ve hrách

Hry ožívají, když se v nich věci začnou pohybovat. V zásadě k tomu dochází dvěma způsoby:

- **Pohyb ovládaný hráčem**: Když stisknete klávesu nebo kliknete myší, něco se pohne. Jde o přímé propojení mezi vámi a herním světem.
- **Automatický pohyb**: Když se hra sama rozhodne něco pohnout – například když nepřátelské lodě hlídkují na obrazovce, ať už něco děláte, nebo ne.

Rozhýbat objekty na obrazovce počítače je jednodušší, než si možná myslíte. Vzpomínáte si na souřadnice x a y z hodin matematiky? Přesně s nimi budeme pracovat. Když Galileo v roce 1610 sledoval Jupiterovy měsíce, dělal v podstatě totéž – zaznamenával jejich polohy v čase, aby porozuměl vzorcům pohybu.

Pohyb objektů na obrazovce připomíná animaci ve formě listovacího bločku – stačí postupovat podle těchto tří jednoduchých kroků:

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

1. **Aktualizujte polohu** – Změňte, kde se má objekt nacházet (například ho posuňte o 5 pixelů doprava)
2. **Smažte předchozí snímek** – Vymažte obrazovku, abyste všude neviděli duchovité stopy
3. **Vykreslete nový snímek** – Umístěte objekt na nové místo

Dělejte to dostatečně rychle a je to! Máte plynulý pohyb, který hráčům připadá přirozený.

Takhle to může vypadat v kódu:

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

**Co tento kód dělá:**
- **Aktualizuje** souřadnici x hlavní postavy o 5 pixelů, aby se pohybovala vodorovně
- **Vymaže** celou oblast plátna, čímž odstraní předchozí snímek
- **Vyplní** plátno černou barvou pozadí
- **Znovu vykreslí** obrázek hlavní postavy na nové pozici

✅ Napadá vás, proč může opakované vykreslování hlavní postavy mnohokrát za sekundu zvyšovat nároky na výkon? Přečtěte si o [alternativách k tomuto přístupu](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Zpracování událostí klávesnice

Tady propojíme vstup od hráče s akcemi ve hře. Když někdo stiskne mezerník, aby vystřelil laser, nebo ťukne na šipku, aby se vyhnul asteroidu, hra musí tento vstup rozpoznat a reagovat na něj.

Události klávesnice probíhají na úrovni okna, což znamená, že stisknutí kláves zaznamenává celé okno prohlížeče. Kliknutí myší lze naopak navázat na konkrétní prvky (například kliknutí na tlačítko). V naší vesmírné hře se zaměříme na ovládání klávesnicí, protože hráčům dodává klasický arkádový pocit.

Připomíná mi to telegrafisty z 19. století, kteří museli převádět vstup v morseovce na srozumitelné zprávy – děláme něco podobného a převádíme stisky kláves na herní příkazy.

Ke zpracování události potřebujete použít metodu objektu `addEventListener()` a předat jí dva vstupní parametry. Prvním parametrem je název události, například `keyup`. Druhým parametrem je funkce, která se má spustit v důsledku události.

Tady je příklad:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Co se tady děje:**
- **Naslouchá** událostem klávesnice v celém okně
- **Zachytí** objekt události, který obsahuje informace o stisknuté klávese
- **Kontroluje** zda stisknutá klávesa odpovídá konkrétní klávese (v tomto případě šipce nahoru)
- **Provede** kód, když je podmínka splněna

U událostí klávesnice můžete pomocí dvou vlastností události zjistit, která klávesa byla stisknuta:

- `key` - jedná se o řetězcovou reprezentaci stisknuté klávesy, například `'ArrowUp'`
- `keyCode` - jedná se o číselnou reprezentaci, například `37`, což odpovídá `ArrowLeft`

✅ Zpracování událostí klávesnice se hodí i mimo vývoj her. K čemu dalšímu by se podle vás tato technika dala využít?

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

### Pozor na speciální klávesy!!

Některé klávesy mají v prohlížeči přednastavené chování, které může hře překážet. Šipky posouvají stránku a mezerník ji posune dolů – takové chování nechcete, když se někdo snaží pilotovat svou vesmírnou loď.

Toto výchozí chování můžeme potlačit a nechat hru, aby vstup zpracovala sama. Podobně museli první počítačoví programátoři přepisovat systémová přerušení, aby vytvořili vlastní chování – my to jen uděláme na úrovni prohlížeče. Tady je postup:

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

**Jak funguje tento kód pro potlačení výchozího chování:**
- **Kontroluje** konkrétní kódy kláves, které by mohly způsobit nežádoucí chování prohlížeče
- **Potlačí** výchozí akci prohlížeče při stisknutí šipek a mezerníku
- **Umožní** ostatním klávesám fungovat normálně
- **Použije** `e.preventDefault()` k zastavení vestavěného chování prohlížeče

### 🔄 **Kontrolní zastávka**
**Porozumění zpracování událostí**: Než přejdete k automatickému pohybu, ujistěte se, že dokážete:
- ✅ Vysvětlit rozdíl mezi událostmi `keydown` a `keyup` událostmi
- ✅ Porozumět tomu, proč potlačujeme výchozí chování prohlížeče
- ✅ Popsat, jak posluchače událostí propojují vstup uživatele s herní logikou
- ✅ Rozpoznat klávesy, které mohou narušovat ovládání hry

**Rychlý test**: Co by se stalo, kdybyste u šipek nepotlačili výchozí chování?
*Odpověď: Prohlížeč by posouval stránku, což by narušovalo pohyb ve hře*

**Architektura systému událostí**: Nyní rozumíte těmto principům:
- **Naslouchání na úrovni okna**: Zachytávání událostí na úrovni prohlížeče
- **Vlastnosti objektu události**: `key` řetězce oproti `keyCode` číslům
- **Potlačení výchozího chování**: Zastavení nežádoucího chování prohlížeče
- **Podmínková logika**: Reakce na konkrétní kombinace kláves

## Pohyb vyvolaný hrou

Teď si povíme o objektech, které se pohybují bez vstupu od hráče. Představte si nepřátelské lodě plující přes obrazovku, střely letící po přímce nebo mraky unášené v pozadí. Díky tomuto autonomnímu pohybu působí herní svět živě, i když se nikdo nedotýká ovládacích prvků.

K pravidelné aktualizaci poloh používáme vestavěné časovače JavaScriptu. Tento koncept připomíná fungování kyvadlových hodin – pravidelný mechanismus spouští opakované akce v přesných intervalech. Může to být tak jednoduché:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Co tento kód pohybu dělá:**
- **Vytvoří** časovač, který se spustí každých 100 milisekund
- **Aktualizuje** souřadnici y nepřítele pokaždé o 10 pixelů
- **Uloží** ID intervalu, abychom ho v případě potřeby mohli později zastavit
- **Posouvá** nepřítele automaticky dolů po obrazovce

## Herní smyčka

Tady je koncept, který všechno propojuje – herní smyčka. Kdyby vaše hra byla filmem, herní smyčka by byla filmový projektor, který promítá jeden snímek za druhým tak rychle, že vše vypadá jako plynulý pohyb.

Každá hra má na pozadí spuštěnou takovou smyčku. Jde o funkci, která aktualizuje všechny herní objekty, znovu vykresluje obrazovku a tento proces neustále opakuje. Sleduje hlavní postavu, všechny nepřátele i všechny poletující lasery – zkrátka celý stav hry.

Tento koncept mi připomíná, jak museli první animátoři filmů, například Walt Disney, překreslovat postavy snímek po snímku, aby vytvořili iluzi pohybu. Děláme totéž, jen místo tužek používáme kód.

Takhle obvykle může vypadat herní smyčka zapsaná v kódu:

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

**Struktura herní smyčky:**
- **Vymaže** celé plátno, aby odstranila předchozí snímek
- **Vyplní** pozadí jednolitou barvou
- **Vykreslí** všechny herní objekty na jejich aktuálních pozicích
- **Opakuje** tento postup každých 200 milisekund a vytváří plynulou animaci
- **Spravuje** snímkovou frekvenci řízením časování intervalu

## Pokračování vesmírné hry

Nyní přidáme pohyb do statické scény, kterou jste vytvořili v předchozí lekci. Proměníme ji ze snímku obrazovky v interaktivní zážitek. Postupně projdeme jednotlivé kroky, aby každý navazoval na předchozí.

Vezměte si kód z místa, kde jsme skončili v předchozí lekci (nebo začněte s kódem ve složce [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) pokud potřebujete začít znovu).

**Dnes vytvoříme tyto funkce:**
- **Ovládání hlavní postavy**: Šipkami budete pilotovat vesmírnou loď po obrazovce
- **Pohyb nepřátel**: Ty mimozemské lodě se začnou přibližovat

Začněme tyto funkce implementovat.

## Doporučený postup

Najděte soubory, které pro vás byly vytvořeny, v podsložce `your-work` . Měla by obsahovat následující:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

Projekt spustíte ve složce `your-work` zadáním příkazu:

```bash
cd your-work
npm start
```

**Co tento příkaz dělá:**
- **Přejde** do adresáře projektu
- **Spustí** HTTP server na adrese `http://localhost:5000`
- **Zpřístupní** soubory hry, abyste ji mohli otestovat v prohlížeči

Výše uvedeným příkazem spustíte HTTP server na adrese `http://localhost:5000`. Otevřete prohlížeč a zadejte tuto adresu. Nyní by se měla zobrazit hlavní postava i všichni nepřátelé; zatím se nic nehýbe!

### Přidání kódu

1. **Přidejte samostatné objekty** pro `hero`, `enemy` a `game object`. Měly by mít vlastnosti `x` a `y` . Pokud si potřebujete osvěžit znalosti, vraťte se k [úvodu do dědičnosti a kompozice](../1-introduction/README.md) .

   *TIP* `game object` by měla být ta, která má `x` a `y` a dokáže se vykreslit na plátno.

   > **Tip**: Začněte přidáním nové třídy `GameObject` s konstruktorem definovaným takto a potom ji vykreslete na plátno:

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

    **Porozumění této základní třídě:**
    - **Definuje** společné vlastnosti všech herních objektů (polohu, velikost a obrázek)
    - **Obsahuje** příznak `dead` ke sledování toho, zda má být objekt odstraněn
    - **Poskytuje** metodu `draw()` která vykreslí objekt na plátně
    - **Nastavuje** výchozí hodnoty všech vlastností, které mohou podtřídy přepsat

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

    Nyní rozšiřte tuto `GameObject` a vytvořte `Hero` a `Enemy`:
    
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

    **Klíčové koncepty v těchto třídách:**
    - **Dědí** z `GameObject` pomocí klíčového slova `extends` konstrukce
    - **Volá** konstruktor nadřazené třídy s argumentem `super(x, y)`
    - **Nastavuje** konkrétní rozměry a vlastnosti pro každý typ objektu
    - **Implementuje** automatický pohyb nepřátel pomocí `setInterval()`

2. **Přidání obslužných funkcí událostí klávesnice** pro zpracování pohybu pomocí kláves (pohyb hlavní postavy nahoru/dolů a doleva/doprava)

   *NEZAPOMEŇTE* jde o kartézský souřadnicový systém, počátek je vlevo nahoře na pozici `0,0`. Nezapomeňte také přidat kód, který zastaví *výchozí chování*

   > **Tip**: Vytvořte svou funkci `onKeyDown` a připojte ji k oknu:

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
    
   **Co tato obslužná funkce události dělá:**
   - **Naslouchá** událostem keydown v celém okně
   - **Vypisuje** kód klávesy, abyste mohli laděním zjistit, které klávesy se stiskávají
   - **Potlačuje** výchozí chování prohlížeče při stisknutí šipek a mezerníku
   - **Umožňuje** ostatním klávesám fungovat normálně
   
   Teď se podívejte do konzole prohlížeče a sledujte, jak se tam vypisují stisky kláves. 

3. **Implementujte** vzor [Pub sub](../README.md), díky kterému zůstane váš kód přehledný i při práci na zbývajících částech.

   Vzor Publish-Subscribe pomáhá uspořádat kód tím, že odděluje zjišťování událostí od jejich zpracování. Díky tomu je kód modulárnější a snáze se udržuje.

   Tuto poslední část můžete udělat takto:

   1. **Přidejte posluchač událostí** k objektu window:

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

   **Co tento systém událostí dělá:**
   - **Rozpoznává** vstup z klávesnice a převádí ho na vlastní herní události
   - **Odděluje** zjišťování vstupu od herní logiky
   - **Usnadňuje** pozdější změnu ovládání bez zásahu do herního kódu
   - **Umožňuje** více systémům reagovat na stejný vstup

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

   2. **Vytvořte třídu EventEmitter** pro publikování a odběr zpráv:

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

   3. **Přidejte konstanty** a nastavte EventEmitter:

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

   **Porozumění nastavení:**
   - **Definuje** konstanty zpráv, aby se předešlo překlepům a usnadnily refaktoring
   - **Deklaruje** proměnné pro obrázky, kontext plátna a stav hry
   - **Vytváří** globální vysílač událostí pro systém pub/sub
   - **Inicializuje** pole pro uložení všech herních objektů

   4. **Inicializace hry**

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

4. **Nastavení herní smyčky**

   Upravte `window.onload` funkci tak, aby inicializovala hru a nastavila herní smyčku se správným intervalem. Přidáte také laserový paprsek:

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

   **Porozumění nastavení hry:**
   - **Počká** na úplné načtení stránky, než začne
   - **Získá** prvek canvas a jeho kontext 2D vykreslování
   - **Načte** všechny obrazové prostředky asynchronně pomocí `await`
   - **Spustí** herní smyčku v intervalech 100 ms (10 FPS)
   - **Vymaže** a znovu vykreslí celou obrazovku v každém snímku

5. **Přidání kódu** pro pohyb nepřátel v pravidelných intervalech

    Upravte `createEnemies()` funkci tak, aby vytvořila nepřátele a vložila je do nové třídy gameObjects:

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

    **Co vytváří nepřátele:**
    - **Vypočítá** pozice tak, aby byli nepřátelé uprostřed obrazovky
    - **Vytvoří** mřížku nepřátel pomocí vnořených cyklů
    - **Přiřadí** obrázek nepřítele každému objektu nepřítele
    - **Přidá** každého nepřítele do globálního pole herních objektů
    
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

    **Co vytváří hrdinu:**
    - **Umístí** hrdinu doprostřed dolní části obrazovky
    - **Přiřadí** obrázek hrdiny objektu hrdiny
    - **Přidá** hrdinu do pole herních objektů, aby se vykresloval

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **Porozumění vykreslovací funkci:**
    - **Prochází** všechny herní objekty v poli
    - **Volá** metodu `draw()` u každého objektu
    - **Předává** kontext plátna, aby se objekty mohly vykreslit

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

## Výzva GitHub Copilot Agent 🚀

Tady je výzva, která vaší hře dodá na propracovanosti: přidejte hranice a plynulé ovládání. Váš hrdina může nyní odletět mimo obrazovku a pohyb může působit trhaně.

**Vaším úkolem:** je zvýšit realističnost vesmírné lodi implementací hranic obrazovky a plynulého pohybu. Podobně systémy řízení letu NASA brání kosmickým lodím překročit bezpečné provozní parametry.

**Co máte vytvořit:** Vytvořte systém, který udrží vesmírnou loď hrdiny na obrazovce a zajistí plynulé ovládání. Když hráči podrží klávesu se šipkou, loď by měla plynule klouzat, místo aby se pohybovala po jednotlivých krocích. Zvažte přidání vizuální odezvy, když loď dosáhne hranic obrazovky – třeba jemného efektu, který označí okraj herní plochy.

Další informace o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

S růstem projektů nabývá organizace kódu na důležitosti. Možná jste si všimli, že váš soubor se plní funkcemi, proměnnými a třídami, které jsou promíchané dohromady. Připomíná mi to, jak inženýři organizující kód mise Apollo museli vytvořit přehledné a udržovatelné systémy, na kterých mohlo současně pracovat více týmů.

**Vaším úkolem:**
je uvažovat jako softwarový architekt. Jak byste uspořádali svůj kód, aby mu za šest měsíců (vy nebo kolega z týmu) rozuměli? I když zatím všechno zůstane v jednom souboru, můžete kód lépe uspořádat:

- **Seskupte související funkce** a opatřete je přehlednými komentáři v záhlaví
- **Oddělte jednotlivé oblasti** – herní logiku oddělte od vykreslování
- **Používejte jednotné názvosloví** proměnných a funkcí
- **Vytvářejte moduly** nebo jmenné prostory pro uspořádání různých částí hry
- **Přidejte dokumentaci** vysvětlující účel každé důležité části

**Otázky k zamyšlení:**
- Kterým částem kódu nejhůře rozumíte, když se k nim vrátíte?
- Jak byste mohli kód uspořádat, aby se do něj ostatním snáze přispívalo?
- Co by se stalo, kdybyste chtěli přidat nové funkce, například vylepšení nebo různé typy nepřátel?

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/34)

## Opakování a samostudium

Všechno jsme vytvářeli od nuly, což je skvělé pro učení, ale prozradím vám malé tajemství – existují úžasné frameworky JavaScriptu, které za vás zvládnou spoustu náročné práce. Až si osvojíte základy, které jsme probrali, stojí za to [prozkoumat dostupné možnosti](https://github.com/collections/javascript-game-engines).

Představte si frameworky jako dobře vybavenou sadu nářadí, díky které nemusíte vyrábět každý nástroj sami. Mohou vyřešit řadu problémů s organizací kódu, o kterých jsme mluvili, a navíc nabídnout funkce, jejichž vlastní vytvoření by zabralo týdny.

**Co stojí za prozkoumání:**
- Jak herní enginy organizují kód – budete žasnout nad důmyslnými vzory, které používají
- Triky pro zvýšení výkonu, díky nimž budou hry v canvasu běžet naprosto plynule  
- Moderní funkce JavaScriptu, díky kterým může být váš kód čistší a lépe udržovatelný
- Různé přístupy ke správě herních objektů a jejich vztahů

## 🎯 Časová osa vašeho mistrovství v animaci her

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

### 🛠️ Přehled vaší sady nástrojů pro vývoj her

Po dokončení této lekce nyní ovládáte:
- **Principy animace**: Pohyb založený na snímcích a plynulé přechody
- **Programování řízené událostmi**: Zpracování vstupu z klávesnice se správnou správou událostí
- **Objektově orientovaný návrh**: Hierarchie dědičnosti a polymorfní rozhraní
- **Vzory komunikace**: Pub//sub architektura pro udržovatelný kód
- **Architektura herní smyčky**: Cyklus aktualizace a vykreslování v reálném čase
- **Systémy vstupu**: Mapování uživatelského ovládání se zamezením výchozímu chování
- **Správa prostředků**: Načítání spritů a efektivní techniky vykreslování

### ⚡ **Co zvládnete během příštích 5 minut**
- [ ] Otevřete konzoli prohlížeče a vyzkoušejte `addEventListener('keydown', console.log)` sledování událostí klávesnice
- [ ] Vytvořte jednoduchý prvek div a pohybujte s ním pomocí šipek
- [ ] Experimentujte s `setInterval` vytvářením plynulého pohybu
- [ ] Vyzkoušejte zabránit výchozímu chování pomocí `event.preventDefault()`

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a porozumějte programování řízenému událostmi
- [ ] Vytvořte pohybující se vesmírnou loď hrdiny s plným ovládáním klávesnicí
- [ ] Implementujte plynulé vzorce pohybu nepřátel
- [ ] Přidejte hranice, které zabrání herním objektům opustit obrazovku
- [ ] Vytvořte základní detekci kolizí mezi herními objekty

### 📅 **Vaše týdenní cesta světem animací**
- [ ] Dokončete celou vesmírnou hru s propracovaným pohybem a interakcemi
- [ ] Přidejte pokročilé vzorce pohybu, například křivky, zrychlení a fyziku
- [ ] Implementujte plynulé přechody a funkce easing
- [ ] Vytvořte částicové efekty a systémy vizuální odezvy
- [ ] Optimalizujte výkon hry pro plynulé hraní při 60 fps
- [ ] Přidejte mobilní dotykové ovládání a responzivní design

### 🌟 **Vaše měsíční cesta interaktivním vývojem**
- [ ] Vytvářejte komplexní interaktivní aplikace s pokročilými animačními systémy
- [ ] Naučte se používat animační knihovny, jako je GSAP, nebo si vytvořte vlastní animační engine
- [ ] Přispívejte k vývoji her a animačních projektů s otevřeným zdrojovým kódem
- [ ] Ovládněte optimalizaci výkonu u graficky náročných aplikací
- [ ] Vytvářejte výukový obsah o vývoji her a animacích
- [ ] Vytvořte portfolio, které předvede vaše pokročilé dovednosti v interaktivním programování

**Praktické využití**: Vaše dovednosti v animaci her se přímo uplatní v:
- **Interaktivních webových aplikacích**: Dynamických ovládacích panelech a rozhraních v reálném čase
- **Vizualizaci dat**: Animovaných grafech a interaktivní grafice
- **Výukovém softwaru**: Interaktivních simulacích a výukových nástrojích
- **Vývoji pro mobilní zařízení**: Dotykových hrách a práci s gesty
- **Desktopových aplikacích**: Aplikacích Electron s plynulými animacemi
- **Webových animacích**: Knihovnách animací CSS a JavaScriptu

**Získané profesní dovednosti**: Nyní dokážete:
- **Navrhovat architekturu** systémů řízených událostmi, které lze rozšiřovat s rostoucí složitostí
- **Implementovat** plynulé animace pomocí matematických principů
- **Ladit** složité interakční systémy pomocí vývojářských nástrojů prohlížeče
- **Optimalizovat** výkon her pro různá zařízení a prohlížeče
- **Navrhovat** udržovatelné struktury kódu pomocí osvědčených vzorů

**Zvládnuté koncepty vývoje her**:
- **Správa snímkové frekvence**: Porozumění FPS a řízení časování
- **Zpracování vstupu**: Meziplatformní systémy klávesnice a událostí
- **Životní cyklus objektu**: Vzory vytváření, aktualizace a ničení
- **Synchronizace stavu**: Udržování konzistentního stavu hry mezi jednotlivými snímky
- **Architektura událostí**: Oddělená komunikace mezi herními systémy

**Další úroveň**: Jste připraveni přidat detekci kolizí, bodovací systémy, zvukové efekty nebo prozkoumat moderní herní frameworky, jako jsou Phaser či Three.js!

🌟 **Úspěch odemčen**: Vytvořili jste kompletní interaktivní herní systém s profesionálními architektonickými vzory!

## Úkol

[Okumentujte svůj kód](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->