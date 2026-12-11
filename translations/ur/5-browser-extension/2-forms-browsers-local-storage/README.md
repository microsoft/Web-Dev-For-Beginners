# براؤزر ایکسٹینشن پروجیکٹ حصہ ۲: API کال کریں، لوکل اسٹوریج استعمال کریں

```mermaid
journey
    title Your API Integration & Storage Journey
    section Foundation
      Setup DOM references: 3: Student
      Add event listeners: 4: Student
      Handle form submission: 4: Student
    section Data Management
      Implement local storage: 4: Student
      Build API calls: 5: Student
      Handle async operations: 5: Student
    section User Experience
      Add error handling: 5: Student
      Create loading states: 4: Student
      Polish interactions: 5: Student
```

## لیکچر سے پہلے کوئز

[لیکچر سے پہلے کوئز](https://ff-quizzes.netlify.app/web/quiz/25)

## تعارف

یاد ہے وہ براؤزر ایکسٹینشن جسے آپ نے بنانا شروع کیا تھا؟ ابھی آپ کے پاس ایک خوب صورت فارم ہے، لیکن وہ بنیادی طور پر جامد ہے۔ آج ہم اسے حقیقی ڈیٹا سے منسلک کرکے اور اسے یادداشت دے کر فعال بنائیں گے۔

اپولو مشن کنٹرول کے کمپیوٹرز کے بارے میں سوچیں—وہ صرف مقررہ معلومات نہیں دکھاتے تھے۔ وہ مسلسل خلائی جہازوں سے رابطہ کرتے، ٹیلی میٹری ڈیٹا کے ساتھ اپ ڈیٹ ہوتے اور مشن کے اہم پیرامیٹرز یاد رکھتے تھے۔ آج ہم اسی قسم کا متحرک رویہ بنا رہے ہیں۔ آپ کی ایکسٹینشن انٹرنیٹ سے رابطہ کرے گی، حقیقی ماحولیاتی ڈیٹا حاصل کرے گی اور اگلی بار کے لیے آپ کی ترتیبات یاد رکھے گی۔

API انٹیگریشن پیچیدہ لگ سکتی ہے، لیکن درحقیقت یہ آپ کے کوڈ کو دوسری سروسز کے ساتھ رابطہ کرنا سکھانے کا نام ہے۔ چاہے آپ موسم کا ڈیٹا، سوشل میڈیا فیڈز یا کاربن فٹ پرنٹ کی معلومات حاصل کر رہے ہوں، جیسا کہ ہم آج کریں گے، مقصد ان ڈیجیٹل رابطوں کو قائم کرنا ہے۔ ہم یہ بھی دیکھیں گے کہ براؤزر معلومات کو کیسے محفوظ رکھ سکتے ہیں—کچھ ایسا ہی جیسے لائبریریاں کتابوں کی جگہ یاد رکھنے کے لیے کارڈ کیٹلاگ استعمال کرتی رہی ہیں۔

اس سبق کے اختتام تک آپ کے پاس ایک ایسی براؤزر ایکسٹینشن ہوگی جو حقیقی ڈیٹا حاصل کرے گی، صارف کی ترجیحات محفوظ کرے گی اور ایک ہموار تجربہ فراہم کرے گی۔ آئیے شروع کریں!

```mermaid
mindmap
  root((Dynamic Extensions))
    DOM Manipulation
      Element Selection
      Event Handling
      State Management
      UI Updates
    Local Storage
      Data Persistence
      Key-Value Pairs
      Session Management
      User Preferences
    API Integration
      HTTP Requests
      URL Building
      Data Parsing
      Error Handling
    Async Programming
      Promises
      Async/Await
      Error Catching
      Non-blocking Code
    User Experience
      Loading States
      Error Messages
      Smooth Transitions
      Data Validation
```

✅ اپنے کوڈ کی جگہ معلوم کرنے کے لیے متعلقہ فائلوں میں نمبر والے حصوں کی ترتیب سے پیروی کریں

## ایکسٹینشن میں قابلِ تعامل عناصر ترتیب دیں

اس سے پہلے کہ آپ کا JavaScript انٹرفیس میں تبدیلی کر سکے، اسے مخصوص HTML عناصر کے حوالے درکار ہوں گے۔ اسے اس دوربین کی طرح سمجھیں جس کا رخ مخصوص ستاروں کی طرف کرنا ہوتا ہے—گیلیلیو کو مشتری کے چاندوں کا مطالعہ کرنے سے پہلے خود مشتری کو تلاش کرکے اس پر فوکس کرنا پڑا تھا۔

اپنی `index.js` فائل میں، ہم ایسے `const` متغیرات بنائیں گے جو ہر اہم فارم عنصر کے حوالے محفوظ کریں گے۔ یہ ویسا ہی ہے جیسے سائنس دان اپنے آلات پر لیبل لگاتے ہیں—ہر بار پوری تجربہ گاہ میں تلاش کرنے کے بجائے وہ اپنی مطلوبہ چیز تک براہِ راست پہنچ سکتے ہیں۔

```mermaid
flowchart LR
    A[JavaScript Code] --> B[document.querySelector]
    B --> C[CSS Selectors]
    C --> D[HTML Elements]
    
    D --> E[".form-data"]
    D --> F[".region-name"]
    D --> H[".loading"]
    D --> I[".errors"]
    D --> J[".result-container"]
    
    E --> K[Form Element]
    F --> L[Input Field]
    H --> N[UI Element]
    I --> O[UI Element]
    J --> P[UI Element]
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style K fill:#fff3e0
    style L fill:#fff3e0
```

```javascript
// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');
```

**یہ کوڈ کیا کرتا ہے:**
- **حاصل کرتا ہے** فارم کے عناصر کو `document.querySelector()` CSS کلاس سلیکٹرز کے ذریعے
- **بناتا ہے** پوسٹ کوڈ کے علاقے کے لیے ان پٹ فیلڈ کا حوالہ
- **قائم کرتا ہے** کاربن کے استعمال کے ڈیٹا کے نتائج دکھانے والے عناصر سے روابط
- **ترتیب دیتا ہے** لوڈنگ اشاروں اور خرابی کے پیغامات جیسے UI عناصر تک رسائی
- **محفوظ کرتا ہے** آسانی سے دوبارہ استعمال کے لیے ہر عنصر کا حوالہ ایک `const` متغیر میں، تاکہ اسے اپنے کوڈ میں کہیں بھی استعمال کیا جا سکے

## ایونٹ لسنرز شامل کریں

اب ہم آپ کی ایکسٹینشن کو صارف کے اعمال پر ردِعمل دینا سکھائیں گے۔ ایونٹ لسنرز آپ کے کوڈ کا صارف کے تعاملات پر نظر رکھنے کا طریقہ ہیں۔ انہیں ٹیلی فون کے ابتدائی ایکسچینجز کے آپریٹرز کی طرح سمجھیں—وہ آنے والی کالیں سنتے اور کسی کے رابطہ کرنے کی درخواست پر درست سرکٹ جوڑتے تھے۔

```mermaid
sequenceDiagram
    participant User
    participant Form
    participant JavaScript
    participant API
    participant Storage
    
    User->>Form: Fills out postcode area
    User->>Form: Clicks submit
    Form->>JavaScript: Triggers submit event
    JavaScript->>JavaScript: handleSubmit(e)
    JavaScript->>Storage: Save user preferences
    JavaScript->>API: Fetch carbon data
    API->>JavaScript: Returns data
    JavaScript->>Form: Update UI with results
    
    User->>Form: Clicks clear button
    Form->>JavaScript: Triggers click event
    JavaScript->>Storage: Clear saved data
    JavaScript->>Form: Reset to initial state
```

```javascript
form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));
init();
```

**ان تصورات کو سمجھیں:**
- **منسلک کرتا ہے** فارم کے ساتھ ایک submit لسنر، جو صارف کے Enter دبانے یا submit پر کلک کرنے پر فعال ہوتا ہے
- **جوڑتا ہے** فارم ری سیٹ کرنے کے لیے clear بٹن کے ساتھ ایک click لسنر
- **بھیجتا ہے** ایونٹ آبجیکٹ `(e)` مزید کنٹرول کے لیے ہینڈلر فنکشنز کو
- **چلاتا ہے** کو `init()` فنکشن کو فوراً چلاتا ہے تاکہ آپ کی ایکسٹینشن کی ابتدائی حالت ترتیب پائے

✅ یہاں استعمال ہونے والے مختصر arrow function syntax کو نوٹ کریں۔ JavaScript کا یہ جدید طریقہ روایتی function expressions سے زیادہ صاف ہے، لیکن دونوں یکساں طور پر کام کرتے ہیں!

### 🔄 **تعلیمی جائزہ**
**ایونٹ ہینڈلنگ کی سمجھ**: ابتدائی سیٹ اپ سے پہلے، یقینی بنائیں کہ آپ یہ کر سکتے ہیں:
- ✅ وضاحت کریں کہ `addEventListener` صارف کے اعمال کو JavaScript فنکشنز سے کیسے جوڑتا ہے
- ✅ سمجھیں کہ ہم ایونٹ آبجیکٹ کیوں بھیجتے ہیں `(e)` ہینڈلر فنکشنز کو
- ✅ ان میں فرق پہچانیں: `submit` اور `click` ایونٹس
- ✅ بتائیں کہ `init()` فنکشن کب چلتا ہے اور کیوں

**فوری خود آزمائی**: اگر آپ بھول جائیں کہ `e.preventDefault()` فارم جمع کراتے وقت کیا ہوگا؟
*جواب: صفحہ دوبارہ لوڈ ہو جائے گا، JavaScript کی تمام حالت ختم ہو جائے گی اور صارف کا تجربہ متاثر ہوگا*

## ابتدائی سیٹ اپ اور ری سیٹ فنکشنز بنائیں

آئیے اپنی ایکسٹینشن کے لیے ابتدائی سیٹ اپ کی منطق بناتے ہیں۔ `init()` فنکشن جہاز کے نیویگیشن سسٹم کی طرح ہے جو اپنے آلات جانچتا ہے—یہ موجودہ حالت معلوم کرتا اور اسی کے مطابق انٹرفیس کو ایڈجسٹ کرتا ہے۔ یہ دیکھتا ہے کہ آیا کسی نے پہلے آپ کی ایکسٹینشن استعمال کی ہے اور ان کی پچھلی ترتیبات لوڈ کرتا ہے۔

یہ `reset()` فنکشن صارفین کو نئی شروعات فراہم کرتا ہے—بالکل اسی طرح جیسے سائنس دان صاف ڈیٹا یقینی بنانے کے لیے تجربات کے درمیان اپنے آلات ری سیٹ کرتے ہیں۔

```javascript
function init() {
	// Check if the user has already saved a postcode area
	const storedRegion = localStorage.getItem('regionName');

	// Set extension icon to generic green (placeholder for future lesson)
	// TODO: Implement icon update in next lesson

	if (storedRegion === null) {
		// First-time user: show the setup form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		// Returning user: load their saved data automatically
		displayCarbonUsage(storedRegion);
		results.style.display = 'none';
		form.style.display = 'none';
		clearBtn.style.display = 'block';
	}
}

function reset(e) {
	e.preventDefault();
	// Clear stored region to allow user to choose a new location
	localStorage.removeItem('regionName');
	// Restart the initialization process
	init();
}
```

**یہاں کیا ہو رہا ہے، اس کی تفصیل:**
- **حاصل کرتا ہے** براؤزر کے لوکل اسٹوریج میں محفوظ پوسٹ کوڈ کا علاقہ
- **جانچتا ہے** کہ آیا یہ پہلی بار استعمال کرنے والا صارف ہے (ابھی کچھ بھی محفوظ نہیں) یا واپس آنے والا صارف ہے
- **دکھاتا ہے** نئے صارفین کے لیے سیٹ اپ فارم اور انٹرفیس کے دوسرے عناصر چھپاتا ہے
- **لوڈ کرتا ہے** واپس آنے والے صارفین کا محفوظ شدہ ڈیٹا خودکار طور پر اور ری سیٹ کا اختیار دکھاتا ہے
- **انتظام کرتا ہے** دستیاب ڈیٹا کے مطابق صارف کے انٹرفیس کی حالت کا

**لوکل اسٹوریج کے اہم تصورات:**
- **برقرار رکھتا ہے** براؤزر کے سیشنز کے درمیان ڈیٹا (سیشن اسٹوریج کے برعکس)
- **محفوظ کرتا ہے** ڈیٹا کو key-value جوڑوں کی صورت میں، استعمال کرتے ہوئے `getItem()` اور `setItem()`
- **واپس کرتا ہے** `null` جب کسی دی گئی کلید کے لیے کوئی ڈیٹا موجود نہ ہو
- **فراہم کرتا ہے** صارف کی ترجیحات اور ترتیبات یاد رکھنے کا ایک آسان طریقہ

> 💡 **براؤزر اسٹوریج کو سمجھنا**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) آپ کی ایکسٹینشن کو مستقل یادداشت دینے جیسا ہے۔ اسکندریہ کی قدیم لائبریری کے بارے میں سوچیں جہاں طومار محفوظ کیے جاتے تھے—علم اس وقت بھی دستیاب رہتا تھا جب اہلِ علم وہاں سے چلے جاتے اور واپس آتے۔
>
> **اہم خصوصیات:**
> - **برقرار رکھتا ہے** براؤزر بند کرنے کے بعد بھی ڈیٹا
> - **محفوظ رہتا ہے** کمپیوٹر دوبارہ شروع ہونے اور براؤزر کریش ہونے کے بعد بھی
> - **فراہم کرتا ہے** صارف کی ترجیحات کے لیے خاطر خواہ اسٹوریج کی جگہ
> - **دیتا ہے** نیٹ ورک کی تاخیر کے بغیر فوری رسائی

> **اہم نوٹ**: آپ کی براؤزر ایکسٹینشن کا اپنا الگ تھلگ لوکل اسٹوریج ہوتا ہے، جو عام ویب صفحات سے جدا ہے۔ اس سے سیکیورٹی بہتر ہوتی ہے اور دوسری ویب سائٹس کے ساتھ ٹکراؤ نہیں ہوتا۔

آپ براؤزر Developer Tools کھول کر اپنا محفوظ شدہ ڈیٹا دیکھ سکتے ہیں (F12)، پھر **Application** ٹیب پر جائیں اور **Local Storage** سیکشن کھولیں۔

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Extension starts
    CheckStorage --> FirstTime: No stored data
    CheckStorage --> Returning: Data found
    
    FirstTime --> ShowForm: Display setup form
    ShowForm --> UserInput: User enters data
    UserInput --> SaveData: Store in localStorage
    SaveData --> FetchAPI: Get carbon data
    
    Returning --> LoadData: Read from localStorage
    LoadData --> FetchAPI: Get carbon data
    
    FetchAPI --> ShowResults: Display data
    ShowResults --> UserAction: User interacts
    
    UserAction --> Reset: Clear button clicked
    UserAction --> ShowResults: View data
    
    Reset --> ClearStorage: Remove saved data
    ClearStorage --> FirstTime: Back to setup
```

جمع کرانے کے بعد `SW1A`، **Local Storage** سیکشن میں آپ کی ایکسٹینشن کے لیے ایک اندراج دکھائی دیتا ہے:

| کلید | قدر |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **سیکیورٹی کا خیال**: پوسٹ کوڈ کا علاقہ خفیہ نہیں ہوتا، اس لیے اسے LocalStorage میں رکھنا ٹھیک ہے۔ البتہ بہت سی APIs کو API key درکار ہوتی ہے، اور صفحے پر چلنے والا کوئی بھی JavaScript، LocalStorage پڑھ سکتا ہے۔ حقیقی ایپلیکیشنز میں keys اور دوسری اسناد محفوظ سرور سائیڈ اسٹوریج میں رکھی جاتی ہیں۔

## فارم جمع کرانے کو سنبھالیں

اب ہم دیکھیں گے کہ کوئی شخص فارم جمع کرائے تو کیا ہوتا ہے۔ عام طور پر براؤزر فارم جمع ہونے پر صفحہ دوبارہ لوڈ کرتے ہیں، لیکن ہم اس رویے کو روک کر زیادہ ہموار تجربہ بنائیں گے۔

یہ طریقہ مشن کنٹرول کے خلائی جہازوں سے رابطے جیسا ہے—ہر پیغام کے لیے پورا نظام ری سیٹ کرنے کے بجائے وہ مسلسل کام جاری رکھتے ہوئے نئی معلومات پر کارروائی کرتے ہیں۔

ایک ایسا فنکشن بنائیں جو فارم جمع کرانے کا ایونٹ پکڑے اور صارف کا ان پٹ حاصل کرے:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**اوپر دیے گئے کوڈ میں ہم نے:**
- **روکتا ہے** فارم جمع کرانے کے پہلے سے طے شدہ رویے کو، جس سے صفحہ ریفریش ہوتا
- **صاف کرتا ہے** پوسٹ کوڈ کے علاقے والے فیلڈ کی قدر کو: `trim()` اضافی خالی جگہیں ہٹاتا ہے اور `toUpperCase()` حروف کو بڑے حروف میں بدلتا ہے
- **بھیجتا ہے** فارم کا ڈیٹا `setUpUser()` فنکشن کو، تاکہ اس پر کارروائی ہو
- **برقرار رکھتا ہے** صفحہ ری لوڈ ہونے سے بچا کر سنگل پیج ایپلیکیشن کا رویہ

✅ یاد رکھیں کہ آپ کے HTML فارم فیلڈز میں `required` attribute شامل ہے، اس لیے یہ فنکشن چلنے سے پہلے براؤزر خودکار طور پر جانچتا ہے کہ صارف نے پوسٹ کوڈ کا علاقہ درج کیا ہے یا نہیں۔

## صارف کی ترجیحات ترتیب دیں

یہ `setUpUser` فنکشن صارف کا پوسٹ کوڈ کا علاقہ محفوظ کرنے اور پہلی API کال شروع کرنے کا ذمہ دار ہے۔ اس سے سیٹ اپ سے نتائج دکھانے تک ہموار منتقلی ہوتی ہے۔

```javascript
function setUpUser(regionName) {
	// Save the postcode area for future sessions
	localStorage.setItem('regionName', regionName);
	
	// Update UI to show loading state
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	
	// Fetch carbon usage data for that area
	displayCarbonUsage(regionName);
}
```

**مرحلہ وار، یہ ہو رہا ہے:**
- **محفوظ کرتا ہے** مستقبل میں استعمال کے لیے پوسٹ کوڈ کا علاقہ لوکل اسٹوریج میں
- **دکھاتا ہے** لوڈنگ کا اشارہ، تاکہ صارف کو معلوم ہو کہ ڈیٹا حاصل کیا جا رہا ہے
- **صاف کرتا ہے** اسکرین پر موجود پچھلے خرابی کے پیغامات
- **ظاہر کرتا ہے** clear بٹن، تاکہ صارف بعد میں اپنی ترتیبات ری سیٹ کر سکیں
- **شروع کرتا ہے** حقیقی کاربن استعمال کا ڈیٹا حاصل کرنے کے لیے API کال

یہ فنکشن ڈیٹا کو محفوظ رکھنے اور صارف کے انٹرفیس کو اپ ڈیٹ کرنے کا مربوط انتظام کرکے صارف کے لیے ہموار تجربہ بناتا ہے۔

## کاربن کے استعمال کا ڈیٹا دکھائیں

اب ہم APIs کے ذریعے آپ کی ایکسٹینشن کو بیرونی ڈیٹا ذرائع سے جوڑیں گے۔ اس سے آپ کی ایکسٹینشن ایک خودمختار ٹول کے بجائے ایسی چیز بن جائے گی جو پورے انٹرنیٹ سے حقیقی وقت کی معلومات حاصل کر سکتی ہے۔

**APIs کو سمجھنا**

[APIs](https://developer.mozilla.org/en-US/docs/Glossary/API) وہ طریقہ ہیں جس سے مختلف ایپلیکیشنز ایک دوسرے سے رابطہ کرتی ہیں۔ انہیں انیسویں صدی کے ٹیلی گراف نظام کی طرح سمجھیں جو دور دراز شہروں کو جوڑتا تھا—آپریٹرز دور کے اسٹیشنوں کو درخواستیں بھیجتے اور مطلوبہ معلومات کے ساتھ جواب وصول کرتے تھے۔ جب بھی آپ سوشل میڈیا دیکھتے ہیں، صوتی اسسٹنٹ سے سوال کرتے ہیں یا ڈیلیوری ایپ استعمال کرتے ہیں، APIs ڈیٹا کے تبادلے میں مدد کر رہی ہوتی ہیں۔

```mermaid
flowchart TD
    A[Your Extension] --> B[HTTP Request]
    B --> C[Carbon Intensity API]
    C --> D{Valid Request?}
    D -->|Yes| E[Query Database]
    D -->|No| F[Return Error]
    E --> G[Carbon Data]
    G --> H[JSON Response]
    H --> I[Your Extension]
    F --> I
    I --> J[Update UI]
    
    subgraph "API Request"
        K["Path: /regional/postcode/SW1A"]
        L["Header: Accept: application/json"]
        M[Method: GET]
    end
    
    subgraph "API Response"
        N[Carbon Intensity]
        O[Generation Mix]
        P[Time Period]
    end
    
    style C fill:#e8f5e8
    style G fill:#fff3e0
    style I fill:#e1f5fe
```

**REST APIs کے اہم تصورات:**
- **REST** 'Representational State Transfer' کا مخفف ہے
- **استعمال کرتا ہے** معیاری HTTP طریقے (GET، POST، PUT، DELETE) ڈیٹا کے ساتھ تعامل کے لیے
- **واپس کرتا ہے** ڈیٹا متوقع فارمیٹس میں، عموماً JSON میں
- **فراہم کرتا ہے** مختلف قسم کی درخواستوں کے لیے یکساں، URL پر مبنی endpoints

✅ جس [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) کو ہم استعمال کریں گے، اسے برطانیہ کا National Energy System Operator چلاتا ہے (NESO)۔ یہ مفت ہے، اسے API key درکار نہیں اور یہ برطانیہ کے ہر علاقے میں کاربن کی شدت اور بجلی بنانے کے لیے استعمال ہونے والے ایندھن کے امتزاج کی معلومات ہر آدھے گھنٹے بعد فراہم کرتی ہے۔ اس سے صارفین کو بجلی کے استعمال کے ماحولیاتی اثرات سمجھنے میں مدد ملتی ہے!

> 💡 **Asynchronous JavaScript کو سمجھنا**: یہ [`async` keyword](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) آپ کے کوڈ کو بیک وقت متعدد کارروائیاں سنبھالنے کے قابل بناتا ہے۔ جب آپ سرور سے ڈیٹا مانگتے ہیں تو آپ نہیں چاہیں گے کہ آپ کی پوری ایکسٹینشن رک جائے—یہ ایسا ہوگا جیسے ایک طیارے کے جواب کا انتظار کرتے ہوئے فضائی ٹریفک کنٹرول تمام کارروائیاں روک دے۔
>
> **اہم فوائد:**
> - **برقرار رکھتا ہے** ڈیٹا لوڈ ہوتے وقت ایکسٹینشن کی فعالیت
> - **اجازت دیتا ہے** نیٹ ورک کی درخواستوں کے دوران دوسرے کوڈ کو چلتے رہنے کی
> - **بہتر بناتا ہے** روایتی callback طریقوں کے مقابلے میں کوڈ کی پڑھنے کی آسانی
> - **ممکن بناتا ہے** نیٹ ورک کے مسائل کے لیے مؤثر طریقے سے خرابی سنبھالنا

یہ رہی ایک مختصر ویڈیو `async`:

[![promises سنبھالنے کے لیے Async اور Await](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 async کے بارے میں ویڈیو دیکھنے کے لیے اوپر والی تصویر پر کلک کریں/await۔

### 🔄 **تعلیمی جائزہ**
**Async پروگرامنگ کی سمجھ**: API فنکشن کی طرف جانے سے پہلے، تصدیق کریں کہ آپ یہ سمجھتے ہیں:
- ✅ ہم `async/await` پورے ایکسٹینشن کو روکنے کے بجائے اسے کیوں استعمال کرتے ہیں
- ✅ کیسے `try/catch` blocks نیٹ ورک کی خرابیوں کو مؤثر طریقے سے سنبھالتے ہیں
- ✅ ہم وقت اور غیر ہم وقت کارروائیوں میں فرق
- ✅ API کالز کیوں ناکام ہو سکتی ہیں اور ان ناکامیوں سے کیسے نمٹنا ہے

**حقیقی دنیا سے تعلق**: روزمرہ کی ان async مثالوں پر غور کریں:
- **کھانا آرڈر کرنا**: آپ باورچی خانے کے پاس انتظار نہیں کرتے—رسید لیتے ہیں اور دوسرے کام جاری رکھتے ہیں
- **ای میل بھیجنا**: ای میل بھیجتے وقت آپ کی ای میل ایپ نہیں رکتی—آپ مزید ای میلز لکھ سکتے ہیں
- **ویب صفحات لوڈ ہونا**: تصاویر آہستہ آہستہ لوڈ ہوتی ہیں، جبکہ آپ پہلے ہی متن پڑھ سکتے ہیں

**API درخواست کا طریقۂ کار**:
```mermaid
sequenceDiagram
    participant Ext as Extension
    participant API as Carbon Intensity API
    participant DB as Database
    
    Ext->>API: GET /regional/postcode/SW1A
    API->>API: Look up the region for SW1A
    API->>DB: Query carbon data
    DB->>API: Return data
    API->>Ext: JSON response
    Ext->>Ext: Update UI
```

کاربن کے استعمال کا ڈیٹا حاصل کرنے اور دکھانے کے لیے فنکشن بنائیں:

```javascript
// Modern fetch API approach (no external dependencies needed)
async function displayCarbonUsage(regionName) {
	try {
		// Fetch carbon intensity data for the postcode area (no API key needed)
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		// Check if the API request was successful
		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		// The region and its latest reading are the first items in two arrays
		const regionData = data.data[0];
		const reading = regionData.data[0];

		const carbonIntensity = reading.intensity.forecast;
		// Add up the share of electricity made from gas and coal
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		// Update the user interface with fetched data
		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';

		// TODO: calculateColor(carbonIntensity) - implement in next lesson

	} catch (error) {
		console.error('Error fetching carbon data:', error);
		
		// Show user-friendly error message
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
}
```

یہ JSON کی ایک مثال ہے جو API نے `SW1A` کے لیے 9 دسمبر 2026 کو واپس بھیجا تھا۔ اعداد ہر آدھے گھنٹے بعد بدلتے ہیں:

```json
{
  "data": [
    {
      "regionid": 13,
      "dnoregion": "UKPN London",
      "shortname": "London",
      "postcode": "SW1A",
      "data": [
        {
          "from": "2026-12-09T13:00Z",
          "to": "2026-12-09T13:30Z",
          "intensity": { "forecast": 224, "index": "high" },
          "generationmix": [
            { "fuel": "biomass", "perc": 4.4 },
            { "fuel": "coal", "perc": 0 },
            { "fuel": "imports", "perc": 6.2 },
            { "fuel": "gas", "perc": 48.1 },
            { "fuel": "nuclear", "perc": 8.7 },
            { "fuel": "other", "perc": 0 },
            { "fuel": "hydro", "perc": 0.1 },
            { "fuel": "solar", "perc": 4.3 },
            { "fuel": "wind", "perc": 28.2 }
          ]
        }
      ]
    }
  ]
}
```

گیس اور کوئلہ ملا کر 48.1% بنتے ہیں، اس لیے ایکسٹینشن لندن کے لیے فوسل ایندھن کا تناسب 48.10% دکھاتی ہے۔ `index` API کی اپنی درجہ بندی ہے، جو "بہت کم" سے "بہت زیادہ" تک ہے۔

**یہاں کیا ہو رہا ہے، اس کی تفصیل:**
- **استعمال کرتا ہے** جدید `fetch()` API کو Axios جیسی بیرونی لائبریریوں کے بجائے، تاکہ کوڈ صاف اور انحصار سے پاک رہے
- **نافذ کرتا ہے** درست خرابی جانچنے کا طریقہ، `response.ok` کے ساتھ تاکہ API کی ناکامیاں ابتدا ہی میں پکڑی جا سکیں
- **سنبھالتا ہے** غیر ہم وقت کارروائیوں کو `async/await` کے ساتھ، تاکہ کوڈ کا بہاؤ زیادہ پڑھنے میں آسان ہو
- **بناتا ہے** پوسٹ کوڈ کے علاقے سے request URL، template literal استعمال کرکے `encodeURIComponent()` تاکہ قدر URL میں محفوظ طریقے سے شامل ہو
- **تجزیہ کرتا ہے** JSON response data کا اور کاربن کی شدت کی معلومات نکالتا ہے
- **جمع کرتا ہے** بجلی پیدا کرنے کے امتزاج میں گیس اور کوئلے کے حصے، استعمال کرتے ہوئے `filter()` اور `reduce()`
- **اپ ڈیٹ کرتا ہے** متعدد UI عناصر کو ماحولیاتی ڈیٹا کی فارمیٹ شدہ معلومات کے ساتھ
- **فراہم کرتا ہے** API کالز ناکام ہونے پر صارف دوست خرابی کے پیغامات

**JavaScript کے اہم جدید تصورات کی مثالیں:**
- **Template literals** کو `${}` صاف string formatting کے لیے syntax کے ساتھ
- **خرابیوں کا انتظام** try/catch blocks کے ساتھ، تاکہ ایپلیکیشن مضبوط ہو
- **Async/await** نیٹ ورک درخواستوں کو مؤثر انداز میں سنبھالنے کا طریقہ
- **Array methods** جیسے `filter()` اور `reduce()` ڈیٹا کی فہرستوں پر کام کرنے کے لیے
- **Method chaining** DOM میں متعدد تبدیلیوں کے لیے

✅ یہ فنکشن ویب ڈویلپمنٹ کے کئی اہم تصورات کی مثال دیتا ہے—بیرونی سرورز سے رابطہ کرنا، ڈیٹا پر کارروائی کرنا، انٹرفیس اپ ڈیٹ کرنا اور خرابیوں کو مؤثر طریقے سے سنبھالنا۔ یہ بنیادی مہارتیں ہیں جنہیں پیشہ ور ڈویلپر باقاعدگی سے استعمال کرتے ہیں۔

```mermaid
flowchart TD
    A[Start API Call] --> B[Fetch Request]
    B --> C{Network Success?}
    C -->|No| D[Network Error]
    C -->|Yes| E{Response OK?}
    E -->|No| F[API Error]
    E -->|Yes| G[Parse JSON]
    G --> H{Valid Data?}
    H -->|No| I[Data Error]
    H -->|Yes| J[Update UI]
    
    D --> K[Show Error Message]
    F --> K
    I --> K
    J --> L[Hide Loading]
    K --> L
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style K fill:#ffebee
    style L fill:#f3e5f5
```

### 🔄 **تدریسی جائزہ**
**نظام کی مکمل سمجھ**: پورے عمل پر اپنی مہارت کی تصدیق کریں:
- ✅ DOM حوالہ جات JavaScript کو انٹرفیس کنٹرول کرنے کے قابل کیسے بناتے ہیں
- ✅ لوکل اسٹوریج براؤزر سیشنز کے درمیان ڈیٹا کو مستقل کیوں رکھتا ہے
- ✅ async/await ایکسٹینشن کو منجمد کیے بغیر API کالز کیسے کرتا ہے
- ✅ API کالز ناکام ہونے پر کیا ہوتا ہے اور خرابیوں کو کیسے سنبھالا جاتا ہے
- ✅ صارف کے تجربے میں لوڈنگ کی حالتیں اور خرابی کے پیغامات کیوں شامل ہوتے ہیں

🎉 **آپ نے کیا حاصل کیا:** آپ نے ایک ایسی براؤزر ایکسٹینشن بنائی ہے جو:
- انٹرنیٹ سے **جڑتی ہے** اور ماحول سے متعلق حقیقی ڈیٹا حاصل کرتی ہے
- سیشنز کے درمیان صارف کی ترتیبات کو **برقرار رکھتی ہے**
- کریش ہونے کے بجائے خرابیوں کو خوش اسلوبی سے **سنبھالتی ہے**
- صارف کو ایک ہموار، پیشہ ورانہ تجربہ **فراہم کرتی ہے**

`npm run build` چلا کر اور براؤزر میں اپنی ایکسٹینشن کو ریفریش کرکے اپنا کام آزمائیں۔ اب آپ کے پاس کاربن فٹ پرنٹ ٹریکر موجود ہے۔ اگلے سبق میں ایکسٹینشن کو مکمل کرنے کے لیے متحرک آئیکن کی فعالیت شامل کی جائے گی۔

---

## GitHub Copilot ایجنٹ کا چیلنج 🚀

درج ذیل چیلنج مکمل کرنے کے لیے ایجنٹ موڈ استعمال کریں:

**تفصیل:** خرابیوں کو سنبھالنے میں بہتری اور صارف کے تجربے کی خصوصیات شامل کرکے براؤزر ایکسٹینشن کو بہتر بنائیں۔ یہ چیلنج جدید JavaScript پیٹرنز کے ذریعے API، لوکل اسٹوریج، اور DOM میں تبدیلیوں کے ساتھ کام کرنے کی مشق کرنے میں آپ کی مدد کرے گا۔

**پرامپٹ:** displayCarbonUsage فنکشن کا ایک بہتر ورژن بنائیں جس میں یہ شامل ہوں: 1) ناکام API کالز کے لیے تیزی سے بڑھتے ہوئے وقفوں کے ساتھ دوبارہ کوشش کرنے کا طریقۂ کار، 2) API کال کرنے سے پہلے ریجن کوڈ کی ان پٹ کی توثیق، 3) پیش رفت کے اشاروں کے ساتھ لوڈنگ اینیمیشن، 4) میعاد ختم ہونے کے ٹائم اسٹیمپس کے ساتھ API جوابات کو localStorage میں کیش کرنا (30 منٹ کے لیے کیش)، اور 5) سابقہ API کالز کا تاریخی ڈیٹا دکھانے کی خصوصیت۔ تمام فنکشن پیرامیٹرز اور واپسی کی اقسام کی وضاحت کے لیے مناسب TypeScript طرز کے JSDoc تبصرے بھی شامل کریں۔

[ایجنٹ موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) کے بارے میں یہاں مزید جانیں۔

## 🚀 چیلنج

ویب ڈیولپمنٹ کے لیے دستیاب براؤزر پر مبنی APIs کی وسیع اقسام دریافت کرکے APIs کے بارے میں اپنی سمجھ کو بڑھائیں۔ ان براؤزر APIs میں سے ایک منتخب کریں اور ایک چھوٹا سا مظاہرہ تیار کریں:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - صارف کا موجودہ مقام حاصل کریں
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - ڈیسک ٹاپ نوٹیفکیشن بھیجیں
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - باہمی تعامل کے قابل ڈریگ انٹرفیس بنائیں
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - لوکل اسٹوریج کی جدید تکنیکیں
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - XMLHttpRequest کا جدید متبادل

**غور کرنے کے لیے تحقیقی سوالات:**
- یہ API حقیقی دنیا کے کون سے مسائل حل کرتی ہے؟
- یہ API خرابیوں اور غیر معمولی صورتِ حال کو کیسے سنبھالتی ہے؟
- اس API کے استعمال کے دوران کون سے حفاظتی پہلوؤں کا خیال رکھنا چاہیے؟
- مختلف براؤزرز میں اس API کو کتنی وسیع حمایت حاصل ہے؟

اپنی تحقیق کے بعد، شناخت کریں کہ کون سی خصوصیات کسی API کو ڈویلپر کے لیے آسان اور قابلِ اعتماد بناتی ہیں۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://ff-quizzes.netlify.app/web/quiz/26)

## جائزہ اور خود مطالعہ

اس سبق میں آپ نے LocalStorage اور APIs کے بارے میں سیکھا، جو دونوں پیشہ ور ویب ڈویلپر کے لیے بہت مفید ہیں۔ کیا آپ سوچ سکتے ہیں کہ یہ دونوں چیزیں مل کر کیسے کام کرتی ہیں؟ غور کریں کہ آپ ایسی ویب سائٹ کا ڈھانچہ کیسے بنائیں گے جو API کے استعمال کے لیے آئٹمز محفوظ کرے۔

### ⚡ **اگلے 5 منٹ میں آپ کیا کر سکتے ہیں**
- [ ] DevTools کا Application ٹیب کھولیں اور کسی بھی ویب سائٹ پر localStorage دیکھیں
- [ ] ایک سادہ HTML فارم بنائیں اور براؤزر میں فارم کی توثیق آزمائیں
- [ ] براؤزر کنسول میں localStorage کا استعمال کرکے ڈیٹا محفوظ اور بازیافت کرنے کی کوشش کریں
- [ ] Network ٹیب کے ذریعے جمع کرائے جانے والے فارم ڈیٹا کا معائنہ کریں

### 🎯 **اس ایک گھنٹے میں آپ کیا حاصل کر سکتے ہیں**
- [ ] سبق کے بعد کا کوئز مکمل کریں اور فارم ہینڈلنگ کے تصورات سمجھیں
- [ ] ایک ایسا براؤزر ایکسٹینشن فارم بنائیں جو صارف کی ترجیحات محفوظ کرے
- [ ] مددگار خرابی کے پیغامات کے ساتھ کلائنٹ سائیڈ فارم کی توثیق نافذ کریں
- [ ] ایکسٹینشن کے ڈیٹا کو مستقل رکھنے کے لیے chrome.storage API استعمال کرنے کی مشق کریں
- [ ] ایسا صارف انٹرفیس بنائیں جو محفوظ کردہ صارف ترتیبات کے مطابق ردِعمل دے

### 📅 **ایک ہفتے میں اپنی ایکسٹینشن بنائیں**
- [ ] فارم کی فعالیت کے ساتھ ایک مکمل خصوصیات والی براؤزر ایکسٹینشن بنائیں
- [ ] اسٹوریج کے مختلف اختیارات میں مہارت حاصل کریں: local، sync، اور session storage
- [ ] آٹو کمپلیٹ اور توثیق جیسی جدید فارم خصوصیات نافذ کریں
- [ ] صارف کے ڈیٹا کے لیے درآمد/برآمد کی فعالیت شامل کریں
- [ ] مختلف براؤزرز میں اپنی ایکسٹینشن کی مکمل جانچ کریں
- [ ] اپنی ایکسٹینشن کے صارف تجربے اور خرابیوں کو سنبھالنے کے طریقے کو بہتر بنائیں

### 🌟 **ایک مہینے میں ویب API پر مہارت**
- [ ] مختلف براؤزر اسٹوریج APIs استعمال کرکے پیچیدہ ایپلی کیشنز بنائیں
- [ ] آف لائن کو اولیت دینے والے ڈیولپمنٹ پیٹرنز کے بارے میں سیکھیں
- [ ] ڈیٹا کو مستقل رکھنے سے متعلق اوپن سورس پروجیکٹس میں تعاون کریں
- [ ] رازداری پر مرکوز ڈیولپمنٹ اور GDPR کی تعمیل میں مہارت حاصل کریں
- [ ] فارم ہینڈلنگ اور ڈیٹا مینجمنٹ کے لیے دوبارہ قابلِ استعمال لائبریریاں بنائیں
- [ ] ویب APIs اور ایکسٹینشن ڈیولپمنٹ کے بارے میں اپنا علم دوسروں کے ساتھ بانٹیں

## 🎯 ایکسٹینشن ڈیولپمنٹ میں مہارت حاصل کرنے کا آپ کا ٹائم لائن

```mermaid
timeline
    title API Integration & Storage Learning Progression
    
    section DOM Fundamentals (15 minutes)
        Element References: querySelector mastery
                          : Event listener setup
                          : State management basics
        
    section Local Storage (20 minutes)
        Data Persistence: Key-value storage
                        : Session management
                        : User preference handling
                        : Storage inspection tools
        
    section Form Handling (25 minutes)
        User Input: Form validation
                  : Event prevention
                  : Data extraction
                  : UI state transitions
        
    section API Integration (35 minutes)
        External Communication: HTTP requests
                              : Building request URLs
                              : JSON data parsing
                              : Response handling
        
    section Async Programming (40 minutes)
        Modern JavaScript: Promise handling
                         : Async/await patterns
                         : Error management
                         : Non-blocking operations
        
    section Error Handling (30 minutes)
        Robust Applications: Try/catch blocks
                           : User-friendly messages
                           : Graceful degradation
                           : Debugging techniques
        
    section Advanced Patterns (1 week)
        Professional Development: Caching strategies
                                : Rate limiting
                                : Retry mechanisms
                                : Performance optimization
        
    section Production Skills (1 month)
        Enterprise Features: Security best practices
                           : API versioning
                           : Monitoring & logging
                           : Scalable architecture
```

### 🛠️ آپ کے فل اسٹیک ڈیولپمنٹ ٹول کٹ کا خلاصہ

یہ سبق مکمل کرنے کے بعد، اب آپ کے پاس یہ مہارتیں ہیں:
- **DOM میں مہارت**: عناصر کو درست طور پر نشانہ بنانا اور ان میں تبدیلی کرنا
- **اسٹوریج میں مہارت**: localStorage کے ذریعے ڈیٹا کو مستقل طور پر منظم کرنا
- **API انٹیگریشن**: حقیقی وقت میں ڈیٹا حاصل کرنا اور JSON کو پارس کرنا
- **Async پروگرامنگ**: جدید JavaScript کے ذریعے نان بلاکنگ آپریشنز
- **خرابیوں کا نظم**: مضبوط ایپلی کیشنز جو ناکامیوں کو خوش اسلوبی سے سنبھالتی ہیں
- **صارف کا تجربہ**: لوڈنگ کی حالتیں، توثیق، اور ہموار تعاملات
- **جدید پیٹرنز**: fetch API، async/await، اور ES6+ خصوصیات

**حاصل کردہ پیشہ ورانہ مہارتیں**: آپ نے ایسے پیٹرنز نافذ کیے ہیں جو ان میں استعمال ہوتے ہیں:
- **ویب ایپلی کیشنز**: بیرونی ڈیٹا ذرائع والی سنگل پیج ایپس
- **موبائل ڈیولپمنٹ**: API سے چلنے والی ایپس جن میں آف لائن صلاحیتیں ہوں
- **ڈیسک ٹاپ سافٹ ویئر**: مستقل اسٹوریج والی Electron ایپس
- **انٹرپرائز سسٹمز**: توثیق، کیشنگ، اور خرابیوں کا نظم
- **جدید فریم ورکس**: React/Vue/Angular کے ڈیٹا مینجمنٹ پیٹرنز

**اگلی سطح**: اب آپ کیشنگ کی حکمتِ عملیوں، حقیقی وقت کے WebSocket کنکشنز، یا پیچیدہ اسٹیٹ مینجمنٹ جیسے جدید موضوعات دریافت کرنے کے لیے تیار ہیں!

## اسائنمنٹ

[ایک API اپنائیں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->