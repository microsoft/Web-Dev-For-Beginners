# JavaScript کی بنیادی باتیں: فیصلے کرنا

![JavaScript کی بنیادی باتیں - فیصلے کرنا](../../../../translated_images/ur/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> اسکیچ نوٹ [Tomomi Imura](https://twitter.com/girlie_mac)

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

کیا آپ نے کبھی سوچا ہے کہ ایپلیکیشنز سمجھ داری سے فیصلے کیسے کرتی ہیں؟ مثلاً نیویگیشن سسٹم تیز ترین راستہ کیسے چنتا ہے، یا تھرموسٹیٹ کب حرارت چلانے کا فیصلہ کیسے کرتا ہے؟ پروگرامنگ میں فیصلہ سازی کا بنیادی تصور یہی ہے۔

جس طرح چارلس بیبیج کا تجزیاتی انجن حالات کے مطابق آپریشنز کی مختلف ترتیبوں پر عمل کرنے کے لیے بنایا گیا تھا، اسی طرح جدید JavaScript پروگراموں کو بدلتے حالات کے مطابق فیصلے کرنے ہوتے ہیں۔ شاخوں میں جانے اور فیصلے کرنے کی یہی صلاحیت جامد کوڈ کو متحرک اور ذہین ایپلیکیشنز میں بدلتی ہے۔

اس سبق میں آپ سیکھیں گے کہ اپنے پروگراموں میں مشروط منطق کیسے نافذ کی جاتی ہے۔ ہم مشروط بیانات، موازنہ کرنے والے آپریٹرز، اور منطقی اظہارات کا جائزہ لیں گے، جو آپ کے کوڈ کو حالات کا جائزہ لے کر مناسب ردِعمل دینے دیتے ہیں۔

## سبق سے پہلے کا کوئز

[سبق سے پہلے کا کوئز](https://ff-quizzes.netlify.app/web/quiz/11)

فیصلے کرنے اور پروگرام کے بہاؤ کو کنٹرول کرنے کی صلاحیت پروگرامنگ کا بنیادی حصہ ہے۔ اس حصے میں بتایا گیا ہے کہ بولین قدروں اور مشروط منطق کے ذریعے اپنے JavaScript پروگراموں کے عمل درآمد کے راستے کو کیسے کنٹرول کیا جائے۔

[![فیصلے کرنا](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> فیصلے کرنے کے بارے میں ویڈیو دیکھنے کے لیے اوپر دی گئی تصویر پر کلک کریں۔

> آپ یہ سبق یہاں لے سکتے ہیں: [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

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

## بولین قدروں کا مختصر اعادہ

فیصلہ سازی کا جائزہ لینے سے پہلے، آئیے پچھلے سبق کی بولین قدروں کو پھر سے دیکھتے ہیں۔ ریاضی دان جارج بول کے نام پر رکھی گئی یہ قدریں دو میں سے ایک حالت ظاہر کرتی ہیں — یا تو `true` یا `false`۔ اس میں کوئی ابہام یا درمیانی صورت نہیں ہوتی۔

یہ دوئی قدریں تمام کمپیوٹیشنل منطق کی بنیاد ہیں۔ آپ کا پروگرام جو بھی فیصلہ کرتا ہے، آخرکار وہ بولین قدر کے جائزے پر آ کر ختم ہوتا ہے۔

بولین متغیرات بنانا آسان ہے:

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

اس سے واضح بولین قدروں والے دو متغیر بنتے ہیں۔

✅ بولین کا نام انگریز ریاضی دان، فلسفی اور منطق دان جارج بول کے نام پر رکھا گیا ہے (1815–1864).

## موازنہ کرنے والے آپریٹرز اور بولین قدریں

عملی طور پر، آپ شاذ ہی بولین قدریں خود مقرر کریں گے۔ اس کے بجائے، آپ حالات کا جائزہ لے کر انہیں بنائیں گے: ”کیا یہ عدد اُس عدد سے بڑا ہے؟“ یا ”کیا یہ قدریں برابر ہیں؟“

موازنہ کرنے والے آپریٹرز ان جائزوں کو ممکن بناتے ہیں۔ یہ قدروں کا موازنہ کرتے ہیں اور آپرینڈز کے باہمی تعلق کی بنیاد پر بولین نتائج لوٹاتے ہیں۔

| علامت | تفصیل                                                                                                                                                   | مثال            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **سے کم**: دو قدروں کا موازنہ کرتا ہے اور `true` بولین ڈیٹا ٹائپ لوٹاتا ہے، اگر بائیں طرف کی قدر دائیں طرف کی قدر سے کم ہو                              | `5 < 6 // true`    |
| `<=`   | **سے کم یا برابر**: دو قدروں کا موازنہ کرتا ہے اور `true` بولین ڈیٹا ٹائپ لوٹاتا ہے، اگر بائیں طرف کی قدر دائیں طرف کی قدر سے کم یا اس کے برابر ہو      | `5 <= 6 // true`   |
| `>`    | **سے زیادہ**: دو قدروں کا موازنہ کرتا ہے اور `true` بولین ڈیٹا ٹائپ لوٹاتا ہے، اگر بائیں طرف کی قدر دائیں طرف کی قدر سے بڑی ہو                         | `5 > 6 // false`   |
| `>=`   | **سے زیادہ یا برابر**: دو قدروں کا موازنہ کرتا ہے اور `true` بولین ڈیٹا ٹائپ لوٹاتا ہے، اگر بائیں طرف کی قدر دائیں طرف کی قدر سے بڑی یا اس کے برابر ہو | `5 >= 6 // false`  |
| `===`  | **سخت مساوات**: دو قدروں کا موازنہ کرتا ہے اور `true` بولین ڈیٹا ٹائپ لوٹاتا ہے، اگر دائیں اور بائیں طرف کی قدریں برابر ہوں اور ان کا ڈیٹا ٹائپ بھی ایک جیسا ہو۔       | `5 === 6 // false` |
| `!==`  | **عدم مساوات**: دو قدروں کا موازنہ کرتا ہے اور وہ بولین قدر لوٹاتا ہے جو سخت مساوات والا آپریٹر لوٹاتا، اس کے برعکس ہوتی ہے                                    | `5 !== 6 // true`  |

✅ اپنے براؤزر کے کنسول میں چند موازنے لکھ کر اپنی معلومات جانچیں۔ کیا کسی نتیجے نے آپ کو حیران کیا؟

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

### 🧠 **موازنہ میں مہارت کا جائزہ: بولین منطق کو سمجھنا**

**موازنہ سے متعلق اپنی سمجھ بوجھ جانچیں:**
- آپ کے خیال میں `===` (سخت مساوات) کو عموماً `==` (ڈھیلی مساوات)?
- کی جگہ کیوں ترجیح دی جاتی ہے؟ کیا آپ اندازہ لگا سکتے ہیں کہ `5 === '5'` کیا نتیجہ دے گا؟ اور `5 == '5'`?
- میں کیا فرق ہے؟ `!==` اور `!=`?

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

> **ماہر کا مشورہ**: ہمیشہ `===` اور `!==` کو مساوات کی جانچ کے لیے استعمال کریں، سوائے اس صورت کے جب آپ کو خاص طور پر ٹائپ کی تبدیلی درکار ہو۔ اس سے غیر متوقع رویے سے بچا جا سکتا ہے!

## If بیان

یہ `if` بیان آپ کے کوڈ میں سوال پوچھنے جیسا ہے: ”اگر یہ شرط درست ہو، تو یہ کام کرو۔“ JavaScript میں فیصلے کرنے کے لیے شاید یہی سب سے اہم ٹول ہے۔

یہ اس طرح کام کرتا ہے:

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

شرط قوسین کے اندر لکھی جاتی ہے، اور اگر وہ `true`ہو تو JavaScript خمیدہ قوسین کے اندر موجود کوڈ چلاتا ہے۔ اگر وہ `false`ہو تو JavaScript اس پورے بلاک کو نظرانداز کر دیتا ہے۔

آپ اکثر یہ شرائط بنانے کے لیے موازنہ کرنے والے آپریٹرز استعمال کریں گے۔ آئیے ایک عملی مثال دیکھتے ہیں:

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

چونکہ `1000 >= 800` کا نتیجہ `true`آتا ہے، اس لیے بلاک کے اندر موجود کوڈ چلتا ہے اور کنسول میں ”نیا لیپ ٹاپ لینا“ دکھاتا ہے!۔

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

## If..Else بیان

لیکن اگر آپ چاہتے ہیں کہ شرط غلط ہونے پر آپ کا پروگرام کوئی اور کام کرے تو کیا ہوگا؟ اسی کام کے لیے `else` استعمال ہوتا ہے — یہ متبادل منصوبہ رکھنے جیسا ہے۔

یہ `else` بیان آپ کو یہ کہنے کا طریقہ دیتا ہے: ”اگر یہ شرط درست نہیں، تو اس کے بجائے یہ دوسرا کام کرو۔“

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

اب چونکہ `500 >= 800` ہے `false`، اس لیے JavaScript پہلا بلاک چھوڑ کر اس کے بجائے `else` بلاک چلاتا ہے۔ آپ کو کنسول میں ”ابھی نیا لیپ ٹاپ خریدنے کی استطاعت نہیں“ دکھائی دے گا!۔

✅ اس کوڈ اور اگلے کوڈ کو براؤزر کنسول میں چلا کر اپنی سمجھ بوجھ جانچیں۔ واپس آنے والی قدر بدلنے کے لیے currentMoney اور laptopPrice متغیرات کی قدریں تبدیل کریں `console.log()`.

### 🎯 **If-Else منطق کا جائزہ: شاخ دار راستے**

**مشروط منطق کے بارے میں اپنی سمجھ جانچیں:**
- اگر `currentMoney` بالکل برابر ہو تو کیا ہوگا `laptopPrice`?
- کیا آپ حقیقی زندگی کی کوئی ایسی صورت سوچ سکتے ہیں جہاں if-else منطق مفید ہو؟
- آپ اسے قیمتوں کی کئی حدوں سے نمٹنے کے لیے کیسے بڑھا سکتے ہیں؟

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

> **اہم نکتہ**: If-else یقینی بناتا ہے کہ بالکل ایک راستہ اختیار کیا جائے۔ اس سے ضمانت ملتی ہے کہ آپ کا پروگرام ہر شرط کے لیے کوئی نہ کوئی ردِعمل دے گا!

## Switch بیان

کبھی کبھی آپ کو ایک قدر کا کئی ممکنہ اختیارات سے موازنہ کرنا ہوتا ہے۔ اگرچہ آپ کئی `if..else` بیانات ایک کے بعد ایک استعمال کر سکتے ہیں، لیکن یہ طریقہ الجھاؤ پیدا کرتا ہے۔ `switch` بیان کئی الگ الگ قدروں کو سنبھالنے کے لیے زیادہ صاف ساخت فراہم کرتا ہے۔

یہ تصور ابتدائی ٹیلی فون ایکسچینج میں استعمال ہونے والے میکانی سوئچنگ نظاموں سے ملتا جلتا ہے — ایک ان پٹ قدر طے کرتی ہے کہ عمل درآمد کس مخصوص راستے پر آگے بڑھے گا۔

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

اس کی ساخت یوں ہوتی ہے:
- JavaScript اظہار کا ایک بار جائزہ لیتا ہے
- یہ ہر `case` میں مماثلت تلاش کرتا ہے
- مماثلت ملنے پر یہ کوڈ کا متعلقہ بلاک چلاتا ہے
- یہ `break` JavaScript کو رکنے اور switch سے باہر نکلنے کا کہتا ہے
- اگر کوئی case مماثل نہ ہو، تو یہ `default` بلاک چلاتا ہے (اگر آپ نے ایسا بلاک دیا ہو)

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

اس مثال میں، JavaScript دیکھتا ہے کہ `dayNumber` ہے `2`، پھر مماثل `case 2`تلاش کرتا ہے، `dayName` کی قدر ”Tuesday“ مقرر کرتا ہے اور پھر switch سے باہر نکل جاتا ہے۔ نتیجہ؟ کنسول میں ”آج منگل ہے“ درج ہوتا ہے۔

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

✅ اس کوڈ اور اگلے کوڈ کو براؤزر کنسول میں چلا کر اپنی سمجھ بوجھ جانچیں۔ واپس آنے والی قدر بدلنے کے لیے متغیر a کی قدر تبدیل کریں `console.log()`.

### 🔄 **Switch بیان میں مہارت: متعدد اختیارات**

**switch کے بارے میں اپنی سمجھ جانچیں:**
- اگر آپ `break` بیان بھول جائیں تو کیا ہوگا؟
- آپ کئی `switch` بیانات کے بجائے `if-else` کب استعمال کریں گے؟
- یہ `default` case کیوں مفید ہے، چاہے آپ کو لگتا ہو کہ آپ نے تمام امکانات کا احاطہ کر لیا ہے؟

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **بہترین طریقہ**: استعمال کریں `switch` جب ایک متغیر کا کئی مخصوص قدروں سے موازنہ کرنا ہو۔ حدود کی جانچ یا پیچیدہ شرائط کے لیے `if-else` استعمال کریں!

## منطقی آپریٹرز اور بولین قدریں

پیچیدہ فیصلوں میں اکثر بیک وقت کئی شرائط کا جائزہ لینا پڑتا ہے۔ جس طرح بولین الجبرا ریاضی دانوں کو منطقی اظہارات یکجا کرنے دیتا ہے، اسی طرح پروگرامنگ میں منطقی آپریٹرز کئی بولین شرائط کو جوڑتے ہیں۔

یہ آپریٹرز سادہ درست/غلط جائزوں کو ملا کر نفیس مشروط منطق ممکن بناتے ہیں۔

| علامت | تفصیل                                                                                     | مثال                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **منطقی AND**: دو بولین اظہارات کا موازنہ کرتا ہے۔ درست لوٹاتا ہے **صرف** اس صورت میں جب دونوں طرف کی قدریں درست ہوں | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **منطقی OR**: دو بولین اظہارات کا موازنہ کرتا ہے۔ اگر کم از کم ایک طرف کی قدر درست ہو تو درست لوٹاتا ہے     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **منطقی NOT**: بولین اظہار کی الٹی قدر لوٹاتا ہے                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

یہ آپریٹرز آپ کو شرائط کو مفید طریقوں سے جوڑنے دیتے ہیں:
- AND (`&&`) کا مطلب ہے کہ دونوں شرائط درست ہونی چاہییں
- OR (`||`) کا مطلب ہے کہ کم از کم ایک شرط درست ہونی چاہیے  
- NOT (`!`) درست کو غلط میں بدل دیتا ہے (اور اس کے برعکس بھی)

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

## منطقی آپریٹرز کے ذریعے شرائط اور فیصلے

آئیے ایک زیادہ حقیقی مثال کے ذریعے ان منطقی آپریٹرز کو عمل میں دیکھتے ہیں:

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

اس مثال میں ہم 20% رعایت والی قیمت کا حساب لگاتے ہیں (640)، پھر جانچتے ہیں کہ آیا ہمارے دستیاب پیسے پوری قیمت یا رعایتی قیمت میں سے کسی ایک کے لیے کافی ہیں۔ چونکہ 600 رعایتی قیمت 640 کی حد تک پہنچتا ہے، اس لیے شرط کا نتیجہ درست آتا ہے۔

### 🧮 **منطقی آپریٹرز کا جائزہ: شرائط کو یکجا کرنا**

**منطقی آپریٹرز کے بارے میں اپنی سمجھ جانچیں:**
- اظہار `A && B`میں اگر A غلط ہو تو کیا ہوگا؟ کیا B کا جائزہ بھی لیا جائے گا؟
- کیا آپ ایسی صورت سوچ سکتے ہیں جہاں تینوں آپریٹرز (&&, ||, !) ایک ساتھ درکار ہوں؟
- میں کیا فرق ہے؟ `!user.isActive` اور `user.isActive !== true`?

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

> **کارکردگی کا مشورہ**: JavaScript ”شارٹ سرکٹ جانچ“ استعمال کرتا ہے — `A && B`میں، اگر A غلط ہو تو B کا جائزہ بھی نہیں لیا جاتا۔ اس بات سے فائدہ اٹھائیں!

### نفی کا آپریٹر

کبھی کبھی یہ سوچنا آسان ہوتا ہے کہ کوئی چیز کب درست نہیں ہوتی۔ مثلاً یہ پوچھنے کے بجائے کہ ”کیا صارف لاگ اِن ہے؟“ آپ پوچھنا چاہیں گے: ”کیا صارف لاگ اِن نہیں ہے؟“ فجائیہ کی علامت (`!`) آپ کے لیے منطق کو الٹ دیتی ہے۔

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

یہ `!` آپریٹر ”اس کے برعکس“ کہنے جیسا ہے — اگر کوئی چیز `true`, `!` ہو تو یہ اسے `false`بنا دیتا ہے، اور اس کے برعکس بھی۔

### ٹرنری اظہارات

سادہ مشروط اسائنمنٹ کے لیے، JavaScript میں **ٹرنری آپریٹر**. موجود ہے۔ یہ مختصر نحو آپ کو ایک ہی سطر میں مشروط اظہار لکھنے دیتی ہے؛ یہ اُس وقت مفید ہے جب کسی شرط کی بنیاد پر دو میں سے ایک قدر مقرر کرنی ہو۔

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

اسے سوال کی طرح پڑھا جا سکتا ہے: ”کیا یہ شرط درست ہے؟ ہاں ہو تو یہ قدر استعمال کرو۔ نہیں ہو تو وہ قدر استعمال کرو۔“

ذیل میں ایک زیادہ واضح مثال ہے:

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ اس کوڈ کو چند بار پڑھنے کے لیے ایک لمحہ نکالیں۔ کیا آپ سمجھتے ہیں کہ یہ آپریٹرز کیسے کام کر رہے ہیں؟

یہ سطر یوں کہہ رہی ہے: ”کیا `firstNumber` سے بڑا ہے `secondNumber`؟ ہاں ہو تو `firstNumber` میں رکھو `biggestNumber`۔ نہیں ہو تو `secondNumber` میں رکھو `biggestNumber`."

ٹرنری آپریٹر اس روایتی `if..else` بیان کو لکھنے کا صرف ایک مختصر طریقہ ہے:

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

دونوں طریقوں سے ایک جیسے نتائج حاصل ہوتے ہیں۔ ٹرنری آپریٹر مختصر ہے، جبکہ پیچیدہ شرائط کے لیے روایتی if-else ساخت زیادہ قابلِ مطالعہ ہو سکتی ہے۔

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



## 🚀 چیلنج

ایک پروگرام بنائیں جو پہلے منطقی آپریٹرز کے ساتھ لکھا گیا ہو، پھر اسے ٹرنری اظہار استعمال کرتے ہوئے دوبارہ لکھیں۔ آپ کو کون سا انداز زیادہ پسند ہے؟

---

## GitHub Copilot ایجنٹ چیلنج 🚀

درج ذیل چیلنج مکمل کرنے کے لیے Agent موڈ استعمال کریں:

**تفصیل:** ایک جامع گریڈ کیلکولیٹر بنائیں جو اس سبق کے فیصلہ سازی کے متعدد تصورات دکھائے، جن میں if-else بیانات، switch بیانات، منطقی آپریٹرز اور ٹرنری اظہارات شامل ہوں۔

**پرامپٹ:** ایک JavaScript پروگرام لکھیں جو طالب علم کا عددی اسکور لے (0-100) اور درج ذیل معیار کے مطابق اس کا حرفی گریڈ متعین کرے:
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: 60 سے کم

تقاضے:
1. حرفی گریڈ معلوم کرنے کے لیے if-else اسٹیٹمنٹ استعمال کریں
2. یہ جانچنے کے لیے منطقی آپریٹرز استعمال کریں کہ آیا طالب علم پاس ہے (grade >= 60) اور اعزازات کا اہل ہے (grade >= 90)
3. ہر حرفی گریڈ کے لیے مخصوص رائے دینے کے لیے switch اسٹیٹمنٹ استعمال کریں
4. یہ معلوم کرنے کے لیے ternary آپریٹر استعمال کریں کہ آیا طالب علم اگلے کورس کے لیے اہل ہے (grade >= 70)
5. یہ یقینی بنانے کے لیے ان پٹ کی توثیق شامل کریں کہ اسکور 0 سے 100 کے درمیان ہو

اپنے پروگرام کو مختلف اسکورز کے ساتھ آزمائیں، جن میں 59، 60، 89، 90 جیسے حدی معاملات اور غلط ان پٹس شامل ہوں۔

[ایجنٹ موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) کے بارے میں یہاں مزید جانیں۔


## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://ff-quizzes.netlify.app/web/quiz/12)

## دہرائی اور خود مطالعہ

صارف کے لیے دستیاب بہت سے آپریٹرز کے بارے میں مزید [MDN پر](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators) پڑھیں۔

جوش کومیو کی شاندار [آپریٹر تلاش](https://joshwcomeau.com/operator-lookup/) سے استفادہ کریں!

## اسائنمنٹ

[آپریٹرز](assignment.md)

---

## 🧠 **آپ کے فیصلہ سازی کے ٹول کٹ کا خلاصہ**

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

## 🚀 جاوا اسکرپٹ میں فیصلہ سازی پر مہارت حاصل کرنے کا آپ کا سفر

### ⚡ **اگلے 5 منٹ میں آپ کیا کر سکتے ہیں**
- [ ] اپنے براؤزر کے کنسول میں موازنہ کے آپریٹرز کی مشق کریں
- [ ] اپنی عمر جانچنے والا ایک سادہ if-else اسٹیٹمنٹ لکھیں
- [ ] یہ چیلنج آزمائیں: if-else کو ternary آپریٹر سے دوبارہ لکھیں
- [ ] مختلف "truthy" اور "falsy" قدروں کے ساتھ دیکھیں کہ کیا ہوتا ہے

### 🎯 **اس ایک گھنٹے میں آپ کیا کر سکتے ہیں**
- [ ] سبق کے بعد کا کوئز مکمل کریں اور الجھن پیدا کرنے والے تصورات کا جائزہ لیں
- [ ] GitHub Copilot چیلنج سے مکمل گریڈ کیلکولیٹر بنائیں
- [ ] حقیقی دنیا کی کسی صورتِ حال کے لیے ایک سادہ فیصلہ جاتی درخت بنائیں (مثلاً کیا پہننا ہے)
- [ ] منطقی آپریٹرز کے ساتھ متعدد شرائط کو ملانے کی مشق کریں
- [ ] مختلف استعمالات کے لیے switch اسٹیٹمنٹس آزمائیں

### 📅 **منطق پر مہارت حاصل کرنے کا آپ کا ہفتہ بھر کا منصوبہ**
- [ ] تخلیقی مثالوں کے ساتھ آپریٹرز کی اسائنمنٹ مکمل کریں
- [ ] مختلف مشروط ساختیں استعمال کرتے ہوئے ایک چھوٹی کوئز ایپلیکیشن بنائیں
- [ ] ایک ایسا فارم ویلیڈیٹر بنائیں جو ان پٹ کی متعدد شرائط جانچے
- [ ] جوش کومیو کی [آپریٹر تلاش](https://joshwcomeau.com/operator-lookup/) کی مشقیں کریں
- [ ] موجودہ کوڈ کو زیادہ موزوں مشروط ساختیں استعمال کرنے کے لیے بہتر بنائیں
- [ ] شارٹ سرکٹ ایویلیوایشن اور کارکردگی پر اس کے اثرات کا مطالعہ کریں

### 🌟 **آپ کی ایک ماہ کی تبدیلی**
- [ ] پیچیدہ اندر در اندر شرائط پر مہارت حاصل کریں اور کوڈ کو پڑھنے میں آسان رکھیں
- [ ] فیصلہ سازی کے نفیس منطق کے ساتھ ایک ایپلیکیشن بنائیں
- [ ] موجودہ منصوبوں میں مشروط منطق بہتر بنا کر اوپن سورس میں حصہ لیں
- [ ] کسی اور کو مختلف مشروط ساختوں اور ان کے استعمال کے مواقع کے بارے میں سکھائیں
- [ ] مشروط منطق کے لیے فنکشنل پروگرامنگ کے طریقوں کو دریافت کریں
- [ ] مشروط منطق کے بہترین طریقوں کے لیے ذاتی رہنما بنائیں

### 🏆 **فیصلہ سازی کے چیمپیئن کے طور پر آخری جائزہ**

**منطقی سوچ پر اپنی مہارت کا جشن منائیں:**
- آپ نے کامیابی سے فیصلہ سازی کی سب سے پیچیدہ کون سی منطق نافذ کی ہے؟
- کون سی مشروط ساخت آپ کو سب سے زیادہ فطری لگتی ہے، اور کیوں؟
- منطقی آپریٹرز کے بارے میں سیکھنے سے مسائل حل کرنے کا آپ کا طریقہ کیسے بدلا ہے؟
- فیصلہ سازی کی نفیس منطق سے حقیقی دنیا کی کس ایپلیکیشن کو فائدہ ہوگا؟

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

> 🧠 **آپ نے ڈیجیٹل فیصلہ سازی کے فن میں مہارت حاصل کر لی ہے!** ہر انٹرایکٹو ایپلیکیشن صارف کے اعمال اور بدلتے حالات پر ذہانت سے ردِعمل دینے کے لیے مشروط منطق پر انحصار کرتی ہے۔ اب آپ جانتے ہیں کہ اپنے پروگراموں کو کیسے سوچنے، جانچنے اور مناسب ردِعمل منتخب کرنے کے قابل بنانا ہے۔ یہ منطقی بنیاد آپ کی بنائی ہوئی ہر متحرک ایپلیکیشن کو طاقت دے گی! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->