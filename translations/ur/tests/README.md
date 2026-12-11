# سبق کے ٹیسٹ

ہر سبق کے لیے خودکار جانچ۔ یہ یہاں موجود ہیں، سبق کے فولڈرز میں نہیں، تاکہ سیکھنے والوں کے کھولے ہوئے کوڈ میں ٹیسٹنگ کے اوزار شامل نہ ہوں۔

| کیا | ٹول | کہاں |
|---|---|---|
| براؤزر کی جانچ: صفحہ لوڈ ہو، کنسول میں کوئی خرابی نہ ہو، اور بنیادی تعامل کام کرے | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| LLM کال کی جگہ مقامی جعلی متبادل کے ساتھ Python بیک اینڈز | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Markdown کے انداز کے قواعد، جو صفحے کے دکھنے کے انداز کو تبدیل کرتے ہیں | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| ریپوزٹری کی فائلوں کے درمیان لنکس | [lychee](https://lychee.cli.rs/) | CI کے ذریعے چلایا جاتا ہے |
| کون سے اسباق موجود ہیں اور CI انہیں کیسے چلاتا ہے | | `lessons.json` |

یہ [سبق کا CI ورک فلو](../../../.github/workflows/lesson-ci.yml) ہر پل ریکویسٹ پر تبدیل شدہ اسباق کے لیے، اور ہر پیر کو ہر سبق کے لیے یہ جانچ چلاتا ہے۔ اس کا **CI خلاصہ** کامیابی اور/ناکامی کی جدول

## اپنے کمپیوٹر پر ٹیسٹ چلائیں

آپ کو درکار ہے [Node.js](https://nodejs.org/) 26 (موجودہ LTS) اور Python کے اسباق کے لیے Python 3.12 یا اس سے نیا ورژن۔ یہ کمانڈز PowerShell، Command Prompt، macOS Terminal اور Linux شیلز میں کام کرتی ہیں۔

```bash
cd tests
npm ci
npx playwright install chromium
```

کچھ اسباق کے براؤزر ٹیسٹ چلانے سے پہلے انہیں انسٹال یا بلڈ کرنا ضروری ہے:

| سبق | پہلے چلائیں (ریپوزٹری کی جڑ سے) |
|---|---|
| `5-browser-extension` | `npm ci` اور `npm run build` میں `5-browser-extension/start` اور `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` میں `7-bank-project/api` |
| `quiz-app` | `npm ci` اور `npm run build` میں `quiz-app` |
| `memory-game` | `npm ci` اور `npm run build` میں `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

پھر، `tests` فولڈر سے:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Python اسباق کے لیے، ریپوزٹری کی جڑ سے:

```bash
python -m pytest tests/python -m "not live"
```

ایک سبق کے لیے Markdown کی lint کریں اور مقامی لنکس چیک کریں، ریپوزٹری کی جڑ سے:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

lychee کو اس کے [ریلیزز کے صفحے](https://github.com/lycheeverse/lychee/releases)سے انسٹال کریں۔ Docsify جاب، جڑ کی گائیڈز، GitHub Markdown ٹیمپلیٹس اور اس README کو بھی چیک کرتی ہے؛ تیار کردہ تراجم اس دائرۂ کار میں شامل نہیں۔ براؤزر ٹیسٹ سائڈبار سے بنیادی اسباق کھولتا ہے اور ان کے کوئز لنکس کو کورس کی ترتیب سے ملاتا ہے۔

### ایسے ٹیسٹ جو حقیقی LLM کو کال کرتے ہیں

نشان زدہ ٹیسٹ `live` OpenAI-compatible endpoint کو ایک حقیقی درخواست بھیجتے ہیں۔ جب تک ماحول کے تینوں متغیرات سیٹ نہ ہوں، یہ چھوڑ دیے جاتے ہیں:

| متغیر | مثال |
|---|---|
| `LLM_API_KEY` | آپ کی کلید (اسے کبھی commit نہ کریں) |
| `LLM_BASE_URL` | endpoint کا `/v1` base URL |
| `LLM_MODEL` | ایسا ماڈل نام جسے وہ endpoint فراہم کرتا ہو |

```bash
python -m pytest tests/python -m live -rs
```

CI انہیں صرف ہفتہ وار شیڈول اور دستی طور پر چلائے جانے پر چلاتا ہے، پل ریکویسٹ پر کبھی نہیں۔ انہیں فعال کرنے کے لیے، ریپوزٹری کا ایک secret شامل کریں `LLM_API_KEY` اور ریپوزٹری کے variables `LLM_BASE_URL` اور `LLM_MODEL`۔ ان کے بغیر ٹیسٹ "skipped" دکھاتے ہیں، "failed" نہیں۔

### براؤزر ٹیسٹ جو حقیقی API کو کال کرتے ہیں

ٹیگ کیے گئے Playwright ٹیسٹ `@live` mocks کے بجائے حقیقی نیٹ ورک استعمال کرتے ہیں۔ براؤزر ایکسٹینشن کا لائیو ٹیسٹ مفت [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) سے `SW1A` پوسٹ کوڈ کا علاقہ پوچھتا ہے۔ اسے کسی کلید کی ضرورت نہیں اور جب تک `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Windows PowerShell میں، پہلے چلائیں `$env:LIVE_NETWORK = "1"` پھر `npx playwright test --grep @live`۔ CI انہیں ہفتہ وار شیڈول اور دستی طور پر چلائے جانے پر چلاتا ہے۔

### آف لائن کام کرنا

- CDN فائلیں (Font Awesome، docsify) یہاں سے فراہم کی جاتی ہیں `node_modules`، اس لیے براؤزر ٹیسٹوں کو انٹرنیٹ درکار نہیں۔ سبق کے ذریعے لوڈ کیے جانے والے ہر CDN ورژن کے لیے یہاں ایک مماثل alias ہونا ضروری ہے `package.json`، مثال کے طور پر `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`۔ Dependabot جان بوجھ کر ان aliases کو نظرانداز کرتا ہے: انہیں سبق کے HTML اور integrity hash کے ساتھ اپ ڈیٹ کریں۔
- میموری گیم سسٹم فونٹس استعمال کرتا ہے، اس لیے `npm run build` کو بعد میں فونٹ ڈاؤن لوڈ کرنے کی ضرورت نہیں `npm ci`.

## نئے سبق کے لیے ٹیسٹ شامل کریں

1. سبق کو `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` میں شامل کریں

   | قسم | انسٹال | کوڈ کی lint | Build | یونٹ ٹیسٹ | براؤزر ٹیسٹ |
   |---|---|---|---|---|---|
   | `content` (کوئی کوڈ نہیں) | | | | | |
   | `static` (HTML، CSS، JS) | | | | | ✓ |
   | `docsify` (سائٹ) | `npm ci` جڑ میں | | `npm run convert` (اسباق کی PDF) | | ✓ |
   | `extension` | `npm ci` ان میں سے ہر ایک میں `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` ان میں سے ہر ایک میں `packages` | `npm run lint` (ESLint اور Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` ان میں سے ہر ایک میں `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` فائل `pytest` | اگر `spec` سیٹ ہو |

   ہر سبق پر Markdown lint اور لنک چیک بھی چلتا ہے۔ اختیاری فیلڈز: `packages` (npm پروجیکٹ فولڈرز), `pytest` (ایک فائل `python/`), `markdown` (lint کرنے کے لیے globs، طے شدہ `<path>/**/*.md`) اور `watch` (وہ globs جو سبق کو متحرک کرتے ہیں، طے شدہ `<path>/**`).

2. لکھیں `specs/11-my-lesson.spec.ts`۔ Import کریں `test` اور `expect` سے `../helpers/fixtures`: fixture کسی بھی غیر ہینڈل شدہ خرابی یا کنسول کی خرابی پر ٹیسٹ ناکام کرتا ہے، اور CDN فائلیں مقامی طور پر فراہم کرتا ہے۔ چیک کریں کہ صفحہ لوڈ ہوتا ہے اور سبق جو بنیادی چیز بناتا ہے وہ کام کرتی ہے۔ آغاز کے لیے قریب ترین موجودہ spec نقل کریں۔

3. شامل کریں `'11-my-lesson/**'` push `paths` فہرست میں [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml)۔ تمام PRs ورک فلو شروع کرتے ہیں؛ manifest صرف متاثرہ اسباق منتخب کرتا ہے، اور غیر متعلقہ یا صرف ترجمے والی PR میں بھی **CI خلاصہ**.

4. نیا spec مقامی طور پر چلائیں، پھر اپنی pull request کھولیں۔ **CI خلاصہ** جدول آپ کا سبق دکھاتا ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->