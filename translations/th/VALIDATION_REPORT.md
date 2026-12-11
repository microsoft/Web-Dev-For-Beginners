# รายงานการตรวจสอบ: บทเรียน ตัวอย่าง และ CI

| | |
|---|---|
| พื้นที่เก็บโค้ด | microsoft/Web-Dev-For-Beginners, สาขา `main` ที่ `93b9967a` |
| สาขาที่ใช้ดำเนินงาน | การตรวจสอบต้นฉบับ: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). รวมการติดตามผลด้านเอกสารใน [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); การแก้ไขเพิ่มเติมดำเนินการใน `docs/course-validation-2026-12-09`. |
| วันที่ตรวจสอบและตรวจสอบเวอร์ชันแต่ละครั้ง | 2026-12-09 (UTC) |
| ขอบเขต | บทเรียนภาษาอังกฤษและโค้ด `translations/` และ `translated_images/` ไม่ได้เช็กเอาต์หรือแก้ไข |

## สรุป

**สถานะปัจจุบัน:** ดู [ข้อค้นพบทั้ง 16 รายการและหลักฐานประกอบ](#disposition-of-the-16-validation-findings). ตัวอย่างที่ผ่านหรือผล npm audit ที่สะอาดไม่ได้พิสูจน์ว่า URL ของบุคคลที่สามทุกแห่งใช้งานได้ มีการเปิดใช้การป้องกันสาขาแล้ว หรือแดชบอร์ดความปลอดภัยต้นทางไม่มีรายการค้างอยู่

| การตรวจติดตามผล (2026-12-09 UTC) | ผลที่ตรวจสอบแล้ว |
| --- | --- |
| [การรันฟอร์กทั้งหมด](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | งานบทเรียนทั้ง 14 งานผ่านทั้งหมด รวมถึงการค้นหาคาร์บอนแบบเรียลไทม์ [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) ผ่านการทดสอบของ bank และการทดสอบ Python จำลองทั้ง 11 รายการ ส่วน [คอนเทนเนอร์หลักสูตรจริง](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) เริ่มทำงานด้วย Node v26.15.0 และ GitHub CLI 2.106.1 เมื่อเวลา 15:23 UTC [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) ยังคงรอ runner อยู่; การรันรวมจึงยัง **ไม่** ผ่านทั้งหมด |
| PDF ล่าสุดและคำแนะนำสำหรับผู้เรียน | Chromium ยืนยันว่าลิงก์ที่แสดงผลในดัชนีหลักสูตรเปิดไปยัง `application/pdf`ไม่ใช่เส้นทาง Docsify และบทเรียนหลักทั้ง 24 บทแสดงผลได้ [การรันฟอร์กแบบเจาะจง](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) อยู่ในคิวรอการรันทั้งหมด ไฟล์ Markdown ภาษาอังกฤษทั้ง 98 ไฟล์ผ่านการตรวจในเครื่อง |
| ความปลอดภัยและการกำหนดเส้นทาง | ไม่พบรายการ npm จาก lockfile ทั้งเจ็ดไฟล์ pinned paths-filter action เลือกบทเรียนไม่ได้เลยสำหรับการเปลี่ยนแปลงที่มีแต่ไฟล์สร้างอัตโนมัติหรือไม่เกี่ยวข้อง เลือกเฉพาะแบบทดสอบสำหรับข้อมูลแบบทดสอบภาษาเปอร์เซีย และเลือกเฉพาะคอนเทนเนอร์สำหรับ `.devcontainer/devcontainer.json`. บล็อก README ที่สร้างอัตโนมัติทั้งสองบล็อกไม่มีการเปลี่ยนแปลงจากต้นทาง |
| [รายงานลิงก์ภายนอกล่าสุด](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **ข้อผิดพลาด 15 รายการ หมดเวลา 0 รายการ** จากทั้งหมด 1,071 ตำแหน่ง: สำเร็จ 954 รายการ ไม่นับรวม 97 รายการ และไม่รองรับ 5 รายการ ในจำนวนนี้มี HTTP 403 จำนวน 12 รายการ ป้าย GitHub ที่ไม่ได้ลงชื่อเข้าใช้ 2 รายการ (404)และทางลัด IoT ที่สร้างอัตโนมัติ 1 รายการ (400). การตรวจสอบภายนอกยังไม่ผ่าน |

| | ก่อน | หลัง |
|---|---|---|
| บทเรียนและโปรเจกต์ที่ CI ติดตาม ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| บทเรียนที่มี CI สำหรับ build และทดสอบเมื่อมี pull request | **0 / 14** | **14 / 14** |
| หน่วยที่รันได้ ซึ่งติดตั้ง สร้าง และผ่านการตรวจสอบเบราว์เซอร์หรือ API | 4 / 15 | **15 / 15** |
| การทดสอบเบราว์เซอร์ (Playwright, Chromium) | ไม่มี | 40 รายการ: 39 รายการผ่านในเครื่อง; การตรวจสอบ carbon API จริงสงวนไว้สำหรับ CI รายสัปดาห์และการรันด้วยตนเอง |
| การทดสอบ Python โดยจำลอง LLM | ไม่มี | ผ่าน 11 รายการ และมีการทดสอบจริง 4 รายการซึ่งข้ามได้อย่างเรียบร้อยเมื่อไม่มีข้อมูลลับ |
| รายการ npm audit ในแพ็กเกจสำหรับผู้เรียน (extension start and solution, bank API, quiz-app, memory-game) | 56 (ความเสี่ยงต่ำ 0 รายการ ปานกลาง 26 รายการ สูง 24 รายการ วิกฤต 6 รายการ) | 0 |
| รายการ npm audit ในแพ็กเกจรูท (เครื่องมือ PDF) | 17 (ความเสี่ยงต่ำ 1 รายการ ปานกลาง 5 รายการ สูง 11 รายการ วิกฤต 0 รายการ) | 0 |
| บทเรียนที่ต้องพึ่งบริการภายนอกที่เลิกใช้งานแล้ว | 3 (5, 9, 10) | 0 |
| เวิร์กโฟลว์ที่มีการกำหนด `permissions` บล็อก | 3 / 5 | 6 / 6 (ประกอบด้วย `curriculum-build-validation.yml`, เพิ่มเข้ามาในต้นทางระหว่างการตรวจสอบ) |
| เวิร์กโฟลว์ที่เขียนขึ้นเองซึ่งใช้ actions บน Node runtime ที่เลิกใช้แล้ว (node12, node16, node20) | 4 / 4 | 0 / 6 |
| เวิร์กโฟลว์ที่ pin action ทุกตัวด้วย SHA แบบเต็ม | 5 / 5 | 6 / 6 |

- **แก้ไขแล้ว:** หน่วยที่รันได้ 11 จาก 15 หน่วยมีบั๊กอย่างน้อยหนึ่งรายการที่ทำให้ติดตั้ง แสดงผล หรือทำงานไม่ได้ ดูรายการได้ที่ [ผลลัพธ์แยกตามตัวอย่าง](#per-sample-results). การแก้ไขแต่ละรายการเป็น commit แยกและมีการทดสอบครอบคลุมใน `tests/`.
- **นำออกแล้ว:** การปรับใช้ Azure ที่ไม่เคยถูกเรียกใช้ และระบบอัตโนมัติรายวันที่เสียสำหรับสถานะที่เก็บโค้ด ส่วนหลังนี้นำทั้งเวิร์กโฟลว์ที่สร้างขึ้นและแหล่ง Markdown ออกแล้ว เพราะไม่ได้ตรวจสอบบทเรียนใด ๆ ดู [รายการเวิร์กโฟลว์](#workflow-inventory) เพื่อดูหลักฐานความล้มเหลวและเหตุผลที่นำออก
- **ยังคงล้มเหลว:** ไม่มีหน่วยใดไม่ผ่านการตรวจสอบ
- **แทนที่บริการที่เลิกใช้งานแล้ว** (รอบที่สอง ดู [รอบที่สอง: ความเสี่ยงสูงสุด](#second-round-top-risks)):
  - บทเรียนที่ 9 และ 10 ใช้ GitHub Models ซึ่งเลิกใช้งานเมื่อ 2026-07-30 ตอนนี้เปลี่ยนมาอ่าน `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` และอธิบาย Microsoft Foundry กับ Ollama (ฟรี ใช้งานในเครื่อง).
  - บทเรียนที่ 5 ใช้ CO2 Signal API ซึ่งไม่ตอบสนองอีกต่อไป ตอนนี้เรียกใช้ [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### ซึ่งฟรีและไม่ต้องใช้คีย์

1. **วิธีตรวจสอบความถูกต้อง.** ในเครื่อง (`npm ci`)ติดตั้งแต่ละหน่วยจากสถานะใหม่ทั้งหมด (จากนั้นรัน lint, build และทดสอบ ชุดทดสอบ Playwright และ pytest ทั้งหมดรันบน).
2. **[Node v26.13.0, Ubuntu 24.04](https://github.com/nektos/act) act.** v0.2.99 `lesson-ci.yml` รันงานบทเรียนทุกงานของ `workflow_dispatch`ในรูปแบบ
   - โดยรันทีละบทเรียน: ผ่าน 14 จาก 14 งาน ใช้เวลา 61–127 วินาทีต่อครั้ง และรัน act เพิ่มอีกสองครั้ง: **การทดสอบเชิงลบ**: เมื่อนำ `<script>` แท็กออกจากโซลูชันบทเรียนที่ 2 ของเกมอวกาศ งานจะล้มเหลวที่ขั้นตอน "Browser tests" และยังอัปโหลด `playwright-06-space-game` ไฟล์ trace และแสดงผลสรุป `❌ failure`.
   - การจำลอง push **ของ** การจำลอง `dorny/paths-filter`: การ push ที่เปลี่ยนเฉพาะ README จะเลือกเฉพาะ `00-docsify-site`ส่วนการ push ที่เปลี่ยนเฉพาะข้อมูลแบบทดสอบจะเลือกเฉพาะ `quiz-app`.
3. **การรัน GitHub จริง.** push สาขาไปยังฟอร์ก `leestott/Web-Dev-For-Beginners`และ draft PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) เรียกใช้ `pull_request`. [การรัน Lesson CI 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (ครั้งที่ 2, head `f0608119`) ผ่านทั้ง 16 งานในเวลาประมาณ 2 นาที ได้แก่ Pick lessons, บทเรียน 14 งาน และ CI summary แต่ไม่สามารถ push สาขาไปยัง `microsoft/Web-Dev-For-Beginners` (ได้ เนื่องจาก HTTP 403: โทเค็นไม่ได้รับอนุญาตผ่าน SAML สำหรับองค์กร).
4. **การรัน GitHub ครั้งสุดท้ายหลังรอบที่สอง.** [การรัน Lesson CI 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, head `04f9b8c6`) ผ่านทั้ง 16 งาน รวมถึงการทดสอบ Carbon Intensity แบบเรียลไทม์กับ API จริง การรันก่อนหน้านั้น [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) ที่ `31a8fc33`ล้มเหลวเฉพาะการทดสอบจริงนั้น เพราะ API ปฏิเสธ `SW1`; `04f9b8c6` แก้ไขแล้ว
5. **หลังรอบความปลอดภัย.** [การรัน Lesson CI 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, head `9bb3257d`) ผ่านทั้ง 16 งาน รวมถึงการทดสอบจริงด้วย ส่วน Fork PR [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) ยังรันเวิร์กโฟลว์ pull request ทั้งสองรายการและผ่านทั้งหมดที่ `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) และ [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### การติดตามผลด้านเอกสารหลัง #1988 (2026-12-09)

ต้นทางรวมแล้ว [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) ที่ `b48f085c`. การติดตามผลครอบคลุมไฟล์ Markdown ภาษาอังกฤษทั้ง 98 ไฟล์ รวมถึง changelog, คู่มือ agent, เทมเพลต GitHub และคู่มือทดสอบ โดยไม่รวมคำแปลที่สร้างอัตโนมัติ ทั้ง 98 ไฟล์ผ่านกฎ lint ของหลักสูตร และการตรวจไฟล์ รูปภาพ และส่วนหัวที่อ้างอิงในเครื่อง บทเรียนหลักทั้ง 24 บทแสดงผลใน Chromium พร้อมลิงก์ไปยังแบบทดสอบที่เกี่ยวข้องทั้ง 48 รายการ เรารันไฟล์ Python สองไฟล์ที่มีเอกสารกำกับของบทเรียนแชตร่วมกันโดยใช้ผู้ให้บริการจำลอง รวมถึงข้อความต่อเนื่องสองข้อความและข้อผิดพลาดจากข้อความว่าง

การตรวจสอบพบปัญหาที่การตรวจเพียงว่ามีไฟล์อยู่ไม่สามารถพบได้: ลิงก์แบบทดสอบสิบรายการไปยังดัชนีแทนที่จะไปยังแบบทดสอบ code fence ของเกมครอบคำแนะนำส่วนถัดไป และตัวอย่างแชตเรียกใช้ฟังก์ชัน Flask ในแอป FastAPI นอกจากนี้ ตัวอย่างเกมที่ซ่อมแซมแล้วยังรันร่วมกันได้ และขยับยานตามเหตุการณ์ที่ระบุไว้ในเอกสาร [Fork Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) ผ่านทั้ง 16 งานที่ `0b932011`.

การตรวจสอบในเครื่องที่สำเร็จ **ไม่ได้** ยืนยันว่าบริการภายนอกเข้าถึงได้ หรือว่าโค้ดตัวอย่างทุกชิ้นเป็นโปรแกรมที่ทำงานได้ด้วยตัวเอง [รายงานลิงก์ฉบับเต็มของ runner](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) ตรวจสอบ Markdown และ HTML: พบตำแหน่งลิงก์ 1,047 รายการ ข้อผิดพลาด 24 รายการ และหมดเวลา 1 รายการ ข้อผิดพลาดส่วนใหญ่เป็น HTTP 403 หรือ 429; หนึ่งรายการเป็น URL สำหรับพัฒนาในเครื่อง ปลายทางป้ายที่ต้องลงชื่อเข้าใช้ทั้งสองรายการตอบกลับ 404 (ดู #รายการ 1968 ด้านล่าง)และลิงก์ย่อ IoT ในรายการหลักสูตรที่สร้างอัตโนมัติตอบกลับ 400 อย่านับคำขอที่ถูกบล็อกว่าเป็นลิงก์ที่ตรวจสอบแล้ว ปิด Issues ในฟอร์กไว้ ดังนั้นรายงานจึงอยู่ในสรุปการรันแทนที่จะอยู่ใน issue ของฟอร์ก

**การคัดกรองรายการต้นทาง ณ `b48f085c`:** issue ที่ระบุไว้ก่อนหน้านี้ 43 รายการปิดแล้ว; ณ เวลาที่บันทึกสถานะนั้นยังเปิดอยู่ 16 รายการ อย่าปิดคำขอเพียงเพราะมีการแก้ไขไฟล์ที่เกี่ยวข้อง ตัวอย่างเช่น การย้ายข้อมูลแบบทดสอบไม่ได้เพิ่มภาษาที่ร้องขอไว้ใน #1681 รายการตรวจสอบการเรียนรู้ด้วยตนเองที่เป็นตัวเลือกสำหรับ #1840 ถูกรวมเข้าในภายหลังที่ [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) การรวมครั้งนั้นไม่ได้รวมการแก้ไขด้านล่างนี้ `1a2f0e4d`PR ที่ยังเปิดอยู่ซึ่งตรวจทานแล้ว

| แนวทางที่แนะนำ | หลักฐานในต้นทาง | #1971 `main` |
| --- | --- | --- |
| #1971 | ปิดโดยถือว่าถูกแทนที่แล้ว | บทเรียน bank มีลิงก์ไปยัง `codepen.io`. |
| #1969, #1936, #1961, #1798 | ปิดโดยถือว่าถูกแทนที่แล้ว | บทเรียนภาษาอังกฤษชี้ไปยังคู่มือ Narrator และคู่มือ KF6 Konsole ที่ใช้งานได้แล้ว |
| #1962, #1802, #1775 | ปิดโดยถือว่าถูกแทนที่แล้ว | บทเรียนแชตไม่ได้ใช้ Models playground อีกต่อไป; Docsify มี doctype อยู่ต้นเอกสารและใช้สคริปต์ HTTPS; เวิร์กโฟลว์ที่ได้รับผลกระทบถูกนำออกแล้วหรือไม่มีขั้นตอนที่ไม่ได้ pin อีกต่อไป |
| #1968 | รอการตรวจสอบและเช็กที่จำเป็นจากต้นทางก่อนนำไปรวม | diff ทั้งหมดเปลี่ยนเฉพาะปลายทางของป้ายสองรายการ URL เก่าทั้งสองแห่งตอบกลับ 404 เมื่อไม่ได้ลงชื่อเข้าใช้ ส่วนหน้าแรกของคลังที่เสนอให้ใช้สามารถเข้าถึงได้ และแพตช์นำไปใช้ได้โดยไม่มีปัญหา |
| #1799, #1931 | อย่าปิดโดยถือว่าซ้ำกัน | รายการแรกยังล้างรูปแบบข้อผิดพลาดที่ค้างอยู่ด้วย; รายการที่สองเปลี่ยนลิงก์ที่แปลแล้วนอกเหนือจากภาษาอังกฤษ การเปลี่ยนแปลงเหล่านั้นไม่ได้อยู่บน `main`. |

นี่คือบันทึกการคัดกรอง ไม่ใช่การอ้างว่าได้เปลี่ยนสถานะ PR: ข้อมูลรับรองของต้นทางไม่สามารถปิดรายการซ้ำที่ตรวจสอบแล้วของ CodePen ได้ แม้แต่รายการเดียว (HTTP 403). ตรวจสอบสถานะปัจจุบันก่อนดำเนินการ โดยเฉพาะ PR ของ Dependabot ที่ปิดโดยอัตโนมัติ

## การออกแบบเวิร์กโฟลว์

**ทางเลือก: เวิร์กโฟลว์ matrix หนึ่งชุดที่ใช้ `dorny/paths-filter` ร่วมกับเวิร์กโฟลว์ที่นำกลับมาใช้ซ้ำได้ ไม่ใช่ไฟล์ caller แยกสำหรับแต่ละบทเรียน.**

- [`tests/lessons.json`](../../tests/lessons.json) เป็นรายการบทเรียนเพียงรายการเดียว [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) แปลงรายการนี้เป็นตัวกรอง paths-filter และ job matrix ดังนั้นการเพิ่มบทเรียนจึงทำได้ด้วยรายการ JSON หนึ่งรายการและไฟล์ spec หนึ่งไฟล์ ไฟล์ caller ที่เกือบเหมือนกันสิบสี่ไฟล์จะค่อย ๆ ไม่ตรงกัน
- ทุก pull request จะแสดงผล **สรุป CI**. ผู้ดูแลสามารถกำหนดให้ต้องผ่านรายการนี้แทนชื่อ job ทั้ง 14 รายการ บทเรียนที่ไม่มีการเปลี่ยนแปลงจะไม่ถูกรัน
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) รับอินพุตที่จำเป็น `lesson-path`, `type`, `node-version` และ `python-version`พร้อมกับ `lesson`, `spec`, `pytest`, `packages`, `markdown` และ `live`. ขั้นตอนจะทำงานตามลำดับนี้:
  1. รัน lint กับ Markdown
  2. ตรวจลิงก์ระหว่างไฟล์ (แบบออฟไลน์).
  3. ติดตั้งด้วย `npm ci` (หรือ pip).
  4. ตรวจสอบโค้ด
  5. สร้างบิลด์
  6. การทดสอบยูนิต
  7. Playwright
  8. การทดสอบบริการจริง (กำหนดเวลาและสั่งให้ทำงานเท่านั้น)การทดสอบ LLM และ `@live` การทดสอบเบราว์เซอร์
  9. อัปโหลด trace เมื่อการทดสอบล้มเหลว
  10. บันทึกผลลัพธ์
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **ทริกเกอร์:** ทุก PR; push ที่กรองตามพาธไปยัง `main`; ทุกวันจันทร์ เวลา 03:17 UTC; และการสั่งทำงานด้วยตนเองพร้อม `lessons` รายการที่ไม่บังคับ ภายในเวิร์กโฟลว์ `some-with-excludes` เลือกรายการบทเรียนที่ได้รับผลกระทบ โดยไม่รวมคำแปลที่สร้างขึ้น PR ที่เปลี่ยนเฉพาะคำแปลหรือไม่เกี่ยวข้องจะได้รับสรุปผล ไม่ใช่การตรวจสอบที่ค้างอยู่อย่างไม่มีกำหนด
  - **งาน:** `changes` เลือก `lesson` เมทริกซ์; `native` ทดสอบแบ็กเอนด์บน Windows และ macOS เมื่อทำงานตามกำหนดเวลาแบบเต็ม/การทำงานด้วยตนเอง; `devcontainer` เริ่มอิมเมจหลักสูตรจริงเมื่อทำงานแบบเต็มและมีการเปลี่ยนแปลงคอนเทนเนอร์ `ci-summary` รายงานผลและทำให้การทำงานล้มเหลวเมื่อการตรวจสอบสภาพแวดล้อมไม่ผ่านหรือไม่มี/บทเรียนที่ล้มเหลว
  - ทุก action จะปักหมุดไว้กับ commit SHA แบบเต็ม พร้อมความคิดเห็นระบุเวอร์ชัน
  - สิทธิ์: `contents: read` ที่ส่วนบนสุด ส่วน `changes` งานยังได้รับ `pull-requests: read`ซึ่งจำเป็นสำหรับ paths-filter ในการแสดงรายการไฟล์ของ PR
  - `concurrency` ยกเลิกการทำงาน PR ที่ถูกแทนที่
  - แคช npm และ pip จะกำหนดคีย์จากไฟล์ lock และไฟล์ requirements
  - การ checkout ใช้ `persist-credentials: false` และข้ามโฟลเดอร์คำแปล
- **การทดสอบบริการจริง** ทำงานเฉพาะบน `schedule` และ `workflow_dispatch`เท่านั้น โดยมี `LIVE_NETWORK=1`การทดสอบ LLM อ่านค่า `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` และ `vars.LLM_MODEL`และข้ามการทดสอบพร้อมระบุเหตุผลเมื่อไม่มีค่าใดค่าหนึ่ง การ `@live` ทดสอบเบราว์เซอร์เรียกใช้ Carbon Intensity API จริง ซึ่งไม่ต้องใช้คีย์ คำขอดึงข้อมูลไม่จำเป็นต้องใช้ secrets และจะไม่เรียกใช้บริการจริง
- งาน docsify สร้าง PDF ของบทเรียน (`npm run convert`) และบันทึกอาร์ติแฟกต์ `english-course-pdf` ไว้เป็นเวลา 30 วัน ส่วน [PDF ที่คอมมิตไว้](../../pdf/readme.pdf) ไม่ต้องลงชื่อเข้าใช้และไม่มีวันหมดอายุ

วิธีเรียกใช้การทดสอบในเครื่องและเพิ่มบทเรียน: [`tests/README.md`](tests/README.md) และส่วนใหม่ "CI and testing" ใน [CONTRIBUTING.md](CONTRIBUTING.md).

## เมทริกซ์ความครอบคลุมของเวิร์กโฟลว์

### ก่อนหน้า

เวิร์กโฟลว์เดียวที่จัดการเนื้อหาบทเรียนคือ `links.yml`เวิร์กโฟลว์นี้ทำงานทุกสัปดาห์ ไม่ใช่เมื่อมีคำขอดึงข้อมูล และตรวจสอบคำแปลทั้งหมดด้วย ทำให้การทำงานใช้เวลาประมาณ 1 ชั่วโมง 27 นาที ไม่มีเวิร์กโฟลว์ใดติดตั้ง สร้างบิลด์ ตรวจสอบโค้ด หรือทดสอบบทเรียน

| บทเรียน / ยูนิต | บิลด์ | การทดสอบ | ตรวจสอบโค้ด | ตรวจสอบลิงก์ | ทริกเกอร์โดย PR | ไฟล์เวิร์กโฟลว์ | สถานะการทำงานล่าสุด |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| เว็บไซต์ 00 docsify (รูท) | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | ✅ สำเร็จ, 2026-12-06 ([การทำงาน 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| บทเรียนเริ่มต้น 1-getting-started-lessons | n/a | n/a | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 2-js-basics | n/a | n/a | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 3-terrarium | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 4-typing-game | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 5-browser-extension | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 6-space-game | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 8-code-editor | n/a | n/a | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 9-chat-project | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| 10-ai-framework-project | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| Git-Basics | n/a | n/a | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |
| quiz-app | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml; เวิร์กโฟลว์ SWA ไม่เคยทำงาน | 0 ครั้ง |
| memory-game | ❌ | ❌ | ❌ | ทุกสัปดาห์ | ❌ | links.yml | เหมือนกัน |

### หลังจากนั้น

ทุกรายการใช้ `lesson-ci.yml` → `_lesson-ci.yml`หลักฐาน act ของ GitHub เดิมมาจาก/การทำงานเต็มรูปแบบครั้งแรกหลังการย้ายผู้ให้บริการ [ครั้งแรก](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537)ส่วนการ [แก้ไขปัญหา](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) ทดสอบโค้ดที่อัปเดตแล้ว การตรวจสอบลิงก์ภายนอกรายสัปดาห์แยกจากงานบทเรียนเหล่านี้

| บทเรียน / ยูนิต | ประเภท | บิลด์ | การทดสอบ | ตรวจสอบโค้ด | ตรวจสอบลิงก์ | ทริกเกอร์โดย PR | การทำงานล่าสุด |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (รูท) + `npm run convert` (PDF) | Playwright 3 รายการ | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | เนื้อหา | n/a | n/a | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | เนื้อหา | n/a | n/a | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | static | n/a (ไม่มีบิลด์) | Playwright 1 รายการ | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | static | n/a (ไม่มีบิลด์) | Playwright 2 รายการ | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extension | `npm ci` + บิลด์ webpack (เริ่มต้นและเฉลย) | Playwright 3 รายการ (MV3 ที่ยังไม่ได้แพ็ก), +1 รายการแบบเรียลไทม์ | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | static | n/a (ไม่มีบิลด์) | Playwright 12 รายการ | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + Playwright 4 รายการ | ESLint, Prettier + markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | เนื้อหา | n/a | n/a | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | ติดตั้ง pip | pytest 8 รายการ + Playwright 2 รายการ (+1 รายการแบบเรียลไทม์) | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | ติดตั้ง pip | pytest 3 รายการ (+3 รายการแบบเรียลไทม์) | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| git-basics | เนื้อหา | n/a | n/a | markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | Playwright 8 รายการ | ESLint + markdown | ออฟไลน์ | ✅ | ✅ GitHub; act ทดสอบ 7 รายการในตอนแรก |
| memory-game | next | `npm ci` + `next build` | Playwright 4 รายการ | ESLint + markdown | ออฟไลน์ | ✅ | ✅ GitHub, ✅ act |

บทเรียนย่อย 1–4 ของ 7-bank-project และบทเรียน 1–3 ของ 5-browser-extension มีเฉพาะเนื้อหา โดยมีการตรวจสอบ markdown และลิงก์ของบทเรียนครอบคลุม ส่วนโค้ดที่เรียกใช้งานได้อยู่ใน `api/`, `solution/` และ `start/`.

## รายการเวิร์กโฟลว์

| เวิร์กโฟลว์ | วัตถุประสงค์ | การเปลี่ยนแปลงของ Action | สิทธิ์ | สถานะ |
|---|---|---|---|---|
| `_lesson-ci.yml` | งานติดตั้ง ตรวจสอบโค้ด สร้างบิลด์ และทดสอบที่นำกลับมาใช้ซ้ำได้สำหรับบทเรียนหนึ่งรายการ | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (ปักหมุด SHA ทั้งหมด, รันไทม์ node24) | `contents: read` | **เพิ่มแล้ว** |
| `lesson-ci.yml` | เลือกบทเรียนที่มีการเปลี่ยนแปลง เรียกใช้เมทริกซ์ เพิ่มการตรวจสอบแบ็กเอนด์แบบ native และคอนเทนเนอร์ พร้อมรายงานสรุปในทุก PR/checkout v7.0.1, dorny | paths-filter v4.0.3, download-artifact v8.0.2; งาน native ใช้ setup-node ที่ปักหมุดไว้ร่วมกัน/setup-python/บน | `contents: read`; `pull-requests: read` เฉพาะ `changes` เท่านั้น | **เพิ่มแล้ว** |
| `links.yml` | ตรวจสอบลิงก์ภายนอกรายสัปดาห์; เปิด issue เฉพาะในกรณีที่เปิดใช้ issue ไว้ | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 ไม่เปลี่ยนแปลง ใช้ sparse checkout เฉพาะภาษาอังกฤษ, `--root-dir`, หมดเวลา 30 นาที ลิงก์ที่ยังแก้ไม่ได้จะทำให้การทำงานล้มเหลว แม้แต่บน fork | เดิมเป็นระดับงาน `issues: write` เฉพาะ → ระดับบนสุด `contents: read`, งาน `contents: read` + `issues: write` | **แก้ไขการรายงานแล้ว**; ผลการตรวจสอบภายนอกยังคง |
| `lock.yml` | ปิด issue ที่ถูกล็อก | `OSDKDev/lock-issues` v1.1 (รันไทม์ node12, ไม่มีผู้ดูแลแล้ว) → `gh issue lock` ด้วย GitHub CLI ที่ติดตั้งไว้ล่วงหน้า | เดิมไม่มี (ค่าเริ่มต้นของ repository) → ระดับบนสุด `{}`, งาน `issues: write` | **แก้ไขแล้ว** |
| `stale.yml` | ทำเครื่องหมาย issue และ PR ที่ไม่มีความเคลื่อนไหว | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | เดิมมีเฉพาะระดับงาน → ระดับบนสุด `{}`, งาน `issues`/`pull-requests: write` | **แก้ไขแล้ว** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | นำ quiz-app ไปใช้งานบน Azure SWA | — | เดิมไม่มี | **นำออกแล้ว.** ทริกเกอร์เดียวคือ `workflow_dispatch`แต่ `if` ของงานต้องใช้เหตุการณ์ `push` หรือ `pull_request` จึงไม่สามารถทำงานได้เลย (ไม่เคยทำงานเลยแม้แต่ครั้งเดียว)นอกจากนี้ยังใช้ checkout v3 ตอนนี้ Lesson CI สร้างบิลด์และทดสอบ quiz-app แล้ว |
| `daily-repo-status.lock.yml` / `.md` | issue สถานะรายวันของเอเจนต์ gh-aw; กำหนดเวลารายวันและสั่งทำงานด้วยตนเอง ไม่มีตัวกรองพาธ; งานเปิดใช้งาน เอเจนต์ การตรวจหา safe_outputs และสรุปผล | นำเวิร์กโฟลว์ที่สร้างขึ้นและซอร์สของเวิร์กโฟลว์ออก รวมถึง action download-artifact ของ Node 20 ที่เลิกใช้แล้ว | เดิมอยู่ระดับบนสุด `{}`, สิทธิ์อ่านของเอเจนต์, safe outputs `issues: write`, และสรุปผล `discussions`/`issues`/`pull-requests: write` → นำออกแล้ว | **นำออกแล้ว.** [การทำงาน 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) ล้มเหลวเมื่อ 2026-12-08: "Action 'Execute GitHub Copilot CLI' หมดเวลาหลังจาก 20 นาที" ตามด้วยการไม่พบ `agent-output` อาร์ติแฟกต์ เวิร์กโฟลว์รายงานผลเสริมนี้ไม่ได้ให้ความครอบคลุมด้านการสร้างบิลด์หรือการทดสอบบทเรียน |
| `curriculum-build-validation.yml` | เพิ่มจาก upstream ใน [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) ขณะที่ branch นี้เปิดอยู่ สำหรับ PR ที่แก้ไข quiz-app, memory-game หรือ extension เวิร์กโฟลว์นี้จะสร้างบิลด์ production bundle ของแต่ละรายการอีกครั้งและตรวจสอบผลลัพธ์ด้วย `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 และ Node 22.23.5 → 26 เพื่อให้ตรงกับเวิร์กโฟลว์อื่นและฟิลด์ `engines` ต่าง ๆ | `contents: read` (ไม่เปลี่ยนแปลง) | **แก้ไขแล้ว.** การทำงาน upstream ทั้ง 10 รายการเมื่อ 2026-12-09 ล้มเหลว รวมถึงการทำงานของ #1982 เอง: ไฟล์เริ่มต้นของ extension `src/index.js` มีเพียงคอมเมนต์สำหรับผู้เรียน ทำให้ webpack สร้างไฟล์ว่าง `dist/main.js` และการตรวจสอบว่าไม่ว่างล้มเหลว แถวของไฟล์เริ่มต้นจึงกำหนด `allow-empty`ซึ่งยังคงบังคับให้บิลด์สร้างไฟล์ขึ้นใหม่ วิธีนี้ทับซ้อนกับ Lesson CI ซึ่งสร้างบิลด์และทดสอบบทเรียนเหล่านี้ในเบราว์เซอร์ด้วย |
| `.github/dependabot.yml` | อัปเดตรายสัปดาห์ | **เพิ่ม:** github-actions; npm สำหรับ `/`ส่วนขยาย `start` และ `solution`ธนาคาร `api`, `memory-game`, `quiz-app` และ `tests` (จัดกลุ่ม minor และ patch; ไม่รวม CDN aliases และ docsify majors); pip สำหรับ `tests/python`; devcontainers. ระยะรอ 7 วัน | ไม่มี/มี | **เพิ่ม** |

เวิร์กโฟลว์ทั้งหมดผ่าน actionlint 1.7.12 พร้อม shellcheck

### เหตุใดจึงนำระบบอัตโนมัติรายวันสำหรับสถานะออก

มีการตรวจสอบการทำงานต้นทางที่ลิงก์ไว้ด้านบนอีกครั้งเมื่อ 2026-12-09 การทำงานล้มเหลวหลังจาก 21 นาที 58 วินาที โดยหมดเวลาที่กำหนดไว้ 20 นาทีสำหรับ Copilot CLI และเกิดข้อผิดพลาด downstream เนื่องจากไม่มีอาร์ติแฟกต์ นอกจากนี้ยังรายงานว่า checkout `depth` มี inputs ที่ไม่ถูกต้องและใช้ action Node 20 ที่เลิกแนะนำแล้ว จุดประสงค์ของเวิร์กโฟลว์นี้คือสร้าง issue สถานะที่เขียนโดย AI ไม่ใช่ตรวจสอบเนื้อหาหลักสูตร

ทั้ง `.github/workflows/daily-repo-status.lock.yml` และ `.github/workflows/daily-repo-status.md` ถูกนำออกแล้ว หากเก็บซอร์ส Markdown ไว้ ก็อาจมีการ `gh aw compile` สร้างกำหนดการที่เสียนี้ขึ้นมาใหม่ การนำออกช่วยหยุดความล้มเหลวที่เกิดซ้ำ โดยไม่ต้องคาดเดาว่าควรเพิ่มเวลาหมดเวลาให้นานขึ้น กำหนดให้ต้องมี `COPILOT_GITHUB_TOKEN`หรือแทนที่ฟีเจอร์รายงานด้วยการติดตั้งใช้งานที่ยังไม่ได้ตรวจสอบ เวิร์กโฟลว์ Lesson CI และเวิร์กโฟลว์ link, stale และ issue-lock ยังคงอยู่

หลังจากนำออกแล้ว นิยามเวิร์กโฟลว์ที่เหลือทั้งห้ารายการผ่าน actionlint พร้อม shellcheck, รายงานผ่าน markdownlint และการค้นหาใน `.github/workflows` ไม่พบการอ้างอิงถึงระบบอัตโนมัติที่ลบไปแล้วอีกต่อไป การแก้ไขนี้ไม่ได้เปลี่ยนโค้ดของผู้เรียนหรือไฟล์คำแปลใด ๆ

นี่คือการนำออก ไม่ใช่การซ่อมเวิร์กโฟลว์เดิมให้ผ่าน การทำงานที่ล้มเหลวในอดีตยังคงมองเห็นได้ และกำหนดการรายวันจากต้นทางจะดำเนินต่อไปจนกว่าการนำออกจะถูกรวมเข้าใน `main`ไม่มีการ push ไปยัง branch เริ่มต้นหรือเปลี่ยนการตั้งค่าเวิร์กโฟลว์ของ repository การนำรายงานสถานะ AI แบบเลือกใช้กลับมา ควรทำเป็นการเปลี่ยนแปลงการบำรุงรักษาแยกต่างหากที่ผ่านการตรวจสอบแล้ว

## ตารางเวอร์ชัน

ค่า "ล่าสุด" อ่านเมื่อ 2026-12-09:

| แหล่งที่มา | วิธีตรวจสอบ |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (รายการล่าสุดที่มี `lts` กำหนดไว้; รายการที่ไม่ใช่ prerelease ล่าสุดเป็นเวอร์ชันเดียวกัน) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | แท็ก GitHub release ของแต่ละ action ซึ่ง resolve เป็น commit SHA |
| **devcontainer** | ไฟล์ manifest ของ devcontainers/images และ `ghcr.io/devcontainers/features` แท็ก |

### รันไทม์และสภาพแวดล้อม

| คอมโพเนนต์ | เดิม | ปัจจุบัน | เวอร์ชันล่าสุดที่มี | แหล่งที่มา |
|---|---|---|---|---|
| Node.js (CI `node-version`) | ไม่มี lesson CI | `26` | 26.15.0 "Lithium", Active LTS, เปิดตัวเมื่อ 2026-12-07 | nodejs.org |
| Node `engines` (เริ่มต้น extension/solution) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (API ของธนาคาร) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, tests) | ไม่มี | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | ไม่มี lesson CI | `3.15` (Linux); `3.12` (เมทริกซ์ backend แบบ native) | 3.15.3 | manifest ของ python-versions |
| Python (ไฟล์ README ของบทเรียน) | ไม่ได้ระบุ | 3.12 ขึ้นไป; รวม virtual environments เฉพาะ shell | 3.15.3 | manifest ของ python-versions |
| อิมเมจ Dev container | `universal:2` | `universal:6` | 6.1.16 | devcontainers/manifest ของ images |
| ฟีเจอร์ Node ของ Dev container | ไม่มี | `node:2` พร้อม `version: 26` (ตรวจสอบ Node 26.15.0 และ npm 11.21.3 แล้ว) | ฟีเจอร์ 2.1.2 | แท็ก ghcr.io; `@devcontainers/cli` บิลด์ 0.92.0 บน `base:noble` |
| ส่วนขยาย Dev container | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot ถูกรวมเข้า Copilot Chat ในช่วงต้นปี 2026; Azure Account เลิกใช้งานในเดือนมกราคม 2025 | บล็อก VS Code วันที่ 2025-11-04; README ของ vscode-azure-account |
| manifest ของส่วนขยายเบราว์เซอร์ | MV3 | MV3 (ไม่จำเป็นต้องเปลี่ยนแปลง) | MV3 คือเวอร์ชัน manifest ปัจจุบันของ Chrome | เอกสารส่วนขยาย Chrome (developer.chrome.com ถูกบล็อกจาก sandbox จึงไม่ได้อ่านซ้ำในวันที่นี้) |

การตรวจสอบในเครื่องครั้งแรกใช้ `base:noble` เนื่องจากโฮสต์มีพื้นที่ดิสก์ไม่เพียงพอ งาน [dev-container ที่โฮสต์ไว้](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) ได้บิลด์และเริ่มการทำงานของ `universal:6` การกำหนดค่าจริงในภายหลัง และตรวจสอบ Node 26 กับ `gh` ภายในนั้นแล้ว

### แพ็กเกจ npm

| คอมโพเนนต์ | เดิม | ปัจจุบัน | เวอร์ชันล่าสุดที่มี | แหล่งที่มา |
|---|---|---|---|---|
| express (API ของธนาคาร) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (bank API, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. ถูกบล็อก: peer dependency ของ eslint-plugin-react `eslint` คือ `^3 … ^9.7` | npm |
| prettier (bank API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (extension) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (extension) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (extension) | ^1.15.0 | นำออกแล้ว (รอบแรก: ^1.22.0). ตอนนี้ extension ใช้สิ่งที่มีมาให้ในตัว `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, เว็บไซต์หลัก) | ไม่ได้ระบุเวอร์ชัน `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`. ใน docsify 5.x `lib/` มีบิลด์เก่า 4.13.1 อยู่ ดังนั้นเว็บไซต์จึงทำงานด้วยโค้ด docsify 4 | `docsify@5.1.0/dist/docsify.min.js`, ระบุเวอร์ชันพร้อม SRI (รอบแรกระบุเวอร์ชัน 4.13.1) | 5.1.0 | npm `docsify` dist-tags และไฟล์ tarball 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (ลอยตัว) | ระบุเวอร์ชัน 0.9.0 พร้อม SRI | 0.9.0 | npm |
| docsify-to-pdf (devDependency หลัก) | 0.0.5 | นำออกแล้ว: แทนที่ด้วย `scripts/build-pdf.mjs` | 0.0.5, เผยแพร่ครั้งล่าสุดเมื่อ 2020-04-03 (ไม่มีการบำรุงรักษา) | npm |
| marked (หลัก, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (หลัก, PDF) | — | 1.65.2 (ระบุเวอร์ชันแบบตายตัว เหมือนกับ `tests/`, ดังนั้นทั้งคู่จึงใช้ Chromium revision 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 และเวอร์ชัน 6.x อีกสามรายการ | 7.3.1 จาก jsDelivr ซึ่งตรงกับ npm mirror และ SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [release](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| เซิร์ฟเวอร์สแตติกของธนาคาร | lite-server 2.6.1 | http-server พร้อม SPA fallback | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### แพ็กเกจ Python, โมเดล AI และ actions

| คอมโพเนนต์ | เดิม | ปัจจุบัน | เวอร์ชันล่าสุดที่มี | แหล่งที่มา |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | ไม่ได้ระบุเวอร์ชันใน README | README ไม่เปลี่ยนแปลง; CI ระบุเวอร์ชัน 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | เหมือนเดิม | PyPI |
| langchain / langchain-openai / requests | ไม่ได้ระบุเวอร์ชัน | CI ระบุเวอร์ชัน 1.5.3 / 1.8.8 / 2.34.2 | เหมือนเดิม | PyPI |
| เอ็นด์พอยต์และโมเดล AI (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. README ระบุ Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) และ Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models เลิกให้บริการทั้งหมดเมื่อ 2026-07-30 | บันทึกการเปลี่ยนแปลงของ GitHub, 2026-07-01; เอ็นด์พอยต์ Foundry `/openai/v1` เอ็นด์พอยต์และ `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, และ `gemma4:e4b` ใน `integration/reg_release_test.go` (อ่านทั้งหมดเมื่อ 2026-12-09) |
| Carbon data API (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS ไม่สามารถ resolve ได้อีกต่อไป) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: ฟรี ไม่ต้องใช้คีย์ และรองรับ CORS (`access-control-allow-origin: *`), CC BY 4.0. พื้นที่ตัวอย่าง `SW1A` | Electricity Maps ซึ่งเป็นบริการสืบทอดจาก CO2 Signal ต้องใช้แผนแบบชำระเงินหรือช่วงทดลองใช้ 14 วัน | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), อ่านเมื่อ 2026-12-09; การตอบกลับแบบสดจาก GitHub runner เมื่อ 2026-12-09 |
| เครื่องมือทดสอบ (ใหม่) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | เหมือนเดิม | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub releases |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub releases |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub releases |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | รุ่นต่าง ๆ บน GitHub |
| OSDKDev/lock-issues | v1.1 (node12) | ถูกนำออกแล้ว (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | เหมือนกัน | รุ่นต่าง ๆ บน GitHub |

## ผลลัพธ์ของแต่ละตัวอย่าง

ผลลัพธ์ “ก่อนหน้า” คือผลจาก `main` ที่ `93b9967a`. การติดตั้งและบิลด์ทำงานจากโฟลเดอร์ว่าง การตรวจสอบเบราว์เซอร์คือ Playwright specs ใน [`tests/specs/`](../../tests/specs).

| เส้นทาง | การติดตั้ง | บิลด์ | การทำงาน | การตรวจสอบเบราว์เซอร์ | ก่อนหน้า → หลังแก้ไข และปัญหาที่พบ |
|---|---|---|---|---|---|
| `index.html` + `docs/` (เว็บไซต์ docsify) | root `npm ci`: ❌ EINTEGRITY → ✅ | PDF บทเรียน: `npm run convert` ✅ (24 บทเรียน, 449 หน้า) | ✅ | 3/3 ✅ | ❌ → ✅. ฟอนต์ Google `<link>` ก่อนหน้านี้ `<!DOCTYPE>` บังคับให้เข้าสู่โหมด quirks ภายในมีแท็ก HTML อยู่ใน config ซึ่ง `<script>` ทำให้ `window.$docsify` (ชื่อ, navbar, aliases) ไม่ทำงาน ลิงก์ navbar ภาษาที่ไม่ใช่ภาษาอังกฤษทั้ง 18 รายการเปิดไปยังหน้า 404 docsify ไม่ได้ระบุเวอร์ชันไว้ (ตอนนี้เป็น 5.1.0 `dist/` พร้อม SRI). เปลี่ยนเครื่องมือ PDF แล้ว (การตรวจสอบ npm ของ root จาก 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (ต้นไม้โหลดได้ ลากลงในโหลได้) | ✅ → ✅. เพิ่ม SRI ให้ Font Awesome แล้ว README: ทางเลือกบน Windows แทน `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (เล่นสองครั้ง ข้อความแจ้งอักษรผิด) | ❌ → ✅. มี `<body>`/`<h1>` และ `...existing code...` ตัวยึดตำแหน่งซ้ำกัน และช่องป้อนข้อมูลยังคงปิดใช้งานหลังเล่นเกมแรก |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (โหลดแบบ unpacked ได้ popup แสดงผล) | ✅ → ✅. การตรวจสอบ npm จาก 9 → 0 |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (popup แสดงผลและข้อมูลคาร์บอนจาก API จำลอง พร้อมข้อความที่เป็นมิตรเมื่อ API ปฏิเสธรหัสไปรษณีย์) + 1 `@live` ทดสอบกับ API จริง | ❌ → ✅. `calculateColor is not defined` ในบันเดิล strict mode ทำให้การส่งข้อมูลไม่เกิดอะไรขึ้น การตรวจสอบ npm จาก 8 → 0 API CO2 Signal ที่เรียกใช้ไม่มีอยู่แล้ว ตอนนี้ใช้ Carbon Intensity API ฟรีแทน `fetch` แทน axios และ `host_permissions` เฉพาะโฮสต์นั้นแทน `<all_urls>`. เอกสาร API ยกตัวอย่าง `SW1` แต่ API ที่ใช้งานจริงปฏิเสธค่า (400 "ไม่พบรายการที่ตรงกับรหัสไปรษณีย์"); บทเรียนใช้ `SW1A`ซึ่งใช้งานได้ |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (ฮีโร่และศัตรูวาดแสดงผล) | ❌ → ✅. `<script src="app.js">` ไม่มี จึงทำให้ canvas ว่างเปล่า ดาวใช้ฟอนต์ที่ไม่เคยแสดงผล |
| `6-space-game/{3,4,5,6}-*/solution` และทั้งหมด `your-work` ตัวเริ่มต้น | n/a | n/a | ✅ | 10/10 ✅ (แสดงผล ปุ่มลูกศรขยับฮีโร่ได้ จบเกมและเริ่มใหม่ได้) | ✅ → ✅. |
| `6-space-game/solution` (ปรับปรุงแล้ว) | n/a | n/a | ✅ | 1/1 ✅ (เริ่มทำงาน ตอบสนองต่อปุ่ม และหยุดชั่วคราวได้) | ❌ → ✅. ค่า SRI ที่ไม่ถูกต้องทำให้ Font Awesome ถูกบล็อก manifest และไฟล์ mp3 3 ไฟล์ตอบกลับ 404; `<style>` อยู่นอก `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (lockfile ไม่ถูกต้อง) → ✅ | n/a | ✅ | `npm test`, ลงทะเบียน API/เข้าสู่ระบบ/ธุรกรรมและ CORS ✅ | Express 5, ESLint 10, การตรวจสอบจาก 5 → 0 `npm run lint` ตอนนี้บังคับใช้การตรวจสอบ Prettier ที่ผ่านแล้ว |
| `7-bank-project/solution` (ส่วนหน้า) | n/a | n/a | ✅ | ลงทะเบียน เข้าสู่ระบบ รีเฟรช `/dashboard`, ตรวจสอบชื่อบัญชี เพิ่มธุรกรรม และจัดการผู้ใช้ที่ไม่รู้จักได้ ✅ | ใช้ API สำหรับการเรียน ไม่ใช่ฐานข้อมูลบัญชีใน local storage นำตัวจัดการฟอร์มที่ซ้ำกัน ปุ่มสลับธีมที่ไม่มีผล และไอคอน Amount ที่ผูกกับสกุลเงินออกแล้ว |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ exit 3 → ✅ | pytest 8 รายการ ✅ (จำลอง LLM ด้วยเซิร์ฟเวอร์ปลอมในเครื่อง) | ❌ → ✅. `uvicorn.run(app, reload=True)` ออกจากโปรแกรม; `.env` ไม่เคยถูกโหลด ในรอบที่สอง เปลี่ยนปลายทาง GitHub Models ที่เลิกใช้งานแล้วเป็น `LLM_*` การตั้งค่า และส่งพารามิเตอร์การสุ่มตัวอย่างแบบไม่บังคับเมื่อมีการกำหนดค่าเท่านั้น (โมเดล reasoning ปฏิเสธพารามิเตอร์เหล่านี้). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (ส่งข้อความ แสดงคำตอบ กด Enter ได้ และปฏิเสธข้อความว่าง) | ❌ → ✅. `BASE_URL` เป็น URL ของ Codespace ของผู้ร่วมพัฒนาคนหนึ่งที่มีเครื่องหมายทับต่อท้าย manifest ที่หายไปตอบกลับ 404 |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ เมื่อใช้เซิร์ฟเวอร์ปลอม | pytest 3 รายการ ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. ปลายทาง GitHub Models ที่ฮาร์ดโค้ดไว้เลิกใช้งานแล้ว จึงทำให้ผู้เรียนใช้งานไม่ได้ ตอนนี้สคริปต์อ่านค่า `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, entry ขนาด 95.29 kB แทน 777.21 kB | ✅ | 8/ผ่าน 8 รายการ ✅: ความถูกต้องของข้อมูล การทำงานจนเสร็จ ลิงก์ตรง การจับคู่ภูมิภาค การสำรองเป็นภาษาอังกฤษ มี locale ภาษาเปอร์เซียเพียงชุดเดียว และเนื้อหา RTL | ไฟล์ locale ทั้ง 16 ไฟล์พร้อมใช้งานในการ checkout แบบ sparse เบราว์เซอร์ดาวน์โหลดเฉพาะไฟล์ที่เลือก ไม่มีคำเตือนเรื่อง chunk ขนาดใหญ่หรือการดัมป์ข้อมูลดีบัก การตรวจสอบจาก 16 → 0 |
| `memory-game` | `npm ci` ✅ | `next build` ✅ ไม่มีการดาวน์โหลดฟอนต์หรือคำเตือนเรื่องการอนุมาน root | ✅ | 4/4 ✅ (กระดานเริ่มต้น ชนะเกม คลิกคู่ที่จับคู่แล้วซ้ำ ขนาดตารางเป็นเลขคี่) | `next dev` ส่งเกมโดยไม่สร้าง `AGENTS.md`. คง ESLint 9 ไว้ภายในช่วง peer dependencies ที่ปลั๊กอินรองรับ การตรวจสอบจาก 18 → 0 |

บทเรียนที่มีเฉพาะเนื้อหาผ่านการตรวจสอบ markdown lint และการตรวจสอบลิงก์แบบออฟไลน์:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- บทเรียนย่อยของ bank
- บทเรียนส่วนขยาย 1–3

แก้บั๊ก markdown สองรายการ:
- ตารางบทเรียน bank สองตารางทำให้คอลัมน์ที่สองทั้งหมดหายไปบน GitHub (MD056).
- ภาพหน้าจอ Git-Basics หกรูปไม่มีข้อความ alt (MD045).

### คำสั่งใน README บน Windows, macOS และ Linux

| คำสั่งใน README | ปัญหา | สถานะ |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | ใช้ไม่ได้ใน PowerShell และ Command Prompt | **แก้ไขแล้ว** (เพิ่มทางเลือกสำหรับ Windows แล้ว) |
| `9-chat-project`: การเปิดใช้งาน venv | แสดงเฉพาะ `source ./venv/bin/activate` | **แก้ไขแล้ว**: Bash `source`, PowerShell `Activate.ps1`, Command Prompt `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | ใช้ได้เฉพาะ Bash | **แก้ไขแล้ว**: PowerShell (`$env:LLM_…`) แสดงไว้ถัดจากแต่ละคำสั่ง และมีตัวเลือก `.env` สำหรับไฟล์ |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | ในระบบ macOS และ Linux หลายระบบ คำสั่งคือ `python3` | **แก้ไขแล้ว**: `python3 -m venv` หรือ Windows `py -3 -m venv`; `python -m pip` หลังเปิดใช้งานแล้ว |

เมทริกซ์ PR ทำงานบน Linux ส่วนการ/ทดสอบด้วยตนเองรายสัปดาห์แบบเต็มจะติดตั้งและเรียกใช้การทดสอบ bank API และบทเรียนจำลอง 9–10 เพิ่มเติมบน Windows และ macOS จริง วิธีนี้ทดสอบแบ็กเอนด์ ไม่ใช่คำสั่งเชลล์ตัวอย่างหรือเบราว์เซอร์ทุกแบบบนระบบปฏิบัติการเหล่านั้น

## ความปลอดภัย

### การตรวจสอบ npm (ทั้งหมด, ต่ำ / ปานกลาง / สูง / วิกฤต)

ตรวจสอบ lockfile ของ npm ทั้งเจ็ดไฟล์อีกครั้งเมื่อ 2026-12-09 หลังอัปเกรดไอคอน: **ไม่พบปัญหา** ในแต่ละรายการ ได้แก่ root, extension starter, extension solution, bank API, quiz, memory game และ tests นี่เป็นการตรวจสอบจาก registry ไม่ใช่การเข้าถึงการแจ้งเตือน Dependabot ส่วนตัวของ Microsoft

| แพ็กเกจ | ก่อนหน้า | หลังแก้ไข | หมายเหตุ |
|---|---|---|---|
| root (เครื่องมือ PDF) | 17 (1 / 5 / 11 / 0) | **0** | ปัญหาทั้งหมดมาจาก docsify-to-pdf 0.0.5 (Puppeteer 1.x) และ docsify-cli 4.4.4 กับ docsify 4 ที่เป็น dependencies ของมัน และ `npm audit fix` ทำให้ปัญหาแย่ลง เปลี่ยน docsify-to-pdf เป็น `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | รวมถึงปัญหาระดับวิกฤตใน next |
| `tests` (ใหม่) | — | **0** | การตรวจสอบรอบที่สองพบปัญหา 6 รายการ (4 / 1 / 1 / 0): `cdn-docsify-4.13.1` alias ดึง marked 1.2.9 เข้ามา (คำแนะนำด้าน ReDoS สามรายการ เช่น [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96))และ markdownlint-cli2 ดึง katex 0.16.47 เข้ามา ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), ซึ่งแก้ไขแล้วใน 0.18.2). ย้ายไซต์และ alias ไปใช้ docsify 5.1.0 (marked 18), และรายการ npm `overrides` ตรึง katex 0.19.1 ไว้จนกว่า micromark-extension-math จะรองรับ |

### สิทธิ์ของเวิร์กโฟลว์

| เวิร์กโฟลว์ | ก่อนหน้า | หลังแก้ไข |
|---|---|---|
| links.yml | งาน `issues: write` | ระดับบนสุด `contents: read`; งาน `contents: read`, `issues: write` |
| lock.yml | **ไม่มีการบล็อก** (โทเค็นเริ่มต้นของ repository) | ระดับบนสุด `{}`; งาน `issues: write` |
| stale.yml | งาน `issues`, `pull-requests: write` | ระดับบนสุด `{}`; งานไม่เปลี่ยนแปลง |
| การปรับใช้ SWA | **ไม่มีการบล็อก** | นำออกแล้ว |
| daily-repo-status | ระดับบนสุด `{}`; สิทธิ์อ่านของ agent; ผลลัพธ์ที่ปลอดภัย `issues: write`; ข้อสรุป `discussions`/`issues`/`pull-requests: write` | นำเวิร์กโฟลว์ที่สร้างขึ้นและซอร์สออกแล้ว รวมถึงการพึ่งพา Copilot secret และสิทธิ์เขียนของเวิร์กโฟลว์เหล่านั้น |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` สำหรับ paths-filter) |

การเพิ่มความแข็งแกร่งด้านอื่น ๆ:
- ไม่มีเวิร์กโฟลว์ใดต้องใช้ secret ใน pull request
- การ checkout ทั้งหมดในเวิร์กโฟลว์ที่เปลี่ยนแปลงใช้ `persist-credentials: false`.
- การอ้างอิง action ทุกแห่งใช้ SHA แบบเต็ม
- ส่วนขยายเบราว์เซอร์มี `host_permissions` เปลี่ยนจาก `<all_urls>` เป็น `https://api.carbonintensity.org.uk/*` เท่านั้น

### Subresource Integrity

CDN ที่ระบุเวอร์ชันไว้ทุกรายการ `<link>`/`<script>` ใน HTML ภาษาอังกฤษตอนนี้มี `integrity` และ `crossorigin`.

ไซต์ docsify โหลด `docsify@5.1.0/dist/docsify.min.js`ของแพ็กเกจ `lib/docsify.min.js` รายงานเวอร์ชัน 4.13.1: เป็นบิลด์ v4 รุ่นเก่าที่ยังคงรวม marked รุ่นเก่าไว้ ดังนั้นการตรึงเวอร์ชัน 5.1.0 ด้วย `lib/` พาธ `npm audit` จะตอบโจทย์โดยไม่ต้องนำโค้ดที่มีช่องโหว่ออก ภาพหน้าจอของหน้าแรกและบทเรียนที่ใช้ 4.13.1 และ 5.1.0 เหมือนกัน ยกเว้น docsify 5 จะไม่ซ่อนบรรทัดแรกของเนื้อหาไว้ใต้แถบนำทางอีกต่อไป โดยตั้งใจให้ CSS ของ Google Fonts ไม่มี SRI เพราะแต่ละเบราว์เซอร์ได้รับ CSS แตกต่างกัน จึงไม่มีแฮชตายตัวที่ตรงกัน ไม่มีการโหลดไลบรารีที่เลิกใช้งานแล้วจาก CDN

## พบลิงก์เสีย

เฉพาะไฟล์ภาษาอังกฤษ ลิงก์ภายใน (จากไฟล์หนึ่งไปยังอีกไฟล์หนึ่ง): **เสีย 0 รายการ**, ตรวจสอบด้วย lychee 0.24.2 `--offline` ด้วย `--include-fragments` ในเอกสาร

| ลิงก์ | ตำแหน่ง | สถานะ |
|---|---|---|
| `/translations/<lang>/README` (รายการในแถบนำทาง 18 รายการ) | `docs/_navbar.md` | **แก้ไขแล้ว**: ทุกรายการที่ไม่ใช่ภาษาอังกฤษเปิดหน้า 404 ของ docsify |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` บรรทัด 27, 133 | 404 (GitHub Models เลิกให้บริการแล้ว). **แก้ไขแล้ว**: แทนที่ด้วยการตั้งค่า Microsoft Foundry และ Ollama |
| `https://models.github.ai/inference` | README ของ 9-chat (×6), `llm.py`; README ของ 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | บริการเลิกให้บริการเมื่อ 2026-07-30; DNS ไม่สามารถแปลงชื่อโดเมนได้ **แก้ไขแล้ว**: แทนที่ด้วย `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` บรรทัด 412, 420; `solution/src/index.js` บรรทัด 37 | DNS ไม่สามารถแปลงชื่อโดเมนได้ บริการที่มาแทนคือ Electricity Maps ซึ่งต้องใช้แพ็กเกจแบบชำระเงินหรือช่วงทดลองใช้ 14 วัน **แก้ไขแล้ว**: แทนที่ด้วย Carbon Intensity API ที่ใช้ฟรี |
| `channel9.msdn.com` ชุดบทเรียน JavaScript และ Node.js | ดัชนีหลักสูตร | **แทนที่แล้ว** ด้วยรายการที่เกี่ยวข้องบน Microsoft Learn |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` บรรทัด 56 (ป้าย Open in VS Code, issue #1587) | ไม่มีระเบียน DNS จาก GitHub runner **แก้ไขแล้ว**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | บรรทัด 668 ของบทเรียน 1-1 | 404. **แก้ไขแล้ว**: `docs.kde.org/stable_kf6/…` (200; `stable5` ก็เป็น 404 เช่นกัน) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | บรรทัด 78 ของบทเรียน 1-3 | 404 เนื่องจากมี `/` อยู่ก่อนหน้า `?`. **แก้ไขแล้ว**: นำเครื่องหมายทับออก (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` บรรทัด 956 | 404. **แก้ไขแล้ว**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` บรรทัด 654 | 404 หลังจาก Nomensa เปลี่ยนแบรนด์ **แก้ไขแล้ว**: คู่มือโครงสร้างเชิงความหมายของ WebAIM (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | งานมอบหมายบทเรียน 5-2 | Numbers API ส่งคืน 404 ในทุกพาธ; ใบรับรองของ Quotable หมดอายุ **แก้ไขแล้ว**: Useless Facts API และ DummyJSON Quotes ซึ่งใช้ฟรีทั้งคู่และไม่ต้องใช้คีย์ (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | บทเรียน 5 (5 ไฟล์), `tests/` | หมดเวลาหรือการเชื่อมต่อถูกรีเซ็ตในการตรวจสอบของ runner สามครั้งเมื่อ 2026-12-09 **แก้ไขแล้ว**: บิลด์เอกสารอย่างเป็นทางการบน GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | ส่วน "Other courses" ที่สร้างขึ้น | **ลดผลกระทบแล้ว**, ไม่ได้แก้ที่ต้นทาง: ลิงก์โดยตรงไปยัง [หลักสูตร IoT](https://github.com/microsoft/IoT-For-Beginners) ถูกย้ายมาไว้ก่อนส่วนนี้แล้ว เจ้าของทางลัดต้องแก้การเปลี่ยนเส้นทาง |
| `…/stargazers/`, `…/watchers/` | ป้ายที่หน้าแรก | 404 เมื่อไม่ได้ลงชื่อเข้าใช้ แพตช์นี้ควรทำที่ [ต้นทาง #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968); ผสานเข้าด้วยกันผ่านกระบวนการตรวจสอบตามปกติ แทนการเขียนทับงานของผู้ร่วมพัฒนา |
| `docs.microsoft.com` | หลักสูตรภาษาอังกฤษและแนวทางด้านความปลอดภัย | ย้ายการอ้างอิงไปยัง Microsoft Learn รวมถึง `/training/` และพาธของ Chromium DevTools URL ในอดีตที่ระบุในรายงานนี้เป็นหลักฐาน ไม่ใช่คำแนะนำสำหรับผู้เรียน |

การตรวจสอบของ runner รอบแรกพบข้อผิดพลาด 29 รายการจากทั้งหมด 1,007 จุดที่พบ การ [หลัง-#การตรวจสอบปี 1988](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) พบข้อผิดพลาด 24 รายการและหมดเวลา 1 ครั้ง การ [ตรวจสอบการแก้ไขรอบแรก](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) พบข้อผิดพลาด 22 รายการและหมดเวลา 1 ครั้ง จากทั้งหมด 1,054 จุดที่พบ โดยไม่มี URL ของ Microsoft Learn ที่ย้ายไปแล้วปรากฏในรายการข้อผิดพลาด การ [ตรวจสอบรอบถัดไป](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) พบข้อผิดพลาดลดลงเหลือ 16 รายการและไม่มีการหมดเวลา หลังจากเปลี่ยนไปลิงก์ตรงไปยังหน้าดาวน์โหลด Node.js เครื่องมือตรวจสอบของ IBM และคู่มือ MDN นอกจากนี้ยังพบ 404 ในหน้าใหม่เกี่ยวกับประวัติ CERN ซึ่งต่อมาเปลี่ยนเป็นบทความของ MDN ว่าด้วยต้นกำเนิดของเว็บ

ใน fork ที่ปิดใช้ issues เวิร์กโฟลว์จะข้ามการสร้าง issue เผยแพร่ผลการตรวจสอบไว้ในสรุป และจบการทำงานด้วยสถานะไม่สำเร็จเมื่อยังมีลิงก์ที่ไม่ได้แก้ไข ไม่มีการเพิ่มรายการอนุญาตสำหรับ 403 หรือ 429 การอ้างอิงจากบุคคลที่สามที่เหลืออยู่ interactive pens และปุ่มติดตั้งใช้งานบน Azure ยังคงไว้ เพราะการปฏิเสธโดยอัตโนมัติไม่ได้พิสูจน์ว่าสิ่งเหล่านี้ใช้งานไม่ได้สำหรับผู้เรียน หรือใช้งานได้

## การจัดการผลการตรวจสอบ 16 รายการ

**แก้ไขแล้ว 11 รายการ, ลดผลกระทบแล้ว 4 รายการ, ต้องให้ผู้ดูแลคลังเก็บดำเนินการ 1 รายการ.** “แก้ไขแล้ว” หมายถึงแก้ข้อบกพร่องที่รายงานไว้ใน branch นี้แล้ว “ลดผลกระทบแล้ว” หมายถึงผู้เรียนมีแนวทางที่ทดสอบแล้วให้ทำต่อได้ แต่ข้อจำกัดของบริการหรือการพึ่งพาที่เป็นต้นเหตุยังคงอยู่ ตัวเลขเหล่านี้นับจากข้อค้นพบ 16 รายการเดิม ไม่ใช่จำนวน GitHub issue หรือจำนวนลิงก์ภายนอก

| # | ข้อค้นพบ | สถานะ | การเปลี่ยนแปลงและหลักฐาน |
|---|---|---|---|
| 1 | ค่าใช้จ่ายและฮาร์ดแวร์ของผู้ให้บริการโมเดล | ลดผลกระทบแล้ว | แบบฝึกหัด [echo ภายในเครื่อง](10-ai-framework-project/solution/README.md#practice-without-a-model) ไม่ต้องมีบัญชีหรือดาวน์โหลดโมเดล แบบฝึกหัดนี้ทดสอบข้อความ ไม่ใช่การสร้างภาษาจริง ทั้งสองโปรเจกต์ยังรองรับ Foundry และ Ollama; ชุดทดสอบจำลองครอบคลุมการเรียกใช้เครื่องมือโดยไม่คิดค่าใช้จ่ายจากใคร |
| 2 | ข้อมูลคาร์บอนครอบคลุมเฉพาะบริเตนใหญ่ | ลดผลกระทบแล้ว | ภาพรวม [ส่วนขยาย](5-browser-extension/README.md) แยกการปล่อยก๊าซตามการคาดการณ์ออกจากการใช้พลังงานในครัวเรือนอย่างชัดเจนแล้ว ผู้เรียนในทุกพื้นที่สามารถเปรียบเทียบ `SW1A` และ `RG41` ได้โดยไม่ต้องให้ที่อยู่หรือจ่ายเงินซื้อคีย์ ไม่มีการกล่าวอ้างว่ามีข้อมูลทั่วโลก |
| 3 | คำแนะนำในโปรเจกต์ขาดหายหรือไม่ตรงกัน | แก้ไขแล้ว | โซลูชัน AI เรียกใช้สคริปต์จริงแล้ว; คู่มือหน่วยความจำอธิบายบอร์ด; คู่มือการพิมพ์ใช้ `index.js` ของโซลูชัน `index.css`และแก้ไขคู่มือเกมอวกาศใน #1989. |
| 4 | PDF ที่เผยแพร่เมื่อปี 2021 | แก้ไขแล้ว | แทนที่ [PDF ที่คอมมิตไว้](../../pdf/readme.pdf)แล้ว: บทเรียนหลัก 24 บท, 449 หน้า Chromium ตรวจสอบภาพประกอบภายในเครื่องทั้ง 44 ภาพแล้ว; พรีวิวจากระยะไกล 13 รายการเปลี่ยนเป็นลิงก์วิดีโอที่คลิกได้พร้อมคำอธิบาย CI สร้างอาร์ติแฟกต์ดาวน์โหลดใหม่ และล้มเหลวหากมีรูปภาพขาดหาย |
| 5 | การตั้งค่า Python และความแตกต่างระหว่างระบบปฏิบัติการ | แก้ไขแล้ว | เพิ่มข้อกำหนด Python 3.12 เป็นขั้นต่ำ ตัวเรียกใช้งานที่เหมาะกับแต่ละแพลตฟอร์ม และขั้นตอนเปิดใช้งาน CI แบบเนทีฟติดตั้งและทดสอบ bank API กับโปรเจกต์ Python ทั้งสองโดยไม่ใช้คีย์จริง |
| 6 | ตัวควบคุมธนาคารที่ไม่ทำงานและสกุลเงินที่ทำให้เข้าใจผิด | แก้ไขแล้ว | นำปุ่มสลับที่ไม่ทำงานออก; สียังคงอิงตามการตั้งค่าของระบบ แดชบอร์ดแสดงผู้ใช้บัญชีจริงและระบุ Amount โดยไม่ตั้งสมมติฐานเกี่ยวกับสกุลเงิน การทดสอบในเบราว์เซอร์ลงชื่อเข้าใช้และรีเฟรชแดชบอร์ด |
| 7 | การอัปเกรด Font Awesome รุ่นหลัก | แก้ไขแล้ว | จุดเริ่มต้น HTML ภาษาอังกฤษทั้งเจ็ดจุด รวมถึงงานมอบหมายเรซูเม่ ใช้ CSS 7.3.1 เหมือนกัน/SRI คลาสไอคอนทั้ง 62 คลาสที่อ้างอิงมีอยู่ในสไตล์ชีตที่ตรึงเวอร์ชันไว้ การทดสอบ canvas กำหนดให้ใช้ฟอนต์ v7 solid ที่ตรงกัน ไม่ใช่แค่ glyph สำรอง |
| 8 | ขาดภาษาเปอร์เซีย โหลดชุดคำถามล่วงหน้า และสถานะค้าง | แก้ไขแล้ว | โหลดทั้ง 16 ภาษาเมื่อต้องใช้ การทดสอบภาษาเปอร์เซียตรวจสอบคำถามจริง ทิศทาง RTL และคำขอภาษาเพียงหนึ่งครั้ง ขนาดเริ่มต้นลดจาก 777.21 เหลือ 95.29 kB; ชังก์ภาษาที่ใหญ่ที่สุดมีขนาด 74.06 kB |
| 9 | คำเตือนระดับ root คู่มือที่สร้างขึ้น และ peer dependencies ของ ESLint | ลดผลกระทบแล้ว | เกมกำหนด root อย่างชัดเจนแล้ว ไม่มีฟอนต์ออนไลน์ในขั้นตอนบิลด์ และไม่มี `AGENTS.md` ที่สร้างขึ้นเมื่อ `next dev` เปิดใช้งานจริง คง ESLint 9 ไว้จนกว่า `eslint-plugin-react`, `eslint-plugin-import` และ `eslint-plugin-jsx-a11y` จะประกาศรองรับ ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 และโดเมน Microsoft Docs เก่า | แก้ไขแล้ว | แทนที่การอ้างอิง Channel 9 สองรายการและลิงก์ไปยังโดเมนเก่าในไฟล์หลักสูตรภาษาอังกฤษ ดูที่ [ลิงก์เสียและการตรวจสอบภายนอกที่ยังเหลือ](#dead-links-found); การบล็อก HTTP ไม่นับเป็นความสำเร็จที่ยืนยันแล้ว |
| 11 | นักแปลสามารถสร้าง sparse patterns ที่ไม่มี anchor ใหม่ได้ | ลดผลกระทบแล้ว | ข้อมูลแบบทดสอบอยู่ใน `locales/`: ทั้ง sparse patterns ที่สร้างขึ้นและแบบมี anchor ยังคงเก็บข้อมูลดังกล่าวไว้ CI ยกเว้นเฉพาะพาธที่สร้างขึ้น และยังเลือกการเปลี่ยนแปลงข้อมูลแบบทดสอบอยู่ ไม่มีการแก้ไขบล็อกที่สร้างขึ้นหรือคำแปล |
| 12 | การจัดรูปแบบ bank ล้มเหลว | แก้ไขแล้ว | จัดรูปแบบไฟล์ API สองไฟล์ที่ทำให้การทดสอบล้มเหลวแล้ว `npm run lint` ตรวจสอบทั้ง ESLint และ Prettier ใน CI แล้ว |
| 13 | สคริปต์ทดสอบส่วนขยายล้มเหลวทุกครั้ง | แก้ไขแล้ว | นำตัวแทนชั่วคราวออกจากทั้งสองแพ็กเกจ ภาพรวมมีลิงก์ไปยังการทดสอบป๊อปอัป Chromium จริงที่ไม่ได้แพ็ก และอธิบายข้อกำหนดเบื้องต้นในการบิลด์ |
| 14 | เซิร์ฟเวอร์พัฒนาของ bank ที่ล้าสมัย | แก้ไขแล้ว | คู่มือทั้งสองใช้ `http-server` พร้อม fallback แบบหน้าเดียว การทดสอบโซลูชันใช้ตัวเลือกเดียวกันและตรวจสอบว่า `/dashboard` ยังทำงานหลังรีเฟรช |
| 15 | ปิดใช้กฎหัวข้อ | แก้ไขแล้ว | เปิดใช้ MD001 และ MD023 และแก้ไขไฟล์ที่รายงานทั้งหกไฟล์ ไฟล์ Markdown ภาษาอังกฤษที่ติดตามอยู่ทั้งหมด 98 ไฟล์ผ่านกฎที่ขยายเพิ่มเติม |
| 16 | การตั้งค่าต้นทางและการตรวจสอบลิงก์ด้วยตนเอง | **ต้องให้ผู้ดูแลดำเนินการ** | เริ่มเวิร์กโฟลว์ภายนอกแล้ว ขณะนี้ PR ทั้งหมดรายงาน `CI summary`แล้ว แม้ไม่มีการเปลี่ยนแปลงบทเรียน ผู้ดูแลของ Microsoft ต้องตรวจสอบการตรวจสอบที่จำเป็นและการตั้งค่า/การอัปเดตความปลอดภัย การตั้งค่าการป้องกันและปลายทางการแจ้งเตือนส่ง HTTP 403; ไม่มีการเปลี่ยนแปลงการตั้งค่า และไม่ได้อ้างว่าปิดการแจ้งเตือนแล้ว |

### หมายเหตุสำหรับผู้ร่วมพัฒนาที่ใช้ act

act v0.2.99 มีปัญหาสามประการกับเวิร์กโฟลว์เหล่านี้ ปัญหาเหล่านี้ไม่เกิดขึ้นบน GitHub runners

- `actions/upload-artifact` v7 ใช้งานกับเซิร์ฟเวอร์อาร์ติแฟกต์ของ act ไม่ได้ (ไม่รู้จัก `mime_type` ฟิลด์; ไม่มีการเติม `sig`)ปัญหานี้แก้ได้ด้วยแพตช์สองบรรทัดใน act ซึ่งยังไม่ได้ถูกรวมเข้าต้นทาง
- ในโหมดโฮสต์ (`-P ubuntu-latest=-self-hosted`), งานเมทริกซ์ของเวิร์กโฟลว์ที่ใช้ซ้ำได้จะทำงานพร้อมกัน แม้จะมี `--concurrent-jobs 1`, ดังนั้น `playwright install --with-deps` อาจชนกันที่ล็อก apt ให้รันบทเรียนครั้งละหนึ่งรายการต่อการเรียกใช้ act `--input lessons=<id>`.
- act ไม่รันงานที่มี `if: always()` หลังจากงาน `needs` ล้มเหลว ดังนั้นสรุป CI จึงปรากฏเฉพาะเมื่อการทำงานผ่านทั้งหมด บน GitHub สรุปจะแสดงเสมอ

## รอบที่สอง: ความเสี่ยงสูงสุด

หลังรายงานรอบแรก ปัญหาค้างที่มีความเสี่ยงสูงสุดห้ารายการได้รับการแก้ไขใน branch เดียวกัน

| ความเสี่ยง | สิ่งที่เปลี่ยนแปลง | ตรวจสอบโดย |
|---|---|---|
| GitHub Models ซึ่งใช้ในบทเรียน 9 และ 10 เลิกให้บริการเมื่อ 2026-07-30 | `llm.py` และสคริปต์ทั้งสามรายการของบทเรียน 10 อ่าน `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` และแสดงข้อความที่ชัดเจนเมื่อไม่มีรายการใดรายการหนึ่ง ส่วน `call_llm` ของบทเรียน 9 จะส่ง `temperature`, `max_tokens` และ `top_p` เฉพาะเมื่อตั้งค่าไว้ เนื่องจากโมเดล reasoning ปฏิเสธค่าเหล่านี้ README เปลี่ยนขั้นตอนใช้โทเค็นและ playground เป็นการตั้งค่า Microsoft Foundry และ Ollama สำหรับ bash และ PowerShell ส่วน root `.gitignore` ไม่รวม `.env`. | การทดสอบ pytest 11 รายการกับเซิร์ฟเวอร์ OpenAI จำลองในเครื่อง; การทดสอบจริง 4 รายการในการเรียกใช้รายสัปดาห์และด้วยตนเอง |
| ไม่มี CO2 Signal API ที่บทเรียน 5 ใช้อีกต่อไป | ส่วนขยายเรียกใช้บริการฟรี [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) โดยใช้ `fetch`จึงไม่ต้องใช้ API key หรือ axios ป๊อปอัปขอพื้นที่รหัสไปรษณีย์ของสหราชอาณาจักรหนึ่งแห่ง แล้วบันทึกไว้เป็น `regionName`. `host_permissions` ครอบคลุมเฉพาะโฮสต์นั้น บทเรียน 1–3 และ README ภาพรวม เริ่มต้น และเฉลยสอดคล้องกับโค้ด และภาพหน้าจอป๊อปอัปทั้งสองภาพได้รับการสร้างใหม่ | การทดสอบเบราว์เซอร์จำลอง 2 รายการ และการทดสอบ `@live` กับ API จริงเมื่อรันรายสัปดาห์และรันด้วยตนเอง การรันจริงครั้งแรกล้มเหลว ตัวอย่างในเอกสาร `SW1` ถูกปฏิเสธโดย API จริง การตรวจสอบจาก GitHub runner พบว่า `SW1A`, `RG41`, `TF8` และพื้นที่อื่นอีก 19 แห่งใช้งานได้ ส่วน `SW1` และพื้นที่ของไอร์แลนด์เหนือ `BT1` ใช้ไม่ได้ ดังนั้นบทเรียนจึงเปลี่ยนไปใช้ `SW1A` และ mock ใช้การตอบกลับจริง |
| "Clone without translations" ข้ามข้อมูลแบบทดสอบ | `quiz-app/src/assets/translations/` ถูกเปลี่ยนชื่อเป็น `locales/`จึงรองรับทั้งรูปแบบที่มี anchor และรูปแบบที่ไม่มี anchor ของตัวแปล ยกเลิกข้อยกเว้นเส้นทาง CI สำหรับโฟลเดอร์เก่าแล้ว | การ clone แบบ sparse ที่มี `'/*' '!translations' '!translated_images'` จะเก็บไฟล์ข้อมูลแบบทดสอบทั้ง 17 ไฟล์ไว้ และ quiz-app สร้างบิลด์ได้ในนั้น; ข้อกำหนด quiz-app ข้อ 7/7 |
| เฉลยโปรเจกต์ธนาคารไม่ตรงกับบทเรียน 2–4 | เฉลยเรียกใช้ API ธนาคารอีกครั้งตามที่สอนในบทเรียน และเก็บไว้เฉพาะ `savedAccount` ใน `localStorage`แบบฟอร์มเข้าสู่ระบบและลงทะเบียนถูกเชื่อมต่อไว้ซ้ำสองครั้ง ทำให้การส่งแต่ละครั้งส่งคำขอสองรายการ ตอนนี้ส่งเพียงครั้งเดียวแล้ว นำไอคอน Pro ที่มองไม่เห็นออกแล้ว | ข้อกำหนดธนาคารข้อ 4/4: ข้อมูลไปถึง API ตัวอย่าง `test` บัญชีเข้าสู่ระบบได้ ผู้ใช้ที่ไม่รู้จักจะเห็นข้อผิดพลาดจาก API |
| เครื่องมือ PDF ที่รูทมีรายการตรวจพบจาก npm audit 17 รายการ | `docsify-to-pdf` และ `docsifytopdf.js` ถูกแทนที่ด้วย `scripts/build-pdf.mjs` (marked + Playwright)โดยใช้คำสั่งเดียวกัน `npm run convert` CI ของบทเรียนสร้าง PDF ในงาน docsify | รูท `npm audit`: 0 การรันในเครื่อง: 24 บทเรียน 449 หน้า รูปภาพฝังในเอกสาร 57 ภาพ |

## คอมมิตในสาขา

| คอมมิต | การเปลี่ยนแปลง |
|---|---|
| `15a179b9` fix(docsify) | การกำหนดค่าไซต์ โหมด standards และ docsify ที่ตรึงเวอร์ชันไว้ |
| `da4d9c57` fix(4-typing-game) | มาร์กอัปซ้ำซ้อน และการเล่นซ้ำ |
| `cca490aa` fix(5-browser-extension) | `calculateColor`การพึ่งพาแพ็กเกจและ engines |
| `68100be0` fix(6-space-game) | สคริปต์บทเรียน 2, Font Awesome SRI และไฟล์แอสเซ็ตที่ขาดหาย |
| `a0ee0f7d` fix(7-bank-project) | lockfile ของ API, Express 5 และ ESLint 10 |
| `f5fe543d` fix(7-bank-project) | การลงทะเบียนในแอปเฉลย |
| `0bd07c01` fix(9-chat-project) | `python api.py`และ URL ของ frontend |
| `b458db92` fix(quiz-app) | fallback ของ locale และข้อมูล |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5 และ ESLint 10 |
| `81bf086e` docs(quiz-app) | คู่มือการแปลและเวิร์กโฟลว์ตัวอย่าง |
| `e48b21e8` fix(memory-game) | การคลิกคู่ที่ตรงกัน |
| `bd5f58f4` chore(memory-game) | Next 16.5 และ React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | lockfile |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | แถบนำทาง |
| `fefd3870` fix(docs) | ตารางธนาคารและข้อความ alt |
| `8dab9d74` test | ชุดทดสอบ Playwright และ pytest |
| `1b39c04e` ci | CI ของบทเรียน |
| `528828cb` ci | เวิร์กโฟลว์ที่มีอยู่ |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI และการทดสอบ |
| `da0cb08b` fix(readme) | รูปแบบ sparse-checkout |
| `f0608119` ci(quiz-app) | เรียกใช้ CI เมื่อข้อมูลแบบทดสอบมีการเปลี่ยนแปลง |
| `c901322e` docs(3-terrarium) | คำสั่ง Windows |
| `98bdebb7` docs | รายงานการตรวจสอบ |
| `0aa2734b` ci(daily-repo-status) | นำเวิร์กโฟลว์รายงานประจำวันและแหล่งที่มาที่ใช้งานไม่ได้ออก |
| `5890587b` fix(9-chat-project) | Microsoft Foundry หรือ Ollama แทน GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` การตั้งค่า |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tests) | `@live` การทดสอบเบราว์เซอร์เมื่อรันรายสัปดาห์และรันด้วยตนเอง |
| `682af5cc` fix(quiz-app) | ข้อมูลแบบทดสอบใน `locales/` |
| `6b61167b` fix(7-bank-project) | เฉลยใช้ API ธนาคาร |
| `d37ddec2` chore(root) | สคริปต์ PDF ใช้แทน docsify-to-pdf |
| `31a8fc33` docs | อัปเดตรายงานสำหรับรอบที่สอง |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`พื้นที่ที่ API จริงยอมรับ |
| `c9d339b6` docs | การรันครั้งสุดท้ายและการค้นพบเกี่ยวกับ SW1A |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | อนุญาตให้ชุดเริ่มต้นว่างได้, Node 26 |
| `141460f1` docs | แก้ไขการตรวจสอบบิลด์หลักสูตร |
| (รอบการตรวจสอบความปลอดภัย) fix(docsify-site) | docsify 5.1.0 `dist/` บิลด์และการแทนที่ katex ช่วยล้างผล `tests/` การตรวจสอบ |
| (รอบการตรวจสอบความปลอดภัย) fix(docs) | ลิงก์ภาษาอังกฤษที่เสียจากการตรวจสอบลิงก์ของ runner รวมถึงป้าย VS Code (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->