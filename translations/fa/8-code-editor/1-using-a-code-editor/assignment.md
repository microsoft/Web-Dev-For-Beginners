# ساخت وب‌سایت رزومه با استفاده از VSCode.dev

با ساخت یک وب‌سایت رزومه حرفه‌ای که مهارت‌ها و تجربه‌تان را در قالبی تعاملی و مدرن به نمایش می‌گذارد، چشم‌انداز شغلی خود را متحول کنید. به‌جای ارسال فایل‌های PDF سنتی، تصور کنید وب‌سایتی شیک و واکنش‌گرا در اختیار استخدام‌کنندگان می‌گذارید که هم صلاحیت‌های شما و هم توانایی‌های توسعه وب‌تان را نشان می‌دهد.

این تمرین عملی همه مهارت‌هایی را که در VSCode.dev آموخته‌اید به کار می‌گیرد و در عین حال چیزی واقعاً مفید برای مسیر شغلی‌تان می‌سازد. کل روند توسعه وب را تجربه خواهید کرد؛ از ایجاد مخزن تا انتشار، همه در مرورگرتان.

با تکمیل این پروژه، حضوری آنلاین و حرفه‌ای خواهید داشت که می‌توانید به‌راحتی آن را با کارفرمایان بالقوه به اشتراک بگذارید، هم‌زمان با رشد مهارت‌هایتان به‌روزرسانی کنید و با برند شخصی‌تان هماهنگ سازید. این دقیقاً نمونه‌ای از پروژه‌های کاربردی است که مهارت‌های واقعی توسعه وب را نشان می‌دهد.

## اهداف یادگیری

پس از تکمیل این تمرین، می‌توانید:

- **ایجاد** و مدیریت یک پروژه کامل توسعه وب با استفاده از VSCode.dev
- **ساختاربندی** یک وب‌سایت حرفه‌ای با استفاده از عناصر معنایی HTML
- **استایل‌دهی** به چیدمان‌های واکنش‌گرا با تکنیک‌های مدرن CSS
- **پیاده‌سازی** قابلیت‌های تعاملی با استفاده از فناوری‌های پایه وب
- **انتشار** یک وب‌سایت فعال که از طریق نشانی اینترنتی قابل‌اشتراک‌گذاری در دسترس باشد
- **نمایش** بهترین شیوه‌های کنترل نسخه در سراسر فرایند توسعه

## پیش‌نیازها

پیش از شروع این تمرین، مطمئن شوید که موارد زیر را دارید:

- یک حساب GitHub (در صورت نیاز، در [github.com](https://github.com/) یکی بسازید)
- تکمیل درس VSCode.dev درباره پیمایش در رابط کاربری و عملیات پایه
- درک پایه‌ای از ساختار HTML و مفاهیم استایل‌دهی CSS

## راه‌اندازی پروژه و ایجاد مخزن

بیایید با آماده‌سازی پایه‌های پروژه شروع کنیم. این فرایند بازتاب‌دهنده گردش‌کارهای واقعی توسعه است؛ جایی که پروژه‌ها با راه‌اندازی درست مخزن و برنامه‌ریزی ساختار آغاز می‌شوند.

### گام ۱: ایجاد مخزن GitHub

اختصاص یک مخزن به پروژه تضمین می‌کند که از همان ابتدا، پروژه‌تان به‌درستی سازمان‌دهی و تحت کنترل نسخه باشد.

1. **به** نشانی [GitHub.com](https://github.com) بروید و وارد حساب‌تان شوید
2. **روی** دکمه سبزرنگ «New» یا نماد «+» در گوشه بالا سمت راست کلیک کنید
3. **نامی** برای مخزن‌تان انتخاب کنید `my-resume` (یا نامی دلخواه مانند `john-smith-resume`)
4. **اضافه کنید** یک توضیح کوتاه: «وب‌سایت رزومه حرفه‌ای ساخته‌شده با HTML و CSS»
5. **گزینه** «Public» را انتخاب کنید تا رزومه‌تان برای کارفرمایان بالقوه در دسترس باشد
6. **علامت بزنید** گزینه «Add a README file» را تا توضیح اولیه پروژه ایجاد شود
7. **روی** «Create repository» کلیک کنید تا راه‌اندازی نهایی شود

> 💡 **نکته‌ای درباره نام‌گذاری مخزن**: از نام‌های گویا و حرفه‌ای استفاده کنید که هدف پروژه را به‌روشنی مشخص کنند. این کار هنگام اشتراک‌گذاری با کارفرمایان یا بررسی نمونه‌کارها مفید است.

### گام ۲: راه‌اندازی ساختار پروژه

از آنجا که VSCode.dev برای باز کردن یک مخزن به دست‌کم یک فایل نیاز دارد، پیش از رفتن به ویرایشگر وب، فایل اصلی HTML را مستقیماً در GitHub ایجاد می‌کنیم.

1. **روی پیوند** «creating a new file» در مخزن جدیدتان کلیک کنید
2. **به‌عنوان نام فایل** `index.html` وارد کنید
3. **این ساختار اولیه HTML را** اضافه کنید:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <h1>Your Name</h1>
    <p>Professional Resume Website</p>
</body>
</html>
```

4. **یک پیام کامیت** بنویسید: «Add initial HTML structure»
5. **روی** «Commit new file» کلیک کنید تا تغییرات ذخیره شوند

![ایجاد فایل اولیه در GitHub](../../../../translated_images/fa/new-file-github.com.c886796d800e8056.webp)

**این راه‌اندازی اولیه دستاوردهای زیر را دارد:**
- **ایجاد می‌کند** ساختار درست سند HTML5 با عناصر معنایی
- **شامل می‌شود** برچسب متای viewport برای سازگاری با طراحی واکنش‌گرا
- **تنظیم می‌کند** عنوانی گویا برای صفحه که در زبانه‌های مرورگر نمایش داده می‌شود
- **ایجاد می‌کند** پایه‌ای برای سازمان‌دهی حرفه‌ای محتوا


## کار با VSCode.dev

حالا که پایه مخزن‌تان آماده شده، برای کار اصلی توسعه به VSCode.dev برویم. این ویرایشگر مبتنی بر وب همه ابزارهای موردنیاز برای توسعه حرفه‌ای وب را فراهم می‌کند.

### گام ۳: باز کردن پروژه در VSCode.dev

1. **به** نشانی [vscode.dev](https://vscode.dev) در زبانه جدید مرورگر بروید
2. **روی** «Open Remote Repository» در صفحه خوشامدگویی کلیک کنید
3. **نشانی اینترنتی مخزن‌تان را از GitHub** کپی کنید و در کادر ورودی جای‌گذاری کنید

   قالب: `https://github.com/your-username/my-resume`
   
   *آن را با `your-username` نام کاربری واقعی GitHub خود جایگزین کنید*

4. **کلید** Enter را فشار دهید تا پروژه بارگذاری شود

✅ **نشانه موفقیت**: باید فایل‌های پروژه را در نوار کناری Explorer و `index.html` در ناحیه اصلی ویرایشگر آماده ویرایش ببینید.

![پروژه در VSCode.dev بارگذاری شده است](../../../../translated_images/fa/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**آنچه در رابط کاربری خواهید دید:**
- **نوار کناری Explorer**: **نمایش می‌دهد** فایل‌ها و ساختار پوشه‌های مخزن‌تان را
- **ناحیه ویرایشگر**: **نشان می‌دهد** محتوای فایل‌های انتخاب‌شده را برای ویرایش
- **نوار فعالیت**: **فراهم می‌کند** دسترسی به قابلیت‌هایی مانند Source Control و Extensions را
- **نوار وضعیت**: **نشان می‌دهد** وضعیت اتصال و اطلاعات شاخه فعلی را

### گام ۴: ساخت محتوای رزومه

محتوای جای‌نگهدار در `index.html` را با ساختاری جامع برای رزومه جایگزین کنید. این HTML پایه‌ای برای ارائه حرفه‌ای صلاحیت‌های شما فراهم می‌کند.

<details>
<summary><b>ساختار کامل HTML رزومه</b></summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="style.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <header id="header">
        <h1>Your Full Name</h1>
        <hr>
        <p class="role">Your Professional Title</p>
        <hr>
    </header>
    
    <main>
        <article id="mainLeft">
            <section>
                <h2>CONTACT</h2>
                <p>
                    <i class="fa fa-envelope" aria-hidden="true"></i>
                    <a href="mailto:your.email@domain.com">your.email@domain.com</a>
                </p>
                <p>
                    <i class="fab fa-github" aria-hidden="true"></i>
                    <a href="https://github.com/your-username">github.com/your-username</a>
                </p>
                <p>
                    <i class="fab fa-linkedin" aria-hidden="true"></i>
                    <a href="https://linkedin.com/in/your-profile">linkedin.com/in/your-profile</a>
                </p>
            </section>
            
            <section>
                <h2>SKILLS</h2>
                <ul>
                    <li>HTML5 & CSS3</li>
                    <li>JavaScript (ES6+)</li>
                    <li>Responsive Web Design</li>
                    <li>Version Control (Git)</li>
                    <li>Problem Solving</li>
                </ul>
            </section>
            
            <section>
                <h2>EDUCATION</h2>
                <h3>Your Degree or Certification</h3>
                <p>Institution Name</p>
                <p>Start Date - End Date</p>
            </section>
        </article>
        
        <article id="mainRight">
            <section>
                <h2>ABOUT</h2>
                <p>Write a compelling summary that highlights your passion for web development, key achievements, and career goals. This section should give employers insight into your personality and professional approach.</p>
            </section>
            
            <section>
                <h2>WORK EXPERIENCE</h2>
                <div class="job">
                    <h3>Job Title</h3>
                    <p class="company">Company Name | Start Date – End Date</p>
                    <ul>
                        <li>Describe a key accomplishment or responsibility</li>
                        <li>Highlight specific skills or technologies used</li>
                        <li>Quantify impact where possible (e.g., "Improved efficiency by 25%")</li>
                    </ul>
                </div>
                
                <div class="job">
                    <h3>Previous Job Title</h3>
                    <p class="company">Previous Company | Start Date – End Date</p>
                    <ul>
                        <li>Focus on transferable skills and achievements</li>
                        <li>Demonstrate growth and learning progression</li>
                        <li>Include any leadership or collaboration experiences</li>
                    </ul>
                </div>
            </section>
            
            <section>
                <h2>PROJECTS</h2>
                <div class="project">
                    <h3>Project Name</h3>
                    <p>Brief description of what the project accomplishes and technologies used.</p>
                    <a href="#" target="_blank">View Project</a>
                </div>
            </section>
        </article>
    </main>
</body>
</html>
```
</details>

**راهنمای شخصی‌سازی:**
- **جایگزین کنید** همه متن‌های جای‌نگهدار را با اطلاعات واقعی خود
- **تنظیم کنید** بخش‌ها را بر اساس سطح تجربه و تمرکز شغلی‌تان
- **اضافه کنید** یا در صورت نیاز بخش‌هایی را حذف کنید (برای مثال: گواهی‌نامه‌ها، فعالیت‌های داوطلبانه، زبان‌ها)
- **درج کنید** پیوندهایی به نمایه‌ها و پروژه‌های واقعی‌تان

### گام ۵: ایجاد فایل‌های پشتیبان

وب‌سایت‌های حرفه‌ای به ساختار فایل‌های سازمان‌دهی‌شده نیاز دارند. برای تکمیل پروژه، شیوه‌نامه CSS و فایل‌های پیکربندی موردنیاز را ایجاد کنید.

1. **نشانگر را روی** نام پوشه پروژه‌تان در نوار کناری Explorer ببرید
2. **روی** نماد «New File» کلیک کنید (📄+) که ظاهر می‌شود
3. **ایجاد کنید** این فایل‌ها را یکی‌یکی:
   - `style.css` (برای استایل‌دهی و چیدمان)
   - `codeswing.json` (برای پیکربندی افزونه پیش‌نمایش)

**ایجاد فایل CSS (`style.css`):**

<details>
<summary><b>استایل‌دهی حرفه‌ای CSS</b></summary>

```css
/* Modern Resume Styling */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    max-width: 960px;
    margin: 0 auto;
    padding: 20px;
    color: #333;
    background-color: #f9f9f9;
}

/* Header Styling */
header {
    text-align: center;
    margin-bottom: 3em;
    padding: 2em;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h1 {
    font-size: 3em;
    letter-spacing: 0.1em;
    margin-bottom: 0.2em;
    font-weight: 300;
}

.role {
    font-size: 1.3em;
    font-weight: 300;
    margin: 1em 0;
}

/* Main Content Layout */
main {
    display: grid;
    grid-template-columns: 35% 65%;
    gap: 3em;
    margin-top: 3em;
    background: white;
    padding: 2em;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Typography */
h2 {
    font-size: 1.4em;
    font-weight: 600;
    margin-bottom: 1em;
    color: #667eea;
    border-bottom: 2px solid #667eea;
    padding-bottom: 0.3em;
}

h3 {
    font-size: 1.1em;
    font-weight: 600;
    margin-bottom: 0.5em;
    color: #444;
}

/* Section Styling */
section {
    margin-bottom: 2.5em;
}

#mainLeft {
    border-right: 1px solid #e0e0e0;
    padding-right: 2em;
}

/* Contact Links */
section a {
    color: #667eea;
    text-decoration: none;
    transition: color 0.3s ease;
}

section a:hover {
    color: #764ba2;
    text-decoration: underline;
}

/* Icons */
i {
    margin-right: 0.8em;
    width: 20px;
    text-align: center;
    color: #667eea;
}

/* Lists */
ul {
    list-style: none;
    padding-left: 0;
}

li {
    margin: 0.5em 0;
    padding: 0.3em 0;
    position: relative;
}

li:before {
    content: "▸";
    color: #667eea;
    margin-right: 0.5em;
}

/* Work Experience */
.job, .project {
    margin-bottom: 2em;
    padding-bottom: 1.5em;
    border-bottom: 1px solid #f0f0f0;
}

.company {
    font-style: italic;
    color: #666;
    margin-bottom: 0.5em;
}

/* Responsive Design */
@media (max-width: 768px) {
    main {
        grid-template-columns: 1fr;
        gap: 2em;
    }
    
    #mainLeft {
        border-right: none;
        border-bottom: 1px solid #e0e0e0;
        padding-right: 0;
        padding-bottom: 2em;
    }
    
    h1 {
        font-size: 2.2em;
    }
    
    body {
        padding: 10px;
    }
}

/* Print Styles */
@media print {
    body {
        background: white;
        color: black;
        font-size: 12pt;
    }
    
    header {
        background: none;
        color: black;
        box-shadow: none;
    }
    
    main {
        box-shadow: none;
    }
}
```
</details>

**ایجاد فایل پیکربندی (`codeswing.json`):**

```json
{
    "scripts": [],
    "styles": []
}
```

**آشنایی با قابلیت‌های CSS:**
- **استفاده می‌کند از** CSS Grid برای ساختاری واکنش‌گرا و حرفه‌ای در چیدمان
- **پیاده‌سازی می‌کند** طرح‌های رنگی مدرن با سربرگ‌های گرادیانی
- **شامل می‌شود** افکت‌های شناورشدن و گذارهای نرم برای تعامل‌پذیری
- **فراهم می‌کند** طراحی واکنش‌گرا که در همه اندازه‌های دستگاه کار می‌کند
- **اضافه می‌کند** استایل‌های مناسب چاپ برای تهیه PDF


### گام ۶: نصب و پیکربندی افزونه‌ها

افزونه‌ها با فراهم‌کردن قابلیت‌های پیش‌نمایش زنده و ابزارهای بهبودیافته گردش‌کار، تجربه توسعه شما را بهتر می‌کنند. افزونه CodeSwing به‌ویژه برای پروژه‌های توسعه وب مفید است.

**نصب افزونه CodeSwing:**

1. **روی** نماد Extensions کلیک کنید (🧩) در نوار Activity
2. **در کادر جست‌وجوی Marketplace** عبارت «CodeSwing» را جست‌وجو کنید
3. **افزونه CodeSwing را** از نتایج جست‌وجو انتخاب کنید
4. **روی** دکمه آبی «Install» کلیک کنید

![نصب افزونه CodeSwing](../../../../8-code-editor/images/install-extension.gif)

**قابلیت‌های CodeSwing:**
- **فراهم می‌کند** پیش‌نمایش زنده وب‌سایت هنگام ویرایش
- **نمایش می‌دهد** تغییرات را بی‌درنگ و بدون تازه‌سازی دستی
- **پشتیبانی می‌کند از** چندین نوع فایل، از جمله HTML، CSS و JavaScript
- **فراهم می‌کند** تجربه‌ای یکپارچه از محیط توسعه

**نتایج فوری پس از نصب:**
پس از نصب CodeSwing، پیش‌نمایش زنده وب‌سایت رزومه‌تان را در ویرایشگر خواهید دید. به این ترتیب می‌توانید هم‌زمان با ایجاد تغییرات، ظاهر دقیق سایت‌تان را ببینید.

![افزونه CodeSwing همراه با پیش‌نمایش زنده](../../../../translated_images/fa/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**آشنایی با رابط کاربری بهبودیافته:**
- **نمای تقسیم‌شده**: **نشان می‌دهد** کدتان را در یک طرف و پیش‌نمایش زنده را در طرف دیگر
- **به‌روزرسانی‌های بی‌درنگ**: **بازتاب می‌دهند** تغییرات را بلافاصله هنگام تایپ
- **پیش‌نمایش تعاملی**: **به شما امکان می‌دهد** پیوندها و تعامل‌ها را آزمایش کنید
- **شبیه‌سازی موبایل**: **فراهم می‌کند** امکان آزمایش طراحی واکنش‌گرا را

### گام ۷: کنترل نسخه و انتشار

حالا که وب‌سایت رزومه‌تان کامل شده، با Git کارتان را ذخیره کنید و آن را به‌صورت آنلاین در دسترس قرار دهید.

**ثبت تغییرات:**

1. **روی** نماد Source Control کلیک کنید (🌿) در نوار Activity
2. **بررسی کنید** همه فایل‌هایی را که در بخش «Changes» ایجاد یا ویرایش کرده‌اید
3. **مرحله‌بندی کنید** تغییرات‌تان را با کلیک روی نماد «+» کنار هر فایل
4. **بنویسید** یک پیام کامیت گویا، مانند:
   - «Add complete resume website with responsive design»
   - «Implement professional styling and content structure»
5. **روی** علامت تیک کلیک کنید (✓) تا تغییرات کامیت و پوش شوند

**نمونه‌هایی از پیام‌های کامیت مناسب:**
- «Add professional resume content and styling»
- «Implement responsive design for mobile compatibility»
- «Update contact information and project links»

> 💡 **نکته حرفه‌ای**: پیام‌های کامیت خوب به پیگیری روند تکامل پروژه کمک می‌کنند و توجه شما به جزئیات را نشان می‌دهند؛ ویژگی‌هایی که برای کارفرمایان ارزشمندند.

**دسترسی به سایت منتشرشده:**
پس از کامیت، می‌توانید با استفاده از منوی همبرگری (☰) در گوشه بالا سمت چپ، به مخزن GitHub خود برگردید. وب‌سایت رزومه‌تان حالا تحت کنترل نسخه است و برای انتشار یا اشتراک‌گذاری آماده است.

## نتایج و گام‌های بعدی

**تبریک! 🎉** با موفقیت و با استفاده از VSCode.dev یک وب‌سایت رزومه حرفه‌ای ساخته‌اید. پروژه‌تان موارد زیر را نشان می‌دهد:
**مهارت‌های فنی به‌نمایش‌گذاشته‌شده:**
- **مدیریت مخزن**: ساختار کامل پروژه را ایجاد و سازمان‌دهی کردید
- **توسعه وب**: با استفاده از HTML5 و CSS3 مدرن، وب‌سایتی واکنش‌گرا ساختید
- **کنترل نسخه**: گردش‌کار درست Git را با کامیت‌های معنادار پیاده‌سازی کردید
- **تسلط بر ابزارها**: از رابط کاربری و سیستم افزونه‌های VSCode.dev به‌خوبی استفاده کردید

**دستاوردهای حرفه‌ای:**
- **حضور آنلاین**: نشانی اینترنتی قابل‌اشتراک‌گذاری برای نمایش صلاحیت‌های شما
- **قالب مدرن**: جایگزینی تعاملی برای رزومه‌های PDF سنتی
- **مهارت‌های قابل‌اثبات**: شواهد ملموس از توانایی‌های توسعه وب‌تان
- **به‌روزرسانی آسان**: پایه‌ای که می‌توانید پیوسته بهبود دهید و شخصی‌سازی کنید

### گزینه‌های انتشار

برای در دسترس قراردادن رزومه‌تان برای کارفرمایان، این گزینه‌های میزبانی را در نظر بگیرید:

**GitHub Pages (پیشنهادشده):**
1. به بخش Settings مخزن‌تان در GitHub بروید
2. به بخش «Pages» بروید
3. گزینه «Deploy from a branch» را انتخاب کنید و «main» را برگزینید
4. سایت‌تان در این نشانی در دسترس خواهد بود `https://your-username.github.io/my-resume`

**پلتفرم‌های جایگزین:**
- **Netlify**: انتشار خودکار با دامنه‌های سفارشی
- **Vercel**: انتشار سریع با قابلیت‌های میزبانی مدرن
- **GitHub Codespaces**: محیط توسعه با پیش‌نمایش داخلی

### پیشنهادهایی برای بهبود

با افزودن این قابلیت‌ها، مهارت‌های خود را بیشتر توسعه دهید:

**بهبودهای فنی:**
- **تعامل‌پذیری JavaScript**: پیمایش نرم یا عناصر تعاملی اضافه کنید
- **تغییر حالت تاریک**: تغییر پوسته را متناسب با ترجیح کاربر پیاده‌سازی کنید
- **فرم تماس**: امکان ارتباط مستقیم کارفرمایان بالقوه را فراهم کنید
- **بهینه‌سازی SEO**: برای دیده‌شدن بهتر در جست‌وجو، برچسب‌های متا و داده‌های ساختاریافته اضافه کنید

**بهبودهای محتوا:**
- **نمونه‌کار پروژه‌ها**: به مخازن GitHub و نسخه‌های نمایشی زنده پیوند دهید
- **نمایش مهارت‌ها**: نوارهای پیشرفت یا سیستم‌های رتبه‌بندی مهارت ایجاد کنید
- **بخش توصیه‌نامه‌ها**: توصیه‌های همکاران یا مربیان را درج کنید
- **یکپارچه‌سازی وبلاگ**: برای نمایش مسیر یادگیری‌تان، بخشی برای وبلاگ اضافه کنید

## چالش Agent در GitHub Copilot 🚀

برای تکمیل چالش زیر از حالت Agent استفاده کنید:

**توضیحات:** با افزودن قابلیت‌های پیشرفته‌ای که توانایی‌های توسعه وب حرفه‌ای و اصول طراحی مدرن را نشان می‌دهند، وب‌سایت رزومه‌تان را ارتقا دهید.

**دستور:** بر پایه وب‌سایت رزومه فعلی‌تان، این قابلیت‌های پیشرفته را پیاده‌سازی کنید:
1. یک حالت تاریک/و روشن با گذارهای نرم اضافه کنید
2. بخشی تعاملی برای مهارت‌ها با نوارهای پیشرفت متحرک ایجاد کنید
3. فرم تماسی با اعتبارسنجی فرم پیاده‌سازی کنید
4. بخشی برای نمونه‌کار پروژه‌ها با افکت‌های شناورشدن و پنجره‌های بازشو اضافه کنید
5. بخشی برای وبلاگ با دست‌کم ۳ نوشته نمونه درباره مسیر یادگیری‌تان درج کنید
6. با برچسب‌های متای مناسب، داده‌های ساختاریافته و عملکرد بهینه، سایت را برای SEO بهینه کنید
7. نسخه ارتقایافته سایت را با GitHub Pages یا Netlify منتشر کنید
8. همه قابلیت‌های جدید را همراه با تصاویر صفحه در README.md مستند کنید

وب‌سایت ارتقایافته‌تان باید تسلط بر شیوه‌های مدرن توسعه وب، از جمله طراحی واکنش‌گرا، تعامل‌پذیری JavaScript و گردش‌کارهای حرفه‌ای انتشار را نشان دهد.

## گسترش چالش

آماده‌اید مهارت‌هایتان را بیشتر ارتقا دهید؟ این چالش‌های پیشرفته را امتحان کنید:

**📱 بازطراحی با اولویت موبایل:** سایت‌تان را کاملاً با رویکرد اولویت موبایل و با استفاده از CSS Grid و Flexbox از نو بسازید

**🔍 بهینه‌سازی SEO:** بهینه‌سازی جامع SEO، شامل برچسب‌های متا، داده‌های ساختاریافته و بهینه‌سازی عملکرد را پیاده‌سازی کنید

**🌐 پشتیبانی چندزبانه:** قابلیت‌های بین‌المللی‌سازی را برای پشتیبانی از چند زبان اضافه کنید

**📊 یکپارچه‌سازی تحلیل داده:** برای ردیابی تعامل بازدیدکنندگان و بهینه‌سازی محتوا، Google Analytics را اضافه کنید

**🚀 بهینه‌سازی عملکرد:** در همه دسته‌بندی‌ها به امتیاز کامل Lighthouse دست پیدا کنید

## مرور و مطالعه مستقل

با استفاده از این منابع، دانش خود را گسترش دهید:

**قابلیت‌های پیشرفته VSCode.dev:**
- [مستندات VSCode.dev](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - راهنمای کامل ویرایش مبتنی بر وب
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - محیط‌های توسعه ابری

**بهترین شیوه‌های توسعه وب:**
- **طراحی واکنش‌گرا**: برای چیدمان‌های مدرن، CSS Grid و Flexbox را مطالعه کنید
- **دسترس‌پذیری**: برای طراحی وب فراگیر، دستورالعمل‌های WCAG را بیاموزید
- **عملکرد**: ابزارهایی مانند Lighthouse را برای بهینه‌سازی بررسی کنید
- **SEO**: مبانی بهینه‌سازی برای موتورهای جست‌وجو را بیاموزید

**توسعه حرفه‌ای:**
- **ساخت نمونه‌کار**: پروژه‌های بیشتری ایجاد کنید تا مهارت‌های متنوع خود را به نمایش بگذارید
- **متن‌باز**: برای کسب تجربه همکاری، در پروژه‌های موجود مشارکت کنید
- **شبکه‌سازی**: وب‌سایت رزومه خود را در انجمن‌های توسعه‌دهندگان به اشتراک بگذارید و بازخورد بگیرید
- **یادگیری مستمر**: از روندها و فناوری‌های توسعه وب به‌روز بمانید

---

**گام‌های بعدی شما:** وب‌سایت رزومه خود را برای دریافت بازخورد با دوستان، خانواده یا مربیان خود به اشتراک بگذارید. از پیشنهادهای آن‌ها برای بازبینی و بهبود طراحی خود استفاده کنید. به یاد داشته باشید، این پروژه فقط یک رزومه نیست؛ بلکه نمایشی از رشد شما به‌عنوان یک توسعه‌دهنده وب است!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->