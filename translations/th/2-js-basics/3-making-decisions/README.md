# พื้นฐาน JavaScript: การตัดสินใจ

![พื้นฐาน JavaScript - การตัดสินใจ](../../../../translated_images/th/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> สเก็ตช์โน้ตโดย [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

คุณเคยสงสัยไหมว่าแอปพลิเคชันตัดสินใจอย่างชาญฉลาดได้อย่างไร เช่น ระบบนำทางเลือกเส้นทางที่เร็วที่สุดอย่างไร หรือเทอร์โมสตัทตัดสินใจเปิดเครื่องทำความร้อนเมื่อใด นี่คือแนวคิดพื้นฐานของการตัดสินใจในการเขียนโปรแกรม

เช่นเดียวกับที่เครื่องวิเคราะห์ของ Charles Babbage ถูกออกแบบมาให้ทำตามลำดับการทำงานที่แตกต่างกันตามเงื่อนไข โปรแกรม JavaScript สมัยใหม่ก็ต้องตัดสินใจเลือกตามสถานการณ์ที่หลากหลาย ความสามารถในการแยกแขนงและตัดสินใจนี้เองที่เปลี่ยนโค้ดแบบคงที่ให้กลายเป็นแอปพลิเคชันที่ตอบสนองและชาญฉลาด

ในบทเรียนนี้ คุณจะได้เรียนรู้วิธีนำตรรกะแบบมีเงื่อนไขไปใช้ในโปรแกรม เราจะสำรวจคำสั่งเงื่อนไข ตัวดำเนินการเปรียบเทียบ และนิพจน์เชิงตรรกะ ซึ่งช่วยให้โค้ดประเมินสถานการณ์และตอบสนองได้อย่างเหมาะสม

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://ff-quizzes.netlify.app/web/quiz/11)

ความสามารถในการตัดสินใจและควบคุมลำดับการทำงานของโปรแกรมเป็นพื้นฐานสำคัญของการเขียนโปรแกรม ส่วนนี้จะกล่าวถึงวิธีควบคุมเส้นทางการทำงานของโปรแกรม JavaScript โดยใช้ค่าบูลีนและตรรกะแบบมีเงื่อนไข

[![การตัดสินใจ](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 คลิกภาพด้านบนเพื่อดูวิดีโอเกี่ยวกับการตัดสินใจ

> คุณสามารถเรียนบทเรียนนี้ได้ที่ [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## ทบทวนเรื่องบูลีนโดยย่อ

ก่อนจะเรียนรู้เรื่องการตัดสินใจ เรามาทบทวนค่าบูลีนจากบทเรียนก่อนหน้ากัน ค่าชนิดนี้ตั้งชื่อตามนักคณิตศาสตร์ George Boole และใช้แทนสถานะสองแบบ คือ `true` หรือ `false`ไม่มีความกำกวมและไม่มีค่ากึ่งกลาง

ค่าแบบสองสถานะเหล่านี้เป็นรากฐานของตรรกะการคำนวณทั้งหมด การตัดสินใจทุกอย่างที่โปรแกรมของคุณทำ ท้ายที่สุดแล้วล้วนลดรูปเป็นการประเมินค่าบูลีน

การสร้างตัวแปรบูลีนนั้นทำได้ง่าย ๆ ดังนี้

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

โค้ดนี้สร้างตัวแปรสองตัวที่กำหนดค่าแบบบูลีนไว้อย่างชัดเจน

✅ คำว่า Boolean ตั้งชื่อตาม George Boole นักคณิตศาสตร์ นักปรัชญา และนักตรรกศาสตร์ชาวอังกฤษ (1815–1864).

## ตัวดำเนินการเปรียบเทียบและค่าบูลีน

ในทางปฏิบัติ คุณแทบจะไม่กำหนดค่าบูลีนด้วยตนเอง แต่จะสร้างค่าบูลีนจากการประเมินเงื่อนไขแทน เช่น “ตัวเลขนี้มากกว่าอีกตัวหรือไม่” หรือ “ค่าเหล่านี้เท่ากันหรือไม่”

ตัวดำเนินการเปรียบเทียบช่วยให้ประเมินเงื่อนไขเหล่านี้ได้ โดยจะเปรียบเทียบค่าและคืนผลลัพธ์แบบบูลีนตามความสัมพันธ์ระหว่างตัวถูกดำเนินการ

| สัญลักษณ์ | คำอธิบาย                                                                                                                                                   | ตัวอย่าง            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | **น้อยกว่า**: เปรียบเทียบค่าสองค่าและคืนค่า `true` ชนิดข้อมูลบูลีน หากค่าทางด้านซ้ายน้อยกว่าค่าทางด้านขวา                              | `5 < 6 // true`    |
| `<=`   | **น้อยกว่าหรือเท่ากับ**: เปรียบเทียบค่าสองค่าและคืนค่า `true` ชนิดข้อมูลบูลีน หากค่าทางด้านซ้ายน้อยกว่าหรือเท่ากับค่าทางด้านขวา      | `5 <= 6 // true`   |
| `>`    | **มากกว่า**: เปรียบเทียบค่าสองค่าและคืนค่า `true` ชนิดข้อมูลบูลีน หากค่าทางด้านซ้ายมากกว่าค่าทางด้านขวา                         | `5 > 6 // false`   |
| `>=`   | **มากกว่าหรือเท่ากับ**: เปรียบเทียบค่าสองค่าและคืนค่า `true` ชนิดข้อมูลบูลีน หากค่าทางด้านซ้ายมากกว่าหรือเท่ากับค่าทางด้านขวา | `5 >= 6 // false`  |
| `===`  | **เท่ากันทุกประการ**: เปรียบเทียบค่าสองค่าและคืนค่า `true` ชนิดข้อมูลบูลีน หากค่าทางด้านซ้ายและขวาเท่ากัน และมีชนิดข้อมูลเดียวกัน       | `5 === 6 // false` |
| `!==`  | **ไม่เท่ากัน**: เปรียบเทียบค่าสองค่าและคืนค่าบูลีนที่ตรงข้ามกับค่าที่ตัวดำเนินการเท่ากันทุกประการจะคืนให้                                    | `5 !== 6 // true`  |

✅ ลองเขียนนิพจน์เปรียบเทียบในคอนโซลของเบราว์เซอร์เพื่อทดสอบความเข้าใจ มีค่าที่คืนมาค่าใดทำให้คุณประหลาดใจไหม

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **ทดสอบความเข้าใจเรื่องการเปรียบเทียบ: ทำความเข้าใจตรรกะบูลีน**

**ทดสอบความเข้าใจเรื่องการเปรียบเทียบ:**
- คุณคิดว่าเหตุใด `===` (การเท่ากันทุกประการ) จึงมักเป็นตัวเลือกที่ดีกว่า `==` (การเท่ากันแบบหลวม)?
- คุณคาดเดาได้ไหมว่า `5 === '5'` จะคืนค่าอะไร แล้ว `5 == '5'`?
- แตกต่างกันอย่างไรระหว่าง `!==` กับ `!=`?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> **เคล็ดลับจากผู้เชี่ยวชาญ**: ใช้ `===` และ `!==` สำหรับตรวจสอบความเท่ากันเสมอ เว้นแต่คุณต้องการแปลงชนิดข้อมูลโดยเฉพาะ วิธีนี้ช่วยป้องกันพฤติกรรมที่ไม่คาดคิด!

## คำสั่ง If

คำสั่ง `if` เปรียบเสมือนการถามคำถามในโค้ดของคุณว่า “ถ้าเงื่อนไขนี้เป็นจริง ก็ทำสิ่งนี้” นี่น่าจะเป็นเครื่องมือที่สำคัญที่สุดที่คุณจะใช้ในการตัดสินใจใน JavaScript

วิธีทำงานมีดังนี้

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

ใส่เงื่อนไขไว้ในวงเล็บ และถ้าเงื่อนไขนั้นเป็น `true`JavaScript จะเรียกใช้โค้ดภายในวงเล็บปีกกา แต่ถ้าเป็น `false`JavaScript ก็จะข้ามโค้ดทั้งบล็อกนั้นไป

คุณมักใช้ตัวดำเนินการเปรียบเทียบเพื่อสร้างเงื่อนไขเหล่านี้ มาดูตัวอย่างการใช้งานจริงกัน

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

เนื่องจาก `1000 >= 800` ประเมินค่าได้เป็น `true`โค้ดภายในบล็อกจึงทำงานและแสดงข้อความ “กำลังซื้อแล็ปท็อปเครื่องใหม่!” ในคอนโซล

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## คำสั่ง If..Else

แต่ถ้าคุณต้องการให้โปรแกรมทำสิ่งอื่นเมื่อเงื่อนไขเป็นเท็จล่ะ ตรงนี้เองที่ `else` เข้ามาช่วย เปรียบเสมือนแผนสำรอง

คำสั่ง `else` ช่วยให้คุณระบุได้ว่า “ถ้าเงื่อนไขนี้ไม่เป็นจริง ให้ทำสิ่งอื่นแทน”

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

เนื่องจากตอนนี้ `500 >= 800` เป็นค่า `false`JavaScript จึงข้ามบล็อกแรกและเรียกใช้บล็อก `else` แทน คุณจะเห็นข้อความ “ยังซื้อแล็ปท็อปเครื่องใหม่ไม่ไหว!” ในคอนโซล

✅ ทดสอบความเข้าใจเกี่ยวกับโค้ดนี้และโค้ดถัดไป โดยเรียกใช้ในคอนโซลของเบราว์เซอร์ เปลี่ยนค่าของตัวแปร currentMoney และ laptopPrice เพื่อเปลี่ยนค่าที่คืน `console.log()`.

### 🎯 **ทดสอบตรรกะ If-Else: เส้นทางการทำงานที่แตกแขนง**

**ประเมินความเข้าใจเกี่ยวกับตรรกะเงื่อนไข:**
- จะเกิดอะไรขึ้นถ้า `currentMoney` มีค่าเท่ากันทุกประการกับ `laptopPrice`?
- คุณนึกถึงสถานการณ์จริงที่ตรรกะ if-else มีประโยชน์ได้ไหม
- คุณจะขยายโค้ดนี้ให้รองรับช่วงราคาหลายช่วงได้อย่างไร

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> **ข้อควรรู้**: If-else ทำให้มีการเลือกเส้นทางเพียงเส้นทางเดียว จึงมั่นใจได้ว่าโปรแกรมจะตอบสนองต่อทุกเงื่อนไขเสมอ!

## คำสั่ง Switch

บางครั้งคุณต้องเปรียบเทียบค่าหนึ่งค่ากับตัวเลือกหลายรายการ แม้จะเขียนคำสั่ง `if..else` ต่อกันหลายคำสั่งได้ แต่วิธีนี้จะยุ่งยากขึ้นเรื่อย ๆ คำสั่ง `switch` ช่วยจัดโครงสร้างให้เป็นระเบียบมากขึ้นเมื่อต้องจัดการกับค่าที่แยกจากกันหลายค่า

แนวคิดนี้คล้ายกับระบบสวิตช์เชิงกลที่ใช้ในชุมสายโทรศัพท์ยุคแรก โดยค่าขาเข้าหนึ่งค่าจะเป็นตัวกำหนดว่าโปรแกรมจะทำงานตามเส้นทางใด

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

โครงสร้างมีดังนี้
- JavaScript ประเมินนิพจน์หนึ่งครั้ง
- จากนั้นตรวจดูแต่ละ `case` เพื่อหาค่าที่ตรงกัน
- เมื่อพบค่าที่ตรงกัน ก็จะเรียกใช้บล็อกโค้ดนั้น
- คำสั่ง `break` บอกให้ JavaScript หยุดและออกจาก switch
- ถ้าไม่มีกรณีใดตรงกัน ก็จะเรียกใช้บล็อก `default` แทน (หากมีระบุไว้)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

ในตัวอย่างนี้ JavaScript เห็นว่า `dayNumber` มีค่าเป็น `2`จึงพบ `case 2`ที่ตรงกัน และกำหนดค่า `dayName` เป็น “Tuesday” จากนั้นจึงออกจาก switch ผลลัพธ์คือข้อความ “Today is Tuesday” ถูกบันทึกลงในคอนโซล

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ ทดสอบความเข้าใจเกี่ยวกับโค้ดนี้และโค้ดถัดไป โดยเรียกใช้ในคอนโซลของเบราว์เซอร์ เปลี่ยนค่าของตัวแปร a เพื่อเปลี่ยนค่าที่คืน `console.log()`.

### 🔄 **ทำความเข้าใจคำสั่ง Switch: ตัวเลือกหลายรายการ**

**ทดสอบความเข้าใจเรื่อง switch:**
- จะเกิดอะไรขึ้นถ้าคุณลืมใส่คำสั่ง `break` ?
- คุณจะใช้ `switch` แทนคำสั่ง `if-else` หลายคำสั่งเมื่อใด
- เหตุใด `default` จึงมีประโยชน์ แม้ว่าคุณคิดว่าครอบคลุมทุกกรณีแล้ว

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> **แนวทางปฏิบัติที่ดี**: ใช้ `switch` เมื่อต้องเปรียบเทียบตัวแปรหนึ่งตัวกับค่าเฉพาะหลายค่า ใช้ `if-else` เมื่อตรวจสอบช่วงค่าหรือเงื่อนไขที่ซับซ้อน!

## ตัวดำเนินการเชิงตรรกะและค่าบูลีน

การตัดสินใจที่ซับซ้อนมักต้องประเมินหลายเงื่อนไขพร้อมกัน เช่นเดียวกับพีชคณิตบูลีนที่ช่วยให้นักคณิตศาสตร์รวมพจน์เชิงตรรกะเข้าด้วยกัน การเขียนโปรแกรมก็มีตัวดำเนินการเชิงตรรกะไว้เชื่อมเงื่อนไขบูลีนหลายข้อ

ตัวดำเนินการเหล่านี้ช่วยให้สร้างตรรกะเงื่อนไขที่ซับซ้อนได้ โดยรวมการประเมินค่าจริง/หรือเท็จแบบง่าย ๆ เข้าด้วยกัน

| สัญลักษณ์ | คำอธิบาย                                                                                     | ตัวอย่าง                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | **AND เชิงตรรกะ**: เปรียบเทียบนิพจน์บูลีนสองนิพจน์ และคืนค่าเป็นจริง **เฉพาะ** เมื่อทั้งสองด้านเป็นจริง | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | **OR เชิงตรรกะ**: เปรียบเทียบนิพจน์บูลีนสองนิพจน์ และคืนค่าเป็นจริงเมื่อมีอย่างน้อยหนึ่งด้านเป็นจริง     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | **NOT เชิงตรรกะ**: คืนค่าตรงข้ามกับค่าของนิพจน์บูลีน                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

ตัวดำเนินการเหล่านี้ช่วยให้คุณรวมเงื่อนไขในรูปแบบที่เป็นประโยชน์ได้
- AND (`&&`) หมายความว่าทั้งสองเงื่อนไขต้องเป็นจริง
- OR (`||`) หมายความว่าต้องมีอย่างน้อยหนึ่งเงื่อนไขเป็นจริง  
- NOT (`!`) เปลี่ยนค่าจริงเป็นเท็จ (และในทางกลับกัน)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## เงื่อนไขและการตัดสินใจด้วยตัวดำเนินการเชิงตรรกะ

มาดูตัวอย่างการใช้งานตัวดำเนินการเชิงตรรกะเหล่านี้ในสถานการณ์ที่สมจริงยิ่งขึ้นกัน

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

ในตัวอย่างนี้ เราคำนวณราคาหลังหักส่วนลด 20% (640)จากนั้นประเมินว่าเงินที่มีอยู่เพียงพอกับราคาเต็มหรือราคาหลังหักส่วนลดอย่างใดอย่างหนึ่งหรือไม่ เนื่องจาก 600 ถึงเกณฑ์ราคาหลังหักส่วนลดที่ 640 เงื่อนไขจึงประเมินได้เป็นจริง

### 🧮 **ทดสอบตัวดำเนินการเชิงตรรกะ: การรวมเงื่อนไข**

**ทดสอบความเข้าใจเรื่องตัวดำเนินการเชิงตรรกะ:**
- ในนิพจน์ `A && B`จะเกิดอะไรขึ้นถ้า A เป็นเท็จ B จะถูกประเมินค่าหรือไม่
- คุณนึกถึงสถานการณ์ที่ต้องใช้ตัวดำเนินการทั้งสาม (&&, ||, !) ร่วมกันได้ไหม
- อะไรคือความแตกต่างระหว่าง `!user.isActive` กับ `user.isActive !== true`?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> **เคล็ดลับด้านประสิทธิภาพ**: JavaScript ใช้ “การประเมินค่าลัดวงจร” ในกรณี `A && B`ถ้า A เป็นเท็จ ก็จะไม่ประเมินค่า B ใช้ประโยชน์จากคุณสมบัตินี้ให้เป็นประโยชน์!

### ตัวดำเนินการปฏิเสธ

บางครั้งการคิดว่าอะไรไม่เป็นความจริงอาจง่ายกว่า เช่น แทนที่จะถามว่า “ผู้ใช้เข้าสู่ระบบแล้วหรือยัง” คุณอาจต้องการถามว่า “ผู้ใช้ยังไม่ได้เข้าสู่ระบบใช่ไหม” เครื่องหมายอัศเจรีย์ (`!`) ช่วยกลับตรรกะให้คุณ

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

ตัวดำเนินการ `!` เปรียบเสมือนการพูดว่า “ตรงกันข้ามกับ...” ถ้าบางสิ่งเป็น `true`, `!` ก็จะทำให้สิ่งนั้นเป็น `false`และในทางกลับกัน

### นิพจน์ Ternary

สำหรับการกำหนดค่าแบบมีเงื่อนไขอย่างง่าย JavaScript มี **ตัวดำเนินการ ternary**. ไวยากรณ์แบบกระชับนี้ช่วยให้เขียนนิพจน์เงื่อนไขได้ในบรรทัดเดียว มีประโยชน์เมื่อต้องกำหนดค่าหนึ่งในสองค่าตามเงื่อนไข

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

อ่านได้เหมือนคำถามว่า “เงื่อนไขนี้เป็นจริงหรือไม่ ถ้าใช่ ให้ใช้ค่านี้ ถ้าไม่ใช่ ให้ใช้ค่านั้น”

ด้านล่างคือตัวอย่างที่เห็นภาพได้ชัดเจนยิ่งขึ้น

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ ใช้เวลาสักครู่อ่านโค้ดนี้หลาย ๆ รอบ คุณเข้าใจหรือไม่ว่าตัวดำเนินการเหล่านี้ทำงานอย่างไร

บรรทัดนี้หมายความว่า “ `firstNumber` มากกว่า `secondNumber`หรือไม่ ถ้าใช่ ให้กำหนด `firstNumber` ให้กับ `biggestNumber`ถ้าไม่ใช่ ให้กำหนด `secondNumber` ให้กับ `biggestNumber`."

ตัวดำเนินการ ternary เป็นเพียงวิธีเขียนคำสั่งแบบดั้งเดิมให้สั้นลง `if..else` นี้

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

ทั้งสองวิธีให้ผลลัพธ์เหมือนกันทุกประการ ตัวดำเนินการ ternary ช่วยให้เขียนได้กระชับ ส่วนโครงสร้าง if-else แบบดั้งเดิมอาจอ่านเข้าใจง่ายกว่าเมื่อมีเงื่อนไขซับซ้อน

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 โจทย์ท้าทาย

สร้างโปรแกรมโดยเริ่มเขียนด้วยตัวดำเนินการเชิงตรรกะ จากนั้นเขียนใหม่โดยใช้นิพจน์ ternary คุณชอบรูปแบบใดมากกว่า

---

## โจทย์ท้าทาย GitHub Copilot Agent 🚀

ใช้โหมด Agent เพื่อทำโจทย์ท้าทายต่อไปนี้ให้สำเร็จ

**คำอธิบาย:** สร้างโปรแกรมคำนวณเกรดที่ครอบคลุมและสาธิตแนวคิดการตัดสินใจหลายแบบจากบทเรียนนี้ รวมถึงคำสั่ง if-else คำสั่ง switch ตัวดำเนินการเชิงตรรกะ และนิพจน์ ternary

**พรอมป์ต์:** เขียนโปรแกรม JavaScript ที่รับคะแนนตัวเลขของนักเรียน (0-100) แล้วกำหนดเกรดตัวอักษรตามเกณฑ์ต่อไปนี้
- A: 90-100
- B: 80-89  
- C: 70-79
- D: 60-69
- F: ต่ำกว่า 60

ข้อกำหนด:
1. ใช้คำสั่ง if-else เพื่อตัดสินเกรดตัวอักษร
2. ใช้ตัวดำเนินการเชิงตรรกะเพื่อตรวจสอบว่านักเรียนสอบผ่านหรือไม่ (เกรด >= 60) และได้รับเกียรตินิยม (เกรด >= 90)
3. ใช้คำสั่ง switch เพื่อให้คำแนะนำเฉพาะสำหรับเกรดตัวอักษรแต่ละระดับ
4. ใช้ตัวดำเนินการ ternary เพื่อตัดสินว่ามีสิทธิ์เข้าเรียนวิชาถัดไปหรือไม่ (เกรด >= 70)
5. ตรวจสอบความถูกต้องของข้อมูลที่ป้อน เพื่อให้แน่ใจว่าคะแนนอยู่ระหว่าง 0 ถึง 100

ทดสอบโปรแกรมด้วยคะแนนหลากหลาย รวมถึงกรณีขอบเขต เช่น 59, 60, 89, 90 และข้อมูลที่ไม่ถูกต้อง

เรียนรู้เพิ่มเติมเกี่ยวกับ [โหมดเอเจนต์](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ได้ที่นี่


## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://ff-quizzes.netlify.app/web/quiz/12)

## ทบทวนและศึกษาด้วยตนเอง

อ่านเพิ่มเติมเกี่ยวกับตัวดำเนินการมากมายที่ผู้ใช้สามารถใช้ได้ [บน MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators).

ลองดูผลงานอันยอดเยี่ยมของ Josh Comeau ที่ชื่อ [ตัวช่วยค้นหาตัวดำเนินการ](https://joshwcomeau.com/operator-lookup/)!

## งานที่ได้รับมอบหมาย

[ตัวดำเนินการ](assignment.md)

---

## 🧠 **สรุปชุดเครื่องมือสำหรับการตัดสินใจของคุณ**

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 ไทม์ไลน์สู่ความเชี่ยวชาญด้านการตัดสินใจด้วย JavaScript

### ⚡ **สิ่งที่คุณทำได้ใน 5 นาทีถัดไป**
- [ ] ฝึกใช้ตัวดำเนินการเปรียบเทียบในคอนโซลเบราว์เซอร์
- [ ] เขียนคำสั่ง if-else ง่าย ๆ เพื่อตรวจสอบอายุของคุณ
- [ ] ลองทำโจทย์ท้าทาย: เขียนคำสั่ง if-else ใหม่โดยใช้ตัวดำเนินการ ternary
- [ ] ทดสอบผลลัพธ์เมื่อใช้ค่าต่าง ๆ ที่เป็น "truthy" และ "falsy"

### 🎯 **สิ่งที่คุณทำได้ภายในชั่วโมงนี้**
- [ ] ทำแบบทดสอบหลังเรียนให้เสร็จ แล้วทบทวนแนวคิดที่ยังสับสน
- [ ] สร้างเครื่องคำนวณเกรดแบบครบถ้วนจากโจทย์ท้าทายของ GitHub Copilot
- [ ] สร้างแผนผังการตัดสินใจอย่างง่ายสำหรับสถานการณ์ในชีวิตจริง (เช่น การเลือกเสื้อผ้าที่จะสวมใส่)
- [ ] ฝึกผสมผสานเงื่อนไขหลายข้อด้วยตัวดำเนินการเชิงตรรกะ
- [ ] ทดลองใช้คำสั่ง switch ในกรณีการใช้งานต่าง ๆ

### 📅 **สัปดาห์แห่งการเชี่ยวชาญตรรกะ**
- [ ] ทำงานที่ได้รับมอบหมายเรื่องตัวดำเนินการให้เสร็จ พร้อมตัวอย่างสร้างสรรค์
- [ ] สร้างแอปแบบทดสอบขนาดเล็กโดยใช้โครงสร้างเงื่อนไขหลากหลายรูปแบบ
- [ ] สร้างตัวตรวจสอบแบบฟอร์มที่ตรวจสอบเงื่อนไขการป้อนข้อมูลหลายข้อ
- [ ] ฝึกทำแบบฝึกหัดของ Josh Comeau ใน [ตัวช่วยค้นหาตัวดำเนินการ](https://joshwcomeau.com/operator-lookup/) แบบฝึกหัด
- [ ] ปรับโครงสร้างโค้ดเดิมให้ใช้โครงสร้างเงื่อนไขที่เหมาะสมยิ่งขึ้น
- [ ] ศึกษาเรื่องการประเมินผลแบบลัดวงจรและผลกระทบต่อประสิทธิภาพ

### 🌟 **การเปลี่ยนแปลงตลอดหนึ่งเดือน**
- [ ] เชี่ยวชาญการเขียนเงื่อนไขซ้อนที่ซับซ้อน พร้อมรักษาความอ่านง่ายของโค้ด
- [ ] สร้างแอปพลิเคชันที่มีตรรกะการตัดสินใจอันซับซ้อน
- [ ] มีส่วนร่วมกับโอเพนซอร์สด้วยการปรับปรุงตรรกะเงื่อนไขในโปรเจกต์ที่มีอยู่
- [ ] สอนผู้อื่นเกี่ยวกับโครงสร้างเงื่อนไขรูปแบบต่าง ๆ และเวลาที่ควรใช้แต่ละแบบ
- [ ] สำรวจแนวทางการเขียนโปรแกรมเชิงฟังก์ชันสำหรับตรรกะเงื่อนไข
- [ ] สร้างคู่มืออ้างอิงส่วนตัวเกี่ยวกับแนวทางปฏิบัติที่ดีในการเขียนเงื่อนไข

### 🏆 **เช็กอินครั้งสุดท้ายของแชมป์ด้านการตัดสินใจ**

**ฉลองความเชี่ยวชาญด้านการคิดเชิงตรรกะของคุณ:**
- ตรรกะการตัดสินใจที่ซับซ้อนที่สุดที่คุณนำไปใช้ได้สำเร็จคืออะไร
- โครงสร้างเงื่อนไขแบบใดที่คุณรู้สึกคุ้นเคยที่สุด และเพราะเหตุใด
- การเรียนรู้เกี่ยวกับตัวดำเนินการเชิงตรรกะเปลี่ยนแนวทางการแก้ปัญหาของคุณอย่างไร
- แอปพลิเคชันในชีวิตจริงใดจะได้ประโยชน์จากตรรกะการตัดสินใจที่ซับซ้อน

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **คุณเชี่ยวชาญศิลปะแห่งการตัดสินใจในโลกดิจิทัลแล้ว!** แอปพลิเคชันแบบอินเทอร์แอกทีฟทุกตัวอาศัยตรรกะเงื่อนไขเพื่อตอบสนองต่อการกระทำของผู้ใช้และสถานการณ์ที่เปลี่ยนแปลงไปอย่างชาญฉลาด ตอนนี้คุณเข้าใจวิธีทำให้โปรแกรมคิด ประเมินผล และเลือกการตอบสนองที่เหมาะสมแล้ว พื้นฐานด้านตรรกะนี้จะเป็นพลังขับเคลื่อนให้กับทุกแอปพลิเคชันแบบไดนามิกที่คุณสร้าง! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->