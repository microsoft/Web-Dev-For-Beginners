# 制作太空游戏第 3 部分：添加移动

```mermaid
journey
    title Your Game Animation Journey
    section Movement Basics
      Understand motion principles: 3: Student
      Learn coordinate updates: 4: Student
      Implement basic movement: 4: Student
    section Player Controls
      Handle keyboard events: 4: Student
      Prevent default behaviors: 5: Student
      Create responsive controls: 5: Student
    section Game Systems
      Build game loop: 5: Student
      Manage object lifecycle: 5: Student
      Implement pub/sub pattern: 5: Student
```

想想你最喜欢的游戏——让它们引人入胜的，不只是漂亮的画面，还有万物的运动方式以及对你操作的响应。现在，你的太空游戏就像一幅精美的画作，但我们即将为它加入动作，让它活起来。

NASA 的工程师为阿波罗任务编写制导计算机程序时，也面临着类似的挑战：如何让航天器响应飞行员的输入，同时自动进行航向修正？今天我们将学习的原理与这些概念如出一辙——管理由玩家控制的移动，同时兼顾系统的自动行为。

本课将教你如何让宇宙飞船在屏幕上滑行、响应玩家指令，并实现平滑的移动模式。我们会把内容拆分成易于掌握的概念，让它们循序渐进、相互衔接。

课程结束时，玩家就能驾驶自己的英雄飞船在屏幕上移动，同时敌方飞船会在上方巡逻。更重要的是，你将了解游戏移动系统的核心原理。

```mermaid
mindmap
  root((Game Animation))
    Movement Types
      Player Controlled
      Automatic Motion
      Physics Based
      Scripted Paths
    Event Handling
      Keyboard Input
      Mouse Events
      Touch Controls
      Default Prevention
    Game Loop
      Update Logic
      Render Frame
      Clear Canvas
      Frame Rate Control
    Object Management
      Position Updates
      Collision Detection
      Lifecycle Management
      State Tracking
    Communication
      Pub/Sub Pattern
      Event Emitters
      Message Passing
      Loose Coupling
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/33)

## 了解游戏中的移动

物体开始移动时，游戏世界就鲜活起来了。从根本上说，这有两种实现方式：

- <strong>玩家控制的移动</strong>: 按下按键或点击鼠标时，某个物体就会移动。这是你与游戏世界之间的直接联系。
- <strong>自动移动</strong>: 游戏自行决定移动物体——比如敌方飞船需要在屏幕上巡逻，不管你是否正在操作。

让物体在电脑屏幕上移动，其实比你想象的简单。还记得数学课上学过的 x 和 y 坐标吗？我们要用的正是它们。伽利略在 1610 年追踪木星的卫星时，本质上做的也是同一件事——记录位置随时间的变化，从而了解运动规律。

让物体在屏幕上移动，就像制作翻页动画一样——你需要遵循以下三个简单步骤：

```mermaid
flowchart LR
    A["Frame N"] --> B["Update Positions"]
    B --> C["Clear Canvas"]
    C --> D["Draw Objects"]
    D --> E["Frame N+1"]
    E --> F{Continue?}
    F -->|Yes| B
    F -->|No| G["Game Over"]
    
    subgraph "Animation Cycle"
        H["1. Calculate new positions"]
        I["2. Erase previous frame"]
        J["3. Render new frame"]
    end
    
    style B fill:#e1f5fe
    style C fill:#ffebee
    style D fill:#e8f5e8
```

1. <strong>更新位置</strong> – 更改物体应处的位置 (比如向右移动 5 个像素)
2. <strong>擦除旧帧</strong> – 清除屏幕，避免到处留下重影
3. <strong>绘制新帧</strong> – 将物体放到新位置

只要足够快地重复这些步骤，瞬间! 你就能实现平滑的移动，让玩家感觉自然。

代码中可以这样实现：

```javascript
// Set the hero's location
hero.x += 5;
// Clear the rectangle that hosts the hero
ctx.clearRect(0, 0, canvas.width, canvas.height);
// Redraw the game background and hero
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = "black";
ctx.drawImage(heroImg, hero.x, hero.y);
```

**这段代码的作用:**
- <strong>将</strong> 英雄的 x 坐标增加 5 个像素，使其水平移动
- <strong>清除</strong> 整个画布区域，以移除上一帧
- <strong>将</strong> 画布填充为黑色背景
- <strong>在</strong> 新位置重新绘制英雄图像

✅ 你能想到为什么每秒多次重绘英雄可能会增加性能开销吗？请阅读 [这种模式的替代方案](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).

## 处理键盘事件

这里要将玩家输入与游戏动作联系起来。有人按下空格键发射激光，或按下方向键躲避小行星时，游戏需要检测并响应这些输入。

键盘事件发生在 window 级别，也就是说，整个浏览器窗口都会监听按键。另一方面，鼠标点击可以关联到特定元素， (例如点击按钮)。对于我们的太空游戏，我们将专注于键盘控制，因为它能带来经典的街机体验。

这让我想起 19 世纪的电报操作员，他们必须把摩斯电码输入转换成有意义的信息——我们在做类似的事，把按键转换成游戏指令。

要处理事件，你需要使用 window 的 `addEventListener()` 方法，并向其提供两个输入参数。第一个参数是事件名称，例如 `keyup`。第二个参数是事件发生时要调用的函数。

示例如下：

```javascript
window.addEventListener('keyup', (evt) => {
  // evt.key = string representation of the key
  if (evt.key === 'ArrowUp') {
    // do something
  }
});
```

**这段代码的作用:**
- <strong>监听</strong> 整个窗口中的键盘事件
- <strong>获取</strong> 事件对象，其中包含有关按下了哪个按键的信息
- <strong>检查</strong> 按下的按键是否与特定按键匹配 (本例中是向上箭头键)
- <strong>执行</strong> 满足条件时运行代码

对于键盘事件，可以通过事件对象中的两个属性查看按下了哪个按键：

- `key` - 这是按下按键的字符串表示，例如 `'ArrowUp'`
- `keyCode` - 这是按下按键的数字表示，例如 `37`，对应于 `ArrowLeft`

✅ 键盘事件处理在游戏开发之外也很有用。你能想到这种技术还有哪些用途吗？

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant EventSystem
    participant GameLogic
    participant Hero
    
    User->>Browser: Presses ArrowUp key
    Browser->>EventSystem: keydown event
    EventSystem->>EventSystem: preventDefault()
    EventSystem->>GameLogic: emit('KEY_EVENT_UP')
    GameLogic->>Hero: hero.y -= 5
    Hero->>Hero: Update position
    
    Note over Browser,GameLogic: Event flow prevents browser defaults
    Note over GameLogic,Hero: Pub/sub pattern enables clean communication
```

### 特殊按键：请注意!

某些按键具有内置的浏览器行为，可能会干扰游戏。方向键会滚动页面，空格键会向下跳转——当玩家试图驾驶宇宙飞船时，你肯定不希望发生这些情况。

我们可以阻止这些默认行为，让游戏来处理输入。这类似于早期的计算机程序员重写系统中断以实现自定义行为——只不过我们是在浏览器层面进行操作。方法如下：

```javascript
const onKeyDown = function (e) {
  console.log(e.keyCode);
  switch (e.keyCode) {
    case 37:
    case 39:
    case 38:
    case 40: // Arrow keys
    case 32:
      e.preventDefault();
      break; // Space
    default:
      break; // do not block other keys
  }
};

window.addEventListener('keydown', onKeyDown);
```

**了解这段阻止默认行为的代码:**
- <strong>检查</strong> 可能导致不必要浏览器行为的特定按键代码
- <strong>阻止</strong> 方向键和空格键触发浏览器的默认操作
- <strong>允许</strong> 其他按键正常工作
- <strong>使用</strong> `e.preventDefault()` 来停止浏览器的内置行为

### 🔄 <strong>学习进度检查</strong>
<strong>事件处理理解情况</strong>: 在学习自动移动之前，请确保你能够：
- ✅ 解释 `keydown` 事件与 `keyup` 事件之间的区别
- ✅ 理解为什么要阻止浏览器的默认行为
- ✅ 描述事件监听器如何将用户输入与游戏逻辑联系起来
- ✅ 确定哪些按键可能会干扰游戏控制

<strong>快速自测</strong>: 如果不阻止方向键的默认行为，会发生什么？
*答案：浏览器会滚动页面，干扰游戏中的移动*

<strong>事件系统架构</strong>: 现在你已经了解：
- **在 window 级别监听**: 在浏览器层面捕获事件
- <strong>事件对象属性</strong>: `key` 字符串与 `keyCode` 数字
- <strong>阻止默认行为</strong>: 停止不需要的浏览器行为
- <strong>条件逻辑</strong>: 响应特定的按键组合

## 游戏驱动的移动

接下来我们来聊聊不需要玩家输入就会移动的物体。想想在屏幕上巡航的敌舰、沿直线飞行的子弹，或是在背景中飘动的云朵。这种自动移动能让游戏世界充满生气，即使没人操作控制器也是如此。

我们使用 JavaScript 内置的计时器，以固定间隔更新位置。这与摆钟的工作原理类似——通过规律的机制触发稳定、定时的动作。实现起来很简单：

```javascript
const id = setInterval(() => {
  // Move the enemy on the y axis
  enemy.y += 10;
}, 100);
```

**这段移动代码的作用:**
- <strong>创建</strong> 每 100 毫秒运行一次的计时器
- <strong>更新</strong> 每次将敌人的 y 坐标增加 10 个像素
- <strong>保存</strong> 间隔 ID，以便在需要时停止计时器
- <strong>让</strong> 敌人在屏幕上自动向下移动

## 游戏循环

下面这个概念将所有内容串联起来——游戏循环。如果把游戏比作电影，游戏循环就像电影放映机，一帧接一帧地快速播放，让一切看起来都在平滑移动。

每个游戏都会在后台运行一个这样的循环。它是一个函数，会更新所有游戏对象、重绘屏幕，并持续重复这一过程。它会追踪你的英雄、所有敌人、飞行中的激光，以及整个游戏状态。

这让我想起早期的电影动画师，例如沃尔特·迪士尼，他们必须逐帧重绘角色，才能营造出运动的错觉。我们做的也是同一件事，只不过用的是代码，而不是铅笔。

游戏循环通常可以用代码表示如下：

```mermaid
flowchart TD
    A["Start Game Loop"] --> B["Clear Canvas"]
    B --> C["Fill Background"]
    C --> D["Update Game Objects"]
    D --> E["Draw Hero"]
    E --> F["Draw Enemies"]
    F --> G["Draw UI Elements"]
    G --> H["Wait for Next Frame"]
    H --> I{Game Running?}
    I -->|Yes| B
    I -->|No| J["End Game"]
    
    subgraph "Frame Rate Control"
        K["60 FPS = 16.67ms"]
        L["30 FPS = 33.33ms"]
        M["10 FPS = 100ms"]
    end
    
    style B fill:#ffebee
    style D fill:#e1f5fe
    style E fill:#e8f5e8
    style F fill:#e8f5e8
```

```javascript
const gameLoopId = setInterval(() => {
  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawHero();
    drawEnemies();
    drawStaticObjects();
  }
  gameLoop();
}, 200);
```

**了解游戏循环的结构:**
- <strong>清除</strong> 整个画布，以移除上一帧
- <strong>填充</strong> 纯色背景
- <strong>绘制</strong> 处于当前位置的所有游戏对象
- <strong>每隔</strong> 200 毫秒重复这一过程，以实现平滑动画
- <strong>通过控制时间间隔来管理</strong> 帧速率

## 继续制作太空游戏

现在，我们要为你之前制作的静态场景添加移动效果。我们将把它从一张截图变成可交互的体验。我们会一步一步地完成，确保每个部分都建立在前一个部分的基础上。

获取上一课结束时的代码 (或者从 [Part II- starter](../../../../6-space-game/3-moving-elements-around/your-work) 文件夹中的代码开始，以便从头开始).

**今天要构建的内容:**
- <strong>英雄控制</strong>: 使用方向键驾驶宇宙飞船在屏幕上移动
- <strong>敌人移动</strong>: 这些外星飞船将开始推进

让我们开始实现这些功能。

## 建议步骤

找到为你创建的文件，它们位于 `your-work` 子文件夹中。该文件夹应包含以下内容：

```bash
-| assets
  -| enemyShip.png
  -| player.png
-| index.html
-| app.js
-| package.json
```

在 `your-work` 文件夹中输入以下命令来启动项目：

```bash
cd your-work
npm start
```

**此命令的作用:**
- <strong>切换</strong> 到项目目录
- <strong>在地址</strong> 上启动 HTTP 服务器 `http://localhost:5000`
- <strong>提供</strong> 游戏文件，以便你在浏览器中进行测试

以上命令会在地址 `http://localhost:5000`上启动 HTTP 服务器。打开浏览器并输入该地址；此时应该能看到英雄和所有敌人，但它们还不会移动。!

### 添加代码

1. <strong>添加专用对象</strong> 用于 `hero`, `enemy` 和 `game object`。它们应该具有 `x` 和 `y` 属性。如果需要复习，请重新查看 [继承与组合的介绍](../1-introduction/README.md) 。

   <em>提示</em> `game object` 应该是包含 `x` 和 `y` 属性，并能够将自身绘制到画布上的那个类。

   > <strong>提示</strong>: 首先添加一个新的 `GameObject` 类，并按下面所示定义它的构造函数，然后将它绘制到画布上：

    ```javascript
    class GameObject {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.dead = false;
        this.type = "";
        this.width = 0;
        this.height = 0;
        this.img = undefined;
      }
    
      draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
      }
    }
    ```

    **了解这个基类:**
    - <strong>定义</strong> 所有游戏对象共有的属性 (位置、尺寸、图像)
    - <strong>包含</strong> 一个 `dead` 标志，用于追踪是否应该移除该对象
    - <strong>提供</strong> 一个 `draw()` 方法，用于在画布上渲染对象
    - <strong>为</strong> 所有属性设置默认值，子类可以覆盖这些值

    ```mermaid
    classDiagram
        class GameObject {
            +x: number
            +y: number
            +dead: boolean
            +type: string
            +width: number
            +height: number
            +img: Image
            +draw(ctx)
        }
        
        class Hero {
            +speed: number
            +type: "Hero"
            +width: 98
            +height: 75
        }
        
        class Enemy {
            +type: "Enemy"
            +width: 98
            +height: 50
            +setInterval()
        }
        
        GameObject <|-- Hero
        GameObject <|-- Enemy
        
        class EventEmitter {
            +listeners: object
            +on(message, listener)
            +emit(message, payload)
        }
    ```

    现在，继承这个 `GameObject` 来创建 `Hero` 和 `Enemy`:
    
    ```javascript
    class Hero extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 75;
        this.type = "Hero";
        this.speed = 5;
      }
    }
    ```

    ```javascript
    class Enemy extends GameObject {
      constructor(x, y) {
        super(x, y);
        this.width = 98;
        this.height = 50;
        this.type = "Enemy";
        const id = setInterval(() => {
          if (this.y < canvas.height - this.height) {
            this.y += 5;
          } else {
            console.log('Stopped at', this.y);
            clearInterval(id);
          }
        }, 300);
      }
    }
    ```

    **这些类中的关键概念:**
    - <strong>从</strong> 继承 `GameObject` 并使用 `extends` 关键字
    - <strong>调用</strong> 父类构造函数，并传入 `super(x, y)`
    - <strong>为每种对象类型设置</strong> 特定的尺寸和属性
    - <strong>实现</strong> 使用自动移动敌人 `setInterval()`

2. <strong>添加键盘事件处理程序</strong> 以处理按键导航 (让英雄向上移动/向下和向左移动/向右移动)

   <em>记住</em> 这是一个笛卡尔坐标系，左上角为 `0,0`。另外，记得添加代码来阻止 <em>默认行为</em>

   > <strong>提示</strong>: 创建你的 `onKeyDown` 函数并将其关联到 window：

   ```javascript
   const onKeyDown = function (e) {
     console.log(e.keyCode);
     // Add the code from the lesson above to stop default behavior
     switch (e.keyCode) {
       case 37:
       case 39:
       case 38:
       case 40: // Arrow keys
       case 32:
         e.preventDefault();
         break; // Space
       default:
         break; // do not block other keys
     }
   };

   window.addEventListener("keydown", onKeyDown);
   ```
    
   **这个事件处理程序的作用:**
   - <strong>监听</strong> 整个窗口中的 keydown 事件
   - <strong>记录</strong> 按键代码，帮助你调试当前按下的是哪些按键
   - <strong>阻止</strong> 方向键和空格键触发浏览器的默认行为
   - <strong>允许</strong> 其他按键正常工作
   
   现在查看浏览器控制台，观察记录下来的按键。 

3. <strong>实现</strong> 该 [发布-订阅模式](../README.md)，这样在完成接下来的部分时，代码就能保持整洁。

   发布-订阅模式通过将事件检测与事件处理分离，帮助你组织代码。这样可以让代码更加模块化，也更容易维护。

   要完成最后这部分，你可以：

   1. <strong>添加一个事件监听器</strong> 到 window 上：

       ```javascript
       window.addEventListener("keyup", (evt) => {
         if (evt.key === "ArrowUp") {
           eventEmitter.emit(Messages.KEY_EVENT_UP);
         } else if (evt.key === "ArrowDown") {
           eventEmitter.emit(Messages.KEY_EVENT_DOWN);
         } else if (evt.key === "ArrowLeft") {
           eventEmitter.emit(Messages.KEY_EVENT_LEFT);
         } else if (evt.key === "ArrowRight") {
           eventEmitter.emit(Messages.KEY_EVENT_RIGHT);
         }
       });
       ```

   **这个事件系统的作用:**
   - <strong>检测</strong> 键盘输入，并将其转换为自定义游戏事件
   - <strong>分离</strong> 输入检测与游戏逻辑
   - <strong>使</strong> 你可以轻松地在之后更改控制方式，而不影响游戏代码
   - <strong>允许</strong> 多个系统响应同一输入

   ```mermaid
   flowchart TD
       A["Keyboard Input"] --> B["Window Event Listener"]
       B --> C["Event Emitter"]
       C --> D["KEY_EVENT_UP"]
       C --> E["KEY_EVENT_DOWN"]
       C --> F["KEY_EVENT_LEFT"]
       C --> G["KEY_EVENT_RIGHT"]
       
       D --> H["Hero Movement"]
       D --> I["Sound System"]
       D --> J["Visual Effects"]
       
       E --> H
       F --> H
       G --> H
       
       style A fill:#e1f5fe
       style C fill:#e8f5e8
       style H fill:#fff3e0
   ```

   2. **创建一个 EventEmitter 类** 以发布和订阅消息：

       ```javascript
       class EventEmitter {
         constructor() {
           this.listeners = {};
         }
       
         on(message, listener) {
           if (!this.listeners[message]) {
             this.listeners[message] = [];
           }
           this.listeners[message].push(listener);
         }

         emit(message, payload = null) {
           if (this.listeners[message]) {
             this.listeners[message].forEach(listener => listener(message, payload));
           }
         }
       }
       ```

   3. <strong>添加常量</strong> 并设置 EventEmitter：

       ```javascript
       const Messages = {
         KEY_EVENT_UP: "KEY_EVENT_UP",
         KEY_EVENT_DOWN: "KEY_EVENT_DOWN",
         KEY_EVENT_LEFT: "KEY_EVENT_LEFT",
         KEY_EVENT_RIGHT: "KEY_EVENT_RIGHT",
       };
       
       let heroImg, 
           enemyImg, 
           laserImg,
           canvas, ctx, 
           gameObjects = [], 
           hero, 
           eventEmitter = new EventEmitter();
       ```

   **了解设置:**
   - <strong>定义</strong> 消息常量，以避免拼写错误并简化重构
   - <strong>声明</strong> 用于图像、画布上下文和游戏状态的变量
   - <strong>创建</strong> 用于发布/订阅系统的全局事件发射器
   - <strong>初始化</strong> 用于保存所有游戏对象的数组

   4. <strong>初始化游戏</strong>

       ```javascript
       function initGame() {
         gameObjects = [];
         createEnemies();
         createHero();
       
         eventEmitter.on(Messages.KEY_EVENT_UP, () => {
           hero.y -= 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_DOWN, () => {
           hero.y += 5;
         });
       
         eventEmitter.on(Messages.KEY_EVENT_LEFT, () => {
           hero.x -= 5;
         });

         eventEmitter.on(Messages.KEY_EVENT_RIGHT, () => {
           hero.x += 5;
         });
       }
       ```

4. <strong>设置游戏循环</strong>

   重构 `window.onload` 函数，以初始化游戏并以合适的间隔设置游戏循环。你还将添加一束激光：

    ```javascript
    window.onload = async () => {
      canvas = document.getElementById("canvas");
      ctx = canvas.getContext("2d");
      heroImg = await loadTexture("assets/player.png");
      enemyImg = await loadTexture("assets/enemyShip.png");
      laserImg = await loadTexture("assets/laserRed.png");
    
      initGame();
      const gameLoopId = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawGameObjects(ctx);
      }, 100);
    };
    ```

   **了解游戏设置:**
   - <strong>等待</strong> 页面完全加载后再启动
   - <strong>获取</strong> 画布元素及其 2D 渲染上下文
   - <strong>加载</strong> 使用异步方式加载所有图像资源 `await`
   - <strong>启动</strong> 让游戏循环以 100 毫秒的间隔运行 (10 FPS)
   - <strong>清除</strong> 并在每一帧重新绘制整个屏幕

5. <strong>添加代码</strong> 让敌人按一定间隔移动

    重构 `createEnemies()` 函数，以创建敌人并将其推入新的 gameObjects 类：

    ```javascript
    function createEnemies() {
      const MONSTER_TOTAL = 5;
      const MONSTER_WIDTH = MONSTER_TOTAL * 98;
      const START_X = (canvas.width - MONSTER_WIDTH) / 2;
      const STOP_X = START_X + MONSTER_WIDTH;
    
      for (let x = START_X; x < STOP_X; x += 98) {
        for (let y = 0; y < 50 * 5; y += 50) {
          const enemy = new Enemy(x, y);
          enemy.img = enemyImg;
          gameObjects.push(enemy);
        }
      }
    }
    ```

    **敌人创建函数的作用:**
    - <strong>计算</strong> 位置，使敌人在屏幕上居中
    - <strong>创建</strong> 使用嵌套循环生成敌人网格
    - <strong>将</strong> 敌人图像分配给每个敌人对象
    - <strong>添加</strong> 每个敌人到全局游戏对象数组中
    
    and add a `createHero()` function to do a similar process for the hero.
    
    ```javascript
    function createHero() {
      hero = new Hero(
        canvas.width / 2 - 45,
        canvas.height - canvas.height / 4
      );
      hero.img = heroImg;
      gameObjects.push(hero);
    }
    ```

    **英雄创建函数的作用:**
    - <strong>将</strong> 英雄放置在屏幕底部中央
    - <strong>将</strong> 英雄图像分配给英雄对象
    - <strong>添加</strong> 英雄到游戏对象数组中，以便进行渲染

    and finally, add a `drawGameObjects()` function to start the drawing:

    ```javascript
    function drawGameObjects(ctx) {
      gameObjects.forEach(go => go.draw(ctx));
    }
    ```

    **了解绘制函数:**
    - <strong>遍历</strong> 数组中的所有游戏对象
    - <strong>调用</strong> 对象上的 `draw()` 方法
    - <strong>传递</strong> 画布上下文，以便对象能够自行渲染

    **🔄 Pedagogical Check-in**
    **Complete Game System Understanding**: Verify your mastery of the entire architecture:
    - ✅ How does inheritance allow Hero and Enemy to share common GameObject properties?
    - ✅ Why does the pub/sub pattern make your code more maintainable?
    - ✅ What role does the game loop play in creating smooth animation?
    - ✅ How do event listeners connect user input to game object behavior?

    **System Integration**: Your game now demonstrates:
    - **Object-Oriented Design**: Base classes with specialized inheritance
    - **Event-Driven Architecture**: Pub/sub pattern for loose coupling
    - **Animation Framework**: Game loop with consistent frame updates
    - **Input Handling**: Keyboard events with default prevention
    - **Asset Management**: Image loading and sprite rendering

    **Professional Patterns**: You've implemented:
    - **Separation of Concerns**: Input, logic, and rendering separated
    - **Polymorphism**: All game objects share common drawing interface
    - **Message Passing**: Clean communication between components
    - **Resource Management**: Efficient sprite and animation handling

    Your enemies should start advancing on your hero spaceship!

---

## GitHub Copilot Agent 挑战 🚀

这里有一个能让你的游戏更加完善的挑战：添加边界和流畅的控制。目前，你的英雄可以飞出屏幕，而且移动可能会感觉卡顿。

**你的任务:** 通过实现屏幕边界和流畅移动，让你的宇宙飞船显得更加真实。这类似于 NASA 的飞行控制系统，能够防止航天器超出安全运行参数。

**需要构建的内容:** 创建一个系统，让你的英雄飞船保持在屏幕内，并让控制手感更加流畅。玩家按住方向键时，飞船应连续滑行，而不是分步移动。可以考虑在飞船到达屏幕边界时添加视觉反馈——例如，用微妙的效果提示游戏区域的边缘。

详细了解 [智能体模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 。

## 🚀 挑战

随着项目不断发展，代码组织会变得越来越重要。你可能已经注意到，文件中混杂着函数、变量和类，变得越来越臃肿。这让我想起了负责整理阿波罗任务代码的工程师：他们必须创建清晰、易维护的系统，以便多个团队能够同时开展工作。

**你的任务:**
像软件架构师一样思考。你会如何组织代码，以便六个月后 (或队友) 能够理解其中发生了什么？即使目前所有内容仍放在一个文件中，你也可以让代码结构更加清晰：

- <strong>将相关函数</strong> 归类在一起，并使用清晰的注释标题
- <strong>分离关注点</strong> - 将游戏逻辑与渲染分开
- <strong>使用一致的命名</strong> 约定来命名变量和函数
- <strong>创建模块</strong> 或命名空间，以组织游戏的不同部分
- <strong>添加文档</strong> 说明每个主要部分的用途

**思考问题:**
- 重新查看代码时，哪些部分最难理解？
- 你可以如何组织代码，让其他人更容易参与开发？
- 如果你想添加强化道具或不同类型的敌人等新功能，会发生什么？

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/34)

## 复习与自主学习

我们一直在从头开始构建所有内容，这对学习来说非常棒。不过，这里有个小秘密——有一些很棒的 JavaScript 框架可以帮你完成许多繁重的工作。熟悉我们讲过的基础知识后，值得 [探索一下有哪些选择](https://github.com/collections/javascript-game-engines).

可以把框架想象成一个配备齐全的工具箱，而不是每件工具都要自己动手制作。它们不仅能解决我们讨论过的许多代码组织难题，还能提供一些需要你花数周时间才能自行构建的功能。

**值得探索的内容:**
- 游戏引擎如何组织代码——它们使用的巧妙模式会让你惊叹不已
- 让 Canvas 游戏运行极其流畅的性能技巧  
- 能让代码更简洁、更易维护的现代 JavaScript 特性
- 管理游戏对象及其关系的不同方法

## 🎯 游戏动画精通路线图

```mermaid
timeline
    title Game Animation & Interaction Learning Progression
    
    section Movement Fundamentals (20 minutes)
        Animation Principles: Frame-based animation
                            : Position updates
                            : Coordinate systems
                            : Smooth movement
        
    section Event Systems (25 minutes)
        User Input: Keyboard event handling
                  : Default behavior prevention
                  : Event object properties
                  : Window-level listening
        
    section Game Architecture (30 minutes)
        Object Design: Inheritance patterns
                     : Base class creation
                     : Specialized behaviors
                     : Polymorphic interfaces
        
    section Communication Patterns (35 minutes)
        Pub/Sub Implementation: Event emitters
                              : Message constants
                              : Loose coupling
                              : System integration
        
    section Game Loop Mastery (40 minutes)
        Real-time Systems: Frame rate control
                         : Update/render cycle
                         : State management
                         : Performance optimization
        
    section Advanced Techniques (45 minutes)
        Professional Features: Collision detection
                             : Physics simulation
                             : State machines
                             : Component systems
        
    section Game Engine Concepts (1 week)
        Framework Understanding: Entity-component systems
                               : Scene graphs
                               : Asset pipelines
                               : Performance profiling
        
    section Production Skills (1 month)
        Professional Development: Code organization
                                : Team collaboration
                                : Testing strategies
                                : Deployment optimization
```

### 🛠️ 游戏开发工具包总结

完成本课后，你已经掌握了：
- <strong>动画原理</strong>: 基于帧的移动和平滑过渡
- <strong>事件驱动编程</strong>: 通过恰当的事件管理处理键盘输入
- <strong>面向对象设计</strong>: 继承层次结构和多态接口
- <strong>通信模式</strong>: 发布//订阅架构，让代码更易维护
- <strong>游戏循环架构</strong>: 实时更新和渲染循环
- <strong>输入系统</strong>: 通过阻止默认行为来映射用户控制
- <strong>资源管理</strong>: 精灵图加载和高效渲染技术

### ⚡ **接下来 5 分钟内可以做什么**
- [ ] 打开浏览器控制台并尝试 `addEventListener('keydown', console.log)` 查看键盘事件
- [ ] 创建一个简单的 div 元素，并使用方向键移动它
- [ ] 尝试使用 `setInterval` 实现连续移动
- [ ] 尝试使用 preventDefault() 阻止默认行为 `event.preventDefault()`

### 🎯 <strong>这一小时内可以完成的事</strong>
- [ ] 完成课后测验并理解事件驱动编程
- [ ] 构建可通过完整键盘控制移动的英雄飞船
- [ ] 实现流畅的敌人移动模式
- [ ] 添加边界，防止游戏对象移出屏幕
- [ ] 在游戏对象之间实现基本的碰撞检测

### 📅 <strong>为期一周的动画之旅</strong>
- [ ] 完成完整的太空游戏，并完善移动和交互效果
- [ ] 添加曲线、加速度和物理效果等高级移动模式
- [ ] 实现平滑过渡和缓动函数
- [ ] 创建粒子效果和视觉反馈系统
- [ ] 优化游戏性能，实现流畅的 60fps 游戏体验
- [ ] 添加移动端触控操作和响应式设计

### 🌟 <strong>为期一个月的交互开发之旅</strong>
- [ ] 使用高级动画系统构建复杂的交互式应用
- [ ] 学习 GSAP 等动画库，或创建自己的动画引擎
- [ ] 参与开源游戏开发和动画项目
- [ ] 掌握图形密集型应用的性能优化
- [ ] 创建有关游戏开发和动画的教育内容
- [ ] 构建展示高级交互编程技能的作品集

<strong>实际应用</strong>: 你的游戏动画技能可以直接应用于：
- **交互式 Web 应用**: 动态仪表板和实时界面
- <strong>数据可视化</strong>: 动画图表和交互式图形
- <strong>教育软件</strong>: 交互式模拟和学习工具
- <strong>移动开发</strong>: 触控游戏和手势处理
- <strong>桌面应用</strong>: 带有流畅动画的 Electron 应用
- **Web 动画**: CSS 和 JavaScript 动画库

<strong>获得的专业技能</strong>: 现在你可以：
- <strong>设计架构</strong> 能够随复杂度增长而扩展的事件驱动系统
- <strong>实现</strong> 基于数学原理的流畅动画
- <strong>使用浏览器开发者工具调试</strong> 复杂的交互系统
- <strong>优化</strong> 游戏在不同设备和浏览器上的性能
- <strong>设计</strong> 基于成熟模式、易于维护的代码结构

<strong>已掌握的游戏开发概念</strong>:
- <strong>帧率管理</strong>: 理解 FPS 和计时控制
- <strong>输入处理</strong>: 跨平台键盘和事件系统
- <strong>对象生命周期</strong>: 创建、更新和销毁模式
- <strong>状态同步</strong>: 确保游戏状态在各帧之间保持一致
- <strong>事件架构</strong>: 游戏系统之间的解耦通信

<strong>更进一步</strong>: 你已经准备好添加碰撞检测、计分系统、音效，或探索 Phaser、Three.js 等现代游戏框架了!

🌟 <strong>成就解锁</strong>: 你已使用专业架构模式构建了完整的交互式游戏系统!

## 作业

[为代码添加注释](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->