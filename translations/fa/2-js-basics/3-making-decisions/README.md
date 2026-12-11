# مبانی JavaScript: تصمیم‌گیری

![مبانی JavaScript - تصمیم‌گیری](../../../../translated_images/fa/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> اسکچ‌نوت از [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

تا به حال فکر کرده‌اید برنامه‌ها چطور تصمیم‌های هوشمندانه می‌گیرند؟ مثلاً سیستم مسیریابی چطور سریع‌ترین مسیر را انتخاب می‌کند، یا ترموستات چطور تصمیم می‌گیرد چه زمانی گرمایش را روشن کند؟ این مفهوم بنیادیِ تصمیم‌گیری در برنامه‌نویسی است.

همان‌طور که موتور تحلیلی چارلز ببیج برای دنبال‌کردن توالی‌های متفاوتی از عملیات بر اساس شرایط طراحی شده بود، برنامه‌های مدرن JavaScript هم باید بر اساس شرایط متغیر انتخاب کنند. همین تواناییِ شاخه‌بندی و تصمیم‌گیری است که کد ایستا را به برنامه‌های واکنش‌گرا و هوشمند تبدیل می‌کند.

در این درس یاد می‌گیرید چطور منطق شرطی را در برنامه‌های خود پیاده‌سازی کنید. عبارت‌های شرطی، عملگرهای مقایسه و عبارت‌های منطقی را بررسی می‌کنیم؛ ابزارهایی که به کد شما امکان می‌دهند شرایط را ارزیابی کند و پاسخ مناسبی بدهد.

## آزمون پیش از درس

[آزمون پیش از درس](https://ff-quizzes.netlify.app/web/quiz/11)

توانایی تصمیم‌گیری و کنترل جریان برنامه، جنبه‌ای بنیادی از برنامه‌نویسی است. در این بخش می‌آموزید چطور با استفاده از مقادیر بولی و منطق شرطی، مسیر اجرای برنامه‌های JavaScript خود را کنترل کنید.

[![تصمیم‌گیری](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 برای تماشای ویدئویی دربارهٔ تصمیم‌گیری، روی تصویر بالا کلیک کنید.

> می‌توانید این درس را در [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## مروری کوتاه بر مقادیر بولی

پیش از بررسی تصمیم‌گیری، بیایید مقادیر بولیِ درس قبلی را مرور کنیم. این مقادیر که به افتخار ریاضی‌دان جورج بول نام‌گذاری شده‌اند، حالت‌های دوتایی را نشان می‌دهند؛ یعنی `true` یا `false`؛ هیچ ابهامی و هیچ حالت میانی‌ای وجود ندارد.

این مقادیر دوتایی پایهٔ همهٔ منطق محاسباتی هستند. در نهایت، هر تصمیمی که برنامهٔ شما می‌گیرد به ارزیابی یک مقدار بولی ختم می‌شود.

ایجاد متغیرهای بولی ساده است:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

این کار دو متغیر با مقادیر بولیِ صریح ایجاد می‌کند.

✅ نام بولی‌ها از جورج بول، ریاضی‌دان، فیلسوف و منطق‌دان انگلیسی، گرفته شده است (1815–1864).

## عملگرهای مقایسه و مقادیر بولی

در عمل، به‌ندرت مقادیر بولی را به‌صورت دستی تعیین می‌کنید. در عوض، آن‌ها را با ارزیابی شرط‌ها تولید می‌کنید: «آیا این عدد از آن یکی بزرگ‌تر است؟» یا «آیا این مقادیر با هم برابرند؟»

عملگرهای مقایسه این ارزیابی‌ها را ممکن می‌کنند. آن‌ها مقادیر را مقایسه می‌کنند و بر اساس رابطهٔ میان عملوندها، نتیجهٔ بولی برمی‌گردانند.

| نماد | توضیحات                                                                                                                                                   | مثال            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **کوچک‌تر از**: دو مقدار را مقایسه می‌کند و مقدار `true` را برمی‌گرداند، اگر مقدار سمت چپ از مقدار سمت راست کوچک‌تر باشد                              | `5 < 6 // true`    |
| `<=`   | **کوچک‌تر یا مساوی با**: دو مقدار را مقایسه می‌کند و مقدار `true` را برمی‌گرداند، اگر مقدار سمت چپ کوچک‌تر یا مساوی با مقدار سمت راست باشد      | `5 <= 6 // true`   |
| `>`    | **بزرگ‌تر از**: دو مقدار را مقایسه می‌کند و مقدار `true` را برمی‌گرداند، اگر مقدار سمت چپ از مقدار سمت راست بزرگ‌تر باشد                         | `5 > 6 // false`   |
| `>=`   | **بزرگ‌تر یا مساوی با**: دو مقدار را مقایسه می‌کند و مقدار `true` را برمی‌گرداند، اگر مقدار سمت چپ بزرگ‌تر یا مساوی با مقدار سمت راست باشد | `5 >= 6 // false`  |
| `===`  | **برابری دقیق**: دو مقدار را مقایسه می‌کند و مقدار `true` را برمی‌گرداند، اگر مقدارهای سمت راست و چپ برابر و از یک نوع داده باشند.       | `5 === 6 // false` |
| `!==`  | **نابرابری**: دو مقدار را مقایسه می‌کند و نتیجه‌ای بولیِ مخالف نتیجه‌ای را برمی‌گرداند که عملگر برابری دقیق برمی‌گرداند                                    | `5 !== 6 // true`  |

✅ با نوشتن چند مقایسه در کنسول مرورگرتان دانسته‌هایتان را بررسی کنید. آیا نتیجه‌ای که برمی‌گردد شما را شگفت‌زده می‌کند؟

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **سنجش تسلط بر مقایسه: درک منطق بولی**

**درک خود از مقایسه را بیازمایید:**
- به نظرتان چرا `===` (برابری دقیق) معمولاً به `==` (برابری سست)?
- ترجیح داده می‌شود؟ می‌توانید پیش‌بینی کنید که `5 === '5'` چه نتیجه‌ای برمی‌گرداند؟ دربارهٔ `5 == '5'`?
- چطور؟ تفاوت `!==` با `!=`?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> **نکتهٔ کاربردی**: همیشه برای بررسی برابری از `===` و `!==` استفاده کنید، مگر اینکه مشخصاً به تبدیل نوع نیاز داشته باشید. این کار از رفتارهای غیرمنتظره جلوگیری می‌کند!

## عبارت If

عبارت `if` در کد شما مثل طرح یک پرسش است: «اگر این شرط درست بود، این کار را انجام بده.» احتمالاً این مهم‌ترین ابزاری است که برای تصمیم‌گیری در JavaScript به کار می‌برید.

روش کار به این صورت است:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

شرط داخل پرانتز قرار می‌گیرد و اگر `true`باشد، JavaScript کد داخل آکولادها را اجرا می‌کند. اگر `false`باشد، JavaScript به‌سادگی از کل آن بلوک می‌گذرد.

معمولاً برای ساختن این شرط‌ها از عملگرهای مقایسه استفاده می‌کنید. بیایید یک مثال کاربردی ببینیم:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

از آنجا که `1000 >= 800` به `true`ارزیابی می‌شود، کد داخل بلوک اجرا می‌شود و عبارت «در حال خرید لپ‌تاپ جدید»!را در کنسول نمایش می‌دهد.

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## عبارت If..Else

اما اگر بخواهید وقتی شرط نادرست است برنامه کار دیگری انجام دهد چه؟ اینجاست که `else` به کار می‌آید؛ مثل داشتن یک برنامهٔ جایگزین.

عبارت `else` به شما امکان می‌دهد بگویید: «اگر این شرط درست نیست، به‌جایش آن کار دیگر را انجام بده.»

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

حالا، از آنجا که `500 >= 800` است، `false`است، JavaScript از بلوک اول می‌گذرد و به‌جای آن بلوک `else` را اجرا می‌کند. در کنسول عبارت «فعلاً توان خرید لپ‌تاپ جدید را ندارم»!را خواهید دید.

✅ برای سنجش درک خود از این کد و کد بعدی، آن‌ها را در کنسول مرورگر اجرا کنید. برای تغییر نتیجهٔ برگردانده‌شده، مقادیر متغیرهای currentMoney و laptopPrice را تغییر دهید. `console.log()`.

### 🎯 **سنجش منطق If-Else: مسیرهای انشعابی**

**درک خود از منطق شرطی را بیازمایید:**
- چه اتفاقی می‌افتد اگر `currentMoney` دقیقاً برابر باشد با `laptopPrice`?
- می‌توانید نمونه‌ای واقعی پیدا کنید که در آن منطق if-else مفید باشد؟
- چطور می‌توانید این منطق را برای مدیریت چند بازهٔ قیمتی گسترش دهید؟

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> **نکتهٔ کلیدی**: ساختار if-else تضمین می‌کند که دقیقاً یک مسیر انتخاب شود. به این ترتیب، برنامهٔ شما همیشه برای هر شرطی پاسخی دارد!

## عبارت Switch

گاهی لازم است یک مقدار را با چند گزینه مقایسه کنید. هرچند می‌توانید چندین عبارت `if..else` را پشت سر هم قرار دهید، این روش دست‌وپاگیر می‌شود. عبارت `switch` ساختاری منظم‌تر برای مدیریت چند مقدار مشخص فراهم می‌کند.

این مفهوم به سیستم‌های کلیدزنی مکانیکیِ مورد استفاده در مراکز تلفن اولیه شباهت دارد: یک مقدار ورودی تعیین می‌کند اجرا کدام مسیر مشخص را دنبال کند.

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

ساختار آن به این صورت است:
- JavaScript عبارت را یک بار ارزیابی می‌کند
- همهٔ موارد `case` را برای یافتن مورد مطابق بررسی می‌کند
- وقتی مورد مطابق را پیدا کند، بلوک کد مربوط به آن را اجرا می‌کند
- عبارت `break` به JavaScript می‌گوید متوقف شود و از switch خارج شود
- اگر هیچ موردی مطابق نبود، بلوک `default` را اجرا می‌کند (اگر وجود داشته باشد)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

در این مثال، JavaScript می‌بیند که `dayNumber` است، مورد `2`مطابق را پیدا می‌کند، `case 2`را روی `dayName` تنظیم می‌کند و سپس از switch خارج می‌شود. نتیجه؟ عبارت «امروز سه‌شنبه است» در کنسول ثبت می‌شود.

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ برای سنجش درک خود از این کد و کد بعدی، آن‌ها را در کنسول مرورگر اجرا کنید. برای تغییر نتیجهٔ برگردانده‌شده، مقدار متغیر a را تغییر دهید. `console.log()`.

### 🔄 **سنجش تسلط بر عبارت Switch: چند گزینه**

**درک خود از switch را بیازمایید:**
- اگر یک عبارت `break` را فراموش کنید چه اتفاقی می‌افتد؟
- چه زمانی از `switch` به‌جای چند عبارت `if-else` استفاده می‌کنید؟
- چرا مورد `default` مفید است، حتی اگر فکر کنید همهٔ حالت‌های ممکن را پوشش داده‌اید؟

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **روش پیشنهادی**: برای مقایسهٔ یک متغیر با چند مقدار مشخص، از `switch` استفاده کنید. برای بررسی بازه‌ها یا شرط‌های پیچیده، از `if-else` استفاده کنید!

## عملگرهای منطقی و مقادیر بولی

تصمیم‌های پیچیده اغلب به ارزیابی هم‌زمان چند شرط نیاز دارند. همان‌طور که جبر بولی به ریاضی‌دانان امکان می‌دهد عبارت‌های منطقی را با هم ترکیب کنند، برنامه‌نویسی نیز عملگرهای منطقی را برای پیوند دادن چند شرط بولی فراهم می‌کند.

این عملگرها با ترکیب ارزیابی‌های سادهٔ درست/و نادرست، منطق شرطی پیشرفته‌ای را ممکن می‌کنند.

| نماد | توضیحات                                                                                     | مثال                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **AND منطقی**: دو عبارت بولی را مقایسه می‌کند. مقدار درست را برمی‌گرداند **فقط** اگر هر دو طرف درست باشند | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **OR منطقی**: دو عبارت بولی را مقایسه می‌کند. اگر دست‌کم یکی از دو طرف درست باشد، مقدار درست را برمی‌گرداند     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **NOT منطقی**: مقدار مخالف یک عبارت بولی را برمی‌گرداند                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

این عملگرها به شما امکان می‌دهند شرط‌ها را به شکل‌های کاربردی ترکیب کنید:
- AND (`&&`) یعنی هر دو شرط باید درست باشند
- OR (`||`) یعنی دست‌کم یکی از شرط‌ها باید درست باشد  
- NOT (`!`) مقدار درست را به نادرست تبدیل می‌کند (و برعکس)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## شرط‌ها و تصمیم‌گیری با عملگرهای منطقی

بیایید ببینیم این عملگرهای منطقی در یک مثال واقع‌گرایانه‌تر چطور کار می‌کنند:

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

در این مثال، قیمت را با تخفیف ۲۰ درصدی محاسبه می‌کنیم (640)، سپس بررسی می‌کنیم آیا وجه موجود، قیمت کامل یا قیمت تخفیف‌خورده را پوشش می‌دهد. چون ۶۰۰ به آستانهٔ قیمت تخفیف‌خورده، یعنی ۶۴۰، می‌رسد، شرط درست ارزیابی می‌شود.

### 🧮 **سنجش عملگرهای منطقی: ترکیب شرط‌ها**

**درک خود از عملگرهای منطقی را بیازمایید:**
- در عبارت `A && B`، اگر A نادرست باشد چه اتفاقی می‌افتد؟ آیا B اصلاً ارزیابی می‌شود؟
- می‌توانید موقعیتی را تصور کنید که در آن به هر سه عملگر (&&, ||, !) با هم نیاز داشته باشید؟
- تفاوت `!user.isActive` با `user.isActive !== true`?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> **نکتهٔ بهینه‌سازی**: JavaScript از «ارزیابی اتصال کوتاه» استفاده می‌کند؛ در `A && B`، اگر A نادرست باشد، B اصلاً ارزیابی نمی‌شود. از این ویژگی به نفع خود استفاده کنید!

### عملگر نقیض

گاهی فکرکردن به زمانی که چیزی درست نیست آسان‌تر است. مثلاً به‌جای پرسیدن «آیا کاربر وارد حساب شده است؟» ممکن است بخواهید بپرسید «آیا کاربر وارد حساب نشده است؟» علامت تعجب (`!`) منطق را برایتان وارونه می‌کند.

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

عملگر `!` مثل این است که بگویید «مخالفِ ...»؛ اگر چیزی `true`, `!` باشد، آن را به `false`تبدیل می‌کند و برعکس.

### عبارت‌های سه‌تایی

برای انتساب‌های شرطی ساده، JavaScript عملگر **سه‌تایی**. را فراهم می‌کند. این نحوِ فشرده امکان می‌دهد یک عبارت شرطی را در یک خط بنویسید؛ روشی کاربردی برای انتساب یکی از دو مقدار بر اساس یک شرط.

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

این عبارت شبیه یک پرسش خوانده می‌شود: «آیا این شرط درست است؟ اگر بله، از این مقدار استفاده کن. اگر نه، از آن مقدار استفاده کن.»

در ادامه مثالی ملموس‌تر می‌بینید:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ کمی وقت بگذارید و این کد را چند بار بخوانید. می‌فهمید این عملگرها چطور کار می‌کنند؟

مفهوم این خط چنین است: «آیا `firstNumber` بزرگ‌تر است از `secondNumber`؟ اگر بله، مقدار `firstNumber` را در `biggestNumber`قرار بده. اگر نه، مقدار `secondNumber` را در `biggestNumber`."

قرار بده.» عملگر سه‌تایی فقط راه کوتاه‌تری برای نوشتن عبارت سنتی `if..else` است:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

هر دو روش نتیجه‌های یکسانی تولید می‌کنند. عملگر سه‌تایی کوتاه‌تر است، در حالی که ساختار سنتی if-else ممکن است برای شرط‌های پیچیده خواناتر باشد.

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 چالش

برنامه‌ای بسازید که ابتدا با عملگرهای منطقی نوشته شود و سپس آن را با استفاده از یک عبارت سه‌تایی بازنویسی کنید. کدام نحو را ترجیح می‌دهید؟

---

## چالش GitHub Copilot Agent 🚀

برای انجام چالش زیر از حالت Agent استفاده کنید:

**توضیحات:** یک محاسبه‌گر جامع نمره بسازید که چند مفهوم تصمیم‌گیری از این درس را نشان دهد؛ از جمله عبارت‌های if-else، عبارت‌های switch، عملگرهای منطقی و عبارت‌های سه‌تایی.

**درخواست:** یک برنامهٔ JavaScript بنویسید که نمرهٔ عددی یک دانش‌آموز را بگیرد (0-100) و بر اساس معیارهای زیر، نمرهٔ حرفی او را تعیین کند:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: کمتر از 60

الزامات:
1. برای تعیین نمرهٔ حرفی از یک دستور if-else استفاده کنید
2. برای بررسی اینکه آیا دانش‌آموز قبول می‌شود (grade >= 60) و AND افتخارات دارد (grade >= 90)، از عملگرهای منطقی استفاده کنید
3. برای ارائهٔ بازخورد مشخص برای هر نمرهٔ حرفی از یک دستور switch استفاده کنید
4. برای تعیین اینکه آیا دانش‌آموز واجد شرایط شرکت در دورهٔ بعدی است (grade >= 70)، از عملگر سه‌تایی استفاده کنید
5. برای اطمینان از اینکه نمره بین 0 و 100 است، اعتبارسنجی ورودی را در نظر بگیرید

برنامه‌تان را با نمره‌های مختلف، از جمله موارد مرزی مانند 59، 60، 89 و 90 و همچنین ورودی‌های نامعتبر آزمایش کنید.

در اینجا دربارهٔ [حالت عامل](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) بیشتر بیاموزید.


## آزمون پس از درس

[آزمون پس از درس](https://ff-quizzes.netlify.app/web/quiz/12)

## مرور و مطالعهٔ فردی

دربارهٔ عملگرهای زیادی که در دسترس کاربر هستند [در MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators) بیشتر بخوانید.

[راهنمای جست‌وجوی عملگر](https://joshwcomeau.com/operator-lookup/) فوق‌العادهٔ جاش کومو را ببینید!

## تکلیف

[عملگرها](assignment.md)

---

## 🧠 **خلاصهٔ جعبه‌ابزار تصمیم‌گیری شما**

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 مسیر تسلط شما بر تصمیم‌گیری در جاوااسکریپت

### ⚡ **در ۵ دقیقهٔ آینده چه کارهایی می‌توانید انجام دهید**
- [ ] عملگرهای مقایسه را در کنسول مرورگرتان تمرین کنید
- [ ] یک دستور سادهٔ if-else بنویسید که سن شما را بررسی کند
- [ ] این چالش را امتحان کنید: یک if-else را با استفاده از عملگر سه‌تایی بازنویسی کنید
- [ ] بررسی کنید با مقادیر مختلف «truthy» و «falsy» چه اتفاقی می‌افتد

### 🎯 **در این یک ساعت چه کارهایی می‌توانید انجام دهید**
- [ ] آزمون پس از درس را کامل کنید و هر مفهوم گیج‌کننده‌ای را مرور کنید
- [ ] محاسبه‌گر جامع نمره را از چالش GitHub Copilot بسازید
- [ ] برای یک موقعیت واقعی (مثل انتخاب لباس) یک درخت تصمیم ساده ایجاد کنید
- [ ] ترکیب چند شرط را با عملگرهای منطقی تمرین کنید
- [ ] دستورهای switch را برای موارد استفادهٔ مختلف آزمایش کنید

### 📅 **تسلط بر منطق در یک هفته**
- [ ] تکلیف عملگرها را با مثال‌های خلاقانه کامل کنید
- [ ] با استفاده از ساختارهای شرطی گوناگون، یک برنامهٔ آزمون کوچک بسازید
- [ ] یک اعتبارسنج فرم بسازید که چندین شرط ورودی را بررسی کند
- [ ] تمرین‌های [راهنمای جست‌وجوی عملگر](https://joshwcomeau.com/operator-lookup/) جاش کومو را انجام دهید
- [ ] کدهای موجود را بازآرایی کنید تا از ساختارهای شرطی مناسب‌تری استفاده کنند
- [ ] ارزیابی اتصال کوتاه و پیامدهای آن برای کارایی را مطالعه کنید

### 🌟 **دگرگونی شما در یک ماه**
- [ ] بر شرط‌های تو‌در‌تو و پیچیده مسلط شوید و خوانایی کد را حفظ کنید
- [ ] برنامه‌ای با منطق تصمیم‌گیری پیشرفته بسازید
- [ ] با بهبود منطق شرطی در پروژه‌های موجود، به نرم‌افزارهای متن‌باز کمک کنید
- [ ] دربارهٔ ساختارهای شرطی گوناگون و زمان استفاده از هرکدام به شخص دیگری آموزش دهید
- [ ] رویکردهای برنامه‌نویسی تابعی به منطق شرطی را بررسی کنید
- [ ] یک راهنمای مرجع شخصی برای بهترین روش‌های شرط‌نویسی تهیه کنید

### 🏆 **ارزیابی نهایی قهرمان تصمیم‌گیری**

**تسلط خود بر تفکر منطقی را جشن بگیرید:**
- پیچیده‌ترین منطق تصمیم‌گیری‌ای که با موفقیت پیاده‌سازی کرده‌اید چیست؟
- کدام ساختار شرطی برایتان طبیعی‌تر است و چرا؟
- یادگیری دربارهٔ عملگرهای منطقی چه تغییری در رویکرد شما به حل مسئله ایجاد کرده است؟
- کدام کاربرد دنیای واقعی از منطق تصمیم‌گیری پیشرفته سود می‌برد؟

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **هنر تصمیم‌گیری دیجیتال را آموخته‌اید!** هر برنامهٔ تعاملی برای پاسخ‌گویی هوشمندانه به کنش‌های کاربر و شرایط در حال تغییر، به منطق شرطی متکی است. اکنون می‌دانید چگونه برنامه‌هایتان را به فکر کردن، ارزیابی و انتخاب پاسخ‌های مناسب وادار کنید. این بنیان منطقی، نیروی محرکهٔ همهٔ برنامه‌های پویایی خواهد بود که می‌سازید! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->