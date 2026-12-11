# JavaScript 基础：做出决策

![JavaScript 基础 - 做出决策](../../../../translated_images/zh-CN/webdev101-js-decisions.69e1b20f272dd1f0.webp)

> 绘图笔记作者： [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Decision-Making Adventure
    section Foundation
      Boolean Values: 5: You
      Comparison Operators: 4: You
      Logical Thinking: 5: You
    section Basic Decisions
      If Statements: 4: You
      If-Else Logic: 5: You
      Switch Statements: 4: You
    section Advanced Logic
      Logical Operators: 5: You
      Complex Conditions: 4: You
      Ternary Expressions: 5: You
```

你是否曾好奇应用程序如何做出明智的决策？比如，导航系统如何选择最快的路线，或者恒温器如何决定何时开启暖气？这就是编程中决策的基本概念。

正如查尔斯·巴贝奇的分析机旨在根据条件执行不同的操作序列一样，现代 JavaScript 程序也需要根据不同情况做出选择。正是这种分支和决策的能力，让静态代码变成了响应灵敏、智能的应用程序。

在本课中，你将学习如何在程序中实现条件逻辑。我们将探讨条件语句、比较运算符和逻辑表达式，它们能让代码评估不同情况并做出恰当响应。

## 课前测验

[课前测验](https://ff-quizzes.netlify.app/web/quiz/11)

做出决策并控制程序流程的能力是编程的基本要素。本节将介绍如何使用布尔值和条件逻辑来控制 JavaScript 程序的执行路径。

[![做出决策](https://img.youtube.com/vi/SxTp8j-fMMY/0.jpg)](https://youtube.com/watch?v=SxTp8j-fMMY "Making Decisions")

> 🎥 点击上方图片，观看有关如何做出决策的视频。

> 你也可以在 [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-if-else/?WT.mc_id=academic-77807-sagibbon)!

```mermaid
mindmap
  root((Decision Making))
    Boolean Logic
      true/false
      Comparison results
      Logical expressions
    Conditional Statements
      if statements
        Single condition
        Code execution
      if-else
        Two paths
        Alternative actions
      switch
        Multiple options
        Clean structure
    Operators
      Comparison
        === !== < > <= >=
        Value relationships
      Logical
        && || !
        Combine conditions
    Advanced Patterns
      Ternary
        ? : syntax
        Inline decisions
      Complex Logic
        Nested conditions
        Multiple criteria
```

## 布尔值简要回顾

在探讨如何做出决策之前，我们先回顾一下上一课中的布尔值。它们以数学家乔治·布尔的名字命名，表示二元状态——要么是 `true` 要么是 `false`。没有歧义，也没有中间状态。

这些二元值构成了所有计算逻辑的基础。程序做出的每个决策，最终都归结为一次布尔值求值。

创建布尔变量很简单：

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

这会创建两个具有明确布尔值的变量。

✅ 布尔值以英国数学家、哲学家和逻辑学家乔治·布尔的名字命名 (1815–1864).

## 比较运算符与布尔值

实际编程时，你很少会手动设置布尔值。相反，你会通过评估条件来生成它们：“这个数比那个数大吗？”或者“这些值相等吗？”

比较运算符可以进行这类判断。它们会比较值，并根据操作数之间的关系返回布尔结果。

| 符号 | 说明                                                                                                                                                   | 示例            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `<`    | <strong>小于</strong>: 比较两个值，并在左侧的值小于右侧的值时返回 `true` 布尔类型                              | `5 < 6 // true`    |
| `<=`   | <strong>小于或等于</strong>: 比较两个值，并在左侧的值小于或等于右侧的值时返回 `true` 布尔类型      | `5 <= 6 // true`   |
| `>`    | <strong>大于</strong>: 比较两个值，并在左侧的值大于右侧的值时返回 `true` 布尔类型                         | `5 > 6 // false`   |
| `>=`   | <strong>大于或等于</strong>: 比较两个值，并在左侧的值大于或等于右侧的值时返回 `true` 布尔类型 | `5 >= 6 // false`  |
| `===`  | <strong>严格相等</strong>: 比较两个值，并在左右两侧的值相等且数据类型相同时返回 `true` 布尔类型。       | `5 === 6 // false` |
| `!==`  | <strong>不相等</strong>: 比较两个值，并返回与严格相等运算符相反的布尔值                                    | `5 !== 6 // true`  |

✅ 在浏览器的控制台中编写一些比较表达式，检验一下你的知识。返回的数据有没有让你感到意外？

```mermaid
flowchart LR
    A["🔢 Values"] --> B["⚖️ Comparison"]
    B --> C["✅ Boolean Result"]
    
    D["5"] --> E["< 6"]
    E --> F["true"]
    
    G["10"] --> H["=== '10'"]
    H --> I["false"]
    
    J["'hello'"] --> K["!== 'world'"]
    K --> L["true"]
    
    M["📋 Operator Types"] --> M1["Equality: === !=="]
    M --> M2["Relational: < > <= >="]
    M --> M3["Strict vs Loose"]
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style M fill:#fff3e0
```

### 🧠 **比较运算掌握度检查：理解布尔逻辑**

**测试你对比较运算的理解:**
- 你觉得为什么 `===` (严格相等) 通常比 `==` (宽松相等)?
- 你能预测 `5 === '5'` 会返回什么吗？那 `5 == '5'`?
- 和 `!==` 有什么区别？ `!=`?

```mermaid
stateDiagram-v2
    [*] --> Comparison: Two values
    Comparison --> StrictEqual: === or !==
    Comparison --> Relational: < > <= >=
    
    StrictEqual --> TypeCheck: Check type AND value
    Relational --> NumberCompare: Convert to numbers
    
    TypeCheck --> BooleanResult: true or false
    NumberCompare --> BooleanResult
    
    note right of StrictEqual
        Preferred approach
        No type conversion
    end note
    
    note right of Relational
        Useful for ranges
        Numerical comparisons
    end note
```

> <strong>实用提示</strong>: 进行相等性检查时，始终使用 `===` 和 `!==` ，除非你确实需要类型转换。这样可以避免意外行为!

## If 语句

这个 `if` 语句就像是在代码中提问：“如果这个条件为真，就执行这件事。”它可能是你在 JavaScript 中做出决策时最重要的工具。

下面是它的工作方式：

```javascript
if (condition) {
  // Condition is true. Code in this block will run.
}
```

条件写在圆括号内；如果条件为 `true`，JavaScript 就会运行花括号内的代码。如果条件为 `false`，JavaScript 就会跳过整个代码块。

你通常会使用比较运算符来创建这些条件。来看一个实际示例：

```javascript
let currentMoney = 1000;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
}
```

由于 `1000 >= 800` 的计算结果为 `true`，代码块中的代码会执行，并在控制台中显示“正在买一台新笔记本电脑!”。

```mermaid
flowchart TD
    A["🚀 Program Start"] --> B{"💰 currentMoney >= laptopPrice?"}
    B -->|true| C["🎉 'Getting a new laptop!'"]
    B -->|false| D["⏭️ Skip code block"]
    C --> E["📋 Continue program"]
    D --> E
    
    F["📊 If Statement Structure"] --> F1["if (condition) {"]
    F1 --> F2["  // code to run if true"]
    F2 --> F3["}"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#ffebee
    style F fill:#e3f2fd
```

## If...Else 语句

但如果你希望程序在条件为假时执行其他操作呢？这时就要用到 `else` ——它就像一个备用方案。

这个 `else` 语句让你可以这样表达：“如果这个条件不成立，就改为执行另一件事。”

```javascript
let currentMoney = 500;
let laptopPrice = 800;

if (currentMoney >= laptopPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

现在，由于 `500 >= 800` 的结果是 `false`，JavaScript 会跳过第一个代码块，转而运行 `else` 代码块。你会在控制台中看到“还买不起新笔记本电脑!”。

✅ 在浏览器控制台中运行这段代码及下一段代码，检验你对它们的理解。更改 currentMoney 和 laptopPrice 变量的值，以更改返回的 `console.log()`.

### 🎯 **If-Else 逻辑检查：分支路径**

**评估你对条件逻辑的理解:**
- 如果 `currentMoney` 恰好等于 `laptopPrice`?
- 你能想到一个适合使用 if-else 逻辑的现实场景吗？
- 你会如何扩展这段代码，以处理多个价格区间？

```mermaid
flowchart TD
    A["🔍 Evaluate Condition"] --> B{"Condition True?"}
    B -->|Yes| C["📤 Execute IF block"]
    B -->|No| D["📥 Execute ELSE block"]
    
    C --> E["✅ One path taken"]
    D --> E
    
    F["🌐 Real-world Examples"] --> F1["User login status"]
    F --> F2["Age verification"]
    F --> F3["Form validation"]
    F --> F4["Game state changes"]
    
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style D fill:#e3f2fd
    style F fill:#f3e5f5
```

> <strong>关键要点</strong>: If-else 确保只会执行一条路径。这能保证程序对任何条件都有响应!

## Switch 语句

有时你需要将一个值与多个选项进行比较。虽然你可以串联多个 `if..else` 语句，但这种做法很快会变得繁琐。 `switch` 语句能以更清晰的结构处理多个离散值。

这个概念类似于早期电话交换机中使用的机械切换系统——一个输入值决定执行流程将沿着哪条特定路径继续。

```javascript
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
    // code block
}
```

它的结构如下：
- JavaScript 对表达式求值一次
- 它会逐个查看每个 `case` ，寻找匹配项
- 找到匹配项后，就会运行对应的代码块
- 这个 `break` 会告诉 JavaScript 停止并退出 switch
- 如果没有任何 case 匹配，就会运行 `default` 代码块 (（如果有的话）)

```javascript
// Program using switch statement for day of week
let dayNumber = 2;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  default:
    dayName = "Unknown day";
    break;
}
console.log(`Today is ${dayName}`);
```

在这个示例中，JavaScript 发现 `dayNumber` 的值是 `2`，于是找到匹配的 `case 2`，将 `dayName` 设为“Tuesday”，然后跳出 switch。结果呢？“Today is Tuesday”会被记录到控制台。

```mermaid
flowchart TD
    A["📥 switch(expression)"] --> B["🔍 Evaluate once"]
    B --> C{"Match case 1?"}
    C -->|Yes| D["📋 Execute case 1"]
    C -->|No| E{"Match case 2?"}
    E -->|Yes| F["📋 Execute case 2"]
    E -->|No| G{"Match case 3?"}
    G -->|Yes| H["📋 Execute case 3"]
    G -->|No| I["📋 Execute default"]
    
    D --> J["🛑 break"]
    F --> K["🛑 break"]
    H --> L["🛑 break"]
    
    J --> M["✅ Exit switch"]
    K --> M
    L --> M
    I --> M
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style M fill:#e8f5e8
```

✅ 在浏览器控制台中运行这段代码及下一段代码，检验你对它们的理解。更改变量 a 的值，以更改返回的 `console.log()`.

### 🔄 **掌握 Switch 语句：处理多个选项**

**测试你对 switch 的理解:**
- 如果忘记写一个 `break` 语句，会发生什么？
- 什么时候应该使用 `switch` 而不是多个 `if-else` 语句？
- 为什么即使你认为自己已经考虑了所有可能性， `default` case 仍然有用？

```mermaid
pie title "When to Use Each Decision Structure"
    "Simple if-else" : 40
    "Complex if-else chains" : 25
    "Switch statements" : 20
    "Ternary operators" : 15
```

> <strong>最佳实践</strong>: 当需要将一个变量与多个特定值进行比较时，使用 `switch` 。对于范围检查或复杂条件，则使用 `if-else` ！!

## 逻辑运算符与布尔值

复杂的决策通常需要同时评估多个条件。正如布尔代数允许数学家组合逻辑表达式一样，编程也提供了逻辑运算符来连接多个布尔条件。

这些运算符通过组合简单的真/假判断，实现复杂的条件逻辑。

| 符号 | 说明                                                                                     | 示例                                                                 |
| ------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `&&`   | <strong>逻辑与</strong>: 比较两个布尔表达式。仅当 <strong>两侧</strong> 都为真时才返回 true | `(5 > 3) && (5 < 10) // Both sides are true. Returns true` |
| `\|\|` | <strong>逻辑或</strong>: 比较两个布尔表达式。只要至少有一侧为真，就返回 true     | `(5 > 10) \|\| (5 < 10) // One side is false, other is true. Returns true` |
| `!`    | <strong>逻辑非</strong>: 返回布尔表达式的相反值                             | `!(5 > 10) // 5 is not greater than 10, so "!" makes it true`         |

这些运算符可以让你以实用的方式组合条件：
- 与 (`&&`) 表示两个条件都必须为真
- 或 (`||`) 表示至少一个条件必须为真  
- 非 (`!`) 会将 true 反转为 false (反之亦然)

```mermaid
flowchart LR
    A["🔗 Logical Operators"] --> B["&& AND"]
    A --> C["|| OR"]
    A --> D["! NOT"]
    
    B --> B1["Both must be true"]
    B --> B2["true && true = true"]
    B --> B3["true && false = false"]
    
    C --> C1["At least one true"]
    C --> C2["true || false = true"]
    C --> C3["false || false = false"]
    
    D --> D1["Flips the value"]
    D --> D2["!true = false"]
    D --> D3["!false = true"]
    
    E["🌍 Real Examples"] --> E1["Age >= 18 && hasLicense"]
    E --> E2["isWeekend || isHoliday"]
    E --> E3["!isLoggedIn"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

## 使用逻辑运算符组合条件并做出决策

来看一个更贴近实际的示例，了解这些逻辑运算符如何使用：

```javascript
let currentMoney = 600;
let laptopPrice = 800;
let laptopDiscountPrice = laptopPrice - (laptopPrice * 0.2); // Laptop price at 20 percent off

if (currentMoney >= laptopPrice || currentMoney >= laptopDiscountPrice) {
  // Condition is true. Code in this block will run.
  console.log("Getting a new laptop!");
} else {
  // Condition is false. Code in this block will run.
  console.log("Can't afford a new laptop, yet!");
}
```

在这个示例中：我们计算打八折后的价格 (640)，然后判断现有资金是否足以支付原价或折后价。由于 600 达到了 640 的折后价格门槛，因此条件求值结果为 true。

### 🧮 **逻辑运算符检查：组合条件**

**测试你对逻辑运算符的理解:**
- 在表达式 `A && B`中，如果 A 为 false，会发生什么？B 还会进行求值吗？
- 你能想到一种需要将这三个运算符 (&&, ||, !) 结合使用的情况吗？
- 和 `!user.isActive` 有什么区别？ `user.isActive !== true`?

```mermaid
stateDiagram-v2
    [*] --> EvaluateA: A && B
    EvaluateA --> CheckB: A is true
    EvaluateA --> ReturnFalse: A is false
    CheckB --> ReturnTrue: B is true
    CheckB --> ReturnFalse: B is false
    
    [*] --> EvaluateC: A || B
    EvaluateC --> ReturnTrue: A is true
    EvaluateC --> CheckD: A is false
    CheckD --> ReturnTrue: B is true
    CheckD --> ReturnFalse: B is false
    
    note right of EvaluateA
        Short-circuit evaluation:
        If A is false, B is never checked
    end note
```

> <strong>性能提示</strong>: JavaScript 使用“短路求值”——在 `A && B`中，如果 A 为 false，就不会对 B 求值。善用这一特性!

### 取反运算符

有时，换个角度思考某件事“不”成立的情况会更容易。比如，与其问“用户是否已登录？”，你可能更想问“用户是否未登录？”感叹号 (`!`) 运算符可以帮你反转逻辑。

```javascript
if (!condition) {
  // runs if condition is false
} else {
  // runs if condition is true
}
```

这个 `!` 运算符就像是在说“……的相反情况”——如果某个值是 `true`, `!` ，就会让它变成 `false`，反之亦然。

### 三元表达式

对于简单的条件赋值，JavaScript 提供了 <strong>三元运算符</strong>. 这种简洁的语法可以让你用一行代码编写条件表达式，适用于需要根据条件在两个值中选择一个并赋值的情况。

```javascript
let variable = condition ? returnThisIfTrue : returnThisIfFalse;
```

它读起来就像一个问题：“这个条件为真吗？如果是，就使用这个值；如果不是，就使用那个值。”

下面是一个更直观的示例：

```javascript
let firstNumber = 20;
let secondNumber = 10;
let biggestNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
```

✅ 花点时间多读几遍这段代码。你理解这些运算符的工作方式了吗？

这行代码的意思是：“ `firstNumber` 是否大于 `secondNumber`？如果是，就把 `firstNumber` 放入 `biggestNumber`。如果不是，就把 `secondNumber` 放入 `biggestNumber`."

三元运算符只是用更简短的方式来编写传统的 `if..else` 语句：

```javascript
let biggestNumber;
if (firstNumber > secondNumber) {
  biggestNumber = firstNumber;
} else {
  biggestNumber = secondNumber;
}
```

两种写法会产生完全相同的结果。三元运算符更简洁，而传统的 if-else 结构在处理复杂条件时可能更易读。

```mermaid
flowchart LR
    A["🤔 Ternary Operator"] --> B["condition ?"]
    B --> C["valueIfTrue :"]
    C --> D["valueIfFalse"]
    
    E["📝 Traditional If-Else"] --> F["if (condition) {"]
    F --> G["  return valueIfTrue"]
    G --> H["} else {"]
    H --> I["  return valueIfFalse"]
    I --> J["}"]
    
    K["⚡ When to Use"] --> K1["Simple assignments"]
    K --> K2["Short conditions"]
    K --> K3["Inline decisions"]
    K --> K4["Return statements"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style K fill:#e8f5e8
```

---



## 🚀 挑战

先用逻辑运算符编写一个程序，然后再用三元表达式重写它。你更喜欢哪种语法？

---

## GitHub Copilot 代理挑战 🚀

使用代理模式完成以下挑战：

**说明:** 创建一个全面的成绩计算器，展示本课中的多种决策概念，包括 if-else 语句、switch 语句、逻辑运算符和三元表达式。

**提示:** 编写一个 JavaScript 程序，接收学生的数字成绩 (0-100) 并根据以下标准确定其字母成绩：
- A：90-100
- B：80-89  
- C：70-79
- D：60-69
- F：低于 60

要求：
1. 使用 if-else 语句确定字母等级
2. 使用逻辑运算符检查学生是否及格（grade >= 60）并且获得荣誉（grade >= 90）
3. 使用 switch 语句为每个字母等级提供具体反馈
4. 使用三元运算符确定学生是否有资格参加下一门课程（grade >= 70）
5. 添加输入验证，确保分数介于 0 到 100 之间

使用不同的分数测试程序，包括 59、60、89、90 等边界情况，以及无效输入。

在此了解更多关于 [代理模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode)的信息。


## 课后测验

[课后测验](https://ff-quizzes.netlify.app/web/quiz/12)

## 复习与自学

在 [MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators) 上了解更多关于可供使用的各种运算符的信息。

学习 Josh Comeau 精彩的[运算符查找工具](https://joshwcomeau.com/operator-lookup/)！

## 作业

[运算符](assignment.md)

---

## 🧠 <strong>决策工具箱总结</strong>

```mermaid
graph TD
    A["🎯 JavaScript Decisions"] --> B["🔍 Boolean Logic"]
    A --> C["📊 Conditional Statements"]
    A --> D["🔗 Logical Operators"]
    A --> E["⚡ Advanced Patterns"]
    
    B --> B1["true/false values"]
    B --> B2["Comparison operators"]
    B --> B3["Truthiness concepts"]
    
    C --> C1["if statements"]
    C --> C2["if-else chains"]
    C --> C3["switch statements"]
    
    D --> D1["&& (AND)"]
    D --> D2["|| (OR)"]
    D --> D3["! (NOT)"]
    
    E --> E1["Ternary operator"]
    E --> E2["Short-circuit evaluation"]
    E --> E3["Complex conditions"]
    
    F["💡 Key Principles"] --> F1["Clear readable conditions"]
    F --> F2["Consistent comparison style"]
    F --> F3["Proper operator precedence"]
    F --> F4["Efficient evaluation order"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

---

## 🚀 JavaScript 决策能力精进时间表

### ⚡ **接下来 5 分钟可以做什么**
- [ ] 在浏览器控制台中练习比较运算符
- [ ] 编写一个检查年龄的简单 if-else 语句
- [ ] 尝试挑战：使用三元运算符重写 if-else
- [ ] 测试不同的“真值”和“假值”会发生什么

### 🎯 <strong>这一小时内可以完成的事</strong>
- [ ] 完成课后测验并复习任何令人困惑的概念
- [ ] 根据 GitHub Copilot 挑战构建一个综合成绩计算器
- [ ] 为现实场景创建一个简单的决策树（例如选择穿什么）
- [ ] 练习使用逻辑运算符组合多个条件
- [ ] 尝试在不同场景中使用 switch 语句

### 📅 <strong>一周逻辑能力精进计划</strong>
- [ ] 使用有创意的示例完成运算符作业
- [ ] 使用各种条件结构构建一个迷你测验应用
- [ ] 创建一个检查多个输入条件的表单验证器
- [ ] 练习 Josh Comeau 的[运算符查找工具](https://joshwcomeau.com/operator-lookup/)中的练习
- [ ] 重构现有代码，使用更合适的条件结构
- [ ] 学习短路求值及其对性能的影响

### 🌟 <strong>一个月的蜕变</strong>
- [ ] 掌握复杂的嵌套条件，同时保持代码的可读性
- [ ] 构建一个具有精密决策逻辑的应用
- [ ] 通过改进现有项目中的条件逻辑，为开源项目做贡献
- [ ] 向他人讲解不同的条件结构，以及各自的适用场景
- [ ] 探索使用函数式编程方法处理条件逻辑
- [ ] 创建一份个人条件逻辑最佳实践参考指南

### 🏆 <strong>决策能力冠军最终回顾</strong>

**庆祝你在逻辑思维方面取得的精进：**
- 你成功实现过的最复杂的决策逻辑是什么？
- 哪种条件结构让你觉得最自然？为什么？
- 了解逻辑运算符后，你解决问题的方式发生了怎样的变化？
- 哪种现实应用会受益于精密的决策逻辑？

```mermaid
journey
    title Your Logical Thinking Evolution
    section Today
      Boolean Confusion: 3: You
      If-Else Understanding: 4: You
      Operator Recognition: 5: You
    section This Week
      Complex Conditions: 4: You
      Switch Mastery: 5: You
      Logical Combinations: 5: You
    section Next Month
      Advanced Patterns: 5: You
      Performance Awareness: 5: You
      Teaching Others: 5: You
```

> 🧠 **你已经掌握了数字化决策的艺术！** 每个交互式应用都依赖条件逻辑，以便针对用户操作和不断变化的条件做出智能响应。现在，你已经了解如何让程序思考、评估并选择适当的响应。这一逻辑基础将为你构建的每个动态应用提供动力！🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->