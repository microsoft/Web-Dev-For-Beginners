# Vytvořte vesmírnou hru, část 1: Úvod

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

![Animace vesmírné hry zobrazující hraní](../../../../6-space-game/images/pewpew.gif)

Stejně jako řídicí středisko NASA koordinuje několik systémů během startu rakety, vytvoříme vesmírnou hru, která ukazuje, jak mohou různé části programu bezproblémově spolupracovat. Při tvorbě něčeho, co si můžete skutečně zahrát, se naučíte základní programátorské koncepty použitelné v jakémkoli softwarovém projektu.

Prozkoumáme dva základní přístupy k organizaci kódu: dědičnost a kompozici. Nejde jen o akademické koncepty – jsou to stejné vzory, které pohánějí všechno od videoher až po bankovní systémy. Také vytvoříme komunikační systém zvaný pub/sub, který funguje podobně jako komunikační sítě používané v kosmických lodích a umožňuje různým komponentám sdílet informace, aniž by na sobě byly závislé.

Na konci této série budete rozumět tomu, jak vytvářet aplikace, které lze škálovat a rozvíjet – ať už vyvíjíte hry, webové aplikace nebo jakýkoli jiný softwarový systém.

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

## Kvíz před přednáškou

[Kvíz před přednáškou](https://ff-quizzes.netlify.app/web/quiz/29)

## Dědičnost a kompozice při vývoji her

S rostoucí složitostí projektů se organizace kódu stává zásadní. To, co začíná jako jednoduchý skript, může být bez správné struktury obtížné udržovat – podobně jako mise Apollo vyžadovaly pečlivou koordinaci mezi tisíci komponent.

Prozkoumáme dva základní přístupy k organizaci kódu: dědičnost a kompozici. Každý z nich má své výhody a znalost obou vám pomůže zvolit správný přístup pro různé situace. Tyto koncepty předvedeme na naší vesmírné hře, ve které musí hrdinové, nepřátelé, bonusy a další objekty efektivně spolupracovat.

✅ Jedna z nejslavnějších programátorských knih vůbec pojednává o [návrhových vzorech](https://en.wikipedia.org/wiki/Design_Patterns).

V každé hře máte `game objects` – interaktivní prvky, které tvoří herní svět. Hrdinové, nepřátelé, bonusy a vizuální efekty jsou herní objekty. Každý z nich se nachází na konkrétních souřadnicích obrazovky pomocí hodnot `x` a `y`, podobně jako při zakreslování bodů do souřadnicové roviny.

Navzdory svým vizuálním rozdílům mají tyto objekty často společné základní vlastnosti:

- **Někde se nacházejí** – Každý objekt má souřadnice x a y, aby hra věděla, kde ho vykreslit
- **Mnohé se mohou pohybovat** – Hrdinové běhají, nepřátelé pronásledují, střely létají po obrazovce
- **Mají omezenou dobu existence** – Některé zůstávají navždy, jiné (například výbuchy) se krátce objeví a zmizí
- **Reagují na různé podněty** – Když se věci srazí, bonusy se seberou a ukazatele zdraví se aktualizují

✅ Zamyslete se nad hrou jako Pac-Man. Dokážete v ní určit čtyři výše uvedené typy objektů?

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

### Vyjádření chování pomocí kódu

Teď, když rozumíte společnému chování herních objektů, podívejme se, jak toto chování implementovat v JavaScriptu. Chování objektu můžete vyjádřit pomocí metod přiřazených buď třídám, nebo jednotlivým objektům, a můžete si vybrat z několika přístupů.

**Přístup založený na třídách**

Třídy a dědičnost nabízejí strukturovaný způsob organizace herních objektů. Podobně jako taxonomický systém klasifikace, který vytvořil Carl Linné, začnete základní třídou obsahující společné vlastnosti a poté vytvoříte specializované třídy, které tyto základy zdědí a doplní o specifické schopnosti.

✅ Dědičnost je důležitý koncept, kterému je třeba porozumět. Více se dozvíte v [článku MDN o dědičnosti](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain).

Takto můžete implementovat herní objekty pomocí tříd a dědičnosti:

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

**Pojďme si to krok za krokem rozebrat:**
- Vytváříme základní šablonu, kterou může použít každý herní objekt
- Konstruktor ukládá, kde se objekt nachází (`x`, `y`) a o jaký druh věci jde
- Tím vzniká základ, na kterém budou stát všechny vaše herní objekty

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

**Ve výše uvedeném jsme:**
- **Rozšířili** třídu GameObject o funkce pohybu
- **Zavolali** konstruktor rodičovské třídy pomocí `super()`, abychom inicializovali zděděné vlastnosti
- **Přidali** metodu `moveTo()`, která aktualizuje pozici objektu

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

**Jak těmto konceptům rozumět:**
- **Vytváří** specializované typy objektů, které dědí odpovídající chování
- **Ukazuje**, jak dědičnost umožňuje selektivně zahrnovat funkce
- **Předvádí**, že hrdinové se mohou pohybovat, zatímco stromy zůstávají nehybné
- **Ilustruje**, jak hierarchie tříd zabraňuje nevhodným akcím

✅ Věnujte několik minut tomu, jak byste si znovu představili hrdinu hry Pac-Man (například Inkyho, Pinkyho nebo Blinkyho) a jak by byl zapsán v JavaScriptu. 

**Přístup založený na kompozici**

Kompozice vychází z filozofie modulárního návrhu, podobně jako inženýři navrhují kosmické lodě s vyměnitelnými komponentami. Místo dědění z rodičovské třídy kombinujete konkrétní chování a vytváříte objekty s přesně těmi funkcemi, které potřebují. Tento přístup nabízí flexibilitu bez pevných hierarchických omezení.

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

**Tento kód dělá následující:**
- **Definuje** základní `gameObject` s vlastnostmi pozice a typu
- **Vytváří** samostatný objekt chování `movable` s funkcemi pohybu
- **Odděluje** jednotlivé zodpovědnosti tím, že data o pozici a logiku pohybu ponechává nezávislé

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

**Ve výše uvedeném jsme:**
- **Zkombinovali** vlastnosti základního objektu s chováním pro pohyb pomocí syntaxe spread
- **Vytvořili** tovární funkce, které vracejí přizpůsobené objekty
- **Umožnili** flexibilní vytváření objektů bez pevných hierarchií tříd
- **Zajistili**, aby objekty měly přesně to chování, které potřebují

```javascript
// Step 4: Create and use your composed objects
const hero = createHero(10, 10);
hero.moveTo(5, 5); // Works perfectly!

const tree = createStatic(0, 0, 'Tree');
// tree.moveTo() is undefined - no movement behavior was composed
```

**Důležité body k zapamatování:**
- **Skládá** objekty kombinováním chování namísto jeho dědění
- **Nabízí** větší flexibilitu než pevné hierarchie dědičnosti
- **Umožňuje**, aby objekty měly přesně ty funkce, které potřebují
- **Využívá** moderní syntaxi spread v JavaScriptu pro přehledné kombinování objektů

**Který vzor byste si měli vybrat?**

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

> 💡 **Tip pro profesionály**: Oba vzory mají v moderním vývoji JavaScriptu své místo. Třídy se hodí pro jasně definované hierarchie, zatímco kompozice vyniká, když potřebujete maximální flexibilitu.
> 
**Kdy použít jednotlivé přístupy:**
- **Zvolte** dědičnost, když máte jasné vztahy „je“ (hrdina *je* pohyblivý objekt)
- **Zvolte** kompozici, když potřebujete vztahy „má“ (hrdina *má* schopnost pohybu)
- **Zvažte** preference svého týmu a požadavky projektu
- **Pamatujte**, že oba přístupy můžete v jedné aplikaci kombinovat

### 🔄 **Pedagogická kontrola**
**Porozumění organizaci objektů**: Než přejdete ke komunikačním vzorům, ujistěte se, že dokážete:
- ✅ Vysvětlit rozdíl mezi dědičností a kompozicí
- ✅ Určit, kdy použít třídy a kdy tovární funkce
- ✅ Porozumět tomu, jak při dědičnosti funguje klíčové slovo `super()`
- ✅ Rozpoznat výhody jednotlivých přístupů při vývoji her

**Rychlý test**: Jak byste vytvořili létajícího nepřítele, který se může pohybovat i létat?
- **Přístup založený na dědičnosti**: `class FlyingEnemy extends Movable`
- **Přístup založený na kompozici**: `{ ...movable, ...flyable, ...gameObject }`

**Souvislost s praxí**: S těmito vzory se setkáte všude:
- **Komponenty Reactu**: props (kompozice) versus dědičnost tříd
- **Herní enginy**: Systémy entit a komponent využívají kompozici
- **Mobilní aplikace**: Frameworky uživatelského rozhraní často využívají hierarchie dědičnosti

## Komunikační vzory: systém Pub/Sub

S rostoucí složitostí aplikací je správa komunikace mezi komponentami náročná. Tento problém řeší vzor publish-subscribe (pub/sub) pomocí principů podobných rozhlasovému vysílání – jeden vysílač může oslovit více přijímačů, aniž by věděl, kdo poslouchá.

Představte si, co se stane, když hrdina utrpí zranění: aktualizuje se ukazatel zdraví, přehrají se zvukové efekty a zobrazí se vizuální odezva. Místo toho, aby byl objekt hrdiny přímo propojen s těmito systémy, umožňuje pub/sub hrdinovi odvysílat zprávu „došlo ke zranění“. Každý systém, který na ni potřebuje reagovat, se může přihlásit k odběru tohoto typu zprávy a příslušným způsobem zareagovat.

✅ **Pub/Sub** je zkratka pro „publish-subscribe“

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

### Porozumění architektuře Pub/Sub

Vzor pub/sub udržuje jednotlivé části aplikace volně propojené, což znamená, že mohou spolupracovat, aniž by na sobě byly přímo závislé. Díky tomuto oddělení se váš kód snáze udržuje a testuje a lépe se přizpůsobuje změnám.

**Klíčové prvky pub/sub:**
- **Zprávy** – Jednoduché textové štítky, například `'PLAYER_SCORED'`, které popisují, co se stalo (a případné další informace)
- **Vydavatelé** – Objekty, které všem posluchačům oznamují „Něco se stalo!“
- **Odběratelé** – Objekty, které říkají „Tato událost mě zajímá“ a reagují, když k ní dojde
- **Systém událostí** – Prostředník, který zajišťuje, aby se zprávy dostaly ke správným posluchačům

### Vytvoření systému událostí

Vytvořme jednoduchý, ale výkonný systém událostí, který tyto koncepty předvede:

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

**Rozbor toho, co se zde děje:**
- **Vytváří** centrální systém pro správu událostí pomocí jednoduché třídy
- **Ukládá** posluchače do objektu uspořádaného podle typu zprávy
- **Registruje** nové posluchače pomocí metody `on()`
- **Rozesílá** zprávy všem zainteresovaným posluchačům pomocí `emit()`
- **Podporuje** volitelná data zprávy pro předávání důležitých informací

### Jak to všechno spojit: praktický příklad

Dobře, pojďme se podívat, jak to funguje! Vytvoříme jednoduchý systém pohybu, který ukazuje, jak přehledný a flexibilní může pub/sub být:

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

**Tento kód dělá následující:**
- **Definuje** objekt konstant, který předchází překlepům v názvech zpráv
- **Vytváří** instanci vysílače událostí, která zajišťuje veškerou komunikaci
- **Inicializuje** objekt hrdiny na výchozí pozici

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

**Ve výše uvedeném jsme:**
- **Zaregistrovali** posluchače událostí, kteří reagují na zprávy o pohybu
- **Aktualizovali** pozici hrdiny podle směru pohybu
- **Přidali** protokolování do konzole, abychom sledovali změny pozice hrdiny
- **Oddělili** logiku pohybu od zpracování vstupu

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

**Jak těmto konceptům rozumět:**
- **Propojuje** vstup z klávesnice s herními událostmi bez těsného provázání
- **Umožňuje** vstupnímu systému komunikovat s herními objekty nepřímo
- **Umožňuje**, aby na stejné události klávesnice reagovalo více systémů
- **Usnadňuje** změnu přiřazení kláves nebo přidání nových způsobů zadávání vstupu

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

> 💡 **Tip pro profesionály**: Krása tohoto vzoru spočívá ve flexibilitě! Zvukové efekty, otřesy obrazovky nebo částicové efekty můžete snadno přidat tak, že jednoduše přidáte další posluchače událostí – stávající kód klávesnice ani pohybu nemusíte upravovat.
> 
**Proč si tento přístup oblíbíte:**
- Přidávání nových funkcí je velmi snadné – stačí naslouchat událostem, které vás zajímají
- Na stejnou událost může reagovat více věcí, aniž by si navzájem překážely
- Testování je mnohem jednodušší, protože každá část funguje samostatně
- Když se něco pokazí, přesně víte, kde hledat

### Proč se Pub/Sub efektivně škáluje

Vzor pub/sub zůstává jednoduchý i s rostoucí složitostí aplikací. Ať už spravujete desítky nepřátel, dynamické aktualizace uživatelského rozhraní nebo zvukové systémy, tento vzor zvládá rostoucí rozsah bez architektonických změn. Nové funkce lze začlenit do stávajícího systému událostí, aniž by ovlivnily zavedenou funkcionalitu.

> ⚠️ **Častá chyba**: Nevytvářejte hned na začátku příliš mnoho konkrétních typů zpráv. Začněte obecnými kategoriemi a upřesňujte je, až budou potřeby vaší hry jasnější.
> 
**Doporučené postupy:**
- **Seskupujte** související zprávy do logických kategorií
- **Používejte** výstižné názvy, které jasně vyjadřují, co se stalo
- **Udržujte** obsah zpráv jednoduchý a zaměřený
- **Dokumentujte** typy zpráv pro spolupráci v týmu

### 🔄 **Pedagogická kontrola**
**Porozumění architektuře řízené událostmi**: Ověřte si, že rozumíte celému systému:
- ✅ Jak vzor pub/sub brání těsnému provázání komponent?
- ✅ Proč se s architekturou řízenou událostmi snáze přidávají nové funkce?
- ✅ Jakou roli hraje EventEmitter v komunikačním toku?
- ✅ Jak konstanty zpráv předcházejí chybám a usnadňují údržbu?

**Návrhářská výzva**: Jak byste pomocí pub/sub řešili tyto herní situace?
1. **Nepřítel zemře**: Aktualizovat skóre, přehrát zvuk, vytvořit bonus, odstranit ho z obrazovky
2. **Konec úrovně**: Zastavit hudbu, zobrazit uživatelské rozhraní, uložit postup, načíst další úroveň
3. **Seberete bonus**: Vylepšit schopnosti, aktualizovat uživatelské rozhraní, přehrát efekt, spustit časovač

**Souvislost s profesní praxí**: S tímto vzorem se setkáte v:
- **Frontendových frameworcích**: Systémy událostí React/Vue
- **Backendových službách**: Komunikace mikroslužeb
- **Herních enginech**: Systém událostí Unity
- **Mobilním vývoji**: Systémy oznámení v iOS/Android

---

## Výzva pro agenta GitHub Copilot 🚀

K dokončení následující výzvy použijte režim agenta:

**Popis:** Vytvořte jednoduchý systém herních objektů, který využívá dědičnost i vzor pub/sub. Implementujete základní hru, ve které spolu různé objekty mohou komunikovat prostřednictvím událostí, aniž by se navzájem přímo znaly.

**Zadání:** Vytvořte herní systém v JavaScriptu s následujícími požadavky: 1) Vytvořte základní třídu GameObject se souřadnicemi x a y a vlastností type. 2) Vytvořte třídu Hero, která rozšiřuje GameObject a může se pohybovat. 3) Vytvořte třídu Enemy, která rozšiřuje GameObject a může pronásledovat hrdinu. 4) Implementujte třídu EventEmitter pro vzor pub/sub. 5) Nastavte posluchače událostí tak, aby se při pohybu hrdiny blízcí nepřátelé dozvěděli o události 'HERO_MOVED' a aktualizovali svou pozici, aby se pohybovali směrem k hrdinovi. Zařaďte příkazy console.log, které ukážou komunikaci mezi objekty.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Zvažte, jak může vzor pub-sub vylepšit architekturu hry. Určete, které komponenty by měly vysílat události a jak by na ně měl systém reagovat. Navrhněte koncept hry a zmapujte komunikační vzorce mezi jejími komponentami.

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/30)

## Opakování a samostudium

Zjistěte více o Pub/Sub tím, že si o něm [přečtete](https://learn.microsoft.com/azure/architecture/patterns/publisher-subscriber/?WT.mc_id=academic-77807-sagibbon).

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Otevřete online libovolnou hru v HTML5 a prozkoumejte její kód pomocí DevTools
- [ ] Vytvořte jednoduchý prvek HTML5 Canvas a nakreslete základní tvar
- [ ] Zkuste použít `setInterval` k vytvoření jednoduché animační smyčky
- [ ] Prozkoumejte dokumentaci k Canvas API a vyzkoušejte některou metodu kreslení

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a osvojte si koncepty vývoje her
- [ ] Nastavte strukturu projektu hry pomocí souborů HTML, CSS a JavaScriptu
- [ ] Vytvořte základní herní smyčku, která průběžně aktualizuje hru a vykresluje ji
- [ ] Nakreslete své první herní sprity na plátno
- [ ] Implementujte základní načítání grafiky a zvuků

### 📅 **Váš týdenní herní projekt**
- [ ] Dokončete celou vesmírnou hru se všemi plánovanými funkcemi
- [ ] Přidejte propracovanou grafiku, zvukové efekty a plynulé animace
- [ ] Implementujte herní stavy (úvodní obrazovka, hraní, konec hry)
- [ ] Vytvořte systém bodování a sledování pokroku hráče
- [ ] Zajistěte, aby hra byla responzivní a přístupná na různých zařízeních
- [ ] Sdílejte svou hru online a sbírejte zpětnou vazbu od hráčů

### 🌟 **Váš měsíční vývoj her**
- [ ] Vytvořte několik her, v nichž prozkoumáte různé žánry a herní mechanismy
- [ ] Naučte se používat framework pro vývoj her, například Phaser nebo Three.js
- [ ] Přispějte k open source projektům zaměřeným na vývoj her
- [ ] Ovládněte pokročilé vzory programování her a optimalizaci
- [ ] Vytvořte portfolio, které představí vaše dovednosti ve vývoji her
- [ ] Buďte mentorem ostatním, které zajímá vývoj her a interaktivní média

## 🎯 Časová osa vašeho mistrovství ve vývoji her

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

### 🛠️ Přehled vaší sady nástrojů pro herní architekturu

Po dokončení této lekce nyní máte:
- **Znalost návrhových vzorů**: Rozumíte kompromisům mezi dědičností a kompozicí
- **Architektura řízená událostmi**: Implementace pub/sub pro škálovatelnou komunikaci
- **Objektově orientovaný návrh**: Hierarchie tříd a skládání chování
- **Moderní JavaScript**: Tovární funkce, syntaxe spread a vzory ES6+
- **Škálovatelná architektura**: Principy volné provázanosti a modulárního návrhu
- **Základy vývoje her**: Systémy entit a komponentové vzory
- **Profesionální vzory**: Přístupy k organizaci kódu používané v oboru

**Praktické využití**: Tyto vzory se přímo uplatňují v:
- **Frontendových frameworcích**: Architektura komponent React/Vue a správa stavu
- **Backendových službách**: Komunikace mikroslužeb a systémy řízené událostmi
- **Vývoji mobilních aplikací**: Architektura aplikací pro iOS/Android a systémy oznámení
- **Herních enginech**: Vývoj her v Unity, Unreal a na webu
- **Podnikovém softwaru**: Event sourcing a návrh distribuovaných systémů
- **Návrhu API**: Služby RESTful a komunikace v reálném čase

**Získané profesní dovednosti**: Nyní dokážete:
- **Navrhovat** škálovatelné softwarové architektury pomocí osvědčených vzorů
- **Implementovat** systémy řízené událostmi, které zvládají složité interakce
- **Volit** vhodné strategie organizace kódu pro různé situace
- **Ladit** a efektivně udržovat volně provázané systémy
- **Komunikovat** technická rozhodnutí pomocí terminologie běžné v oboru

**Další úroveň**: Jste připraveni implementovat tyto vzory v opravdové hře, prozkoumat pokročilá témata vývoje her nebo uplatnit tyto architektonické koncepty ve webových aplikacích!

🌟 **Odemčený úspěch**: Osvojili jste si základní vzory softwarové architektury, které jsou základem všeho od jednoduchých her až po složité podnikové systémy!

## Zadání

[Vytvořte maketu hry](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->