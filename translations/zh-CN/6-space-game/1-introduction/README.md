# 构建太空游戏（第 1 部分）：简介

```mermaid
journey
    title Your Game Development Journey
    section Foundation
      Learn game architecture: 3: Student
      Understand inheritance: 4: Student
      Explore composition: 4: Student
    section Communication
      Build pub/sub system: 4: Student
      Design event flow: 5: Student
      Connect components: 5: Student
    section Application
      Create game objects: 5: Student
      Implement patterns: 5: Student
      Plan game structure: 5: Student
```

![展示游戏玩法的太空游戏动画](../../../../6-space-game/images/pewpew.gif)

就像 NASA 的任务控制中心会在太空发射期间协调多个系统一样，我们也将构建一款太空游戏，展示程序的不同部分如何无缝协作。在创建一个真正可以玩的游戏的同时，你还将学习适用于任何软件项目的基本编程概念。

我们将探索两种组织代码的基本方法：继承和组合。这些不仅仅是学术概念——从电子游戏到银行系统，各种系统都在使用这些模式。我们还将实现一个名为 pub/sub 的通信系统，它的工作方式类似于航天器使用的通信网络，让不同组件能够共享信息，而不会相互产生依赖。

完成本系列后，你将了解如何构建能够扩展和演进的应用程序——无论你开发的是游戏、Web 应用程序还是其他软件系统。

```mermaid
mindmap
  root((Game Architecture))
    Object Organization
      Inheritance
      Composition
      Class Hierarchies
      Behavior Mixing
    Communication Patterns
      Pub/Sub System
      Event Emitters
      Message Passing
      Loose Coupling
    Game Objects
      Properties (x, y)
      Behaviors (move, collide)
      Lifecycle Management
      State Management
    Design Patterns
      Factory Functions
      Observer Pattern
      Component System
      Event-Driven Architecture
    Scalability
      Modular Design
      Maintainable Code
      Testing Strategies
      Performance Optimization
```

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/29)

## 游戏开发中的继承与组合

随着项目变得越来越复杂，代码组织也变得至关重要。如果没有恰当的结构，原本简单的脚本也会变得难以维护——这就像阿波罗任务需要协调数千个组件一样。

我们将探索两种组织代码的基本方法：继承和组合。每种方法都有各自的优势，了解两者有助于你在不同情境下选择合适的方法。我们将通过太空游戏演示这些概念，其中英雄、敌人、强化道具和其他对象必须高效互动。

✅ 有史以来最著名的编程书籍之一，讲的就是 [设计模式](https://en.wikipedia.org/wiki/Design_Patterns).

在任何游戏中，都有 `game objects` ——这些交互元素构成了游戏世界。英雄、敌人、强化道具和视觉特效都是游戏对象。每个对象都位于屏幕上的特定坐标，使用 `x` 和 `y` 值表示，类似于在坐标平面上标记点。

尽管外观各不相同，这些对象通常都具有一些基本行为：

- <strong>它们存在于某个位置</strong> ——每个对象都有 x 和 y 坐标，游戏据此确定绘制位置
- <strong>许多对象可以四处移动</strong> ——英雄奔跑、敌人追逐、子弹在屏幕上飞射
- <strong>它们都有生命周期</strong> ——有些对象会一直存在，另一些则会 (例如爆炸效果) 短暂出现后消失
- <strong>它们会对事物做出反应</strong> ——物体碰撞时会发生反应、强化道具会被收集、生命值条会更新

✅ 想想《吃豆人》这样的游戏。你能在游戏中找出上面列出的四种对象类型吗？

```mermaid
classDiagram
    class GameObject {
        +x: number
        +y: number
        +type: string
        +exists_somewhere()
    }
    
    class MovableObject {
        +moveTo(x, y)
        +can_move_around()
    }
    
    class TemporaryObject {
        +lifespan: number
        +has_lifespan()
    }
    
    class InteractiveObject {
        +onCollision()
        +reacts_to_stuff()
    }
    
    GameObject <|-- MovableObject
    GameObject <|-- TemporaryObject
    GameObject <|-- InteractiveObject
    
    MovableObject <|-- Hero
    MovableObject <|-- Enemy
    MovableObject <|-- Bullet
    
    TemporaryObject <|-- PowerUp
    TemporaryObject <|-- Explosion
    
    InteractiveObject <|-- Collectible
    InteractiveObject <|-- Obstacle
```

### 通过代码表达行为

了解游戏对象共有的行为后，我们来看看如何在 JavaScript 中实现这些行为。你可以通过附加到类或单个对象上的方法来表达对象行为，并且有多种实现方式可供选择。

<strong>基于类的方法</strong>

类和继承为组织游戏对象提供了结构化的方法。就像卡尔·林奈建立的分类系统一样，你可以从一个包含通用属性的基类开始，然后创建继承这些基础属性并添加特定功能的专用类。

✅ 继承是一个值得理解的重要概念。你可以在 [MDN 的继承文章中](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain).

进一步了解。下面介绍如何使用类和继承来实现游戏对象：

```javascript
// Step 1: Create the base GameObject class
class GameObject {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
  }
}
```

**我们来逐步分析一下:**
- 我们创建了一个所有游戏对象都可以使用的基本模板
- 构造函数会保存对象的位置 (`x`, `y`) 以及对象的类型
- 这将成为所有游戏对象的基础

```javascript
// Step 2: Add movement capability through inheritance
class Movable extends GameObject {
  constructor(x, y, type) {
    super(x, y, type); // Call parent constructor
  }

  // Add the ability to move to a new position
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
}
```

**在上面的代码中，我们:**
- <strong>扩展了</strong> GameObject 类，添加了移动功能
- <strong>调用了</strong> 父类构造函数，使用 `super()` 初始化继承的属性
- <strong>添加了</strong> 一个 `moveTo()` 用于更新对象位置的方法

```javascript
// Step 3: Create specific game object types
class Hero extends Movable {
  constructor(x, y) {
    super(x, y, 'Hero'); // Set type automatically
  }
}

class Tree extends GameObject {
  constructor(x, y) {
    super(x, y, 'Tree'); // Trees don't need movement
  }
}

// Step 4: Use your game objects
const hero = new Hero(0, 0);
hero.moveTo(5, 5); // Hero can move!

const tree = new Tree(10, 15);
// tree.moveTo() would cause an error - trees can't move
```

**理解这些概念:**
- <strong>创建</strong> 继承相应行为的专用对象类型
- <strong>展示</strong> 继承如何支持有选择地添加功能
- <strong>说明</strong> 英雄可以移动，而树木保持静止
- <strong>阐明</strong> 类层次结构如何避免不恰当的操作

✅ 花几分钟重新设想一下《吃豆人》中的英雄 (例如 Inky、Pinky 或 Blinky) 以及它在 JavaScript 中会如何编写。 

<strong>组合方法</strong>

组合遵循模块化设计理念，类似于工程师使用可互换组件设计航天器。它不是从父类继承，而是将特定行为组合起来，创建出恰好具备所需功能的对象。这种方法不受僵化层次结构的限制，因而更加灵活。

```javascript
// Step 1: Create base behavior objects
const gameObject = {
  x: 0,
  y: 0,
  type: ''
};

const movable = {
  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }
};
```

**以下是这段代码的作用:**
- <strong>定义</strong> 一个基础 `gameObject` 包含位置和类型属性
- <strong>创建</strong> 一个独立的 `movable` 带有移动功能的行为对象
- <strong>分离</strong> 关注点，让位置数据和移动逻辑彼此独立

```javascript
// Step 2: Compose objects by combining behaviors
const movableObject = { ...gameObject, ...movable };

// Step 3: Create factory functions for different object types
function createHero(x, y) {
  return {
    ...movableObject,
    x,
    y,
    type: 'Hero'
  };
}

function createStatic(x, y, type) {
  return {
    ...gameObject,
    x,
    y,
    type
  };
}
```

**在上面的代码中，我们:**
- <strong>通过展开语法组合了</strong> 基础对象属性和移动行为
- <strong>创建了</strong> 用于返回自定义对象的工厂函数
- <strong>实现了</strong> 不依赖僵化类层次结构的灵活对象创建
- <strong>允许</strong> 对象恰好拥有所需的行为

```javascript
// Step 4: Create and use your composed objects
const hero = createHero(10, 10);
hero.moveTo(5, 5); // Works perfectly!

const tree = createStatic(0, 0, 'Tree');
// tree.moveTo() is undefined - no movement behavior was composed
```

**要点:**
- <strong>通过混合行为而非继承来组合</strong> 对象
- <strong>提供</strong> 比僵化继承层次结构更高的灵活性
- <strong>允许</strong> 对象恰好具备所需的功能
- <strong>使用</strong> 现代 JavaScript 展开语法，简洁地组合对象

**应该选择哪种模式?**

```mermaid
quadrantChart
    title Code Organization Patterns
    x-axis Simple --> Complex
    y-axis Rigid --> Flexible
    quadrant-1 Advanced Composition
    quadrant-2 Hybrid Approaches
    quadrant-3 Basic Inheritance
    quadrant-4 Modern Composition
    
    Class Inheritance: [0.3, 0.2]
    Interface Implementation: [0.6, 0.4]
    Mixin Patterns: [0.7, 0.7]
    Pure Composition: [0.8, 0.9]
    Factory Functions: [0.5, 0.8]
    Prototype Chain: [0.4, 0.3]
```

> 💡 <strong>专业提示</strong>: 在现代 JavaScript 开发中，两种模式都有用武之地。类适用于定义明确的层次结构，而当你需要最大的灵活性时，组合则更有优势。
> 
**以下是两种方法各自适用的情况:**
- <strong>选择</strong> 在存在明确的“是一个”关系时使用继承 (Hero <em>是一个</em> 可移动对象)
- <strong>选择</strong> 在需要“具有”关系时使用组合 (Hero <em>具有</em> 移动能力)
- <strong>考虑</strong> 团队偏好和项目需求
- <strong>记住</strong> 你可以在同一个应用程序中混合使用这两种方法

### 🔄 <strong>教学检查</strong>
<strong>理解对象组织</strong>: 在学习通信模式之前，请确认你能够：
- ✅ 解释继承与组合的区别
- ✅ 判断何时使用类，何时使用工厂函数
- ✅ 了解继承中 `super()` 关键字的作用
- ✅ 认识到每种方法对游戏开发的好处

<strong>快速自测</strong>: 如何创建一个既能移动又会飞的 Flying Enemy？
- <strong>继承方法</strong>: `class FlyingEnemy extends Movable`
- <strong>组合方法</strong>: `{ ...movable, ...flyable, ...gameObject }`

<strong>现实世界中的应用</strong>: 这些模式随处可见：
- **React 组件**: 属性 (组合) 与类继承
- <strong>游戏引擎</strong>: 实体-组件系统使用组合
- <strong>移动应用</strong>: UI 框架通常采用继承层次结构

## 通信模式：Pub/Sub 系统

随着应用程序日趋复杂，管理组件之间的通信也会变得棘手。发布-订阅模式 (pub/sub) 借助类似无线电广播的原理解决了这个问题——一个发射器可以向多个接收器发送信号，而无需知道谁在收听。

想想英雄受到伤害时会发生什么：生命值条更新、音效播放、视觉反馈出现。英雄对象不必与这些系统直接耦合，pub/sub 就能让英雄广播一条“受到伤害”的消息。任何需要做出响应的系统都可以订阅这类消息，并据此采取行动。

✅ **Pub/Sub** 是“发布-订阅”的缩写

```mermaid
flowchart TD
    A[Hero Takes Damage] --> B[Publish: HERO_DAMAGED]
    B --> C[Event System]
    
    C --> D[Health Bar Subscriber]
    C --> E[Sound System Subscriber]
    C --> F[Visual Effects Subscriber]
    C --> G[Achievement System Subscriber]
    
    D --> H[Update Health Display]
    E --> I[Play Damage Sound]
    F --> J[Show Red Flash]
    G --> K[Check Survival Achievements]
    
    style A fill:#ffebee
    style B fill:#e1f5fe
    style C fill:#e8f5e8
    style H fill:#fff3e0
    style I fill:#fff3e0
    style J fill:#fff3e0
    style K fill:#fff3e0
```

### 了解 Pub/Sub 架构

pub/sub 模式让应用程序的不同部分保持松散耦合，这意味着它们可以协同工作，而无需直接依赖彼此。这种分离让代码更易于维护、测试和修改。

**pub/sub 中的关键角色:**
- <strong>消息</strong> ——简单的文本标签，例如 `'PLAYER_SCORED'` ，用于描述发生了什么 (以及任何附加信息)
- <strong>发布者</strong> ——发出“发生了某事!”消息、通知所有收听者的对象
- <strong>订阅者</strong> ——表示“我关心这个事件”并在事件发生时做出响应的对象
- <strong>事件系统</strong> ——确保消息送达正确监听者的中间层

### 构建事件系统

我们来创建一个简单而强大的事件系统，演示这些概念：

```javascript
// Step 1: Create the EventEmitter class
class EventEmitter {
  constructor() {
    this.listeners = {}; // Store all event listeners
  }
  
  // Register a listener for a specific message type
  on(message, listener) {
    if (!this.listeners[message]) {
      this.listeners[message] = [];
    }
    this.listeners[message].push(listener);
  }
  
  // Send a message to all registered listeners
  emit(message, payload = null) {
    if (this.listeners[message]) {
      this.listeners[message].forEach(listener => {
        listener(message, payload);
      });
    }
  }
}
```

**这段代码的执行过程:**
- <strong>创建</strong> 一个使用简单类实现的中央事件管理系统
- <strong>将</strong> 监听器存储在一个按消息类型组织的对象中
- <strong>使用</strong> 方法注册 `on()` 新的监听器
- <strong>通过</strong> 向所有感兴趣的监听器广播消息 `emit()`
- <strong>支持</strong> 可选的数据载荷，用于传递相关信息

### 整合应用：实际示例

好了，来看看实际效果! 我们将构建一个简单的移动系统，展示 pub/sub 如何实现简洁而灵活的通信：

```javascript
// Step 1: Define your message types
const Messages = {
  HERO_MOVE_LEFT: 'HERO_MOVE_LEFT',
  HERO_MOVE_RIGHT: 'HERO_MOVE_RIGHT',
  ENEMY_SPOTTED: 'ENEMY_SPOTTED'
};

// Step 2: Create your event system and game objects
const eventEmitter = new EventEmitter();
const hero = createHero(0, 0);
```

**以下是这段代码的作用:**
- <strong>定义</strong> 一个常量对象，避免消息名称拼写错误
- <strong>创建</strong> 一个用于处理所有通信的事件发射器实例
- <strong>将</strong> 英雄对象初始化在起始位置

```javascript
// Step 3: Set up event listeners (subscribers)
eventEmitter.on(Messages.HERO_MOVE_LEFT, () => {
  hero.moveTo(hero.x - 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});

eventEmitter.on(Messages.HERO_MOVE_RIGHT, () => {
  hero.moveTo(hero.x + 5, hero.y);
  console.log(`Hero moved to position: ${hero.x}, ${hero.y}`);
});
```

**在上面的代码中，我们:**
- <strong>注册了</strong> 响应移动消息的事件监听器
- <strong>根据移动方向更新了</strong> 英雄的位置
- <strong>添加了</strong> 用于跟踪英雄位置变化的控制台日志
- <strong>分离了</strong> 移动逻辑和输入处理

```javascript
// Step 4: Connect keyboard input to events (publishers)
window.addEventListener('keydown', (event) => {
  switch(event.key) {
    case 'ArrowLeft':
      eventEmitter.emit(Messages.HERO_MOVE_LEFT);
      break;
    case 'ArrowRight':
      eventEmitter.emit(Messages.HERO_MOVE_RIGHT);
      break;
  }
});
```

**理解这些概念:**
- <strong>将</strong> 键盘输入与游戏事件连接起来，同时避免紧密耦合
- <strong>使</strong> 输入系统能够间接地与游戏对象通信
- <strong>允许</strong> 多个系统响应同一键盘事件
- <strong>让</strong> 更改按键绑定或添加新的输入方式变得简单

```mermaid
sequenceDiagram
    participant User
    participant Keyboard
    participant EventEmitter
    participant Hero
    participant SoundSystem
    participant Camera
    
    User->>Keyboard: Presses ArrowLeft
    Keyboard->>EventEmitter: emit('HERO_MOVE_LEFT')
    EventEmitter->>Hero: Move left 5 pixels
    EventEmitter->>SoundSystem: Play footstep sound
    EventEmitter->>Camera: Follow hero
    
    Hero->>Hero: Update position
    SoundSystem->>SoundSystem: Play audio
    Camera->>Camera: Adjust viewport
```

> 💡 <strong>专业提示</strong>: 这种模式的妙处在于灵活性! 只需添加更多事件监听器，就可以轻松加入音效、屏幕震动或粒子特效——无需修改现有的键盘或移动代码。
> 
**这种方法的优点如下:**
- 添加新功能会变得非常简单——只需监听你关心的事件
- 多个对象可以响应同一事件，互不干扰
- 测试会简单得多，因为每个部分都能独立工作
- 出了问题时，你能准确知道该去哪里查找

### 为什么 Pub/Sub 能有效扩展

pub/sub 模式在应用程序变得越来越复杂时依然简单易用。无论是管理数十个敌人、动态更新 UI，还是处理音效系统，该模式都能应对规模增长，而无需修改架构。新功能可以集成到现有事件系统中，而不影响已有功能。

> ⚠️ <strong>常见错误</strong>: 不要过早创建太多具体的消息类型。先从宽泛的类别开始，随着你逐渐明确游戏需求，再对其进行细化。
> 
**推荐遵循的最佳实践:**
- <strong>将</strong> 相关消息归入逻辑清晰的类别
- <strong>使用</strong> 能明确说明发生了什么的描述性名称
- <strong>保持</strong> 消息载荷简单明了
- <strong>记录</strong> 消息类型的文档，以便团队协作

### 🔄 <strong>教学检查</strong>
<strong>理解事件驱动架构</strong>: 确认你已掌握整个系统：
- ✅ pub/sub 模式如何避免组件之间的紧密耦合？
- ✅ 为什么使用事件驱动架构更容易添加新功能？
- ✅ EventEmitter 在通信流程中扮演什么角色？
- ✅ 消息常量如何防止错误并提升可维护性？

<strong>设计挑战</strong>: 如何使用 pub/sub 处理以下游戏场景？
1. <strong>敌人死亡</strong>: 更新分数、播放音效、生成强化道具、将敌人从屏幕上移除
2. <strong>关卡完成</strong>: 停止音乐、显示 UI、保存进度、加载下一关
3. <strong>收集强化道具</strong>: 增强能力、更新 UI、播放特效、启动计时器

<strong>专业领域应用</strong>: 这种模式常见于：
- <strong>前端框架</strong>: React/Vue 事件系统
- <strong>后端服务</strong>: 微服务通信
- <strong>游戏引擎</strong>: Unity 事件系统
- <strong>移动开发</strong>: iOS/Android 通知系统

---

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**说明:** 使用继承和 pub/sub 模式创建一个简单的游戏对象系统。你将实现一个基础游戏，让不同对象可以通过事件彼此通信，而不必直接了解对方。

**提示词:** 创建一个满足以下要求的 JavaScript 游戏系统：1) 创建一个包含 x、y 坐标和 type 属性的基础 GameObject 类。2) 创建一个继承 GameObject 且能够移动的 Hero 类。3) 创建一个继承 GameObject 且能够追逐英雄的 Enemy 类。4) 实现一个用于 pub/sub 模式的 EventEmitter 类。5) 设置事件监听器，使英雄移动时，附近的敌人会收到“HERO_MOVED”事件，并更新位置以朝英雄移动。添加 console.log 语句，展示对象之间的通信。

了解更多关于 [Agent 模式的](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 信息，请点击此处。

## 🚀 挑战

思考发布-订阅模式如何增强游戏架构。确定哪些组件应发出事件，以及系统应如何响应。设计一个游戏概念，并梳理其组件之间的通信模式。

## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/30)

## 复习与自学

通过[阅读相关内容](https://learn.microsoft.com/azure/architecture/patterns/publisher-subscriber/?WT.mc_id=academic-77807-sagibbon)进一步了解发布/订阅。

### ⚡ **接下来 5 分钟内可以做什么**
- [ ] 在线打开任意 HTML5 游戏，并使用 DevTools 检查其代码
- [ ] 创建一个简单的 HTML5 Canvas 元素并绘制基本形状
- [ ] 尝试使用 `setInterval` 创建一个简单的动画循环
- [ ] 浏览 Canvas API 文档并尝试一种绘图方法

### 🎯 <strong>这一小时内可以完成什么</strong>
- [ ] 完成课后测验并理解游戏开发概念
- [ ] 使用 HTML、CSS 和 JavaScript 文件搭建游戏项目结构
- [ ] 创建一个持续更新和渲染的基本游戏循环
- [ ] 在画布上绘制你的第一个游戏精灵
- [ ] 实现图像和声音的基本资源加载

### 📅 <strong>一周游戏创作计划</strong>
- [ ] 完成包含所有计划功能的完整太空游戏
- [ ] 添加精致的图形、音效和平滑的动画
- [ ] 实现游戏状态（开始界面、游戏进行中、游戏结束）
- [ ] 创建计分系统并跟踪玩家进度
- [ ] 让游戏能够适配不同设备并满足无障碍要求
- [ ] 在线分享你的游戏并收集玩家反馈

### 🌟 <strong>一个月的游戏开发计划</strong>
- [ ] 构建多款游戏，探索不同的游戏类型和机制
- [ ] 学习 Phaser 或 Three.js 等游戏开发框架
- [ ] 为开源游戏开发项目做贡献
- [ ] 掌握高级游戏编程模式和优化方法
- [ ] 创建展示你游戏开发技能的作品集
- [ ] 指导其他对游戏开发和交互媒体感兴趣的人

## 🎯 游戏开发精进时间表

```mermaid
timeline
    title Game Architecture Learning Progression
    
    section Object Patterns (20 minutes)
        Code Organization: Class inheritance
                         : Composition patterns
                         : Factory functions
                         : Behavior mixing
        
    section Communication Systems (25 minutes)
        Event Architecture: Pub/Sub implementation
                          : Message design
                          : Event emitters
                          : Loose coupling
        
    section Game Object Design (30 minutes)
        Entity Systems: Property management
                      : Behavior composition
                      : State handling
                      : Lifecycle management
        
    section Architecture Patterns (35 minutes)
        System Design: Component systems
                     : Observer pattern
                     : Command pattern
                     : State machines
        
    section Advanced Concepts (45 minutes)
        Scalable Architecture: Performance optimization
                             : Memory management
                             : Modular design
                             : Testing strategies
        
    section Game Engine Concepts (1 week)
        Professional Development: Scene graphs
                                 : Asset management
                                 : Rendering pipelines
                                 : Physics integration
        
    section Framework Mastery (2 weeks)
        Modern Game Development: React game patterns
                               : Canvas optimization
                               : WebGL basics
                               : PWA games
        
    section Industry Practices (1 month)
        Professional Skills: Team collaboration
                           : Code reviews
                           : Game design patterns
                           : Performance profiling
```

### 🛠️ 游戏架构工具包总结

完成本课程后，你现在已经掌握：
- <strong>设计模式精通</strong>：理解继承与组合之间的权衡
- <strong>事件驱动架构</strong>：用于可扩展通信的发布/订阅实现
- <strong>面向对象设计</strong>：类层次结构与行为组合
- **现代 JavaScript**：工厂函数、展开语法和 ES6+ 模式
- <strong>可扩展架构</strong>：松耦合与模块化设计原则
- <strong>游戏开发基础</strong>：实体系统与组件模式
- <strong>专业模式</strong>：业界标准的代码组织方法

<strong>实际应用</strong>：这些模式可直接应用于：
- <strong>前端框架</strong>：React/Vue 组件架构与状态管理
- <strong>后端服务</strong>：微服务通信与事件驱动系统
- <strong>移动开发</strong>：iOS/Android 应用架构与通知系统
- <strong>游戏引擎</strong>：Unity、Unreal 和基于 Web 的游戏开发
- <strong>企业软件</strong>：事件溯源与分布式系统设计
- **API 设计**：RESTful 服务与实时通信

<strong>获得的专业技能</strong>：你现在可以：
- 使用成熟模式<strong>设计</strong>可扩展的软件架构
- <strong>实现</strong>能够处理复杂交互的事件驱动系统
- <strong>选择</strong>适用于不同场景的代码组织策略
- 有效地<strong>调试</strong>和维护松耦合系统
- 使用业界标准术语<strong>沟通</strong>技术决策

<strong>更进一步</strong>：你已经准备好在真实游戏中实现这些模式、探索高级游戏开发主题，或将这些架构概念应用于 Web 应用！

🌟 <strong>成就解锁</strong>：你已经掌握了基础软件架构模式，它们为从简单游戏到复杂企业系统的各种软件提供支持！

## 作业

[制作游戏原型](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->