# Jenga Mchezo wa Angani Sehemu ya 3: Kuongeza Mwendo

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

Fikiria michezo unayoipenda zaidi – kinachoifanya ivutie si michoro mizuri tu, bali pia jinsi kila kitu kinavyosonga na kuitikia matendo yako. Kwa sasa, mchezo wako wa angani ni kama mchoro mzuri, lakini tunakaribia kuongeza mwendo utakaoifanya iwe hai.

Wahandisi wa NASA walipoprogramu kompyuta ya mwongozo kwa misheni za Apollo, walikabili changamoto inayofanana: unawezaje kufanya chombo cha angani kiitikie ingizo la rubani huku kikirekebisha njia yake kiotomatiki? Kanuni tutakazojifunza leo zinafanana na dhana hizo – kusimamia mwendo unaodhibitiwa na mchezaji pamoja na tabia za kiotomatiki za mfumo.

Katika somo hili, utajifunza jinsi ya kufanya vyombo vya angani viteleze kwenye skrini, kuitikia amri za mchezaji, na kuunda mifumo ya mwendo laini. Tutagawanya kila kitu katika dhana zinazoweza kueleweka na zinazojengana hatua kwa hatua.

Mwishoni, wachezaji wataweza kurusha meli yao kuu kuzunguka skrini huku vyombo vya adui vikifanya doria juu. Muhimu zaidi, utaelewa kanuni kuu zinazoendesha mifumo ya mwendo katika michezo.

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

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/33)

## Kuelewa Mwendo katika Michezo

Michezo huwa hai vitu vinapoanza kusogea, na kimsingi kuna njia mbili za kufanya hivyo:

- **Mwendo unaodhibitiwa na mchezaji**: Unapobonyeza kitufe au kubofya kipanya, kitu husogea. Huu ndio muunganisho wa moja kwa moja kati yako na ulimwengu wa mchezo wako.
- **Mwendo wa kiotomatiki**: Mchezo wenyewe unapoamua kusogeza vitu – kama vile meli za adui zinazopaswa kufanya doria kwenye skrini hata kama hufanyi chochote.

Kusogeza vitu kwenye skrini ya kompyuta ni rahisi kuliko unavyoweza kufikiri. Unakumbuka viwianishi vya x na y kutoka darasani la hesabu? Hivyo ndivyo tutakavyotumia hapa. Galileo alipofuatilia miezi ya Jupita mwaka 1610, kimsingi alikuwa akifanya jambo hilohilo – akipanga nafasi kwa muda ili kuelewa mifumo ya mwendo.

Kusogeza vitu kwenye skrini ni kama kutengeneza uhuishaji wa kitabu cha kurasa zinazopinduliwa – unahitaji kufuata hatua hizi tatu rahisi:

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

1. **Sasisha nafasi** – Badilisha mahali ambapo kitu chako kinapaswa kuwa (labda kisogeze pikseli 5 kwenda kulia)
2. **Futa fremu ya zamani** – Futa skrini ili usione mabaki yanayofanana na vivuli kila mahali
3. **Chora fremu mpya** – Weka kitu chako katika nafasi yake mpya

Fanya hivi kwa kasi ya kutosha, na bam! Utapata mwendo laini unaohisi wa kawaida kwa wachezaji.

Hivi ndivyo inavyoweza kuonekana katika msimbo:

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

**Hivi ndivyo msimbo huu unavyofanya:**
- **Husasisha** kiwianishi cha x cha mhusika mkuu kwa pikseli 5 ili kumsogeza mlalo
- **Hufuta** eneo lote la turubai ili kuondoa fremu iliyotangulia
- **Hujaza** turubai kwa rangi nyeusi ya mandharinyuma
- **Huchora upya** picha ya mhusika mkuu katika nafasi yake mpya

✅ Unaweza kufikiria sababu inayoweza kufanya kuchora upya mhusika wako mara nyingi kwa sekunde kugharimu utendaji? Soma kuhusu [njia mbadala za muundo huu](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## Shughulikia Matukio ya Kibodi

Hapa ndipo tunapounganisha ingizo la mchezaji na kitendo cha mchezo. Mtu anapogonga spacebar ili kurusha leza au kubonyeza kitufe cha mshale ili kukwepa asteroidi, mchezo wako unahitaji kutambua na kuitikia ingizo hilo.

Matukio ya kibodi hutokea katika kiwango cha dirisha, kumaanisha kuwa dirisha lote la kivinjari husikiliza mibofyo hiyo ya vitufe. Kwa upande mwingine, mibofyo ya kipanya inaweza kuhusishwa na vipengele maalum (kama kubofya kitufe). Kwa mchezo wetu wa angani, tutazingatia vidhibiti vya kibodi kwa sababu ndivyo vinavyowapa wachezaji hisia ile ya kawaida ya michezo ya ukumbini.

Hili linanikumbusha jinsi waendeshaji telegrafu katika miaka ya 1800 walivyolazimika kutafsiri ingizo la msimbo wa Morse kuwa ujumbe wenye maana – tunafanya jambo linalofanana, tukigeuza mibofyo ya vitufe kuwa amri za mchezo.

Ili kushughulikia tukio, unahitaji kutumia `addEventListener()` mbinu ya dirisha na kuipatia vigezo viwili vya ingizo. Kigezo cha kwanza ni jina la tukio, kwa mfano `keyup`. Kigezo cha pili ni kitendakazi kinachopaswa kuitwa tukio hilo linapotokea.

Huu hapa mfano:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**Kuelewa kinachotokea hapa:**
- **Husikiliza** matukio ya kibodi kwenye dirisha lote
- **Hunasa** kitu cha tukio kilicho na maelezo kuhusu kitufe kilichobonyezwa
- **Hukagua** ikiwa kitufe kilichobonyezwa kinalingana na kitufe maalum (katika hali hii, mshale wa juu)
- **Hutekeleza** msimbo sharti linapotimizwa

Kwa matukio ya vitufe, kuna sifa mbili za tukio unazoweza kutumia kuona ni kitufe gani kilichobonyezwa:

- `key` - hii ni uwakilishi wa maandishi wa kitufe kilichobonyezwa, kwa mfano `'ArrowUp'`
- `keyCode` - huu ni uwakilishi wa nambari, kwa mfano `37`, inalingana na `ArrowLeft`

✅ Uendeshaji wa matukio ya vitufe ni muhimu hata nje ya utengenezaji wa michezo. Unaweza kufikiria matumizi gani mengine ya mbinu hii?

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

### Vitufe maalum: jambo la kuzingatia!

Baadhi ya vitufe vina tabia zilizojengewa ndani za kivinjari zinazoweza kuathiri mchezo wako. Vitufe vya mishale husogeza ukurasa na spacebar hushusha ukurasa chini – tabia ambazo hutaki wakati mtu anapojaribu kuendesha chombo chake cha angani.

Tunaweza kuzuia tabia hizi chaguomsingi na kuruhusu mchezo wetu ushughulikie ingizo badala yake. Hili linafanana na jinsi watengenezaji wa awali wa programu za kompyuta walivyolazimika kubatilisha vihisishi vya mfumo ili kuunda tabia maalum – sisi tunafanya hivyo katika kiwango cha kivinjari tu. Hivi ndivyo:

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

**Kuelewa msimbo huu wa kuzuia:**
- **Hukagua** misimbo maalum ya vitufe inayoweza kusababisha tabia zisizotakiwa za kivinjari
- **Huzuia** kitendo chaguomsingi cha kivinjari kwa vitufe vya mishale na spacebar
- **Hurusu** vitufe vingine kufanya kazi kama kawaida
- **Hutumia** `e.preventDefault()` kusimamisha tabia iliyojengewa ndani ya kivinjari

### 🔄 **Ukaguzi wa Ufundishaji**
**Kuelewa Ushughulikiaji wa Matukio**: Kabla ya kuendelea na mwendo wa kiotomatiki, hakikisha unaweza:
- ✅ Kueleza tofauti kati ya matukio ya `keydown` na `keyup` matukio
- ✅ Kuelewa kwa nini tunazuia tabia chaguomsingi za kivinjari
- ✅ Kueleza jinsi wasikilizaji wa matukio wanavyounganisha ingizo la mtumiaji na mantiki ya mchezo
- ✅ Kutambua vitufe vinavyoweza kuathiri vidhibiti vya mchezo

**Kujipima Haraka**: Nini kingetokea ikiwa usingezuia tabia chaguomsingi ya vitufe vya mishale?
*Jibu: Kivinjari kingesogeza ukurasa, na kuathiri mwendo wa mchezo*

**Muundo wa Mfumo wa Matukio**: Sasa unaelewa:
- **Usikilizaji katika kiwango cha dirisha**: Kunaswa kwa matukio katika kiwango cha kivinjari
- **Sifa za kitu cha tukio**: `key` maandishi dhidi ya `keyCode` nambari
- **Kuzuia tabia chaguomsingi**: Kusimamisha tabia zisizotakiwa za kivinjari
- **Mantiki ya masharti**: Kuitikia michanganyiko maalum ya vitufe

## Mwendo unaosababishwa na mchezo

Sasa tuzungumzie vitu vinavyosogea bila ingizo la mchezaji. Fikiria meli za adui zikisafiri kwenye skrini, risasi zikiruka kwenye mstari ulionyooka, au mawingu yakielea chinichini. Mwendo huu unaojitegemea hufanya ulimwengu wa mchezo wako uonekane hai hata wakati hakuna mtu anayegusa vidhibiti.

Tunatumia vipima muda vilivyojengewa ndani vya JavaScript kusasisha nafasi katika vipindi vya kawaida. Dhana hii inafanana na jinsi saa za pendulum zinavyofanya kazi – utaratibu wa kawaida unaochochea vitendo vya wakati thabiti. Hivi ndivyo inavyoweza kuwa rahisi:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**Hivi ndivyo msimbo huu wa mwendo unavyofanya:**
- **Huunda** kipima muda kinachoendeshwa kila milisekunde 100
- **Husasisha** kiwianishi cha y cha adui kwa pikseli 10 kila mara
- **Huhifadhi** kitambulisho cha muda ili tuweze kukisimamisha baadaye ikihitajika
- **Husogeza** adui kwenda chini kwenye skrini kiotomatiki

## Mzunguko wa mchezo

Hii ndiyo dhana inayounganisha kila kitu – mzunguko wa mchezo. Kama mchezo wako ungekuwa filamu, mzunguko wa mchezo ungekuwa projekta ya filamu, ikionyesha fremu baada ya fremu kwa kasi sana hivi kwamba kila kitu kinaonekana kusogea kwa ulaini.

Kila mchezo una mojawapo ya mizunguko hii inayoendelea chinichini. Ni kitendakazi kinachos更新isha vitu vyote vya mchezo, kuchora upya skrini, na kurudia mchakato huu bila kukoma. Hufuatilia mhusika wako mkuu, maadui wote, leza zozote zinazoruka huku na huko – hali nzima ya mchezo.

Dhana hii inaninikumbusha jinsi wachoraji wa awali wa filamu kama Walt Disney walivyolazimika kuchora upya wahusika fremu baada ya fremu ili kuunda dhana ya mwendo. Tunafanya jambo hilohilo, kwa kutumia msimbo badala ya penseli.

Hivi ndivyo mzunguko wa mchezo unavyoweza kuonekana kwa kawaida, ukiwakilishwa kwa msimbo:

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

**Kuelewa muundo wa mzunguko wa mchezo:**
- **Hufuta** turubai lote ili kuondoa fremu iliyotangulia
- **Hujaza** mandharinyuma kwa rangi moja
- **Huchora** vitu vyote vya mchezo katika nafasi zao za sasa
- **Hurudia** mchakato huu kila milisekunde 200 ili kuunda uhuishaji laini
- **Hudhibiti** kiwango cha fremu kwa kudhibiti muda wa vipindi

## Kuendelea na Mchezo wa Angani

Sasa tutaongeza mwendo kwenye mandhari tulivu uliyounda katika somo lililopita. Tutaibadilisha kutoka picha ya skrini kuwa tukio shirikishi. Tutapitia hatua hizi moja baada ya nyingine ili kuhakikisha kila sehemu inajengwa juu ya iliyotangulia.

Chukua msimbo tulipoishia katika somo lililopita (au anza na msimbo ulio kwenye [folda ya Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) ikiwa unahitaji kuanza upya).

**Hivi ndivyo tutakavyounda leo:**
- **Vidhibiti vya mhusika mkuu**: Vitufe vya mishale vitaendesha chombo chako cha angani kuzunguka skrini
- **Mwendo wa adui**: Meli hizo za wageni zitaanza kusonga mbele

Tuanze kutekeleza vipengele hivi.

## Hatua zinazopendekezwa

Tafuta faili ulizotengenezewa katika `your-work` folda ndogo. Inapaswa kuwa na yafuatayo:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

Unaanza mradi wako ndani ya `your-work` folda kwa kuandika:

```bash
cd your-work
npm start
```

**Amri hii hufanya nini:**
- **Huelekea** kwenye saraka ya mradi wako
- **Huwasha** seva ya HTTP kwenye anwani `http://localhost:5000`
- **Hutoa** faili za mchezo wako ili uweze kuzijaribu kwenye kivinjari

Hayo yatawasha seva ya HTTP kwenye anwani `http://localhost:5000`. Fungua kivinjari na uweke anwani hiyo; kwa sasa inapaswa kuonyesha mhusika mkuu na maadui wote, lakini bado hakuna kinachosogea!

### Ongeza msimbo

1. **Ongeza vitu maalum** kwa ajili ya `hero`, `enemy` na `game object`. Vinapaswa kuwa na sifa za `x` na `y` . Pitia tena [utangulizi wa urithi na utunzi](../1-introduction/README.md) ikiwa unahitaji kukumbushwa.

   *DOKEZO* `game object` unapaswa kuwa ule wenye `x` na `y` pamoja na uwezo wa kujichora kwenye turubai.

   > **Kidokezo**: Anza kwa kuongeza `GameObject` darasa jipya lenye kijenzi kilichoainishwa kama ilivyo hapa chini, kisha lichore kwenye turubai:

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

    **Kuelewa darasa hili la msingi:**
    - **Hufafanua** sifa za kawaida zinazoshirikiwa na vitu vyote vya mchezo (nafasi, ukubwa, picha)
    - **Hujumuisha** bendera ya `dead` kufuatilia ikiwa kitu kinapaswa kuondolewa
    - **Hutoa** mbinu ya `draw()` kuchora kitu kwenye turubai
    - **Huweka** thamani chaguomsingi za sifa zote ambazo madarasa ya watoto yanaweza kubatilisha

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

    Sasa, panua `GameObject` hili ili kuunda `Hero` na `Enemy`:
    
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

    **Dhana kuu katika madarasa haya:**
    - **Hurithi** kutoka kwa `GameObject` kwa kutumia neno muhimu `extends` la
    - **Huita** kijenzi cha darasa kuu kwa kutumia `super(x, y)`
    - **Huweka** vipimo na sifa maalum kwa kila aina ya kitu
    - **Hutekeleza** mwendo wa kiotomatiki kwa maadui kwa kutumia `setInterval()`

2. **Ongeza vishughulikiaji vya matukio ya vitufe** ili kushughulikia uelekezaji kwa vitufe (sogeza mhusika mkuu juu/chini kushoto/kulia)

   *KUMBUKA* ni mfumo wa Cartesian, kona ya juu kushoto ni `0,0`. Pia kumbuka kuongeza msimbo wa kusimamisha *tabia chaguomsingi*

   > **Kidokezo**: Unda kitendakazi chako cha `onKeyDown` na ukihusishe na dirisha:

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
    
   **Kishughulikiaji hiki cha tukio hufanya nini:**
   - **Husikiliza** matukio ya keydown kwenye dirisha lote
   - **Hurekodi** msimbo wa kitufe ili kukusaidia kutatua hitilafu na kubaini vitufe vinavyobonyezwa
   - **Huzuia** tabia chaguomsingi ya kivinjari kwa vitufe vya mishale na spacebar
   - **Hurusu** vitufe vingine kufanya kazi kama kawaida
   
   Angalia konsoli ya kivinjari chako sasa, na ufuatilie mibofyo ya vitufe inayorekodiwa. 

3. **Tekeleza** muundo wa [Uchapishaji na Usajili](../README.md), hii itafanya msimbo wako uwe safi unapofuata sehemu zilizosalia.

   Muundo wa Uchapishaji na Usajili husaidia kupanga msimbo wako kwa kutenganisha ugunduzi wa matukio na ushughulikiaji wa matukio. Hii hufanya msimbo wako uwe wa moduli zaidi na rahisi kudumisha.

   Ili kukamilisha sehemu hii ya mwisho, unaweza:

   1. **Ongeza kisikilizaji cha tukio** kwenye dirisha:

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

   **Mfumo huu wa matukio hufanya nini:**
   - **Hutambua** ingizo la kibodi na kulibadilisha kuwa matukio maalum ya mchezo
   - **Hutenganisha** ugunduzi wa ingizo na mantiki ya mchezo
   - **Hufanya** iwe rahisi kubadilisha vidhibiti baadaye bila kuathiri msimbo wa mchezo
   - **Hurusu** mifumo mingi kuitikia ingizo hilohilo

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

   2. **Unda darasa la EventEmitter** ili kuchapisha na kujisajili kwa ujumbe:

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

   3. **Ongeza viingilio** na usanidi EventEmitter:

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

   **Kuelewa usanidi:**
   - **Hufafanua** konstanti za ujumbe ili kuepuka makosa ya tahajia na kurahisisha urekebishaji wa msimbo
   - **Hutangaza** vigeu vya picha, muktadha wa canvas na hali ya mchezo
   - **Huunda** kipeleka matukio cha kimataifa kwa mfumo wa pub/sub
   - **Huanzisha** mkusanyiko wa kuhifadhi vitu vyote vya mchezo

   4. **Anzisha mchezo**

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

4. **Sanidi kitanzi cha mchezo**

   Rekebisha upya `window.onload` chaguo za kukokotoa ili kuanzisha mchezo na kusanidi kitanzi cha mchezo chenye muda unaofaa kati ya marudio. Pia utaongeza boriti ya leza:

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

   **Kuelewa usanidi wa mchezo:**
   - **Husubiri** ukurasa upakie kikamilifu kabla ya kuanza
   - **Hupata** kipengele cha canvas na muktadha wake wa uchoraji wa 2D
   - **Hupakia** rasilimali zote za picha bila kusubiri, kwa kutumia `await`
   - **Huanzisha** kitanzi cha mchezo kikiendelea kwa vipindi vya milisekunde 100 (Fremu 10 kwa sekunde)
   - **Hufuta** na kuchora upya skrini nzima katika kila fremu

5. **Ongeza msimbo** wa kusogeza maadui baada ya muda fulani

    Rekebisha upya `createEnemies()` chaguo la kukokotoa ili kuunda maadui na kuwaongeza kwenye darasa jipya la gameObjects:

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

    **Kazi ya kuunda maadui:**
    - **Hukokotoa** nafasi za kuweka maadui katikati ya skrini
    - **Huunda** gridi ya maadui kwa kutumia vitanzi vilivyopachikwa
    - **Hukabidhi** picha ya adui kwa kila kitu cha adui
    - **Huongeza** kila adui kwenye mkusanyiko wa kimataifa wa vitu vya mchezo
    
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

    **Kazi ya kuunda shujaa:**
    - **Huweka** shujaa katikati ya sehemu ya chini ya skrini
    - **Hukabidhi** picha ya shujaa kwa kitu cha shujaa
    - **Huongeza** shujaa kwenye mkusanyiko wa vitu vya mchezo ili achorwe

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **Kuelewa chaguo la kukokotoa la kuchora:**
    - **Hupitia** vitu vyote vya mchezo vilivyo kwenye mkusanyiko
    - **Huita** mbinu ya `draw()` kila kitu
    - **Hupitisha** muktadha wa canvas ili vitu viweze kujichora vyenyewe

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

## Changamoto ya Wakala wa GitHub Copilot 🚀

Hii hapa changamoto itakayoboresha mwonekano wa mchezo wako: kuongeza mipaka na vidhibiti laini. Kwa sasa, shujaa wako anaweza kuruka nje ya skrini, na mwendo wake unaweza kuonekana wa kusitasita.

**Dhamira yako:** Fanya chombo chako cha angani kihisi kuwa halisi zaidi kwa kuweka mipaka ya skrini na mwendo laini. Hii inafanana na jinsi mifumo ya udhibiti wa safari za NASA inavyozuia vyombo vya angani kuvuka vigezo salama vya uendeshaji.

**Haya ndiyo utakayojenga:** Unda mfumo unaoweka chombo cha angani cha shujaa wako ndani ya skrini, na ufanye vidhibiti vihisi kuwa laini. Wachezaji wanaposhikilia kitufe cha mshale, chombo kinapaswa kuteleza mfululizo badala ya kusogea kwa hatua tofauti. Fikiria kuongeza mwitikio wa kuona chombo kinapofika kwenye mipaka ya skrini—labda athari hafifu inayoonyesha ukingo wa eneo la kuchezea.

Pata maelezo zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Mpangilio wa msimbo huwa muhimu zaidi kadiri miradi inavyokua. Huenda umegundua kuwa faili lako limejaa chaguo za kukokotoa, vigeu na madarasa vilivyochanganywa pamoja. Hii inanikumbusha jinsi wahandisi waliopanga msimbo wa misheni ya Apollo walivyolazimika kuunda mifumo iliyo wazi na rahisi kudumisha, ambayo timu nyingi zingeweza kuifanyia kazi kwa wakati mmoja.

**Dhamira yako:**
Fikiri kama mbunifu wa programu. Ungepangaje msimbo wako ili baada ya miezi sita, (wewe au mwenzako wa timu) muweze kuelewa kinachoendelea? Hata kama kwa sasa kila kitu kitabaki kwenye faili moja, unaweza kupanga mambo vizuri zaidi:

- **Kuweka pamoja chaguo za kukokotoa zinazohusiana** pamoja na vichwa vya maelezo vilivyo wazi
- **Kutenganisha majukumu** — weka mantiki ya mchezo tofauti na uchoroaji
- **Kutumia majina thabiti** kwa vigeu na chaguo za kukokotoa
- **Kuunda moduli** au nafasi za majina ili kupanga vipengele tofauti vya mchezo wako
- **Kuongeza nyaraka** zinazoeleza madhumuni ya kila sehemu kuu

**Maswali ya kutafakari:**
- Ni sehemu zipi za msimbo wako ambazo ni vigumu zaidi kuelewa unaporudi kuziangalia?
- Unawezaje kupanga msimbo wako ili iwe rahisi kwa mtu mwingine kuchangia?
- Nini kingetokea kama ungetaka kuongeza vipengele vipya kama nyongeza za nguvu au aina tofauti za maadui?

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/34)

## Marudio na Kujisomea

Tumekuwa tukijenga kila kitu kuanzia mwanzo, jambo ambalo ni zuri sana kwa ajili ya kujifunza, lakini hii hapa siri ndogo—kuna mifumo mizuri sana ya JavaScript inayoweza kukufanyia kazi nyingi ngumu. Ukishajiamini kuhusu misingi tuliyojifunza, inafaa [kuchunguza mifumo iliyopo](https://github.com/collections/javascript-game-engines).

Fikiria mifumo kama kuwa na kisanduku cha zana kilichojaa vizuri badala ya kutengeneza kila zana kwa mkono. Inaweza kutatua changamoto nyingi za upangaji wa msimbo tulizozungumzia, na pia kutoa vipengele ambavyo vingekuchukua wiki kadhaa kuvijenga mwenyewe.

**Mambo yanayofaa kuchunguza:**
- Jinsi injini za michezo zinavyopanga msimbo—utastaajabishwa na mifumo bunifu wanayotumia
- Mbinu za kuboresha utendaji ili michezo ya canvas iendeshe kwa ulaini mkubwa  
- Vipengele vya kisasa vya JavaScript vinavyoweza kufanya msimbo wako uwe safi na rahisi kudumisha
- Njia tofauti za kusimamia vitu vya mchezo na uhusiano wake

## 🎯 Ratiba Yako ya Umahiri wa Uhuishaji wa Mchezo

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

### 🛠️ Muhtasari wa Zana Zako za Uendelezaji wa Mchezo

Baada ya kukamilisha somo hili, sasa umebobea katika:
- **Kanuni za Uhuishaji**: Mwendo unaotegemea fremu na mabadiliko laini
- **Upangaji Programu Unaoendeshwa na Matukio**: Udhibiti wa ingizo la kibodi kwa usimamizi sahihi wa matukio
- **Muundo Unaolenga Vitu**: Madaraja ya urithi na violesura vya polimofiki
- **Miundo ya Mawasiliano**: Usanifu wa pub/sub kwa msimbo unaodumishika
- **Usanifu wa Kitanzi cha Mchezo**: Mizunguko ya masasisho na uchoroaji ya wakati halisi
- **Mifumo ya Ingizo**: Ulinganishaji wa vidhibiti vya mtumiaji pamoja na kuzuia tabia chaguomsingi
- **Usimamizi wa Rasilimali**: Upakiaji wa sprite na mbinu bora za uchoroaji

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua dashibodi ya kivinjari na ujaribu `addEventListener('keydown', console.log)` ili kuona matukio ya kibodi
- [ ] Unda kipengele rahisi cha div na ukisogeze kwa kutumia vitufe vya mishale
- [ ] Jaribu kutumia `setInterval` ili kuunda mwendo endelevu
- [ ] Jaribu kuzuia tabia chaguomsingi kwa kutumia `event.preventDefault()`

### 🎯 **Unachoweza Kufanikisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe upangaji programu unaoendeshwa na matukio
- [ ] Jenga chombo cha angani cha shujaa kinachosogea kwa vidhibiti kamili vya kibodi
- [ ] Tekeleza mifumo laini ya mwendo wa maadui
- [ ] Ongeza mipaka ili kuzuia vitu vya mchezo kutoka nje ya skrini
- [ ] Unda utambuzi wa msingi wa migongano kati ya vitu vya mchezo

### 📅 **Safari Yako ya Wiki Moja ya Uhuishaji**
- [ ] Kamilisha mchezo mzima wa anga za juu wenye mwendo na mwingiliano ulioboreshwa
- [ ] Ongeza mifumo ya hali ya juu ya mwendo kama mikunjo, kuongeza kasi na fizikia
- [ ] Tekeleza mabadiliko laini na chaguo za kukokotoa za easing
- [ ] Unda athari za chembe na mifumo ya mwitikio wa kuona
- [ ] Boresha utendaji wa mchezo ili uchezaji uwe laini kwa 60fps
- [ ] Ongeza vidhibiti vya mguso vya simu na muundo unaojibadilisha

### 🌟 **Uendelezaji Shirikishi wa Mwezi Mzima**
- [ ] Jenga programu shirikishi changamano zenye mifumo ya hali ya juu ya uhuishaji
- [ ] Jifunze maktaba za uhuishaji kama GSAP au unda injini yako ya uhuishaji
- [ ] Changia katika miradi huria ya uendelezaji wa michezo na uhuishaji
- [ ] Bobea katika uboreshaji wa utendaji kwa programu zinazotumia sana michoro
- [ ] Unda maudhui ya kielimu kuhusu uendelezaji wa michezo na uhuishaji
- [ ] Jenga jalada la kazi linaloonyesha ujuzi wa hali ya juu wa upangaji programu shirikishi

**Matumizi Katika Ulimwengu Halisi**: Ujuzi wako wa uhuishaji wa michezo unatumika moja kwa moja katika:
- **Programu Shirikishi za Wavuti**: Dashibodi zinazobadilika na violesura vya wakati halisi
- **Uwasilishaji wa Data kwa Michoro**: Chati zilizohuishwa na michoro shirikishi
- **Programu za Kielimu**: Mielekeo shirikishi na zana za kujifunzia
- **Uendelezaji wa Programu za Simu**: Michezo inayotumia mguso na ushughulikiaji wa ishara
- **Programu za Kompyuta**: Programu za Electron zenye uhuishaji laini
- **Uhuishaji wa Wavuti**: Maktaba za uhuishaji za CSS na JavaScript

**Ujuzi wa Kitaalamu Uliopata**: Sasa unaweza:
- **Kubuni** mifumo inayoendeshwa na matukio inayoweza kupanuka kadiri ugumu unavyoongezeka
- **Tekeleza** uhuishaji laini kwa kutumia kanuni za hisabati
- **Tatua hitilafu za** mifumo changamano ya mwingiliano kwa kutumia zana za wasanidi wa kivinjari
- **Boresha** utendaji wa mchezo kwa vifaa na vivinjari tofauti
- **Buni** miundo ya msimbo inayodumishika kwa kutumia mifumo iliyothibitishwa

**Dhana za Uendelezaji wa Mchezo Ulizobobea**:
- **Usimamizi wa Kiwango cha Fremu**: Kuelewa FPS na vidhibiti vya muda
- **Ushughulikiaji wa Ingizo**: Mifumo ya kibodi na matukio inayofanya kazi katika majukwaa mbalimbali
- **Mzunguko wa Maisha wa Kitu**: Miundo ya uundaji, usasishaji na uharibifu
- **Usawazishaji wa Hali**: Kudumisha hali thabiti ya mchezo katika fremu zote
- **Usanifu wa Matukio**: Mawasiliano yasiyounganisha mifumo ya mchezo kwa karibu

**Hatua Inayofuata**: Uko tayari kuongeza utambuzi wa migongano, mifumo ya alama, athari za sauti, au kuchunguza mifumo ya kisasa ya michezo kama Phaser au Three.js!

🌟 **Mafanikio Yamefunguliwa**: Umejenga mfumo kamili wa mchezo shirikishi kwa kutumia mifumo ya kitaalamu ya usanifu!

## Kazi ya Nyumbani

[Toa maoni kwenye msimbo wako](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->