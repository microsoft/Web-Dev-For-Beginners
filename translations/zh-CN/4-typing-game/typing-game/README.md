# 使用事件创建游戏

你是否想过，网站是如何知道你点击了按钮或在文本框中输入内容的？这就是事件驱动编程的神奇之处! 学习这项重要技能的最佳方式，莫过于动手构建一个实用项目——一个会对你每次按键做出响应的打字速度游戏。

你将亲眼看到 Web 浏览器如何与 JavaScript 代码“对话”。每当你点击、输入或移动鼠标时，浏览器都会发送一些小消息 (我们称之为事件) 给你的代码，而你可以决定如何响应!

学完本节后，你将构建一个真正的打字游戏，用来追踪速度和准确度。更重要的是，你会理解所有用过的交互式网站背后的基本概念。让我们开始吧!

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/21)

## 事件驱动编程

想想你最喜欢的应用或网站——是什么让它显得生动且响应灵敏？关键在于它如何响应你的操作! 每次轻触、点击、滑动或按键都会产生一个我们称为“事件”的东西，而这正是 Web 开发真正神奇的地方。

Web 编程的有趣之处在于：我们永远不知道用户何时会点击按钮，或开始在文本框中输入内容。他们可能马上点击，也可能等五分钟，甚至可能始终不点击! 这种不可预测性意味着我们需要以不同的方式思考如何编写代码。

我们不是像写菜谱一样编写从上到下运行的代码，而是编写会耐心等待事情发生的代码。这有点像 19 世纪的电报操作员，他们守在机器旁，随时准备在消息通过电线传来时做出响应。

那么“事件”究竟是什么？简单来说，它就是发生的事情! 点击按钮——这就是一个事件。输入字母——这也是一个事件。移动鼠标——又是一个事件。

事件驱动编程让我们能够设置代码来监听并响应事件。我们会创建称为 <strong>事件监听器</strong> 的特殊函数，它们会耐心等待特定事情发生，然后在事情发生时立即执行。

可以把事件监听器想象成代码的门铃。你设置好门铃 (`addEventListener()`)，告诉它要监听什么声音 (比如“click”或“keypress”)，然后指定有人按响门铃时应该发生什么 (你的自定义函数).

**事件监听器的工作方式如下:**
- <strong>监听</strong> 特定的用户操作，例如点击、按键或鼠标移动
- <strong>执行</strong> 指定事件发生时运行你的自定义代码
- <strong>响应</strong> 用户交互时立即做出响应，带来流畅的体验
- <strong>处理</strong> 通过不同的监听器处理同一元素上的多个事件

> **注意:** 值得一提的是，创建事件监听器有多种方式。你可以使用匿名函数，也可以创建具名函数。你可以使用各种快捷方式，例如设置 `click` 属性，或使用 `addEventListener()`。在本练习中，我们将重点介绍 `addEventListener()` 和匿名函数，因为这可能是 Web 开发人员最常用的技术。它也最灵活，因为 `addEventListener()` 适用于所有事件，而且事件名称可以作为参数提供。

### 常见事件

虽然 Web 浏览器提供了数十种可供监听的不同事件，但大多数交互式应用只依赖少数几个重要事件。了解这些核心事件，就能为构建复杂的用户交互打下基础。

有 [数十种事件](https://developer.mozilla.org/docs/Web/Events) 可供你在创建应用时监听。用户在页面上的几乎任何操作都会触发事件，这让你有很大空间来确保他们获得理想的体验。幸运的是，通常只需要少数几个事件。以下是一些常见事件 (包括我们创建游戏时会用到的两个):

| 事件 | 说明 | 常见用例 |
|-------|-------------|------------------|
| `click` | 用户点击了某个内容 | 按钮、链接、交互元素 |
| `contextmenu` | 用户点击了鼠标右键 | 自定义右键菜单 |
| `select` | 用户选中了某些文本 | 文本编辑、复制操作 |
| `input` | 用户输入了一些文本 | 表单验证、实时搜索 |

**了解这些事件类型:**
- <strong>在</strong> 用户与页面上的特定元素交互时触发
- <strong>通过事件对象提供</strong> 有关用户操作的详细信息
- <strong>让你能够</strong> 创建响应灵敏的交互式 Web 应用
- <strong>能够</strong> 在不同浏览器和设备上保持一致

## 创建游戏

现在你已经了解了事件的工作方式，让我们把这些知识付诸实践，构建一些实用的东西。我们将创建一个打字速度游戏，通过演示事件处理，帮助你培养一项重要的开发技能。

我们将创建一个游戏，来探索 JavaScript 中事件的工作方式。游戏会测试玩家的打字能力，而打字是所有开发者都应具备、却最容易被低估的技能之一。有趣的是：我们今天使用的 QWERTY 键盘布局实际上是 19 世纪 70 年代为打字机设计的——而良好的打字能力对程序员来说至今仍然同样宝贵! 游戏的大致流程如下：

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**游戏的运行方式如下:**
- <strong>开始</strong> 玩家点击开始按钮时显示一条随机引言
- <strong>追踪</strong> 玩家逐词输入的实时进度
- <strong>突出显示</strong> 当前单词，引导玩家集中注意力
- <strong>提供</strong> 针对输入错误的即时视觉反馈
- <strong>计算</strong> 并在引言输入完成后显示总用时

让我们动手构建游戏，并学习事件的相关知识!

### 文件结构

开始编写代码之前，先整理好项目结构! 一开始就建立清晰的文件结构，可以避免之后遇到麻烦，并让项目显得更专业。😊

我们将保持简单，只使用三个文件： `index.html` 用于页面结构， `index.js` 用于所有游戏逻辑， `index.css` 用于美化页面。这是支撑大多数网站的经典三件套!

**打开控制台或终端窗口，为项目创建一个新文件夹，并运行以下命令:**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**这些命令的作用如下:**
- <strong>创建</strong> 一个名为……的新目录 `typing-game` 用于存放项目文件
- <strong>切换</strong> 到刚刚创建的目录中
- <strong>设置</strong> 用于游戏开发的干净工作区

**打开 Visual Studio Code:**

```bash
code .
```

**此命令会:**
- <strong>启动</strong> 当前目录中的 Visual Studio Code
- <strong>打开</strong> 编辑器中的项目文件夹
- <strong>提供</strong> 你所需的所有开发工具

**在 Visual Studio Code 中向文件夹添加三个文件，并使用以下名称:**
- `index.html` - 包含游戏的结构和内容
- `index.js` - 处理所有游戏逻辑和事件监听器
- `index.css` - 定义视觉外观和样式

## 创建用户界面

现在，让我们搭建游戏所有操作发生的舞台! 可以把它想象成设计宇宙飞船的控制面板——我们需要确保玩家所需的一切都放在他们预期的位置。

让我们想想游戏实际需要什么。如果你在玩打字游戏，想在屏幕上看到什么？我们需要以下内容：

| UI 元素 | 用途 | HTML 元素 |
|------------|---------|-------------|
| 引言显示区 | 显示要输入的文本 | `<p>` 使用 `id="quote"` |
| 消息区域 | 显示状态和成功消息 | `<p>` 使用 `id="message"` |
| 文本输入框 | 玩家输入引言的位置 | `<input>` 使用 `id="typed-value"` |
| 开始按钮 | 开始游戏 | `<button>` 使用 `id="start"` |

**了解 UI 结构:**
- <strong>组织</strong> 内容，使其从上到下逻辑清晰
- <strong>为元素分配</strong> 唯一 ID，供 JavaScript 定位
- <strong>提供</strong> 清晰的视觉层次，提升用户体验
- <strong>包含</strong> 具有语义的 HTML 元素，提升可访问性

这些元素都需要 ID，这样我们才能在 JavaScript 中操作它们。我们还会添加对即将创建的 CSS 和 JavaScript 文件的引用。

创建一个名为……的新文件 `index.html`。添加以下 HTML：

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**这段 HTML 结构实现的功能如下:**
- <strong>链接</strong> 位于……中的 CSS 样式表 `<head>` 以设置样式
- <strong>创建</strong> 清晰的标题和用户说明
- <strong>设置</strong> 带有特定 ID 的占位段落，用于动态内容
- <strong>包含</strong> 带有无障碍属性的输入框
- <strong>提供</strong> 用于触发游戏的开始按钮
- <strong>加载</strong> 放在末尾的 JavaScript 文件，以获得最佳性能

### 启动应用

在开发过程中经常测试应用，有助于尽早发现问题并实时查看进展。Live Server 是一款非常实用的工具，每次保存更改时都会自动刷新浏览器，让开发效率大大提升。

开发时最好采用迭代方式，以便观察页面效果。让我们启动应用。有一款非常实用的 Visual Studio Code 扩展，名为 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) 它既能在本地托管应用，也能在每次保存时刷新浏览器。

**安装 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) 访问链接并点击“Install”进行安装:**

**安装过程如下:**
- <strong>提示</strong> 浏览器打开 Visual Studio Code
- <strong>引导你完成</strong> 扩展安装流程
- <strong>可能需要</strong> 重启 Visual Studio Code 以完成设置

**安装完成后，在 Visual Studio Code 中按 Ctrl-Shift-P (或 Cmd-Shift-P) 打开命令面板:**

**了解命令面板:**
- <strong>提供</strong> 对所有 VS Code 命令的快速访问
- <strong>在你输入时搜索</strong> 命令
- <strong>提供</strong> 键盘快捷键，加快开发速度

**输入“Live Server: Open with Live Server”":**

**Live Server 的作用:**
- <strong>启动</strong> 项目的本地开发服务器
- <strong>自动</strong> 在你保存文件时刷新浏览器
- **通过本地 URL 提供** 你的文件 (通常 `localhost:5500`)

**打开浏览器，并访问 Live Server 显示的 URL (通常 `http://localhost:5500`):**

现在你应该能看到自己创建的页面! 让我们添加一些功能。

## 添加 CSS

现在让我们把页面美化一下! 从计算机发展的早期开始，视觉反馈就一直是用户界面的关键。20 世纪 80 年代，研究人员发现即时视觉反馈能显著提升用户表现并减少错误。这正是我们要实现的效果。

游戏需要清楚地显示当前状况。玩家应该立即知道要输入哪个单词，如果输入错误，也应该马上看到提示。让我们创建一些简单但有效的样式：

创建一个名为……的新文件 `index.css` 并添加以下语法。

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**了解这些 CSS 类:**
- <strong>突出显示</strong> 当前单词，并使用黄色背景提供清晰的视觉指引
- <strong>标示</strong> 输入错误，并使用浅珊瑚色背景
- <strong>提供</strong> 即时反馈，同时不打断用户的输入流程
- <strong>使用</strong> 对比鲜明的颜色，提升可访问性并清晰传达信息

✅ CSS 布局可以按照你喜欢的方式设计。花点时间让页面更吸引人：

- 选择不同的字体
- 为标题添加颜色
- 调整元素大小

## JavaScript

接下来才是有趣的部分! 🎉 我们已经有了 HTML 结构和 CSS 样式，但目前的游戏就像一辆漂亮却没有引擎的汽车。JavaScript 就是引擎——它能让一切真正运行起来，并对玩家的操作做出响应。

你将看到自己的作品焕发生机。我们会一步一步来，让整个过程不那么令人不知所措：

| 步骤 | 目的 | 你将学到什么 |
|------|---------|------------------|
| [创建常量](#add-the-constants) | 设置引言和 DOM 引用 | 变量管理和 DOM 选择 |
| [用于开始游戏的事件监听器](#add-start-logic) | 处理游戏初始化 | 事件处理和 UI 更新 |
| [用于监听输入的事件监听器](#add-typing-logic) | 实时处理用户输入 | 输入验证和动态反馈 |

**这种结构化方法有助于你:**
- <strong>组织</strong> 代码，使其划分为逻辑清晰、易于管理的部分
- <strong>逐步构建</strong> 功能，让调试更轻松
- <strong>理解</strong> 应用的不同部分如何协同工作
- <strong>创建</strong> 可在未来项目中复用的模式

不过，首先要创建一个名为……的新文件 `index.js`.

### 添加常量

开始行动之前，让我们准备好所有资源! 就像 NASA 任务控制中心会在发射前设置好所有监控系统一样，提前准备好一切会让事情变得简单得多。这样可以避免之后到处寻找所需内容，也有助于防止拼写错误。

首先需要设置以下内容：

| 数据类型 | 用途 | 示例 |
|-----------|---------|--------|
| 引言数组 | 存储游戏中所有可能的引言 | `['Quote 1', 'Quote 2', ...]` |
| 单词数组 | 将当前引言拆分为单个单词 | `['When', 'you', 'have', ...]` |
| 单词索引 | 跟踪玩家正在输入的单词 | `0, 1, 2, 3...` |
| 开始时间 | 计算得分所需的经过时间 | `Date.now()` |

**我们还需要引用 UI 元素:**
| 元素 | ID | 用途 |
|---------|----|---------|
| 文本输入框 | `typed-value` | 玩家输入内容的位置 |
| 引言显示区 | `quote` | 显示需要输入的引言 |
| 消息区域 | `message` | 显示状态更新 |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**下面来详细看看这段设置代码完成了什么:**
- <strong>存储</strong> 使用以下内容存放福尔摩斯引言数组： `const` 因为引言不会改变
- <strong>初始化</strong> 使用以下内容跟踪变量： `let` 因为这些值会在游戏过程中更新
- <strong>捕获</strong> 使用以下内容引用 DOM 元素： `document.getElementById()` 以便高效访问
- <strong>设置</strong> 使用清晰、具有描述性的变量名为所有游戏功能奠定基础
- <strong>将</strong> 相关数据和元素进行逻辑组织，便于维护代码

✅ 现在可以继续为游戏添加更多引言

> 💡 <strong>专业提示</strong>: 我们可以在代码中随时通过 `document.getElementById()`来获取这些元素。由于我们会经常引用这些元素，因此使用常量可以避免字符串字面量中的拼写错误。Vue.js [Vue.js](https://vuejs.org/) 或 [React](https://reactjs.org/) 等框架可以帮助你更好地集中管理代码。
>
**这种方法效果出色的原因如下:**
- <strong>避免</strong> 多次引用元素时出现拼写错误
- <strong>提高</strong> 使用描述性常量名称的代码可读性
- <strong>提供</strong> 更好的 IDE 支持，包括自动补全和错误检查
- <strong>让</strong> 以后元素 ID 发生变化时，更容易重构

花一分钟观看有关如何使用 `const`, `let` 和 `var`

[![变量类型](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Types of variables")

> 🎥 点击上方图片，观看有关变量的视频。

### 添加开始逻辑

所有部分将在这里组合到一起! 🚀 你即将编写第一个真正的事件监听器，看着代码响应按钮点击会带来一种特别的成就感。

想一想：某处会有玩家点击“开始”按钮，而你的代码需要做好准备。我们不知道他们什么时候会点击——可能马上，也可能是喝完咖啡之后——但只要他们点击，游戏就会开始运行。

当用户点击 `start`时，我们需要选择一条引言、设置用户界面，并为当前单词和计时设置跟踪。下面是你需要添加的 JavaScript；脚本代码块之后会对它进行讲解。

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**我们来按逻辑部分解析这段代码:**

**📊 单词跟踪设置:**
- <strong>选择</strong> 使用以下内容随机选取一条引言： `Math.floor()` 并使用 `Math.random()` 增加多样性
- <strong>将</strong> 引言转换为由单个单词组成的数组，使用 `split(' ')`
- <strong>将</strong> 重置 `wordIndex` 为 0，因为玩家从第一个单词开始
- <strong>为</strong> 新一轮游戏准备好游戏状态

**🎨 UI 设置与显示:**
- <strong>创建</strong> 由以下元素组成的数组： `<span>` 将每个单词包裹起来，以便单独设置样式
- <strong>将</strong> span 元素合并为一个字符串，以便高效更新 DOM
- <strong>通过添加</strong> 高亮显示第一个单词 `highlight` CSS 类
- <strong>清除</strong> 之前的所有游戏消息，开始全新一轮

**⌨️ 文本框准备:**
- <strong>清除</strong> 输入框中已有的内容
- <strong>将焦点设到</strong> 文本框，以便玩家立即开始输入
- <strong>准备好</strong> 新游戏会话的输入区域

**⏱️ 计时器初始化:**
- <strong>使用以下内容获取</strong> 当前时间戳： `new Date().getTime()`
- <strong>启用</strong> 准确计算打字速度和完成时间
- <strong>开始</strong> 游戏会话的性能跟踪

### 添加输入逻辑

这里将处理游戏的核心部分! 如果一开始觉得内容很多也不用担心——我们会逐一讲解每个部分，最后你会发现整个逻辑很清晰。

我们要构建的功能相当复杂：每当有人输入一个字母，代码都会检查他们输入的内容、给出反馈，并决定接下来该做什么。这类似于 20 世纪 70 年代的早期文字处理程序（如 WordStar）如何为打字员提供实时反馈。

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**了解输入逻辑流程:**

此函数采用逐层判断的方式，从最具体的条件检查到最一般的条件。我们来逐一看看各种情况：

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 完成引言 (情况 1):**
- <strong>检查</strong> 输入值是否与当前单词匹配，并且当前是否为最后一个单词
- <strong>计算</strong> 经过的时间，即用当前时间减去开始时间
- <strong>将</strong> 毫秒转换为秒，方法是除以 1,000
- <strong>显示</strong> 包含完成时间的祝贺消息

**✅ 完成单词 (情况 2):**
- <strong>检测</strong> 输入内容是否以空格结尾，以判断单词是否输入完成
- <strong>验证</strong> 去除首尾空格后的输入是否与当前单词完全匹配
- <strong>清空</strong> 输入框，为输入下一个单词做准备
- <strong>前进</strong> 通过递增以下值来移至下一个单词： `wordIndex`
- <strong>更新</strong> 视觉高亮：移除所有类并高亮显示新单词

**📝 正在输入 (情况 3):**
- <strong>验证</strong> 当前单词是否以目前已输入的内容开头
- <strong>移除</strong> 错误样式，以表明输入正确
- <strong>允许</strong> 继续输入，不受干扰

**❌ 错误状态 (情况 4):**
- <strong>触发</strong> 当输入文本与预期单词的开头不匹配时
- <strong>应用</strong> 错误 CSS 类，立即提供视觉反馈
- <strong>帮助</strong> 玩家快速发现并纠正错误

## 测试你的应用

看看你已经完成了什么! 🎉 你刚刚使用事件驱动编程从头构建了一个真正可用的打字游戏。花点时间为此感到自豪——这可不是一件小事!

现在进入测试阶段! 它能否按预期运行？我们是否遗漏了什么？要知道，如果一开始无法完美运行，这完全正常。即使是经验丰富的开发者，代码也经常会出现错误。这是开发过程的一部分!

点击 `start`，然后开始尽情打字! 它看起来应该和之前看到的动画有些相似。

![游戏运行中的动画](../../../../4-typing-game/images/demo.gif)

**应用测试项目:**
- <strong>验证</strong> 点击“开始”后是否显示随机引言
- <strong>确认</strong> 输入时当前单词是否正确高亮显示
- <strong>检查</strong> 输入错误时是否显示错误样式
- <strong>确保</strong> 完成单词后高亮显示是否正确前进
- <strong>测试</strong> 完成引言后是否显示包含用时的完成消息

**常见调试技巧:**
- <strong>检查</strong> 浏览器控制台 (F12) 查看 JavaScript 错误
- <strong>确认</strong> 所有文件名完全一致 (区分大小写)
- <strong>确保</strong> Live Server 正在运行并正确刷新
- <strong>测试</strong> 不同的引言，确认随机选择功能正常

---

## GitHub Copilot Agent 挑战 🎮

使用 Agent 模式完成以下挑战：

**描述:** 扩展打字游戏，实现一个根据玩家表现调整游戏难度的系统。此挑战将帮助你练习高级事件处理、数据分析和动态 UI 更新。

**提示词:** 为打字游戏创建难度调整系统，要求：
1. 跟踪玩家的打字速度 (每分钟单词数) 以及准确率
2. 自动调整为三个难度级别：简单 (简单的引言)、中等 (当前引言)、困难 (包含标点符号的复杂引言)
3. 在 UI 上显示当前难度级别和玩家统计数据
4. 实现连胜计数器，连续 3 次表现良好后提高难度
5. 添加视觉反馈 (颜色、动画) 用于指示难度变化

添加必要的 HTML 元素、CSS 样式和 JavaScript 函数来实现此功能。添加适当的错误处理，并确保游戏使用合适的 ARIA 标签，保持无障碍访问。

进一步了解 [代理模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 请点击此处。

## 🚀 挑战

准备好让你的打字游戏更上一层楼了吗？尝试实现这些高级功能，深入理解事件处理和 DOM 操作：

**添加更多功能:**

| 功能 | 描述 | 要练习的技能 |
|---------|-------------|------------------------|
| <strong>输入控制</strong> | 在完成时禁用 `input` 事件监听器，并在点击按钮时重新启用 | 事件管理与状态控制 |
| **UI 状态管理** | 玩家完成引言后禁用文本框 | DOM 属性操作 |
| <strong>模态对话框</strong> | 显示包含成功消息的模态对话框 | 高级 UI 模式与无障碍访问 |
| <strong>最高分系统</strong> | 使用以下内容存储最高分： `localStorage` | 浏览器存储 API 与数据持久化 |

**实现提示:**
- <strong>了解</strong> `localStorage.setItem()` 和 `localStorage.getItem()` 用于持久化存储
- <strong>练习</strong> 动态添加和移除事件监听器
- <strong>探索</strong> HTML dialog 元素或 CSS 模态框模式
- <strong>考虑</strong> 禁用和启用表单控件时的无障碍访问

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 打字游戏精通进度表

### ⚡ **接下来 5 分钟可以做什么**
- [ ] 用不同的引言测试打字游戏，确保运行流畅
- [ ] 尝试调整 CSS 样式——比如更改高亮和错误颜色
- [ ] 打开浏览器的开发者工具 (F12) 并在游戏过程中观察控制台
- [ ] 挑战自己，尽可能快地完成一条引言

### ⏰ <strong>这一小时内可以完成什么</strong>
- [ ] 向数组中添加更多引言 (可以选自你喜欢的书籍或电影)
- [ ] 实现挑战部分中的 localStorage 最高分系统
- [ ] 创建一个每局游戏结束后显示的每分钟单词数计算器
- [ ] 为正确输入、错误和完成添加音效

### 📅 <strong>一周探索计划</strong>
- [ ] 构建多人版本，让朋友们并排比赛
- [ ] 创建复杂程度不同的多个难度级别
- [ ] 添加进度条，显示引言的完成进度
- [ ] 实现用户账户并跟踪个人统计数据
- [ ] 设计自定义主题，让用户选择自己喜欢的样式

### 🗓️ <strong>一个月的蜕变</strong>
- [ ] 创建打字课程，通过逐步递进的课程教授正确的手指键位
- [ ] 构建分析功能，显示哪些字母或单词最容易出错
- [ ] 添加对不同语言和键盘布局的支持
- [ ] 集成教育类 API，从文学数据库中获取引言
- [ ] 发布增强版打字游戏，让其他人也能使用和体验

### 🎯 <strong>最后的反思与回顾</strong>

**继续学习之前，花点时间庆祝一下:**
- 构建这个游戏时，哪个时刻最让你有成就感？
- 与刚开始时相比，你现在对事件驱动编程有什么感受？
- 你最期待添加哪个功能，让这个游戏真正体现你的个性？
- 你可以如何将事件处理的概念应用到其他项目中？

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 <strong>请记住</strong>: 你刚刚掌握了支撑每个交互式网站和应用的核心概念之一。事件驱动编程让网络充满活力并能及时响应。每当你看到下拉菜单、会在输入时进行验证的表单，或是能响应点击的游戏，你现在都了解了其背后的奥妙。你学的不只是编写代码——你还在学习创造直观且引人入胜的体验! 🎉

---

## 复习与自主学习

阅读有关以下内容的资料： [所有可用事件](https://developer.mozilla.org/docs/Web/Events) 以及开发者可通过 Web 浏览器使用这些事件的方式，并思考在哪些场景下可以使用每种事件。

## 作业

[创建一个新的键盘游戏](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->