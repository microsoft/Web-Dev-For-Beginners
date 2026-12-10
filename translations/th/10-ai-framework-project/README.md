# เฟรมเวิร์ก AI

เคยรู้สึกหนักใจไหมเมื่อต้องสร้างแอปพลิเคชัน AI ตั้งแต่ต้น คุณไม่ได้เป็นคนเดียว! เฟรมเวิร์ก AI เปรียบเสมือนมีมีดพกสวิสสำหรับการพัฒนา AI เป็นเครื่องมือทรงพลังที่ช่วยประหยัดเวลาและลดปัญหาปวดหัวเมื่อต้องสร้างแอปพลิเคชันอัจฉริยะ ลองนึกถึงเฟรมเวิร์ก AI ว่าเป็นคลังเครื่องมือที่จัดระเบียบไว้อย่างดี โดยมีองค์ประกอบที่สร้างไว้ล่วงหน้า API มาตรฐาน และชั้นนามธรรมอัจฉริยะ เพื่อให้คุณมุ่งแก้ปัญหาได้แทนที่จะต้องวุ่นกับรายละเอียดการนำไปใช้

ในบทเรียนนี้ เราจะสำรวจว่าเฟรมเวิร์กอย่าง LangChain เปลี่ยนงานผสานรวม AI ที่เคยซับซ้อนให้กลายเป็นโค้ดที่สะอาดและอ่านง่ายได้อย่างไร คุณจะได้เรียนรู้วิธีจัดการกับความท้าทายในโลกจริง เช่น การติดตามบทสนทนา การใช้งานการเรียกใช้เครื่องมือ และการจัดการโมเดล AI หลายแบบผ่านอินเทอร์เฟซเดียว

เมื่อจบบทเรียน คุณจะรู้ว่าเมื่อใดควรเลือกใช้เฟรมเวิร์กแทนการเรียก API โดยตรง วิธีใช้ชั้นนามธรรมอย่างมีประสิทธิภาพ และวิธีสร้างแอปพลิเคชัน AI ที่พร้อมใช้งานจริง มาสำรวจกันว่าเฟรมเวิร์ก AI ทำอะไรให้โปรเจกต์ของคุณได้บ้าง

## ⚡ สิ่งที่คุณทำได้ใน 5 นาทีถัดไป

**เส้นทางเริ่มต้นอย่างรวดเร็วสำหรับนักพัฒนาที่มีเวลาจำกัด**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **นาทีที่ 1**: ติดตั้ง LangChain: `pip install langchain langchain-openai`
- **นาทีที่ 2**: กำหนดค่า `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` สำหรับผู้ให้บริการโมเดลของคุณ (ดู [การเชื่อมต่อกับโมเดล AI](#connecting-to-an-ai-model)) และนำเข้าไคลเอนต์ ChatOpenAI
- **นาทีที่ 3**: สร้างบทสนทนาแบบง่ายด้วยข้อความจากระบบและผู้ใช้
- **นาทีที่ 4**: เพิ่มเครื่องมือพื้นฐาน (เช่น ฟังก์ชันบวกเลข) แล้วดูการเรียกใช้เครื่องมือของ AI
- **นาทีที่ 5**: สัมผัสความแตกต่างระหว่างการเรียก API โดยตรงกับชั้นนามธรรมของเฟรมเวิร์ก

**โค้ดทดสอบด่วน**:
```python
import os
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"]
)

response = llm.invoke([
    SystemMessage(content="You are a helpful coding assistant"),
    HumanMessage(content="Explain Python functions briefly")
])
print(response.content)
```

**เหตุผลที่เรื่องนี้สำคัญ**: ใน 5 นาที คุณจะได้สัมผัสว่าเฟรมเวิร์ก AI เปลี่ยนการผสานรวม AI ที่ซับซ้อนให้เป็นการเรียกใช้เมธอดแบบง่าย ๆ ได้อย่างไร นี่คือรากฐานของแอปพลิเคชัน AI สำหรับใช้งานจริง

## ทำไมต้องเลือกใช้เฟรมเวิร์ก

คุณพร้อมสร้างแอป AI แล้ว เยี่ยมเลย! แต่ประเด็นคือ คุณมีเส้นทางให้เลือกหลายแบบ ซึ่งแต่ละแบบก็มีข้อดีข้อเสียของตัวเอง คล้ายกับการเลือกระหว่างเดิน ปั่นจักรยาน หรือขับรถเพื่อไปที่ไหนสักแห่ง ทุกวิธีพาคุณไปถึงที่หมายได้ แต่ประสบการณ์ (และความพยายามที่ต้องใช้) จะแตกต่างกันอย่างสิ้นเชิง

มาดูวิธีหลักสามแบบในการผสานรวม AI เข้ากับโปรเจกต์ของคุณกัน

| แนวทาง | ข้อดี | เหมาะที่สุดสำหรับ | ข้อควรพิจารณา |
|----------|------------|----------|--------------|
| **คำขอ HTTP โดยตรง** | ควบคุมได้เต็มที่ ไม่มีการพึ่งพาไลบรารี | คำถามง่าย ๆ การเรียนรู้พื้นฐาน | โค้ดมีรายละเอียดมากกว่า ต้องจัดการข้อผิดพลาดด้วยตนเอง |
| **การผสานรวม SDK** | โค้ดส่วนเกินน้อยลง ปรับให้เหมาะกับโมเดลเฉพาะ | แอปพลิเคชันที่ใช้โมเดลเดียว | จำกัดอยู่กับผู้ให้บริการบางราย |
| **เฟรมเวิร์ก AI** | API แบบรวมศูนย์ มีชั้นนามธรรมในตัว | แอปที่ใช้หลายโมเดล เวิร์กโฟลว์ซับซ้อน | ต้องใช้เวลาเรียนรู้ อาจสร้างชั้นนามธรรมมากเกินไป |

### ประโยชน์ของเฟรมเวิร์กในการใช้งานจริง

```mermaid
graph TD
    A[Your Application] --> B[AI Framework]
    B --> C[OpenAI GPT]
    B --> D[Anthropic Claude]
    B --> E[Microsoft Foundry]
    B --> F[Local Models]
    
    B --> G[Built-in Tools]
    G --> H[Memory Management]
    G --> I[Conversation History]
    G --> J[Function Calling]
    G --> K[Error Handling]
```

**เหตุผลที่เฟรมเวิร์กสำคัญ:**
- **รวม** ผู้ให้บริการ AI หลายรายไว้ในอินเทอร์เฟซเดียว
- **จัดการ** หน่วยความจำบทสนทนาให้โดยอัตโนมัติ
- **มี** เครื่องมือสำเร็จรูปสำหรับงานทั่วไป เช่น embeddings และการเรียกใช้ฟังก์ชัน
- **จัดการ** การจัดการข้อผิดพลาดและตรรกะการลองใหม่
- **เปลี่ยน** เวิร์กโฟลว์ที่ซับซ้อนให้เป็นการเรียกใช้เมธอดที่อ่านเข้าใจง่าย

> 💡 **เคล็ดลับจากผู้เชี่ยวชาญ**: ใช้เฟรมเวิร์กเมื่อต้องสลับระหว่างโมเดล AI ต่าง ๆ หรือสร้างฟีเจอร์ซับซ้อน เช่น เอเจนต์ หน่วยความจำ หรือการเรียกใช้เครื่องมือ ควรใช้ API โดยตรงเมื่อเรียนรู้พื้นฐานหรือสร้างแอปพลิเคชันที่เรียบง่ายและมีขอบเขตชัดเจน

**สรุปสั้น ๆ**: เช่นเดียวกับการเลือกระหว่างเครื่องมือเฉพาะทางของช่างฝีมือกับเวิร์กช็อปครบวงจร สิ่งสำคัญคือเลือกเครื่องมือให้เหมาะกับงาน เฟรมเวิร์กเหมาะกับแอปพลิเคชันที่ซับซ้อนและมีฟีเจอร์มาก ส่วน API โดยตรงก็ใช้ได้ดีในกรณีการใช้งานที่ตรงไปตรงมา

## 🗺️ เส้นทางการเรียนรู้สู่ความเชี่ยวชาญด้านเฟรมเวิร์ก AI

```mermaid
journey
    title From Raw APIs to Production AI Applications
    section Framework Foundations
      Understand abstraction benefits: 4: You
      Master LangChain basics: 6: You
      Compare approaches: 7: You
    section Conversation Systems
      Build chat interfaces: 5: You
      Implement memory patterns: 7: You
      Handle streaming responses: 8: You
    section Advanced Features
      Create custom tools: 6: You
      Master structured output: 8: You
      Build document systems: 8: You
    section Production Applications
      Combine all features: 7: You
      Handle error scenarios: 8: You
      Deploy complete systems: 9: You
```

**จุดหมายปลายทางของคุณ**: เมื่อจบบทเรียนนี้ คุณจะเชี่ยวชาญการพัฒนาเฟรมเวิร์ก AI และสามารถสร้างแอปพลิเคชัน AI ที่ซับซ้อน พร้อมใช้งานจริง และทัดเทียมกับผู้ช่วย AI เชิงพาณิชย์ได้

## บทนำ

ในบทเรียนนี้ เราจะเรียนรู้วิธีต่อไปนี้

- ใช้เฟรมเวิร์ก AI ทั่วไป
- จัดการปัญหาทั่วไป เช่น บทสนทนา การใช้เครื่องมือ หน่วยความจำ และบริบท
- นำสิ่งเหล่านี้ไปใช้สร้างแอป AI

## 🧠 ระบบนิเวศการพัฒนาเฟรมเวิร์ก AI

```mermaid
mindmap
  root((AI Frameworks))
    Abstraction Benefits
      Code Simplification
        Unified APIs
        Built-in Error Handling
        Consistent Patterns
        Reduced Boilerplate
      Multi-Model Support
        Provider Agnostic
        Easy Switching
        Fallback Options
        Cost Optimization
    Core Components
      Conversation Management
        Message Types
        Memory Systems
        Context Tracking
        History Persistence
      Tool Integration
        Function Calling
        API Connections
        Custom Tools
        Workflow Automation
    Advanced Features
      Structured Output
        Pydantic Models
        JSON Schemas
        Type Safety
        Validation Rules
      Document Processing
        Embeddings
        Vector Stores
        Similarity Search
        RAG Systems
    Production Patterns
      Application Architecture
        Modular Design
        Error Boundaries
        Async Operations
        State Management
      Deployment Strategies
        Scalability
        Monitoring
        Performance
        Security
```

**หลักการสำคัญ**: เฟรมเวิร์ก AI ช่วยซ่อนความซับซ้อนพร้อมมอบชั้นนามธรรมอันทรงพลังสำหรับการจัดการบทสนทนา การผสานรวมเครื่องมือ และการประมวลผลเอกสาร ทำให้นักพัฒนาสร้างแอปพลิเคชัน AI ที่ซับซ้อนได้ด้วยโค้ดที่สะอาดและดูแลรักษาง่าย

## พรอมป์ต์ AI แรกของคุณ

มาเริ่มจากพื้นฐานด้วยการสร้างแอปพลิเคชัน AI ตัวแรกที่ส่งคำถามและรับคำตอบกลับมา เช่นเดียวกับที่อาร์คิมิดีสค้นพบหลักการแรงพยุงขณะอาบน้ำ บางครั้งการสังเกตสิ่งเรียบง่ายก็นำไปสู่ข้อมูลเชิงลึกที่ทรงพลังที่สุด และเฟรมเวิร์กก็ช่วยให้เข้าถึงข้อมูลเชิงลึกเหล่านี้ได้

### การเชื่อมต่อกับโมเดล AI

คลาสของ LangChain `ChatOpenAI` ใช้งานได้กับทุกบริการที่รองรับ OpenAI API คุณจึงเลือกได้ว่าจะเรียกใช้โมเดลที่ไหน แล้วกำหนดค่าให้โค้ดด้วยตัวแปรสภาพแวดล้อมสามตัว

| ตัวแปร | ค่าที่เก็บไว้ |
|----------|---------------|
| `LLM_BASE_URL` | ที่อยู่ของบริการโมเดล |
| `LLM_API_KEY` | คีย์ที่ยืนยันว่าคุณได้รับอนุญาตให้ใช้งาน |
| `LLM_MODEL` | โมเดลที่จะสนทนาด้วย |

ใช้ Python 3.12 หรือใหม่กว่า หากคุณไม่มีบัญชีสมาชิกหรือมีพื้นที่ดิสก์ไม่พอสำหรับโมเดล Ollama ให้เริ่มจาก [แบบฝึกหัดเสียงสะท้อนในเครื่อง](./solution/README.md#practice-without-a-model)คุณสามารถลองส่งคำขอและดูประวัติการสนทนาได้โดยไม่ต้องใช้ GPU หรือ API key หากต้องการสร้างคำตอบใหม่หรือให้โมเดลเลือกเครื่องมือ ให้ใช้ผู้ให้บริการรายใดรายหนึ่งด้านล่าง

> ℹ️ บทเรียนนี้เคยใช้ GitHub Models [GitHub ยุติบริการ GitHub Models เมื่อวันที่ 30 กรกฎาคม 2026](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) และแนะนำให้ใช้ Microsoft Foundry แทน

**ตัวเลือกที่ 1: Microsoft Foundry (บนคลาวด์).** คุณต้องมีการสมัครใช้งาน Azure และอาจมีการเรียกเก็บเงินตามการใช้งานโมเดล โปรดตรวจสอบราคาและโควตาสำหรับโมเดลที่คุณนำไปใช้งาน

1. ไปที่ [Microsoft Foundry](https://ai.azure.com/) แล้วสร้าง (หรือเปิด) โปรเจกต์
2. เปิด [แค็ตตาล็อกโมเดล](https://ai.azure.com/catalog/models) แล้วนำโมเดลแชตไปใช้งาน เช่น `gpt-5-mini`.
3. ในหน้า **Overview** ให้คัดลอก **endpoint** และ **API key**.
4. กำหนดตัวแปร ใช้ชื่อทรัพยากรของคุณใน URL และใช้ชื่อการติดตั้งใช้งานเป็นโมเดล

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**ตัวเลือกที่ 2: Ollama (ใช้ฟรี ทำงานบนคอมพิวเตอร์ของคุณ).** ไม่ต้องมีบัญชีหรือคีย์ แต่คอมพิวเตอร์ของคุณจะเป็นผู้ประมวลผล ดังนั้นการตอบกลับจะช้าลงในเครื่องที่ไม่มี GPU ประสิทธิภาพสูง

1. ติดตั้ง [Ollama](https://ollama.com/).
2. ดาวน์โหลดโมเดลที่รองรับการเรียกใช้เครื่องมือ `ollama pull gemma4:e4b`
3. กำหนดตัวแปร Ollama จะไม่สนใจคีย์ แต่ไคลเอนต์ยังคงต้องใช้คีย์อยู่

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

ใน Windows PowerShell ให้ใช้ `$env:LLM_MODEL="gemma4:e4b"` (และอื่น ๆ) แทน `export`ใน GitHub Codespaces คุณสามารถบันทึกค่าเหล่านี้เป็น [ข้อมูลลับของ Codespaces](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) เพื่อให้กำหนดค่าไว้ทุกครั้ง

เมื่อตั้งค่าตัวแปรแล้ว คุณก็ใช้โค้ดเพียงไม่กี่บรรทัดเพื่อเริ่มแชตได้

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# Send a simple prompt
response = llm.invoke("What's the capital of France?")
print(response.content)
```

**มาดูกันว่าโค้ดนี้ทำอะไรบ้าง:**
- **สร้าง** ไคลเอนต์ LangChain โดยใช้คลาส `ChatOpenAI` ซึ่งเป็นช่องทางเชื่อมต่อกับ AI ของคุณ!
- **กำหนดค่า** การเชื่อมต่อกับผู้ให้บริการโมเดลของคุณโดยใช้ API key ซึ่งอ่านจากตัวแปรสภาพแวดล้อมเพื่อไม่ให้ปรากฏในโค้ด
- **ระบุ** โมเดล AI ที่ต้องการใช้ (`LLM_MODEL`เช่น `gpt-5-mini`) ลองนึกว่านี่คือการเลือกผู้ช่วย AI ของคุณ
- **ส่ง** คำถามของคุณโดยใช้เมธอด `invoke()` นี่คือจุดที่เกิดความมหัศจรรย์
- **ดึง** และแสดงคำตอบ เพียงเท่านี้ คุณก็ได้สนทนากับ AI แล้ว!

> 🔧 **หมายเหตุการตั้งค่า**: หากคุณเห็น `KeyError: 'LLM_API_KEY'` (หรือ `LLM_` ชื่ออื่น)แสดงว่าตัวแปรนั้นไม่ได้ตั้งค่าไว้ในเทอร์มินัลที่คุณกำลังใช้ ให้ตั้งค่าอีกครั้งตามที่แสดงในหัวข้อ [การเชื่อมต่อกับโมเดล AI](#connecting-to-an-ai-model).

**ผลลัพธ์ที่คาดหวัง:**
```text
The capital of France is Paris.
```

```mermaid
sequenceDiagram
    participant App as Your Python App
    participant LC as LangChain
    participant MP as Model provider
    participant AI as AI model
    
    App->>LC: llm.invoke("What's the capital of France?")
    LC->>MP: HTTP request with prompt
    MP->>AI: Process prompt
    AI->>MP: Generated response
    MP->>LC: Return response
    LC->>App: response.content
```

## การสร้าง AI สำหรับการสนทนา

ตัวอย่างแรกนี้แสดงพื้นฐานให้เห็น แต่เป็นเพียงการโต้ตอบครั้งเดียว คุณถามคำถาม ได้คำตอบ แล้วก็จบ ในแอปพลิเคชันจริง คุณต้องการให้ AI จดจำสิ่งที่คุยกันไว้ เช่นเดียวกับที่วัตสันกับโฮล์มส์ค่อย ๆ สร้างบทสนทนาเชิงสืบสวนร่วมกัน

นี่คือจุดที่ LangChain มีประโยชน์เป็นพิเศษ โดยมีประเภทข้อความหลายแบบที่ช่วยจัดโครงสร้างบทสนทนาและกำหนดบุคลิกให้ AI ของคุณ คุณจะได้สร้างประสบการณ์แชตที่รักษาบริบทและลักษณะเฉพาะไว้ได้

### ทำความเข้าใจประเภทข้อความ

ลองนึกว่าประเภทข้อความเหล่านี้เป็นหมวกคนละใบที่ผู้ร่วมสนทนาสวมใส่ LangChain ใช้คลาสข้อความหลายแบบเพื่อติดตามว่าใครเป็นคนพูดอะไร

| ประเภทข้อความ | วัตถุประสงค์ | ตัวอย่างการใช้งาน |
|--------------|---------|------------------|
| `SystemMessage` | กำหนดบุคลิกและพฤติกรรมของ AI | “คุณคือผู้ช่วยเขียนโค้ดที่พร้อมช่วยเหลือ” |
| `HumanMessage` | แทนข้อมูลที่ผู้ใช้ป้อน | “อธิบายการทำงานของฟังก์ชัน” |
| `AIMessage` | เก็บคำตอบของ AI | คำตอบก่อนหน้าของ AI ในบทสนทนา |

### สร้างบทสนทนาแรกของคุณ

มาสร้างบทสนทนาที่ AI รับบทบาทเฉพาะกัน เราจะให้ AI สวมบทกัปตันพิคาร์ด ตัวละครที่ขึ้นชื่อเรื่องปัญญาสุขุมและความเป็นผู้นำ

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**แจกแจงการตั้งค่าบทสนทนานี้:**
- **กำหนด** บทบาทและบุคลิกของ AI ผ่าน `SystemMessage`
- **ระบุ** คำถามเริ่มต้นของผู้ใช้ผ่าน `HumanMessage`
- **สร้าง** พื้นฐานสำหรับบทสนทนาหลายรอบ

โค้ดทั้งหมดสำหรับตัวอย่างนี้มีหน้าตาดังนี้

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)
print(response.content)
```

คุณควรเห็นผลลัพธ์ลักษณะใกล้เคียงกับนี้

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

หากต้องการรักษาความต่อเนื่องของบทสนทนา (แทนที่จะรีเซ็ตบริบททุกครั้ง)คุณต้องเพิ่มคำตอบกลับเข้าไปในรายการข้อความอยู่เสมอ เช่นเดียวกับธรรมเนียมการเล่าเรื่องปากเปล่าที่ช่วยสืบทอดเรื่องราวข้ามรุ่น วิธีนี้จะสร้างหน่วยความจำที่คงอยู่

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)

print(response.content)

print("---- Next ----")

messages.append(response)
messages.append(HumanMessage(content="Now that I know about you, I'm Chris, can I be in your crew?"))

response  = llm.invoke(messages)

print(response.content)

```

ค่อนข้างเจ๋งใช่ไหม สิ่งที่เกิดขึ้นคือเราเรียกใช้ LLM สองครั้ง ครั้งแรกใช้เพียงข้อความสองรายการแรก จากนั้นเรียกอีกครั้งโดยใช้ประวัติการสนทนาทั้งหมด เหมือนกับว่า AI ติดตามบทสนทนาของเราอยู่จริง ๆ!

เมื่อรันโค้ดนี้ คุณจะได้คำตอบครั้งที่สองที่มีลักษณะประมาณนี้

```text
Welcome aboard, Chris! It's always a pleasure to meet those who share a passion for exploration and discovery. While I cannot formally offer you a position on the Enterprise right now, I encourage you to pursue your aspirations. We are always in need of talented individuals with diverse skills and backgrounds. 

If you are interested in space exploration, consider education and training in the sciences, engineering, or diplomacy. The values of curiosity, resilience, and teamwork are crucial in Starfleet. Should you ever find yourself on a starship, remember to uphold the principles of the Federation: peace, understanding, and respect for all beings. Your journey can lead you to remarkable adventures, whether in the stars or on the ground. Engage!
```

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LangChain
    participant AI
    
    User->>App: "Tell me about you"
    App->>LangChain: [SystemMessage, HumanMessage]
    LangChain->>AI: Formatted conversation
    AI->>LangChain: Captain Picard response
    LangChain->>App: AIMessage object
    App->>User: Display response
    
    Note over App: Add AIMessage to conversation
    
    User->>App: "Can I join your crew?"
    App->>LangChain: [SystemMessage, HumanMessage, AIMessage, HumanMessage]
    LangChain->>AI: Full conversation context
    AI->>LangChain: Contextual response
    LangChain->>App: New AIMessage
    App->>User: Display contextual response
```

ขอถือว่านั่นเป็นคำตอบที่อาจจะใช่แล้วกัน ;)

## การสตรีมคำตอบ

เคยสังเกตไหมว่า ChatGPT ดูเหมือนกำลัง “พิมพ์” คำตอบแบบเรียลไทม์ นั่นคือการสตรีม เช่นเดียวกับการดูช่างคัดลายมือฝีมือดีทำงาน เห็นตัวอักษรค่อย ๆ ปรากฏทีละขีดแทนที่จะปรากฏขึ้นมาทันที การสตรีมทำให้การโต้ตอบรู้สึกเป็นธรรมชาติมากขึ้นและให้ผลตอบรับได้ทันที

### การใช้งานการสตรีมด้วย LangChain

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
    streaming=True
)

# Stream the response
for chunk in llm.stream("Write a short story about a robot learning to code"):
    print(chunk.content, end="", flush=True)
```

**ข้อดีของการสตรีม:**
- **แสดง** เนื้อหาขณะที่กำลังสร้าง ไม่ต้องรออย่างอึดอัดอีกต่อไป!
- **ทำให้** ผู้ใช้รู้สึกว่ามีบางอย่างกำลังเกิดขึ้นจริง
- **ให้ความรู้สึกว่า** เร็วขึ้น แม้ในทางเทคนิคจะไม่เร็วขึ้นก็ตาม
- **ช่วยให้** ผู้ใช้เริ่มอ่านได้ขณะที่ AI ยัง “กำลังคิด” อยู่

> 💡 **เคล็ดลับด้านประสบการณ์ผู้ใช้**: การสตรีมโดดเด่นมากเมื่อใช้กับคำตอบยาว ๆ เช่น คำอธิบายโค้ด งานเขียนสร้างสรรค์ หรือบทเรียนโดยละเอียด ผู้ใช้จะชอบเห็นความคืบหน้าแทนที่จะจ้องหน้าจอว่างเปล่า!

### 🎯 ทบทวนการเรียนรู้: ประโยชน์ของชั้นนามธรรมในเฟรมเวิร์ก

**หยุดคิดและทบทวน**: คุณเพิ่งสัมผัสพลังของชั้นนามธรรมในเฟรมเวิร์ก AI ลองเปรียบเทียบสิ่งที่ได้เรียนรู้กับการเรียก API โดยตรงจากบทเรียนก่อนหน้า

**ประเมินตนเองอย่างรวดเร็ว**:
- คุณอธิบายได้ไหมว่า LangChain ช่วยให้การจัดการบทสนทนาง่ายกว่าการติดตามข้อความด้วยตนเองอย่างไร
- อะไรคือความแตกต่างระหว่างเมธอด `invoke()` กับ `stream()` และคุณจะใช้แต่ละเมธอดเมื่อใด
- ระบบประเภทข้อความของเฟรมเวิร์กช่วยจัดระเบียบโค้ดให้ดีขึ้นอย่างไร

**ความเชื่อมโยงกับโลกจริง**: รูปแบบชั้นนามธรรมที่คุณได้เรียนรู้ (ประเภทข้อความ อินเทอร์เฟซสตรีมมิง หน่วยความจำบทสนทนา) ถูกใช้ในแอปพลิเคชัน AI รายใหญ่ทุกแห่ง ตั้งแต่อินเทอร์เฟซของ ChatGPT ไปจนถึงการช่วยเขียนโค้ดของ GitHub Copilot คุณกำลังเชี่ยวชาญรูปแบบสถาปัตยกรรมเดียวกับที่ทีมพัฒนา AI มืออาชีพใช้

**คำถามท้าทาย**: คุณจะออกแบบชั้นนามธรรมของเฟรมเวิร์กเพื่อรองรับผู้ให้บริการโมเดล AI หลายรายอย่างไร (OpenAI, Anthropic, Google) ผ่านอินเทอร์เฟซเดียว ลองพิจารณาประโยชน์และข้อแลกเปลี่ยน

## เทมเพลตพรอมป์ต์

เทมเพลตพรอมป์ต์ทำงานคล้ายโครงสร้างวาทศิลป์ที่ใช้ในการกล่าวสุนทรพจน์แบบคลาสสิก ลองนึกถึงวิธีที่ซิเซโรปรับรูปแบบการพูดให้เข้ากับผู้ฟังแต่ละกลุ่ม โดยยังคงโครงสร้างการโน้มน้าวแบบเดิมไว้ เทมเพลตเหล่านี้ช่วยให้คุณสร้างพรอมป์ต์ที่นำกลับมาใช้ซ้ำได้ โดยสลับข้อมูลบางส่วนได้โดยไม่ต้องเขียนทุกอย่างใหม่ตั้งแต่ต้น เมื่อตั้งค่าเทมเพลตแล้ว ก็เพียงเติมค่าที่ต้องการลงในตัวแปร

### สร้างพรอมป์ต์ที่นำกลับมาใช้ซ้ำได้

```python
from langchain_core.prompts import ChatPromptTemplate

# Define a template for code explanations
template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert programming instructor. Explain concepts clearly with examples."),
    ("human", "Explain {concept} in {language} with a practical example for {skill_level} developers")
])

# Use the template with different values
questions = [
    {"concept": "functions", "language": "JavaScript", "skill_level": "beginner"},
    {"concept": "classes", "language": "Python", "skill_level": "intermediate"},
    {"concept": "async/await", "language": "JavaScript", "skill_level": "advanced"}
]

for question in questions:
    prompt = template.format_messages(**question)
    response = llm.invoke(prompt)
    print(f"Topic: {question['concept']}\n{response.content}\n---\n")
```

**เหตุผลที่คุณจะชอบใช้เทมเพลต:**
- **ช่วยให้** พรอมป์ต์มีความสม่ำเสมอทั่วทั้งแอป
- **ไม่ต้อง** ต่อข้อความสตริงแบบยุ่งเหยิงอีกต่อไป ใช้ตัวแปรที่สะอาดและเรียบง่ายแทน
- **AI ของคุณ** ทำงานได้อย่างคาดเดาได้ เพราะโครงสร้างคงเดิม
- **การปรับปรุง** ทำได้ง่ายมาก แก้เทมเพลตเพียงครั้งเดียว ก็อัปเดตได้ทุกที่

## เอาต์พุตแบบมีโครงสร้าง

เคยหงุดหงิดไหมเวลาพยายามแยกวิเคราะห์คำตอบจาก AI ที่กลับมาเป็นข้อความไม่มีโครงสร้าง? เอาต์พุตแบบมีโครงสร้างก็เหมือนการสอน AI ให้ทำตามแนวทางอย่างเป็นระบบที่ Linnaeus ใช้ในการจำแนกสิ่งมีชีวิต ซึ่งจัดระเบียบ คาดเดาได้ และนำไปใช้งานได้ง่าย คุณสามารถร้องขอ JSON โครงสร้างข้อมูลเฉพาะ หรือรูปแบบใดก็ได้ตามต้องการ

### การกำหนดสคีมาเอาต์พุต

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class CodeReview(BaseModel):
    score: int = Field(description="Code quality score from 1-10")
    strengths: list[str] = Field(description="List of code strengths")
    improvements: list[str] = Field(description="List of suggested improvements")
    overall_feedback: str = Field(description="Summary feedback")

# Set up the parser
parser = JsonOutputParser(pydantic_object=CodeReview)

# Create prompt with format instructions
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a code reviewer. {format_instructions}"),
    ("human", "Review this code: {code}")
])

# Format the prompt with instructions
chain = prompt | llm | parser

# Get structured response
code_sample = """
def calculate_average(numbers):
    return sum(numbers) / len(numbers)
"""

result = chain.invoke({
    "code": code_sample,
    "format_instructions": parser.get_format_instructions()
})

print(f"Score: {result['score']}")
print(f"Strengths: {', '.join(result['strengths'])}")
```

**เหตุใดเอาต์พุตแบบมีโครงสร้างจึงเปลี่ยนเกม:**
- **ไม่ต้อง** เดารูปแบบเอาต์พุตอีกต่อไป เพราะจะได้รูปแบบเดิมทุกครั้ง
- **เชื่อมต่อ** กับฐานข้อมูลและ API ของคุณได้โดยตรงโดยไม่ต้องทำงานเพิ่มเติม
- **ตรวจจับ** คำตอบแปลก ๆ จาก AI ก่อนที่จะทำให้แอปของคุณพัง
- **ทำให้** โค้ดของคุณสะอาดขึ้น เพราะคุณรู้แน่ชัดว่ากำลังทำงานกับอะไร

## การเรียกใช้เครื่องมือ

ตอนนี้เรามาถึงหนึ่งในฟีเจอร์ที่ทรงพลังที่สุด นั่นคือเครื่องมือ นี่คือวิธีมอบความสามารถเชิงปฏิบัติให้ AI ของคุณนอกเหนือจากการสนทนา เช่นเดียวกับที่สมาคมช่างฝีมือในยุคกลางพัฒนาเครื่องมือเฉพาะทางสำหรับงานแต่ละประเภท คุณสามารถติดตั้งเครื่องมือเฉพาะทางให้ AI ได้ คุณอธิบายว่ามีเครื่องมือใดบ้าง และเมื่อมีคนร้องขอสิ่งที่ตรงกับเครื่องมือ AI ก็สามารถลงมือทำได้ 

### การใช้ Python

มาเพิ่มเครื่องมือกันดังนี้:

```python
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}
```

แล้วสิ่งที่เกิดขึ้นตรงนี้คืออะไร? เรากำลังสร้างพิมพ์เขียวสำหรับเครื่องมือที่ชื่อว่า `add`โดยสืบทอดมาจาก `TypedDict` และใช้ `Annotated` สำหรับ `a` และ `b`เรากำลังทำให้ LLM เข้าใจอย่างชัดเจนว่าเครื่องมือนี้ทำอะไรและต้องใช้อะไรบ้าง ส่วน `functions` dictionary ก็เปรียบเสมือนกล่องเครื่องมือของเรา ซึ่งบอกโค้ดอย่างชัดเจนว่าต้องทำอะไรเมื่อ AI ตัดสินใจใช้เครื่องมือใดเครื่องมือหนึ่ง

ต่อไปมาดูวิธีเรียกใช้ LLM พร้อมเครื่องมือนี้กัน:

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

ในส่วนนี้เราเรียกใช้ `bind_tools` พร้อมกับ `tools` array ของเรา และด้วยเหตุนี้ LLM `llm_with_tools` จึงรู้จักเครื่องมือนี้แล้ว

หากต้องการใช้ LLM ใหม่นี้ เราสามารถพิมพ์โค้ดต่อไปนี้ได้:

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

ตอนนี้เมื่อเราเรียกใช้ `invoke` กับ llm ตัวใหม่นี้ที่มีเครื่องมือ เราอาจพบว่าพร็อพเพอร์ตี `tool_calls` มีข้อมูลอยู่ หากเป็นเช่นนั้น เครื่องมือแต่ละรายการที่ตรวจพบจะมี `name` และ `args` พร็อพเพอร์ตีที่ระบุว่าควรเรียกใช้เครื่องมือใดและใช้ arguments อะไร โค้ดทั้งหมดมีลักษณะดังนี้:

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

เมื่อเรียกใช้โค้ดนี้ คุณควรเห็นเอาต์พุตคล้ายกับตัวอย่างนี้:

```text
TOOL CALL:  15
CONTENT: 
```

AI ตรวจสอบคำถาม "What is 3 + 12" แล้วรู้ว่านี่เป็นงานสำหรับเครื่องมือ `add` เช่นเดียวกับบรรณารักษ์ผู้เชี่ยวชาญที่รู้ว่าควรค้นคว้าจากแหล่งอ้างอิงใดตามประเภทของคำถามที่ได้รับ AI ตัดสินใจเช่นนี้จากชื่อเครื่องมือ คำอธิบาย และข้อกำหนดของฟิลด์ ผลลัพธ์ 15 มาจากการทำงานของ `functions` dictionary ของเรา:

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### เครื่องมือที่น่าสนใจยิ่งขึ้นซึ่งเรียกใช้ web API

การบวกตัวเลขช่วยให้เห็นแนวคิด แต่เครื่องมือจริงมักทำงานซับซ้อนกว่า เช่น เรียกใช้ web API มาขยายตัวอย่างของเราให้ AI ดึงเนื้อหาจากอินเทอร์เน็ต คล้ายกับที่พนักงานโทรเลขเคยเชื่อมต่อสถานที่ห่างไกลเข้าด้วยกัน:

```python
class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

query = "Tell me a joke about animals"

# the rest of the code is the same
```

หากรันโค้ดนี้ คุณจะได้รับคำตอบประมาณว่า:

```text
TOOL CALL:  Chuck Norris once rode a nine foot grizzly bear through an automatic car wash, instead of taking a shower.
CONTENT:  
```

```mermaid
flowchart TD
    A[User Query: "Tell me a joke about animals"] --> B[LangChain Analysis]
    B --> C{Tool Available?}
    C -->|Yes| D[Select joke tool]
    C -->|No| E[Generate direct response]
    
    D --> F[Extract Parameters]
    F --> G[Call joke(category="animals")]
    G --> H[API Request to chucknorris.io]
    H --> I[Return joke content]
    I --> J[Display to user]
    
    E --> K[AI-generated response]
    K --> J
    
    subgraph "Tool Definition Layer"
        L[TypedDict Schema]
        M[Function Implementation]
        N[Parameter Validation]
    end
    
    D --> L
    F --> N
    G --> M
```

โค้ดทั้งหมดมีดังนี้:

```python
from langchain_openai import ChatOpenAI
import requests
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

tools = [add, joke]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "Tell me a joke about animals"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        # print("TOOL CALL: ", tool)
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

## Embeddings และการประมวลผลเอกสาร

Embeddings เป็นหนึ่งในวิธีแก้ปัญหาที่งดงามที่สุดของ AI สมัยใหม่ ลองจินตนาการว่าคุณสามารถแปลงข้อความใด ๆ ให้เป็นพิกัดตัวเลขที่สื่อถึงความหมายได้ นั่นคือสิ่งที่ embeddings ทำ โดยแปลงข้อความให้เป็นจุดในปริภูมิหลายมิติ ซึ่งแนวคิดที่คล้ายกันจะรวมกลุ่มกัน เปรียบเสมือนการมีระบบพิกัดสำหรับความคิด ชวนให้นึกถึงวิธีที่ Mendeleev จัดระเบียบตารางธาตุตามคุณสมบัติของอะตอม

### การสร้างและใช้งาน embeddings

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

# Initialize embeddings
embeddings = OpenAIEmbeddings(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model="text-embedding-3-small"  # the name of an embedding model your provider serves
)

# Load and split documents
loader = TextLoader("documentation.txt")
documents = loader.load()

text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create vector store
vectorstore = FAISS.from_documents(texts, embeddings)

# Perform similarity search
query = "How do I handle user authentication?"
similar_docs = vectorstore.similarity_search(query, k=3)

for doc in similar_docs:
    print(f"Relevant content: {doc.page_content[:200]}...")
```

### ตัวโหลดเอกสารสำหรับรูปแบบต่าง ๆ

```python
from langchain_community.document_loaders import (
    PyPDFLoader,
    CSVLoader,
    JSONLoader,
    WebBaseLoader
)

# Load different document types
pdf_loader = PyPDFLoader("manual.pdf")
csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("config.json")
web_loader = WebBaseLoader("https://example.com/docs")

# Process all documents
all_documents = []
for loader in [pdf_loader, csv_loader, json_loader, web_loader]:
    docs = loader.load()
    all_documents.extend(docs)
```

**สิ่งที่คุณทำได้ด้วย embeddings:**
- **สร้าง** ระบบค้นหาที่เข้าใจสิ่งที่คุณต้องการจริง ๆ ไม่ใช่แค่จับคู่คำสำคัญ
- **สร้าง** AI ที่ตอบคำถามเกี่ยวกับเอกสารของคุณได้
- **สร้าง** ระบบแนะนำที่เสนอเนื้อหาซึ่งเกี่ยวข้องอย่างแท้จริง
- **จัดระเบียบ** และจัดหมวดหมู่เนื้อหาของคุณโดยอัตโนมัติ

```mermaid
flowchart LR
    A[Documents] --> B[Text Splitter]
    B --> C[Create Embeddings]
    C --> D[Vector Store]
    
    E[User Query] --> F[Query Embedding]
    F --> G[Similarity Search]
    G --> D
    D --> H[Relevant Documents]
    H --> I[AI Response]
    
    subgraph "Vector Space"
        J[Document A: [0.1, 0.8, 0.3...]]
        K[Document B: [0.2, 0.7, 0.4...]]
        L[Query: [0.15, 0.75, 0.35...]]
    end
    
    C --> J
    C --> K
    F --> L
    G --> J
    G --> K
```

## การสร้างแอปพลิเคชัน AI แบบครบวงจร

ตอนนี้เราจะผสานทุกสิ่งที่คุณได้เรียนรู้เข้าด้วยกันเป็นแอปพลิเคชันที่ครบถ้วน ซึ่งเป็นผู้ช่วยเขียนโค้ดที่ตอบคำถาม ใช้เครื่องมือ และจดจำบทสนทนาได้ เช่นเดียวกับที่แท่นพิมพ์ผสานเทคโนโลยีที่มีอยู่แล้วเข้าด้วยกัน (ตัวพิมพ์เคลื่อนย้ายได้ หมึก กระดาษ และแรงกด) จนเกิดเป็นสิ่งที่พลิกโฉมวงการ เราจะผสานองค์ประกอบ AI ของเราให้เป็นสิ่งที่ใช้งานได้จริงและมีประโยชน์

### ตัวอย่างแอปพลิเคชันฉบับสมบูรณ์

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_community.vectorstores import FAISS
from typing_extensions import Annotated, TypedDict
import os
import requests

class CodingAssistant:
    def __init__(self):
        self.llm = ChatOpenAI(
            api_key=os.environ["LLM_API_KEY"],
            base_url=os.environ["LLM_BASE_URL"],
            model=os.environ["LLM_MODEL"]
        )
        
        self.conversation_history = [
            SystemMessage(content="""You are an expert coding assistant. 
            Help users learn programming concepts, debug code, and write better software.
            Use tools when needed and maintain a helpful, encouraging tone.""")
        ]
        
        # Define tools
        self.setup_tools()
    
    def setup_tools(self):
        class web_search(TypedDict):
            """Search for programming documentation or examples."""
            query: Annotated[str, "Search query for programming help"]
        
        class code_formatter(TypedDict):
            """Format and validate code snippets."""
            code: Annotated[str, "Code to format"]
            language: Annotated[str, "Programming language"]
        
        self.tools = [web_search, code_formatter]
        self.llm_with_tools = self.llm.bind_tools(self.tools)
    
    def chat(self, user_input: str):
        # Add user message to conversation
        self.conversation_history.append(HumanMessage(content=user_input))
        
        # Get AI response
        response = self.llm_with_tools.invoke(self.conversation_history)
        
        # Handle tool calls if any
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_result = self.execute_tool(tool_call)
                print(f"🔧 Tool used: {tool_call['name']}")
                print(f"📊 Result: {tool_result}")
        
        # Add AI response to conversation
        self.conversation_history.append(response)
        
        return response.content
    
    def execute_tool(self, tool_call):
        tool_name = tool_call['name']
        args = tool_call['args']
        
        if tool_name == 'web_search':
            return f"Found documentation for: {args['query']}"
        elif tool_name == 'code_formatter':
            return f"Formatted {args['language']} code: {args['code'][:50]}..."
        
        return "Tool execution completed"

# Usage example
assistant = CodingAssistant()

print("🤖 Coding Assistant Ready! Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() == 'quit':
        break
    
    response = assistant.chat(user_input)
    print(f"🤖 Assistant: {response}\n")
```

**สถาปัตยกรรมแอปพลิเคชัน:**

```mermaid
graph TD
    A[User Input] --> B[Coding Assistant]
    B --> C[Conversation Memory]
    B --> D[Tool Detection]
    B --> E[LLM Processing]
    
    D --> F[Web Search Tool]
    D --> G[Code Formatter Tool]
    
    E --> H[Response Generation]
    F --> H
    G --> H
    
    H --> I[User Interface]
    H --> C
```

**ฟีเจอร์สำคัญที่เราได้พัฒนา:**
- **จดจำ** บทสนทนาทั้งหมดของคุณเพื่อรักษาความต่อเนื่องของบริบท
- **ดำเนินการ** ผ่านการเรียกใช้เครื่องมือ ไม่ใช่แค่การสนทนา
- **ทำตาม** รูปแบบการโต้ตอบที่คาดเดาได้
- **จัดการ** การจัดการข้อผิดพลาดและเวิร์กโฟลว์ที่ซับซ้อนโดยอัตโนมัติ

### 🎯 ตรวจสอบความเข้าใจ: สถาปัตยกรรม AI สำหรับใช้งานจริง

**ความเข้าใจด้านสถาปัตยกรรม**: คุณได้สร้างแอปพลิเคชัน AI แบบครบวงจรที่ผสานการจัดการบทสนทนา การเรียกใช้เครื่องมือ และเวิร์กโฟลว์แบบมีโครงสร้าง นี่คือการพัฒนาแอปพลิเคชัน AI ในระดับพร้อมใช้งานจริง

**แนวคิดสำคัญที่เชี่ยวชาญแล้ว**:
- **สถาปัตยกรรมแบบคลาส**: โครงสร้างแอปพลิเคชัน AI ที่เป็นระเบียบและบำรุงรักษาได้
- **การผสานรวมเครื่องมือ**: ฟังก์ชันที่กำหนดเองนอกเหนือจากการสนทนา
- **การจัดการหน่วยความจำ**: บริบทบทสนทนาที่คงอยู่
- **การจัดการข้อผิดพลาด**: การทำงานของแอปพลิเคชันที่แข็งแกร่ง

**ความเชื่อมโยงกับอุตสาหกรรม**: รูปแบบสถาปัตยกรรมที่คุณได้นำไปใช้ (คลาสสำหรับบทสนทนา ระบบเครื่องมือ การจัดการหน่วยความจำ) เป็นรูปแบบเดียวกับที่ใช้ในแอปพลิเคชัน AI ระดับองค์กร เช่น ผู้ช่วย AI ของ Slack, GitHub Copilot และ Microsoft Copilot คุณกำลังสร้างด้วยแนวคิดด้านสถาปัตยกรรมระดับมืออาชีพ

**คำถามชวนคิด**: คุณจะต่อยอดแอปพลิเคชันนี้ให้รองรับผู้ใช้หลายคน การจัดเก็บข้อมูลแบบถาวร หรือการผสานรวมกับฐานข้อมูลภายนอกได้อย่างไร ลองพิจารณาความท้าทายด้านการขยายระบบและการจัดการสถานะ

## งานที่มอบหมาย: สร้างผู้ช่วย AI สำหรับการเรียนของคุณเอง

**วัตถุประสงค์**: สร้างแอปพลิเคชัน AI ที่ช่วยให้นักเรียนเรียนรู้แนวคิดการเขียนโปรแกรม ด้วยการให้คำอธิบาย ตัวอย่างโค้ด และแบบทดสอบแบบโต้ตอบ

### ข้อกำหนด

**ฟีเจอร์หลัก (จำเป็น):**
1. **อินเทอร์เฟซสำหรับสนทนา**: สร้างระบบแชตที่รักษาบริบทระหว่างคำถามหลายข้อ
2. **เครื่องมือเพื่อการเรียนรู้**: สร้างเครื่องมืออย่างน้อยสองอย่างที่ช่วยในการเรียนรู้:
   - เครื่องมืออธิบายโค้ด
   - เครื่องมือสร้างแบบทดสอบแนวคิด
3. **การเรียนรู้เฉพาะบุคคล**: ใช้ system messages เพื่อปรับคำตอบให้เหมาะกับระดับทักษะที่แตกต่างกัน
4. **การจัดรูปแบบคำตอบ**: ใช้เอาต์พุตแบบมีโครงสร้างสำหรับคำถามในแบบทดสอบ

### ขั้นตอนการพัฒนา

**ขั้นตอนที่ 1: ตั้งค่าสภาพแวดล้อม**
```bash
pip install langchain langchain-openai
```

จากนั้นกำหนด `LLM_BASE_URL`, `LLM_API_KEY` และ `LLM_MODEL` ตามที่อธิบายไว้ใน [การเชื่อมต่อกับโมเดล AI](#connecting-to-an-ai-model).

**ขั้นตอนที่ 2: ฟังก์ชันแชตพื้นฐาน**
- สร้างคลาส `StudyAssistant` class
- พัฒนาหน่วยความจำสำหรับบทสนทนา
- เพิ่มการกำหนดบุคลิกภาพเพื่อสนับสนุนการเรียนรู้

**ขั้นตอนที่ 3: เพิ่มเครื่องมือเพื่อการเรียนรู้**
- **ตัวอธิบายโค้ด**: แยกโค้ดออกเป็นส่วน ๆ ที่เข้าใจได้
- **ตัวสร้างแบบทดสอบ**: สร้างคำถามเกี่ยวกับแนวคิดการเขียนโปรแกรม
- **ตัวติดตามความก้าวหน้า**: ติดตามหัวข้อที่เรียนไปแล้ว

**ขั้นตอนที่ 4: ฟีเจอร์เพิ่มเติม (ไม่บังคับ)**
- เพิ่มการส่งคำตอบแบบสตรีมเพื่อประสบการณ์ผู้ใช้ที่ดียิ่งขึ้น
- เพิ่มการโหลดเอกสารเพื่อนำเนื้อหาหลักสูตรมาใช้
- สร้าง embeddings เพื่อดึงเนื้อหาตามความคล้ายคลึง

### เกณฑ์การประเมิน

| ฟีเจอร์ | ยอดเยี่ยม (4) | ดี (3) | พอใช้ (2) | ควรปรับปรุง (1) |
|---------|---------------|----------|------------------|----------------|
| **ลำดับการสนทนา** | คำตอบเป็นธรรมชาติและคำนึงถึงบริบท | รักษาบริบทได้ดี | การสนทนาพื้นฐาน | ไม่มีความจำระหว่างการโต้ตอบ |
| **การผสานรวมเครื่องมือ** | เครื่องมือที่มีประโยชน์หลายรายการทำงานร่วมกันได้อย่างราบรื่น | ติดตั้งเครื่องมืออย่างน้อย 2 รายการได้ถูกต้อง | เครื่องมือพื้นฐาน 1–2 รายการ | เครื่องมือใช้งานไม่ได้ |
| **คุณภาพโค้ด** | โค้ดสะอาด มีเอกสารประกอบดี และจัดการข้อผิดพลาด | โครงสร้างดี มีเอกสารประกอบบางส่วน | ฟังก์ชันพื้นฐานทำงานได้ | โครงสร้างไม่ดี ไม่มีการจัดการข้อผิดพลาด |
| **คุณค่าด้านการศึกษา** | ช่วยในการเรียนรู้อย่างแท้จริงและปรับตัวได้ | สนับสนุนการเรียนรู้ได้ดี | คำอธิบายพื้นฐาน | ประโยชน์ด้านการศึกษามีจำกัด |

### โครงสร้างโค้ดตัวอย่าง

```python
class StudyAssistant:
    def __init__(self, skill_level="beginner"):
        # Initialize LLM, tools, and conversation memory
        pass
    
    def explain_code(self, code, language):
        # Tool: Explain how code works
        pass
    
    def generate_quiz(self, topic, difficulty):
        # Tool: Create practice questions
        pass
    
    def chat(self, user_input):
        # Main conversation interface
        pass

# Example usage
assistant = StudyAssistant(skill_level="intermediate")
response = assistant.chat("Explain how Python functions work")
```

**โจทย์ท้าทายพิเศษ:**
- เพิ่มความสามารถในการรับเสียง/และเอาต์พุต
- สร้างเว็บอินเทอร์เฟซโดยใช้ Streamlit หรือ Flask
- สร้างฐานความรู้จากเนื้อหาหลักสูตรโดยใช้ embeddings
- เพิ่มการติดตามความก้าวหน้าและเส้นทางการเรียนรู้เฉพาะบุคคล

## 📈 ไทม์ไลน์ความเชี่ยวชาญด้านการพัฒนา AI Framework ของคุณ

```mermaid
timeline
    title Production AI Framework Development Journey
    
    section Framework Foundations
        Understanding Abstractions
            : Master framework vs API decisions
            : Learn LangChain core concepts
            : Implement message type systems
        
        Basic Integration
            : Connect to AI providers
            : Handle authentication
            : Manage configuration
    
    section Conversation Systems
        Memory Management
            : Build conversation history
            : Implement context tracking
            : Handle session persistence
        
        Advanced Interactions
            : Master streaming responses
            : Create prompt templates
            : Implement structured output
    
    section Tool Integration
        Custom Tool Development
            : Design tool schemas
            : Implement function calling
            : Handle external APIs
        
        Workflow Automation
            : Chain multiple tools
            : Create decision trees
            : Build agent behaviors
    
    section Production Applications
        Complete System Architecture
            : Combine all framework features
            : Implement error boundaries
            : Create maintainable code
        
        Enterprise Readiness
            : Handle scalability concerns
            : Implement monitoring
            : Build deployment strategies
```

**🎓 หมุดหมายแห่งการสำเร็จการศึกษา**: คุณเชี่ยวชาญการพัฒนา AI framework โดยใช้เครื่องมือและรูปแบบเดียวกับที่ขับเคลื่อนแอปพลิเคชัน AI สมัยใหม่ได้สำเร็จแล้ว ทักษะเหล่านี้เป็นแนวหน้าของการพัฒนาแอปพลิเคชัน AI และเตรียมความพร้อมให้คุณสร้างระบบอัจฉริยะระดับองค์กร

**🔄 ความสามารถขั้นต่อไป**:
- พร้อมสำรวจสถาปัตยกรรม AI ขั้นสูง (เอเจนต์และระบบหลายเอเจนต์)
- พร้อมสร้างระบบ RAG ด้วยฐานข้อมูลเวกเตอร์
- พร้อมสร้างแอปพลิเคชัน AI แบบหลายโมดัล
- มีพื้นฐานพร้อมสำหรับการขยายและเพิ่มประสิทธิภาพแอปพลิเคชัน AI

## สรุป

🎉 ตอนนี้คุณเชี่ยวชาญพื้นฐานการพัฒนา AI framework แล้ว และได้เรียนรู้วิธีสร้างแอปพลิเคชัน AI ที่ซับซ้อนด้วย LangChain เช่นเดียวกับการฝึกงานอย่างครอบคลุมจนสำเร็จ คุณได้สะสมชุดทักษะที่มีประโยชน์มากมาย มาทบทวนสิ่งที่คุณทำสำเร็จกัน

### สิ่งที่คุณได้เรียนรู้

**แนวคิดหลักของ Framework:**
- **ประโยชน์ของ Framework**: เข้าใจว่าเมื่อใดควรเลือกใช้ framework แทนการเรียก API โดยตรง
- **พื้นฐาน LangChain**: การตั้งค่าและกำหนดค่าการเชื่อมต่อโมเดล AI
- **ประเภทข้อความ**: การใช้ `SystemMessage`, `HumanMessage`และ `AIMessage` สำหรับบทสนทนาที่มีโครงสร้าง

**ฟีเจอร์ขั้นสูง:**
- **การเรียกใช้เครื่องมือ**: การสร้างและผสานรวมเครื่องมือที่กำหนดเองเพื่อเพิ่มความสามารถให้ AI
- **หน่วยความจำบทสนทนา**: รักษาบริบทระหว่างการสนทนาหลายรอบ
- **การส่งคำตอบแบบสตรีม**: การส่งคำตอบแบบเรียลไทม์
- **เทมเพลตพรอมต์**: การสร้างพรอมต์แบบไดนามิกที่นำกลับมาใช้ซ้ำได้
- **เอาต์พุตแบบมีโครงสร้าง**: ทำให้คำตอบจาก AI มีรูปแบบสม่ำเสมอและแยกวิเคราะห์ได้
- **Embeddings**: การสร้างความสามารถด้านการค้นหาเชิงความหมายและการประมวลผลเอกสาร

**การประยุกต์ใช้จริง:**
- **การสร้างแอปแบบครบวงจร**: การผสานฟีเจอร์หลายอย่างเข้าด้วยกันเป็นแอปพลิเคชันพร้อมใช้งานจริง
- **การจัดการข้อผิดพลาด**: การจัดการข้อผิดพลาดและการตรวจสอบความถูกต้องอย่างแข็งแกร่ง
- **การผสานรวมเครื่องมือ**: การสร้างเครื่องมือแบบกำหนดเองที่เพิ่มความสามารถให้ AI

### ข้อคิดสำคัญ

> 🎯 **โปรดจำไว้ว่า**: AI framework อย่าง LangChain เป็นเหมือนเพื่อนคู่ใจที่ซ่อนความซับซ้อนและอัดแน่นด้วยฟีเจอร์ เหมาะอย่างยิ่งเมื่อคุณต้องการหน่วยความจำบทสนทนา การเรียกใช้เครื่องมือ หรือทำงานกับโมเดล AI หลายตัวโดยไม่ต้องปวดหัว

**กรอบการตัดสินใจสำหรับการผสานรวม AI:**

```mermaid
flowchart TD
    A[AI Integration Need] --> B{Simple single query?}
    B -->|Yes| C[Direct API calls]
    B -->|No| D{Need conversation memory?}
    D -->|No| E[SDK Integration]
    D -->|Yes| F{Need tools or complex features?}
    F -->|No| G[Framework with basic setup]
    F -->|Yes| H[Full framework implementation]
    
    C --> I[HTTP requests, minimal dependencies]
    E --> J[Provider SDK, model-specific]
    G --> K[LangChain basic chat]
    H --> L[LangChain with tools, memory, agents]
```

### จากนี้คุณจะไปทางไหนต่อ?

**เริ่มสร้างได้เลยตอนนี้:**
- นำแนวคิดเหล่านี้ไปสร้างสิ่งที่ทำให้คุณตื่นเต้น!
- ทดลองใช้โมเดล AI ต่าง ๆ ผ่าน LangChain เปรียบเสมือนสนามเด็กเล่นของโมเดล AI
- สร้างเครื่องมือที่แก้ปัญหาจริงที่คุณพบในการทำงานหรือโครงการ

**พร้อมก้าวสู่ระดับถัดไปแล้วหรือยัง?**
- **AI Agents**: สร้างระบบ AI ที่สามารถวางแผนและดำเนินงานซับซ้อนได้ด้วยตัวเองจริง ๆ
- **RAG (Retrieval-Augmented Generation)**: ผสาน AI เข้ากับฐานความรู้ของคุณเองเพื่อสร้างแอปพลิเคชันทรงพลัง
- **AI แบบหลายโมดัล**: ทำงานกับข้อความ รูปภาพ และเสียงร่วมกันได้ ความเป็นไปได้นั้นไร้ขีดจำกัด!
- **การนำไปใช้งานจริง**: เรียนรู้วิธีขยายแอป AI และเฝ้าติดตามการทำงานในโลกจริง

**เข้าร่วมชุมชน:**
- ชุมชน LangChain ยอดเยี่ยมมากสำหรับการติดตามข่าวสารล่าสุดและเรียนรู้แนวทางปฏิบัติที่ดีที่สุด
- แค็ตตาล็อกโมเดลของ Microsoft Foundry ช่วยให้คุณเข้าถึงโมเดล AI ล้ำสมัย ส่วน Ollama ช่วยให้คุณทดลองใช้งานในเครื่องได้ฟรี
- ฝึกฝนต่อไปด้วยกรณีใช้งานที่หลากหลาย แต่ละโครงการจะสอนสิ่งใหม่ให้คุณ

ตอนนี้คุณมีความรู้ในการสร้างแอปพลิเคชันอัจฉริยะที่โต้ตอบได้และช่วยให้ผู้คนแก้ปัญหาจริงแล้ว เช่นเดียวกับช่างฝีมือยุคเรอเนซองส์ที่ผสานวิสัยทัศน์ทางศิลปะเข้ากับทักษะทางเทคนิค ตอนนี้คุณก็สามารถผสานความสามารถของ AI เข้ากับแอปพลิเคชันที่ใช้งานได้จริงได้แล้ว คำถามคือ คุณจะสร้างอะไร? 🚀

## ความท้าทาย GitHub Copilot Agent 🚀

ใช้โหมด Agent เพื่อทำภารกิจต่อไปนี้ให้สำเร็จ:

**คำอธิบาย:** สร้างผู้ช่วยตรวจสอบโค้ดที่ขับเคลื่อนด้วย AI ขั้นสูง ซึ่งผสานฟีเจอร์หลายอย่างของ LangChain ทั้งการเรียกใช้เครื่องมือ เอาต์พุตแบบมีโครงสร้าง และหน่วยความจำบทสนทนา เพื่อให้ข้อเสนอแนะอย่างครอบคลุมต่อโค้ดที่ส่งเข้ามา

**พรอมต์:** สร้างคลาส CodeReviewAssistant ที่มีคุณสมบัติดังนี้:
1. เครื่องมือวิเคราะห์ความซับซ้อนของโค้ดและเสนอแนะการปรับปรุง
2. เครื่องมือตรวจสอบโค้ดตามแนวทางปฏิบัติที่ดีที่สุด
3. เอาต์พุตแบบมีโครงสร้างโดยใช้โมเดล Pydantic เพื่อให้รูปแบบการตรวจสอบสม่ำเสมอ
4. หน่วยความจำบทสนทนาเพื่อติดตามเซสชันการตรวจสอบ
5. อินเทอร์เฟซแชตหลักที่รองรับการส่งโค้ดและให้ข้อเสนอแนะโดยละเอียดที่นำไปปฏิบัติได้

ผู้ช่วยควรตรวจสอบโค้ดได้หลายภาษา รักษาบริบทระหว่างการส่งโค้ดหลายครั้งในเซสชันเดียว และให้ทั้งคะแนนสรุปกับข้อเสนอแนะการปรับปรุงโดยละเอียด

เรียนรู้เพิ่มเติมเกี่ยวกับ [โหมด agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ได้ที่นี่

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->