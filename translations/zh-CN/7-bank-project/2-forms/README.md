# 构建银行应用第 2 部分：构建登录和注册表单

```mermaid
journey
    title Your Form Development Journey
    section HTML Foundation
      Understand form elements: 3: Student
      Learn input types: 4: Student
      Master accessibility: 4: Student
    section JavaScript Integration
      Handle form submission: 4: Student
      Implement AJAX communication: 5: Student
      Process server responses: 5: Student
    section Validation Systems
      Create multi-layer validation: 5: Student
      Enhance user experience: 5: Student
      Ensure data integrity: 5: Student
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/43)

你是否曾在线填写表单，却因邮箱格式不正确而被拒绝？或者点击提交后丢失了所有信息？我们都遇到过这些令人沮丧的经历。

表单是连接用户与应用功能的桥梁。正如航空管制员使用严谨的规程引导航班安全抵达目的地，设计良好的表单能够提供清晰的反馈并防止代价高昂的错误。反之，糟糕的表单可能比繁忙机场中的沟通失误更快地赶走用户。

在本课中，我们将把静态银行应用改造成交互式应用。你将学习如何构建表单，以验证用户输入、与服务器通信并提供有用的反馈。可以将其看作构建一个控制界面，让用户能够使用应用的各项功能。

完成本课后，你将拥有一个完整的登录和注册系统，通过验证帮助用户顺利完成操作，而不是让他们感到沮丧。

```mermaid
mindmap
  root((Form Development))
    HTML Foundation
      Semantic Elements
      Input Types
      Accessibility
      Label Association
    User Experience
      Validation Feedback
      Error Prevention
      Loading States
      Success Messaging
    JavaScript Integration
      Event Handling
      AJAX Communication
      Data Processing
      Error Management
    Validation Layers
      HTML5 Validation
      Client-side Logic
      Server-side Security
      Progressive Enhancement
    Modern Patterns
      Fetch API
      Async/Await
      Form Data API
      Promise Handling
```

## 先决条件

开始构建表单之前，让我们确保一切都已正确配置。本课紧接上一课的内容，因此如果你跳过了上一课，最好先回去完成基础部分。

### 必需的配置

| 组件 | 状态 | 说明 |
|-----------|--------|-------------|
| [HTML 模板](../1-template-route/README.md) | ✅ 必需 | 银行应用的基本结构 |
| [Node.js](https://nodejs.org) | ✅ 必需 | 服务器的 JavaScript 运行时 |
| [银行 API 服务器](../api/README.md) | ✅ 必需 | 用于数据存储的后端服务 |

> 💡 <strong>开发提示</strong>: 你将同时运行两个独立的服务器：一个用于前端银行应用，另一个用于后端 API。这与实际开发中的配置类似，即前端和后端服务独立运行。

### 服务器配置

**你的开发环境将包括:**
- <strong>前端服务器</strong>: 提供银行应用 (通常使用端口 `3000`)
- **后端 API 服务器**: 处理数据存储和检索 (端口 `5000`)
- <strong>两个服务器</strong> 可以同时运行而不会发生冲突

**测试 API 连接:**
```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

**如果看到 API 版本响应，就可以继续了!**

---

## 了解 HTML 表单和控件

HTML 表单是用户与 Web 应用通信的方式。可以把它们想象成 19 世纪连接遥远地区的电报系统：它们是连接用户意图与应用响应的通信协议。经过精心设计的表单能够捕获错误、引导输入格式并提供有用的建议。

现代形式的表单远比基本文本输入复杂。HTML5 引入了专门的输入类型，可自动处理电子邮件验证、数字格式和日期选择。这些改进有利于提升无障碍性和移动端用户体验。

### 基本表单元素

**每个表单都需要的基本组成部分:**

```html
<!-- Basic form structure -->
<form id="userForm" method="POST">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>
  
  <button type="submit">Submit</button>
</form>
```

**这段代码的作用:**
- <strong>创建</strong> 具有唯一标识符的表单容器
- <strong>指定</strong> 提交数据所用的 HTTP 方法
- <strong>关联</strong> 标签和输入框，以支持无障碍访问
- <strong>定义</strong> 用于处理表单的提交按钮

### 现代输入类型和属性

| 输入类型 | 用途 | 使用示例 |
|------------|---------|---------------|
| `text` | 通用文本输入 | `<input type="text" name="username">` |
| `email` | 电子邮件验证 | `<input type="email" name="email">` |
| `password` | 隐藏文本输入 | `<input type="password" name="password">` |
| `number` | 数字输入 | `<input type="number" name="balance" min="0">` |
| `tel` | 电话号码 | `<input type="tel" name="phone">` |

> 💡 **现代 HTML5 的优势**: 使用特定输入类型，无需额外的 JavaScript 即可实现自动验证、显示合适的移动端键盘并提供更好的无障碍支持!

### 按钮类型和行为

```html
<!-- Different button behaviors -->
<button type="submit">Save Data</button>     <!-- Submits the form -->
<button type="reset">Clear Form</button>    <!-- Resets all fields -->
<button type="button">Custom Action</button> <!-- No default behavior -->
```

**各类按钮的作用:**
- <strong>提交按钮</strong>: 触发表单提交并将数据发送到指定端点
- <strong>重置按钮</strong>: 将所有表单字段恢复到初始状态
- <strong>普通按钮</strong>: 没有默认行为，需要自定义 JavaScript 才能实现功能

> ⚠️ <strong>重要提示</strong>: 该 `<input>` 元素是自闭合元素，不需要结束标签。现代最佳实践是将其写为 `<input>` ，不带斜杠。

### 构建登录表单

现在，让我们创建一个实用的登录表单，展示现代 HTML 表单的实践方法。我们将从基本结构开始，逐步添加无障碍功能和验证。

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <h2>Login</h2>
    <form id="loginForm" novalidate>
      <div class="form-group">
        <label for="username">Username</label>
        <input id="username" name="user" type="text" required 
               autocomplete="username" placeholder="Enter your username">
      </div>
      <button type="submit">Login</button>
    </form>
  </section>
</template>
```

**这里的操作分解:**
- <strong>使用</strong> 语义化 HTML5 元素构建表单结构
- <strong>使用</strong> 具有语义化类名的 `div` 容器对相关元素进行分组
- <strong>使用</strong> 以下属性将标签与输入框关联： `for` 和 `id` 属性
- <strong>包含</strong> 以下现代属性： `autocomplete` 和 `placeholder` ，以改善用户体验
- <strong>添加</strong> `novalidate` ，使用 JavaScript 而不是浏览器的默认机制处理验证

### 正确使用标签的力量

**标签为何对现代 Web 开发至关重要:**

```mermaid
graph TD
    A[Label Element] --> B[Screen Reader Support]
    A --> C[Click Target Expansion]
    A --> D[Form Validation]
    A --> E[SEO Benefits]
    
    B --> F[Accessible to all users]
    C --> G[Better mobile experience]
    D --> H[Clear error messaging]
    E --> I[Better search ranking]
```

**正确使用标签的作用:**
- <strong>使</strong> 屏幕阅读器能够清晰地读出表单字段
- <strong>扩大</strong> 可点击区域 (点击标签会使输入框获得焦点)
- <strong>通过更大的触控目标改善</strong> 移动端可用性
- <strong>通过有意义的错误消息支持</strong> 表单验证
- <strong>通过为表单元素提供语义来增强</strong> SEO

> 🎯 <strong>无障碍目标</strong>: 每个表单输入框都应该有关联的标签。这一简单做法使所有人，包括残障用户，都能使用你的表单，并改善所有用户的体验。

### 创建注册表单

注册表单需要更详细的信息来创建完整的用户账户。让我们使用现代 HTML5 功能和增强的无障碍支持来构建它。

```html
<hr/>
<h2>Register</h2>
<form id="registerForm" novalidate>
  <div class="form-group">
    <label for="user">Username</label>
    <input id="user" name="user" type="text" required 
           autocomplete="username" placeholder="Choose a username">
  </div>
  
  <div class="form-group">
    <label for="currency">Currency</label>
    <input id="currency" name="currency" type="text" value="$" 
           required maxlength="3" placeholder="USD, EUR, etc.">
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" placeholder="Personal savings, checking, etc.">
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" value="0" 
           min="0" step="0.01" placeholder="0.00">
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**在上面的代码中，我们:**
- <strong>组织了</strong> 容器 div 中的各个字段，以便更好地设置样式和布局
- <strong>添加了</strong> 适当的 `autocomplete` 属性，以支持浏览器自动填充
- <strong>加入了</strong> 有用的占位符文本，引导用户输入
- <strong>使用</strong> 以下属性设置了合理的默认值： `value` 属性
- <strong>应用了</strong> 以下验证属性： `required`, `maxlength`以及 `min`
- <strong>使用了</strong> `type="number"` 作为余额字段的类型，支持小数

### 探索输入类型和行为

**现代输入类型提供了增强的功能:**

| 功能 | 优势 | 示例 |
|---------|---------|----------|
| `type="number"` | 移动端数字键盘 | 更方便地输入余额 |
| `step="0.01"` | 小数精度控制 | 允许输入货币的分额 |
| `autocomplete` | 浏览器自动填充 | 更快地完成表单 |
| `placeholder` | 上下文提示 | 引导用户了解输入要求 |

> 🎯 <strong>无障碍挑战</strong>: 尝试仅使用键盘浏览表单! 使用 `Tab` 在字段之间移动，使用 `Space` 选中复选框，使用 `Enter` 提交。这个体验有助于你理解屏幕阅读器用户如何与你的表单交互。

### 🔄 <strong>学习进度检查</strong>
<strong>表单基础知识理解</strong>: 在实现 JavaScript 之前，请确保你理解：
- ✅ 语义化 HTML 如何创建无障碍的表单结构
- ✅ 输入类型为何对移动端键盘和验证很重要
- ✅ 标签与表单控件之间的关系
- ✅ 表单属性如何影响浏览器的默认行为

<strong>快速自测</strong>: 如果没有 JavaScript 处理，提交表单时会发生什么？
*答案：浏览器执行默认提交，通常会重定向到 action URL*

**HTML5 表单的优势**: 现代形式的表单提供：
- <strong>内置验证</strong>: 自动检查电子邮件和数字格式
- <strong>移动端优化</strong>: 为不同的输入类型提供合适的键盘
- <strong>无障碍性</strong>: 屏幕阅读器支持和键盘导航
- <strong>渐进增强</strong>: 即使禁用 JavaScript 也能工作

## 了解表单提交方法

当用户填写表单并点击提交时，数据需要发送到某个地方，通常是可以保存数据的服务器。这可以通过几种不同的方式实现，知道该使用哪一种可以避免日后遇到麻烦。

让我们看看用户点击提交按钮时实际会发生什么。

### 默认表单行为

首先，让我们观察基本表单提交时会发生什么：

**测试当前的表单:**
1. 点击表单中的 <em>注册</em> 按钮
2. 观察浏览器地址栏中的变化
3. 注意页面如何重新加载，以及数据如何出现在 URL 中

![点击注册按钮后浏览器 URL 变化的屏幕截图](../../../../translated_images/zh-CN/click-register.e89a30bf0d4bc9ca.webp)

### HTTP 方法比较

```mermaid
graph TD
    A[Form Submission] --> B{HTTP Method}
    B -->|GET| C[Data in URL]
    B -->|POST| D[Data in Request Body]
    
    C --> E[Visible in address bar]
    C --> F[Limited data size]
    C --> G[Bookmarkable]
    
    D --> H[Hidden from URL]
    D --> I[Large data capacity]
    D --> J[More secure]
```

**了解区别:**

| 方法 | 使用场景 | 数据位置 | 安全级别 | 大小限制 |
|--------|----------|---------------|----------------|-------------|
| `GET` | 搜索查询、筛选 | URL 参数 | 低 (可见) | ~2000 个字符 |
| `POST` | 用户账户、敏感数据 | 请求体 | 较高 (隐藏) | 实际上没有限制 |

**了解根本区别:**
- **GET**: 将表单数据作为查询参数附加到 URL (适用于搜索操作)
- **POST**: 将数据包含在请求体中 (处理敏感信息时必不可少)
- **GET 的限制**: 大小受限、数据可见、浏览器历史记录会保留数据
- **POST 的优势**: 数据容量大、保护隐私、支持文件上传

> 💡 <strong>最佳实践</strong>: 对搜索表单和筛选使用 `GET` 方法 (数据检索)；对用户注册、登录和数据创建使用 `POST` 方法。

### 配置表单提交

让我们配置注册表单，使其使用 POST 方法与后端 API 正确通信：

```html
<form id="registerForm" action="//localhost:5000/api/accounts" 
      method="POST" novalidate>
```

**此配置的作用:**
- <strong>将</strong> 表单提交定向到 API 端点
- <strong>使用</strong> POST 方法安全传输数据
- <strong>包含</strong> `novalidate` ，以使用 JavaScript 处理验证

### 测试表单提交

**按照以下步骤测试表单:**
1. <strong>填写</strong> 注册表单，输入你的信息
2. <strong>点击</strong> “创建账户”按钮
3. <strong>观察</strong> 浏览器中的服务器响应

![地址为 localhost:5000 的浏览器窗口/api/accounts，显示包含用户数据的 JSON 字符串](../../../../translated_images/zh-CN/form-post.61de4ca1b964d91a.webp)

**你应该看到的内容:**
- <strong>浏览器重定向</strong> 到 API 端点 URL
- **JSON 响应** 包含新创建的账户数据
- <strong>服务器确认</strong> 账户已成功创建

> 🧪 <strong>动手实验</strong>: 尝试使用相同的用户名再次注册。你得到了什么响应？这有助于你理解服务器如何处理重复数据和错误情况。

### 了解 JSON 响应

**当服务器成功处理你的表单时:**
```json
{
  "user": "john_doe",
  "currency": "$",
  "description": "Personal savings",
  "balance": 100,
  "id": "unique_account_id"
}
```

**此响应确认了以下事项:**
- <strong>创建</strong> 包含指定数据的新账户
- <strong>分配</strong> 唯一标识符，以供日后引用
- <strong>返回</strong> 所有账户信息以供验证
- <strong>表明</strong> 数据已成功存入数据库

## 使用 JavaScript 进行现代化表单处理

传统表单提交会导致整个页面重新加载，就像早期太空任务需要完全重置系统才能修正航向一样。这种方式会中断用户体验并丢失应用状态。

JavaScript 表单处理就像现代航天器使用的持续制导系统，能够在不丢失导航上下文的情况下实时调整。我们可以拦截表单提交、提供即时反馈、妥善处理错误，并根据服务器响应更新界面，同时保持用户在应用中的当前位置。

### 为什么要避免页面重新加载？

```mermaid
sequenceDiagram
    participant User
    participant SPA
    participant Server
    
    User->>SPA: Submits form
    SPA->>Server: AJAX request
    Server-->>SPA: JSON response
    SPA->>User: Updates interface
    
    Note over User,SPA: No page reload!
```

**JavaScript 表单处理的优势:**
- <strong>保持</strong> 应用状态和用户上下文
- <strong>提供</strong> 即时反馈和加载指示
- <strong>支持</strong> 动态错误处理和验证
- <strong>创造</strong> 流畅、类似应用程序的用户体验
- <strong>允许</strong> 根据服务器响应执行条件逻辑

### 从传统表单过渡到现代形式的表单

**传统方法面临的挑战:**
- <strong>将</strong> 用户重定向到应用之外
- <strong>丢失</strong> 当前应用状态和上下文
- <strong>对于简单操作也需要</strong> 重新加载整个页面
- <strong>对用户反馈提供</strong> 有限的控制

**现代 JavaScript 方法的优势:**
- <strong>让</strong> 用户留在应用内
- <strong>保持</strong> 所有应用状态和数据
- <strong>实现</strong> 实时验证和反馈
- <strong>支持</strong> 渐进增强和无障碍性

### 实现 JavaScript 表单处理

让我们用现代 JavaScript 事件处理替代传统表单提交：

```html
<!-- Remove the action attribute and add event handling -->
<form id="registerForm" method="POST" novalidate>
```

**将注册逻辑添加到你的 `app.js` 文件中:**

```javascript
// Modern event-driven form handling
function register() {
  const registerForm = document.getElementById('registerForm');
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData);
  const jsonData = JSON.stringify(data);
  
  console.log('Form data prepared:', data);
}

// Attach event listener when the page loads
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    register();
  });
});
```

**这里的操作分解:**
- <strong>使用</strong> 以下方法阻止默认表单提交： `event.preventDefault()`
- <strong>使用</strong> 现代 DOM 选择方法获取表单元素
- <strong>使用</strong> 功能强大的 `FormData` API 提取表单数据
- <strong>将</strong> FormData 转换为普通对象，使用 `Object.fromEntries()`
- <strong>将</strong> 数据序列化为 JSON 格式，以便与服务器通信
- <strong>记录</strong> 处理后的数据，以便调试和验证

### 了解 FormData API

**FormData API 提供了强大的表单处理能力:**

```javascript
// Example of what FormData captures
const formData = new FormData(registerForm);

// FormData automatically captures:
// {
//   "user": "john_doe",
//   "currency": "$", 
//   "description": "Personal account",
//   "balance": "100"
// }
```

**FormData API 的优势:**
- <strong>全面收集</strong>: 捕获所有表单元素，包括文本、文件和复杂输入
- <strong>类型感知</strong>: 自动处理不同的输入类型，无需自定义代码
- <strong>高效</strong>: 通过一次 API 调用省去手动收集字段的步骤
- <strong>适应性强</strong>: 随着表单结构变化，仍能保持功能正常

### 创建服务器通信函数

现在，让我们使用现代 JavaScript 模式构建一个强大的函数，以便与 API 服务器通信：

```javascript
async function createAccount(account) {
  try {
    const response = await fetch('//localhost:5000/api/accounts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: account
    });
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Account creation failed:', error);
    return { error: error.message || 'Network error occurred' };
  }
}
```

**了解异步 JavaScript:**

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Fetch as Fetch API
    participant Server as Backend Server
    
    JS->>Fetch: fetch() request
    Fetch->>Server: HTTP POST
    Server-->>Fetch: JSON response
    Fetch-->>JS: await response
    JS->>JS: Process data
```

**这一现代实现的功能:**
- <strong>使用</strong> `async/await` 编写清晰易读的异步代码
- <strong>包含</strong> 完善的错误处理，使用 try/catch 语句块
- <strong>在处理数据前检查</strong> 响应状态
- <strong>设置</strong> 适用于 JSON 通信的请求头
- <strong>提供</strong> 详细的错误消息，便于调试
- <strong>返回</strong> 成功和错误情况下都保持一致的数据结构

### 现代 Fetch API 的强大之处

**Fetch API 相比旧方法的优势:**

| 特性 | 优势 | 实现方式 |
|---------|---------|----------------|
| 基于 Promise | 简洁的异步代码 | `await fetch()` |
| 自定义请求 | 全面控制 HTTP | 请求头、方法、请求体 |
| 响应处理 | 灵活解析数据 | `.json()`, `.text()`, `.blob()` |
| 错误处理 | 全面捕获错误 | Try/catch 语句块 |

> 🎥 <strong>了解更多</strong>: [异步/Await 教程](https://youtube.com/watch?v=YwmlRkrxvkk) - 了解现代 Web 开发中的异步 JavaScript 模式。

**服务器通信的关键概念:**
- **Async 函数** 可以暂停执行，等待服务器响应
- **Await 关键字** 让异步代码读起来像同步代码
- **Fetch API** 提供现代化、基于 Promise 的 HTTP 请求
- <strong>错误处理</strong> 确保应用能够妥善应对网络问题

### 完成注册函数

让我们把所有内容整合起来，编写一个完整且可用于生产环境的注册函数：

```javascript
async function register() {
  const registerForm = document.getElementById('registerForm');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  
  try {
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Creating Account...';
    
    // Process form data
    const formData = new FormData(registerForm);
    const jsonData = JSON.stringify(Object.fromEntries(formData));
    
    // Send to server
    const result = await createAccount(jsonData);
    
    if (result.error) {
      console.error('Registration failed:', result.error);
      alert(`Registration failed: ${result.error}`);
      return;
    }
    
    console.log('Account created successfully!', result);
    alert(`Welcome, ${result.user}! Your account has been created.`);
    
    // Reset form after successful registration
    registerForm.reset();
    
  } catch (error) {
    console.error('Unexpected error:', error);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    // Restore button state
    submitButton.disabled = false;
    submitButton.textContent = 'Create Account';
  }
}
```

**这一增强版实现包含:**
- <strong>提供</strong> 表单提交过程中的视觉反馈
- <strong>禁用</strong> 提交按钮，以防止重复提交
- <strong>妥善处理</strong> 预期内和意料之外的错误
- <strong>显示</strong> 对用户友好的成功和错误消息
- <strong>在注册成功后</strong> 重置表单
- <strong>恢复</strong> 无论结果如何，都恢复 UI 状态

### 测试你的实现

**打开浏览器开发者工具并测试注册功能:**

1. <strong>打开</strong> 浏览器控制台 (F12 →“控制台”选项卡)
2. <strong>填写</strong> 注册表单
3. <strong>点击</strong> “创建账户”
4. <strong>查看</strong> 控制台消息和用户反馈

![浏览器控制台中显示日志消息的截图](../../../../translated_images/zh-CN/browser-console.efaf0b51aaaf6778.webp)

**你应该会看到:**
- <strong>加载状态</strong> 显示在提交按钮上
- <strong>控制台日志</strong> 显示有关处理过程的详细信息
- <strong>成功消息</strong> 在账户创建成功时显示
- <strong>表单</strong> 在提交成功后自动重置

> 🔒 <strong>安全注意事项</strong>: 目前，数据通过 HTTP 传输，这对于生产环境并不安全。在实际应用中，务必使用 HTTPS 加密数据传输。了解更多关于 [HTTPS 安全性](https://en.wikipedia.org/wiki/HTTPS) 的信息，以及它为何对保护用户数据至关重要。

### 🔄 <strong>学习进度检查</strong>
**现代 JavaScript 集成**: 检查你对异步表单处理的理解：
- ✅ 如何通过 `event.preventDefault()` 改变表单的默认行为？
- ✅ 为什么 FormData API 比手动收集字段更高效？
- ✅ async/await 模式如何提升代码可读性？
- ✅ 错误处理在用户体验中起什么作用？

<strong>系统架构</strong>: 你的表单处理展示了以下概念：
- <strong>事件驱动编程</strong>: 表单能够响应用户操作，无需重新加载页面
- <strong>异步通信</strong>: 服务器请求不会阻塞用户界面
- <strong>错误处理</strong>: 网络请求失败时优雅降级
- <strong>状态管理</strong>: UI 会根据服务器响应进行相应更新
- <strong>渐进增强</strong>: 基础功能可以正常运行，JavaScript 则进一步增强功能

<strong>专业编程模式</strong>: 你已经实现了：
- <strong>单一职责</strong>: 函数的用途明确且专注
- <strong>错误边界</strong>: Try/catch 语句块可防止应用崩溃
- <strong>用户反馈</strong>: 加载状态和成功/错误消息
- <strong>数据转换</strong>: 将 FormData 转换为 JSON，以便与服务器通信

## 全面的表单验证

表单验证可以避免用户提交后才发现错误所带来的挫败感。就像国际空间站中多个互为冗余的系统一样，有效的验证也会采用多层安全检查。

理想的方法是结合浏览器级验证以便立即反馈、JavaScript 验证以改善用户体验，以及服务器端验证以确保安全和数据完整性。这种冗余既能让用户满意，也能保护系统。

### 了解验证层级

```mermaid
graph TD
    A[User Input] --> B[HTML5 Validation]
    B --> C[Custom JavaScript Validation]
    C --> D[Client-Side Complete]
    D --> E[Server-Side Validation]
    E --> F[Data Storage]
    
    B -->|Invalid| G[Browser Error Message]
    C -->|Invalid| H[Custom Error Display]
    E -->|Invalid| I[Server Error Response]
```

**多层验证策略:**
- **HTML5 验证**: 浏览器即时检查
- **JavaScript 验证**: 自定义逻辑与用户体验
- <strong>服务器验证</strong>: 最终的安全性和数据完整性检查
- <strong>渐进增强</strong>: 即使禁用 JavaScript 也能正常工作

### HTML5 验证属性

**你可以使用的现代验证工具:**

| 属性 | 用途 | 使用示例 | 浏览器行为 |
|-----------|---------|---------------|------------------|
| `required` | 必填字段 | `<input required>` | 防止提交空值 |
| `minlength`/`maxlength` | 文本长度限制 | `<input maxlength="20">` | 限制字符数 |
| `min`/`max` | 数值范围 | `<input min="0" max="1000">` | 验证数值是否在界限内 |
| `pattern` | 自定义正则表达式规则 | `<input pattern="[A-Za-z]+">` | 匹配特定格式 |
| `type` | 数据类型验证 | `<input type="email">` | 根据格式进行验证 |

### CSS 验证样式

**为验证状态提供视觉反馈:**

```css
/* Valid input styling */
input:valid {
  border-color: #28a745;
  background-color: #f8fff9;
}

/* Invalid input styling */
input:invalid {
  border-color: #dc3545;
  background-color: #fff5f5;
}

/* Focus states for better accessibility */
input:focus:valid {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

input:focus:invalid {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
```

**这些视觉提示的作用:**
- <strong>绿色边框</strong>: 表示验证通过，就像控制中心的绿灯
- <strong>红色边框</strong>: 提示需要关注的验证错误
- <strong>焦点高亮</strong>: 清晰标示当前输入位置
- <strong>一致的样式</strong>: 建立用户可以熟悉的、可预测的界面模式

> 💡 <strong>专业提示</strong>: 使用 `:valid` 和 `:invalid` CSS 伪类，在用户输入时提供即时视觉反馈，打造响应迅速且易于使用的界面。

### 实现全面验证

让我们增强注册表单，添加可靠的验证功能，以提升用户体验和数据质量：

```html
<form id="registerForm" method="POST" novalidate>
  <div class="form-group">
    <label for="user">Username <span class="required">*</span></label>
    <input id="user" name="user" type="text" required 
           minlength="3" maxlength="20" 
           pattern="[a-zA-Z0-9_]+" 
           autocomplete="username"
           title="Username must be 3-20 characters, letters, numbers, and underscores only">
    <small class="form-text">Choose a unique username (3-20 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="currency">Currency <span class="required">*</span></label>
    <input id="currency" name="currency" type="text" required 
           value="$" maxlength="3" 
           pattern="[A-Z$€£¥₹]+" 
           title="Enter a valid currency symbol or code">
    <small class="form-text">Currency symbol (e.g., $, €, £)</small>
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" 
           placeholder="Personal savings, checking, etc.">
    <small class="form-text">Optional description (up to 100 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" 
           value="0" min="0" step="0.01" 
           title="Enter a positive number for your starting balance">
    <small class="form-text">Initial account balance (minimum $0.00)</small>
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**了解增强后的验证功能:**
- <strong>结合</strong> 必填字段标记和实用说明
- <strong>包含</strong> `pattern` 格式验证属性
- <strong>提供</strong> `title` 无障碍访问和工具提示属性
- <strong>添加</strong> 辅助文本，引导用户输入
- <strong>使用</strong> 语义化 HTML 结构，改善无障碍访问体验

### 高级验证规则

**各项验证规则的作用:**

| 字段 | 验证规则 | 用户获益 |
|-------|------------------|--------------|
| 用户名 | `required`, `minlength="3"`, `maxlength="20"`, `pattern="[a-zA-Z0-9_]+"` | 确保标识符有效且唯一 |
| 货币 | `required`, `maxlength="3"`, `pattern="[A-Z$€£¥₹]+"` | 接受常见货币符号 |
| 余额 | `min="0"`, `step="0.01"`, `type="number"` | 防止余额为负数 |
| 描述 | `maxlength="100"` | 限制长度在合理范围内 |

### 测试验证行为

**尝试以下验证场景:**
1. <strong>提交</strong> 必填字段为空的表单
2. <strong>输入</strong> 少于 3 个字符的用户名
3. <strong>尝试在用户名字段中输入</strong> 特殊字符
4. <strong>输入</strong> 负数余额

![尝试提交表单时显示验证错误的截图](../../../../translated_images/zh-CN/validation-error.8bd23e98d416c22f.webp)

**你会看到:**
- <strong>浏览器会显示</strong> 原生验证消息
- <strong>样式会根据</strong> 和 `:valid` 这两种状态而改变 `:invalid` 状态
- <strong>表单提交</strong> 在所有验证通过前都会被阻止
- <strong>焦点会自动</strong> 移至第一个无效字段

### 客户端验证与服务器端验证

```mermaid
graph LR
    A[Client-Side Validation] --> B[Instant Feedback]
    A --> C[Better UX]
    A --> D[Reduced Server Load]
    
    E[Server-Side Validation] --> F[Security]
    E --> G[Data Integrity]
    E --> H[Business Rules]
    
    A -.-> I[Both Required]
    E -.-> I
```

**为什么两层验证都不可少:**
- <strong>客户端验证</strong>: 提供即时反馈并改善用户体验
- <strong>服务器端验证</strong>: 确保安全，并处理复杂的业务规则
- <strong>结合两者</strong>: 打造强大、易用且安全的应用
- <strong>渐进增强</strong>: 即使禁用 JavaScript 也能正常工作

> 🛡️ <strong>安全提醒</strong>: 切勿只依赖客户端验证! 恶意用户可以绕过客户端检查，因此服务器端验证对于安全和数据完整性至关重要。

### ⚡ **接下来 5 分钟可以做什么**
- [ ] 使用无效数据测试表单，查看验证消息
- [ ] 尝试在禁用 JavaScript 的情况下提交表单，查看 HTML5 验证
- [ ] 打开浏览器 DevTools，检查发送到服务器的表单数据
- [ ] 尝试不同的输入类型，观察移动设备键盘如何变化

### 🎯 <strong>接下来一小时可以完成什么</strong>
- [ ] 完成课后测验，理解表单处理概念
- [ ] 完成全面验证挑战，实现实时反馈
- [ ] 添加 CSS 样式，打造外观专业的表单
- [ ] 针对重复用户名和服务器错误添加错误处理
- [ ] 添加带匹配验证的密码确认字段

### 📅 <strong>一周掌握表单开发之旅</strong>
- [ ] 完成具备高级表单功能的完整银行应用
- [ ] 实现文件上传功能，用于上传个人头像或文档
- [ ] 添加带进度指示器和状态管理的多步骤表单
- [ ] 创建可根据用户选择动态调整的表单
- [ ] 实现表单自动保存和恢复，改善用户体验
- [ ] 添加高级验证，例如电子邮件验证和电话号码格式化

### 🌟 <strong>一个月掌握前端开发</strong>
- [ ] 构建带条件逻辑和工作流的复杂表单应用
- [ ] 学习表单库和框架，以提高开发效率
- [ ] 掌握无障碍访问指南和包容性设计原则
- [ ] 为全球化表单实现国际化和本地化
- [ ] 创建可复用的表单组件库和设计系统
- [ ] 参与开源表单项目并分享最佳实践

## 🎯 表单开发技能提升路线图

```mermaid
timeline
    title Form Development & User Experience Learning Progression
    
    section HTML Foundation (15 minutes)
        Semantic Forms: Form elements
                      : Input types
                      : Labels and accessibility
                      : Progressive enhancement
        
    section JavaScript Integration (25 minutes)
        Event Handling: Form submission
                      : Data collection
                      : AJAX communication
                      : Async/await patterns
        
    section Validation Systems (35 minutes)
        Multi-layer Security: HTML5 validation
                            : Client-side logic
                            : Server-side verification
                            : Error handling
        
    section User Experience (45 minutes)
        Interface Polish: Loading states
                        : Success messaging
                        : Error recovery
                        : Accessibility features
        
    section Advanced Patterns (1 week)
        Professional Forms: Dynamic validation
                          : Multi-step workflows
                          : File uploads
                          : Real-time feedback
        
    section Enterprise Skills (1 month)
        Production Applications: Form libraries
                               : Testing strategies
                               : Performance optimization
                               : Security best practices
```

### 🛠️ 表单开发工具包总结

完成本课后，你已经掌握了：
- **HTML5 表单**: 语义化结构、输入类型和无障碍访问功能
- **JavaScript 表单处理**: 事件管理、数据收集和 AJAX 通信
- <strong>验证架构</strong>: 兼顾安全性和用户体验的多层验证
- <strong>异步编程</strong>: 现代 Fetch API 和 async/await 模式
- <strong>错误管理</strong>: 全面的错误处理和用户反馈系统
- <strong>用户体验设计</strong>: 加载状态、成功消息和错误恢复
- <strong>渐进增强</strong>: 适用于各种浏览器和功能环境的表单

<strong>实际应用场景</strong>: 你的表单开发技能可以直接应用于：
- <strong>电子商务应用</strong>: 结账流程、账户注册和付款表单
- <strong>企业软件</strong>: 数据录入系统、报表界面和工作流应用
- <strong>内容管理</strong>: 发布平台、用户生成内容和管理界面
- <strong>金融应用</strong>: 银行界面、投资平台和交易系统
- <strong>医疗保健系统</strong>: 患者门户、预约安排和医疗记录表单
- <strong>教育平台</strong>: 课程注册、评估工具和学习管理系统

<strong>获得的专业技能</strong>: 你现在可以：
- <strong>设计</strong> 适用于所有用户（包括残障人士）的无障碍表单
- <strong>实现</strong> 安全的表单验证，防止数据损坏和安全漏洞
- <strong>创建</strong> 能够清晰反馈并提供指引的响应式用户界面
- <strong>调试</strong> 借助浏览器开发者工具和网络分析工具排查复杂的表单交互问题
- <strong>优化</strong> 通过高效的数据处理和验证策略提升表单性能

<strong>掌握的前端开发概念</strong>:
- <strong>事件驱动架构</strong>: 用户交互处理与响应系统
- <strong>异步编程</strong>: 非阻塞服务器通信与错误处理
- <strong>数据验证</strong>: 客户端和服务器端的安全性与完整性检查
- <strong>用户体验设计</strong>: 引导用户顺利完成操作的直观界面
- <strong>无障碍工程</strong>: 适应不同用户需求的包容性设计

<strong>更进一步</strong>: 你已经可以开始探索高级表单库、实现复杂验证规则，或构建企业级数据收集系统了!

🌟 <strong>解锁成就</strong>: 你已经构建了一个完整的表单处理系统，其中包含专业的验证、错误处理和用户体验模式!

---



---

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**描述：** 使用全面的客户端验证和用户反馈增强注册表单。此挑战将帮助你练习表单验证、错误处理，以及通过交互式反馈改善用户体验。

**提示：** 为注册表单创建一个完整的表单验证系统，其中包括：1) 用户输入时对每个字段进行实时验证反馈，2) 显示在每个输入框下方的自定义验证消息，3) 带有匹配验证的密码确认字段，4) 视觉指示器（例如有效字段的绿色勾号和无效字段的红色警告），5) 只有在所有验证都通过后才会启用的提交按钮。使用 HTML5 验证属性、CSS 设置验证状态的样式，并使用 JavaScript 实现交互行为。

在此了解更多关于 [代理模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode)的信息。

## 🚀 挑战

如果用户已存在，请在 HTML 中显示错误消息。

以下是登录页面添加一些样式后的效果示例：

![添加 CSS 样式后的登录页面截图](../../../../translated_images/zh-CN/result.96ef01f607bf856a.webp)

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/44)

## 复习与自学

开发者在构建表单方面发挥了丰富的创意，尤其是在验证策略方面。浏览 [CodePen](https://codepen.io)，了解不同的表单流程；你能找到一些有趣又令人受启发的表单吗？

## 作业

[为你的银行应用设置样式](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->