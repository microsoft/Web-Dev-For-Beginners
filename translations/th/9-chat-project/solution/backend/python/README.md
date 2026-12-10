# เรียกใช้โค้ด

## ตั้งค่า

ใช้ Python 3.12 หรือใหม่กว่า เปิดเทอร์มินัลในโฟลเดอร์นี้แล้วสร้างสภาพแวดล้อมเสมือน บน macOS หรือ Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

บน Windows ให้เรียกใช้ `py -3 -m venv venv`, จากนั้นเรียกใช้ `.\venv\Scripts\Activate.ps1` ใน PowerShell หรือ `venv\Scripts\activate.bat` ใน Command Prompt

## ติดตั้ง dependencies

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## เลือกผู้ให้บริการโมเดล AI

สร้างไฟล์ `.env` ในโฟลเดอร์นี้พร้อมการตั้งค่าสำหรับผู้ให้บริการของคุณ ดู [การเลือกผู้ให้บริการโมเดล AI](../../../README.md#choosing-an-ai-model-provider) เพื่อดูวิธีรับค่าเหล่านั้น หากต้องการลองใช้ส่วนหน้าและส่วนหลังโดยไม่ต้องสมัครสมาชิกหรือดาวน์โหลดโมเดล ให้ทำตาม [แบบฝึกหัด local echo](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) แล้วใช้ค่าฝึกหัดทั้งสามค่าของแบบฝึกหัดนั้นแทน

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (ใช้ฟรีและทำงานบนคอมพิวเตอร์ของคุณ):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## เรียกใช้ API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## ทดสอบ API

ไปที่เอกสารประกอบ API แบบโต้ตอบที่: `http://localhost:5000/docs`

## เรียกใช้ส่วนหน้า

ปล่อยให้ส่วนหลังทำงานต่อไป แล้วทำตาม [คำแนะนำสำหรับส่วนหน้า](../../frontend/README.md) ในเทอร์มินัลอีกหน้าต่างหนึ่ง หากใช้พอร์ตภายในเครื่องตามค่าเริ่มต้น คุณไม่จำเป็นต้องแก้ไข JavaScript

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->