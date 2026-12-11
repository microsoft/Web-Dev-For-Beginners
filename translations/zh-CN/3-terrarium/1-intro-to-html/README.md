# Terrarium 项目第 1 部分：HTML 简介

```mermaid
journey
    title Your HTML Learning Journey
    section Foundation
      Create HTML file: 3: Student
      Add DOCTYPE: 4: Student
      Structure document: 5: Student
    section Content
      Add metadata: 4: Student
      Include images: 5: Student
      Organize layout: 5: Student
    section Semantics
      Use proper tags: 4: Student
      Enhance accessibility: 5: Student
      Build terrarium: 5: Student
```

![HTML 简介](../../../../translated_images/zh-CN/webdev101-html.4389c2067af68e98.webp)
> 手绘笔记由 [Tomomi Imura 绘制](https://twitter.com/girlie_mac)

HTML（超文本标记语言）是你访问过的每个网站的基础。可以把 HTML 想象成网页的骨架：它为网页提供结构，定义内容的位置、组织方式，以及每个部分所代表的含义。稍后，CSS 会用颜色和布局为 HTML“装扮”，JavaScript 则会通过交互让页面活起来，而 HTML 提供了实现这一切所必需的基本结构。

在本课中，你将为虚拟植物箱界面创建 HTML 结构。这个实践项目会带你学习 HTML 的基本概念，同时构建一个视觉效果引人注目的页面。你将学习如何使用语义化元素组织内容、处理图像，并为交互式 Web 应用奠定基础。

完成本课后，你将拥有一个可运行的 HTML 页面，其中的植物图像按列排列，为下一课添加样式做好准备。刚开始页面看起来很简单也不用担心——在 CSS 添加视觉效果之前，HTML 本来就应该是这样的。

```mermaid
mindmap
  root((HTML Fundamentals))
    Structure
      DOCTYPE Declaration
      HTML Element
      Head Section
      Body Content
    Elements
      Tags & Attributes
      Self-closing Tags
      Nested Elements
      Block vs Inline
    Content
      Text Elements
      Images
      Containers (div)
      Lists
    Semantics
      Meaningful Tags
      Accessibility
      Screen Readers
      SEO Benefits
    Best Practices
      Proper Nesting
      Valid Markup
      Descriptive Alt Text
      Organized Structure
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 <strong>观看与学习</strong>: 观看这个有用的视频概览
> 
> [![HTML 基础知识视频](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## 设置项目

在开始编写 HTML 代码之前，我们先为植物箱项目设置一个合适的工作区。从一开始就创建有条理的文件结构，是一个重要的习惯，会在你整个 Web 开发过程中对你大有帮助。

### 任务：创建项目结构

你将为植物箱项目创建一个专用文件夹，并添加第一个 HTML 文件。可以采用以下两种方法：

**方法 1：使用 Visual Studio Code**
1. 打开 Visual Studio Code
2. 点击“文件”→“打开文件夹”，或使用 `Ctrl+K, Ctrl+O` (Windows/Linux) 或 `Cmd+K, Cmd+O` (Mac)
3. 新建一个名为 `terrarium` 的文件夹并选择它
4. 在资源管理器窗格中，点击“新建文件”图标
5. 将文件命名为 `index.html`

![显示新建文件操作的 VS Code 资源管理器](../../../../translated_images/zh-CN/vs-code-index.e2986cf919471eb9.webp)

**方法 2：使用终端命令**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**这些命令的作用如下:**
- <strong>创建</strong> 一个名为 `terrarium` 的新目录，用作项目目录
- <strong>进入</strong> 植物箱目录 
- <strong>创建</strong> 一个空的 `index.html` 文件
- <strong>打开</strong> 该文件，以便在 Visual Studio Code 中编辑

> 在 Windows 上， `touch` 无法在 PowerShell 或命令提示符中使用。请在 PowerShell 中使用 `New-Item index.html` ，或在命令提示符中使用 `type nul > index.html` 。

> 💡 <strong>专业提示</strong>: 文件名 `index.html` 在 Web 开发中有特殊用途。当有人访问网站时，浏览器会自动查找 `index.html` 作为要显示的默认页面。这意味着，像 `https://mysite.com/projects/` 这样的 URL 会自动提供 `index.html` 文件；该文件位于 `projects` 文件夹中，因此无需在 URL 中指定文件名。

## 了解 HTML 文档结构

每个 HTML 文档都遵循特定结构，浏览器需要理解这个结构才能正确显示内容。可以把这种结构想象成一封正式信件——它包含按特定顺序排列的必需元素，帮助接收者 (在这里指浏览器) 正确处理内容。

```mermaid
flowchart TD
    A["<!DOCTYPE html>"] --> B["<html>"]
    B --> C["<head>"]
    C --> D["<title>"]
    C --> E["<meta charset>"]
    C --> F["<meta viewport>"]
    B --> G["<body>"]
    G --> H["<h1> Heading"]
    G --> I["<div> Containers"]
    G --> J["<img> Images"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style G fill:#e8f5e8
```

我们先添加每个 HTML 文档都必需的基本结构。

### DOCTYPE 声明和根元素

任何 HTML 文件的前两行都相当于向浏览器“介绍”文档：

```html
<!DOCTYPE html>
<html></html>
```

**了解这段代码的作用:**
- <strong>声明</strong> 使用 `<!DOCTYPE html>`
- <strong>创建</strong> 根 `<html>` 元素，用于包含页面的所有内容
- <strong>采用</strong> 现代 Web 标准，确保浏览器正确渲染
- <strong>确保</strong> 不同浏览器和设备上的显示效果一致

> 💡 **VS Code 提示**: 将鼠标悬停在 VS Code 中的任意 HTML 标签上，即可查看 MDN Web Docs 提供的实用信息，包括使用示例和浏览器兼容性详情。

> 📚 <strong>了解更多</strong>: DOCTYPE 声明可防止浏览器进入“怪异模式”。这种模式过去用于支持非常老旧的网站。现代 Web 开发使用简单的 `<!DOCTYPE html>` 声明来确保 [符合标准的渲染效果](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 <strong>学习反思</strong>
<strong>暂停并思考</strong>: 继续之前，请确保你理解：
- ✅ 为什么每个 HTML 文档都需要 DOCTYPE 声明
- ✅ `<html>` 根元素包含什么内容
- ✅ 这种结构如何帮助浏览器正确渲染页面

<strong>快速自测</strong>: 你能用自己的话解释“符合标准的渲染效果”是什么意思吗？

## 添加必要的文档元数据

HTML 文档中的 `<head>` 部分包含浏览器和搜索引擎需要的重要信息，但访问者不会直接在页面上看到这些信息。可以把它看作帮助网页正常运行并在不同设备和平台上正确显示的“幕后”信息。

这些元数据会告诉浏览器如何显示页面、使用哪种字符编码，以及如何适应不同的屏幕尺寸——这些都是创建专业且易于访问的网页所必需的。

### 任务：添加文档头部

在开始和结束 `<head>` 标签之间插入这个 `<html>` 部分：

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**逐项说明各元素的作用:**
- <strong>设置</strong> 显示在浏览器标签页和搜索结果中的页面标题
- <strong>指定</strong> UTF-8 字符编码，以确保全球范围内的文本都能正确显示
- <strong>确保</strong> 与现代版本的 Internet Explorer 兼容
- <strong>配置</strong> 响应式设计，使视口宽度与设备宽度一致
- <strong>控制</strong> 初始缩放级别，使内容以自然大小显示

> 🤔 <strong>想一想</strong>: 如果你将视口元标签设置成这样，会发生什么： `<meta name="viewport" content="width=600">`？这会强制页面始终保持 600 像素宽，破坏响应式设计! 了解更多关于 [正确配置视口的信息](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## 构建文档主体

HTML 中的 `<body>` 元素包含网页上所有可见内容——用户会看到并与之交互的一切。而 `<head>` 部分为浏览器提供指示， `<body>` 部分则包含实际内容：文本、图像、按钮以及构成用户界面的其他元素。

我们来添加 body 结构，并了解 HTML 标签如何协作以创建有意义的内容。

### 了解 HTML 标签结构

HTML 使用成对的标签来定义元素。大多数标签都有一个起始标签，例如 `<p>` ，以及一个结束标签，例如 `</p>`，中间是内容： `<p>Hello, world!</p>`。这样就创建了一个段落元素，其中包含文本“Hello, world!".

### 任务：添加 body 元素

更新你的 HTML 文件，将 `<body>` 元素添加进去：

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Welcome to my Virtual Terrarium</title>
		<meta charset="utf-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body></body>
</html>
```

**这个完整结构提供了以下内容:**
- <strong>建立</strong> 基本的 HTML5 文档框架
- <strong>包含</strong> 确保浏览器正确渲染所需的元数据
- <strong>创建</strong> 一个空的 body，供你添加可见内容
- <strong>遵循</strong> 现代 Web 开发最佳实践

现在你可以添加植物箱中的可见元素了。我们将使用 `<div>` 元素作为容器来组织不同的内容区域，并使用 `<img>` 元素显示植物图像。

### 处理图像和布局容器

图像在 HTML 中比较特殊，因为它们使用“自闭合”标签。与 `<p></p>` 这样用于包裹内容的元素不同， `<img>` 标签通过自身的属性包含所需的全部信息，例如指定图像文件路径的 `src` 和用于无障碍访问的 `alt` 。

在向 HTML 添加图像之前，你需要妥善整理项目文件：创建一个 images 文件夹，并添加植物图片。

**首先，设置图像文件:**
1. 创建一个名为 `images` 的文件夹，放在植物箱项目文件夹中
2. 从 [解决方案文件夹](../../../../3-terrarium/solution/images) (下载植物图像（共 14 张）)
3. 将所有植物图像复制到新建的 `images` 文件夹中

### 任务：创建植物展示布局

现在，在你的 `<body></body>` 标签之间添加植物图像，并将它们排列成两列：

```html
<div id="page">
	<div id="left-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant1" src="./images/plant1.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant2" src="./images/plant2.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant3" src="./images/plant3.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant4" src="./images/plant4.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant5" src="./images/plant5.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant6" src="./images/plant6.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant7" src="./images/plant7.png" />
		</div>
	</div>
	<div id="right-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant8" src="./images/plant8.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant9" src="./images/plant9.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant10" src="./images/plant10.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant11" src="./images/plant11.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant12" src="./images/plant12.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant13" src="./images/plant13.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant14" src="./images/plant14.png" />
		</div>
	</div>
</div>
```

**下面逐步说明这段代码的作用:**
- <strong>创建</strong> 一个主页面容器，并使用 `id="page"` 来容纳所有内容
- <strong>建立</strong> 两个列容器： `left-container` 和 `right-container`
- <strong>排列</strong> 左列中的 7 株植物和右列中的 7 株植物
- <strong>将</strong> 每张植物图像包裹在一个 `plant-holder` div 中，以便单独定位
- <strong>应用</strong> 统一的类名，供下一课进行 CSS 样式设置
- <strong>为</strong> 每张植物图像分配唯一 ID，以便稍后通过 JavaScript 与其交互
- <strong>包含</strong> 指向 images 文件夹的正确文件路径

> 🤔 <strong>思考一下</strong>: 注意，目前所有图像的 alt 文本都是相同的“plant”。这不利于无障碍访问。屏幕阅读器用户会听到 14 次“plant”，却不知道每张图像具体展示的是哪种植物。你能为每张图像想出更合适、更具描述性的 alt 文本吗？

> 📝 **HTML 元素类型**: `<div>` 元素是“块级”元素，会占据全部宽度；而 `<span>` 元素是“行内”元素，只占用所需的宽度。你觉得如果把这些 `<div>` 标签全部改成 `<span>` 标签，会发生什么？

### 🔄 <strong>学习反思</strong>
<strong>理解结构</strong>: 花点时间检查一下你的 HTML 结构：
- ✅ 你能识别布局中的主要容器吗？
- ✅ 你明白为什么每张图像都有唯一的 ID 吗？
- ✅ 你会如何描述这些 `plant-holder` div 的作用？

<strong>视觉检查</strong>: 在浏览器中打开 HTML 文件。你应该会看到：
- 简单的植物图像列表
- 排列成两列的图像
- 未经样式设置的简单布局

<strong>请记住</strong>: 在添加 CSS 样式之前，HTML 看起来就是这种朴素的样子!

添加这些标记后，植物就会显示在屏幕上，但页面还不够美观——这正是下一课中 CSS 要处理的内容! 目前，你已经打下了扎实的 HTML 基础，能够妥善组织内容并遵循无障碍访问最佳实践。

## 使用语义化 HTML 提升无障碍访问能力

语义化 HTML 指根据 HTML 元素的含义和用途来选择元素，而不是只看它们的外观。使用语义化标记时，你是在向浏览器、搜索引擎以及屏幕阅读器等辅助技术传达内容的结构和含义。

```mermaid
flowchart TD
    A[Need to add content?] --> B{What type?}
    B -->|Main heading| C["<h1>"]
    B -->|Subheading| D["<h2>, <h3>, etc."]
    B -->|Paragraph| E["<p>"]
    B -->|List| F["<ul>, <ol>"]
    B -->|Navigation| G["<nav>"]
    B -->|Article| H["<article>"]
    B -->|Section| I["<section>"]
    B -->|Generic container| J["<div>"]
    
    C --> K[Screen readers announce as main title]
    D --> L[Creates proper heading hierarchy]
    E --> M[Provides proper text spacing]
    F --> N[Enables list navigation shortcuts]
    G --> O[Identifies navigation landmarks]
    H --> P[Marks standalone content]
    I --> Q[Groups related content]
    J --> R[Use only when no semantic tag fits]
    
    style C fill:#4caf50
    style D fill:#4caf50
    style E fill:#4caf50
    style F fill:#4caf50
    style G fill:#2196f3
    style H fill:#2196f3
    style I fill:#2196f3
    style J fill:#ff9800
```

这种方法能让残障用户更容易访问你的网站，也能帮助搜索引擎更好地理解内容。这是现代 Web 开发的一项基本原则，能够为所有人带来更好的体验。

### 添加语义化页面标题

我们来为植物箱页面添加一个合适的标题。将这一行插入到起始 `<body>` 标签之后：

```html
<h1>My Terrarium</h1>
```

**语义化标记为何重要:**
- <strong>帮助</strong> 屏幕阅读器导航并理解页面结构
- <strong>提升</strong> 搜索引擎优化 (（SEO）) ，明确内容层级
- <strong>增强</strong> 视力障碍或认知差异用户的无障碍访问体验
- <strong>创造</strong> 在所有设备和平台上都更好的用户体验
- <strong>遵循</strong> 专业开发所需的 Web 标准和最佳实践

**语义化与非语义化选择示例:**

| 用途 | ✅ 语义化选择 | ❌ 非语义化选择 |
|---------|-------------------|------------------------|
| 主标题 | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| 导航 | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| 按钮 | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| 文章内容 | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 <strong>实际演示</strong>: 观看 [屏幕阅读器如何与网页交互](https://www.youtube.com/watch?v=OUDV1gqs9GA) ，了解语义化标记为何对无障碍访问至关重要。注意，恰当的 HTML 结构如何帮助用户高效地浏览页面。

## 创建植物箱容器

现在我们来为植物箱本身添加 HTML 结构——也就是最终用于摆放植物的玻璃容器。本节展示一个重要概念：HTML 提供结构，但如果没有 CSS 样式，这些元素暂时还不可见。

植物箱的标记使用了描述性类名，因此下一课中的 CSS 样式设置会直观易懂，也便于维护。

### 任务：添加植物箱结构

在最后一个 `</div>` 标签上方插入这段标记 (，位置在页面容器的结束标签之前):

```html
<div id="terrarium">
	<div class="jar-top"></div>
	<div class="jar-walls">
		<div class="jar-glossy-long"></div>
		<div class="jar-glossy-short"></div>
	</div>
	<div class="dirt"></div>
	<div class="jar-bottom"></div>
</div>
```

**了解此玻璃生态缸结构：**
- <strong>创建</strong>一个带有唯一 ID 的主玻璃生态缸容器，以便设置样式
- <strong>定义</strong>用于每个视觉组件（顶部、墙壁、泥土、底部）的独立元素
- <strong>包含</strong>用于玻璃反射效果的嵌套元素（光泽元素）
- <strong>使用</strong>能清楚表明每个元素用途的描述性类名
- <strong>为</strong> CSS 样式做好结构准备，从而创建玻璃生态缸的外观

> 🤔 **发现什么了吗？**：即使添加了此标记，你也看不到页面上有什么新内容！这完美地说明了 HTML 如何提供结构，而 CSS 如何提供外观。这些 `<div>` 元素确实存在，但尚未添加任何视觉样式——这将在下一课中介绍！

```mermaid
flowchart TD
    A[HTML Document] --> B[Document Head]
    A --> C[Document Body]
    B --> D[Title Element]
    B --> E[Meta Charset]
    B --> F[Meta Viewport]
    C --> G[Main Heading]
    C --> H[Page Container]
    H --> I[Left Container with 7 plants]
    H --> J[Right Container with 7 plants]
    H --> K[Terrarium Structure]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style H fill:#f3e5f5
```

### 🔄 <strong>教学检查</strong>
**掌握 HTML 结构**：继续学习前，请确保你能够：
- ✅ 解释 HTML 结构与视觉外观之间的区别
- ✅ 区分语义化与非语义化 HTML 元素
- ✅ 描述恰当的标记如何提升可访问性
- ✅ 识别完整的文档树结构

<strong>测试你的理解</strong>：尝试在禁用 JavaScript 并移除 CSS 的情况下，在浏览器中打开 HTML 文件。这会展示你创建的纯语义结构！

---

## GitHub Copilot Agent 挑战

使用 Agent 模式完成以下挑战：

<strong>说明：</strong>为植物护理指南部分创建语义化 HTML 结构，以便将其添加到玻璃生态缸项目中。

<strong>提示：</strong>创建一个语义化 HTML 部分，其中包含主标题“植物护理指南”、三个带有“浇水”“光照要求”和“土壤护理”标题的小节，每个小节都包含一段植物护理信息。使用恰当的语义化 HTML 标签，例如 `<section>`、`<h2>`、`<h3>` 和 `<p>`，以合理地组织内容。

在此了解更多关于 [Agent 模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 的信息。

## 探索 HTML 历史挑战

**了解 Web 的演变**

自 1990 年蒂姆·伯纳斯-李在 CERN 创建首个 Web 浏览器以来，HTML 经历了显著的发展。一些较旧的标签（例如 `<marquee>`）现已弃用，因为它们不符合现代可访问性标准和响应式设计原则。

**尝试以下实验：**
1. 暂时将你的 `<h1>` 标题放入 `<marquee>` 标签中：`<marquee><h1>My Terrarium</h1></marquee>`
2. 在浏览器中打开页面并观察滚动效果
3. 思考这个标签为何被弃用（提示：想想用户体验和可访问性）
4. 移除 `<marquee>` 标签并恢复为语义化标记

**思考题：**
- 滚动标题会如何影响有视觉障碍或对动态效果敏感的用户？
- 哪些现代 CSS 技术可以以更具可访问性的方式实现类似的视觉效果？
- 为什么使用当前的 Web 标准而不是已弃用的元素很重要？

进一步探索[过时和已弃用的 HTML 元素](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements)，了解 Web 标准如何不断演进以改善用户体验。


## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/16)

## 复习与自学

**深入学习 HTML 知识**

30 多年来，HTML 一直是 Web 的基础，从简单的文档标记语言发展成为用于构建交互式应用程序的成熟平台。了解这一演变过程有助于你理解现代 Web 标准，并做出更好的开发决策。

**推荐学习路径：**

1. **HTML 的历史与演变**
   - 研究从 HTML 1.0 到 HTML5 的发展历程
   - 探索某些标签被弃用的原因（可访问性、移动设备友好性、可维护性）
   - 了解新兴的 HTML 功能和提案

2. **深入学习语义化 HTML**
   - 学习完整的 [HTML5 语义化元素](https://developer.mozilla.org/docs/Web/HTML/Element) 列表
   - 练习判断何时使用 `<article>`、`<section>`、`<aside>` 和 `<main>`
   - 了解用于增强可访问性的 ARIA 属性

3. **现代 Web 开发**
   - 在 Microsoft Learn 上探索[构建响应式网站](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon)
   - 理解 HTML 如何与 CSS 和 JavaScript 集成
   - 了解 Web 性能和 SEO 最佳实践

**思考题：**
- 你发现了哪些已弃用的 HTML 标签？它们为何被移除？
- 未来版本正在提议哪些新的 HTML 功能？
- 语义化 HTML 如何助力 Web 可访问性和 SEO？

### ⚡ **接下来 5 分钟内可以做什么**
- [ ] 打开开发者工具（F12），检查你最喜欢的网站的 HTML 结构
- [ ] 使用基本标签创建一个简单的 HTML 文件：`<h1>`、`<p>` 和 `<img>`
- [ ] 使用 W3C HTML 验证器在线验证你的 HTML
- [ ] 尝试使用 `<!-- comment -->` 在 HTML 中添加注释

### 🎯 <strong>这一小时内可以完成的事</strong>
- [ ] 完成课后测验并复习语义化 HTML 概念
- [ ] 使用恰当的 HTML 结构构建一个介绍自己的简单网页
- [ ] 尝试使用不同级别的标题和文本格式标签
- [ ] 添加图片和链接，练习多媒体集成
- [ ] 研究你尚未尝试过的 HTML5 功能

### 📅 **你的一周 HTML 学习之旅**
- [ ] 使用语义化标记完成玻璃生态缸项目作业
- [ ] 使用 ARIA 标签和角色创建可访问的网页
- [ ] 练习使用各种输入类型创建表单
- [ ] 探索 HTML5 API，例如 localStorage 或地理定位
- [ ] 学习响应式 HTML 模式和移动优先设计
- [ ] 查看其他开发者的 HTML 代码，学习最佳实践

### 🌟 **你的一个月 Web 基础学习计划**
- [ ] 构建一个展示 HTML 技能的作品集网站
- [ ] 学习使用 Handlebars 等框架进行 HTML 模板开发
- [ ] 通过改进 HTML 文档为开源项目做贡献
- [ ] 掌握自定义元素等高级 HTML 概念
- [ ] 将 HTML 与 CSS 框架和 JavaScript 库集成
- [ ] 指导他人学习 HTML 基础知识

## 🎯 HTML 精通进度表

```mermaid
timeline
    title HTML Learning Progression
    
    section Foundation (5 minutes)
        Document Structure: DOCTYPE declaration
                         : HTML root element
                         : Head vs Body understanding
        
    section Metadata (10 minutes)
        Essential Meta Tags: Character encoding
                           : Viewport configuration
                           : Browser compatibility
        
    section Content Creation (15 minutes)
        Image Integration: Proper file paths
                         : Alt text importance
                         : Self-closing tags
        
    section Layout Organization (20 minutes)
        Container Strategy: Div elements for structure
                          : Class and ID naming
                          : Nested element hierarchy
        
    section Semantic Mastery (30 minutes)
        Meaningful Markup: Heading hierarchy
                         : Screen reader navigation
                         : Accessibility best practices
        
    section Advanced Concepts (1 hour)
        HTML5 Features: Modern semantic elements
                      : ARIA attributes
                      : Performance considerations
        
    section Professional Skills (1 week)
        Code Organization: File structure patterns
                         : Maintainable markup
                         : Team collaboration
        
    section Expert Level (1 month)
        Modern Web Standards: Progressive enhancement
                            : Cross-browser compatibility
                            : HTML specification updates
```

### 🛠️ HTML 工具包摘要

完成本课后，你现在已经掌握：
- <strong>文档结构</strong>：具备正确 DOCTYPE 的完整 HTML5 基础
- <strong>语义化标记</strong>：能够提升可访问性和 SEO 的有意义标签
- <strong>图像集成</strong>：正确的文件组织方式和替代文本实践
- <strong>布局容器</strong>：合理使用带有描述性类名的 div
- <strong>可访问性意识</strong>：了解屏幕阅读器导航
- <strong>现代标准</strong>：当前的 HTML5 实践以及对已弃用标签的了解
- <strong>项目基础</strong>：为 CSS 样式和 JavaScript 交互功能打下坚实基础

<strong>下一步</strong>：你的 HTML 结构已准备好进行 CSS 样式设计！你构建的语义化基础将使下一课更容易理解。


## 作业

[练习 HTML：构建博客模型](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->