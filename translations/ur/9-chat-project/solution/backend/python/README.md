# کوڈ چلائیں

## سیٹ اپ

Python 3.12 یا اس سے نیا ورژن استعمال کریں۔ اس فولڈر میں ٹرمینل کھولیں اور ورچوئل انوائرمنٹ بنائیں۔ macOS یا Linux پر:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

Windows پر، `py -3 -m venv venv` چلائیں، پھر PowerShell میں `.\venv\Scripts\Activate.ps1` یا Command Prompt میں `venv\Scripts\activate.bat` چلائیں۔

## انحصار انسٹال کریں

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## AI ماڈل فراہم کنندہ منتخب کریں

اس فولڈر میں اپنے فراہم کنندہ کی ترتیبات کے ساتھ `.env` فائل بنائیں۔ ترتیبات حاصل کرنے کا طریقہ جاننے کے لیے [AI ماڈل فراہم کنندہ منتخب کرنا](../../../README.md#choosing-an-ai-model-provider) دیکھیں۔ سبسکرپشن یا ماڈل ڈاؤن لوڈ کیے بغیر فرنٹ اینڈ اور بیک اینڈ آزمانے کے لیے، [مقامی ایکو مشق](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) پر عمل کریں اور اس کی تین مشقی قدروں کے بجائے اپنی قدریں استعمال کریں۔

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (مفت، آپ کے کمپیوٹر پر چلتا ہے):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## API چلائیں

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## API کی جانچ کریں

انٹرایکٹو API دستاویزات یہاں دیکھیں: `http://localhost:5000/docs`

## فرنٹ اینڈ چلائیں

بیک اینڈ کو چلتا رہنے دیں اور دوسرے ٹرمینل میں [فرنٹ اینڈ کی ہدایات](../../frontend/README.md) پر عمل کریں۔ پہلے سے طے شدہ مقامی پورٹس کے ساتھ، آپ کو کسی JavaScript میں ترمیم کرنے کی ضرورت نہیں ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->