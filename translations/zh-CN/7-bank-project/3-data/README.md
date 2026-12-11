# 构建银行应用第 3 部分：获取和使用数据的方法

想想《星际迷航》里企业号的电脑——当皮卡德舰长询问飞船状况时，信息会立刻显示出来，整个界面既不会关闭，也不需要重新构建。这种流畅的信息传递，正是我们要通过动态获取数据来实现的效果。

现在，你的银行应用就像一份印刷报纸——内容丰富，但静态不变。我们将把它改造成更像 NASA 任务控制中心的应用，数据持续流动并实时更新，同时不会打断用户的工作流程。

你将学习如何与服务器进行异步通信、处理在不同时间到达的数据，以及将原始信息转换成对用户有意义的内容。这就是演示程序与可用于生产环境的软件之间的区别。

## ⚡ 接下来 5 分钟内你可以做什么

<strong>忙碌开发者的快速入门路径</strong>

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **第 1-2 分钟**：启动 API 服务器（`cd api && npm start`）并测试连接
- **第 3 分钟**：使用 fetch 创建一个基础的 `getAccount()` 函数
- **第 4 分钟**：使用 `action="javascript:login()"` 连接登录表单
- **第 5 分钟**：测试登录，并观察账户数据出现在控制台中

<strong>快速测试命令</strong>：
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

<strong>这为什么重要</strong>：只需 5 分钟，你就能看到异步数据获取的神奇之处，它为每个现代 Web 应用提供支持。这是让应用感觉灵敏、生动的基础。

## 🗺️ 你的数据驱动型 Web 应用学习之旅

```mermaid
journey
    title From Static Pages to Dynamic Applications
    section Understanding the Evolution
      Traditional page reloads: 3: You
      Discover AJAX/SPA benefits: 5: You
      Master Fetch API patterns: 7: You
    section Building Authentication
      Create login functions: 4: You
      Handle async operations: 6: You
      Manage user sessions: 8: You
    section Dynamic UI Updates
      Learn DOM manipulation: 5: You
      Build transaction displays: 7: You
      Create responsive dashboards: 9: You
    section Professional Patterns
      Template-based rendering: 6: You
      Error handling strategies: 7: You
      Performance optimization: 8: You
```

<strong>你的旅程终点</strong>：完成本课后，你将了解现代 Web 应用如何动态获取、处理和显示数据，从而打造专业应用应有的流畅用户体验。

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/45)

### 前置条件

开始学习数据获取之前，请确保已准备好以下组件：

- <strong>上一课</strong>：完成[登录和注册表单](../2-forms/README.md)——我们将在此基础上继续学习
- <strong>本地服务器</strong>：安装 [Node.js](https://nodejs.org)，并[运行服务器 API](../api/README.md)以提供账户数据
- **API 连接**：使用以下命令测试服务器连接：

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

这个快速测试可确保所有组件都能正常通信：
- 验证 Node.js 是否在你的系统上正常运行
- 确认 API 服务器已启动并能正常响应
- 验证应用能否连接到服务器（就像在执行任务前检查无线电联络一样）

## 🧠 数据管理生态系统概览

```mermaid
mindmap
  root((Data Management))
    Authentication Flow
      Login Process
        Form Validation
        Credential Verification
        Session Management
      User State
        Global Account Object
        Navigation Guards
        Error Handling
    API Communication
      Fetch Patterns
        GET Requests
        POST Requests
        Error Responses
      Data Formats
        JSON Processing
        URL Encoding
        Response Parsing
    Dynamic UI Updates
      DOM Manipulation
        Safe Text Updates
        Element Creation
        Template Cloning
      User Experience
        Real-time Updates
        Error Messages
        Loading States
    Security Considerations
      XSS Prevention
        textContent Usage
        Input Sanitization
        Safe HTML Creation
      CORS Handling
        Cross-Origin Requests
        Header Configuration
        Development Setup
```

<strong>核心原则</strong>：现代 Web 应用是数据编排系统——它们协调用户界面、服务器 API 和浏览器安全模型，以打造流畅、响应迅速的体验。

---

## 了解现代 Web 应用中的数据获取

在过去二十年里，Web 应用处理数据的方式发生了巨大变化。了解这一演变过程，有助于你理解为什么 AJAX 和 Fetch API 这样的现代技术如此强大，以及它们为何已成为 Web 开发者不可或缺的工具。

让我们来看看传统网站的工作方式与我们如今构建的动态、响应迅速的应用有何不同。

### 传统多页应用（MPA）

在 Web 发展的早期，每次点击都像是在老式电视上切换频道——屏幕会先变黑，然后慢慢调出新内容。这就是早期 Web 应用的真实情况：每次交互都意味着从头开始重新构建整个页面。

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    
    User->>Browser: Clicks link or submits form
    Browser->>Server: Requests new HTML page
    Note over Browser: Page goes blank
    Server->>Browser: Returns complete HTML page
    Browser->>User: Displays new page (flash/reload)
```

![多页应用中的更新工作流](../../../../translated_images/zh-CN/mpa.7f7375a1a2d4aa77.webp)

**这种方式为何让人觉得笨拙：**
- 每次点击都意味着从头开始重新构建整个页面
- 那些恼人的页面闪烁会打断用户的思路
- 你的网络连接不得不反复下载相同的页眉和页脚
- 使用应用的感觉更像是在翻阅文件柜，而不是在使用软件

### 现代单页应用（SPA）

AJAX（异步 JavaScript 和 XML）彻底改变了这一模式。国际空间站采用模块化设计，宇航员无需重建整个空间站就能更换单个组件；同样，AJAX 让我们能够只更新网页的特定部分，而不必重新加载所有内容。尽管这个名称中提到了 XML，但如今我们大多使用 JSON，不过其核心原则依然不变：只更新需要更改的内容。

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JavaScript
    participant Server
    
    User->>Browser: Interacts with page
    Browser->>JavaScript: Triggers event handler
    JavaScript->>Server: Fetches only needed data
    Server->>JavaScript: Returns JSON data
    JavaScript->>Browser: Updates specific page elements
    Browser->>User: Shows updated content (no reload)
```

![单页应用中的更新工作流](../../../../translated_images/zh-CN/spa.268ec73b41f992c2.webp)

**SPA 为何体验好得多：**
- 只更新实际发生变化的部分（很聪明，对吧？）
- 不再有令人不适的中断——用户可以保持当前操作状态
- 通过网络传输的数据更少，加载速度也更快
- 一切都感觉灵敏、响应迅速，就像你手机上的应用一样

### 发展到现代 Fetch API

现代浏览器提供了 [`Fetch` API](https://developer.mozilla.org/docs/Web/API/Fetch_API)，它取代了较旧的 [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest)。这就像使用电报与使用电子邮件之间的区别：Fetch API 使用 Promise，让异步代码更简洁，并能自然地处理 JSON。

| 特性 | XMLHttpRequest | Fetch API |
|---------|----------------|----------|
| <strong>语法</strong> | 基于复杂的回调 | 基于简洁的 Promise |
| **JSON 处理** | 需要手动解析 | 内置 `.json()` 方法 |
| <strong>错误处理</strong> | 错误信息有限 | 提供全面的错误详情 |
| <strong>现代支持</strong> | 兼容旧版浏览器 | ES6+ Promise 和 async/await |

> 💡 <strong>浏览器兼容性</strong>：好消息——所有现代浏览器都支持 Fetch API！如果你想了解具体版本，[caniuse.com](https://caniuse.com/fetch) 提供了完整的兼容性信息。
> 
**总而言之：**
- 在 Chrome、Firefox、Safari 和 Edge 中都能很好地运行（基本上涵盖了用户使用的所有浏览器）
- 只有 Internet Explorer 需要额外处理（而且说实话，是时候让 IE 退场了）
- 为后续使用优雅的 async/await 模式做好准备

### 实现用户登录和数据检索

现在，让我们来实现登录系统，将你的银行应用从静态展示页面变成一个功能完善的应用。就像安全军事设施使用的身份验证协议一样，我们会验证用户凭据，然后提供对其专属数据的访问权限。

我们将逐步构建它：先实现基本身份验证，然后添加数据获取功能。

#### 第 1 步：创建登录函数的基础

打开你的 `app.js` 文件，并添加一个新的 `login` 函数。它将负责处理用户身份验证流程：

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**我们来拆解一下：**
- 那个 `async` 关键字？它是在告诉 JavaScript：“嘿，这个函数可能需要等待某些操作完成。”
- 我们从页面中获取表单（没什么复杂的，只是通过表单 ID 找到它）
- 然后提取用户输入的用户名
- 这里有个小技巧：你可以通过输入框的 `name` 属性访问任何表单输入项——无需额外调用 getElementById！

> 💡 <strong>表单访问模式</strong>：每个表单控件都可以通过其名称（在 HTML 中使用 `name` 属性设置）作为表单元素的属性来访问。这是一种简洁易读的获取表单数据的方式。

#### 第 2 步：创建账户数据获取函数

接下来，我们将创建一个专用函数，从服务器检索账户数据。它遵循与你的注册函数相同的模式，但专注于数据检索：

```javascript
async function getAccount(user) {
  try {
    const response = await fetch('//localhost:5000/api/accounts/' + encodeURIComponent(user));
    return await response.json();
  } catch (error) {
    return { error: error.message || 'Unknown error' };
  }
}
```

**这段代码完成了以下工作：**
- <strong>使用</strong>现代 `fetch` API 异步请求数据
- <strong>构造</strong>带有用户名参数的 GET 请求 URL
- <strong>使用</strong> `encodeURIComponent()` 安全地处理 URL 中的特殊字符
- <strong>将响应转换</strong>为 JSON 格式，以便轻松处理数据
- <strong>妥善处理</strong>错误：返回错误对象，而不是导致程序崩溃

> ⚠️ <strong>安全提示</strong>：`encodeURIComponent()` 函数会处理 URL 中的特殊字符。就像海军通信中使用的编码系统一样，它能确保消息准确无误地送达，避免“#”或“&”之类的字符被误解。
> 
**这为什么重要：**
- 防止特殊字符破坏 URL
- 防范 URL 操纵攻击
- 确保服务器收到预期的数据
- 遵循安全编码实践

#### 了解 HTTP GET 请求

这里有件可能会让你惊讶的事：当你使用 `fetch` 而不提供任何额外选项时，它会自动创建一个 [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET) 请求。这非常适合我们当前的需求——向服务器询问：“嘿，我能查看这个用户的账户数据吗？”

把 GET 请求想象成礼貌地向图书馆借阅一本书——你请求查看已经存在的内容。POST 请求（我们在注册时用过）则更像是提交一本新书，让它加入馆藏。

| 方面 | GET 请求 | POST 请求 |
|--------|-------------|-------------|
| <strong>用途</strong> | 获取现有数据 | 向服务器发送新数据 |
| <strong>参数</strong> | 在 URL 路径或查询字符串中 | 在请求正文中 |
| <strong>缓存</strong> | 可由浏览器缓存 | 通常不会缓存 |
| <strong>安全性</strong> | 显示在 URL/日志中 | 隐藏在请求正文中 |

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    
    Note over B,S: GET Request (Data Retrieval)
    B->>S: GET /api/accounts/test
    S-->>B: 200 OK + Account Data
    
    Note over B,S: POST Request (Data Submission)
    B->>S: POST /api/accounts + New Account Data
    S-->>B: 201 Created + Confirmation
    
    Note over B,S: Error Handling
    B->>S: GET /api/accounts/nonexistent
    S-->>B: 404 Not Found + Error Message
```

#### 第 3 步：将所有内容整合起来

现在到了令人满意的部分——让我们将账户获取函数连接到登录流程。这时所有部分就会完美衔接：

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
  const data = await getAccount(user);

  if (data.error) {
    return console.log('loginError', data.error);
  }

  account = data;
  navigate('/dashboard');
}
```

这个函数遵循清晰的执行顺序：
- 从表单输入中提取用户名
- 向服务器请求用户的账户数据
- 处理过程中发生的任何错误
- 成功后存储账户数据并导航至仪表板

> 🎯 **Async/Await 模式**：由于 `getAccount` 是一个异步函数，我们使用 `await` 关键字暂停执行，直到服务器响应。这样可以避免代码在数据尚未定义时继续运行。

#### 第 4 步：为你的数据创建一个存放位置

应用需要一个地方来记住加载后的账户信息。你可以把它想成应用的短期记忆——一个方便存放当前用户数据的地方。在 `app.js` 文件顶部添加这一行：

```javascript
// This holds the current user's account data
let account = null;
```

**我们为什么需要它：**
- 让账户数据可以在应用的任何位置访问
- 初始值设为 `null`，表示“目前还没有人登录”
- 有人成功登录或注册时更新
- 充当唯一可信数据源——不必困惑当前是谁登录了

#### 第 5 步：连接表单

现在，让我们将全新的登录函数连接到 HTML 表单。像这样更新表单标签：

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**这个小改动的作用：**
- 阻止表单执行默认的“重新加载整个页面”行为
- 改为调用自定义 JavaScript 函数
- 保持整个过程流畅，呈现类似单页应用的体验
- 用户点击“登录”时，你可以完全控制后续操作

#### 第 6 步：增强注册函数

为了保持一致性，更新你的 `register` 函数，使其也能存储账户数据并导航至仪表板：

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**这项增强带来的好处：**
- <strong>流畅</strong>地从注册过渡到仪表板
- 登录和注册流程之间提供<strong>一致的</strong>用户体验
- 注册成功后<strong>立即</strong>访问账户数据

#### 测试你的实现

```mermaid
flowchart TD
    A[User enters credentials] --> B[Login function called]
    B --> C[Fetch account data from server]
    C --> D{Data received successfully?}
    D -->|Yes| E[Store account data globally]
    D -->|No| F[Display error message]
    E --> G[Navigate to dashboard]
    F --> H[User stays on login page]
```

**现在来试试：**
1. 创建一个新账户，确认一切正常
2. 尝试使用相同的凭据登录
3. 如果哪里不对劲，查看浏览器控制台（F12）
4. 确认成功登录后会跳转到仪表板

如果遇到问题，别慌！大多数问题都很容易解决，比如拼写错误或忘记启动 API 服务器。

#### 简单说说跨域的奥秘

你可能会想：“我的 Web 应用和 API 服务器运行在不同端口上，它们是怎么通信的？”问得好！这是每个 Web 开发者最终都会遇到的问题。

> 🔒 <strong>跨域安全</strong>：浏览器会强制执行“同源策略”，以防止不同域之间发生未经授权的通信。就像五角大楼的检查站系统一样，浏览器会先验证通信是否获得授权，然后才允许传输数据。
> 
**在我们的设置中：**
- 你的 Web 应用运行在 `localhost:3000`（开发服务器）
- 你的 API 服务器运行在 `localhost:5000`（后端服务器）
- API 服务器包含 [CORS 标头](https://developer.mozilla.org/docs/Web/HTTP/CORS)，明确授权来自你的 Web 应用的通信

这种配置反映了真实世界的开发场景：前端和后端应用通常运行在不同的服务器上。

> 📚 <strong>了解更多</strong>：通过这份全面的 [Microsoft Learn API 模块](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon)，深入了解 API 和数据获取。

## 让数据在 HTML 中呈现出来

现在，我们将通过 DOM 操作让用户看到获取的数据。这就像在暗房中冲洗照片一样，我们要将不可见的数据渲染成用户能够看到并与之交互的内容。

DOM 操作是一种将静态网页转换为动态应用的技术，这些应用会根据用户交互和服务器响应更新其内容。

### 为任务选择合适的工具

使用 JavaScript 更新 HTML 时，有几种选择。可以把它们想成工具箱里的不同工具——每种工具都适合特定的任务：

| 方法 | 最适合做什么 | 何时使用 | 安全级别 |
|--------|---------------------|----------------|--------------|
| `textContent` | 安全地显示用户数据 | 任何需要显示文本的时候 | ✅ 非常可靠 |
| `createElement()` + `append()` | 构建复杂布局 | 创建新区域/列表 | ✅ 万无一失 |
| `innerHTML` | 设置 HTML 内容 | ⚠️ 尽量避免使用 | ❌ 风险较高 |

#### 安全显示文本的方法：textContent

当显示用户数据时， [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) 属性是你最好的帮手。它就像网页的保安——任何有害内容都无法通过：

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**textContent 的优点:**
- 将所有内容视为纯文本 (防止脚本执行)
- 自动清除现有内容
- 适合简单的文本更新，效率很高
- 内置针对恶意内容的安全防护

#### 创建动态 HTML 元素

对于更复杂的内容，可以结合使用 [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) 和 [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) 方法：

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**了解这种方法:**
- <strong>创建</strong> 以编程方式创建新的 DOM 元素
- <strong>保持</strong> 对元素属性和内容的完全控制
- <strong>支持</strong> 构建复杂的嵌套元素结构
- <strong>通过</strong> 将结构与内容分开来保障安全

> ⚠️ <strong>安全注意事项</strong>: 虽然 [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) 在许多教程中都会出现，但它可能会执行嵌入的脚本。就像 CERN 用于防止未经授权代码执行的安全协议一样，使用 `textContent` 和 `createElement` 能提供更安全的替代方案。
> 
**innerHTML 的风险:**
- 会执行用户数据中的任何 `<script>` 标签
- 容易受到代码注入攻击
- 会带来潜在的安全漏洞
- 我们使用的更安全替代方案也能提供同等功能

### 让错误信息更易于用户理解

目前，登录错误只会显示在浏览器控制台中，用户看不到。就像飞行员的内部诊断信息与乘客信息系统之间的区别一样，我们需要通过合适的渠道传达重要信息。

显示错误消息可以立即告知用户出了什么问题，以及接下来该怎么做。

#### 第 1 步：添加错误消息显示位置

首先，我们在 HTML 中为错误消息安排一个位置。在登录按钮前添加以下代码，让用户能自然地注意到它：

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**这里发生了什么:**
- 我们创建了一个空容器，需要时才会显示
- 它位于用户点击“登录”后自然会查看的位置
- 这个 `role="alert"` 对屏幕阅读器来说很贴心——它会告诉辅助技术“嘿，这很重要！”!"
- 唯一的 `id` 让 JavaScript 能轻松定位到它

#### 第 2 步：创建便捷的辅助函数

我们来创建一个小型实用函数，用于更新任意元素的文本。这就是那种“一次编写，随处使用”的函数，可以帮你节省时间：

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**函数的优点:**
- 接口简单，只需要元素 ID 和文本内容
- 安全地查找并更新 DOM 元素
- 可重复使用的模式，减少代码重复
- 确保整个应用中的更新行为一致

#### 第 3 步：在用户能看到的地方显示错误

现在，我们把隐藏在控制台中的消息替换成用户真正能看到的内容。更新你的登录函数：

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**这个小改动会带来很大不同:**
- 错误消息会显示在用户正在查看的位置
- 不再有神秘的无提示失败
- 用户会立即获得可采取行动的反馈
- 你的应用会显得更专业、更贴心

现在，用无效账户进行测试时，页面上就会显示有用的错误消息!

![登录过程中显示错误消息的屏幕截图](../../../../translated_images/zh-CN/login-error.416fe019b36a6327.webp)

#### 第 4 步：通过无障碍设计包容所有用户

之前添加的那个 `role="alert"` 有个很棒的地方——它不只是装饰! 这个小小的属性创建了一种称为 [实时区域](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions) 的内容变更通知机制，会立即向屏幕阅读器播报更新：

```html
<div id="loginError" role="alert"></div>
```

**这为什么重要:**
- 屏幕阅读器用户会在错误消息出现时立即听到它
- 无论使用哪种方式浏览，每个人都能获取同样的重要信息
- 这是一种简单的方法，能让更多人使用你的应用
- 这体现了你对打造包容性体验的重视

正是这些细节让优秀的开发者更上一层楼!

### 🎯 教学回顾：身份验证模式

<strong>停下来思考一下</strong>: 你刚刚实现了一个完整的身份验证流程。这是 Web 开发中的基础模式。

<strong>快速自我评估</strong>:
- 你能解释为什么 API 调用要使用 async/和 await 吗？
- 如果我们忘记了 `encodeURIComponent()` 函数，会发生什么？
- 我们的错误处理如何改善用户体验？

<strong>联系实际应用</strong>: 你在这里学到的模式 (异步数据获取、错误处理、用户反馈) 被用于各种主流 Web 应用中，从社交媒体平台到电子商务网站。你正在掌握生产级技能!

<strong>挑战问题</strong>: 你会如何修改这个身份验证系统来处理多个用户角色 (客户、管理员、出纳员)？想想需要怎样的数据结构和 UI 改动。

#### 第 5 步：将相同模式应用于注册

为保持一致，请在注册表单中实现相同的错误处理：

1. <strong>添加</strong> 一个错误显示元素到注册页面的 HTML 中：
```html
<div id="registerError" role="alert"></div>
```

2. <strong>更新</strong> 你的注册函数，让它使用相同的错误显示模式：
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**一致的错误处理带来的好处:**
- <strong>提供</strong> 所有表单统一的用户体验
- <strong>通过使用熟悉的模式</strong> 减轻认知负担
- <strong>通过可复用代码</strong> 简化维护
- <strong>确保</strong> 整个应用都符合无障碍标准

## 创建动态仪表板

现在，我们将把静态仪表板改造成动态界面，显示真实的账户数据。这就像打印的航班时刻表与机场实时航班显示屏之间的区别：我们正从静态信息转向实时、响应式的显示。

利用你学到的 DOM 操作技术，我们将创建一个能根据当前账户信息自动更新的仪表板。

### 了解你的数据

开始构建之前，我们先看看服务器会返回什么样的数据。有人成功登录时，你会获得以下丰富的信息：

```json
{
  "user": "test",
  "currency": "$",
  "description": "Test account",
  "balance": 75,
  "transactions": [
    { "id": "1", "date": "2020-10-01", "object": "Pocket money", "amount": 50 },
    { "id": "2", "date": "2020-10-03", "object": "Book", "amount": -10 },
    { "id": "3", "date": "2020-10-04", "object": "Sandwich", "amount": -5 }
  ]
}
```

**这种数据结构可用于:**
- **`user`**: 让体验更个性化 (“欢迎回来，Sarah！”!")
- **`currency`**: 确保金额显示正确
- **`description`**: 账户的友好名称
- **`balance`**: 至关重要的当前余额
- **`transactions`**: 完整的交易历史及其所有详情

构建专业外观银行仪表板所需的一切!

```mermaid
flowchart TD
    A[User Login] --> B[Fetch Account Data]
    B --> C{Data Valid?}
    C -->|Yes| D[Store in Global Variable]
    C -->|No| E[Show Error Message]
    D --> F[Navigate to Dashboard]
    F --> G[Update UI Elements]
    G --> H[Display Balance]
    G --> I[Show Description]
    G --> J[Render Transactions]
    J --> K[Create Table Rows]
    K --> L[Format Currency]
    L --> M[User Sees Live Data]
```

> 💡 <strong>专业提示</strong>: 想马上看看仪表板的实际效果吗？登录时使用用户名 `test` 它预先加载了示例数据，因此无需先创建交易，就能看到所有功能正常运行。
> 
**测试账户的实用之处:**
- 已经加载了逼真的示例数据
- 非常适合查看交易的显示效果
- 非常适合测试仪表板功能
- 让你无需手动创建虚拟数据

### 创建仪表板显示元素

我们来逐步构建仪表板界面，先添加账户摘要信息，然后再实现交易列表等更复杂的功能。

#### 第 1 步：更新 HTML 结构

首先，将静态的“余额”区域替换成动态占位元素，供 JavaScript 填充：

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

接下来，添加一个账户描述区域。由于它充当仪表板内容的标题，请使用语义化 HTML：

```html
<h2 id="description"></h2>
```

**了解 HTML 结构:**
- <strong>使用</strong> 独立的 `<span>` 元素分别控制余额和货币
- <strong>为每个元素设置</strong> 唯一 ID，以便 JavaScript 定位
- <strong>通过使用</strong> 遵循语义化 HTML 规范 `<h2>` 显示账户描述
- <strong>创建</strong> 便于屏幕阅读器和 SEO 理解的逻辑层级

> ✅ <strong>无障碍设计提示</strong>: 账户描述充当仪表板内容的标题，因此使用语义化的标题标记。详细了解 [标题结构](https://webaim.org/techniques/semanticstructure/) 对无障碍体验的影响。你能找出页面上还有哪些元素可能适合使用标题标签吗？

#### 第 2 步：创建仪表板更新函数

现在创建一个函数，用真实的账户数据填充仪表板：

```javascript
function updateDashboard() {
  if (!account) {
    return navigate('/login');
  }

  updateElement('description', account.description);
  updateElement('balance', account.balance.toFixed(2));
  updateElement('currency', account.currency);
}
```

**下面逐步说明这个函数的作用:**
- <strong>验证</strong> 账户数据是否存在，然后再继续
- <strong>将</strong> 未通过身份验证的用户重定向回登录页面
- <strong>使用可复用的</strong> 函数更新账户描述 `updateElement` 函数
- <strong>将余额格式化为始终显示两位小数</strong> 格式化
- <strong>显示</strong> 相应的货币符号

> 💰 <strong>金额格式化</strong>: 这个 [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) 方法简直太好用了! 它能确保余额始终显示为真实金额的样子——例如“75.00”，而不是简单的“75”。用户会很喜欢这种熟悉的货币格式。

#### 第 3 步：确保仪表板能够更新

为了确保每次有人访问仪表板时，它都会刷新为最新数据，我们需要将它接入导航系统。如果你完成了 [第 1 课作业](../1-template-route/assignment.md)，这应该会让你感到熟悉。如果没有，也不用担心——下面是你需要做的：

将以下内容添加到你的 `updateRoute()` 函数末尾：

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

然后更新路由，以包含仪表板初始化：

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**这个巧妙的设置会执行以下操作:**
- 检查某个路由是否有专属初始化代码
- 在路由加载时自动运行该代码
- 确保仪表板始终显示最新数据
- 让路由逻辑保持简洁有序

#### 测试仪表板

实现这些改动后，请测试你的仪表板：

1. <strong>使用测试账户</strong> 登录
2. <strong>确认</strong> 你已被重定向到仪表板
3. <strong>检查</strong> 账户描述、余额和货币是否显示正确
4. **尝试先退出登录，再重新登录** 以确保数据能正确刷新

现在，你的仪表板应该会显示动态账户信息，并根据已登录用户的数据更新!

## 使用模板构建智能交易列表

我们不再为每笔交易手动创建 HTML，而是使用模板自动生成格式一致的内容。就像航天器制造中使用的标准化组件一样，模板能确保每一行交易都采用相同的结构和外观。

这种技术无论处理几笔还是几千笔交易，都能高效扩展，同时保持性能和展示效果一致。

```mermaid
graph LR
    A[HTML Template] --> B[JavaScript Clone]
    B --> C[Populate with Data]
    C --> D[Add to Fragment]
    D --> E[Batch Insert to DOM]
    
    subgraph "Performance Benefits"
        F[Single DOM Update]
        G[Consistent Formatting]
        H[Reusable Pattern]
    end
    
    E --> F
    E --> G
    E --> H
```

```mermaid
flowchart LR
    A[Transaction Data] --> B[HTML Template]
    B --> C[Clone Template]
    C --> D[Populate with Data]
    D --> E[Add to DOM]
    E --> F[Repeat for Each Transaction]
```

### 第 1 步：创建交易模板

首先，在 HTML 中为交易行添加一个可复用的模板 `<body>`:

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**了解 HTML 模板:**
- <strong>定义</strong> 单个表格行的结构
- <strong>保持</strong> 隐藏，直到通过 JavaScript 克隆并填充内容
- <strong>包含</strong> 日期、描述和金额这三个单元格
- <strong>提供</strong> 可复用的模式，以保持格式一致

### 第 2 步：为动态内容准备表格

接下来，在表格主体中添加一个 `id` ，方便 JavaScript 定位它：

```html
<tbody id="transactions"></tbody>
```

**这样做的效果:**
- <strong>创建</strong> 一个明确的目标位置，用于插入交易行
- <strong>分离</strong> 表格结构与动态内容
- <strong>支持</strong> 轻松清除并重新填充交易数据

### 第 3 步：构建交易行工厂函数

现在创建一个函数，将交易数据转换成 HTML 元素：

```javascript
function createTransactionRow(transaction) {
  const template = document.getElementById('transaction');
  const transactionRow = template.content.cloneNode(true);
  const tr = transactionRow.querySelector('tr');
  tr.children[0].textContent = transaction.date;
  tr.children[1].textContent = transaction.object;
  tr.children[2].textContent = transaction.amount.toFixed(2);
  return transactionRow;
}
```

**拆解这个工厂函数:**
- <strong>获取</strong> 通过 ID 查找模板元素
- <strong>克隆</strong> 模板内容，以便安全地操作
- <strong>选择</strong> 克隆内容中的表格行
- <strong>填充</strong> 每个单元格中的交易数据
- <strong>格式化</strong> 金额，使其显示适当的小数位数
- <strong>返回</strong> 已完成、可供插入的行

### 第 4 步：高效生成多个交易行

将这段代码添加到你的 `updateDashboard()` 函数中，以显示所有交易：

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**了解这种高效的方法:**
- <strong>创建</strong> 文档片段，以批量执行 DOM 操作
- <strong>遍历</strong> 账户数据中的所有交易
- <strong>为每笔交易</strong> 调用工厂函数生成一行
- <strong>收集</strong> 所有行，并在添加到 DOM 之前放入文档片段
- <strong>执行</strong> 一次 DOM 更新，而不是多次单独插入

> ⚡ <strong>性能优化</strong>: [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) 其工作方式类似于波音公司的装配流程——组件在主生产线之外准备好，然后作为一个完整单元安装。这种批处理方式通过一次插入而非多次单独操作，最大限度地减少 DOM 回流。

### 第 5 步：增强更新函数以处理混合内容

你的 `updateElement()` 函数目前只能处理文本内容。更新它，使其同时支持文本和 DOM 节点：

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**此更新的主要改进:**
- <strong>清除</strong> 现有内容，然后添加新内容
- <strong>接受</strong> 文本字符串或 DOM 节点作为参数
- <strong>使用</strong> 该 [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append) 方法以提高灵活性
- <strong>保持</strong> 与现有基于文本的用法向后兼容

### 带你的仪表板来一次试运行

揭晓真相的时刻到了! 来看看动态仪表板的实际效果：

1. 使用 `test` 账户登录 (其中已准备好示例数据)
2. 导航到你的仪表板
3. 检查交易行是否正确显示并格式良好
4. 确保日期、描述和金额看起来都正常

如果一切运行正常，你应该能在仪表板上看到一个功能齐全的交易列表! 🎉

**你已经完成的内容:**
- 构建了一个能够适应任意数据量的仪表板
- 创建了可复用模板，确保格式一致
- 实现了高效的 DOM 操作技术
- 开发了与生产级银行应用相当的功能

你已成功将静态网页转变为动态 Web 应用。

### 🎯 教学进度回顾：动态内容生成

<strong>架构理解</strong>: 你已经实现了一套成熟的数据到 UI 流程，与 React、Vue 和 Angular 等框架中使用的模式相似。

<strong>掌握的关键概念</strong>:
- <strong>基于模板的渲染</strong>: 创建可复用的 UI 组件
- <strong>文档片段</strong>: 优化 DOM 性能
- **安全的 DOM 操作**: 防止安全漏洞
- <strong>数据转换</strong>: 将服务器数据转换为用户界面

<strong>行业关联</strong>: 这些技术构成了现代前端框架的基础。React 的虚拟 DOM、Vue 的模板系统和 Angular 的组件架构都建立在这些核心概念之上。

<strong>思考题</strong>: 你会如何扩展这个系统，以处理实时更新 (例如自动显示新出现的交易)？可以考虑使用 WebSockets 或 Server-Sent Events。

---

## 📈 你的数据管理技能进阶历程

```mermaid
timeline
    title Data-Driven Development Journey
    
    section Foundation Building
        API Setup & Testing
            : Understand client-server communication
            : Master HTTP request/response cycle
            : Learn debugging techniques
    
    section Authentication Mastery
        Async Function Patterns
            : Write clean async/await code
            : Handle promises effectively
            : Implement error boundaries
        User Session Management
            : Create global state patterns
            : Build navigation guards
            : Design user feedback systems
    
    section Dynamic UI Development
        Safe DOM Manipulation
            : Prevent XSS vulnerabilities
            : Use textContent over innerHTML
            : Create accessibility-friendly interfaces
        Template Systems
            : Build reusable UI components
            : Optimize performance with fragments
            : Scale to handle large datasets
    
    section Professional Patterns
        Production-Ready Code
            : Implement comprehensive error handling
            : Follow security best practices
            : Create maintainable architectures
        Modern Web Standards
            : Master Fetch API patterns
            : Understand CORS configurations
            : Build responsive, accessible UIs
```

**🎓 毕业里程碑**: 你已成功运用现代 JavaScript 模式构建了一个完整的数据驱动型 Web 应用。这些技能可以直接应用于 React、Vue 或 Angular 等框架的开发工作。

**🔄 进阶能力**:
- 你已准备好探索基于这些概念构建的前端框架
- 你已准备好使用 WebSockets 实现实时功能
- 你已具备构建支持离线功能的渐进式 Web 应用的能力
- 你已打下学习高级状态管理模式的基础

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**描述:** 为银行应用增强交易搜索和筛选功能，让用户能够按日期范围、金额或描述查找特定交易。

**提示词:** 为银行应用创建搜索功能，包括：1) 一个包含日期范围输入字段的搜索表单 (起始日期/结束日期)、最低/最高金额和交易描述关键词；2) 一个 `filterTransactions()` 根据搜索条件筛选 account.transactions 数组的函数；3) 更新 `updateDashboard()` 函数以显示筛选结果；4) 添加一个“清除筛选条件”按钮以重置视图。使用现代 JavaScript 数组方法，例如 `filter()` 并处理搜索条件为空的边缘情况。

详细了解 [Agent 模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 请点击此处。

## 🚀 挑战

准备好让你的银行应用更上一层楼了吗？让我们把它打造成一个你真正愿意使用的应用。以下是一些启发创意的点子：

<strong>让它更美观</strong>: 添加 CSS 样式，让功能齐全的仪表板更具视觉吸引力。可以采用简洁的线条、合理的间距，甚至添加一些微妙的动画。

<strong>让它适配不同屏幕</strong>: 试着使用 [媒体查询](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) 来创建 [响应式设计](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks) 让应用在手机、平板电脑和桌面设备上都能出色运行。用户会感谢你的！!

<strong>增添一些特色</strong>: 可以考虑为交易添加颜色标记 (收入用绿色，支出用红色)，添加图标，或创建悬停效果，让界面更具交互感。

精心设计后的仪表板可能会是这样的：

![仪表板样式调整后的示例效果截图](../../../../translated_images/zh-CN/screen2.123c82a831a1d14a.webp)

不用完全照着这个样子做——把它当作灵感，设计出属于你自己的风格!

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/46)

## 作业

[重构代码并添加注释](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->