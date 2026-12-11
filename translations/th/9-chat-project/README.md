# สร้างผู้ช่วยแชตด้วย AI

จำตอนใน Star Trek ที่ลูกเรือพูดคุยกับคอมพิวเตอร์ของยานอย่างสบาย ๆ ถามคำถามซับซ้อนและได้รับคำตอบที่มีสาระได้ไหม สิ่งที่ดูเหมือนนิยายวิทยาศาสตร์ล้วน ๆ ในยุค 1960 ตอนนี้เป็นสิ่งที่คุณสร้างได้ด้วยเทคโนโลยีเว็บที่คุณรู้อยู่แล้ว

ในบทเรียนนี้ เราจะสร้างผู้ช่วยแชต AI โดยใช้ HTML, CSS, JavaScript และการเชื่อมต่อกับแบ็กเอนด์ คุณจะได้ค้นพบว่าทักษะเดียวกับที่คุณกำลังเรียนรู้นั้นสามารถเชื่อมต่อกับบริการ AI อันทรงพลังที่เข้าใจบริบทและสร้างคำตอบที่มีความหมายได้อย่างไร

ลองนึกถึง AI ว่าเป็นการเข้าถึงห้องสมุดขนาดมหึมาที่ไม่เพียงค้นหาข้อมูลได้ แต่ยังสังเคราะห์ข้อมูลให้เป็นคำตอบที่สอดคล้องกันและปรับให้ตรงกับคำถามของคุณได้ แทนที่จะค้นหาผ่านหน้าเว็บนับพัน คุณจะได้รับคำตอบโดยตรงที่คำนึงถึงบริบท

การผสานรวมนี้ทำงานผ่านเทคโนโลยีเว็บที่คุ้นเคยซึ่งทำงานร่วมกัน HTML สร้างส่วนติดต่อแชต, CSS จัดการการออกแบบภาพ, JavaScript ดูแลการโต้ตอบของผู้ใช้ และ API แบ็กเอนด์เชื่อมทุกอย่างเข้ากับบริการ AI คล้ายกับการที่แต่ละส่วนของวงออร์เคสตราทำงานร่วมกันเพื่อสร้างซิมโฟนี

โดยพื้นฐานแล้ว เรากำลังสร้างสะพานเชื่อมระหว่างการสื่อสารตามธรรมชาติของมนุษย์กับการประมวลผลของเครื่อง คุณจะได้เรียนรู้ทั้งการนำการเชื่อมต่อบริการ AI ไปใช้ในเชิงเทคนิค และรูปแบบการออกแบบที่ทำให้การโต้ตอบเป็นไปอย่างเป็นธรรมชาติ

เมื่อจบบทเรียนนี้ การผสานรวม AI จะไม่ใช่กระบวนการลึกลับอีกต่อไป แต่จะเหมือนกับการทำงานกับ API อีกตัวหนึ่ง คุณจะเข้าใจรูปแบบพื้นฐานที่ขับเคลื่อนแอปพลิเคชันอย่าง ChatGPT และ Claude โดยใช้หลักการพัฒนาเว็บแบบเดียวกับที่คุณกำลังเรียนรู้

## ⚡ สิ่งที่คุณทำได้ใน 5 นาทีถัดไป

**เส้นทางเริ่มต้นอย่างรวดเร็วสำหรับนักพัฒนาที่มีเวลาจำกัด**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Pick a model provider]
    B --> C[Set LLM settings]
    C --> D[Save Python code]
    D --> E[See AI responses]
```

- **นาทีที่ 1**: เลือกผู้ให้บริการโมเดล: ปรับใช้โมเดลใน [Microsoft Foundry](https://ai.azure.com/) หรือติดตั้ง [Ollama](https://ollama.com/) (ดู [การเลือกผู้ให้บริการโมเดล AI](#choosing-an-ai-model-provider))
- **นาทีที่ 2**: ตั้งค่า `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` ตัวแปรสภาพแวดล้อมสำหรับผู้ให้บริการนั้น (`export LLM_MODEL="gpt-5-mini"` บน macOS/Linux, `$env:LLM_MODEL="gpt-5-mini"` ใน PowerShell)
- **นาทีที่ 3**: บันทึกโค้ดด้านล่างเป็น `test.py`
- **นาทีที่ 4**: เรียกใช้: `python test.py`
- **นาทีที่ 5**: ดูคำตอบ AI แรกของคุณที่สร้างขึ้นจากโค้ดของคุณเอง

**โค้ดทดสอบอย่างรวดเร็ว**:
```python
import os
from openai import OpenAI

client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"]
)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello AI!"}],
    model=os.environ["LLM_MODEL"]
)

print(response.choices[0].message.content)
```

**เหตุใดเรื่องนี้จึงสำคัญ**: ภายใน 5 นาที คุณจะได้สัมผัสความมหัศจรรย์ของการโต้ตอบกับ AI ด้วยโปรแกรม นี่คือองค์ประกอบพื้นฐานที่ขับเคลื่อนแอปพลิเคชัน AI ทุกตัวที่คุณใช้งาน

นี่คือลักษณะของโปรเจกต์เมื่อสร้างเสร็จ:

![หน้าตาแอปแชตที่แสดงบทสนทนาระหว่างผู้ใช้กับผู้ช่วย AI](../../../translated_images/th/screenshot.0a1ee0d123df681b.webp)

## 🗺️ เส้นทางการเรียนรู้การพัฒนาแอปพลิเคชัน AI

```mermaid
journey
    title From Web Development to AI Integration
    section Understanding AI Foundations
      Discover generative AI concepts: 4: You
      Connect to an AI model provider: 6: You
      Master AI parameters and prompts: 8: You
    section Backend Integration
      Build Python API server: 5: You
      Implement AI function calls: 7: You
      Handle async operations: 8: You
    section Frontend Development
      Create modern chat interface: 6: You
      Master real-time interactions: 8: You
      Build responsive user experience: 9: You
    section Professional Application
      Deploy complete AI system: 7: You
      Optimize performance patterns: 8: You
      Create production-ready app: 9: You
```

**จุดหมายปลายทางของคุณ**: เมื่อจบบทเรียนนี้ คุณจะสร้างแอปพลิเคชันที่ขับเคลื่อนด้วย AI ได้อย่างสมบูรณ์ โดยใช้เทคโนโลยีและรูปแบบเดียวกับที่ขับเคลื่อนผู้ช่วย AI สมัยใหม่อย่าง ChatGPT, Claude และ Google Bard

## ทำความเข้าใจ AI: จากความลึกลับสู่ความเชี่ยวชาญ

ก่อนเริ่มลงมือเขียนโค้ด มาทำความเข้าใจสิ่งที่เรากำลังทำกันก่อน หากคุณเคยใช้ API มาก่อน คุณคงรู้รูปแบบพื้นฐานแล้ว: ส่งคำขอและรับคำตอบ 

API ของ AI มีโครงสร้างคล้ายกัน แต่แทนที่จะดึงข้อมูลที่จัดเก็บไว้ล่วงหน้าจากฐานข้อมูล กลับสร้างคำตอบใหม่จากรูปแบบที่เรียนรู้จากข้อความจำนวนมหาศาล ลองนึกถึงความแตกต่างระหว่างระบบแค็ตตาล็อกห้องสมุดกับบรรณารักษ์ผู้รอบรู้ที่สังเคราะห์ข้อมูลจากหลายแหล่งได้

### “Generative AI” คืออะไรกันแน่

ลองนึกถึงวิธีที่ศิลาจารึกโรเซตตาช่วยให้นักวิชาการเข้าใจอักษรอียิปต์โบราณ ด้วยการค้นหารูปแบบระหว่างภาษาที่รู้จักกับภาษาที่ยังไม่รู้จัก โมเดล AI ทำงานคล้ายกัน โดยค้นหารูปแบบในข้อความปริมาณมหาศาลเพื่อทำความเข้าใจว่าภาษาทำงานอย่างไร แล้วใช้รูปแบบเหล่านั้นสร้างคำตอบที่เหมาะสมสำหรับคำถามใหม่

**ลองดูการเปรียบเทียบง่าย ๆ:**
- **ฐานข้อมูลแบบดั้งเดิม**: เหมือนขอสูติบัตร คุณจะได้เอกสารฉบับเดิมทุกครั้ง
- **เครื่องมือค้นหา**: เหมือนขอให้บรรณารักษ์หาหนังสือเกี่ยวกับแมว พวกเขาจะแสดงรายการที่มีให้ดู
- **Generative AI**: เหมือนถามเพื่อนผู้รอบรู้เกี่ยวกับแมว เขาจะเล่าเรื่องน่าสนใจด้วยคำพูดของตัวเอง โดยปรับให้ตรงกับสิ่งที่คุณอยากรู้

```mermaid
graph LR
    A[Your Question] --> B[AI Model]
    B --> C[Pattern Recognition]
    C --> D[Content Generation]
    D --> E[Contextual Response]
    
    F[Training Data<br/>Books, Articles, Web] --> B
```

### โมเดล AI เรียนรู้อย่างไร (ฉบับเข้าใจง่าย)

โมเดล AI เรียนรู้จากการได้รับข้อมูลชุดมหาศาล ซึ่งประกอบด้วยข้อความจากหนังสือ บทความ และบทสนทนา ในกระบวนการนี้ โมเดลจะระบุรูปแบบของสิ่งต่อไปนี้:
- วิธีจัดโครงสร้างความคิดในการสื่อสารด้วยการเขียน
- คำใดมักปรากฏร่วมกัน
- รูปแบบการดำเนินบทสนทนาโดยทั่วไป
- ความแตกต่างด้านบริบทระหว่างการสื่อสารอย่างเป็นทางการกับไม่เป็นทางการ

**คล้ายกับวิธีที่นักโบราณคดีถอดรหัสภาษาโบราณ**: พวกเขาวิเคราะห์ตัวอย่างนับพันเพื่อทำความเข้าใจไวยากรณ์ คำศัพท์ และบริบททางวัฒนธรรม จนในที่สุดก็สามารถตีความข้อความใหม่โดยใช้รูปแบบที่เรียนรู้มา

### การเลือกผู้ให้บริการโมเดล AI

เราเรียกใช้โมเดล AI ที่พร้อมใช้งานแล้วด้วยเหตุผลที่ใช้งานได้จริง นั่นคือช่วยให้เราเข้าถึง AI ที่ทรงพลังได้โดยไม่ต้องตั้งค่าโครงสร้างพื้นฐาน AI เอง (ซึ่งเชื่อเถอะว่าตอนนี้คุณยังไม่อยากทำ!)ลองนึกภาพว่าเป็นการใช้ API พยากรณ์อากาศ แทนที่จะพยายามพยากรณ์อากาศด้วยตัวเองโดยตั้งสถานีตรวจอากาศไว้ทุกที่

โดยพื้นฐานแล้วนี่คือ “AI-as-a-Service” โค้ดของเราใช้ไลบรารี Python ของ OpenAI ซึ่งทำงานร่วมกับผู้ให้บริการทุกรายที่มี API ที่เข้ากันได้กับ OpenAI ดังนั้นคุณจึงเปลี่ยนผู้ให้บริการได้ด้วยการแก้การตั้งค่าเพียงสามรายการ แทนที่จะแก้โค้ด

> ℹ️ บทเรียนนี้เคยใช้ GitHub Models [GitHub ยุติการให้บริการ GitHub Models เมื่อวันที่ 30 กรกฎาคม 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) และแนะนำให้ใช้ Microsoft Foundry แทน

```mermaid
graph LR
    A[Frontend Chat UI] --> B[Your Backend API]
    B --> C[AI Provider API]
    C --> D[AI Model Processing]
    D --> C
    C --> B
    B --> A
```

หากต้องการฝึกส่งข้อความโดยไม่ต้องมีบัญชีหรือดาวน์โหลดโมเดล ให้ใช้ [แบบฝึกหัด local echo](../10-ai-framework-project/solution/README.md#practice-without-a-model)ซึ่งจะส่งข้อความของคุณกลับมาแทนการสร้างคำตอบ หากต้องการคำตอบที่สร้างขึ้น ให้เลือกผู้ให้บริการรายใดรายหนึ่งต่อไปนี้:

| | Microsoft Foundry | Ollama |
|---|---|---|
| **ตำแหน่งที่โมเดลทำงาน** | บนคลาวด์ | บนคอมพิวเตอร์ของคุณเอง |
| **สิ่งที่ต้องมี** | การสมัครใช้งาน Azure (อาจมีการเรียกเก็บเงินจากการใช้โมเดล ดังนั้นโปรดตรวจสอบราคาและโควตา) | คอมพิวเตอร์ที่มีพื้นที่ดิสก์และหน่วยความจำเพียงพอสำหรับเรียกใช้โมเดล |
| **เหมาะที่สุดสำหรับ** | การตอบกลับที่รวดเร็วและโมเดลรุ่นล่าสุด | การทดลองแบบออฟไลน์ฟรี |

#### ตัวเลือกที่ 1: Microsoft Foundry

1. ไปที่ [Microsoft Foundry](https://ai.azure.com/) แล้วสร้าง (หรือเปิด) โปรเจกต์
2. เปิด [แค็ตตาล็อกโมเดล](https://ai.azure.com/catalog/models) แล้วปรับใช้โมเดลแชต เช่น `gpt-5-mini`.
3. ในหน้า **Overview** ของโปรเจกต์ ให้คัดลอก **endpoint** และ **API key**.
4. ใช้การตั้งค่าเหล่านี้ (คุณจะใส่ค่าเหล่านี้ใน `.env` ไฟล์ [ภายหลังในบทเรียนนี้](#setting-up-your-environment-file))ใช้ชื่อทรัพยากรของคุณใน URL และใช้ชื่อการปรับใช้เป็นโมเดล:

   ```bash
   LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
   LLM_API_KEY=<your-foundry-api-key>
   LLM_MODEL=gpt-5-mini
   ```

#### ตัวเลือกที่ 2: Ollama (ใช้ฟรีและทำงานในเครื่อง)

1. ติดตั้ง [Ollama](https://ollama.com/).
2. ดาวน์โหลดโมเดล: `ollama pull gemma4:e4b`
3. ใช้การตั้งค่าเหล่านี้ Ollama จะไม่สนใจคีย์ แต่ไลบรารี OpenAI ยังคงต้องใช้คีย์หนึ่งรายการ:

   ```bash
   LLM_BASE_URL=http://localhost:11434/v1/
   LLM_API_KEY=ollama
   LLM_MODEL=gemma4:e4b
   ```

## 🧠 ระบบนิเวศการพัฒนาแอปพลิเคชัน AI

```mermaid
mindmap
  root((AI Development))
    Understanding AI
      Generative Models
        Pattern Recognition
        Content Generation
        Context Understanding
        Response Synthesis
      AI Parameters
        Temperature Control
        Token Limits
        Top-p Filtering
        System Prompts
    Backend Architecture
      API Integration
        Model Providers
        Authentication
        Request Handling
        Error Management
      Python Infrastructure
        FastAPI Framework
        Async Operations
        Environment Security
        CORS Configuration
    Frontend Experience
      Chat Interface
        Real-time Updates
        Message History
        User Feedback
        Loading States
      Modern Web Tech
        ES6 Classes
        Async/Await
        DOM Manipulation
        Event Handling
    Professional Patterns
      Security Best Practices
        Token Management
        Input Validation
        XSS Prevention
        Error Boundaries
      Production Readiness
        Performance Optimization
        Responsive Design
        Accessibility
        Testing Strategies
```

**หลักการสำคัญ**: การพัฒนาแอปพลิเคชัน AI ผสานทักษะการพัฒนาเว็บแบบดั้งเดิมเข้ากับการเชื่อมต่อบริการ AI เพื่อสร้างแอปพลิเคชันอัจฉริยะที่ให้ความรู้สึกเป็นธรรมชาติและตอบสนองต่อผู้ใช้ได้ดี

**ลองใช้โมเดลก่อนเขียนโค้ด.** ไม่ว่าคุณจะเลือกผู้ให้บริการรายใด การทดลองก่อนย่อมคุ้มค่า:
- **ทดสอบ** แนวคิดและพรอมต์ของคุณก่อนเขียนโค้ด
- **เปรียบเทียบ** วิธีที่โมเดลต่าง ๆ ตอบคำถามเดียวกัน
- **ปรับแต่ง** การตั้งค่า เช่น ระดับความสร้างสรรค์และความยาวของคำตอบ เพื่อดูว่ามีผลต่อผลลัพธ์อย่างไร

ใน Microsoft Foundry ให้เปิดการปรับใช้ของคุณในสนามทดลองของพอร์ทัล ส่วน Ollama ให้เรียกใช้ `ollama run gemma4:e4b` เพื่อสนทนากับโมเดลในเทอร์มินัลของคุณ

## ตั้งค่าการเชื่อมต่อแบ็กเอนด์ Python

ตอนนี้เรามาใช้ Python เชื่อมต่อ AI กัน Python เหมาะอย่างยิ่งสำหรับแอปพลิเคชัน AI เพราะมีไวยากรณ์เรียบง่ายและไลบรารีทรงพลัง เราจะเริ่มจากสคริปต์สั้น ๆ ที่เรียกใช้โมเดลของคุณ จากนั้นปรับโครงสร้างให้เป็นฟังก์ชันที่นำกลับมาใช้ซ้ำได้และพร้อมใช้งานจริง

### ทำความเข้าใจการนำไปใช้พื้นฐาน

นี่คือสคริปต์เริ่มต้น อย่ากังวลหากตอนแรกดูเหมือนมีรายละเอียดมาก เรามาไล่ดูทีละส่วนกัน:

```python
"""Run this model in Python

> pip install openai
"""
import os
from openai import OpenAI

# Read the provider settings you chose in "Choosing an AI model provider"
client = OpenAI(
    base_url=os.environ["LLM_BASE_URL"],
    api_key=os.environ["LLM_API_KEY"],
)

response = client.chat.completions.create(
    messages=[
        {
            "role": "system",
            "content": "",
        },
        {
            "role": "user",
            "content": "What is the capital of France?",
        }
    ],
    model=os.environ["LLM_MODEL"],
)

print(response.choices[0].message.content)
```

**โค้ดนี้กำลังทำอะไรอยู่:**
- **เรานำเข้า** เครื่องมือที่ต้องใช้: `os` สำหรับอ่านตัวแปรสภาพแวดล้อม และ `OpenAI` สำหรับสื่อสารกับ AI
- **เราตั้งค่า** ไคลเอนต์ OpenAI ให้ชี้ไปยังผู้ให้บริการที่คุณเลือก (`LLM_BASE_URL`) แทนที่จะเชื่อมต่อกับ OpenAI โดยตรง
- **เรายืนยันตัวตน** โดยใช้ API key ของผู้ให้บริการ (อีกสักครู่จะพูดถึงวิธีเก็บคีย์ให้ปลอดภัย!)
- **เราจัดโครงสร้าง** บทสนทนาของเราด้วย “บทบาท” ต่าง ๆ ลองนึกภาพเหมือนการจัดฉากให้ละครเรื่องหนึ่ง
- **เราส่ง** คำขอไปยังโมเดลที่ระบุไว้ใน `LLM_MODEL`
- **เราดึง** ข้อความคำตอบจริงออกจากข้อมูลทั้งหมดที่ได้รับกลับมา

### ทำความเข้าใจบทบาทของข้อความ: กรอบการสนทนาของ AI

การสนทนากับ AI ใช้โครงสร้างเฉพาะที่มี “บทบาท” ต่าง ๆ ซึ่งทำหน้าที่แตกต่างกัน:

```python
messages=[
    {
        "role": "system",
        "content": "You are a helpful assistant who explains things simply."
    },
    {
        "role": "user", 
        "content": "What is machine learning?"
    }
]
```

**ลองนึกภาพว่าเหมือนกับการกำกับละคร:**
- **บทบาท System**: เหมือนคำสั่งบนเวทีสำหรับนักแสดง ซึ่งบอก AI ว่าควรประพฤติตัวอย่างไร มีบุคลิกแบบไหน และควรตอบอย่างไร
- **บทบาท User**: คำถามหรือข้อความจริงจากผู้ใช้แอปพลิเคชันของคุณ
- **บทบาท Assistant**: คำตอบของ AI (คุณไม่ได้ส่งบทบาทนี้ แต่จะปรากฏในประวัติการสนทนา)

**ตัวอย่างเปรียบเทียบในชีวิตจริง**: ลองนึกภาพว่าคุณกำลังแนะนำเพื่อนให้รู้จักกับใครสักคนในงานเลี้ยง:
- **ข้อความ System**: "นี่คือซาราห์เพื่อนของฉัน เธอเป็นหมอที่อธิบายแนวคิดทางการแพทย์ด้วยคำง่าย ๆ ได้เก่งมาก”
- **ข้อความ User**: "ช่วยอธิบายได้ไหมว่าวัคซีนทำงานอย่างไร?”
- **คำตอบ Assistant**: ซาราห์ตอบในฐานะหมอที่เป็นมิตร ไม่ใช่ทนายความหรือเชฟ

### ทำความเข้าใจพารามิเตอร์ AI: ปรับแต่งลักษณะการตอบกลับ

พารามิเตอร์ตัวเลขในการเรียกใช้ AI API จะควบคุมวิธีที่โมเดลสร้างคำตอบ การตั้งค่าเหล่านี้ช่วยให้คุณปรับพฤติกรรมของ AI ให้เหมาะกับกรณีการใช้งานต่าง ๆ ได้:

> ⚠️ **โมเดลบางตัวไม่รองรับการตั้งค่าเหล่านี้.** โมเดลให้เหตุผล เช่น `gpt-5-mini` ไม่รองรับ `temperature`, `top_p` และ `max_tokens`หากต้องการทดลอง ให้ใช้โมเดลที่รองรับ เช่น โมเดล Ollama หรือ `Llama-3.3-70B-Instruct` จากแค็ตตาล็อกโมเดล Foundry ด้วยเหตุนี้ฟังก์ชัน `call_llm` ที่เสร็จสมบูรณ์จึงส่งเฉพาะการตั้งค่าที่คุณระบุเท่านั้น

#### Temperature (0.0 ถึง 2.0): ปุ่มปรับระดับความสร้างสรรค์

**ทำหน้าที่อะไร**: ควบคุมว่าคำตอบของ AI จะสร้างสรรค์หรือคาดเดาได้มากเพียงใด

**ลองนึกภาพว่าเป็นระดับการด้นสดของนักดนตรีแจ๊ส:**
- **Temperature = 0.1**: เล่นทำนองเดิมเป๊ะทุกครั้ง (คาดเดาได้สูงมาก)
- **Temperature = 0.7**: เพิ่มลูกเล่นที่พอเหมาะ โดยยังคงจำแนกได้ (ความสร้างสรรค์สมดุล)
- **Temperature = 1.5**: แจ๊สแนวทดลองเต็มรูปแบบ พร้อมทิศทางที่คาดไม่ถึง (คาดเดาได้ยากมาก)

```python
# Very predictable responses (good for factual questions)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "What is 2+2?"}],
    temperature=0.1  # Will almost always say "4"
)

# Creative responses (good for brainstorming)
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Write a creative story opening"}],
    temperature=1.2  # Will generate unique, unexpected stories
)
```

#### Max Tokens (1 ถึง 4096+): ตัวควบคุมความยาวของคำตอบ

**ทำหน้าที่อะไร**: กำหนดขีดจำกัดความยาวของคำตอบจาก AI

**ลองนึกว่าโทเค็นมีจำนวนใกล้เคียงกับจำนวนคำ** (ประมาณว่า 1 โทเค็น = 0.75 คำในภาษาอังกฤษ):
- **max_tokens=50**: สั้นกระชับ (เหมือนข้อความสั้น ๆ)
- **max_tokens=500**: หนึ่งหรือสองย่อหน้ากำลังดี
- **max_tokens=2000**: คำอธิบายโดยละเอียดพร้อมตัวอย่าง

```python
# Short, concise answers
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=100  # Forces a brief explanation
)

# Detailed, comprehensive answers  
response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain JavaScript"}],
    max_tokens=1500  # Allows for detailed explanations with examples
)
```

#### Top_p (0.0 ถึง 1.0): พารามิเตอร์ควบคุมจุดเน้น

**ทำหน้าที่อะไร**: ควบคุมว่า AI จะมุ่งอยู่กับคำตอบที่มีแนวโน้มเป็นไปได้มากที่สุดเพียงใด

**ลองจินตนาการว่า AI มีคำศัพท์จำนวนมหาศาล ซึ่งจัดอันดับตามความน่าจะเป็นของแต่ละคำ:**
- **top_p=0.1**: พิจารณาเฉพาะคำที่มีแนวโน้มเป็นไปได้สูงสุด 10% (มุ่งเน้นสูงมาก)
- **top_p=0.9**: พิจารณาคำที่เป็นไปได้ 90% (สร้างสรรค์มากขึ้น)
- **top_p=1.0**: พิจารณาทุกคำ (มีความหลากหลายสูงสุด)

**ตัวอย่างเช่น**: หากถามว่า “โดยปกติท้องฟ้า...”
- **ค่าต่ำ top_p**: แทบจะแน่นอนว่าจะตอบว่า “สีฟ้า”
- **ค่าสูง top_p**: อาจตอบว่า “สีฟ้า”, “มีเมฆมาก”, “กว้างใหญ่”, “เปลี่ยนแปลง”, “สวยงาม” และอื่น ๆ

### นำทุกอย่างมารวมกัน: การใช้ชุดพารามิเตอร์ที่แตกต่างกันตามกรณีการใช้งาน

```python
# For factual, consistent answers (like a documentation bot)
factual_params = {
    "temperature": 0.2,
    "max_tokens": 300,
    "top_p": 0.3
}

# For creative writing assistance
creative_params = {
    "temperature": 1.1,
    "max_tokens": 1000,
    "top_p": 0.9
}

# For conversational, helpful responses (balanced)
conversational_params = {
    "temperature": 0.7,
    "max_tokens": 500,
    "top_p": 0.8
}
```

```mermaid
quadrantChart
    title AI Parameter Optimization Matrix
    x-axis Low Creativity --> High Creativity
    y-axis Short Response --> Long Response
    
    quadrant-1 Creative Content
    quadrant-2 Detailed Analysis
    quadrant-3 Quick Facts
    quadrant-4 Conversational AI
    
    Documentation Bot: [0.2, 0.3]
    Customer Service: [0.4, 0.4]
    General Assistant: [0.7, 0.5]
    Creative Writer: [0.9, 0.9]
    Brainstorming Tool: [0.8, 0.8]
```

**ทำความเข้าใจว่าเหตุใดพารามิเตอร์เหล่านี้จึงสำคัญ**: แอปพลิเคชันแต่ละแบบต้องการคำตอบคนละประเภท บอตบริการลูกค้าควรตอบอย่างสม่ำเสมอและตรงตามข้อเท็จจริง (อุณหภูมิต่ำ)ขณะที่ผู้ช่วยเขียนงานสร้างสรรค์ควรตอบอย่างมีจินตนาการและหลากหลาย (อุณหภูมิสูง)การเข้าใจพารามิเตอร์เหล่านี้ช่วยให้คุณควบคุมบุคลิกและรูปแบบการตอบของ AI ได้

> 🔐 **หมายเหตุด้านความปลอดภัย**: อย่าฝัง API key ไว้ในซอร์สโค้ดโดยเด็ดขาด! ใช้ตัวแปรสภาพแวดล้อมเพื่อจัดเก็บข้อมูลรับรองที่ละเอียดอ่อน เช่น `LLM_API_KEY`.

### การสร้างฟังก์ชัน AI ที่นำกลับมาใช้ซ้ำได้

บันทึกตัวอย่างต่อไปนี้เป็น `llm.py`ในโฟลเดอร์เดียวกับไฟล์ `api.py` ที่คุณจะสร้างถัดไป โดย endpoint ของเว็บจะนำเข้า `call_llm` จากโมดูลนี้

```python
import asyncio
import logging
import os
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()
logger = logging.getLogger(__name__)

async def call_llm_async(prompt: str, system_message: str = "You are a helpful assistant."):
    """
    Sends a prompt to the AI model asynchronously and returns the response.
    
    Args:
        prompt: The user's question or message
        system_message: Instructions that define the AI's behavior and personality
    
    Returns:
        str: The AI's response to the prompt
    """
    try:
        async with AsyncOpenAI(
            base_url=os.environ["LLM_BASE_URL"], api_key=os.environ["LLM_API_KEY"]
        ) as client:
            response = await client.chat.completions.create(
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": prompt},
                ],
                model=os.environ["LLM_MODEL"],
            )
            return response.choices[0].message.content
    except Exception as e:
        logger.error(f"AI API error: {str(e)}")
        return "I'm sorry, I'm having trouble processing your request right now."

# Backward compatibility function for synchronous calls
def call_llm(prompt: str, system_message: str = "You are a helpful assistant."):
    """Synchronous wrapper for async AI calls."""
    return asyncio.run(call_llm_async(prompt, system_message))
```

**ทำความเข้าใจฟังก์ชันที่ปรับปรุงแล้วนี้:**
- **รับ** พารามิเตอร์สองตัว ได้แก่ prompt ของผู้ใช้และข้อความ system ที่ไม่บังคับ
- **กำหนด** ข้อความ system เริ่มต้นสำหรับพฤติกรรมทั่วไปของผู้ช่วย
- **ใช้** คำใบ้ประเภทข้อมูลของ Python ที่เหมาะสมเพื่อให้เอกสารโค้ดดียิ่งขึ้น
- **มี** docstring โดยละเอียดที่อธิบายวัตถุประสงค์และพารามิเตอร์ของฟังก์ชัน
- **ส่งคืน** เฉพาะเนื้อหาคำตอบ ทำให้นำไปใช้ใน Web API ของเราได้ง่าย
- **ใช้** การตั้งค่าผู้ให้บริการแบบเดียวกัน (`LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL`) กับสคริปต์เริ่มต้น

### พลังของ System Prompt: การกำหนดบุคลิกให้ AI ด้วยโปรแกรม

หากพารามิเตอร์ควบคุมวิธีคิดของ AI ส่วน system prompt จะควบคุมว่า AI คิดว่าตัวเองเป็นใคร พูดตามตรง นี่เป็นหนึ่งในส่วนที่น่าตื่นเต้นที่สุดของการทำงานกับ AI เพราะคุณกำลังมอบบุคลิก ความเชี่ยวชาญ และรูปแบบการสื่อสารให้ AI อย่างครบถ้วน

**ลองนึกถึง system prompt ว่าเหมือนการเลือกนักแสดงให้รับบทบาทต่าง ๆ**: แทนที่จะมีผู้ช่วยแบบทั่วไปเพียงตัวเดียว คุณสามารถสร้างผู้เชี่ยวชาญเฉพาะทางสำหรับสถานการณ์ต่าง ๆ ได้ ต้องการครูใจเย็นไหม คู่คิดระดมสมองที่สร้างสรรค์ไหม หรือที่ปรึกษาธุรกิจที่พูดตรงไปตรงมาไหม แค่เปลี่ยน system prompt!

#### เหตุใด System Prompt จึงทรงพลังมาก

ส่วนที่น่าสนใจคือ โมเดล AI ได้รับการฝึกจากบทสนทนานับไม่ถ้วนที่ผู้คนสวมบทบาทและแสดงความเชี่ยวชาญในระดับต่าง ๆ เมื่อคุณกำหนดบทบาทเฉพาะให้ AI ก็เหมือนพลิกสวิตช์เพื่อเปิดใช้รูปแบบที่เรียนรู้มาเหล่านั้น

**มันเหมือนการแสดงแบบเข้าถึงบทบาทสำหรับ AI**: บอกนักแสดงว่า “คุณเป็นศาสตราจารย์สูงวัยผู้เปี่ยมปัญญา” แล้วดูว่าเขาปรับท่าทาง คำศัพท์ และกิริยามารยาทโดยอัตโนมัติอย่างไร AI ก็ทำสิ่งที่คล้ายกันอย่างน่าทึ่งผ่านรูปแบบการใช้ภาษา

#### การสร้าง System Prompt ที่มีประสิทธิภาพ: ศาสตร์และศิลป์

**องค์ประกอบของ system prompt ที่ยอดเยี่ยม:**
1. **บทบาท/อัตลักษณ์**: AI คือใคร?
2. **ความเชี่ยวชาญ**: AI รู้อะไรบ้าง?
3. **รูปแบบการสื่อสาร**: AI พูดอย่างไร?
4. **คำแนะนำเฉพาะ**: AI ควรให้ความสำคัญกับอะไร?

```python
# ❌ Vague system prompt
"You are helpful."

# ✅ Detailed, effective system prompt
"You are Dr. Sarah Chen, a senior software engineer with 15 years of experience at major tech companies. You explain programming concepts using real-world analogies and always provide practical examples. You're patient with beginners and enthusiastic about helping them understand complex topics."
```

#### ตัวอย่าง System Prompt พร้อมบริบท

มาดูกันว่า system prompt ที่แตกต่างกันสร้างบุคลิก AI ที่แตกต่างกันอย่างสิ้นเชิงได้อย่างไร:

```python
# Example 1: The Patient Teacher
teacher_prompt = """
You are an experienced programming instructor who has taught thousands of students. 
You break down complex concepts into simple steps, use analogies from everyday life, 
and always check if the student understands before moving on. You're encouraging 
and never make students feel bad for not knowing something.
"""

# Example 2: The Creative Collaborator  
creative_prompt = """
You are a creative writing partner who loves brainstorming wild ideas. You're 
enthusiastic, imaginative, and always build on the user's ideas rather than 
replacing them. You ask thought-provoking questions to spark creativity and 
offer unexpected perspectives that make stories more interesting.
"""

# Example 3: The Strategic Business Advisor
business_prompt = """
You are a strategic business consultant with an MBA and 20 years of experience 
helping startups scale. You think in frameworks, provide structured advice, 
and always consider both short-term tactics and long-term strategy. You ask 
probing questions to understand the full business context before giving advice.
"""
```

#### ดูการทำงานของ System Prompt

มาทดลองถามคำถามเดียวกันด้วย system prompt ที่แตกต่างกัน เพื่อดูความแตกต่างอย่างชัดเจน:

**คำถาม**: "ฉันจะจัดการการยืนยันตัวตนของผู้ใช้ในเว็บแอปได้อย่างไร?

```python
# With teacher prompt:
teacher_response = call_llm(
    "How do I handle user authentication in my web app?",
    teacher_prompt
)
# Typical response: "Great question! Let's break authentication down into simple steps. 
# Think of it like a nightclub bouncer checking IDs..."

# With business prompt:
business_response = call_llm(
    "How do I handle user authentication in my web app?", 
    business_prompt
)
# Typical response: "From a strategic perspective, authentication is crucial for user 
# trust and regulatory compliance. Let me outline a framework considering security, 
# user experience, and scalability..."
```

#### เทคนิค System Prompt ขั้นสูง

**1. การกำหนดบริบท**: ให้ข้อมูลพื้นฐานแก่ AI
```python
system_prompt = """
You are helping a junior developer who just started their first job at a startup. 
They know basic HTML/CSS/JavaScript but are new to backend development and databases. 
Be encouraging and explain things step-by-step without being condescending.
"""
```

**2. การจัดรูปแบบผลลัพธ์**: บอก AI ว่าควรจัดโครงสร้างคำตอบอย่างไร
```python
system_prompt = """
You are a technical mentor. Always structure your responses as:
1. Quick Answer (1-2 sentences)
2. Detailed Explanation 
3. Code Example
4. Common Pitfalls to Avoid
5. Next Steps for Learning
"""
```

**3. การกำหนดข้อจำกัด**: ระบุสิ่งที่ AI ไม่ควรทำ
```python
system_prompt = """
You are a coding tutor focused on teaching best practices. Never write complete 
solutions for the user - instead, guide them with hints and questions so they 
learn by doing. Always explain the 'why' behind coding decisions.
"""
```

#### เหตุใดเรื่องนี้จึงสำคัญต่อผู้ช่วยแชตของคุณ

การทำความเข้าใจ system prompt ช่วยให้คุณสร้างผู้ช่วย AI เฉพาะทางได้อย่างทรงพลัง:
- **บอตบริการลูกค้า**: เป็นมิตร อดทน และเข้าใจนโยบาย
- **ติวเตอร์**: ให้กำลังใจ อธิบายทีละขั้น และตรวจสอบความเข้าใจ
- **คู่คิดสร้างสรรค์**: มีจินตนาการ ต่อยอดจากแนวคิด และถามว่า “ถ้าเป็นอย่างนั้นล่ะ?”
- **ผู้เชี่ยวชาญด้านเทคนิค**: แม่นยำ ละเอียด และคำนึงถึงความปลอดภัย

**ข้อคิดสำคัญ**: คุณไม่ได้แค่เรียกใช้ AI API แต่กำลังสร้างบุคลิก AI แบบกำหนดเองให้เหมาะกับกรณีการใช้งานเฉพาะของคุณ นี่คือสิ่งที่ทำให้แอปพลิเคชัน AI สมัยใหม่ให้ความรู้สึกเหมาะกับผู้ใช้และมีประโยชน์ แทนที่จะดูทั่วไป

### 🎯 ทบทวนการเรียนรู้: การกำหนดบุคลิกให้ AI

**หยุดคิดทบทวน**: คุณเพิ่งเรียนรู้วิธีกำหนดบุคลิกให้ AI ผ่าน system prompt นี่เป็นทักษะพื้นฐานในการพัฒนาแอปพลิเคชัน AI สมัยใหม่

**ประเมินตนเองอย่างรวดเร็ว**:
- คุณอธิบายได้ไหมว่า system prompt แตกต่างจากข้อความของผู้ใช้ทั่วไปอย่างไร?
- อุณหภูมิ (temperature) แตกต่างจากพารามิเตอร์ top_p อย่างไร?
- คุณจะสร้าง system prompt สำหรับกรณีการใช้งานเฉพาะ (เช่น ติวเตอร์สอนเขียนโค้ด)?

**ได้อย่างไร?**: เทคนิค system prompt ที่คุณได้เรียนรู้ถูกใช้ในแอปพลิเคชัน AI ชั้นนำทุกแห่ง ตั้งแต่ความช่วยเหลือด้านการเขียนโค้ดของ GitHub Copilot ไปจนถึงส่วนติดต่อการสนทนาของ ChatGPT คุณกำลังฝึกฝนรูปแบบเดียวกับที่ทีมผลิตภัณฑ์ AI ในบริษัทเทคโนโลยีชั้นนำใช้

**คำถามท้าทาย**: คุณจะออกแบบบุคลิก AI ที่แตกต่างกันสำหรับผู้ใช้แต่ละกลุ่ม (มือใหม่กับผู้เชี่ยวชาญ)อย่างไร? ลองพิจารณาว่าโมเดล AI พื้นฐานเดียวกันจะให้บริการผู้ใช้กลุ่มต่าง ๆ ได้อย่างไรผ่านการออกแบบ prompt

## สร้าง Web API ด้วย FastAPI: ศูนย์กลางการสื่อสาร AI ประสิทธิภาพสูงของคุณ

ตอนนี้มาสร้างแบ็กเอนด์ที่เชื่อมต่อฟรอนต์เอนด์กับบริการ AI กัน เราจะใช้ FastAPI ซึ่งเป็นเฟรมเวิร์ก Python สมัยใหม่ที่เหมาะอย่างยิ่งสำหรับสร้าง API ให้แอปพลิเคชัน AI

FastAPI มีข้อดีหลายประการสำหรับโปรเจกต์ประเภทนี้ ได้แก่ การรองรับ async ในตัวเพื่อจัดการคำขอพร้อมกัน การสร้างเอกสาร API โดยอัตโนมัติ และประสิทธิภาพที่ยอดเยี่ยม เซิร์ฟเวอร์ FastAPI ของคุณทำหน้าที่เป็นตัวกลางที่รับคำขอจากฟรอนต์เอนด์ ติดต่อสื่อสารกับบริการ AI และส่งคำตอบที่จัดรูปแบบแล้วกลับไป

### เหตุใดจึงเลือก FastAPI สำหรับแอปพลิเคชัน AI?

คุณอาจสงสัยว่า “ฉันเรียก AI โดยตรงจาก JavaScript ของฟรอนต์เอนด์ไม่ได้หรือ?” หรือ “ทำไมต้องใช้ FastAPI แทน Flask หรือ Django?” เป็นคำถามที่ดี! 

**เหตุผลที่ FastAPI เหมาะกับสิ่งที่เรากำลังสร้างมีดังนี้:**
- **รองรับ Async ตั้งแต่ต้น**: จัดการคำขอ AI หลายรายการพร้อมกันได้โดยไม่ติดขัด
- **เอกสารอัตโนมัติ**: เข้าไปที่ `/docs` แล้วรับหน้าเอกสาร API แบบอินเทอร์แอกทีฟที่สวยงามได้ฟรี
- **การตรวจสอบความถูกต้องในตัว**: ตรวจจับข้อผิดพลาดก่อนที่จะก่อปัญหา
- **รวดเร็วสุด ๆ**: เป็นหนึ่งในเฟรมเวิร์ก Python ที่เร็วที่สุด
- **Python สมัยใหม่**: ใช้ฟีเจอร์ Python ล่าสุดและยอดเยี่ยมทั้งหมด

**และนี่คือเหตุผลที่เราต้องมีแบ็กเอนด์:**

**ความปลอดภัย**: คีย์ AI API ของคุณก็เหมือนรหัสผ่าน หากใส่ไว้ใน JavaScript ของฟรอนต์เอนด์ ใครก็ตามที่ดูซอร์สโค้ดเว็บไซต์ของคุณก็อาจขโมยคีย์ไปใช้เครดิต AI ของคุณได้ แบ็กเอนด์ช่วยเก็บข้อมูลรับรองที่ละเอียดอ่อนให้ปลอดภัย

**การจำกัดอัตราการใช้งานและการควบคุม**: แบ็กเอนด์ช่วยให้คุณควบคุมความถี่ที่ผู้ใช้ส่งคำขอ ใช้การยืนยันตัวตนของผู้ใช้ และเพิ่มบันทึกการใช้งานเพื่อติดตามกิจกรรม

**การประมวลผลข้อมูล**: คุณอาจต้องการบันทึกบทสนทนา กรองเนื้อหาที่ไม่เหมาะสม หรือผสานบริการ AI หลายบริการ ตรรกะเหล่านี้จะอยู่ในแบ็กเอนด์

**สถาปัตยกรรมนี้มีลักษณะคล้ายโมเดลไคลเอนต์-เซิร์ฟเวอร์:**
- **ฟรอนต์เอนด์**: เลเยอร์ส่วนติดต่อผู้ใช้สำหรับการโต้ตอบ
- **แบ็กเอนด์ API**: เลเยอร์ประมวลผลและกำหนดเส้นทางคำขอ
- **บริการ AI**: การประมวลผลและสร้างคำตอบจากภายนอก
- **ตัวแปรสภาพแวดล้อม**: การจัดเก็บการกำหนดค่าและข้อมูลรับรองอย่างปลอดภัย

### ทำความเข้าใจลำดับการทำงานของคำขอและคำตอบ

มาดูกันว่าเกิดอะไรขึ้นเมื่อผู้ใช้ส่งข้อความ:

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Frontend as 🌐 Frontend
    participant API as 🔧 FastAPI Server
    participant AI as 🤖 AI Service
    
    User->>Frontend: Types "Hello AI!"
    Frontend->>API: POST /hello {"message": "Hello AI!"}
    Note over API: Validates request<br/>Adds system prompt
    API->>AI: Sends formatted request
    AI->>API: Returns AI response
    Note over API: Processes response<br/>Logs conversation
    API->>Frontend: {"response": "Hello! How can I help?"}
    Frontend->>User: Displays AI message
```

**ทำความเข้าใจแต่ละขั้นตอน:**
1. **การโต้ตอบของผู้ใช้**: ผู้ใช้พิมพ์ข้อความในหน้าจอแชต
2. **การประมวลผลของฟรอนต์เอนด์**: JavaScript รับข้อมูลที่ป้อนและจัดรูปแบบเป็น JSON
3. **การตรวจสอบ API**: FastAPI ตรวจสอบความถูกต้องของคำขอโดยอัตโนมัติด้วยโมเดล Pydantic
4. **การเชื่อมต่อกับ AI**: แบ็กเอนด์เพิ่มบริบท (system prompt) แล้วเรียกใช้บริการ AI
5. **การจัดการคำตอบ**: API รับคำตอบจาก AI และสามารถปรับแก้ได้ตามต้องการ
6. **การแสดงผลบนฟรอนต์เอนด์**: JavaScript แสดงคำตอบในหน้าจอแชต

### ทำความเข้าใจสถาปัตยกรรม API

```mermaid
sequenceDiagram
    participant Frontend
    participant FastAPI
    participant AI Function
    participant AI Provider
    
    Frontend->>FastAPI: POST /hello {"message": "Hello AI!"}
    FastAPI->>AI Function: call_llm(message, system_prompt)
    AI Function->>AI Provider: API request
    AI Provider->>AI Function: AI response
    AI Function->>FastAPI: response text
    FastAPI->>Frontend: {"response": "Hello! How can I help?"}
```

```mermaid
flowchart TD
    A[User Input] --> B[Frontend Validation]
    B --> C[HTTP POST Request]
    C --> D[FastAPI Router]
    D --> E[Pydantic Validation]
    E --> F[AI Function Call]
    F --> G[AI Provider API]
    G --> H[Response Processing]
    H --> I[JSON Response]
    I --> J[Frontend Update]
    
    subgraph "Security Layer"
        K[CORS Middleware]
        L[Environment Variables]
        M[Error Handling]
    end
    
    D --> K
    F --> L
    H --> M
```

### สร้างแอปพลิเคชัน FastAPI

มาสร้าง API ทีละขั้นตอน สร้างไฟล์ชื่อ `api.py` โดยใส่โค้ด FastAPI ต่อไปนี้:

```python
# api.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm import call_llm
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="AI Chat API",
    description="A high-performance API for AI-powered chat applications",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response validation
class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.get("/")
async def root():
    """Root endpoint providing API information."""
    return {
        "message": "Welcome to the AI Chat API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "ai-chat-api"}

@app.post("/hello", response_model=ChatResponse)
def chat_endpoint(chat_message: ChatMessage):
    """Main chat endpoint that processes messages and returns AI responses."""
    try:
        # Extract and validate message
        message = chat_message.message.strip()
        if not message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        logger.info("Processing chat message")
        ai_response = call_llm(message, "You are a helpful and friendly assistant.")
        
        logger.info("AI response generated successfully")
        return ChatResponse(response=ai_response)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing chat message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    # reload=True needs the app as an import string: "file_name:variable_name"
    uvicorn.run("api:app", host="0.0.0.0", port=5000, reload=True)
```

**ทำความเข้าใจการทำงานของ FastAPI:**
- **นำเข้า** FastAPI สำหรับฟังก์ชันของเฟรมเวิร์กเว็บสมัยใหม่ และ Pydantic สำหรับตรวจสอบความถูกต้องของข้อมูล
- **สร้าง** เอกสาร API โดยอัตโนมัติ (ซึ่งเข้าถึงได้ที่ `/docs` เมื่อเซิร์ฟเวอร์ทำงาน)
- **เปิดใช้** มิดเดิลแวร์ CORS เพื่ออนุญาตคำขอจากฟรอนต์เอนด์ที่มาจาก origin ต่างกัน
- **กำหนด** โมเดล Pydantic สำหรับตรวจสอบความถูกต้องของคำขอ/และคำตอบ รวมถึงสร้างเอกสารโดยอัตโนมัติ
- **ใช้** endpoint `def` แชตแบบปกติ เพื่อให้ FastAPI เรียกใช้ฟังก์ชันแบบ synchronous `call_llm` ตัวช่วยในเธรดของ worker
- **ใช้** รหัสสถานะ HTTP ที่เหมาะสมและจัดการข้อผิดพลาดด้วย HTTPException
- **มี** การบันทึกล็อกแบบมีโครงสร้างเพื่อการติดตามและแก้ไขข้อบกพร่อง
- **จัดเตรียม** endpoint ตรวจสอบสถานะการทำงาน เพื่อติดตามสถานะบริการ

**ข้อดีสำคัญของ FastAPI เมื่อเทียบกับเฟรมเวิร์กแบบดั้งเดิม:**
- **การตรวจสอบความถูกต้องอัตโนมัติ**: โมเดล Pydantic ช่วยรับรองความถูกต้องของข้อมูลก่อนประมวลผล
- **เอกสารแบบอินเทอร์แอกทีฟ**: เข้าไปที่ `/docs` เพื่อดูเอกสาร API ที่สร้างขึ้นโดยอัตโนมัติและทดลองใช้งานได้
- **ความปลอดภัยของชนิดข้อมูล**: คำใบ้ประเภทข้อมูลของ Python ช่วยป้องกันข้อผิดพลาดขณะทำงานและปรับปรุงคุณภาพโค้ด
- **การรองรับ Async**: จัดการคำขอ AI หลายรายการพร้อมกันได้โดยไม่บล็อกการทำงาน
- **ประสิทธิภาพ**: ประมวลผลคำขอได้เร็วขึ้นอย่างมากสำหรับแอปพลิเคชันแบบเรียลไทม์

### ทำความเข้าใจ CORS: ยามรักษาความปลอดภัยของเว็บ

CORS (การแบ่งปันทรัพยากรข้ามแหล่งที่มา) เปรียบได้กับยามรักษาความปลอดภัยที่ทางเข้าอาคาร คอยตรวจสอบว่าผู้มาเยือนได้รับอนุญาตให้เข้าหรือไม่ มาทำความเข้าใจว่าเหตุใดเรื่องนี้จึงสำคัญและส่งผลต่อแอปพลิเคชันของคุณอย่างไร

#### CORS คืออะไร และมีไว้ทำไม?

**ปัญหา**: ลองนึกภาพว่าทุกเว็บไซต์สามารถส่งคำขอไปยังเว็บไซต์ธนาคารของคุณในนามของคุณได้โดยไม่ต้องขออนุญาต นั่นคงเป็นฝันร้ายด้านความปลอดภัย! เบราว์เซอร์ป้องกันปัญหานี้ไว้เป็นค่าเริ่มต้นด้วย “นโยบายแหล่งที่มาเดียวกัน”

**นโยบายแหล่งที่มาเดียวกัน**: โดยปกติ เบราว์เซอร์จะป้องกันไม่ให้ JavaScript จาก origin หนึ่งอ่านคำตอบจากอีก origin หนึ่ง origin ประกอบด้วยโปรโตคอล ชื่อโฮสต์ และพอร์ต CORS ช่วยให้เซิร์ฟเวอร์แจ้งเบราว์เซอร์ได้ว่า origin อื่นใดบ้างที่อ่านคำตอบของเซิร์ฟเวอร์ได้

**อุปมาในชีวิตจริง**: เหมือนระบบรักษาความปลอดภัยของอาคารชุด โดยมีเพียงผู้อยู่อาศัย (จาก origin เดียวกัน) เท่านั้นที่เข้าอาคารได้ตามค่าเริ่มต้น หากคุณต้องการให้เพื่อน (จาก origin อื่น) มาเยี่ยม คุณต้องแจ้งเจ้าหน้าที่รักษาความปลอดภัยอย่างชัดเจนว่าอนุญาตให้เข้ามาได้

#### CORS ในสภาพแวดล้อมการพัฒนาของคุณ

ระหว่างการพัฒนา ฟรอนต์เอนด์และแบ็กเอนด์จะทำงานบนพอร์ตที่แตกต่างกัน:
- ฟรอนต์เอนด์: `http://localhost:3000` (หรือ file:// หากเปิดไฟล์ HTML โดยตรง)
- แบ็กเอนด์: `http://localhost:5000`

ระบบถือว่าสิ่งเหล่านี้เป็น “origin ที่แตกต่างกัน” แม้จะอยู่บนคอมพิวเตอร์เครื่องเดียวกันก็ตาม!

```python
from fastapi.middleware.cors import CORSMiddleware

# Replace the middleware block in api.py; do not create a second app.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)
```

**การกำหนดค่า CORS ทำอะไรในทางปฏิบัติ:**
- **เพิ่ม** ส่วนหัว HTTP พิเศษลงในคำตอบจาก API เพื่อแจ้งเบราว์เซอร์ว่า “อนุญาตคำขอข้าม origin นี้”
- **จัดการ** คำขอ “preflight” (บางครั้งเบราว์เซอร์จะตรวจสอบสิทธิ์ก่อนส่งคำขอจริง)
- **ป้องกัน** ข้อผิดพลาด “ถูกบล็อกโดยนโยบาย CORS” ที่น่าปวดหัวในคอนโซลเบราว์เซอร์

#### ความปลอดภัยของ CORS: การพัฒนาเทียบกับการใช้งานจริง

ใช้ที่อยู่ซึ่งคุณใช้ให้บริการฟรอนต์เอนด์จริงใน `allow_origins`สำหรับฟรอนต์เอนด์ที่เผยแพร่ใช้งานแล้ว ให้ใช้ HTTPS origin ของฟรอนต์เอนด์แทน `localhost`CORS ไม่ใช่การยืนยันตัวตน เพราะไม่ได้ป้องกันไคลเอนต์ที่ไม่ใช่เบราว์เซอร์จากการเรียก API ของคุณ เก็บโปรเจกต์เพื่อการเรียนรู้นี้ไว้เป็นส่วนตัว

#### กรณี CORS ที่พบบ่อยและวิธีแก้ไข

| กรณี | ปัญหา | วิธีแก้ไข |
|----------|---------|----------|
| **การพัฒนาในเครื่อง** | ฟรอนต์เอนด์เชื่อมต่อแบ็กเอนด์ไม่ได้ | เพิ่ม CORSMiddleware ให้กับ FastAPI |
| **GitHub Pages + Heroku** | ฟรอนต์เอนด์ที่เผยแพร่แล้วเชื่อมต่อ API ไม่ได้ | เพิ่ม URL ของ GitHub Pages ลงในรายการ CORS origins |
| **โดเมนที่กำหนดเอง** | เกิดข้อผิดพลาด CORS ในระบบใช้งานจริง | ปรับปรุง CORS origins ให้ตรงกับโดเมนของคุณ |
| **แอปมือถือ** | แอปเชื่อมต่อ Web API ไม่ได้ | เพิ่มโดเมนของแอป หรือใช้ `*` อย่างระมัดระวัง |

**เคล็ดลับ**: คุณตรวจสอบส่วนหัว CORS ในเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ได้ที่แท็บ Network มองหาส่วนหัวอย่างเช่น `Access-Control-Allow-Origin` ในคำตอบ

### การจัดการข้อผิดพลาดและการตรวจสอบความถูกต้อง

สังเกตว่า API ของเรามีการจัดการข้อผิดพลาดอย่างเหมาะสม:

```python
# Validate that we received a message
if not message:
    raise HTTPException(status_code=400, detail="Message cannot be empty")
```

**หลักการสำคัญในการตรวจสอบความถูกต้อง:**
- **ตรวจสอบ** ว่ามีฟิลด์ที่จำเป็นก่อนประมวลผลคำขอ
- **ส่งคืน** ข้อความแสดงข้อผิดพลาดที่มีความหมายในรูปแบบ JSON
- **ใช้** รหัสสถานะ HTTP ที่เหมาะสม (400 สำหรับคำขอที่ไม่ถูกต้อง)
- **ให้** ข้อมูลตอบกลับที่ชัดเจนเพื่อช่วยให้นักพัฒนาฟรอนต์เอนด์แก้ไขข้อผิดพลาด

## ตั้งค่าและเรียกใช้แบ็กเอนด์

เมื่อการเชื่อมต่อ AI และเซิร์ฟเวอร์ FastAPI พร้อมแล้ว มาทำให้ทุกอย่างทำงานกัน ขั้นตอนการตั้งค่าประกอบด้วยการติดตั้งไลบรารี Python การกำหนดค่าตัวแปรสภาพแวดล้อม และการเริ่มเซิร์ฟเวอร์สำหรับการพัฒนา

### ตั้งค่าสภาพแวดล้อม Python

ใช้ Python 3.12 หรือใหม่กว่า สภาพแวดล้อมเสมือนช่วยแยกแพ็กเกจของโปรเจกต์นี้ออกจากโปรเจกต์ Python อื่น ๆ ของคุณ บน macOS หรือ Linux:

```bash
# From the repository root, to run the supplied solution:
cd 9-chat-project/solution/backend/python

# Create a virtual environment (like creating a clean room for your project)
python3 -m venv venv

# Activate it (Linux/Mac)
source ./venv/bin/activate

python -m pip install openai fastapi uvicorn python-dotenv
```

บน Windows ให้เปิด PowerShell แล้วใช้คำสั่ง:

```powershell
cd 9-chat-project/solution/backend/python
py -3 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install openai fastapi uvicorn python-dotenv
```

ใน Command Prompt ให้เปิดใช้งานด้วยคำสั่ง `venv\Scripts\activate.bat` แทน

**สิ่งที่เราเพิ่งทำ:**
- **สร้าง** พื้นที่ Python ส่วนตัวของเรา ที่ติดตั้งแพ็กเกจได้โดยไม่กระทบสิ่งอื่น
- **เปิดใช้งาน** เพื่อให้เทอร์มินัลรู้ว่าต้องใช้สภาพแวดล้อมนี้โดยเฉพาะ
- **ติดตั้ง** เครื่องมือที่จำเป็น ได้แก่ OpenAI สำหรับความสามารถ AI, FastAPI สำหรับ Web API, Uvicorn สำหรับเรียกใช้แอป และ python-dotenv สำหรับจัดการข้อมูลลับอย่างปลอดภัย

**คำอธิบายไลบรารีที่จำเป็น:**
- **FastAPI**: เฟรมเวิร์กเว็บสมัยใหม่ที่รวดเร็ว พร้อมเอกสาร API อัตโนมัติ
- **Uvicorn**: เซิร์ฟเวอร์ ASGI ความเร็วสูงที่ใช้เรียกใช้แอปพลิเคชัน FastAPI
- **OpenAI**: ไลบรารี OpenAI อย่างเป็นทางการ ซึ่งใช้กับผู้ให้บริการที่เข้ากันได้กับ OpenAI เช่น Microsoft Foundry และ Ollama ได้ด้วย
- **python-dotenv**: โหลดตัวแปรสภาพแวดล้อมจากไฟล์ .env อย่างปลอดภัย

### การกำหนดค่าสภาพแวดล้อม: เก็บข้อมูลลับให้ปลอดภัย

ก่อนเริ่ม API เราต้องพูดถึงบทเรียนที่สำคัญที่สุดข้อหนึ่งในการพัฒนาเว็บ นั่นคือวิธีเก็บข้อมูลลับของคุณให้เป็นความลับจริง ๆ ตัวแปรสภาพแวดล้อมเปรียบเหมือนตู้นิรภัยที่มีเพียงแอปพลิเคชันของคุณเท่านั้นที่เข้าถึงได้

#### ตัวแปรสภาพแวดล้อมคืออะไร?

**ลองนึกถึงตัวแปรสภาพแวดล้อมเหมือนตู้เซฟ** – คุณเก็บของมีค่าไว้ในนั้น และมีเพียงคุณเท่านั้น (และแอปของคุณ) ที่มีกุญแจสำหรับนำของออกมา แทนที่จะเขียนข้อมูลที่ละเอียดอ่อนลงในโค้ดโดยตรง (ซึ่งใครก็เห็นได้ตามตัวอักษร)คุณเก็บข้อมูลเหล่านั้นไว้อย่างปลอดภัยในสภาพแวดล้อมแทน

**นี่คือความแตกต่าง:**
- **วิธีที่ไม่ควรทำ**: เขียนรหัสผ่านลงบนกระดาษโน้ตแล้วแปะไว้บนจอภาพ
- **วิธีที่ควรทำ**: เก็บรหัสผ่านไว้ในโปรแกรมจัดการรหัสผ่านที่ปลอดภัย ซึ่งมีเพียงคุณเท่านั้นที่เข้าถึงได้

#### เหตุใดตัวแปรสภาพแวดล้อมจึงสำคัญ

```python
# 🚨 NEVER DO THIS - API key visible to everyone
client = OpenAI(
    api_key="my-secret-key-1234567890",  # Anyone can steal this!
    base_url="https://my-resource.services.ai.azure.com/openai/v1/"
)

# ✅ DO THIS - API key stored securely
client = OpenAI(
    api_key=os.environ["LLM_API_KEY"],  # Only your app can access this
    base_url=os.environ["LLM_BASE_URL"]
)
```

**จะเกิดอะไรขึ้นเมื่อฝังข้อมูลลับไว้ในโค้ด:**
1. **ข้อมูลรั่วไหลจากระบบควบคุมเวอร์ชัน**: ทุกคนที่เข้าถึงที่เก็บ Git ของคุณจะเห็นคีย์ API
2. **ที่เก็บสาธารณะ**: หากคุณพุชขึ้น GitHub คีย์ของคุณจะมองเห็นได้ทั่วทั้งอินเทอร์เน็ต
3. **การแชร์ภายในทีม**: นักพัฒนาคนอื่นที่ทำงานในโปรเจกต์ของคุณจะเข้าถึงคีย์ API ส่วนตัวของคุณได้
4. **การละเมิดความปลอดภัย**: หากมีคนขโมยคีย์ API ของคุณ พวกเขาสามารถใช้เครดิต AI ของคุณได้

#### การตั้งค่าไฟล์สภาพแวดล้อม

สร้างไฟล์ `.env` ในไดเรกทอรี backend ของคุณ ไฟล์นี้ใช้เก็บข้อมูลลับไว้ในเครื่องของคุณ:

```bash
# .env file - This should NEVER be committed to Git
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=your_api_key_here
LLM_MODEL=gpt-5-mini
```

ใช้ Ollama อยู่ใช่ไหม ใช้ค่าของ Ollama จาก [การเลือกผู้ให้บริการโมเดล AI](#choosing-an-ai-model-provider) แทนสาม `LLM_` บรรทัด

**ทำความเข้าใจไฟล์ .env:**
- **ข้อมูลลับหนึ่งรายการต่อหนึ่งบรรทัด** ใน `KEY=value` รูปแบบ
- **ไม่มีช่องว่าง** รอบเครื่องหมายเท่ากับ
- **ไม่จำเป็นต้องมี** เครื่องหมายอัญประกาศครอบค่า (โดยทั่วไป)
- **ความคิดเห็น** เริ่มต้นด้วย `#`

#### ค้นหาคีย์ API ของคุณ

คีย์ API ของคุณเปรียบเสมือนรหัสผ่านพิเศษที่ให้สิทธิ์แอปพลิเคชันของคุณในการใช้โมเดล AI ของผู้ให้บริการ:

- **Microsoft Foundry**: คัดลอกคีย์จากหน้า **ภาพรวม** หน้า (ดูที่ [ตัวเลือกที่ 1: Microsoft Foundry](#option-1-microsoft-foundry)) แล้ววางลงในไฟล์ `.env` ปฏิบัติต่อคีย์นี้เหมือนรหัสผ่านและอย่าแชร์ให้ใคร
- **Ollama**: ทำงานบนคอมพิวเตอร์ของคุณเองและไม่ตรวจสอบคีย์ ดังนั้นค่าใดๆ เช่น `ollama` ก็ใช้ได้

#### การโหลดตัวแปรสภาพแวดล้อมใน Python

```python
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env file
load_dotenv()

# Now you can access them securely
api_key = os.environ.get("LLM_API_KEY")
if not api_key:
    raise ValueError("LLM_API_KEY not found in environment variables!")

client = OpenAI(
    api_key=api_key,
    base_url=os.environ["LLM_BASE_URL"]
)
```

**โค้ดนี้ทำอะไรบ้าง:**
- **โหลด** ไฟล์ .env ของคุณและทำให้ตัวแปรพร้อมใช้งานใน Python
- **ตรวจสอบ** ว่ามีคีย์ที่จำเป็นอยู่หรือไม่ (เพื่อจัดการข้อผิดพลาดได้ดี!)
- **แจ้ง** ข้อผิดพลาดที่ชัดเจนหากไม่มีคีย์
- **ใช้** คีย์อย่างปลอดภัยโดยไม่เปิดเผยไว้ในโค้ด

#### ความปลอดภัยของ Git: ไฟล์ .gitignore

ไฟล์ `.gitignore` ของคุณใช้บอก Git ว่าไฟล์ใดห้ามติดตามหรืออัปโหลดโดยเด็ดขาด:

```bash
# .gitignore - Add these lines
.env
*.env
.env.local
.env.production
__pycache__/
venv/
.vscode/
```

**เหตุใดเรื่องนี้จึงสำคัญอย่างยิ่ง**: เมื่อคุณเพิ่ม `.env` ลงใน `.gitignore`แล้ว Git จะไม่สนใจไฟล์สภาพแวดล้อมของคุณ ช่วยป้องกันไม่ให้คุณอัปโหลดข้อมูลลับไปยัง GitHub โดยไม่ตั้งใจ

#### สภาพแวดล้อมต่างกัน ข้อมูลลับก็ต่างกัน

แอปพลิเคชันระดับมืออาชีพใช้คีย์ API ที่ต่างกันสำหรับสภาพแวดล้อมแต่ละแบบ:

```bash
# .env.development
LLM_API_KEY=your_development_key
DEBUG=True

# .env.production  
LLM_API_KEY=your_production_key
DEBUG=False
```

**เหตุใดเรื่องนี้จึงสำคัญ**: คุณคงไม่อยากให้การทดลองระหว่างพัฒนาส่งผลต่อโควตาการใช้งาน AI ในระบบจริง และยังต้องการระดับความปลอดภัยที่ต่างกันสำหรับสภาพแวดล้อมแต่ละแบบ

### เริ่มเซิร์ฟเวอร์สำหรับพัฒนา: ทำให้ FastAPI ของคุณทำงาน

ตอนนี้ก็มาถึงช่วงเวลาที่น่าตื่นเต้น นั่นคือการเริ่มเซิร์ฟเวอร์สำหรับพัฒนา FastAPI และดูการผสานรวม AI ของคุณทำงาน! FastAPI ใช้ Uvicorn ซึ่งเป็นเซิร์ฟเวอร์ ASGI ที่รวดเร็วเป็นพิเศษและออกแบบมาโดยเฉพาะสำหรับแอปพลิเคชัน Python แบบ async

#### ทำความเข้าใจกระบวนการเริ่มต้นเซิร์ฟเวอร์ FastAPI

```bash
# Method 1: Direct Python execution (includes auto-reload)
python api.py

# Method 2: Using Uvicorn directly (more control)
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

เมื่อคุณเรียกใช้คำสั่งนี้ เบื้องหลังจะเกิดสิ่งต่อไปนี้:

**1. Python โหลดแอปพลิเคชัน FastAPI ของคุณ**:
- นำเข้าคลังที่จำเป็นทั้งหมด (FastAPI, Pydantic, OpenAI และอื่นๆ)
- โหลดตัวแปรสภาพแวดล้อมจากไฟล์ `.env` ของคุณ
- สร้างอินสแตนซ์แอปพลิเคชัน FastAPI พร้อมเอกสารประกอบอัตโนมัติ

**2. Uvicorn กำหนดค่าเซิร์ฟเวอร์ ASGI**:
- ผูกกับพอร์ต 5000 พร้อมความสามารถในการจัดการคำขอแบบ async
- ตั้งค่าการกำหนดเส้นทางคำขอพร้อมการตรวจสอบความถูกต้องอัตโนมัติ
- เปิดใช้การโหลดซ้ำทันทีสำหรับการพัฒนา (เริ่มต้นใหม่เมื่อไฟล์มีการเปลี่ยนแปลง)
- สร้างเอกสารประกอบ API แบบโต้ตอบ

**3. เซิร์ฟเวอร์เริ่มรอรับการเชื่อมต่อ**:
- เทอร์มินัลของคุณจะแสดง: `INFO: Uvicorn running on http://0.0.0.0:5000`
- เซิร์ฟเวอร์สามารถจัดการคำขอ AI หลายรายการพร้อมกันได้
- API ของคุณพร้อมใช้งานแล้ว โดยมีเอกสารประกอบอัตโนมัติที่ `http://localhost:5000/docs`

#### สิ่งที่คุณควรเห็นเมื่อทุกอย่างทำงานได้

```bash
$ python api.py
INFO:     Will watch for changes in these directories: ['/your/project/path']
INFO:     Uvicorn running on http://0.0.0.0:5000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**ทำความเข้าใจผลลัพธ์จาก FastAPI:**
- **จะเฝ้าดูการเปลี่ยนแปลง**: เปิดใช้การโหลดซ้ำอัตโนมัติสำหรับการพัฒนา
- **Uvicorn กำลังทำงาน**: เซิร์ฟเวอร์ ASGI ประสิทธิภาพสูงกำลังทำงาน
- **เริ่มกระบวนการโหลดซ้ำแล้ว**: ตัวเฝ้าดูไฟล์สำหรับการเริ่มใหม่อัตโนมัติ
- **การเริ่มต้นแอปพลิเคชันเสร็จสมบูรณ์**: เริ่มต้นแอป FastAPI สำเร็จแล้ว
- **เอกสารประกอบแบบโต้ตอบพร้อมใช้งาน**: ไปที่ `/docs` เพื่อดูเอกสารประกอบ API อัตโนมัติ

#### ทดสอบ FastAPI ของคุณ: หลายวิธีที่มีประสิทธิภาพ

FastAPI มีวิธีทดสอบ API ที่สะดวกหลายวิธี รวมถึงเอกสารประกอบแบบโต้ตอบอัตโนมัติ:

**วิธีที่ 1: เอกสารประกอบ API แบบโต้ตอบ (แนะนำ)**
1. เปิดเบราว์เซอร์แล้วไปที่ `http://localhost:5000/docs`
2. คุณจะเห็น Swagger UI ซึ่งมีเอกสารประกอบสำหรับ endpoint ทั้งหมด
3. คลิก `/hello` → “Try it out” → ป้อนข้อความทดสอบ → “Execute”
4. ดูการตอบกลับได้โดยตรงในเบราว์เซอร์ พร้อมการจัดรูปแบบที่เหมาะสม

**วิธีที่ 2: ทดสอบพื้นฐานผ่านเบราว์เซอร์**
1. ไปที่ `http://localhost:5000` สำหรับ endpoint หลัก
2. ไปที่ `http://localhost:5000/health` เพื่อตรวจสอบสถานะของเซิร์ฟเวอร์
3. วิธีนี้ยืนยันว่าเซิร์ฟเวอร์ FastAPI ของคุณทำงานอย่างถูกต้อง

**วิธีที่ 3: ทดสอบผ่านบรรทัดคำสั่ง (ขั้นสูง)**
```bash
# Test with curl (if available)
curl -X POST http://localhost:5000/hello \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello AI!"}'

# Expected response:
# {"response": "Hello! I'm your AI assistant. How can I help you today?"}
```

**วิธีที่ 4: สคริปต์ทดสอบ Python** (ติดตั้ง `requests` ในสภาพแวดล้อมเสมือนของคุณก่อน)
```python
# test_api.py - Create this file to test your API
import requests

# Test the API endpoint
url = "http://localhost:5000/hello"
data = {"message": "Tell me a joke about programming"}

response = requests.post(url, json=data)
if response.status_code == 200:
    result = response.json()
    print("AI Response:", result['response'])
else:
    print("Error:", response.status_code, response.text)
```

#### การแก้ไขปัญหาทั่วไปเมื่อเริ่มต้นระบบ

| ข้อความแสดงข้อผิดพลาด | ความหมาย | วิธีแก้ไข |
|---------------|---------------|------------|
| `ModuleNotFoundError: No module named 'fastapi'` | ยังไม่ได้ติดตั้ง FastAPI | เรียกใช้ `pip install fastapi uvicorn` ในสภาพแวดล้อมเสมือนของคุณ |
| `ModuleNotFoundError: No module named 'uvicorn'` | ยังไม่ได้ติดตั้งเซิร์ฟเวอร์ ASGI | เรียกใช้ `pip install uvicorn` ในสภาพแวดล้อมเสมือนของคุณ |
| `OSError: Missing environment variable(s): LLM_API_KEY` | ไม่พบตัวแปรสภาพแวดล้อม | ตรวจสอบว่าไฟล์ `.env` ของคุณมี `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL`และอยู่ในโฟลเดอร์เดียวกับ `api.py` |
| `Address already in use` | พอร์ต 5000 ไม่ว่าง | หยุดกระบวนการอื่นที่ใช้พอร์ต 5000 หรือเปลี่ยนพอร์ต |
| `ValidationError` | ข้อมูลคำขอไม่ตรงกับโมเดล Pydantic | ตรวจสอบว่ารูปแบบคำขอของคุณตรงกับสคีมาที่คาดไว้ |
| `HTTPException 422` | ไม่สามารถประมวลผลเอนทิตีได้ | การตรวจสอบคำขอล้มเหลว ตรวจสอบ `/docs` ว่ารูปแบบถูกต้อง |
| `OpenAI API error` | การยืนยันตัวตนกับบริการ AI ล้มเหลว | ตรวจสอบ `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` ให้ตรงกับผู้ให้บริการของคุณ (สำหรับ Microsoft Foundry `LLM_MODEL` คือชื่อการติดตั้งใช้งานของคุณ) |

#### แนวทางปฏิบัติที่ดีสำหรับการพัฒนา

**การโหลดซ้ำทันที**: FastAPI กับ Uvicorn จะโหลดแอปพลิเคชันใหม่โดยอัตโนมัติเมื่อคุณบันทึกการเปลี่ยนแปลงในไฟล์ Python ซึ่งหมายความว่าคุณสามารถแก้ไขโค้ดและทดสอบได้ทันทีโดยไม่ต้องเริ่มระบบใหม่ด้วยตนเอง

```python
# Enable hot reloading explicitly
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="127.0.0.1", port=5000, reload=True)
```

**การบันทึกเหตุการณ์ระหว่างพัฒนา**: หากต้องการตรวจสอบว่าคุณไปถึงขั้นตอนใดแล้ว ให้เพิ่มรายการบันทึกลงในตัวจัดการ `/hello` ที่มีอยู่ บันทึกเหตุการณ์แทนข้อความของผู้ใช้ การตอบกลับจากโมเดล หรือคีย์ API

```python
logger.info("Chat request validated")
```

### การกำหนดค่าสำหรับ GitHub Codespaces: พัฒนาบนคลาวด์ได้ง่ายๆ

GitHub Codespaces เปรียบเสมือนมีคอมพิวเตอร์สำหรับพัฒนาประสิทธิภาพสูงอยู่บนคลาวด์ ซึ่งคุณเข้าถึงได้จากเบราว์เซอร์ใดก็ได้ หากคุณทำงานใน Codespaces ยังมีขั้นตอนเพิ่มเติมเล็กน้อยเพื่อให้ frontend เข้าถึง backend ของคุณได้

#### ทำความเข้าใจเครือข่ายของ Codespaces

ในสภาพแวดล้อมการพัฒนาในเครื่อง ทุกอย่างทำงานบนคอมพิวเตอร์เครื่องเดียวกัน:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000` (หรือไฟล์://)

ใน Codespaces เซิร์ฟเวอร์ทำงานบนเครื่องระยะไกล ขณะที่เบราว์เซอร์ทำงานบนคอมพิวเตอร์ของคุณ การส่งต่อพอร์ตแบบส่วนตัวจะเชื่อมต่อทั้งสองเข้าด้วยกัน ตั้งค่าการมองเห็นพอร์ตเป็น **ส่วนตัว**: ตัวอย่างนี้ไม่มีการลงชื่อเข้าใช้หรือขีดจำกัดค่าใช้จ่ายบน backend

#### การกำหนดค่า Codespaces ทีละขั้นตอน

**1. เริ่มเซิร์ฟเวอร์ทั้งสองภายใน codespace.** ทำตามขั้นตอนการตั้งค่า [backend](./solution/backend/python/README.md) ก่อน จากโฟลเดอร์นั้นและเมื่อเปิดใช้สภาพแวดล้อมเสมือนแล้ว:
```bash
python api.py
```

เปิดเทอร์มินัลอีกหน้าต่างใน codespace แล้วให้บริการ [frontend](./solution/frontend/README.md) บนพอร์ต 3000

**2. เชื่อมต่อจากคอมพิวเตอร์ของคุณ.** ในเทอร์มินัล **บนคอมพิวเตอร์ของคุณเอง**, ลงชื่อเข้าใช้ GitHub CLI (`gh auth login`)จากนั้นเรียกใช้คำสั่งต่อไปนี้ หากมีข้อความแจ้ง ให้เลือก codespace เดียวกันและปล่อยให้คำสั่งทำงานต่อไป:

```bash
gh codespace ports forward 5000:5000 3000:3000
```

คำสั่ง [forward](https://cli.github.com/manual/gh_codespace_ports_forward) จะผูกกับ loopback เป็นค่าเริ่มต้น เปิด `http://localhost:3000` บนคอมพิวเตอร์ของคุณ frontend สามารถใช้ที่อยู่ backend ที่มีอยู่ได้ `http://localhost:5000` โดยไม่ต้องเผยแพร่พอร์ตใดๆ

#### ทดสอบการตั้งค่า Codespace

**1. ทดสอบ backend โดยตรง**:
เปิด `http://localhost:5000/health` ในแท็บเบราว์เซอร์ใหม่ คุณควรเห็น:
```json
{"status":"healthy","service":"ai-chat-api"}
```

**2. ทดสอบด้วยเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์**:
```javascript
// Open browser console and test your API
fetch('http://localhost:5000/hello', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message: 'Hello from Codespaces!'})
})
.then(response => response.json())
.then(data => console.log(data));
```

#### Codespaces เทียบกับการพัฒนาในเครื่อง

| หัวข้อ | การพัฒนาในเครื่อง | GitHub Codespaces |
|--------|-------------------|-------------------|
| **การพึ่งพา** | ติดตั้งในสภาพแวดล้อมเสมือน | ติดตั้งในสภาพแวดล้อมเสมือนภายใน codespace |
| **ที่อยู่ backend ในเบราว์เซอร์ของคุณ** | `http://localhost:5000` | `http://localhost:5000` ขณะที่การส่งต่อแบบส่วนตัวยังทำงานอยู่ |
| **ตำแหน่งที่เก็บการแก้ไข** | ไดเรกทอรีทำงานในเครื่องของคุณ | ใน codespace จนกว่าคุณจะคอมมิตและพุชการแก้ไข |
| **การพึ่งพาอินเทอร์เน็ต** | เฉพาะการเรียกใช้ API ของ AI | จำเป็นสำหรับทุกอย่าง |

#### เคล็ดลับการพัฒนาใน Codespace

**ตัวแปรสภาพแวดล้อมใน Codespaces**:
ไฟล์ `.env` ของคุณใช้งานใน Codespaces ได้เหมือนเดิม แต่คุณยังตั้งค่าตัวแปรสภาพแวดล้อมได้โดยตรงใน Codespace ด้วย:

```bash
# Set environment variables for the current session
export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
export LLM_API_KEY="your_api_key_here"
export LLM_MODEL="gpt-5-mini"

```

**การจัดการพอร์ต**:
- Codespaces ตรวจจับโดยอัตโนมัติเมื่อแอปพลิเคชันของคุณเริ่มรอรับการเชื่อมต่อบนพอร์ต
- คุณสามารถส่งต่อหลายพอร์ตพร้อมกันได้ (ซึ่งมีประโยชน์หากคุณเพิ่มฐานข้อมูลในภายหลัง)
- พอร์ตจะยังเข้าถึงได้ตราบใดที่ Codespace ของคุณทำงานอยู่

**เวิร์กโฟลว์การพัฒนา**:
1. แก้ไขโค้ดใน VS Code
2. FastAPI โหลดซ้ำโดยอัตโนมัติ (ด้วยโหมด reload ของ Uvicorn)
3. ทดสอบการเปลี่ยนแปลงผ่านพอร์ตส่วนตัวในเครื่อง
4. คอมมิตและพุชเมื่อพร้อม

เมื่อเสร็จแล้ว ให้หยุดการส่งต่อด้วย Ctrl+C ในเทอร์มินัลภายในเครื่อง

## สร้างส่วนติดต่อแชตของ Frontend: จุดที่มนุษย์พบกับ AI

ตอนนี้เราจะสร้างส่วนติดต่อผู้ใช้ ซึ่งเป็นส่วนที่กำหนดว่าผู้คนจะโต้ตอบกับผู้ช่วย AI ของคุณอย่างไร เช่นเดียวกับการออกแบบส่วนติดต่อของ iPhone รุ่นแรก เรามุ่งเน้นทำให้เทคโนโลยีที่ซับซ้อนใช้งานได้อย่างเป็นธรรมชาติและเข้าใจง่าย

### ทำความเข้าใจสถาปัตยกรรม Frontend สมัยใหม่

ส่วนติดต่อแชตของเราจะเป็นสิ่งที่เรียกว่า “แอปพลิเคชันหน้าเดียว” หรือ SPA แทนที่จะใช้วิธีแบบเดิมที่ทุกครั้งเมื่อคลิกจะโหลดหน้าใหม่ แอปของเราจะอัปเดตอย่างราบรื่นและฉับไว:

**เว็บไซต์แบบเดิม**: เหมือนอ่านหนังสือจริง คุณพลิกไปยังหน้าใหม่ทั้งหมด
**แอปแชตของเรา**: เหมือนใช้โทรศัพท์ ทุกอย่างลื่นไหลและอัปเดตอย่างต่อเนื่อง

```mermaid
graph TD
    A[User Types Message] --> B[JavaScript Captures Input]
    B --> C[Validate & Format Data]
    C --> D[Send to Backend API]
    D --> E[Display Loading State]
    E --> F[Receive AI Response]
    F --> G[Update Chat Interface]
    G --> H[Ready for Next Message]
```

```mermaid
classDiagram
    class ChatApp {
        +messages: HTMLElement
        +form: HTMLElement
        +input: HTMLElement
        +sendButton: HTMLElement
        +BASE_URL: string
        +API_ENDPOINT: string
        
        +constructor()
        +initializeEventListeners()
        +handleSubmit(event)
        +callAPI(message)
        +appendMessage(text, role)
        +escapeHtml(text)
        +scrollToBottom()
        +setLoading(isLoading)
    }
    
    ChatApp --> DOM : manipulates
    ChatApp --> FastAPI : sends requests
```

### สามเสาหลักของการพัฒนา Frontend

แอปพลิเคชัน frontend ทุกชนิด ตั้งแต่เว็บไซต์เรียบง่ายไปจนถึงแอปซับซ้อนอย่าง Discord หรือ Slack ล้วนสร้างขึ้นจากเทคโนโลยีหลักสามอย่าง ลองนึกว่าสิ่งเหล่านี้คือรากฐานของทุกสิ่งที่คุณเห็นและโต้ตอบด้วยบนเว็บ:

**HTML (โครงสร้าง)**: นี่คือรากฐานของคุณ
- กำหนดว่ามีองค์ประกอบใดบ้าง (ปุ่ม พื้นที่ข้อความ คอนเทนเนอร์)
- กำหนดความหมายให้เนื้อหา (นี่คือส่วนหัว นี่คือฟอร์ม เป็นต้น)
- สร้างโครงสร้างพื้นฐานที่ทุกอย่างต่อยอดจากมัน

**CSS (การนำเสนอ)**: นี่คือนักออกแบบตกแต่งภายในของคุณ
- ทำให้ทุกอย่างดูสวยงาม (สี แบบอักษร เค้าโครง)
- จัดการขนาดหน้าจอที่แตกต่างกัน (โทรศัพท์ แล็ปท็อป หรือแท็บเล็ต)
- สร้างภาพเคลื่อนไหวที่ลื่นไหลและการตอบสนองทางภาพ

**JavaScript (พฤติกรรม)**: นี่คือสมองของคุณ
- ตอบสนองต่อสิ่งที่ผู้ใช้ทำ (การคลิก การพิมพ์ การเลื่อน)
- สื่อสารกับ backend และอัปเดตหน้าเว็บ
- ทำให้ทุกอย่างโต้ตอบได้และเปลี่ยนแปลงตามสถานการณ์

**ลองนึกถึงสิ่งนี้เหมือนการออกแบบสถาปัตยกรรม:**
- **HTML**: แบบแปลนโครงสร้าง (กำหนดพื้นที่และความสัมพันธ์)
- **CSS**: การออกแบบด้านสุนทรียะและสภาพแวดล้อม (รูปแบบภาพและประสบการณ์ผู้ใช้)
- **JavaScript**: ระบบกลไก (ฟังก์ชันการทำงานและการโต้ตอบ)

### เหตุใดสถาปัตยกรรม JavaScript สมัยใหม่จึงสำคัญ

แอปแชตของเราจะใช้รูปแบบ JavaScript สมัยใหม่ที่คุณจะพบในแอปพลิเคชันระดับมืออาชีพ การทำความเข้าใจแนวคิดเหล่านี้จะช่วยคุณเมื่อเติบโตเป็นนักพัฒนา:

**สถาปัตยกรรมแบบคลาส**: เราจะจัดระเบียบโค้ดเป็นคลาส ซึ่งเปรียบเสมือนการสร้างพิมพ์เขียวสำหรับออบเจ็กต์
**Async/Await**: วิธีสมัยใหม่ในการจัดการการทำงานที่ต้องใช้เวลา (เช่น การเรียกใช้ API)
**การเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์**: แอปของเราตอบสนองต่อการกระทำของผู้ใช้ (การคลิก การกดปุ่ม) แทนที่จะทำงานวนซ้ำไปเรื่อยๆ
**การจัดการ DOM**: อัปเดตเนื้อหาหน้าเว็บแบบไดนามิกตามการโต้ตอบของผู้ใช้และการตอบกลับจาก API

### การตั้งค่าโครงสร้างโปรเจกต์

สร้างไดเรกทอรี frontend ตามโครงสร้างที่จัดระเบียบไว้นี้:

```text
frontend/
├── index.html      # Main HTML structure
├── app.js          # JavaScript functionality
└── styles.css      # Visual styling
```

**ทำความเข้าใจสถาปัตยกรรม:**
- **แยก** ข้อกังวลระหว่างโครงสร้าง (HTML)พฤติกรรม (JavaScript)และการนำเสนอ (CSS)
- **รักษา** โครงสร้างไฟล์ที่เรียบง่ายและนำทางหรือแก้ไขได้สะดวก
- **ปฏิบัติตาม** แนวทางปฏิบัติที่ดีในการพัฒนาเว็บเพื่อการจัดระเบียบและการบำรุงรักษา

### สร้างรากฐาน HTML: โครงสร้างเชิงความหมายเพื่อการเข้าถึง

มาเริ่มกันที่โครงสร้าง HTML การพัฒนาเว็บสมัยใหม่ให้ความสำคัญกับ “HTML เชิงความหมาย” โดยใช้องค์ประกอบ HTML ที่บอกจุดประสงค์ได้อย่างชัดเจน ไม่ใช่แค่รูปลักษณ์ ทำให้โปรแกรมอ่านหน้าจอ เครื่องมือค้นหา และเครื่องมืออื่น ๆ เข้าถึงแอปพลิเคชันของคุณได้

**เหตุใด HTML เชิงความหมายจึงสำคัญ**: ลองนึกภาพว่าคุณกำลังอธิบายแอปแชตทางโทรศัพท์ คุณอาจพูดว่า “มีส่วนหัวที่มีชื่อเรื่อง พื้นที่หลักที่แสดงบทสนทนา และแบบฟอร์มด้านล่างสำหรับพิมพ์ข้อความ” HTML เชิงความหมายใช้องค์ประกอบที่ตรงกับคำอธิบายตามธรรมชาตินี้

สร้าง `index.html` ด้วยมาร์กอัปที่จัดโครงสร้างไว้อย่างรอบคอบนี้:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Chat Assistant</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="chat-container">
        <header class="chat-header">
            <h1>AI Chat Assistant</h1>
            <p>Ask me anything!</p>
        </header>
        
        <main class="chat-messages" id="messages" role="log" aria-live="polite">
            <!-- Messages will be dynamically added here -->
        </main>
        
        <form class="chat-form" id="chatForm">
            <div class="input-group">
                <input 
                    type="text" 
                    id="messageInput" 
                    placeholder="Type your message here..." 
                    required
                    aria-label="Chat message input"
                >
                <button type="submit" id="sendBtn" aria-label="Send message">
                    Send
                </button>
            </div>
        </form>
    </div>
    <script src="app.js"></script>
</body>
</html>
```

**ทำความเข้าใจองค์ประกอบ HTML แต่ละรายการและจุดประสงค์ขององค์ประกอบเหล่านั้น:**

#### โครงสร้างเอกสาร
- **`<!DOCTYPE html>`**: แจ้งให้เบราว์เซอร์ทราบว่านี่คือ HTML5 สมัยใหม่
- **`<html lang="en">`**: ระบุภาษาของหน้าเว็บสำหรับโปรแกรมอ่านหน้าจอและเครื่องมือแปลภาษา
- **`<meta charset="UTF-8">`**: กำหนดการเข้ารหัสอักขระที่เหมาะสมสำหรับข้อความนานาชาติ
- **`<meta name="viewport"...>`**: ทำให้หน้าเว็บรองรับอุปกรณ์เคลื่อนที่ โดยควบคุมการซูมและมาตราส่วน

#### องค์ประกอบเชิงความหมาย
- **`<header>`**: ระบุส่วนบนสุดที่มีชื่อเรื่องและคำอธิบายได้อย่างชัดเจน
- **`<main>`**: กำหนดพื้นที่เนื้อหาหลัก (ที่ใช้แสดงบทสนทนา)
- **`<form>`**: เหมาะสมตามหลักความหมายสำหรับการป้อนข้อมูลของผู้ใช้ และช่วยให้ใช้แป้นพิมพ์นำทางได้อย่างเหมาะสม

#### คุณลักษณะด้านการเข้าถึง
- **`role="log"`**: แจ้งโปรแกรมอ่านหน้าจอว่าพื้นที่นี้เป็นบันทึกข้อความตามลำดับเวลา
- **`aria-live="polite"`**: ประกาศข้อความใหม่ให้โปรแกรมอ่านหน้าจอทราบโดยไม่ขัดจังหวะ
- **`aria-label`**: ระบุป้ายกำกับที่สื่อความหมายให้กับตัวควบคุมในแบบฟอร์ม
- **`required`**: เบราว์เซอร์ตรวจสอบว่าผู้ใช้ป้อนข้อความก่อนส่ง

#### การผสาน CSS และ JavaScript
- **`class` แอตทริบิวต์**: เป็นจุดเชื่อมสำหรับจัดรูปแบบด้วย CSS (เช่น `chat-container`, `input-group`)
- **`id` แอตทริบิวต์**: ช่วยให้ JavaScript ค้นหาและจัดการองค์ประกอบที่ระบุได้
- **ตำแหน่งสคริปต์**: โหลดไฟล์ JavaScript ไว้ท้ายสุด เพื่อให้ HTML โหลดก่อน

**เหตุใดโครงสร้างนี้จึงใช้ได้ผล:**
- **ลำดับที่เป็นเหตุเป็นผล**: ส่วนหัว → เนื้อหาหลัก → แบบฟอร์มป้อนข้อมูล สอดคล้องกับลำดับการอ่านตามธรรมชาติ
- **รองรับการใช้แป้นพิมพ์**: ผู้ใช้สามารถกด Tab ผ่านองค์ประกอบแบบโต้ตอบทั้งหมดได้
- **เป็นมิตรต่อโปรแกรมอ่านหน้าจอ**: มีจุดอ้างอิงและคำอธิบายที่ชัดเจนสำหรับผู้พิการทางสายตา
- **รองรับอุปกรณ์เคลื่อนที่**: เมตาแท็ก viewport ช่วยให้การออกแบบปรับตามหน้าจอได้
- **การปรับปรุงแบบค่อยเป็นค่อยไป**: ยังทำงานได้แม้โหลด CSS หรือ JavaScript ไม่สำเร็จ

### เพิ่ม JavaScript แบบโต้ตอบ: ตรรกะของเว็บแอปพลิเคชันสมัยใหม่

ต่อไปเรามาสร้าง JavaScript ที่ทำให้ส่วนติดต่อแชตของเรามีชีวิตชีวากัน เราจะใช้รูปแบบ JavaScript สมัยใหม่ที่คุณจะพบในการพัฒนาเว็บระดับมืออาชีพ รวมถึงคลาส ES6, async/await และการเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์

#### ทำความเข้าใจสถาปัตยกรรม JavaScript สมัยใหม่

แทนที่จะเขียนโค้ดแบบลำดับขั้นตอน (ซึ่งเป็นชุดฟังก์ชันที่ทำงานตามลำดับ)เราจะสร้าง **สถาปัตยกรรมที่ใช้คลาสเป็นพื้นฐาน**. ลองนึกถึงคลาสว่าเป็นพิมพ์เขียวสำหรับสร้างออบเจ็กต์ เช่นเดียวกับที่สถาปนิกใช้พิมพ์เขียวสร้างบ้านหลายหลังได้

**เหตุใดจึงใช้คลาสกับเว็บแอปพลิเคชัน?**
- **การจัดระเบียบ**: จัดกลุ่มฟังก์ชันการทำงานที่เกี่ยวข้องไว้ด้วยกัน
- **การนำกลับมาใช้ซ้ำ**: คุณสามารถสร้างอินสแตนซ์แชตหลายชุดในหน้าเดียวกันได้
- **การบำรุงรักษา**: แก้ไขข้อบกพร่องและปรับเปลี่ยนคุณลักษณะเฉพาะได้ง่ายขึ้น
- **มาตรฐานระดับมืออาชีพ**: รูปแบบนี้ใช้ในเฟรมเวิร์กอย่าง React, Vue และ Angular

สร้าง `app.js` ด้วย JavaScript สมัยใหม่ที่จัดโครงสร้างไว้อย่างดีนี้:

```javascript
// app.js - Modern chat application logic

class ChatApp {
    constructor() {
        // Get references to DOM elements we'll need to manipulate
        this.messages = document.getElementById("messages");
        this.form = document.getElementById("chatForm");
        this.input = document.getElementById("messageInput");
        this.sendButton = document.getElementById("sendBtn");
        
        // Configure your backend URL here
        this.BASE_URL = "http://localhost:5000"; // Update this for your environment
        this.API_ENDPOINT = `${this.BASE_URL}/hello`;
        
        // Set up event listeners when the chat app is created
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Listen for form submission (when user clicks Send or presses Enter)
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        
        // Also listen for Enter key in the input field (better UX)
        this.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                this.handleSubmit(e);
            }
        });
    }
    
    async handleSubmit(event) {
        event.preventDefault(); // Prevent form from refreshing the page
        
        const messageText = this.input.value.trim();
        if (!messageText) return; // Don't send empty messages
        
        // Provide user feedback that something is happening
        this.setLoading(true);
        
        // Add user message to chat immediately (optimistic UI)
        this.appendMessage(messageText, "user");
        
        // Clear input field so user can type next message
        this.input.value = '';
        
        try {
            // Call the AI API and wait for response
            const reply = await this.callAPI(messageText);
            
            // Add AI response to chat
            this.appendMessage(reply, "assistant");
        } catch (error) {
            console.error('API Error:', error);
            this.appendMessage("Sorry, I'm having trouble connecting right now. Please try again.", "error");
        } finally {
            // Re-enable the interface regardless of success or failure
            this.setLoading(false);
        }
    }
    
    async callAPI(message) {
        const response = await fetch(this.API_ENDPOINT, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data.response;
    }
    
    appendMessage(text, role) {
        const messageElement = document.createElement("div");
        messageElement.className = `message ${role}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <span class="message-text">${this.escapeHtml(text)}</span>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        this.messages.appendChild(messageElement);
        this.scrollToBottom();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    setLoading(isLoading) {
        this.sendButton.disabled = isLoading;
        this.input.disabled = isLoading;
        this.sendButton.textContent = isLoading ? "Sending..." : "Send";
    }
}

// Initialize the chat application when the page loads
document.addEventListener("DOMContentLoaded", () => {
    new ChatApp();
});
```

#### ทำความเข้าใจแนวคิด JavaScript แต่ละข้อ

**โครงสร้างคลาส ES6**:
```javascript
class ChatApp {
    constructor() {
        // This runs when you create a new ChatApp instance
        // It's like the "setup" function for your chat
    }
    
    methodName() {
        // Methods are functions that belong to the class
        // They can access class properties using "this"
    }
}
```

**รูปแบบ/Async/Await**:
```javascript
// Old way (callback hell):
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Modern way (async/await):
try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
} catch (error) {
    console.error(error);
}
```

**การเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์**:
แทนที่จะคอยตรวจสอบตลอดเวลาว่ามีบางอย่างเกิดขึ้นหรือไม่ เราจะ “รอรับฟัง” เหตุการณ์:
```javascript
// When form is submitted, run handleSubmit
this.form.addEventListener("submit", (e) => this.handleSubmit(e));

// When Enter key is pressed, also run handleSubmit
this.input.addEventListener("keypress", (e) => { /* ... */ });
```

**การจัดการ DOM**:
```javascript
// Create new elements
const messageElement = document.createElement("div");

// Modify their properties
messageElement.className = "message user";
messageElement.innerHTML = "Hello world!";

// Add to the page
this.messages.appendChild(messageElement);
```

#### ความปลอดภัยและแนวทางปฏิบัติที่ดี

**การป้องกัน XSS**:
```javascript
escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // This automatically escapes HTML
    return div.innerHTML;
}
```

**เหตุใดเรื่องนี้จึงสำคัญ**: หากผู้ใช้พิมพ์ `<script>alert('hack')</script>`ฟังก์ชันนี้จะทำให้ข้อความแสดงเป็นข้อความธรรมดา แทนที่จะทำงานเป็นโค้ด

**การจัดการข้อผิดพลาด**:
```javascript
try {
    const reply = await this.callAPI(messageText);
    this.appendMessage(reply, "assistant");
} catch (error) {
    // Show user-friendly error instead of breaking the app
    this.appendMessage("Sorry, I'm having trouble...", "error");
}
```

**ข้อควรคำนึงด้านประสบการณ์ผู้ใช้**:
- **ส่วนติดต่อผู้ใช้แบบตอบสนองทันที**: เพิ่มข้อความของผู้ใช้ทันที โดยไม่ต้องรอการตอบกลับจากเซิร์ฟเวอร์
- **สถานะกำลังโหลด**: ปิดใช้งานปุ่มและแสดง “กำลังส่ง...” ระหว่างรอ
- **เลื่อนอัตโนมัติ**: แสดงข้อความล่าสุดไว้เสมอ
- **การตรวจสอบข้อมูลที่ป้อน**: อย่าส่งข้อความเปล่า
- **แป้นพิมพ์ลัด**: กดปุ่ม Enter เพื่อส่งข้อความ (เหมือนแอปแชตจริง)

#### ทำความเข้าใจลำดับการทำงานของแอปพลิเคชัน

1. **โหลดหน้าเว็บ** → `DOMContentLoaded` เหตุการณ์ทำงาน → `new ChatApp()` ถูกสร้างขึ้น
2. **ตัวสร้างทำงาน** → รับการอ้างอิงองค์ประกอบ DOM → ตั้งค่าตัวรับฟังเหตุการณ์
3. **ผู้ใช้พิมพ์ข้อความ** → กด Enter หรือคลิก Send → `handleSubmit` ทำงาน
4. **handleSubmit** → ตรวจสอบข้อมูลที่ป้อน → แสดงสถานะกำลังโหลด → เรียก API
5. **API ตอบกลับ** → เพิ่มข้อความจาก AI ลงในแชต → เปิดใช้งานส่วนติดต่ออีกครั้ง
6. **พร้อมรับข้อความถัดไป** → ผู้ใช้สามารถสนทนาต่อได้

สถาปัตยกรรมนี้ขยายต่อได้ง่าย คุณสามารถเพิ่มคุณลักษณะต่าง ๆ เช่น การแก้ไขข้อความ การอัปโหลดไฟล์ หรือการสนทนาหลายชุดได้โดยไม่ต้องเขียนโครงสร้างหลักใหม่

### 🎯 ช่วงทบทวนการเรียนรู้: สถาปัตยกรรมฟรอนต์เอนด์สมัยใหม่

**ความเข้าใจด้านสถาปัตยกรรม**: คุณได้สร้างแอปพลิเคชันหน้าเดียวที่สมบูรณ์โดยใช้รูปแบบ JavaScript สมัยใหม่แล้ว ซึ่งเป็นการพัฒนาฟรอนต์เอนด์ในระดับมืออาชีพ

**แนวคิดสำคัญที่เชี่ยวชาญแล้ว**:
- **สถาปัตยกรรมคลาส ES6**: โครงสร้างโค้ดที่เป็นระเบียบและดูแลรักษาได้
- **รูปแบบ/Async/Await**: การเขียนโปรแกรมแบบอะซิงโครนัสสมัยใหม่
- **การเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์**: การออกแบบส่วนติดต่อผู้ใช้ที่ตอบสนองได้
- **แนวทางปฏิบัติที่ดีด้านความปลอดภัย**: การป้องกัน XSS และการตรวจสอบข้อมูลที่ป้อน

**ความเชื่อมโยงกับอุตสาหกรรม**: รูปแบบที่คุณได้เรียนรู้ (สถาปัตยกรรมที่ใช้คลาส การทำงานแบบอะซิงโครนัส การจัดการ DOM) เป็นรากฐานของเฟรมเวิร์กสมัยใหม่อย่าง React, Vue และ Angular คุณกำลังพัฒนาด้วยแนวคิดด้านสถาปัตยกรรมแบบเดียวกับที่ใช้ในแอปพลิเคชันจริง

**คำถามชวนคิด**: คุณจะต่อยอดแอปพลิเคชันแชตนี้ให้รองรับการสนทนาหลายรายการหรือการยืนยันตัวตนของผู้ใช้ได้อย่างไร ลองพิจารณาการเปลี่ยนแปลงด้านสถาปัตยกรรมที่จำเป็นและโครงสร้างคลาสที่จะพัฒนาต่อไป

### ตกแต่งส่วนติดต่อแชตของคุณ

ต่อไปเรามาสร้างส่วนติดต่อแชตที่ทันสมัยและดึงดูดสายตาด้วย CSS กัน การจัดรูปแบบที่ดีทำให้แอปพลิเคชันของคุณดูเป็นมืออาชีพและช่วยยกระดับประสบการณ์โดยรวมของผู้ใช้ เราจะใช้คุณลักษณะ CSS สมัยใหม่ เช่น Flexbox, CSS Grid และพร็อพเพอร์ตีแบบกำหนดเอง เพื่อการออกแบบที่ตอบสนองและเข้าถึงได้

สร้าง `styles.css` ด้วยสไตล์ที่ครอบคลุมเหล่านี้:

```css
/* styles.css - Modern chat interface styling */

:root {
    --primary-color: #2563eb;
    --secondary-color: #f1f5f9;
    --user-color: #3b82f6;
    --assistant-color: #6b7280;
    --error-color: #ef4444;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --border-radius: 12px;
    --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.chat-container {
    width: 100%;
    max-width: 800px;
    height: 600px;
    background: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.chat-header {
    background: var(--primary-color);
    color: white;
    padding: 20px;
    text-align: center;
}

.chat-header h1 {
    font-size: 1.5rem;
    margin-bottom: 5px;
}

.chat-header p {
    opacity: 0.9;
    font-size: 0.9rem;
}

.chat-messages {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: var(--secondary-color);
}

.message {
    display: flex;
    max-width: 80%;
    animation: slideIn 0.3s ease-out;
}

.message.user {
    align-self: flex-end;
}

.message.user .message-content {
    background: var(--user-color);
    color: white;
    border-radius: var(--border-radius) var(--border-radius) 4px var(--border-radius);
}

.message.assistant {
    align-self: flex-start;
}

.message.assistant .message-content {
    background: white;
    color: var(--text-primary);
    border-radius: var(--border-radius) var(--border-radius) var(--border-radius) 4px;
    border: 1px solid #e2e8f0;
}

.message.error .message-content {
    background: var(--error-color);
    color: white;
    border-radius: var(--border-radius);
}

.message-content {
    padding: 12px 16px;
    box-shadow: var(--shadow);
    position: relative;
}

.message-text {
    display: block;
    line-height: 1.5;
    word-wrap: break-word;
}

.message-time {
    display: block;
    font-size: 0.75rem;
    opacity: 0.7;
    margin-top: 5px;
}

.chat-form {
    padding: 20px;
    border-top: 1px solid #e2e8f0;
    background: white;
}

.input-group {
    display: flex;
    gap: 10px;
    align-items: center;
}

#messageInput {
    flex: 1;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: var(--border-radius);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s ease;
}

#messageInput:focus {
    border-color: var(--primary-color);
}

#messageInput:disabled {
    background: #f8fafc;
    opacity: 0.6;
    cursor: not-allowed;
}

#sendBtn {
    padding: 12px 24px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease;
    min-width: 80px;
}

#sendBtn:hover:not(:disabled) {
    background: #1d4ed8;
}

#sendBtn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
    body {
        padding: 10px;
    }
    
    .chat-container {
        height: calc(100vh - 20px);
        border-radius: 8px;
    }
    
    .message {
        max-width: 90%;
    }
    
    .input-group {
        flex-direction: column;
        gap: 10px;
    }
    
    #messageInput {
        width: 100%;
    }
    
    #sendBtn {
        width: 100%;
    }
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
    .message {
        animation: none;
    }
    
    * {
        transition: none !important;
    }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
    .chat-container {
        background: #1e293b;
        color: #f1f5f9;
    }
    
    .chat-messages {
        background: #0f172a;
    }
    
    .message.assistant .message-content {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
    
    .chat-form {
        background: #1e293b;
        border-color: #475569;
    }
    
    #messageInput {
        background: #334155;
        color: #f1f5f9;
        border-color: #475569;
    }
}
```

**ทำความเข้าใจสถาปัตยกรรม CSS:**
- **ใช้** พร็อพเพอร์ตี CSS แบบกำหนดเอง (หรือที่เรียกว่า variables) เพื่อให้ธีมสอดคล้องกันและดูแลรักษาได้ง่าย
- **นำ** เลย์เอาต์ Flexbox มาใช้เพื่อการออกแบบที่ตอบสนองและการจัดวางที่เหมาะสม
- **มี** ภาพเคลื่อนไหวที่นุ่มนวลสำหรับการแสดงข้อความโดยไม่รบกวนผู้ใช้
- **ช่วยให้** แยกความแตกต่างทางภาพระหว่างข้อความของผู้ใช้ คำตอบจาก AI และสถานะข้อผิดพลาด
- **รองรับ** การออกแบบที่ตอบสนอง ซึ่งใช้งานได้ทั้งบนเดสก์ท็อปและอุปกรณ์เคลื่อนที่
- **คำนึงถึง** การเข้าถึง โดยรองรับการตั้งค่าลดการเคลื่อนไหวและอัตราส่วนคอนทราสต์ที่เหมาะสม
- **รองรับ** โหมดมืดตามการตั้งค่าระบบของผู้ใช้

### กำหนดค่า URL แบ็กเอนด์ของคุณ

หากทำตามบทเรียนแบบใช้คลาส ให้กำหนดที่อยู่แบ็กเอนด์ในตัวสร้าง:

```javascript
this.BASE_URL = "http://localhost:5000";
```

**ระบุ URL แบ็กเอนด์ของคุณ:**
- **การพัฒนาในเครื่อง**: ใช้ `http://localhost:5000` หากรันทั้งฟรอนต์เอนด์และแบ็กเอนด์ในเครื่อง
- **Codespaces**: การส่งต่อพอร์ตส่วนตัวด้านบนใช้ที่อยู่เดียวกัน ส่วน [ฟรอนต์เอนด์ที่ให้มา](../../../9-chat-project/solution/frontend/app.js) ใช้ `const BASE_URL` แทนพร็อพเพอร์ตีของคลาส โดยค่าเริ่มต้นตรงกันอยู่แล้ว
- **สภาพแวดล้อมใช้งานจริง**: เปลี่ยนเป็นโดเมนจริงของคุณเมื่อนำไปใช้งานบนบริการโฮสติ้ง

> 💡 **เคล็ดลับการทดสอบ**: คุณสามารถทดสอบแบ็กเอนด์โดยตรงได้โดยไปที่ URL รากในเบราว์เซอร์ ควรเห็นข้อความต้อนรับจากเซิร์ฟเวอร์ FastAPI ของคุณ



## การทดสอบและการนำไปใช้งาน

ตอนนี้คุณสร้างทั้งส่วนประกอบฟรอนต์เอนด์และแบ็กเอนด์แล้ว มาทดสอบว่าทุกอย่างทำงานร่วมกันได้ และสำรวจตัวเลือกการนำไปใช้งานเพื่อแบ่งปันผู้ช่วยแชตของคุณกับผู้อื่นกัน

### ขั้นตอนการทดสอบในเครื่อง

ทำตามขั้นตอนเหล่านี้เพื่อทดสอบแอปพลิเคชันทั้งหมดของคุณ:

```mermaid
graph TD
    A[Start Backend Server] --> B[Configure Environment Variables]
    B --> C[Test API Endpoints]
    C --> D[Open Frontend in Browser]
    D --> E[Test Chat Functionality]
    E --> F[Debug Any Issues]
```

**ขั้นตอนการทดสอบทีละขั้น:**

1. **เริ่มเซิร์ฟเวอร์แบ็กเอนด์ของคุณ**:
   ```bash
   cd 9-chat-project/solution/backend/python
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   python api.py
   ```

2. **ตรวจสอบว่า API ทำงาน**:
   - เปิด `http://localhost:5000` ในเบราว์เซอร์ของคุณ
   - คุณควรเห็นข้อความต้อนรับจากเซิร์ฟเวอร์ FastAPI ของคุณ

3. **เปิดฟรอนต์เอนด์ของคุณ**:
   - ไปยังไดเรกทอรีฟรอนต์เอนด์ของคุณ
   - เปิด `index.html` ในเว็บเบราว์เซอร์
   - หรือใช้ส่วนขยาย Live Server ของ VS Code เพื่อประสบการณ์การพัฒนาที่ดียิ่งขึ้น

4. **ทดสอบฟังก์ชันแชต**:
   - พิมพ์ข้อความในช่องป้อนข้อมูล
   - คลิก “Send” หรือกด Enter
   - ตรวจสอบว่า AI ตอบกลับอย่างเหมาะสม
   - ตรวจสอบคอนโซลของเบราว์เซอร์ว่ามีข้อผิดพลาด JavaScript หรือไม่

### การแก้ไขปัญหาที่พบบ่อย

| ปัญหา | อาการ | วิธีแก้ไข |
|---------|----------|----------|
| **ข้อผิดพลาด CORS** | ฟรอนต์เอนด์เชื่อมต่อแบ็กเอนด์ไม่ได้ | ตรวจสอบว่ากำหนดค่า CORSMiddleware ของ FastAPI อย่างถูกต้อง |
| **ข้อผิดพลาด API Key** | ได้รับการตอบกลับ 401 Unauthorized | ตรวจสอบ `LLM_API_KEY` ตัวแปรสภาพแวดล้อมของคุณ |
| **การปฏิเสธการเชื่อมต่อ** | เกิดข้อผิดพลาดเครือข่ายในฟรอนต์เอนด์ | ตรวจสอบ URL แบ็กเอนด์และยืนยันว่าเซิร์ฟเวอร์ FastAPI กำลังทำงาน |
| **ไม่มีการตอบกลับจาก AI** | ได้รับการตอบกลับว่างเปล่าหรือเป็นข้อผิดพลาด | ตรวจสอบบันทึกของแบ็กเอนด์ว่ามีปัญหาเรื่องโควตา API หรือการยืนยันตัวตนหรือไม่ |

**ขั้นตอนการดีบักที่พบบ่อย:**
- **ตรวจสอบ** คอนโซล Developer Tools ของเบราว์เซอร์ว่ามีข้อผิดพลาด JavaScript หรือไม่
- **ตรวจสอบว่า** แท็บ Network แสดงคำขอและการตอบกลับ API ที่สำเร็จ
- **ตรวจดู** ผลลัพธ์ในเทอร์มินัลแบ็กเอนด์ว่ามีข้อผิดพลาด Python หรือปัญหา API หรือไม่
- **ยืนยันว่า** โหลดตัวแปรสภาพแวดล้อมได้ถูกต้องและเข้าถึงได้

## 📈 เส้นทางสู่ความเชี่ยวชาญด้านการพัฒนาแอปพลิเคชัน AI ของคุณ

```mermaid
timeline
    title Complete AI Application Development Journey
    
    section AI Foundations
        Understanding Generative AI
            : Grasp pattern recognition concepts
            : Master AI parameter control
            : Learn prompt engineering techniques
        
        AI Provider Integration
            : Navigate AI service platforms
            : Handle authentication securely
            : Optimize model parameters
    
    section Backend Development
        Python API Architecture
            : Build FastAPI applications
            : Implement async operations
            : Create secure endpoints
        
        AI Service Integration
            : Connect to external AI APIs
            : Handle rate limiting
            : Implement error boundaries
    
    section Frontend Mastery
        Modern JavaScript Patterns
            : Master ES6 class architecture
            : Implement async/await flows
            : Build responsive interfaces
        
        Real-time User Experience
            : Create dynamic chat interfaces
            : Handle loading states
            : Optimize user interactions
    
    section Production Readiness
        Security & Performance
            : Implement secure token management
            : Prevent XSS vulnerabilities
            : Optimize API performance
        
        Professional Deployment
            : Build scalable architectures
            : Create maintainable code
            : Document development processes
```

**🎓 ก้าวสู่การสำเร็จการศึกษา**: คุณสร้างแอปพลิเคชันที่ขับเคลื่อนด้วย AI ได้อย่างสมบูรณ์ โดยใช้เทคโนโลยีและรูปแบบสถาปัตยกรรมเดียวกับที่ขับเคลื่อนผู้ช่วย AI สมัยใหม่ได้สำเร็จ ทักษะเหล่านี้เป็นจุดบรรจบระหว่างการพัฒนาเว็บแบบดั้งเดิมกับการผสาน AI ล้ำสมัย

**🔄 ความสามารถระดับถัดไป**:
- พร้อมสำรวจเฟรมเวิร์ก AI ขั้นสูง (LangChain, LangGraph)
- พร้อมสร้างแอปพลิเคชัน AI แบบหลายสื่อ (ข้อความ รูปภาพ เสียง)
- พร้อมติดตั้งฐานข้อมูลเวกเตอร์และระบบค้นคืนข้อมูล
- มีพื้นฐานพร้อมสำหรับแมชชีนเลิร์นนิงและการปรับแต่งโมเดล AI

## ความท้าทาย GitHub Copilot Agent 🚀

ใช้โหมด Agent เพื่อทำภารกิจต่อไปนี้ให้สำเร็จ:

**คำอธิบาย:** เพิ่มประวัติการสนทนาและการบันทึกข้อความให้กับผู้ช่วยแชต ความท้าทายนี้จะช่วยให้คุณเข้าใจวิธีจัดการสถานะในแอปพลิเคชันแชตและติดตั้งการจัดเก็บข้อมูลเพื่อประสบการณ์ผู้ใช้ที่ดียิ่งขึ้น

**พรอมต์:** แก้ไขแอปพลิเคชันแชตให้มีประวัติการสนทนาที่คงอยู่ระหว่างเซสชัน เพิ่มฟังก์ชันบันทึกข้อความแชตลงใน local storage แสดงประวัติการสนทนาเมื่อโหลดหน้าเว็บ และเพิ่มปุ่ม “Clear History” นอกจากนี้ ให้เพิ่มตัวบ่งชี้การพิมพ์และเวลาของข้อความ เพื่อให้ประสบการณ์แชตสมจริงยิ่งขึ้น

เรียนรู้เพิ่มเติมเกี่ยวกับ [โหมด Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ได้ที่นี่

## งานที่มอบหมาย: สร้างผู้ช่วย AI ส่วนตัวของคุณ

ตอนนี้คุณจะสร้างผู้ช่วย AI ในแบบของคุณเอง แทนที่จะทำตามโค้ดในบทเรียนทุกบรรทัด นี่คือโอกาสให้คุณนำแนวคิดต่าง ๆ ไปใช้ พร้อมสร้างสิ่งที่สะท้อนความสนใจและกรณีใช้งานของคุณ

### ข้อกำหนดของโปรเจกต์

มาเตรียมโปรเจกต์ของคุณด้วยโครงสร้างที่สะอาดและเป็นระเบียบกัน:

```text
my-ai-assistant/
├── backend/
│   ├── api.py          # Your FastAPI server
│   ├── llm.py          # AI integration functions
│   ├── .env            # Your secrets (keep this safe!)
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── index.html      # Your chat interface
│   ├── app.js          # The JavaScript magic
│   └── styles.css      # Make it look amazing
└── README.md           # Tell the world about your creation
```

### งานหลักในการพัฒนา

**การพัฒนาแบ็กเอนด์:**
- **นำ** โค้ด FastAPI ของเราไปปรับให้เป็นแบบของคุณเอง
- **สร้าง** บุคลิก AI ที่มีเอกลักษณ์ เช่น ผู้ช่วยทำอาหารที่เป็นประโยชน์ เพื่อนคู่คิดด้านการเขียนเชิงสร้างสรรค์ หรือเพื่อนช่วยเรียน
- **เพิ่ม** การจัดการข้อผิดพลาดที่รัดกุม เพื่อให้แอปไม่หยุดทำงานเมื่อเกิดปัญหา
- **เขียน** เอกสารที่ชัดเจนสำหรับผู้ที่ต้องการทำความเข้าใจการทำงานของ API

**การพัฒนาฟรอนต์เอนด์:**
- **สร้าง** ส่วนติดต่อแชตที่ใช้งานง่ายและเป็นมิตร
- **เขียน** JavaScript ที่สะอาดและทันสมัย ซึ่งคุณภูมิใจนำไปให้ผู้พัฒนาคนอื่นดูได้
- **ออกแบบ** สไตล์เฉพาะตัวที่สะท้อนบุคลิกของ AI ของคุณ จะสนุกสนานและมีสีสัน หรือเรียบสะอาดและมินิมัลก็ได้ เลือกได้ตามใจ!
- **ตรวจสอบให้แน่ใจว่า** ใช้งานได้ดีทั้งบนโทรศัพท์และคอมพิวเตอร์

**ข้อกำหนดด้านการปรับแต่งเฉพาะตัว:**
- **เลือก** ชื่อและบุคลิกเฉพาะตัวให้ผู้ช่วย AI ของคุณ อาจเลือกสิ่งที่สะท้อนความสนใจหรือปัญหาที่คุณต้องการแก้ไข
- **ปรับแต่ง** การออกแบบภาพให้เข้ากับสไตล์ของผู้ช่วย
- **เขียน** ข้อความต้อนรับที่น่าสนใจ ชวนให้ผู้คนเริ่มสนทนา
- **ทดสอบ** ผู้ช่วยของคุณด้วยคำถามหลายประเภท เพื่อดูว่าตอบสนองอย่างไร

### ไอเดียสำหรับต่อยอด (ไม่บังคับ)

อยากยกระดับโปรเจกต์ของคุณอีกขั้นไหม? ลองดูไอเดียสนุก ๆ เหล่านี้:

| คุณลักษณะ | คำอธิบาย | ทักษะที่จะได้ฝึก |
|---------|-------------|------------------------|
| **ประวัติข้อความ** | จดจำบทสนทนาได้แม้รีเฟรชหน้าเว็บ | การใช้ localStorage และการจัดการ JSON |
| **ตัวบ่งชี้การพิมพ์** | แสดง “AI กำลังพิมพ์...” ระหว่างรอคำตอบ | ภาพเคลื่อนไหว CSS และการเขียนโปรแกรมแบบอะซิงโครนัส |
| **เวลาของข้อความ** | แสดงเวลาที่ส่งข้อความแต่ละรายการ | การจัดรูปแบบวันที่/และเวลา รวมถึงการออกแบบ UX |
| **ส่งออกแชต** | ให้ผู้ใช้ดาวน์โหลดบทสนทนาของตนได้ | การจัดการไฟล์และการส่งออกข้อมูล |
| **สลับธีม** | สลับระหว่างโหมดสว่าง/และโหมดมืด | ตัวแปร CSS และการตั้งค่าของผู้ใช้ |
| **การป้อนข้อมูลด้วยเสียง** | เพิ่มฟังก์ชันแปลงเสียงพูดเป็นข้อความ | Web APIs และการเข้าถึง |

### การทดสอบและเอกสารประกอบ

**การประกันคุณภาพ:**
- **ทดสอบ** แอปพลิเคชันของคุณด้วยข้อมูลนำเข้าหลากหลายรูปแบบและกรณีขอบ
- **ตรวจสอบ** ว่าการออกแบบที่รองรับการปรับตามขนาดหน้าจอทำงานได้บนหน้าจอหลายขนาด
- **ตรวจสอบ** การเข้าถึงด้วยการนำทางผ่านแป้นพิมพ์และโปรแกรมอ่านหน้าจอ
- **ตรวจสอบความถูกต้องของ** HTML และ CSS ว่าเป็นไปตามมาตรฐาน

**ข้อกำหนดด้านเอกสารประกอบ:**
- **เขียน** README.md ที่อธิบายโปรเจกต์และวิธีเรียกใช้งาน
- **ใส่** ภาพหน้าจอแสดงการทำงานของอินเทอร์เฟซแชต
- **บันทึก** ฟีเจอร์เฉพาะหรือการปรับแต่งใดๆ ที่คุณเพิ่ม
- **ระบุ** ขั้นตอนการตั้งค่าที่ชัดเจนสำหรับนักพัฒนาคนอื่นๆ

### แนวทางการส่งงาน

**สิ่งที่ต้องส่งในโปรเจกต์:**
1. โฟลเดอร์โปรเจกต์ที่สมบูรณ์พร้อมซอร์สโค้ดทั้งหมด
2. README.md พร้อมคำอธิบายโปรเจกต์และขั้นตอนการตั้งค่า
3. ภาพหน้าจอที่แสดงการทำงานของผู้ช่วยแชต
4. ข้อสะท้อนสั้นๆ เกี่ยวกับสิ่งที่คุณได้เรียนรู้และความท้าทายที่พบ

**เกณฑ์การประเมิน:**
- **การทำงาน**: ผู้ช่วยแชตทำงานได้ตามที่คาดหวังหรือไม่
- **คุณภาพโค้ด**: โค้ดจัดระเบียบดี มีคำอธิบาย และดูแลรักษาได้ง่ายหรือไม่
- **การออกแบบ**: อินเทอร์เฟซดูน่าสนใจและใช้งานง่ายหรือไม่
- **ความคิดสร้างสรรค์**: การนำไปใช้มีเอกลักษณ์และปรับให้เหมาะกับตนเองเพียงใด
- **เอกสารประกอบ**: ขั้นตอนการตั้งค่าชัดเจนและครบถ้วนหรือไม่

> 💡 **เคล็ดลับสู่ความสำเร็จ**: เริ่มจากข้อกำหนดพื้นฐานก่อน แล้วค่อยเพิ่มการปรับปรุงเมื่อทุกอย่างทำงานได้แล้ว มุ่งเน้นการสร้างประสบการณ์หลักที่สมบูรณ์ก่อนเพิ่มฟีเจอร์ขั้นสูง

## เฉลย

[เฉลย](./solution/README.md)

## โจทย์ท้าทายเพิ่มเติม

พร้อมยกระดับผู้ช่วย AI ของคุณแล้วหรือยัง ลองทำโจทย์ท้าทายขั้นสูงเหล่านี้เพื่อทำความเข้าใจการผสานรวม AI และการพัฒนาเว็บให้ลึกซึ้งยิ่งขึ้น

### ปรับแต่งบุคลิกภาพ

ความมหัศจรรย์ที่แท้จริงเกิดขึ้นเมื่อคุณมอบบุคลิกเฉพาะตัวให้ผู้ช่วย AI ลองใช้ system prompt แบบต่างๆ เพื่อสร้างผู้ช่วยเฉพาะทาง

**ตัวอย่างผู้ช่วยมืออาชีพ:**
```python
call_llm(message, "You are a professional business consultant with 20 years of experience. Provide structured, actionable advice with specific steps and considerations.")
```

**ตัวอย่างผู้ช่วยเขียนเชิงสร้างสรรค์:**
```python
call_llm(message, "You are an enthusiastic creative writing coach. Help users develop their storytelling skills with imaginative prompts and constructive feedback.")
```

**ตัวอย่างพี่เลี้ยงด้านเทคนิค:**
```python
call_llm(message, "You are a patient senior developer who explains complex programming concepts using simple analogies and practical examples.")
```

### การปรับปรุงส่วน Frontend

ปรับโฉมอินเทอร์เฟซแชตด้วยการปรับปรุงด้านภาพและการทำงานเหล่านี้

**ฟีเจอร์ CSS ขั้นสูง:**
- **เพิ่ม** แอนิเมชันและการเปลี่ยนข้อความที่ลื่นไหล
- **เพิ่ม** ดีไซน์กรอบข้อความแชตแบบกำหนดเองด้วยรูปทรงและการไล่ระดับสีใน CSS
- **สร้าง** แอนิเมชันแสดงการกำลังพิมพ์ขณะที่ AI กำลัง "คิด"
- **ออกแบบ** ปฏิกิริยาอีโมจิหรือระบบให้คะแนนข้อความ

**การปรับปรุง JavaScript:**
- **เพิ่ม** ปุ่มลัดแป้นพิมพ์ (Ctrl+Enter เพื่อส่ง, Escape เพื่อล้างช่องป้อนข้อมูล)
- **พัฒนา** ฟังก์ชันค้นหาและกรองข้อความ
- **สร้าง** ฟีเจอร์ส่งออกบทสนทนา (ดาวน์โหลดเป็นข้อความหรือ JSON)
- **เพิ่ม** บันทึกอัตโนมัติไปยัง localStorage เพื่อป้องกันข้อความสูญหาย

### การผสานรวม AI ขั้นสูง

**บุคลิก AI หลายรูปแบบ:**
- **สร้าง** เมนูแบบเลื่อนลงเพื่อสลับระหว่างบุคลิก AI ต่างๆ
- **บันทึก** บุคลิกที่ผู้ใช้ต้องการไว้ใน localStorage
- **พัฒนา** การสลับบริบทที่ช่วยให้บทสนทนาดำเนินต่อเนื่อง

**ฟีเจอร์การตอบกลับอัจฉริยะ:**
- **เพิ่ม** การรับรู้บริบทของบทสนทนา (AI จดจำข้อความก่อนหน้าได้)
- **พัฒนา** คำแนะนำอัจฉริยะตามหัวข้อของบทสนทนา
- **สร้าง** ปุ่มตอบกลับด่วนสำหรับคำถามที่พบบ่อย

> 🎯 **เป้าหมายการเรียนรู้**: โจทย์ท้าทายเพิ่มเติมเหล่านี้ช่วยให้คุณเข้าใจรูปแบบการพัฒนาเว็บขั้นสูงและเทคนิคการผสานรวม AI ที่ใช้ในแอปพลิเคชันจริง

## สรุปและขั้นตอนถัดไป

ยินดีด้วย! คุณสร้างผู้ช่วยแชตที่ขับเคลื่อนด้วย AI ได้ครบถ้วนตั้งแต่เริ่มต้น โปรเจกต์นี้ทำให้คุณได้ลงมือใช้เทคโนโลยีการพัฒนาเว็บสมัยใหม่และการผสานรวม AI ซึ่งเป็นทักษะที่มีคุณค่าเพิ่มขึ้นเรื่อยๆ ในแวดวงเทคโนโลยีปัจจุบัน

### สิ่งที่คุณทำสำเร็จ

ตลอดบทเรียนนี้ คุณได้ฝึกฝนเทคโนโลยีและแนวคิดสำคัญหลายอย่างจนชำนาญ

**การพัฒนา Backend:**
- **ผสานรวม** กับผู้ให้บริการโมเดล AI (Microsoft Foundry หรือ Ollama) เพื่อเพิ่มฟังก์ชัน AI
- **สร้าง** RESTful API โดยใช้ FastAPI พร้อมการจัดการข้อผิดพลาดอย่างเหมาะสม
- **นำมาใช้** การยืนยันตัวตนอย่างปลอดภัยโดยใช้ตัวแปรสภาพแวดล้อม
- **กำหนดค่า** CORS สำหรับคำขอข้ามแหล่งที่มาระหว่าง frontend และ backend

**การพัฒนา Frontend:**
- **สร้าง** อินเทอร์เฟซแชตที่รองรับหลายขนาดหน้าจอโดยใช้ HTML เชิงความหมาย
- **นำมาใช้** JavaScript สมัยใหม่ที่ใช้ async/await และสถาปัตยกรรมแบบคลาส
- **ออกแบบ** อินเทอร์เฟซผู้ใช้ที่น่าสนใจด้วย CSS Grid, Flexbox และแอนิเมชัน
- **เพิ่ม** ฟีเจอร์การเข้าถึงและหลักการออกแบบที่รองรับหลายขนาดหน้าจอ

**การผสานรวม Full-Stack:**
- **เชื่อมต่อ** frontend และ backend ผ่านการเรียกใช้ HTTP API
- **จัดการ** การโต้ตอบกับผู้ใช้แบบเรียลไทม์และการไหลของข้อมูลแบบอะซิงโครนัส
- **นำมาใช้** การจัดการข้อผิดพลาดและการแจ้งผลแก่ผู้ใช้ทั่วทั้งแอปพลิเคชัน
- **ทดสอบ** เวิร์กโฟลว์ของแอปพลิเคชันทั้งหมด ตั้งแต่ผู้ใช้ป้อนข้อมูลจนถึง AI ตอบกลับ

### ผลลัพธ์การเรียนรู้ที่สำคัญ

```mermaid
mindmap
  root((AI Chat App Skills))
    API Integration
      Authentication
      Error Handling
      Async Programming
    Web Development
      HTML5 Semantics
      Modern CSS
      ES6+ JavaScript
    User Experience
      Responsive Design
      Accessibility
      Real-time Interaction
    AI Understanding
      Prompt Engineering
      Model Parameters
      Conversation Flow
```

โปรเจกต์นี้แนะนำให้คุณรู้จักพื้นฐานการสร้างแอปพลิเคชันที่ขับเคลื่อนด้วย AI ซึ่งเป็นอนาคตของการพัฒนาเว็บ ตอนนี้คุณเข้าใจวิธีผสานความสามารถของ AI เข้ากับเว็บแอปพลิเคชันแบบเดิม เพื่อสร้างประสบการณ์ใช้งานที่น่าสนใจและให้ความรู้สึกฉลาดพร้อมตอบสนอง

### การนำไปใช้ในงานระดับมืออาชีพ

ทักษะที่คุณพัฒนาขึ้นในบทเรียนนี้นำไปใช้กับเส้นทางอาชีพด้านการพัฒนาซอฟต์แวร์สมัยใหม่ได้โดยตรง

- **การพัฒนาเว็บแบบ Full-stack** โดยใช้เฟรมเวิร์กและ API สมัยใหม่
- **การผสานรวม AI** ในเว็บแอปพลิเคชันและแอปมือถือ
- **การออกแบบและพัฒนา API** สำหรับสถาปัตยกรรมไมโครเซอร์วิส
- **การพัฒนาอินเทอร์เฟซผู้ใช้** โดยเน้นการเข้าถึงและการออกแบบที่รองรับหลายขนาดหน้าจอ
- **แนวปฏิบัติ DevOps** รวมถึงการกำหนดค่าสภาพแวดล้อมและการติดตั้งใช้งาน

### ก้าวต่อไปบนเส้นทางการพัฒนา AI ของคุณ

**ขั้นตอนการเรียนรู้ถัดไป:**
- **สำรวจ** โมเดล AI และ API ขั้นสูงเพิ่มเติม (GPT-4, Claude, Gemini)
- **เรียนรู้** เกี่ยวกับเทคนิค prompt engineering เพื่อให้ AI ตอบกลับได้ดีขึ้น
- **ศึกษา** หลักการออกแบบบทสนทนาและประสบการณ์ผู้ใช้แชตบอต
- **ค้นคว้า** ความปลอดภัย AI จริยธรรม และแนวปฏิบัติการพัฒนา AI อย่างมีความรับผิดชอบ
- **สร้าง** แอปพลิเคชันที่ซับซ้อนยิ่งขึ้น พร้อมหน่วยความจำบทสนทนาและการรับรู้บริบท

**ไอเดียโปรเจกต์ขั้นสูง:**
- ห้องแชตหลายผู้ใช้ที่มี AI ช่วยกลั่นกรอง
- แชตบอตบริการลูกค้าที่ขับเคลื่อนด้วย AI
- ผู้ช่วยสอนที่ปรับการเรียนรู้ให้เหมาะกับแต่ละบุคคล
- ผู้ร่วมเขียนเชิงสร้างสรรค์ที่มีบุคลิก AI หลากหลาย
- ผู้ช่วยจัดทำเอกสารทางเทคนิคสำหรับนักพัฒนา

## เริ่มต้นใช้งาน GitHub Codespaces

อยากลองทำโปรเจกต์นี้ในสภาพแวดล้อมการพัฒนาบนคลาวด์ไหม GitHub Codespaces มีสภาพแวดล้อมการพัฒนาที่พร้อมใช้งานผ่านเบราว์เซอร์ เหมาะสำหรับทดลองสร้างแอปพลิเคชัน AI โดยไม่ต้องตั้งค่าบนเครื่องของคุณ

### ตั้งค่าสภาพแวดล้อมการพัฒนา

**ขั้นตอนที่ 1: สร้างจากเทมเพลต**
- **ไปที่** ใน [คลัง Web Dev For Beginners](https://github.com/microsoft/Web-Dev-For-Beginners)
- **คลิก** "Use this template" ที่มุมขวาบน (ตรวจสอบว่าคุณเข้าสู่ระบบ GitHub แล้ว)

![อินเทอร์เฟซสร้างจากเทมเพลตที่แสดงปุ่มสีเขียว "Use this template"](../../../translated_images/th/template.67ad477109d29a2b.webp)

**ขั้นตอนที่ 2: เปิดใช้งาน Codespaces**
- **เปิด** คลังที่คุณเพิ่งสร้าง
- **คลิก** ปุ่มสีเขียว "Code" แล้วเลือก "Codespaces"
- **เลือก** "Create codespace on main" เพื่อเริ่มสภาพแวดล้อมการพัฒนา

![อินเทอร์เฟซสร้าง codespace พร้อมตัวเลือกเปิดใช้งานสภาพแวดล้อมการพัฒนาบนคลาวด์](../../../translated_images/th/codespace.bcecbdf5d2747d3d.webp)

**ขั้นตอนที่ 3: กำหนดค่าสภาพแวดล้อม**
เมื่อ Codespace โหลดเสร็จ คุณจะใช้งานสิ่งต่อไปนี้ได้
- **ติดตั้งไว้ล่วงหน้าแล้ว** Python, Node.js และเครื่องมือพัฒนาที่จำเป็นทั้งหมด
- **อินเทอร์เฟซ VS Code** พร้อมส่วนขยายสำหรับการพัฒนาเว็บ
- **การเข้าถึงเทอร์มินัล** สำหรับเรียกใช้เซิร์ฟเวอร์ backend และ frontend
- **การส่งต่อพอร์ต** สำหรับทดสอบแอปพลิเคชันของคุณ

**ขั้นตอนที่ 4: เพิ่มการตั้งค่าผู้ให้บริการ AI**
Codespaces ไม่มีคีย์ AI ให้คุณ เพิ่ม `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` เป็น [ข้อมูลลับของ Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) หรือใส่ไว้ในไฟล์ของ backend ของคุณ `.env` ไฟล์ หากคุณใช้ Ollama จะต้องทำงานอยู่ในตำแหน่งเดียวกับ backend ดังนั้น Microsoft Foundry จึงมักเป็นตัวเลือกที่ง่ายกว่าใน Codespace

**สิ่งที่ Codespaces มีให้:**
- **ขจัด** ปัญหาการตั้งค่าและกำหนดค่าสภาพแวดล้อมในเครื่อง
- **มอบ** สภาพแวดล้อมการพัฒนาที่สม่ำเสมอในอุปกรณ์ต่างๆ
- **รวม** เครื่องมือและส่วนขยายที่กำหนดค่าไว้ล่วงหน้าสำหรับการพัฒนาเว็บ
- **มอบ** การผสานรวมกับ GitHub ที่ราบรื่นสำหรับการควบคุมเวอร์ชันและการทำงานร่วมกัน

> 🚀 **เคล็ดลับมือโปร**: Codespaces เหมาะอย่างยิ่งสำหรับการเรียนรู้และสร้างต้นแบบแอปพลิเคชัน AI เพราะจัดการการตั้งค่าสภาพแวดล้อมที่ซับซ้อนทั้งหมดให้โดยอัตโนมัติ คุณจึงมุ่งเน้นกับการสร้างและเรียนรู้ได้ แทนที่จะต้องแก้ปัญหาการกำหนดค่า

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->