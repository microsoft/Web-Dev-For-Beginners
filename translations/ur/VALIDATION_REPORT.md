# توثیقی رپورٹ: اسباق، نمونے اور CI

| | |
|---|---|
| ریپوزٹری | microsoft/Web-Dev-For-Beginners، برانچ `main` پر `93b9967a` |
| کام کی برانچیں | اصل آڈٹ: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))۔ دستاویزات کا فالو اَپ ضم کیا گیا [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989)؛ بعد کی اصلاحات اس پر ہیں `docs/course-validation-2026-12-09`. |
| ہر جانچ اور ورژن کی تلاش کی تاریخ | 2026-12-09 (UTC) |
| دائرۂ کار | انگریزی اسباق اور کوڈ۔ `translations/` اور `translated_images/` کو چیک آؤٹ یا ترمیم نہیں کیا گیا۔ |

## خلاصہ

**موجودہ صورتِ حال:** دیکھیں [16 نتائج اور ان کے شواہد](#disposition-of-the-16-validation-findings)کسی نمونے کا کامیاب ہونا یا npm audit کا صاف آنا اس بات کا ثبوت نہیں کہ تیسرے فریق کے تمام URLs کام کرتے ہیں، برانچ پروٹیکشن فعال ہے، یا upstream سکیورٹی ڈیش بورڈ خالی ہے۔

| فالو اَپ جانچ (2026-12-09 UTC) | تصدیق شدہ نتیجہ |
| --- | --- |
| [فورک کا مکمل رن](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | تمام 14 اسباق کے جاب کامیاب ہوئے، بشمول لائیو کاربن تلاش۔ [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) بینک ٹیسٹ اور تمام 11 فرضی Python ٹیسٹ کامیاب ہوئے۔ [اصل کورس کنٹینر](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) Node v26.15.0 اور GitHub CLI 2.106.1 کے ساتھ شروع ہوا۔ 15:23 UTC پر [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) ابھی رنر کا منتظر تھا؛ مجموعی رن **ابھی** کامیاب نہیں تھا۔ |
| تازہ ترین PDF اور سیکھنے والوں کے لیے ہدایات | Chromium نے تصدیق کی کہ رینڈر شدہ کورس انڈیکس کا لنک `application/pdf`پر جاتا ہے، Docsify روٹ پر نہیں، اور تمام 24 بنیادی اسباق رینڈر ہوتے ہیں۔ [فورک کا ہدفی رن](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) مکمل رن کے بعد قطار میں تھا۔ تمام 98 انگریزی Markdown فائلیں مقامی طور پر کامیاب ہوئیں۔ |
| سکیورٹی اور روٹنگ | سات lockfiles میں npm کی صفر خامیاں۔ پن کردہ paths-filter ایکشن نے صرف تیار کردہ فائلوں یا غیر متعلقہ تبدیلیوں پر کوئی سبق منتخب نہیں کیا، فارسی کوئز ڈیٹا کے لیے صرف کوئز منتخب کیا، اور `.devcontainer/devcontainer.json`کے لیے صرف کنٹینر منتخب کیا۔ تیار کردہ README کے دونوں بلاکس upstream سے بدلے نہیں ہیں۔ |
| [تازہ ترین بیرونی لنک رپورٹ](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 غلطیاں، 0 ٹائم آؤٹ** 1,071 موجودگیوں میں: 954 کامیاب، 97 خارج، 5 غیر معاون۔ بارہ HTTP 403 تھے، دو سائن آؤٹ GitHub بیجز تھے (404)، اور ایک تیار کردہ IoT شارٹ کٹ تھا (400)۔ بیرونی جانچ اب بھی ناکام ہے۔ |

| | پہلے | بعد میں |
|---|---|---|
| CI کے زیرِ نگرانی اسباق اور پروجیکٹس ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| ایسے اسباق جن کے لیے پل ریکوئسٹس پر بلڈ اور ٹیسٹ CI چلتا ہے | **0 / 14** | **14 / 14** |
| قابلِ اجرا یونٹس جو انسٹال، بلڈ اور اپنے براؤزر یا API چیکس کامیابی سے مکمل کرتے ہیں | 4 / 15 | **15 / 15** |
| براؤزر ٹیسٹ (Playwright، Chromium) | کوئی نہیں | 40: 39 مقامی طور پر کامیاب؛ اصل کاربن API جانچ ہفتہ وار اور دستی CI کے لیے مخصوص ہے |
| LLM کو فرضی بنا کر Python ٹیسٹ | کوئی نہیں | 11 کامیاب، 4 لائیو ٹیسٹ جو راز موجود نہ ہونے پر صاف طور پر چھوڑ دیے جاتے ہیں |
| سیکھنے والوں کے پیکیجز میں npm audit کی خامیاں (extension start and solution، bank API، quiz-app، memory-game) | 56 (0 معمولی، 26 درمیانی، 24 شدید، 6 انتہائی اہم) | 0 |
| روٹ پیکیج میں npm audit کی خامیاں (PDF ٹولنگ) | 17 (1 معمولی، 5 درمیانی، 11 شدید، 0 انتہائی اہم) | 0 |
| ایسے اسباق جو کسی بند ہو چکی بیرونی سروس پر منحصر ہیں | 3 (5, 9, 10) | 0 |
| واضح `permissions` روک | 3 / 5 | 6 / 6 (شامل ہے `curriculum-build-validation.yml`، جو آڈٹ کے دوران upstream میں شامل کیا گیا) |
| دستی طور پر لکھی گئی ایسی ورک فلو فائلیں جو متروک Node رن ٹائمز پر ایکشنز استعمال کرتی ہیں (node12، node16، node20) | 4 / 4 | 0 / 6 |
| ایسے ورک فلو جن کا ہر ایکشن مکمل SHA پر پن کیا گیا ہے | 5 / 5 | 6 / 6 |

- **درست کیا گیا:** قابلِ اجرا 15 یونٹس میں سے 11 میں کم از کم ایک ایسا بگ تھا جس نے انہیں انسٹال ہونے، رینڈر ہونے یا کام کرنے سے روکا۔ ان کی فہرست یہاں ہے [ہر نمونے کے نتائج](#per-sample-results)۔ ہر اصلاح الگ commit ہے اور اس کی جانچ `tests/`.
- **ہٹایا گیا:** وہ Azure ڈیپلائمنٹ جو کبھی ٹرگر نہیں ہوتی تھی اور خراب روزانہ ریپوزٹری اسٹیٹس آٹومیشن۔ اس کی تیار کردہ ورک فلو فائل اور Markdown ماخذ، دونوں ہٹا دیے گئے؛ اس میں اسباق کی کوئی جانچ نہیں تھی۔ دیکھیں [ورک فلو کی فہرست](#workflow-inventory) ناکامی کے شواہد اور اسے ہٹانے کی وجہ کے لیے۔
- **اب بھی ناکام:** کوئی یونٹ اپنی جانچ میں ناکام نہیں ہوتا۔
- **متروک سروسز کی جگہ متبادل شامل** (دوسرے مرحلے کے لیے، دیکھیں [دوسرا مرحلہ: اہم ترین خطرات](#second-round-top-risks)):
  - اسباق 9 اور 10 میں GitHub Models استعمال ہوتا تھا، جو 2026-07-30 کو بند ہو گیا۔ اب ان میں `LLM_BASE_URL`, `LLM_API_KEY` اور `LLM_MODEL` استعمال اور دستاویز کیے گئے ہیں: Microsoft Foundry اور Ollama (مفت، مقامی).
  - سبق 5 میں CO2 Signal API استعمال ہوتی تھی، جو اب حل نہیں ہوتی۔ اب یہ مفت، بغیر کلید والی [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### کیسے توثیق کی گئی

1. **مقامی طور پر.** ہر یونٹ کو صاف حالت سے انسٹال کیا گیا (`npm ci`)، پھر lint، بلڈ اور ٹیسٹ کیا گیا۔ مکمل Playwright اور pytest سوئٹس چلائے گئے (Node v26.13.0، Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** کے ہر سبق کا جاب `lesson-ci.yml` کے طور پر چلایا گیا `workflow_dispatch`، ہر رن میں ایک سبق: 14 میں سے 14 کامیاب، ہر ایک 61–127 سیکنڈ۔ act کے دو اضافی رن:
   - ایک **منفی ٹیسٹ**: ہٹانے پر `<script>` اسپیس گیم کے سبق 2 کے حل سے ٹیگ، جاب "Browser tests" پر ناکام ہو جاتا ہے۔ یہ `playwright-06-space-game` ٹریس آرٹیفیکٹ بھی اپ لوڈ کرتا ہے، اور سمری رینڈر ہوتی ہے `❌ failure`.
   - ایک **پش کی نقل** کا `dorny/paths-filter`: صرف README والی پش صرف `00-docsify-site`منتخب کرتی ہے، اور صرف کوئز ڈیٹا والی پش صرف `quiz-app`.
3. **ایک حقیقی GitHub رن.** برانچ کو فورک پر پش کیا گیا `leestott/Web-Dev-For-Beginners`، اور ڈرافٹ PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) نے ٹرگر کیا `pull_request`. [Lesson CI run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (کوشش 2، ہیڈ `f0608119`) نے تقریباً 2 منٹ میں تمام 16 جاب کامیابی سے مکمل کیے: Pick lessons، 14 lessons اور CI summary۔ برانچ کو `microsoft/Web-Dev-For-Beginners` (پر پش نہیں کیا جا سکا: HTTP 403: ٹوکن کو org کے لیے SAML کی اجازت حاصل نہیں).
4. **دوسرا مرحلہ مکمل ہونے کے بعد GitHub کا آخری رن.** [Lesson CI run 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`، ہیڈ `04f9b8c6`) نے تمام 16 جاب کامیابی سے مکمل کیے، بشمول حقیقی API کے خلاف لائیو Carbon Intensity ٹیسٹ۔ اس سے پہلے والا رن، [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) پر `31a8fc33`ناکام ہوا، صرف اس لائیو ٹیسٹ پر، کیونکہ API نے `SW1`; `04f9b8c6` اسے درست کر دیا۔
5. **سکیورٹی مرحلے کے بعد.** [Lesson CI run 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`، ہیڈ `9bb3257d`) نے تمام 16 جاب کامیابی سے مکمل کیے، بشمول لائیو ٹیسٹ۔ فورک PR [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) نے پل ریکوئسٹ کے دونوں ورک فلو بھی کامیابی سے چلائے: `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) اور [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### کے بعد دستاویزات کا فالو اَپ #1988 (2026-12-09)

Upstream نے ضم کیا [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) پر `b48f085c`۔ فالو اَپ میں تمام 98 انگریزی Markdown فائلیں شامل ہیں، بشمول changelog، agent guide، GitHub templates اور test guide۔ تیار کردہ تراجم خارج ہیں۔ تمام 98 فائلیں کورس کے lint قواعد اور مقامی فائل، تصویر اور heading-fragment جانچ میں کامیاب ہوئیں۔ تمام 24 بنیادی اسباق Chromium میں رینڈر ہوئے، جن کے لنکس متعلقہ 48 کوئزز پر جاتے ہیں۔ ہم نے چیٹ سبق کی دستاویز کردہ دونوں Python فائلیں ایک ساتھ فرضی فراہم کنندہ کے ساتھ چلائیں، جس میں مسلسل دو پیغامات اور خالی پیغام کی خرابی بھی شامل تھی۔

جانچوں نے ایسے مسائل پکڑے جو صرف فائلوں کے موجود ہونے کی جانچ سے نہیں پکڑے جا سکتے: کوئز کے دس لنکس انڈیکس پر جا رہے تھے، کوڈ کی گیم مثالوں کے fences نے بعد کی ہدایات کو اپنے اندر سمو لیا تھا، اور چیٹ کی مثالیں FastAPI ایپ میں Flask فنکشنز چلا رہی تھیں۔ مرمت شدہ گیم مثالیں بھی ایک ساتھ چلیں اور دستاویز کردہ واقعات کے جواب میں جہاز کو حرکت دی۔ [فورک کا Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) پر تمام 16 جاب میں کامیاب ہوا `0b932011`.

مقامی جانچ کی کامیابی **یہ** ثابت نہیں کرتی [کہ کوئی بیرونی سروس قابلِ رسائی ہے یا ہر توضیحی کوڈ ٹکڑا ایک خودمختار پروگرام ہے۔](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) رنر کی مکمل لنک رپورٹ (دیکھیں #ذیل میں 1968)نے Markdown اور HTML کی جانچ کی: 1,047 لنک موجودگیاں، 24 غلطیاں اور ایک ٹائم آؤٹ۔ زیادہ تر غلطیاں HTTP 403 یا 429 تھیں؛ ایک مقامی ڈیولپمنٹ URL تھا۔ سائن آؤٹ حالت میں دونوں بیج کے اہداف نے 404 دیا

**پر upstream کی جانچ `b48f085c`:** پہلے شناخت کیے گئے 43 مسائل بند ہو چکے تھے؛ اس جائزے کے وقت 16 کھلے تھے۔ صرف اس وجہ سے کسی درخواست کو بند نہ کریں کہ اس کی فائلوں میں تبدیلی کی گئی۔ مثال کے طور پر، کوئز ڈیٹا منتقل کرنے سے #1681 میں مانگی گئی زبانیں فراہم نہیں ہوئیں۔ #کے لیے اختیاری خود مطالعہ چیک لسٹ بعد میں ضم کی گئی [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) پر `1a2f0e4d`۔ اس merge میں ذیل کی اصلاحات شامل نہیں تھیں۔

| جائزہ شدہ کھلے PRs | تجویز کردہ فیصلہ | Upstream پر شواہد `main` |
| --- | --- | --- |
| #1971 | متروک ہونے کی بنا پر بند کریں | بینک کا سبق پہلے ہی لنک دیتا ہے `codepen.io`. |
| #1969, #1936, #1961, #1798 | متروک ہونے کی بنا پر بند کریں | انگریزی اسباق پہلے ہی کام کرنے والی Narrator گائیڈ اور KF6 Konsole ہینڈ بک کے لنکس دیتے ہیں۔ |
| #1962, #1802, #1775 | متروک ہونے کی بنا پر بند کریں | چیٹ کا سبق اب Models playground استعمال نہیں کرتا؛ Docsify میں ابتدائی doctype اور HTTPS script ہے؛ متاثرہ ورک فلو ہٹا دیے گئے یا ان میں اب unpinned مراحل نہیں ہیں۔ |
| #1968 | upstream کی لازمی جانچوں اور جائزے کے بعد merge کے لیے موزوں | پورا diff صرف دو بیج اہداف تبدیل کرتا ہے۔ سائن آؤٹ حالت میں دونوں پرانے URLs نے 404 دیا؛ تجویز کردہ ریپوزٹری ہوم پیج قابلِ رسائی ہے۔ پیچ صاف طور پر لاگو ہوتا ہے۔ |
| #1799, #1931 | ڈپلیکیٹ کہہ کر بند نہ کریں | پہلی تبدیلی پرانے خرابی کے انداز کو بھی صاف کرتی ہے؛ دوسری انگریزی کے علاوہ ترجمہ شدہ لنکس بھی بدلتی ہے۔ یہ تمام تبدیلیاں `main`. |

یہ ٹرائیج ریکارڈ ہے، یہ دعویٰ نہیں کہ PR کی حالتیں بدلی گئیں: upstream کی اسناد تصدیق شدہ CodePen ڈپلیکیٹ کو بھی بند نہیں کر سکیں (HTTP 403)۔ کوئی کارروائی کرنے سے پہلے موجودہ حالت دیکھیں، بالخصوص Dependabot PRs کے لیے جو خودکار طور پر بند ہو رہے ہیں۔

## ورک فلو کا ڈیزائن

**انتخاب: ایک matrix workflow جس میں `dorny/paths-filter` کے ساتھ ایک قابلِ دوبارہ استعمال workflow ہو، ہر سبق کے لیے الگ caller فائل نہیں.**

- [`tests/lessons.json`](../../tests/lessons.json) اسباق کی واحد فہرست ہے۔ [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) اسے paths-filter فلٹرز اور جاب matrix میں بدلتا ہے، اس لیے نیا سبق شامل کرنے کے لیے ایک JSON اندراج اور ایک spec فائل کافی ہے۔ ایک جیسی چودہ caller فائلیں وقت کے ساتھ مختلف ہو جائیں گی۔
- ہر پل ریکوئسٹ ایک **CI summary**. رپورٹ کرتی ہے۔ برقرار رکھنے والے اسے 14 جاب ناموں کے بجائے لازمی قرار دے سکتے ہیں۔ جن اسباق میں تبدیلی نہیں ہوئی وہ نہیں چلتے۔
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) ضروری inputs لیتا ہے `lesson-path`, `type`, `node-version` اور `python-version`، نیز `lesson`, `spec`, `pytest`, `packages`, `markdown` اور `live`۔ اس کے مراحل اس ترتیب سے چلتے ہیں:
  1. Markdown کی lint جانچ کریں۔
  2. فائلوں کے درمیان لنکس چیک کریں (آف لائن).
  3. اس کے ذریعے انسٹال کریں `npm ci` (یا pip).
  4. کوڈ کو لِنٹ کریں۔
  5. بلڈ کریں۔
  6. یونٹ ٹیسٹ۔
  7. Playwright۔
  8. لائیو سروس ٹیسٹ (صرف شیڈول اور ڈسپیچ): LLM ٹیسٹ اور `@live` براؤزر ٹیسٹ۔
  9. ناکامی پر ٹریس اپ لوڈ کریں۔
  10. نتیجہ ریکارڈ کریں۔
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **ٹرگرز:** تمام PR؛ راستے کے مطابق فلٹر کی گئی پُشز `main`؛ ہر پیر 03:17 UTC؛ اور اختیاری `lessons` فہرست کے ساتھ دستی ڈسپیچ۔ ورک فلو کے اندر، `some-with-excludes` جن اسباق پر اثر پڑا ہو انہیں منتخب کرتا ہے اور جنریٹ شدہ تراجم کو نظرانداز کرتا ہے۔ صرف ترجمے یا غیر متعلقہ PR پر مستقل طور پر زیرِ التوا چیک کے بجائے خلاصہ ملتا ہے۔
  - **جاپس:** `changes` منتخب کرتا ہے `lesson` میٹرکس؛ `native` مکمل شیڈول شدہ/اور دستی رنز پر Windows اور macOS میں بیک اینڈز کی جانچ کرتا ہے؛ `devcontainer` مکمل رنز اور کنٹینر میں تبدیلیوں پر کورس کی اصل امیج چلاتا ہے۔ `ci-summary` نتائج کی رپورٹ دیتا ہے اور ماحول کی جانچ ناکام ہونے یا/ناکام سبق نہ ملنے پر ناکام ہوتا ہے۔
  - ہر ایکشن کو مکمل commit SHA کے ساتھ ورژن کے تبصرے سمیت پن کیا گیا ہے۔
  - اجازتیں: `contents: read` سب سے اوپر۔ `changes` جاپ کو یہ بھی ملتا ہے `pull-requests: read`, جس کی PR کی فائلوں کی فہرست بنانے کے لیے paths-filter کو ضرورت ہوتی ہے۔
  - `concurrency` منسوخ کرتا ہے
  - npm اور pip کے کیشز کی کلیدیں lockfiles اور requirements کی بنیاد پر رکھی گئی ہیں۔
  - چیک آؤٹس میں `persist-credentials: false` استعمال ہوتا ہے اور ترجمے والے فولڈرز چھوڑ دیے جاتے ہیں۔
- **لائیو سروس ٹیسٹ** صرف چلتے ہیں `schedule` اور `workflow_dispatch`, ان کے ساتھ `LIVE_NETWORK=1`۔ LLM ٹیسٹ پڑھتے ہیں `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` اور `vars.LLM_MODEL`, اور ان میں سے کوئی بھی نہ ہو تو وجہ کے ساتھ چھوڑ دیے جاتے ہیں۔ `@live` براؤزر ٹیسٹ اصل Carbon Intensity API کو کال کرتا ہے، جس کے لیے کسی کلید کی ضرورت نہیں۔ پل ریکوئسٹس میں کبھی راز درکار نہیں ہوتے اور نہ ہی اصل سروسز کو کال کیا جاتا ہے۔
- docsify جاب اسباق کی PDF بناتا ہے (`npm run convert`) اور `english-course-pdf` آرٹیفیکٹ 30 دن کے لیے محفوظ کرتا ہے۔ [کمیٹ شدہ PDF](../../pdf/readme.pdf) کے لیے سائن اِن درکار نہیں اور یہ ختم بھی نہیں ہوتی۔

مقامی طور پر ٹیسٹ چلانے اور سبق شامل کرنے کا طریقہ: [`tests/README.md`](tests/README.md) اور [CONTRIBUTING.md](CONTRIBUTING.md).

## ورک فلو کوریج میٹرکس

### پہلے

سبق کے مواد پر اثر انداز ہونے والا واحد ورک فلو `links.yml`تھا۔ یہ پل ریکوئسٹس پر نہیں بلکہ ہفتہ وار چلتا تھا، اور تمام تراجم بھی چیک کرتا تھا، اس لیے ایک رن میں تقریباً 1 گھنٹہ 27 منٹ لگتے تھے۔ کوئی ورک فلو کسی سبق کو انسٹال، بلڈ، لِنٹ یا ٹیسٹ نہیں کرتا تھا۔

| سبق / یونٹ | بلڈ | ٹیسٹ | لِنٹ | لنک چیک | PR ٹرگر | ورک فلو فائل | آخری رن کی حالت |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (روٹ) | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | ✅ کامیاب، 2026-12-06 ([رن 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 2-js-basics | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 3-terrarium | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 4-typing-game | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 5-browser-extension | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 6-space-game | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 7-bank-project (+ API) | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 8-code-editor | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 9-chat-project | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| 10-ai-framework-project | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| Git-Basics | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ❌ | ہفتہ وار | ❌ | links.yml | وہی |
| quiz-app | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml؛ SWA ورک فلو کبھی نہیں چلا | 0 رنز |
| memory-game | ❌ | ❌ | ❌ | ہفتہ وار | ❌ | links.yml | وہی |

### بعد میں

تمام قطاریں استعمال کرتی ہیں `lesson-ci.yml` → `_lesson-ci.yml`۔ اصل GitHub/act کا ثبوت [فراہم کنندہ کی منتقلی کے بعد پہلے مکمل رن سے ہے](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537)۔ [تدارکی رن](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) اپ ڈیٹ شدہ کوڈ کی جانچ کرتا ہے۔ ہفتہ وار بیرونی لنک چیک ان اسباق کے جاپس سے الگ ہے۔

| سبق / یونٹ | قسم | بلڈ | ٹیسٹ | لِنٹ | لنک چیک | PR ٹرگر | آخری رن |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (روٹ) + `npm run convert` (PDF) | 3 Playwright | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 01-getting-started | مواد | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 02-js-basics | مواد | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 03-terrarium | اسٹیٹک | لاگو نہیں/لاگو نہیں (کوئی بلڈ نہیں) | 1 Playwright | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 04-typing-game | اسٹیٹک | لاگو نہیں/لاگو نہیں (کوئی بلڈ نہیں) | 2 Playwright | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 05-browser-extension | ایکسٹینشن | `npm ci` + webpack بلڈ (آغاز اور حل) | 3 Playwright (غیر پیک شدہ MV3)، +1 لائیو | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 06-space-game | اسٹیٹک | لاگو نہیں/لاگو نہیں (کوئی بلڈ نہیں) | 12 Playwright | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 07-bank-project | node-api | `npm ci` (API) | `npm test` + 4 Playwright | ESLint، Prettier + مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 08-code-editor | مواد | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 09-chat-project | python | pip انسٹال | 8 pytest + 2 Playwright (+1 لائیو) | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| 10-ai-framework-project | python | pip انسٹال | 3 pytest (+3 لائیو) | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| git-basics | مواد | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub؛ act نے ابتدا میں 7 کی جانچ کی |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + مارک ڈاؤن | آف لائن | ✅ | ✅ GitHub، ✅ act |

7-bank-project کے ذیلی اسباق 1–4 اور 5-browser-extension کے اسباق 1–3 صرف مواد پر مشتمل ہیں۔ ان کی متعلقہ سبق کی مارک ڈاؤن اور لنک جانچ سے کوریج ہوتی ہے؛ چلنے والا کوڈ موجود ہے `api/`, `solution/` اور `start/`.

## ورک فلو کی فہرست

| ورک فلو | مقصد | ایکشن میں تبدیلیاں | اجازتیں | حالت |
|---|---|---|---|---|
| `_lesson-ci.yml` | ایک سبق کے لیے دوبارہ قابلِ استعمال انسٹال، لِنٹ، بلڈ اور ٹیسٹ جاب | checkout v7.0.1، setup-node v7.2.0، setup-python v7.1.0، lychee-action v2.9.0، upload-artifact v7.0.2 (سب SHA کے ذریعے پن کیے گئے، node24 رن ٹائم) | `contents: read` | **شامل کیا گیا** |
| `lesson-ci.yml` | تبدیل شدہ اسباق چنتا ہے، میٹرکس چلاتا ہے، مقامی/بیک اینڈ اور کنٹینر چیکس شامل کرتا ہے، اور ہر PR پر خلاصے کی رپورٹ دیتا ہے | checkout v7.0.1، dorny/paths-filter v4.0.3، download-artifact v8.0.2؛ مقامی جاپس pinned setup-node دوبارہ استعمال کرتے ہیں/setup-python | `contents: read`; `pull-requests: read` پر `changes` صرف | **شامل کیا گیا** |
| `links.yml` | ہفتہ وار بیرونی لنک چیک؛ صرف وہاں ایشو کھولتا ہے جہاں ایشوز فعال ہوں | checkout v4.4.0 → v7.0.1؛ create-issue-from-file v5.0.1 → v6.0.0؛ lychee-action v2.9.0 میں کوئی تبدیلی نہیں۔ صرف انگریزی کا sparse checkout، `--root-dir`, 30 منٹ کا ٹائم آؤٹ۔ غیر حل شدہ لنکس فورکس پر بھی رن کو ناکام کرتے ہیں۔ | جاب کی سطح پر تھا `issues: write` صرف → اعلیٰ سطح پر `contents: read`, جاب `contents: read` + `issues: write` | **رپورٹنگ درست کی گئی**; بیرونی نتائج بدستور |
| `lock.yml` | بند شدہ ایشوز پر پابندی لگاتا ہے | `OSDKDev/lock-issues` v1.1 (node12 رن ٹائم، جس کی دیکھ بھال نہیں ہوتی) → `gh issue lock` پہلے سے نصب GitHub CLI کے ذریعے | کچھ نہیں تھا (ریپوزٹری کا ڈیفالٹ) → اعلیٰ سطح پر `{}`, جاب `issues: write` | **درست کیا گیا** |
| `stale.yml` | پرانے ایشوز اور PR کو نشان زد کرتا ہے | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | صرف جاب کی سطح پر تھا → اعلیٰ سطح پر `{}`, جاب `issues`/`pull-requests: write` | **درست کیا گیا** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | quiz-app کو Azure SWA پر ڈیپلائے کریں | — | کوئی نہیں تھا | **ہٹا دیا گیا.** اس کا واحد ٹرگر تھا `workflow_dispatch`، لیکن اس کے جاب کو `if` درکار تھا `push` یا `pull_request` ایونٹ، اس لیے یہ کبھی چل ہی نہیں سکتا تھا (اب تک 0 رنز)۔ اس میں checkout v3 بھی استعمال ہوتا تھا۔ Lesson CI اب quiz-app کو بلڈ اور ٹیسٹ کرتا ہے۔ |
| `daily-repo-status.lock.yml` / `.md` | gh-aw ایجنٹک روزانہ اسٹیٹس ایشو؛ روزانہ شیڈول اور دستی ڈسپیچ، راستے کے فلٹرز نہیں؛ ایکٹیویشن، ایجنٹ، شناخت، safe_outputs اور نتیجے کے جاپس | جنریٹ شدہ ورک فلو اور اس کا ماخذ ہٹا دیا گیا، جس میں اس کا فرسودہ Node 20 download-artifact ایکشن بھی شامل ہے | اعلیٰ سطح پر تھا `{}`، ایجنٹ کو پڑھنے کی اجازتیں، محفوظ آؤٹ پٹس `issues: write`، اور نتیجہ `discussions`/`issues`/`pull-requests: write` → ہٹا دیا گیا | **ہٹا دیا گیا.** [رن 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) 2026-12-08 کو ناکام ہوا: "Execute GitHub Copilot CLI" ایکشن 20 منٹ بعد ٹائم آؤٹ ہو گیا، اور اس کے بعد `agent-output` آرٹیفیکٹ موجود نہیں تھا۔ اس اختیاری رپورٹنگ ورک فلو نے اسباق کے بلڈ یا ٹیسٹ کی کوئی کوریج فراہم نہیں کی۔ |
| `curriculum-build-validation.yml` | اوپر کی جانب شامل کیا گیا [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) جب یہ برانچ کھلی تھی۔ quiz-app، memory-game یا extension پر اثر انداز ہونے والے PR پر یہ ہر پروڈکشن بنڈل دوبارہ بناتا ہے اور آؤٹ پٹ کو چیک کرتا ہے `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 اور Node 22.23.5 → 26، تاکہ دوسرے ورک فلوز اور `engines` فیلڈز کے مطابق ہو | `contents: read` (بغیر تبدیلی) | **درست کیا گیا.** 2026-12-09 کے تمام 10 upstream رنز ناکام ہوئے، بشمول #1982 کا اپنا: ابتدائی extension کا `src/index.js` سیکھنے والوں کے لیے صرف تبصرے رکھتا ہے، اس لیے webpack خالی `dist/main.js` بنڈل بناتا ہے اور غیر خالی ہونے کی جانچ ناکام ہو جاتی ہے۔ اب ابتدائی قطار `allow-empty`سیٹ کرتی ہے، جس کے تحت فائل کو دوبارہ بنانے کے لیے بلڈ پھر بھی ضروری ہے۔ یہ Lesson CI سے بھی متداخل ہے، جو ان یونٹس کو بلڈ اور براؤزر ٹیسٹ بھی کرتا ہے۔ |
| `.github/dependabot.yml` | ہفتہ وار اپ ڈیٹس | **شامل کیا گیا:** github-actions؛ npm برائے `/`، ایکسٹینشن `start` اور `solution`، بینک `api`, `memory-game`, `quiz-app` اور `tests` (معمولی اور پیچ اپ ڈیٹس کو گروپ کیا گیا؛ CDN عرفی نام اور docsify کے بڑے ورژنز کو نظر انداز کیا گیا)؛ pip برائے `tests/python`؛ devcontainers۔ 7 دن کا کول ڈاؤن۔ | ن/ا | **شامل کیا گیا** |

تمام ورک فلو shellcheck کے ساتھ actionlint 1.7.12 سے کامیابی کے ساتھ گزرتے ہیں۔

### روزانہ اسٹیٹس آٹومیشن کیوں ہٹائی گئی

اوپر منسلک upstream رن کو 2026-12-09 کو دوبارہ جانچا گیا۔ یہ 21 منٹ 58 سیکنڈ بعد ناکام ہوا، جس میں Copilot CLI کا 20 منٹ کا ٹائم آؤٹ اور اس کے بعد ایک missing-artifact خرابی شامل تھی۔ اس نے checkout `depth` ان پٹس کے غلط ہونے اور Node 20 کی ایک فرسودہ ایکشن کی بھی اطلاع دی۔ اس کا مقصد AI کے ذریعے لکھا گیا اسٹیٹس ایشو بنانا تھا، نصاب کے مواد کی توثیق کرنا نہیں۔

دونوں `.github/workflows/daily-repo-status.lock.yml` اور `.github/workflows/daily-repo-status.md` ہٹا دیے گئے ہیں۔ Markdown ماخذ کو برقرار رکھنے سے بعد میں ایک `gh aw compile` خراب شیڈول دوبارہ تیار کر سکتا تھا۔ اسے ہٹانے سے زیادہ طویل ٹائم آؤٹ کا اندازہ لگائے، `COPILOT_GITHUB_TOKEN`, یا رپورٹنگ کی سہولت کو غیر توثیق شدہ نفاذ سے بدلے بغیر بار بار ہونے والی ناکامیاں رک جاتی ہیں۔ سبق کے CI اور link، stale اور issue-lock ورک فلو برقرار ہیں۔

ہٹانے کے بعد، باقی پانچوں ورک فلو تعریفیں shellcheck کے ساتھ actionlint سے کامیابی کے ساتھ گزریں، رپورٹ markdownlint سے گزر گئی، اور `.github/workflows` میں تلاش سے حذف شدہ آٹومیشن کے کوئی باقی حوالہ جات نہیں ملے۔ اس مرمت میں سیکھنے والوں کے کوڈ یا ترجمے کی فائلوں میں کوئی تبدیلی نہیں ہوئی۔

یہ ہٹانا ہے، پرانے ورک فلو کی کامیاب مرمت نہیں۔ سابقہ ناکام رنز نظر آتے رہیں گے، اور upstream کا روزانہ شیڈول اس وقت تک جاری رہے گا جب تک یہ تبدیلی `main`میں ضم نہیں ہو جاتی۔ ڈیفالٹ برانچ کو push نہیں کیا گیا اور نہ ہی ریپوزٹری کی ورک فلو سیٹنگ بدلی گئی۔ اختیاری AI اسٹیٹس رپورٹس دوبارہ متعارف کرانا ایک الگ، توثیق شدہ دیکھ بھال کی تبدیلی ہونی چاہیے۔

## ورژن کی جدول

"تازہ ترین" قدریں 2026-12-09 کو حاصل کی گئیں:

| ماخذ | حاصل کرنے کا طریقہ |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (تازہ ترین اندراج جس میں `lts` مقرر تھا؛ تازہ ترین غیر پری ریلیز اندراج کا ورژن بھی یہی ہے) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | ہر ایکشن کا GitHub ریلیز ٹیگ اس کے commit SHA تک resolve کیا گیا |
| **devcontainer** | devcontainers/images مینی فیسٹ اور `ghcr.io/devcontainers/features` ٹیگز |

### رن ٹائمز اور ماحول

| جزو | پہلے | اب | دستیاب تازہ ترین | ماخذ |
|---|---|---|---|---|
| Node.js (CI `node-version`) | سبق کے لیے کوئی CI نہیں | `26` | 26.15.0 "Lithium"، فعال LTS، 2026-12-07 کو جاری کیا گیا | nodejs.org |
| Node `engines` (ایکسٹینشن کا آغاز/حل) | `>=18.0.0`، npm `>=9.0.0` | `>=26`، npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (بینک API) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app، memory-game، ٹیسٹس) | کوئی نہیں | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | سبق کے لیے کوئی CI نہیں | `3.15` (Linux); `3.12` (مقامی بیک اینڈ میٹرکس) | 3.15.3 | python-versions مینی فیسٹ |
| Python (سبق کی README فائلیں) | ذکر نہیں کیا گیا | 3.12 یا اس سے نیا؛ اس میں شیل کے لحاظ سے مخصوص ورچوئل ماحول شامل ہیں | 3.15.3 | python-versions مینی فیسٹ |
| Dev container امیج | `universal:2` | `universal:6` | 6.1.16 | devcontainers/images مینی فیسٹ |
| Dev container کی Node فیچر | کوئی نہیں | `node:2` کے ساتھ `version: 26` (Node 26.15.0، npm 11.21.3 کی توثیق ہوئی) | فیچر 2.1.2 | ghcr.io ٹیگز؛ `@devcontainers/cli` 0.92.0 کی بلڈ `base:noble` |
| Dev container ایکسٹینشنز | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot کو 2026 کے اوائل میں Copilot Chat میں ضم کر دیا گیا؛ Azure Account جنوری 2025 میں فرسودہ قرار دیا گیا | VS Code بلاگ 2025-11-04؛ vscode-azure-account README |
| براؤزر ایکسٹینشن مینی فیسٹ | MV3 | MV3 (تبدیلی کی ضرورت نہیں) | MV3، Chrome کا موجودہ مینی فیسٹ ورژن ہے | Chrome ایکسٹینشن کی دستاویزات (developer.chrome.com سینڈباکس سے مسدود ہے، اس لیے اس تاریخ کو دوبارہ نہیں پڑھا گیا) |

پہلی مقامی جانچ میں `base:noble` استعمال کیا گیا کیونکہ میزبان پر ڈسک کی جگہ نہیں تھی۔ [میزبان شدہ dev-container جاب](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) نے بعد میں اصل `universal:6` کنفیگریشن بنائی اور شروع کی، اور اس کے اندر Node 26 اور `gh` کی توثیق کی۔

### npm پیکیجز

| جزو | پہلے | اب | دستیاب تازہ ترین | ماخذ |
|---|---|---|---|---|
| express (بینک API) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (بینک API، quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0۔ مسدود: eslint-plugin-react کا peer `eslint` ہے `^3 … ^9.7` | npm |
| prettier (بینک API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (ایکسٹینشن) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (ایکسٹینشن) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (ایکسٹینشن) | ^1.15.0 | ہٹا دیا گیا (پہلا مرحلہ: ^1.22.0)۔ اب ایکسٹینشن پہلے سے شامل `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (لاک 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN، روٹ سائٹ) | بغیر ورژن مقرر کیے `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`۔ docsify 5.x میں، `lib/` میں پرانی 4.13.1 بلڈ موجود ہے، اس لیے سائٹ docsify 4 کا کوڈ چلا رہی تھی | `docsify@5.1.0/dist/docsify.min.js`، جسے SRI کے ساتھ پن کیا گیا (پہلے مرحلے میں 4.13.1 پن کیا گیا) | 5.1.0 | npm `docsify` dist-tags اور 5.1.0 tarball، 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (تیرتا ہوا) | SRI کے ساتھ 0.9.0 پن کیا گیا | 0.9.0 | npm |
| docsify-to-pdf (روٹ devDependency) | 0.0.5 | ہٹا دیا گیا: اس کی جگہ `scripts/build-pdf.mjs` | 0.0.5، آخری بار 2020-04-03 کو شائع ہوا (غیر برقرار رکھا گیا) | npm |
| marked (روٹ، PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (روٹ، PDF) | — | 1.65.2 (بالکل وہی، جو `tests/`کے برابر ہے، اس لیے دونوں Chromium revision 1255 استعمال کرتے ہیں) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 اور تین 6.x ورژنز | jsDelivr سے 7.3.1، جو npm mirror اور SRI سے مطابقت رکھتا ہے | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [ریلیز](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| بینک کا جامد سرور | lite-server 2.6.1 | SPA fallback کے ساتھ http-server | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Python پیکیجز، AI ماڈل اور ایکشنز

| جزو | پہلے | اب | دستیاب تازہ ترین | ماخذ |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | README فائلوں میں ورژن پن نہیں کیا گیا | README فائلیں جوں کی توں؛ CI میں 3.66.0 پن ہے / 0.166.0 / 0.56.0 / 1.2.4 | وہی | PyPI |
| langchain / langchain-openai / requests | ورژن پن نہیں کیا گیا | CI میں 1.5.3 پن ہے / 1.8.8 / 2.34.2 | وہی | PyPI |
| AI اینڈپوائنٹ اور ماڈل (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`۔ README فائلوں میں Microsoft Foundry دکھایا گیا ہے (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) اور Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models کو 2026-07-30 کو مکمل طور پر ریٹائر کر دیا گیا | GitHub changelog، 2026-07-01؛ Foundry `/openai/v1` اینڈپوائنٹ اور `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`، اور `gemma4:e4b` اس کے `integration/reg_release_test.go` (سب 2026-12-09 کو پڑھے گئے) |
| Carbon ڈیٹا API (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS اب resolve نہیں ہوتا) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: مفت، کلید درکار نہیں، CORS (`access-control-allow-origin: *`)، CC BY 4.0۔ مثال کا علاقہ `SW1A` | Electricity Maps، جو CO2 Signal کا جانشین ہے، کے لیے بامعاوضہ پلان یا 14 دن کا ٹرائل درکار ہے | docs.carbonintensity.org.uk (carbon-intensity/api-definitions)، 2026-12-09 کو پڑھا گیا؛ 2026-12-09 کو GitHub runner سے براہِ راست جوابات |
| ٹیسٹنگ کے ٹولز (نیا) | — | @playwright/test 1.65.2، http-server 14.1.1، markdownlint-cli2 0.24.2، pytest 9.2.0، httpx 0.29.0 | وہی | npm، PyPI |
| actions/checkout | v3.7.0، v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub ریلیزز |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub ریلیزز |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub ریلیزز |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | GitHub ریلیزز |
| OSDKDev/lock-issues | v1.1 (node12) | ہٹا دیا گیا (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | وہی | GitHub ریلیزز |

## ہر نمونے کے نتائج

«پہلے» سے مراد نتیجہ ہے `main` پر `93b9967a`۔ انسٹال اور بلڈ صاف فولڈر سے چلائے گئے۔ براؤزر چیکس Playwright کی یہ specs ہیں [`tests/specs/`](../../tests/specs).

| راستہ | انسٹال | بلڈ | چلائیں | براؤزر چیک | پہلے → بعد میں، اور خرابی کی وجہ |
|---|---|---|---|---|---|
| `index.html` + `docs/` (docsify سائٹ) | روٹ `npm ci`: ❌ EINTEGRITY → ✅ | اسباق کی PDF: `npm run convert` ✅ (24 اسباق، 449 صفحات) | ✅ | 3/3 ✅ | ❌ → ✅۔ Google Fonts `<link>` پہلے `<!DOCTYPE>` quirks mode کو زبردستی فعال کر رہا تھا۔ config کے اندر موجود ایک HTML tag `<script>` روک رہا تھا `window.$docsify` (نام، navbar، aliases) کو چلنے سے۔ تمام 18 غیر انگریزی navbar لنکس 404 صفحے پر کھلتے تھے۔ docsify کا ورژن مقرر نہیں تھا (اب 5.1.0 `dist/` SRI کے ساتھ)۔ PDF ٹول کی جگہ دوسرا ٹول استعمال کیا گیا (روٹ npm audit 17 → 0). |
| `3-terrarium/solution` | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | 1/1 ✅ (پودے لوڈ ہوتے ہیں، جار میں گھسیٹیں) | ✅ → ✅۔ Font Awesome میں SRI شامل کیا گیا۔ README: Windows کا متبادل `touch`. |
| `4-typing-game/solution` | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | 2/2 ✅ (دو بار کھیلیں، غلط حرف کا پیغام) | ❌ → ✅۔ نقل شدہ `<body>`/`<h1>` اور `...existing code...` جگہ پُر کرنے والے متن؛ پہلے کھیل کے بعد ان پٹ غیر فعال ہی رہا۔ |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (غیر پیک شدہ حالت میں لوڈ ہوتا ہے، popup رینڈر ہوتا ہے) | ✅ → ✅۔ npm audit 9 → 0۔ |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (popup رینڈر ہوتا ہے اور فرضی API سے کاربن ڈیٹا دکھاتا ہے؛ API پوسٹ کوڈ مسترد کرے تو دوستانہ پیغام دکھاتا ہے) + 1 `@live` حقیقی API کے خلاف ٹیسٹ | ❌ → ✅. `calculateColor is not defined` strict-mode bundle میں، اس لیے جمع کرانے سے کچھ نہیں ہوتا تھا۔ npm audit 8 → 0۔ جس CO2 Signal API کو یہ کال کرتا تھا وہ اب موجود نہیں: اب یہ مفت Carbon Intensity API استعمال کرتا ہے، `fetch` axios کے بجائے، اور `host_permissions` صرف اسی ہوسٹ کے لیے کے بجائے `<all_urls>`۔ API کی دستاویزات مثال کے طور پر دیتی ہیں `SW1` لیکن لائیو API اسے مسترد کرتی ہے (400 "No postcode match can be found.")؛ اسباق میں استعمال کیا گیا ہے `SW1A`، جو کام کرتا ہے۔ |
| `6-space-game/2-drawing-to-canvas/solution` | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | ✅ (ہیرو اور دشمن بنائے گئے) | ❌ → ✅. `<script src="app.js">` موجود نہیں تھا، اس لیے canvas خالی رہا۔ ستارے کے لیے ایسا فونٹ استعمال ہوا جو کبھی رینڈر نہیں ہوا۔ |
| `6-space-game/{3,4,5,6}-*/solution` اور تمام `your-work` ابتدائی کردار | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | 10/10 ✅ (رینڈر ہوتے ہیں، تیر والے بٹن ہیرو کو حرکت دیتے ہیں، کھیل ختم اور دوبارہ شروع ہوتا ہے) | ✅ → ✅. |
| `6-space-game/solution` (بہتر بنایا گیا) | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | 1/1 ✅ (شروع ہوتا ہے، بٹنوں پر ردعمل دیتا ہے، وقفہ ہوتا ہے) | ❌ → ✅۔ غلط SRI hash نے Font Awesome کو روک دیا؛ manifest اور 3 mp3 فائلوں پر 404 ملا؛ `<style>` باہر تھا `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (غلط lockfile) → ✅ | لاگو نہیں/لاگو نہیں | ✅ | `npm test`، API رجسٹر/لاگ اِن/ٹرانزیکشن اور CORS ✅ | Express 5، ESLint 10، audit 5 → 0۔ `npm run lint` اب کامیاب Prettier چیک کو نافذ کرتا ہے۔ |
| `7-bank-project/solution` (فرنٹ اینڈ) | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | رجسٹر کریں، لاگ اِن کریں، تازہ کریں `/dashboard`، اکاؤنٹ کا نام تصدیق کریں، ٹرانزیکشن شامل کریں، اور نامعلوم صارف کو سنبھالیں ✅ | local storage میں اکاؤنٹ ڈیٹابیس کے بجائے تدریسی API استعمال کرتا ہے۔ دہرائے گئے فارم handlers، غیر فعال تھیم ٹوگل اور کرنسی کے لحاظ سے مخصوص Amount آئیکن ہٹا دیے گئے۔ |
| `9-chat-project/solution/backend/python` | pip ✅ | لاگو نہیں/لاگو نہیں | `python api.py`: ❌ exit 3 → ✅ | 8 pytest ✅ (LLM کو مقامی جعلی سرور کے ذریعے فرضی بنایا گیا) | ❌ → ✅. `uvicorn.run(app, reload=True)` باہر نکلتا ہے؛ `.env` لوڈ ہی نہیں کیا گیا۔ دوسرے مرحلے میں، متروک GitHub Models endpoint کی جگہ یہ استعمال ہوا `LLM_*` settings، اور اختیاری sampling parameters صرف اس وقت بھیجے جاتے ہیں جب سیٹ ہوں (reasoning ماڈلز انہیں مسترد کرتے ہیں). |
| `9-chat-project/solution/frontend` | لاگو نہیں/لاگو نہیں | لاگو نہیں/لاگو نہیں | ✅ | 2/2 ✅ (پیغام بھیجیں، جواب دکھایا جاتا ہے؛ Enter؛ خالی ان پٹ مسترد) | ❌ → ✅. `BASE_URL` ایک معاون کے Codespace کا URL تھا جس کے آخر میں slash تھا۔ غائب manifest پر 404 ملا۔ |
| `10-ai-framework-project/code/python` | pip ✅ | لاگو نہیں/لاگو نہیں | جعلی سرور کے ساتھ ✅ | 3 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅۔ hard-coded GitHub Models endpoint متروک ہو چکا ہے، اس لیے سیکھنے والوں کے لیے ناکام ہوتا تھا۔ اب scripts یہ پڑھتی ہیں `LLM_BASE_URL`, `LLM_API_KEY` اور `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅، 777.21 kB کے بجائے 95.29 kB کا entry | ✅ | 8/8 ✅: ڈیٹا کی سالمیت، تکمیل، deep link، علاقائی مماثلتیں، انگریزی متبادل، بالکل ایک فارسی locale chunk اور RTL مواد | تمام 16 locale فائلیں sparse checkout میں دستیاب ہیں۔ براؤزر صرف منتخب فائل ڈاؤن لوڈ کرتا ہے۔ نہ بڑے chunk کی تنبیہ، نہ debug dump۔ Audit 16 → 0۔ |
| `memory-game` | `npm ci` ✅ | `next build` ✅، فونٹ ڈاؤن لوڈ یا inferred-root تنبیہ کے بغیر | ✅ | 4/4 ✅ (ابتدائی بورڈ، جیت، ملتے جوڑے پر دوبارہ کلک، طاق گرڈ سائز) | `next dev` کھیل کو تخلیق کیے بغیر پیش کیا `AGENTS.md`plugins کی معاونت کردہ peer ranges میں ESLint 9 برقرار رکھتا ہے۔ Audit 18 → 0۔ |

صرف مواد والے اسباق markdown lint اور آف لائن لنک چیک میں کامیاب ہیں:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- بینک کے ذیلی اسباق
- ایکسٹینشن کے اسباق 1–3

دو markdown خرابیاں درست کی گئیں:
- بینک کے دو سبقوں کے جدولوں کا پورا دوسرا کالم GitHub پر غائب ہو جاتا تھا (MD056).
- Git-Basics کے چھ اسکرین شاٹس میں alt text نہیں تھا (MD045).

### Windows، macOS اور Linux میں READMEs کے کمانڈز

| README کمانڈ | مسئلہ | حیثیت |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | PowerShell اور Command Prompt میں ناکام ہوتا ہے | **درست کیا گیا** (Windows کا متبادل شامل کیا گیا) |
| `9-chat-project`: venv فعال کرنا | صرف دکھاتا تھا `source ./venv/bin/activate` | **درست کیا گیا**: Bash `source`، PowerShell `Activate.ps1`، Command Prompt `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | صرف Bash | **درست کیا گیا**: PowerShell (`$env:LLM_…`) ہر ایک کے ساتھ دکھایا گیا، اور ایک `.env` فائل کا اختیار |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | بہت سے macOS اور Linux سسٹمز پر کمانڈ یہ ہے `python3` | **درست کیا گیا**: `python3 -m venv` یا Windows `py -3 -m venv`; `python -m pip` فعال کرنے کے بعد |

PR میٹرکس Linux پر چلتا ہے۔ مکمل ہفتہ وار/دستی ٹیسٹ میں مقامی Windows اور macOS پر بینک API کے ٹیسٹ اور فرضی اسباق 9–10 بھی انسٹال اور چلائے جاتے ہیں۔ اس سے backends ٹیسٹ ہوتے ہیں، ان آپریٹنگ سسٹمز پر ہر مثالی shell کمانڈ یا براؤزر نہیں۔

## سیکیورٹی

### npm audit (کل، کم / درمیانہ / زیادہ / انتہائی)

آئیکن اپ گریڈ کے بعد 2026-12-09 کو تمام سات npm lockfiles دوبارہ چیک کیں: **0 مسائل** root، extension starter، extension solution، bank API، quiz، memory game اور tests میں سے ہر ایک میں۔ یہ registry audit ہے، Microsoft کے نجی Dependabot alerts تک رسائی نہیں۔

| پیکیج | پہلے | بعد میں | نوٹس |
|---|---|---|---|
| روٹ (PDF ٹولنگ) | 17 (1 / 5 / 11 / 0) | **0** | تمام مسائل docsify-to-pdf 0.0.5 (Puppeteer 1.x) اور اس کے docsify-cli 4.4.4 اور docsify 4 کے انحصارات سے آئے، اور `npm audit fix` نے مسئلہ مزید بڑھایا۔ docsify-to-pdf کی جگہ یہ استعمال کیا گیا `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | بشمول next میں ایک انتہائی سنگین مسئلہ |
| `tests` (نیا) | — | **0** | دوسرے مرحلے کے audit میں 6 (4 / 1 / 1 / 0)ملے: `cdn-docsify-4.13.1` alias نے marked 1.2.9 شامل کیا (تین ReDoS advisories، مثلاً [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96))، اور markdownlint-cli2 نے katex 0.16.47 شامل کیا ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7)، جو 0.18.2 میں درست کیا گیا)۔ سائٹ اور alias کو docsify 5.1.0 پر منتقل کیا گیا (marked 18)، اور ایک npm `overrides` entry، micromark-extension-math کی اجازت ملنے تک katex 0.19.1 کو مقرر کرتی ہے۔ |

### Workflow کی اجازتیں

| Workflow | پہلے | بعد میں |
|---|---|---|
| links.yml | job `issues: write` | اوپری سطح `contents: read`؛ job `contents: read`, `issues: write` |
| lock.yml | **کوئی پابندی نہیں** (repository کا ڈیفالٹ token) | اوپری سطح `{}`؛ job `issues: write` |
| stale.yml | job `issues`, `pull-requests: write` | اوپری سطح `{}`؛ job میں کوئی تبدیلی نہیں |
| SWA deploy | **کوئی پابندی نہیں** | ہٹا دیا گیا |
| daily-repo-status | اوپری سطح `{}`؛ agent کو پڑھنے کی اجازت؛ محفوظ outputs `issues: write`؛ نتیجہ `discussions`/`issues`/`pull-requests: write` | generated workflow اور source ہٹا دیے گئے، بشمول ان کے Copilot secret پر انحصار اور لکھنے کی اجازتیں |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` paths-filter کے لیے) |

دیگر حفاظتی اقدامات:
- کسی workflow کو pull requests پر secret کی ضرورت نہیں۔
- تبدیل شدہ workflows میں تمام checkouts یہ استعمال کرتے ہیں `persist-credentials: false`.
- ہر action reference مکمل SHA ہے۔
- براؤزر ایکسٹینشن کا `host_permissions` یہاں سے تبدیل ہوا `<all_urls>` سے `https://api.carbonintensity.org.uk/*` صرف۔

### Subresource Integrity

ہر مقررہ CDN `<link>`/`<script>` انگریزی HTML میں اب `integrity` اور `crossorigin`.

docsify سائٹ لوڈ ہوتی ہے `docsify@5.1.0/dist/docsify.min.js`پیکیج کا `lib/docsify.min.js` نسخہ 4.13.1 رپورٹ کرتا ہے: یہ ایک پرانی v4 build ہے جس میں اب بھی پرانا marked شامل ہے، اس لیے `lib/` path استعمال کرنے سے `npm audit` خطرناک کوڈ ہٹائے بغیر یہ مسئلہ حل ہو جائے گا۔ 4.13.1 اور 5.1.0 کے ساتھ ہوم پیج اور ایک سبق کے اسکرین شاٹس یکساں ہیں، سوائے اس کے کہ docsify 5 اب navbar کے نیچے مواد کی پہلی سطر نہیں چھپاتا۔ Google Fonts CSS کو دانستہ طور پر SRI کے بغیر چھوڑا گیا ہے: یہ ہر براؤزر میں مختلف ہوتی ہے، اس لیے کوئی مقررہ hash اس سے مطابقت نہیں رکھ سکتا۔ کوئی متروک لائبریری CDN سے لوڈ نہیں ہوتی۔

## مردہ لنکس ملے

صرف انگریزی فائلیں۔ مقامی لنکس (فائل سے فائل تک): **0 خراب**, lychee 0.24.2 سے جانچے گئے `--offline` کے ساتھ `--include-fragments` دستاویزات پر۔

| لنک | مقام | حالت |
|---|---|---|
| `/translations/<lang>/README` (18 navbar اندراجات) | `docs/_navbar.md` | **درست**: ہر غیر انگریزی اندراج docsify کے 404 صفحے پر کھلتا تھا |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` سطریں 27، 133 | 404 (GitHub Models بند کر دیا گیا). **درست**: اس کی جگہ Microsoft Foundry اور Ollama کی تنصیب کا طریقہ دیا گیا |
| `https://models.github.ai/inference` | 9-chat README (×6), `llm.py`؛ 10-ai README (×10), `app.py`, `app-chat.py`, `app-tools.py` | سروس 2026-07-30 کو بند ہو گئی؛ DNS نام حل نہیں کرتا۔ **درست**: اس کی جگہ `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` سطریں 412، 420؛ `solution/src/index.js` سطر 37 | DNS نام حل نہیں کرتا۔ اس کا جانشین Electricity Maps بامعاوضہ پلان یا 14 دن کا آزمائشی استعمال مانگتا ہے۔ **درست**: اس کی جگہ مفت Carbon Intensity API دیا گیا |
| `channel9.msdn.com` JavaScript اور Node.js کی سیریز | کورس کا اشاریہ | **بدل دیا گیا** Microsoft Learn پر متعلقہ شوز سے۔ |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` سطر 56 (VS Code میں کھولنے کا badge، مسئلہ #1587) | GitHub runner سے کوئی DNS ریکارڈ نہیں ملا۔ **درست**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | سبق 1-1، سطر 668 | 404. **درست**: `docs.kde.org/stable_kf6/…` (200; `stable5` یہ بھی 404 ہے) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | سبق 1-3، سطر 78 | 404، کیونکہ `/` سے پہلے `?`. **درست**: سلیش ہٹا دی گئی (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` سطر 956 | 404. **درست**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` سطر 654 | Nomensa کی نئی برانڈنگ کے بعد 404۔ **درست**: WebAIM کی معنوی ساخت کی رہنمائی (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | سبق 5-2 کی مشق | Numbers API ہر path پر 404 دیتا ہے؛ Quotable کا سرٹیفکیٹ ختم ہو چکا ہے۔ **درست**: Useless Facts API اور DummyJSON Quotes، دونوں مفت اور کلید کے بغیر (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | سبق 5 (5 فائلیں), `tests/` | 2026-12-09 کو runner کے تین جائزوں میں وقت ختم ہوا یا کنکشن ری سیٹ ہوا۔ **درست**: GitHub Pages پر سرکاری دستاویزات کی build، `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | خودکار طور پر تیار کیا گیا "دیگر کورسز" بلاک | **خطرہ کم کیا گیا**, ماخذ میں درست نہیں کیا گیا: براہِ راست لنک [IoT کورس](https://github.com/microsoft/IoT-For-Beginners) اب اس بلاک سے پہلے ہے۔ شارٹ کٹ کے مالک کو redirect درست کرنا ہوگا۔ |
| `…/stargazers/`, `…/watchers/` | مرکزی badges | سائن آؤٹ حالت میں 404۔ یہ تبدیلی [اصل پروجیکٹ #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968)کی طرف سے ہونی چاہیے؛ معاون کے کام کو بدلنے کے بجائے معمول کے جائزے کے ذریعے اسے ضم کریں۔ |
| `docs.microsoft.com` | انگریزی نصاب اور سکیورٹی رہنمائی | حوالہ جات Microsoft Learn پر منتقل کیے گئے، بشمول `/training/` اور Chromium DevTools کے راستے۔ اس رپورٹ میں تاریخی URLs ثبوت ہیں، سیکھنے والوں کے لیے ہدایات نہیں۔ |

پہلی runner جانچ میں 1,007 مقامات پر 29 خامیاں سامنے آئیں۔ [بعد کی#1988 کی جانچ](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) میں 24 خامیاں اور ایک timeout سامنے آیا۔ [پہلی اصلاحی جانچ](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) میں 1,054 مقامات پر 22 خامیاں اور ایک timeout سامنے آیا؛ منتقل کیے گئے Microsoft Learn URLs میں سے کوئی بھی اس کی خامیوں میں شامل نہیں تھا۔ [اگلی جانچ](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) Node.js ڈاؤن لوڈ، IBM کے checker اور MDN رہنمائیوں سے براہِ راست لنک کرنے کے بعد 16 خامیوں اور صفر timeouts تک آ گئی۔ اس نے نئے CERN تاریخ کے صفحے پر 404 بھی پکڑا، جسے بعد میں MDN کے ویب کی ابتدا سے متعلق مضمون سے بدل دیا گیا۔

جن fork میں issues غیر فعال ہوں، وہاں workflow issue بنانا چھوڑ دیتا ہے، اپنے نتائج خلاصے میں شائع کرتا ہے، اور حل نہ ہونے والے لنکس پر ناکامی کے ساتھ ختم ہوتا ہے۔ 403 یا 429 کے لیے کوئی allowlist شامل نہیں کی گئی۔ تیسرے فریق کے باقی حوالہ جات، interactive pens اور Azure deployment بٹن برقرار رکھے گئے ہیں: خودکار انکار اس بات کا ثبوت نہیں کہ وہ سیکھنے والوں کے لیے ناکام ہیں یا کام کرتے ہیں۔

## تصدیق کے 16 نتائج کا فیصلہ

**11 درست، 4 کا خطرہ کم کیا گیا، 1 کے لیے repository منتظم کی کارروائی درکار ہے.** “درست” کا مطلب ہے کہ اس شاخ میں رپورٹ شدہ خرابی دور کر دی گئی۔ “خطرہ کم کیا گیا” کا مطلب ہے کہ سیکھنے والوں کے پاس آگے بڑھنے کا آزمایا ہوا راستہ موجود ہے، لیکن بنیادی سروس یا انحصار کی پابندی اب بھی برقرار ہے۔ یہ تعداد اصل 16 نتائج کے لیے ہے، GitHub issues کی تعداد یا بیرونی لنکس کی تعداد کے لیے نہیں۔

| # | نتیجہ | حالت | تبدیلی اور ثبوت |
|---|---|---|---|
| 1 | ماڈل فراہم کنندہ کی لاگت اور ہارڈویئر | خطرہ کم کیا گیا | یہ [مقامی echo مشق](10-ai-framework-project/solution/README.md#practice-without-a-model) نہ اکاؤنٹ مانگتی ہے نہ ماڈل ڈاؤن لوڈ۔ یہ حقیقی زبان سازی کے بجائے پیغامات کی مشق ہے۔ دونوں پروجیکٹ اب بھی Foundry اور Ollama کی حمایت کرتے ہیں؛ فرضی ٹیسٹوں کا مجموعہ کسی سے بل لیے بغیر tool calls کی جانچ کرتا ہے۔ |
| 2 | کاربن کا ڈیٹا صرف برطانیہ کے لیے ہے | خطرہ کم کیا گیا | یہ [ایکسٹینشن کا جائزہ](5-browser-extension/README.md) اب پیش گوئی شدہ اخراج اور گھرانے کے استعمال میں فرق واضح کرتا ہے۔ دنیا بھر کے سیکھنے والے موازنہ کر سکتے ہیں `SW1A` اور `RG41` بغیر پتہ دیے یا کلید کے لیے ادائیگی کیے۔ دنیا بھر کے ڈیٹا کا کوئی دعویٰ نہیں۔ |
| 3 | پروجیکٹ کی ہدایات غائب ہیں یا ان میں عدم مطابقت ہے | درست | AI حل اب اصل scripts چلاتا ہے؛ memory رہنما بورڈ کی وضاحت کرتا ہے؛ typing رہنما حل کے `index.js` اور `index.css`کا استعمال کرتا ہے۔ space-game کی رہنمائی کو #1989. |
| 4 | 2021 کی تاریخ والا شائع شدہ PDF | درست | بدل دیا گیا [جمع کردہ PDF](../../pdf/readme.pdf): 24 بنیادی اسباق، 449 صفحات۔ Chromium نے تمام 44 مقامی تصاویر کی تصدیق کی؛ 13 بیرونی پیش نظاروں کو وضاحتی، قابلِ کلک ویڈیو لنکس میں بدل دیا گیا۔ CI نیا ڈاؤن لوڈ کے قابل artifact بناتا ہے اور تصاویر غائب ہونے پر ناکام ہوتا ہے۔ |
| 5 | Python کی تنصیب اور OS کے فرق | درست | کم از کم Python 3.12، پلیٹ فارم کے مطابق launchers اور activation شامل کیے۔ مقامی CI کسی حقیقی کلید کے بغیر bank API اور دونوں Python پروجیکٹ نصب کرکے چلاتا ہے۔ |
| 6 | غیر فعال bank کنٹرولز اور گمراہ کن کرنسی | درست | غیر فعال ٹوگل ہٹا دیا؛ رنگ اب بھی نظام کی ترجیح کے مطابق ہیں۔ ڈیش بورڈ اصل اکاؤنٹ صارف دکھاتا ہے اور کسی کرنسی کا مفروضہ قائم کیے بغیر Amount کا لیبل لگاتا ہے۔ براؤزر ٹیسٹ سائن ان کرکے ڈیش بورڈ کو تازہ کرتا ہے۔ |
| 7 | Font Awesome کا بڑا اپ گریڈ | درست | انگریزی HTML کے سات داخلی صفحات اور résumé کی مشق میں یکساں 7.3.1 CSS استعمال ہوتی ہے/SRI۔ حوالہ دی گئی تمام 62 icon classes پن کی گئی stylesheet میں موجود ہیں۔ canvas ٹیسٹ میں v7 کا مماثل solid face لازمی ہے، محض fallback glyph کافی نہیں۔ |
| 8 | فارسی غائب، quiz bundle فوراً لوڈ ہوتا ہے اور state مردہ ہے | درست | تمام 16 مقامی زبانیں ضرورت کے وقت لوڈ ہوتی ہیں۔ فارسی ٹیسٹ اصل سوال، RTL سمت اور مقامی زبان کی ایک درخواست کی جانچ کرتا ہے۔ entry کا سائز 777.21 سے کم ہو کر 95.29 kB رہ گیا؛ زبان کا سب سے بڑا chunk 74.06 kB تھا۔ |
| 9 | اگلی root تنبیہ، تیار کردہ رہنما اور ESLint کے peer انحصارات | خطرہ کم کیا گیا | گیم میں اب واضح root ہے، build کے وقت کوئی آن لائن font نہیں، اور کوئی تیار کردہ `AGENTS.md` حقیقی `next dev` آغاز کے وقت نہیں۔ ESLint 9 برقرار رکھیں، جب تک `eslint-plugin-react`, `eslint-plugin-import` اور `eslint-plugin-jsx-a11y` ESLint 10 کی حمایت کا اعلان نہ کریں (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 اور Microsoft Docs کے پرانے domains | درست | انگریزی کورس کی فائلوں میں Channel 9 کے دونوں حوالہ جات اور پرانے domain links بدل دیے گئے۔ دیکھیں [مردہ لنکس اور باقی بیرونی جانچ](#dead-links-found)؛ HTTP بلاکس کو تصدیق شدہ کامیابی نہیں گنا جاتا۔ |
| 11 | مترجم بغیر anchor والے sparse patterns دوبارہ بنا سکتا ہے | خطرہ کم کیا گیا | quiz کا ڈیٹا یہاں موجود ہے `locales/`: تیار کردہ اور anchor والے دونوں sparse patterns میں یہ برقرار رہتا ہے۔ CI صرف تیار کردہ paths کو خارج کرتا ہے اور quiz کے ڈیٹا میں تبدیلیوں کو منتخب کرتا رہتا ہے۔ کسی تیار کردہ بلاک یا ترجمے میں ترمیم نہیں کی گئی۔ |
| 12 | bank formatter کی ناکامیاں | درست | API کی ناکام دو فائلوں کو فارمیٹ کیا۔ `npm run lint` اب CI میں ESLint اور Prettier دونوں کی جانچ کرتا ہے۔ |
| 13 | Extension کا test script ہمیشہ ناکام ہوتا ہے | درست | دونوں packages سے placeholder ہٹا دیا گیا۔ جائزے میں اصل unpacked Chromium popup tests کے لنکس ہیں اور build کی لازمی شرائط درج ہیں۔ |
| 14 | فرسودہ bank development server | درست | دونوں رہنما استعمال کرتے ہیں `http-server` ایک single-page fallback کے ساتھ۔ حل کا ٹیسٹ بھی یہی اختیارات استعمال کرتا ہے اور تصدیق کرتا ہے کہ `/dashboard` refresh کے بعد بھی برقرار رہتا ہے۔ |
| 15 | عنوان کے قواعد غیر فعال ہیں | درست | MD001 اور MD023 فعال کیے اور رپورٹ شدہ چھ فائلوں کو درست کیا۔ انگریزی کی تمام 98 زیرِ نگرانی Markdown فائلیں توسیع شدہ قواعد پر پوری اترتی ہیں۔ |
| 16 | اپ اسٹریم ترتیبات اور دستی لنک جانچ | **منتظم کی کارروائی** | بیرونی workflow چلایا گیا۔ اب تمام PRs رپورٹ کرتے ہیں `CI summary`, خواہ کسی سبق میں تبدیلی نہ ہوئی ہو۔ Microsoft کے منتظم کو لازمی check اور Dependabot alert کی تصدیق کرنا ہوگی/سکیورٹی اپ ڈیٹ کی ترتیبات۔ تحفظ اور alerts کے endpoints نے HTTP 403 واپس کیا؛ کوئی ترتیب تبدیل نہیں کی گئی اور کسی alert کو بند کرنے کا دعویٰ نہیں کیا گیا۔ |

### act استعمال کرنے والے معاونین کے لیے نوٹس

act v0.2.99 میں ان workflows کے ساتھ تین مسائل ہیں۔ ان میں سے کوئی بھی GitHub runners پر پیش نہیں آتا۔

- `actions/upload-artifact` v7، act کے artifact server کے ساتھ ناکام ہوتا ہے (نامعلوم `mime_type` فیلڈ؛ خالی جگہوں کے بغیر `sig`)۔ اس کا حل act میں دو سطروں کا patch ہے، جو ابھی upstream میں شامل نہیں ہوا۔
- host mode میں (`-P ubuntu-latest=-self-hosted`), reusable-workflow کے matrix jobs بیک وقت چلتے ہیں، خواہ `--concurrent-jobs 1`ہو، اس لیے `playwright install --with-deps` apt lock پر ٹکرا سکتے ہیں۔ act کی ہر invocation میں ایک سبق چلائیں، ساتھ `--input lessons=<id>`.
- act وہ job نہیں چلاتا جس میں `if: always()` ناکام ہونے والے `needs` job کے بعد، اس لیے CI خلاصہ صرف کامیاب runs پر ظاہر ہوتا ہے۔ GitHub پر یہ ہمیشہ چلتا ہے۔

## دوسرا مرحلہ: اہم ترین خطرات

پہلی رپورٹ کے بعد، سب سے زیادہ خطرے والے پانچ کھلے مسائل اسی شاخ میں درست کیے گئے۔

| خطرہ | کیا بدلا | جانچ کس نے کی |
|---|---|---|
| GitHub Models، جسے اسباق 9 اور 10 میں استعمال کیا گیا، 2026-07-30 کو بند کر دیا گیا | `llm.py` اور سبق 10 کے تین scripts پڑھتے ہیں `LLM_BASE_URL`, `LLM_API_KEY` اور `LLM_MODEL` اور ان میں سے کوئی غائب ہو تو واضح پیغام کے ساتھ ناکام ہوتے ہیں۔ سبق 9 کا `call_llm` بھیجتا ہے `temperature`, `max_tokens` اور `top_p` صرف اسی وقت جب مقرر ہوں، کیونکہ reasoning models انہیں مسترد کرتے ہیں۔ READMEs میں token اور playground کے مراحل کی جگہ bash اور PowerShell کے لیے Microsoft Foundry اور Ollama کی تنصیب کا طریقہ دیا گیا ہے۔ root `.gitignore` نظرانداز کرتا ہے `.env`. | مقامی جعلی OpenAI server کے ساتھ 11 pytest ٹیسٹ؛ ہفتہ وار اور دستی runs پر 4 براہِ راست ٹیسٹ |
| سبق 5 میں استعمال ہونے والی CO2 Signal API اب موجود نہیں ہے | ایکسٹینشن مفت [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) کو کال کرتی ہے `fetch`، اس لیے API کی کوئی کلید اور axios درکار نہیں۔ پاپ اپ برطانیہ کا ایک پوسٹ کوڈ ایریا مانگتا ہے، جسے محفوظ کیا جاتا ہے `regionName`. `host_permissions` صرف اسی ہوسٹ کا احاطہ کرتا ہے۔ اسباق 1–3 اور جائزہ، آغاز اور حل کی README فائلیں کوڈ سے مطابقت رکھتی ہیں، اور پاپ اپ کے دونوں اسکرین شاٹس دوبارہ بنائے گئے۔ | دو فرضی براؤزر ٹیسٹ، نیز ایک `@live` ٹیسٹ جو ہفتہ وار اور دستی طور پر چلنے پر حقیقی API کو آزماتا ہے۔ پہلی لائیو کوشش ناکام ہوئی: دستاویزات میں دی گئی مثال `SW1` لائیو API اسے مسترد کرتی ہے۔ GitHub رنر سے کی گئی آزمائش سے پتا چلا کہ `SW1A`, `RG41`, `TF8` اور 19 دیگر ایریاز کام کرتے ہیں، جبکہ `SW1` اور شمالی آئرلینڈ کا `BT1` کام نہیں کرتے، اس لیے اسباق میں بدل کر `SW1A` استعمال کیا گیا اور فرضی جواب میں حقیقی جواب استعمال ہوتا ہے |
| "ترجموں کے بغیر کلون کریں" نے کوئز کا ڈیٹا چھوڑ دیا | `quiz-app/src/assets/translations/` کا نام بدل کر `locales/`رکھا گیا، تاکہ اینکر والے اور مترجم کے غیر اینکر والے دونوں پیٹرن اسے برقرار رکھیں۔ پرانے فولڈر کے لیے CI میں موجود استثنا ہٹا دیا گیا۔ | ایک محدود کلون جس میں `'/*' '!translations' '!translated_images'` کوئز کی تمام 17 ڈیٹا فائلیں برقرار رکھتا ہے، اور اس میں quiz-app بھی بن جاتا ہے؛ quiz-app spec 7/7 |
| بینک کا حل اسباق 2–4 سے مطابقت نہیں رکھتا تھا | حل دوبارہ بینک API کو کال کرتا ہے، جیسا کہ اسباق میں سکھایا گیا ہے، اور صرف `savedAccount` کو `localStorage`میں برقرار رکھتا ہے۔ لاگ اِن اور رجسٹر فارم دو بار منسلک کیے گئے تھے، اس لیے ہر جمع کرانے پر دو درخواستیں بھیجی جاتی تھیں؛ اب صرف ایک بار بھیجی جاتی ہے۔ پوشیدہ Pro آئیکن ہٹا دیا گیا۔ | بینک کا spec 4/4: ڈیٹا API تک پہنچتا ہے، نمونہ `test` اکاؤنٹ میں لاگ اِن ہوتا ہے، اور نامعلوم صارفین کو API کی خرابی دکھائی دیتی ہے |
| روٹ PDF ٹولنگ میں npm audit کے 17 نتائج تھے | `docsify-to-pdf` اور `docsifytopdf.js` کی جگہ استعمال کیے گئے `scripts/build-pdf.mjs` (کو marked اور Playwright کے ساتھ)، اسی `npm run convert` کمانڈ سے۔ اسباق کی CI، docsify جاب میں PDF بناتی ہے۔ | روٹ میں `npm audit`: صفر۔ مقامی اجرا: 24 اسباق، 449 صفحات، 57 شامل کردہ تصاویر |

## برانچ پر کیے گئے کمٹ

| کمٹ | تبدیلی |
|---|---|
| `15a179b9` fix(docsify) | سائٹ کی تشکیل، معیارات کا موڈ، docsify کا پن شدہ ورژن |
| `da4d9c57` fix(4-typing-game) | دہرایا گیا مارک اپ، دوبارہ کھیلنے کا اختیار |
| `cca490aa` fix(5-browser-extension) | `calculateColor`انحصار، انجن |
| `68100be0` fix(6-space-game) | سبق 2 کی اسکرپٹ، Font Awesome کا SRI، غائب اثاثے |
| `a0ee0f7d` fix(7-bank-project) | API لاک فائل، Express 5، ESLint 10 |
| `f5fe543d` fix(7-bank-project) | حل والی ایپ میں رجسٹریشن |
| `0bd07c01` fix(9-chat-project) | `python api.py`فرنٹ اینڈ کا URL |
| `b458db92` fix(quiz-app) | لوکل کا متبادل اور ڈیٹا |
| `667394de` chore(quiz-app) | Vite 8، Vue Router 5، ESLint 10 |
| `81bf086e` docs(quiz-app) | ترجمے کی رہنما ہدایات، مثال کا ورک فلو |
| `e48b21e8` fix(memory-game) | ملتے ہوئے جوڑے پر کلکس |
| `bd5f58f4` chore(memory-game) | Next 16.5، React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | لاک فائل |
| `ef289f10` chore(devcontainer) | universal:6، Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | نیویگیشن بار |
| `fefd3870` fix(docs) | بینک کی جدولیں، متبادل متن |
| `8dab9d74` test | Playwright اور pytest ٹیسٹ ہارنس |
| `1b39c04e` ci | سبق کی CI |
| `528828cb` ci | موجودہ ورک فلو |
| `f72655c4` chore(انحصار) | Dependabot |
| `404d679a` docs | CI اور ٹیسٹنگ |
| `da0cb08b` fix(readme) | محدود چیک آؤٹ کے پیٹرن |
| `f0608119` ci(quiz-app) | کوئز کے ڈیٹا میں تبدیلی پر CI چلائیں |
| `c901322e` docs(3-terrarium) | Windows کی کمانڈ |
| `98bdebb7` docs | توثیق کی رپورٹ |
| `0aa2734b` ci(daily-repo-status) | خراب روزانہ رپورٹنگ ورک فلو اور اس کے ماخذ کو ہٹائیں |
| `5890587b` fix(9-chat-project) | GitHub Models کے بجائے Microsoft Foundry یا Ollama |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` ترتیبات |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(ٹیسٹ) | `@live` ہفتہ وار اور دستی اجرا پر براؤزر ٹیسٹ |
| `682af5cc` fix(quiz-app) | میں کوئز کا ڈیٹا `locales/` |
| `6b61167b` fix(7-bank-project) | حل میں بینک API استعمال ہوتی ہے |
| `d37ddec2` chore(root) | PDF اسکرپٹ، docsify-to-pdf کی جگہ استعمال ہوتی ہے |
| `31a8fc33` docs | دوسرے مرحلے کے لیے رپورٹ کی تازہ کاری |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`، ایسا ایریا جسے لائیو API قبول کرتی ہے |
| `c9d339b6` docs | حتمی اجرا اور SW1A کی دریافت |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | خالی ابتدائی بنڈل، Node 26 کی اجازت دیں |
| `141460f1` docs | کورس کی تعمیر کی توثیق کی اصلاح |
| (سکیورٹی کا مرحلہ) fix(docsify-site) | docsify 5.1.0 `dist/` تعمیر اور katex کی اووررائیڈ سے audit صاف ہوتا ہے `tests/` آڈٹ |
| (سکیورٹی کا مرحلہ) fix(docs) | رنر کے لنک چیک میں پائے گئے غیر فعال انگریزی لنکس، بشمول VS Code بیج (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->