# สร้างเกมอวกาศ ตอนที่ 3: เพิ่มการเคลื่อนไหว

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

ลองนึกถึงเกมโปรดของคุณ อะไรทำให้เกมเหล่านั้นน่าหลงใหล ไม่ใช่แค่กราฟิกสวยงาม แต่ยังรวมถึงการเคลื่อนไหวและการตอบสนองต่อการกระทำของคุณด้วย ตอนนี้เกมอวกาศของคุณเหมือนภาพวาดที่สวยงาม แต่เรากำลังจะเพิ่มการเคลื่อนไหวให้เกมมีชีวิตขึ้นมา

ตอนที่วิศวกรของ NASA เขียนโปรแกรมคอมพิวเตอร์นำทางสำหรับภารกิจอะพอลโล พวกเขาเผชิญความท้าทายคล้ายกัน นั่นคือจะทำให้ยานอวกาศตอบสนองต่อคำสั่งของนักบิน พร้อมกับปรับแก้เส้นทางโดยอัตโนมัติได้อย่างไร หลักการที่เราจะเรียนในวันนี้สะท้อนแนวคิดเดียวกัน คือการจัดการการเคลื่อนไหวที่ผู้เล่นควบคุมควบคู่ไปกับพฤติกรรมอัตโนมัติของระบบ

ในบทเรียนนี้ คุณจะได้เรียนรู้วิธีทำให้ยานอวกาศเคลื่อนที่ไปบนหน้าจอ ตอบสนองต่อคำสั่งของผู้เล่น และสร้างรูปแบบการเคลื่อนไหวที่ราบรื่น เราจะแบ่งเนื้อหาออกเป็นแนวคิดย่อยที่เข้าใจง่ายและต่อยอดกันอย่างเป็นธรรมชาติ

เมื่อจบบทเรียน ผู้เล่นจะสามารถบังคับยานฮีโร่ให้บินไปทั่วหน้าจอ ขณะที่ยานศัตรูลาดตระเวนอยู่ด้านบน ที่สำคัญกว่านั้น คุณจะเข้าใจหลักการพื้นฐานที่ขับเคลื่อนระบบการเคลื่อนไหวในเกม

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://ff-quizzes.netlify.app/web/quiz/33)

## ทำความเข้าใจการเคลื่อนไหวในเกม

เกมจะมีชีวิตชีวาเมื่อสิ่งต่าง ๆ เริ่มเคลื่อนไหว ซึ่งโดยพื้นฐานแล้วมีอยู่สองวิธี:

- **การเคลื่อนไหวที่ผู้เล่นควบคุม**: เมื่อคุณกดปุ่มหรือคลิกเมาส์ บางสิ่งก็จะเคลื่อนไหว นี่คือการเชื่อมต่อโดยตรงระหว่างคุณกับโลกในเกม
- **การเคลื่อนไหวอัตโนมัติ**: เมื่อเกมตัดสินใจเคลื่อนย้ายสิ่งต่าง ๆ เอง เช่น ยานศัตรูที่ต้องลาดตระเวนบนหน้าจอ ไม่ว่าคุณจะกำลังทำอะไรอยู่หรือไม่ก็ตาม

การทำให้วัตถุเคลื่อนไหวบนหน้าจอคอมพิวเตอร์ง่ายกว่าที่คิด จำพิกัด x และ y จากวิชาคณิตศาสตร์ได้ไหม เรากำลังใช้สิ่งเดียวกันนี้ ตอนที่กาลิเลโอสังเกตดวงจันทร์ของดาวพฤหัสบดีในปี 1610 เขาก็ทำสิ่งเดียวกันนี้อยู่เป็นหลัก นั่นคือพล็อตตำแหน่งตามเวลาเพื่อทำความเข้าใจรูปแบบการเคลื่อนไหว

การทำให้สิ่งต่าง ๆ เคลื่อนไหวบนหน้าจอก็เหมือนการทำแอนิเมชันจากสมุดภาพพลิก คุณต้องทำตามสามขั้นตอนง่าย ๆ นี้:

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. **อัปเดตตำแหน่ง** – เปลี่ยนตำแหน่งที่วัตถุควรอยู่ (เช่น เลื่อนไปทางขวา 5 พิกเซล)
2. **ลบเฟรมเก่า** – ล้างหน้าจอเพื่อไม่ให้เห็นภาพซ้อนเป็นทาง
3. **วาดเฟรมใหม่** – วางวัตถุไว้ในตำแหน่งใหม่

ทำขั้นตอนเหล่านี้ให้เร็วพอ แล้วก็เรียบร้อย! คุณก็จะได้การเคลื่อนไหวที่ลื่นไหลและให้ความรู้สึกเป็นธรรมชาติแก่ผู้เล่น

ตัวอย่างหน้าตาของโค้ดมีดังนี้:

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**โค้ดนี้ทำอะไรบ้าง:**
- **อัปเดต** พิกัด x ของฮีโร่ทีละ 5 พิกเซลเพื่อให้เคลื่อนที่ในแนวนอน
- **ล้าง** พื้นที่แคนวาสทั้งหมดเพื่อลบเฟรมก่อนหน้า
- **เติม** พื้นหลังสีดำลงในแคนวาส
- **วาด** ภาพฮีโร่ใหม่ในตำแหน่งใหม่

✅ ลองคิดดูว่าทำไมการวาดฮีโร่ใหม่หลายเฟรมต่อวินาทีจึงอาจทำให้ประสิทธิภาพลดลง อ่านเกี่ยวกับ [ทางเลือกอื่นแทนรูปแบบนี้](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## จัดการเหตุการณ์จากแป้นพิมพ์

ขั้นตอนนี้เป็นจุดที่เราเชื่อมการป้อนข้อมูลจากผู้เล่นเข้ากับการกระทำในเกม เมื่อมีคนกดแป้นเว้นวรรคเพื่อยิงเลเซอร์ หรือแตะแป้นลูกศรเพื่อหลบดาวเคราะห์น้อย เกมของคุณต้องตรวจจับและตอบสนองต่อการป้อนข้อมูลนั้น

เหตุการณ์จากแป้นพิมพ์เกิดขึ้นในระดับหน้าต่าง หมายความว่าหน้าต่างเบราว์เซอร์ทั้งหมดกำลังรอรับการกดปุ่มเหล่านั้น ส่วนการคลิกเมาส์สามารถผูกกับองค์ประกอบเฉพาะได้ (เช่น การคลิกปุ่ม)สำหรับเกมอวกาศของเรา เราจะเน้นการควบคุมด้วยแป้นพิมพ์ เพราะสิ่งนี้ทำให้ผู้เล่นได้สัมผัสบรรยากาศเกมอาร์เคดแบบคลาสสิก

เรื่องนี้ทำให้ฉันนึกถึงพนักงานโทรเลขในช่วงคริสต์ศตวรรษที่ 19 ที่ต้องแปลรหัสมอร์สให้เป็นข้อความที่มีความหมาย เรากำลังทำสิ่งคล้ายกัน โดยแปลการกดปุ่มให้เป็นคำสั่งในเกม

ในการจัดการเหตุการณ์ คุณต้องใช้เมธอดของ `addEventListener()` และส่งพารามิเตอร์ป้อนเข้าสองค่าให้เมธอดนั้น พารามิเตอร์ตัวแรกคือชื่อเหตุการณ์ เช่น `keyup`ส่วนพารามิเตอร์ตัวที่สองคือฟังก์ชันที่จะถูกเรียกใช้เมื่อเกิดเหตุการณ์นั้น

ตัวอย่างมีดังนี้:

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**อธิบายสิ่งที่เกิดขึ้นในโค้ดนี้:**
- **รอฟัง** เหตุการณ์จากแป้นพิมพ์ทั่วทั้งหน้าต่าง
- **รับ** ออบเจ็กต์เหตุการณ์ซึ่งมีข้อมูลว่ากดปุ่มใด
- **ตรวจสอบ** ว่าปุ่มที่กดตรงกับปุ่มที่กำหนดหรือไม่ (ในกรณีนี้คือแป้นลูกศรขึ้น)
- **เรียกใช้** โค้ดเมื่อเงื่อนไขเป็นจริง

สำหรับเหตุการณ์จากแป้นพิมพ์ มีคุณสมบัติสองรายการในเหตุการณ์ที่ใช้ตรวจสอบได้ว่ากดปุ่มใด:

- `key` - เป็นรูปแบบสตริงของปุ่มที่กด เช่น `'ArrowUp'`
- `keyCode` - เป็นรูปแบบตัวเลขของปุ่ม เช่น `37`ซึ่งตรงกับ `ArrowLeft`

✅ การจัดการเหตุการณ์จากแป้นพิมพ์มีประโยชน์นอกเหนือจากการพัฒนาเกมด้วย คุณคิดว่าจะนำเทคนิคนี้ไปใช้ทำอะไรได้อีกบ้าง

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### ข้อควรรู้เกี่ยวกับปุ่มพิเศษ!

ปุ่มบางปุ่มมีพฤติกรรมเริ่มต้นของเบราว์เซอร์ติดมาด้วย ซึ่งอาจรบกวนเกมของคุณได้ ปุ่มลูกศรจะเลื่อนหน้าเว็บ ส่วนแป้นเว้นวรรคจะเลื่อนหน้าลง ซึ่งเป็นพฤติกรรมที่คุณไม่ต้องการให้เกิดขึ้นขณะผู้เล่นกำลังบังคับยานอวกาศ

เราสามารถป้องกันพฤติกรรมเริ่มต้นเหล่านี้ แล้วให้เกมจัดการการป้อนข้อมูลแทนได้ แนวคิดนี้คล้ายกับที่นักเขียนโปรแกรมคอมพิวเตอร์ยุคแรกต้องเขียนทับการขัดจังหวะของระบบเพื่อสร้างพฤติกรรมแบบกำหนดเอง เพียงแต่เราทำในระดับเบราว์เซอร์ วิธีการมีดังนี้:

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**ทำความเข้าใจโค้ดป้องกันนี้:**
- **ตรวจสอบ** รหัสปุ่มเฉพาะที่อาจทำให้เกิดพฤติกรรมที่ไม่ต้องการของเบราว์เซอร์
- **ป้องกัน** การทำงานเริ่มต้นของเบราว์เซอร์สำหรับปุ่มลูกศรและแป้นเว้นวรรค
- **อนุญาต** ให้ปุ่มอื่นทำงานได้ตามปกติ
- **ใช้** `e.preventDefault()` เพื่อหยุดพฤติกรรมที่มีมาให้ในเบราว์เซอร์

### 🔄 **ตรวจสอบความเข้าใจ**
**ทำความเข้าใจการจัดการเหตุการณ์**: ก่อนเริ่มเรียนเรื่องการเคลื่อนไหวอัตโนมัติ ตรวจสอบให้แน่ใจว่าคุณสามารถทำสิ่งต่อไปนี้ได้:
- ✅ อธิบายความแตกต่างระหว่างเหตุการณ์ `keydown` กับเหตุการณ์ `keyup` ได้
- ✅ เข้าใจว่าทำไมเราจึงป้องกันพฤติกรรมเริ่มต้นของเบราว์เซอร์
- ✅ อธิบายได้ว่าตัวรับฟังเหตุการณ์เชื่อมการป้อนข้อมูลของผู้ใช้เข้ากับตรรกะของเกมอย่างไร
- ✅ ระบุได้ว่าปุ่มใดอาจรบกวนการควบคุมเกม

**ทดสอบความเข้าใจอย่างรวดเร็ว**: จะเกิดอะไรขึ้นหากคุณไม่ป้องกันพฤติกรรมเริ่มต้นของปุ่มลูกศร
*คำตอบ: เบราว์เซอร์จะเลื่อนหน้าเว็บ ซึ่งรบกวนการเคลื่อนไหวในเกม*

**โครงสร้างระบบเหตุการณ์**: ตอนนี้คุณเข้าใจเรื่องต่อไปนี้แล้ว:
- **การรอฟังเหตุการณ์ในระดับหน้าต่าง**: การรับเหตุการณ์ในระดับเบราว์เซอร์
- **คุณสมบัติของออบเจ็กต์เหตุการณ์**: `key` สตริงเทียบกับ `keyCode` ตัวเลข
- **การป้องกันพฤติกรรมเริ่มต้น**: การหยุดพฤติกรรมที่ไม่ต้องการของเบราว์เซอร์
- **ตรรกะแบบมีเงื่อนไข**: การตอบสนองต่อการกดปุ่มแบบเฉพาะเจาะจง

## การเคลื่อนไหวที่เกมกำหนด

ต่อไปเรามาพูดถึงวัตถุที่เคลื่อนไหวได้โดยไม่ต้องมีการป้อนข้อมูลจากผู้เล่น ลองนึกถึงยานศัตรูที่แล่นข้ามหน้าจอ กระสุนที่พุ่งเป็นเส้นตรง หรือเมฆที่ลอยอยู่ในฉากหลัง การเคลื่อนไหวอัตโนมัติเช่นนี้ทำให้โลกในเกมรู้สึกมีชีวิต แม้ไม่มีใครแตะปุ่มควบคุมก็ตาม

เราใช้ตัวจับเวลาที่มีมาให้ใน JavaScript เพื่ออัปเดตตำแหน่งเป็นช่วงเวลาสม่ำเสมอ แนวคิดนี้คล้ายกับการทำงานของนาฬิกาลูกตุ้ม ซึ่งเป็นกลไกที่ทำงานเป็นจังหวะและกระตุ้นการทำงานตามเวลาที่กำหนดอย่างสม่ำเสมอ วิธีทำอาจง่ายเพียงเท่านี้:

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**โค้ดการเคลื่อนไหวนี้ทำอะไรบ้าง:**
- **สร้าง** ตัวจับเวลาที่ทำงานทุก ๆ 100 มิลลิวินาที
- **อัปเดต** พิกัด y ของศัตรูครั้งละ 10 พิกเซล
- **เก็บ** ID ของช่วงเวลาไว้ เพื่อให้หยุดได้ภายหลังหากจำเป็น
- **เคลื่อนที่** ศัตรูลงด้านล่างของหน้าจอโดยอัตโนมัติ

## ลูปเกม

นี่คือแนวคิดที่เชื่อมทุกอย่างเข้าด้วยกัน นั่นคือลูปเกม หากเกมของคุณเป็นภาพยนตร์ ลูปเกมก็จะเหมือนเครื่องฉายภาพยนตร์ที่ฉายเฟรมต่อเฟรมอย่างรวดเร็ว จนทุกอย่างดูเหมือนเคลื่อนไหวอย่างราบรื่น

ทุกเกมมีลูปแบบนี้ทำงานอยู่เบื้องหลัง เป็นฟังก์ชันที่อัปเดตวัตถุทั้งหมดในเกม วาดหน้าจอใหม่ แล้วทำขั้นตอนนี้ซ้ำอย่างต่อเนื่อง วิธีนี้ช่วยติดตามฮีโร่ ศัตรูทั้งหมด เลเซอร์ที่กำลังบินไปมา และสถานะทั้งหมดของเกม

แนวคิดนี้ทำให้ฉันนึกถึงนักสร้างแอนิเมชันยุคแรกอย่างวอลต์ ดิสนีย์ ที่ต้องวาดตัวละครใหม่ทีละเฟรมเพื่อสร้างภาพลวงตาของการเคลื่อนไหว เรากำลังทำสิ่งเดียวกัน เพียงแต่ใช้โค้ดแทนดินสอ

โดยทั่วไปแล้ว ลูปเกมอาจมีหน้าตาในโค้ดดังนี้:

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**ทำความเข้าใจโครงสร้างลูปเกม:**
- **ล้าง** แคนวาสทั้งหมดเพื่อลบเฟรมก่อนหน้า
- **เติม** สีพื้นหลังแบบสีทึบ
- **วาด** วัตถุทั้งหมดในเกม ณ ตำแหน่งปัจจุบัน
- **ทำซ้ำ** ขั้นตอนนี้ทุก ๆ 200 มิลลิวินาทีเพื่อสร้างแอนิเมชันที่ลื่นไหล
- **จัดการ** อัตราเฟรมด้วยการควบคุมช่วงเวลาของการทำงาน

## ต่อยอดเกมอวกาศ

ตอนนี้เราจะเพิ่มการเคลื่อนไหวให้ฉากนิ่งที่คุณสร้างไว้ก่อนหน้านี้ เราจะเปลี่ยนฉากนั้นจากภาพหน้าจอให้เป็นประสบการณ์แบบโต้ตอบ เราจะทำทีละขั้นตอนเพื่อให้แน่ใจว่าแต่ละส่วนต่อยอดจากส่วนก่อนหน้า

นำโค้ดจากจุดที่เราทำค้างไว้ในบทเรียนก่อนหน้ามาใช้ (หรือเริ่มด้วยโค้ดในโฟลเดอร์ [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) หากต้องการเริ่มต้นใหม่).

**สิ่งที่เราจะสร้างในวันนี้:**
- **การควบคุมฮีโร่**: ใช้ปุ่มลูกศรบังคับยานอวกาศให้เคลื่อนที่ไปทั่วหน้าจอ
- **การเคลื่อนไหวของศัตรู**: ยานเอเลียนเหล่านั้นจะเริ่มเคลื่อนเข้ามา

มาเริ่มลงมือทำฟีเจอร์เหล่านี้กัน

## ขั้นตอนที่แนะนำ

ค้นหาไฟล์ที่เตรียมไว้ให้ในโฟลเดอร์ `your-work` โฟลเดอร์ย่อยนี้ควรมีสิ่งต่อไปนี้:

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

เริ่มโปรเจกต์ของคุณในโฟลเดอร์ `your-work` โดยพิมพ์คำสั่ง:

```bash
cd your-work
npm start
```

**คำสั่งนี้ทำอะไรบ้าง:**
- **ไปยัง** ไดเรกทอรีโปรเจกต์ของคุณ
- **เริ่มต้น** HTTP Server ที่แอดเดรส `http://localhost:5000`
- **ให้บริการ** ไฟล์เกมของคุณเพื่อให้ทดสอบในเบราว์เซอร์ได้

คำสั่งข้างต้นจะเริ่ม HTTP Server ที่แอดเดรส `http://localhost:5000`เปิดเบราว์เซอร์แล้วป้อนแอดเดรสนั้น ตอนนี้ควรแสดงฮีโร่และศัตรูทั้งหมด แต่ยังไม่มีอะไรเคลื่อนไหว!

### เพิ่มโค้ด

1. **เพิ่มออบเจ็กต์เฉพาะสำหรับ** และ `hero`, `enemy` และ `game object`โดยควรมีคุณสมบัติ `x` และ `y` ย้อนกลับไปดู [บทนำเรื่องการสืบทอดและการประกอบออบเจ็กต์](../1-introduction/README.md) หากต้องการทบทวน

   *คำใบ้* `game object` ควรเป็นออบเจ็กต์ที่มี `x` และ `y` รวมถึงความสามารถในการวาดตัวเองลงบนแคนวาส

   > **เคล็ดลับ**: เริ่มจากเพิ่มคลาสใหม่ `GameObject` พร้อมกำหนด constructor ตามด้านล่าง จากนั้นวาดคลาสนั้นลงบนแคนวาส:

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **ทำความเข้าใจคลาสพื้นฐานนี้:**
    - **กำหนด** คุณสมบัติทั่วไปที่ออบเจ็กต์เกมทุกชิ้นใช้ร่วมกัน (ตำแหน่ง ขนาด รูปภาพ)
    - **มี** แฟล็ก `dead` สำหรับติดตามว่าควรลบออบเจ็กต์นี้หรือไม่
    - **มี** เมธอด `draw()` ที่แสดงผลออบเจ็กต์ลงบนแคนวาส
    - **กำหนด** ค่าเริ่มต้นให้คุณสมบัติทั้งหมด ซึ่งคลาสลูกสามารถเขียนทับได้

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    ต่อยอดจาก `GameObject` นี้เพื่อสร้าง `Hero` และ `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **แนวคิดสำคัญในคลาสเหล่านี้:**
    - **สืบทอดคุณสมบัติ** จาก `GameObject` โดยใช้คีย์เวิร์ด `extends` นี้
    - **เรียกใช้** constructor ของคลาสแม่ด้วย `super(x, y)`
    - **กำหนด** ขนาดและคุณสมบัติเฉพาะสำหรับวัตถุแต่ละประเภท
    - **นำไปใช้** การเคลื่อนไหวอัตโนมัติสำหรับศัตรูโดยใช้ `setInterval()`

2. **เพิ่มตัวจัดการเหตุการณ์จากแป้นพิมพ์** เพื่อจัดการการนำทางด้วยปุ่ม (เลื่อนฮีโร่ขึ้น/ลง ซ้าย/ขวา)

   *โปรดจำไว้* ว่านี่คือระบบพิกัดคาร์ทีเซียน โดยมุมซ้ายบนคือ `0,0`นอกจากนี้อย่าลืมเพิ่มโค้ดเพื่อหยุด *พฤติกรรมเริ่มต้น*

   > **เคล็ดลับ**: สร้างฟังก์ชัน `onKeyDown` ของคุณ แล้วผูกฟังก์ชันนั้นเข้ากับ window:

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **ตัวจัดการเหตุการณ์นี้ทำอะไรบ้าง:**
   - **รอฟัง** เหตุการณ์ keydown ที่เกิดขึ้นทั่วทั้งหน้าต่าง
   - **บันทึก** รหัสปุ่มเพื่อช่วยตรวจสอบว่ากำลังกดปุ่มใด
   - **ป้องกัน** พฤติกรรมเริ่มต้นของเบราว์เซอร์สำหรับปุ่มลูกศรและแป้นเว้นวรรค
   - **อนุญาต** ให้ปุ่มอื่นทำงานได้ตามปกติ
   
   ตรวจสอบคอนโซลของเบราว์เซอร์ในขั้นตอนนี้ แล้วดูรหัสปุ่มที่ถูกบันทึกไว้ 

3. **นำ** รูปแบบ [Pub sub pattern](../README.md)มาใช้ เพื่อให้โค้ดของคุณเป็นระเบียบขณะทำส่วนที่เหลือต่อไป

   รูปแบบ Publish-Subscribe ช่วยจัดระเบียบโค้ดโดยแยกการตรวจจับเหตุการณ์ออกจากการจัดการเหตุการณ์ ทำให้โค้ดของคุณเป็นโมดูลมากขึ้นและดูแลรักษาง่ายขึ้น

   คุณทำส่วนสุดท้ายนี้ได้โดย:

   1. **เพิ่มตัวรับฟังเหตุการณ์** บน window:

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **ระบบเหตุการณ์นี้ทำอะไรบ้าง:**
   - **ตรวจจับ** การป้อนข้อมูลจากแป้นพิมพ์และแปลงเป็นเหตุการณ์เกมแบบกำหนดเอง
   - **แยก** การตรวจจับการป้อนข้อมูลออกจากตรรกะของเกม
   - **ทำให้** เปลี่ยนการควบคุมภายหลังได้ง่าย โดยไม่กระทบโค้ดเกม
   - **อนุญาต** ให้หลายระบบตอบสนองต่อการป้อนข้อมูลเดียวกันได้

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **สร้างคลาส EventEmitter** เพื่อเผยแพร่และสมัครรับข้อความ:

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. **เพิ่มค่าคงที่** แล้วตั้งค่า EventEmitter:

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **ทำความเข้าใจการตั้งค่า:**
   - **กำหนด** ค่าคงที่ของข้อความเพื่อป้องกันการพิมพ์ผิดและช่วยให้ปรับโครงสร้างโค้ดได้ง่ายขึ้น
   - **ประกาศ** ตัวแปรสำหรับรูปภาพ บริบทแคนวาส และสถานะเกม
   - **สร้าง** ตัวส่งเหตุการณ์ส่วนกลางสำหรับระบบ pub/sub
   - **เริ่มต้น** อาร์เรย์สำหรับเก็บออบเจ็กต์เกมทั้งหมด

   4. **เริ่มต้นเกม**

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. **ตั้งค่าลูปเกม**

   ปรับโครงสร้างฟังก์ชัน `window.onload` เพื่อเริ่มต้นเกมและตั้งค่าลูปเกมให้ทำงานเป็นช่วงเวลาที่เหมาะสม นอกจากนี้คุณจะเพิ่มลำแสงเลเซอร์ด้วย:

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **ทำความเข้าใจการตั้งค่าเกม:**
   - **รอ** ให้หน้าเว็บโหลดเสร็จสมบูรณ์ก่อนเริ่มทำงาน
   - **ดึง** องค์ประกอบแคนวาสและบริบทการเรนเดอร์แบบ 2 มิติ
   - **โหลด** แอสเซ็ตรูปภาพทั้งหมดแบบอะซิงโครนัสโดยใช้ `await`
   - **เริ่ม** ให้ลูปเกมทำงานทุก ๆ 100 มิลลิวินาที (10 FPS)
   - **ล้าง** และวาดหน้าจอทั้งหมดใหม่ในแต่ละเฟรม

5. **เพิ่มโค้ด** เพื่อเคลื่อนที่ศัตรูตามช่วงเวลาที่กำหนด

    ปรับโครงสร้างฟังก์ชัน `createEnemies()` เพื่อสร้างศัตรูและเพิ่มพวกมันลงในคลาส gameObjects ใหม่:

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **การสร้างศัตรูทำอะไรบ้าง:**
    - **คำนวณ** ตำแหน่งเพื่อจัดศัตรูให้อยู่กึ่งกลางหน้าจอ
    - **สร้าง** ตารางศัตรูโดยใช้ลูปซ้อนกัน
    - **กำหนด** รูปภาพศัตรูให้กับออบเจ็กต์ศัตรูแต่ละตัว
    - **เพิ่ม** ศัตรูแต่ละตัวลงในอาร์เรย์ออบเจ็กต์เกมส่วนกลาง
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **การสร้างฮีโร่ทำอะไรบ้าง:**
    - **จัดตำแหน่ง** ฮีโร่ไว้ที่กึ่งกลางด้านล่างของหน้าจอ
    - **กำหนด** รูปภาพฮีโร่ให้กับออบเจ็กต์ฮีโร่
    - **เพิ่ม** ฮีโร่ลงในอาร์เรย์ออบเจ็กต์เกมเพื่อใช้เรนเดอร์

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **ทำความเข้าใจฟังก์ชันวาดภาพ:**
    - **วนซ้ำ** ผ่านออบเจ็กต์เกมทั้งหมดในอาร์เรย์
    - **เรียกใช้** เมธอด `draw()` กับออบเจ็กต์แต่ละตัว
    - **ส่งผ่าน** บริบทแคนวาสเพื่อให้ออบเจ็กต์วาดตัวเองได้

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## ภารกิจท้าทาย GitHub Copilot Agent 🚀

นี่คือภารกิจท้าทายที่จะช่วยให้เกมของคุณดูสมบูรณ์ยิ่งขึ้น: เพิ่มขอบเขตและการควบคุมที่ลื่นไหล ตอนนี้ฮีโร่ของคุณบินออกนอกหน้าจอได้ และการเคลื่อนที่อาจดูสะดุด

**ภารกิจของคุณ:** ทำให้ยานอวกาศของคุณสมจริงยิ่งขึ้นด้วยการกำหนดขอบเขตหน้าจอและการเคลื่อนที่ที่ลื่นไหล ซึ่งคล้ายกับระบบควบคุมการบินของ NASA ที่ป้องกันไม่ให้ยานอวกาศทำงานเกินขีดจำกัดที่ปลอดภัย

**สิ่งที่ต้องสร้าง:** สร้างระบบที่คอยให้ยานอวกาศฮีโร่อยู่บนหน้าจอ และทำให้การควบคุมลื่นไหล เมื่อผู้เล่นกดปุ่มลูกศรค้างไว้ ยานควรเคลื่อนที่ต่อเนื่องอย่างนุ่มนวล แทนที่จะขยับเป็นช่วง ๆ ลองเพิ่มการตอบสนองทางภาพเมื่อยานไปถึงขอบหน้าจอ เช่น เอฟเฟกต์ละเอียดอ่อนที่บอกตำแหน่งขอบเขตของพื้นที่เล่น

ดูข้อมูลเพิ่มเติมเกี่ยวกับ [โหมด Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ได้ที่นี่

## 🚀 ภารกิจท้าทาย

การจัดระเบียบโค้ดจะยิ่งสำคัญขึ้นเมื่อโปรเจ็กต์เติบโต คุณอาจสังเกตเห็นว่าไฟล์ของคุณเริ่มแน่นไปด้วยฟังก์ชัน ตัวแปร และคลาสที่ปะปนกัน เรื่องนี้ชวนให้นึกถึงวิศวกรที่จัดระเบียบโค้ดของภารกิจอะพอลโล ซึ่งต้องสร้างระบบที่ชัดเจนและดูแลรักษาง่าย เพื่อให้หลายทีมทำงานร่วมกันได้พร้อมกัน

**ภารกิจของคุณ:**
ลองคิดแบบสถาปนิกซอฟต์แวร์ คุณจะจัดระเบียบโค้ดอย่างไรเพื่อให้หกเดือนจากนี้ (คุณหรือเพื่อนร่วมทีม) ยังเข้าใจได้ว่าเกิดอะไรขึ้น แม้ตอนนี้ทุกอย่างจะยังอยู่ในไฟล์เดียว คุณก็จัดระเบียบให้ดีขึ้นได้:

- **จัดกลุ่มฟังก์ชันที่เกี่ยวข้อง** ไว้ด้วยกัน พร้อมหัวข้อความคิดเห็นที่ชัดเจน
- **แยกหน้าที่รับผิดชอบ** —แยกตรรกะของเกมออกจากการเรนเดอร์
- **ใช้รูปแบบการตั้งชื่อ** ตัวแปรและฟังก์ชันอย่างสม่ำเสมอ
- **สร้างโมดูล** หรือเนมสเปซเพื่อจัดระเบียบส่วนต่าง ๆ ของเกม
- **เพิ่มเอกสารประกอบ** ที่อธิบายจุดประสงค์ของแต่ละส่วนหลัก

**คำถามชวนคิด:**
- ส่วนใดของโค้ดที่คุณเข้าใจได้ยากที่สุดเมื่อกลับมาอ่านอีกครั้ง
- คุณจะจัดระเบียบโค้ดอย่างไรให้ผู้อื่นเข้ามามีส่วนร่วมได้ง่ายขึ้น
- จะเกิดอะไรขึ้นหากคุณต้องการเพิ่มฟีเจอร์ใหม่ เช่น ไอเท็มเพิ่มพลังหรือศัตรูประเภทต่าง ๆ

## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://ff-quizzes.netlify.app/web/quiz/34)

## ทบทวนและศึกษาด้วยตนเอง

เราสร้างทุกอย่างขึ้นมาใหม่ตั้งแต่ต้น ซึ่งยอดเยี่ยมต่อการเรียนรู้ แต่มีความลับเล็ก ๆ ที่อยากบอก—มีเฟรมเวิร์ก JavaScript ดี ๆ มากมายที่ช่วยจัดการงานหนักให้คุณได้ เมื่อคุณคุ้นเคยกับพื้นฐานที่เราเรียนกันแล้ว ก็คุ้มค่าที่จะ [สำรวจตัวเลือกที่มี](https://github.com/collections/javascript-game-engines).

ลองนึกถึงเฟรมเวิร์กเหมือนกล่องเครื่องมือที่มีอุปกรณ์ครบครัน แทนที่จะต้องทำเครื่องมือทุกชิ้นเอง เฟรมเวิร์กช่วยแก้ปัญหาการจัดระเบียบโค้ดหลายอย่างที่เราคุยกันไปแล้ว และยังมีฟีเจอร์ที่อาจต้องใช้เวลาหลายสัปดาห์ในการสร้างเอง

**เรื่องที่น่าสำรวจ:**
- วิธีที่เอนจินเกมจัดระเบียบโค้ด—คุณจะทึ่งกับรูปแบบอันชาญฉลาดที่พวกมันใช้
- เทคนิคเพิ่มประสิทธิภาพเพื่อให้เกมแคนวาสทำงานได้ลื่นไหลสุด ๆ  
- ฟีเจอร์ JavaScript สมัยใหม่ที่ช่วยให้โค้ดสะอาดและดูแลรักษาง่ายขึ้น
- แนวทางต่าง ๆ ในการจัดการออบเจ็กต์เกมและความสัมพันธ์ระหว่างกัน

## 🎯 ไทม์ไลน์สู่ความเชี่ยวชาญด้านแอนิเมชันเกม

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ สรุปชุดเครื่องมือพัฒนาเกมของคุณ

เมื่อเรียนบทนี้จบ คุณจะเชี่ยวชาญเรื่องต่อไปนี้:
- **หลักการแอนิเมชัน**: การเคลื่อนที่ตามเฟรมและการเปลี่ยนผ่านที่ลื่นไหล
- **การเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์**: การจัดการอินพุตจากแป้นพิมพ์ด้วยการจัดการเหตุการณ์ที่เหมาะสม
- **การออกแบบเชิงวัตถุ**: ลำดับชั้นการสืบทอดและอินเทอร์เฟซแบบพหุสัณฐาน
- **รูปแบบการสื่อสาร**: สถาปัตยกรรม pub/sub เพื่อให้โค้ดดูแลรักษาได้ง่าย
- **สถาปัตยกรรมลูปเกม**: วงจรการอัปเดตและเรนเดอร์แบบเรียลไทม์
- **ระบบอินพุต**: การกำหนดค่าการควบคุมของผู้ใช้พร้อมการป้องกันการทำงานเริ่มต้น
- **การจัดการแอสเซ็ต**: การโหลดสไปรต์และเทคนิคการเรนเดอร์อย่างมีประสิทธิภาพ

### ⚡ **สิ่งที่คุณทำได้ใน 5 นาทีถัดไป**
- [ ] เปิดคอนโซลเบราว์เซอร์แล้วลองใช้ `addEventListener('keydown', console.log)` เพื่อดูเหตุการณ์จากแป้นพิมพ์
- [ ] สร้างองค์ประกอบ div ง่าย ๆ แล้วเคลื่อนที่ไปมาด้วยปุ่มลูกศร
- [ ] ทดลองใช้ `setInterval` เพื่อสร้างการเคลื่อนที่ต่อเนื่อง
- [ ] ลองป้องกันการทำงานเริ่มต้นด้วย `event.preventDefault()`

### 🎯 **สิ่งที่คุณทำได้ภายในชั่วโมงนี้**
- [ ] ทำแบบทดสอบหลังเรียนให้เสร็จและทำความเข้าใจการเขียนโปรแกรมที่ขับเคลื่อนด้วยเหตุการณ์
- [ ] สร้างยานอวกาศฮีโร่ที่เคลื่อนที่ได้พร้อมการควบคุมด้วยแป้นพิมพ์เต็มรูปแบบ
- [ ] สร้างรูปแบบการเคลื่อนที่ของศัตรูที่ลื่นไหล
- [ ] เพิ่มขอบเขตเพื่อป้องกันไม่ให้ออบเจ็กต์เกมออกนอกหน้าจอ
- [ ] สร้างระบบตรวจจับการชนพื้นฐานระหว่างออบเจ็กต์เกม

### 📅 **เส้นทางการเรียนรู้แอนิเมชันตลอดหนึ่งสัปดาห์**
- [ ] สร้างเกมอวกาศให้สมบูรณ์ พร้อมการเคลื่อนไหวและปฏิสัมพันธ์ที่ประณีต
- [ ] เพิ่มรูปแบบการเคลื่อนที่ขั้นสูง เช่น การเคลื่อนที่เป็นเส้นโค้ง การเร่งความเร็ว และฟิสิกส์
- [ ] สร้างการเปลี่ยนผ่านที่ลื่นไหลและฟังก์ชัน easing
- [ ] สร้างเอฟเฟกต์อนุภาคและระบบตอบสนองทางภาพ
- [ ] ปรับประสิทธิภาพเกมให้เล่นได้ลื่นไหลที่ 60fps
- [ ] เพิ่มการควบคุมด้วยการสัมผัสบนมือถือและการออกแบบที่ปรับตามหน้าจอ

### 🌟 **การพัฒนาแบบโต้ตอบตลอดหนึ่งเดือน**
- [ ] สร้างแอปพลิเคชันแบบโต้ตอบที่ซับซ้อนด้วยระบบแอนิเมชันขั้นสูง
- [ ] เรียนรู้ไลบรารีแอนิเมชันอย่าง GSAP หรือสร้างเอนจินแอนิเมชันของคุณเอง
- [ ] ร่วมพัฒนาโครงการเกมและแอนิเมชันแบบโอเพนซอร์ส
- [ ] เชี่ยวชาญการปรับประสิทธิภาพสำหรับแอปพลิเคชันที่ใช้กราฟิกหนัก
- [ ] สร้างเนื้อหาให้ความรู้เกี่ยวกับการพัฒนาเกมและแอนิเมชัน
- [ ] สร้างพอร์ตโฟลิโอที่แสดงทักษะการเขียนโปรแกรมแบบโต้ตอบขั้นสูง

**การนำไปใช้ในโลกจริง**: ทักษะแอนิเมชันเกมของคุณนำไปใช้ได้โดยตรงกับ:
- **เว็บแอปพลิเคชันแบบโต้ตอบ**: แดชบอร์ดแบบไดนามิกและอินเทอร์เฟซเรียลไทม์
- **การแสดงข้อมูลเป็นภาพ**: แผนภูมิแบบเคลื่อนไหวและกราฟิกแบบโต้ตอบ
- **ซอฟต์แวร์เพื่อการศึกษา**: การจำลองแบบโต้ตอบและเครื่องมือการเรียนรู้
- **การพัฒนาบนมือถือ**: เกมที่ควบคุมด้วยการสัมผัสและการจัดการท่าทาง
- **แอปพลิเคชันเดสก์ท็อป**: แอป Electron ที่มีแอนิเมชันลื่นไหล
- **แอนิเมชันบนเว็บ**: ไลบรารีแอนิเมชัน CSS และ JavaScript

**ทักษะวิชาชีพที่ได้รับ**: ตอนนี้คุณสามารถ:
- **ออกแบบสถาปัตยกรรม** ระบบที่ขับเคลื่อนด้วยเหตุการณ์และรองรับความซับซ้อนที่เพิ่มขึ้น
- **สร้าง** แอนิเมชันที่ลื่นไหลโดยใช้หลักการทางคณิตศาสตร์
- **แก้ไขข้อบกพร่อง** ของระบบปฏิสัมพันธ์ที่ซับซ้อนด้วยเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์
- **ปรับประสิทธิภาพ** เกมสำหรับอุปกรณ์และเบราว์เซอร์ที่หลากหลาย
- **ออกแบบ** โครงสร้างโค้ดที่ดูแลรักษาง่ายโดยใช้รูปแบบที่ผ่านการพิสูจน์แล้ว

**แนวคิดการพัฒนาเกมที่เชี่ยวชาญแล้ว**:
- **การจัดการอัตราเฟรม**: ทำความเข้าใจ FPS และการควบคุมเวลา
- **การจัดการอินพุต**: ระบบแป้นพิมพ์และเหตุการณ์ข้ามแพลตฟอร์ม
- **วงจรชีวิตของออบเจ็กต์**: รูปแบบการสร้าง การอัปเดต และการทำลาย
- **การซิงโครไนซ์สถานะ**: รักษาสถานะเกมให้สอดคล้องกันในทุกเฟรม
- **สถาปัตยกรรมเหตุการณ์**: การสื่อสารแบบแยกส่วนระหว่างระบบเกม

**ก้าวต่อไป**: คุณพร้อมเพิ่มระบบตรวจจับการชน ระบบคะแนน เอฟเฟกต์เสียง หรือสำรวจเฟรมเวิร์กเกมสมัยใหม่อย่าง Phaser หรือ Three.js แล้ว!

🌟 **ปลดล็อกความสำเร็จ**: คุณสร้างระบบเกมแบบโต้ตอบที่สมบูรณ์ พร้อมรูปแบบสถาปัตยกรรมระดับมืออาชีพแล้ว!

## งานที่มอบหมาย

[ใส่คำอธิบายในโค้ด](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->