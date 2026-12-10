# พื้นฐาน JavaScript: อาร์เรย์และลูป

![พื้นฐาน JavaScript - อาร์เรย์](../../../../translated_images/th/webdev101-js-arrays.439d7528b8a29455.webp)
> สเก็ตช์โน้ตโดย [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Arrays & Loops Adventure
    section Array Fundamentals
      Creating Arrays: 5: You
      Accessing Elements: 4: You
      Array Methods: 5: You
    section Loop Mastery
      For Loops: 4: You
      While Loops: 5: You
      Modern Syntax: 4: You
    section Data Processing
      Array + Loops: 5: You
      Real-world Applications: 4: You
      Performance Optimization: 5: You
```

## แบบทดสอบก่อนเรียน
[แบบทดสอบก่อนเรียน](https://ff-quizzes.netlify.app/web/quiz/13)

เคยสงสัยไหมว่าเว็บไซต์ติดตามสินค้าในรถเข็นหรือแสดงรายชื่อเพื่อนของคุณได้อย่างไร อาร์เรย์และลูปช่วยทำสิ่งนี้ได้ อาร์เรย์เปรียบเสมือนภาชนะดิจิทัลที่เก็บข้อมูลหลายรายการ ส่วนลูปช่วยให้คุณจัดการข้อมูลทั้งหมดได้อย่างมีประสิทธิภาพโดยไม่ต้องเขียนโค้ดซ้ำซ้อน

แนวคิดทั้งสองนี้เป็นพื้นฐานของการจัดการข้อมูลในโปรแกรมของคุณ คุณจะได้เรียนรู้การเปลี่ยนจากการเขียนทุกขั้นตอนด้วยตนเอง มาเป็นการสร้างโค้ดที่ชาญฉลาดและมีประสิทธิภาพ ซึ่งประมวลผลรายการหลายร้อยหรือหลายพันรายการได้อย่างรวดเร็ว

เมื่อจบบทเรียนนี้ คุณจะเข้าใจวิธีจัดการงานข้อมูลที่ซับซ้อนด้วยโค้ดเพียงไม่กี่บรรทัด มาสำรวจแนวคิดการเขียนโปรแกรมที่สำคัญเหล่านี้กัน

[![อาร์เรย์](https://img.youtube.com/vi/1U4qTyq02Xw/0.jpg)](https://youtube.com/watch?v=1U4qTyq02Xw "Arrays")

[![ลูป](https://img.youtube.com/vi/Eeh7pxtTZ3k/0.jpg)](https://www.youtube.com/watch?v=Eeh7pxtTZ3k "Loops")

> 🎥 คลิกภาพด้านบนเพื่อดูวิดีโอเกี่ยวกับอาร์เรย์และลูป

> คุณสามารถเรียนบทเรียนนี้ได้บน [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-arrays/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Data Processing))
    Arrays
      Structure
        Square brackets syntax
        Zero-based indexing
        Dynamic sizing
      Operations
        push/pop
        shift/unshift
        indexOf/includes
      Types
        Numbers array
        Strings array
        Mixed types
    Loops
      For Loops
        Counting iterations
        Array processing
        Predictable flow
      While Loops
        Condition-based
        Unknown iterations
        User input
      Modern Syntax
        for...of
        forEach
        Functional methods
    Applications
      Data Analysis
        Statistics
        Filtering
        Transformations
      User Interfaces
        Lists
        Menus
        Galleries
```

## อาร์เรย์

ลองนึกภาพว่าอาร์เรย์เป็นตู้เก็บเอกสารดิจิทัล แทนที่จะเก็บเอกสารหนึ่งฉบับไว้ในลิ้นชักแต่ละช่อง คุณสามารถจัดระเบียบรายการที่เกี่ยวข้องกันหลายรายการไว้ในภาชนะเดียวที่มีโครงสร้าง ในแง่ของการเขียนโปรแกรม อาร์เรย์ช่วยให้คุณจัดเก็บข้อมูลหลายรายการไว้ในชุดเดียวที่เป็นระเบียบ

ไม่ว่าคุณจะสร้างแกลเลอรีรูปภาพ จัดการรายการสิ่งที่ต้องทำ หรือติดตามคะแนนสูงในเกม อาร์เรย์ก็เป็นพื้นฐานของการจัดระเบียบข้อมูล มาดูกันว่ามันทำงานอย่างไร

✅ อาร์เรย์พบได้รอบตัวเรา! คุณนึกถึงตัวอย่างอาร์เรย์ในชีวิตจริงได้ไหม เช่น แผงโซลาร์เซลล์ที่จัดเรียงเป็นแถว

### การสร้างอาร์เรย์

การสร้างอาร์เรย์นั้นง่ายมาก เพียงใช้วงเล็บเหลี่ยม!

```javascript
// Empty array - like an empty shopping cart waiting for items
const myArray = [];
```

**เกิดอะไรขึ้นตรงนี้?**
คุณเพิ่งสร้างภาชนะว่างด้วยวงเล็บเหลี่ยมนั้น `[]`. ลองนึกภาพเหมือนชั้นวางหนังสือในห้องสมุดที่ว่างเปล่า พร้อมให้คุณนำหนังสือที่ต้องการจัดระเบียบมาวาง

คุณยังสามารถใส่ค่าเริ่มต้นลงในอาร์เรย์ได้ตั้งแต่แรกด้วย

```javascript
// Your ice cream shop's flavor menu
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// A user's profile info (mixing different types of data)
const userData = ["John", 25, true, "developer"];

// Test scores for your favorite class
const scores = [95, 87, 92, 78, 85];
```

**สิ่งที่น่าสังเกต:**
- คุณสามารถเก็บข้อความ ตัวเลข หรือค่า true/และ false ไว้ในอาร์เรย์เดียวกันได้
- เพียงคั่นแต่ละรายการด้วยจุลภาค ง่ายมาก!
- อาร์เรย์เหมาะอย่างยิ่งสำหรับเก็บข้อมูลที่เกี่ยวข้องกันไว้ด้วยกัน

```mermaid
flowchart LR
    A["📦 Arrays"] --> B["Create [ ]"]
    A --> C["Store Multiple Items"]
    A --> D["Access by Index"]
    
    B --> B1["const arr = []"]
    B --> B2["const arr = [1,2,3]"]
    
    C --> C1["Numbers"]
    C --> C2["Strings"]
    C --> C3["Booleans"]
    C --> C4["Mixed Types"]
    
    D --> D1["arr[0] = first"]
    D --> D2["arr[1] = second"]
    D --> D3["arr[2] = third"]
    
    E["📊 Array Index"] --> E1["Index 0: First"]
    E --> E2["Index 1: Second"]
    E --> E3["Index 2: Third"]
    E --> E4["Index n-1: Last"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### การระบุตำแหน่งในอาร์เรย์

นี่คือสิ่งที่อาจดูแปลกในตอนแรก อาร์เรย์กำหนดหมายเลขรายการโดยเริ่มจาก 0 ไม่ใช่ 1 การกำหนดดัชนีโดยเริ่มจากศูนย์นี้มีที่มาจากวิธีทำงานของหน่วยความจำคอมพิวเตอร์ และเป็นธรรมเนียมในการเขียนโปรแกรมมาตั้งแต่ยุคแรก ๆ ของภาษาอย่าง C แต่ละตำแหน่งในอาร์เรย์จะมีหมายเลขที่อยู่ของตัวเอง ซึ่งเรียกว่า **ดัชนี**.

| ดัชนี | ค่า | คำอธิบาย |
|-------|-------|-------------|
| 0 | "Chocolate" | องค์ประกอบแรก |
| 1 | "Strawberry" | องค์ประกอบที่สอง |
| 2 | "Vanilla" | องค์ประกอบที่สาม |
| 3 | "Pistachio" | องค์ประกอบที่สี่ |
| 4 | "Rocky Road" | องค์ประกอบที่ห้า |

✅ แปลกใจไหมที่อาร์เรย์เริ่มนับดัชนีจากศูนย์ ภาษาโปรแกรมบางภาษาเริ่มนับดัชนีจาก 1 เรื่องนี้มีประวัติที่น่าสนใจ ซึ่งคุณสามารถ [อ่านต่อได้บน Wikipedia](https://en.wikipedia.org/wiki/Zero-based_numbering).

**การเข้าถึงองค์ประกอบในอาร์เรย์:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Access individual elements using bracket notation
console.log(iceCreamFlavors[0]); // "Chocolate" - first element
console.log(iceCreamFlavors[2]); // "Vanilla" - third element
console.log(iceCreamFlavors[4]); // "Rocky Road" - last element
```

**อธิบายสิ่งที่เกิดขึ้นตรงนี้:**
- **ใช้** รูปแบบวงเล็บเหลี่ยมพร้อมหมายเลขดัชนีเพื่อเข้าถึงองค์ประกอบ
- **ส่งกลับ** ค่าที่เก็บอยู่ ณ ตำแหน่งนั้นในอาร์เรย์
- **เริ่ม** นับจาก 0 ทำให้องค์ประกอบแรกมีดัชนีเป็น 0

**การแก้ไของค์ประกอบในอาร์เรย์:**

```javascript
// Change an existing value
iceCreamFlavors[4] = "Butter Pecan";
console.log(iceCreamFlavors[4]); // "Butter Pecan"

// Add a new element at the end
iceCreamFlavors[5] = "Cookie Dough";
console.log(iceCreamFlavors[5]); // "Cookie Dough"
```

**จากตัวอย่างด้านบน เราได้:**
- **แก้ไข** องค์ประกอบที่ดัชนี 4 จาก "Rocky Road" เป็น "Butter Pecan"
- **เพิ่ม** องค์ประกอบใหม่ "Cookie Dough" ที่ดัชนี 5
- **ขยาย** ความยาวของอาร์เรย์โดยอัตโนมัติเมื่อเพิ่มข้อมูลเกินขอบเขตปัจจุบัน

### ความยาวของอาร์เรย์และเมธอดที่ใช้บ่อย

อาร์เรย์มีคุณสมบัติและเมธอดในตัวที่ช่วยให้การทำงานกับข้อมูลง่ายขึ้นมาก

**การหาความยาวของอาร์เรย์:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];
console.log(iceCreamFlavors.length); // 5

// Length updates automatically as array changes
iceCreamFlavors.push("Mint Chip");
console.log(iceCreamFlavors.length); // 6
```

**ประเด็นสำคัญที่ควรจำ:**
- **ส่งกลับ** จำนวนองค์ประกอบทั้งหมดในอาร์เรย์
- **ปรับปรุง** โดยอัตโนมัติเมื่อมีการเพิ่มหรือนำองค์ประกอบออก
- **ให้** จำนวนแบบไดนามิกที่มีประโยชน์สำหรับลูปและการตรวจสอบความถูกต้อง

**เมธอดอาร์เรย์ที่จำเป็น:**

```javascript
const fruits = ["apple", "banana", "orange"];

// Add elements
fruits.push("grape");           // Adds to end: ["apple", "banana", "orange", "grape"]
fruits.unshift("strawberry");   // Adds to beginning: ["strawberry", "apple", "banana", "orange", "grape"]

// Remove elements
const lastFruit = fruits.pop();        // Removes and returns "grape"
const firstFruit = fruits.shift();     // Removes and returns "strawberry"

// Find elements
const index = fruits.indexOf("banana"); // Returns 1 (position of "banana")
const hasApple = fruits.includes("apple"); // Returns true
```

**ทำความเข้าใจเมธอดเหล่านี้:**
- **เพิ่ม** องค์ประกอบที่ `push()` (ท้าย) และ `unshift()` (ต้น)
- **นำออก** องค์ประกอบที่ `pop()` (ท้าย) และ `shift()` (ต้น)
- **ค้นหา** องค์ประกอบด้วย `indexOf()` และตรวจสอบว่ามีอยู่หรือไม่ด้วย `includes()`
- **ส่งกลับ** ค่าที่มีประโยชน์ เช่น องค์ประกอบที่นำออกหรือดัชนีตำแหน่ง

✅ ลองทำด้วยตัวเอง! ใช้คอนโซลของเบราว์เซอร์เพื่อสร้างและจัดการอาร์เรย์ในแบบของคุณเอง

### 🧠 **ตรวจสอบพื้นฐานอาร์เรย์: การจัดระเบียบข้อมูล**

**ทดสอบความเข้าใจเรื่องอาร์เรย์ของคุณ:**
- คุณคิดว่าเหตุใดอาร์เรย์จึงเริ่มนับจาก 0 แทนที่จะเป็น 1
- จะเกิดอะไรขึ้นหากคุณพยายามเข้าถึงดัชนีที่ไม่มีอยู่ (เช่น `arr[100]` ในอาร์เรย์ที่มี 5 องค์ประกอบ)?
- คุณนึกถึงสถานการณ์ในชีวิตจริงสามอย่างที่อาร์เรย์มีประโยชน์ได้ไหม

```mermaid
stateDiagram-v2
    [*] --> EmptyArray: const arr = []
    EmptyArray --> WithItems: Add elements
    WithItems --> Accessing: Use indexes
    Accessing --> Modifying: Change values
    Modifying --> Processing: Use methods
    
    WithItems --> WithItems: push(), unshift()
    Processing --> Processing: pop(), shift()
    
    note right of Accessing
        Zero-based indexing
        arr[0] = first element
    end note
    
    note right of Processing
        Built-in methods
        Dynamic operations
    end note
```

> **เกร็ดความรู้จากการใช้งานจริง**: อาร์เรย์มีอยู่ทุกหนทุกแห่งในการเขียนโปรแกรม! ฟีดโซเชียลมีเดีย รถเข็นสินค้า แกลเลอรีรูปภาพ และเพลงในเพลย์ลิสต์ ล้วนใช้อาร์เรย์อยู่เบื้องหลัง!

## ลูป

ลองนึกถึงบทลงโทษอันโด่งดังในนิยายของ Charles Dickens ที่นักเรียนต้องเขียนประโยคเดิมซ้ำ ๆ บนกระดานชนวน ลองจินตนาการว่าคุณเพียงแค่สั่งใครสักคนว่า "เขียนประโยคนี้ 100 ครั้ง" แล้วปล่อยให้ทำโดยอัตโนมัติ นั่นคือสิ่งที่ลูปทำให้โค้ดของคุณ

ลูปเปรียบเสมือนผู้ช่วยที่ไม่รู้จักเหน็ดเหนื่อย ซึ่งทำงานซ้ำได้โดยไม่ผิดพลาด ไม่ว่าคุณจะต้องตรวจสอบสินค้าในรถเข็นทุกชิ้น หรือแสดงรูปภาพทั้งหมดในอัลบั้ม ลูปก็จัดการงานซ้ำ ๆ ได้อย่างมีประสิทธิภาพ

JavaScript มีลูปให้เลือกใช้หลายประเภท มาดูแต่ละประเภทและทำความเข้าใจว่าควรใช้เมื่อใด

```mermaid
flowchart TD
    A["🔄 Loop Types"] --> B["For Loop"]
    A --> C["While Loop"]
    A --> D["For...of Loop"]
    A --> E["forEach Method"]
    
    B --> B1["Known iterations"]
    B --> B2["Counter-based"]
    B --> B3["for(init; condition; increment)"]
    
    C --> C1["Unknown iterations"]
    C --> C2["Condition-based"]
    C --> C3["while(condition)"]
    
    D --> D1["Modern ES6+"]
    D --> D2["Array iteration"]
    D --> D3["for(item of array)"]
    
    E --> E1["Functional style"]
    E --> E2["Array method"]
    E --> E3["array.forEach(callback)"]
    
    F["⏰ When to Use"] --> F1["For: Counting, indexes"]
    F --> F2["While: User input, searching"]
    F --> F3["For...of: Simple iteration"]
    F --> F4["forEach: Functional programming"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### ลูป For

ลูป `for` เปรียบเสมือนการตั้งเวลา คุณทราบแน่ชัดว่าต้องการให้บางสิ่งเกิดขึ้นกี่ครั้ง ลูปนี้มีระเบียบและคาดเดาได้ จึงเหมาะอย่างยิ่งเมื่อทำงานกับอาร์เรย์หรือต้องนับจำนวน

**โครงสร้างของลูป For:**

| ส่วนประกอบ | หน้าที่ | ตัวอย่าง |
|-----------|---------|----------|
| **การกำหนดค่าเริ่มต้น** | กำหนดจุดเริ่มต้น | `let i = 0` |
| **เงื่อนไข** | กำหนดว่าจะทำต่อเมื่อใด | `i < 10` |
| **การเพิ่มค่า** | วิธีปรับปรุงค่า | `i++` |

```javascript
// Counting from 0 to 9
for (let i = 0; i < 10; i++) {
  console.log(`Count: ${i}`);
}

// More practical example: processing scores
const testScores = [85, 92, 78, 96, 88];
for (let i = 0; i < testScores.length; i++) {
  console.log(`Student ${i + 1}: ${testScores[i]}%`);
}
```

**มาดูกันทีละขั้นว่าเกิดอะไรขึ้น:**
- **กำหนดค่าเริ่มต้นให้** ตัวแปรตัวนับ `i` เป็น 0 ตั้งแต่เริ่มต้น
- **ตรวจสอบ** เงื่อนไข `i < 10` ก่อนทำซ้ำแต่ละครั้ง
- **เรียกใช้** บล็อกโค้ดเมื่อเงื่อนไขเป็นจริง
- **เพิ่มค่า** `i` ขึ้น 1 หลังจากทำซ้ำแต่ละครั้งด้วย `i++`
- **หยุด** เมื่อเงื่อนไขกลายเป็นเท็จ (เมื่อ `i` มีค่าเท่ากับ 10)

✅ เรียกใช้โค้ดนี้ในคอนโซลของเบราว์เซอร์ แล้วดูว่าจะเกิดอะไรขึ้นเมื่อคุณเปลี่ยนตัวนับ เงื่อนไข หรือนิพจน์การทำซ้ำทีละเล็กน้อย คุณทำให้ลูปทำงานย้อนกลับเพื่อนับถอยหลังได้ไหม

### 🗓️ **ตรวจสอบความชำนาญลูป For: การทำซ้ำแบบควบคุมได้**

**ประเมินความเข้าใจเรื่องลูป for ของคุณ:**
- ลูป for มีสามส่วนอะไรบ้าง และแต่ละส่วนทำหน้าที่อะไร
- คุณจะวนซ้ำผ่านอาร์เรย์จากท้ายมาด้านหน้าได้อย่างไร
- จะเกิดอะไรขึ้นหากคุณลืมส่วนเพิ่มค่า (`i++`)?

```mermaid
flowchart TD
    A["🚀 Start For Loop"] --> B["Initialize: let i = 0"]
    B --> C{"Condition: i < array.length?"}
    C -->|true| D["Execute code block"]
    D --> E["Increment: i++"]
    E --> C
    C -->|false| F["✅ Exit loop"]
    
    G["📋 Common Patterns"] --> G1["for(let i=0; i<n; i++)"]
    G --> G2["for(let i=n-1; i>=0; i--)"]
    G --> G3["for(let i=0; i<arr.length; i+=2)"]
    
    style A fill:#e3f2fd
    style F fill:#e8f5e8
    style G fill:#fff3e0
```

> **เกร็ดความรู้เรื่องลูป**: ลูป for เหมาะอย่างยิ่งเมื่อคุณทราบแน่ชัดว่าต้องทำบางสิ่งซ้ำกี่ครั้ง และเป็นตัวเลือกที่ใช้บ่อยที่สุดสำหรับการประมวลผลอาร์เรย์!

### ลูป While

ลูป `while` เปรียบเสมือนการบอกว่า "ทำสิ่งนี้ต่อไปจนกว่า..." คุณอาจไม่ทราบแน่ชัดว่าจะทำงานกี่ครั้ง แต่รู้ว่าจะหยุดเมื่อใด เหมาะอย่างยิ่งกับงานอย่างการขอข้อมูลจากผู้ใช้จนกว่าจะได้สิ่งที่ต้องการ หรือค้นหาข้อมูลจนกว่าจะพบสิ่งที่กำลังหา

**ลักษณะของลูป While:**
- **ทำงานต่อ** ตราบใดที่เงื่อนไขเป็นจริง
- **ต้อง** จัดการตัวแปรตัวนับด้วยตนเอง
- **ตรวจสอบ** เงื่อนไขก่อนทำซ้ำแต่ละครั้ง
- **เสี่ยงต่อ** การเกิดลูปไม่รู้จบ หากเงื่อนไขไม่กลายเป็นเท็จ

```javascript
// Basic counting example
let i = 0;
while (i < 10) {
  console.log(`While count: ${i}`);
  i++; // Don't forget to increment!
}

// More practical example: processing user input
let userInput = "";
let attempts = 0;
const maxAttempts = 3;

while (userInput !== "quit" && attempts < maxAttempts) {
  userInput = prompt(`Enter 'quit' to exit (attempt ${attempts + 1}):`);
  attempts++;
}

if (attempts >= maxAttempts) {
  console.log("Maximum attempts reached!");
}
```

**ทำความเข้าใจตัวอย่างเหล่านี้:**
- **จัดการ** ตัวแปรตัวนับ `i` ด้วยตนเองภายในตัวลูป
- **เพิ่มค่า** ตัวนับเพื่อป้องกันลูปไม่รู้จบ
- **แสดงให้เห็น** กรณีใช้งานจริงที่รับข้อมูลจากผู้ใช้และจำกัดจำนวนครั้งที่ลอง
- **มีกลไก** ความปลอดภัยเพื่อป้องกันการทำงานไม่รู้จบ

### ♾️ **ตรวจสอบความเข้าใจลูป While: การทำซ้ำตามเงื่อนไข**

**ทดสอบความเข้าใจเรื่องลูป while ของคุณ:**
- อันตรายหลักเมื่อใช้ลูป while คืออะไร
- คุณจะเลือกใช้ลูป while แทนลูป for เมื่อใด
- คุณจะป้องกันลูปไม่รู้จบได้อย่างไร

```mermaid
flowchart LR
    A["🔄 While vs For"] --> B["While Loop"]
    A --> C["For Loop"]
    
    B --> B1["Unknown iterations"]
    B --> B2["Condition-driven"]
    B --> B3["User input, searching"]
    B --> B4["⚠️ Risk: infinite loops"]
    
    C --> C1["Known iterations"]
    C --> C2["Counter-driven"]
    C --> C3["Array processing"]
    C --> C4["✅ Safe: predictable end"]
    
    D["🛡️ Safety Tips"] --> D1["Always modify condition variable"]
    D --> D2["Include escape conditions"]
    D --> D3["Set maximum iteration limits"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
```

> **ให้ความสำคัญกับความปลอดภัยก่อน**: ลูป while มีประสิทธิภาพมาก แต่ต้องจัดการเงื่อนไขอย่างรอบคอบ ตรวจสอบให้แน่ใจเสมอว่าเงื่อนไขของลูปจะกลายเป็นเท็จในที่สุด!

### ทางเลือกใหม่สำหรับลูป

JavaScript มีไวยากรณ์ลูปสมัยใหม่ที่ช่วยให้โค้ดอ่านง่ายขึ้นและเกิดข้อผิดพลาดน้อยลง

**ลูป For...of (ES6+):**

```javascript
const colors = ["red", "green", "blue", "yellow"];

// Modern approach - cleaner and safer
for (const color of colors) {
  console.log(`Color: ${color}`);
}

// Compare with traditional for loop
for (let i = 0; i < colors.length; i++) {
  console.log(`Color: ${colors[i]}`);
}
```

**ข้อดีหลักของ for...of:**
- **ไม่ต้อง** จัดการดัชนีเองและลดโอกาสเกิดข้อผิดพลาดจากการนับคลาดเคลื่อน
- **ช่วยให้** เข้าถึงองค์ประกอบในอาร์เรย์ได้โดยตรง
- **เพิ่ม** ความอ่านง่ายของโค้ดและลดความซับซ้อนของไวยากรณ์

**เมธอด forEach:**

```javascript
const prices = [9.99, 15.50, 22.75, 8.25];

// Using forEach for functional programming style
prices.forEach((price, index) => {
  console.log(`Item ${index + 1}: $${price.toFixed(2)}`);
});

// forEach with arrow functions for simple operations
prices.forEach(price => console.log(`Price: $${price}`));
```

**สิ่งที่ควรรู้เกี่ยวกับ forEach:**
- **เรียกใช้** ฟังก์ชันกับองค์ประกอบแต่ละรายการในอาร์เรย์
- **ส่งให้** ทั้งค่าขององค์ประกอบและดัชนีเป็นพารามิเตอร์
- **ไม่สามารถ** หยุดทำงานก่อนเวลาได้ (ต่างจากลูปแบบดั้งเดิม)
- **ส่งกลับค่า** undefined (และไม่ได้สร้างอาร์เรย์ใหม่)

✅ คุณจะเลือกใช้ลูป `for` แทนลูป `while` เมื่อใด เปรียบเทียบตัวอย่างทั้งสองใน [คู่มือเรื่องลูปและการทำซ้ำของ MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration). คุณจะเลือกใช้วิธีใดเพื่อวนดูทุกรายการในอาร์เรย์

### 🎨 **ตรวจสอบไวยากรณ์ลูปสมัยใหม่: ใช้ประโยชน์จาก ES6+**

**ประเมินความเข้าใจ JavaScript สมัยใหม่ของคุณ:**
- ข้อดีของ `for...of` เมื่อเทียบกับลูป for แบบดั้งเดิมมีอะไรบ้าง
- คุณอาจยังเลือกใช้ลูป for แบบดั้งเดิมในกรณีใด
- อะไรคือความแตกต่างระหว่าง `forEach` กับ `map`?

```mermaid
quadrantChart
    title Loop Selection Guide
    x-axis Traditional --> Modern
    y-axis Simple --> Complex
    quadrant-1 Modern Complex
    quadrant-2 Traditional Complex
    quadrant-3 Traditional Simple
    quadrant-4 Modern Simple
    
    Traditional For: [0.2, 0.7]
    While Loop: [0.3, 0.6]
    For...of: [0.8, 0.3]
    forEach: [0.9, 0.4]
    Array Methods: [0.8, 0.8]
```

> **แนวโน้มสมัยใหม่**: ไวยากรณ์ ES6+ เช่น `for...of` และ `forEach` กำลังเป็นแนวทางที่นิยมใช้สำหรับการวนซ้ำในอาร์เรย์ เพราะกระชับกว่าและเกิดข้อผิดพลาดน้อยกว่า!

## ลูปและอาร์เรย์

การนำอาร์เรย์มาทำงานร่วมกับลูปช่วยให้ประมวลผลข้อมูลได้อย่างมีประสิทธิภาพ การจับคู่แนวคิดทั้งสองเป็นพื้นฐานของงานเขียนโปรแกรมมากมาย ตั้งแต่การแสดงรายการไปจนถึงการคำนวณสถิติ

**การประมวลผลอาร์เรย์แบบดั้งเดิม:**

```javascript
const iceCreamFlavors = ["Chocolate", "Strawberry", "Vanilla", "Pistachio", "Rocky Road"];

// Classic for loop approach
for (let i = 0; i < iceCreamFlavors.length; i++) {
  console.log(`Flavor ${i + 1}: ${iceCreamFlavors[i]}`);
}

// Modern for...of approach
for (const flavor of iceCreamFlavors) {
  console.log(`Available flavor: ${flavor}`);
}
```

**มาทำความเข้าใจแต่ละวิธีกัน:**
- **ใช้** คุณสมบัติความยาวของอาร์เรย์เพื่อกำหนดขอบเขตของลูป
- **เข้าถึง** องค์ประกอบตามดัชนีในลูป for แบบดั้งเดิม
- **ช่วยให้** เข้าถึงองค์ประกอบได้โดยตรงในลูป for...of
- **ประมวลผล** องค์ประกอบแต่ละรายการในอาร์เรย์เพียงครั้งเดียว

**ตัวอย่างการประมวลผลข้อมูลจริง:**

```javascript
const studentGrades = [85, 92, 78, 96, 88, 73, 89];
let total = 0;
let highestGrade = studentGrades[0];
let lowestGrade = studentGrades[0];

// Process all grades with a single loop
for (let i = 0; i < studentGrades.length; i++) {
  const grade = studentGrades[i];
  total += grade;
  
  if (grade > highestGrade) {
    highestGrade = grade;
  }
  
  if (grade < lowestGrade) {
    lowestGrade = grade;
  }
}

const average = total / studentGrades.length;
console.log(`Average: ${average.toFixed(1)}`);
console.log(`Highest: ${highestGrade}`);
console.log(`Lowest: ${lowestGrade}`);
```

**โค้ดนี้ทำงานอย่างไร:**
- **กำหนดค่าเริ่มต้นให้** ตัวแปรที่ใช้ติดตามผลรวมและค่าสูงสุดกับค่าต่ำสุด
- **ประมวลผล** คะแนนแต่ละคะแนนด้วยลูปเดียวที่มีประสิทธิภาพ
- **สะสม** ผลรวมเพื่อใช้คำนวณค่าเฉลี่ย
- **ติดตาม** ค่าสูงสุดและค่าต่ำสุดระหว่างการวนซ้ำ
- **คำนวณ** สถิติสุดท้ายหลังจากลูปทำงานเสร็จ

✅ ทดลองวนซ้ำผ่านอาร์เรย์ที่คุณสร้างขึ้นเองในคอนโซลของเบราว์เซอร์

```mermaid
flowchart TD
    A["📦 Array Data"] --> B["🔄 Loop Processing"]
    B --> C["📈 Results"]
    
    A1["[85, 92, 78, 96, 88]"] --> A
    
    B --> B1["Calculate total"]
    B --> B2["Find min/max"]
    B --> B3["Count conditions"]
    B --> B4["Transform data"]
    
    C --> C1["Average: 87.8"]
    C --> C2["Highest: 96"]
    C --> C3["Passing: 5/5"]
    C --> C4["Letter grades"]
    
    D["⚡ Processing Patterns"] --> D1["Accumulation (sum)"]
    D --> D2["Comparison (min/max)"]
    D --> D3["Filtering (conditions)"]
    D --> D4["Mapping (transformation)"]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#f3e5f5
```

---

## โจทย์ท้าทาย GitHub Copilot Agent 🚀

ใช้โหมด Agent เพื่อทำโจทย์ท้าทายต่อไปนี้ให้สำเร็จ:

**คำอธิบาย:** สร้างฟังก์ชันประมวลผลข้อมูลอย่างครอบคลุม โดยใช้อาร์เรย์และลูปร่วมกันเพื่อวิเคราะห์ชุดข้อมูลและสร้างข้อมูลเชิงลึกที่มีความหมาย

**พรอมป์ต์:** สร้างฟังก์ชันชื่อ `analyzeGrades` ซึ่งรับอาร์เรย์ของออบเจ็กต์คะแนนนักเรียน (แต่ละออบเจ็กต์มีพร็อพเพอร์ตี name และ score) และส่งกลับออบเจ็กต์ที่มีสถิติ ซึ่งรวมถึงคะแนนสูงสุด คะแนนต่ำสุด คะแนนเฉลี่ย จำนวนนักเรียนที่สอบผ่าน (คะแนน >= 70)และอาร์เรย์ของชื่อนักเรียนที่ได้คะแนนสูงกว่าค่าเฉลี่ย ใช้ลูปอย่างน้อยสองประเภทที่แตกต่างกันในวิธีแก้ปัญหาของคุณ

เรียนรู้เพิ่มเติมเกี่ยวกับ [โหมด Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ได้ที่นี่

## 🚀 โจทย์ท้าทาย

JavaScript มีเมธอดอาร์เรย์สมัยใหม่หลายแบบที่ใช้แทนลูปแบบดั้งเดิมสำหรับงานเฉพาะได้ ลองสำรวจ [forEach](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [for-of](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for...of), [map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)และ [reduce](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce). 

**ความท้าทายของคุณ:** รีแฟกเตอร์ตัวอย่างเกรดนักเรียนโดยใช้เมธอดอาร์เรย์อย่างน้อยสามแบบ สังเกตว่าโค้ดสะอาดตาและอ่านง่ายขึ้นมากเพียงใดเมื่อใช้ไวยากรณ์ JavaScript สมัยใหม่

## แบบทดสอบหลังเรียน
[แบบทดสอบหลังเรียน](https://ff-quizzes.netlify.app/web/quiz/14)


## ทบทวนและเรียนรู้ด้วยตนเอง

อาร์เรย์ใน JavaScript มีเมธอดมากมายที่เป็นประโยชน์อย่างยิ่งสำหรับการจัดการข้อมูล [ศึกษาเมธอดเหล่านี้](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array) แล้วลองใช้บางเมธอด (เช่น push, pop, slice และ splice) กับอาร์เรย์ที่คุณสร้างขึ้นเอง

## งานที่มอบหมาย

[วนลูปผ่านอาร์เรย์](assignment.md)

---

## 📊 **สรุปชุดเครื่องมืออาร์เรย์และลูปของคุณ**

```mermaid
graph TD
    A["🎯 Arrays & Loops Mastery"] --> B["📦 Array Fundamentals"]
    A --> C["🔄 Loop Types"]
    A --> D["🔗 Data Processing"]
    A --> E["🎨 Modern Techniques"]
    
    B --> B1["Creation: [ ]"]
    B --> B2["Indexing: arr[0]"]
    B --> B3["Methods: push, pop"]
    B --> B4["Properties: length"]
    
    C --> C1["For: Known iterations"]
    C --> C2["While: Condition-based"]
    C --> C3["For...of: Direct access"]
    C --> C4["forEach: Functional"]
    
    D --> D1["Statistics calculation"]
    D --> D2["Data transformation"]
    D --> D3["Filtering & searching"]
    D --> D4["Real-time processing"]
    
    E --> E1["Arrow functions"]
    E --> E2["Method chaining"]
    E --> E3["Destructuring"]
    E --> E4["Template literals"]
    
    F["💡 Key Benefits"] --> F1["Efficient data handling"]
    F --> F2["Reduced code repetition"]
    F --> F3["Scalable solutions"]
    F --> F4["Cleaner syntax"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## ไทม์ไลน์สู่ความเชี่ยวชาญด้านอาร์เรย์และลูปของคุณ

### ⚡ **สิ่งที่คุณทำได้ใน 5 นาทีถัดไป**
- [ ] สร้างอาร์เรย์ภาพยนตร์เรื่องโปรดของคุณ แล้วเข้าถึงสมาชิกที่ต้องการ
- [ ] เขียนลูป for ที่นับตั้งแต่ 1 ถึง 10
- [ ] ลองทำโจทย์ท้าทายเกี่ยวกับเมธอดอาร์เรย์สมัยใหม่จากบทเรียน
- [ ] ฝึกกำหนดดัชนีอาร์เรย์ในคอนโซลเบราว์เซอร์

### 🎯 **สิ่งที่คุณทำได้ภายในหนึ่งชั่วโมง**
- [ ] ทำแบบทดสอบหลังเรียนให้เสร็จ แล้วทบทวนแนวคิดที่ยังท้าทาย
- [ ] สร้างเครื่องมือวิเคราะห์เกรดแบบครบถ้วนจากโจทย์ท้าทายของ GitHub Copilot
- [ ] สร้างตะกร้าสินค้าแบบง่ายที่เพิ่มและนำรายการออกได้
- [ ] ฝึกแปลงลูประหว่างรูปแบบต่าง ๆ
- [ ] ทดลองใช้เมธอดอาร์เรย์ เช่น `push`, `pop`, `slice`, และ `splice`

### 📅 **เส้นทางการประมวลผลข้อมูลตลอดหนึ่งสัปดาห์ของคุณ**
- [ ] ทำงานที่มอบหมายเรื่อง "วนลูปผ่านอาร์เรย์" ให้เสร็จ พร้อมปรับแต่งเพิ่มเติมอย่างสร้างสรรค์
- [ ] สร้างแอปพลิเคชันรายการสิ่งที่ต้องทำโดยใช้อาร์เรย์และลูป
- [ ] สร้างเครื่องคำนวณสถิติอย่างง่ายสำหรับข้อมูลตัวเลข
- [ ] ฝึกใช้งาน [เมธอดอาร์เรย์ของ MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ ] สร้างแกลเลอรีภาพหรืออินเทอร์เฟซเพลย์ลิสต์เพลง
- [ ] สำรวจการเขียนโปรแกรมเชิงฟังก์ชันด้วย `map`, `filter`, และ `reduce`

### 🌟 **การเปลี่ยนแปลงตลอดหนึ่งเดือนของคุณ**
- [ ] เชี่ยวชาญการทำงานกับอาร์เรย์ขั้นสูงและการเพิ่มประสิทธิภาพ
- [ ] สร้างแดชบอร์ดแสดงข้อมูลแบบครบวงจร
- [ ] มีส่วนร่วมในโครงการโอเพนซอร์สที่เกี่ยวข้องกับการประมวลผลข้อมูล
- [ ] สอนผู้อื่นเกี่ยวกับอาร์เรย์และลูปโดยใช้ตัวอย่างที่นำไปใช้ได้จริง
- [ ] สร้างคลังฟังก์ชันประมวลผลข้อมูลที่นำกลับมาใช้ซ้ำได้สำหรับตนเอง
- [ ] สำรวจอัลกอริทึมและโครงสร้างข้อมูลที่สร้างขึ้นจากอาร์เรย์

### 🏆 **เช็กอินครั้งสุดท้ายในฐานะแชมป์การประมวลผลข้อมูล**

**ฉลองความเชี่ยวชาญด้านอาร์เรย์และลูปของคุณ:**
- การดำเนินการกับอาร์เรย์ข้อใดที่คุณได้เรียนรู้และมีประโยชน์ที่สุดสำหรับการใช้งานจริง
- ลูปประเภทใดที่คุณรู้สึกว่าใช้ได้เป็นธรรมชาติที่สุด และเพราะเหตุใด
- ความเข้าใจเรื่องอาร์เรย์และลูปเปลี่ยนวิธีจัดระเบียบข้อมูลของคุณอย่างไร
- คุณอยากจัดการงานประมวลผลข้อมูลที่ซับซ้อนแบบใดต่อไป

```mermaid
journey
    title Your Data Processing Evolution
    section Today
      Array Confusion: 3: You
      Loop Basics: 4: You
      Index Understanding: 5: You
    section This Week
      Method Mastery: 4: You
      Efficient Processing: 5: You
      Modern Syntax: 5: You
    section Next Month
      Complex Algorithms: 5: You
      Performance Optimization: 5: You
      Teaching Others: 5: You
```

> 📦 **คุณปลดล็อกพลังแห่งการจัดระเบียบและประมวลผลข้อมูลแล้ว!** อาร์เรย์และลูปเป็นรากฐานของแอปพลิเคชันแทบทุกอย่างที่คุณจะสร้าง ตั้งแต่รายการง่าย ๆ ไปจนถึงการวิเคราะห์ข้อมูลที่ซับซ้อน ตอนนี้คุณมีเครื่องมือสำหรับจัดการข้อมูลได้อย่างมีประสิทธิภาพและสง่างามแล้ว เว็บไซต์แบบไดนามิก แอปมือถือ และแอปพลิเคชันที่ขับเคลื่อนด้วยข้อมูลล้วนต้องอาศัยแนวคิดพื้นฐานเหล่านี้ ยินดีต้อนรับสู่โลกแห่งการประมวลผลข้อมูลที่ปรับขนาดได้! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->