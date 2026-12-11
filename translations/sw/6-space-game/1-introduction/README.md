# Jenga Mchezo wa Angani Sehemu ya 1: Utangulizi

```mermaid
journey
    title Your Game Development Journey
    section Foundation
      Learn game architecture: 3: Student
      Understand inheritance: 4: Student
      Explore composition: 4: Student
    section Communication
      Build pub/sub system: 4: Student
      Design event flow: 5: Student
      Connect components: 5: Student
    section Application
      Create game objects: 5: Student
      Implement patterns: 5: Student
      Plan game structure: 5: Student
```

![Uhuishaji wa mchezo wa angani unaoonyesha uchezaji](../../../../6-space-game/images/pewpew.gif)

Kama vile udhibiti wa misheni wa NASA unavyoratibu mifumo mingi wakati wa kurusha chombo angani, tutajenga mchezo wa angani unaoonyesha jinsi sehemu mbalimbali za programu zinavyoweza kufanya kazi pamoja bila usumbufu. Unapounda kitu unachoweza kucheza, utajifunza dhana muhimu za upangaji programu zinazotumika katika mradi wowote wa programu.

Tutachunguza mbinu mbili za msingi za kupanga msimbo: urithi na utungaji. Hizi si dhana za kitaaluma tu – ni mifumo ileile inayowezesha kila kitu kuanzia michezo ya video hadi mifumo ya benki. Pia tutatekeleza mfumo wa mawasiliano unaoitwa pub/sub unaofanya kazi kama mitandao ya mawasiliano inayotumika kwenye vyombo vya angani, ukiruhusu vipengele mbalimbali kushiriki taarifa bila kuunda vitegemezi.

Kufikia mwisho wa mfululizo huu, utaelewa jinsi ya kujenga programu zinazoweza kupanuka na kubadilika – iwe unatengeneza michezo, programu za wavuti, au mfumo mwingine wowote wa programu.

```mermaid
mindmap
  root((Game Architecture))
    Object Organization
      Inheritance
      Composition
      Class Hierarchies
      Behavior Mixing
    Communication Patterns
      Pub/Sub System
      Event Emitters
      Message Passing
      Loose Coupling
    Game Objects
      Properties (x, y)
      Behaviors (move, collide)
      Lifecycle Management
      State Management
    Design Patterns
      Factory Functions
      Observer Pattern
      Component System
      Event-Driven Architecture
    Scalability
      Modular Design
      Maintainable Code
      Testing Strategies
      Performance Optimization
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/29)

## Urithi na Utungaji katika Uendelezaji wa Michezo

Miradi inavyozidi kuwa changamano, upangaji wa msimbo huwa muhimu sana. Kinachoanza kama hati rahisi kinaweza kuwa vigumu kudumisha bila muundo unaofaa – sawa na jinsi misheni za Apollo zilivyohitaji uratibu makini kati ya maelfu ya vipengele.

Tutachunguza mbinu mbili za msingi za kupanga msimbo: urithi na utungaji. Kila moja ina faida zake mahususi, na kuzielewa zote mbili hukusaidia kuchagua mbinu inayofaa kwa hali tofauti. Tutaonyesha dhana hizi kupitia mchezo wetu wa angani, ambamo mashujaa, maadui, nyongeza za nguvu na vitu vingine lazima viingiliane kwa ufanisi.

✅ Mojawapo ya vitabu maarufu zaidi vya upangaji programu kuwahi kuandikwa kinahusu [miundo ya usanifu](https://en.wikipedia.org/wiki/Design_Patterns).

Katika mchezo wowote, una `game objects` – vipengele shirikishi vinavyojaza ulimwengu wa mchezo wako. Mashujaa, maadui, nyongeza za nguvu na madoido ya kuona vyote ni vitu vya mchezo. Kila kimoja kipo kwenye viwianishi maalum vya skrini kwa kutumia thamani za `x` na `y`, sawa na kuchora nukta kwenye bapa la viwianishi.

Licha ya tofauti zao za mwonekano, vitu hivi mara nyingi hushiriki tabia za msingi:

- **Vipo mahali fulani** – Kila kitu kina viwianishi vya x na y ili mchezo ujue mahali pa kukichora
- **Vingi vinaweza kutembea** – Mashujaa hukimbia, maadui hufuatilia, risasi huruka kwenye skrini
- **Vina muda wa kuwepo** – Baadhi hubaki milele, vingine (kama milipuko) huonekana kwa muda mfupi na kutoweka
- **Huitikia mambo** – Vitu vinapogongana, nyongeza za nguvu hukusanywa, vipimo vya afya husasishwa

✅ Fikiria mchezo kama Pac-Man. Je, unaweza kutambua aina nne za vitu zilizoorodheshwa hapo juu katika mchezo huu?

```mermaid
classDiagram
    class GameObject {
        +x: number
        +y: number
        +type: string
        +exists_somewhere()
    }
    
    class MovableObject {
        +moveTo(x, y)
        +can_move_around()
    }
    
    class TemporaryObject {
        +lifespan: number
        +has_lifespan()
    }
    
    class InteractiveObject {
        +onCollision()
        +reacts_to_stuff()
    }
    
    GameObject <|-- MovableObject
    GameObject <|-- TemporaryObject
    GameObject <|-- InteractiveObject
    
    MovableObject <|-- Hero
    MovableObject <|-- Enemy
    MovableObject <|-- Bullet
    
    TemporaryObject <|-- PowerUp
    TemporaryObject <|-- Explosion
    
    InteractiveObject <|-- Collectible
    InteractiveObject <|-- Obstacle
```

### Kueleza Tabia Kupitia Msimbo

Sasa kwa kuwa unaelewa tabia zinazofanana kati ya vitu vya mchezo, tuchunguze jinsi ya kutekeleza tabia hizi katika JavaScript. Unaweza kueleza tabia ya kitu kupitia mbinu zilizounganishwa na madarasa au vitu mahususi, na kuna mbinu kadhaa unazoweza kuchagua.

**Mbinu ya Kutumia Madarasa**

Madarasa na urithi hutoa mbinu yenye muundo wa kupanga vitu vya mchezo. Kama mfumo wa uainishaji wa kitaksonomia uliobuniwa na Carl Linnaeus, unaanza na darasa la msingi lililo na sifa za pamoja, kisha unaunda madarasa maalum yanayorithi misingi hii huku yakiongeza uwezo mahususi.

✅ Urithi ni dhana muhimu kuelewa. Pata maelezo zaidi katika [makala ya MDN kuhusu urithi](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain).

Hivi ndivyo unavyoweza kutekeleza vitu vya mchezo kwa kutumia madarasa na urithi:

```javascript
// Step 1: Create the base GameObject class
class GameObject {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
  }
}
```

**Hebu tuchambue hili hatua kwa hatua:**
- Tunaunda kiolezo cha msingi ambacho kila kitu cha mchezo kinaweza kutumia
- Kijenzi huhifadhi mahali kitu kilipo (`x`, `y`) na aina ya kitu kilivyo
- Huu unakuwa msingi ambao vitu vyako vyote vya mchezo vitajengwa juu yake

```javascript
// Step 2: Add movement capability through inheritance
class Movable extends GameObject {
  constructor(x, y, type) {
    super(x, y, type); // Call parent constructor
  }

  // Add the ability to move to a new position
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
}
```

**Katika yaliyo hapo juu, tumefanya yafuatayo:**
- **Tumepanua** darasa la GameObject ili kuongeza utendaji wa mwendo
- **Tumeita** kijenzi cha darasa kuu kwa kutumia `super()` ili kuanzisha sifa zilizorithiwa
- **Tumeongeza** mbinu ya `moveTo()` inayosasisha nafasi ya kitu

```javascript
// Step 3: Create specific game object types
class Hero extends Movable {
  constructor(x, y) {
    super(x, y, 'Hero'); // Set type automatically
  }
}

class Tree extends GameObject {
  constructor(x, y) {
    super(x, y, 'Tree'); // Trees don't need movement
  }
}

// Step 4: Use your game objects
const hero = new Hero(0, 0);
hero.moveTo(5, 5); // Hero can move!

const tree = new Tree(10, 15);
// tree.moveTo() would cause an error - trees can't move
```

**Kuelewa dhana hizi:**
- **Huunda** aina maalum za vitu zinazorithi tabia zinazofaa
- **Huonyesha** jinsi urithi unavyoruhusu kujumuisha vipengele maalum tu
- **Huonyesha** kwamba mashujaa wanaweza kusonga huku miti ikibaki imetulia
- **Hufafanua** jinsi daraja la madarasa linavyozuia vitendo visivyofaa

✅ Tumia dakika chache kuwazia upya shujaa wa Pac-Man (kwa mfano, Inky, Pinky au Blinky) na jinsi angeandikwa katika JavaScript. 

**Mbinu ya Utungaji**

Utungaji hufuata falsafa ya usanifu wa moduli, sawa na jinsi wahandisi wanavyosanifu vyombo vya angani vyenye vipengele vinavyoweza kubadilishana. Badala ya kurithi kutoka kwa darasa kuu, unachanganya tabia mahususi ili kuunda vitu vyenye utendaji halisi vinavyohitaji. Mbinu hii hutoa unyumbufu bila vikwazo vya madaraja yasiyobadilika.

```javascript
// Step 1: Create base behavior objects
const gameObject = {
  x: 0,
  y: 0,
  type: ''
};

const movable = {
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
};
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Hufafanua** `gameObject` ya msingi yenye sifa za nafasi na aina
- **Huunda** kitu tofauti cha tabia ya `movable` chenye utendaji wa mwendo
- **Hutenganisha** majukumu kwa kuweka data ya nafasi na mantiki ya mwendo bila kutegemeana

```javascript
// Step 2: Compose objects by combining behaviors
const movableObject = { ...gameObject, ...movable };

// Step 3: Create factory functions for different object types
function createHero(x, y) {
  return {
    ...movableObject,
    x,
    y,
    type: 'Hero'
  };
}

function createStatic(x, y, type) {
  return {
    ...gameObject,
    x,
    y,
    type
  };
}
```

**Katika yaliyo hapo juu, tumefanya yafuatayo:**
- **Tumeunganisha** sifa za kitu cha msingi na tabia ya mwendo kwa kutumia sintaksia ya spread
- **Tumeunda** vitendaji vya kiwanda vinavyorejesha vitu vilivyobinafsishwa
- **Tumewezesha** uundaji wa vitu unaonyumbulika bila madaraja yasiyobadilika
- **Tumeruhusu** vitu kuwa na tabia hasa wanazohitaji

```javascript
// Step 4: Create and use your composed objects
const hero = createHero(10, 10);
hero.moveTo(5, 5); // Works perfectly!

const tree = createStatic(0, 0, 'Tree');
// tree.moveTo() is undefined - no movement behavior was composed
```

**Mambo muhimu ya kukumbuka:**
- **Hutunga** vitu kwa kuchanganya tabia badala ya kuzirithi
- **Hutoa** unyumbufu zaidi kuliko madaraja yasiyobadilika ya urithi
- **Hurusu** vitu kuwa na vipengele hasa vinavyohitaji
- **Hutumia** sintaksia ya kisasa ya JavaScript ya spread kwa mchanganyiko safi wa vitu

**Unapaswa Kuchagua Muundo Gani?**

```mermaid
quadrantChart
    title Code Organization Patterns
    x-axis Simple --> Complex
    y-axis Rigid --> Flexible
    quadrant-1 Advanced Composition
    quadrant-2 Hybrid Approaches
    quadrant-3 Basic Inheritance
    quadrant-4 Modern Composition
    
    Class Inheritance: [0.3, 0.2]
    Interface Implementation: [0.6, 0.4]
    Mixin Patterns: [0.7, 0.7]
    Pure Composition: [0.8, 0.9]
    Factory Functions: [0.5, 0.8]
    Prototype Chain: [0.4, 0.3]
```

> 💡 **Dokezo la Kitaalamu**: Miundo yote miwili ina nafasi yake katika uendelezaji wa kisasa wa JavaScript. Madarasa hufanya kazi vizuri kwa madaraja yaliyofafanuliwa wazi, huku utungaji ukifaa zaidi unapohitaji unyumbufu wa hali ya juu.
> 
**Hivi ndivyo unavyoweza kutumia kila mbinu:**
- **Chagua** urithi unapokuwa na mahusiano yaliyo wazi ya "ni-a" (Hero *ni* kitu cha Movable)
- **Chagua** utungaji unapohitaji mahusiano ya "ina-a" (Hero *ina* uwezo wa kusonga)
- **Zingatia** mapendeleo ya timu yako na mahitaji ya mradi
- **Kumbuka** kwamba unaweza kuchanganya mbinu zote mbili katika programu moja

### 🔄 **Ukaguzi wa Uelewa**
**Uelewa wa Upangaji wa Vitu**: Kabla ya kuendelea na miundo ya mawasiliano, hakikisha unaweza:
- ✅ Kueleza tofauti kati ya urithi na utungaji
- ✅ Kutambua wakati wa kutumia madarasa dhidi ya vitendaji vya kiwanda
- ✅ Kuelewa jinsi neno kuu la `super()` linavyofanya kazi katika urithi
- ✅ Kutambua faida za kila mbinu katika uendelezaji wa michezo

**Jaribio la Haraka la Kujipima**: Ungeundaje Adui Anayeruka ambaye anaweza kusonga na kuruka?
- **Mbinu ya urithi**: `class FlyingEnemy extends Movable`
- **Mbinu ya utungaji**: `{ ...movable, ...flyable, ...gameObject }`

**Uhusiano na Maisha Halisi**: Miundo hii hupatikana kila mahali:
- **Vipengele vya React**: Props (utungaji) dhidi ya urithi wa madarasa
- **Injini za Michezo**: Mifumo ya entity-component hutumia utungaji
- **Programu za Simu**: Miundo ya UI mara nyingi hutumia madaraja ya urithi

## Miundo ya Mawasiliano: Mfumo wa Pub/Sub

Programu zinapozidi kuwa changamano, kusimamia mawasiliano kati ya vipengele huwa changamoto. Muundo wa uchapishaji-usajili (pub/sub) hutatua tatizo hili kwa kutumia kanuni zinazofanana na utangazaji wa redio – kisambaza-sauti kimoja kinaweza kufikia vipokezi vingi bila kujua anayesikiliza.

Fikiria kinachotokea shujaa anapopata madhara: kipimo cha afya husasishwa, madoido ya sauti husikika, na mrejesho wa kuona huonekana. Badala ya kuunganisha kitu cha shujaa moja kwa moja na mifumo hii, pub/sub humruhusu shujaa kutangaza ujumbe wa "amepata madhara". Mfumo wowote unaohitaji kuitikia unaweza kujisajili kupokea aina hii ya ujumbe na kuitikia ipasavyo.

✅ **Pub/Sub** ni kifupi cha 'uchapishaji-usajili'

```mermaid
flowchart TD
    A[Hero Takes Damage] --> B[Publish: HERO_DAMAGED]
    B --> C[Event System]
    
    C --> D[Health Bar Subscriber]
    C --> E[Sound System Subscriber]
    C --> F[Visual Effects Subscriber]
    C --> G[Achievement System Subscriber]
    
    D --> H[Update Health Display]
    E --> I[Play Damage Sound]
    F --> J[Show Red Flash]
    G --> K[Check Survival Achievements]
    
    style A fill:#ffebee
    style B fill:#e1f5fe
    style C fill:#e8f5e8
    style H fill:#fff3e0
    style I fill:#fff3e0
    style J fill:#fff3e0
    style K fill:#fff3e0
```

### Kuelewa Muundo wa Pub/Sub

Muundo wa pub/sub huweka sehemu mbalimbali za programu yako zikiwa zimeunganishwa kwa ulegevu, yaani zinaweza kufanya kazi pamoja bila kutegemeana moja kwa moja. Utengano huu hurahisisha kudumisha na kupima msimbo wako, na kuufanya uwe rahisi kubadilika.

**Wahusika wakuu katika pub/sub:**
- **Ujumbe** – Lebo fupi za maandishi kama `'PLAYER_SCORED'` zinazoeleza kilichotokea (pamoja na taarifa zozote za ziada)
- **Wachapishaji** – Vitu vinavyotangaza "Kuna jambo limetokea!" kwa yeyote anayesikiliza
- **Wasajili** – Vitu vinavyosema "Ninajali tukio hilo" na kuitikia linapotokea
- **Mfumo wa Matukio** – Mpatanishi anayehakikisha ujumbe unawafikia wasikilizaji wanaofaa

### Kujenga Mfumo wa Matukio

Hebu tuunde mfumo rahisi lakini wenye nguvu wa matukio unaoonyesha dhana hizi:

```javascript
// Step 1: Create the EventEmitter class
class EventEmitter {
  constructor() {
    this.listeners = {}; // Store all event listeners
  }
  
  // Register a listener for a specific message type
  on(message, listener) {
    if (!this.listeners[message]) {
      this.listeners[message] = [];
    }
    this.listeners[message].push(listener);
  }
  
  // Send a message to all registered listeners
  emit(message, payload = null) {
    if (this.listeners[message]) {
      this.listeners[message].forEach(listener => {
        listener(message, payload);
      });
    }
  }
}
```

**Kufafanua kinachotokea hapa:**
- **Huunda** mfumo mkuu wa usimamizi wa matukio kwa kutumia darasa rahisi
- **Huhifadhi** wasikilizaji katika kitu kilichopangwa kulingana na aina ya ujumbe
- **Husajili** wasikilizaji wapya kwa kutumia mbinu ya `on()`
- **Hutangaza** ujumbe kwa wasikilizaji wote wanaoujali kwa kutumia `emit()`
- **Huruhusu** data ya hiari kutumwa ili kupitisha taarifa husika

### Kuviunganisha Vyote: Mfano wa Vitendo

Sawa, hebu tuone hili likifanya kazi! Tutaunda mfumo rahisi wa mwendo unaoonyesha jinsi pub/sub inavyoweza kuwa safi na nyumbufu:

```javascript
// Step 1: Define your message types
const Messages = {
  HERO_MOVE_LEFT: 'HERO_MOVE_LEFT',
  HERO_MOVE_RIGHT: 'HERO_MOVE_RIGHT',
  ENEMY_SPOTTED: 'ENEMY_SPOTTED'
};

// Step 2: Create your event system and game objects
const eventEmitter = new EventEmitter();
const hero = createHero(0, 0);
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Hufafanua** kitu cha thamani zisizobadilika ili kuzuia makosa ya tahajia katika majina ya ujumbe
- **Huunda** mfano wa event emitter ili kushughulikia mawasiliano yote
- **Huanzisha** kitu cha shujaa katika nafasi ya kuanzia

```javascript
// Step 3: Set up event listeners (subscribers)
eventEmitter.on(Messages.HERO_MOVE_LEFT, () => {
  hero.moveTo(hero.x - 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});

eventEmitter.on(Messages.HERO_MOVE_RIGHT, () => {
  hero.moveTo(hero.x + 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});
```

**Katika yaliyo hapo juu, tumefanya yafuatayo:**
- **Tumesajili** visikilizaji vya matukio vinavyoitikia ujumbe wa mwendo
- **Tumesasisha** nafasi ya shujaa kulingana na mwelekeo wa mwendo
- **Tumeongeza** uwekaji wa kumbukumbu kwenye dashibodi ili kufuatilia mabadiliko ya nafasi ya shujaa
- **Tumetenganisha** mantiki ya mwendo na ushughulikiaji wa ingizo

```javascript
// Step 4: Connect keyboard input to events (publishers)
window.addEventListener('keydown', (event) => {
  switch(event.key) {
    case 'ArrowLeft':
      eventEmitter.emit(Messages.HERO_MOVE_LEFT);
      break;
    case 'ArrowRight':
      eventEmitter.emit(Messages.HERO_MOVE_RIGHT);
      break;
  }
});
```

**Kuelewa dhana hizi:**
- **Huunganisha** ingizo la kibodi na matukio ya mchezo bila kuviunganisha kwa karibu
- **Huwezesha** mfumo wa ingizo kuwasiliana na vitu vya mchezo kwa njia isiyo ya moja kwa moja
- **Huruhusu** mifumo mingi kuitikia matukio yale yale ya kibodi
- **Hurahisisha** kubadilisha vitufe vilivyowekwa au kuongeza mbinu mpya za ingizo

```mermaid
sequenceDiagram
    participant User
    participant Keyboard
    participant EventEmitter
    participant Hero
    participant SoundSystem
    participant Camera
    
    User->>Keyboard: Presses ArrowLeft
    Keyboard->>EventEmitter: emit('HERO_MOVE_LEFT')
    EventEmitter->>Hero: Move left 5 pixels
    EventEmitter->>SoundSystem: Play footstep sound
    EventEmitter->>Camera: Follow hero
    
    Hero->>Hero: Update position
    SoundSystem->>SoundSystem: Play audio
    Camera->>Camera: Adjust viewport
```

> 💡 **Dokezo la Kitaalamu**: Uzuri wa muundo huu ni unyumbufu wake! Unaweza kuongeza kwa urahisi madoido ya sauti, mtikisiko wa skrini au madoido ya chembechembe kwa kuongeza tu visikilizaji zaidi vya matukio – hakuna haja ya kurekebisha msimbo uliopo wa kibodi au mwendo.
> 
**Hizi ndizo sababu utakazopenda mbinu hii:**
- Kuongeza vipengele vipya kunakuwa rahisi sana – sikiliza tu matukio unayojali
- Mambo mengi yanaweza kuitikia tukio lilelile bila kuingiliana
- Upimaji unakuwa rahisi zaidi kwa sababu kila sehemu hufanya kazi kivyake
- Kitu kinapoharibika, unajua hasa pa kuangalia

### Kwa Nini Pub/Sub Hupanuka Vizuri

Muundo wa pub/sub hudumisha urahisi programu zinapozidi kuwa changamano. Iwe unasimamia maadui wengi, masasisho ya UI yanayobadilika au mifumo ya sauti, muundo huu hushughulikia ongezeko la ukubwa bila mabadiliko ya usanifu. Vipengele vipya huunganishwa kwenye mfumo wa matukio uliopo bila kuathiri utendaji ulioanzishwa.

> ⚠️ **Kosa la Kawaida**: Usitengeneze aina nyingi mno za ujumbe mahususi mapema. Anza na makundi mapana na uyaboreshe kadiri mahitaji ya mchezo wako yanavyobainika zaidi.
> 
**Mbinu bora za kufuata:**
- **Hupanga** ujumbe unaohusiana katika makundi yenye mantiki
- **Hutumia** majina ya ufafanuzi yanayoonyesha wazi kilichotokea
- **Hudumisha** urahisi na ulengaji wa data inayotumwa kwenye ujumbe
- **Huweka kumbukumbu** za aina za ujumbe wako kwa ajili ya ushirikiano wa timu

### 🔄 **Ukaguzi wa Uelewa**
**Uelewa wa Usanifu Unaotegemea Matukio**: Hakikisha umeelewa mfumo mzima:
- ✅ Muundo wa pub/sub huzuiaje vipengele kuunganishwa kwa karibu?
- ✅ Kwa nini ni rahisi zaidi kuongeza vipengele vipya kwa usanifu unaotegemea matukio?
- ✅ EventEmitter ina jukumu gani katika mtiririko wa mawasiliano?
- ✅ Viambajengo vya ujumbe huzuiaje hitilafu na kuboresha urahisi wa kudumisha?

**Changamoto ya Usanifu**: Ungewezaje kushughulikia hali hizi za mchezo kwa kutumia pub/sub?
1. **Adui anakufa**: Sasisha alama, cheza sauti, zalisha nyongeza ya nguvu, mtoe kwenye skrini
2. **Kiwango kimekamilika**: Simamisha muziki, onyesha UI, hifadhi maendeleo, pakia kiwango kinachofuata
3. **Nyongeza ya nguvu imekusanywa**: Boresha uwezo, sasisha UI, cheza madoido, anza kipima muda

**Uhusiano na Kazi za Kitaalamu**: Muundo huu hupatikana katika:
- **Miundo ya Mbele**: Mifumo ya matukio ya React/Vue
- **Huduma za Nyuma**: Mawasiliano ya huduma ndogo ndogo
- **Injini za Michezo**: Mfumo wa matukio wa Unity
- **Uendelezaji wa Simu**: Mifumo ya arifa ya iOS/Android

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Unda mfumo rahisi wa vitu vya mchezo kwa kutumia urithi na muundo wa pub/sub. Utatekeleza mchezo wa msingi ambamo vitu mbalimbali vinaweza kuwasiliana kupitia matukio bila kufahamiana moja kwa moja.

**Kidokezo:** Unda mfumo wa mchezo wa JavaScript wenye mahitaji yafuatayo: 1) Unda darasa la msingi la GameObject lenye viwianishi vya x na y na sifa ya aina. 2) Unda darasa la Hero linalopanua GameObject na linaloweza kusonga. 3) Unda darasa la Enemy linalopanua GameObject na linaloweza kumfuatilia shujaa. 4) Tekeleza darasa la EventEmitter kwa muundo wa pub/sub. 5) Weka visikilizaji vya matukio ili shujaa anaposonga, maadui walio karibu wapokee tukio la 'HERO_MOVED' na wasasishe nafasi zao ili wasonge kuelekea kwa shujaa. Jumuisha kauli za console.log zinazoonyesha mawasiliano kati ya vitu.

Pata maelezo zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Fikiria jinsi muundo wa pub-sub unavyoweza kuboresha usanifu wa mchezo. Tambua ni vipengele vipi vinavyopaswa kutoa matukio na jinsi mfumo unavyopaswa kujibu. Buni dhana ya mchezo na uchoroe ramani ya mifumo ya mawasiliano kati ya vipengele vyake.

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/30)

## Mapitio na Kujisomea

Jifunze zaidi kuhusu Pub/Sub kwa [kusoma kuihusu](https://learn.microsoft.com/azure/architecture/patterns/publisher-subscriber/?WT.mc_id=academic-77807-sagibbon).

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua mchezo wowote wa HTML5 mtandaoni na ukague msimbo wake ukitumia DevTools
- [ ] Unda kipengele rahisi cha HTML5 Canvas na uchore umbo la msingi
- [ ] Jaribu kutumia `setInterval` ili kuunda mzunguko rahisi wa uhuishaji
- [ ] Chunguza nyaraka za Canvas API na ujaribu mbinu ya kuchora

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe dhana za ukuzaji wa michezo
- [ ] Sanidi muundo wa mradi wako wa mchezo kwa kutumia faili za HTML, CSS na JavaScript
- [ ] Unda mzunguko wa msingi wa mchezo unaosasisha na kuonyesha mabadiliko mfululizo
- [ ] Chora sprite zako za kwanza za mchezo kwenye turubai
- [ ] Tekeleza upakiaji wa msingi wa rasilimali za picha na sauti

### 📅 **Uundaji wa Mchezo Wako Katika Wiki Moja**
- [ ] Kamilisha mchezo mzima wa anga za juu ukiwa na vipengele vyote vilivyopangwa
- [ ] Ongeza michoro iliyoboreshwa, madoido ya sauti na uhuishaji laini
- [ ] Tekeleza hali za mchezo (skrini ya mwanzo, uchezaji, mchezo umekwisha)
- [ ] Unda mfumo wa alama na ufuatiliaji wa maendeleo ya mchezaji
- [ ] Fanya mchezo wako ubadilike kulingana na ukubwa wa skrini na ufikike kwenye vifaa mbalimbali
- [ ] Shiriki mchezo wako mtandaoni na kukusanya maoni kutoka kwa wachezaji

### 🌟 **Ukuzaji wa Mchezo Wako Katika Mwezi Mmoja**
- [ ] Unda michezo mingi inayochunguza aina na mbinu tofauti
- [ ] Jifunze mfumo wa ukuzaji wa michezo kama Phaser au Three.js
- [ ] Changia katika miradi ya ukuzaji wa michezo ya chanzo huria
- [ ] Bobea katika miundo ya hali ya juu ya upangaji programu za michezo na uboreshaji
- [ ] Unda jalada linaloonyesha ujuzi wako wa ukuzaji wa michezo
- [ ] Wasaidie wengine wanaopenda ukuzaji wa michezo na midia shirikishi

## 🎯 Ratiba Yako ya Kufikia Ubobezi wa Ukuzaji wa Michezo

```mermaid
timeline
    title Game Architecture Learning Progression
    
    section Object Patterns (20 minutes)
        Code Organization: Class inheritance
                         : Composition patterns
                         : Factory functions
                         : Behavior mixing
        
    section Communication Systems (25 minutes)
        Event Architecture: Pub/Sub implementation
                          : Message design
                          : Event emitters
                          : Loose coupling
        
    section Game Object Design (30 minutes)
        Entity Systems: Property management
                      : Behavior composition
                      : State handling
                      : Lifecycle management
        
    section Architecture Patterns (35 minutes)
        System Design: Component systems
                     : Observer pattern
                     : Command pattern
                     : State machines
        
    section Advanced Concepts (45 minutes)
        Scalable Architecture: Performance optimization
                             : Memory management
                             : Modular design
                             : Testing strategies
        
    section Game Engine Concepts (1 week)
        Professional Development: Scene graphs
                                 : Asset management
                                 : Rendering pipelines
                                 : Physics integration
        
    section Framework Mastery (2 weeks)
        Modern Game Development: React game patterns
                               : Canvas optimization
                               : WebGL basics
                               : PWA games
        
    section Industry Practices (1 month)
        Professional Skills: Team collaboration
                           : Code reviews
                           : Game design patterns
                           : Performance profiling
```

### 🛠️ Muhtasari wa Vifaa Vyako vya Usanifu wa Mchezo

Baada ya kukamilisha somo hili, sasa una:
- **Ubobezi wa Miundo ya Usanifu**: Uelewa wa tofauti za manufaa na hasara kati ya urithi na utungaji
- **Usanifu Unaotegemea Matukio**: Utekelezaji wa pub/sub kwa mawasiliano yanayoweza kukua
- **Usanifu Unaolenga Vitu**: Madaraja ya urithi na utungaji wa tabia
- **JavaScript ya Kisasa**: Vitendaji vya kiwanda, sintaksia ya spread na miundo ya ES6+
- **Usanifu Unaoweza Kukua**: Muunganiko hafifu na kanuni za usanifu wa moduli
- **Misingi ya Ukuzaji wa Michezo**: Mifumo ya viumbe na miundo ya vipengele
- **Miundo ya Kitaalamu**: Mbinu za kiwango cha sekta za kupanga msimbo

**Matumizi Halisi**: Miundo hii inatumika moja kwa moja katika:
- **Mifumo ya Mbele ya Programu**: Usanifu wa vipengele na usimamizi wa hali katika React/Vue
- **Huduma za Seva**: Mawasiliano ya huduma ndogo na mifumo inayotegemea matukio
- **Ukuzaji wa Programu za Simu**: Usanifu wa programu za iOS/Android na mifumo ya arifa
- **Injini za Michezo**: Unity, Unreal na ukuzaji wa michezo ya wavuti
- **Programu za Biashara**: Uwekaji wa matukio kama chanzo na usanifu wa mifumo iliyosambazwa
- **Usanifu wa API**: Huduma za RESTful na mawasiliano ya wakati halisi

**Ujuzi wa Kitaalamu Uliopata**: Sasa unaweza:
- **Kubuni** usanifu wa programu zinazoweza kukua kwa kutumia miundo iliyothibitishwa
- **Tekeleza** mifumo inayotegemea matukio inayoshughulikia mwingiliano changamano
- **Kuchagua** mikakati inayofaa ya kupanga msimbo kwa hali tofauti
- **Kutatua hitilafu** na kudumisha mifumo yenye muunganiko hafifu kwa ufanisi
- **Kuwasilisha** maamuzi ya kiufundi kwa kutumia istilahi za kiwango cha sekta

**Hatua Inayofuata**: Uko tayari kutekeleza miundo hii katika mchezo halisi, kuchunguza mada za hali ya juu za ukuzaji wa michezo, au kutumia dhana hizi za usanifu katika programu za wavuti!

🌟 **Mafanikio Yamefunguliwa**: Umebobea katika miundo ya msingi ya usanifu wa programu inayowezesha kila kitu, kuanzia michezo rahisi hadi mifumo changamano ya biashara!

## Kazi

[Tengeneza mfano wa mchezo](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->