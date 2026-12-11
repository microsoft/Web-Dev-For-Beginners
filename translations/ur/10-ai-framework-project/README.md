# اے آئی فریم ورک

کیا آپ نے کبھی شروع سے اے آئی ایپلی کیشنز بنانے کی کوشش میں خود کو پریشان محسوس کیا ہے؟ آپ اکیلے نہیں ہیں! اے آئی فریم ورک اے آئی کی تیاری کے لیے سوئس آرمی چاقو کی طرح ہوتے ہیں—طاقتور اوزار جو ذہین ایپلی کیشنز بناتے وقت آپ کا وقت اور الجھن بچا سکتے ہیں۔ اے آئی فریم ورک کو ایک منظم لائبریری سمجھیں: یہ پہلے سے تیار اجزا، معیاری APIs اور ذہین تجریدات فراہم کرتا ہے، تاکہ آپ نفاذ کی تفصیلات سے الجھنے کے بجائے مسائل حل کرنے پر توجہ دے سکیں۔

اس سبق میں ہم دیکھیں گے کہ LangChain جیسے فریم ورک، پیچیدہ اے آئی انٹیگریشن کے کاموں کو صاف اور قابلِ مطالعہ کوڈ میں کیسے بدل سکتے ہیں۔ آپ یہ سیکھیں گے کہ حقیقی دنیا کے چیلنجز سے کیسے نمٹنا ہے، مثلاً گفتگوؤں کا ریکارڈ رکھنا، ٹول کالنگ نافذ کرنا، اور ایک متحد انٹرفیس کے ذریعے مختلف اے آئی ماڈلز استعمال کرنا۔

سبق کے اختتام تک آپ جان جائیں گے کہ براہِ راست API کالز کے بجائے فریم ورک کب استعمال کرنے چاہییں، ان کے تجریدات کو مؤثر طور پر کیسے برتنا ہے، اور حقیقی دنیا میں استعمال کے لیے تیار اے آئی ایپلی کیشنز کیسے بنانی ہیں۔ آئیے دیکھتے ہیں کہ اے آئی فریم ورک آپ کے پروجیکٹس کے لیے کیا کر سکتے ہیں۔

## ⚡ اگلے 5 منٹ میں آپ کیا کر سکتے ہیں

**مصروف ڈیولپرز کے لیے فوری آغاز کا راستہ**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **پہلا منٹ**: LangChain انسٹال کریں: `pip install langchain langchain-openai`
- **دوسرا منٹ**: اپنے `LLM_BASE_URL`, `LLM_API_KEY` اور `LLM_MODEL` ماڈل فراہم کنندہ کے لیے سیٹ کریں (دیکھیں [اے آئی ماڈل سے جڑنا](#connecting-to-an-ai-model)) اور ChatOpenAI کلائنٹ درآمد کریں
- **تیسرا منٹ**: سسٹم اور انسانی پیغامات کے ساتھ ایک سادہ گفتگو بنائیں
- **چوتھا منٹ**: ایک بنیادی ٹول شامل کریں (مثلاً جمع کرنے کا فنکشن) اور اے آئی ٹول کالنگ دیکھیں
- **پانچواں منٹ**: براہِ راست API کالز اور فریم ورک کے تجرید کے فرق کو محسوس کریں

**فوری آزمائشی کوڈ**:
```python
import os
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"]
)

response = llm.invoke([
    SystemMessage(content="You are a helpful coding assistant"),
    HumanMessage(content="Explain Python functions briefly")
])
print(response.content)
```

**یہ کیوں اہم ہے**: 5 منٹ میں آپ دیکھیں گے کہ اے آئی فریم ورک، پیچیدہ اے آئی انٹیگریشن کو سادہ میتھڈ کالز میں کیسے بدلتے ہیں۔ یہی بنیاد ہے جس پر پروڈکشن اے آئی ایپلی کیشنز چلتی ہیں۔

## فریم ورک کیوں منتخب کریں؟

تو آپ اے آئی ایپ بنانے کے لیے تیار ہیں—زبردست! لیکن بات یہ ہے: آپ کے پاس اختیار کرنے کے لیے کئی مختلف راستے ہیں، اور ہر ایک کے اپنے فائدے اور نقصانات ہیں۔ یہ کسی جگہ پہنچنے کے لیے پیدل چلنے، سائیکل چلانے یا گاڑی چلانے میں سے انتخاب کرنے جیسا ہے—سب آپ کو منزل تک پہنچا دیں گے، مگر تجربہ (اور محنت) بالکل مختلف ہوگی۔

آئیے اپنے پروجیکٹس میں اے آئی ضم کرنے کے تین اہم طریقوں کو دیکھتے ہیں:

| طریقۂ کار | فوائد | بہترین استعمال | غور طلب باتیں |
|----------|------------|----------|--------------|
| **براہِ راست HTTP درخواستیں** | مکمل اختیار، کوئی انحصار نہیں | سادہ سوالات، بنیادی باتیں سیکھنا | زیادہ تفصیلی کوڈ، دستی خرابی کا انتظام |
| **SDK انٹیگریشن** | کم اضافی کوڈ، ماڈل کے لحاظ سے بہتر بنایا گیا | ایک ماڈل والی ایپلی کیشنز | مخصوص فراہم کنندگان تک محدود |
| **اے آئی فریم ورک** | متحد API، پہلے سے شامل تجریدات | متعدد ماڈلز والی ایپس، پیچیدہ ورک فلو | سیکھنے میں وقت، ضرورت سے زیادہ تجرید کا امکان |

### عملی طور پر فریم ورک کے فوائد

```mermaid
graph TD
    A[Your Application] --> B[AI Framework]
    B --> C[OpenAI GPT]
    B --> D[Anthropic Claude]
    B --> E[Microsoft Foundry]
    B --> F[Local Models]
    
    B --> G[Built-in Tools]
    G --> H[Memory Management]
    G --> I[Conversation History]
    G --> J[Function Calling]
    G --> K[Error Handling]
```

**فریم ورک کیوں اہم ہیں:**
- **متحد کرتا ہے** ایک ہی انٹرفیس کے تحت متعدد اے آئی فراہم کنندگان کو
- **خودکار طور پر سنبھالتا ہے** گفتگو کی یادداشت کو
- **فراہم کرتا ہے** ایمبیڈنگز اور فنکشن کالنگ جیسے عام کاموں کے لیے تیار ٹولز
- **انتظام کرتا ہے** خرابیوں کو سنبھالنے اور دوبارہ کوشش کرنے کی منطق کا
- **بدل دیتا ہے** پیچیدہ ورک فلو کو قابلِ مطالعہ میتھڈ کالز میں

> 💡 **ماہر کا مشورہ**: مختلف اے آئی ماڈلز کے درمیان تبدیل ہونے یا ایجنٹس، یادداشت اور ٹول کالنگ جیسی پیچیدہ خصوصیات بنانے کے لیے فریم ورک استعمال کریں۔ بنیادی باتیں سیکھتے وقت یا سادہ، محدود مقصد والی ایپلی کیشنز بناتے وقت براہِ راست APIs استعمال کریں۔

**خلاصۂ کلام**: یہ کاریگر کے مخصوص اوزار اور مکمل ورکشاپ میں سے انتخاب کرنے جیسا ہے—اصل بات کام کے مطابق اوزار چننا ہے۔ پیچیدہ اور خصوصیات سے بھرپور ایپلی کیشنز کے لیے فریم ورک بہترین ہیں، جبکہ سادہ استعمالات کے لیے براہِ راست APIs اچھی طرح کام کرتی ہیں۔

## 🗺️ اے آئی فریم ورک میں مہارت حاصل کرنے کا آپ کا تعلیمی سفر

```mermaid
journey
    title From Raw APIs to Production AI Applications
    section Framework Foundations
      Understand abstraction benefits: 4: You
      Master LangChain basics: 6: You
      Compare approaches: 7: You
    section Conversation Systems
      Build chat interfaces: 5: You
      Implement memory patterns: 7: You
      Handle streaming responses: 8: You
    section Advanced Features
      Create custom tools: 6: You
      Master structured output: 8: You
      Build document systems: 8: You
    section Production Applications
      Combine all features: 7: You
      Handle error scenarios: 8: You
      Deploy complete systems: 9: You
```

**آپ کی منزل**: اس سبق کے اختتام تک آپ اے آئی فریم ورک ڈیولپمنٹ میں مہارت حاصل کر چکے ہوں گے اور ایسی نفیس، پروڈکشن کے لیے تیار اے آئی ایپلی کیشنز بنا سکیں گے جو تجارتی اے آئی معاونین کا مقابلہ کریں۔

## تعارف

اس سبق میں ہم سیکھیں گے کہ:

- ایک عام اے آئی فریم ورک کیسے استعمال کرنا ہے۔
- گفتگو، ٹولز کے استعمال، یادداشت اور سیاق و سباق جیسے عام مسائل سے کیسے نمٹنا ہے۔
- اس سے فائدہ اٹھا کر اے آئی ایپس کیسے بنانی ہیں۔

## 🧠 اے آئی فریم ورک ڈیولپمنٹ کا ماحولیاتی نظام

```mermaid
mindmap
  root((AI Frameworks))
    Abstraction Benefits
      Code Simplification
        Unified APIs
        Built-in Error Handling
        Consistent Patterns
        Reduced Boilerplate
      Multi-Model Support
        Provider Agnostic
        Easy Switching
        Fallback Options
        Cost Optimization
    Core Components
      Conversation Management
        Message Types
        Memory Systems
        Context Tracking
        History Persistence
      Tool Integration
        Function Calling
        API Connections
        Custom Tools
        Workflow Automation
    Advanced Features
      Structured Output
        Pydantic Models
        JSON Schemas
        Type Safety
        Validation Rules
      Document Processing
        Embeddings
        Vector Stores
        Similarity Search
        RAG Systems
    Production Patterns
      Application Architecture
        Modular Design
        Error Boundaries
        Async Operations
        State Management
      Deployment Strategies
        Scalability
        Monitoring
        Performance
        Security
```

**بنیادی اصول**: اے آئی فریم ورک، گفتگو کے انتظام، ٹولز کے انضمام اور دستاویزات کی پروسیسنگ کے لیے طاقتور تجریدات فراہم کرتے ہوئے پیچیدگی کو چھپاتے ہیں، جس سے ڈیولپرز صاف اور آسانی سے برقرار رکھے جانے والے کوڈ کے ساتھ نفیس اے آئی ایپلی کیشنز بنا سکتے ہیں۔

## آپ کا پہلا اے آئی پرامپٹ

آئیے بنیادی باتوں سے آغاز کرتے ہوئے اپنی پہلی اے آئی ایپلی کیشن بناتے ہیں، جو سوال بھیجے اور جواب واپس حاصل کرے۔ جیسے آرکیمیڈیز نے اپنے غسل خانے میں پانی کی بے دخلی کا اصول دریافت کیا تھا، کبھی کبھی سادہ ترین مشاہدے سب سے طاقتور بصیرتوں تک لے جاتے ہیں—اور فریم ورک ان بصیرتوں کو قابلِ رسائی بناتے ہیں۔

### اے آئی ماڈل سے جڑنا

LangChain کی `ChatOpenAI` کلاس کسی بھی ایسی سروس کے ساتھ کام کرتی ہے جو OpenAI API استعمال کرتی ہو، اس لیے آپ منتخب کرتے ہیں کہ آپ کا ماڈل کہاں چلتا ہے، اور کوڈ کو تین انوائرنمنٹ ویری ایبلز کے ذریعے بتاتے ہیں:

| ویری ایبل | اس میں کیا ہوتا ہے |
|----------|---------------|
| `LLM_BASE_URL` | ماڈل سروس کا پتہ |
| `LLM_API_KEY` | یہ ثابت کرنے والی کلید کہ آپ کو اسے استعمال کرنے کی اجازت ہے |
| `LLM_MODEL` | کس ماڈل سے بات کرنی ہے |

Python 3.12 یا اس کے بعد کا ورژن استعمال کریں۔ اگر آپ کے پاس سبسکرپشن یا Ollama ماڈل کے لیے کافی ڈسک اسپیس نہیں ہے، تو [مقامی ایکو مشق](./solution/README.md#practice-without-a-model)سے آغاز کریں۔ آپ GPU یا API کلید کے بغیر درخواستیں بھیجنے اور گفتگو کی تاریخ رکھنے کی مشق کر سکتے ہیں۔ نئے جوابات تیار کرنے یا ماڈل کو ٹول منتخب کرنے دینے کے لیے، نیچے دیے گئے فراہم کنندگان میں سے کوئی ایک استعمال کریں۔

> ℹ️ اس سبق میں پہلے GitHub Models استعمال کیا جاتا تھا۔ [GitHub نے 30 جولائی 2026 کو GitHub Models بند کر دیا](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) اور اس کے بجائے Microsoft Foundry استعمال کرنے کی تجویز دی ہے۔

**آپشن 1: Microsoft Foundry (کلاؤڈ).** آپ کو Azure سبسکرپشن درکار ہے، اور ماڈل کے استعمال پر بل آ سکتا ہے، اس لیے اپنے ڈیپلائے کیے گئے ماڈل کی قیمتوں اور کوٹہ کی جانچ کر لیں۔

1. جائیں [Microsoft Foundry پر](https://ai.azure.com/) اور بنائیں (یا کھولیں) ایک پروجیکٹ۔
2. کھولیں [ماڈل کیٹلاگ](https://ai.azure.com/catalog/models) اور چیٹ ماڈل ڈیپلائے کریں، مثلاً `gpt-5-mini`.
3. پروجیکٹ کے **Overview** صفحے پر، نقل کریں **endpoint** اور **API key**.
4. ویری ایبلز سیٹ کریں۔ URL میں اپنے ریسورس کا نام اور ماڈل کے طور پر اپنے ڈیپلائمنٹ کا نام استعمال کریں:

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**آپشن 2: Ollama (مفت، آپ کے کمپیوٹر پر چلتا ہے).** کسی اکاؤنٹ یا کلید کی ضرورت نہیں، لیکن کام آپ کا کمپیوٹر کرتا ہے، اس لیے طاقتور GPU کے بغیر مشینوں پر جوابات سست ہوں گے۔

1. انسٹال کریں [Ollama](https://ollama.com/).
2. ٹول کالنگ کی معاونت کرنے والا ماڈل ڈاؤن لوڈ کریں: `ollama pull gemma4:e4b`
3. ویری ایبلز سیٹ کریں۔ Ollama کلید کو نظرانداز کرتا ہے، لیکن کلائنٹ کو پھر بھی ایک کلید درکار ہے:

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

Windows PowerShell میں، استعمال کریں `$env:LLM_MODEL="gemma4:e4b"` (اور اسی طرح) کے بجائے `export`۔ GitHub Codespaces میں، آپ انہیں بطور [Codespaces secrets](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) محفوظ کر سکتے ہیں تاکہ ہر بار وہ سیٹ ہوں۔

اب جب ویری ایبلز سیٹ ہو گئے ہیں، تو چیٹ شروع کرنے کے لیے صرف چند سطریں درکار ہیں:

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# Send a simple prompt
response = llm.invoke("What's the capital of France?")
print(response.content)
```

**آئیے دیکھتے ہیں کہ یہاں کیا ہو رہا ہے:**
- **بناتا ہے** ایک LangChain کلائنٹ جو `ChatOpenAI` کلاس استعمال کرتا ہے—یہ اے آئی تک آپ کا راستہ ہے!
- **کنفیگر کرتا ہے** آپ کی API کلید کے ساتھ ماڈل فراہم کنندہ سے کنکشن؛ کلید انوائرنمنٹ ویری ایبل سے پڑھی جاتی ہے تاکہ وہ آپ کے کوڈ میں کبھی ظاہر نہ ہو
- **متعین کرتا ہے** کہ کون سا اے آئی ماڈل استعمال کرنا ہے (`LLM_MODEL`، مثلاً `gpt-5-mini`) — اسے اپنا اے آئی معاون منتخب کرنے جیسا سمجھیں
- **بھیجتا ہے** آپ کا سوال، `invoke()` میتھڈ استعمال کرتے ہوئے—یہیں جادو ہوتا ہے
- **نکالتا ہے** اور جواب دکھاتا ہے—اور یوں آپ اے آئی سے بات کر رہے ہوتے ہیں!

> 🔧 **سیٹ اپ کا نوٹ**: اگر آپ کو نظر آئے `KeyError: 'LLM_API_KEY'` (یا کوئی اور `LLM_` نام)، تو وہ ویری ایبل اس ٹرمینل میں سیٹ نہیں ہے جسے آپ استعمال کر رہے ہیں۔ اسے دوبارہ سیٹ کریں، جیسا کہ [اے آئی ماڈل سے جڑنا](#connecting-to-an-ai-model).

**میں دکھایا گیا ہے۔ متوقع نتیجہ:**
```text
The capital of France is Paris.
```

```mermaid
sequenceDiagram
    participant App as Your Python App
    participant LC as LangChain
    participant MP as Model provider
    participant AI as AI model
    
    App->>LC: llm.invoke("What's the capital of France?")
    LC->>MP: HTTP request with prompt
    MP->>AI: Process prompt
    AI->>MP: Generated response
    MP->>LC: Return response
    LC->>App: response.content
```

## گفتگو پر مبنی اے آئی بنانا

پہلی مثال بنیادی باتیں دکھاتی ہے، لیکن یہ صرف ایک تبادلہ ہے—آپ سوال پوچھتے ہیں، جواب ملتا ہے، اور بس۔ حقیقی ایپلی کیشنز میں آپ چاہتے ہیں کہ آپ کا اے آئی یاد رکھے کہ آپ کس بارے میں بات کر رہے تھے، بالکل اسی طرح جیسے واٹسن اور ہومز وقت کے ساتھ اپنی تفتیشی گفتگو آگے بڑھاتے تھے۔

یہیں LangChain خاص طور پر مفید ثابت ہوتا ہے۔ یہ پیغامات کی مختلف اقسام فراہم کرتا ہے جو گفتگو کو منظم کرنے اور آپ کے اے آئی کو ایک شخصیت دینے میں مدد دیتی ہیں۔ آپ ایسے چیٹ تجربات بنائیں گے جو سیاق و سباق اور کردار برقرار رکھتے ہیں۔

### پیغامات کی اقسام سمجھنا

ان پیغامات کی اقسام کو گفتگو میں شرکا کے پہنے ہوئے مختلف کرداروں کی طرح سمجھیں۔ LangChain اس بات کا ریکارڈ رکھنے کے لیے پیغامات کی مختلف کلاسز استعمال کرتا ہے کہ کون کیا کہہ رہا ہے:

| پیغام کی قسم | مقصد | مثالی استعمال |
|--------------|---------|------------------|
| `SystemMessage` | اے آئی کی شخصیت اور رویہ متعین کرتا ہے | آپ ایک مددگار کوڈنگ معاون ہیں |
| `HumanMessage` | صارف کے اِن پٹ کی نمائندگی کرتا ہے | وضاحت کریں کہ فنکشن کیسے کام کرتے ہیں |
| `AIMessage` | اے آئی کے جوابات محفوظ کرتا ہے | گفتگو میں اے آئی کے پچھلے جوابات |

### اپنی پہلی گفتگو بنانا

آئیے ایک ایسی گفتگو بنائیں جس میں ہمارا اے آئی ایک مخصوص کردار اپنائے۔ ہم اسے کیپٹن پیکارڈ کا روپ دیں گے—ایک ایسا کردار جو سفارتی دانش اور قیادت کے لیے مشہور ہے:

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**گفتگو کی اس ترتیب کی وضاحت:**
- **متعین کرتا ہے** اے آئی کا کردار اور شخصیت بذریعہ `SystemMessage`
- **فراہم کرتا ہے** ابتدائی صارف کا سوال بذریعہ `HumanMessage`
- **بناتا ہے** کئی مرحلوں پر مشتمل گفتگو کی بنیاد

اس مثال کا مکمل کوڈ کچھ یوں دکھائی دیتا ہے:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)
print(response.content)
```

آپ کو اس سے ملتا جلتا نتیجہ نظر آنا چاہیے:

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

گفتگو کا تسلسل برقرار رکھنے کے لیے (ہر بار سیاق و سباق دوبارہ شروع کرنے کے بجائے)، آپ کو اپنی پیغامات کی فہرست میں جوابات شامل کرتے رہنا ہوگا۔ جیسے زبانی روایات نے نسل در نسل کہانیوں کو محفوظ رکھا، یہ طریقہ دیرپا یادداشت بناتا ہے:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)

print(response.content)

print("---- Next ----")

messages.append(response)
messages.append(HumanMessage(content="Now that I know about you, I'm Chris, can I be in your crew?"))

response  = llm.invoke(messages)

print(response.content)

```

خاصا اچھا ہے، ہے نا؟ یہاں یہ ہو رہا ہے کہ ہم LLM کو دو بار کال کر رہے ہیں—پہلی بار صرف اپنے ابتدائی دو پیغامات کے ساتھ، اور پھر پوری گفتگو کی تاریخ کے ساتھ۔ گویا اے آئی واقعی ہماری گفتگو کا ساتھ دے رہا ہے!

یہ کوڈ چلانے پر آپ کو دوسرا جواب ملے گا جو کچھ اس طرح ہوگا:

```text
Welcome aboard, Chris! It's always a pleasure to meet those who share a passion for exploration and discovery. While I cannot formally offer you a position on the Enterprise right now, I encourage you to pursue your aspirations. We are always in need of talented individuals with diverse skills and backgrounds. 

If you are interested in space exploration, consider education and training in the sciences, engineering, or diplomacy. The values of curiosity, resilience, and teamwork are crucial in Starfleet. Should you ever find yourself on a starship, remember to uphold the principles of the Federation: peace, understanding, and respect for all beings. Your journey can lead you to remarkable adventures, whether in the stars or on the ground. Engage!
```

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LangChain
    participant AI
    
    User->>App: "Tell me about you"
    App->>LangChain: [SystemMessage, HumanMessage]
    LangChain->>AI: Formatted conversation
    AI->>LangChain: Captain Picard response
    LangChain->>App: AIMessage object
    App->>User: Display response
    
    Note over App: Add AIMessage to conversation
    
    User->>App: "Can I join your crew?"
    App->>LangChain: [SystemMessage, HumanMessage, AIMessage, HumanMessage]
    LangChain->>AI: Full conversation context
    AI->>LangChain: Contextual response
    LangChain->>App: New AIMessage
    App->>User: Display contextual response
```

میں اسے شاید سمجھوں گا؛)

## جوابات کو اسٹریم کرنا

کیا آپ نے کبھی غور کیا ہے کہ ChatGPT اپنے جوابات حقیقی وقت میں ٹائپ کرتا ہوا دکھائی دیتا ہے؟ یہ اسٹریم کرنے کا عمل ہے۔ کسی ماہر خطاط کو کام کرتے دیکھنے کی طرح—حروف کا فوراً نمودار ہونے کے بجائے ایک ایک اسٹروک کے ساتھ ظاہر ہونا—اسٹریم کرنے سے تعامل زیادہ فطری محسوس ہوتا ہے اور فوری ردِعمل ملتا ہے۔

### LangChain کے ساتھ اسٹریمنگ نافذ کرنا

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
    streaming=True
)

# Stream the response
for chunk in llm.stream("Write a short story about a robot learning to code"):
    print(chunk.content, end="", flush=True)
```

**اسٹریم کرنے کے فائدے:**
- **دکھاتا ہے** مواد کو بنتے ہوئے—اب مزید بے چینی سے انتظار نہیں کرنا پڑتا!
- **بناتا ہے** صارفین کو محسوس ہوتا ہے کہ واقعی کچھ ہو رہا ہے
- **محسوس ہوتا ہے** زیادہ تیز، چاہے حقیقتاً ایسا نہ بھی ہو
- **صارفین کو اجازت دیتا ہے** کہ اے آئی کے ابھی سوچتے ہوئے ہی پڑھنا شروع کر دیں

> 💡 **صارف کے تجربے کا مشورہ**: طویل جوابات کے دوران اسٹریم کرنا واقعی بہترین ثابت ہوتا ہے، مثلاً کوڈ کی وضاحتیں، تخلیقی تحریر یا تفصیلی سبق۔ آپ کے صارفین خالی اسکرین کو تکتے رہنے کے بجائے پیش رفت دیکھ کر خوش ہوں گے!

### 🎯 تعلیمی جائزہ: فریم ورک کے تجریدات کے فوائد

**ذرا رک کر غور کریں**: آپ نے ابھی اے آئی فریم ورک کے تجریدات کی طاقت کا تجربہ کیا ہے۔ جو کچھ آپ نے سیکھا ہے، اس کا پچھلے اسباق کی براہِ راست API کالز سے موازنہ کریں۔

**مختصر خود جائزہ**:
- کیا آپ بتا سکتے ہیں کہ دستی طور پر پیغامات کا ریکارڈ رکھنے کے مقابلے میں LangChain گفتگو کے انتظام کو کیسے آسان بناتا ہے؟
- ان میں کیا فرق ہے `invoke()` اور `stream()` میتھڈز میں، اور آپ ہر ایک کو کب استعمال کریں گے؟
- فریم ورک کا پیغامات کی اقسام کا نظام کوڈ کی تنظیم کو کیسے بہتر بناتا ہے؟

**حقیقی دنیا سے تعلق**: آپ کے سیکھے ہوئے تجرید کے طریقے (پیغامات کی اقسام، اسٹریمنگ انٹرفیس، گفتگو کی یادداشت) ہر بڑی اے آئی ایپلی کیشن میں استعمال ہوتے ہیں—ChatGPT کے انٹرفیس سے لے کر GitHub Copilot کی کوڈ میں معاونت تک۔ آپ وہی آرکیٹیکچرل طریقے سیکھ رہے ہیں جو پیشہ ور اے آئی ڈیولپمنٹ ٹیمیں استعمال کرتی ہیں۔

**چیلنج سوال**: آپ مختلف اے آئی ماڈل فراہم کنندگان کے لیے فریم ورک کا ایسا تجرید کیسے بنائیں گے (OpenAI، Anthropic، Google) جو ایک ہی انٹرفیس کے ساتھ کام کرے؟ فوائد اور سمجھوتوں پر غور کریں۔

## پرامپٹ ٹیمپلیٹس

پرامپٹ ٹیمپلیٹس کلاسیکی خطابت میں استعمال ہونے والی بیانیہ ساختوں کی طرح کام کرتے ہیں—سوچیں کہ کس طرح سیسیرو مختلف سامعین کے لیے اپنی تقریر کا انداز ڈھالتا، مگر قائل کرنے کی وہی ساخت برقرار رکھتا تھا۔ ان کی مدد سے آپ ایسے دوبارہ استعمال کے قابل پرامپٹس بناتے ہیں جن میں ہر چیز ازسرِنو لکھے بغیر معلومات کے مختلف حصے بدلے جا سکتے ہیں۔ ٹیمپلیٹ ترتیب دینے کے بعد، آپ کو صرف ویری ایبلز میں اپنی مطلوبہ قدریں بھرنی ہوتی ہیں۔

### دوبارہ استعمال کے قابل پرامپٹس بنانا

```python
from langchain_core.prompts import ChatPromptTemplate

# Define a template for code explanations
template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert programming instructor. Explain concepts clearly with examples."),
    ("human", "Explain {concept} in {language} with a practical example for {skill_level} developers")
])

# Use the template with different values
questions = [
    {"concept": "functions", "language": "JavaScript", "skill_level": "beginner"},
    {"concept": "classes", "language": "Python", "skill_level": "intermediate"},
    {"concept": "async/await", "language": "JavaScript", "skill_level": "advanced"}
]

for question in questions:
    prompt = template.format_messages(**question)
    response = llm.invoke(prompt)
    print(f"Topic: {question['concept']}\n{response.content}\n---\n")
```

**ٹیمپلیٹس کا استعمال آپ کو کیوں پسند آئے گا:**
- **برقرار رکھتا ہے** آپ کی پوری ایپ میں پرامپٹس کو یکساں
- **اب مزید نہیں** الجھی ہوئی اسٹرنگ جوڑنا—بس صاف اور سادہ ویری ایبلز
- **آپ کا اے آئی** متوقع انداز میں کام کرتا ہے کیونکہ ساخت یکساں رہتی ہے
- **تبدیلیاں کرنا** بہت آسان ہے—ٹیمپلیٹ ایک بار بدلیں، اور وہ ہر جگہ درست ہو جائے گا

## منظم آؤٹ پٹ

کیا آپ کبھی غیر منظم متن کی صورت میں ملنے والے AI جوابات کو سمجھنے کی کوشش کرتے ہوئے جھنجھلاہٹ محسوس کرتے ہیں؟ منظم آؤٹ پٹ ایسا ہے جیسے آپ اپنے AI کو وہ منظم طریقۂ کار سکھا رہے ہوں جو Linnaeus نے حیاتیاتی درجہ بندی کے لیے اپنایا تھا—منظم، قابلِ پیش گوئی، اور استعمال میں آسان۔ آپ JSON، مخصوص ڈیٹا اسٹرکچرز، یا اپنی ضرورت کے مطابق کوئی بھی فارمیٹ مانگ سکتے ہیں۔

### آؤٹ پٹ کے اسکیما کی تعریف

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class CodeReview(BaseModel):
    score: int = Field(description="Code quality score from 1-10")
    strengths: list[str] = Field(description="List of code strengths")
    improvements: list[str] = Field(description="List of suggested improvements")
    overall_feedback: str = Field(description="Summary feedback")

# Set up the parser
parser = JsonOutputParser(pydantic_object=CodeReview)

# Create prompt with format instructions
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a code reviewer. {format_instructions}"),
    ("human", "Review this code: {code}")
])

# Format the prompt with instructions
chain = prompt | llm | parser

# Get structured response
code_sample = """
def calculate_average(numbers):
    return sum(numbers) / len(numbers)
"""

result = chain.invoke({
    "code": code_sample,
    "format_instructions": parser.get_format_instructions()
})

print(f"Score: {result['score']}")
print(f"Strengths: {', '.join(result['strengths'])}")
```

**منظم آؤٹ پٹ کیوں گیم چینجر ہے:**
- **اب** یہ اندازہ لگانے کی ضرورت نہیں کہ آپ کو کون سا فارمیٹ ملے گا—ہر بار ایک ہی جیسا ہوگا
- **براہِ راست** بغیر اضافی کام کے آپ کے ڈیٹابیسز اور APIs سے جڑ جاتا ہے
- **پکڑتا** عجیب AI جوابات کو، اس سے پہلے کہ وہ آپ کی ایپ کو خراب کریں
- **بناتا** آپ کا کوڈ صاف ستھرا، کیونکہ آپ کو بالکل معلوم ہوتا ہے کہ آپ کس چیز کے ساتھ کام کر رہے ہیں

## ٹول کالنگ

اب ہم سب سے طاقتور خصوصیات میں سے ایک تک پہنچتے ہیں: ٹولز۔ اس طرح آپ اپنے AI کو گفتگو سے آگے عملی صلاحیتیں دیتے ہیں۔ جس طرح قرونِ وسطیٰ کی گلڈز نے مخصوص دستکاریوں کے لیے خصوصی آلات تیار کیے، اسی طرح آپ اپنے AI کو مخصوص کاموں کے آلات دے سکتے ہیں۔ آپ بتاتے ہیں کہ کون سے ٹولز دستیاب ہیں، اور جب کوئی ان سے مطابقت رکھنے والی درخواست کرتا ہے تو آپ کا AI عمل کر سکتا ہے۔ 

### Python استعمال کرنا

آئیے اس طرح کچھ ٹولز شامل کرتے ہیں:

```python
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}
```

تو یہاں کیا ہو رہا ہے؟ ہم ایک ٹول کا خاکہ بنا رہے ہیں جس کا نام ہے `add`. `TypedDict` سے وراثت لے کر اور ان نفیس `Annotated` کی اقسام `a` اور `b`، ہم LLM کو واضح طور پر بتا رہے ہیں کہ یہ ٹول کیا کرتا ہے اور اسے کس چیز کی ضرورت ہے۔ `functions` ڈکشنری ہمارے ٹول باکس کی طرح ہے—یہ ہمارے کوڈ کو بالکل بتاتی ہے کہ AI کے کسی مخصوص ٹول کو استعمال کرنے کا فیصلہ کرنے پر کیا کرنا ہے۔

آئیے اب دیکھتے ہیں کہ اس ٹول کے ساتھ LLM کو کیسے کال کرتے ہیں:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

یہاں ہم کال کرتے ہیں `bind_tools` اپنے `tools` ارے کے ساتھ، اور یوں LLM `llm_with_tools` اب اس ٹول کے بارے میں جانتا ہے۔

اس نئے LLM کو استعمال کرنے کے لیے، ہم درج ذیل کوڈ لکھ سکتے ہیں:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

اب جب ہم کال کرتے ہیں `invoke` اس نئے llm پر، جس کے پاس ٹولز ہیں، تو ممکن ہے کہ پراپرٹی `tool_calls` پُر ہو۔ اگر ایسا ہو، تو شناخت شدہ ہر ٹول میں ایک `name` اور `args` پراپرٹی ہوتی ہے جو بتاتی ہے کہ کون سا ٹول کس دلیل کے ساتھ کال کیا جانا چاہیے۔ مکمل کوڈ کچھ یوں ہے:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

یہ کوڈ چلانے پر آپ کو اس سے ملتا جلتا آؤٹ پٹ نظر آنا چاہیے:

```text
TOOL CALL:  15
CONTENT: 
```

AI نے "What is 3 + 12" کا جائزہ لیا اور اسے `add` ٹول کا کام سمجھا۔ جس طرح ایک ماہر لائبریرین سوال کی نوعیت کے مطابق جانتا ہے کہ کس حوالے سے رجوع کرنا ہے، اسی طرح اس نے ٹول کے نام، تفصیل اور فیلڈ کی وضاحتوں کی بنیاد پر یہ فیصلہ کیا۔ 15 کا نتیجہ ہماری `functions` ڈکشنری کے ٹول چلانے سے حاصل ہوتا ہے:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### ایک زیادہ دلچسپ ٹول جو ویب API کو کال کرتا ہے

اعداد کو جمع کرنا تصور کی وضاحت کرتا ہے، لیکن حقیقی ٹولز عموماً زیادہ پیچیدہ کام کرتے ہیں، مثلاً ویب APIs کو کال کرنا۔ آئیے اپنی مثال کو بڑھا کر AI سے انٹرنیٹ پر مواد حاصل کرواتے ہیں—بالکل اسی طرح جیسے کبھی ٹیلی گراف آپریٹرز دور دراز مقامات کو آپس میں جوڑتے تھے:

```python
class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

query = "Tell me a joke about animals"

# the rest of the code is the same
```

اب اگر آپ یہ کوڈ چلائیں گے تو آپ کو کچھ ایسا جواب ملے گا:

```text
TOOL CALL:  Chuck Norris once rode a nine foot grizzly bear through an automatic car wash, instead of taking a shower.
CONTENT:  
```

```mermaid
flowchart TD
    A[User Query: "Tell me a joke about animals"] --> B[LangChain Analysis]
    B --> C{Tool Available?}
    C -->|Yes| D[Select joke tool]
    C -->|No| E[Generate direct response]
    
    D --> F[Extract Parameters]
    F --> G[Call joke(category="animals")]
    G --> H[API Request to chucknorris.io]
    H --> I[Return joke content]
    I --> J[Display to user]
    
    E --> K[AI-generated response]
    K --> J
    
    subgraph "Tool Definition Layer"
        L[TypedDict Schema]
        M[Function Implementation]
        N[Parameter Validation]
    end
    
    D --> L
    F --> N
    G --> M
```

یہ رہا مکمل کوڈ:

```python
from langchain_openai import ChatOpenAI
import requests
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

tools = [add, joke]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "Tell me a joke about animals"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        # print("TOOL CALL: ", tool)
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

## ایمبیڈنگز اور دستاویزات کی پروسیسنگ

ایمبیڈنگز جدید AI کے خوب صورت ترین حلوں میں سے ایک ہیں۔ تصور کریں کہ آپ متن کے کسی بھی حصے کو ایسے عددی نقاط میں بدل سکتے ہیں جو اس کے معنی کو سمیٹتے ہوں۔ ایمبیڈنگز بالکل یہی کرتی ہیں—وہ متن کو کثیر جہتی فضا میں نقاط میں تبدیل کرتی ہیں، جہاں ملتے جلتے تصورات ایک دوسرے کے قریب جمع ہوتے ہیں۔ یہ خیالات کے لیے ایک محدد نظام جیسا ہے، جو Mendeleev کے جوہری خصوصیات کی بنیاد پر دوری جدول کو منظم کرنے کے طریقے کی یاد دلاتا ہے۔

### ایمبیڈنگز بنانا اور استعمال کرنا

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

# Initialize embeddings
embeddings = OpenAIEmbeddings(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model="text-embedding-3-small"  # the name of an embedding model your provider serves
)

# Load and split documents
loader = TextLoader("documentation.txt")
documents = loader.load()

text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create vector store
vectorstore = FAISS.from_documents(texts, embeddings)

# Perform similarity search
query = "How do I handle user authentication?"
similar_docs = vectorstore.similarity_search(query, k=3)

for doc in similar_docs:
    print(f"Relevant content: {doc.page_content[:200]}...")
```

### مختلف فارمیٹس کے لیے دستاویز لوڈرز

```python
from langchain_community.document_loaders import (
    PyPDFLoader,
    CSVLoader,
    JSONLoader,
    WebBaseLoader
)

# Load different document types
pdf_loader = PyPDFLoader("manual.pdf")
csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("config.json")
web_loader = WebBaseLoader("https://example.com/docs")

# Process all documents
all_documents = []
for loader in [pdf_loader, csv_loader, json_loader, web_loader]:
    docs = loader.load()
    all_documents.extend(docs)
```

**ایمبیڈنگز سے آپ کیا کر سکتے ہیں:**
- **بنائیں** ایسی تلاش جو صرف کلیدی الفاظ ملانے کے بجائے حقیقتاً سمجھے کہ آپ کا مطلب کیا ہے
- **بنائیں** ایسا AI جو آپ کی دستاویزات کے بارے میں سوالات کے جواب دے سکے
- **بنائیں** تجویزی نظام جو واقعی متعلقہ مواد تجویز کریں
- **خودکار طور پر** اپنے مواد کو منظم اور زمرہ بند کریں

```mermaid
flowchart LR
    A[Documents] --> B[Text Splitter]
    B --> C[Create Embeddings]
    C --> D[Vector Store]
    
    E[User Query] --> F[Query Embedding]
    F --> G[Similarity Search]
    G --> D
    D --> H[Relevant Documents]
    H --> I[AI Response]
    
    subgraph "Vector Space"
        J[Document A: [0.1, 0.8, 0.3...]]
        K[Document B: [0.2, 0.7, 0.4...]]
        L[Query: [0.15, 0.75, 0.35...]]
    end
    
    C --> J
    C --> K
    F --> L
    G --> J
    G --> K
```

## ایک مکمل AI ایپلیکیشن بنانا

اب ہم آپ کے سیکھے ہوئے تمام مواد کو ایک جامع ایپلیکیشن میں یکجا کریں گے—ایک کوڈنگ اسسٹنٹ جو سوالات کے جواب دے سکے، ٹولز استعمال کرے، اور گفتگو کی یادداشت برقرار رکھے۔ جس طرح پرنٹنگ پریس نے موجودہ ٹیکنالوجیز کو یکجا کیا تھا (متحرک حروف، سیاہی، کاغذ، اور دباؤ) اور انہیں ایک انقلابی چیز میں بدل دیا تھا، اسی طرح ہم اپنے AI اجزا کو ملا کر کوئی عملی اور مفید چیز بنائیں گے۔

### مکمل ایپلیکیشن کی مثال

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_community.vectorstores import FAISS
from typing_extensions import Annotated, TypedDict
import os
import requests

class CodingAssistant:
    def __init__(self):
        self.llm = ChatOpenAI(
            api_key=os.environ["LLM_API_KEY"],
            base_url=os.environ["LLM_BASE_URL"],
            model=os.environ["LLM_MODEL"]
        )
        
        self.conversation_history = [
            SystemMessage(content="""You are an expert coding assistant. 
            Help users learn programming concepts, debug code, and write better software.
            Use tools when needed and maintain a helpful, encouraging tone.""")
        ]
        
        # Define tools
        self.setup_tools()
    
    def setup_tools(self):
        class web_search(TypedDict):
            """Search for programming documentation or examples."""
            query: Annotated[str, "Search query for programming help"]
        
        class code_formatter(TypedDict):
            """Format and validate code snippets."""
            code: Annotated[str, "Code to format"]
            language: Annotated[str, "Programming language"]
        
        self.tools = [web_search, code_formatter]
        self.llm_with_tools = self.llm.bind_tools(self.tools)
    
    def chat(self, user_input: str):
        # Add user message to conversation
        self.conversation_history.append(HumanMessage(content=user_input))
        
        # Get AI response
        response = self.llm_with_tools.invoke(self.conversation_history)
        
        # Handle tool calls if any
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_result = self.execute_tool(tool_call)
                print(f"🔧 Tool used: {tool_call['name']}")
                print(f"📊 Result: {tool_result}")
        
        # Add AI response to conversation
        self.conversation_history.append(response)
        
        return response.content
    
    def execute_tool(self, tool_call):
        tool_name = tool_call['name']
        args = tool_call['args']
        
        if tool_name == 'web_search':
            return f"Found documentation for: {args['query']}"
        elif tool_name == 'code_formatter':
            return f"Formatted {args['language']} code: {args['code'][:50]}..."
        
        return "Tool execution completed"

# Usage example
assistant = CodingAssistant()

print("🤖 Coding Assistant Ready! Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() == 'quit':
        break
    
    response = assistant.chat(user_input)
    print(f"🤖 Assistant: {response}\n")
```

**ایپلیکیشن کا آرکیٹیکچر:**

```mermaid
graph TD
    A[User Input] --> B[Coding Assistant]
    B --> C[Conversation Memory]
    B --> D[Tool Detection]
    B --> E[LLM Processing]
    
    D --> F[Web Search Tool]
    D --> G[Code Formatter Tool]
    
    E --> H[Response Generation]
    F --> H
    G --> H
    
    H --> I[User Interface]
    H --> C
```

**ہماری نافذ کردہ اہم خصوصیات:**
- **یاد رکھتا ہے** سیاق و سباق کے تسلسل کے لیے آپ کی پوری گفتگو
- **عمل کرتا ہے** صرف گفتگو نہیں، بلکہ ٹول کالنگ کے ذریعے
- **اپناتا ہے** قابلِ پیش گوئی تعامل کے انداز
- **خودکار طور پر سنبھالتا ہے** غلطیوں کا انتظام اور پیچیدہ ورک فلو

### 🎯 تدریسی جائزہ: پروڈکشن AI آرکیٹیکچر

**آرکیٹیکچر کی سمجھ**: آپ نے ایک مکمل AI ایپلیکیشن بنائی ہے جو گفتگو کا انتظام، ٹول کالنگ، اور منظم ورک فلو یکجا کرتی ہے۔ یہ پروڈکشن سطح کی AI ایپلیکیشن ڈیولپمنٹ کی مثال ہے۔

**مہارت حاصل کیے گئے اہم تصورات**:
- **کلاس پر مبنی آرکیٹیکچر**: منظم اور قابلِ نگہداشت AI ایپلیکیشن اسٹرکچر
- **ٹول انٹیگریشن**: گفتگو سے آگے کی حسبِ ضرورت فعالیت
- **میموری کا انتظام**: گفتگو کا مستقل سیاق و سباق
- **غلطیوں کا انتظام**: مضبوط ایپلیکیشن رویہ

**صنعت سے تعلق**: آپ کے نافذ کردہ آرکیٹیکچر کے طریقے (گفتگو کی کلاسز، ٹول سسٹمز، میموری کا انتظام) وہی طریقے ہیں جو Slack کے AI اسسٹنٹ، GitHub Copilot، اور Microsoft Copilot جیسی انٹرپرائز AI ایپلیکیشنز میں استعمال ہوتے ہیں۔ آپ پیشہ ورانہ معیار کی آرکیٹیکچرل سوچ کے ساتھ کام کر رہے ہیں۔

**غور و فکر کا سوال**: آپ اس ایپلیکیشن کو متعدد صارفین، مستقل اسٹوریج، یا بیرونی ڈیٹابیسز کے ساتھ انٹیگریشن سنبھالنے کے لیے کیسے بڑھائیں گے؟ اسکیل ایبلٹی اور اسٹیٹ مینجمنٹ کے مسائل پر غور کریں۔

## اسائنمنٹ: اپنا AI سے چلنے والا مطالعے کا اسسٹنٹ بنائیں

**مقصد**: ایک ایسی AI ایپلیکیشن بنائیں جو وضاحتیں، کوڈ کی مثالیں، اور انٹرایکٹو کوئزز فراہم کر کے طلبہ کو پروگرامنگ کے تصورات سیکھنے میں مدد دے۔

### ضروریات

**بنیادی خصوصیات (لازمی):**
1. **گفتگو کا انٹرفیس**: ایسا چیٹ سسٹم بنائیں جو متعدد سوالات کے دوران سیاق و سباق برقرار رکھے
2. **تعلیمی ٹولز**: سیکھنے میں مدد کے لیے کم از کم دو ٹولز بنائیں:
   - کوڈ کی وضاحت کرنے والا ٹول
   - تصورات پر کوئز بنانے والا ٹول
3. **ذاتی نوعیت کی تعلیم**: مختلف مہارت کی سطحوں کے مطابق جوابات ڈھالنے کے لیے system messages استعمال کریں
4. **جواب کی فارمیٹنگ**: کوئز کے سوالات کے لیے منظم آؤٹ پٹ نافذ کریں

### نفاذ کے مراحل

**مرحلہ 1: اپنا ماحول سیٹ اپ کریں**
```bash
pip install langchain langchain-openai
```

پھر سیٹ کریں `LLM_BASE_URL`, `LLM_API_KEY` اور `LLM_MODEL` جیسا کہ اس میں بتایا گیا ہے [AI ماڈل سے کنکشن قائم کرنا](#connecting-to-an-ai-model).

**مرحلہ 2: چیٹ کی بنیادی فعالیت**
- ایک `StudyAssistant` کلاس بنائیں
- گفتگو کی میموری نافذ کریں
- تعلیمی معاونت کے لیے شخصیت کی ترتیب شامل کریں

**مرحلہ 3: تعلیمی ٹولز شامل کریں**
- **کوڈ کی وضاحت کرنے والا**: کوڈ کو قابلِ فہم حصوں میں توڑ کر سمجھاتا ہے
- **کوئز بنانے والا**: پروگرامنگ کے تصورات کے بارے میں سوالات بناتا ہے
- **پیش رفت کا ٹریکر**: پڑھائے گئے موضوعات کا ریکارڈ رکھتا ہے

**مرحلہ 4: بہتر خصوصیات (اختیاری)**
- بہتر صارف تجربے کے لیے اسٹریمنگ جوابات نافذ کریں
- کورس کے مواد کو شامل کرنے کے لیے دستاویز لوڈنگ شامل کریں
- مماثلت کی بنیاد پر مواد کی بازیافت کے لیے ایمبیڈنگز بنائیں

### جانچ کے معیار

| خصوصیت | بہترین (4) | اچھا (3) | اطمینان بخش (2) | مزید کام درکار ہے (1) |
|---------|---------------|----------|------------------|----------------|
| **گفتگو کا بہاؤ** | قدرتی، سیاق و سباق سے آگاہ جوابات | سیاق و سباق اچھی طرح برقرار رکھتا ہے | بنیادی گفتگو | بات چیت کے درمیان کوئی میموری نہیں |
| **ٹول انٹیگریشن** | متعدد مفید ٹولز جو بلا رکاوٹ کام کریں | 2 یا اس سے زیادہ ٹولز درست طور پر نافذ کیے گئے | 1 یا 2 بنیادی ٹولز | ٹولز کام نہیں کرتے |
| **کوڈ کا معیار** | صاف، اچھی طرح دستاویزی، اور غلطیوں کے انتظام کے ساتھ | اچھی ساخت، کچھ دستاویزات کے ساتھ | بنیادی فعالیت کام کرتی ہے | خراب ساخت، غلطیوں کا کوئی انتظام نہیں |
| **تعلیمی قدر** | سیکھنے کے لیے واقعی مددگار اور ضرورت کے مطابق ڈھلنے والا | سیکھنے میں اچھی معاونت | بنیادی وضاحتیں | تعلیمی فائدہ محدود |

### نمونہ کوڈ کی ساخت

```python
class StudyAssistant:
    def __init__(self, skill_level="beginner"):
        # Initialize LLM, tools, and conversation memory
        pass
    
    def explain_code(self, code, language):
        # Tool: Explain how code works
        pass
    
    def generate_quiz(self, topic, difficulty):
        # Tool: Create practice questions
        pass
    
    def chat(self, user_input):
        # Main conversation interface
        pass

# Example usage
assistant = StudyAssistant(skill_level="intermediate")
response = assistant.chat("Explain how Python functions work")
```

**اضافی چیلنجز:**
- آواز کے ذریعے اِن پٹ شامل کریں/آؤٹ پٹ کی صلاحیتیں
- Streamlit یا Flask استعمال کرتے ہوئے ویب انٹرفیس نافذ کریں
- ایمبیڈنگز کے ذریعے کورس کے مواد سے علمی بنیاد بنائیں
- پیش رفت کی نگرانی اور ذاتی نوعیت کے تعلیمی راستے شامل کریں

## 📈 AI فریم ورک ڈیولپمنٹ میں آپ کی مہارت کا سفر

```mermaid
timeline
    title Production AI Framework Development Journey
    
    section Framework Foundations
        Understanding Abstractions
            : Master framework vs API decisions
            : Learn LangChain core concepts
            : Implement message type systems
        
        Basic Integration
            : Connect to AI providers
            : Handle authentication
            : Manage configuration
    
    section Conversation Systems
        Memory Management
            : Build conversation history
            : Implement context tracking
            : Handle session persistence
        
        Advanced Interactions
            : Master streaming responses
            : Create prompt templates
            : Implement structured output
    
    section Tool Integration
        Custom Tool Development
            : Design tool schemas
            : Implement function calling
            : Handle external APIs
        
        Workflow Automation
            : Chain multiple tools
            : Create decision trees
            : Build agent behaviors
    
    section Production Applications
        Complete System Architecture
            : Combine all framework features
            : Implement error boundaries
            : Create maintainable code
        
        Enterprise Readiness
            : Handle scalability concerns
            : Implement monitoring
            : Build deployment strategies
```

**🎓 گریجویشن کا سنگِ میل**: آپ نے جدید AI ایپلیکیشنز کو طاقت دینے والے انہی ٹولز اور طریقوں سے AI فریم ورک ڈیولپمنٹ میں کامیابی سے مہارت حاصل کر لی ہے۔ یہ مہارتیں AI ایپلیکیشن ڈیولپمنٹ کے جدید ترین شعبے کی نمائندگی کرتی ہیں اور آپ کو انٹرپرائز معیار کے ذہین سسٹمز بنانے کے لیے تیار کرتی ہیں۔

**🔄 اگلی سطح کی صلاحیتیں**:
- جدید AI آرکیٹیکچرز دریافت کرنے کے لیے تیار (ایجنٹس، ملٹی ایجنٹ سسٹمز)
- ویکٹر ڈیٹابیسز کے ساتھ RAG سسٹمز بنانے کے لیے تیار
- ملٹی موڈل AI ایپلیکیشنز بنانے کے قابل
- AI ایپلیکیشنز کو اسکیل اور بہتر بنانے کی بنیاد تیار

## خلاصہ

🎉 اب آپ AI فریم ورک ڈیولپمنٹ کی بنیادی باتوں میں مہارت حاصل کر چکے ہیں اور LangChain استعمال کرتے ہوئے جدید AI ایپلیکیشنز بنانا سیکھ چکے ہیں۔ ایک جامع شاگردی مکمل کرنے کی طرح، آپ نے مہارتوں کا ایک بھرپور ذخیرہ حاصل کیا ہے۔ آئیے جائزہ لیتے ہیں کہ آپ نے کیا کچھ سیکھا ہے۔

### آپ نے کیا سیکھا

**فریم ورک کے بنیادی تصورات:**
- **فریم ورک کے فوائد**: یہ سمجھنا کہ براہِ راست API کالز کے بجائے فریم ورک کب منتخب کرنے چاہییں
- **LangChain کی بنیادی باتیں**: AI ماڈل کنکشنز سیٹ اپ اور ترتیب دینا
- **پیغامات کی اقسام**: استعمال کرنا `SystemMessage`, `HumanMessage`، اور `AIMessage` منظم گفتگو کے لیے

**جدید خصوصیات:**
- **ٹول کالنگ**: AI کی صلاحیتیں بڑھانے کے لیے حسبِ ضرورت ٹولز بنانا اور انٹیگریٹ کرنا
- **گفتگو کی میموری**: گفتگو کے متعدد ادوار میں سیاق و سباق برقرار رکھنا
- **اسٹریمنگ جوابات**: جوابات کی حقیقی وقت میں ترسیل نافذ کرنا
- **پرامپٹ ٹیمپلیٹس**: دوبارہ استعمال کے قابل، متحرک پرامپٹس بنانا
- **منظم آؤٹ پٹ**: AI کے مستقل اور قابلِ تجزیہ جوابات یقینی بنانا
- **ایمبیڈنگز**: معنوی تلاش اور دستاویز پروسیسنگ کی صلاحیتیں بنانا

**عملی ایپلیکیشنز:**
- **مکمل ایپس بنانا**: پروڈکشن کے لیے تیار ایپلیکیشنز میں متعدد خصوصیات کو یکجا کرنا
- **غلطیوں کا انتظام**: مضبوط غلطی کے انتظام اور توثیق کو نافذ کرنا
- **ٹول انٹیگریشن**: AI کی صلاحیتیں بڑھانے والے حسبِ ضرورت ٹولز بنانا

### اہم نکات

> 🎯 **یاد رکھیں**: LangChain جیسے AI فریم ورکس بنیادی طور پر پیچیدگی چھپانے والے، خصوصیات سے بھرپور بہترین ساتھی ہیں۔ جب آپ کو گفتگو کی میموری، ٹول کالنگ، یا اپنی سمجھ بوجھ کھوئے بغیر متعدد AI ماڈلز کے ساتھ کام کرنے کی ضرورت ہو تو یہ بہترین ہیں۔

**AI انٹیگریشن کے لیے فیصلہ سازی کا فریم ورک:**

```mermaid
flowchart TD
    A[AI Integration Need] --> B{Simple single query?}
    B -->|Yes| C[Direct API calls]
    B -->|No| D{Need conversation memory?}
    D -->|No| E[SDK Integration]
    D -->|Yes| F{Need tools or complex features?}
    F -->|No| G[Framework with basic setup]
    F -->|Yes| H[Full framework implementation]
    
    C --> I[HTTP requests, minimal dependencies]
    E --> J[Provider SDK, model-specific]
    G --> K[LangChain basic chat]
    H --> L[LangChain with tools, memory, agents]
```

### اب آگے کیا کریں؟

**ابھی بنانا شروع کریں:**
- یہ تصورات لیں اور کوئی ایسی چیز بنائیں جو آپ کو پرجوش کرے!
- LangChain کے ذریعے مختلف AI ماڈلز کے ساتھ تجربہ کریں—یہ AI ماڈلز کے کھیل کے میدان جیسا ہے
- ایسے ٹولز بنائیں جو آپ کے کام یا منصوبوں میں درپیش حقیقی مسائل حل کریں

**اگلی سطح کے لیے تیار ہیں؟?**
- **AI ایجنٹس**: ایسے AI سسٹمز بنائیں جو خود پیچیدہ کاموں کی منصوبہ بندی اور انہیں انجام دے سکیں
- **RAG (بازیافت سے تقویت یافتہ تخلیق)**: انتہائی طاقتور ایپلیکیشنز کے لیے AI کو اپنے علمی ذخیروں کے ساتھ جوڑیں
- **ملٹی موڈل AI**: متن، تصاویر، اور آڈیو کو ایک ساتھ استعمال کریں—امکانات کی کوئی حد نہیں!
- **پروڈکشن میں تعیناتی**: اپنی AI ایپس کو اسکیل کرنا اور حقیقی دنیا میں ان کی نگرانی کرنا سیکھیں

**کمیونٹی میں شامل ہوں:**
- LangChain کمیونٹی نئی معلومات سے باخبر رہنے اور بہترین طریقے سیکھنے کے لیے شاندار ہے
- Microsoft Foundry کا ماڈل کیٹلاگ آپ کو جدید ترین AI ماڈلز تک رسائی دیتا ہے، اور Ollama آپ کو مفت میں مقامی طور پر تجربہ کرنے دیتا ہے
- مختلف استعمال کے طریقوں کے ساتھ مشق جاری رکھیں—ہر منصوبہ آپ کو کچھ نیا سکھائے گا

اب آپ کے پاس ایسی ذہین، گفتگو کرنے والی ایپلیکیشنز بنانے کا علم ہے جو لوگوں کو حقیقی مسائل حل کرنے میں مدد دے سکتی ہیں۔ نشاۃِ ثانیہ کے ان کاریگروں کی طرح جنہوں نے فنکارانہ بصیرت کو تکنیکی مہارت کے ساتھ یکجا کیا، اب آپ AI کی صلاحیتوں کو عملی ایپلیکیشن کے ساتھ ملا سکتے ہیں۔ سوال یہ ہے: آپ کیا بنائیں گے؟ 🚀

## GitHub Copilot Agent چیلنج 🚀

درج ذیل چیلنج مکمل کرنے کے لیے Agent موڈ استعمال کریں:

**تفصیل:** ایک جدید AI سے چلنے والا کوڈ ریویو اسسٹنٹ بنائیں جو کوڈ جمع کرانے پر جامع رائے دینے کے لیے LangChain کی متعدد خصوصیات، بشمول ٹول کالنگ، منظم آؤٹ پٹ، اور گفتگو کی میموری، یکجا کرے۔

**پرامپٹ:** ایک CodeReviewAssistant کلاس بنائیں جو یہ خصوصیات نافذ کرے:
1. کوڈ کی پیچیدگی کا تجزیہ کرنے اور بہتری کی تجاویز دینے والا ٹول
2. بہترین طریقوں کے مطابق کوڈ کی جانچ کرنے والا ٹول
3. جائزے کی یکساں ساخت کے لیے Pydantic ماڈلز استعمال کرتے ہوئے منظم آؤٹ پٹ
4. جائزے کے سیشنز کا ریکارڈ رکھنے کے لیے گفتگو کی میموری
5. ایک مرکزی چیٹ انٹرفیس جو کوڈ جمع کرانے کو سنبھال سکے اور تفصیلی، قابلِ عمل رائے دے سکے

اسسٹنٹ کو متعدد پروگرامنگ زبانوں میں کوڈ کا جائزہ لینے، ایک سیشن میں کوڈ کی متعدد جمع آوریوں کے دوران سیاق و سباق برقرار رکھنے، اور خلاصہ اسکورز کے ساتھ بہتری کے لیے تفصیلی تجاویز دینے کے قابل ہونا چاہیے۔

مزید جانیں [ایجنٹ موڈ](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) یہاں۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->