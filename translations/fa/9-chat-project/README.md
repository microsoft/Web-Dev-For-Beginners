# ساخت دستیار چت با هوش مصنوعی

یادتان هست در Star Trek خدمه به‌راحتی با رایانه سفینه گفت‌وگو می‌کردند، پرسش‌های پیچیده می‌پرسیدند و پاسخ‌هایی سنجیده دریافت می‌کردند؟ آنچه در دهه ۱۹۶۰ صرفاً علمی‌تخیلی به نظر می‌رسید، اکنون چیزی است که می‌توانید با فناوری‌های وبی که از قبل می‌شناسید بسازید.

در این درس، با استفاده از HTML، CSS، JavaScript و یکپارچه‌سازی با بخش پشتیبان، یک دستیار چت هوش مصنوعی می‌سازیم. خواهید دید که چگونه همین مهارت‌هایی که آموخته‌اید می‌توانند به سرویس‌های قدرتمند هوش مصنوعی متصل شوند که زمینه را درک می‌کنند و پاسخ‌های معنادار تولید می‌کنند.

هوش مصنوعی را مانند دسترسی به کتابخانه‌ای عظیم تصور کنید که نه‌تنها اطلاعات را پیدا می‌کند، بلکه می‌تواند آن‌ها را در قالب پاسخ‌هایی منسجم و متناسب با پرسش‌های شما ترکیب کند. به‌جای جست‌وجو در هزاران صفحه، پاسخ‌هایی مستقیم و متناسب با زمینه دریافت می‌کنید.

این یکپارچه‌سازی با همکاری فناوری‌های آشنای وب انجام می‌شود. HTML رابط چت را می‌سازد، CSS طراحی ظاهری را بر عهده دارد، JavaScript تعاملات کاربر را مدیریت می‌کند و یک API پشتیبان همه‌چیز را به سرویس‌های هوش مصنوعی متصل می‌کند. این کار شبیه همکاری بخش‌های مختلف یک ارکستر برای خلق یک سمفونی است.

در اصل، ما پلی میان ارتباط طبیعی انسان و پردازش ماشین می‌سازیم. هم پیاده‌سازی فنی یکپارچه‌سازی سرویس هوش مصنوعی را یاد می‌گیرید و هم الگوهای طراحی‌ای را که تعاملات را ساده و قابل‌فهم می‌کنند.

تا پایان این درس، یکپارچه‌سازی هوش مصنوعی کمتر شبیه فرایندی اسرارآمیز و بیشتر شبیه یک API دیگر خواهد بود که می‌توانید با آن کار کنید. با استفاده از همان اصول توسعه وب که آموخته‌اید، الگوهای بنیادی پشت برنامه‌هایی مانند ChatGPT و Claude را درک خواهید کرد.

## ⚡ کارهایی که در ۵ دقیقه آینده می‌توانید انجام دهید

**مسیر شروع سریع برای توسعه‌دهندگان پرمشغله**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **دقیقه ۱**: یک ارائه‌دهنده مدل انتخاب کنید: مدلی را در [Microsoft Foundry](https://ai.azure.com/) مستقر کنید یا [Ollama](https://ollama.com/) (را نصب کنید؛ ببینید: [انتخاب ارائه‌دهنده مدل هوش مصنوعی](#choosing-an-ai-model-provider))
- **دقیقه ۲**: متغیرهای محیطی `LLM_BASE_URL`, `LLM_API_KEY` و `LLM_MODEL` را برای آن ارائه‌دهنده تنظیم کنید (`export LLM_MODEL="gpt-5-mini"` در macOS/Linux، `$env:LLM_MODEL="gpt-5-mini"` در PowerShell)
- **دقیقه ۳**: کد زیر را با این نام ذخیره کنید: `test.py`
- **دقیقه ۴**: آن را اجرا کنید: `python test.py`
- **دقیقه ۵**: تولید نخستین پاسخ هوش مصنوعی با کد خودتان را تماشا کنید

**کد آزمایش سریع**:
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"]
)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello AI!"}],
    model=os.environ["LLM_MODEL"]
)

print(response.choices[0].message.content)
```

**چرا این مهم است**: در ۵ دقیقه، جادوی تعامل برنامه‌نویسی‌شده با هوش مصنوعی را تجربه می‌کنید. این تعامل، جزء بنیادی هر برنامه هوش مصنوعی است که استفاده می‌کنید.

پروژه کامل‌شده شما چنین ظاهری خواهد داشت:

![رابط برنامه چت که گفت‌وگوی کاربر و دستیار هوش مصنوعی را نشان می‌دهد](../../../translated_images/fa/screenshot.0a1ee0d123df681b.webp)

## 🗺️ مسیر یادگیری شما در توسعه برنامه‌های هوش مصنوعی

```mermaid
journey
    title From Web Development to AI Integration
    section Understanding AI Foundations
      Discover generative AI concepts: 4: You
      Connect to an AI model provider: 6: You
      Master AI parameters and prompts: 8: You
    section Backend Integration
      Build Python API server: 5: You
      Implement AI function calls: 7: You
      Handle async operations: 8: You
    section Frontend Development
      Create modern chat interface: 6: You
      Master real-time interactions: 8: You
      Build responsive user experience: 9: You
    section Professional Application
      Deploy complete AI system: 7: You
      Optimize performance patterns: 8: You
      Create production-ready app: 9: You
```

**مقصد سفر شما**: تا پایان این درس، با استفاده از همان فناوری‌ها و الگوهایی که دستیارهای مدرن هوش مصنوعی مانند ChatGPT، Claude و Google Bard را قدرت می‌بخشند، یک برنامه کامل مبتنی بر هوش مصنوعی ساخته‌اید.

## درک هوش مصنوعی: از ابهام تا تسلط

پیش از ورود به کد، بیایید ببینیم با چه چیزی کار می‌کنیم. اگر قبلاً از API استفاده کرده باشید، الگوی اصلی را می‌دانید: یک درخواست می‌فرستید و یک پاسخ دریافت می‌کنید. 

APIهای هوش مصنوعی ساختار مشابهی دارند، اما به‌جای بازیابی داده‌های ذخیره‌شده از پایگاه داده، بر اساس الگوهای آموخته‌شده از حجم عظیمی از متن، پاسخ‌های جدید تولید می‌کنند. تفاوت آن مانند تفاوت سامانه فهرست کتابخانه با کتابداری آگاه است که می‌تواند اطلاعات منابع مختلف را ترکیب کند.

### «هوش مصنوعی مولد» واقعاً چیست؟

در نظر بگیرید که سنگ روزتا چگونه به پژوهشگران امکان داد با یافتن الگوهای مشترک میان زبان‌های شناخته‌شده و ناشناخته، خط هیروگلیف مصری را درک کنند. مدل‌های هوش مصنوعی نیز به همین شکل کار می‌کنند: آن‌ها برای درک نحوه کار زبان، الگوهایی را در حجم عظیمی از متن پیدا می‌کنند و سپس از آن الگوها برای تولید پاسخ مناسب به پرسش‌های جدید استفاده می‌کنند.

**بیایید با یک مقایسه ساده موضوع را روشن کنیم:**
- **پایگاه داده سنتی**: مانند درخواست گواهی تولد است؛ هر بار دقیقاً همان سند را دریافت می‌کنید
- **موتور جست‌وجو**: مانند این است که از کتابداری بخواهید کتاب‌هایی درباره گربه‌ها پیدا کند؛ او منابع موجود را به شما نشان می‌دهد
- **هوش مصنوعی مولد**: مانند پرسیدن درباره گربه‌ها از دوستی آگاه است؛ او مطالب جالبی را با بیان خودش و متناسب با آنچه می‌خواهید بدانید، به شما می‌گوید

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### مدل‌های هوش مصنوعی چگونه یاد می‌گیرند (نسخه ساده)

مدل‌های هوش مصنوعی با مواجهه با مجموعه‌داده‌های عظیم شامل متن کتاب‌ها، مقاله‌ها و گفت‌وگوها یاد می‌گیرند. آن‌ها در این فرایند، الگوهایی را در موارد زیر شناسایی می‌کنند:
- نحوه ساختاربندی افکار در ارتباط نوشتاری
- کلماتی که معمولاً در کنار هم ظاهر می‌شوند
- روند معمول گفت‌وگوها
- تفاوت‌های زمینه‌ای میان ارتباط رسمی و غیررسمی

**این کار شبیه رمزگشایی زبان‌های باستانی توسط باستان‌شناسان است**: آن‌ها هزاران نمونه را برای درک دستور زبان، واژگان و بافت فرهنگی تحلیل می‌کنند و در نهایت می‌توانند با استفاده از الگوهای آموخته‌شده، متون جدید را تفسیر کنند.

### انتخاب ارائه‌دهنده مدل هوش مصنوعی

ما به دلیلی کاملاً عملی از یک مدل آماده هوش مصنوعی استفاده می‌کنیم: این کار بدون نیاز به راه‌اندازی زیرساخت اختصاصی هوش مصنوعی، به ما امکان دسترسی به هوش مصنوعی قدرتمند را می‌دهد (باور کنید فعلاً نمی‌خواهید خودتان آن زیرساخت را راه‌اندازی کنید!). این کار مانند استفاده از API هواشناسی است، به‌جای آنکه با راه‌اندازی ایستگاه‌های هواشناسی در همه‌جا، خودتان برای پیش‌بینی هوا تلاش کنید.

این در اصل «هوش مصنوعی به‌عنوان سرویس» است. کد ما از کتابخانه Python مربوط به OpenAI استفاده می‌کند که با هر ارائه‌دهنده دارای API سازگار با OpenAI کار می‌کند؛ بنابراین می‌توانید به‌جای تغییر کد، تنها با تغییر سه تنظیم، ارائه‌دهنده را عوض کنید.

> ℹ️ این درس قبلاً از GitHub Models استفاده می‌کرد. [GitHub در ۳۰ ژوئیه ۲۰۲۶ سرویس GitHub Models را بازنشسته کرد](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) و به‌جای آن Microsoft Foundry را توصیه می‌کند.

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

اگر می‌خواهید بدون حساب کاربری یا دانلود مدل، ارسال پیام را تمرین کنید، از [تمرین بازتاب محلی](../10-ai-framework-project/solution/README.md#practice-without-a-model)استفاده کنید. این تمرین به‌جای تولید پاسخ، پیام شما را تکرار می‌کند. برای دریافت پاسخ‌های تولیدشده، یکی از این ارائه‌دهندگان را انتخاب کنید:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **محل اجرای مدل** | در فضای ابری | روی رایانه خودتان |
| **آنچه نیاز دارید** | اشتراک Azure (استفاده از مدل ممکن است هزینه داشته باشد، پس قیمت‌ها و سهمیه‌ها را بررسی کنید) | رایانه‌ای با فضای دیسک و حافظه کافی برای اجرای مدل |
| **مناسب برای** | پاسخ‌های سریع و جدیدترین مدل‌ها | آزمایش‌های رایگان و آفلاین |

#### گزینه ۱: Microsoft Foundry

1. به [Microsoft Foundry](https://ai.azure.com/) بروید و یک پروژه ایجاد کنید (یا باز کنید) تا کار را آغاز کنید.
2. فهرست [مدل‌ها](https://ai.azure.com/catalog/models) را باز کنید و یک مدل چت مستقر کنید، برای مثال `gpt-5-mini`.
3. در صفحه **Overview** پروژه، **endpoint** و **کلید API را کپی کنید**.
4. از این تنظیمات استفاده کنید (آن‌ها را در یک فایل `.env` قرار خواهید داد؛ [بعداً در این درس](#setting-up-your-environment-file)). در URL از نام منبع و به‌عنوان مدل از نام استقرار خود استفاده کنید:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### گزینه ۲: Ollama (رایگان، با اجرای محلی)

1. نصب کنید: [Ollama](https://ollama.com/).
2. یک مدل دانلود کنید: `ollama pull gemma4:e4b`
3. از این تنظیمات استفاده کنید. Ollama کلید را نادیده می‌گیرد، اما کتابخانه OpenAI همچنان به یک کلید نیاز دارد:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 اکوسیستم توسعه برنامه‌های هوش مصنوعی

```mermaid
mindmap
  root((AI Development))
    Understanding AI
      Generative Models
        Pattern Recognition
        Content Generation
        Context Understanding
        Response Synthesis
      AI Parameters
        Temperature Control
        Token Limits
        Top-p Filtering
        System Prompts
    Backend Architecture
      API Integration
        Model Providers
        Authentication
        Request Handling
        Error Management
      Python Infrastructure
        FastAPI Framework
        Async Operations
        Environment Security
        CORS Configuration
    Frontend Experience
      Chat Interface
        Real-time Updates
        Message History
        User Feedback
        Loading States
      Modern Web Tech
        ES6 Classes
        Async/Await
        DOM Manipulation
        Event Handling
    Professional Patterns
      Security Best Practices
        Token Management
        Input Validation
        XSS Prevention
        Error Boundaries
      Production Readiness
        Performance Optimization
        Responsive Design
        Accessibility
        Testing Strategies
```

**اصل اساسی**: توسعه برنامه‌های هوش مصنوعی، مهارت‌های سنتی توسعه وب را با یکپارچه‌سازی سرویس هوش مصنوعی ترکیب می‌کند و برنامه‌های هوشمندی می‌سازد که برای کاربران طبیعی و پاسخ‌گو به نظر می‌رسند.

**پیش از نوشتن کد، مدل خود را امتحان کنید.** هر ارائه‌دهنده‌ای که انتخاب کرده‌اید، ابتدا آزمایش کردن مفید است:
- **آزمایش کنید** ایده‌ها و پرامپت‌های خود را پیش از نوشتن هرگونه کد
- **مقایسه کنید** نحوه پاسخ‌گویی مدل‌های مختلف به یک پرسش یکسان را
- **تغییر دهید** تنظیماتی مانند میزان خلاقیت و طول پاسخ را تا تأثیر آن‌ها را بر خروجی ببینید

در Microsoft Foundry، استقرار خود را در محیط آزمایشی پورتال باز کنید. با Ollama، دستور `ollama run gemma4:e4b` را اجرا کنید تا در ترمینال خود با مدل چت کنید.

## راه‌اندازی یکپارچه‌سازی بخش پشتیبان با Python

اکنون بیایید یکپارچه‌سازی هوش مصنوعی را با Python پیاده‌سازی کنیم. Python به‌دلیل نحو ساده و کتابخانه‌های قدرتمندش برای برنامه‌های هوش مصنوعی بسیار مناسب است. با اسکریپتی کوتاه شروع می‌کنیم که مدل شما را فراخوانی می‌کند و سپس آن را به تابعی قابل‌استفاده مجدد و آماده محیط عملیاتی بازآرایی می‌کنیم.

### درک پیاده‌سازی پایه

این اسکریپت اولیه است. اگر در ابتدا طولانی به نظر می‌رسد نگران نباشید؛ آن را بخش‌به‌بخش بررسی می‌کنیم:

```python
"""Run this model in Python

> pip install openai
"""
import os
from openai import OpenAI

# Read the provider settings you chose in "Choosing an AI model provider"
client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"],
)

response = client.chat.completions.create(
    messages=[
        {
            "role": "system",
            "content": "",
        },
        {
            "role": "user",
            "content": "What is the capital of France?",
        }
    ],
    model=os.environ["LLM_MODEL"],
)

print(response.choices[0].message.content)
```

**آنچه در این کد رخ می‌دهد:**
- **وارد می‌کنیم** ابزارهای موردنیاز را: `os` برای خواندن متغیرهای محیطی و `OpenAI` برای ارتباط با هوش مصنوعی
- **پیکربندی می‌کنیم** کلاینت OpenAI را برای اتصال به ارائه‌دهنده انتخابی شما (`LLM_BASE_URL`) به‌جای اتصال مستقیم به OpenAI
- **احراز هویت می‌کنیم** با استفاده از کلید API ارائه‌دهنده شما (کمی بعد درباره ایمن نگه‌داشتن آن بیشتر می‌گوییم!)
- **ساختار می‌دهیم** به گفت‌وگوی خود با «نقش‌های» مختلف؛ آن را مانند صحنه‌پردازی یک نمایش تصور کنید
- **ارسال می‌کنیم** درخواست خود را به مدلی که نامش در این متغیر آمده است: `LLM_MODEL`
- **استخراج می‌کنیم** متن واقعی پاسخ را از میان تمام داده‌های دریافتی

### درک نقش پیام‌ها: چارچوب گفت‌وگو با هوش مصنوعی

گفت‌وگوهای هوش مصنوعی ساختار مشخصی با «نقش‌های» متفاوت دارند که هرکدام هدف خاصی را دنبال می‌کنند:

```python
messages=[
    {
        "role": "system",
        "content": "You are a helpful assistant who explains things simply."
    },
    {
        "role": "user", 
        "content": "What is machine learning?"
    }
]
```

**آن را مانند کارگردانی یک نمایش تصور کنید:**
- **نقش سیستم**: مانند دستورهای صحنه برای بازیگر است؛ به هوش مصنوعی می‌گوید چگونه رفتار کند، چه شخصیتی داشته باشد و چگونه پاسخ دهد
- **نقش کاربر**: پرسش یا پیام واقعی شخصی که از برنامه شما استفاده می‌کند
- **نقش دستیار**: پاسخ هوش مصنوعی (شما آن را ارسال نمی‌کنید، اما در تاریخچه گفت‌وگو ظاهر می‌شود)

**مثالی از دنیای واقعی**: تصور کنید در یک مهمانی دوستتان را به کسی معرفی می‌کنید:
- **پیام سیستم**: "این دوست من سارا است؛ او پزشکی است که در توضیح ساده مفاهیم پزشکی مهارت دارد"
- **پیام کاربر**: "می‌توانی توضیح دهی واکسن‌ها چگونه کار می‌کنند؟"
- **پاسخ دستیار**: سارا مانند یک پزشک خوش‌برخورد پاسخ می‌دهد، نه مانند وکیل یا آشپز

### درک پارامترهای هوش مصنوعی: تنظیم دقیق رفتار پاسخ

پارامترهای عددی در فراخوانی‌های API هوش مصنوعی، نحوه تولید پاسخ توسط مدل را کنترل می‌کنند. این تنظیمات به شما اجازه می‌دهند رفتار هوش مصنوعی را برای کاربردهای مختلف تنظیم کنید:

> ⚠️ **همه مدل‌ها این تنظیمات را نمی‌پذیرند.** مدل‌های استدلالی مانند `gpt-5-mini` این تنظیمات را رد می‌کنند: `temperature`, `top_p` و `max_tokens`. برای آزمایش آن‌ها، از مدلی استفاده کنید که از آن‌ها پشتیبانی می‌کند، مانند یک مدل Ollama یا `Llama-3.3-70B-Instruct` از فهرست مدل‌های Foundry. به همین دلیل تابع نهایی `call_llm` فقط تنظیماتی را که به آن می‌دهید ارسال می‌کند.

#### دما (۰٫۰ تا ۲٫۰): درجه تنظیم خلاقیت

**کارکرد**: میزان خلاقانه یا قابل‌پیش‌بینی بودن پاسخ‌های هوش مصنوعی را کنترل می‌کند.

**آن را مانند میزان بداهه‌نوازی یک نوازنده جاز تصور کنید:**
- **دما = ۰٫۱**: نواختن دقیقاً همان ملودی در هر بار (بسیار قابل‌پیش‌بینی)
- **دما = ۰٫۷**: افزودن تغییرات خوش‌سلیقه در عین حفظ قابلیت تشخیص ملودی (خلاقیت متعادل)
- **دما = ۱٫۵**: جاز کاملاً تجربی با تغییرات غیرمنتظره (بسیار غیرقابل‌پیش‌بینی)

```python
# Very predictable responses (good for factual questions)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "What is 2+2?"}],
    temperature=0.1  # Will almost always say "4"
)

# Creative responses (good for brainstorming)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Write a creative story opening"}],
    temperature=1.2  # Will generate unique, unexpected stories
)
```

#### حداکثر توکن‌ها (۱ تا بیش از ۴۰۹۶): کنترل‌کننده طول پاسخ

**کارکرد**: برای طول پاسخ هوش مصنوعی محدودیت تعیین می‌کند.

**توکن‌ها را تقریباً معادل کلمات در نظر بگیرید** (در انگلیسی، هر توکن حدود ۰٫۷۵ کلمه است):
- **max_tokens=50**: کوتاه و مختصر (مانند یک پیام متنی)
- **max_tokens=500**: یک یا دو پاراگراف مناسب
- **max_tokens=2000**: توضیحی مفصل همراه با مثال

```python
# Short, concise answers
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=100  # Forces a brief explanation
)

# Detailed, comprehensive answers  
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=1500  # Allows for detailed explanations with examples
)
```

#### Top_p (۰٫۰ تا ۱٫۰): پارامتر تمرکز

**کارکرد**: میزان تمرکز هوش مصنوعی بر محتمل‌ترین پاسخ‌ها را کنترل می‌کند.

**تصور کنید هوش مصنوعی واژگان عظیمی دارد که بر اساس احتمال هر کلمه رتبه‌بندی شده‌اند:**
- **top_p=0.1**: فقط ۱۰ درصد محتمل‌ترین کلمات را در نظر می‌گیرد (بسیار متمرکز)
- **top_p=0.9**: ۹۰ درصد کلمات ممکن را در نظر می‌گیرد (خلاقانه‌تر)
- **top_p=1.0**: همه گزینه‌ها را در نظر می‌گیرد (بیشترین تنوع)

**برای مثال**: اگر بپرسید «آسمان معمولاً...»
- **مقدار پایین top_p**: تقریباً به‌طور قطعی می‌گوید «آبی است»
- **مقدار بالا top_p**: ممکن است بگوید «آبی»، «ابری»، «وسیع»، «متغیر»، «زیبا» و غیره.

### جمع‌بندی: ترکیب پارامترها برای کاربردهای مختلف

```python
# For factual, consistent answers (like a documentation bot)
factual_params = {
    "temperature": 0.2,
    "max_tokens": 300,
    "top_p": 0.3
}

# For creative writing assistance
creative_params = {
    "temperature": 1.1,
    "max_tokens": 1000,
    "top_p": 0.9
}

# For conversational, helpful responses (balanced)
conversational_params = {
    "temperature": 0.7,
    "max_tokens": 500,
    "top_p": 0.8
}
```

```mermaid
quadrantChart
    title AI Parameter Optimization Matrix
    x-axis Low Creativity --> High Creativity
    y-axis Short Response --> Long Response
    
    quadrant-1 Creative Content
    quadrant-2 Detailed Analysis
    quadrant-3 Quick Facts
    quadrant-4 Conversational AI
    
    Documentation Bot: [0.2, 0.3]
    Customer Service: [0.4, 0.4]
    General Assistant: [0.7, 0.5]
    Creative Writer: [0.9, 0.9]
    Brainstorming Tool: [0.8, 0.8]
```

**درک اهمیت این پارامترها**: برنامه‌های مختلف به انواع متفاوتی از پاسخ نیاز دارند. یک ربات خدمات مشتری باید پاسخ‌هایی ثابت و مبتنی بر واقعیت بدهد (دمای پایین)، در حالی که دستیار نویسندگی خلاق باید تخیلی و متنوع باشد (دمای بالا). درک این پارامترها به شما امکان کنترل شخصیت و سبک پاسخ‌گویی هوش مصنوعی را می‌دهد.

> 🔐 **نکته امنیتی**: هرگز کلیدهای API را مستقیماً در کد منبع خود قرار ندهید! همیشه برای ذخیره اطلاعات احراز هویت حساس، از جمله این مورد، از متغیرهای محیطی استفاده کنید: `LLM_API_KEY`.

### ساخت تابع هوش مصنوعی قابل‌استفاده مجدد

مثال زیر را با نام `llm.py`، در همان پوشه‌ای که فایل `api.py` را در آن ایجاد خواهید کرد، ذخیره کنید. نقطه پایانی وب، `call_llm` را از این ماژول وارد خواهد کرد.

```python
import asyncio
import logging
import os
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()
logger = logging.getLogger(__name__)

async def call_llm_async(prompt: str, system_message: str = "You are a helpful assistant."):
    """
    Sends a prompt to the AI model asynchronously and returns the response.
    
    Args:
        prompt: The user's question or message
        system_message: Instructions that define the AI's behavior and personality
    
    Returns:
        str: The AI's response to the prompt
    """
    try:
        async with AsyncOpenAI(
            base_url=os.environ["LLM_BASE_URL"], api_key=os.environ["LLM_API_KEY"]
        ) as client:
            response = await client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": prompt},
                ],
                model=os.environ["LLM_MODEL"],
            )
            return response.choices[0].message.content
    except Exception as e:
        logger.error(f"AI API error: {str(e)}")
        return "I'm sorry, I'm having trouble processing your request right now."

# Backward compatibility function for synchronous calls
def call_llm(prompt: str, system_message: str = "You are a helpful assistant."):
    """Synchronous wrapper for async AI calls."""
    return asyncio.run(call_llm_async(prompt, system_message))
```

**درک این تابع بهبودیافته:**
- **می‌پذیرد** دو پارامتر را: پیام کاربر و یک پیام سیستمی اختیاری
- **ارائه می‌دهد** یک پیام سیستمی پیش‌فرض برای رفتار عمومی دستیار
- **استفاده می‌کند** از راهنمای نوع‌دهی مناسب پایتون برای مستندسازی بهتر کد
- **شامل می‌شود** یک رشته مستندات مفصل که هدف و پارامترهای تابع را توضیح می‌دهد
- **برمی‌گرداند** فقط محتوای پاسخ را، تا استفاده از آن در API وب ما آسان باشد
- **استفاده می‌کند** از همان تنظیمات ارائه‌دهنده (`LLM_BASE_URL`، `LLM_API_KEY` و `LLM_MODEL`) مانند اسکریپت آغازین

### جادوی پیام‌های سیستمی: برنامه‌ریزی شخصیت هوش مصنوعی

اگر پارامترها نحوه تفکر هوش مصنوعی را کنترل می‌کنند، پیام‌های سیستمی مشخص می‌کنند هوش مصنوعی فکر می‌کند چه کسی است. راستش این یکی از جالب‌ترین بخش‌های کار با هوش مصنوعی است؛ در اصل به هوش مصنوعی شخصیتی کامل، سطحی از تخصص و سبکی برای ارتباط می‌دهید.

**پیام‌های سیستمی را مانند انتخاب بازیگران مختلف برای نقش‌های گوناگون در نظر بگیرید**: به‌جای داشتن یک دستیار عمومی، می‌توانید برای موقعیت‌های مختلف متخصصانی ویژه بسازید. به یک معلم صبور نیاز دارید؟ به یک شریک خلاق برای ایده‌پردازی؟ به یک مشاور کسب‌وکار بی‌پرده؟ فقط پیام سیستمی را تغییر دهید!

#### چرا پیام‌های سیستمی این‌قدر قدرتمندند

بخش شگفت‌انگیز ماجرا اینجاست: مدل‌های هوش مصنوعی با گفت‌وگوهای بی‌شماری آموزش دیده‌اند که در آن‌ها افراد نقش‌ها و سطوح تخصصی گوناگونی را بر عهده می‌گیرند. وقتی نقشی مشخص به هوش مصنوعی می‌دهید، انگار کلیدی را می‌چرخانید که همه آن الگوهای آموخته‌شده را فعال می‌کند.

**این کار برای هوش مصنوعی مثل بازیگری به روش متد است**: به بازیگری بگویید «تو یک استاد سالخورده و خردمندی» و ببینید چطور خودبه‌خود حالت بدن، واژگان و رفتارهایش را تغییر می‌دهد. هوش مصنوعی هم با الگوهای زبانی کاری به‌طرز چشمگیری مشابه انجام می‌دهد.

#### نوشتن پیام‌های سیستمی مؤثر: هنر و علم

**اجزای یک پیام سیستمی عالی:**
1. **نقش/هویت**: هوش مصنوعی کیست؟
2. **تخصص**: چه چیزهایی می‌داند؟
3. **سبک ارتباطی**: چگونه صحبت می‌کند؟
4. **دستورالعمل‌های مشخص**: باید روی چه چیزی تمرکز کند؟

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### نمونه‌هایی از پیام‌های سیستمی به‌همراه زمینه

ببینیم پیام‌های سیستمی مختلف چگونه شخصیت‌های کاملاً متفاوتی برای هوش مصنوعی می‌سازند:

```python
# Example 1: The Patient Teacher
teacher_prompt = """
You are an experienced programming instructor who has taught thousands of students. 
You break down complex concepts into simple steps, use analogies from everyday life, 
and always check if the student understands before moving on. You're encouraging 
and never make students feel bad for not knowing something.
"""

# Example 2: The Creative Collaborator  
creative_prompt = """
You are a creative writing partner who loves brainstorming wild ideas. You're 
enthusiastic, imaginative, and always build on the user's ideas rather than 
replacing them. You ask thought-provoking questions to spark creativity and 
offer unexpected perspectives that make stories more interesting.
"""

# Example 3: The Strategic Business Advisor
business_prompt = """
You are a strategic business consultant with an MBA and 20 years of experience 
helping startups scale. You think in frameworks, provide structured advice, 
and always consider both short-term tactics and long-term strategy. You ask 
probing questions to understand the full business context before giving advice.
"""
```

#### مشاهده پیام‌های سیستمی در عمل

بیایید یک پرسش یکسان را با پیام‌های سیستمی مختلف آزمایش کنیم تا تفاوت‌های چشمگیر را ببینیم:

**پرسش**: «چطور احراز هویت کاربر را در برنامه وبم پیاده‌سازی کنم؟»

```python
# With teacher prompt:
teacher_response = call_llm(
    "How do I handle user authentication in my web app?",
    teacher_prompt
)
# Typical response: "Great question! Let's break authentication down into simple steps. 
# Think of it like a nightclub bouncer checking IDs..."

# With business prompt:
business_response = call_llm(
    "How do I handle user authentication in my web app?", 
    business_prompt
)
# Typical response: "From a strategic perspective, authentication is crucial for user 
# trust and regulatory compliance. Let me outline a framework considering security, 
# user experience, and scalability..."
```

#### تکنیک‌های پیشرفته پیام‌های سیستمی

**1. تعیین زمینه**: اطلاعات پیش‌زمینه را در اختیار هوش مصنوعی بگذارید
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. قالب‌بندی خروجی**: به هوش مصنوعی بگویید پاسخ‌ها را چگونه ساختاربندی کند
```python
system_prompt = """
You are a technical mentor. Always structure your responses as:
1. Quick Answer (1-2 sentences)
2. Detailed Explanation 
3. Code Example
4. Common Pitfalls to Avoid
5. Next Steps for Learning
"""
```

**3. تعیین محدودیت‌ها**: مشخص کنید هوش مصنوعی چه کارهایی نباید انجام دهد
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### چرا این موضوع برای دستیار گفت‌وگوی شما اهمیت دارد

درک پیام‌های سیستمی به شما قدرت فوق‌العاده‌ای می‌دهد تا دستیارهای هوش مصنوعی تخصصی بسازید:
- **ربات خدمات مشتری**: مفید، صبور و آگاه از سیاست‌ها
- **مربی یادگیری**: تشویق‌کننده، گام‌به‌گام و بررسی‌کننده میزان درک
- **شریک خلاق**: خیال‌پرداز، پرورش‌دهنده ایده‌ها و پرسشگرِ «اگر چنین شود چه؟»
- **متخصص فنی**: دقیق، موشکاف و حساس به امنیت

**نکته کلیدی**: شما فقط یک API هوش مصنوعی را فراخوانی نمی‌کنید؛ بلکه شخصیتی سفارشی برای هوش مصنوعی می‌سازید که نیاز خاص شما را برآورده می‌کند. همین باعث می‌شود برنامه‌های هوش مصنوعی مدرن به‌جای عمومی بودن، متناسب با نیازها و مفید به نظر برسند.

### 🎯 بررسی آموزشی: برنامه‌ریزی شخصیت هوش مصنوعی

**درنگ و تأمل کنید**: همین حالا یاد گرفتید با پیام‌های سیستمی شخصیت‌های هوش مصنوعی را برنامه‌ریزی کنید. این مهارتی بنیادی در توسعه برنامه‌های مدرن هوش مصنوعی است.

**خودسنجی سریع**:
- می‌توانید توضیح دهید پیام‌های سیستمی چه تفاوتی با پیام‌های معمولی کاربر دارند؟
- تفاوت پارامترهای temperature و top_p چیست؟
- برای یک کاربرد مشخص (مثل مربی برنامه‌نویسی) چگونه پیام سیستمی می‌سازید؟

**ارتباط با دنیای واقعی**: تکنیک‌های پیام سیستمی که آموخته‌اید در همه برنامه‌های مهم هوش مصنوعی به کار می‌روند؛ از کمک برنامه‌نویسی GitHub Copilot گرفته تا رابط گفت‌وگویی ChatGPT. شما در حال تسلط بر همان الگوهایی هستید که تیم‌های محصول هوش مصنوعی در شرکت‌های بزرگ فناوری به کار می‌برند.

**پرسش چالشی**: چطور می‌توانید برای انواع مختلف کاربران (مبتدی در برابر متخصص) شخصیت‌های متفاوتی برای هوش مصنوعی طراحی کنید؟ در نظر بگیرید که چگونه یک مدل هوش مصنوعی زیربنایی یکسان می‌تواند با مهندسی پیام به مخاطبان مختلف خدمت کند.

## ساخت API وب با FastAPI: مرکز ارتباطی پُرکارایی برای هوش مصنوعی

حالا بیایید بک‌اندی بسازیم که فرانت‌اند شما را به سرویس‌های هوش مصنوعی وصل می‌کند. از FastAPI استفاده می‌کنیم؛ چارچوب مدرن پایتون که در ساخت API برای برنامه‌های هوش مصنوعی بسیار توانمند است.

FastAPI برای این نوع پروژه چند مزیت دارد: پشتیبانی ناهمگام داخلی برای رسیدگی به درخواست‌های هم‌زمان، تولید خودکار مستندات API و عملکرد عالی. سرور FastAPI شما مانند واسطه‌ای عمل می‌کند که درخواست‌ها را از فرانت‌اند دریافت می‌کند، با سرویس‌های هوش مصنوعی ارتباط می‌گیرد و پاسخ‌های قالب‌بندی‌شده را برمی‌گرداند.

### چرا FastAPI برای برنامه‌های هوش مصنوعی؟

شاید از خودتان بپرسید: «نمی‌توانم مستقیماً از JavaScript فرانت‌اند با هوش مصنوعی ارتباط بگیرم؟» یا «چرا FastAPI به‌جای Flask یا Django؟» پرسش‌های خوبی هستند!

**دلایلی که FastAPI را برای کاری که می‌خواهیم انجام دهیم ایده‌آل می‌کنند:**
- **ناهمگام به‌صورت پیش‌فرض**: می‌تواند چندین درخواست هوش مصنوعی را هم‌زمان مدیریت کند، بدون اینکه گیر کند
- **مستندات خودکار**: به `/docs` بروید و یک صفحه مستندات API زیبا و تعاملی را رایگان دریافت کنید
- **اعتبارسنجی داخلی**: خطاها را پیش از ایجاد مشکل شناسایی می‌کند
- **فوق‌العاده سریع**: یکی از سریع‌ترین چارچوب‌های پایتون موجود
- **پایتون مدرن**: از جدیدترین و بهترین قابلیت‌های پایتون استفاده می‌کند

**و دلایلی که اصلاً به بک‌اند نیاز داریم:**

**امنیت**: کلید API هوش مصنوعی شما مانند گذرواژه است؛ اگر آن را در JavaScript فرانت‌اند قرار دهید، هرکسی که کد منبع وب‌سایتتان را ببیند می‌تواند آن را بدزدد و از اعتبار هوش مصنوعی شما استفاده کند. بک‌اند اطلاعات محرمانه را امن نگه می‌دارد.

**محدودسازی نرخ و کنترل**: بک‌اند به شما امکان می‌دهد دفعاتی را که کاربران می‌توانند درخواست بفرستند کنترل کنید، احراز هویت کاربر را پیاده‌سازی کنید و گزارش‌گیری برای ردیابی میزان استفاده بیفزایید.

**پردازش داده‌ها**: شاید بخواهید گفت‌وگوها را ذخیره کنید، محتوای نامناسب را فیلتر کنید یا چند سرویس هوش مصنوعی را با هم ترکیب کنید. این منطق در بک‌اند قرار می‌گیرد.

**معماری به مدل کلاینت-سرور شباهت دارد:**
- **فرانت‌اند**: لایه رابط کاربری برای تعامل
- **API بک‌اند**: لایه پردازش و مسیریابی درخواست‌ها
- **سرویس هوش مصنوعی**: محاسبات بیرونی و تولید پاسخ
- **متغیرهای محیطی**: پیکربندی امن و ذخیره‌سازی اطلاعات محرمانه

### درک جریان درخواست-پاسخ

بیایید روندی را که هنگام فرستادن پیام توسط کاربر رخ می‌دهد دنبال کنیم:

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Frontend as 🌐 Frontend
    participant API as 🔧 FastAPI Server
    participant AI as 🤖 AI Service
    
    User->>Frontend: Types "Hello AI!"
    Frontend->>API: POST /hello {"message": "Hello AI!"}
    Note over API: Validates request<br/>Adds system prompt
    API->>AI: Sends formatted request
    AI->>API: Returns AI response
    Note over API: Processes response<br/>Logs conversation
    API->>Frontend: {"response": "Hello! How can I help?"}
    Frontend->>User: Displays AI message
```

**درک هر مرحله:**
1. **تعامل کاربر**: فرد در رابط گفت‌وگو تایپ می‌کند
2. **پردازش فرانت‌اند**: JavaScript ورودی را دریافت می‌کند و آن را به شکل JSON قالب‌بندی می‌کند
3. **اعتبارسنجی API**: FastAPI درخواست را با استفاده از مدل‌های Pydantic به‌طور خودکار اعتبارسنجی می‌کند
4. **یکپارچه‌سازی هوش مصنوعی**: بک‌اند زمینه (پیام سیستمی) را اضافه می‌کند و سرویس هوش مصنوعی را فراخوانی می‌کند
5. **مدیریت پاسخ**: API پاسخ هوش مصنوعی را دریافت می‌کند و در صورت نیاز می‌تواند آن را تغییر دهد
6. **نمایش در فرانت‌اند**: JavaScript پاسخ را در رابط گفت‌وگو نمایش می‌دهد

### درک معماری API

```mermaid
sequenceDiagram
    participant Frontend
    participant FastAPI
    participant AI Function
    participant AI Provider
    
    Frontend->>FastAPI: POST /hello {"message": "Hello AI!"}
    FastAPI->>AI Function: call_llm(message, system_prompt)
    AI Function->>AI Provider: API request
    AI Provider->>AI Function: AI response
    AI Function->>FastAPI: response text
    FastAPI->>Frontend: {"response": "Hello! How can I help?"}
```

```mermaid
flowchart TD
    A[User Input] --> B[Frontend Validation]
    B --> C[HTTP POST Request]
    C --> D[FastAPI Router]
    D --> E[Pydantic Validation]
    E --> F[AI Function Call]
    F --> G[AI Provider API]
    G --> H[Response Processing]
    H --> I[JSON Response]
    I --> J[Frontend Update]
    
    subgraph "Security Layer"
        K[CORS Middleware]
        L[Environment Variables]
        M[Error Handling]
    end
    
    D --> K
    F --> L
    H --> M
```

### ساخت برنامه FastAPI

بیایید API خود را گام‌به‌گام بسازیم. فایلی با نام `api.py` ایجاد کنید و کد FastAPI زیر را در آن قرار دهید:

```python
# api.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import call_llm
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="AI Chat API",
    description="A high-performance API for AI-powered chat applications",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.get("/")
async def root():
    """Root endpoint providing API information."""
    return {
        "message": "Welcome to the AI Chat API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "ai-chat-api"}

@app.post("/hello", response_model=ChatResponse)
def chat_endpoint(chat_message: ChatMessage):
    """Main chat endpoint that processes messages and returns AI responses."""
    try:
        # Extract and validate message
        message = chat_message.message.strip()
        if not message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        logger.info("Processing chat message")
        ai_response = call_llm(message, "You are a helpful and friendly assistant.")
        
        logger.info("AI response generated successfully")
        return ChatResponse(response=ai_response)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing chat message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    # reload=True needs the app as an import string: "file_name:variable_name"
    uvicorn.run("api:app", host="0.0.0.0", port=5000, reload=True)
```

**درک پیاده‌سازی FastAPI:**
- **وارد می‌کند** FastAPI را برای قابلیت‌های چارچوب وب مدرن و Pydantic را برای اعتبارسنجی داده‌ها
- **ایجاد می‌کند** مستندات خودکار API را (هنگام اجرای سرور در `/docs` در دسترس است)
- **فعال می‌کند** میان‌افزار CORS را تا درخواست‌های فرانت‌اند از مبدأهای مختلف مجاز باشند
- **تعریف می‌کند** مدل‌های Pydantic را برای اعتبارسنجی و مستندسازی خودکار درخواست‌ها و پاسخ‌ها
- **استفاده می‌کند** از یک نقطه پایانی گفت‌وگوی معمولی `def` تا FastAPI تابع کمکی همگام `call_llm` را در یک رشته اجرایی کارگر اجرا کند
- **پیاده‌سازی می‌کند** کدهای وضعیت مناسب HTTP و مدیریت خطا با HTTPException را
- **شامل می‌شود** گزارش‌گیری ساختاریافته برای پایش و اشکال‌زدایی
- **ارائه می‌دهد** نقطه پایانی بررسی سلامت را برای پایش وضعیت سرویس

**مزیت‌های کلیدی FastAPI نسبت به چارچوب‌های سنتی:**
- **اعتبارسنجی خودکار**: مدل‌های Pydantic پیش از پردازش، یکپارچگی داده‌ها را تضمین می‌کنند
- **مستندات تعاملی**: برای مستندات API خودکار و آزمون‌پذیر به `/docs` بروید
- **ایمنی نوع**: راهنماهای نوع پایتون از خطاهای زمان اجرا جلوگیری می‌کنند و کیفیت کد را بهبود می‌بخشند
- **پشتیبانی ناهمگام**: چندین درخواست هوش مصنوعی را هم‌زمان و بدون مسدودشدن مدیریت کنید
- **عملکرد**: پردازش درخواست‌ها برای برنامه‌های بلادرنگ به‌مراتب سریع‌تر است

### درک CORS: نگهبان امنیتی وب

CORS (اشتراک‌گذاری منابع بین‌مبدأیی) مانند نگهبان امنیتی یک ساختمان است که بررسی می‌کند آیا بازدیدکنندگان اجازه ورود دارند یا نه. بیایید ببینیم چرا این موضوع اهمیت دارد و چه تأثیری بر برنامه شما می‌گذارد.

#### CORS چیست و چرا وجود دارد؟

**مشکل**: تصور کنید هر وب‌سایتی می‌توانست بدون اجازه شما از طرف شما به وب‌سایت بانکتان درخواست بفرستد. این یک کابوس امنیتی می‌شد! مرورگرها به‌طور پیش‌فرض با استفاده از «سیاست مبدأ یکسان» جلوی این کار را می‌گیرند.

**سیاست مبدأ یکسان**: مرورگر معمولاً مانع می‌شود که JavaScript در یک مبدأ، پاسخ مبدأ دیگری را بخواند. مبدأ ترکیبی از پروتکل، نام میزبان و درگاه است. CORS به سرور امکان می‌دهد به مرورگر بگوید کدام مبدأهای دیگر اجازه دارند پاسخ‌هایش را بخوانند.

**نمونه‌ای از دنیای واقعی**: این وضعیت مثل امنیت یک مجتمع آپارتمانی است؛ به‌طور پیش‌فرض فقط ساکنان (مبدأ یکسان) می‌توانند وارد ساختمان شوند. اگر بخواهید دوستی (مبدأیی دیگر) را راه بدهید، باید صریحاً به نگهبانی بگویید که اشکالی ندارد.

#### CORS در محیط توسعه شما

در زمان توسعه، فرانت‌اند و بک‌اند شما روی درگاه‌های متفاوتی اجرا می‌شوند:
- فرانت‌اند: `http://localhost:3000` (یا file:// اگر HTML را مستقیماً باز کنید)
- بک‌اند: `http://localhost:5000`

با اینکه این دو روی یک رایانه هستند، «مبدأهای متفاوت» محسوب می‌شوند!

```python
from fastapi.middleware.cors import CORSMiddleware

# Replace the middleware block in api.py; do not create a second app.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)
```

**پیکربندی CORS در عمل چه می‌کند:**
- **اضافه می‌کند** سرآیندهای ویژه HTTP به پاسخ‌های API که به مرورگرها می‌گویند «این درخواست بین‌مبدأیی مجاز است»
- **مدیریت می‌کند** درخواست‌های «پیش‌پرواز» را (مرورگرها گاهی پیش از فرستادن درخواست اصلی، مجوزها را بررسی می‌کنند)
- **جلوگیری می‌کند** از خطای ترسناک «مسدودشده توسط سیاست CORS» در کنسول مرورگرتان

#### امنیت CORS: توسعه در برابر محیط عملیاتی

در `allow_origins` از نشانی‌ای استفاده کنید که واقعاً فرانت‌اند را از آن ارائه می‌کنید. برای فرانت‌اندی که مستقر شده است، منظور مبدأ HTTPS آن است، نه `localhost`. CORS جایگزین احراز هویت نیست: جلوی تماس یک کلاینت غیربرگشتی با API شما را نمی‌گیرد. این پروژه آموزشی را خصوصی نگه دارید.

#### سناریوهای رایج CORS و راه‌حل‌ها

| سناریو | مشکل | راه‌حل |
|----------|---------|----------|
| **توسعه محلی** | فرانت‌اند نمی‌تواند به بک‌اند دسترسی پیدا کند | CORSMiddleware را به FastAPI اضافه کنید |
| **GitHub Pages + Heroku** | فرانت‌اند مستقرشده نمی‌تواند به API دسترسی پیدا کند | نشانی GitHub Pages خود را به مبدأهای CORS اضافه کنید |
| **دامنه سفارشی** | خطاهای CORS در محیط عملیاتی | مبدأهای CORS را مطابق دامنه خود به‌روزرسانی کنید |
| **برنامه موبایل** | برنامه نمی‌تواند به API وب دسترسی پیدا کند | دامنه برنامه‌تان را اضافه کنید یا با احتیاط از `*` استفاده کنید |

**نکته حرفه‌ای**: می‌توانید سرآیندهای CORS را در ابزارهای توسعه مرورگرتان و در زبانه Network بررسی کنید. در پاسخ، به‌دنبال سرآیندهایی مانند `Access-Control-Allow-Origin` بگردید.

### مدیریت خطا و اعتبارسنجی

توجه کنید که API ما چگونه مدیریت خطای مناسبی دارد:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**اصول کلیدی اعتبارسنجی:**
- **بررسی می‌کند** که فیلدهای الزامی پیش از پردازش درخواست‌ها وجود داشته باشند
- **برمی‌گرداند** پیام‌های خطای معنادار در قالب JSON
- **استفاده می‌کند** از کدهای وضعیت مناسب HTTP (۴۰۰ برای درخواست‌های نامعتبر)
- **ارائه می‌دهد** بازخوردی روشن تا به توسعه‌دهندگان فرانت‌اند در اشکال‌زدایی مشکلات کمک کند

## راه‌اندازی و اجرای بک‌اند

حالا که یکپارچه‌سازی هوش مصنوعی و سرور FastAPI ما آماده‌اند، بیایید همه‌چیز را اجرا کنیم. فرایند راه‌اندازی شامل نصب وابستگی‌های پایتون، پیکربندی متغیرهای محیطی و راه‌اندازی سرور توسعه است.

### راه‌اندازی محیط پایتون

از Python 3.12 یا جدیدتر استفاده کنید. محیط مجازی بسته‌های این پروژه را از سایر پروژه‌های پایتون شما جدا نگه می‌دارد. در macOS یا Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

در Windows، PowerShell را باز کنید و از این دستورها استفاده کنید:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

در Command Prompt، به‌جای آن با `venv\Scripts\activate.bat` فعال‌سازی کنید.

**کارهایی که همین حالا انجام دادیم:**
- **ایجاد کردیم** یک فضای کوچک پایتونی مخصوص خودمان که می‌توانیم بدون تأثیر گذاشتن بر چیزهای دیگر، بسته‌ها را در آن نصب کنیم
- **فعال کردیم** آن را تا ترمینال ما بداند از همین محیط مشخص استفاده کند
- **نصب کردیم** ابزارهای ضروری را: OpenAI برای جادوی هوش مصنوعی، FastAPI برای API وبمان، Uvicorn برای اجرای واقعی آن و python-dotenv برای مدیریت امن اطلاعات محرمانه

**توضیح وابستگی‌های کلیدی:**
- **FastAPI**: چارچوب وب مدرن و سریع با مستندات خودکار API
- **Uvicorn**: سرور ASGI فوق‌سریع که برنامه‌های FastAPI را اجرا می‌کند
- **OpenAI**: کتابخانه رسمی OpenAI که با ارائه‌دهندگان سازگار با OpenAI مانند Microsoft Foundry و Ollama نیز کار می‌کند
- **python-dotenv**: بارگذاری امن متغیرهای محیطی از فایل‌های .env

### پیکربندی محیط: امن نگه‌داشتن اطلاعات محرمانه

پیش از راه‌اندازی API، باید درباره یکی از مهم‌ترین درس‌های توسعه وب صحبت کنیم: چطور اطلاعات محرمانه‌تان را واقعاً محرمانه نگه دارید. متغیرهای محیطی مانند خزانه‌ای امن هستند که فقط برنامه شما به آن دسترسی دارد.

#### متغیرهای محیطی چیستند؟

**متغیرهای محیطی را مثل یک صندوق امانات در نظر بگیرید** – وسایل ارزشمندتان را در آن می‌گذارید و فقط خودتان (و برنامه‌تان) کلید بیرون آوردنشان را دارید. به‌جای نوشتن مستقیم اطلاعات حساس در کدتان (جایی که واقعاً هرکسی می‌تواند آن‌ها را ببیند)، آن‌ها را به‌صورت امن در محیط ذخیره می‌کنید.

**تفاوت این دو روش:**
- **روش نادرست**: نوشتن گذرواژه روی برگه یادداشت و چسباندن آن به نمایشگرتان
- **روش درست**: نگه‌داشتن گذرواژه در یک مدیر گذرواژه امن که فقط خودتان به آن دسترسی دارید

#### چرا متغیرهای محیطی اهمیت دارند

```python
# 🚨 NEVER DO THIS - API key visible to everyone
client = OpenAI(
    api_key="my-secret-key-1234567890",  # Anyone can steal this!
    base_url="https://my-resource.services.ai.azure.com/openai/v1/"
)

# ✅ DO THIS - API key stored securely
client = OpenAI(
    api_key=os.environ["LLM_API_KEY"],  # Only your app can access this
    base_url=os.environ["LLM_BASE_URL"]
)
```

**وقتی اسرار را مستقیماً در کد می‌نویسید چه اتفاقی می‌افتد:**
1. **افشای اطلاعات در کنترل نسخه**: هرکسی که به مخزن Git شما دسترسی داشته باشد، کلید API شما را می‌بیند
2. **مخزن‌های عمومی**: اگر کد را در GitHub بارگذاری کنید، کلیدتان برای تمام اینترنت قابل‌مشاهده است
3. **اشتراک‌گذاری با اعضای تیم**: توسعه‌دهندگان دیگرِ پروژه‌تان به کلید API شخصی شما دسترسی پیدا می‌کنند
4. **رخنه‌های امنیتی**: اگر کسی کلید API شما را بدزدد، می‌تواند از اعتبار AI شما استفاده کند

#### راه‌اندازی فایل محیط

یک فایل `.env` در پوشه backend خود بسازید. این فایل اسرارتان را به‌صورت محلی ذخیره می‌کند:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

از Ollama استفاده می‌کنید؟ به‌جای این مقادیر، از مقادیر Ollama در [انتخاب یک ارائه‌دهنده مدل AI](#choosing-an-ai-model-provider) برای آن سه `LLM_` خط استفاده کنید.

**آشنایی با فایل .env:**
- **برای هر خط یک راز** در قالب `KEY=value` قرار دهید
- **بدون فاصله** در اطراف علامت مساوی
- **بدون نقل‌قول** در اطراف مقادیر لازم است (معمولاً)
- **نظرها** با این شروع می‌شوند `#`

#### پیدا کردن کلید API

کلید API شما مثل یک گذرواژه ویژه است که به برنامه‌تان اجازه می‌دهد از مدل‌های AI ارائه‌دهنده‌تان استفاده کند:

- **Microsoft Foundry**: کلید را از بخش **نمای کلی** پروژه‌تان کپی کنید (به [گزینه ۱: Microsoft Foundry](#option-1-microsoft-foundry)) مراجعه کنید و آن را در فایل `.env` بچسبانید. با آن مثل یک گذرواژه رفتار کنید و هرگز آن را با کسی به اشتراک نگذارید.
- **Ollama**: روی رایانه خودتان اجرا می‌شود و کلیدها را بررسی نمی‌کند؛ بنابراین هر مقداری، مانند `ollama` ، کار می‌کند.

#### بارگذاری متغیرهای محیطی در Python

```python
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env file
load_dotenv()

# Now you can access them securely
api_key = os.environ.get("LLM_API_KEY")
if not api_key:
    raise ValueError("LLM_API_KEY not found in environment variables!")

client = OpenAI(
    api_key=api_key,
    base_url=os.environ["LLM_BASE_URL"]
)
```

**این کد چه کاری انجام می‌دهد:**
- **بارگذاری می‌کند** فایل .env شما را و متغیرها را در دسترس Python قرار می‌دهد
- **بررسی می‌کند** که کلید موردنیاز وجود داشته باشد (مدیریت خطای مناسب!)
- **ایجاد می‌کند** اگر کلید وجود نداشته باشد، خطایی روشن
- **استفاده می‌کند از** کلید به‌صورت امن، بدون آشکارکردن آن در کد

#### امنیت Git: فایل .gitignore

فایل `.gitignore` به Git می‌گوید کدام فایل‌ها را هرگز ردیابی یا بارگذاری نکند:

```bash
# .gitignore - Add these lines
.env
*.env
.env.local
.env.production
__pycache__/
venv/
.vscode/
```

**چرا این موضوع حیاتی است**: وقتی `.env` را به `.gitignore`اضافه کنید، Git فایل محیط شما را نادیده می‌گیرد و جلوی بارگذاری تصادفی اسرارتان در GitHub را می‌گیرد.

#### محیط‌های متفاوت، اسرار متفاوت

برنامه‌های حرفه‌ای برای محیط‌های مختلف از کلیدهای API متفاوت استفاده می‌کنند:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**چرا این موضوع اهمیت دارد**: نمی‌خواهید آزمایش‌های توسعه‌تان بر سهمیه استفاده از AI در محیط عملیاتی اثر بگذارد؛ همچنین برای محیط‌های مختلف به سطوح امنیتی متفاوت نیاز دارید.

### راه‌اندازی سرور توسعه: به‌کار انداختن FastAPI

حالا لحظه هیجان‌انگیز فرا رسیده است – سرور توسعه FastAPI را راه‌اندازی می‌کنیم و زنده‌شدن یکپارچه‌سازی AI را می‌بینیم! FastAPI از Uvicorn استفاده می‌کند؛ یک سرور ASGI بسیار سریع که به‌طور ویژه برای برنامه‌های Python ناهمگام طراحی شده است.

#### آشنایی با فرایند راه‌اندازی سرور FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

وقتی این فرمان را اجرا می‌کنید، در پشت صحنه این اتفاق‌ها می‌افتد:

**۱. Python برنامه FastAPI شما را بارگذاری می‌کند**:
- همه کتابخانه‌های موردنیاز را وارد می‌کند (مانند FastAPI، Pydantic، OpenAI و غیره)
- متغیرهای محیطی را از فایل `.env` بارگذاری می‌کند
- نمونه برنامه FastAPI را با مستندات خودکار ایجاد می‌کند

**۲. Uvicorn سرور ASGI را پیکربندی می‌کند**:
- به درگاه 5000 متصل می‌شود و قابلیت پردازش ناهمگام درخواست‌ها را فعال می‌کند
- مسیریابی درخواست‌ها را همراه با اعتبارسنجی خودکار تنظیم می‌کند
- بارگذاری مجدد خودکار را برای توسعه فعال می‌کند (با تغییر فایل‌ها دوباره راه‌اندازی می‌شود)
- مستندات تعاملی API را تولید می‌کند

**۳. سرور شروع به گوش‌دادن می‌کند**:
- ترمینال شما این را نشان می‌دهد: `INFO: Uvicorn running on http://0.0.0.0:5000`
- سرور می‌تواند هم‌زمان چندین درخواست AI را پردازش کند
- API شما آماده است و مستندات خودکار آن در این نشانی قرار دارد `http://localhost:5000/docs`

#### وقتی همه‌چیز درست کار می‌کند، باید چه چیزی ببینید

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**آشنایی با خروجی FastAPI:**
- **تغییرات را زیر نظر خواهد گرفت**: بارگذاری مجدد خودکار برای توسعه فعال است
- **Uvicorn در حال اجراست**: سرور ASGI با کارایی بالا فعال است
- **فرایند بارگذار مجدد آغاز شد**: ناظر فایل برای راه‌اندازی مجدد خودکار
- **راه‌اندازی برنامه کامل شد**: برنامه FastAPI با موفقیت راه‌اندازی شد
- **مستندات تعاملی در دسترس است**: برای مشاهده `/docs` مستندات خودکار API مراجعه کنید

#### آزمایش FastAPI: چند روش قدرتمند

FastAPI روش‌های ساده‌ای برای آزمایش API در اختیارتان می‌گذارد؛ ازجمله مستندات تعاملی خودکار:

**روش ۱: مستندات تعاملی API (پیشنهادی)**
1. مرورگرتان را باز کنید و به این نشانی بروید `http://localhost:5000/docs`
2. Swagger UI را می‌بینید که همه نقاط پایانی شما در آن مستند شده‌اند
3. روی `/hello` کلیک کنید → «امتحان کنید» → یک پیام آزمایشی وارد کنید → «اجرا»
4. پاسخ را با قالب‌بندی مناسب مستقیماً در مرورگر ببینید

**روش ۲: آزمایش ساده در مرورگر**
1. به این نشانی بروید `http://localhost:5000` برای نقطه پایانی ریشه
2. به این نشانی بروید `http://localhost:5000/health` تا سلامت سرور را بررسی کنید
3. این کار تأیید می‌کند که سرور FastAPI شما درست اجرا می‌شود

**روش ۳: آزمایش از خط فرمان (پیشرفته)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**روش ۴: اسکریپت آزمایشی Python** (نصب کنید `requests` ابتدا در محیط مجازی خود)
```python
# test_api.py - Create this file to test your API
import requests

# Test the API endpoint
url = "http://localhost:5000/hello"
data = {"message": "Tell me a joke about programming"}

response = requests.post(url, json=data)
if response.status_code == 200:
    result = response.json()
    print("AI Response:", result['response'])
else:
    print("Error:", response.status_code, response.text)
```

#### عیب‌یابی مشکلات رایج هنگام راه‌اندازی

| پیام خطا | معنی آن | روش رفع |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | FastAPI نصب نشده است | اجرا کنید `pip install fastapi uvicorn` در محیط مجازی خود |
| `ModuleNotFoundError: No module named 'uvicorn'` | سرور ASGI نصب نشده است | اجرا کنید `pip install uvicorn` در محیط مجازی خود |
| `OSError: Missing environment variable(s): LLM_API_KEY` | متغیر محیطی پیدا نشد | بررسی کنید که فایل `.env` شامل `LLM_BASE_URL`, `LLM_API_KEY` و `LLM_MODEL`باشد و در همان پوشه `api.py` |
| `Address already in use` | درگاه 5000 مشغول است | فرایندهای دیگری را که از درگاه 5000 استفاده می‌کنند متوقف کنید یا درگاه را تغییر دهید |
| `ValidationError` | داده‌های درخواست با مدل Pydantic مطابقت ندارند | بررسی کنید قالب درخواست با طرح‌واره موردانتظار مطابقت داشته باشد |
| `HTTPException 422` | موجودیت قابل‌پردازش نیست | اعتبارسنجی درخواست ناموفق بود؛ بررسی کنید `/docs` قالب درست را داشته باشد |
| `OpenAI API error` | احراز هویت سرویس AI ناموفق بود | بررسی کنید `LLM_BASE_URL`, `LLM_API_KEY` و `LLM_MODEL` با ارائه‌دهنده‌تان مطابقت داشته باشند (برای Microsoft Foundry، `LLM_MODEL` نام استقرار شماست) |

#### بهترین روش‌های توسعه

**بارگذاری مجدد خودکار**: FastAPI همراه با Uvicorn، هنگام ذخیره تغییرات در فایل‌های Python به‌طور خودکار دوباره بارگذاری می‌شود. بنابراین می‌توانید کدتان را تغییر دهید و بی‌درنگ آزمایش کنید، بدون آنکه لازم باشد سرور را دستی راه‌اندازی مجدد کنید.

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**ثبت گزارش برای توسعه**: برای بررسی اینکه به کدام مرحله می‌رسید، یک ورودی گزارش درون `/hello` روال‌گردان موجود اضافه کنید. رویداد را ثبت کنید، نه پیام افراد، پاسخ مدل یا کلید API را.

```python
logger.info("Chat request validated")
```

### پیکربندی GitHub Codespaces: توسعه آسان در فضای ابری

GitHub Codespaces مثل داشتن یک رایانه قدرتمند توسعه در فضای ابری است که از هر مرورگری می‌توانید به آن دسترسی داشته باشید. اگر در Codespaces کار می‌کنید، برای دسترسی‌پذیرکردن backend از frontend چند مرحله اضافی لازم است.

#### آشنایی با شبکه Codespaces

در محیط توسعه محلی، همه‌چیز روی یک رایانه اجرا می‌شود:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (یا فایل://)

در Codespaces، سرورها روی یک دستگاه راه‌دور اجرا می‌شوند و مرورگر روی رایانه شماست. یک انتقال خصوصی درگاه این دو را به هم وصل می‌کند. نمایانی درگاه را روی **خصوصی**: بگذارید؛ در این نمونه، backend نه ورود به سیستم دارد و نه محدودیت هزینه.

#### پیکربندی Codespaces، گام‌به‌گام

**۱. هر دو سرور را داخل codespace راه‌اندازی کنید.** ابتدا دستورالعمل [راه‌اندازی backend](./solution/backend/python/README.md) را دنبال کنید. در پوشه آن و با محیط مجازی فعال:
```bash
python api.py
```

در ترمینال دوم codespace، [frontend](./solution/frontend/README.md) را روی درگاه 3000 اجرا کنید.

**۲. از رایانه‌تان متصل شوید.** در یک ترمینال **روی رایانه خودتان**, وارد GitHub CLI شوید (`gh auth login`)، سپس فرمان زیر را اجرا کنید. اگر از شما خواسته شد، همان codespace را انتخاب کنید و بگذارید فرمان در حال اجرا بماند:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

فرمان [forward](https://cli.github.com/manual/gh_codespace_ports_forward) به‌طور پیش‌فرض به loopback متصل می‌شود. روی رایانه خودتان، `http://localhost:3000` را باز کنید. frontend می‌تواند از نشانی backend موجود خود `http://localhost:5000` استفاده کند، بی‌آنکه هیچ‌یک از درگاه‌ها به‌صورت عمومی منتشر شوند.

#### آزمایش راه‌اندازی Codespace

**۱. backend را مستقیماً آزمایش کنید**:
را `http://localhost:5000/health` در زبانه جدید مرورگر باز کنید. باید این را ببینید:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**۲. با ابزارهای توسعه‌دهنده مرورگر آزمایش کنید**:
```javascript
// Open browser console and test your API
fetch('http://localhost:5000/hello', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message: 'Hello from Codespaces!'})
})
.then(response => response.json())
.then(data => console.log(data));
```

#### مقایسه Codespaces با توسعه محلی

| جنبه | توسعه محلی | GitHub Codespaces |
|--------|-------------------|-------------------|
| **وابستگی‌ها** | در محیط مجازی نصب می‌شوند | در محیط مجازی داخل codespace نصب می‌شوند |
| **نشانی backend در مرورگر شما** | `http://localhost:5000` | `http://localhost:5000` درحالی‌که انتقال خصوصی فعال است |
| **محل ذخیره ویرایش‌ها** | پوشه کاری محلی شما | تا وقتی تغییرات را commit و push کنید، در codespace |
| **وابستگی به اینترنت** | فقط برای فراخوانی‌های API مربوط به AI | برای همه‌چیز لازم است |

#### نکته‌های توسعه در Codespace

**متغیرهای محیطی در Codespaces**:
فایل `.env` شما در Codespaces هم به همان شکل کار می‌کند؛ اما می‌توانید متغیرهای محیطی را مستقیماً در Codespace نیز تنظیم کنید:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**مدیریت درگاه‌ها**:
- Codespaces به‌طور خودکار تشخیص می‌دهد که برنامه‌تان چه زمانی گوش‌دادن روی درگاه را آغاز می‌کند
- می‌توانید چندین درگاه را هم‌زمان منتقل کنید (اگر بعداً پایگاه داده‌ای اضافه کنید، این کار مفید است)
- تا وقتی Codespace شما در حال اجراست، درگاه‌ها در دسترس می‌مانند

**گردش کار توسعه**:
1. تغییرات کد را در VS Code انجام دهید
2. FastAPI به‌طور خودکار دوباره بارگذاری می‌شود (به لطف حالت بارگذاری مجدد Uvicorn)
3. تغییرات را از طریق درگاه محلی خصوصی آزمایش کنید
4. وقتی آماده بودید، commit و push کنید

پس از پایان کار، با Ctrl+C در ترمینال محلی انتقال را متوقف کنید.

## ساخت رابط گفت‌وگوی Frontend: جایی برای دیدار انسان و AI

حالا رابط کاربری را می‌سازیم؛ بخشی که تعیین می‌کند افراد چطور با دستیار AI شما تعامل کنند. درست مثل طراحی رابط اصلی iPhone، تمرکزمان بر این است که استفاده از فناوری پیچیده را شهودی و طبیعی کنیم.

### آشنایی با معماری مدرن Frontend

رابط گفت‌وگوی ما چیزی است که به آن «برنامه تک‌صفحه‌ای» یا SPA می‌گوییم. به‌جای روش قدیمی که با هر کلیک صفحه‌ای تازه بارگذاری می‌شود، برنامه ما روان و بی‌درنگ به‌روزرسانی می‌شود:

**وب‌سایت‌های قدیمی**: مثل خواندن کتاب کاغذی؛ هر بار صفحه‌ای کاملاً تازه را ورق می‌زنید
**برنامه گفت‌وگوی ما**: مثل استفاده از تلفن همراهتان؛ همه‌چیز روان پیش می‌رود و بی‌وقفه به‌روزرسانی می‌شود

```mermaid
graph TD
    A[User Types Message] --> B[JavaScript Captures Input]
    B --> C[Validate & Format Data]
    C --> D[Send to Backend API]
    D --> E[Display Loading State]
    E --> F[Receive AI Response]
    F --> G[Update Chat Interface]
    G --> H[Ready for Next Message]
```

```mermaid
classDiagram
    class ChatApp {
        +messages: HTMLElement
        +form: HTMLElement
        +input: HTMLElement
        +sendButton: HTMLElement
        +BASE_URL: string
        +API_ENDPOINT: string
        
        +constructor()
        +initializeEventListeners()
        +handleSubmit(event)
        +callAPI(message)
        +appendMessage(text, role)
        +escapeHtml(text)
        +scrollToBottom()
        +setLoading(isLoading)
    }
    
    ChatApp --> DOM : manipulates
    ChatApp --> FastAPI : sends requests
```

### سه رکن اصلی توسعه Frontend

هر برنامه Frontend، از وب‌سایت‌های ساده گرفته تا برنامه‌های پیچیده‌ای مثل Discord یا Slack، بر سه فناوری اصلی بنا شده است. آن‌ها را پایه و اساس هر چیزی در نظر بگیرید که در وب می‌بینید و با آن تعامل می‌کنید:

**HTML (ساختار)**: این پایه و اساس شماست
- تعیین می‌کند چه عناصری وجود داشته باشند (دکمه‌ها، ناحیه‌های متنی، ظرف‌ها)
- به محتوا معنا می‌دهد (مثلاً این یک سربرگ است، این یک فرم است و غیره)
- ساختار پایه‌ای را ایجاد می‌کند که همه‌چیز دیگر بر آن بنا می‌شود

**CSS (ظاهر)**: این طراح داخلی شماست
- همه‌چیز را زیبا می‌کند (رنگ‌ها، قلم‌ها، چیدمان‌ها)
- اندازه‌های مختلف صفحه‌نمایش را مدیریت می‌کند (تلفن در برابر لپ‌تاپ در برابر تبلت)
- پویانمایی‌های روان و بازخورد بصری ایجاد می‌کند

**JavaScript (رفتار)**: این مغز شماست
- به کارهای کاربران واکنش نشان می‌دهد (کلیک‌کردن، تایپ‌کردن، پیمایش)
- با backend شما ارتباط برقرار می‌کند و صفحه را به‌روزرسانی می‌کند
- همه‌چیز را تعاملی و پویا می‌کند

**آن را مانند طراحی معماری در نظر بگیرید:**
- **HTML**: نقشه ساختاری (برای تعریف فضاها و ارتباط میان آن‌ها)
- **CSS**: طراحی زیبایی‌شناختی و محیطی (سبک بصری و تجربه کاربری)
- **JavaScript**: سامانه‌های مکانیکی (کارکرد و تعامل‌پذیری)

### چرا معماری مدرن JavaScript اهمیت دارد

برنامه گفت‌وگوی ما از الگوهای مدرن JavaScript استفاده می‌کند که در برنامه‌های حرفه‌ای می‌بینید. آشنایی با این مفاهیم به پیشرفت شما در برنامه‌نویسی کمک می‌کند:

**معماری مبتنی بر کلاس**: کدمان را در قالب کلاس‌ها سازمان‌دهی می‌کنیم؛ درست مثل ساختن نقشه‌ای برای اشیا
**ناهمگام/انتظار**: روشی مدرن برای مدیریت کارهایی که زمان می‌برند (مثل فراخوانی‌های API)
**برنامه‌نویسی رویدادمحور**: برنامه ما به کنش‌های کاربر واکنش نشان می‌دهد (کلیک‌ها، فشردن کلیدها) به‌جای اینکه در یک حلقه اجرا شود
**دست‌کاری DOM**: به‌روزرسانی پویای محتوای صفحه وب بر اساس تعامل‌های کاربر و پاسخ‌های API

### راه‌اندازی ساختار پروژه

یک پوشه frontend با این ساختار منظم بسازید:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**درک معماری:**
- **تفکیک می‌کند** مسئولیت‌ها را میان ساختار (HTML)، رفتار (JavaScript)و نمایش (CSS)
- **حفظ می‌کند** ساختار فایلی ساده‌ای را که پیمایش و ویرایش آن آسان است
- **از** بهترین شیوه‌های توسعهٔ وب برای سازمان‌دهی و نگهداشت‌پذیری پیروی می‌کند

### ساخت زیربنای HTML: ساختار معنایی برای دسترس‌پذیری

بیایید با ساختار HTML شروع کنیم. توسعهٔ وب مدرن بر «HTML معنایی» تأکید دارد؛ یعنی استفاده از عناصر HTML که هدفشان را به‌روشنی توصیف می‌کنند، نه فقط ظاهرشان. این کار برنامهٔ شما را برای صفحه‌خوان‌ها، موتورهای جست‌وجو و ابزارهای دیگر دسترس‌پذیر می‌کند.

**چرا HTML معنایی اهمیت دارد**: تصور کنید بخواهید برنامهٔ گفت‌وگویتان را تلفنی برای کسی توضیح دهید. می‌گویید «یک سربرگ با عنوان دارد، یک بخش اصلی که گفت‌وگوها در آن نمایش داده می‌شوند، و یک فرم در پایین برای نوشتن پیام‌ها.» HTML معنایی از عناصری استفاده می‌کند که با این توصیف طبیعی مطابقت دارند.

ایجاد کنید `index.html` با این نشانه‌گذاریِ ساختارمند و سنجیده:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Chat Assistant</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="chat-container">
        <header class="chat-header">
            <h1>AI Chat Assistant</h1>
            <p>Ask me anything!</p>
        </header>
        
        <main class="chat-messages" id="messages" role="log" aria-live="polite">
            <!-- Messages will be dynamically added here -->
        </main>
        
        <form class="chat-form" id="chatForm">
            <div class="input-group">
                <input 
                    type="text" 
                    id="messageInput" 
                    placeholder="Type your message here..." 
                    required
                    aria-label="Chat message input"
                >
                <button type="submit" id="sendBtn" aria-label="Send message">
                    Send
                </button>
            </div>
        </form>
    </div>
    <script src="app.js"></script>
</body>
</html>
```

**درک هر عنصر HTML و کاربرد آن:**

#### ساختار سند
- **`<!DOCTYPE html>`**: به مرورگر می‌گوید این HTML5 مدرن است
- **`<html lang="en">`**: زبان صفحه را برای صفحه‌خوان‌ها و ابزارهای ترجمه مشخص می‌کند
- **`<meta charset="UTF-8">`**: رمزگذاری درست نویسه‌ها را برای متن‌های بین‌المللی تضمین می‌کند
- **`<meta name="viewport"...>`**: با کنترل بزرگ‌نمایی و مقیاس، صفحه را برای موبایل واکنش‌گرا می‌کند

#### عناصر معنایی
- **`<header>`**: بخش بالایی صفحه را با عنوان و توضیحات مشخص می‌کند
- **`<main>`**: ناحیهٔ محتوای اصلی را تعیین می‌کند (جایی که گفت‌وگوها انجام می‌شوند)
- **`<form>`**: از نظر معنایی برای ورودی کاربر درست است و پیمایش مناسب با صفحه‌کلید را امکان‌پذیر می‌کند

#### ویژگی‌های دسترس‌پذیری
- **`role="log"`**: به صفحه‌خوان‌ها می‌گوید این ناحیه شامل گزارش زمانیِ پیام‌هاست
- **`aria-live="polite"`**: پیام‌های جدید را بدون وقفه‌انداختن برای صفحه‌خوان‌ها اعلام می‌کند
- **`aria-label`**: برای کنترل‌های فرم برچسب‌های توصیفی فراهم می‌کند
- **`required`**: مرورگر بررسی می‌کند که کاربر پیش از ارسال، پیامی وارد کرده باشد

#### یکپارچه‌سازی CSS و JavaScript
- **`class` ویژگی‌ها**: نقاط اتصال برای استایل‌دهی با CSS فراهم می‌کنند (برای مثال، `chat-container`, `input-group`)
- **`id` ویژگی‌ها**: به JavaScript امکان می‌دهند عناصر مشخص را پیدا و دست‌کاری کند
- **محل قرارگیری اسکریپت**: فایل JavaScript در انتها بارگذاری می‌شود تا HTML ابتدا بارگذاری شود

**چرا این ساختار کارآمد است:**
- **جریان منطقی**: سربرگ ← محتوای اصلی ← فرم ورودی، با ترتیب طبیعی خواندن مطابقت دارد
- **قابل استفاده با صفحه‌کلید**: کاربران می‌توانند با کلید Tab میان همهٔ عناصر تعاملی حرکت کنند
- **مناسب برای صفحه‌خوان**: نقاط راهنما و توضیحات روشن برای کاربران کم‌بینا
- **واکنش‌گرا در موبایل**: برچسب متای viewport طراحی واکنش‌گرا را امکان‌پذیر می‌کند
- **بهبود تدریجی**: حتی اگر CSS یا JavaScript بارگذاری نشود، کار می‌کند

### افزودن JavaScript تعاملی: منطق برنامهٔ وب مدرن

حالا بیایید JavaScriptای بسازیم که رابط گفت‌وگوی ما را زنده می‌کند. از الگوهای مدرن JavaScript استفاده می‌کنیم که در توسعهٔ حرفه‌ای وب با آن‌ها روبه‌رو می‌شوید؛ از جمله کلاس‌های ES6، async/و await و برنامه‌نویسی رویدادمحور.

#### درک معماری مدرن JavaScript

به‌جای نوشتن کد دستوری (مجموعه‌ای از توابع که به‌ترتیب اجرا می‌شوند)، یک **معماری مبتنی بر کلاس**. ایجاد می‌کنیم. کلاس را مانند نقشه‌ای برای ساخت اشیا در نظر بگیرید؛ همان‌طور که می‌توان با نقشهٔ معمار چندین خانه ساخت.

**چرا برای برنامه‌های وب از کلاس‌ها استفاده کنیم?**
- **سازمان‌دهی**: همهٔ قابلیت‌های مرتبط در یک‌جا گروه‌بندی می‌شوند
- **استفادهٔ مجدد**: می‌توانید چند نمونهٔ گفت‌وگو در یک صفحه ایجاد کنید
- **نگهداشت‌پذیری**: اشکال‌زدایی و ویرایش قابلیت‌های مشخص آسان‌تر است
- **استاندارد حرفه‌ای**: این الگو در چارچوب‌هایی مانند React، Vue و Angular استفاده می‌شود

ایجاد کنید `app.js` با این JavaScript مدرن و خوش‌ساخت:

```javascript
// app.js - Modern chat application logic

class ChatApp {
    constructor() {
        // Get references to DOM elements we'll need to manipulate
        this.messages = document.getElementById("messages");
        this.form = document.getElementById("chatForm");
        this.input = document.getElementById("messageInput");
        this.sendButton = document.getElementById("sendBtn");
        
        // Configure your backend URL here
        this.BASE_URL = "http://localhost:5000"; // Update this for your environment
        this.API_ENDPOINT = `${this.BASE_URL}/hello`;
        
        // Set up event listeners when the chat app is created
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Listen for form submission (when user clicks Send or presses Enter)
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        
        // Also listen for Enter key in the input field (better UX)
        this.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                this.handleSubmit(e);
            }
        });
    }
    
    async handleSubmit(event) {
        event.preventDefault(); // Prevent form from refreshing the page
        
        const messageText = this.input.value.trim();
        if (!messageText) return; // Don't send empty messages
        
        // Provide user feedback that something is happening
        this.setLoading(true);
        
        // Add user message to chat immediately (optimistic UI)
        this.appendMessage(messageText, "user");
        
        // Clear input field so user can type next message
        this.input.value = '';
        
        try {
            // Call the AI API and wait for response
            const reply = await this.callAPI(messageText);
            
            // Add AI response to chat
            this.appendMessage(reply, "assistant");
        } catch (error) {
            console.error('API Error:', error);
            this.appendMessage("Sorry, I'm having trouble connecting right now. Please try again.", "error");
        } finally {
            // Re-enable the interface regardless of success or failure
            this.setLoading(false);
        }
    }
    
    async callAPI(message) {
        const response = await fetch(this.API_ENDPOINT, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data.response;
    }
    
    appendMessage(text, role) {
        const messageElement = document.createElement("div");
        messageElement.className = `message ${role}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <span class="message-text">${this.escapeHtml(text)}</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        this.messages.appendChild(messageElement);
        this.scrollToBottom();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    setLoading(isLoading) {
        this.sendButton.disabled = isLoading;
        this.input.disabled = isLoading;
        this.sendButton.textContent = isLoading ? "Sending..." : "Send";
    }
}

// Initialize the chat application when the page loads
document.addEventListener("DOMContentLoaded", () => {
    new ChatApp();
});
```

#### درک هر مفهوم JavaScript

**ساختار کلاس ES6**:
```javascript
class ChatApp {
    constructor() {
        // This runs when you create a new ChatApp instance
        // It's like the "setup" function for your chat
    }
    
    methodName() {
        // Methods are functions that belong to the class
        // They can access class properties using "this"
    }
}
```

**الگوی Async/Await**:
```javascript
// Old way (callback hell):
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Modern way (async/await):
try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
} catch (error) {
    console.error(error);
}
```

**برنامه‌نویسی رویدادمحور**:
به‌جای اینکه مدام بررسی کنیم اتفاقی افتاده یا نه، برای رویدادها «گوش می‌دهیم»:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**دست‌کاری DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### امنیت و بهترین شیوه‌ها

**پیشگیری از XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**چرا این مهم است**: اگر کاربری این را تایپ کند `<script>alert('hack')</script>`، این تابع تضمین می‌کند که به‌صورت متن نمایش داده شود، نه اینکه به‌عنوان کد اجرا شود.

**مدیریت خطا**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**ملاحظات تجربهٔ کاربری**:
- **رابط کاربری خوش‌بینانه**: پیام کاربر را بلافاصله اضافه کنید؛ منتظر پاسخ سرور نمانید
- **حالت‌های بارگذاری**: هنگام انتظار، دکمه‌ها را غیرفعال کنید و عبارت «در حال ارسال...» را نشان دهید
- **پیمایش خودکار**: جدیدترین پیام‌ها را قابل مشاهده نگه دارید
- **اعتبارسنجی ورودی**: پیام‌های خالی را ارسال نکنید
- **میان‌برهای صفحه‌کلید**: کلید Enter پیام‌ها را ارسال می‌کند (مثل برنامه‌های گفت‌وگوی واقعی)

#### درک جریان برنامه

1. **صفحه بارگذاری می‌شود** → `DOMContentLoaded` رویداد اجرا می‌شود ← `new ChatApp()` ایجادشده
2. **سازنده اجرا می‌شود** ← ارجاع به عناصر DOM را دریافت می‌کند ← شنونده‌های رویداد را تنظیم می‌کند
3. **کاربر پیام را تایپ می‌کند** ← Enter را می‌فشارد یا روی Send کلیک می‌کند ← `handleSubmit` اجرا می‌شود
4. **handleSubmit** ← ورودی را اعتبارسنجی می‌کند ← حالت بارگذاری را نشان می‌دهد ← API را فراخوانی می‌کند
5. **API پاسخ می‌دهد** ← پیام هوش مصنوعی را به گفت‌وگو اضافه می‌کند ← رابط را دوباره فعال می‌کند
6. **آماده برای پیام بعدی** ← کاربر می‌تواند به گفت‌وگو ادامه دهد

این معماری مقیاس‌پذیر است؛ می‌توانید به‌آسانی قابلیت‌هایی مانند ویرایش پیام، بارگذاری فایل یا چندین رشتهٔ گفت‌وگو اضافه کنید، بی‌آنکه ساختار اصلی را بازنویسی کنید.

### 🎯 مرور آموزشی: معماری مدرن فرانت‌اند

**درک معماری**: با استفاده از الگوهای مدرن JavaScript، یک برنامهٔ تک‌صفحه‌ای کامل پیاده‌سازی کرده‌اید. این نشان‌دهندهٔ توسعهٔ فرانت‌اند در سطح حرفه‌ای است.

**مفاهیم کلیدی آموخته‌شده**:
- **معماری کلاس ES6**: ساختار کدی سازمان‌یافته و نگهداشت‌پذیر
- **الگوهای Async/و Await**: برنامه‌نویسی ناهمگام مدرن
- **برنامه‌نویسی رویدادمحور**: طراحی رابط کاربری واکنش‌گرا
- **بهترین شیوه‌های امنیتی**: پیشگیری از XSS و اعتبارسنجی ورودی

**ارتباط با صنعت**: الگوهایی که آموخته‌اید، (معماری مبتنی بر کلاس، عملیات ناهمگام، دست‌کاری DOM) زیربنای چارچوب‌های مدرنی مانند React، Vue و Angular هستند. شما با همان شیوهٔ تفکر معماری که در برنامه‌های عملیاتی به کار می‌رود، کدنویسی می‌کنید.

**پرسش تأملی**: چگونه این برنامهٔ گفت‌وگو را گسترش می‌دهید تا از چندین گفت‌وگو یا احراز هویت کاربر پشتیبانی کند؟ تغییرات معماری لازم و چگونگی تکامل ساختار کلاس را در نظر بگیرید.

### استایل‌دهی به رابط گفت‌وگو

حالا بیایید با CSS یک رابط گفت‌وگوی مدرن و چشم‌نواز بسازیم. استایل‌دهی خوب باعث می‌شود برنامه‌تان حرفه‌ای به نظر برسد و تجربهٔ کلی کاربر بهتر شود. برای طراحی واکنش‌گرا و دسترس‌پذیر، از قابلیت‌های مدرن CSS مانند Flexbox، CSS Grid و ویژگی‌های سفارشی استفاده می‌کنیم.

ایجاد کنید `styles.css` با این استایل‌های جامع:

```css
/* styles.css - Modern chat interface styling */

:root {
    --primary-color: #2563eb;
    --secondary-color: #f1f5f9;
    --user-color: #3b82f6;
    --assistant-color: #6b7280;
    --error-color: #ef4444;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --border-radius: 12px;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.chat-container {
    width: 100%;
    max-width: 800px;
    height: 600px;
    background: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.chat-header {
    background: var(--primary-color);
    color: white;
    padding: 20px;
    text-align: center;
}

.chat-header h1 {
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.chat-header p {
    opacity: 0.9;
    font-size: 0.9rem;
}

.chat-messages {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: var(--secondary-color);
}

.message {
    display: flex;
    max-width: 80%;
    animation: slideIn 0.3s ease-out;
}

.message.user {
    align-self: flex-end;
}

.message.user .message-content {
    background: var(--user-color);
    color: white;
    border-radius: var(--border-radius) var(--border-radius) 4px var(--border-radius);
}

.message.assistant {
    align-self: flex-start;
}

.message.assistant .message-content {
    background: white;
    color: var(--text-primary);
    border-radius: var(--border-radius) var(--border-radius) var(--border-radius) 4px;
    border: 1px solid #e2e8f0;
}

.message.error .message-content {
    background: var(--error-color);
    color: white;
    border-radius: var(--border-radius);
}

.message-content {
    padding: 12px 16px;
    box-shadow: var(--shadow);
    position: relative;
}

.message-text {
    display: block;
    line-height: 1.5;
    word-wrap: break-word;
}

.message-time {
    display: block;
    font-size: 0.75rem;
    opacity: 0.7;
    margin-top: 5px;
}

.chat-form {
    padding: 20px;
    border-top: 1px solid #e2e8f0;
    background: white;
}

.input-group {
    display: flex;
    gap: 10px;
    align-items: center;
}

#messageInput {
    flex: 1;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: var(--border-radius);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s ease;
}

#messageInput:focus {
    border-color: var(--primary-color);
}

#messageInput:disabled {
    background: #f8fafc;
    opacity: 0.6;
    cursor: not-allowed;
}

#sendBtn {
    padding: 12px 24px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease;
    min-width: 80px;
}

#sendBtn:hover:not(:disabled) {
    background: #1d4ed8;
}

#sendBtn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
    body {
        padding: 10px;
    }
    
    .chat-container {
        height: calc(100vh - 20px);
        border-radius: 8px;
    }
    
    .message {
        max-width: 90%;
    }
    
    .input-group {
        flex-direction: column;
        gap: 10px;
    }
    
    #messageInput {
        width: 100%;
    }
    
    #sendBtn {
        width: 100%;
    }
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
    .message {
        animation: none;
    }
    
    * {
        transition: none !important;
    }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
    .chat-container {
        background: #1e293b;
        color: #f1f5f9;
    }
    
    .chat-messages {
        background: #0f172a;
    }
    
    .message.assistant .message-content {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
    
    .chat-form {
        background: #1e293b;
        border-color: #475569;
    }
    
    #messageInput {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
}
```

**درک معماری CSS:**
- **استفاده می‌کند از** ویژگی‌های سفارشی CSS (متغیرها) برای یکپارچگی قالب و نگهداشت آسان
- **پیاده‌سازی می‌کند** چیدمان Flexbox را برای طراحی واکنش‌گرا و تراز مناسب
- **شامل می‌شود** انیمیشن‌های روان برای نمایش پیام‌ها، بدون حواس‌پرتی
- **فراهم می‌کند** تمایز بصری میان پیام‌های کاربر، پاسخ‌های هوش مصنوعی و حالت‌های خطا
- **پشتیبانی می‌کند از** طراحی واکنش‌گرا که هم روی رایانهٔ رومیزی و هم روی دستگاه‌های موبایل کار می‌کند
- **در نظر می‌گیرد** دسترس‌پذیری را با تنظیمات کاهش حرکت و نسبت کنتراست مناسب
- **ارائه می‌دهد** پشتیبانی از حالت تاریک بر اساس تنظیمات سیستم کاربر

### پیکربندی نشانی URL بک‌اند

اگر راهنمای مبتنی بر کلاس را دنبال می‌کنید، نشانی بک‌اند را در سازنده تنظیم کنید:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**تعیین نشانی URL بک‌اند:**
- **توسعهٔ محلی**: استفاده کنید از `http://localhost:5000` اگر فرانت‌اند و بک‌اند را هر دو به‌صورت محلی اجرا می‌کنید
- **Codespaces**: هدایت خصوصی درگاه در بالا از همان نشانی استفاده می‌کند. فرانت‌اند [ارائه‌شده](../../../9-chat-project/solution/frontend/app.js) از یک `const BASE_URL` به‌جای ویژگی کلاس استفاده می‌کند؛ مقدار پیش‌فرض آن از قبل مطابقت دارد.
- **محیط عملیاتی**: هنگام استقرار در سرویس میزبانی، آن را با دامنهٔ واقعی خود جایگزین کنید

> 💡 **نکتهٔ آزمایش**: می‌توانید بک‌اند را مستقیماً با مراجعه به نشانی ریشه در مرورگر آزمایش کنید. باید پیام خوشامدگویی سرور FastAPI خود را ببینید.



## آزمایش و استقرار

حالا که اجزای فرانت‌اند و بک‌اند را ساخته‌اید، بیایید آزمایش کنیم که همه‌چیز با هم کار می‌کند و گزینه‌های استقرار برای به‌اشتراک‌گذاشتن دستیار گفت‌وگویتان با دیگران را بررسی کنیم.

### روند آزمایش محلی

برای آزمایش کامل برنامه، این مراحل را دنبال کنید:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**فرایند آزمایش گام‌به‌گام:**

1. **سرور بک‌اند را اجرا کنید**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **عملکرد API را بررسی کنید**:
   - باز کنید `http://localhost:5000` در مرورگرتان
   - باید پیام خوشامدگویی سرور FastAPI خود را ببینید

3. **فرانت‌اندتان را باز کنید**:
   - به پوشهٔ فرانت‌اندتان بروید
   - باز کنید `index.html` در مرورگر وب
   - یا برای تجربهٔ توسعهٔ بهتر از افزونهٔ Live Server در VS Code استفاده کنید

4. **قابلیت گفت‌وگو را آزمایش کنید**:
   - در کادر ورودی پیامی تایپ کنید
   - روی «Send» کلیک کنید یا Enter را فشار دهید
   - بررسی کنید که هوش مصنوعی پاسخ مناسبی می‌دهد
   - کنسول مرورگر را برای خطاهای JavaScript بررسی کنید

### عیب‌یابی مشکلات رایج

| مشکل | نشانه‌ها | راه‌حل |
|---------|----------|----------|
| **خطای CORS** | فرانت‌اند نمی‌تواند به بک‌اند دسترسی پیدا کند | مطمئن شوید FastAPI CORSMiddleware به‌درستی پیکربندی شده است |
| **خطای کلید API** | پاسخ‌های 401 Unauthorized | بررسی کنید `LLM_API_KEY` متغیر محیطی |
| **رد شدن اتصال** | خطاهای شبکه در فرانت‌اند | نشانی URL بک‌اند و در حال اجرا بودن سرور FastAPI را بررسی کنید |
| **پاسخ هوش مصنوعی وجود ندارد** | پاسخ‌های خالی یا خطا | گزارش‌های بک‌اند را برای مشکلات سهمیهٔ API یا احراز هویت بررسی کنید |

**گام‌های رایج اشکال‌زدایی:**
- **بررسی می‌کند** کنسول Developer Tools مرورگر را از نظر خطاهای JavaScript
- **تأیید می‌کند** زبانهٔ Network درخواست‌ها و پاسخ‌های موفق API را نشان می‌دهد
- **مرور می‌کند** خروجی ترمینال بک‌اند را برای خطاهای Python یا مشکلات API
- **تأیید می‌کند** متغیرهای محیطی به‌درستی بارگذاری شده‌اند و در دسترس هستند

## 📈 مسیر تسلط شما بر توسعهٔ برنامه‌های هوش مصنوعی

```mermaid
timeline
    title Complete AI Application Development Journey
    
    section AI Foundations
        Understanding Generative AI
            : Grasp pattern recognition concepts
            : Master AI parameter control
            : Learn prompt engineering techniques
        
        AI Provider Integration
            : Navigate AI service platforms
            : Handle authentication securely
            : Optimize model parameters
    
    section Backend Development
        Python API Architecture
            : Build FastAPI applications
            : Implement async operations
            : Create secure endpoints
        
        AI Service Integration
            : Connect to external AI APIs
            : Handle rate limiting
            : Implement error boundaries
    
    section Frontend Mastery
        Modern JavaScript Patterns
            : Master ES6 class architecture
            : Implement async/await flows
            : Build responsive interfaces
        
        Real-time User Experience
            : Create dynamic chat interfaces
            : Handle loading states
            : Optimize user interactions
    
    section Production Readiness
        Security & Performance
            : Implement secure token management
            : Prevent XSS vulnerabilities
            : Optimize API performance
        
        Professional Deployment
            : Build scalable architectures
            : Create maintainable code
            : Document development processes
```

**🎓 نقطهٔ عطف فارغ‌التحصیلی**: با موفقیت یک برنامهٔ کامل مبتنی بر هوش مصنوعی ساخته‌اید که از همان فناوری‌ها و الگوهای معماریِ زیربنای دستیارهای مدرن هوش مصنوعی استفاده می‌کند. این مهارت‌ها محل تلاقی توسعهٔ سنتی وب و یکپارچه‌سازی پیشرفتهٔ هوش مصنوعی هستند.

**🔄 قابلیت‌های سطح بعد**:
- آماده‌اید چارچوب‌های پیشرفتهٔ هوش مصنوعی را بررسی کنید (LangChain، LangGraph)
- آماده‌اید برنامه‌های چندوجهی هوش مصنوعی بسازید (متن، تصویر، صدا)
- توانمند شده‌اید تا پایگاه‌های دادهٔ برداری و سامانه‌های بازیابی را پیاده‌سازی کنید
- پایهٔ لازم برای یادگیری ماشین و تنظیم دقیق مدل‌های هوش مصنوعی را دارید

## چالش Agent در GitHub Copilot 🚀

برای انجام چالش زیر از حالت Agent استفاده کنید:

**توضیحات:** دستیار گفت‌وگو را با افزودن سابقهٔ گفت‌وگو و ماندگاری پیام‌ها بهبود دهید. این چالش به شما کمک می‌کند مدیریت وضعیت در برنامه‌های گفت‌وگو و پیاده‌سازی ذخیره‌سازی داده برای بهبود تجربهٔ کاربر را درک کنید.

**دستور:** برنامهٔ گفت‌وگو را طوری تغییر دهید که سابقهٔ گفت‌وگو میان نشست‌ها حفظ شود. قابلیت ذخیرهٔ پیام‌های گفت‌وگو در حافظهٔ محلی، نمایش سابقه هنگام بارگذاری صفحه و افزودن دکمهٔ «پاک کردن سابقه» را پیاده‌سازی کنید. همچنین برای واقعی‌تر شدن تجربهٔ گفت‌وگو، نشانگرهای تایپ و مُهرهای زمانی پیام را اضافه کنید.

بیشتر بدانید دربارهٔ [حالت Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) در اینجا.

## تکلیف: دستیار هوش مصنوعی شخصی خود را بسازید

حالا پیاده‌سازی دستیار هوش مصنوعی خودتان را می‌سازید. به‌جای اینکه صرفاً کد راهنما را بازسازی کنید، از این فرصت برای به‌کارگیری مفاهیم در ساخت چیزی متناسب با علایق و موارد استفادهٔ خودتان بهره ببرید.

### الزامات پروژه

بیایید پروژه‌تان را با ساختاری تمیز و سازمان‌یافته راه‌اندازی کنیم:

```text
my-ai-assistant/
├── backend/
│   ├── api.py          # Your FastAPI server
│   ├── llm.py          # AI integration functions
│   ├── .env            # Your secrets (keep this safe!)
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── index.html      # Your chat interface
│   ├── app.js          # The JavaScript magic
│   └── styles.css      # Make it look amazing
└── README.md           # Tell the world about your creation
```

### وظایف اصلی پیاده‌سازی

**توسعهٔ بک‌اند:**
- **بردارید** کد FastAPI ما را و آن را به کد خودتان تبدیل کنید
- **ایجاد کنید** شخصیتی منحصربه‌فرد برای هوش مصنوعی؛ مثلاً دستیار آشپزی مفید، شریک نویسندگی خلاق یا هم‌درس؟
- **اضافه کنید** مدیریت خطای محکم تا برنامه‌تان هنگام بروز مشکل از کار نیفتد
- **بنویسید** مستندات روشنی برای هرکسی که می‌خواهد بداند API شما چگونه کار می‌کند

**توسعهٔ فرانت‌اند:**
- **بسازید** رابط گفت‌وگویی که کار با آن شهودی و دل‌نشین باشد
- **بنویسید** JavaScript تمیز و مدرنی که با افتخار به توسعه‌دهندگان دیگر نشان دهید
- **طراحی کنید** استایل‌دهی سفارشی متناسب با شخصیت هوش مصنوعی‌تان؛ شاد و رنگارنگ؟ ساده و مینیمال؟ انتخاب کاملاً با شماست!
- **مطمئن شوید** روی تلفن‌ها و رایانه‌ها به‌خوبی کار می‌کند

**الزامات شخصی‌سازی:**
- **انتخاب کنید** نام و شخصیت منحصربه‌فردی برای دستیار هوش مصنوعی‌تان؛ شاید چیزی که بازتاب‌دهندهٔ علایق یا مسئله‌هایی باشد که می‌خواهید حل کنید
- **سفارشی کنید** طراحی بصری را متناسب با حال‌وهوای دستیار خود
- **بنویسید** پیام خوشامدگویی جذابی که مردم را به شروع گفت‌وگو ترغیب کند
- **آزمایش کنید** دستیار خود را با انواع پرسش‌ها تا ببینید چگونه پاسخ می‌دهد

### ایده‌هایی برای توسعه (اختیاری)

می‌خواهید پروژه‌تان را به سطح بالاتری ببرید؟ چند ایدهٔ جالب برای بررسی در ادامه آمده است:

| قابلیت | توضیحات | مهارت‌هایی که تمرین می‌کنید |
|---------|-------------|------------------------|
| **سابقهٔ پیام‌ها** | گفت‌وگوها را حتی پس از تازه‌سازی صفحه به خاطر بسپارید | کار با localStorage و مدیریت JSON |
| **نشانگرهای تایپ** | هنگام انتظار برای پاسخ، «هوش مصنوعی در حال تایپ است...» را نشان دهید | انیمیشن‌های CSS، برنامه‌نویسی ناهمگام |
| **مُهرهای زمانی پیام** | زمان ارسال هر پیام را نشان دهید | تاریخ/قالب‌بندی زمان، طراحی تجربهٔ کاربری |
| **خروجی گرفتن از گفت‌وگو** | به کاربران اجازه دهید گفت‌وگویشان را دانلود کنند | مدیریت فایل، خروجی‌گرفتن از داده |
| **تغییر پوسته** | روشن/تغییر حالت تاریک | متغیرهای CSS، ترجیحات کاربر |
| **ورودی صوتی** | قابلیت تبدیل گفتار به متن را اضافه کنید | Web APIs، دسترس‌پذیری |

### آزمایش و مستندسازی

**تضمین کیفیت:**
- **آزمایش کنید** برنامه‌تان را با انواع مختلف ورودی و حالت‌های مرزی
- **بررسی کنید** که طراحی واکنش‌گرا در اندازه‌های مختلف صفحه‌نمایش به‌درستی کار می‌کند
- **بررسی کنید** دسترس‌پذیری را با پیمایش صفحه‌کلید و صفحه‌خوان‌ها
- **اعتبارسنجی کنید** HTML و CSS را برای رعایت استانداردها

**الزامات مستندسازی:**
- **بنویسید** یک README.md که پروژه‌تان و نحوه اجرای آن را توضیح دهد
- **بگنجانید** تصویرهایی از رابط گفت‌وگویتان در حال کار
- **مستند کنید** هر ویژگی منحصربه‌فرد یا سفارشی‌سازی‌ای را که اضافه کرده‌اید
- **ارائه دهید** دستورالعمل‌های راه‌اندازی روشن برای توسعه‌دهندگان دیگر

### دستورالعمل‌های تحویل

**موارد قابل‌تحویل پروژه:**
1. پوشه کامل پروژه به‌همراه همه کدهای منبع
2. فایل README.md با شرح پروژه و دستورالعمل‌های راه‌اندازی
3. تصویرهایی که دستیار گفت‌وگویی شما را در حال کار نشان می‌دهند
4. تأملی کوتاه درباره چیزهایی که آموختید و چالش‌هایی که با آن‌ها روبه‌رو شدید

**معیارهای ارزیابی:**
- **کارکرد**: آیا دستیار گفت‌وگویی آن‌طور که انتظار می‌رود کار می‌کند؟
- **کیفیت کد**: آیا کد به‌خوبی سازمان‌دهی، حاشیه‌نویسی و نگهداری شده است؟
- **طراحی**: آیا رابط کاربری از نظر بصری جذاب و کاربرپسند است؟
- **خلاقیت**: پیاده‌سازی شما تا چه حد منحصربه‌فرد و شخصی‌سازی‌شده است؟
- **مستندسازی**: آیا دستورالعمل‌های راه‌اندازی روشن و کامل هستند؟

> 💡 **نکته‌ای برای موفقیت**: ابتدا با الزامات پایه شروع کنید و بعد از اینکه همه‌چیز کار کرد، بهبودها را اضافه کنید. پیش از افزودن ویژگی‌های پیشرفته، روی ساخت تجربه‌ای کامل و صیقلی در هسته برنامه تمرکز کنید.

## راه‌حل

[راه‌حل](./solution/README.md)

## چالش‌های تکمیلی

آماده‌اید دستیار هوش مصنوعی‌تان را به سطح بالاتری ببرید؟ این چالش‌های پیشرفته را امتحان کنید تا درک عمیق‌تری از یکپارچه‌سازی هوش مصنوعی و توسعه وب پیدا کنید.

### شخصی‌سازی شخصیت

جادوی واقعی زمانی رخ می‌دهد که به دستیار هوش مصنوعی‌تان شخصیتی منحصربه‌فرد بدهید. با دستورهای سیستمی مختلف آزمایش کنید تا دستیارهای تخصصی بسازید:

**نمونه دستیار حرفه‌ای:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**نمونه دستیار نویسندگی خلاق:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**نمونه راهنمای فنی:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### بهبودهای فرانت‌اند

با این بهبودهای بصری و کاربردی، رابط گفت‌وگویتان را متحول کنید:

**ویژگی‌های پیشرفته CSS:**
- **پیاده‌سازی کنید** انیمیشن‌ها و گذارهای روان برای پیام‌ها
- **اضافه کنید** طراحی‌های سفارشی برای حباب‌های گفت‌وگو با شکل‌ها و گرادیان‌های CSS
- **ایجاد کنید** انیمیشن نشانگر تایپ برای زمانی که هوش مصنوعی در حال «فکر کردن» است
- **طراحی کنید** واکنش‌های ایموجی یا سامانه امتیازدهی به پیام‌ها

**بهبودهای JavaScript:**
- **اضافه کنید** میان‌برهای صفحه‌کلید (Ctrl+Enter برای ارسال، Escape برای پاک کردن ورودی)
- **پیاده‌سازی کنید** قابلیت جست‌وجو و فیلتر پیام‌ها
- **ایجاد کنید** ویژگی برون‌بری گفت‌وگو (بارگیری به‌صورت متن یا JSON)
- **اضافه کنید** ذخیره خودکار در localStorage برای جلوگیری از ازدست‌رفتن پیام‌ها

### یکپارچه‌سازی پیشرفته هوش مصنوعی

**چند شخصیت هوش مصنوعی:**
- **ایجاد کنید** فهرست کشویی برای جابه‌جایی میان شخصیت‌های مختلف هوش مصنوعی
- **ذخیره کنید** شخصیت دلخواه کاربر را در localStorage
- **پیاده‌سازی کنید** جابه‌جایی زمینه‌ای که جریان گفت‌وگو را حفظ می‌کند

**ویژگی‌های پاسخ هوشمند:**
- **اضافه کنید** آگاهی از زمینه گفت‌وگو (هوش مصنوعی پیام‌های قبلی را به خاطر می‌سپارد)
- **پیاده‌سازی کنید** پیشنهادهای هوشمند بر اساس موضوع گفت‌وگو
- **ایجاد کنید** دکمه‌های پاسخ سریع برای پرسش‌های رایج

> 🎯 **هدف یادگیری**: این چالش‌های تکمیلی به شما کمک می‌کنند الگوهای پیشرفته توسعه وب و فنون یکپارچه‌سازی هوش مصنوعی را که در برنامه‌های کاربردیِ در حال استفاده به‌کار می‌روند، درک کنید.

## جمع‌بندی و گام‌های بعدی

تبریک! شما با موفقیت یک دستیار گفت‌وگویی کامل مبتنی بر هوش مصنوعی را از ابتدا ساخته‌اید. این پروژه تجربه عملی کار با فناوری‌های نوین توسعه وب و یکپارچه‌سازی هوش مصنوعی را برایتان فراهم کرده است؛ مهارت‌هایی که در چشم‌انداز فناوری امروز، ارزش روزافزونی دارند.

### دستاوردهای شما

در طول این درس، بر چند فناوری و مفهوم کلیدی تسلط پیدا کرده‌اید:

**توسعه بک‌اند:**
- **یکپارچه کردید** ارائه‌دهنده مدل هوش مصنوعی (Microsoft Foundry یا Ollama) را برای فراهم‌کردن قابلیت‌های هوش مصنوعی
- **ساختید** یک API RESTful با استفاده از FastAPI و مدیریت درست خطاها
- **پیاده‌سازی کردید** احراز هویت امن با استفاده از متغیرهای محیطی
- **پیکربندی کردید** CORS را برای درخواست‌های میان‌مبدأ بین فرانت‌اند و بک‌اند

**توسعه فرانت‌اند:**
- **ایجاد کردید** یک رابط گفت‌وگوی واکنش‌گرا با استفاده از HTML معنایی
- **پیاده‌سازی کردید** JavaScript نوین با async/await و معماری مبتنی بر کلاس
- **طراحی کردید** یک رابط کاربری جذاب با CSS Grid، Flexbox و انیمیشن‌ها
- **افزودید** ویژگی‌های دسترس‌پذیری و اصول طراحی واکنش‌گرا

**یکپارچه‌سازی فول‌استک:**
- **متصل کردید** فرانت‌اند و بک‌اند را از طریق فراخوانی‌های HTTP API
- **مدیریت کردید** تعاملات بلادرنگ کاربر و جریان ناهمگام داده‌ها را
- **پیاده‌سازی کردید** مدیریت خطا و بازخورد به کاربر را در سراسر برنامه
- **آزمایش کردید** گردش‌کار کامل برنامه را، از ورودی کاربر تا پاسخ هوش مصنوعی

### دستاوردهای کلیدی یادگیری

```mermaid
mindmap
  root((AI Chat App Skills))
    API Integration
      Authentication
      Error Handling
      Async Programming
    Web Development
      HTML5 Semantics
      Modern CSS
      ES6+ JavaScript
    User Experience
      Responsive Design
      Accessibility
      Real-time Interaction
    AI Understanding
      Prompt Engineering
      Model Parameters
      Conversation Flow
```

این پروژه شما را با مبانی ساخت برنامه‌های مبتنی بر هوش مصنوعی آشنا کرده است؛ برنامه‌هایی که نمایانگر آینده توسعه وب هستند. اکنون می‌دانید چگونه قابلیت‌های هوش مصنوعی را در برنامه‌های وب سنتی ادغام کنید و تجربه‌های کاربری جذاب و هوشمندانه‌ای بسازید که واکنش‌گرا به نظر می‌رسند.

### کاربردهای حرفه‌ای

مهارت‌هایی که در این درس کسب کرده‌اید، مستقیماً در مسیرهای شغلی توسعه نرم‌افزار نوین کاربرد دارند:

- **توسعه وب فول‌استک** با استفاده از چارچوب‌ها و APIهای نوین
- **یکپارچه‌سازی هوش مصنوعی** در برنامه‌های وب و اپلیکیشن‌های موبایل
- **طراحی و توسعه API** برای معماری‌های ریزخدمت
- **توسعه رابط کاربری** با تمرکز بر دسترس‌پذیری و طراحی واکنش‌گرا
- **روش‌های DevOps** شامل پیکربندی محیط و استقرار

### ادامه مسیر توسعه هوش مصنوعی

**گام‌های بعدی یادگیری:**
- **کاوش کنید** مدل‌ها و APIهای پیشرفته‌تر هوش مصنوعی (GPT-4، Claude، Gemini)
- **بیاموزید** فنون مهندسی پرامپت برای دریافت پاسخ‌های بهتر از هوش مصنوعی
- **مطالعه کنید** طراحی گفت‌وگو و اصول تجربه کاربری چت‌بات
- **بررسی کنید** ایمنی هوش مصنوعی، اخلاق و شیوه‌های توسعه مسئولانه هوش مصنوعی را
- **بسازید** برنامه‌های پیچیده‌تری با حافظه گفت‌وگو و آگاهی از زمینه

**ایده‌های پروژه پیشرفته:**
- اتاق‌های گفت‌وگوی چندکاربره با نظارت هوش مصنوعی
- چت‌بات‌های خدمات مشتری مبتنی بر هوش مصنوعی
- دستیاران آموزشی با یادگیری شخصی‌سازی‌شده
- همکاران نویسندگی خلاق با شخصیت‌های مختلف هوش مصنوعی
- دستیاران مستندسازی فنی برای توسعه‌دهندگان

## شروع کار با GitHub Codespaces

می‌خواهید این پروژه را در یک محیط توسعه ابری امتحان کنید؟ GitHub Codespaces محیط توسعه‌ای کاملی را در مرورگرتان فراهم می‌کند؛ گزینه‌ای ایدئال برای آزمایش برنامه‌های هوش مصنوعی، بدون نیاز به راه‌اندازی محلی.

### راه‌اندازی محیط توسعه

**گام ۱: ایجاد از الگو**
- **بروید** به [مخزن Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **کلیک کنید** روی «Use this template» در گوشه بالا سمت راست (مطمئن شوید وارد GitHub شده‌اید)

![رابط ایجاد از الگو که دکمه سبز «Use this template» را نشان می‌دهد](../../../translated_images/fa/template.67ad477109d29a2b.webp)

**گام ۲: راه‌اندازی Codespaces**
- **باز کنید** مخزنی را که تازه ایجاد کرده‌اید
- **کلیک کنید** روی دکمه سبز «Code» و «Codespaces» را انتخاب کنید
- **انتخاب کنید** «Create codespace on main» را تا محیط توسعه‌تان آغاز شود

![رابط ایجاد Codespace همراه با گزینه‌هایی برای راه‌اندازی محیط توسعه ابری](../../../translated_images/fa/codespace.bcecbdf5d2747d3d.webp)

**گام ۳: پیکربندی محیط**
پس از بارگیری Codespace، به این موارد دسترسی خواهید داشت:
- **ازپیش‌نصب‌شده** Python، Node.js و همه ابزارهای توسعه ضروری
- **رابط VS Code** با افزونه‌های توسعه وب
- **دسترسی به ترمینال** برای اجرای سرورهای بک‌اند و فرانت‌اند
- **هدایت پورت** برای آزمایش برنامه‌هایتان

**گام ۴: افزودن تنظیمات ارائه‌دهنده هوش مصنوعی**
Codespaces کلید هوش مصنوعی در اختیارتان نمی‌گذارد. `LLM_BASE_URL`، `LLM_API_KEY` و `LLM_MODEL` را به‌عنوان [اسرار Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) اضافه کنید یا آن‌ها را در فایل `.env` بک‌اندتان قرار دهید. اگر از Ollama استفاده می‌کنید، باید آن را در همان جایی اجرا کنید که بک‌اندتان اجرا می‌شود؛ بنابراین Microsoft Foundry معمولاً در یک Codespace ساده‌تر است.

**مزایای Codespaces:**
- **حذف می‌کند** دردسرهای راه‌اندازی و پیکربندی محیط محلی را
- **فراهم می‌کند** محیط توسعه‌ای یکسان در دستگاه‌های مختلف
- **شامل می‌شود** ابزارها و افزونه‌های ازپیش‌پیکربندی‌شده برای توسعه وب
- **ارائه می‌دهد** یکپارچگی بی‌دردسر با GitHub برای کنترل نسخه و همکاری

> 🚀 **نکته حرفه‌ای**: Codespaces برای یادگیری و نمونه‌سازی برنامه‌های هوش مصنوعی ایدئال است، چون همه پیچیدگی‌های راه‌اندازی محیط را خودکار مدیریت می‌کند و به شما اجازه می‌دهد به‌جای عیب‌یابی پیکربندی، روی ساختن و یادگیری تمرکز کنید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->