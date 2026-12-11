# اسپیس گیم بنائیں، حصہ 1: تعارف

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

![اسپیس گیم کی اینیمیشن جس میں گیم پلے دکھایا گیا ہے](../../../../6-space-game/images/pewpew.gif)

جیسے NASA کا مشن کنٹرول اسپیس لانچ کے دوران متعدد نظاموں میں ہم آہنگی پیدا کرتا ہے، اسی طرح ہم ایک اسپیس گیم بنائیں گے جو دکھائے گی کہ پروگرام کے مختلف حصے کس طرح مل کر بغیر کسی رکاوٹ کے کام کر سکتے ہیں۔ کھیلنے کے قابل چیز بناتے ہوئے آپ پروگرامنگ کے ایسے بنیادی تصورات سیکھیں گے جو ہر سافٹ ویئر پروجیکٹ میں کام آتے ہیں۔

ہم کوڈ کو منظم کرنے کے دو بنیادی طریقوں کا جائزہ لیں گے: وراثت اور ترکیب۔ یہ محض تعلیمی تصورات نہیں ہیں — یہی انداز ویڈیو گیمز سے لے کر بینکاری نظاموں تک ہر چیز کو طاقت دیتے ہیں۔ ہم pub نامی ایک مواصلاتی نظام بھی نافذ کریں گے،/sub جو خلائی جہازوں میں استعمال ہونے والے مواصلاتی نیٹ ورکس کی طرح کام کرتا ہے اور مختلف اجزا کو ایک دوسرے پر انحصار پیدا کیے بغیر معلومات بانٹنے دیتا ہے۔

اس سلسلے کے اختتام تک آپ سمجھ جائیں گے کہ ایسی ایپلی کیشنز کیسے بنائی جاتی ہیں جو پھیل اور ارتقا کر سکتی ہیں — چاہے آپ گیمز بنا رہے ہوں، ویب ایپلی کیشنز یا کوئی اور سافٹ ویئر نظام۔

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

## لیکچر سے پہلے کا کوئز

[لیکچر سے پہلے کا کوئز](https://ff-quizzes.netlify.app/web/quiz/29)

## گیم ڈیولپمنٹ میں وراثت اور ترکیب

جیسے جیسے پروجیکٹس پیچیدہ ہوتے جاتے ہیں، کوڈ کی تنظیم اہم ہو جاتی ہے۔ مناسب ڈھانچے کے بغیر ایک سادہ اسکرپٹ کو برقرار رکھنا مشکل ہو سکتا ہے — بالکل اسی طرح جیسے اپولو مشنز میں ہزاروں اجزا کے درمیان محتاط ہم آہنگی درکار تھی۔

ہم کوڈ کو منظم کرنے کے دو بنیادی طریقوں کا جائزہ لیں گے: وراثت اور ترکیب۔ ہر طریقے کے اپنے فوائد ہیں، اور دونوں کو سمجھنے سے آپ مختلف حالات کے لیے درست طریقہ چن سکتے ہیں۔ ہم ان تصورات کو اپنی اسپیس گیم کے ذریعے دکھائیں گے، جہاں ہیروز، دشمنوں، پاور اپس اور دیگر اشیا کو مؤثر طریقے سے ایک دوسرے کے ساتھ تعامل کرنا ہوتا ہے۔

✅ اب تک لکھی گئی سب سے مشہور پروگرامنگ کتابوں میں سے ایک کا تعلق [ڈیزائن پیٹرنز](https://en.wikipedia.org/wiki/Design_Patterns).

ہر گیم میں ہوتے ہیں `game objects` — وہ متعامل عناصر جو آپ کی گیم کی دنیا میں موجود ہوتے ہیں۔ ہیروز، دشمن، پاور اپس اور بصری اثرات، سب گیم آبجیکٹس ہیں۔ ہر آبجیکٹ مخصوص اسکرین کوآرڈینیٹس پر موجود ہوتا ہے، جنہیں `x` اور `y` قدروں کے ذریعے ظاہر کیا جاتا ہے، بالکل اسی طرح جیسے محدداتی سطح پر نقاط بنائے جاتے ہیں۔

ظاہری فرق کے باوجود، ان اشیا کے رویوں میں اکثر بنیادی باتیں مشترک ہوتی ہیں:

- **وہ کہیں نہ کہیں موجود ہوتے ہیں** — ہر آبجیکٹ کے x اور y کوآرڈینیٹس ہوتے ہیں تاکہ گیم کو معلوم ہو کہ اسے کہاں بنانا ہے
- **بہت سے حرکت کر سکتے ہیں** — ہیروز دوڑتے ہیں، دشمن پیچھا کرتے ہیں، گولیاں اسکرین پر اڑتی ہیں
- **ان کی ایک عمر ہوتی ہے** — کچھ ہمیشہ رہتے ہیں، جبکہ دوسرے (جیسے دھماکے) مختصر وقت کے لیے ظاہر ہو کر غائب ہو جاتے ہیں
- **وہ چیزوں پر ردِعمل دیتے ہیں** — چیزیں ٹکراتی ہیں تو پاور اپس جمع ہوتے ہیں اور صحت کے بار اپ ڈیٹ ہوتے ہیں

✅ Pac-Man جیسی گیم کے بارے میں سوچیں۔ کیا آپ اس گیم میں اوپر دی گئی چار اقسام کی اشیا پہچان سکتے ہیں؟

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

### کوڈ کے ذریعے رویے کا اظہار

اب جب آپ گیم آبجیکٹس کے مشترکہ رویوں کو سمجھ چکے ہیں، تو آئیے دیکھیں کہ ان رویوں کو JavaScript میں کیسے نافذ کیا جائے۔ آپ کلاسز یا انفرادی آبجیکٹس سے منسلک میتھڈز کے ذریعے آبجیکٹ کے رویے کا اظہار کر سکتے ہیں، اور اس کے لیے کئی طریقے موجود ہیں۔

**کلاس پر مبنی طریقہ**

کلاسز اور وراثت گیم آبجیکٹس کو منظم کرنے کا ایک باقاعدہ طریقہ فراہم کرتے ہیں۔ کارل لینیئس کے بنائے ہوئے درجہ بندی کے نظام کی طرح، آپ ایک ایسی بنیادی کلاس سے آغاز کرتے ہیں جس میں مشترکہ خصوصیات ہوں، پھر مخصوص کلاسز بناتے ہیں جو ان بنیادی خصوصیات کو وراثت میں لے کر اپنی مخصوص صلاحیتیں شامل کرتی ہیں۔

✅ وراثت ایک اہم تصور ہے جسے سمجھنا چاہیے۔ مزید جانیں [MDN کے وراثت سے متعلق مضمون میں](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain).

کلاسز اور وراثت کے ذریعے گیم آبجیکٹس نافذ کرنے کا طریقہ یہ ہے:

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

**آئیے اسے مرحلہ وار سمجھتے ہیں:**
- ہم ایک بنیادی سانچہ بنا رہے ہیں جسے ہر گیم آبجیکٹ استعمال کر سکتا ہے
- کنسٹرکٹر محفوظ کرتا ہے کہ آبجیکٹ کہاں موجود ہے (`x`, `y`) اور وہ کس قسم کی چیز ہے
- یہ وہ بنیاد بنتی ہے جس پر آپ کے تمام گیم آبجیکٹس بنیں گے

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

**اوپر دیے گئے کوڈ میں ہم نے:**
- **وراثت میں لی** GameObject کلاس کو تاکہ حرکت کی فعالیت شامل کی جا سکے
- **استعمال کیا** والد کلاس کے کنسٹرکٹر کو `super()` کے ذریعے تاکہ وراثت میں ملی خصوصیات کی ابتدا کی جا سکے
- **شامل کیا** ایک `moveTo()` میتھڈ جو آبجیکٹ کی پوزیشن اپ ڈیٹ کرتا ہے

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

**ان تصورات کو سمجھنا:**
- **بناتا ہے** خصوصی آبجیکٹ اقسام جو مناسب رویے وراثت میں لیتی ہیں
- **دکھاتا ہے** کہ وراثت کے ذریعے مخصوص خصوصیات شامل کی جا سکتی ہیں
- **ظاہر کرتا ہے** کہ ہیروز حرکت کر سکتے ہیں جبکہ درخت ساکن رہتے ہیں
- **واضح کرتا ہے** کہ کلاس کی درجہ بندی نامناسب حرکات کو کیسے روکتی ہے

✅ Pac-Man کے کسی ہیرو کا نئے سرے سے تصور کرنے کے لیے چند منٹ نکالیں (مثلاً Inky، Pinky یا Blinky) اور سوچیں کہ اسے JavaScript میں کیسے لکھا جائے گا۔ 

**ترکیب کا طریقہ**

ترکیب ایک ماڈیولر ڈیزائن فلسفے پر عمل کرتی ہے، بالکل ویسے ہی جیسے انجینئرز قابلِ تبدیلی اجزا کے ساتھ خلائی جہاز ڈیزائن کرتے ہیں۔ والد کلاس سے وراثت لینے کے بجائے، آپ مخصوص رویوں کو ملا کر ایسے آبجیکٹس بناتے ہیں جن میں عین مطلوبہ فعالیت ہو۔ یہ طریقہ سخت درجہ بندی کی پابندیوں کے بغیر لچک فراہم کرتا ہے۔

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

**یہ کوڈ کیا کرتا ہے:**
- **متعین کرتا ہے** ایک بنیادی `gameObject` جس میں پوزیشن اور قسم کی خصوصیات ہیں
- **بناتا ہے** ایک الگ `movable` حرکت کی فعالیت والا رویے کا آبجیکٹ
- **الگ رکھتا ہے** پوزیشن کا ڈیٹا اور حرکت کی منطق، تاکہ دونوں ایک دوسرے سے آزاد رہیں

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

**اوپر دیے گئے کوڈ میں ہم نے:**
- **ملائی ہیں** بنیادی آبجیکٹ کی خصوصیات کو حرکت کے رویے کے ساتھ، spread syntax استعمال کرتے ہوئے
- **بنائے ہیں** فیکٹری فنکشنز جو حسبِ ضرورت آبجیکٹس واپس کرتے ہیں
- **ممکن بنائی ہے** سخت کلاس درجہ بندیوں کے بغیر لچکدار آبجیکٹ بنانے کی سہولت
- **اجازت دی ہے** آبجیکٹس کو صرف وہی رویے رکھنے کی جن کی انہیں ضرورت ہے

```javascript
// Step 4: Create and use your composed objects
const hero = createHero(10, 10);
hero.moveTo(5, 5); // Works perfectly!

const tree = createStatic(0, 0, 'Tree');
// tree.moveTo() is undefined - no movement behavior was composed
```

**یاد رکھنے کے اہم نکات:**
- **ترکیب بناتا ہے** رویہ وراثت میں لینے کے بجائے انہیں ملا کر آبجیکٹس
- **فراہم کرتا ہے** سخت وراثتی درجہ بندیوں کے مقابلے میں زیادہ لچک
- **اجازت دیتا ہے** آبجیکٹس کو صرف وہی خصوصیات رکھنے کی جن کی انہیں ضرورت ہے
- **استعمال کرتا ہے** آبجیکٹس کو صاف ستھرے انداز میں ملانے کے لیے جدید JavaScript spread syntax

**آپ کو کون سا پیٹرن چننا چاہیے؟?**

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

> 💡 **ماہر کا مشورہ**: جدید JavaScript ڈیولپمنٹ میں دونوں پیٹرنز کی اپنی جگہ ہے۔ کلاسز واضح طور پر متعین درجہ بندیوں کے لیے اچھی رہتی ہیں، جبکہ زیادہ سے زیادہ لچک درکار ہو تو ترکیب بہترین کام کرتی ہے۔
> 
**یہ ہے کہ ہر طریقہ کب استعمال کریں:**
- **چنیں** وراثت جب آپ کے پاس واضح طور پر "ہے ایک" قسم کے تعلقات ہوں (ایک Hero *ہے ایک* حرکت پذیر آبجیکٹ)
- **منتخب کریں** ترکیب جب آپ کو "کے پاس ہے" قسم کے تعلقات درکار ہوں (ایک Hero *کے پاس ہے* حرکت کرنے کی صلاحیتیں)
- **غور کریں** اپنی ٹیم کی ترجیحات اور پروجیکٹ کی ضروریات پر
- **یاد رکھیں** کہ آپ ایک ہی ایپلی کیشن میں دونوں طریقے ملا کر استعمال کر سکتے ہیں

### 🔄 **تعلیمی جائزہ**
**آبجیکٹ کی تنظیم کو سمجھنا**: مواصلاتی پیٹرنز کی طرف بڑھنے سے پہلے، یقینی بنائیں کہ آپ یہ کر سکتے ہیں:
- ✅ وراثت اور ترکیب کے درمیان فرق بیان کرنا
- ✅ یہ پہچاننا کہ کلاسز کب استعمال کرنی ہیں اور فیکٹری فنکشنز کب
- ✅ سمجھنا کہ `super()` کی وراثت میں کلیدی لفظ کیسے کام کرتا ہے
- ✅ گیم ڈیولپمنٹ کے لیے ہر طریقے کے فوائد پہچاننا

**فوری خود آزمائی**: آپ ایسا Flying Enemy کیسے بنائیں گے جو حرکت بھی کر سکے اور اڑ بھی سکے؟
- **وراثت کا طریقہ**: `class FlyingEnemy extends Movable`
- **ترکیب کا طریقہ**: `{ ...movable, ...flyable, ...gameObject }`

**حقیقی دنیا سے تعلق**: یہ پیٹرنز ہر جگہ نظر آتے ہیں:
- **React اجزا**: Props (ترکیب) بمقابلہ کلاس وراثت
- **گیم انجنز**: Entity-component systems ترکیب استعمال کرتے ہیں
- **موبائل ایپس**: UI فریم ورکس اکثر وراثتی درجہ بندیاں استعمال کرتے ہیں

## مواصلاتی پیٹرنز: Pub/Sub نظام

جیسے جیسے ایپلی کیشنز پیچیدہ ہوتی جاتی ہیں، اجزا کے درمیان مواصلات کا انتظام مشکل ہو جاتا ہے۔ پبلش-سبسکرائب پیٹرن (pub/sub) ریڈیو نشریات جیسے اصول استعمال کر کے اس مسئلے کو حل کرتا ہے — ایک ٹرانسمیٹر متعدد وصول کنندگان تک پہنچ سکتا ہے، یہ جانے بغیر کہ کون سن رہا ہے۔

سوچیں کہ ہیرو کو نقصان پہنچنے پر کیا ہوتا ہے: صحت کا بار اپ ڈیٹ ہوتا ہے، صوتی اثرات چلتے ہیں، بصری ردِعمل ظاہر ہوتا ہے۔ ہیرو آبجیکٹ کو براہِ راست ان نظاموں سے جوڑنے کے بجائے، pub/sub ہیرو کو "نقصان پہنچا" پیغام نشر کرنے دیتا ہے۔ کوئی بھی نظام جسے ردِعمل دینا ہو، اس پیغام کی قسم کو سبسکرائب کر کے اس کے مطابق ردِعمل دے سکتا ہے۔

✅ **Pub/Sub** کا مطلب ہے 'publish-subscribe'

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

### Pub کو سمجھنا/Sub آرکیٹیکچر

pub/sub پیٹرن آپ کی ایپلی کیشن کے مختلف حصوں کو ڈھیلے طور پر منسلک رکھتا ہے، یعنی وہ ایک دوسرے پر براہِ راست انحصار کیے بغیر مل کر کام کر سکتے ہیں۔ یہ علیحدگی آپ کے کوڈ کو برقرار رکھنے، جانچنے اور تبدیلیوں کے مطابق ڈھالنے میں آسانی پیدا کرتی ہے۔

**pub/sub کے اہم کردار:**
- **پیغامات** — سادہ متنی لیبل، جیسے `'PLAYER_SCORED'` جو بتاتے ہیں کہ کیا ہوا (اور ساتھ کوئی اضافی معلومات)
- **پبلشرز** — وہ آبجیکٹس جو سننے والوں کو پکارتے ہیں: "کچھ ہوا!"
- **سبسکرائبرز** — وہ آبجیکٹس جو کہتے ہیں "مجھے اس واقعے کی پروا ہے" اور اس کے ہونے پر ردِعمل دیتے ہیں
- **ایونٹ سسٹم** — درمیانی نظام جو یہ یقینی بناتا ہے کہ پیغامات درست سامعین تک پہنچیں

### ایونٹ سسٹم بنانا

آئیے ایک سادہ مگر طاقتور ایونٹ سسٹم بناتے ہیں جو ان تصورات کو دکھاتا ہے:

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

**یہاں کیا ہوتا ہے، اس کی تفصیل:**
- **بناتا ہے** ایک سادہ کلاس استعمال کرتے ہوئے مرکزی ایونٹ مینجمنٹ سسٹم
- **محفوظ کرتا ہے** پیغام کی قسم کے مطابق ترتیب دیے گئے آبجیکٹ میں سامعین
- **رجسٹر کرتا ہے** نئے سامعین کو `on()` میتھڈ کے ذریعے
- **نشر کرتا ہے** تمام دلچسپی رکھنے والے سامعین کو پیغامات، استعمال کرتے ہوئے `emit()`
- **سپورٹ کرتا ہے** متعلقہ معلومات منتقل کرنے کے لیے اختیاری ڈیٹا پے لوڈز

### سب کچھ یکجا کرنا: ایک عملی مثال

اچھا، آئیے اسے عمل میں دیکھتے ہیں! ہم ایک سادہ حرکت کا نظام بنائیں گے جو دکھائے گا کہ صاف ستھرا اور لچکدار pub/sub کتنا ہو سکتا ہے:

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

**یہ کوڈ کیا کرتا ہے:**
- **متعین کرتا ہے** پیغام کے ناموں میں ٹائپنگ کی غلطیوں سے بچنے کے لیے ایک constants آبجیکٹ
- **بناتا ہے** تمام مواصلات سنبھالنے کے لیے ایک event emitter instance
- **ابتدا کرتا ہے** ابتدائی پوزیشن پر ہیرو آبجیکٹ کی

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

**اوپر دیے گئے کوڈ میں ہم نے:**
- **رجسٹر کیے ہیں** ایونٹ سامعین جو حرکت کے پیغامات پر ردِعمل دیتے ہیں
- **اپ ڈیٹ کی ہے** حرکت کی سمت کے مطابق ہیرو کی پوزیشن
- **شامل کی ہے** ہیرو کی پوزیشن میں تبدیلیوں کو ٹریک کرنے کے لیے console logging
- **الگ کیا ہے** حرکت کی منطق کو ان پٹ سنبھالنے کے عمل سے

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

**ان تصورات کو سمجھنا:**
- **جوڑتا ہے** کی بورڈ ان پٹ کو گیم ایونٹس سے، مضبوط انحصار کے بغیر
- **ممکن بناتا ہے** کہ ان پٹ سسٹم بالواسطہ طور پر گیم آبجیکٹس سے مواصلات کرے
- **اجازت دیتا ہے** متعدد نظاموں کو ایک ہی کی بورڈ ایونٹس پر ردِعمل دینے کی
- **آسان بناتا ہے** کی بائنڈنگز تبدیل کرنا یا ان پٹ کے نئے طریقے شامل کرنا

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

> 💡 **ماہر کا مشورہ**: اس پیٹرن کی خوب صورتی اس کی لچک ہے! آپ موجودہ کی بورڈ یا حرکت کے کوڈ میں تبدیلی کیے بغیر، مزید ایونٹ سامعین شامل کر کے صوتی اثرات، اسکرین شیک یا پارٹیکل ایفیکٹس آسانی سے شامل کر سکتے ہیں۔
> 
**یہ ہے کہ آپ کو یہ طریقہ کیوں پسند آئے گا:**
- نئی خصوصیات شامل کرنا بہت آسان ہو جاتا ہے — بس ان ایونٹس کو سنیں جن کی آپ کو ضرورت ہے
- متعدد چیزیں ایک ہی ایونٹ پر ایک دوسرے کے کام میں مداخلت کیے بغیر ردِعمل دے سکتی ہیں
- جانچ بہت آسان ہو جاتی ہے کیونکہ ہر حصہ الگ کام کرتا ہے
- جب کوئی چیز خراب ہو تو آپ کو بالکل معلوم ہوتا ہے کہ کہاں دیکھنا ہے

### Pub/Sub مؤثر طریقے سے کیسے پھیلتا ہے

pub/sub پیٹرن ایپلی کیشنز کے پیچیدہ ہونے کے باوجود سادگی برقرار رکھتا ہے۔ چاہے درجنوں دشمنوں کا انتظام ہو، متحرک UI اپ ڈیٹس ہوں یا صوتی نظام، یہ پیٹرن آرکیٹیکچر میں تبدیلی کیے بغیر بڑھتے ہوئے پیمانے کو سنبھالتا ہے۔ نئی خصوصیات موجودہ ایونٹ سسٹم میں شامل ہو سکتی ہیں، بغیر اس کے کہ پہلے سے موجود فعالیت متاثر ہو۔

> ⚠️ **عام غلطی**: شروع ہی میں بہت زیادہ مخصوص پیغام کی اقسام نہ بنائیں۔ وسیع زمروں سے آغاز کریں اور جیسے جیسے آپ کی گیم کی ضروریات واضح ہوں، انہیں بہتر بناتے جائیں۔
> 
**عمل کرنے کے بہترین طریقے:**
- **گروپ کریں** متعلقہ پیغامات کو منطقی زمروں میں
- **استعمال کریں** وضاحتی نام جو واضح طور پر بتائیں کہ کیا ہوا
- **رکھیں** پیغام کے پے لوڈز سادہ اور مقصد تک محدود
- **دستاویزی شکل دیں** ٹیم کے اشتراک کے لیے اپنے پیغام کی اقسام کو

### 🔄 **تعلیمی جائزہ**
**ایونٹ پر مبنی آرکیٹیکچر کو سمجھنا**: مکمل نظام پر اپنی گرفت کی تصدیق کریں:
- ✅ pub/sub پیٹرن اجزا کے درمیان مضبوط انحصار کو کیسے روکتا ہے؟
- ✅ ایونٹ پر مبنی آرکیٹیکچر کے ساتھ نئی خصوصیات شامل کرنا زیادہ آسان کیوں ہے؟
- ✅ مواصلاتی عمل میں EventEmitter کیا کردار ادا کرتا ہے؟
- ✅ پیغام کے constants بگز کو کیسے روکتے اور دیکھ بھال کو کیسے آسان بناتے ہیں؟

**ڈیزائن چیلنج**: آپ pub/sub کے ذریعے گیم کے ان حالات کو کیسے سنبھالیں گے؟
1. **دشمن مر جاتا ہے**: اسکور اپ ڈیٹ کریں، آواز چلائیں، پاور اپ ظاہر کریں، اسے اسکرین سے ہٹائیں
2. **لیول مکمل**: موسیقی روکیں، UI دکھائیں، پیش رفت محفوظ کریں، اگلا لیول لوڈ کریں
3. **پاور اپ جمع کیا گیا**: صلاحیتیں بہتر بنائیں، UI اپ ڈیٹ کریں، اثر چلائیں، ٹائمر شروع کریں

**پیشہ ورانہ تعلق**: یہ پیٹرن ان جگہوں پر نظر آتا ہے:
- **فرنٹ اینڈ فریم ورکس**: React/Vue کے ایونٹ سسٹمز
- **بیک اینڈ سروسز**: مائیکرو سروس مواصلات
- **گیم انجنز**: Unity کا ایونٹ سسٹم
- **موبائل ڈیولپمنٹ**: iOS/Android کے نوٹیفکیشن سسٹمز

---

## GitHub Copilot ایجنٹ چیلنج 🚀

درج ذیل چیلنج مکمل کرنے کے لیے Agent موڈ استعمال کریں:

**تفصیل:** وراثت اور pub/sub پیٹرن دونوں استعمال کرتے ہوئے ایک سادہ گیم آبجیکٹ سسٹم بنائیں۔ آپ ایک بنیادی گیم نافذ کریں گے جس میں مختلف آبجیکٹس ایک دوسرے کے بارے میں براہِ راست جانے بغیر، ایونٹس کے ذریعے مواصلات کر سکیں۔

**پرامپٹ:** درج ذیل تقاضوں کے ساتھ JavaScript گیم سسٹم بنائیں: 1) x، y کوآرڈینیٹس اور type پراپرٹی والی بنیادی GameObject کلاس بنائیں۔ 2) GameObject کو بڑھانے والی Hero کلاس بنائیں، جو حرکت کر سکے۔ 3) GameObject کو بڑھانے والی Enemy کلاس بنائیں، جو ہیرو کا پیچھا کر سکے۔ 4) pub کے لیے EventEmitter کلاس نافذ کریں/sub پیٹرن۔ 5) ایونٹ سامعین ترتیب دیں تاکہ جب ہیرو حرکت کرے تو قریب کے دشمنوں کو 'HERO_MOVED' ایونٹ ملے اور وہ ہیرو کی طرف بڑھنے کے لیے اپنی پوزیشن اپ ڈیٹ کریں۔ آبجیکٹس کے درمیان مواصلات دکھانے کے لیے console.log بیانات شامل کریں۔

مزید جانیں [agent موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) کے بارے میں یہاں۔

## 🚀 چیلنج

غور کریں کہ pub-sub پیٹرن گیم آرکیٹیکچر کو کیسے بہتر بنا سکتا ہے۔ شناخت کریں کہ کن اجزا کو ایونٹس جاری کرنے چاہییں اور سسٹم کو کیسے ردعمل دینا چاہیے۔ گیم کا تصور بنائیں اور اس کے اجزا کے درمیان مواصلاتی پیٹرنز کا خاکہ تیار کریں۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://ff-quizzes.netlify.app/web/quiz/30)

## جائزہ اور خود مطالعہ

Pub/Sub کے بارے میں مزید جاننے کے لیے [اس کے بارے میں پڑھیں](https://learn.microsoft.com/azure/architecture/patterns/publisher-subscriber/?WT.mc_id=academic-77807-sagibbon)۔

### ⚡ **اگلے 5 منٹ میں آپ کیا کر سکتے ہیں**
- [ ] آن لائن کوئی بھی HTML5 گیم کھولیں اور DevTools استعمال کرکے اس کا کوڈ دیکھیں
- [ ] ایک سادہ HTML5 Canvas عنصر بنائیں اور ایک بنیادی شکل بنائیں
- [ ] ایک سادہ اینیمیشن لوپ بنانے کے لیے `setInterval` استعمال کرکے دیکھیں
- [ ] Canvas API کی دستاویزات دیکھیں اور ڈرائنگ کا کوئی طریقہ آزما کر دیکھیں

### 🎯 **اس ایک گھنٹے میں آپ کیا کر سکتے ہیں**
- [ ] سبق کے بعد کا کوئز مکمل کریں اور گیم ڈویلپمنٹ کے تصورات سمجھیں
- [ ] HTML، CSS، اور JavaScript فائلوں کے ساتھ اپنے گیم پروجیکٹ کا ڈھانچہ ترتیب دیں
- [ ] ایک بنیادی گیم لوپ بنائیں جو مسلسل اپ ڈیٹ اور رینڈر کرے
- [ ] کینوس پر اپنے پہلے گیم اسپرائٹس بنائیں
- [ ] تصاویر اور آوازوں کے لیے بنیادی اثاثہ لوڈنگ نافذ کریں

### 📅 **ایک ہفتے میں اپنی گیم کی تخلیق**
- [ ] تمام منصوبہ بند خصوصیات کے ساتھ مکمل خلائی گیم بنائیں
- [ ] نفیس گرافکس، صوتی اثرات، اور ہموار اینیمیشنز شامل کریں
- [ ] گیم کی حالتیں نافذ کریں (ابتدائی اسکرین، گیم پلے، گیم ختم)
- [ ] اسکورنگ سسٹم اور کھلاڑی کی پیش رفت کو ٹریک کرنے کا نظام بنائیں
- [ ] اپنی گیم کو مختلف آلات پر موافق اور قابلِ رسائی بنائیں
- [ ] اپنی گیم آن لائن شیئر کریں اور کھلاڑیوں سے آراء حاصل کریں

### 🌟 **ایک ماہ میں اپنی گیم ڈویلپمنٹ**
- [ ] مختلف اصناف اور میکینکس پر مبنی کئی گیمز بنائیں
- [ ] Phaser یا Three.js جیسا گیم ڈویلپمنٹ فریم ورک سیکھیں
- [ ] اوپن سورس گیم ڈویلپمنٹ پروجیکٹس میں تعاون کریں
- [ ] جدید گیم پروگرامنگ پیٹرنز اور آپٹیمائزیشن میں مہارت حاصل کریں
- [ ] اپنی گیم ڈویلپمنٹ کی مہارتیں دکھانے کے لیے پورٹ فولیو بنائیں
- [ ] گیم ڈویلپمنٹ اور انٹرایکٹو میڈیا میں دلچسپی رکھنے والے دوسروں کی رہنمائی کریں

## 🎯 گیم ڈویلپمنٹ میں مہارت حاصل کرنے کا آپ کا ٹائم لائن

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

### 🛠️ آپ کے گیم آرکیٹیکچر ٹول کٹ کا خلاصہ

یہ سبق مکمل کرنے کے بعد، اب آپ کے پاس یہ مہارتیں ہیں:
- **ڈیزائن پیٹرنز میں مہارت**: وراثت اور کمپوزیشن کے فوائد و نقصانات کی سمجھ
- **ایونٹ پر مبنی آرکیٹیکچر**: قابلِ توسیع مواصلات کے لیے Pub/Sub کا نفاذ
- **آبجیکٹ اورینٹڈ ڈیزائن**: کلاس کی درجہ بندیاں اور رویّے کی کمپوزیشن
- **جدید JavaScript**: فیکٹری فنکشنز، اسپریڈ سنٹیکس، اور ES6+ پیٹرنز
- **قابلِ توسیع آرکیٹیکچر**: ڈھیلا ربط اور ماڈیولر ڈیزائن کے اصول
- **گیم ڈویلپمنٹ کی بنیاد**: اینٹیٹی سسٹمز اور کمپوننٹ پیٹرنز
- **پیشہ ورانہ پیٹرنز**: کوڈ کی تنظیم کے لیے صنعت کے معیاری طریقے

**حقیقی دنیا میں اطلاق**: یہ پیٹرنز براہِ راست ان شعبوں میں کام آتے ہیں:
- **فرنٹ اینڈ فریم ورکس**: React/Vue کمپوننٹ آرکیٹیکچر اور اسٹیٹ مینجمنٹ
- **بیک اینڈ سروسز**: مائیکرو سروسز کا باہمی رابطہ اور ایونٹ پر مبنی سسٹمز
- **موبائل ڈویلپمنٹ**: iOS/Android ایپ آرکیٹیکچر اور نوٹیفکیشن سسٹمز
- **گیم انجنز**: Unity، Unreal، اور ویب پر مبنی گیم ڈویلپمنٹ
- **انٹرپرائز سافٹ ویئر**: ایونٹ سورسنگ اور تقسیم شدہ سسٹم ڈیزائن
- **API ڈیزائن**: RESTful سروسز اور ریئل ٹائم مواصلات

**حاصل کردہ پیشہ ورانہ مہارتیں**: اب آپ یہ کر سکتے ہیں:
- ثابت شدہ پیٹرنز استعمال کرکے قابلِ توسیع سافٹ ویئر آرکیٹیکچرز **ڈیزائن** کرنا
- پیچیدہ تعاملات سنبھالنے والے ایونٹ پر مبنی سسٹمز **نافذ** کرنا
- مختلف صورتِ حال کے لیے کوڈ کی تنظیم کی مناسب حکمتِ عملیاں **منتخب** کرنا
- ڈھیلے ربط والے سسٹمز کو مؤثر انداز میں **ڈی بگ** اور برقرار رکھنا
- صنعت کی معیاری اصطلاحات استعمال کرکے تکنیکی فیصلوں کے بارے میں **بات چیت** کرنا

**اگلا مرحلہ**: آپ ان پیٹرنز کو حقیقی گیم میں نافذ کرنے، گیم ڈویلپمنٹ کے جدید موضوعات دریافت کرنے، یا ان آرکیٹیکچرل تصورات کو ویب ایپلیکیشنز پر لاگو کرنے کے لیے تیار ہیں!

🌟 **کامیابی حاصل ہوئی**: آپ نے سافٹ ویئر آرکیٹیکچر کے بنیادی پیٹرنز میں مہارت حاصل کر لی ہے جو سادہ گیمز سے لے کر پیچیدہ انٹرپرائز سسٹمز تک ہر چیز کو طاقت دیتے ہیں!

## اسائنمنٹ

[ایک گیم کا خاکہ بنائیں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->