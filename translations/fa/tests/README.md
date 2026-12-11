# آزمون‌های درس

بررسی‌های خودکار برای هر درس. اینجا قرار دارند، نه در پوشه‌های درس، تا کدی که یادگیرندگان باز می‌کنند از ابزارهای آزمون خالی بماند.

| چه چیزی | ابزار | کجا |
|---|---|---|
| بررسی‌های مرورگر: صفحه بارگیری می‌شود، خطای کنسول وجود ندارد و تعامل اصلی کار می‌کند | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| بک‌اندهای Python با جایگزینی فراخوانی LLM با یک شبیه‌ساز محلی | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| قواعد سبک Markdown که نحوهٔ نمایش صفحه را تغییر می‌دهند | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| پیوندهای بین فایل‌های مخزن | [lychee](https://lychee.cli.rs/) | توسط CI اجرا می‌شود |
| اینکه چه درس‌هایی وجود دارند و CI چگونه آن‌ها را اجرا می‌کند | | `lessons.json` |

[گردش‌کار CI درس‌ها](../../../.github/workflows/lesson-ci.yml) این بررسی‌ها را برای درس‌هایی که تغییر کرده‌اند، با هر درخواست ادغام و برای همهٔ درس‌ها، هر دوشنبه اجرا می‌کند. کار **خلاصهٔ CI** جدولی از موفقیت/شکست هر درس نمایش می‌دهد.

## اجرای آزمون‌ها روی رایانهٔ شما

به [Node.js](https://nodejs.org/) نسخهٔ 26 (نسخهٔ LTS فعلی) و برای درس‌های Python به Python نسخهٔ 3.12 یا جدیدتر نیاز دارید. فرمان‌ها در PowerShell، Command Prompt، macOS Terminal و پوسته‌های Linux کار می‌کنند.

```bash
cd tests
npm ci
npx playwright install chromium
```

بعضی از درس‌ها باید نصب یا ساخته شوند تا آزمون مرورگرشان اجرا شود:

| درس | ابتدا اجرا کنید (از ریشهٔ مخزن) |
|---|---|
| `5-browser-extension` | `npm ci` و `npm run build` در `5-browser-extension/start` و `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` در `7-bank-project/api` |
| `quiz-app` | `npm ci` و `npm run build` در `quiz-app` |
| `memory-game` | `npm ci` و `npm run build` در `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

سپس، از پوشهٔ `tests`:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

درس‌های Python، از ریشهٔ مخزن:

```bash
python -m pytest tests/python -m "not live"
```

برای یک درس، از ریشهٔ مخزن، Markdown را بررسی و پیوندهای محلی را کنترل کنید:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

lychee را از [صفحهٔ انتشارها](https://github.com/lycheeverse/lychee/releases) نصب کنید. کار Docsify همچنین راهنماهای ریشه، الگوهای Markdown گیت‌هاب و این README را بررسی می‌کند؛ ترجمه‌های تولیدشده در این بررسی نمی‌گنجند. آزمون مرورگر، درس‌های اصلی را از نوار کناری باز می‌کند و پیوندهای آزمونک آن‌ها را با ترتیب دوره بررسی می‌کند.

### آزمون‌هایی که یک LLM واقعی را فراخوانی می‌کنند

آزمون‌هایی که با `live` مشخص شده‌اند، یک درخواست واقعی به یک نقطهٔ پایانی سازگار با OpenAI می‌فرستند. آن‌ها اجرا نمی‌شوند، مگر اینکه هر سه متغیر محیطی تنظیم شده باشند:

| متغیر | نمونه |
|---|---|
| `LLM_API_KEY` | کلید شما (هرگز آن را ثبت نکنید) |
| `LLM_BASE_URL` | نشانی پایهٔ `/v1` نقطهٔ پایانی |
| `LLM_MODEL` | نام مدلی که آن نقطهٔ پایانی ارائه می‌کند |

```bash
python -m pytest tests/python -m live -rs
```

CI آن‌ها را فقط طبق برنامهٔ هفتگی و در اجراهای دستی اجرا می‌کند، نه در درخواست‌های ادغام. برای فعال‌کردنشان، راز مخزن `LLM_API_KEY` و متغیرهای مخزن `LLM_BASE_URL` و `LLM_MODEL` را اضافه کنید. بدون آن‌ها، آزمون‌ها «ردشده» گزارش می‌شوند، نه «ناموفق».

### آزمون‌های مرورگری که یک API واقعی را فراخوانی می‌کنند

آزمون‌های Playwright با برچسب `@live` به‌جای شبیه‌سازها از شبکهٔ واقعی استفاده می‌کنند. آزمون زندهٔ افزونهٔ مرورگر، از [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) رایگان برای منطقهٔ کدپستی `SW1A` درخواست می‌فرستد. به کلید نیاز ندارد و فقط زمانی اجرا می‌شود که `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

در Windows PowerShell، ابتدا `$env:LIVE_NETWORK = "1"` و سپس `npx playwright test --grep @live` را اجرا کنید. CI آن‌ها را طبق برنامهٔ هفتگی و در اجراهای دستی اجرا می‌کند.

### کار آفلاین

- فایل‌های CDN (Font Awesome، docsify) از `node_modules` ارائه می‌شوند، بنابراین آزمون‌های مرورگر به اینترنت نیاز ندارند. برای هر نسخهٔ CDN که یک درس بارگیری می‌کند باید یک نام مستعار متناظر در `package.json` وجود داشته باشد؛ برای نمونه `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot عمداً این نام‌های مستعار را نادیده می‌گیرد: آن‌ها را همراه با HTML درس و هش یکپارچگی به‌روزرسانی کنید.
- بازی حافظه از قلم‌های سیستم استفاده می‌کند، بنابراین `npm run build` پس از `npm ci` به بارگیری قلم نیاز ندارد.

## افزودن آزمون برای یک درس جدید

1. درس را به `lessons.json` اضافه کنید:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` تعیین می‌کند کدام مراحل CI اجرا شوند:

   | نوع | نصب | بررسی کد | ساخت | آزمون‌های واحد | آزمون مرورگر |
   |---|---|---|---|---|---|
   | `content` (بدون کد) | | | | | |
   | `static` (HTML، CSS، JS) | | | | | ✓ |
   | `docsify` (سایت) | `npm ci` در ریشه | | `npm run convert` (PDF درس‌ها) | | ✓ |
   | `extension` | `npm ci` در هر یک از `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` در هر یک از `packages` | `npm run lint` (ESLint و Prettier) | | `npm test` | ✓ |
   | `vite`، `next` | `npm ci` در هر یک از `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | فایل `pytest` در `pytest` | اگر `spec` تنظیم شده باشد |

   هر درس همچنین بررسی lint مربوط به Markdown و کنترل پیوندها را دریافت می‌کند. فیلدهای اختیاری: `packages` (پوشه‌های پروژهٔ npm)، `pytest` (یک فایل در `python/`)، `markdown` (الگوهای glob برای بررسی lint، پیش‌فرض `<path>/**/*.md`) و `watch` (الگوهای glob که درس را فعال می‌کنند، پیش‌فرض `<path>/**`).

2. `specs/11-my-lesson.spec.ts` را بنویسید. `test` و `expect` را از `../helpers/fixtures` وارد کنید: این fixture در صورت بروز هرگونه خطای مهارنشده یا خطای کنسول، آزمون را ناموفق می‌کند و فایل‌های CDN را به‌صورت محلی ارائه می‌دهد. بررسی کنید که صفحه بارگیری می‌شود و قابلیت اصلی درس کار می‌کند. برای شروع، نزدیک‌ترین مشخصات آزمون موجود را کپی کنید.

3. `'11-my-lesson/**'` را به فهرست `paths` پوش در [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml) اضافه کنید. همهٔ درخواست‌های ادغام، گردش‌کار را آغاز می‌کنند؛ مانیفست فقط درس‌های متأثر را انتخاب می‌کند و درخواست ادغام نامرتبط یا صرفاً مربوط به ترجمه نیز همچنان **خلاصهٔ CI** دریافت می‌کند.

4. مشخصات آزمون جدید را به‌صورت محلی اجرا کنید، سپس درخواست ادغام خود را باز کنید. جدول **خلاصهٔ CI** درس شما را نشان می‌دهد.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->