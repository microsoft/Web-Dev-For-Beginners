# 浏览器扩展项目第 1 部分：关于浏览器的一切

```mermaid
journey
    title Your Browser Extension Development Journey
    section Foundation
      Understand browsers: 3: Student
      Learn extension types: 4: Student
      Setup development: 4: Student
    section Development
      Build interface: 4: Student
      Add functionality: 5: Student
      Handle data: 5: Student
    section Integration
      Test in browser: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

![浏览器主题速写](../../../../translated_images/zh-CN/browser.60317c9be8b7f84a.webp)
> 主题速写作者： [Wassim Chegham](https://dev.to/wassimchegham/ever-wondered-what-happens-when-you-type-in-a-url-in-an-address-bar-in-a-browser-3dob)

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/23)

### 简介

浏览器扩展是增强网页浏览体验的小型应用。正如 Tim Berners-Lee 最初设想的交互式网络，扩展能让浏览器的功能超越简单的文档查看。从保护账户安全的密码管理器，到帮助设计师选取理想色彩的取色器，扩展能解决日常浏览中的各种难题。

在构建第一个扩展之前，我们先来了解浏览器的工作原理。正如 Alexander Graham Bell 在发明电话之前需要了解声音传输，了解浏览器基础知识也能帮助你创建可与现有浏览器系统无缝集成的扩展。

学完本课后，你将了解浏览器架构，并开始构建自己的第一个扩展。

```mermaid
mindmap
  root((Browser Architecture))
    Core Components
      Rendering Engine
      JavaScript Engine
      Network Stack
      Storage APIs
    User Interface
      Address Bar
      Tab Management
      Bookmarks
      Extension Icons
    Extension System
      Manifest Files
      Content Scripts
      Background Pages
      Popup Windows
    Security Model
      Same-Origin Policy
      Permissions API
      Content Security
      Isolated Worlds
    Development Tools
      DevTools Integration
      Debug Console
      Performance Monitor
      Extension Inspector
```

## 了解 Web 浏览器

Web 浏览器本质上是一种复杂的文档解释器。当你在地址栏中输入“google.com”时，浏览器会执行一系列复杂操作——从全球各地的服务器请求内容，然后解析并渲染代码，将其转换成你看到的交互式网页。

这一过程与 Tim Berners-Lee 于 1990 年设计首个 Web 浏览器 WorldWideWeb 的初衷相呼应：让每个人都能访问带有超链接的文档。

✅ <strong>一点历史</strong>: 第一个浏览器名为“WorldWideWeb”，由 Sir Timothy Berners-Lee 于 1990 年创建。

![早期浏览器](../../../../translated_images/zh-CN/earlybrowsers.d984b711cdf3a42d.webp)
> 部分早期浏览器图片，来源： [Karen McGrane](https://www.slideshare.net/KMcGrane/week-4-ixd-history-personal-computing)

### 浏览器如何处理 Web 内容

从输入 URL 到看到网页，这一过程涉及多个协同步骤，并在几秒钟内完成：

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Extension
    participant DNS
    participant Server
    
    User->>Browser: Types URL and presses Enter
    Browser->>Extension: Trigger beforeRequest event
    Extension->>Extension: Check if URL needs modification
    Browser->>DNS: Looks up server IP address
    DNS->>Browser: Returns IP address
    Browser->>Server: Requests web page content
    Server->>Browser: Sends HTML, CSS, and JavaScript
    Browser->>Extension: Trigger beforeResponse event
    Extension->>Extension: Modify content if needed
    Browser->>User: Renders complete web page
    Extension->>User: Show extension UI updates
```

**这个过程实现了以下功能:**
- <strong>将</strong> 人类可读的 URL 通过 DNS 查询转换为服务器 IP 地址
- <strong>与</strong> 使用 HTTP 或 HTTPS 协议与 Web 服务器建立安全连接
- <strong>从</strong> 服务器请求特定网页内容
- <strong>接收</strong> 服务器发送的 HTML 标记、CSS 样式和 JavaScript 代码
- <strong>渲染</strong> 所有内容，并呈现为你看到的交互式网页

### 浏览器核心功能

现代浏览器提供了许多功能，扩展开发者可以利用这些功能：

| 功能 | 用途 | 扩展应用机会 |
|---------|---------|------------------------|
| <strong>渲染引擎</strong> | 显示 HTML、CSS 和 JavaScript | 修改内容、注入样式 |
| **JavaScript 引擎** | 执行 JavaScript 代码 | 自定义脚本、API 交互 |
| <strong>本地存储</strong> | 在本地保存数据 | 用户偏好设置、缓存数据 |
| <strong>网络协议栈</strong> | 处理网络请求 | 请求监控、数据分析 |
| <strong>安全模型</strong> | 保护用户免受恶意内容侵害 | 内容过滤、安全增强 |

**了解这些功能有助于你:**
- <strong>确定</strong> 扩展在哪里能发挥最大价值
- <strong>选择</strong> 适合扩展功能的浏览器 API
- <strong>设计</strong> 能够高效使用浏览器系统的扩展
- <strong>确保</strong> 你的扩展遵循浏览器安全最佳实践

### 跨浏览器开发注意事项

不同浏览器对标准的实现略有差异，这就像不同编程语言可能会以不同方式处理同一算法。Chrome、Firefox 和 Safari 各有特点，开发扩展时必须将这些因素考虑在内。

> 💡 <strong>专家提示</strong>: 使用 [caniuse.com](https://www.caniuse.com) 查看不同浏览器支持哪些 Web 技术。在规划扩展功能时，这个网站非常有用!

**扩展开发的关键注意事项:**
- <strong>在</strong> Chrome、Firefox 和 Edge 浏览器中测试扩展
- <strong>适配</strong> 不同的浏览器扩展 API 和清单格式
- <strong>处理</strong> 各不相同的性能特征和限制
- <strong>为</strong> 可能不受支持的浏览器专属功能提供备用方案

✅ <strong>分析见解</strong>: 在 Web 开发项目中安装分析软件包，即可了解用户偏好使用哪些浏览器。这些数据有助于你确定优先支持哪些浏览器。

## 了解浏览器扩展

浏览器扩展通过直接向浏览器界面添加功能，解决常见的网页浏览难题。扩展无需用户打开单独的应用或采用复杂的工作流程，即可让用户立即使用各种工具和功能。

这一理念与早期计算机先驱 Douglas Engelbart 的构想不谋而合：利用技术增强人的能力——扩展增强的正是浏览器的基本功能。

```mermaid
quadrantChart
    title Browser Extension Categories
    x-axis Simple --> Complex
    y-axis Personal Use --> Professional Tools
    quadrant-1 Developer Tools
    quadrant-2 Enterprise Solutions
    quadrant-3 Personal Utilities
    quadrant-4 Productivity Apps
    
    Ad Blockers: [0.3, 0.2]
    Password Managers: [0.7, 0.3]
    Color Pickers: [0.4, 0.8]
    Code Formatters: [0.8, 0.9]
    Note Taking: [0.6, 0.5]
    Video Downloaders: [0.5, 0.2]
    Time Trackers: [0.7, 0.6]
    Screenshot Tools: [0.4, 0.4]
```

**常见扩展类别及其优势:**
- <strong>效率工具</strong>: 任务管理器、笔记应用和时间追踪器，帮助你保持条理
- <strong>安全增强工具</strong>: 密码管理器、广告拦截器和隐私工具，保护你的数据
- <strong>开发者工具</strong>: 代码格式化工具、取色器和调试工具，让开发更顺畅
- <strong>内容增强工具</strong>: 阅读模式、视频下载器和截图工具，改善你的 Web 体验

✅ <strong>思考题</strong>: 你最喜欢哪些浏览器扩展？它们能完成哪些具体任务，又是如何改善你的浏览体验的？

### 🔄 <strong>学习进度检查</strong>
<strong>浏览器架构理解</strong>: 开始开发扩展之前，请确认你能够：
- ✅ 解释浏览器如何处理 Web 请求并渲染内容
- ✅ 识别浏览器架构的主要组成部分
- ✅ 了解扩展如何与浏览器功能集成
- ✅ 认识保护用户的安全模型

<strong>快速自测</strong>: 你能说出从输入 URL 到看到网页的整个过程吗？
1. **DNS 查询** 将 URL 转换为 IP 地址
2. **HTTP 请求** 从服务器获取内容
3. <strong>解析</strong> 处理 HTML、CSS 和 JavaScript
4. <strong>渲染</strong> 显示最终网页
5. <strong>扩展</strong> 可以在多个步骤中修改内容

## 安装和管理扩展

了解扩展安装过程，有助于你预判用户安装扩展时的体验。现代浏览器的安装流程都遵循统一标准，界面设计上略有差异。

![Edge 浏览器截图，显示已打开的 edge://扩展页面和打开的设置菜单](../../../../translated_images/zh-CN/install-on-edge.d68781acaf0b3d3d.webp)

> <strong>重要提示</strong>: 测试自己的扩展时，请务必开启开发人员模式，并允许安装来自其他商店的扩展。

### 开发版扩展的安装流程

开发和测试自己的扩展时，请按以下流程操作：

```mermaid
flowchart TD
    A[Write Code] --> B[Build Extension]
    B --> C{First Install?}
    C -->|Yes| D[Load Unpacked]
    C -->|No| E[Reload Extension]
    D --> F[Test Functionality]
    E --> F
    F --> G{Working Correctly?}
    G -->|No| H[Debug Issues]
    G -->|Yes| I[Ready for Users]
    H --> A
    I --> J[Publish to Store]
    
    style A fill:#e1f5fe
    style F fill:#e8f5e8
    style I fill:#f3e5f5
    style J fill:#fff3e0
```

```bash
# Step 1: Build your extension
npm run build
```

**此命令的作用:**
- <strong>编译</strong> 源代码，生成适用于浏览器的文件
- <strong>打包</strong> JavaScript 模块，生成经过优化的软件包
- <strong>生成</strong> 最终扩展文件，并将其放入 `/dist` 文件夹
- <strong>准备好</strong> 你的扩展，以便安装和测试

**步骤 2：前往浏览器扩展页面**
1. <strong>打开</strong> 浏览器的扩展管理页面
2. <strong>点击</strong> “设置及更多”按钮 (（即） `...` 图标) ，位于右上角
3. <strong>从下拉菜单中选择</strong> “扩展”

**步骤 3：加载扩展**
- <strong>全新安装</strong>: 选择 `load unpacked` 并选中你的 `/dist` 文件夹
- <strong>更新扩展</strong>: 点击 `reload` 已安装扩展旁边的按钮
- <strong>进行测试</strong>: 启用“开发人员模式”以使用更多调试功能

### 安装正式版扩展

> ✅ <strong>注意</strong>: 这些开发说明仅适用于你自己构建的扩展。要安装已发布的扩展，请访问官方浏览器扩展商店，例如 [Microsoft Edge 加载项商店](https://microsoftedge.microsoft.com/addons/Microsoft-Edge-Extensions-Home).

**了解两者的区别:**
- <strong>开发版安装</strong> 可让你在开发过程中测试尚未发布的扩展
- <strong>商店安装</strong> 提供经过审核并已发布的扩展，且会自动更新
- <strong>侧载</strong> 允许从官方商店以外的来源安装扩展 (需要启用开发人员模式)

## 构建你的碳足迹扩展

我们将创建一个浏览器扩展，用于显示你所在地区能源使用产生的碳足迹。本项目展示了扩展开发中的基本概念，同时还能开发出一款有助于提升环保意识的实用工具。

这种方法遵循“在实践中学习”的原则。自 John Dewey 提出教育理论以来，这种方法便被证明行之有效——它将技术技能与有意义的现实应用相结合。

### 项目要求

开始开发之前，我们先准备所需资源和依赖项：

**数据来源 (免费，无需 API 密钥):**
- **[Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/)**: 由英国国家能源系统运营商运营 (NESO)。它报告英国各地区发电产生的 CO₂ 排放量，每半小时更新一次。无需注册。
- <strong>英国邮编区域</strong>: 邮编的第一部分，例如 `SW1A`, `RG41` 或 `TF8`。该 API 仅覆盖大不列颠 (英格兰、苏格兰和威尔士，不包括北爱尔兰)；因此，如果你住在其他地方，请使用这些示例之一。

**开发工具:**
- **[Node.js 和 npm](https://nodejs.org/en/download)**: 安装 Node.js 即可获得 npm，它是用于安装本项目依赖项的工具。
- **[起始代码](../../../../5-browser-extension/start)**: 下载 `start` 文件夹以开始开发

✅ <strong>了解更多</strong>: 通过此内容提升你的软件包管理技能： [全面的 Learn 模块](https://learn.microsoft.com/training/modules/create-nodejs-project-dependencies/?WT.mc_id=academic-77807-sagibbon)

### 了解项目结构

了解项目结构有助于高效组织开发工作。就像亚历山大图书馆通过合理编排，方便人们查找知识一样，结构良好的代码库能让开发工作更加高效：

```
project-root/
├── dist/                    # Built extension files
│   ├── manifest.json        # Extension configuration
│   ├── index.html           # User interface markup
│   ├── background.js        # Background script functionality
│   └── main.js              # Compiled JavaScript bundle
├── src/                     # Source development files
│   └── index.js             # Your main JavaScript code
├── package.json             # Project dependencies and scripts
└── webpack.config.js        # Build configuration
```

**各个文件的作用:**
- **`manifest.json`**: <strong>定义</strong> 扩展元数据、权限和入口点
- **`index.html`**: <strong>创建</strong> 用户点击扩展时显示的用户界面
- **`background.js`**: <strong>处理</strong> 后台任务和浏览器事件监听器
- **`main.js`**: <strong>包含</strong> 构建完成后打包生成的最终 JavaScript
- **`src/index.js`**: <strong>存放</strong> 编译为……的主要开发代码 `main.js`

> 💡 <strong>组织提示</strong>: 选定要测试的邮编区域，例如 `SW1A`，并记下来。你需要在扩展中输入该区域，以检查扩展是否正常运行。

✅ <strong>安全提示</strong>: 此 API 是开放的，因此无需密钥。许多 API 则需要密钥。遇到这种情况时，切勿将 API 密钥或其他凭据提交到代码仓库。

## 创建扩展界面

现在，我们来构建用户界面组件。该扩展采用双屏设计：一个用于首次设置的配置界面，以及一个用于显示数据的结果界面。

这遵循了计算机发展早期便开始应用于界面设计的渐进式呈现原则——按合乎逻辑的顺序展示信息和选项，避免让用户不知所措。

### 扩展视图概览

<strong>设置视图</strong> - 首次使用时进行配置：
![已完成的扩展截图，显示一个带有英国邮编区域输入框的表单。](../../../../translated_images/zh-CN/1.b6da8c1394b07491.webp)

<strong>结果视图</strong> - 碳足迹数据显示：
![已完成的扩展截图，显示伦敦 (SW1A) 区域的碳排放量和化石燃料占比。](../../../../translated_images/zh-CN/2.1dae52ff08042246.webp)

### 构建配置表单

设置表单会在初次使用时收集用户配置信息。配置完成后，这些信息会保存到浏览器存储中，以供之后的会话使用。

在 `/dist/index.html` 文件中添加以下表单结构：

```html
<form class="form-data" autocomplete="on">
    <div>
        <h2>New? Add your Information</h2>
    </div>
    <div>
        <label for="region">UK postcode area</label>
        <input type="text" id="region" required class="region-name" placeholder="SW1A" />
    </div>
    <button class="search-btn">Submit</button>
</form>
```

**此表单的作用:**
- <strong>创建</strong> 语义化表单结构，并正确关联标签和输入项
- <strong>启用</strong> 浏览器自动填充功能，改善用户体验
- <strong>要求</strong> 提交之前必须填写字段，使用 `required` 属性
- <strong>显示</strong> 示例值，使用 `placeholder` 属性
- <strong>组织</strong> 输入项，设置描述性类名，方便样式设置和 JavaScript 定位
- <strong>提供</strong> 清晰的说明，帮助首次设置扩展的用户

### 构建结果显示区

接下来，创建用于显示碳足迹数据的结果区域。在表单下方添加以下 HTML：

```html
<div class="result">
    <div class="loading">loading...</div>
    <div class="errors"></div>
    <div class="data"></div>
    <div class="result-container">
        <p><strong>Region: </strong><span class="my-region"></span></p>
        <p><strong>Carbon Usage: </strong><span class="carbon-usage"></span></p>
        <p><strong>Fossil Fuel Percentage: </strong><span class="fossil-fuel"></span></p>
    </div>
    <button class="clear-btn">Change region</button>
</div>
```

**此结构的作用:**
- **`loading`**: <strong>显示</strong> 正在获取 API 数据时的加载消息
- **`errors`**: <strong>显示</strong> API 调用失败或数据无效时的错误消息
- **`data`**: <strong>存放</strong> 原始数据，以便在开发过程中进行调试
- **`result-container`**: <strong>向用户呈现</strong> 格式化后的碳足迹信息
- **`clear-btn`**: <strong>允许</strong> 用户更改所在区域并重新配置扩展

### 设置构建流程

现在，我们来安装项目依赖项并测试构建流程：

```bash
npm install
```

**此安装流程的作用:**
- <strong>下载</strong> Webpack 及其他开发依赖项，这些依赖项在……中指定 `package.json`
- <strong>配置</strong> 用于编译现代 JavaScript 的构建工具链
- <strong>准备好</strong> 用于构建和测试扩展的开发环境
- <strong>启用</strong> 代码打包、优化和跨浏览器兼容性功能

> 💡 <strong>构建流程解析</strong>：Webpack 会将你的源代码从 `/src/index.js` 打包到 `/dist/main.js`。此过程会优化代码以用于生产环境，并确保浏览器兼容性。

### 测试你的进度

此时，你可以测试扩展程序：

1. <strong>运行</strong>构建命令以编译代码
2. 使用开发者模式将扩展程序<strong>加载</strong>到浏览器中
3. <strong>验证</strong>表单是否正确显示且外观专业
4. <strong>检查</strong>所有表单元素是否正确对齐且功能正常

**你已完成的内容：**
- <strong>构建</strong>了扩展程序的基础 HTML 结构
- <strong>创建</strong>了配置和结果两个界面，并使用了恰当的语义标记
- <strong>设置</strong>了使用行业标准工具的现代开发工作流
- <strong>为添加交互式 JavaScript 功能奠定</strong>了基础

### 🔄 <strong>学习进度检查</strong>
<strong>扩展程序开发进度</strong>：继续学习前，请确认你已理解以下内容：
- ✅ 你能解释项目结构中每个文件的用途吗？
- ✅ 你是否理解构建流程如何转换源代码？
- ✅ 为什么要将配置和结果分别放在不同的 UI 区域中？
- ✅ 表单结构如何兼顾易用性和可访问性？

<strong>对开发工作流的理解</strong>：现在你应该能够：
1. <strong>修改</strong>扩展程序界面的 HTML 和 CSS
2. <strong>运行</strong>构建命令以编译所做的更改
3. 在浏览器中<strong>重新加载</strong>扩展程序以测试更新
4. 使用浏览器开发者工具<strong>调试</strong>问题

你已完成浏览器扩展程序开发的第一阶段。正如莱特兄弟在实现飞行之前首先需要了解空气动力学一样，理解这些基础概念将为你在下一课中构建更复杂的交互功能做好准备。

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

<strong>说明：</strong>通过添加表单验证和用户反馈功能来增强浏览器扩展程序，从而改善用户输入邮政编码区域时的体验。

<strong>提示：</strong>创建一个 JavaScript 验证函数，检查邮政编码区域字段是否符合英国邮政编码第一部分的格式：一个或两个字母，后跟一个数字，再后跟一个可选的字母或数字（例如“SW1A”、“RG41”或“TF8”）。通过将有效输入的边框颜色改为绿色、无效输入的边框颜色改为红色，来提供视觉反馈。还要在字段下方显示简短提示，并附上邮政编码区域示例。

在此了解有关 [Agent 模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode)的更多信息。

## 🚀 挑战

找一个浏览器扩展程序商店，并在浏览器中安装一个扩展程序。你可以用有趣的方式检查它的文件。你发现了什么？

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/24)

## 复习与自学

在本课中，你简单了解了网络浏览器的历史；不妨借此机会进一步了解万维网的发明者如何构想它的用途，阅读更多有关其历史的内容。以下是一些有用的网站：

[网络浏览器的历史](https://www.mozilla.org/firefox/browsers/browser-history/)

[万维网的起源及其工作原理](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web)

[蒂姆·伯纳斯-李访谈](https://www.theguardian.com/technology/2019/mar/12/tim-berners-lee-on-30-years-of-the-web-if-we-dream-a-little-we-can-get-the-web-we-want)

### ⚡ **接下来 5 分钟内你可以做什么**
- [ ] 打开 Chrome/Edge 扩展程序页面 (chrome://extensions)，查看已安装的扩展程序
- [ ] 加载网页时，查看浏览器开发者工具中的 Network（网络）标签页
- [ ] 尝试查看网页源代码 (Ctrl+U)，了解 HTML 结构
- [ ] 检查任意网页元素，并在开发者工具中修改其 CSS

### 🎯 <strong>这一小时内你可以完成什么</strong>
- [ ] 完成课后测验并理解浏览器基础知识
- [ ] 为浏览器扩展程序创建一个基本的 manifest.json 文件
- [ ] 构建一个显示弹出窗口的简单“Hello World”扩展程序
- [ ] 尝试在开发者模式下加载扩展程序
- [ ] 查阅适用于目标浏览器的扩展程序文档

### 📅 <strong>你为期一周的扩展程序开发之旅</strong>
- [ ] 完成一个具备实际用途的浏览器扩展程序
- [ ] 了解内容脚本、后台脚本和弹出窗口交互
- [ ] 掌握存储、标签页和消息传递等浏览器 API
- [ ] 为扩展程序设计易用的界面
- [ ] 在不同网站和场景中测试扩展程序
- [ ] 将扩展程序发布到浏览器扩展程序商店

### 🌟 <strong>你的一个月浏览器开发之旅</strong>
- [ ] 构建多个扩展程序，解决不同的用户问题
- [ ] 学习高级浏览器 API 和安全最佳实践
- [ ] 为开源浏览器扩展程序项目做贡献
- [ ] 掌握跨浏览器兼容性和渐进增强
- [ ] 为他人创建扩展程序开发工具和模板
- [ ] 成为能够帮助其他开发者的浏览器扩展程序专家

## 🎯 浏览器扩展程序精通路线图

```mermaid
timeline
    title Browser Extension Development Progression
    
    section Foundation (15 minutes)
        Browser Understanding: Core architecture
                              : Rendering process
                              : Extension integration points
        
    section Setup (20 minutes)
        Development Environment: Project structure
                               : Build tools configuration
                               : Browser developer mode
                               : Extension loading process
        
    section Interface Design (25 minutes)
        User Experience: HTML structure
                       : CSS styling
                       : Form validation
                       : Responsive design
        
    section Core Functionality (35 minutes)
        JavaScript Integration: Event handling
                              : API interactions
                              : Data storage
                              : Error handling
        
    section Browser APIs (45 minutes)
        Platform Integration: Permissions system
                            : Storage APIs
                            : Tab management
                            : Context menus
        
    section Advanced Features (1 week)
        Professional Extensions: Background scripts
                               : Content scripts
                               : Cross-browser compatibility
                               : Performance optimization
        
    section Publishing (2 weeks)
        Distribution: Store submission
                   : Review process
                   : User feedback
                   : Update management
        
    section Expert Level (1 month)
        Extension Ecosystem: Advanced APIs
                           : Security best practices
                           : Enterprise features
                           : Framework integration
```

### 🛠️ 扩展程序开发工具包总结

完成本课后，你现在已经掌握：
- <strong>浏览器架构知识</strong>：了解渲染引擎、安全模型和扩展程序集成
- <strong>开发环境</strong>：使用 Webpack、NPM 和调试功能的现代工具链
- **UI/UX 基础**：采用渐进式信息呈现模式的语义化 HTML 结构
- <strong>安全意识</strong>：了解浏览器权限和安全开发实践
- <strong>跨浏览器概念</strong>：了解兼容性注意事项和测试方法
- **API 集成**：使用外部数据源的基础
- <strong>专业工作流</strong>：符合行业标准的开发和测试流程

<strong>实际应用</strong>：这些技能可直接应用于：
- **Web 开发**：单页应用和渐进式 Web 应用
- <strong>桌面应用程序</strong>：Electron 和基于 Web 的桌面软件
- <strong>移动开发</strong>：混合应用和基于 Web 的移动解决方案
- <strong>企业工具</strong>：内部效率应用和工作流自动化
- <strong>开源</strong>：参与浏览器扩展程序项目和 Web 标准的开发

<strong>更进一步</strong>：你已经准备好添加交互功能、使用浏览器 API，并创建能够解决真实用户问题的扩展程序！

## 作业 

[重新设计扩展程序的样式](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->