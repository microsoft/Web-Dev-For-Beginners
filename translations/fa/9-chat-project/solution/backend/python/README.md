# اجرای کد

## راه‌اندازی

از Python 3.12 یا نسخه‌های جدیدتر استفاده کنید. یک ترمینال در این پوشه باز کنید و یک محیط مجازی بسازید. در macOS یا Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

در Windows، `py -3 -m venv venv` را اجرا کنید، سپس در PowerShell، `.\venv\Scripts\Activate.ps1` یا در Command Prompt، `venv\Scripts\activate.bat` را اجرا کنید.

## نصب وابستگی‌ها

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## انتخاب ارائه‌دهندهٔ مدل هوش مصنوعی

یک فایل `.env` در این پوشه با تنظیمات ارائه‌دهندهٔ خود ایجاد کنید. برای آگاهی از نحوهٔ دریافت آن‌ها، [انتخاب ارائه‌دهندهٔ مدل هوش مصنوعی](../../../README.md#choosing-an-ai-model-provider) را ببینید. برای آزمایش فرانت‌اند و بک‌اند بدون اشتراک یا بارگیری مدل، [تمرین اکو محلی](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) را دنبال کنید و به‌جای آن از سه مقدار تمرینی‌اش استفاده کنید.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (رایگان، روی رایانهٔ شما اجرا می‌شود):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## اجرای API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## آزمایش API

به مستندات تعاملی API در این نشانی مراجعه کنید: `http://localhost:5000/docs`

## اجرای فرانت‌اند

بک‌اند را در حال اجرا نگه دارید و در ترمینالی دیگر، [دستورالعمل‌های فرانت‌اند](../../frontend/README.md) را دنبال کنید. با درگاه‌های محلی پیش‌فرض، نیازی به ویرایش هیچ‌کدام از فایل‌های JavaScript ندارید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->