# โปรเจกต์ส่วนขยายเบราว์เซอร์ ตอนที่ 2: เรียกใช้ API และใช้ Local Storage

```mermaid
journey
    title Your API Integration & Storage Journey
    section Foundation
      Setup DOM references: 3: Student
      Add event listeners: 4: Student
      Handle form submission: 4: Student
    section Data Management
      Implement local storage: 4: Student
      Build API calls: 5: Student
      Handle async operations: 5: Student
    section User Experience
      Add error handling: 5: Student
      Create loading states: 4: Student
      Polish interactions: 5: Student
```

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://ff-quizzes.netlify.app/web/quiz/25)

## บทนำ

จำส่วนขยายเบราว์เซอร์ที่คุณเริ่มสร้างได้ไหม? ตอนนี้คุณมีแบบฟอร์มที่ดูดีแล้ว แต่โดยพื้นฐานยังเป็นเพียงแบบฟอร์มคงที่ วันนี้เราจะทำให้มันมีชีวิตชีวาด้วยการเชื่อมต่อกับข้อมูลจริงและทำให้มันจดจำข้อมูลได้

ลองนึกถึงคอมพิวเตอร์ควบคุมภารกิจอะพอลโล คอมพิวเตอร์เหล่านั้นไม่ได้แสดงแค่ข้อมูลตายตัว แต่สื่อสารกับยานอวกาศอยู่ตลอดเวลา อัปเดตข้อมูลโทรมาตร และจดจำพารามิเตอร์สำคัญของภารกิจ นี่คือพฤติกรรมแบบไดนามิกที่เราจะสร้างกันในวันนี้ ส่วนขยายของคุณจะเชื่อมต่ออินเทอร์เน็ต ดึงข้อมูลสิ่งแวดล้อมจริง และจดจำการตั้งค่าของคุณไว้ใช้ในครั้งถัดไป

การผสานรวม API อาจฟังดูซับซ้อน แต่จริง ๆ แล้วเป็นเพียงการสอนให้โค้ดของคุณสื่อสารกับบริการอื่นได้ ไม่ว่าคุณจะดึงข้อมูลสภาพอากาศ ฟีดโซเชียลมีเดีย หรือข้อมูลรอยเท้าคาร์บอนอย่างที่เราจะทำในวันนี้ ทั้งหมดนี้คือการสร้างการเชื่อมต่อดิจิทัล นอกจากนี้เราจะสำรวจวิธีที่เบราว์เซอร์เก็บข้อมูลไว้ได้ คล้ายกับที่ห้องสมุดใช้บัตรรายการเพื่อจดจำว่าหนังสืออยู่ที่ไหน

เมื่อจบบทเรียนนี้ คุณจะมีส่วนขยายเบราว์เซอร์ที่ดึงข้อมูลจริง จัดเก็บค่ากำหนดของผู้ใช้ และมอบประสบการณ์ที่ราบรื่น มาเริ่มกันเลย!

```mermaid
mindmap
  root((Dynamic Extensions))
    DOM Manipulation
      Element Selection
      Event Handling
      State Management
      UI Updates
    Local Storage
      Data Persistence
      Key-Value Pairs
      Session Management
      User Preferences
    API Integration
      HTTP Requests
      URL Building
      Data Parsing
      Error Handling
    Async Programming
      Promises
      Async/Await
      Error Catching
      Non-blocking Code
    User Experience
      Loading States
      Error Messages
      Smooth Transitions
      Data Validation
```

✅ ทำตามส่วนที่มีหมายเลขในไฟล์ที่เกี่ยวข้อง เพื่อดูว่าควรวางโค้ดไว้ตรงไหน

## ตั้งค่าองค์ประกอบที่จะจัดการในส่วนขยาย

ก่อนที่ JavaScript จะจัดการส่วนติดต่อผู้ใช้ได้ จำเป็นต้องมีการอ้างอิงไปยังองค์ประกอบ HTML ที่ต้องการก่อน ลองนึกภาพว่าเป็นการหันกล้องโทรทรรศน์ไปยังดาวดวงใดดวงหนึ่ง ก่อนที่กาลิเลโอจะศึกษาดวงจันทร์ของดาวพฤหัสบดี เขาต้องค้นหาและเล็งกล้องไปที่ดาวพฤหัสบดีก่อน

ในไฟล์ `index.js` ของคุณ เราจะสร้าง `const` ตัวแปรที่เก็บการอ้างอิงไปยังองค์ประกอบสำคัญแต่ละรายการของแบบฟอร์ม คล้ายกับการที่นักวิทยาศาสตร์ติดป้ายกำกับอุปกรณ์ แทนที่จะต้องค้นหาทั่วทั้งห้องปฏิบัติการทุกครั้ง พวกเขาก็เข้าถึงสิ่งที่ต้องการได้โดยตรง

```mermaid
flowchart LR
    A[JavaScript Code] --> B[document.querySelector]
    B --> C[CSS Selectors]
    C --> D[HTML Elements]
    
    D --> E[".form-data"]
    D --> F[".region-name"]
    D --> H[".loading"]
    D --> I[".errors"]
    D --> J[".result-container"]
    
    E --> K[Form Element]
    F --> L[Input Field]
    H --> N[UI Element]
    I --> O[UI Element]
    J --> P[UI Element]
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style K fill:#fff3e0
    style L fill:#fff3e0
```

```javascript
// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');
```

**โค้ดนี้ทำอะไรบ้าง:**
- **เลือก** องค์ประกอบของแบบฟอร์มโดยใช้ `document.querySelector()` กับตัวเลือกคลาส CSS
- **สร้าง** การอ้างอิงไปยังช่องกรอกเขตพื้นที่รหัสไปรษณีย์
- **กำหนด** การเชื่อมต่อไปยังองค์ประกอบแสดงผลข้อมูลการใช้คาร์บอน
- **ตั้งค่า** การเข้าถึงองค์ประกอบ UI เช่น ตัวบ่งชี้การโหลดและข้อความแสดงข้อผิดพลาด
- **จัดเก็บ** การอ้างอิงของแต่ละองค์ประกอบไว้ใน `const` ตัวแปร เพื่อให้เรียกใช้ซ้ำในโค้ดได้ง่าย

## เพิ่มตัวฟังเหตุการณ์

ตอนนี้เราจะทำให้ส่วนขยายตอบสนองต่อการกระทำของผู้ใช้ ตัวฟังเหตุการณ์เป็นวิธีที่โค้ดใช้ตรวจสอบการโต้ตอบของผู้ใช้ ลองนึกถึงพนักงานในชุมสายโทรศัพท์ยุคแรก พวกเขาคอยฟังสายเรียกเข้าและเชื่อมต่อวงจรที่ถูกต้องเมื่อมีคนต้องการติดต่อ

```mermaid
sequenceDiagram
    participant User
    participant Form
    participant JavaScript
    participant API
    participant Storage
    
    User->>Form: Fills out postcode area
    User->>Form: Clicks submit
    Form->>JavaScript: Triggers submit event
    JavaScript->>JavaScript: handleSubmit(e)
    JavaScript->>Storage: Save user preferences
    JavaScript->>API: Fetch carbon data
    API->>JavaScript: Returns data
    JavaScript->>Form: Update UI with results
    
    User->>Form: Clicks clear button
    Form->>JavaScript: Triggers click event
    JavaScript->>Storage: Clear saved data
    JavaScript->>Form: Reset to initial state
```

```javascript
form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));
init();
```

**ทำความเข้าใจแนวคิดเหล่านี้:**
- **เพิ่ม** ตัวฟังเหตุการณ์ submit ให้กับแบบฟอร์ม ซึ่งจะทำงานเมื่อผู้ใช้กด Enter หรือคลิกปุ่มส่ง
- **เชื่อมต่อ** ตัวฟังเหตุการณ์ click กับปุ่มล้าง เพื่อรีเซ็ตแบบฟอร์ม
- **ส่งผ่าน** ออบเจ็กต์เหตุการณ์ `(e)` ไปยังฟังก์ชันตัวจัดการเพื่อให้ควบคุมเพิ่มเติมได้
- **เรียกใช้** ฟังก์ชัน `init()` ทันที เพื่อตั้งค่าสถานะเริ่มต้นของส่วนขยาย

✅ สังเกตรูปแบบย่อของฟังก์ชันลูกศรที่ใช้ตรงนี้ แนวทาง JavaScript สมัยใหม่นี้กระชับกว่าการเขียนนิพจน์ฟังก์ชันแบบดั้งเดิม แต่ทั้งสองแบบใช้ได้เหมือนกัน!

### 🔄 **ตรวจสอบความเข้าใจ**
**ความเข้าใจเรื่องการจัดการเหตุการณ์**: ก่อนดำเนินการตั้งค่าเริ่มต้น ตรวจสอบให้แน่ใจว่าคุณสามารถทำสิ่งต่อไปนี้ได้:
- ✅ อธิบายได้ว่า `addEventListener` เชื่อมโยงการกระทำของผู้ใช้เข้ากับฟังก์ชัน JavaScript อย่างไร
- ✅ เข้าใจเหตุผลที่เราส่งออบเจ็กต์เหตุการณ์ `(e)` ไปยังฟังก์ชันตัวจัดการ
- ✅ แยกความแตกต่างระหว่างเหตุการณ์ `submit` และ `click` ได้
- ✅ อธิบายได้ว่าฟังก์ชัน `init()` ทำงานเมื่อใดและเพราะเหตุใด

**ทดสอบตัวเองอย่างรวดเร็ว**: จะเกิดอะไรขึ้นหากคุณลืม `e.preventDefault()` ในตอนส่งแบบฟอร์ม?
*คำตอบ: หน้าเว็บจะโหลดใหม่ ทำให้สถานะ JavaScript ทั้งหมดหายไปและขัดจังหวะประสบการณ์ของผู้ใช้*

## สร้างฟังก์ชันเริ่มต้นและรีเซ็ต

มาสร้างตรรกะการเริ่มต้นสำหรับส่วนขยายของคุณกัน ฟังก์ชัน `init()` เปรียบเสมือนระบบนำทางของเรือที่ตรวจสอบเครื่องมือต่าง ๆ โดยจะกำหนดสถานะปัจจุบันและปรับส่วนติดต่อให้เหมาะสม พร้อมตรวจสอบว่ามีผู้เคยใช้ส่วนขยายของคุณหรือไม่ และโหลดการตั้งค่าก่อนหน้าของพวกเขา

ฟังก์ชัน `reset()` ช่วยให้ผู้ใช้เริ่มต้นใหม่ได้ เหมือนกับที่นักวิทยาศาสตร์รีเซ็ตเครื่องมือระหว่างการทดลองเพื่อให้แน่ใจว่าข้อมูลสะอาด

```javascript
function init() {
	// Check if the user has already saved a postcode area
	const storedRegion = localStorage.getItem('regionName');

	// Set extension icon to generic green (placeholder for future lesson)
	// TODO: Implement icon update in next lesson

	if (storedRegion === null) {
		// First-time user: show the setup form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		// Returning user: load their saved data automatically
		displayCarbonUsage(storedRegion);
		results.style.display = 'none';
		form.style.display = 'none';
		clearBtn.style.display = 'block';
	}
}

function reset(e) {
	e.preventDefault();
	// Clear stored region to allow user to choose a new location
	localStorage.removeItem('regionName');
	// Restart the initialization process
	init();
}
```

**แจกแจงสิ่งที่เกิดขึ้นในส่วนนี้:**
- **ดึงข้อมูล** เขตพื้นที่รหัสไปรษณีย์ที่จัดเก็บไว้ใน Local Storage ของเบราว์เซอร์
- **ตรวจสอบ** ว่าเป็นผู้ใช้ครั้งแรกหรือไม่ (ยังไม่มีข้อมูลจัดเก็บไว้) หรือเป็นผู้ใช้เดิม
- **แสดง** แบบฟอร์มตั้งค่าสำหรับผู้ใช้ใหม่ และซ่อนองค์ประกอบส่วนติดต่ออื่น ๆ
- **โหลด** ข้อมูลที่บันทึกไว้โดยอัตโนมัติสำหรับผู้ใช้เดิม และแสดงตัวเลือกรีเซ็ต
- **จัดการ** สถานะส่วนติดต่อผู้ใช้ตามข้อมูลที่มี

**แนวคิดสำคัญเกี่ยวกับ Local Storage:**
- **เก็บรักษา** ข้อมูลระหว่างเซสชันของเบราว์เซอร์ (ต่างจาก session storage)
- **จัดเก็บ** ข้อมูลในรูปแบบคู่คีย์-ค่าโดยใช้ `getItem()` และ `setItem()`
- **ส่งคืนค่า** `null` เมื่อไม่มีข้อมูลสำหรับคีย์ที่กำหนด
- **เป็น** วิธีง่าย ๆ ในการจดจำค่ากำหนดและการตั้งค่าของผู้ใช้

> 💡 **ทำความเข้าใจพื้นที่จัดเก็บข้อมูลของเบราว์เซอร์**: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) เปรียบเสมือนการมอบหน่วยความจำถาวรให้ส่วนขยายของคุณ ลองนึกถึงวิธีที่หอสมุดแห่งอเล็กซานเดรียในยุคโบราณจัดเก็บม้วนเอกสาร ข้อมูลยังคงพร้อมใช้งานแม้นักวิชาการจะกลับมาใช้อีกครั้งหลังจากจากไปแล้ว
>
> **คุณลักษณะสำคัญ:**
> - **เก็บรักษา** ข้อมูลไว้แม้หลังจากปิดเบราว์เซอร์
> - **คงอยู่ได้แม้** คอมพิวเตอร์รีสตาร์ตหรือเบราว์เซอร์ขัดข้อง
> - **มี** พื้นที่จัดเก็บข้อมูลจำนวนมากสำหรับค่ากำหนดของผู้ใช้
> - **ให้** เข้าถึงได้ทันทีโดยไม่ต้องรอเครือข่าย

> **หมายเหตุสำคัญ**: ส่วนขยายเบราว์เซอร์ของคุณมี Local Storage แยกเป็นของตัวเอง ไม่ปะปนกับหน้าเว็บทั่วไป ซึ่งช่วยเพิ่มความปลอดภัยและป้องกันความขัดแย้งกับเว็บไซต์อื่น

คุณสามารถดูข้อมูลที่จัดเก็บไว้ได้โดยเปิดเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ (F12), ไปที่แท็บ **Application** แล้วขยายส่วน **Local Storage** ได้

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Extension starts
    CheckStorage --> FirstTime: No stored data
    CheckStorage --> Returning: Data found
    
    FirstTime --> ShowForm: Display setup form
    ShowForm --> UserInput: User enters data
    UserInput --> SaveData: Store in localStorage
    SaveData --> FetchAPI: Get carbon data
    
    Returning --> LoadData: Read from localStorage
    LoadData --> FetchAPI: Get carbon data
    
    FetchAPI --> ShowResults: Display data
    ShowResults --> UserAction: User interacts
    
    UserAction --> Reset: Clear button clicked
    UserAction --> ShowResults: View data
    
    Reset --> ClearStorage: Remove saved data
    ClearStorage --> FirstTime: Back to setup
```

หลังจากส่งแบบฟอร์ม `SW1A`ส่วน **Local Storage** จะแสดงรายการหนึ่งรายการสำหรับส่วนขยายของคุณ:

| คีย์ | ค่า |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ **ข้อควรพิจารณาด้านความปลอดภัย**: เขตพื้นที่รหัสไปรษณีย์ไม่ใช่ข้อมูลลับ ดังนั้น LocalStorage จึงเป็นที่จัดเก็บที่เหมาะสม แต่ API จำนวนมากต้องใช้คีย์ API และ JavaScript ใด ๆ ที่ทำงานบนหน้าเว็บก็สามารถอ่าน LocalStorage ได้ แอปพลิเคชันจริงจึงเก็บคีย์และข้อมูลรับรองอื่น ๆ ไว้ในพื้นที่จัดเก็บฝั่งเซิร์ฟเวอร์ที่ปลอดภัยแทน

## จัดการการส่งแบบฟอร์ม

ตอนนี้เราจะจัดการสิ่งที่จะเกิดขึ้นเมื่อมีคนส่งแบบฟอร์ม โดยปกติเบราว์เซอร์จะโหลดหน้าเว็บใหม่เมื่อมีการส่งแบบฟอร์ม แต่เราจะดักจับพฤติกรรมนี้เพื่อสร้างประสบการณ์ที่ราบรื่นยิ่งขึ้น

แนวทางนี้คล้ายกับวิธีที่ศูนย์ควบคุมภารกิจจัดการการสื่อสารกับยานอวกาศ แทนที่จะรีเซ็ตทั้งระบบเมื่อรับส่งข้อมูลแต่ละครั้ง พวกเขายังคงทำงานต่อเนื่องไปพร้อมกับประมวลผลข้อมูลใหม่

สร้างฟังก์ชันที่ดักจับเหตุการณ์การส่งแบบฟอร์มและดึงข้อมูลที่ผู้ใช้ป้อนออกมา:

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**ในโค้ดด้านบน เราได้:**
- **ป้องกัน** พฤติกรรมการส่งแบบฟอร์มตามค่าเริ่มต้น ซึ่งจะทำให้หน้าเว็บรีเฟรช
- **ปรับรูปแบบ** ค่าจากช่องกรอกเขตพื้นที่รหัสไปรษณีย์ โดย `trim()` ลบช่องว่างส่วนเกินออก และ `toUpperCase()` เปลี่ยนตัวอักษรเป็นตัวพิมพ์ใหญ่
- **ส่งผ่าน** ข้อมูลแบบฟอร์มไปยังฟังก์ชัน `setUpUser()` เพื่อประมวลผล
- **คงไว้ซึ่ง** พฤติกรรมของแอปพลิเคชันหน้าเดียว ด้วยการหลีกเลี่ยงการโหลดหน้าเว็บใหม่

✅ โปรดจำไว้ว่าช่องกรอกในแบบฟอร์ม HTML ของคุณมีแอตทริบิวต์ `required` ดังนั้นเบราว์เซอร์จึงตรวจสอบโดยอัตโนมัติว่าผู้ใช้กรอกเขตพื้นที่รหัสไปรษณีย์ก่อนที่ฟังก์ชันนี้จะทำงาน

## ตั้งค่ากำหนดของผู้ใช้

ฟังก์ชัน `setUpUser` มีหน้าที่บันทึกเขตพื้นที่รหัสไปรษณีย์ของผู้ใช้และเริ่มเรียก API ครั้งแรก ซึ่งช่วยให้เปลี่ยนจากขั้นตอนตั้งค่าไปสู่การแสดงผลลัพธ์ได้อย่างราบรื่น

```javascript
function setUpUser(regionName) {
	// Save the postcode area for future sessions
	localStorage.setItem('regionName', regionName);
	
	// Update UI to show loading state
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	
	// Fetch carbon usage data for that area
	displayCarbonUsage(regionName);
}
```

**มาดูกันทีละขั้นว่าเกิดอะไรขึ้น:**
- **บันทึก** เขตพื้นที่รหัสไปรษณีย์ไว้ใน Local Storage เพื่อใช้ในอนาคต
- **แสดง** ตัวบ่งชี้การโหลด เพื่อแจ้งผู้ใช้ว่ากำลังดึงข้อมูล
- **ล้าง** ข้อความแสดงข้อผิดพลาดก่อนหน้าทั้งหมดออกจากหน้าจอ
- **แสดง** ปุ่มล้าง เพื่อให้ผู้ใช้รีเซ็ตการตั้งค่าได้ในภายหลัง
- **เริ่ม** การเรียก API เพื่อดึงข้อมูลการใช้คาร์บอนจริง

ฟังก์ชันนี้สร้างประสบการณ์การใช้งานที่ราบรื่น โดยจัดการทั้งการคงข้อมูลและการอัปเดตส่วนติดต่อผู้ใช้ไปพร้อมกัน

## แสดงข้อมูลการใช้คาร์บอน

ตอนนี้เราจะเชื่อมต่อส่วนขยายของคุณกับแหล่งข้อมูลภายนอกผ่าน API ซึ่งจะเปลี่ยนส่วนขยายจากเครื่องมือที่ทำงานได้ด้วยตัวเอง ให้กลายเป็นเครื่องมือที่เข้าถึงข้อมูลแบบเรียลไทม์จากทั่วอินเทอร์เน็ตได้

**ทำความเข้าใจ API**

[API](https://developer.mozilla.org/en-US/docs/Glossary/API) เป็นวิธีที่แอปพลิเคชันต่าง ๆ ใช้สื่อสารกัน ลองนึกถึงระบบโทรเลขที่เชื่อมเมืองห่างไกลเข้าด้วยกันในศตวรรษที่ 19 เจ้าหน้าที่จะส่งคำขอไปยังสถานีที่อยู่ไกลออกไป และรับคำตอบพร้อมข้อมูลที่ร้องขอกลับมา ทุกครั้งที่คุณเช็กโซเชียลมีเดีย ถามคำถามกับผู้ช่วยเสียง หรือใช้แอปส่งของ API จะเป็นตัวช่วยให้การแลกเปลี่ยนข้อมูลเหล่านี้เกิดขึ้น

```mermaid
flowchart TD
    A[Your Extension] --> B[HTTP Request]
    B --> C[Carbon Intensity API]
    C --> D{Valid Request?}
    D -->|Yes| E[Query Database]
    D -->|No| F[Return Error]
    E --> G[Carbon Data]
    G --> H[JSON Response]
    H --> I[Your Extension]
    F --> I
    I --> J[Update UI]
    
    subgraph "API Request"
        K["Path: /regional/postcode/SW1A"]
        L["Header: Accept: application/json"]
        M[Method: GET]
    end
    
    subgraph "API Response"
        N[Carbon Intensity]
        O[Generation Mix]
        P[Time Period]
    end
    
    style C fill:#e8f5e8
    style G fill:#fff3e0
    style I fill:#e1f5fe
```

**แนวคิดสำคัญเกี่ยวกับ REST API:**
- **REST** ย่อมาจาก “Representational State Transfer”
- **ใช้** เมธอด HTTP มาตรฐาน (GET, POST, PUT, DELETE) เพื่อโต้ตอบกับข้อมูล
- **ส่งคืน** ข้อมูลในรูปแบบที่คาดเดาได้ โดยทั่วไปคือ JSON
- **มี** จุดเชื่อมต่อที่ใช้ URL อย่างสม่ำเสมอสำหรับคำขอประเภทต่าง ๆ

✅ [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) ที่เราจะใช้ ดำเนินการโดยผู้ดำเนินการระบบพลังงานแห่งชาติของบริเตนใหญ่ (NESO)API นี้ใช้ฟรี ไม่ต้องใช้คีย์ API และแสดงความเข้มคาร์บอนกับสัดส่วนเชื้อเพลิงที่ใช้ผลิตไฟฟ้าในแต่ละภูมิภาคของบริเตนใหญ่ โดยอัปเดตทุกครึ่งชั่วโมง ซึ่งช่วยให้ผู้ใช้เข้าใจผลกระทบต่อสิ่งแวดล้อมจากการใช้ไฟฟ้าของตนได้!

> 💡 **ทำความเข้าใจ JavaScript แบบอะซิงโครนัส**: คีย์เวิร์ด [`async` ช่วยให้โค้ดของคุณจัดการการทำงานหลายอย่างพร้อมกันได้ เมื่อคุณร้องขอข้อมูลจากเซิร์ฟเวอร์ คุณคงไม่อยากให้ส่วนขยายหยุดทำงานทั้งหมด เหมือนกับการที่การควบคุมการจราจรทางอากาศหยุดทุกอย่างเพื่อรอเครื่องบินลำหนึ่งตอบกลับ](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) ได้
>
> **ประโยชน์สำคัญ:**
> - **คงไว้ซึ่ง** การตอบสนองของส่วนขยายระหว่างโหลดข้อมูล
> - **ช่วยให้** โค้ดส่วนอื่นทำงานต่อได้ระหว่างคำขอเครือข่าย
> - **เพิ่ม** ความอ่านง่ายของโค้ดเมื่อเทียบกับรูปแบบ callback แบบดั้งเดิม
> - **ช่วยให้** จัดการข้อผิดพลาดเครือข่ายได้อย่างเหมาะสม

วิดีโอสั้น ๆ เกี่ยวกับ `async`:

[![Async และ Await สำหรับจัดการ promise](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 คลิกรูปภาพด้านบนเพื่อดูวิดีโอเกี่ยวกับ async/await

### 🔄 **ตรวจสอบความเข้าใจ**
**ความเข้าใจเรื่องการเขียนโปรแกรมแบบอะซิงโครนัส**: ก่อนเข้าสู่ฟังก์ชัน API ตรวจสอบว่าคุณเข้าใจสิ่งต่อไปนี้:
- ✅ เหตุผลที่เราใช้ `async/await` แทนการบล็อกส่วนขยายทั้งหมด
- ✅ บล็อก `try/catch` จัดการข้อผิดพลาดเครือข่ายได้อย่างเหมาะสมอย่างไร
- ✅ ความแตกต่างระหว่างการทำงานแบบซิงโครนัสและอะซิงโครนัส
- ✅ เหตุผลที่การเรียก API อาจล้มเหลว และวิธีจัดการกับความล้มเหลวนั้น

**การเชื่อมโยงกับสถานการณ์จริง**: ลองนึกถึงตัวอย่างการทำงานแบบอะซิงโครนัสในชีวิตประจำวันเหล่านี้:
- **สั่งอาหาร**: คุณไม่ต้องยืนรออยู่ในครัว แต่รับใบเสร็จแล้วไปทำกิจกรรมอื่นต่อได้
- **ส่งอีเมล**: แอปอีเมลไม่ค้างระหว่างส่ง คุณจึงเขียนอีเมลฉบับอื่นต่อได้
- **โหลดหน้าเว็บ**: รูปภาพจะทยอยโหลด ขณะที่คุณเริ่มอ่านข้อความได้แล้ว

**ลำดับการทำงานของคำขอ API**:
```mermaid
sequenceDiagram
    participant Ext as Extension
    participant API as Carbon Intensity API
    participant DB as Database
    
    Ext->>API: GET /regional/postcode/SW1A
    API->>API: Look up the region for SW1A
    API->>DB: Query carbon data
    DB->>API: Return data
    API->>Ext: JSON response
    Ext->>Ext: Update UI
```

สร้างฟังก์ชันเพื่อดึงและแสดงข้อมูลการใช้คาร์บอน:

```javascript
// Modern fetch API approach (no external dependencies needed)
async function displayCarbonUsage(regionName) {
	try {
		// Fetch carbon intensity data for the postcode area (no API key needed)
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		// Check if the API request was successful
		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		// The region and its latest reading are the first items in two arrays
		const regionData = data.data[0];
		const reading = regionData.data[0];

		const carbonIntensity = reading.intensity.forecast;
		// Add up the share of electricity made from gas and coal
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		// Update the user interface with fetched data
		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';

		// TODO: calculateColor(carbonIntensity) - implement in next lesson

	} catch (error) {
		console.error('Error fetching carbon data:', error);
		
		// Show user-friendly error message
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
}
```

ตัวอย่าง JSON ที่ API ส่งกลับมาสำหรับ `SW1A` เมื่อวันที่ 9 ธันวาคม 2026 ตัวเลขจะเปลี่ยนทุกครึ่งชั่วโมง:

```json
{
  "data": [
    {
      "regionid": 13,
      "dnoregion": "UKPN London",
      "shortname": "London",
      "postcode": "SW1A",
      "data": [
        {
          "from": "2026-12-09T13:00Z",
          "to": "2026-12-09T13:30Z",
          "intensity": { "forecast": 224, "index": "high" },
          "generationmix": [
            { "fuel": "biomass", "perc": 4.4 },
            { "fuel": "coal", "perc": 0 },
            { "fuel": "imports", "perc": 6.2 },
            { "fuel": "gas", "perc": 48.1 },
            { "fuel": "nuclear", "perc": 8.7 },
            { "fuel": "other", "perc": 0 },
            { "fuel": "hydro", "perc": 0.1 },
            { "fuel": "solar", "perc": 4.3 },
            { "fuel": "wind", "perc": 28.2 }
          ]
        }
      ]
    }
  ]
}
```

ก๊าซและถ่านหินรวมกันเป็น 48.1% ดังนั้นส่วนขยายจึงแสดงสัดส่วนเชื้อเพลิงฟอสซิลของลอนดอนเป็น 48.10% ค่า `index` เป็นระดับการประเมินของ API เอง ตั้งแต่ “ต่ำมาก” ถึง “สูงมาก”

**แจกแจงสิ่งที่เกิดขึ้นในส่วนนี้:**
- **ใช้** API `fetch()` สมัยใหม่แทนไลบรารีภายนอกอย่าง Axios เพื่อให้โค้ดกระชับและไม่ต้องพึ่งพาสิ่งอื่น
- **ใช้** การตรวจสอบข้อผิดพลาดอย่างเหมาะสมด้วย `response.ok` เพื่อตรวจจับความล้มเหลวของ API ตั้งแต่เนิ่น ๆ
- **จัดการ** การทำงานแบบอะซิงโครนัสด้วย `async/await` เพื่อให้ลำดับการทำงานของโค้ดอ่านง่ายขึ้น
- **สร้าง** URL ของคำขอจากเขตพื้นที่รหัสไปรษณีย์ด้วย template literal โดยใช้ `encodeURIComponent()` เพื่อให้ค่านั้นปลอดภัยเมื่อนำไปใส่ใน URL
- **แยกวิเคราะห์** ข้อมูลการตอบกลับ JSON และดึงข้อมูลความเข้มคาร์บอนออกมา
- **รวม** สัดส่วนก๊าซและถ่านหินในส่วนผสมการผลิตไฟฟ้าด้วย `filter()` และ `reduce()`
- **อัปเดต** องค์ประกอบ UI หลายรายการด้วยข้อมูลสิ่งแวดล้อมที่จัดรูปแบบแล้ว
- **แสดง** ข้อความแสดงข้อผิดพลาดที่เข้าใจง่ายเมื่อการเรียก API ล้มเหลว

**แนวคิดสำคัญของ JavaScript สมัยใหม่ที่สาธิตไว้:**
- **Template literal** ที่ใช้ `${}` รูปแบบสำหรับจัดรูปแบบสตริงให้สะอาดและอ่านง่าย
- **การจัดการข้อผิดพลาด** ด้วย try/และ catch เพื่อให้แอปพลิเคชันมีความทนทาน
- **Async/await** รูปแบบสำหรับจัดการคำขอเครือข่ายอย่างเหมาะสม
- **เมธอดของอาร์เรย์** เช่น `filter()` และ `reduce()` เพื่อทำงานกับรายการข้อมูล
- **การเชื่อมเมธอดต่อกัน** เพื่อจัดการ DOM หลายรายการ

✅ ฟังก์ชันนี้สาธิตแนวคิดสำคัญหลายประการในการพัฒนาเว็บ ได้แก่ การสื่อสารกับเซิร์ฟเวอร์ภายนอก การประมวลผลข้อมูล การอัปเดตส่วนติดต่อ และการจัดการข้อผิดพลาดอย่างเหมาะสม ทักษะเหล่านี้เป็นพื้นฐานที่นักพัฒนามืออาชีพใช้เป็นประจำ

```mermaid
flowchart TD
    A[Start API Call] --> B[Fetch Request]
    B --> C{Network Success?}
    C -->|No| D[Network Error]
    C -->|Yes| E{Response OK?}
    E -->|No| F[API Error]
    E -->|Yes| G[Parse JSON]
    G --> H{Valid Data?}
    H -->|No| I[Data Error]
    H -->|Yes| J[Update UI]
    
    D --> K[Show Error Message]
    F --> K
    I --> K
    J --> L[Hide Loading]
    K --> L
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style K fill:#ffebee
    style L fill:#f3e5f5
```

### 🔄 **การตรวจสอบความเข้าใจ**
**ความเข้าใจระบบอย่างครบถ้วน**: ตรวจสอบว่าคุณเข้าใจขั้นตอนการทำงานทั้งหมดแล้ว:
- ✅ การอ้างอิง DOM ช่วยให้ JavaScript ควบคุมอินเทอร์เฟซได้อย่างไร
- ✅ เหตุใด local storage จึงช่วยให้ข้อมูลคงอยู่ระหว่างเซสชันของเบราว์เซอร์
- ✅ วิธีที่ async/await ช่วยให้เรียก API ได้โดยไม่ทำให้ส่วนขยายค้าง
- ✅ จะเกิดอะไรขึ้นเมื่อการเรียก API ล้มเหลว และมีการจัดการข้อผิดพลาดอย่างไร
- ✅ เหตุใดประสบการณ์ผู้ใช้จึงต้องมีสถานะกำลังโหลดและข้อความแสดงข้อผิดพลาด

🎉 **สิ่งที่คุณทำสำเร็จ:** คุณได้สร้างส่วนขยายเบราว์เซอร์ที่:
- **เชื่อมต่อ** กับอินเทอร์เน็ตและดึงข้อมูลสิ่งแวดล้อมจริง
- **บันทึก** การตั้งค่าของผู้ใช้ระหว่างเซสชัน
- **จัดการ** ข้อผิดพลาดได้อย่างเหมาะสมโดยไม่ทำงานขัดข้อง
- **มอบ** ประสบการณ์ผู้ใช้ที่ราบรื่นและเป็นมืออาชีพ

ทดสอบผลงานของคุณโดยเรียกใช้ `npm run build` แล้วรีเฟรชส่วนขยายในเบราว์เซอร์ ตอนนี้คุณมีตัวติดตามคาร์บอนฟุตพรินต์ที่ใช้งานได้แล้ว บทเรียนถัดไปจะเพิ่มฟังก์ชันไอคอนแบบไดนามิกเพื่อทำให้ส่วนขยายสมบูรณ์

---

## โจทย์ท้าทาย GitHub Copilot Agent 🚀

ใช้โหมด Agent เพื่อทำโจทย์ท้าทายต่อไปนี้ให้สำเร็จ:

**คำอธิบาย:** ปรับปรุงส่วนขยายเบราว์เซอร์โดยเพิ่มการจัดการข้อผิดพลาดและฟีเจอร์ด้านประสบการณ์ผู้ใช้ โจทย์นี้จะช่วยให้คุณได้ฝึกทำงานกับ API, local storage และการจัดการ DOM ด้วยรูปแบบ JavaScript สมัยใหม่

**พรอมป์ต์:** สร้างฟังก์ชัน displayCarbonUsage เวอร์ชันปรับปรุงที่มีสิ่งต่อไปนี้: 1) กลไกลองเรียก API อีกครั้งเมื่อการเรียก API ล้มเหลว โดยใช้การหน่วงเวลาแบบ exponential backoff, 2) การตรวจสอบความถูกต้องของรหัสภูมิภาคก่อนเรียก API, 3) แอนิเมชันขณะโหลดพร้อมตัวบ่งชี้ความคืบหน้า, 4) การแคชการตอบกลับจาก API ใน localStorage พร้อมประทับเวลาหมดอายุ (แคชเป็นเวลา 30 นาที)และ 5) ฟีเจอร์แสดงข้อมูลย้อนหลังจากการเรียก API ก่อนหน้านี้ นอกจากนี้ให้เพิ่มคอมเมนต์ JSDoc แบบ TypeScript ที่เหมาะสม เพื่ออธิบายพารามิเตอร์และชนิดค่าที่ส่งกลับของทุกฟังก์ชัน

เรียนรู้เพิ่มเติมเกี่ยวกับ [โหมด Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) ที่นี่

## 🚀 โจทย์ท้าทาย

เพิ่มพูนความเข้าใจเกี่ยวกับ API ด้วยการสำรวจ API ที่ทำงานบนเบราว์เซอร์ซึ่งมีให้ใช้มากมายสำหรับการพัฒนาเว็บ เลือก API ของเบราว์เซอร์หนึ่งรายการแล้วสร้างตัวอย่างสาธิตขนาดเล็ก:

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - รับตำแหน่งปัจจุบันของผู้ใช้
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - ส่งการแจ้งเตือนบนเดสก์ท็อป
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - สร้างอินเทอร์เฟซสำหรับลากที่โต้ตอบได้
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - เทคนิคการใช้ local storage ขั้นสูง
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - ทางเลือกสมัยใหม่แทน XMLHttpRequest

**คำถามสำหรับค้นคว้า:**
- API นี้ช่วยแก้ปัญหาอะไรในโลกจริง?
- API จัดการข้อผิดพลาดและกรณีพิเศษอย่างไร?
- การใช้ API นี้มีข้อควรพิจารณาด้านความปลอดภัยอะไรบ้าง?
- API นี้รองรับการใช้งานในเบราว์เซอร์ต่าง ๆ อย่างแพร่หลายเพียงใด?

หลังจากค้นคว้าแล้ว ให้ระบุคุณลักษณะที่ทำให้ API ใช้งานง่ายสำหรับนักพัฒนาและเชื่อถือได้

## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://ff-quizzes.netlify.app/web/quiz/26)

## ทบทวนและศึกษาด้วยตนเอง

ในบทเรียนนี้คุณได้เรียนรู้เกี่ยวกับ LocalStorage และ API ซึ่งมีประโยชน์อย่างมากสำหรับนักพัฒนาเว็บมืออาชีพ ลองคิดดูว่าสองสิ่งนี้ทำงานร่วมกันอย่างไร ลองนึกภาพว่าคุณจะออกแบบสถาปัตยกรรมเว็บไซต์อย่างไรให้จัดเก็บรายการต่าง ๆ เพื่อนำไปใช้กับ API

### ⚡ **สิ่งที่คุณทำได้ใน 5 นาทีถัดไป**
- [ ] เปิดแท็บ Application ใน DevTools แล้วสำรวจ localStorage บนเว็บไซต์ใดก็ได้
- [ ] สร้างฟอร์ม HTML แบบง่าย แล้วทดสอบการตรวจสอบความถูกต้องของฟอร์มในเบราว์เซอร์
- [ ] ลองจัดเก็บและเรียกดูข้อมูลโดยใช้ localStorage ในคอนโซลของเบราว์เซอร์
- [ ] ตรวจสอบข้อมูลฟอร์มที่ส่งโดยใช้แท็บ Network

### 🎯 **สิ่งที่คุณทำได้ภายในชั่วโมงนี้**
- [ ] ทำแบบทดสอบหลังเรียนให้เสร็จ และทำความเข้าใจแนวคิดการจัดการฟอร์ม
- [ ] สร้างฟอร์มส่วนขยายเบราว์เซอร์ที่บันทึกการตั้งค่าของผู้ใช้
- [ ] นำการตรวจสอบความถูกต้องของฟอร์มฝั่งไคลเอ็นต์มาใช้ พร้อมข้อความแสดงข้อผิดพลาดที่เป็นประโยชน์
- [ ] ฝึกใช้ chrome.storage API เพื่อบันทึกข้อมูลของส่วนขยายให้คงอยู่
- [ ] สร้างอินเทอร์เฟซผู้ใช้ที่ตอบสนองต่อการตั้งค่าของผู้ใช้ที่บันทึกไว้

### 📅 **แผนสร้างส่วนขยายในหนึ่งสัปดาห์**
- [ ] สร้างส่วนขยายเบราว์เซอร์ที่มีฟีเจอร์ครบถ้วนพร้อมฟังก์ชันฟอร์ม
- [ ] ทำความเข้าใจตัวเลือกการจัดเก็บข้อมูลประเภทต่าง ๆ ให้เชี่ยวชาญ: local, sync และ session storage
- [ ] เพิ่มฟีเจอร์ขั้นสูงให้ฟอร์ม เช่น การเติมข้อความอัตโนมัติและการตรวจสอบความถูกต้อง
- [ ] เพิ่มฟังก์ชันนำเข้า/และส่งออกข้อมูลผู้ใช้
- [ ] ทดสอบส่วนขยายของคุณอย่างละเอียดในเบราว์เซอร์ต่าง ๆ
- [ ] ปรับแต่งประสบการณ์ผู้ใช้และการจัดการข้อผิดพลาดของส่วนขยายให้ดียิ่งขึ้น

### 🌟 **แผนเชี่ยวชาญ Web API ภายในหนึ่งเดือน**
- [ ] สร้างแอปพลิเคชันที่ซับซ้อนโดยใช้ API สำหรับจัดเก็บข้อมูลของเบราว์เซอร์หลากหลายรูปแบบ
- [ ] เรียนรู้รูปแบบการพัฒนาที่ให้ระบบทำงานแบบออฟไลน์เป็นหลัก
- [ ] มีส่วนร่วมในโปรเจกต์โอเพนซอร์สที่เกี่ยวข้องกับการคงอยู่ของข้อมูล
- [ ] เชี่ยวชาญการพัฒนาที่เน้นความเป็นส่วนตัวและการปฏิบัติตาม GDPR
- [ ] สร้างไลบรารีที่นำกลับมาใช้ซ้ำได้สำหรับการจัดการฟอร์มและข้อมูล
- [ ] แบ่งปันความรู้เกี่ยวกับ Web API และการพัฒนาส่วนขยาย

## 🎯 ไทม์ไลน์การพัฒนาส่วนขยายจนเชี่ยวชาญ

```mermaid
timeline
    title API Integration & Storage Learning Progression
    
    section DOM Fundamentals (15 minutes)
        Element References: querySelector mastery
                          : Event listener setup
                          : State management basics
        
    section Local Storage (20 minutes)
        Data Persistence: Key-value storage
                        : Session management
                        : User preference handling
                        : Storage inspection tools
        
    section Form Handling (25 minutes)
        User Input: Form validation
                  : Event prevention
                  : Data extraction
                  : UI state transitions
        
    section API Integration (35 minutes)
        External Communication: HTTP requests
                              : Building request URLs
                              : JSON data parsing
                              : Response handling
        
    section Async Programming (40 minutes)
        Modern JavaScript: Promise handling
                         : Async/await patterns
                         : Error management
                         : Non-blocking operations
        
    section Error Handling (30 minutes)
        Robust Applications: Try/catch blocks
                           : User-friendly messages
                           : Graceful degradation
                           : Debugging techniques
        
    section Advanced Patterns (1 week)
        Professional Development: Caching strategies
                                : Rate limiting
                                : Retry mechanisms
                                : Performance optimization
        
    section Production Skills (1 month)
        Enterprise Features: Security best practices
                           : API versioning
                           : Monitoring & logging
                           : Scalable architecture
```

### 🛠️ สรุปชุดเครื่องมือพัฒนา Full-Stack ของคุณ

หลังจากเรียนจบบทเรียนนี้ ตอนนี้คุณมีทักษะดังต่อไปนี้:
- **เชี่ยวชาญ DOM**: เลือกองค์ประกอบและปรับแต่งได้อย่างแม่นยำ
- **เชี่ยวชาญการจัดเก็บข้อมูล**: จัดการข้อมูลให้คงอยู่ด้วย localStorage
- **การผสานรวม API**: ดึงข้อมูลแบบเรียลไทม์และแยกวิเคราะห์ JSON
- **การเขียนโปรแกรมแบบอะซิงโครนัส**: การทำงานแบบไม่ปิดกั้นด้วย JavaScript สมัยใหม่
- **การจัดการข้อผิดพลาด**: สร้างแอปพลิเคชันที่แข็งแกร่งและจัดการความล้มเหลวได้อย่างเหมาะสม
- **ประสบการณ์ผู้ใช้**: สถานะกำลังโหลด การตรวจสอบความถูกต้อง และการโต้ตอบที่ราบรื่น
- **รูปแบบสมัยใหม่**: Fetch API, async/await และฟีเจอร์ ES6+

**ทักษะระดับมืออาชีพที่ได้รับ**: คุณได้นำรูปแบบที่ใช้ในสิ่งต่อไปนี้มาใช้:
- **เว็บแอปพลิเคชัน**: แอปหน้าเดียวที่ใช้แหล่งข้อมูลภายนอก
- **การพัฒนาสำหรับอุปกรณ์เคลื่อนที่**: แอปที่ขับเคลื่อนด้วย API และทำงานแบบออฟไลน์ได้
- **ซอฟต์แวร์เดสก์ท็อป**: แอป Electron ที่มีพื้นที่จัดเก็บข้อมูลถาวร
- **ระบบองค์กร**: การยืนยันตัวตน การแคช และการจัดการข้อผิดพลาด
- **เฟรมเวิร์กสมัยใหม่**: การจัดการข้อมูลด้วย React/การจัดการข้อมูลด้วย Vue/รูปแบบการจัดการข้อมูลของ Angular

**ก้าวต่อไป**: คุณพร้อมแล้วที่จะสำรวจหัวข้อขั้นสูง เช่น กลยุทธ์การแคช การเชื่อมต่อ WebSocket แบบเรียลไทม์ หรือการจัดการสถานะที่ซับซ้อน!

## งานที่ได้รับมอบหมาย

[ใช้งาน API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->