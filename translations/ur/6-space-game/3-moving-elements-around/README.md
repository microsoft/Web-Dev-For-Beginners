# اسپیس گیم بنائیں، حصہ 3: حرکت شامل کرنا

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

اپنے پسندیدہ گیمز کے بارے میں سوچیں—انہیں دل چسپ بنانے والی چیز صرف خوب صورت گرافکس نہیں، بلکہ ہر چیز کی حرکت اور آپ کے اعمال پر اس کا ردِعمل ہے۔ ابھی آپ کا اسپیس گیم ایک خوب صورت تصویر کی طرح ہے، لیکن اب ہم اس میں حرکت شامل کرنے والے ہیں جو اسے زندگی بخشے گی۔

جب NASA کے انجینئروں نے اپولو مشنز کے لیے رہنمائی کرنے والا کمپیوٹر پروگرام کیا، تو انہیں بھی اسی طرح کے چیلنج کا سامنا تھا: خلائی جہاز کو پائلٹ کے ان پٹ پر ردِعمل دینے کے ساتھ ساتھ خودکار طور پر راستے کی درستی کیسے برقرار رکھوائی جائے؟ آج ہم جو اصول سیکھیں گے وہ انہی تصورات کی بازگشت ہیں—کھلاڑی کے زیرِ اختیار حرکت کو خودکار نظام کے رویّوں کے ساتھ سنبھالنا۔

اس سبق میں آپ سیکھیں گے کہ خلائی جہازوں کو اسکرین پر کیسے رواں حرکت دینی ہے، کھلاڑی کے احکامات پر ردِعمل کیسے کروانا ہے، اور حرکت کے ہموار انداز کیسے بنانا ہیں۔ ہم ہر چیز کو قابلِ انتظام تصورات میں تقسیم کریں گے جو فطری طور پر ایک دوسرے کی بنیاد بنیں گے۔

آخر تک کھلاڑی اپنے ہیرو جہاز کو اسکرین پر اڑا رہے ہوں گے، جبکہ دشمن کے جہاز اوپر گشت کر رہے ہوں گے۔ اس سے بھی اہم بات یہ ہے کہ آپ گیم کی حرکت کے نظام کو چلانے والے بنیادی اصول سمجھ جائیں گے۔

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

## لیکچر سے پہلے کا کوئز

[لیکچر سے پہلے کا کوئز](https://ff-quizzes.netlify.app/web/quiz/33)

## گیم میں حرکت کو سمجھنا

گیمز میں جان تب آتی ہے جب چیزیں حرکت کرنے لگتی ہیں، اور بنیادی طور پر ایسا دو طریقوں سے ہوتا ہے:

- **کھلاڑی کے زیرِ اختیار حرکت**: جب آپ کوئی کلید دباتے ہیں یا ماؤس کلک کرتے ہیں، تو کوئی چیز حرکت کرتی ہے۔ یہ آپ اور گیم کی دنیا کے درمیان براہِ راست تعلق ہے۔
- **خودکار حرکت**: جب گیم خود چیزوں کو حرکت دینے کا فیصلہ کرتا ہے—جیسے وہ دشمن جہاز جنہیں اسکرین پر گشت کرنا ہوتا ہے، چاہے آپ کچھ کر رہے ہوں یا نہیں۔

کمپیوٹر اسکرین پر اشیا کو حرکت دینا آپ کے خیال سے زیادہ آسان ہے۔ ریاضی کی کلاس کے x اور y محدد یاد ہیں؟ یہاں ہم بالکل انہی کے ساتھ کام کر رہے ہیں۔ جب گلیلیو نے 1610 میں مشتری کے چاندوں کا سراغ لگایا، تو وہ بنیادی طور پر یہی کر رہے تھے—حرکت کے انداز سمجھنے کے لیے وقت کے ساتھ مقامات درج کرنا۔

اسکرین پر چیزوں کو حرکت دینا فلیپ بُک اینیمیشن بنانے جیسا ہے—آپ کو یہ تین آسان مراحل اپنانے ہوتے ہیں:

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

1. **مقام اپ ڈیٹ کریں** — تبدیل کریں کہ آپ کی شے کہاں ہونی چاہیے (مثلاً اسے 5 پکسل دائیں طرف لے جائیں)
2. **پرانا فریم مٹائیں** — اسکرین صاف کریں تاکہ ہر طرف بھوتوں جیسے نشانات نظر نہ آئیں
3. **نیا فریم بنائیں** — اپنی شے کو اس کے نئے مقام پر رکھیں

یہ کام کافی تیزی سے کریں، اور بس! آپ کو ہموار حرکت مل جائے گی جو کھلاڑیوں کو فطری محسوس ہوگی۔

کوڈ میں یہ کچھ یوں دکھائی دے سکتا ہے:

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

**یہ کوڈ کیا کرتا ہے:**
- **اپ ڈیٹ کرتا ہے** ہیرو کے x-محدّد کو 5 پکسل بڑھا کر اسے افقی طور پر حرکت دیتا ہے
- **صاف کرتا ہے** پچھلا فریم ہٹانے کے لیے پورا کینوس
- **بھرتا ہے** کینوس کو سیاہ پس منظر کے رنگ سے
- **دوبارہ بناتا ہے** ہیرو کی تصویر کو اس کے نئے مقام پر

✅ کیا آپ سوچ سکتے ہیں کہ ہر سیکنڈ میں کئی بار اپنے ہیرو کو دوبارہ بنانے سے کارکردگی پر اضافی بوجھ کیوں پڑ سکتا ہے؟ اس کے بارے میں پڑھیں [اس طریقے کے متبادل](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## کی بورڈ کے واقعات سنبھالیں

یہاں ہم کھلاڑی کے ان پٹ کو گیم کے عمل سے جوڑتے ہیں۔ جب کوئی لیزر چلانے کے لیے اسپیس بار دباتا ہے یا شہابیے سے بچنے کے لیے تیر والی کلید دباتا ہے، تو آپ کے گیم کو اس ان پٹ کا پتا لگا کر اس پر ردِعمل دینا ہوتا ہے۔

کی بورڈ کے واقعات ونڈو کی سطح پر ہوتے ہیں، یعنی آپ کے پورے براؤزر کی ونڈو ان کلیدوں کے دبنے کو سن رہی ہوتی ہے۔ دوسری طرف، ماؤس کلکس کو مخصوص عناصر سے منسلک کیا جا سکتا ہے (جیسے کسی بٹن پر کلک کرنا)۔ اپنے اسپیس گیم کے لیے، ہم کی بورڈ کے کنٹرولز پر توجہ دیں گے کیونکہ یہی کھلاڑیوں کو کلاسک آرکیڈ جیسا احساس دیتے ہیں۔

یہ مجھے یاد دلاتا ہے کہ 1800 کی دہائی میں ٹیلی گراف آپریٹروں کو بامعنی پیغامات میں تبدیل کرنے کے لیے مورس کوڈ کے ان پٹ کا ترجمہ کرنا پڑتا تھا—ہم بھی کچھ ایسا ہی کر رہے ہیں، یعنی کلید دبانے کو گیم کے احکامات میں تبدیل کر رہے ہیں۔

کسی واقعے کو سنبھالنے کے لیے آپ کو window کا `addEventListener()` طریقہ استعمال کرنا ہوتا ہے اور اسے دو ان پٹ پیرامیٹر دینے ہوتے ہیں۔ پہلا پیرامیٹر واقعے کا نام ہے، مثلاً `keyup`۔ دوسرا پیرامیٹر وہ فنکشن ہے جسے واقعہ پیش آنے کے نتیجے میں چلایا جانا چاہیے۔

یہ ایک مثال ہے:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**یہاں کیا ہو رہا ہے، اس کی وضاحت:**
- **سنتا ہے** پوری ونڈو میں کی بورڈ کے واقعات
- **حاصل کرتا ہے** واقعے کا آبجیکٹ، جس میں دبائی گئی کلید کے بارے میں معلومات ہوتی ہیں
- **جانچتا ہے** کہ دبائی گئی کلید کسی مخصوص کلید سے میل کھاتی ہے یا نہیں (اس صورت میں، اوپر کا تیر)
- **چلاتا ہے** شرط پوری ہونے پر کوڈ

کلید دبائے جانے کا پتا لگانے کے لیے آپ واقعات کی دو خصوصیات استعمال کر سکتے ہیں:

- `key` - یہ دبائی گئی کلید کی متنی نمائندگی ہے، مثلاً `'ArrowUp'`
- `keyCode` - یہ عددی نمائندگی ہے، مثلاً `37`، جو اس کے مطابق ہے `ArrowLeft`

✅ کلید کے واقعات میں ردوبدل گیم بنانے کے علاوہ بھی مفید ہے۔ آپ اس تکنیک کے اور کیا استعمال سوچ سکتے ہیں؟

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

### خاص کلیدیں: ایک ضروری بات!

کچھ کلیدوں کے ساتھ براؤزر کے پہلے سے طے شدہ رویّے ہوتے ہیں جو آپ کے گیم میں مداخلت کر سکتے ہیں۔ تیر والی کلیدیں صفحہ اسکرول کرتی ہیں اور اسپیس بار صفحے کو نیچے لے جاتی ہے—جب کوئی اپنا خلائی جہاز اڑانے کی کوشش کر رہا ہو تو آپ یہ رویّے نہیں چاہتے۔

ہم ان پہلے سے طے شدہ رویّوں کو روک سکتے ہیں اور اس کے بجائے گیم کو ان پٹ سنبھالنے دے سکتے ہیں۔ یہ اس بات سے ملتا جلتا ہے کہ ابتدائی کمپیوٹر پروگرامروں کو حسبِ ضرورت رویّے بنانے کے لیے سسٹم انٹرپٹس کو زیرِ اختیار کرنا پڑتا تھا—ہم بس یہ کام براؤزر کی سطح پر کر رہے ہیں۔ یہ طریقہ ہے:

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

**اس روک تھام والے کوڈ کو سمجھنا:**
- **جانچتا ہے** ان مخصوص کلیدوں کے کوڈز کو جو براؤزر کے ناپسندیدہ رویّے کا سبب بن سکتے ہیں
- **روکتا ہے** تیر والی کلیدوں اور اسپیس بار کے لیے براؤزر کے پہلے سے طے شدہ عمل کو
- **اجازت دیتا ہے** دوسری کلیدوں کو معمول کے مطابق کام کرنے کی
- **استعمال کرتا ہے** `e.preventDefault()` براؤزر کے اندرونی رویّے کو روکنے کے لیے

### 🔄 **تعلیمی جائزہ**
**واقعات کو سنبھالنے کی سمجھ**: خودکار حرکت پر جانے سے پہلے، یقینی بنائیں کہ آپ یہ کر سکتے ہیں:
- ✅ فرق کی وضاحت کریں `keydown` اور `keyup` واقعات کے درمیان
- ✅ سمجھیں کہ ہم براؤزر کے پہلے سے طے شدہ رویّوں کو کیوں روکتے ہیں
- ✅ بیان کریں کہ ایونٹ لسٹنرز صارف کے ان پٹ کو گیم کی منطق سے کیسے جوڑتے ہیں
- ✅ شناخت کریں کہ کون سی کلیدیں گیم کے کنٹرولز میں مداخلت کر سکتی ہیں

**فوری خود آزمائی**: اگر آپ تیر والی کلیدوں کے لیے پہلے سے طے شدہ رویّہ نہ روکیں تو کیا ہوگا؟
*جواب: براؤزر صفحہ اسکرول کرے گا، جس سے گیم کی حرکت میں خلل پڑے گا*

**واقعاتی نظام کی ساخت**: اب آپ یہ سمجھتے ہیں:
- **ونڈو کی سطح پر سننا**: براؤزر کی سطح پر واقعات حاصل کرنا
- **واقعے کے آبجیکٹ کی خصوصیات**: `key` متنی قدریں بمقابلہ `keyCode` اعداد
- **پہلے سے طے شدہ عمل روکنا**: براؤزر کے ناپسندیدہ رویّوں کو روکنا
- **مشروط منطق**: مخصوص کلیدوں کے امتزاج پر ردِعمل دینا

## گیم کی خودکار حرکت

اب ان اشیا کی بات کرتے ہیں جو کھلاڑی کے ان پٹ کے بغیر حرکت کرتی ہیں۔ دشمن جہازوں کے اسکرین پر تیرنے، سیدھی سمت میں اڑتی گولیوں، یا پس منظر میں آہستہ آہستہ سرکتے بادلوں کے بارے میں سوچیں۔ یہ خودکار حرکت آپ کی گیم کی دنیا کو اس وقت بھی زندہ محسوس کرواتی ہے جب کوئی کنٹرولز کو ہاتھ نہیں لگا رہا ہوتا۔

ہم جاوا اسکرپٹ کے اندرونی ٹائمرز کو باقاعدہ وقفوں سے مقامات اپ ڈیٹ کرنے کے لیے استعمال کرتے ہیں۔ یہ تصور پینڈولم والی گھڑیوں کے کام کرنے سے ملتا جلتا ہے—ایک باقاعدہ طریقۂ کار جو مقررہ وقت پر مسلسل اعمال شروع کرتا ہے۔ یہ کتنا آسان ہو سکتا ہے، دیکھیے:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**یہ حرکت کا کوڈ کیا کرتا ہے:**
- **بناتا ہے** ایک ٹائمر جو ہر 100 ملی سیکنڈ بعد چلتا ہے
- **اپ ڈیٹ کرتا ہے** ہر بار دشمن کے y-محدّد کو 10 پکسل بڑھا کر
- **محفوظ کرتا ہے** وقفے کی شناختی قدر، تاکہ ضرورت پڑنے پر ہم اسے بعد میں روک سکیں
- **حرکت دیتا ہے** دشمن کو خودکار طور پر اسکرین پر نیچے کی طرف

## گیم لوپ

یہ وہ تصور ہے جو سب چیزوں کو جوڑتا ہے—گیم لوپ۔ اگر آپ کا گیم ایک فلم ہوتا، تو گیم لوپ فلم پروجیکٹر کی طرح ہوتا، جو ایک کے بعد ایک فریم اتنی تیزی سے دکھاتا ہے کہ ہر چیز ہموار حرکت کرتی ہوئی نظر آتی ہے۔

ہر گیم میں پس منظر میں ایسا ایک لوپ چل رہا ہوتا ہے۔ یہ ایک فنکشن ہے جو گیم کی تمام اشیا کو اپ ڈیٹ کرتا ہے، اسکرین دوبارہ بناتا ہے، اور اس عمل کو مسلسل دہراتا ہے۔ یہ آپ کے ہیرو، تمام دشمنوں، ادھر ادھر اڑتی لیزروں—یعنی گیم کی پوری حالت—کا حساب رکھتا ہے۔

یہ تصور مجھے یاد دلاتا ہے کہ والٹ ڈزنی جیسے ابتدائی فلمی اینیمیٹروں کو حرکت کا تاثر پیدا کرنے کے لیے کرداروں کو فریم بہ فریم دوبارہ بنانا پڑتا تھا۔ ہم بھی یہی کر رہے ہیں، بس پنسلوں کی بجائے کوڈ سے۔

کوڈ میں گیم لوپ عموماً کچھ اس طرح دکھائی دے سکتا ہے:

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

**گیم لوپ کی ساخت کو سمجھنا:**
- **صاف کرتا ہے** پچھلا فریم ہٹانے کے لیے پورا کینوس
- **بھرتا ہے** پس منظر کو ایک ٹھوس رنگ سے
- **بناتا ہے** تمام گیم اشیا کو ان کے موجودہ مقامات پر
- **دہراتا ہے** ہموار اینیمیشن بنانے کے لیے یہ عمل ہر 200 ملی سیکنڈ بعد
- **سنبھالتا ہے** وقفے کے وقت کو قابو میں رکھ کر فریم ریٹ کو

## اسپیس گیم کو جاری رکھنا

اب ہم پہلے بنائے ہوئے ساکن منظر میں حرکت شامل کریں گے۔ ہم اسے ایک اسکرین شاٹ سے ایک متعامل تجربے میں بدلنے جا رہے ہیں۔ ہم ہر مرحلے پر کام کریں گے تاکہ ہر حصہ پچھلے حصے کی بنیاد پر بنے۔

پچھلے سبق میں جہاں کام چھوڑا تھا، وہاں سے کوڈ حاصل کریں (یا اگر آپ نئے سرے سے شروع کرنا چاہتے ہیں تو [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) فولڈر میں موجود کوڈ سے آغاز کریں).

**آج ہم یہ بنا رہے ہیں:**
- **ہیرو کے کنٹرولز**: تیر والی کلیدوں سے آپ اپنا خلائی جہاز اسکرین پر اڑا سکیں گے
- **دشمن کی حرکت**: وہ خلائی مخلوق کے جہاز اپنی پیش قدمی شروع کریں گے

آئیے ان خصوصیات کو نافذ کرنا شروع کریں۔

## تجویز کردہ مراحل

وہ فائلیں تلاش کریں جو آپ کے لیے بنائی گئی ہیں، `your-work` ذیلی فولڈر میں۔ اس میں درج ذیل چیزیں ہونی چاہئیں:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

آپ اپنے پروجیکٹ کو `your-work` فولڈر میں یہ ٹائپ کر کے شروع کریں:

```bash
cd your-work
npm start
```

**یہ کمانڈ کیا کرتی ہے:**
- **منتقل ہوتی ہے** آپ کی پروجیکٹ ڈائریکٹری میں
- **شروع کرتی ہے** پتے پر ایک HTTP Server `http://localhost:5000`
- **فراہم کرتی ہے** آپ کی گیم کی فائلیں تاکہ آپ انہیں براؤزر میں آزما سکیں

مندرجہ بالا کمانڈ پتے پر ایک HTTP Server شروع کرے گی `http://localhost:5000`. براؤزر کھولیں اور وہ پتہ درج کریں؛ ابھی اسے ہیرو اور تمام دشمن دکھانے چاہئیں، لیکن ابھی کچھ حرکت نہیں کر رہا!

### کوڈ شامل کریں

1. **مخصوص آبجیکٹس شامل کریں** کے لیے `hero`, `enemy` اور `game object`۔ ان میں یہ خصوصیات ہونی چاہئیں `x` اور `y` خصوصیات۔ اگر ضرورت ہو تو [وراثت اور مرکب سازی کے تعارف](../1-introduction/README.md) کا دوبارہ مطالعہ کریں۔

   *اشارہ* `game object` وہ ہونا چاہیے جس میں `x` اور `y` اور خود کو کینوس پر بنانے کی صلاحیت ہو۔

   > **مشورہ**: ایک نیا `GameObject` کلاس شامل کرنے سے شروع کریں، جس کا کنسٹرکٹر نیچے دکھائے گئے طریقے سے متعین ہو، پھر اسے کینوس پر بنائیں:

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

    **اس بنیادی کلاس کو سمجھنا:**
    - **متعین کرتی ہے** وہ مشترکہ خصوصیات جو تمام گیم آبجیکٹس میں ہوتی ہیں (مقام، سائز، تصویر)
    - **شامل کرتی ہے** ایک `dead` جھنڈا جو یہ معلوم رکھنے کے لیے ہے کہ آیا آبجیکٹ کو ہٹا دینا چاہیے
    - **فراہم کرتی ہے** ایک `draw()` طریقہ جو آبجیکٹ کو کینوس پر بناتا ہے
    - **مقرر کرتی ہے** تمام خصوصیات کے لیے طے شدہ قدریں جنہیں ذیلی کلاسیں بدل سکتی ہیں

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

    اب اس `GameObject` کو بڑھا کر `Hero` اور `Enemy`:
    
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

    **ان کلاسوں کے اہم تصورات:**
    - **وراثت میں لیتی ہے** سے `GameObject` استعمال کرتے ہوئے `extends` کلیدی لفظ
    - **چلاتی ہے** کے ساتھ والد کلاس کے کنسٹرکٹر کو `super(x, y)`
    - **مقرر کرتی ہے** ہر قسم کے آبجیکٹ کے لیے مخصوص ابعاد اور خصوصیات
    - **نافذ کرتی ہے** استعمال کرتے ہوئے دشمنوں کی خودکار حرکت `setInterval()`

2. **کلید کے واقعات کے ہینڈلرز شامل کریں** کلیدوں سے نیویگیشن سنبھالنے کے لیے (ہیرو کو اوپر لے جائیں/نیچے، بائیں/دائیں)

   *یاد رکھیں* یہ کارتیسی نظام ہے، اوپر بائیں کونا `0,0`ہے۔ یہ کوڈ بھی شامل کرنا یاد رکھیں تاکہ روکا جا سکے *پہلے سے طے شدہ رویّے کو*

   > **مشورہ**: اپنا `onKeyDown` فنکشن بنائیں اور اسے window سے منسلک کریں:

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
    
   **یہ ایونٹ ہینڈلر کیا کرتا ہے:**
   - **سنتا ہے** پوری ونڈو میں keydown واقعات کے لیے
   - **درج کرتا ہے** کلید کا کوڈ تاکہ آپ جانچ سکیں کہ کون سی کلیدیں دبائی جا رہی ہیں
   - **روکتا ہے** تیر والی کلیدوں اور اسپیس بار کے لیے براؤزر کے پہلے سے طے شدہ رویّے کو
   - **اجازت دیتا ہے** دوسری کلیدوں کو معمول کے مطابق کام کرنے کی
   
   اس مرحلے پر اپنے براؤزر کا کنسول دیکھیں، اور درج ہونے والی کلیدوں کو دیکھتے رہیں۔ 

3. **نافذ کریں** کو [پب سب پیٹرن](../README.md)، یہ اگلے حصوں پر کام کرتے ہوئے آپ کے کوڈ کو صاف ستھرا رکھے گا۔

   پبلش سبسکرائب پیٹرن، واقعات کا پتا لگانے اور انہیں سنبھالنے کو الگ کر کے آپ کے کوڈ کو منظم کرنے میں مدد کرتا ہے۔ اس سے آپ کا کوڈ زیادہ ماڈیولر اور برقرار رکھنے میں آسان ہو جاتا ہے۔

   یہ آخری حصہ کرنے کے لیے، آپ یہ کر سکتے ہیں:

   1. **ایک ایونٹ لسٹنر شامل کریں** window پر:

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

   **یہ واقعاتی نظام کیا کرتا ہے:**
   - **شناخت کرتا ہے** کی بورڈ ان پٹ کو، اور اسے حسبِ ضرورت گیم واقعات میں تبدیل کرتا ہے
   - **الگ کرتا ہے** ان پٹ کی شناخت کو گیم کی منطق سے
   - **بناتا ہے** گیم کے کوڈ کو متاثر کیے بغیر بعد میں کنٹرولز بدلنا آسان
   - **اجازت دیتا ہے** ایک ہی ان پٹ پر متعدد نظاموں کو ردِعمل دینے کی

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

   2. **ایک EventEmitter کلاس بنائیں** پیغامات شائع کرنے اور ان کی رکنیت لینے کے لیے:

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

   3. **کانسٹنٹس شامل کریں** اور EventEmitter ترتیب دیں:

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

   **سیٹ اپ کو سمجھنا:**
   - **متعین کرتا ہے** غلطیوں سے بچنے اور ری فیکٹرنگ آسان بنانے کے لیے پیغام کے مستقل نام
   - **اعلان کرتا ہے** تصاویر، کینوس کے سیاق و سباق، اور گیم کی حالت کے لیے متغیرات
   - **بناتا ہے** pub-sub نظام کے لیے ایک عالمی ایونٹ ایمیٹر
   - **ابتدا کرتا ہے** تمام گیم آبجیکٹس رکھنے کے لیے ایک ارے

   4. **گیم کو شروع کریں**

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

4. **گیم لوپ سیٹ اپ کریں**

   اس فنکشن کو ری فیکٹر کریں `window.onload` تاکہ گیم کو شروع کیا جا سکے اور مناسب وقفے سے گیم لوپ ترتیب دیا جا سکے۔ آپ ایک لیزر بیم بھی شامل کریں گے:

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

   **گیم سیٹ اپ کو سمجھنا:**
   - **انتظار کرتا ہے** شروع ہونے سے پہلے صفحہ مکمل طور پر لوڈ ہو جائے
   - **حاصل کرتا ہے** کینوس عنصر اور اس کا 2D رینڈرنگ سیاق و سباق
   - **لوڈ کرتا ہے** تمام تصویری اثاثے غیر ہم وقتی طور پر، استعمال کرتے ہوئے `await`
   - **شروع کرتا ہے** گیم لوپ کو ہر 100 ملی سیکنڈ کے وقفے سے چلانا (10 FPS)
   - **صاف کرتا ہے** اور ہر فریم میں پوری اسکرین دوبارہ بناتا ہے

5. **کوڈ شامل کریں** تاکہ دشمن ایک مخصوص وقفے سے حرکت کریں

    اس فنکشن کو ری فیکٹر کریں `createEnemies()` تاکہ دشمن بنائے جائیں اور انہیں نئی gameObjects کلاس میں شامل کیا جائے:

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

    **دشمن بنانے کا عمل کیا کرتا ہے:**
    - **حساب لگاتا ہے** اسکرین کے درمیان دشمنوں کو رکھنے کے لیے ان کی پوزیشنوں کا
    - **بناتا ہے** نیسٹڈ لوپس استعمال کرتے ہوئے دشمنوں کی ایک گرڈ
    - **تفویض کرتا ہے** ہر دشمن آبجیکٹ کو دشمن کی تصویر
    - **شامل کرتا ہے** ہر دشمن کو عالمی گیم آبجیکٹس ارے میں
    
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

    **ہیرو بنانے کا عمل کیا کرتا ہے:**
    - **رکھتا ہے** ہیرو کو اسکرین کے نچلے حصے کے درمیان میں
    - **تفویض کرتا ہے** ہیرو آبجیکٹ کو ہیرو کی تصویر
    - **شامل کرتا ہے** ہیرو کو رینڈرنگ کے لیے گیم آبجیکٹس ارے میں

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **ڈرا کرنے والے فنکشن کو سمجھنا:**
    - **گزر کر جاتا ہے** ارے میں موجود تمام گیم آبجیکٹس پر
    - **کال کرتا ہے** اس `draw()` طریقے کو ہر آبجیکٹ پر
    - **فراہم کرتا ہے** کینوس کا سیاق و سباق تاکہ آبجیکٹس خود کو رینڈر کر سکیں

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

## GitHub Copilot ایجنٹ چیلنج 🚀

یہ ایک چیلنج ہے جو آپ کے گیم کو مزید نکھارے گا: حدود اور ہموار کنٹرولز شامل کرنا۔ فی الحال، آپ کا ہیرو اسکرین سے باہر اڑ سکتا ہے، اور حرکت جھٹکے دار محسوس ہو سکتی ہے۔

**آپ کا مشن:** اسکرین کی حدود اور رواں حرکت نافذ کرکے اپنے خلائی جہاز کو زیادہ حقیقت پسندانہ بنائیں۔ یہ اس بات سے ملتا جلتا ہے کہ NASA کے پرواز کنٹرول نظام خلائی جہاز کو محفوظ عملی حدود سے تجاوز کرنے سے کیسے روکتے ہیں۔

**یہ چیزیں بنائیں:** ایسا نظام بنائیں جو آپ کے ہیرو خلائی جہاز کو اسکرین کے اندر رکھے، اور کنٹرولز کو ہموار بنائیں۔ جب کھلاڑی تیر والی کلید دبائے رکھیں، تو جہاز کو الگ الگ قدموں میں حرکت کرنے کے بجائے مسلسل پھسلتے ہوئے آگے بڑھنا چاہیے۔ جہاز کے اسکرین کی حدود تک پہنچنے پر بصری ردِعمل شامل کرنے پر غور کریں—مثلاً کھیل کے میدان کے کنارے کی نشاندہی کرنے والا ہلکا سا اثر۔

مزید جانیں [ایجنٹ موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) یہاں۔

## 🚀 چیلنج

جیسے جیسے پروجیکٹس بڑھتے ہیں، کوڈ کی تنظیم زیادہ سے زیادہ اہم ہوتی جاتی ہے۔ شاید آپ نے محسوس کیا ہو کہ آپ کی فائل میں فنکشنز، متغیرات اور کلاسز سب ایک ساتھ بھر گئے ہیں۔ یہ مجھے اس بات کی یاد دلاتا ہے کہ اپولو مشن کے کوڈ کو منظم کرنے والے انجینئروں کو واضح اور قابلِ دیکھ بھال نظام بنانے پڑے تھے جن پر متعدد ٹیمیں بیک وقت کام کر سکتی تھیں۔

**آپ کا مشن:**
ایک سافٹ ویئر آرکیٹیکٹ کی طرح سوچیں۔ آپ اپنے کوڈ کو کیسے منظم کریں گے تاکہ چھ ماہ بعد (آپ یا آپ کا کوئی ساتھی) سمجھ سکے کہ کیا ہو رہا ہے؟ چاہے فی الحال سب کچھ ایک ہی فائل میں رہے، آپ بہتر تنظیم بنا سکتے ہیں:

- **متعلقہ فنکشنز کو گروپ کرنا** واضح تبصراتی سرخیوں کے ساتھ
- **ذمہ داریوں کو الگ رکھنا** — گیم کی منطق کو رینڈرنگ سے الگ رکھیں
- **یکساں نام رکھنے کے** طریقے، متغیرات اور فنکشنز کے لیے
- **ماڈیولز بنانا** یا اپنے گیم کے مختلف پہلوؤں کو منظم کرنے کے لیے نیم اسپیسز
- **دستاویزات شامل کرنا** جو ہر اہم حصے کا مقصد واضح کریں

**غور و فکر کے سوالات:**
- جب آپ اپنے کوڈ پر واپس آتے ہیں تو اس کے کون سے حصے سمجھنا سب سے مشکل ہوتے ہیں؟
- آپ اپنے کوڈ کو کیسے منظم کر سکتے ہیں تاکہ کسی اور کے لیے اس میں تعاون کرنا آسان ہو؟
- اگر آپ پاور اپس یا مختلف قسم کے دشمن جیسی نئی خصوصیات شامل کرنا چاہیں تو کیا ہوگا؟

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://ff-quizzes.netlify.app/web/quiz/34)

## جائزہ اور خود مطالعہ

ہم نے سب کچھ ابتدا سے بنایا ہے، جو سیکھنے کے لیے شاندار ہے، لیکن ایک چھوٹا سا راز یہ ہے کہ JavaScript کے کچھ حیرت انگیز فریم ورکس دستیاب ہیں جو بہت سا بھاری کام سنبھال سکتے ہیں۔ جب آپ ہماری زیرِ بحث بنیادی باتوں سے مطمئن ہو جائیں، تو یہ دیکھنا فائدہ مند ہوگا کہ کیا کچھ دستیاب ہے [دستیاب چیزوں کو کھنگالیں](https://github.com/collections/javascript-game-engines).

فریم ورکس کو ایسے سمجھیں جیسے ہر آلہ خود بنانے کے بجائے آپ کے پاس پوری طرح بھرا ہوا ٹول باکس ہو۔ یہ کوڈ کی تنظیم کے اُن بہت سے مسائل کو حل کر سکتے ہیں جن پر ہم نے بات کی، اور ایسی خصوصیات بھی فراہم کرتے ہیں جنہیں خود بنانے میں کئی ہفتے لگ سکتے ہیں۔

**وہ چیزیں جنہیں کھنگالنا مفید ہے:**
- گیم انجن کوڈ کو کیسے منظم کرتے ہیں—ان کے ذہین طریقے آپ کو حیران کر دیں گے
- کینوس گیمز کو نہایت ہموار چلانے کے لیے کارکردگی کے طریقے  
- جدید JavaScript خصوصیات جو آپ کے کوڈ کو زیادہ صاف اور قابلِ دیکھ بھال بنا سکتی ہیں
- گیم آبجیکٹس اور ان کے باہمی تعلقات کو منظم کرنے کے مختلف طریقے

## 🎯 گیم اینیمیشن میں مہارت حاصل کرنے کا آپ کا منصوبہ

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

### 🛠️ گیم ڈیولپمنٹ ٹول کٹ کا خلاصہ

اس سبق کو مکمل کرنے کے بعد، آپ اب ان چیزوں میں مہارت حاصل کر چکے ہیں:
- **اینیمیشن کے اصول**: فریم پر مبنی حرکت اور ہموار تبدیلیاں
- **ایونٹ پر مبنی پروگرامنگ**: مناسب ایونٹ مینجمنٹ کے ساتھ کی بورڈ اِن پٹ سنبھالنا
- **آبجیکٹ اورینٹڈ ڈیزائن**: وراثت کے سلسلے اور پولیمارفک انٹرفیسز
- **ابلاغ کے طریقے**: Pub/قابلِ دیکھ بھال کوڈ کے لیے sub آرکیٹیکچر
- **گیم لوپ آرکیٹیکچر**: ریئل ٹائم اپ ڈیٹ اور رینڈرنگ کے ادوار
- **اِن پٹ سسٹمز**: ڈیفالٹ رویے کو روکنے کے ساتھ صارف کے کنٹرول کی میپنگ
- **اثاثوں کا انتظام**: اسپرائٹ لوڈنگ اور مؤثر رینڈرنگ کی تکنیکیں

### ⚡ **اگلے 5 منٹ میں آپ کیا کر سکتے ہیں**
- [ ] براؤزر کنسول کھولیں اور آزمائیں `addEventListener('keydown', console.log)` کہ کی بورڈ ایونٹس کیسے دیکھے جاتے ہیں
- [ ] ایک سادہ div عنصر بنائیں اور تیر والی کلیدوں سے اسے حرکت دیں
- [ ] تجربہ کریں `setInterval` مسلسل حرکت پیدا کرنے کے لیے
- [ ] ڈیفالٹ رویے کو روکنے کی کوشش کریں، استعمال کرتے ہوئے `event.preventDefault()`

### 🎯 **اس ایک گھنٹے میں آپ کیا کر سکتے ہیں**
- [ ] سبق کے بعد کا کوئز مکمل کریں اور ایونٹ پر مبنی پروگرامنگ سمجھیں
- [ ] مکمل کی بورڈ کنٹرولز کے ساتھ حرکت کرتا ہوا ہیرو خلائی جہاز بنائیں
- [ ] دشمنوں کی ہموار حرکتی ترتیب نافذ کریں
- [ ] گیم آبجیکٹس کو اسکرین سے باہر جانے سے روکنے کے لیے حدود شامل کریں
- [ ] گیم آبجیکٹس کے درمیان تصادم کا بنیادی پتا لگانے کا نظام بنائیں

### 📅 **اینیمیشن کے سفر کا ایک ہفتہ**
- [ ] نفیس حرکت اور تعاملات کے ساتھ مکمل خلائی گیم بنائیں
- [ ] منحنی راستوں، ایکسلریشن اور طبیعیات جیسے جدید حرکتی طریقے شامل کریں
- [ ] ہموار تبدیلیاں اور ایزنگ فنکشنز نافذ کریں
- [ ] پارٹیکل اثرات اور بصری ردِعمل کے نظام بنائیں
- [ ] ہموار 60fps گیم پلے کے لیے گیم کی کارکردگی بہتر بنائیں
- [ ] موبائل ٹچ کنٹرولز اور ریسپانسیو ڈیزائن شامل کریں

### 🌟 **انٹرایکٹو ڈیولپمنٹ کا ایک ماہ**
- [ ] جدید اینیمیشن سسٹمز کے ساتھ پیچیدہ انٹرایکٹو ایپلی کیشنز بنائیں
- [ ] GSAP جیسی اینیمیشن لائبریریاں سیکھیں یا اپنا اینیمیشن انجن بنائیں
- [ ] اوپن سورس گیم ڈیولپمنٹ اور اینیمیشن پروجیکٹس میں تعاون کریں
- [ ] گرافکس پر زیادہ بوجھ والی ایپلی کیشنز کے لیے کارکردگی کی بہتری میں مہارت حاصل کریں
- [ ] گیم ڈیولپمنٹ اور اینیمیشن کے بارے میں تعلیمی مواد بنائیں
- [ ] جدید انٹرایکٹو پروگرامنگ کی مہارتیں دکھانے والا پورٹ فولیو بنائیں

**حقیقی دنیا میں استعمال**: آپ کی گیم اینیمیشن کی مہارتیں براہِ راست ان کاموں میں استعمال ہوتی ہیں:
- **انٹرایکٹو ویب ایپلی کیشنز**: متحرک ڈیش بورڈز اور ریئل ٹائم انٹرفیسز
- **ڈیٹا کی بصری نمائندگی**: اینیمیٹڈ چارٹس اور انٹرایکٹو گرافکس
- **تعلیمی سافٹ ویئر**: انٹرایکٹو سیمولیشنز اور سیکھنے کے ٹولز
- **موبائل ڈیولپمنٹ**: ٹچ پر مبنی گیمز اور اشاروں کو سنبھالنا
- **ڈیسک ٹاپ ایپلی کیشنز**: ہموار اینیمیشنز والی Electron ایپس
- **ویب اینیمیشنز**: CSS اور JavaScript کی اینیمیشن لائبریریاں

**حاصل کردہ پیشہ ورانہ مہارتیں**: اب آپ یہ کر سکتے ہیں:
- **آرکیٹیکٹ کریں** ایونٹ پر مبنی ایسے نظام جو پیچیدگی کے ساتھ وسعت اختیار کریں
- **نافذ کریں** ریاضیاتی اصولوں کا استعمال کرتے ہوئے ہموار اینیمیشنز
- **ڈیبگ کریں** براؤزر کے ڈیولپر ٹولز استعمال کرتے ہوئے پیچیدہ تعاملاتی نظام
- **بہتر بنائیں** مختلف آلات اور براؤزرز کے لیے گیم کی کارکردگی
- **ڈیزائن کریں** آزمودہ طریقوں کے ساتھ قابلِ دیکھ بھال کوڈ کے ڈھانچے

**گیم ڈیولپمنٹ کے جن تصورات میں مہارت حاصل ہوئی**:
- **فریم ریٹ کا انتظام**: FPS اور ٹائمنگ کنٹرولز کو سمجھنا
- **اِن پٹ کو سنبھالنا**: کثیر پلیٹ فارم کی بورڈ اور ایونٹ سسٹمز
- **آبجیکٹ کا لائف سائیکل**: تخلیق، اپ ڈیٹ اور تلفی کے طریقے
- **حالت کی ہم وقتی**: فریمز کے دوران گیم کی حالت کو یکساں رکھنا
- **ایونٹ آرکیٹیکچر**: گیم سسٹمز کے درمیان غیر مربوط ابلاغ

**اگلا مرحلہ**: اب آپ تصادم کا پتا لگانے، اسکورنگ سسٹمز، صوتی اثرات شامل کرنے یا Phaser یا Three.js جیسے جدید گیم فریم ورکس دریافت کرنے کے لیے تیار ہیں!

🌟 **کامیابی حاصل ہوئی**: آپ نے پیشہ ورانہ آرکیٹیکچر کے طریقوں کے ساتھ ایک مکمل انٹرایکٹو گیم سسٹم بنایا ہے!

## اسائنمنٹ

[اپنے کوڈ پر تبصرے لکھیں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->