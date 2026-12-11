# 浏览器扩展项目第 2 部分：调用 API、使用本地存储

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

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/25)

## 简介

还记得你开始构建的那个浏览器扩展吗？现在你已经有了一个外观不错的表单，但它基本上还是静态的。今天，我们将通过连接真实数据并为它添加记忆功能，让它活起来。

想想阿波罗任务控制中心的计算机——它们不会只显示固定信息，而是持续与航天器通信、更新遥测数据，并记住关键任务参数。今天我们要构建的就是这种动态行为。你的扩展将连接互联网，获取真实的环境数据，并记住你的设置，供下次使用。

API 集成听起来可能很复杂，但实际上只是教你的代码如何与其他服务通信。无论是获取天气数据、社交媒体动态，还是像我们今天要做的碳足迹信息，核心都是建立这些数字连接。我们还将探索浏览器如何持久保存信息——这类似于图书馆如何使用卡片目录来记住书籍的位置。

完成本课后，你将拥有一个能够获取真实数据、存储用户偏好并提供流畅体验的浏览器扩展。让我们开始吧!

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

✅ 按照相应文件中的编号部分，了解应将代码放在哪里

## 设置要在扩展中操作的元素

在 JavaScript 操作界面之前，需要先获取特定 HTML 元素的引用。这就像望远镜需要对准特定的星星一样——伽利略研究木星的卫星之前，必须先找到木星并将其对准焦点。

在你的 `index.js` 文件中，我们将创建 `const` 一些变量，用来保存对每个重要表单元素的引用。这类似于科学家给设备贴标签——他们不必每次都在整个实验室里寻找，只需直接访问所需设备。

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

**以下是这段代码的作用:**
- <strong>获取</strong> 表单元素，使用 `document.querySelector()` 和 CSS 类选择器
- <strong>创建</strong> 对邮政编码区域输入框的引用
- <strong>建立</strong> 与碳用量数据结果显示元素的连接
- <strong>设置</strong> 对加载指示器和错误消息等 UI 元素的访问
- <strong>将</strong> 每个元素的引用存储在 `const` 变量中，以便在代码中轻松重复使用

## 添加事件监听器

现在，我们将让扩展响应用户操作。事件监听器是代码监控用户交互的方式。可以把它们想象成早期电话交换机的接线员——他们监听来电，并在人们想要接通时连接相应的线路。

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

**理解这些概念:**
- <strong>为</strong> 表单添加提交监听器，用户按 Enter 键或点击提交按钮时会触发
- <strong>为</strong> 清除按钮添加点击监听器，以重置表单
- <strong>将</strong> 事件对象 `(e)` 传递给处理函数，以便进行额外控制
- <strong>调用</strong> 该 `init()` 函数，立即设置扩展的初始状态

✅ 注意这里使用的箭头函数简写语法。这种现代 JavaScript 写法比传统函数表达式更简洁，但两种方式都同样有效!

### 🔄 <strong>教学检查</strong>
<strong>理解事件处理</strong>: 在进行初始化之前，请确保你能够：
- ✅ 解释 `addEventListener` 如何将用户操作连接到 JavaScript 函数
- ✅ 理解为什么要将事件对象 `(e)` 传递给处理函数
- ✅ 识别 `submit` 和 `click` 事件之间的区别
- ✅ 描述 `init()` 函数何时运行以及原因

<strong>快速自测</strong>: 如果你在表单提交时忘记了 `e.preventDefault()` ，会发生什么？
*答案：页面会重新加载，导致所有 JavaScript 状态丢失，并打断用户体验*

## 构建初始化和重置函数

现在，我们来为扩展创建初始化逻辑。 `init()` 函数就像船舶导航系统检查仪器一样——它会确定当前状态，并相应地调整界面。它会检查用户之前是否使用过扩展，并加载其之前保存的设置。

这个 `reset()` 函数能让用户重新开始——类似于科学家在实验之间重置仪器，以确保数据干净。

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

**下面分解一下这里发生的事情:**
- <strong>从浏览器本地存储中</strong> 获取保存的邮政编码区域
- <strong>检查</strong> 用户是否是首次使用 (尚无存储内容) 还是回访用户
- <strong>为新用户</strong> 显示设置表单，并隐藏其他界面元素
- <strong>为回访用户</strong> 自动加载已保存的数据，并显示重置选项
- <strong>根据可用数据</strong> 管理用户界面状态

**关于 Local Storage 的关键概念:**
- <strong>可在不同浏览器会话之间</strong> 持久保存数据 (与会话存储不同)
- <strong>使用</strong> 键值对存储数据，通过 `getItem()` 和 `setItem()`
- <strong>在</strong> `null` 指定键没有对应数据时返回
- <strong>提供</strong> 一种简单的方式来记住用户偏好和设置

> 💡 <strong>了解浏览器存储</strong>: [LocalStorage](https://developer.mozilla.org/docs/Web/API/Window/localStorage) 就像为扩展赋予了持久记忆。想想古代亚历山大图书馆如何保存卷轴——即使学者离开后再回来，信息仍然可以获取。
>
> **主要特征:**
> - **即使关闭浏览器后，数据仍会** 持久保存
> - **电脑重启或浏览器崩溃后，数据依然** 保留
> - <strong>提供</strong> 充足的空间来存储用户偏好
> - <strong>可</strong> 即时访问，无需等待网络

> <strong>重要提示</strong>: 你的浏览器扩展拥有独立隔离的本地存储，与普通网页的存储相互分离。这有助于保障安全，并避免与其他网站发生冲突。

你可以通过打开浏览器开发者工具 (F12)，然后导航到 **Application** 标签页并展开 **Local Storage** 部分，查看已存储的数据。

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

提交后 `SW1A`， **Local Storage** 部分会显示扩展中的一条记录：

| 键 | 值 |
|---|---|
| `regionName` | `SW1A` |

> ⚠️ <strong>安全注意事项</strong>: 邮政编码区域并非秘密信息，因此 LocalStorage 很适合存储它。不过，许多 API 需要 API 密钥，而页面上运行的任何 JavaScript 都能读取 LocalStorage。实际应用会将密钥和其他凭据保存在安全的服务器端存储中。

## 处理表单提交

现在，我们来处理用户提交表单时发生的事情。默认情况下，浏览器会在表单提交时重新加载页面，但我们将拦截这种行为，以提供更流畅的体验。

这种做法类似于任务控制中心处理航天器通信——他们不会因每次传输都重置整个系统，而是在处理新信息的同时保持持续运行。

创建一个函数来捕获表单提交事件并提取用户输入：

```javascript
function handleSubmit(e) {
	e.preventDefault();
	// Tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
}
```

**在上面的代码中，我们:**
- <strong>阻止</strong> 默认的表单提交行为，避免页面刷新
- <strong>整理</strong> 邮政编码区域输入框中的值： `trim()` 去除多余空格并 `toUpperCase()` 将字母转换为大写
- <strong>将</strong> 表单数据传递给 `setUpUser()` 函数进行处理
- **通过避免页面重新加载，** 保持单页应用的行为

✅ 请记住，你的 HTML 表单字段包含 `required` 属性，因此浏览器会在此函数运行之前自动检查用户是否输入了邮政编码区域。

## 设置用户偏好

这个 `setUpUser` 函数负责保存用户的邮政编码区域，并发起首次 API 调用。这样就能从设置界面平滑过渡到结果显示。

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

**下面逐步说明发生了什么:**
- <strong>将</strong> 邮政编码区域保存到本地存储，以供日后使用
- <strong>显示</strong> 加载指示器，告知用户正在获取数据
- <strong>清除</strong> 显示区域中的所有旧错误消息
- <strong>显示</strong> 清除按钮，供用户稍后重置设置
- <strong>发起</strong> API 调用，以获取真实的碳用量数据

此函数通过协调管理数据持久化和用户界面更新，带来无缝的用户体验。

## 显示碳用量数据

现在，我们将通过 API 将扩展连接到外部数据源。这样，你的扩展就不再是独立工具，而是能够访问互联网上实时信息的应用。

**了解 API**

[API](https://developer.mozilla.org/en-US/docs/Glossary/API) 是不同应用之间相互通信的方式。可以把它们想象成 19 世纪连接远方城市的电报系统——操作员向远方站点发送请求，并接收包含所需信息的响应。每当你查看社交媒体、向语音助手提问或使用配送应用时，API 都在促成这些数据交换。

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

**REST API 的关键概念:**
- **REST** 是“表述性状态转移”（Representational State Transfer）的缩写
- <strong>使用</strong> 标准 HTTP 方法 (GET、POST、PUT、DELETE) 与数据交互
- **以可预测的格式（通常为 JSON）** 返回数据
- **针对不同类型的请求，提供** 一致的、基于 URL 的端点

✅ 我们将使用的 [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) 由英国国家能源系统运营商运营 (NESO)。它免费使用，无需 API 密钥，可提供大不列颠各地区的碳强度和发电燃料构成数据，每半小时更新一次。这有助于用户了解其用电对环境的影响!

> 💡 **了解异步 JavaScript**: 这个 [`async` 关键字](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/async_function) 可让代码同时处理多个操作。当你向服务器请求数据时，不希望整个扩展都冻结——那就像空中交通管制在等待一架飞机响应时停止所有操作一样。
>
> **主要优势:**
> - <strong>在加载数据时保持扩展</strong> 响应灵敏
> - <strong>允许</strong> 网络请求期间其他代码继续执行
> - **与传统回调模式相比，提升** 代码可读性
> - <strong>支持</strong> 对网络问题进行妥善的错误处理

这里有一个关于 `async`:

[![使用 Async 和 Await 管理 Promise](https://img.youtube.com/vi/YwmlRkrxvkk/0.jpg)](https://youtube.com/watch?v=YwmlRkrxvkk "Async and Await for managing promises")

> 🎥 点击上方图片，观看有关 async/await 的视频。

### 🔄 <strong>教学检查</strong>
<strong>理解异步编程</strong>: 在深入了解 API 函数之前，请确认你理解以下内容：
- ✅ 为什么我们使用 `async/await` 而不是阻塞整个扩展
- ✅ 如何通过 `try/catch` 块妥善处理网络错误
- ✅ 同步操作与异步操作的区别
- ✅ API 调用为什么会失败，以及如何处理这些失败

<strong>现实生活中的联系</strong>: 想想这些日常异步操作示例：
- <strong>点餐</strong>: 你不必一直守在厨房旁——你会拿到收据，然后继续做其他事情
- <strong>发送电子邮件</strong>: 发送邮件时，邮件应用不会冻结——你可以继续撰写其他邮件
- <strong>加载网页</strong>: 图片逐步加载，而你已经可以开始阅读文字

**API 请求流程**:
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

创建用于获取并显示碳用量数据的函数：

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

以下是 API 在 `SW1A` 2026 年 12 月 9 日返回的 JSON 示例。数值每半小时都会变化：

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

燃气和煤炭合计占 48.1%，因此扩展会显示伦敦的化石燃料占比为 48.10%。 `index` 是 API 自带的评级，范围从“非常低”到“非常高”。

**下面分解一下这里发生的事情:**
- <strong>使用</strong> 现代的 `fetch()` API，而非 Axios 等外部库，从而让代码更简洁且无需依赖
- <strong>通过</strong> 实现适当的错误检查，以便及早捕获 API 故障 `response.ok` 实现
- <strong>使用</strong> 处理异步操作，让代码流程更易读 `async/await` 处理
- **根据邮政编码区域构建请求 URL，使用模板字符串，并通过** 确保该值可以安全地放入 URL `encodeURIComponent()` 确保该值可以安全地放入 URL
- <strong>解析</strong> JSON 响应数据并提取碳强度信息
- <strong>使用</strong> 将发电构成中的燃气和煤炭占比相加 `filter()` 和 `reduce()`
- <strong>更新</strong> 多个 UI 元素，显示格式化后的环境数据
- **在 API 调用失败时提供** 便于用户理解的错误消息

**展示的现代 JavaScript 关键概念:**
- <strong>模板字符串</strong> 使用 `${}` 语法，让字符串格式化更加简洁
- <strong>错误处理</strong> 使用 try/catch 块构建可靠的应用
- **Async/await** 模式可妥善处理网络请求
- <strong>数组方法</strong> 例如 `filter()` 和 `reduce()` 用于处理数据列表
- <strong>方法链式调用</strong> 可用于执行多项 DOM 操作

✅ 此函数展示了多个重要的 Web 开发概念——与外部服务器通信、处理数据、更新界面以及妥善管理错误。这些都是专业开发人员经常使用的基础技能。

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

### 🔄 <strong>教学检查</strong>
<strong>完整系统理解</strong>: 确认你已掌握整个流程：
- ✅ DOM 引用如何让 JavaScript 控制界面
- ✅ 为什么本地存储能让数据在不同浏览器会话之间持久保存
- ✅ API 调用如何通过 async/await 实现而不冻结扩展程序
- ✅ API 调用失败时会发生什么，以及如何处理错误
- ✅ 为什么用户体验包括加载状态和错误消息

🎉 **你已完成的内容:** 你创建了一个浏览器扩展，它可以：
- <strong>连接</strong> 互联网并获取真实的环境数据
- <strong>保留</strong> 不同会话之间的用户设置
- <strong>妥善处理</strong> 错误，而不是崩溃
- <strong>提供</strong> 流畅、专业的用户体验

运行 `npm run build` 并在浏览器中刷新扩展程序，以测试你的成果。现在你已经有了一个可正常使用的碳足迹跟踪器。下一课将添加动态图标功能，完成这个扩展程序。

---

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**说明:** 通过添加错误处理改进和用户体验功能来增强浏览器扩展程序。本挑战将帮助你练习使用现代 JavaScript 模式处理 API、本地存储和 DOM 操作。

**提示:** 创建一个增强版的 displayCarbonUsage 函数，其中包含：1) 为失败的 API 调用添加带指数退避的重试机制，2) 在发起 API 调用前验证区域代码输入，3) 添加带进度指示器的加载动画，4) 在 localStorage 中缓存 API 响应，并设置过期时间戳 (缓存 30 分钟)，以及 5) 添加一项功能，用于显示以往 API 调用的历史数据。另外，添加规范的 TypeScript 风格 JSDoc 注释，记录所有函数参数和返回类型。

详细了解 [Agent 模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 请点击此处。

## 🚀 挑战

探索丰富的浏览器 API，拓展你对 API 的理解。选择以下某个浏览器 API，并制作一个小型演示：

- [Geolocation API](https://developer.mozilla.org/docs/Web/API/Geolocation_API) - 获取用户的当前位置
- [Notification API](https://developer.mozilla.org/docs/Web/API/Notifications_API) - 发送桌面通知
- [HTML Drag and Drop API](https://developer.mozilla.org/docs/Web/API/HTML_Drag_and_Drop_API) - 创建可交互的拖放界面
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API) - 掌握高级本地存储技巧
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - XMLHttpRequest 的现代替代方案

**可以思考的研究问题:**
- 这个 API 解决了哪些现实问题？
- 这个 API 如何处理错误和边缘情况？
- 使用这个 API 时有哪些安全注意事项？
- 这个 API 在不同浏览器中的支持程度如何？

完成研究后，找出哪些特征能让 API 对开发者友好且可靠。

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/26)

## 复习与自学

本课中你学习了 LocalStorage 和 API，它们对专业 Web 开发者都非常有用。你能想想这两者如何协同工作吗？思考一下，如何设计一个网站来存储供 API 使用的项目。

### ⚡ **接下来 5 分钟可以做什么**
- [ ] 打开开发者工具的 Application 标签页，探索任意网站上的 localStorage
- [ ] 创建一个简单的 HTML 表单，并在浏览器中测试表单验证
- [ ] 尝试在浏览器控制台中使用 localStorage 存储和读取数据
- [ ] 使用 Network 标签页检查正在提交的表单数据

### 🎯 <strong>这一小时内可以完成什么</strong>
- [ ] 完成课后测验并理解表单处理概念
- [ ] 构建一个能保存用户偏好的浏览器扩展表单
- [ ] 实现客户端表单验证，并提供有帮助的错误消息
- [ ] 练习使用 chrome.storage API 持久保存扩展程序数据
- [ ] 创建一个能根据已保存用户设置作出响应的用户界面

### 📅 <strong>为期一周的扩展程序构建计划</strong>
- [ ] 完成一个功能齐全、带有表单功能的浏览器扩展程序
- [ ] 掌握不同的存储选项：本地存储、同步存储和会话存储
- [ ] 实现自动补全和验证等高级表单功能
- [ ] 添加导入/和导出用户数据的功能
- [ ] 在不同浏览器中全面测试你的扩展程序
- [ ] 完善扩展程序的用户体验和错误处理

### 🌟 **为期一个月的 Web API 精通计划**
- [ ] 使用各种浏览器存储 API 构建复杂应用
- [ ] 了解离线优先开发模式
- [ ] 为涉及数据持久化的开源项目做贡献
- [ ] 掌握注重隐私的开发方式并遵守 GDPR
- [ ] 创建可复用的表单处理和数据管理库
- [ ] 分享关于 Web API 和扩展程序开发的知识

## 🎯 扩展程序开发精进时间表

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

### 🛠️ 全栈开发工具包总结

完成本课后，你现在掌握了：
- **DOM 精通**: 精准定位和操作元素
- <strong>存储专长</strong>: 使用 localStorage 管理持久化数据
- **API 集成**: 实时获取数据并解析 JSON
- <strong>异步编程</strong>: 使用现代 JavaScript 实现非阻塞操作
- <strong>错误处理</strong>: 构建能够妥善处理故障的健壮应用
- <strong>用户体验</strong>: 加载状态、验证和流畅的交互
- <strong>现代模式</strong>: fetch API、async/await 和 ES6+ 特性

<strong>获得的专业技能</strong>: 你已经实现了以下领域中常用的模式：
- **Web 应用**: 包含外部数据源的单页应用
- <strong>移动开发</strong>: 具备离线功能的 API 驱动型应用
- <strong>桌面软件</strong>: 带持久化存储的 Electron 应用
- <strong>企业系统</strong>: 身份验证、缓存和错误处理
- <strong>现代框架</strong>: React/Vue/Angular 数据管理模式

<strong>下一步</strong>: 你已准备好探索缓存策略、实时 WebSocket 连接或复杂状态管理等高级主题!

## 作业

[使用一个 API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->