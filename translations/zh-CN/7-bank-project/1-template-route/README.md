# 构建银行应用（第 1 部分）：Web 应用中的 HTML 模板和路由

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

1969 年，阿波罗 11 号的制导计算机在导航前往月球时，必须在不同程序之间切换，而不能重启整个系统。现代 Web 应用的工作方式也类似——它们会改变你看到的内容，而无需从头重新加载所有内容。这带来了如今用户所期待的流畅、响应迅速的体验。

传统网站每次交互都会重新加载整个页面，而现代 Web 应用只更新需要更改的部分。这种方式就像任务控制中心在保持通信畅通的同时切换不同显示画面一样，带来了我们如今所期待的流畅体验。

以下是造成巨大差异的关键：

| 方面 | 传统多页面应用 | 现代单页面应用 |
|--------|----------------------------|-------------------------|
| <strong>导航</strong> | 每个页面都要完整重新加载 | 内容即时切换 |
| <strong>性能</strong> | 完整下载 HTML，速度较慢 | 仅更新部分内容，速度更快 |
| <strong>用户体验</strong> | 页面切换时闪烁明显 | 流畅，类似应用的过渡效果 |
| <strong>数据共享</strong> | 页面之间难以共享 | 状态管理轻松 |
| <strong>开发</strong> | 需要维护多个 HTML 文件 | 使用单个 HTML 文件和动态模板 |

**了解这一演变:**
- <strong>传统应用</strong> 每次导航操作都需要向服务器发送请求
- **现代 SPA** 只需加载一次，然后使用 JavaScript 动态更新内容
- <strong>用户期望</strong> 如今更偏好即时、流畅的交互
- <strong>性能优势</strong> 包括减少带宽占用和更快的响应

在本课中，我们将构建一个包含多个屏幕、能够流畅切换的银行应用。就像科学家使用可重新配置以进行不同实验的模块化仪器一样，我们会使用 HTML 模板作为可重复使用的组件，并按需显示它们。

你将学习使用 HTML 模板 (用于不同屏幕的可重复使用蓝图)、JavaScript 路由 (用于在屏幕之间切换的系统)以及浏览器的历史记录 API (它能让后退按钮按预期工作)。这些都是 React、Vue 和 Angular 等框架使用的基础技术。

完成本课后，你将拥有一个可运行的银行应用，并了解专业单页面应用的设计原则。

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/41)

### 所需准备

我们需要一个本地 Web 服务器来测试银行应用。请安装 [Node.js](https://nodejs.org) 并运行 `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` （在包含你的 `index.html`的文件夹中）。在浏览器中打开 `http://localhost:3000` 。代理选项可以让你的应用正常提供服务，即使你刷新诸如 `/login`.

### 准备工作

在电脑上创建一个名为 `bank` 的文件夹，并在其中创建一个名为 `index.html` 的文件。我们将从这份 HTML [样板代码](https://en.wikipedia.org/wiki/Boilerplate_code):

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**这份样板代码提供了以下内容：:**
- <strong>建立</strong> 带有正确 DOCTYPE 声明的 HTML5 文档结构
- <strong>将</strong> 字符编码设置为 UTF-8，以支持国际文本
- <strong>启用</strong> 通过 viewport 元标签实现响应式设计，兼容移动设备
- <strong>设置</strong> 在浏览器标签页中显示的描述性标题
- <strong>创建</strong> 一个简洁的 body 区域，用于构建应用

> 📁 <strong>项目结构预览</strong>
> 
> **完成本课后，你的项目将包含:**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **文件职责:**
> - **index.html**: 包含所有模板并提供应用结构
> - **app.js**: 负责路由、导航和模板管理
> - <strong>模板</strong>: 定义登录、仪表板和其他屏幕的 UI

---

## HTML 模板

模板解决了 Web 开发中的一个根本问题。1440 年代，古腾堡发明活字印刷时，他意识到，与其雕刻整页内容，不如制作可重复使用的字母块，并按需排列。HTML 模板遵循同样的原理——与其为每个屏幕创建单独的 HTML 文件，不如定义可重复使用的结构，并在需要时显示。

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

可以把模板想成应用不同部分的蓝图。就像建筑师会创建一份蓝图并多次使用，而不是反复绘制相同的房间，我们也只需创建一次模板，然后按需实例化。浏览器会将这些模板隐藏起来，直到 JavaScript 激活它们。

如果要为网页创建多个屏幕，一种方法是为每个要显示的屏幕创建一个 HTML 文件。不过，这种方法会带来一些不便：

- 切换屏幕时必须重新加载整个 HTML，这可能会很慢。
- 不同屏幕之间的数据共享起来很困难。

另一种方法是只使用一个 HTML 文件，并通过 [HTML 模板](https://developer.mozilla.org/docs/Web/HTML/Element/template) 元素定义多个 `<template>` 。模板是一段可重复使用的 HTML 代码块，浏览器不会显示它；需要在运行时使用 JavaScript 实例化。

### 动手构建

我们将创建一个有两个主要屏幕的银行应用：登录页和仪表板。首先，在 HTML body 中添加一个占位元素——所有不同屏幕都会显示在这里：

```html
<div id="app">Loading...</div>
```

**了解这个占位元素:**
- <strong>创建</strong> 一个 ID 为“app”的容器，所有屏幕都会显示在其中
- <strong>显示</strong> 一条加载消息，直到 JavaScript 初始化第一个屏幕
- <strong>提供</strong> 一个统一的挂载点，用于放置动态内容
- <strong>便于</strong> 在 JavaScript 中使用 `document.getElementById()`

> 💡 <strong>实用提示</strong>: 由于这个元素中的内容之后会被替换，我们可以放入一条加载消息或指示器，在应用加载期间显示。

接下来，在下面添加登录页面的 HTML 模板。目前只需在其中放入一个标题，以及一个包含链接的区块，我们将用这个链接来进行导航。

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**拆解登录模板:**
- <strong>定义</strong> 一个 ID 唯一的模板，标识符为“login”，供 JavaScript 定位
- <strong>包含</strong> 一个用于展示应用品牌形象的主标题
- <strong>包含</strong> 语义化的 `<section>` 元素，用于组织相关内容
- <strong>提供</strong> 一个导航链接，让用户前往仪表板

然后，我们再为仪表板页面添加另一个 HTML 模板。此页面将包含不同的区块：

- 包含标题和登出链接的页眉
- 银行账户的当前余额
- 以表格形式显示的交易列表

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**了解仪表板的各个部分:**
- <strong>使用语义化的</strong> 元素来组织页面 `<header>` 并包含导航
- <strong>显示</strong> 在不同屏幕中保持一致的应用标题，以展示品牌形象
- <strong>提供</strong> 一个返回登录屏幕的登出链接
- <strong>显示</strong> 专门区域中的当前账户余额
- **使用结构规范的 HTML 表格来组织** 交易数据
- <strong>定义</strong> 日期、项目和金额列的表头
- <strong>将</strong> 表格主体留空，以便之后动态填充内容

> 💡 <strong>实用提示</strong>: 创建 HTML 模板时，如果想查看它的显示效果，可以注释掉 `<template>` 和 `</template>` 这些行，只需将它们包在 `<!-- -->`.

### 🔄 <strong>教学检查</strong>
<strong>了解模板系统</strong>: 在实现 JavaScript 之前，请确保你理解以下内容：
- ✅ 模板与常规 HTML 元素有何不同
- ✅ 为什么模板在被 JavaScript 激活之前一直处于隐藏状态
- ✅ 模板中语义化 HTML 结构的重要性
- ✅ 模板如何实现可重复使用的 UI 组件

<strong>快速自测</strong>: 如果移除 HTML 外层的 `<template>` 标签，会发生什么？
*答案：内容会立即显示，并失去模板功能*

<strong>架构优势</strong>: 模板带来的优势：
- <strong>可重复使用</strong>: 定义一次，多次实例化
- <strong>性能</strong>: 无需重复解析 HTML
- <strong>易于维护</strong>: UI 结构集中管理
- <strong>灵活性</strong>: 动态切换内容

✅ 你觉得我们为什么要在模板上使用 `id` 属性？能否改用类等其他方式？

## 用 JavaScript 激活模板

现在，我们需要让模板发挥作用。就像 3D 打印机将数字蓝图转化为实物一样，JavaScript 会将隐藏的模板转化为用户可以看到并使用的可见交互元素。

这个过程包含三个固定步骤，它们构成了现代 Web 开发的基础。理解这一模式后，你会发现许多框架和库中都采用了它。

如果你在浏览器中打开当前的 HTML 文件，你会发现它一直显示 `Loading...`。这是因为我们需要添加一些 JavaScript 代码来实例化并显示 HTML 模板。

实例化模板通常分为三个步骤：

1. 在 DOM 中获取模板元素，例如使用 [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. 克隆模板元素，使用 [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. 将其附加到 DOM 中的可见元素下，例如使用 [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**流程示意:**
- **步骤 1** 在 DOM 结构中定位隐藏模板
- **步骤 2** 创建一个可安全修改的工作副本
- **步骤 3** 将副本插入页面的可见区域
- <strong>结果</strong> 是一个用户可以交互的功能屏幕

✅ 为什么要先克隆模板再将它附加到 DOM？如果跳过这一步，你觉得会发生什么？

### 任务

创建一个名为 `app.js` 的新文件，并在 HTML 的 `<head>` 部分中导入该文件：

```html
<script src="app.js" defer></script>
```

**了解脚本导入:**
- <strong>将</strong> JavaScript 文件链接到 HTML 文档
- <strong>使用</strong> 属性 `defer` 确保 HTML 解析完成后再运行脚本
- <strong>确保</strong> 脚本执行前 DOM 元素已全部加载，因此可以访问它们
- <strong>遵循</strong> 脚本加载与性能方面的现代最佳实践

现在，在 `app.js`中，我们将创建一个新函数 `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**下面逐步说明具体过程:**
- <strong>定位</strong> 使用唯一 ID 查找模板元素
- <strong>创建</strong> 使用 深度复制模板的内容 `cloneNode(true)`
- <strong>查找</strong> 将用于显示内容的 app 容器
- <strong>清除</strong> app 容器中的任何现有内容
- <strong>插入</strong> 克隆的模板内容到可见 DOM 中

现在调用此函数并传入其中一个模板，然后查看结果。

```js
updateRoute('login');
```

**此函数调用的作用:**
- <strong>激活</strong> 将模板 ID 作为参数传入，从而激活登录模板
- <strong>演示</strong> 如何以编程方式在不同应用屏幕之间切换
- <strong>显示</strong> 登录屏幕，替代“Loading...”消息

✅ 这段代码 `app.innerHTML = '';`的作用是什么？如果没有它会怎样？

## 创建路由

路由的本质是将 URL 与正确的内容关联起来。想想早期电话接线员如何使用交换机接通电话——他们接收呼入请求，并将其转接到正确的目的地。Web 路由也类似，会接收 URL 请求并确定要显示的内容。

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

传统上，Web 服务器会通过为不同 URL 提供不同的 HTML 文件来处理此事。由于我们正在构建单页面应用，因此需要用 JavaScript 自行处理路由。这样可以更好地控制用户体验和性能。

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**了解路由流程:**
- **URL 发生变化** 会触发对路由配置的查找
- <strong>有效路由</strong> 会映射到特定模板 ID 以进行渲染
- <strong>无效路由</strong> 会触发回退行为，避免出现错误状态
- <strong>模板渲染</strong> 遵循我们之前学过的三个步骤

谈到 Web 应用时，我们把 <em>路由</em> 称为将 **URL** 映射到要显示的特定屏幕的机制。在包含多个 HTML 文件的网站上，文件路径会反映在 URL 中，因此映射会自动完成。例如，假设项目文件夹中有以下文件：

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

如果创建 Web 服务器，并将 `mywebsite` 设为根目录，URL 映射将如下所示：

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

但是，我们的 Web 应用使用的是包含所有屏幕的单个 HTML 文件，因此默认行为无法满足需求。我们必须手动创建映射，并使用 JavaScript 更新显示的模板。

### 任务

我们将使用一个简单的对象来实现 [映射](https://en.wikipedia.org/wiki/Associative_array) URL 路径与模板之间的映射。将此对象添加到你的 `app.js` 文件顶部。

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**了解路由配置:**
- <strong>定义</strong> URL 路径与模板标识符之间的映射
- <strong>使用</strong> 对象语法，其中键是 URL 路径，值包含模板信息
- <strong>实现</strong> 轻松查找任意 URL 对应的要显示的模板
- <strong>提供</strong> 可扩展的结构，便于将来添加新路由

现在让我们稍微修改一下 `updateRoute` 函数。我们不再直接将 `templateId` 作为参数传入，而是先查看当前 URL，再使用映射获取对应的模板 ID 值。我们可以使用 [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) 从 URL 中仅获取路径部分。

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**解析此处发生的操作:**
- <strong>提取</strong> 使用以下方法从浏览器的 URL 中提取当前路径： `window.location.pathname`
- <strong>查找</strong> routes 对象中对应的路由配置
- <strong>获取</strong> 路由配置中的模板 ID
- <strong>沿用</strong> 之前相同的模板渲染流程
- <strong>创建</strong> 一个响应 URL 变化的动态系统

这里我们将声明的路由映射到了对应的模板。你可以在浏览器中手动更改 URL，验证它是否正常工作。

✅ 如果在 URL 中输入未知路径，会发生什么？我们该如何解决这个问题？

## 添加导航

建立路由后，用户需要一种方式在应用中导航。传统网站在点击链接时会重新加载整个页面，而我们希望不刷新页面就能更新 URL 和内容。这样可以提供更流畅的体验，类似于桌面应用在不同视图之间切换。

我们需要协调两件事：更新浏览器的 URL，让用户可以收藏页面和分享链接；以及显示相应的内容。正确实现后，就能提供用户对现代应用所期待的无缝导航体验。

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 <strong>学习进度检查</strong>
<strong>单页应用架构</strong>: 检查你对整个系统的理解：
- ✅ 客户端路由与传统的服务端路由有何不同？
- ✅ 为什么 History API 对正确实现 SPA 导航至关重要？
- ✅ 模板如何在不重新加载页面的情况下实现动态内容？
- ✅ 事件处理在拦截导航时起什么作用？

<strong>系统集成</strong>: 你的 SPA 展示了：
- <strong>模板管理</strong>: 具有动态内容的可复用 UI 组件
- <strong>客户端路由</strong>: 无需服务器请求即可管理 URL
- <strong>事件驱动架构</strong>: 响应导航和用户交互
- <strong>浏览器集成</strong>: 正确支持历史记录和后退/前进按钮
- <strong>性能优化</strong>: 快速切换并降低服务器负载

<strong>专业模式</strong>: 你已实现：
- <strong>模型与视图分离</strong>: 模板与应用逻辑分离
- <strong>状态管理</strong>: URL 状态与显示的内容同步
- <strong>渐进增强</strong>: JavaScript 增强基本的 HTML 功能
- <strong>用户体验</strong>: 无需刷新页面的流畅应用式导航

> � <strong>架构解析</strong>: 导航系统组件
>
> **你正在构建的内容:**
> - **🔄 URL 管理**: 无需重新加载页面即可更新浏览器地址栏
> - **📋 模板系统**: 根据当前路由动态切换内容  
> - **📚 历史记录集成**: 保持浏览器后退/前进按钮的功能
> - **🛡错误处理**: 为无效或缺失的路由提供妥善的回退处理
>
> **组件如何协同工作:**
> - <strong>监听</strong> 导航事件 (点击、历史记录变化)
> - <strong>更新</strong> 使用 History API 更新 URL
> - <strong>渲染</strong> 新路由对应的模板
> - <strong>保持</strong> 全程无缝的用户体验

接下来，我们要为应用添加无需手动更改 URL 即可在页面之间导航的功能。这涉及两件事：

  1. 更新当前 URL
  2. 根据新的 URL 更新显示的模板

我们已经通过 `updateRoute` 函数处理了第二部分，因此需要弄清楚如何更新当前 URL。

我们需要使用 JavaScript，更具体地说是使用 [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState) ，它允许我们在不重新加载 HTML 的情况下更新 URL 并在浏览历史中创建新条目。

> ⚠️ <strong>重要提示</strong>: 虽然 HTML 锚元素 [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) 可以单独用于创建指向不同 URL 的超链接，但默认情况下它会使浏览器重新加载 HTML。使用自定义 JavaScript 处理路由时，必须通过点击事件的 preventDefault() 函数阻止这种行为。

### 任务

让我们创建一个可用于在应用中导航的新函数：

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**理解这个导航函数:**
- <strong>更新</strong> 使用以下方法将浏览器的 URL 更新为新路径： `history.pushState`
- <strong>添加</strong> 在浏览器历史记录栈中添加新条目，以正确支持后退/前进按钮
- <strong>触发</strong> 调用 `updateRoute()` 函数以显示对应的模板
- <strong>保持</strong> 无需重新加载页面的单页应用体验

此方法首先根据给定路径更新当前 URL，然后更新模板。属性 `window.location.origin` 返回 URL 的根地址，使我们能够根据给定路径重建完整的 URL。

现在有了这个函数，我们就可以解决路径与任何已定义路由都不匹配时的问题。我们将修改 `updateRoute` 函数，在找不到匹配项时回退到现有路由之一。

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**需要记住的要点:**
- <strong>检查</strong> 当前路径是否存在对应路由
- <strong>重定向</strong> 在访问无效路由时跳转到登录页面
- <strong>提供</strong> 防止导航失效的回退机制
- <strong>确保</strong> 即使 URL 不正确，用户也始终能看到有效的页面

如果找不到路由，我们现在会重定向到 `login` 页面。

现在让我们创建一个函数，用于在点击链接时获取 URL，并阻止浏览器的默认链接行为：

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**解析这个点击事件处理函数:**
- <strong>阻止</strong> 使用以下方法阻止浏览器的默认链接行为： `preventDefault()`
- <strong>提取</strong> 从被点击的链接元素中提取目标 URL
- <strong>调用</strong> 调用自定义的 navigate 函数，而不是重新加载页面
- <strong>保持</strong> 流畅的单页应用体验

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**这个 onclick 绑定实现的功能:**
- <strong>连接</strong> 将每个链接连接到自定义导航系统
- <strong>传递</strong> 将点击事件传递给我们的 `onLinkClick` 函数进行处理
- <strong>实现</strong> 无需重新加载页面的流畅导航
- <strong>保持</strong> 正确的 URL 结构，方便用户收藏或分享

属性 [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) 将 `click` 事件绑定到 JavaScript 代码，在这里是调用 `navigate()` 函数。

试着点击这些链接，现在你应该可以在应用的不同页面之间导航了。

✅ `history.pushState` 方法是 HTML5 标准的一部分，已在 [所有现代浏览器](https://caniuse.com/?search=pushState)中实现。如果你正在为旧版浏览器构建 Web 应用，可以使用一种技巧代替此 API：在路径前使用 [哈希符号 (`#`)](https://en.wikipedia.org/wiki/URI_fragment) ，即可实现兼容普通锚点导航且不重新加载页面的路由，因为它原本用于创建页面内的链接。

## 让后退和前进按钮正常工作

后退和前进按钮是网页浏览的基本功能，就像 NASA 任务控制人员可以在太空任务期间查看先前的系统状态一样。用户期望这些按钮能够正常工作；如果不能，就会破坏他们预期的浏览体验。

我们的单页应用需要额外配置才能支持此功能。浏览器维护着一个历史记录栈 (我们一直在使用以下方法向其中添加条目： `history.pushState`)，但当用户浏览这些历史记录时，我们的应用需要作出响应，相应地更新显示的内容。

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**关键交互点:**
- <strong>用户操作</strong> 通过点击或浏览器按钮触发导航
- <strong>应用拦截</strong> 链接点击以防止重新加载页面
- **History API** 管理 URL 变化和浏览器历史记录栈
- <strong>模板</strong> 为每个页面提供内容结构
- <strong>事件监听器</strong> 确保应用响应所有导航方式

使用 `history.pushState` 会在浏览器的导航历史记录中创建新条目。你可以通过长按浏览器的 <em>后退按钮</em> 来检查，应该会显示类似如下的内容：

![导航历史记录截图](../../../../translated_images/zh-CN/history.7fdabbafa521e064.webp)

如果尝试点击几次后退按钮，你会发现当前 URL 发生了变化，历史记录也更新了，但显示的仍然是同一个模板。

这是因为应用不知道每次历史记录变化时都需要调用 `updateRoute()` 。如果查看 [`history.pushState` 文档](https://developer.mozilla.org/docs/Web/API/History/pushState)，你会看到当状态变化时，也就是我们转到另一个 URL 时，会触发 [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) 事件。我们将利用它来解决这个问题。

### 任务

为了确保浏览器历史记录变化时显示的模板也随之更新，我们将绑定一个调用以下函数的新函数： `updateRoute()`。我们将在 `app.js` 文件的底部执行此操作：

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**理解历史记录集成:**
- <strong>监听</strong> 监听 `popstate` 事件，这些事件在用户使用浏览器按钮导航时发生
- <strong>使用</strong> 使用箭头函数简化事件处理函数的语法
- <strong>调用</strong> `updateRoute()` 在历史记录状态变化时自动调用
- <strong>初始化</strong> 在页面首次加载时调用 `updateRoute()` 以初始化应用
- <strong>确保</strong> 无论用户如何导航，都能显示正确的模板

> 💡 <strong>专业提示</strong>: 为了简洁，我们在这里使用 [箭头函数](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 来声明 `popstate` 事件处理函数，但普通函数也能达到相同效果。

下面是一个帮助你回顾箭头函数的视频：

[![箭头函数](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Arrow Functions")

> 🎥 点击上方图片观看有关箭头函数的视频。

现在试着使用浏览器的后退和前进按钮，检查这次显示的路由是否正确更新。

### ⚡ **接下来 5 分钟你可以做什么**
- [ ] 使用浏览器的后退/前进按钮测试银行应用的导航
- [ ] 尝试在地址栏中手动输入不同的 URL 来测试路由
- [ ] 打开浏览器 DevTools，检查模板如何克隆到 DOM 中
- [ ] 尝试添加 console.log 语句来跟踪路由流程

### 🎯 <strong>这一小时内你可以完成什么</strong>
- [ ] 完成课后测验并理解 SPA 架构概念
- [ ] 添加 CSS 样式，让银行应用的模板看起来更专业
- [ ] 实现 404 错误页面挑战，并妥善处理错误
- [ ] 完成致谢页面挑战，添加路由功能
- [ ] 添加加载状态以及模板切换时的过渡效果

### 📅 **为期一周的 SPA 开发之旅**
- [ ] 完成包含表单、数据管理和持久化功能的完整银行应用
- [ ] 添加路由参数和嵌套路由等高级路由功能
- [ ] 实现导航守卫和基于身份验证的路由
- [ ] 创建可复用的模板组件和组件库
- [ ] 添加动画和过渡效果，提升用户体验的流畅度
- [ ] 将 SPA 部署到托管平台并正确配置路由

### 🌟 <strong>为期一个月的前端架构精通之路</strong>
- [ ] 使用 React、Vue 或 Angular 等现代框架构建复杂的 SPA
- [ ] 学习高级状态管理模式和库
- [ ] 掌握 SPA 开发的构建工具和开发工作流
- [ ] 实现渐进式 Web 应用功能和离线功能
- [ ] 研究大规模 SPA 的性能优化技术
- [ ] 为开源 SPA 项目作出贡献并分享你的知识

## 🎯 你的单页应用精通时间线

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ 你的 SPA 开发工具箱总结

完成本课后，你已经掌握了：
- <strong>模板架构</strong>: 支持动态内容渲染的可复用 HTML 组件
- <strong>客户端路由</strong>: 无需重新加载页面的 URL 管理和导航
- <strong>浏览器集成</strong>: History API 的使用以及后退/前进按钮支持
- <strong>事件驱动系统</strong>: 导航处理和用户交互管理
- **DOM 操作**: 模板克隆、内容切换和元素管理
- <strong>错误处理</strong>: 为无效路由和缺失内容提供妥善的回退处理
- <strong>性能模式</strong>: 高效的内容加载和渲染策略

<strong>实际应用</strong>: 你的 SPA 开发技能可以直接应用于：
- **现代 Web 应用**: 使用 React、Vue、Angular 和其他框架进行开发
- **渐进式 Web 应用**: 支持离线使用并具有应用式体验的应用
- <strong>企业仪表板</strong>: 具有多个视图的复杂业务应用
- <strong>电子商务平台</strong>: 商品目录、购物车和结账流程
- <strong>内容管理</strong>: 动态内容创建和编辑界面
- <strong>移动开发</strong>: 使用 Web 技术构建的混合应用

<strong>获得的专业技能</strong>：你现在可以：
- <strong>设计架构</strong>：采用恰当的关注点分离来构建单页应用
- <strong>实现</strong>：构建可随应用复杂度扩展的客户端路由系统
- <strong>调试</strong>：使用浏览器开发者工具调试复杂的导航流程
- <strong>优化</strong>：通过高效的模板管理提升应用性能
- <strong>设计</strong>：打造原生且响应迅速的用户体验

<strong>已掌握的前端开发概念</strong>：
- <strong>组件架构</strong>：可复用的 UI 模式和模板系统
- <strong>状态同步</strong>：URL 状态管理和浏览器历史记录
- <strong>事件驱动编程</strong>：用户交互处理和导航
- <strong>性能优化</strong>：高效的 DOM 操作和内容加载
- <strong>用户体验设计</strong>：流畅的过渡效果和直观的导航

<strong>更进一步</strong>：你已准备好探索现代前端框架、高级状态管理，或构建复杂的企业级应用！

🌟 <strong>成就已解锁</strong>：你已经运用现代 Web 架构模式，构建了专业的单页应用基础！

---

## GitHub Copilot 代理挑战 🚀

使用 Agent 模式完成以下挑战：

<strong>描述：</strong>通过实现错误处理和用于无效路由的 404 页面模板来增强银行应用，改善用户导航到不存在的页面时的体验。

<strong>提示：</strong>创建一个新的 HTML 模板，其 id 为 "not-found"，显示一个样式友好、便于用户理解的 404 错误页面。然后修改 JavaScript 路由逻辑，使用户导航到无效 URL 时显示此模板，并添加一个“返回首页”按钮，点击后导航回登录页面。

在此处了解有关 [代理模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode)的更多信息。

## 🚀 挑战

添加一个新模板和路由，用于显示此应用的致谢信息。

**挑战目标：**
- <strong>创建</strong>一个包含恰当内容结构的新 HTML 模板
- <strong>添加</strong>新路由到路由配置对象中
- <strong>添加</strong>指向致谢页面及从致谢页面返回的导航链接
- <strong>测试</strong>所有导航是否能与浏览器历史记录正常配合

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/42)

## 复习与自学

路由是 Web 开发中出人意料地棘手的部分之一，尤其是随着 Web 从刷新页面的行为转向单页应用中的页面刷新行为。阅读一些关于 [Azure 静态 Web 应用服务如何](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon)处理路由的内容。你能解释文档中所述的一些决策为何有必要吗？

**其他学习资源：**
- <strong>探索</strong> React Router 和 Vue Router 等热门框架如何实现客户端路由
- <strong>研究</strong>基于哈希的路由与 History API 路由之间的区别
- <strong>了解</strong>服务器端渲染 (SSR) 及其对路由策略的影响
- <strong>调查</strong>渐进式 Web 应用 (PWA) 如何处理路由和导航

## 作业

[改进路由](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->