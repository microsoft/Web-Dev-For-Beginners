# JavaScript 基础：方法与函数

![JavaScript 基础 - 函数](../../../../translated_images/zh-CN/webdev101-js-functions.be049c4726e94f8b.webp)
> 手绘笔记： [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Functions Adventure
    section Foundation
      Function Syntax: 5: You
      Calling Functions: 4: You
      Parameters & Arguments: 5: You
    section Advanced Concepts
      Return Values: 4: You
      Default Parameters: 5: You
      Function Composition: 4: You
    section Modern JavaScript
      Arrow Functions: 5: You
      Anonymous Functions: 4: You
      Higher-Order Functions: 5: You
```

## 课前测验
[课前测验](https://ff-quizzes.netlify.app/web/quiz/9)

反复编写相同的代码是编程中最常见的烦恼之一。函数可以将代码打包成可重复使用的代码块，从而解决这个问题。可以把函数想象成让亨利·福特的装配线成为革命性创新的标准化零件——创建出可靠的组件后，就可以在需要的地方使用它，而不必从头开始重新制作。

函数可以将代码片段打包起来，让你在程序中重复使用。你不必到处复制粘贴相同的逻辑，而是可以创建一次函数，并在需要时调用它。这种做法能让代码井然有序，也让更新变得容易得多。

在本课中，你将学习如何创建自己的函数、向函数传递信息，以及获取有用的结果。你将了解函数和方法之间的区别，学习现代语法写法，并看看函数如何与其他函数协同工作。我们会循序渐进地构建这些概念。

[![方法与函数](https://img.youtube.com/vi/XgKsD6Zwvlc/0.jpg)](https://youtube.com/watch?v=XgKsD6Zwvlc "Methods and Functions")

> 🎥 点击上方图片，观看有关方法与函数的视频。

> 你也可以在 [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-functions/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((JavaScript Functions))
    Basic Concepts
      Declaration
        Traditional syntax
        Arrow function syntax
      Calling
        Using parentheses
        Parentheses required
    Parameters
      Input Values
        Multiple parameters
        Default values
      Arguments
        Values passed in
        Can be any type
    Return Values
      Output Data
        return statement
        Exit function
      Use Results
        Store in variables
        Chain functions
    Advanced Patterns
      Higher-Order
        Functions as parameters
        Callbacks
      Anonymous
        No name needed
        Inline definition
```

## 函数

函数是一个独立的代码块，用于执行特定任务。它封装了逻辑，让你可以在需要时执行。

你不必在程序中多次编写相同的代码，而是可以将它打包到一个函数中，并在需要时调用该函数。这种做法能让代码保持整洁，也让更新变得容易得多。想想看，如果需要修改的逻辑散布在代码库中的 20 个不同位置，维护起来会有多困难。

为函数取一个能清楚描述用途的名称至关重要。一个命名得当的函数能够清晰地传达其用途——当你看到 `cancelTimer()`时，就能立刻明白它的作用，就像标注明确的按钮会清楚地告诉你点击后会发生什么。 

## 创建和调用函数

让我们看看如何创建函数。语法遵循一个固定的模式：

```javascript
function nameOfFunction() { // function definition
 // function definition/body
}
```

我们来逐项拆解：
- 这个 `function` 关键字会告诉 JavaScript：“嘿，我正在创建一个函数！”!"
- `nameOfFunction` 这里是为函数指定描述性名称的地方
- 圆括号 `()` 中可以添加参数 (我们很快就会讲到)
- 花括号 `{}` 中包含调用函数时实际运行的代码

我们来创建一个简单的问候函数，看看它如何运行：

```javascript
function displayGreeting() {
  console.log('Hello, world!');
}
```

这个函数会在控制台打印“Hello, world!”。定义好之后，你就可以根据需要随时使用它。

要执行 (也就是“调用”) 函数，请写出函数名称并在后面加上圆括号。你可以在调用函数之前或之后定义它——JavaScript 引擎会处理执行顺序。

```javascript
// calling our function
displayGreeting();
```

运行这一行代码时，它会执行你的 `displayGreeting` 函数中的所有代码，并在浏览器的控制台中显示“Hello, world!”。你可以反复调用这个函数。

### 🧠 **函数基础知识检查：创建你的第一个函数**

**来看看你对基本函数的掌握情况:**
- 你能解释为什么函数定义中要使用花括号吗 `{}` 吗？
- 如果写 `displayGreeting` 却不加圆括号，会发生什么？
- 为什么你可能想多次调用同一个函数？

```mermaid
flowchart TD
    A["✏️ Define Function"] --> B["📦 Package Code"]
    B --> C["🏷️ Give it a Name"]
    C --> D["📞 Call When Needed"]
    D --> E["🔄 Reuse Anywhere"]
    
    F["💡 Benefits"] --> F1["No code repetition"]
    F --> F2["Easy to maintain"]
    F --> F3["Clear organization"]
    F --> F4["Easier testing"]
    
    style A fill:#e3f2fd
    style E fill:#e8f5e8
    style F fill:#fff3e0
```

> **注意:** 在这些课程中，你一直在使用 <strong>方法</strong> 。 `console.log()` 是一个方法——本质上是属于 `console` 对象的函数。关键区别在于，方法附属于对象，而函数则独立存在。许多开发者在日常交流中会交替使用这两个术语。

### 函数最佳实践

以下是一些帮助你编写优秀函数的小建议：

- 为函数取清晰、明确的名称——未来的你会感谢现在的自己!
- 多词名称请使用 <strong>小驼峰命名法</strong> ，例如 (例如 `calculateTotal` ，而不是 `calculate_total`)
- 让每个函数专注于做好一件事

## 向函数传递信息

我们的 `displayGreeting` 函数有局限——它只能为所有人显示“Hello, world!”。参数可以让函数更加灵活、实用。

<strong>参数</strong> 就像占位符，你每次使用函数时都可以在其中填入不同的值。这样，同一个函数在每次调用时都能处理不同的信息。

定义函数时，将参数列在圆括号内；如果有多个参数，则用逗号分隔：

```javascript
function name(param, param2, param3) {

}
```

每个参数都像一个占位符——有人调用函数时，会提供实际值，填入这些位置。

我们来更新问候函数，让它接收某人的姓名：

```javascript
function displayGreeting(name) {
  const message = `Hello, ${name}!`;
  console.log(message);
}
```

注意，我们使用了反引号 (`` ` ``) 和 `${}` 将姓名直接插入消息中——这叫作模板字面量，是一种将变量嵌入字符串的实用方式。

现在调用函数时，我们可以传入任意姓名：

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher!" when run
```

JavaScript 会接收字符串 `'Christopher'`，并将其赋给 `name` 参数，然后生成个性化消息“Hello, Christopher!"

```mermaid
flowchart LR
    A["🎯 Function Call"] --> B["📥 Parameters"]
    B --> C["⚙️ Function Body"]
    C --> D["📤 Result"]
    
    A1["displayGreeting('Alice')"] --> A
    B1["name = 'Alice'"] --> B
    C1["Template literal\n\`Hello, \${name}!\`"] --> C
    D1["'Hello, Alice!'"] --> D
    
    E["🔄 Parameter Types"] --> E1["Strings"]
    E --> E2["Numbers"]
    E --> E3["Booleans"]
    E --> E4["Objects"]
    E --> E5["Functions"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#f3e5f5
```

## 默认值

如果我们想让某些参数变成可选项，该怎么办？这时默认值就派上用场了!

假设我们希望用户能够自定义问候语，但如果他们没有指定，就使用“Hello”作为默认值。你可以像给变量赋值一样，使用等号设置默认值：

```javascript
function displayGreeting(name, salutation='Hello') {
  console.log(`${salutation}, ${name}`);
}
```

这里， `name` 仍是必填项，而 `salutation` 的备用值是 `'Hello'` ，除非有人提供其他问候语。

现在，我们可以通过两种不同的方式调用这个函数：

```javascript
displayGreeting('Christopher');
// displays "Hello, Christopher"

displayGreeting('Christopher', 'Hi');
// displays "Hi, Christopher"
```

第一次调用时，由于我们没有指定称呼，JavaScript 会使用默认值“Hello”。第二次调用时，它会使用我们自定义的“Hi”。这种灵活性让函数能够适应不同的场景。

### 🎛️ **参数掌握情况检查：让函数更加灵活**

**测试你对参数的理解:**
- 参数和实参有什么区别？
- 默认值在实际编程中有什么用？
- 你能预测传入的实参数量多于参数数量时会发生什么吗？

```mermaid
stateDiagram-v2
    [*] --> NoParams: function greet() {}
    [*] --> WithParams: function greet(name) {}
    [*] --> WithDefaults: function greet(name, greeting='Hi') {}
    
    NoParams --> Static: Same output always
    WithParams --> Dynamic: Changes with input
    WithDefaults --> Flexible: Optional customization
    
    Static --> [*]
    Dynamic --> [*]
    Flexible --> [*]
    
    note right of WithDefaults
        Most flexible approach
        Backwards compatible
    end note
```

> <strong>实用提示</strong>: 默认参数可以让函数更易于使用。用户可以用合理的默认值快速上手，也可以根据需要进行自定义!

## 返回值

到目前为止，我们的函数只是在控制台打印消息。但如果你想让函数进行计算并返回结果，该怎么办？

这时就需要用到 <strong>返回值</strong> 了。函数不只是显示内容，还可以将一个值返回给你，让你存入变量，或在代码的其他部分使用。

要返回一个值，可以使用 `return` 关键字，后面接上你要返回的内容：

```javascript
return myVariable;
```

有一点很重要：函数执行到 `return` 语句时，会立即停止运行，并将该值返回给调用它的代码。

我们来修改问候函数，让它返回消息而不是打印消息：

```javascript
function createGreetingMessage(name) {
  const message = `Hello, ${name}`;
  return message;
}
```

现在，这个函数不会打印问候语，而是创建消息并将它返回给我们。

要使用返回值，我们可以像使用其他值一样将它存入变量：

```javascript
const greetingMessage = createGreetingMessage('Christopher');
```

现在， `greetingMessage` 中存有“Hello, Christopher”，我们可以在代码中的任何地方使用它——在网页上显示、将它加入电子邮件，或将它传递给另一个函数。

```mermaid
flowchart TD
    A["🔧 Function Processing"] --> B{"return statement?"}
    B -->|Yes| C["📤 Return Value"]
    B -->|No| D["📭 Return undefined"]
    
    C --> E["💾 Store in Variable"]
    C --> F["🔗 Use in Expression"]
    C --> G["📞 Pass to Function"]
    
    D --> H["⚠️ Usually not useful"]
    
    I["📋 Return Value Uses"] --> I1["Calculate results"]
    I --> I2["Validate input"]
    I --> I3["Transform data"]
    I --> I4["Create objects"]
    
    style C fill:#e8f5e8
    style D fill:#ffebee
    style I fill:#e3f2fd
```

### 🔄 **返回值检查：获取函数结果**

**检验你对返回值的理解:**
- 函数中某个 `return` 语句之后的代码会发生什么？
- 为什么返回值通常比只在控制台打印更好？
- 函数可以返回不同类型的值吗 (例如字符串、数字、布尔值)?

```mermaid
pie title "Common Return Value Types"
    "Strings" : 30
    "Numbers" : 25
    "Objects" : 20
    "Booleans" : 15
    "Arrays" : 10
```

> <strong>关键要点</strong>: 返回值的函数用途更广，因为调用者可以决定如何处理结果。这样可以让代码更模块化、更容易复用!

## 将函数作为其他函数的参数

函数可以作为参数传递给其他函数。这个概念刚开始可能看起来比较复杂，但它是一项强大的功能，能够实现灵活的编程模式。

当你想表达“某件事发生时，就执行另一件事”时，这种模式非常常见。例如，“计时器结束时，运行这段代码”，或“用户点击按钮时，调用这个函数”。

我们来看看 `setTimeout`，它是一个内置函数，会等待一段时间，然后运行一段代码。我们需要告诉它要运行什么代码——这正是传递函数的绝佳场景!

试试这段代码——3 秒后，你会看到一条消息：

```javascript
function displayDone() {
  console.log('3 seconds has elapsed');
}
// timer value is in milliseconds
setTimeout(displayDone, 3000);
```

注意，我们传入了 `displayDone` (，但没有加圆括号) 给 `setTimeout`。我们不是自己调用这个函数，而是将它交给 `setTimeout` ，并告诉它“3 秒后调用这个函数”。

### 匿名函数

有时你只需要一个函数来完成一件事，并不想给它命名。想想看——如果一个函数只使用一次，为什么还要用一个额外的名称让代码变得更复杂呢？

JavaScript 允许你创建 <strong>匿名函数</strong> ——也就是没有名称的函数，你可以直接在需要的地方定义它们。

下面是使用匿名函数重写计时器示例的方法：

```javascript
setTimeout(function() {
  console.log('3 seconds has elapsed');
}, 3000);
```

这样做会得到相同的结果，但函数直接定义在 `setTimeout` 调用中，无需单独声明函数。

### 箭头函数

现代 JavaScript 提供了一种更简洁的函数写法，称为 <strong>箭头函数</strong>. 它们使用 `=>` (，看起来像一支箭头——明白了吗？) 而且在开发者中非常受欢迎。

箭头函数可以省略 `function` 关键字，让代码更加简洁。

下面是使用箭头函数编写的计时器示例：

```javascript
setTimeout(() => {
  console.log('3 seconds has elapsed');
}, 3000);
```

这里的 `()` 是参数所在的位置 (本例中为空)，然后是箭头 `=>`，最后是花括号中的函数体。它的功能相同，但语法更加简洁。

```mermaid
flowchart LR
    A["📝 Function Styles"] --> B["Traditional"]
    A --> C["Arrow"]
    A --> D["Anonymous"]
    
    B --> B1["function name() {}"]
    B --> B2["Hoisted"]
    B --> B3["Named"]
    
    C --> C1["const name = () => {}"]
    C --> C2["Concise syntax"]
    C --> C3["Modern style"]
    
    D --> D1["function() {}"]
    D --> D2["No name"]
    D --> D3["One-time use"]
    
    E["⏰ When to Use"] --> E1["Traditional: Reusable functions"]
    E --> E2["Arrow: Short callbacks"]
    E --> E3["Anonymous: Event handlers"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### 何时使用不同的写法

什么时候该使用哪种写法？一个实用的原则是：如果函数会被多次使用，就给它命名并单独定义；如果只用于某个特定场景，可以考虑使用匿名函数。箭头函数和传统语法都是有效的选择，不过箭头函数在现代 JavaScript 代码库中更为常见。

### 🎨 **函数写法掌握情况检查：选择合适的语法**

**测试你对语法的理解:**
- 什么情况下你可能会优先选择箭头函数，而不是传统的函数语法？
- 匿名函数的主要优点是什么？
- 你能想到什么情况下命名函数会比匿名函数更好吗？

```mermaid
quadrantChart
    title Function Choice Decision Matrix
    x-axis Simple --> Complex
    y-axis One-time use --> Reusable
    quadrant-1 Arrow Functions
    quadrant-2 Named Functions
    quadrant-3 Anonymous Functions
    quadrant-4 Traditional Functions
    
    Event Handlers: [0.3, 0.2]
    Utility Functions: [0.7, 0.8]
    Callbacks: [0.2, 0.3]
    Class Methods: [0.8, 0.7]
    Mathematical Operations: [0.4, 0.6]
```

> <strong>现代趋势</strong>: 由于语法简洁，许多开发者开始默认选择箭头函数，但传统函数仍有其用武之地!

---



## 🚀 挑战

你能用一句话说清函数和方法的区别吗？试试看!

## GitHub Copilot 代理模式挑战 🚀

使用代理模式完成以下挑战：

**说明:** 创建一个数学函数工具库，展示本课介绍的不同函数概念，包括参数、默认值、返回值和箭头函数。

**提示词:** 创建一个名为 `mathUtils.js` 的 JavaScript 文件，其中包含以下函数：
1. 一个函数 `add` ，接收两个参数并返回它们的和
2. 一个函数 `multiply` ，带有默认参数值 (第二个参数的默认值为 1)
3. 一个箭头函数 `square` ，接收一个数字并返回它的平方
4. 一个函数 `calculate` ，接收另一个函数和两个数字作为参数，然后将该函数应用于这两个数字
5. 使用合适的测试用例演示如何调用每个函数

了解更多关于 [代理模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 的信息，请点击这里。

## 课后测验
[课后测验](https://ff-quizzes.netlify.app/web/quiz/10)

## 复习与自学

建议 [进一步了解箭头函数](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions)，因为它们在代码库中的使用越来越普遍。练习先编写一个函数，再用这种语法重写它。

## 作业

[玩转函数](assignment.md)

---

## 🧰 **JavaScript 函数工具包概要**

```mermaid
graph TD
    A["🎯 JavaScript Functions"] --> B["📋 Function Declaration"]
    A --> C["📥 Parameters"]
    A --> D["📤 Return Values"]
    A --> E["🎨 Modern Syntax"]
    
    B --> B1["function name() {}"]
    B --> B2["Descriptive naming"]
    B --> B3["Reusable code blocks"]
    
    C --> C1["Input data"]
    C --> C2["Default values"]
    C --> C3["Multiple parameters"]
    
    D --> D1["return statement"]
    D --> D2["Exit function"]
    D --> D3["Pass data back"]
    
    E --> E1["Arrow functions: () =>"]
    E --> E2["Anonymous functions"]
    E --> E3["Higher-order functions"]
    
    F["⚡ Key Benefits"] --> F1["Code reusability"]
    F --> F2["Better organization"]
    F --> F3["Easier testing"]
    F --> F4["Modular design"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 JavaScript 函数掌握进度

### ⚡ **你在接下来的 5 分钟内可以做什么**
- [ ] 编写一个返回你最喜欢的数字的简单函数
- [ ] 创建一个带有两个参数并将它们相加的函数
- [ ] 尝试将传统函数转换为箭头函数语法
- [ ] 练习这项挑战：解释函数和方法之间的区别

### 🎯 <strong>你在这一小时内可以完成什么</strong>
- [ ] 完成课后测验，并复习任何令人困惑的概念
- [ ] 构建 GitHub Copilot 挑战中的数学工具库
- [ ] 创建一个将另一个函数用作参数的函数
- [ ] 练习编写带有默认参数的函数
- [ ] 尝试在函数返回值中使用模板字面量

### 📅 <strong>你的一周函数精通计划</strong>
- [ ] 发挥创意，完成“函数乐趣”作业
- [ ] 将你编写的一些重复代码重构为可复用函数
- [ ] 仅使用函数（不使用全局变量）构建一个小型计算器
- [ ] 练习将箭头函数与 `map()` 和 `filter()` 等数组方法结合使用
- [ ] 为常见任务创建一个实用函数集合
- [ ] 学习高阶函数和函数式编程概念

### 🌟 <strong>你一个月的蜕变之旅</strong>
- [ ] 掌握闭包和作用域等高级函数概念
- [ ] 构建一个大量使用函数组合的项目
- [ ] 通过改进函数文档为开源项目做贡献
- [ ] 向他人讲解函数和不同的语法风格
- [ ] 探索 JavaScript 中的函数式编程范式
- [ ] 创建一个个人可复用函数库，供未来项目使用

### 🏆 <strong>函数达人最终回顾</strong>

**庆祝你对函数的精通：**
- 到目前为止，你创建过的最实用的函数是什么？
- 学习函数如何改变了你对代码组织的看法？
- 你更喜欢哪种函数语法，为什么？
- 你会通过编写函数解决什么现实问题？

```mermaid
journey
    title Your Function Confidence Evolution
    section Today
      Confused by Syntax: 3: You
      Understanding Basics: 4: You
      Writing Simple Functions: 5: You
    section This Week
      Using Parameters: 4: You
      Returning Values: 5: You
      Modern Syntax: 5: You
    section Next Month
      Function Composition: 5: You
      Advanced Patterns: 5: You
      Teaching Others: 5: You
```

> 🎉 **你已经掌握了编程中最强大的概念之一！** 函数是大型程序的构建模块。你将来构建的每个应用程序都会使用函数来组织、复用和构建代码。你现在已经了解如何将逻辑打包成可复用的组件，从而成为更高效、更出色的程序员。欢迎来到模块化编程的世界！🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->