# 构建太空游戏第 2 部分：在 Canvas 上绘制英雄和怪物

```mermaid
journey
    title Your Canvas Graphics Journey
    section Foundation
      Understand Canvas API: 3: Student
      Learn coordinate system: 4: Student
      Draw basic shapes: 4: Student
    section Image Handling
      Load game assets: 4: Student
      Handle async loading: 5: Student
      Position sprites: 5: Student
    section Game Rendering
      Create game screen: 5: Student
      Build formations: 5: Student
      Optimize performance: 4: Student
```

Canvas API 是 Web 开发中最强大的功能之一，可以直接在浏览器中创建动态、交互式图形。在本课中，我们将把空白的 HTML `<canvas>` 元素变成一个充满英雄和怪物的游戏世界。可以把 Canvas 想象成你的数字画板，让代码化为视觉内容。

我们将在上一课所学内容的基础上，深入探讨视觉方面。你将学习如何加载和显示游戏精灵、精确放置元素，并为太空游戏创建视觉基础。这将弥合静态网页与动态交互体验之间的差距。

学完本课后，你将拥有一个完整的游戏场景，其中英雄飞船位置正确，敌人编队也已准备好投入战斗。你将了解现代游戏如何在浏览器中渲染图形，并掌握创建交互式视觉体验的技能。让我们一起探索 Canvas 图形，让你的太空游戏栩栩如生!

```mermaid
mindmap
  root((Canvas Graphics))
    Canvas Element
      HTML5 Feature
      2D Context
      Coordinate System
      Pixel Control
    Drawing Operations
      Basic Shapes
      Text Rendering
      Image Display
      Path Drawing
    Asset Management
      Image Loading
      Async Operations
      Error Handling
      Performance
    Game Rendering
      Sprite Positioning
      Formation Layout
      Scene Composition
      Frame Updates
    Visual Effects
      Colors & Styles
      Transformations
      Animations
      Layering
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/31)

## Canvas

那么，这个 `<canvas>` 元素究竟是什么？它是 HTML5 提供的解决方案，可在 Web 浏览器中创建动态图形和动画。与静态的普通图片或视频不同，Canvas 让你能够控制屏幕上显示的每个像素。因此，它非常适合用于游戏、数据可视化和交互式艺术。你可以把它想象成一个可编程的绘图表面，JavaScript 就是你的画笔。

默认情况下，Canvas 元素在页面上看起来像一个空白的透明矩形。但它的潜力就在这里! 当你使用 JavaScript 绘制形状、加载图片、创建动画并让内容响应用户交互时，它的真正威力才会显现。这类似于 20 世纪 60 年代贝尔实验室的早期计算机图形先驱们必须为每个像素编程，才能制作出最早的数字动画。

✅ 阅读 [关于 Canvas API 的更多信息](https://developer.mozilla.org/docs/Web/API/Canvas_API) ，请参阅 MDN。

下面是在页面正文中通常的声明方式：

```html
<canvas id="myCanvas" width="200" height="100"></canvas>
```

**这段代码的作用如下:**
- <strong>设置</strong> 该 `id` 属性，以便在 JavaScript 中引用这个特定的 Canvas 元素
- <strong>定义</strong> 以像素为单位的 `width` ，用于控制 Canvas 的水平尺寸
- <strong>设定</strong> 以像素为单位的 `height` ，用于确定 Canvas 的垂直尺寸

## 绘制简单几何图形

现在你已经了解了 Canvas 元素，接下来看看如何实际在上面绘图! Canvas 使用的坐标系可能会让你想起数学课上的内容，但计算机图形学有一个重要的不同之处。

Canvas 使用笛卡尔坐标，以 x 轴 (表示水平方向，) 以 y 轴 (表示垂直方向，) 来定位你绘制的所有内容。但关键区别在于：与数学课上的坐标系不同，原点 `(0,0)` 位于左上角，x 值向右递增，y 值向下递增。这种做法源自早期的计算机显示器：电子束从上向下扫描，因此左上角自然成为起点。

```mermaid
quadrantChart
    title Canvas Coordinate System
    x-axis Left --> Right
    y-axis Top --> Bottom
    quadrant-1 Quadrant 1
    quadrant-2 Quadrant 2  
    quadrant-3 Quadrant 3
    quadrant-4 Quadrant 4
    
    Origin Point: [0.1, 0.1]
    Hero Center: [0.5, 0.8]
    Enemy Formation: [0.3, 0.2]
    Power-up: [0.7, 0.6]
    UI Elements: [0.9, 0.1]
```

![Canvas 网格](../../../../translated_images/zh-CN/canvas_grid.5f209da785ded492.webp)
> 图片来源： [MDN](https://developer.mozilla.org/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes)

要在 Canvas 元素上绘图，需要遵循构成所有 Canvas 图形基础的同一个三步流程。练习几次后，你就会熟能生巧：

```mermaid
flowchart LR
    A[HTML Canvas Element] --> B[Get Canvas Reference]
    B --> C[Get 2D Context]
    C --> D[Drawing Operations]
    
    D --> E[Draw Shapes]
    D --> F[Draw Text]
    D --> G[Draw Images]
    D --> H[Apply Styles]
    
    E --> I[Render to Screen]
    F --> I
    G --> I
    H --> I
    
    style A fill:#e1f5fe
    style C fill:#e8f5e8
    style I fill:#fff3e0
```

1. <strong>获取对</strong> DOM 中 Canvas 元素的引用， (就像获取其他 HTML 元素一样)
2. **获取 2D 渲染上下文** ——它提供所有绘图方法
3. **开始绘图!** 使用上下文内置的方法创建图形

代码如下：

```javascript
// Step 1: Get the canvas element
const canvas = document.getElementById("myCanvas");

// Step 2: Get the 2D rendering context
const ctx = canvas.getContext("2d");

// Step 3: Set fill color and draw a rectangle
ctx.fillStyle = 'red';
ctx.fillRect(0, 0, 200, 200); // x, y, width, height
```

**我们逐步拆解一下:**
- 我们 <strong>获取</strong> Canvas 元素，并通过它的 ID 将其存入变量
- 我们 <strong>获取</strong> 2D 渲染上下文——这就是包含各种绘图方法的工具箱
- 我们 <strong>告诉</strong> Canvas，我们要使用红色填充内容，方法是设置 `fillStyle` 属性
- 我们 <strong>绘制</strong> 一个从左上角开始的矩形， (0,0) 宽和高都是 200 像素

✅ Canvas API 主要用于绘制二维图形，但你也可以在网站上绘制三维元素；为此，你可以使用 [WebGL API](https://developer.mozilla.org/docs/Web/API/WebGL_API).

使用 Canvas API 可以绘制各种内容，例如：

- <strong>几何图形</strong>, 我们已经演示了如何绘制矩形，但你还可以绘制许多其他图形。
- <strong>文本</strong>, 你可以使用任意字体和颜色绘制文本。
- <strong>图片</strong>, 你可以根据图片资源绘制图片，例如 .jpg 或 .png 文件。

✅ 试试看! 你已经知道如何绘制矩形了，能在页面上绘制一个圆吗？看看 CodePen 上一些有趣的 Canvas 绘图。这里有一个 [特别令人惊艳的示例](https://codepen.io/dissimulate/pen/KrAwx).

### 🔄 <strong>学习检查</strong>
**Canvas 基础知识理解**: 开始加载图片之前，请确认你能够：
- ✅ 说明 Canvas 坐标系与数学坐标系有何不同
- ✅ 理解 Canvas 绘图操作的三步流程
- ✅ 说出 2D 渲染上下文提供的功能
- ✅ 说明 fillStyle 和 fillRect 如何配合使用

<strong>快速自测</strong>: 如何在位置 (100, 50) 绘制一个蓝色圆形，半径为 25？
```javascript
ctx.fillStyle = 'blue';
ctx.beginPath();
ctx.arc(100, 50, 25, 0, 2 * Math.PI);
ctx.fill();
```

**你现在已经了解的 Canvas 绘图方法**:
- **fillRect()**: 绘制填充矩形
- **fillStyle**: 设置颜色和图案
- **beginPath()**: 开始新的绘图路径
- **arc()**: 创建圆形和曲线

## 加载并绘制图片资源

绘制基本图形有助于入门，但大多数游戏都需要实际的图片! 精灵、背景和纹理赋予了游戏视觉魅力。在 Canvas 上加载和显示图片的方式不同于绘制几何图形，但只要理解了流程，就很简单。

我们需要创建一个 `Image` 对象，加载图片文件 (这是异步进行的，也就是说在“后台”加载)，然后在图片准备就绪后将其绘制到 Canvas 上。这种方式可以确保图片正确显示，同时在加载期间不会阻塞应用程序。

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Img as Image Object
    participant Server as File Server
    participant Canvas as Canvas Context
    
    JS->>Img: new Image()
    JS->>Img: Set src property
    Img->>Server: Request image file
    Server->>Img: Return image data
    Img->>JS: Trigger onload event
    JS->>Canvas: drawImage(img, x, y)
    Canvas->>Canvas: Render to screen
    
    Note over JS,Canvas: Async loading prevents UI blocking
```

### 基本图片加载

```javascript
const img = new Image();
img.src = 'path/to/my/image.png';
img.onload = () => {
  // Image loaded and ready to be used
  console.log('Image loaded successfully!');
};
```

**这段代码的作用如下:**
- 我们 <strong>创建</strong> 一个全新的 Image 对象，用来保存精灵或纹理
- 我们 <strong>告知</strong> 它要加载哪个图片文件，方法是设置源路径
- 我们 <strong>监听</strong> 加载事件，以便准确知道图片何时可以使用

### 更好的图片加载方式

下面是一种更稳健的图片加载处理方式，也是专业开发者常用的方法。我们会使用基于 Promise 的函数封装图片加载过程——这种方式在 JavaScript Promise 于 ES6 中成为标准后广为流行，能让代码更有条理，并妥善处理错误：

```javascript
function loadAsset(path) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = path;
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${path}`));
    };
  });
}

// Modern usage with async/await
async function initializeGame() {
  try {
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');
    // Images are now ready to use
  } catch (error) {
    console.error('Failed to load game assets:', error);
  }
}
```

**这里我们做了什么:**
- <strong>将</strong> 所有图片加载逻辑封装在 Promise 中，以便更好地进行处理
- <strong>添加了</strong> 错误处理机制，让我们能在出错时得到明确提示
- <strong>使用了</strong> 现代的 async/await 语法，因为它读起来简洁得多
- <strong>加入了</strong> try/catch 代码块，以妥善处理加载过程中的各种问题

图片加载完成后，将它们绘制到 Canvas 上其实很简单：

```javascript
async function renderGameScreen() {
  try {
    // Load game assets
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');

    // Get canvas and context
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");

    // Draw images to specific positions
    ctx.drawImage(heroImg, canvas.width / 2, canvas.height / 2);
    ctx.drawImage(monsterImg, 0, 0);
  } catch (error) {
    console.error('Failed to render game screen:', error);
  }
}
```

**我们逐步来看:**
- 我们 <strong>在后台加载</strong> 英雄和怪物的图片，并使用 await 等待
- 我们 <strong>获取</strong> Canvas 元素，并取得所需的 2D 渲染上下文
- 我们 <strong>定位</strong> 英雄图片，通过简单的坐标计算将其放在正中央
- 我们 <strong>放置</strong> 怪物图片到左上角，作为敌人编队的起点
- 我们 <strong>捕获</strong> 加载或渲染过程中可能发生的任何错误

```mermaid
flowchart TD
    A[Load Assets] --> B{All Images Loaded?}
    B -->|No| C[Show Loading]
    B -->|Yes| D[Get Canvas Context]
    C --> B
    D --> E[Clear Screen]
    E --> F[Draw Background]
    F --> G[Draw Enemy Formation]
    G --> H[Draw Hero Ship]
    H --> I[Apply Visual Effects]
    I --> J[Render Frame]
    
    subgraph "Rendering Pipeline"
        K[Asset Management]
        L[Scene Composition]
        M[Drawing Operations]
        N[Frame Output]
    end
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style I fill:#fff3e0
```

## 现在开始构建你的游戏

现在，我们将整合所有内容，为你的太空游戏创建视觉基础。你已经扎实掌握了 Canvas 基础知识和图片加载技巧，因此这个实践环节将引导你构建一个完整的游戏画面，并正确放置精灵。

### 要构建的内容

你将构建一个包含 Canvas 元素的网页。它应显示一个黑色画面 `1024*768`。我们为你提供了两张图片：

- 英雄飞船

   ![英雄飞船](../../../../translated_images/zh-CN/player.dd24c1afa8c71e9b.webp)

- 5*5 个怪物

   ![怪物飞船](../../../../translated_images/zh-CN/enemyShip.5df2a822c16650c2.webp)

### 开始开发的建议步骤

找到为你创建的起始文件，它们位于 `your-work` 子文件夹中。你的项目结构应包含：

```bash
your-work/
├── assets/
│   ├── enemyShip.png
│   └── player.png
├── index.html
├── app.js
└── package.json
```

**项目文件说明:**
- <strong>游戏精灵</strong> 存放在 `assets/` 文件夹中，方便统一管理
- **主 HTML 文件** 用于设置 Canvas 元素并做好各项准备
- **一个 JavaScript 文件** 你将在其中编写游戏渲染逻辑
- **一个 package.json 文件** 用于启动开发服务器，以便在本地测试

在 Visual Studio Code 中打开此文件夹，开始开发。安装 [Node.js](https://nodejs.org/en/download) （如果尚未安装）；其中包含 `npm`.

前往 `your-work` 文件夹，启动开发服务器：

```bash
cd your-work
npm start
```

**这个命令能完成不少实用的工作:**
- <strong>启动</strong> 本地服务器，地址为 `http://localhost:5000` 以便你测试游戏
- <strong>正确提供</strong> 所有文件，确保浏览器能够正常加载
- <strong>监视</strong> 文件变更，方便你顺畅地进行开发
- <strong>提供</strong> 专业的开发环境，供你测试所有内容

> 💡 <strong>注意</strong>: 浏览器最初会显示空白页面——这是正常现象! 添加代码后，刷新浏览器即可查看更改。这种迭代式开发方式类似于 NASA 构建阿波罗制导计算机的过程——先测试每个组件，再将其整合到更大的系统中。

### 添加代码

在 `your-work/app.js` 中添加所需代码，完成以下任务：

1. **绘制黑色背景的 Canvas**
   > 💡 <strong>操作方法</strong>: 找到 `/app.js` 中的 TODO，并添加两行代码。将 `ctx.fillStyle` 设为黑色，然后使用 `ctx.fillRect()` 从 (0,0) 开始，并使用 Canvas 的尺寸。很简单!

2. <strong>加载游戏纹理</strong>
   > 💡 <strong>操作方法</strong>: 使用 `await loadAsset()` 加载玩家和敌人的图片。将它们存入变量，以便后续使用。请记住——只有实际绘制后，它们才会显示出来!

3. <strong>在底部中央位置绘制英雄飞船</strong>
   > 💡 <strong>操作方法</strong>: 使用 `ctx.drawImage()` 定位英雄。对于 x 坐标，可以使用 `canvas.width / 2 - 45` 让它居中；对于 y 坐标，使用 `canvas.height - canvas.height / 4` 将它放在底部区域。

4. **绘制 5×5 敌方飞船编队**
   > 💡 <strong>操作方法</strong>: 找到 `createEnemies` 函数，并设置嵌套循环。你需要计算间距和位置，不过别担心——我会准确地告诉你该怎么做!

首先，设置常量，确保敌人编队布局正确：

```javascript
const ENEMY_TOTAL = 5;
const ENEMY_SPACING = 98;
const FORMATION_WIDTH = ENEMY_TOTAL * ENEMY_SPACING;
const START_X = (canvas.width - FORMATION_WIDTH) / 2;
const STOP_X = START_X + FORMATION_WIDTH;
```

**我们来看看这些常量的作用:**
- 我们 <strong>设置</strong> 每行和每列 5 个敌人 (组成一个漂亮的 5×5 网格)
- 我们 <strong>定义</strong> 敌人之间的间距，避免它们看起来过于拥挤
- 我们 <strong>计算</strong> 整个编队的宽度
- 我们 <strong>确定</strong> 起始和结束位置，让编队看起来居中

```mermaid
flowchart LR
    A["Canvas Width: 1024px"] --> B["Formation Width: 490px"]
    B --> C["Start X: 267px"]
    C --> D["Enemy Spacing: 98px"]
    
    subgraph "5x5 Enemy Formation"
        E["Row 1: Y=0"]
        F["Row 2: Y=50"]
        G["Row 3: Y=100"]
        H["Row 4: Y=150"]
        I["Row 5: Y=200"]
    end
    
    subgraph "Column Spacing"
        J["Col 1: X=267"]
        K["Col 2: X=365"]
        L["Col 3: X=463"]
        M["Col 4: X=561"]
        N["Col 5: X=659"]
    end
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
```

接下来，创建嵌套循环来绘制敌人编队：

```javascript
for (let x = START_X; x < STOP_X; x += ENEMY_SPACING) {
  for (let y = 0; y < 50 * 5; y += 50) {
    ctx.drawImage(enemyImg, x, y);
  }
}
```

**这个嵌套循环的作用如下:**
- 外层循环 **从左向右移动，** 遍历整个编队
- 内层循环 <strong>从上向下</strong> 运行，形成整齐的行
- 我们 <strong>绘制</strong> 每个敌方精灵，并将其放在计算出的准确 x、y 坐标处
- 所有内容都保持 **间距均匀，** 看起来专业而整齐

### 🔄 <strong>学习检查</strong>
<strong>掌握游戏渲染</strong>: 确认你理解了完整的渲染系统：
- ✅ 异步图片加载如何避免游戏启动时阻塞 UI？
- ✅ 为什么要使用常量计算敌人编队的位置，而不是把数值直接写死？
- ✅ 2D 渲染上下文在绘图操作中起什么作用？
- ✅ 嵌套循环如何创建整齐的精灵编队？

<strong>性能注意事项</strong>: 现在，你的游戏展示了以下内容：
- <strong>高效的资源加载</strong>: 基于 Promise 的图片管理
- <strong>有条理的渲染</strong>: 结构化的绘图操作
- <strong>数学定位</strong>: 计算得出的精灵位置
- <strong>错误处理</strong>: 妥善处理运行失败

<strong>视觉编程概念</strong>: 你已经学会了：
- <strong>坐标系</strong>: 将数学计算转换为屏幕位置
- <strong>精灵管理</strong>: 加载和显示游戏图形
- <strong>阵型算法</strong>：用于有序布局的数学模式
- <strong>异步操作</strong>：实现流畅用户体验的现代 JavaScript

## 结果

最终效果应如下所示：

![黑色屏幕上有一艘英雄飞船和 5*5 个怪物](../../../../translated_images/zh-CN/partI-solution.36c53b48c9ffae2a.webp)

## 解决方案

请先尝试自己解决，但如果遇到困难，可以查看[解决方案](../../../../6-space-game/2-drawing-to-canvas/solution/app.js)

---

## GitHub Copilot 智能体挑战 🚀

使用智能体模式完成以下挑战：

<strong>描述：</strong>运用你学到的 Canvas API 技术，为你的太空游戏画布增添视觉效果和交互元素。

<strong>提示：</strong>创建一个名为 `enhanced-canvas.html` 的新文件，其中包含一个画布，显示背景中闪烁的星星、英雄飞船上脉动的生命值栏，以及缓慢向下移动的敌舰。编写 JavaScript 代码，使用随机位置和不透明度绘制闪烁的星星，实现一个会根据生命值等级改变颜色（绿色 > 黄色 > 红色）的生命值栏，并让敌舰以不同速度向屏幕下方移动。

在此了解有关[智能体模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode)的更多信息。

## 🚀 挑战

你已经学习了使用专注于 2D 的 Canvas API 进行绘图；看看 [WebGL API](https://developer.mozilla.org/docs/Web/API/WebGL_API)，并尝试绘制一个 3D 对象。

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/32)

## 复习与自学

通过[阅读相关内容](https://developer.mozilla.org/docs/Web/API/Canvas_API)，进一步了解 Canvas API。

### ⚡ **接下来 5 分钟可以做什么**
- [ ] 打开浏览器控制台，使用 `document.createElement('canvas')` 创建一个 canvas 元素
- [ ] 尝试在画布上下文中使用 `fillRect()` 绘制一个矩形
- [ ] 使用 `fillStyle` 属性尝试不同的颜色
- [ ] 使用 `arc()` 方法绘制一个简单的圆形

### 🎯 <strong>这一小时内可以完成的事</strong>
- [ ] 完成课后测验并理解画布基础知识
- [ ] 创建一个包含多种形状和颜色的画布绘图应用
- [ ] 为你的游戏实现图像加载和精灵渲染
- [ ] 构建一个让对象在画布上移动的简单动画
- [ ] 练习画布变换，例如缩放、旋转和平移

### 📅 <strong>你的画布学习周计划</strong>
- [ ] 完成太空游戏，并为其添加精美图形和精灵动画
- [ ] 掌握渐变、图案和合成等高级画布技术
- [ ] 使用画布创建用于数据呈现的交互式可视化
- [ ] 学习画布优化技术，以实现流畅的性能
- [ ] 使用各种工具构建绘图或绘画应用
- [ ] 探索创意编程模式，并使用画布创作生成艺术

### 🌟 <strong>一个月内精通图形编程</strong>
- [ ] 使用 Canvas 2D 和 WebGL 构建复杂的视觉应用
- [ ] 学习图形编程概念和着色器基础知识
- [ ] 为开源图形库和可视化工具做贡献
- [ ] 掌握图形密集型应用的性能优化
- [ ] 创建有关画布编程和计算机图形学的教育内容
- [ ] 成为图形编程专家，帮助他人创造视觉体验

## 🎯 画布图形编程精通之路

```mermaid
timeline
    title Canvas API Learning Progression
    
    section Canvas Fundamentals (15 minutes)
        Basic Operations: Element reference
                        : 2D context access
                        : Coordinate system
                        : Simple shape drawing
        
    section Drawing Techniques (20 minutes)
        Graphics Primitives: Rectangles and circles
                           : Colors and styles
                           : Text rendering
                           : Path operations
        
    section Image Handling (25 minutes)
        Asset Management: Image object creation
                        : Async loading patterns
                        : Error handling
                        : Performance optimization
        
    section Game Graphics (30 minutes)
        Sprite Rendering: Positioning algorithms
                        : Formation calculations
                        : Scene composition
                        : Frame rendering
        
    section Advanced Techniques (40 minutes)
        Visual Effects: Transformations
                      : Animations
                      : Layering
                      : State management
        
    section Performance (35 minutes)
        Optimization: Efficient drawing
                    : Memory management
                    : Frame rate control
                    : Asset caching
        
    section Professional Skills (1 week)
        Production Graphics: WebGL integration
                           : Canvas libraries
                           : Game engines
                           : Cross-platform considerations
        
    section Advanced Graphics (1 month)
        Specialized Applications: Data visualization
                                : Interactive art
                                : Real-time effects
                                : 3D graphics
```

### 🛠️ 画布图形工具包总结

完成本课程后，你现在已经掌握了：
- **Canvas API 精通**：全面理解 2D 图形编程
- <strong>坐标数学</strong>：精确定位和布局算法
- <strong>资源管理</strong>：专业的图像加载和错误处理
- <strong>渲染管线</strong>：结构化的场景合成方法
- <strong>游戏图形</strong>：精灵定位和阵型计算
- <strong>异步编程</strong>：实现流畅性能的现代 JavaScript 模式
- <strong>可视化编程</strong>：将数学概念转换为屏幕图形

<strong>现实应用</strong>：你的 Canvas 技能可直接应用于：
- <strong>数据可视化</strong>：图表、曲线图和交互式仪表板
- <strong>游戏开发</strong>：2D 游戏、模拟和交互式体验
- <strong>数字艺术</strong>：创意编程和生成艺术项目
- **UI/UX 设计**：自定义图形和交互元素
- <strong>教育软件</strong>：可视化学习工具和模拟程序
- **Web 应用**：动态图形和实时可视化

<strong>获得的专业技能</strong>：你现在可以：
- <strong>构建</strong>无需外部库的自定义图形解决方案
- <strong>优化</strong>渲染性能，提供流畅的用户体验
- 使用浏览器开发者工具<strong>调试</strong>复杂的视觉问题
- <strong>设计</strong>基于数学原理的可扩展图形系统
- <strong>集成</strong>Canvas 图形与现代 Web 应用框架

**你已掌握的 Canvas API 方法**：
- <strong>元素管理</strong>：getElementById、getContext
- <strong>绘图操作</strong>：fillRect、drawImage、fillStyle
- <strong>资源加载</strong>：Image 对象、Promise 模式
- <strong>数学定位</strong>：坐标计算、阵型算法

<strong>更进一步</strong>：你已经准备好添加动画、用户交互、碰撞检测，或探索 WebGL 来实现 3D 图形！

🌟 <strong>成就解锁</strong>：你已运用基础 Canvas API 技术构建了一个完整的游戏渲染系统！

## 作业

[体验 Canvas API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->