# برنامهٔ آزمون

این آزمون‌ها، آزمون‌های پیش و پس از درسِ برنامهٔ آموزشی توسعهٔ وب در https://aka.ms/webdev-beginners

## افزودن مجموعهٔ آزمون ترجمه‌شده

برای افزودن ترجمهٔ آزمون، ساختارهای آزمونِ متناظر را در `src/assets/locales` پوشه ایجاد کنید. آزمون‌های مرجع در `src/assets/locales/en.json`قرار دارند. آزمون‌ها به چند گروه تقسیم شده‌اند. شماره‌گذاری را با بخش درست آزمون هماهنگ کنید. این برنامهٔ آموزشی در مجموع ۴۸ آزمون دارد که از ۱ شماره‌گذاری شده‌اند و هر آزمون دقیقاً ۳ پرسش دارد که یکی از آن‌ها پاسخ درست است.

  
<details>
<summary>ساختار فایل ترجمه به این شکل است:</summary>

```
[
    {
        "title": "A title",
        "complete": "A complete button title",
        "error": "An error message upon selecting the wrong answer",
        "quizzes": [
            {
                "id": 1,
                "title": "Title",
                "quiz": [
                    {
                        "questionText": "The question asked",
                        "answerOptions": [
                            {
                                "answerText": "Option 1 title",
                                "isCorrect": "true"
                            },
                            {
                                "answerText": "Option 2 title",
                                "isCorrect": "false"
                            }
                        ]
                    }
                ]
            }
        ]
    }
]
```
</details>

> بنویسید `isCorrect` به‌صورت رشته `"true"` یا `"false"`، مانند `en.json`. برنامه آن را با رشتهٔ `"true"`.

نام فایل را بر اساس زبان مرورگر انتخاب کنید (برای نمونه، `fr.json` یا `pt-BR.json`). [بارگذار زبان](../../../quiz-app/src/assets/locales/index.js) فایل‌های JSON را هنگام ساخت شناسایی می‌کند. فقط فایلِ منطبق را دریافت می‌کند؛ ابتدا برچسب کامل زبان، سپس خود زبان را بررسی می‌کند و در نهایت به انگلیسی برمی‌گردد. متن آزمون‌های فارسی راست‌به‌چپ است؛ جهت ناوبری انگلیسی مستقل از آن باقی می‌ماند.

## اجرای محلی برنامهٔ آزمون

### پیش‌نیازها

- [Node.js](https://nodejs.org/) 26 (نسخهٔ فعلی Active LTS) یا جدیدتر، و [Git](https://git-scm.com/)

### نصب و راه‌اندازی

1. از ریشهٔ نسخهٔ محلی دوره‌تان به پوشهٔ برنامهٔ آزمون بروید:

   ```bash
   cd quiz-app
   ```

1. بسته‌ها و وابستگی‌های npm را نصب کنید

   ```bash
   npm ci
   ```

### ساخت برنامه

1. برای ساخت راهکار، اجرا کنید:

   ```bash
   npm run build
   ```

### اجرای برنامه

1. برای اجرای راهکار، اجرا کنید:

    ```bash
    npm run dev
    ```

### [Optional] بررسی سبک کد

1. برای اطمینان از بررسی سبک کد، اجرا کنید:

    ```bash
    npm run lint
    ```

## استقرار برنامهٔ آزمون در Azure 

### پیش‌نیازها
- اشتراک Azure. برای ثبت‌نام رایگان [اینجا](https://aka.ms/azure-free).

    _برآورد هزینهٔ استقرار این quiz-app: رایگان_

[![استقرار در Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

پس از ورود به Azure از طریق پیوند بالا، یک اشتراک و گروه منابع انتخاب کنید و سپس:

- جزئیات Static Web App: نامی وارد کنید و یک طرح میزبانی انتخاب کنید
- ورود به GitHub: منبع استقرار را GitHub انتخاب کنید، سپس وارد شوید و فیلدهای لازم فرم را پر کنید:
    - *سازمان* – سازمان خود را انتخاب کنید.
    - *مخزن* – مخزن برنامهٔ درسی Web Dev for Beginners را انتخاب کنید. 
    - *شاخه* - یک شاخه انتخاب کنید (main) 
- تنظیمات پیش‌فرض ساخت: Azure Static Web Apps از الگوریتمی برای تشخیص چارچوب استفاده‌شده در برنامهٔ شما بهره می‌برد. 
    - *مکان برنامه* - ./quiz-app
    - *مکان API* -
    - *مکان خروجی* - dist
- استقرار: روی «Review + Create» و سپس «Create» کلیک کنید

    پس از استقرار، یک فایل گردش‌کار در پوشهٔ *.github* مخزن شما ایجاد می‌شود. این فایل گردش‌کار شامل دستورالعمل‌هایی دربارهٔ رویدادهایی است که باعث استقرار دوبارهٔ برنامه در Azure می‌شوند؛ برای مثال، _یک **push** در شاخهٔ **main**_ و غیره.

    <details>
    <summary>نمونهٔ فایل گردش‌کار</summary>

    در اینجا نمونه‌ای از ظاهر احتمالی فایل گردش‌کار GitHub Actions آمده است. Azure فایل واقعی را تولید می‌کند، بنابراین نام‌ها و نسخه‌ها ممکن است متفاوت باشند.

    ```yaml
    name: Azure Static Web Apps CI/CD

    on:
      push:
        branches:
          - main
      pull_request:
        types: [opened, synchronize, reopened, closed]
        branches:
          - main

    jobs:
      build_and_deploy_job:
        runs-on: ubuntu-latest
        name: Build and Deploy Job
        steps:
          - uses: actions/checkout@v7
          - name: Build And Deploy
            id: builddeploy
            uses: Azure/static-web-apps-deploy@v1
            with:
              azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
              repo_token: ${{ secrets.GITHUB_TOKEN }}
              action: "upload"
              app_location: "quiz-app" # App source code path
              api_location: "" # API source code path - optional
              output_location: "dist" # Built app content directory - optional
    ```

    </details>

- پس از استقرار: پس از تکمیل استقرار، روی «Go to Deployment» و سپس «View app in browser» کلیک کنید.

پس از آنکه گردش‌کار (workflow) GitHub Action شما با موفقیت اجرا شد، صفحهٔ زنده را تازه‌سازی کنید تا برنامه‌تان را ببینید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->