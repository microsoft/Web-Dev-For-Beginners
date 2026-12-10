# การทดสอบบทเรียน

การตรวจสอบอัตโนมัติสำหรับทุกบทเรียน เก็บไว้ที่นี่ ไม่ได้อยู่ในโฟลเดอร์บทเรียน เพื่อให้โค้ดที่ผู้เรียนเปิดดูไม่มีเครื่องมือทดสอบปะปน

| รายการ | เครื่องมือ | ตำแหน่ง |
|---|---|---|
| การตรวจสอบในเบราว์เซอร์: หน้าโหลดได้ ไม่มีข้อผิดพลาดในคอนโซล และการโต้ตอบหลักทำงานได้ | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| แบ็กเอนด์ Python ที่แทนการเรียกใช้ LLM ด้วยตัวจำลองในเครื่อง | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| กฎรูปแบบ Markdown ที่เปลี่ยนวิธีแสดงผลของหน้า | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| ลิงก์ระหว่างไฟล์ในที่เก็บ | [lychee](https://lychee.cli.rs/) | ทำงานโดย CI |
| บทเรียนใดมีอยู่บ้าง และ CI เรียกใช้งานอย่างไร | | `lessons.json` |

เวิร์กโฟลว์ [CI ของบทเรียน](../../../.github/workflows/lesson-ci.yml) เรียกใช้การตรวจสอบเหล่านี้ในทุกคำขอดึงสำหรับบทเรียนที่มีการเปลี่ยนแปลง และเรียกใช้กับทุกบทเรียนทุกวันจันทร์ ตารางสรุป **CI** ของงานจะแสดงตารางผ่าน/และไม่ผ่านสำหรับแต่ละบทเรียน

## เรียกใช้การทดสอบบนคอมพิวเตอร์ของคุณ

คุณต้องมี [Node.js](https://nodejs.org/) 26 (รุ่น LTS ปัจจุบัน) และสำหรับบทเรียน Python ต้องใช้ Python 3.12 ขึ้นไป คำสั่งเหล่านี้ใช้ได้ใน PowerShell, Command Prompt, macOS Terminal และเชลล์ Linux

```bash
cd tests
npm ci
npx playwright install chromium
```

บางบทเรียนต้องติดตั้งหรือสร้างก่อน จึงจะเรียกใช้การทดสอบในเบราว์เซอร์ได้:

| บทเรียน | เรียกใช้ก่อน (จากไดเรกทอรีรากของที่เก็บ) |
|---|---|
| `5-browser-extension` | `npm ci` และ `npm run build` ใน `5-browser-extension/start` และ `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` ใน `7-bank-project/api` |
| `quiz-app` | `npm ci` และ `npm run build` ใน `quiz-app` |
| `memory-game` | `npm ci` และ `npm run build` ใน `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

จากนั้น จาก `tests` โฟลเดอร์:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

สำหรับบทเรียน Python ให้เรียกใช้จากไดเรกทอรีรากของที่เก็บ:

```bash
python -m pytest tests/python -m "not live"
```

ตรวจสอบรูปแบบ Markdown และตรวจสอบลิงก์ในเครื่องสำหรับบทเรียนเดียว โดยเรียกใช้จากไดเรกทอรีรากของที่เก็บ:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

ติดตั้ง lychee จากหน้า [รุ่นที่เผยแพร่](https://github.com/lycheeverse/lychee/releases). งาน Docsify ยังตรวจสอบคู่มือที่ไดเรกทอรีราก เทมเพลต Markdown ของ GitHub และ README นี้ด้วย ส่วนคำแปลที่สร้างขึ้นจะไม่รวมอยู่ในการตรวจสอบ การทดสอบในเบราว์เซอร์จะเปิดบทเรียนหลักจากแถบด้านข้าง และตรวจสอบลิงก์แบบทดสอบกับลำดับหลักสูตร

### การทดสอบที่เรียกใช้ LLM จริง

การทดสอบที่ระบุว่า `live` จะส่งคำขอจริงหนึ่งครั้งไปยังปลายทางที่รองรับ OpenAI โดยจะข้ามการทดสอบเหล่านี้ เว้นแต่จะกำหนดตัวแปรสภาพแวดล้อมทั้งสามรายการ:

| ตัวแปร | ตัวอย่าง |
|---|---|
| `LLM_API_KEY` | คีย์ของคุณ (ห้ามคอมมิตคีย์นี้) |
| `LLM_BASE_URL` | ของปลายทาง `/v1` URL พื้นฐาน |
| `LLM_MODEL` | ชื่อโมเดลที่ปลายทางนั้นให้บริการ |

```bash
python -m pytest tests/python -m live -rs
```

CI จะเรียกใช้การทดสอบเหล่านี้เฉพาะตามกำหนดการรายสัปดาห์และเมื่อเรียกใช้ด้วยตนเองเท่านั้น ไม่เรียกใช้กับคำขอดึง หากต้องการเปิดใช้ ให้เพิ่มซีเคร็ตของที่เก็บ `LLM_API_KEY` และตัวแปรของที่เก็บ `LLM_BASE_URL` และ `LLM_MODEL`. หากไม่มีค่าเหล่านี้ การทดสอบจะแสดงว่า "ข้าม" ไม่ใช่ "ล้มเหลว"

### การทดสอบในเบราว์เซอร์ที่เรียกใช้ API จริง

การทดสอบ Playwright ที่ติดแท็ก `@live` จะใช้เครือข่ายจริงแทนม็อก การทดสอบแบบไลฟ์ของส่วนขยายเบราว์เซอร์จะเรียกใช้ [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) เพื่อค้นหา `SW1A` พื้นที่รหัสไปรษณีย์ โดยไม่ต้องใช้คีย์ และจะข้ามการทดสอบเว้นแต่จะกำหนด `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

ใน Windows PowerShell ให้เรียกใช้ `$env:LIVE_NETWORK = "1"` ก่อน จากนั้นจึงเรียกใช้ `npx playwright test --grep @live`. CI จะเรียกใช้การทดสอบเหล่านี้ตามกำหนดการรายสัปดาห์และเมื่อเรียกใช้ด้วยตนเอง

### ทำงานแบบออฟไลน์

- ไฟล์ CDN (Font Awesome และ docsify) ให้บริการจาก `node_modules`ดังนั้นการทดสอบในเบราว์เซอร์จึงไม่ต้องใช้อินเทอร์เน็ต แต่ละเวอร์ชัน CDN ที่บทเรียนโหลดต้องมีชื่อแทนที่ตรงกันใน `package.json`ตัวอย่างเช่น `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot จงใจไม่อัปเดตชื่อแทนเหล่านี้ ให้ปรับปรุงพร้อมกับ HTML ของบทเรียนและแฮช integrity
- เกมจับคู่ความจำใช้แบบอักษรของระบบ ดังนั้น `npm run build` จึงไม่ต้องดาวน์โหลดแบบอักษรหลังจาก `npm ci`.

## เพิ่มการทดสอบสำหรับบทเรียนใหม่

1. เพิ่มบทเรียนลงใน `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` เป็นตัวกำหนดว่าจะเรียกใช้ขั้นตอนใดของ CI:

   | ประเภท | ติดตั้ง | ตรวจสอบโค้ด | สร้าง | การทดสอบหน่วย | การทดสอบในเบราว์เซอร์ |
   |---|---|---|---|---|---|
   | `content` (ไม่มีโค้ด) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (เว็บไซต์) | `npm ci` ที่ไดเรกทอรีราก | | `npm run convert` (ไฟล์ PDF ของบทเรียน) | | ✓ |
   | `extension` | `npm ci` ในแต่ละรายการของ `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` ในแต่ละรายการของ `packages` | `npm run lint` (ESLint และ Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` ในแต่ละรายการของ `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` ไฟล์ใน `pytest` | หากกำหนด `spec` ไว้ |

   ทุกบทเรียนจะได้รับการตรวจสอบรูปแบบ Markdown และตรวจสอบลิงก์ด้วย ฟิลด์ที่ไม่บังคับ: `packages` (โฟลเดอร์โปรเจกต์ npm), `pytest` (ไฟล์ใน `python/`), `markdown` (รูปแบบ glob สำหรับตรวจสอบ โดยค่าเริ่มต้นคือ `<path>/**/*.md`) และ `watch` (รูปแบบ glob ที่ใช้เรียกใช้บทเรียน โดยค่าเริ่มต้นคือ `<path>/**`).

2. เขียน `specs/11-my-lesson.spec.ts`. นำเข้า `test` และ `expect` จาก `../helpers/fixtures`: fixture จะทำให้การทดสอบล้มเหลวเมื่อมีข้อผิดพลาดที่ไม่ได้ดักจับหรือข้อผิดพลาดในคอนโซล และให้บริการไฟล์ CDN จากในเครื่อง ตรวจสอบว่าหน้าโหลดได้และส่วนหลักที่บทเรียนสร้างขึ้นทำงานได้ คัดลอก spec ที่มีอยู่และใกล้เคียงที่สุดมาเป็นจุดเริ่มต้น

3. เพิ่ม `'11-my-lesson/**'` ลงในรายการ `paths` การพุชใน [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). เวิร์กโฟลว์จะเริ่มทำงานสำหรับ PR ทั้งหมด ส่วน manifest จะเลือกเฉพาะบทเรียนที่ได้รับผลกระทบ และ PR ที่ไม่เกี่ยวข้องหรือมีเฉพาะคำแปลก็ยังมี **สรุป CI**.

4. เรียกใช้ spec ใหม่ในเครื่อง จากนั้นเปิดคำขอดึงของคุณ ตาราง **สรุป CI** จะแสดงบทเรียนของคุณ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->