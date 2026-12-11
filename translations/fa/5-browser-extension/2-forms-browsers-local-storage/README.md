# پروژه افزونهٔ مرورگر، بخش ۲: فراخوانی یک API و استفاده از ذخیره‌سازی محلی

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

## آزمون پیش از درس

[آزمون پیش از درس](https://ff-quizzes.netlify.app/web/quiz/25)

## مقدمه

آن افزونهٔ مرورگری را که ساختنش را شروع کرده بودید به خاطر دارید؟ در حال حاضر یک فرم خوش‌ظاهر دارید، اما عملاً ایستا است. امروز با اتصال آن به داده‌های واقعی و اضافه‌کردن قابلیت به‌خاطرسپردن، جان تازه‌ای به آن می‌دهیم.

به رایانه‌های کنترل مأموریت آپولو فکر کنید؛ آن‌ها فقط اطلاعات ثابتی را نمایش نمی‌دادند. پیوسته با فضاپیماها ارتباط برقرار می‌کردند، با داده‌های تله‌متری به‌روزرسانی می‌شدند و پارامترهای حیاتی مأموریت را به خاطر می‌سپردند. امروز می‌خواهیم چنین رفتار پویایی بسازیم. افزونهٔ شما به اینترنت وصل می‌شود، داده‌های واقعی محیط‌زیستی را دریافت می‌کند و تنظیماتتان را برای دفعهٔ بعد به خاطر می‌سپارد.

یکپارچه‌سازی API ممکن است پیچیده به نظر برسد، اما در واقع فقط یعنی به کدتان یاد بدهید چطور با سرویس‌های دیگر ارتباط برقرار کند. چه داده‌های آب‌وهوا، خوراک‌های شبکه‌های اجتماعی یا اطلاعات ردپای کربن را دریافت کنید، همان‌طور که امروز انجام می‌دهیم، در همهٔ موارد هدف برقراری این ارتباطات دیجیتالی است. همچنین بررسی می‌کنیم مرورگرها چطور می‌توانند اطلاعات را نگه دارند؛ درست مانند کتابخانه‌هایی که از فهرست‌های کارتی برای به‌خاطرسپردن جای کتاب‌ها استفاده می‌کردند.

در پایان این درس، افزونه‌ای خواهید داشت که داده‌های واقعی را دریافت می‌کند، ترجیحات کاربر را ذخیره می‌کند و تجربه‌ای روان فراهم می‌آورد. شروع کنیم!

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

✅ برای اینکه بدانید کدتان را کجا قرار دهید، بخش‌های شماره‌گذاری‌شده را در فایل‌های مربوط دنبال کنید

## آماده‌سازی عناصر قابل‌دست‌کاری در افزونه

پیش از آنکه جاوااسکریپت بتواند رابط کاربری را دست‌کاری کند، به ارجاع‌هایی به عناصر HTML مشخص نیاز دارد. آن را مثل تلسکوپی در نظر بگیرید که باید به سمت ستاره‌های خاصی نشانه‌گیری شود؛ گالیله پیش از بررسی قمرهای مشتری، باید خود مشتری را پیدا می‌کرد و روی آن فوکوس می‌کرد.

در فایل `index.js`، متغیرهای `const` می‌سازیم که ارجاع‌هایی به هر عنصر مهم فرم نگه می‌دارند. این کار شبیه برچسب‌گذاری ابزارهای دانشمندان است؛ به‌جای جست‌وجو در سراسر آزمایشگاه در هر بار استفاده، می‌توانند مستقیماً به آنچه نیاز دارند دسترسی پیدا کنند.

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

**این کد چه کاری انجام می‌دهد:**
- **دریافت** عناصر فرم با استفاده از `document.querySelector()` و انتخابگرهای کلاس CSS
- **ایجاد** ارجاعی به فیلد ورودی محدودهٔ کدپستی
- **برقراری** ارتباط با عناصر نمایش نتیجه برای داده‌های مصرف کربن
- **آماده‌سازی** دسترسی به عناصر رابط کاربری مانند نشانگرهای بارگذاری و پیام‌های خطا
- **ذخیره‌کردن** ارجاع هر عنصر در یک متغیر `const` برای استفادهٔ آسان در سراسر کد

## افزودن شنونده‌های رویداد

حالا کاری می‌کنیم که افزونه‌تان به کنش‌های کاربر واکنش نشان دهد. شنونده‌های رویداد راهی هستند که کدتان از طریق آن تعامل‌های کاربر را زیر نظر می‌گیرد. آن‌ها را مثل اپراتورهای مراکز تلفن قدیمی در نظر بگیرید؛ اپراتورها منتظر تماس‌های ورودی می‌ماندند و هنگامی که کسی می‌خواست ارتباط برقرار کند، مدارهای مناسب را به هم وصل می‌کردند.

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

**درک این مفاهیم:**
- **افزودن** شنوندهٔ ارسال به فرم که با فشردن Enter یا کلیک روی دکمهٔ ارسال توسط کاربر فعال می‌شود
- **متصل‌کردن** شنوندهٔ کلیک به دکمهٔ پاک‌کردن برای بازنشانی فرم
- **فرستادن** شیء رویداد `(e)` به توابع مدیریت‌کننده برای کنترل بیشتر
- **فراخوانی** فوری تابع `init()` برای تنظیم وضعیت اولیهٔ افزونه

✅ به شکل کوتاه تابع پیکانی که در اینجا استفاده شده توجه کنید. این روش مدرن جاوااسکریپت از عبارت‌های تابع سنتی تمیزتر است، اما هر دو به‌خوبی کار می‌کنند!

### 🔄 **مرور یادگیری**
**درک مدیریت رویداد**: پیش از رفتن به سراغ مقداردهی اولیه، مطمئن شوید که می‌توانید:
- ✅ توضیح دهید که `addEventListener` چطور کنش‌های کاربر را به توابع جاوااسکریپت وصل می‌کند
- ✅ درک کنید چرا شیء رویداد `(e)` را به توابع مدیریت‌کننده می‌فرستیم
- ✅ تفاوت رویدادهای `submit` و `click` را تشخیص دهید
- ✅ توضیح دهید تابع `init()` چه زمانی و چرا اجرا می‌شود

**آزمون سریع**: اگر هنگام ارسال فرم `e.preventDefault()` را فراموش کنید، چه اتفاقی می‌افتد؟
*پاسخ: صفحه بارگذاری مجدد می‌شود، همهٔ وضعیت‌های جاوااسکریپت از دست می‌روند و تجربهٔ کاربری مختل می‌شود*

## ساخت توابع مقداردهی اولیه و بازنشانی

بیایید منطق مقداردهی اولیهٔ افزونه‌تان را بسازیم. تابع `init()` مثل سامانهٔ ناوبری کشتی است که ابزارهایش را بررسی می‌کند؛ وضعیت فعلی را تشخیص می‌دهد و رابط کاربری را متناسب با آن تنظیم می‌کند. این تابع بررسی می‌کند که آیا کسی قبلاً از افزونه‌تان استفاده کرده است و تنظیمات قبلی او را بارگیری می‌کند.

تابع `reset()` به کاربران امکان شروعی تازه می‌دهد؛ مانند دانشمندانی که برای اطمینان از پاک‌بودن داده‌ها، ابزارهایشان را بین آزمایش‌ها بازنشانی می‌کنند.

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

**شرح آنچه در اینجا رخ می‌دهد:**
- **بازیابی** محدودهٔ کدپستی ذخیره‌شده از فضای ذخیره‌سازی محلی مرورگر
- **بررسی** اینکه کاربر برای نخستین بار از افزونه استفاده می‌کند (هنوز چیزی ذخیره نشده) یا کاربر قبلی است
- **نمایش** فرم راه‌اندازی برای کاربران جدید و پنهان‌کردن دیگر عناصر رابط کاربری
- **بارگیری** خودکار داده‌های ذخیره‌شده برای کاربران قبلی و نمایش گزینهٔ بازنشانی
- **مدیریت** وضعیت رابط کاربری بر اساس داده‌های موجود

**مفاهیم کلیدی دربارهٔ ذخیره‌سازی محلی:**
- **نگه‌داشتن** داده‌ها بین نشست‌های مرورگر (برخلاف ذخیره‌سازی نشست)
- **ذخیره‌کردن** داده‌ها به‌صورت جفت‌های کلید-مقدار با استفاده از `getItem()` و `setItem()`
- **برگرداندن** `null` وقتی برای کلید مشخصی داده‌ای وجود ندارد
- **فراهم‌کردن** راهی ساده برای به‌خاطرسپردن ترجیحات و تنظیمات کاربر

> 💡 **آشنایی با فضای ذخیره‌سازی مرورگر**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) مانند حافظه‌ای پایدار برای افزونهٔ شماست. به این فکر کنید که کتابخانهٔ باستانی اسکندریه چطور طومارها را نگه می‌داشت؛ اطلاعات حتی پس از رفتن و بازگشت دانشمندان نیز در دسترس می‌ماند.
>
> **ویژگی‌های کلیدی:**
> - **نگه‌داشتن** داده‌ها حتی پس از بستن مرورگر
> - **باقی‌ماندن** اطلاعات پس از راه‌اندازی مجدد رایانه و ازکارافتادن مرورگر
> - **فراهم‌کردن** فضای ذخیره‌سازی قابل‌توجه برای ترجیحات کاربر
> - **ارائهٔ** دسترسی فوری بدون تأخیر شبکه

> **نکتهٔ مهم**: افزونهٔ مرورگر شما فضای ذخیره‌سازی محلی مجزای خودش را دارد که از صفحه‌های وب معمولی جداست. این ویژگی امنیت را فراهم می‌کند و از تداخل با وب‌سایت‌های دیگر جلوگیری می‌کند.

می‌توانید داده‌های ذخیره‌شده‌تان را با بازکردن ابزارهای توسعه‌دهندهٔ مرورگر (F12)، رفتن به زبانهٔ **Application** و بازکردن بخش **Local Storage** مشاهده کنید.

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

پس از ارسال `SW1A`، بخش **Local Storage** یک مورد برای افزونه‌تان نشان می‌دهد:

| کلید | مقدار |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **ملاحظات امنیتی**: محدودهٔ کدپستی محرمانه نیست، بنابراین LocalStorage مکان مناسبی برای آن است. بااین‌حال، بسیاری از APIها به کلید API نیاز دارند و هر کد جاوااسکریپتی که در صفحه اجرا شود می‌تواند LocalStorage را بخواند. برنامه‌های واقعی کلیدها و اطلاعات محرمانهٔ دیگر را در فضای ذخیره‌سازی امن سمت سرور نگه می‌دارند.

## مدیریت ارسال فرم

حالا مدیریت می‌کنیم که وقتی کسی فرم را ارسال می‌کند چه اتفاقی می‌افتد. مرورگرها به‌طور پیش‌فرض هنگام ارسال فرم صفحه را بارگیری مجدد می‌کنند، اما ما این رفتار را متوقف می‌کنیم تا تجربه‌ای روان‌تر ایجاد کنیم.

این روش شبیه نحوهٔ مدیریت ارتباطات فضاپیماها در مرکز کنترل مأموریت است؛ به‌جای بازنشانی کل سامانه برای هر پیام، هنگام پردازش اطلاعات جدید، کارکرد پیوسته را حفظ می‌کنند.

تابعی بسازید که رویداد ارسال فرم را دریافت کند و ورودی کاربر را استخراج کند:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**در بالا، کارهای زیر را انجام دادیم:**
- **جلوگیری** از رفتار پیش‌فرض ارسال فرم که صفحه را تازه‌سازی می‌کرد
- **پاک‌سازی** مقدار فیلد محدودهٔ کدپستی: `trim()` فاصله‌های اضافی را حذف می‌کند و `toUpperCase()` حروف را به حروف بزرگ تبدیل می‌کند
- **فرستادن** داده‌های فرم به تابع `setUpUser()` برای پردازش
- **حفظ‌کردن** رفتار برنامهٔ تک‌صفحه‌ای با جلوگیری از بارگیری مجدد صفحه

✅ به خاطر داشته باشید که فیلدهای فرم HTML شما ویژگی `required` را دارند، بنابراین مرورگر به‌طور خودکار بررسی می‌کند که کاربر پیش از اجرای این تابع، محدودهٔ کدپستی را وارد کرده باشد.

## تنظیم ترجیحات کاربر

تابع `setUpUser` مسئول ذخیره‌کردن محدودهٔ کدپستی کاربر و آغاز نخستین فراخوانی API است. این کار انتقالی روان از مرحلهٔ راه‌اندازی به نمایش نتایج ایجاد می‌کند.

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

**گام‌به‌گام، این اتفاق‌ها رخ می‌دهند:**
- **ذخیره‌کردن** محدودهٔ کدپستی در فضای ذخیره‌سازی محلی برای استفاده در آینده
- **نمایش** نشانگر بارگذاری برای آگاه‌کردن کاربران از دریافت داده‌ها
- **پاک‌کردن** هر پیام خطای قبلی از صفحه
- **نمایان‌کردن** دکمهٔ پاک‌کردن تا کاربران بعداً تنظیماتشان را بازنشانی کنند
- **آغازکردن** فراخوانی API برای دریافت داده‌های واقعی مصرف کربن

این تابع با مدیریت هم‌زمان ماندگاری داده‌ها و به‌روزرسانی‌های رابط کاربری، تجربه‌ای یکپارچه برای کاربر ایجاد می‌کند.

## نمایش داده‌های مصرف کربن

حالا از طریق APIها افزونه‌تان را به منابع دادهٔ بیرونی وصل می‌کنیم. با این کار افزونه‌تان از ابزاری مستقل به چیزی تبدیل می‌شود که می‌تواند به اطلاعات لحظه‌ای سراسر اینترنت دسترسی داشته باشد.

**آشنایی با APIها**

[APIها](https://developer.mozilla.org/en-US/docs/Glossary/API) روشی برای ارتباط برنامه‌های مختلف با یکدیگر هستند. آن‌ها را مثل سامانهٔ تلگرافی در نظر بگیرید که در قرن نوزدهم شهرهای دور از هم را به هم وصل می‌کرد؛ اپراتورها درخواست‌ها را به ایستگاه‌های دوردست می‌فرستادند و پاسخ‌هایی حاوی اطلاعات درخواستی دریافت می‌کردند. هر بار که شبکه‌های اجتماعی را بررسی می‌کنید، از دستیار صوتی پرسشی می‌پرسید یا از برنامهٔ تحویل کالا استفاده می‌کنید، APIها این تبادل داده را ممکن می‌سازند.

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

**مفاهیم کلیدی دربارهٔ APIهای REST:**
- **REST** مخفف «انتقال وضعیت بازنمایی‌شده» است
- **استفاده از** روش‌های استاندارد HTTP (GET, POST, PUT, DELETE) برای تعامل با داده‌ها
- **برگرداندن** داده‌ها در قالب‌هایی قابل‌پیش‌بینی، معمولاً JSON
- **فراهم‌کردن** نقاط پایانی یکپارچه و مبتنی بر URL برای انواع مختلف درخواست

✅ [API شدت کربن](https://carbon-intensity.github.io/api-definitions/) که استفاده خواهیم کرد، توسط اپراتور ملی سامانهٔ انرژی بریتانیا (NESO) اداره می‌شود. این API رایگان است، به کلید API نیاز ندارد و شدت کربن و ترکیب سوخت‌های مورد استفاده برای تولید برق در هر منطقهٔ بریتانیای کبیر را هر نیم ساعت به‌روزرسانی می‌کند. این اطلاعات به کاربران کمک می‌کند تأثیر زیست‌محیطی مصرف برقشان را درک کنند!

> 💡 **آشنایی با جاوااسکریپت ناهمگام**: [کلمهٔ کلیدی `async`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) به کدتان امکان می‌دهد چندین عملیات را هم‌زمان مدیریت کند. وقتی از سرور داده درخواست می‌کنید، نمی‌خواهید کل افزونه‌تان از کار بیفتد؛ این کار مثل توقف تمام عملیات کنترل ترافیک هوایی برای انتظار پاسخ یک هواپیماست.
>
> **مزایای کلیدی:**
> - **حفظ‌کردن** پاسخ‌گویی افزونه هنگام بارگیری داده‌ها
> - **امکان‌دادن** به ادامهٔ اجرای کدهای دیگر هنگام درخواست‌های شبکه
> - **بهبوددادن** خوانایی کد در مقایسه با الگوهای سنتی فراخوانی بازگشتی
> - **فراهم‌کردن** امکان مدیریت مناسب خطاهای شبکه

ویدیوی کوتاهی دربارهٔ `async`:

[![Async و Await برای مدیریت promiseها](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async و Await برای مدیریت promiseها")

> 🎥 برای دیدن ویدیویی دربارهٔ async/await، روی تصویر بالا کلیک کنید.

### 🔄 **مرور یادگیری**
**درک برنامه‌نویسی ناهمگام**: پیش از پرداختن به تابع API، مطمئن شوید که این موارد را درک کرده‌اید:
- ✅ چرا به‌جای مسدودکردن کل افزونه از `async/await` استفاده می‌کنیم
- ✅ بلوک‌های `try/catch` چطور خطاهای شبکه را به‌خوبی مدیریت می‌کنند
- ✅ تفاوت عملیات همگام و ناهمگام
- ✅ چرا فراخوانی‌های API ممکن است با شکست مواجه شوند و چطور آن شکست‌ها را مدیریت کنیم

**نمونه‌هایی از دنیای واقعی**: به این نمونه‌های روزمرهٔ ناهمگام فکر کنید:
- **سفارش غذا**: کنار آشپزخانه منتظر نمی‌مانید؛ رسید می‌گیرید و به کارهای دیگر می‌پردازید
- **ارسال ایمیل**: برنامهٔ ایمیل هنگام ارسال متوقف نمی‌شود؛ می‌توانید ایمیل‌های بیشتری بنویسید
- **بارگیری صفحه‌های وب**: تصویرها به‌تدریج بارگیری می‌شوند و شما می‌توانید از همان ابتدا متن را بخوانید

**روند درخواست API**:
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

تابع دریافت و نمایش داده‌های مصرف کربن را بسازید:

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

این نمونه‌ای از JSON است که API در ۹ دسامبر ۲۰۲۶ برای `SW1A` برگردانده است. اعداد هر نیم ساعت تغییر می‌کنند:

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

سهم گاز و زغال‌سنگ روی‌هم ۴۸٫۱٪ است، بنابراین افزونه برای لندن ۴۸٫۱۰٪ سوخت فسیلی نشان می‌دهد. `index` رتبه‌بندی خود API است که از «بسیار پایین» تا «بسیار بالا» متغیر است.

**شرح آنچه در اینجا رخ می‌دهد:**
- **استفاده از** API مدرن `fetch()` به‌جای کتابخانه‌های خارجی مانند Axios برای کدی پاک‌تر و بدون وابستگی
- **پیاده‌سازی** بررسی درست خطاها با `response.ok` برای تشخیص زودهنگام خطاهای API
- **مدیریت** عملیات ناهمگام با `async/await` برای روند کدی خواناتر
- **ساختن** URL درخواست از محدودهٔ کدپستی با استفاده از رشتهٔ قالبی و `encodeURIComponent()` تا مقدار برای قرارگرفتن در URL ایمن باشد
- **تجزیهٔ** پاسخ JSON و استخراج اطلاعات شدت کربن
- **جمع‌کردن** سهم گاز و زغال‌سنگ در ترکیب تولید برق با `filter()` و `reduce()`
- **به‌روزرسانی** چندین عنصر رابط کاربری با داده‌های محیط‌زیستی قالب‌بندی‌شده
- **ارائهٔ** پیام‌های خطای کاربرپسند هنگام شکست فراخوانی‌های API

**مفاهیم کلیدی مدرن جاوااسکریپت که در اینجا به کار رفته‌اند:**
- **رشته‌های قالبی** با دستور زبان `${}` برای قالب‌بندی تمیز رشته‌ها
- **مدیریت خطا** با بلوک‌های try/catch برای ساخت برنامه‌های پایدار
- الگوی **Async/await** برای مدیریت مناسب درخواست‌های شبکه
- **روش‌های آرایه** مانند `filter()` و `reduce()` برای کار با فهرست داده‌ها
- **زنجیره‌کردن متدها** برای چندین دست‌کاری DOM

✅ این تابع چندین مفهوم مهم توسعهٔ وب را نشان می‌دهد: ارتباط با سرورهای بیرونی، پردازش داده‌ها، به‌روزرسانی رابط‌ها و مدیریت مناسب خطاها. این‌ها مهارت‌های پایه‌ای هستند که توسعه‌دهندگان حرفه‌ای مرتباً از آن‌ها استفاده می‌کنند.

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

### 🔄 **مرور آموزشی**
**درک کامل سیستم**: تسلط خود را بر کل فرایند بررسی کنید:
- ✅ ارجاع‌های DOM چگونه به JavaScript امکان می‌دهند رابط کاربری را کنترل کند
- ✅ چرا ذخیره‌سازی محلی باعث ماندگاری داده‌ها میان نشست‌های مرورگر می‌شود
- ✅ async/await چگونه فراخوانی‌های API را بدون متوقف کردن افزونه انجام می‌دهد
- ✅ وقتی فراخوانی‌های API ناموفق می‌شوند چه اتفاقی می‌افتد و خطاها چگونه مدیریت می‌شوند
- ✅ چرا تجربه کاربری شامل وضعیت‌های بارگذاری و پیام‌های خطا می‌شود

🎉 **آنچه انجام داده‌اید:** شما یک افزونهٔ مرورگر ساخته‌اید که:
- **متصل می‌شود** به اینترنت و داده‌های واقعی محیط‌زیستی را دریافت می‌کند
- **حفظ می‌کند** تنظیمات کاربر را بین نشست‌ها
- **مدیریت می‌کند** خطاها را به‌نرمی، به‌جای اینکه از کار بیفتد
- **ارائه می‌دهد** تجربهٔ کاربری روان و حرفه‌ای

کارتان را با اجرای `npm run build` و بازآوری افزونه در مرورگر آزمایش کنید. اکنون یک ردیاب ردپای کربن کاربردی دارید. درس بعدی قابلیت آیکون پویا را اضافه می‌کند تا افزونه کامل شود.

---

## چالش عامل GitHub Copilot 🚀

برای انجام چالش زیر از حالت Agent استفاده کنید:

**توضیحات:** افزونهٔ مرورگر را با افزودن بهبودهایی در مدیریت خطا و قابلیت‌های تجربهٔ کاربری ارتقا دهید. این چالش به شما کمک می‌کند با استفاده از الگوهای مدرن JavaScript، کار با APIها، ذخیره‌سازی محلی و دست‌کاری DOM را تمرین کنید.

**درخواست:** نسخه‌ای بهبودیافته از تابع displayCarbonUsage بسازید که شامل موارد زیر باشد: 1) سازوکار تلاش مجدد برای فراخوانی‌های ناموفق API همراه با تأخیر نمایی، 2) اعتبارسنجی ورودی برای کد منطقه پیش از فراخوانی API، 3) انیمیشن بارگذاری همراه با نشانگرهای پیشرفت، 4) ذخیره‌سازی پاسخ‌های API در localStorage همراه با مُهرهای زمانی انقضا (ذخیره‌سازی به‌مدت 30 دقیقه)، و 5) قابلیتی برای نمایش داده‌های تاریخیِ فراخوانی‌های قبلی API. همچنین برای مستندسازی همهٔ پارامترهای تابع و انواع مقادیر بازگشتی، توضیحات JSDoc مناسب به سبک TypeScript اضافه کنید.

در اینجا دربارهٔ [حالت عامل](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) بیشتر بیاموزید.

## 🚀 چالش

با بررسی مجموعهٔ گستردهٔ APIهای مبتنی بر مرورگر که برای توسعهٔ وب در دسترس هستند، درک خود از APIها را گسترش دهید. یکی از این APIهای مرورگر را انتخاب کنید و یک نمونهٔ نمایشی کوچک بسازید:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - دریافت موقعیت مکانی کنونی کاربر
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - ارسال اعلان‌های دسکتاپ
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - ایجاد رابط‌های تعاملی برای کشیدن و رها کردن
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - روش‌های پیشرفتهٔ ذخیره‌سازی محلی
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - جایگزینی مدرن برای XMLHttpRequest

**پرسش‌های پژوهشی که باید در نظر بگیرید:**
- این API چه مسائل واقعی‌ای را حل می‌کند؟
- API چگونه خطاها و حالت‌های مرزی را مدیریت می‌کند؟
- هنگام استفاده از این API چه ملاحظات امنیتی‌ای وجود دارد؟
- این API در مرورگرهای مختلف تا چه اندازه پشتیبانی می‌شود؟

پس از پژوهش، مشخص کنید چه ویژگی‌هایی یک API را برای توسعه‌دهندگان مناسب و قابل‌اعتماد می‌کند.

## آزمون پس از درس

[آزمون پس از درس](https://ff-quizzes.netlify.app/web/quiz/26)

## مرور و خودآموزی

در این درس دربارهٔ LocalStorage و APIها یاد گرفتید که هر دو برای توسعه‌دهندگان حرفه‌ای وب بسیار مفید هستند. می‌توانید به این فکر کنید که این دو چگونه با هم کار می‌کنند؟ به این فکر کنید که وب‌سایتی را که مواردی را برای استفادهٔ یک API ذخیره می‌کند، چگونه طراحی می‌کنید.

### ⚡ **کارهایی که می‌توانید در ۵ دقیقهٔ آینده انجام دهید**
- [ ] برگهٔ Application در DevTools را باز کنید و localStorage را در هر وب‌سایتی بررسی کنید
- [ ] یک فرم سادهٔ HTML بسازید و اعتبارسنجی فرم را در مرورگر آزمایش کنید
- [ ] ذخیره‌سازی و بازیابی داده‌ها با localStorage را در کنسول مرورگر امتحان کنید
- [ ] داده‌های فرمی را که با استفاده از برگهٔ Network ارسال می‌شوند بررسی کنید

### 🎯 **کارهایی که می‌توانید در این یک ساعت انجام دهید**
- [ ] آزمون پس از درس را کامل کنید و مفاهیم مدیریت فرم را درک کنید
- [ ] یک فرم برای افزونهٔ مرورگر بسازید که ترجیحات کاربر را ذخیره کند
- [ ] اعتبارسنجی فرم سمت کاربر را همراه با پیام‌های خطای راهگشا پیاده‌سازی کنید
- [ ] استفاده از chrome.storage API را برای ماندگاری داده‌های افزونه تمرین کنید
- [ ] یک رابط کاربری بسازید که به تنظیمات ذخیره‌شدهٔ کاربر واکنش نشان دهد

### 📅 **برنامهٔ یک‌هفته‌ای ساخت افزونه**
- [ ] یک افزونهٔ مرورگر کامل با قابلیت‌های فرم بسازید
- [ ] گزینه‌های مختلف ذخیره‌سازی را به‌خوبی یاد بگیرید: local، sync و session
- [ ] قابلیت‌های پیشرفتهٔ فرم مانند تکمیل خودکار و اعتبارسنجی را پیاده‌سازی کنید
- [ ] قابلیت وارد کردن و صادر کردن داده‌های کاربر را اضافه کنید
- [ ] افزونهٔ خود را در مرورگرهای مختلف به‌طور کامل آزمایش کنید
- [ ] تجربهٔ کاربری و مدیریت خطاهای افزونهٔ خود را بهبود دهید

### 🌟 **برنامهٔ یک‌ماههٔ تسلط بر APIهای وب**
- [ ] با استفاده از APIهای گوناگون ذخیره‌سازی مرورگر، برنامه‌های پیچیده بسازید
- [ ] دربارهٔ الگوهای توسعهٔ آفلاین‌محور بیاموزید
- [ ] در پروژه‌های متن‌باز مرتبط با ماندگاری داده مشارکت کنید
- [ ] بر توسعهٔ متمرکز بر حریم خصوصی و رعایت GDPR مسلط شوید
- [ ] کتابخانه‌های قابل‌استفادهٔ مجددی برای مدیریت فرم و داده بسازید
- [ ] دانش خود را دربارهٔ APIهای وب و توسعهٔ افزونه به اشتراک بگذارید

## 🎯 برنامهٔ زمانی تسلط بر توسعهٔ افزونه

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

### 🛠️ خلاصهٔ ابزارهای توسعهٔ فول‌استک شما

پس از گذراندن این درس، اکنون این مهارت‌ها را دارید:
- **تسلط بر DOM**: هدف‌گیری دقیق عناصر و دست‌کاری آن‌ها
- **تخصص در ذخیره‌سازی**: مدیریت داده‌های پایدار با localStorage
- **یکپارچه‌سازی API**: دریافت داده‌های بلادرنگ و تجزیهٔ JSON
- **برنامه‌نویسی ناهمگام**: عملیات غیرمسدودکننده با JavaScript مدرن
- **مدیریت خطا**: ساخت برنامه‌های قابل‌اعتماد که شکست‌ها را به‌خوبی مدیریت می‌کنند
- **تجربهٔ کاربری**: وضعیت‌های بارگذاری، اعتبارسنجی و تعامل‌های روان
- **الگوهای مدرن**: Fetch API، async/await و قابلیت‌های ES6+

**مهارت‌های حرفه‌ای کسب‌شده**: شما الگوهایی را پیاده‌سازی کرده‌اید که در موارد زیر به کار می‌روند:
- **برنامه‌های وب**: برنامه‌های تک‌صفحه‌ای با منابع دادهٔ خارجی
- **توسعهٔ موبایل**: برنامه‌های APIمحور با قابلیت‌های آفلاین
- **نرم‌افزارهای دسکتاپ**: برنامه‌های Electron با ذخیره‌سازی پایدار
- **سامانه‌های سازمانی**: احراز هویت، ذخیره‌سازی موقت و مدیریت خطا
- **چارچوب‌های مدرن**: الگوهای مدیریت داده در React/Vue/Angular

**گام بعدی**: آماده‌اید موضوعات پیشرفته‌ای مانند راهبردهای ذخیره‌سازی موقت، اتصال‌های بلادرنگ WebSocket یا مدیریت پیچیدهٔ وضعیت را بررسی کنید!

## تکلیف

[به‌کارگیری یک API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->