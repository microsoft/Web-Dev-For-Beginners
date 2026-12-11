## พื้นฐาน GIT สำหรับมือใหม่ด้านเว็บ👶


## คืออะไร `Git`?
      1. Git is a distributed version control system.
      2. The entire codebase and history is available on every developer’s computer, 
         which allows for easy branching and merging.
      3. It is used as Version Control System (VCS) for tracking changes in computer files.
      
* ระบบควบคุมเวอร์ชันแบบกระจาย
* ประสานงานระหว่างนักพัฒนาหลายคน  
* ใครเปลี่ยนแปลงอะไรและเมื่อใด
* ย้อนกลับไปยังสถานะก่อนหน้าได้ทุกเมื่อ
* คลังเก็บโค้ดในเครื่องและระยะไกล

## แนวคิดของ GIT
* ติดตามประวัติของโค้ด
* บันทึก "ภาพสถานะ" ของไฟล์
* คุณเลือกได้ว่าจะบันทึกภาพสถานะเมื่อใด โดยสร้าง "คอมมิต"
* คุณสามารถย้อนดูภาพสถานะใดก็ได้ทุกเมื่อ
* คุณสามารถเตรียมไฟล์ก่อนคอมมิตได้

### ความแตกต่างระหว่าง Git กับ GitHub

| Git | GitHub |
| ------- | ----------- |
| Git เป็นซอฟต์แวร์ | GitHub เป็นบริการคลาวด์ |
| ติดตั้ง Git ไว้ในระบบภายในเครื่อง | GitHub ให้บริการบนเว็บ |
| เป็นเครื่องมือบรรทัดคำสั่ง | เป็นส่วนติดต่อผู้ใช้แบบกราฟิก |
| Git ดูแลโดย Linux | GitHub ดูแลโดย Microsoft |
| เน้นการควบคุมเวอร์ชันและการแชร์โค้ด | เน้นการให้บริการโฮสต์ซอร์สโค้ดแบบรวมศูนย์ |
| Git ใช้สัญญาอนุญาตแบบโอเพนซอร์ส | GitHub มีทั้งแพ็กเกจฟรีและแพ็กเกจแบบชำระเงินตามการใช้งาน |
| Git เปิดตัวในปี 2005 | GitHub เปิดตัวในปี 2008 |


## การติดตั้ง GIT
* Linux(Debian)
    `$sudo apt-get install git`
* Linux(Fedora)
    `$sudo yum install git`
* [ดาวน์โหลด](http://git-scm.com/download/mac) สำหรับ Mac
* [ดาวน์โหลด](http://git-scm.com/download/win) สำหรับ Windows


### ขั้นตอนการติดตั้ง: 
1. <img width="500" height="400" alt="Git for Windows installer, step 1" src="https://user-images.githubusercontent.com/61585443/190359823-e421b976-515a-4565-990d-2f2e4e62977a.png"/>
2. <img width="500" height="400" alt="Git for Windows installer, step 2" src="https://user-images.githubusercontent.com/61585443/190360530-a7bfa681-47f4-4859-9b8a-4120e0cad348.png"/>
3. <img width="500" height="400" alt="Git for Windows installer, step 3" src="https://user-images.githubusercontent.com/61585443/190360760-30db7768-19e0-4848-a99d-a6c955e041e2.png"/>
4. <img width="500" height="400" alt="Git for Windows installer, step 4" src="https://user-images.githubusercontent.com/61585443/190360896-473e1e54-f083-4b5c-a5f0-539f70469142.png"/>
5. <img width="500" height="400" alt="Git for Windows installer, step 5" src="https://user-images.githubusercontent.com/61585443/190361144-bc670a2b-b776-4867-9785-7b509d416fbb.png"/>
6. จากนั้นคลิก Continue แล้วคลิก Next > ถัดไป > ถัดไป > <b>ติดตั้ง</b>
7. <img width="500" height="400" alt="Git for Windows installer, step 7" src="https://user-images.githubusercontent.com/61585443/190361548-4b700d85-c7d5-4d26-90e7-e5cc3ce24311.png"/>







### หลังติดตั้งแล้ว ให้กำหนดค่า Git ผ่าน Git Bash
  1. `git config --global user.name 'YourName'`
  2. `git config --global user.email 'YourEmail'`
___



## คำสั่ง Git
___

### การรับและสร้างโปรเจกต์

| คำสั่ง | คำอธิบาย |
| ------- | ----------- |
| `git init` | เริ่มต้นคลัง Git ในเครื่อง |
| `git clone ssh://git@github.com/[username]/[repository-name].git` | สร้างสำเนาของคลังระยะไกลไว้ในเครื่อง |

### การบันทึกภาพสถานะเบื้องต้น

| คำสั่ง | คำอธิบาย |
| ------- | ----------- |
| `git status` | ตรวจสอบสถานะ |
| `git add [file-name.txt]` | เพิ่มไฟล์ไปยังพื้นที่เตรียมการ |
| `git add -A` | เพิ่มไฟล์ใหม่และไฟล์ที่เปลี่ยนแปลงทั้งหมดไปยังพื้นที่เตรียมการ |
| `git commit -m "[commit message]"` | คอมมิตการเปลี่ยนแปลง |
| `git rm -r [file-name.txt]` | ลบไฟล์ (หรือโฟลเดอร์) |
| `git push` | ส่งขึ้นคลังระยะไกล |
| `git pull` | ดึงการเปลี่ยนแปลงล่าสุดจากคลังระยะไกล |

### การแยกสาขาและการรวมสาขา

| คำสั่ง | คำอธิบาย |
| ------- | ----------- |
| `git branch` | แสดงรายการสาขา (เครื่องหมายดอกจันแสดงสาขาปัจจุบัน) |
| `git branch -a` | แสดงรายการสาขาทั้งหมด (ทั้งในเครื่องและระยะไกล) |
| `git branch [branch name]` | สร้างสาขาใหม่ |
| `git branch -D [branch name]` | ลบสาขา |
| `git push origin --delete [branch name]` | ลบสาขาระยะไกล |
| `git checkout -b [branch name]` | สร้างสาขาใหม่และสลับไปยังสาขานั้น |
| `git checkout -b [branch name] origin/[branch name]` | โคลนสาขาระยะไกลและสลับไปยังสาขานั้น |
| `git branch -m [old branch name] [new branch name]` | เปลี่ยนชื่อสาขาในเครื่อง |
| `git checkout [branch name]` | สลับไปยังสาขา |
| `git checkout -` | สลับไปยังสาขาที่ตรวจสอบล่าสุด |
| `git checkout -- [file-name.txt]` | ละทิ้งการเปลี่ยนแปลงในไฟล์ |
| `git merge [branch name]` | รวมสาขาเข้ากับสาขาที่ใช้งานอยู่ |
| `git merge [source branch] [target branch]` | รวมสาขาเข้ากับสาขาเป้าหมาย |
| `git stash` | เก็บการเปลี่ยนแปลงไว้ชั่วคราวในไดเรกทอรีทำงานที่มีการแก้ไข |
| `git stash clear` | ลบรายการที่เก็บไว้ชั่วคราวทั้งหมด |

### การแชร์และอัปเดตโปรเจกต์

| คำสั่ง | คำอธิบาย |
| ------- | ----------- |
| `git push origin [branch name]` | ส่งสาขาขึ้นไปยังคลังระยะไกลของคุณ |
| `git push -u origin [branch name]` | ส่งการเปลี่ยนแปลงไปยังคลังระยะไกล (และจดจำสาขานี้ไว้) |
| `git push` | ส่งการเปลี่ยนแปลงไปยังคลังระยะไกล (สาขาที่จดจำไว้) |
| `git push origin --delete [branch name]` | ลบสาขาระยะไกล |
| `git pull` | อัปเดตคลังในเครื่องให้เป็นคอมมิตล่าสุด |
| `git pull origin [branch name]` | ดึงการเปลี่ยนแปลงจากคลังระยะไกล |
| `git remote add origin ssh://git@github.com/[username]/[repository-name].git` | เพิ่มคลังระยะไกล |
| `git remote set-url origin ssh://git@github.com/[username]/[repository-name].git` | ตั้งค่าสาขาต้นทางของคลังให้ใช้ SSH |

### การตรวจสอบและเปรียบเทียบ

| คำสั่ง | คำอธิบาย |
| ------- | ----------- |
| `git log` | ดูการเปลี่ยนแปลง |
| `git log --summary` | ดูการเปลี่ยนแปลง (อย่างละเอียด) |
| `git log --oneline` | ดูการเปลี่ยนแปลง (โดยสังเขป) |
| `git diff [source branch] [target branch]` | ดูตัวอย่างการเปลี่ยนแปลงก่อนรวมสาขา |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->