# اجرای نمونه‌های چارچوب هوش مصنوعی

برنامه‌های تکمیل‌شده در [`code/python`](../../../../10-ai-framework-project/code/python) قرار دارند. از Python 3.12 یا نسخه‌های جدیدتر استفاده کنید. از ریشهٔ مخزن، با `python3 -m venv .venv` در macOS/Linux یا `py -3 -m venv .venv` در Windows یک محیط مجازی بسازید. آن را با `source .venv/bin/activate` در macOS/Linux، `.\.venv\Scripts\Activate.ps1` در PowerShell یا `.venv\Scripts\activate.bat` در Command Prompt فعال کنید.

کتابخانه‌های موردنیاز این نمونه‌ها را با `python -m pip install langchain-openai requests` نصب کنید. نمونهٔ اول یک پرسش می‌فرستد، نمونهٔ دوم سابقهٔ گفتگو را می‌فرستد و نمونهٔ سوم به یک مدل اجازه می‌دهد تابعی را انتخاب کند.

## تمرین بدون مدل

در یک ترمینال در ریشهٔ مخزن، با استفاده از محیط فعال‌شده `python tests/python/fake_llm.py --port 5099` را اجرا کنید. این سرور تمرینی محلی، پیام شما را بازمی‌گرداند؛ پاسخ تولید نمی‌کند، گفتگوها را به خاطر نمی‌سپارد و تصمیم نمی‌گیرد کدام ابزار را فراخوانی کند. نیازی به حساب کاربری، دانلود مدل یا سخت‌افزار ویژه نیست.

در ترمینالی دیگر، همان محیط را فعال کنید. متغیرهای زیر را در **همین ترمینال دوم** تنظیم کنید:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` فقط یک جایگزین نمونه است و محرمانه نیست. از ریشهٔ مخزن، اجرا کنید:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

فرمان اول `Echo: What is the capital of France` را چاپ می‌کند. فرمان دوم دو پیام را به‌ترتیب می‌فرستد. همچنین می‌توانید از همان سه مقدار در [فایل `.env` بخش پشتیبان گفتگو](../../9-chat-project/solution/backend/python/README.md) استفاده کنید. پس از پایان کار، با Ctrl+C سرور تمرینی را متوقف کنید.

## مدل واقعی را امتحان کنید

برای جایگزینی سه مقدار تمرینی، از [تنظیم مدل در درس](../README.md#connecting-to-an-ai-model) استفاده کنید. با مدلی که از فراخوانی ابزار پشتیبانی می‌کند، `python 10-ai-framework-project/code/python/app-tools.py` را اجرا کنید. ابزار جوک آن نیز به اتصال اینترنت نیاز دارد. برای آزمایش شاخهٔ ابزار بدون فراخوانی یک مدل واقعی، [دستورالعمل‌های آزمون پایتون شبیه‌سازی‌شده](../../tests/README.md) را دنبال کنید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->