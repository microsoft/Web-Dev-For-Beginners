# اے آئی فریم ورک کی مثالیں چلائیں

مکمل پروگرام [`code/python`](../../../../10-ai-framework-project/code/python) میں ہیں۔ Python 3.12 یا اس سے نیا ورژن استعمال کریں۔ ریپوزٹری کی جڑ سے، macOS/Linux پر `python3 -m venv .venv` یا Windows پر `py -3 -m venv .venv` کے ذریعے ورچوئل ماحول بنائیں۔ اسے macOS/Linux پر `source .venv/bin/activate`، PowerShell میں `.\.venv\Scripts\Activate.ps1`، یا Command Prompt میں `.venv\Scripts\activate.bat` کے ذریعے فعال کریں۔

ان مثالوں کے لیے لائبریریاں `python -m pip install langchain-openai requests` کے ذریعے انسٹال کریں۔ پہلی مثال ایک سوال بھیجتی ہے، دوسری گفتگو کی سابقہ تاریخ بھیجتی ہے، اور تیسری مثال ماڈل کو ایک فنکشن منتخب کرنے دیتی ہے۔

## ماڈل کے بغیر مشق کریں

ریپوزٹری کی جڑ پر موجود ایک ٹرمینل میں، فعال ماحول استعمال کرتے ہوئے `python tests/python/fake_llm.py --port 5099` چلائیں۔ یہ مقامی مشقی سرور آپ کے پیغام کو واپس بھیجتا ہے؛ یہ جواب نہیں بناتا، گفتگو یاد نہیں رکھتا اور یہ فیصلہ نہیں کرتا کہ کون سا ٹول چلانا ہے۔ کسی اکاؤنٹ، ماڈل ڈاؤن لوڈ یا خصوصی ہارڈویئر کی ضرورت نہیں۔

دوسرے ٹرمینل میں، وہی ماحول فعال کریں۔ **اسی دوسرے ٹرمینل** میں درج ذیل متغیرات سیٹ کریں:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` محض ایک جگہ رکھنے والی قدر ہے، راز نہیں۔ ریپوزٹری کی جڑ سے یہ چلائیں:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

پہلی کمانڈ `Echo: What is the capital of France` دکھاتی ہے۔ دوسری کمانڈ دو پیغامات یکے بعد دیگرے بھیجتی ہے۔ آپ [چیٹ بیک اینڈ کی `.env` فائل](../../9-chat-project/solution/backend/python/README.md) میں بھی یہی تین قدریں استعمال کر سکتے ہیں۔ کام مکمل ہونے پر Ctrl+C دبا کر مشقی سرور روک دیں۔

## ایک حقیقی ماڈل آزمائیں

مشق کی تین قدروں کی جگہ دوسری قدریں استعمال کرنے کے لیے [سبق میں ماڈل کی ترتیب](../README.md#connecting-to-an-ai-model) دیکھیں۔ ٹول کالنگ کی حمایت کرنے والے ماڈل کے ساتھ `python 10-ai-framework-project/code/python/app-tools.py` چلائیں۔ اس کے لطیفے والے ٹول کے لیے انٹرنیٹ کنکشن بھی درکار ہے۔ حقیقی ماڈل کو کال کیے بغیر ٹول والی شاخ آزمانے کے لیے [Python کے فرضی ٹیسٹ کی ہدایات](../../tests/README.md) پر عمل کریں۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->