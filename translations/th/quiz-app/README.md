# แอปแบบทดสอบ

แบบทดสอบเหล่านี้เป็นแบบทดสอบก่อนและหลังการบรรยายสำหรับหลักสูตรการพัฒนาเว็บที่ https://aka.ms/webdev-beginners

## การเพิ่มชุดแบบทดสอบที่แปลแล้ว

เพิ่มคำแปลแบบทดสอบโดยสร้างโครงสร้างแบบทดสอบที่ตรงกันในโฟลเดอร์ `src/assets/locales` โฟลเดอร์ แบบทดสอบต้นฉบับอยู่ใน `src/assets/locales/en.json`. แบบทดสอบแบ่งออกเป็นหลายกลุ่ม โปรดตรวจสอบให้แน่ใจว่าหมายเลขตรงกับส่วนแบบทดสอบที่ถูกต้อง หลักสูตรนี้มีแบบทดสอบทั้งหมด 48 ชุด เริ่มหมายเลขจาก 1 และแต่ละชุดมีคำถาม 3 ข้อพอดี โดยมีคำตอบที่ถูกต้องข้อเดียว

  
<details>
<summary>รูปแบบของไฟล์คำแปลมีดังนี้:</summary>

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

> เขียน `isCorrect` เป็นสตริง `"true"` หรือ `"false"`, ดังตัวอย่าง `en.json`. `"true"`.

ตั้งชื่อไฟล์ตามภาษาของเบราว์เซอร์ (เช่น `fr.json` หรือ `pt-BR.json`). [ตัวโหลด locale](../../../quiz-app/src/assets/locales/index.js) จะค้นหาไฟล์ JSON ในเวลาสร้างบิลด์ โดยจะดาวน์โหลดเฉพาะไฟล์ที่ตรงกัน โดยค้นหาจากแท็กภาษาฉบับเต็มก่อน จากนั้นจึงค้นหาภาษา และสุดท้ายจะใช้ภาษาอังกฤษเป็นค่าเริ่มต้น ข้อความแบบทดสอบภาษาเปอร์เซียอ่านจากขวาไปซ้าย ส่วนการนำทางภาษาอังกฤษยังคงใช้ทิศทางของตัวเอง

## เรียกใช้แอปแบบทดสอบในเครื่อง

### ข้อกำหนดเบื้องต้น

- [Node.js](https://nodejs.org/) 26 (รุ่น Active LTS ปัจจุบัน) หรือใหม่กว่า และ [Git](https://git-scm.com/)

### การติดตั้งและตั้งค่า

1. จากรูทของสำเนาหลักสูตรที่ checkout ไว้ ให้ไปยังแอปแบบทดสอบ:

   ```bash
   cd quiz-app
   ```

1. ติดตั้งแพ็กเกจ npm และ dependencies

   ```bash
   npm ci
   ```

### สร้างบิลด์แอป

1. หากต้องการสร้างโซลูชัน ให้เรียกใช้:

   ```bash
   npm run build
   ```

### เริ่มแอป

1. หากต้องการเรียกใช้โซลูชัน ให้เรียกใช้:

    ```bash
    npm run dev
    ```

### [Optional] การตรวจสอบ Lint

1. เพื่อให้แน่ใจว่าโค้ดผ่าน lint ให้เรียกใช้:

    ```bash
    npm run lint
    ```

## ปรับใช้แอปแบบทดสอบไปยัง Azure 

### ข้อกำหนดเบื้องต้น
- การสมัครใช้งาน Azure สมัครใช้งานได้ฟรี [ที่นี่](https://aka.ms/azure-free).

    _ค่าใช้จ่ายโดยประมาณในการปรับใช้แอปแบบทดสอบนี้: ฟรี_

[![ปรับใช้ไปยัง Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

เมื่อลงชื่อเข้าใช้ Azure ผ่านลิงก์ด้านบนแล้ว ให้เลือกการสมัครใช้งานและกลุ่มทรัพยากร จากนั้น:

- รายละเอียด Static Web App: ระบุชื่อและเลือกแผนโฮสติ้ง
- เข้าสู่ระบบ GitHub: ตั้งค่าแหล่งที่มาสำหรับการปรับใช้เป็น GitHub จากนั้นเข้าสู่ระบบและกรอกข้อมูลที่จำเป็นในแบบฟอร์ม:
    - *องค์กร* – เลือกองค์กรของคุณ
    - *ที่เก็บ* – เลือกที่เก็บหลักสูตร Web Dev for Beginners 
    - *สาขา* - เลือกสาขา (main) 
- ค่าที่ตั้งไว้ล่วงหน้าสำหรับบิลด์: Azure Static Web Apps ใช้อัลกอริทึมตรวจจับเพื่อระบุเฟรมเวิร์กที่ใช้ในแอปพลิเคชันของคุณ 
    - *ตำแหน่งแอป* - ./quiz-app
    - *ตำแหน่ง Api* -
    - *ตำแหน่งเอาต์พุต* - dist
- การปรับใช้: คลิก 'Review + Create' จากนั้นคลิก 'Create'

    เมื่อนำไปใช้แล้ว จะมีการสร้างไฟล์เวิร์กโฟลว์ในไดเรกทอรี *.github* ของที่เก็บของคุณ ไฟล์เวิร์กโฟลว์นี้มีคำแนะนำเกี่ยวกับเหตุการณ์ที่จะทริกเกอร์การปรับใช้แอปไปยัง Azure อีกครั้ง เช่น _การ **push** บนสาขา **main**_ เป็นต้น

    <details>
    <summary>ตัวอย่างไฟล์เวิร์กโฟลว์</summary>

    นี่คือตัวอย่างลักษณะที่ไฟล์เวิร์กโฟลว์ GitHub Actions อาจมี Azure จะสร้างไฟล์จริง ดังนั้นชื่อและเวอร์ชันอาจแตกต่างกัน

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

- หลังการปรับใช้: เมื่อการปรับใช้เสร็จสมบูรณ์ ให้คลิก 'Go to Deployment' จากนั้นคลิก 'View app in browser'

เมื่อ GitHub Action ของคุณ (เวิร์กโฟลว์) ทำงานสำเร็จแล้ว ให้รีเฟรชหน้าเว็บจริงเพื่อดูแอปพลิเคชันของคุณ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->