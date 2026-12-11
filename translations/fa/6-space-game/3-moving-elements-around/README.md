# ساخت بازی فضایی، بخش ۳: افزودن حرکت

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

به بازی‌های موردعلاقه‌تان فکر کنید؛ چیزی که آن‌ها را جذاب می‌کند فقط گرافیک زیبا نیست، بلکه نحوهٔ حرکت همه‌چیز و واکنش آن به کارهای شماست. در حال حاضر، بازی فضایی شما مثل یک نقاشی زیباست، اما قرار است حرکتی به آن اضافه کنیم که زنده‌اش کند.

وقتی مهندسان ناسا رایانهٔ راهنمای مأموریت‌های آپولو را برنامه‌نویسی کردند، با چالش مشابهی روبه‌رو شدند: چطور می‌توان فضاپیما را واداشت که به ورودی خلبان پاسخ دهد و هم‌زمان اصلاح مسیر را به‌طور خودکار انجام دهد؟ اصولی که امروز یاد می‌گیریم، بازتاب همان مفاهیم هستند؛ مدیریت حرکت تحت کنترل بازیکن در کنار رفتارهای خودکار سیستم.

در این درس یاد می‌گیرید چطور سفینه‌ها را روی صفحه به حرکت درآورید، به فرمان‌های بازیکن پاسخ دهید و الگوهای حرکتی روان ایجاد کنید. همه‌چیز را به مفاهیم قابل‌مدیریتی تقسیم می‌کنیم که به‌طور طبیعی روی هم بنا می‌شوند.

در پایان، بازیکنان می‌توانند سفینهٔ قهرمان خود را روی صفحه به پرواز درآورند، درحالی‌که سفینه‌های دشمن در بالای صفحه گشت‌زنی می‌کنند. مهم‌تر از آن، اصول اصلی سیستم‌های حرکتی بازی را درک خواهید کرد.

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

## آزمون پیش از درس

[آزمون پیش از درس](https://ff-quizzes.netlify.app/web/quiz/33)

## درک حرکت در بازی

بازی‌ها زمانی جان می‌گیرند که چیزها شروع به حرکت می‌کنند و اساساً این اتفاق به دو روش رخ می‌دهد:

- **حرکت تحت کنترل بازیکن**: وقتی کلیدی را فشار می‌دهید یا با ماوس کلیک می‌کنید، چیزی حرکت می‌کند. این همان ارتباط مستقیم میان شما و دنیای بازی‌تان است.
- **حرکت خودکار**: وقتی خود بازی تصمیم می‌گیرد چیزی را حرکت دهد؛ مثلاً سفینه‌های دشمن که باید در صفحه گشت‌زنی کنند، چه شما کاری انجام دهید و چه ندهید.

حرکت‌دادن اشیا روی صفحهٔ رایانه ساده‌تر از چیزی است که فکر می‌کنید. مختصات x و y را از کلاس ریاضی به یاد دارید؟ دقیقاً با همین‌ها سروکار داریم. وقتی گالیله در سال ۱۶۱۰ حرکت قمرهای مشتری را دنبال کرد، در اصل همین کار را انجام می‌داد؛ ثبت موقعیت‌ها در گذر زمان برای درک الگوهای حرکت.

حرکت‌دادن اشیا روی صفحه مثل ساختن یک پویانمایی ورق‌زدنی است؛ باید این سه گام ساده را دنبال کنید:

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

1. **موقعیت را به‌روزرسانی کنید** – محل جدید شیء را مشخص کنید (مثلاً آن را ۵ پیکسل به راست ببرید)
2. **قاب قبلی را پاک کنید** – صفحه را پاک کنید تا ردهای شبح‌مانند همه‌جا دیده نشوند
3. **قاب جدید را رسم کنید** – شیء را در موقعیت جدیدش قرار دهید

این کار را به‌اندازهٔ کافی سریع انجام دهید و تمام! حرکتی روان خواهید داشت که برای بازیکنان طبیعی به نظر می‌رسد.

این کار در کد می‌تواند چنین شکلی داشته باشد:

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

**این کد چه کاری انجام می‌دهد:**
- **مختصات x قهرمان را** ۵ پیکسل به‌روزرسانی می‌کند تا آن را به‌صورت افقی حرکت دهد
- **پاک می‌کند** تمام ناحیهٔ بوم را تا قاب قبلی حذف شود
- **پر می‌کند** بوم را با رنگ پس‌زمینهٔ سیاه
- **دوباره رسم می‌کند** تصویر قهرمان را در موقعیت جدیدش

✅ می‌توانید دلیلی را تصور کنید که چرا رسم دوبارهٔ قهرمان در هر ثانیه چندین بار ممکن است هزینهٔ عملکردی داشته باشد؟ دربارهٔ [جایگزین‌های این الگو بخوانید](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## رسیدگی به رویدادهای صفحه‌کلید

اینجا ورودی بازیکن را به کنش‌های بازی پیوند می‌دهیم. وقتی کسی برای شلیک لیزر کلید فاصله را می‌زند یا برای جاخالی‌دادن از یک سیارک کلید جهت را فشار می‌دهد، بازی شما باید آن ورودی را تشخیص دهد و به آن پاسخ دهد.

رویدادهای صفحه‌کلید در سطح پنجره رخ می‌دهند؛ یعنی کل پنجرهٔ مرورگر شما در انتظار این فشردن کلیدهاست. از طرف دیگر، کلیک‌های ماوس را می‌توان به عناصر مشخصی پیوند داد (مثل کلیک‌کردن روی یک دکمه). در بازی فضایی‌مان روی کنترل‌های صفحه‌کلید تمرکز می‌کنیم، چون همان حس کلاسیک بازی‌های آرکید را به بازیکنان می‌دهد.

این موضوع مرا به یاد اپراتورهای تلگراف در قرن نوزدهم می‌اندازد که باید ورودی کد مورس را به پیام‌هایی معنادار تبدیل می‌کردند؛ ما هم کاری مشابه انجام می‌دهیم و فشردن کلیدها را به فرمان‌های بازی تبدیل می‌کنیم.

برای رسیدگی به یک رویداد، باید از `addEventListener()` متد پنجره استفاده کنید و دو پارامتر ورودی به آن بدهید. پارامتر اول نام رویداد است؛ برای مثال `keyup`. پارامتر دوم تابعی است که در نتیجهٔ رخ‌دادن رویداد فراخوانی می‌شود.

یک نمونه:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**شرح کاری که اینجا انجام می‌شود:**
- **گوش می‌دهد** به رویدادهای صفحه‌کلید در کل پنجره
- **ثبت می‌کند** شیء رویداد را که شامل اطلاعاتی دربارهٔ کلید فشرده‌شده است
- **بررسی می‌کند** که آیا کلید فشرده‌شده با کلیدی مشخص مطابقت دارد یا نه (در اینجا، کلید جهت بالا)
- **اجرا می‌کند** کد را وقتی شرط برقرار باشد

برای رویدادهای کلید، دو ویژگی در رویداد وجود دارد که می‌توانید با استفاده از آن‌ها ببینید کدام کلید فشرده شده است:

- `key` - این مقدار، نمایش رشته‌ای کلید فشرده‌شده است؛ برای مثال `'ArrowUp'`
- `keyCode` - این مقدار، نمایش عددی کلید فشرده‌شده است؛ برای مثال `37`، برابر است با `ArrowLeft`

✅ دست‌کاری رویدادهای کلید خارج از توسعهٔ بازی هم کاربرد دارد. چه کاربردهای دیگری برای این روش به ذهنتان می‌رسد؟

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

### نکته‌ای دربارهٔ کلیدهای ویژه!

بعضی کلیدها رفتارهای پیش‌فرضی در مرورگر دارند که می‌توانند با بازی شما تداخل ایجاد کنند. کلیدهای جهت صفحه را پیمایش می‌کنند و کلید فاصله صفحه را به پایین می‌برد؛ این رفتارها را وقتی کسی سعی دارد سفینه‌اش را هدایت کند نمی‌خواهید.

می‌توانیم این رفتارهای پیش‌فرض را متوقف کنیم تا بازی‌مان به‌جای آن ورودی را مدیریت کند. این کار شبیه زمانی است که برنامه‌نویسان نخستین رایانه‌ها وقفه‌های سیستم را بازنویسی می‌کردند تا رفتارهای سفارشی ایجاد کنند؛ ما فقط این کار را در سطح مرورگر انجام می‌دهیم. روش کار:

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

**درک کد جلوگیری از رفتار پیش‌فرض:**
- **بررسی می‌کند** کدهای کلید مشخصی را که ممکن است باعث رفتار ناخواستهٔ مرورگر شوند
- **جلوگیری می‌کند** از کنش پیش‌فرض مرورگر برای کلیدهای جهت و کلید فاصله
- **اجازه می‌دهد** کلیدهای دیگر به‌طور عادی کار کنند
- **استفاده می‌کند** `e.preventDefault()` از این روش برای متوقف‌کردن رفتار داخلی مرورگر

### 🔄 **بررسی آموزشی**
**درک رسیدگی به رویدادها**: پیش از رفتن سراغ حرکت خودکار، مطمئن شوید که می‌توانید:
- ✅ تفاوت میان رویدادهای `keydown` و `keyup` را توضیح دهید
- ✅ درک کنید چرا رفتارهای پیش‌فرض مرورگر را متوقف می‌کنیم
- ✅ توضیح دهید شنونده‌های رویداد چگونه ورودی کاربر را به منطق بازی پیوند می‌دهند
- ✅ مشخص کنید کدام کلیدها ممکن است با کنترل‌های بازی تداخل داشته باشند

**خودآزمایی سریع**: اگر رفتار پیش‌فرض کلیدهای جهت را متوقف نمی‌کردید، چه اتفاقی می‌افتاد؟
*پاسخ: مرورگر صفحه را پیمایش می‌کرد و در حرکت بازی اختلال ایجاد می‌شد*

**معماری سیستم رویدادها**: اکنون این موارد را درک می‌کنید:
- **شنود در سطح پنجره**: ثبت رویدادها در سطح مرورگر
- **ویژگی‌های شیء رویداد**: `key` رشته‌ها در برابر `keyCode` اعداد
- **جلوگیری از رفتار پیش‌فرض**: متوقف‌کردن رفتارهای ناخواستهٔ مرورگر
- **منطق شرطی**: پاسخ‌دادن به ترکیب‌های مشخصی از کلیدها

## حرکت القاشده توسط بازی

حالا دربارهٔ اشیایی صحبت کنیم که بدون ورودی بازیکن حرکت می‌کنند. به سفینه‌های دشمنی فکر کنید که در صفحه پیش می‌روند، گلوله‌هایی که در مسیر مستقیم پرواز می‌کنند یا ابرهایی که در پس‌زمینه شناورند. این حرکت خودکار باعث می‌شود دنیای بازی حتی وقتی کسی به کنترل‌ها دست نمی‌زند زنده به نظر برسد.

برای به‌روزرسانی موقعیت‌ها در بازه‌های زمانی منظم از زمان‌سنج‌های داخلی جاوااسکریپت استفاده می‌کنیم. این مفهوم شبیه کارکرد ساعت‌های آونگی است؛ سازوکاری منظم که کنش‌هایی زمان‌بندی‌شده و پیوسته را فعال می‌کند. روش کار می‌تواند به این سادگی باشد:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**این کد حرکتی چه کاری انجام می‌دهد:**
- **ایجاد می‌کند** یک زمان‌سنج که هر ۱۰۰ میلی‌ثانیه اجرا می‌شود
- **به‌روزرسانی می‌کند** مختصات y دشمن را در هر نوبت ۱۰ پیکسل
- **ذخیره می‌کند** شناسهٔ بازه را تا در صورت نیاز بتوانیم بعداً آن را متوقف کنیم
- **حرکت می‌دهد** دشمن را به‌طور خودکار به پایین صفحه

## حلقهٔ بازی

این مفهومی است که همه‌چیز را به هم پیوند می‌دهد: حلقهٔ بازی. اگر بازی شما یک فیلم بود، حلقهٔ بازی پروژکتور فیلم بود که قاب‌ها را آن‌قدر سریع پشت سر هم نشان می‌داد تا همه‌چیز روان به نظر برسد.

هر بازی یکی از این حلقه‌ها را در پس‌زمینه اجرا می‌کند. این تابع همهٔ اشیای بازی را به‌روزرسانی می‌کند، صفحه را دوباره رسم می‌کند و این فرایند را پیوسته تکرار می‌کند. به این ترتیب قهرمان، همهٔ دشمنان، لیزرهای در حال پرواز و کل وضعیت بازی زیر نظر گرفته می‌شوند.

این مفهوم مرا به یاد پویانمایان نخستین فیلم‌ها، مانند والت دیزنی، می‌اندازد که برای ایجاد توهم حرکت باید شخصیت‌ها را قاب‌به‌قاب دوباره رسم می‌کردند. ما هم همین کار را انجام می‌دهیم، فقط با کد به‌جای مداد.

حلقهٔ بازی معمولاً در قالب کد چنین شکلی دارد:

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

**درک ساختار حلقهٔ بازی:**
- **پاک می‌کند** تمام بوم را تا قاب قبلی حذف شود
- **پر می‌کند** پس‌زمینه را با رنگی یکدست
- **رسم می‌کند** همهٔ اشیای بازی را در موقعیت‌های فعلی‌شان
- **تکرار می‌کند** این فرایند را هر ۲۰۰ میلی‌ثانیه برای ایجاد پویانمایی روان
- **مدیریت می‌کند** نرخ فریم را با کنترل زمان‌بندی بازه

## ادامهٔ بازی فضایی

حالا به صحنهٔ ثابتی که در درس قبلی ساختید حرکت اضافه می‌کنیم. آن را از یک تصویر ثابت به تجربه‌ای تعاملی تبدیل خواهیم کرد. گام‌به‌گام پیش می‌رویم تا هر بخش بر پایهٔ بخش قبلی ساخته شود.

کد را از همان‌جایی که در درس قبلی متوقف شدیم بردارید (یا اگر می‌خواهید از ابتدا شروع کنید، از کد موجود در پوشهٔ [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) استفاده کنید).

**این‌ها چیزهایی هستند که امروز می‌سازیم:**
- **کنترل‌های قهرمان**: کلیدهای جهت، سفینهٔ شما را در صفحه هدایت می‌کنند
- **حرکت دشمن**: آن سفینه‌های بیگانه پیشروی خود را آغاز می‌کنند

بیایید پیاده‌سازی این قابلیت‌ها را شروع کنیم.

## گام‌های پیشنهادی

فایل‌هایی را که برایتان در زیرپوشهٔ `your-work` ایجاد شده‌اند پیدا کنید. باید موارد زیر را دربر داشته باشد:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

پروژه‌تان را در پوشهٔ `your-work` شروع کنید و بنویسید:

```bash
cd your-work
npm start
```

**این فرمان چه کاری انجام می‌دهد:**
- **می‌رود** به پوشهٔ پروژه‌تان
- **راه‌اندازی می‌کند** یک سرور HTTP در نشانی `http://localhost:5000`
- **ارائه می‌کند** فایل‌های بازی‌تان را تا بتوانید آن‌ها را در مرورگر آزمایش کنید

فرمان بالا یک سرور HTTP را در نشانی `http://localhost:5000`راه‌اندازی می‌کند. مرورگری باز کنید و آن نشانی را وارد کنید؛ در حال حاضر باید قهرمان و همهٔ دشمنان را نمایش دهد، اما هنوز هیچ‌چیز حرکت نمی‌کند!

### افزودن کد

1. **اشیای اختصاصی** برای `hero`, `enemy` و `game object`بسازید. آن‌ها باید ویژگی‌های `x` و `y` را داشته باشند. اگر لازم است مطالب را مرور کنید، به بخش [مقدمه‌ای بر وراثت و ترکیب](../1-introduction/README.md) برگردید.

   *راهنمایی* `game object` باید شیئی باشد که `x` و `y` و توانایی رسم خودش روی بوم را دارد.

   > **نکته**: با افزودن یک کلاس جدید `GameObject` شروع کنید و سازنده‌اش را مطابق زیر تعریف کنید، سپس آن را روی بوم رسم کنید:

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

    **درک این کلاس پایه:**
    - **تعریف می‌کند** ویژگی‌های مشترکی را که همهٔ اشیای بازی دارند (موقعیت، اندازه، تصویر)
    - **شامل می‌شود** یک `dead` پرچم برای پیگیری این‌که آیا باید شیء حذف شود یا نه
    - **فراهم می‌کند** یک `draw()` متد که شیء را روی بوم نمایش می‌دهد
    - **تنظیم می‌کند** مقادیر پیش‌فرض همهٔ ویژگی‌ها را که کلاس‌های فرزند می‌توانند بازنویسی کنند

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

    حالا این `GameObject` را گسترش دهید تا `Hero` و `Enemy`:
    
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

    **مفاهیم کلیدی این کلاس‌ها:**
    - **ارث‌بری می‌کند** از `GameObject` با استفاده از کلیدواژهٔ `extends` ارث‌بری
    - **فراخوانی می‌کند** سازندهٔ والد را با `super(x, y)`
    - **تنظیم می‌کند** ابعاد و ویژگی‌های مشخص برای هر نوع شیء
    - **پیاده‌سازی می‌کند** حرکت خودکار دشمنان را با استفاده از `setInterval()`

2. **افزودن گرداننده‌های رویداد کلید** برای مدیریت حرکت با کلیدها (قهرمان را به بالا حرکت دهید/پایین، چپ/راست)

   *یادتان باشد* این یک دستگاه مختصات دکارتی است؛ گوشهٔ بالا-چپ برابر است با `0,0`. همچنین فراموش نکنید کدی برای متوقف‌کردن *رفتار پیش‌فرض*

   > **نکته**: تابع `onKeyDown` خود را ایجاد کنید و آن را به پنجره متصل کنید:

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
    
   **این گردانندهٔ رویداد چه کاری انجام می‌دهد:**
   - **گوش می‌دهد** به رویدادهای keydown در کل پنجره
   - **ثبت می‌کند** کد کلید را تا به شما کمک کند بفهمید کدام کلیدها فشرده می‌شوند
   - **جلوگیری می‌کند** از رفتار پیش‌فرض مرورگر برای کلیدهای جهت و کلید فاصله
   - **اجازه می‌دهد** کلیدهای دیگر به‌طور عادی کار کنند
   
   در این مرحله کنسول مرورگرتان را بررسی کنید و ببینید فشردن کلیدها چگونه ثبت می‌شود. 

3. **پیاده‌سازی کنید** الگوی [انتشار-اشتراک](../README.md). این کار باعث می‌شود با ادامهٔ بخش‌های بعدی، کدتان تمیز بماند.

   الگوی انتشار-اشتراک به سازمان‌دهی کدتان کمک می‌کند؛ به این صورت که تشخیص رویداد را از رسیدگی به رویداد جدا می‌کند. این کار کدتان را ماژولارتر و نگه‌داری آن را آسان‌تر می‌کند.

   برای انجام این بخش پایانی، می‌توانید:

   1. **یک شنوندهٔ رویداد اضافه کنید** به پنجره:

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

   **این سیستم رویداد چه کاری انجام می‌دهد:**
   - **تشخیص می‌دهد** ورودی صفحه‌کلید را و آن را به رویدادهای سفارشی بازی تبدیل می‌کند
   - **جدا می‌کند** تشخیص ورودی را از منطق بازی
   - **باعث می‌شود** بعداً به‌سادگی کنترل‌ها را بدون تأثیر بر کد بازی تغییر دهید
   - **اجازه می‌دهد** چندین سیستم به ورودی یکسان پاسخ دهند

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

   2. **یک کلاس EventEmitter ایجاد کنید** تا پیام‌ها را منتشر و مشترک آن‌ها شوید:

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

   3. **ثابت‌ها را اضافه کنید** و EventEmitter را راه‌اندازی کنید:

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

   **درک راه‌اندازی:**
   - **تعریف می‌کند** ثابت‌های پیام را برای جلوگیری از اشتباه‌های تایپی و آسان‌تر کردن بازآرایی کد
   - **اعلام می‌کند** متغیرهایی برای تصاویر، بافت بوم و وضعیت بازی
   - **ایجاد می‌کند** یک منتشرکنندهٔ رویداد سراسری برای سیستم pub/sub
   - **مقداردهی اولیه می‌کند** آرایه‌ای برای نگهداری همهٔ اشیای بازی

   4. **بازی را مقداردهی اولیه کنید**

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

4. **حلقهٔ بازی را راه‌اندازی کنید**

   تابع `window.onload` را بازآرایی کنید تا بازی را مقداردهی اولیه کند و حلقهٔ بازی را در فاصلهٔ زمانی مناسبی راه‌اندازی کند. همچنین یک پرتو لیزر اضافه می‌کنید:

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

   **درک راه‌اندازی بازی:**
   - **منتظر می‌ماند** تا صفحه پیش از شروع به‌طور کامل بارگذاری شود
   - **می‌گیرد** عنصر بوم و بافت رندر دوبعدی آن را
   - **بارگذاری می‌کند** همهٔ دارایی‌های تصویری را به‌صورت ناهمگام با استفاده از `await`
   - **شروع می‌کند** اجرای حلقهٔ بازی در بازه‌های ۱۰۰ میلی‌ثانیه‌ای را (۱۰ فریم بر ثانیه)
   - **پاک می‌کند** و در هر فریم کل صفحه را دوباره ترسیم می‌کند

5. **کد اضافه کنید** تا دشمنان را در بازه‌های زمانی مشخص جابه‌جا کند

    تابع `createEnemies()` را بازآرایی کنید تا دشمنان را ایجاد کند و آن‌ها را به کلاس جدید gameObjects اضافه کند:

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

    **کاری که ایجاد دشمن انجام می‌دهد:**
    - **محاسبه می‌کند** موقعیت‌ها را برای قرار دادن دشمنان در مرکز صفحه
    - **ایجاد می‌کند** با استفاده از حلقه‌های تو‌در‌تو، آرایه‌ای شبکه‌ای از دشمنان
    - **اختصاص می‌دهد** تصویر دشمن را به هر شیء دشمن
    - **اضافه می‌کند** هر دشمن را به آرایهٔ سراسری اشیای بازی
    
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

    **کاری که ایجاد قهرمان انجام می‌دهد:**
    - **مکان‌یابی می‌کند** قهرمان را در مرکز پایین صفحه
    - **اختصاص می‌دهد** تصویر قهرمان را به شیء قهرمان
    - **اضافه می‌کند** قهرمان را برای رندر شدن به آرایهٔ اشیای بازی

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **درک تابع ترسیم:**
    - **پیمایش می‌کند** همهٔ اشیای بازی را در آرایه
    - **فراخوانی می‌کند** متد `draw()` روی هر شیء را
    - **می‌فرستد** بافت بوم را تا اشیا بتوانند خودشان را رندر کنند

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

## چالش عامل GitHub Copilot 🚀

این چالش به پرداخت و صیقل دادن بازی‌تان کمک می‌کند: اضافه کردن مرزها و کنترل‌های روان. در حال حاضر، قهرمان شما می‌تواند از صفحه خارج شود و حرکت ممکن است ناپیوسته به نظر برسد.

**مأموریت شما:** با پیاده‌سازی مرزهای صفحه و حرکت روان، سفینهٔ فضایی‌تان را واقع‌گرایانه‌تر کنید. این کار شبیه روشی است که سامانه‌های کنترل پرواز ناسا برای جلوگیری از فراتر رفتن فضاپیماها از محدوده‌های عملیاتی ایمن به کار می‌برند.

**چیزی که باید بسازید:** سامانه‌ای بسازید که سفینهٔ قهرمان را در صفحه نگه دارد و کنترل‌ها را روان کند. وقتی بازیکنان کلید جهت‌نما را نگه می‌دارند، سفینه باید پیوسته سر بخورد، نه اینکه با گام‌های جداگانه حرکت کند. می‌توانید هنگام رسیدن سفینه به مرزهای صفحه، بازخورد بصری اضافه کنید؛ مثلاً جلوه‌ای ظریف که لبهٔ محدودهٔ بازی را نشان دهد.

دربارهٔ [حالت عامل](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) بیشتر بدانید.

## 🚀 چالش

با بزرگ‌تر شدن پروژه‌ها، سازمان‌دهی کد اهمیت بیشتری پیدا می‌کند. شاید متوجه شده باشید که فایل‌تان با تابع‌ها، متغیرها و کلاس‌های درهم‌آمیخته شلوغ شده است. این موضوع یادآور مهندسانی است که کد مأموریت آپولو را سازمان‌دهی می‌کردند و باید سامانه‌هایی روشن و نگهداشت‌پذیر می‌ساختند تا چندین گروه بتوانند هم‌زمان روی آن‌ها کار کنند.

**مأموریت شما:**
مانند یک معمار نرم‌افزار فکر کنید. چطور کدتان را سازمان‌دهی می‌کنید تا شش ماه دیگر، شما (یا یکی از هم‌تیمی‌هایتان) بتوانید بفهمید چه اتفاقی می‌افتد؟ حتی اگر فعلاً همه‌چیز در یک فایل بماند، می‌توانید سازمان‌دهی بهتری ایجاد کنید:

- **گروه‌بندی تابع‌های مرتبط** در کنار هم، همراه با عنوان‌های توضیحی روشن در دیدگاه‌ها
- **تفکیک دغدغه‌ها** - منطق بازی را از رندر جدا نگه دارید
- **استفاده از نام‌گذاری یکدست** برای متغیرها و تابع‌ها
- **ایجاد ماژول‌ها** یا فضای نام برای سازمان‌دهی بخش‌های مختلف بازی
- **افزودن مستندات** که هدف هر بخش اصلی را توضیح می‌دهد

**پرسش‌هایی برای تأمل:**
- وقتی دوباره به کدتان برمی‌گردید، درک کدام بخش‌ها دشوارتر است؟
- چطور می‌توانید کدتان را سازمان‌دهی کنید تا مشارکت دیگران در آن آسان‌تر شود؟
- اگر بخواهید قابلیت‌های جدیدی مثل قدرت‌های ویژه یا گونه‌های متفاوت دشمن اضافه کنید، چه اتفاقی می‌افتد؟

## آزمون پس از درس

[آزمون پس از درس](https://ff-quizzes.netlify.app/web/quiz/34)

## مرور و خودآموزی

همه‌چیز را از ابتدا ساخته‌ایم؛ این برای یادگیری فوق‌العاده است، اما رازی را بگویم: چارچوب‌های شگفت‌انگیزی برای جاوااسکریپت وجود دارند که می‌توانند بخش زیادی از کارهای سنگین را برایتان انجام دهند. وقتی با مبانی‌ای که بررسی کردیم راحت شدید، ارزش دارد که [گزینه‌های موجود را بررسی کنید](https://github.com/collections/javascript-game-engines).

چارچوب‌ها را مثل جعبه‌ابزاری پُر از ابزارهای آماده در نظر بگیرید، به‌جای اینکه هر ابزار را با دست بسازید. آن‌ها می‌توانند بسیاری از چالش‌های سازمان‌دهی کد را که درباره‌شان صحبت کردیم حل کنند و قابلیت‌هایی هم ارائه دهند که ساختنشان به‌تنهایی هفته‌ها زمان می‌برد.

**موضوعاتی که ارزش بررسی دارند:**
- شیوهٔ سازمان‌دهی کد در موتورهای بازی؛ از الگوهای هوشمندانه‌ای که به کار می‌برند شگفت‌زده خواهید شد
- ترفندهای بهینه‌سازی برای اجرای روان و بی‌وقفهٔ بازی‌های بوم  
- قابلیت‌های نوین جاوااسکریپت که کدتان را تمیزتر و نگهداشت‌پذیرتر می‌کنند
- روش‌های گوناگون مدیریت اشیای بازی و روابط میان آن‌ها

## 🎯 خط زمانی تسلط شما بر پویانمایی بازی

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

### 🛠️ مروری بر جعبه‌ابزار توسعهٔ بازی شما

پس از تکمیل این درس، اکنون بر این موارد تسلط دارید:
- **اصول پویانمایی**: حرکت مبتنی بر فریم و گذارهای روان
- **برنامه‌نویسی رویدادمحور**: مدیریت ورودی صفحه‌کلید با مدیریت درست رویدادها
- **طراحی شیءگرا**: سلسله‌مراتب ارث‌بری و رابط‌های چندریخت
- **الگوهای ارتباطی**: انتشار/اشتراک/معماری pub/sub برای کدی نگهداشت‌پذیر
- **معماری حلقهٔ بازی**: چرخه‌های به‌روزرسانی و رندر بلادرنگ
- **سامانه‌های ورودی**: نگاشت کنترل‌های کاربر همراه با جلوگیری از رفتار پیش‌فرض
- **مدیریت دارایی‌ها**: بارگذاری اسپرایت و فنون رندر کارآمد

### ⚡ **کارهایی که می‌توانید در ۵ دقیقهٔ آینده انجام دهید**
- [ ] کنسول مرورگر را باز کنید و امتحان کنید `addEventListener('keydown', console.log)` تا رویدادهای صفحه‌کلید را ببینید
- [ ] یک عنصر div ساده بسازید و با کلیدهای جهت‌نما آن را جابه‌جا کنید
- [ ] آزمایش کنید `setInterval` تا حرکت پیوسته ایجاد کنید
- [ ] جلوگیری از رفتار پیش‌فرض را با `event.preventDefault()`

### 🎯 **کارهایی که می‌توانید در این یک ساعت انجام دهید**
- [ ] آزمون پس از درس را کامل کنید و برنامه‌نویسی رویدادمحور را درک کنید
- [ ] سفینهٔ قهرمانِ متحرک را با کنترل کامل صفحه‌کلید بسازید
- [ ] الگوهای حرکت روان دشمنان را پیاده‌سازی کنید
- [ ] برای جلوگیری از خروج اشیای بازی از صفحه، مرزها را اضافه کنید
- [ ] تشخیص برخورد ابتدایی میان اشیای بازی را ایجاد کنید

### 📅 **سفر یک‌هفته‌ای شما در دنیای پویانمایی**
- [ ] بازی فضایی کامل را با حرکت و تعاملات صیقل‌خورده تکمیل کنید
- [ ] الگوهای حرکتی پیشرفته‌ای مانند منحنی، شتاب و فیزیک اضافه کنید
- [ ] گذارهای روان و توابع نرم‌سازی را پیاده‌سازی کنید
- [ ] جلوه‌های ذره‌ای و سامانه‌های بازخورد بصری ایجاد کنید
- [ ] عملکرد بازی را برای اجرای روان با نرخ ۶۰ فریم بر ثانیه بهینه کنید
- [ ] کنترل‌های لمسی موبایل و طراحی واکنش‌گرا اضافه کنید

### 🌟 **توسعهٔ تعاملی یک‌ماههٔ شما**
- [ ] برنامه‌های تعاملی پیچیده با سامانه‌های پیشرفتهٔ پویانمایی بسازید
- [ ] کتابخانه‌های پویانمایی مانند GSAP را یاد بگیرید یا موتور پویانمایی خودتان را بسازید
- [ ] در توسعهٔ بازی و پروژه‌های پویانمایی متن‌باز مشارکت کنید
- [ ] بهینه‌سازی عملکرد برنامه‌های گرافیکی سنگین را به‌خوبی یاد بگیرید
- [ ] محتوای آموزشی دربارهٔ توسعهٔ بازی و پویانمایی ایجاد کنید
- [ ] نمونه‌کارهایی بسازید که مهارت‌های پیشرفتهٔ برنامه‌نویسی تعاملی را به نمایش بگذارند

**کاربردهای دنیای واقعی**: مهارت‌های شما در پویانمایی بازی مستقیماً در این موارد کاربرد دارند:
- **برنامه‌های وب تعاملی**: داشبوردهای پویا و رابط‌های بلادرنگ
- **مصورسازی داده‌ها**: نمودارهای پویانمایی‌شده و گرافیک‌های تعاملی
- **نرم‌افزارهای آموزشی**: شبیه‌سازی‌های تعاملی و ابزارهای یادگیری
- **توسعهٔ موبایل**: بازی‌های لمسی و مدیریت حرکت‌های لمسی
- **برنامه‌های دسکتاپ**: برنامه‌های Electron با پویانمایی‌های روان
- **پویانمایی‌های وب**: کتابخانه‌های پویانمایی CSS و جاوااسکریپت

**مهارت‌های حرفه‌ای کسب‌شده**: اکنون می‌توانید:
- **معماری کنید** سامانه‌های رویدادمحوری که با پیچیدگی گسترش می‌یابند
- **پیاده‌سازی کنید** پویانمایی‌های روان را با استفاده از اصول ریاضی
- **اشکال‌زدایی کنید** سامانه‌های تعاملی پیچیده را با استفاده از ابزارهای توسعه‌دهندهٔ مرورگر
- **بهینه‌سازی کنید** عملکرد بازی را برای دستگاه‌ها و مرورگرهای گوناگون
- **طراحی کنید** ساختارهای کد نگهداشت‌پذیر را با استفاده از الگوهای آزموده‌شده

**مفاهیم توسعهٔ بازی که بر آن‌ها تسلط یافته‌اید**:
- **مدیریت نرخ فریم**: درک FPS و کنترل زمان‌بندی
- **مدیریت ورودی**: سامانه‌های صفحه‌کلید و رویدادهای چندسکویی
- **چرخهٔ عمر شیء**: الگوهای ایجاد، به‌روزرسانی و نابودی
- **همگام‌سازی وضعیت**: یکسان نگه‌داشتن وضعیت بازی در فریم‌های گوناگون
- **معماری رویدادها**: ارتباط مستقل میان سامانه‌های بازی

**مرحلهٔ بعد**: آماده‌اید تشخیص برخورد، سامانه‌های امتیازدهی، جلوه‌های صوتی یا چارچوب‌های نوین بازی مانند Phaser یا Three.js را اضافه کنید!

🌟 **دستاورد باز شد**: یک سامانهٔ کامل بازی تعاملی با الگوهای معماری حرفه‌ای ساخته‌اید!

## تکلیف

[برای کدتان توضیح بنویسید](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->