# JavaScript کی بنیادی باتیں: ارے اور لوپس

![JavaScript کی بنیادی باتیں - ارے](../../../../translated_images/ur/webdev101-js-arrays.439d7528b8a29455.webp)
> اسکیچ نوٹ [Tomomi Imura](https://twitter.com/girlie_mac)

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

## لیکچر سے پہلے کا کوئز
[لیکچر سے پہلے کا کوئز](https://ff-quizzes.netlify.app/web/quiz/13)

کیا آپ نے کبھی سوچا ہے کہ ویب سائٹس خریداری کی ٹوکری کی اشیا کا حساب کیسے رکھتی ہیں یا آپ کے دوستوں کی فہرست کیسے دکھاتی ہیں؟ اس کام میں ارے اور لوپس مدد دیتے ہیں۔ ارے ایسے ڈیجیٹل کنٹینرز کی طرح ہیں جن میں معلومات کے کئی ٹکڑے رکھے جا سکتے ہیں، جبکہ لوپس آپ کو بار بار کوڈ لکھے بغیر اس تمام ڈیٹا پر مؤثر طریقے سے کام کرنے دیتے ہیں۔

یہ دونوں تصورات مل کر آپ کے پروگراموں میں معلومات سنبھالنے کی بنیاد بناتے ہیں۔ آپ ہر قدم الگ الگ لکھنے کے بجائے ایسا ذہین اور مؤثر کوڈ بنانا سیکھیں گے جو سینکڑوں یا ہزاروں آئٹمز پر تیزی سے کارروائی کر سکے۔

اس سبق کے اختتام تک آپ کو سمجھ آ جائے گا کہ صرف چند سطروں کے کوڈ سے پیچیدہ ڈیٹا کے کام کیسے انجام دیے جا سکتے ہیں۔ آئیے پروگرامنگ کے ان اہم تصورات کو دریافت کریں۔

[![ارے](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arrays")

[![لوپس](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Loops")

> 🎥 ارے اور لوپس کے بارے میں ویڈیوز دیکھنے کے لیے اوپر دی گئی تصاویر پر کلک کریں۔

> آپ یہ سبق [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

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

## ارے

ارے کو ڈیجیٹل فائلنگ کیبنٹ سمجھیں—ہر دراز میں ایک دستاویز رکھنے کے بجائے، آپ کئی متعلقہ آئٹمز کو ایک ہی منظم کنٹینر میں ترتیب دے سکتے ہیں۔ پروگرامنگ کی اصطلاح میں، ارے آپ کو معلومات کے کئی ٹکڑوں کو ایک منظم پیکیج میں محفوظ کرنے دیتے ہیں۔

چاہے آپ فوٹو گیلری بنا رہے ہوں، کرنے کے کاموں کی فہرست سنبھال رہے ہوں، یا کسی گیم میں اعلیٰ اسکور کا حساب رکھ رہے ہوں، ارے ڈیٹا کو منظم کرنے کی بنیاد فراہم کرتے ہیں۔ آئیے دیکھتے ہیں کہ یہ کیسے کام کرتے ہیں۔

✅ ارے ہمارے اردگرد ہر جگہ موجود ہیں! کیا آپ کسی حقیقی زندگی کی مثال کے بارے میں سوچ سکتے ہیں، جیسے سولر پینلز کا ارے؟

### ارے بنانا

ارے بنانا بہت آسان ہے—بس مربع بریکٹس استعمال کریں!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**یہاں کیا ہو رہا ہے?**
آپ نے ابھی ان مربع بریکٹس کا استعمال کرکے ایک خالی کنٹینر بنایا ہے `[]`. اسے خالی لائبریری کی شیلف کی طرح سمجھیں—یہ ان کتابوں کو رکھنے کے لیے تیار ہے جنہیں آپ وہاں ترتیب دینا چاہتے ہیں۔

آپ شروع ہی میں اپنے ارے کو ابتدائی قدروں سے بھی پُر کر سکتے ہیں:

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**غور کرنے کی دلچسپ باتیں:**
- آپ ایک ہی ارے میں متن، اعداد، یا حتیٰ کہ true/اور false قدریں بھی محفوظ کر سکتے ہیں
- ہر آئٹم کو کوما سے الگ کریں—بس اتنا ہی آسان!
- ارے متعلقہ معلومات کو ایک ساتھ رکھنے کے لیے بہترین ہیں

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

### ارے کی انڈیکسنگ

شروع میں یہ بات کچھ غیر معمولی لگ سکتی ہے: ارے اپنے آئٹمز کی گنتی 1 کے بجائے 0 سے شروع کرتے ہیں۔ صفر سے شروع ہونے والی یہ انڈیکسنگ کمپیوٹر میموری کے کام کرنے کے طریقے سے جڑی ہے—C جیسی ابتدائی کمپیوٹر زبانوں کے زمانے سے یہ پروگرامنگ کا رواج رہا ہے۔ ارے میں ہر جگہ کا اپنا ایک پتا نمبر ہوتا ہے جسے **انڈیکس**.

| انڈیکس | قدر | تفصیل |
|-------|-------|-------------|
| 0 | "Chocolate" | پہلا عنصر |
| 1 | "Strawberry" | دوسرا عنصر |
| 2 | "Vanilla" | تیسرا عنصر |
| 3 | "Pistachio" | چوتھا عنصر |
| 4 | "Rocky Road" | پانچواں عنصر |

✅ کیا آپ کو یہ بات حیران کرتی ہے کہ ارے صفر انڈیکس سے شروع ہوتے ہیں؟ کچھ پروگرامنگ زبانوں میں انڈیکس 1 سے شروع ہوتے ہیں۔ اس کے پیچھے ایک دلچسپ تاریخ ہے، جس کے بارے میں آپ [ویکیپیڈیا پر پڑھ سکتے ہیں](https://en.wikipedia.org/wiki/Zero-based_numbering).

**ارے کے عناصر تک رسائی:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**یہاں کیا ہو رہا ہے، اس کی تفصیل:**
- **استعمال کرتا ہے** عناصر تک رسائی کے لیے انڈیکس نمبر کے ساتھ مربع بریکٹ نوٹیشن
- **لوٹاتا ہے** ارے میں اس مخصوص مقام پر محفوظ قدر
- **شروع کرتا ہے** گنتی 0 سے، اس لیے پہلے عنصر کا انڈیکس 0 ہوتا ہے

**ارے کے عناصر میں ترمیم:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**اوپر دی گئی مثال میں، ہم نے:**
- **ترمیم کی** انڈیکس 4 پر موجود عنصر کو "Rocky Road" سے بدل کر "Butter Pecan" کیا
- **شامل کیا** انڈیکس 5 پر ایک نیا عنصر "Cookie Dough"
- **بڑھائی** موجودہ حد سے آگے آئٹم شامل کرنے پر ارے کی لمبائی خودکار طور پر

### ارے کی لمبائی اور عام طریقے

ارے میں پہلے سے موجود خصوصیات اور طریقے شامل ہوتے ہیں جو ڈیٹا پر کام کرنا بہت آسان بنا دیتے ہیں۔

**ارے کی لمبائی معلوم کرنا:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**یاد رکھنے کے اہم نکات:**
- **لوٹاتا ہے** ارے میں موجود عناصر کی کل تعداد
- **اپ ڈیٹ ہوتی ہے** عناصر شامل یا حذف ہونے پر خودکار طور پر
- **فراہم کرتی ہے** ایک متحرک گنتی جو لوپس اور توثیق کے لیے مفید ہے

**ضروری ارے طریقے:**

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

**ان طریقوں کو سمجھنا:**
- **شامل کرتا ہے** عناصر کو `push()` (آخر میں) اور `unshift()` (شروع میں)
- **ہٹاتا ہے** عناصر کو `pop()` (آخر سے) اور `shift()` (شروع سے)
- **تلاش کرتا ہے** عناصر کو `indexOf()` اور موجودگی کی جانچ کرتا ہے `includes()`
- **لوٹاتا ہے** مفید قدریں، مثلاً ہٹائے گئے عناصر یا مقام کے انڈیکس

✅ خود آزما کر دیکھیں! اپنی پسند کا ارے بنانے اور اس میں تبدیلی کرنے کے لیے اپنے براؤزر کا کنسول استعمال کریں۔

### 🧠 **ارے کی بنیادی باتوں کا جائزہ: اپنے ڈیٹا کو منظم کرنا**

**ارے کے بارے میں اپنی سمجھ کو پرکھیں:**
- آپ کے خیال میں ارے 1 کے بجائے 0 سے گنتی کیوں شروع کرتے ہیں؟
- اگر آپ ایسے انڈیکس تک رسائی کی کوشش کریں جو موجود ہی نہیں تو کیا ہوگا (مثلاً `arr[100]` 5 عناصر والے ارے میں)?
- کیا آپ حقیقی زندگی کی ایسی تین صورتوں کے بارے میں سوچ سکتے ہیں جہاں ارے مفید ہوں گے؟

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

> **حقیقی دنیا کی ایک بات**: پروگرامنگ میں ارے ہر جگہ ہیں! سوشل میڈیا فیڈز، خریداری کی ٹوکریاں، فوٹو گیلریاں، پلے لسٹ کے گانے—پس منظر میں یہ سب ارے ہیں!

## لوپس

چارلس ڈکنز کے ناولوں میں ملنے والی اس مشہور سزا کا تصور کریں جس میں طلبہ کو تختی پر بار بار سطریں لکھنی پڑتی تھیں۔ تصور کریں کہ آپ کسی کو صرف یہ کہہ سکیں کہ "یہ جملہ 100 بار لکھو" اور وہ کام خودکار طور پر مکمل ہو جائے۔ آپ کے کوڈ کے لیے لوپس بالکل یہی کام کرتے ہیں۔

لوپس ایک ایسے نہ تھکنے والے معاون کی طرح ہیں جو بغیر غلطی کے کام دہرا سکتا ہے۔ چاہے آپ کو خریداری کی ٹوکری میں موجود ہر آئٹم چیک کرنا ہو یا البم کی تمام تصاویر دکھانی ہوں، لوپس اس تکرار کو مؤثر طریقے سے سنبھالتے ہیں۔

JavaScript میں سے منتخب کرنے کے لیے لوپس کی کئی اقسام موجود ہیں۔ آئیے ہر قسم کا جائزہ لیں اور سمجھیں کہ اسے کب استعمال کرنا چاہیے۔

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

### For لوپ

یہ `for` لوپ ٹائمر لگانے کی طرح ہے—آپ کو ٹھیک معلوم ہوتا ہے کہ کوئی کام کتنی بار ہونا چاہیے۔ یہ بہت منظم اور قابلِ پیش گوئی ہوتا ہے، اس لیے ارے کے ساتھ کام کرتے وقت یا چیزیں گنتے ہوئے بہترین رہتا ہے۔

**For لوپ کی ساخت:**

| جزو | مقصد | مثال |
|-----------|---------|----------|
| **ابتدائی ترتیب** | آغاز کا مقام مقرر کرتی ہے | `let i = 0` |
| **شرط** | کب جاری رکھنا ہے | `i < 10` |
| **اضافہ** | قدر کو کیسے اپ ڈیٹ کرنا ہے | `i++` |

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

**مرحلہ بہ مرحلہ، یہ ہو رہا ہے:**
- **ابتدائی قدر مقرر کرتا ہے** کاؤنٹر متغیر کی `i` شروع میں 0 پر
- **جانچتا ہے** شرط کو `i < 10` ہر تکرار سے پہلے
- **چلاتا ہے** شرط درست ہونے پر کوڈ بلاک
- **اضافہ کرتا ہے** `i` ہر تکرار کے بعد 1 کا `i++`
- **روک دیتا ہے** جب شرط غلط ہو جاتی ہے (جب `i` 10 تک پہنچتا ہے)

✅ یہ کوڈ براؤزر کنسول میں چلائیں۔ کاؤنٹر، شرط یا تکرار کے اظہار میں معمولی تبدیلیاں کرنے سے کیا ہوتا ہے؟ کیا آپ اسے الٹی سمت میں چلا کر الٹی گنتی کروا سکتے ہیں؟

### 🗓️ **For لوپ میں مہارت کا جائزہ: قابو میں تکرار**

**For لوپ کے بارے میں اپنی سمجھ کا جائزہ لیں:**
- For لوپ کے تین حصے کون سے ہیں، اور ہر حصہ کیا کرتا ہے؟
- آپ کسی ارے میں الٹی سمت سے کیسے لوپ چلائیں گے؟
- اگر آپ اضافہ کرنے والا حصہ بھول جائیں تو کیا ہوگا (`i++`)?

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

> **لوپ کی دانائی**: For لوپس اس وقت بہترین ہوتے ہیں جب آپ کو ٹھیک معلوم ہو کہ کسی کام کو کتنی بار دہرانا ہے۔ ارے پر کارروائی کے لیے یہ سب سے عام انتخاب ہیں!

### While لوپ

یہ `while` لوپ یوں کہنے کی طرح ہے کہ "یہ کام جاری رکھو، جب تک کہ..."—شاید آپ کو ٹھیک معلوم نہ ہو کہ یہ کتنی بار چلے گا، لیکن آپ جانتے ہیں کہ اسے کب روکنا ہے۔ یہ صارف سے مطلوبہ معلومات ملنے تک اِن پٹ مانگنے یا مطلوبہ چیز ملنے تک ڈیٹا میں تلاش کرنے جیسے کاموں کے لیے بہترین ہے۔

**While لوپ کی خصوصیات:**
- **جاری رکھتا ہے** جب تک شرط درست ہو، چلنا
- **ضروری بناتا ہے** کاؤنٹر متغیرات کو دستی طور پر سنبھالنا
- **جانچتا ہے** ہر تکرار سے پہلے شرط کو
- **خطرہ ہوتا ہے** لامتناہی لوپس کا، اگر شرط کبھی غلط نہ ہو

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

**ان مثالوں کو سمجھنا:**
- **سنبھالتا ہے** کاؤنٹر متغیر کو `i` لوپ کے باڈی کے اندر دستی طور پر
- **بڑھاتا ہے** لامتناہی لوپس سے بچنے کے لیے کاؤنٹر کو
- **دکھاتا ہے** صارف کے اِن پٹ اور کوششوں کی حد کے ساتھ عملی استعمال
- **شامل کرتا ہے** لامتناہی اجرا روکنے کے حفاظتی طریقے

### ♾️ **While لوپ کی دانائی کا جائزہ: شرط پر مبنی تکرار**

**While لوپ کے بارے میں اپنی سمجھ پرکھیں:**
- While لوپس استعمال کرتے وقت سب سے بڑا خطرہ کیا ہے؟
- آپ For لوپ کے بجائے While لوپ کب منتخب کریں گے؟
- لامتناہی لوپس سے کیسے بچا جا سکتا ہے؟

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

> **حفاظت پہلے**: While لوپس طاقتور ہوتے ہیں، لیکن ان کی شرط کو احتیاط سے سنبھالنا ضروری ہے۔ ہمیشہ یقینی بنائیں کہ آپ کے لوپ کی شرط بالآخر غلط ہو جائے گی!

### جدید لوپ کے متبادل

JavaScript میں جدید لوپ سنٹیکس موجود ہے جو آپ کے کوڈ کو زیادہ پڑھنے کے قابل اور غلطیوں سے محفوظ بنا سکتا ہے۔

**For...of لوپ (ES6+):**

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

**For...of کے اہم فوائد:**
- **ختم کرتا ہے** انڈیکس سنبھالنے اور ایک کے فرق سے ہونے والی ممکنہ غلطیوں کو
- **فراہم کرتا ہے** ارے کے عناصر تک براہِ راست رسائی
- **بہتر بناتا ہے** کوڈ کی پڑھنے کی آسانی اور سنٹیکس کی پیچیدگی کم کرتا ہے

**forEach طریقہ:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**forEach کے بارے میں جاننے کی باتیں:**
- **چلاتا ہے** ارے کے ہر عنصر کے لیے ایک فنکشن
- **فراہم کرتا ہے** عنصر کی قدر اور انڈیکس دونوں بطور پیرامیٹر
- **نہیں** جلد روکا جا سکتا (روایتی لوپس کے برعکس)
- **لوٹاتا ہے** undefined (نیا ارے نہیں بناتا)

✅ آپ ایک `for` لوپ کو ایک `while` لوپ کے بجائے کب منتخب کریں گے؟ دونوں مثالوں کا موازنہ کریں: [MDN کی لوپس اور تکرار سے متعلق رہنما](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). ارے میں ہر آئٹم تک پہنچنے کے لیے آپ کون سا انتخاب کریں گے؟

### 🎨 **جدید لوپ سنٹیکس کا جائزہ: ES6 کو اپنانا+**

**جدید JavaScript کے بارے میں اپنی سمجھ کا جائزہ لیں:**
- استعمال کرنے کے کیا فوائد ہیں `for...of` روایتی for لوپس کے مقابلے میں
- آپ اب بھی روایتی for لوپس کو کب ترجیح دے سکتے ہیں؟
- ان دونوں میں کیا فرق ہے `forEach` اور `map`?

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

> **جدید رجحان**: ES6+ سنٹیکس، جیسے `for...of` اور `forEach` ارے پر تکرار کے لیے ترجیحی طریقہ بنتا جا رہا ہے، کیونکہ یہ زیادہ صاف اور غلطیوں سے محفوظ ہے!

## لوپس اور ارے

ارے کو لوپس کے ساتھ ملانے سے ڈیٹا پر کارروائی کی طاقتور صلاحیتیں پیدا ہوتی ہیں۔ فہرستیں دکھانے سے لے کر اعدادوشمار نکالنے تک، یہ جوڑی پروگرامنگ کے کئی کاموں کی بنیاد ہے۔

**ارے پر روایتی کارروائی:**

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

**آئیے ہر طریقے کو سمجھیں:**
- **استعمال کرتا ہے** لوپ کی حد طے کرنے کے لیے ارے کی length خاصیت
- **رسائی کرتا ہے** روایتی for لوپس میں انڈیکس کے ذریعے عناصر تک
- **فراہم کرتا ہے** for...of لوپس میں عناصر تک براہِ راست رسائی
- **عمل کرتا ہے** ارے کے ہر عنصر پر بالکل ایک بار

**ڈیٹا پر کارروائی کی عملی مثال:**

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

**یہ کوڈ کیسے کام کرتا ہے:**
- **ابتدائی قدر مقرر کرتا ہے** مجموعے اور انتہائی قدروں کو ٹریک کرنے والے متغیرات کی
- **عمل کرتا ہے** ایک ہی مؤثر لوپ کے ذریعے ہر گریڈ پر
- **جمع کرتا ہے** اوسط نکالنے کے لیے کل کو
- **ٹریک کرتا ہے** تکرار کے دوران سب سے بڑی اور سب سے چھوٹی قدروں کو
- **حساب کرتا ہے** لوپ مکمل ہونے کے بعد حتمی اعدادوشمار کا

✅ اپنے براؤزر کے کنسول میں اپنی بنائی ہوئی فہرست پر لوپ چلا کر تجربہ کریں۔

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

## GitHub Copilot Agent کا چیلنج 🚀

درج ذیل چیلنج مکمل کرنے کے لیے Agent موڈ استعمال کریں:

**تفصیل:** ایک جامع ڈیٹا پروسیسنگ فنکشن بنائیں جو کسی ڈیٹا سیٹ کا تجزیہ کرنے اور بامعنی نتائج پیدا کرنے کے لیے ارے اور لوپس کو یکجا کرے۔

**پرامپٹ:** ایک فنکشن بنائیں جس کا نام ہو `analyzeGrades` جو طالب علموں کے گریڈ آبجیکٹس کا ایک ارے لے (اور ہر آبجیکٹ میں نام اور اسکور کی خصوصیات ہوں) اور ایسا آبجیکٹ لوٹائے جس میں اعدادوشمار شامل ہوں، مثلاً سب سے زیادہ اسکور، سب سے کم اسکور، اوسط اسکور، کامیاب ہونے والے طلبہ کی تعداد (اسکور >= 70), اور اوسط سے زیادہ اسکور کرنے والے طلبہ کے ناموں کا ایک ارے۔ اپنے حل میں کم از کم دو مختلف اقسام کے لوپس استعمال کریں۔

مزید جانیں [Agent موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) کے بارے میں یہاں۔

## 🚀 چیلنج

JavaScript میں ارے کے کئی جدید طریقے موجود ہیں جو مخصوص کاموں کے لیے روایتی لوپس کی جگہ لے سکتے ہیں۔ ان کو دریافت کریں: [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)، اور [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**آپ کا چیلنج:** کم از کم تین مختلف array methods استعمال کرتے ہوئے طلبہ کے نمبروں کی مثال کو ریفیکٹر کریں۔ دیکھیں کہ جدید JavaScript syntax سے کوڈ کتنا صاف اور پڑھنے میں آسان ہو جاتا ہے۔

## لیکچر کے بعد کا کوئز
[لیکچر کے بعد کا کوئز](https://ff-quizzes.netlify.app/web/quiz/14)


## جائزہ اور خود مطالعہ

JavaScript میں arrays کے ساتھ بہت سے methods ہوتے ہیں، جو ڈیٹا میں تبدیلی کے لیے انتہائی مفید ہیں۔ [ان methods کے بارے میں پڑھیں](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) اور ان میں سے کچھ آزما کر دیکھیں (جیسے push، pop، slice اور splice) اپنے بنائے ہوئے array پر۔

## اسائنمنٹ

[ایک array پر لوپ چلائیں](assignment.md)

---

## 📊 **آپ کے Arrays اور Loops ٹول کٹ کا خلاصہ**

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

## Arrays اور Loops میں مہارت حاصل کرنے کی آپ کی ٹائم لائن

### ⚡ **اگلے 5 منٹ میں آپ کیا کر سکتے ہیں**
- [ ] اپنی پسندیدہ فلموں کا array بنائیں اور مخصوص عناصر تک رسائی حاصل کریں
- [ ] ایسا for loop لکھیں جو 1 سے 10 تک گنتی کرے
- [ ] سبق کا جدید array methods چیلنج آزمائیں
- [ ] اپنے براؤزر کے کنسول میں array indexing کی مشق کریں

### 🎯 **اس ایک گھنٹے میں آپ کیا کر سکتے ہیں**
- [ ] لیکچر کے بعد کا کوئز مکمل کریں اور مشکل تصورات کا جائزہ لیں
- [ ] GitHub Copilot چیلنج سے جامع grade analyzer بنائیں
- [ ] ایک سادہ shopping cart بنائیں جو اشیا شامل اور حذف کرے
- [ ] مختلف loop اقسام کے درمیان تبدیلی کی مشق کریں
- [ ] array methods مثلاً `push`, `pop`, `slice`، اور `splice`

### 📅 **ڈیٹا پراسیسنگ کا آپ کا ایک ہفتے کا سفر**
- [ ] تخلیقی اضافوں کے ساتھ "Loop an Array" اسائنمنٹ مکمل کریں
- [ ] arrays اور loops استعمال کرتے ہوئے to-do list ایپلیکیشن بنائیں
- [ ] عددی ڈیٹا کے لیے ایک سادہ statistics calculator بنائیں
- [ ] ان کے ساتھ مشق کریں [MDN کے array methods](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] فوٹو گیلری یا میوزک پلے لسٹ کا انٹرفیس بنائیں
- [ ] functional programming کو دریافت کریں `map`, `filter`، اور `reduce`

### 🌟 **آپ کی ایک ماہ کی تبدیلی**
- [ ] advanced array operations اور performance optimization میں مہارت حاصل کریں
- [ ] ایک مکمل data visualization dashboard بنائیں
- [ ] ڈیٹا پراسیسنگ سے متعلق open source پروجیکٹس میں تعاون کریں
- [ ] عملی مثالوں کے ساتھ کسی اور کو arrays اور loops کے بارے میں سکھائیں
- [ ] دوبارہ استعمال کے قابل data processing functions کی ذاتی لائبریری بنائیں
- [ ] arrays پر مبنی algorithms اور data structures دریافت کریں

### 🏆 **ڈیٹا پراسیسنگ کے چیمپیئن کے طور پر آخری جانچ**

**arrays اور loops میں اپنی مہارت کا جشن منائیں:**
- حقیقی دنیا کی ایپلیکیشنز کے لیے آپ نے کون سا array operation سب سے زیادہ مفید سیکھا؟
- کون سی loop قسم آپ کو سب سے فطری لگتی ہے، اور کیوں؟
- arrays اور loops کو سمجھنے سے ڈیٹا منظم کرنے کا آپ کا طریقہ کیسے بدلا ہے؟
- آپ اگلا کون سا پیچیدہ data processing کام کرنا چاہیں گے؟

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

> 📦 **آپ نے ڈیٹا کو منظم اور پراسیس کرنے کی طاقت حاصل کر لی ہے!** arrays اور loops تقریباً ہر اس ایپلیکیشن کی بنیاد ہیں جو آپ کبھی بنائیں گے۔ سادہ فہرستوں سے لے کر پیچیدہ ڈیٹا تجزیے تک، اب آپ کے پاس معلومات کو مؤثر اور نفاست سے سنبھالنے کے اوزار ہیں۔ ہر متحرک ویب سائٹ، موبائل ایپ، اور ڈیٹا پر مبنی ایپلیکیشن ان بنیادی تصورات پر انحصار کرتی ہے۔ قابلِ توسیع ڈیٹا پراسیسنگ کی دنیا میں خوش آمدید! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->