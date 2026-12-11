## ویب ڈویلپمنٹ کے ابتدائی افراد کے لیے GIT کی بنیادی باتیں👶


## کیا ہے `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* تقسیم شدہ ورژن کنٹرول
* متعدد ڈویلپرز کے درمیان کام میں ہم آہنگی پیدا کرتا ہے  
* کس نے کیا تبدیلیاں کیں اور کب
* کسی بھی وقت پچھلی حالت پر واپس جائیں
* مقامی اور ریموٹ ریپوزٹریز

## GIT کے تصورات
* کوڈ کی تاریخ کا ریکارڈ رکھتا ہے
* آپ کی فائلوں کے "اسنیپ شاٹس" لیتا ہے
* آپ "کمیٹ" کر کے طے کرتے ہیں کہ اسنیپ شاٹ کب لینا ہے
* آپ کسی بھی وقت کسی بھی اسنیپ شاٹ پر جا سکتے ہیں
* کمیٹ کرنے سے پہلے فائلوں کو اسٹیج کر سکتے ہیں

### Git اور GitHub میں فرق

| Git | GitHub |
| ------- | ----------- |
| Git ایک سافٹ ویئر ہے | GitHub ایک کلاؤڈ سروس ہے |
| Git سسٹم پر مقامی طور پر انسٹال ہوتا ہے | GitHub ویب پر ہوسٹ کیا جاتا ہے |
| یہ کمانڈ لائن ٹول ہے | یہ گرافیکل یوزر انٹرفیس ہے |
| Git کی دیکھ بھال Linux کرتا ہے | GitHub کی دیکھ بھال Microsoft کرتا ہے |
| اس کی توجہ ورژن کنٹرول اور کوڈ شیئر کرنے پر ہے | اس کی توجہ سورس کوڈ کی مرکزی ہوسٹنگ پر ہے |
| Git اوپن سورس لائسنس کے تحت ہے | GitHub میں مفت اور استعمال کے مطابق ادائیگی والے درجے شامل ہیں |
| Git 2005 میں جاری ہوا | GitHub 2008 میں جاری ہوا |


## GIT کی تنصیب
* لینکس(Debian)
    `$sudo apt-get install git`
* لینکس(Fedora)
    `$sudo yum install git`
* [ڈاؤن لوڈ کریں](http://git-scm.com/download/mac) Mac کے لیے
* [ڈاؤن لوڈ کریں](http://git-scm.com/download/win) Windows کے لیے


### تنصیب کے مراحل: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. اور پھر اگلا جاری رکھیں > اگلا > اگلا > <b>انسٹال کریں</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### تنصیب کے بعد، Git Bash کے ذریعے Git کو ترتیب دیں
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## Git کمانڈز
___

### پروجیکٹس حاصل کرنا اور بنانا

| کمانڈ | تفصیل |
| ------- | ----------- |
| `git init` | مقامی Git ریپوزٹری شروع کریں |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | ریموٹ ریپوزٹری کی مقامی کاپی بنائیں |

### اسنیپ شاٹ لینے کی بنیادی کارروائیاں

| کمانڈ | تفصیل |
| ------- | ----------- |
| `git status` | حالت دیکھیں |
| `git add [file-name.txt]` | اسٹیجنگ ایریا میں فائل شامل کریں |
| `git add -A` | تمام نئی اور تبدیل شدہ فائلیں اسٹیجنگ ایریا میں شامل کریں |
| `git commit -m "[commit message]"` | تبدیلیاں کمیٹ کریں |
| `git rm -r [file-name.txt]` | فائل ہٹائیں (یا فولڈر) |
| `git push` | ریموٹ ریپوزٹری پر پش کریں |
| `git pull` | ریموٹ ریپوزٹری سے تازہ ترین تبدیلیاں پل کریں |

### برانچ بنانا اور ضم کرنا

| کمانڈ | تفصیل |
| ------- | ----------- |
| `git branch` | برانچز کی فہرست دیکھیں (ستارہ موجودہ برانچ کو ظاہر کرتا ہے) |
| `git branch -a` | تمام برانچز کی فہرست دیکھیں (مقامی اور ریموٹ) |
| `git branch [branch name]` | نئی برانچ بنائیں |
| `git branch -D [branch name]` | برانچ حذف کریں |
| `git push origin --delete [branch name]` | ریموٹ برانچ حذف کریں |
| `git checkout -b [branch name]` | نئی برانچ بنائیں اور اس پر سوئچ کریں |
| `git checkout -b [branch name] origin/[branch name]` | ریموٹ برانچ کلون کریں اور اس پر سوئچ کریں |
| `git branch -m [old branch name] [new branch name]` | مقامی برانچ کا نام تبدیل کریں |
| `git checkout [branch name]` | برانچ پر سوئچ کریں |
| `git checkout -` | آخری بار چیک آؤٹ کی گئی برانچ پر سوئچ کریں |
| `git checkout -- [file-name.txt]` | فائل میں کی گئی تبدیلیاں مسترد کریں |
| `git merge [branch name]` | برانچ کو فعال برانچ میں ضم کریں |
| `git merge [source branch] [target branch]` | برانچ کو ہدف برانچ میں ضم کریں |
| `git stash` | تبدیلیوں کو غیر صاف ورکنگ ڈائریکٹری میں اسٹیش کریں |
| `git stash clear` | اسٹیش کی گئی تمام اندراجات ہٹائیں |

### پروجیکٹس شیئر کرنا اور اپ ڈیٹ کرنا

| کمانڈ | تفصیل |
| ------- | ----------- |
| `git push origin [branch name]` | برانچ کو اپنی ریموٹ ریپوزٹری پر پش کریں |
| `git push -u origin [branch name]` | تبدیلیاں ریموٹ ریپوزٹری پر پش کریں (اور برانچ یاد رکھیں) |
| `git push` | تبدیلیاں ریموٹ ریپوزٹری پر پش کریں (یاد رکھی گئی برانچ) |
| `git push origin --delete [branch name]` | ریموٹ برانچ حذف کریں |
| `git pull` | مقامی ریپوزٹری کو تازہ ترین کمیٹ تک اپ ڈیٹ کریں |
| `git pull origin [branch name]` | ریموٹ ریپوزٹری سے تبدیلیاں پل کریں |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | ریموٹ ریپوزٹری شامل کریں |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | ریپوزٹری کی اوریجن برانچ کو SSH پر سیٹ کریں |

### معائنہ اور موازنہ

| کمانڈ | تفصیل |
| ------- | ----------- |
| `git log` | تبدیلیاں دیکھیں |
| `git log --summary` | تبدیلیاں دیکھیں (تفصیل سے) |
| `git log --oneline` | تبدیلیاں دیکھیں (مختصراً) |
| `git diff [source branch] [target branch]` | ضم کرنے سے پہلے تبدیلیوں کا پیش منظر دیکھیں |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->