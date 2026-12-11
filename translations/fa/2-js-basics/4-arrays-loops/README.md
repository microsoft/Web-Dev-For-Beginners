# مبانی جاوااسکریپت: آرایه‌ها و حلقه‌ها

![مبانی جاوااسکریپت - آرایه‌ها](../../../../translated_images/fa/webdev101-js-arrays.439d7528b8a29455.webp)
> اسکچ‌نوت از [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Arrays & Loops Adventure
    section Array Fundamentals
      Creating Arrays: 5: You
      Accessing Elements: 4: You
      Array Methods: 5: You
    section Loop Mastery
      For Loops: 4: You
      While Loops: 5: You
      Modern Syntax: 4: You
    section Data Processing
      Array + Loops: 5: You
      Real-world Applications: 4: You
      Performance Optimization: 5: You
```

## آزمون پیش از درس
[آزمون پیش از درس](https://ff-quizzes.netlify.app/web/quiz/13)

تا به حال فکر کرده‌اید وب‌سایت‌ها چطور اقلام سبد خرید را پیگیری می‌کنند یا فهرست دوستانتان را نمایش می‌دهند؟ آرایه‌ها و حلقه‌ها برای همین کار هستند. آرایه‌ها مثل ظرف‌های دیجیتالی‌اند که چندین تکه اطلاعات را در خود نگه می‌دارند و حلقه‌ها کمک می‌کنند بدون نوشتن کد تکراری، با همهٔ آن داده‌ها کار کنید.

این دو مفهوم در کنار هم پایهٔ مدیریت اطلاعات در برنامه‌هایتان را تشکیل می‌دهند. یاد می‌گیرید به‌جای نوشتن دستی تک‌تک مراحل، کدی هوشمند و کارآمد بنویسید که بتواند صدها یا حتی هزاران مورد را به‌سرعت پردازش کند.

در پایان این درس، متوجه می‌شوید چطور می‌توان کارهای پیچیدهٔ مربوط به داده‌ها را تنها با چند خط کد انجام داد. بیایید این مفاهیم ضروری برنامه‌نویسی را بررسی کنیم.

[![آرایه‌ها](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arrays")

[![حلقه‌ها](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Loops")

> 🎥 برای دیدن ویدئوهایی دربارهٔ آرایه‌ها و حلقه‌ها، روی تصاویر بالا کلیک کنید.

> می‌توانید این درس را در [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Data Processing))
    Arrays
      Structure
        Square brackets syntax
        Zero-based indexing
        Dynamic sizing
      Operations
        push/pop
        shift/unshift
        indexOf/includes
      Types
        Numbers array
        Strings array
        Mixed types
    Loops
      For Loops
        Counting iterations
        Array processing
        Predictable flow
      While Loops
        Condition-based
        Unknown iterations
        User input
      Modern Syntax
        for...of
        forEach
        Functional methods
    Applications
      Data Analysis
        Statistics
        Filtering
        Transformations
      User Interfaces
        Lists
        Menus
        Galleries
```

## آرایه‌ها

آرایه‌ها را مثل یک بایگانی دیجیتال در نظر بگیرید؛ به‌جای اینکه در هر کشو یک سند نگه دارید، می‌توانید چند مورد مرتبط را در یک ظرف ساختارمند و واحد سازمان‌دهی کنید. در برنامه‌نویسی، آرایه‌ها به شما امکان می‌دهند چندین تکه اطلاعات را در یک بستهٔ مرتب نگه دارید.

چه در حال ساخت یک گالری عکس باشید، چه فهرست کارهایتان را مدیریت کنید یا امتیازهای بالا در یک بازی را پیگیری کنید، آرایه‌ها پایهٔ سازمان‌دهی داده‌ها را فراهم می‌کنند. بیایید ببینیم چطور کار می‌کنند.

✅ آرایه‌ها همه‌جا هستند! می‌توانید نمونه‌ای واقعی از آرایه به ذهنتان برسد، مثلاً مجموعه‌ای از پنل‌های خورشیدی؟

### ساخت آرایه‌ها

ساخت آرایه بسیار ساده است؛ فقط از کروشه استفاده کنید!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**اینجا چه اتفاقی می‌افتد?**
با استفاده از این کروشه‌ها، همین حالا یک ظرف خالی ساخته‌اید `[]`. آن را مثل قفسهٔ خالی کتابخانه‌ای در نظر بگیرید؛ آماده است هر کتابی را که می‌خواهید آنجا سازمان‌دهی کنید، در خود جای دهد.

همچنین می‌توانید از همان ابتدا آرایه‌تان را با مقادیر اولیه پر کنید:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**نکته‌های جالب:**
- می‌توانید متن، عدد یا حتی مقادیر true/و false را در یک آرایه ذخیره کنید
- فقط هر مورد را با ویرگول جدا کنید؛ به همین سادگی!
- آرایه‌ها برای نگه‌داشتن اطلاعات مرتبط در کنار هم عالی هستند

```mermaid
flowchart LR
    A["📦 Arrays"] --> B["Create [ ]"]
    A --> C["Store Multiple Items"]
    A --> D["Access by Index"]
    
    B --> B1["const arr = []"]
    B --> B2["const arr = [1,2,3]"]
    
    C --> C1["Numbers"]
    C --> C2["Strings"]
    C --> C3["Booleans"]
    C --> C4["Mixed Types"]
    
    D --> D1["arr[0] = first"]
    D --> D2["arr[1] = second"]
    D --> D3["arr[2] = third"]
    
    E["📊 Array Index"] --> E1["Index 0: First"]
    E --> E2["Index 1: Second"]
    E --> E3["Index 2: Third"]
    E --> E4["Index n-1: Last"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### نمایه‌گذاری آرایه

نکته‌ای که شاید در ابتدا غیرعادی به نظر برسد: شماره‌گذاری موارد آرایه از ۰ شروع می‌شود، نه ۱. ریشهٔ این نمایه‌گذاری مبتنی بر صفر به نحوهٔ کار حافظهٔ رایانه برمی‌گردد؛ از همان روزهای نخست زبان‌های برنامه‌نویسی مانند C، این یک قرارداد برنامه‌نویسی بوده است. هر جایگاه در آرایه شمارهٔ نشانی مخصوص خود را دارد که به آن **نمایه**.

| نمایه | مقدار | توضیحات |
|-------|-------|-------------|
| 0 | «Chocolate» | عنصر اول |
| 1 | «Strawberry» | عنصر دوم |
| 2 | «Vanilla» | عنصر سوم |
| 3 | «Pistachio» | عنصر چهارم |
| 4 | «Rocky Road» | عنصر پنجم |

✅ آیا برایتان عجیب است که نمایهٔ آرایه‌ها از صفر شروع می‌شود؟ در بعضی زبان‌های برنامه‌نویسی، نمایه‌ها از ۱ شروع می‌شوند. تاریخچهٔ جالبی پشت این موضوع وجود دارد که می‌توانید آن را [در ویکی‌پدیا بخوانید](https://en.wikipedia.org/wiki/Zero-based_numbering).

**دسترسی به عناصر آرایه:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**شرح اتفاقی که اینجا می‌افتد:**
- **از** نشانه‌گذاری کروشه‌ای همراه با شمارهٔ نمایه برای دسترسی به عناصر استفاده می‌کند
- **برمی‌گرداند** مقداری را که در آن جایگاه مشخص از آرایه ذخیره شده است
- **شروع می‌کند** شمارش از ۰، پس نمایهٔ عنصر اول ۰ است

**تغییر عناصر آرایه:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**در مثال بالا، ما:**
- **تغییر دادیم** عنصر نمایهٔ ۴ را از «Rocky Road» به «Butter Pecan»
- **اضافه کردیم** عنصر جدید «Cookie Dough» را در نمایهٔ ۵
- **گسترش دادیم** طول آرایه را هنگام افزودن موردی فراتر از محدودهٔ فعلی، به‌طور خودکار

### طول آرایه و متدهای رایج

آرایه‌ها ویژگی‌ها و متدهای داخلی دارند که کار با داده‌ها را بسیار آسان‌تر می‌کنند.

**پیداکردن طول آرایه:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**نکته‌های کلیدی برای به‌خاطرسپردن:**
- **برمی‌گرداند** تعداد کل عناصر آرایه را
- **به‌روزرسانی می‌شود** به‌طور خودکار با اضافه یا حذف شدن عناصر
- **فراهم می‌کند** شمارشی پویا و کاربردی برای حلقه‌ها و اعتبارسنجی

**متدهای ضروری آرایه:**

```javascript
const fruits = ["apple", "banana", "orange"];

// Add elements
fruits.push("grape");           // Adds to end: ["apple", "banana", "orange", "grape"]
fruits.unshift("strawberry");   // Adds to beginning: ["strawberry", "apple", "banana", "orange", "grape"]

// Remove elements
const lastFruit = fruits.pop();        // Removes and returns "grape"
const firstFruit = fruits.shift();     // Removes and returns "strawberry"

// Find elements
const index = fruits.indexOf("banana"); // Returns 1 (position of "banana")
const hasApple = fruits.includes("apple"); // Returns true
```

**آشنایی با این متدها:**
- **اضافه می‌کند** عناصر را به `push()` (انتهای) و `unshift()` (ابتدای آرایه)
- **حذف می‌کند** عناصر را از `pop()` (انتهای) و `shift()` (ابتدای آرایه)
- **پیدا می‌کند** عناصر را با استفاده از `indexOf()` و وجودشان را با این متد بررسی می‌کند `includes()`
- **برمی‌گرداند** مقادیر مفیدی مانند عناصر حذف‌شده یا شمارهٔ نمایهٔ موقعیت

✅ خودتان امتحان کنید! با کنسول مرورگرتان آرایه‌ای بسازید و آن را دست‌کاری کنید.

### 🧠 **بررسی مبانی آرایه: سازمان‌دهی داده‌هایتان**

**درک خود از آرایه‌ها را بیازمایید:**
- چرا فکر می‌کنید شمارش آرایه‌ها از ۰ شروع می‌شود، نه ۱؟
- اگر بخواهید به نمایه‌ای دسترسی پیدا کنید که وجود ندارد، چه اتفاقی می‌افتد (مثلاً `arr[100]` در آرایه‌ای با ۵ عنصر)?
- می‌توانید سه موقعیت در دنیای واقعی را نام ببرید که آرایه‌ها در آن‌ها مفید باشند؟

```mermaid
stateDiagram-v2
    [*] --> EmptyArray: const arr = []
    EmptyArray --> WithItems: Add elements
    WithItems --> Accessing: Use indexes
    Accessing --> Modifying: Change values
    Modifying --> Processing: Use methods
    
    WithItems --> WithItems: push(), unshift()
    Processing --> Processing: pop(), shift()
    
    note right of Accessing
        Zero-based indexing
        arr[0] = first element
    end note
    
    note right of Processing
        Built-in methods
        Dynamic operations
    end note
```

> **نکته‌ای از دنیای واقعی**: آرایه‌ها همه‌جا در برنامه‌نویسی حضور دارند! خوراک شبکه‌های اجتماعی، سبدهای خرید، گالری‌های عکس و آهنگ‌های فهرست پخش؛ همهٔ آن‌ها در پشت‌صحنه آرایه هستند!

## حلقه‌ها

مجازات مشهوری را از رمان‌های چارلز دیکنز به یاد بیاورید که در آن دانش‌آموزان مجبور بودند جمله‌هایی را بارها روی تخته بنویسند. تصور کنید می‌توانستید فقط به کسی بگویید «این جمله را ۱۰۰ بار بنویس» و کار به‌طور خودکار انجام شود. حلقه‌ها دقیقاً همین کار را برای کد شما انجام می‌دهند.

حلقه‌ها مثل دستیاری خستگی‌ناپذیرند که می‌تواند کارها را بدون خطا تکرار کند. چه بخواهید همهٔ اقلام سبد خرید را بررسی کنید و چه همهٔ عکس‌های یک آلبوم را نمایش دهید، حلقه‌ها تکرار را به‌طور کارآمد مدیریت می‌کنند.

جاوااسکریپت چند نوع حلقه در اختیارتان می‌گذارد. بیایید هرکدام را بررسی کنیم و بفهمیم چه زمانی باید از آن‌ها استفاده کرد.

```mermaid
flowchart TD
    A["🔄 Loop Types"] --> B["For Loop"]
    A --> C["While Loop"]
    A --> D["For...of Loop"]
    A --> E["forEach Method"]
    
    B --> B1["Known iterations"]
    B --> B2["Counter-based"]
    B --> B3["for(init; condition; increment)"]
    
    C --> C1["Unknown iterations"]
    C --> C2["Condition-based"]
    C --> C3["while(condition)"]
    
    D --> D1["Modern ES6+"]
    D --> D2["Array iteration"]
    D --> D3["for(item of array)"]
    
    E --> E1["Functional style"]
    E --> E2["Array method"]
    E --> E3["array.forEach(callback)"]
    
    F["⏰ When to Use"] --> F1["For: Counting, indexes"]
    F --> F2["While: User input, searching"]
    F --> F3["For...of: Simple iteration"]
    F --> F4["forEach: Functional programming"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### حلقهٔ for

حلقهٔ `for` مثل تنظیم‌کردن زمان‌سنج است؛ دقیقاً می‌دانید می‌خواهید چیزی چند بار اتفاق بیفتد. این حلقه بسیار منظم و قابل پیش‌بینی است و به همین دلیل برای کار با آرایه‌ها یا شمردن موارد مناسب است.

**ساختار حلقهٔ for:**

| بخش | کاربرد | نمونه |
|-----------|---------|----------|
| **مقداردهی اولیه** | نقطهٔ شروع را تعیین می‌کند | `let i = 0` |
| **شرط** | زمان ادامه‌دادن را تعیین می‌کند | `i < 10` |
| **افزایش** | نحوهٔ به‌روزرسانی را تعیین می‌کند | `i++` |

```javascript
// Counting from 0 to 9
for (let i = 0; i < 10; i++) {
  console.log(`Count: ${i}`);
}

// More practical example: processing scores
const testScores = [85, 92, 78, 96, 88];
for (let i = 0; i < testScores.length; i++) {
  console.log(`Student ${i + 1}: ${testScores[i]}%`);
}
```

**گام‌به‌گام، این اتفاق‌ها می‌افتند:**
- **مقداردهی اولیه می‌کند** به متغیر شمارنده `i` در آغاز مقدار ۰ را می‌دهد
- **بررسی می‌کند** شرط را `i < 10` پیش از هر تکرار
- **اجرا می‌کند** بلوک کد را وقتی شرط درست است
- **افزایش می‌دهد** `i` را پس از هر تکرار به‌اندازهٔ ۱، با استفاده از `i++`
- **متوقف می‌شود** وقتی شرط نادرست شود (وقتی `i` به ۱۰ برسد)

✅ این کد را در کنسول مرورگر اجرا کنید. وقتی تغییرات کوچکی در شمارنده، شرط یا عبارت تکرار ایجاد می‌کنید، چه اتفاقی می‌افتد؟ می‌توانید کاری کنید که شمارش معکوس انجام دهد؟

### 🗓️ **بررسی تسلط بر حلقهٔ for: تکرار کنترل‌شده**

**درک خود از حلقهٔ for را ارزیابی کنید:**
- سه بخش یک حلقهٔ for کدام‌اند و هرکدام چه کاری انجام می‌دهند؟
- چطور یک آرایه را از انتها به ابتدا پیمایش می‌کنید؟
- اگر بخش افزایش را فراموش کنید، چه اتفاقی می‌افتد (`i++`)?

```mermaid
flowchart TD
    A["🚀 Start For Loop"] --> B["Initialize: let i = 0"]
    B --> C{"Condition: i < array.length?"}
    C -->|true| D["Execute code block"]
    D --> E["Increment: i++"]
    E --> C
    C -->|false| F["✅ Exit loop"]
    
    G["📋 Common Patterns"] --> G1["for(let i=0; i<n; i++)"]
    G --> G2["for(let i=n-1; i>=0; i--)"]
    G --> G3["for(let i=0; i<arr.length; i+=2)"]
    
    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style G fill:#fff3e0
```

> **نکته‌ای دربارهٔ حلقه‌ها**: حلقه‌های for زمانی عالی هستند که بدانید دقیقاً چند بار باید چیزی را تکرار کنید. این حلقه‌ها رایج‌ترین انتخاب برای پردازش آرایه‌ها هستند!

### حلقهٔ while

حلقهٔ `while` مثل این است که بگویید «این کار را ادامه بده تا زمانی که...»؛ شاید دقیقاً ندانید چند بار اجرا می‌شود، اما می‌دانید چه زمانی باید متوقف شود. این حلقه برای کارهایی مثل درخواست ورودی از کاربر تا وقتی پاسخ دلخواه را بدهد، یا جست‌وجو در داده‌ها تا زمان پیداکردن مورد دلخواه، عالی است.

**ویژگی‌های حلقهٔ while:**
- **ادامه می‌دهد** تا زمانی که شرط درست باشد، اجرا را
- **نیاز دارد به** مدیریت دستی متغیرهای شمارنده
- **بررسی می‌کند** شرط را پیش از هر تکرار
- **خطر** حلقه‌های بی‌نهایت، اگر شرط هیچ‌وقت نادرست نشود

```javascript
// Basic counting example
let i = 0;
while (i < 10) {
  console.log(`While count: ${i}`);
  i++; // Don't forget to increment!
}

// More practical example: processing user input
let userInput = "";
let attempts = 0;
const maxAttempts = 3;

while (userInput !== "quit" && attempts < maxAttempts) {
  userInput = prompt(`Enter 'quit' to exit (attempt ${attempts + 1}):`);
  attempts++;
}

if (attempts >= maxAttempts) {
  console.log("Maximum attempts reached!");
}
```

**آشنایی با این نمونه‌ها:**
- **مدیریت می‌کند** متغیر شمارنده را `i` به‌صورت دستی در بدنهٔ حلقه
- **افزایش می‌دهد** شمارنده را برای جلوگیری از حلقه‌های بی‌نهایت
- **نشان می‌دهد** کاربرد عملی را با ورودی کاربر و محدودکردن تعداد تلاش‌ها
- **شامل می‌شود** سازوکارهای ایمنی برای جلوگیری از اجرای بی‌پایان

### ♾️ **بررسی نکته‌های حلقهٔ while: تکرار مبتنی بر شرط**

**درک خود از حلقهٔ while را بیازمایید:**
- هنگام استفاده از حلقه‌های while، خطر اصلی چیست؟
- چه زمانی حلقهٔ while را به حلقهٔ for ترجیح می‌دهید؟
- چطور می‌توان از حلقه‌های بی‌نهایت جلوگیری کرد؟

```mermaid
flowchart LR
    A["🔄 While vs For"] --> B["While Loop"]
    A --> C["For Loop"]
    
    B --> B1["Unknown iterations"]
    B --> B2["Condition-driven"]
    B --> B3["User input, searching"]
    B --> B4["⚠️ Risk: infinite loops"]
    
    C --> C1["Known iterations"]
    C --> C2["Counter-driven"]
    C --> C3["Array processing"]
    C --> C4["✅ Safe: predictable end"]
    
    D["🛡️ Safety Tips"] --> D1["Always modify condition variable"]
    D --> D2["Include escape conditions"]
    D --> D3["Set maximum iteration limits"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
```

> **اول ایمنی**: حلقه‌های while قدرتمند هستند، اما به مدیریت دقیق شرط نیاز دارند. همیشه مطمئن شوید که شرط حلقه در نهایت نادرست خواهد شد!

### جایگزین‌های مدرن حلقه‌ها

جاوااسکریپت نحو مدرنی برای حلقه‌ها ارائه می‌دهد که می‌تواند کدتان را خواناتر و کم‌خطاتر کند.

**حلقهٔ for...of (ES6+):**

```javascript
const colors = ["red", "green", "blue", "yellow"];

// Modern approach - cleaner and safer
for (const color of colors) {
  console.log(`Color: ${color}`);
}

// Compare with traditional for loop
for (let i = 0; i < colors.length; i++) {
  console.log(`Color: ${colors[i]}`);
}
```

**مزیت‌های کلیدی for...of:**
- **حذف می‌کند** مدیریت نمایه‌ها و احتمال خطای یک‌واحدی
- **فراهم می‌کند** دسترسی مستقیم به عناصر آرایه
- **بهبود می‌دهد** خوانایی کد را و پیچیدگی نحو را کاهش می‌دهد

**متد forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**نکاتی که باید دربارهٔ forEach بدانید:**
- **اجرا می‌کند** یک تابع را برای هر عنصر آرایه
- **فراهم می‌کند** مقدار عنصر و نمایه را به‌عنوان پارامتر
- **نمی‌توان** اجرای آن را زودتر متوقف کرد (برخلاف حلقه‌های سنتی)
- **برمی‌گرداند** undefined (آرایهٔ جدیدی ایجاد نمی‌کند)

✅ چه زمانی حلقهٔ `for` را به‌جای حلقهٔ `while` انتخاب می‌کنید؟ دو نمونه را در [راهنمای MDN دربارهٔ حلقه‌ها و تکرار](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration)مقایسه کنید. برای پیمایش همهٔ موارد یک آرایه، کدام را انتخاب می‌کنید؟

### 🎨 **بررسی نحو مدرن حلقه‌ها: استفاده از ES6+**

**درک خود از جاوااسکریپت مدرن را ارزیابی کنید:**
- مزیت‌های `for...of` در مقایسه با حلقه‌های for سنتی چیست؟
- چه زمانی ممکن است هنوز حلقه‌های for سنتی را ترجیح دهید؟
- تفاوت `forEach` با `map`?

```mermaid
quadrantChart
    title Loop Selection Guide
    x-axis Traditional --> Modern
    y-axis Simple --> Complex
    quadrant-1 Modern Complex
    quadrant-2 Traditional Complex
    quadrant-3 Traditional Simple
    quadrant-4 Modern Simple
    
    Traditional For: [0.2, 0.7]
    While Loop: [0.3, 0.6]
    For...of: [0.8, 0.3]
    forEach: [0.9, 0.4]
    Array Methods: [0.8, 0.8]
```

> **روند مدرن**: نحو ES6+ مانند `for...of` و `forEach` به رویکرد ترجیحی برای پیمایش آرایه‌ها تبدیل می‌شود، چون تمیزتر است و کمتر خطا ایجاد می‌کند!

## حلقه‌ها و آرایه‌ها

ترکیب آرایه‌ها با حلقه‌ها قابلیت‌های قدرتمندی برای پردازش داده ایجاد می‌کند. این ترکیب برای بسیاری از کارهای برنامه‌نویسی، از نمایش فهرست‌ها گرفته تا محاسبهٔ آمار، بنیادی است.

**پردازش سنتی آرایه:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Classic for loop approach
for (let i = 0; i < iceCreamFlavors.length; i++) {
  console.log(`Flavor ${i + 1}: ${iceCreamFlavors[i]}`);
}

// Modern for...of approach
for (const flavor of iceCreamFlavors) {
  console.log(`Available flavor: ${flavor}`);
}
```

**بیایید هر رویکرد را بررسی کنیم:**
- **استفاده می‌کند از** ویژگی طول آرایه برای تعیین مرز حلقه
- **دسترسی پیدا می‌کند به** عناصر با استفاده از نمایه در حلقه‌های for سنتی
- **فراهم می‌کند** دسترسی مستقیم به عناصر در حلقه‌های for...of
- **پردازش می‌کند** هر عنصر آرایه را دقیقاً یک‌بار

**نمونهٔ عملی پردازش داده:**

```javascript
const studentGrades = [85, 92, 78, 96, 88, 73, 89];
let total = 0;
let highestGrade = studentGrades[0];
let lowestGrade = studentGrades[0];

// Process all grades with a single loop
for (let i = 0; i < studentGrades.length; i++) {
  const grade = studentGrades[i];
  total += grade;
  
  if (grade > highestGrade) {
    highestGrade = grade;
  }
  
  if (grade < lowestGrade) {
    lowestGrade = grade;
  }
}

const average = total / studentGrades.length;
console.log(`Average: ${average.toFixed(1)}`);
console.log(`Highest: ${highestGrade}`);
console.log(`Lowest: ${lowestGrade}`);
```

**این‌طور کار می‌کند:**
- **مقداردهی اولیه می‌کند** متغیرهای ردیابی مجموع و مقادیر حدی را
- **پردازش می‌کند** هر نمره را با یک حلقهٔ کارآمد
- **انباشته می‌کند** مجموع را برای محاسبهٔ میانگین
- **ردیابی می‌کند** بالاترین و پایین‌ترین مقادیر را در طول پیمایش
- **محاسبه می‌کند** آمار نهایی را پس از پایان حلقه

✅ در کنسول مرورگرتان، پیمایش آرایه‌ای را که خودتان ساخته‌اید امتحان کنید.

```mermaid
flowchart TD
    A["📦 Array Data"] --> B["🔄 Loop Processing"]
    B --> C["📈 Results"]
    
    A1["[85, 92, 78, 96, 88]"] --> A
    
    B --> B1["Calculate total"]
    B --> B2["Find min/max"]
    B --> B3["Count conditions"]
    B --> B4["Transform data"]
    
    C --> C1["Average: 87.8"]
    C --> C2["Highest: 96"]
    C --> C3["Passing: 5/5"]
    C --> C4["Letter grades"]
    
    D["⚡ Processing Patterns"] --> D1["Accumulation (sum)"]
    D --> D2["Comparison (min/max)"]
    D --> D3["Filtering (conditions)"]
    D --> D4["Mapping (transformation)"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#f3e5f5
```

---

## چالش عامل GitHub Copilot 🚀

برای انجام چالش زیر از حالت Agent استفاده کنید:

**توضیحات:** تابعی جامع برای پردازش داده بسازید که با ترکیب آرایه‌ها و حلقه‌ها، یک مجموعه‌داده را تحلیل کند و بینش‌های معناداری به دست دهد.

**درخواست:** تابعی به نام `analyzeGrades` ایجاد کن که آرایه‌ای از اشیای نمرهٔ دانش‌آموزان را بگیرد (که هرکدام شامل ویژگی‌های نام و نمره باشند) و شیئی برگرداند که آمار زیر را در بر بگیرد: بالاترین نمره، پایین‌ترین نمره، میانگین نمره، تعداد دانش‌آموزان قبول‌شده (نمرهٔ >= 70)، و آرایه‌ای از نام دانش‌آموزانی که نمره‌ای بالاتر از میانگین گرفته‌اند. در راه‌حلت دست‌کم از دو نوع حلقهٔ متفاوت استفاده کن.

دربارهٔ [حالت Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) اینجا بیشتر بدانید.

## 🚀 چالش

جاوااسکریپت چندین متد مدرن آرایه دارد که می‌توانند برای کارهای مشخص جایگزین حلقه‌های سنتی شوند. این موارد را بررسی کنید: [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)و [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**چالش شما:** مثال نمره‌های دانش‌آموزان را با استفاده از دست‌کم سه متد متفاوت آرایه بازآرایی کنید. ببینید کد با نحو مدرن جاوااسکریپت چقدر تمیزتر و خواناتر می‌شود.

## آزمون پس از درس
[آزمون پس از درس](https://ff-quizzes.netlify.app/web/quiz/14)


## مرور و مطالعهٔ مستقل

آرایه‌ها در جاوااسکریپت متدهای زیادی دارند که برای دست‌کاری داده‌ها بسیار کاربردی هستند. [دربارهٔ این متدها بیشتر بخوانید](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) و بعضی از آن‌ها (مانند push، pop، slice و splice) را روی آرایه‌ای که خودتان ساخته‌اید امتحان کنید.

## تکلیف

[پیمایش یک آرایه](assignment.md)

---

## 📊 **مروری بر ابزارهای آرایه‌ها و حلقه‌ها**

```mermaid
graph TD
    A["🎯 Arrays & Loops Mastery"] --> B["📦 Array Fundamentals"]
    A --> C["🔄 Loop Types"]
    A --> D["🔗 Data Processing"]
    A --> E["🎨 Modern Techniques"]
    
    B --> B1["Creation: [ ]"]
    B --> B2["Indexing: arr[0]"]
    B --> B3["Methods: push, pop"]
    B --> B4["Properties: length"]
    
    C --> C1["For: Known iterations"]
    C --> C2["While: Condition-based"]
    C --> C3["For...of: Direct access"]
    C --> C4["forEach: Functional"]
    
    D --> D1["Statistics calculation"]
    D --> D2["Data transformation"]
    D --> D3["Filtering & searching"]
    D --> D4["Real-time processing"]
    
    E --> E1["Arrow functions"]
    E --> E2["Method chaining"]
    E --> E3["Destructuring"]
    E --> E4["Template literals"]
    
    F["💡 Key Benefits"] --> F1["Efficient data handling"]
    F --> F2["Reduced code repetition"]
    F --> F3["Scalable solutions"]
    F --> F4["Cleaner syntax"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 مسیر تسلط بر آرایه‌ها و حلقه‌ها

### ⚡ **در ۵ دقیقهٔ آینده چه کارهایی می‌توانید انجام دهید**
- [ ] آرایه‌ای از فیلم‌های محبوبتان بسازید و به عناصر مشخص آن دسترسی پیدا کنید
- [ ] حلقهٔ for بنویسید که از ۱ تا ۱۰ را بشمارد
- [ ] چالش متدهای مدرن آرایه در این درس را امتحان کنید
- [ ] نمایه‌گذاری آرایه را در کنسول مرورگرتان تمرین کنید

### 🎯 **در این یک ساعت چه کارهایی می‌توانید انجام دهید**
- [ ] آزمون پس از درس را کامل کنید و مفاهیم دشوار را مرور کنید
- [ ] تحلیلگر جامع نمره را با استفاده از چالش GitHub Copilot بسازید
- [ ] سبد خرید ساده‌ای بسازید که بتواند اقلام را اضافه و حذف کند
- [ ] تبدیل میان انواع مختلف حلقه را تمرین کنید
- [ ] متدهای آرایه مانند `push`، `pop`، `slice` و `splice` را امتحان کنید

### 📅 **مسیر یک‌هفته‌ای پردازش داده**
- [ ] تکلیف «پیمایش یک آرایه» را با افزودن قابلیت‌های خلاقانه کامل کنید
- [ ] برنامه‌ای برای فهرست کارها با استفاده از آرایه‌ها و حلقه‌ها بسازید
- [ ] ماشین‌حساب آماری ساده‌ای برای داده‌های عددی بسازید
- [ ] با [متدهای آرایه در MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) تمرین کنید
- [ ] رابطی برای گالری عکس یا فهرست پخش موسیقی بسازید
- [ ] برنامه‌نویسی تابعی را با `map`، `filter` و `reduce` بررسی کنید

### 🌟 **دگرگونی یک‌ماههٔ شما**
- [ ] بر عملیات پیشرفتهٔ آرایه و بهینه‌سازی کارایی مسلط شوید
- [ ] داشبوردی کامل برای مصورسازی داده بسازید
- [ ] در پروژه‌های متن‌باز مرتبط با پردازش داده مشارکت کنید
- [ ] با مثال‌های کاربردی، آرایه‌ها و حلقه‌ها را به شخص دیگری آموزش دهید
- [ ] کتابخانه‌ای شخصی از توابع قابل استفادهٔ مجدد برای پردازش داده بسازید
- [ ] الگوریتم‌ها و ساختارهای دادهٔ مبتنی بر آرایه را بررسی کنید

### 🏆 **ارزیابی نهایی قهرمان پردازش داده**

**تسلط خود بر آرایه‌ها و حلقه‌ها را جشن بگیرید:**
- کدام عملیات آرایه‌ای که یاد گرفته‌اید برای کاربردهای دنیای واقعی از همه مفیدتر است؟
- کدام نوع حلقه برایتان طبیعی‌تر است و چرا؟
- درک آرایه‌ها و حلقه‌ها چگونه رویکرد شما را به سازمان‌دهی داده‌ها تغییر داده است؟
- دوست دارید در ادامه با چه کار پیچیده‌ای در زمینهٔ پردازش داده روبه‌رو شوید؟

```mermaid
journey
    title Your Data Processing Evolution
    section Today
      Array Confusion: 3: You
      Loop Basics: 4: You
      Index Understanding: 5: You
    section This Week
      Method Mastery: 4: You
      Efficient Processing: 5: You
      Modern Syntax: 5: You
    section Next Month
      Complex Algorithms: 5: You
      Performance Optimization: 5: You
      Teaching Others: 5: You
```

> 📦 **قدرت سازمان‌دهی و پردازش داده را به دست آورده‌اید!** آرایه‌ها و حلقه‌ها پایهٔ تقریباً هر برنامه‌ای هستند که تا به حال خواهید ساخت. از فهرست‌های ساده گرفته تا تحلیل‌های پیچیدهٔ داده، اکنون ابزارهایی در اختیار دارید تا اطلاعات را به‌طور کارآمد و ظریف مدیریت کنید. هر وب‌سایت پویا، برنامهٔ موبایل و اپلیکیشن داده‌محور به این مفاهیم بنیادی متکی است. به دنیای پردازش دادهٔ مقیاس‌پذیر خوش آمدید! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->