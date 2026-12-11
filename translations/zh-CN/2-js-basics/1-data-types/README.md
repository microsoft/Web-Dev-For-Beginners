# JavaScript 基础：数据类型

![JavaScript 基础 - 数据类型](../../../../translated_images/zh-CN/webdev101-js-datatypes.4cc470179730702c.webp)
> 手绘笔记： [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Data Types Adventure
    section Foundation
      Variables & Constants: 5: You
      Declaration Syntax: 4: You
      Assignment Concepts: 5: You
    section Core Types
      Numbers & Math: 4: You
      Strings & Text: 5: You
      Booleans & Logic: 4: You
    section Apply Knowledge
      Type Conversion: 4: You
      Real-world Examples: 5: You
      Best Practices: 5: You
```

数据类型是 JavaScript 的基本概念之一，在你编写的每个程序中都会遇到。可以把数据类型想象成古代亚历山大图书馆员使用的档案系统——他们会为诗歌、数学和历史记录等卷轴安排特定的位置。JavaScript 也以类似的方式组织信息，为不同类型的数据设置不同类别。

在本课中，我们将探索 JavaScript 运作所依赖的核心数据类型。你将学习如何处理数字、文本、真/假值，并了解为什么为程序选择正确的类型至关重要。这些概念起初可能看起来很抽象，但经过练习后，它们会变得轻车熟路。

理解数据类型会让 JavaScript 中的其他内容都变得更加清晰。正如建筑师在建造大教堂之前需要了解不同的建筑材料，这些基础知识也将支撑你今后构建的一切。

## 课前测验
[课前测验](https://ff-quizzes.netlify.app/web/quiz/7)

本课介绍 JavaScript 的基础知识。JavaScript 是一种为 Web 提供交互功能的语言。

> 你可以在 [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-variables/?WT.mc_id=academic-77807-sagibbon)!

[![变量](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Variables in JavaScript")

[![JavaScript 中的数据类型](https://img.youtube.com/vi/AWfA95eLdq8/0.jpg)](https://youtube.com/watch?v=AWfA95eLdq8 "Data Types in JavaScript")

> 🎥 点击上方图片，观看有关变量和数据类型的视频

让我们从变量以及变量中存储的数据类型开始!

```mermaid
mindmap
  root((JavaScript Data))
    Variables
      let myVar
      const PI = 3.14
      var oldStyle
    Primitive Types
      number
        42
        3.14
        -5
      string
        "Hello"
        'World'
        `Template`
      boolean
        true
        false
      undefined
      null
    Operations
      Arithmetic
        + - * / %
      String Methods
        concatenation
        template literals
      Type Conversion
        implicit
        explicit
```

## 变量

变量是编程中的基本构建模块。就像中世纪炼金术士用来存放不同物质的标签罐一样，变量可以让你存储信息并为其取一个描述性名称，以便稍后引用。想记住某人的年龄？把它存储在名为 `age`的变量中。想跟踪用户的姓名？把它存储在名为 `userName`.

我们将重点介绍在 JavaScript 中创建变量的现代方法。你将在这里学到的技巧，体现了多年来语言的发展演变，以及编程社区积累的最佳实践。

创建并 <strong>声明</strong> 变量的语法如下 **[keyword] [name]**. 它由两个部分组成：

- <strong>关键字</strong>. 对于可以更改的变量，请使用 `let` ，对于保持不变的值，请使用 `const` 。
- <strong>变量名</strong>, 这是你自己选择的描述性名称。

✅ 关键字 `let` 在 ES6 中引入，它为变量提供了所谓的 _块级作用域_. 建议使用 `let` 或 `const` ，而不是较旧的 `var` 关键字。我们会在后续部分更深入地介绍块级作用域。

### 任务 - 使用变量

1. <strong>声明变量</strong>. 让我们先创建第一个变量：

    ```javascript
    let myVariable;
    ```

   **这段代码的作用:**
   - 这会告诉 JavaScript 创建一个名为 `myVariable`
   - 的存储位置
   - JavaScript 会在内存中为此变量分配空间 (该变量目前没有值)

2. <strong>赋予它一个值</strong>. 现在，让我们在变量中放入一些内容：

    ```javascript
    myVariable = 123;
    ```

   **赋值的工作原理:**
   - 运算符 `=` 会将值 123 赋给我们的变量
   - 现在变量包含这个值，而不再是未定义状态
   - 你可以在代码中使用 `myVariable`

   > 注意：本课中使用 `=` 表示使用“赋值运算符”来为变量设置值。它并不表示相等。

3. <strong>用更聪明的方法</strong>. 其实，我们可以把这两个步骤合并起来：

    ```javascript
    let myVariable = 123;
    ```

    **这种方法效率更高:**
    - 你在一条语句中声明变量并赋予其一个值
    - 这是开发人员的标准做法
    - 在保持清晰的同时减少代码长度

4. <strong>改变主意</strong>. 如果我们想存储另一个数字呢？

   ```javascript
   myVariable = 321;
   ```

   **了解重新赋值:**
   - 变量现在包含 321，而不是 123
   - 之前的值会被替换——变量一次只能存储一个值
   - 这种可变性是使用 `let`

   声明的变量的关键特征! ✅ 试试看 `let myVariable = 123`你可以直接在浏览器中编写 JavaScript。打开浏览器窗口并进入开发者工具。在控制台中，你会看到一个提示符；输入 `myVariable`，按回车键，然后输入

### 🧠 **。会发生什么？注意，你会在后续课程中进一步了解这些概念。**

**变量掌握度检查：熟悉变量:**
- 看看你对变量掌握得怎么样
- 你能解释声明变量和给变量赋值之间的区别吗？
- 如果在声明变量之前尝试使用它，会发生什么？ `let` 什么时候你会选择 `const` 而不是

```mermaid
stateDiagram-v2
    [*] --> Declared: let myVar
    Declared --> Assigned: myVar = 123
    Assigned --> Reassigned: myVar = 456
    Assigned --> [*]: Variable ready!
    Reassigned --> [*]: Updated value
    
    note right of Declared
        Variable exists but
        has no value (undefined)
    end note
    
    note right of Assigned
        Variable contains
        the value 123
    end note
```

> <strong>快速提示</strong>: 把变量想象成贴有标签的储物盒。你创建一个盒子 (`let`)，把东西放进去 (`=`)，之后还可以根据需要替换里面的内容!

## 常量

有时你需要存储在程序运行期间不应更改的信息。可以把常量想象成古希腊欧几里得确立的数学原理——一旦得到证明并记录下来，就会固定不变，供后世查阅。

常量的工作方式与变量类似，但有一项重要限制：一旦为常量赋值，就不能再更改。不可变性有助于防止程序中的关键值被意外修改。

常量的声明和初始化遵循与变量相同的概念，只是 `const` 关键字不同。常量通常使用全大写字母命名。

```javascript
const MY_VARIABLE = 123;
```

**这段代码的作用如下:**
- <strong>创建</strong> 一个名为 `MY_VARIABLE` 的常量，并将其值设为 123
- <strong>使用</strong> 常量的大写命名约定
- <strong>防止</strong> 此值今后发生任何更改

常量有两条主要规则：

- <strong>必须立即为其赋值</strong> ——不允许空常量!
- <strong>永远不能更改其值</strong> ——如果你尝试更改，JavaScript 会抛出错误。来看一下：

   <strong>简单值</strong> - 以下操作不允许：
   
      ```javascript
      const PI = 3;
      PI = 4; // not allowed
      ```

   **需要记住的内容:**
   - <strong>尝试</strong> 为常量重新赋值会导致错误
   - <strong>保护</strong> 重要值，避免其被意外更改
   - <strong>确保</strong> 该值在整个程序中保持一致
 
   <strong>对象引用受到保护</strong> - 以下操作不允许：
   
      ```javascript
      const obj = { a: 3 };
      obj = { b: 5 } // not allowed
      ```

   **理解这些概念:**
   - <strong>防止</strong> 将整个对象替换为一个新对象
   - <strong>保护</strong> 对原始对象的引用
   - <strong>保持</strong> 对象在内存中的身份

    **Object value is not protected** - The following IS allowed:
    
      ```javascript
      const obj = { a: 3 };
      obj.a = 5;  // allowed
      ```

      **Breaking down what happens here:**
      - **Modifies** the property value inside the object
      - **Keeps** the same object reference
      - **Demonstrates** that object contents can change while the reference stays constant

   > 注意， `const` 表示该引用受到保护，不会被重新赋值。不过，其值并非 _不可变_ ，仍然可以更改，尤其是当它是对象这类复杂结构时。

## 数据类型

JavaScript 会将信息组织成不同类别，这些类别称为数据类型。这一概念类似于古代学者对知识的分类——亚里士多德区分了不同类型的推理，并认识到逻辑原则不能一概应用于诗歌、数学和自然哲学。

数据类型很重要，因为不同操作适用于不同类型的信息。正如你不能对一个人的姓名进行算术运算，也不能对数学方程按字母排序一样，JavaScript 要求每种操作都使用适当的数据类型。理解这一点可以避免错误，让代码更加可靠。

变量可以存储许多不同类型的值，例如数字和文本。这些不同类型的值称为 <strong>数据类型</strong>. 数据类型是软件开发的重要组成部分，因为它能帮助开发人员决定代码应如何编写以及软件应如何运行。此外，有些数据类型具有独特的功能，可以转换值或从值中提取更多信息。

✅ 数据类型也称为 JavaScript 原始数据类型，因为它们是该语言提供的最低级别数据类型。共有 7 种原始数据类型：字符串、数字、bigint、布尔值、undefined、null 和 symbol。花一分钟想象一下每种原始类型可能表示什么。什么是 `zebra`？那么 `0`? `true`?

### 数字

数字是 JavaScript 中最直观的数据类型。无论是像 42 这样的整数、像 3.14 这样的小数，还是像 -5 这样的负数，JavaScript 都会以统一的方式处理它们。

还记得之前的变量吗？我们存储的 123 实际上就是数字类型：

```javascript
let myVariable = 123;
```

**主要特征:**
- JavaScript 会自动识别数值
- 你可以使用这些变量执行数学运算
- 无需显式声明类型

变量可以存储各种类型的数字，包括小数和负数。数字也可以与算术运算符一起使用，相关内容将在 [下一节](#arithmetic-operators).

```mermaid
flowchart LR
    A["🔢 Numbers"] --> B["➕ Addition"]
    A --> C["➖ Subtraction"]
    A --> D["✖️ Multiplication"]
    A --> E["➗ Division"]
    A --> F["📊 Remainder %"]
    
    B --> B1["1 + 2 = 3"]
    C --> C1["5 - 3 = 2"]
    D --> D1["4 * 3 = 12"]
    E --> E1["10 / 2 = 5"]
    F --> F1["7 % 3 = 1"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### 算术运算符

算术运算符可用于在 JavaScript 中执行数学计算。这些运算符遵循数学家沿用数百年的相同原理——与发展出代数符号的学者花拉子米等人的著作中出现的符号相同。

这些运算符的工作方式与传统数学中的预期一致：加号用于加法，减号用于减法，依此类推。

执行算术运算时可以使用多种运算符，下面列出了一些：

| 符号 | 说明                                                              | 示例                          |
| ------ | ------------------------------------------------------------------------ | -------------------------------- |
| `+`    | <strong>加法</strong>: 计算两个数字的和                          | `1 + 2 //expected answer is 3`   |
| `-`    | <strong>减法</strong>: 计算两个数字的差                | `1 - 2 //expected answer is -1`  |
| `*`    | <strong>乘法</strong>: 计算两个数字的乘积                | `1 * 2 //expected answer is 2`   |
| `/`    | <strong>除法</strong>: 计算两个数字相除的商                     | `1 / 2 //expected answer is 0.5` |
| `%`    | <strong>取余</strong>: 计算两个数字相除后的余数 | `1 % 2 //expected answer is 1`   |

✅ 试试看! 在浏览器的控制台中尝试执行算术运算。结果是否让你感到意外？

### 🧮 **数学能力检查：自信地进行计算**

**测试你对算术的理解:**
- 有什么区别？ `/` (除法) 和 `%` (取余)?
- 你能预测 `10 % 3` 的结果吗？ (提示：结果不是 3.33……)
- 取余运算符在编程中可能有什么用？

```mermaid
pie title "JavaScript Number Operations Usage"
    "Addition (+)" : 35
    "Subtraction (-)" : 20
    "Multiplication (*)" : 20
    "Division (/)" : 15
    "Remainder (%)" : 10
```

> <strong>现实应用提示</strong>: 取余运算符 (%) 非常适合用来检查数字是偶数/还是奇数、创建模式或循环遍历数组!

### 字符串

在 JavaScript 中，文本数据以字符串表示。“字符串”一词源于将字符按顺序串联起来的概念，就像中世纪修道院里的抄写员在手稿中将字母连接起来组成单词和句子一样。

字符串是 Web 开发的基础。网站上显示的所有文本——用户名、按钮标签、错误消息和内容——都以字符串数据的形式处理。理解字符串对于创建功能完善的用户界面至关重要。

字符串是由单引号或双引号括起来的一组字符。

```javascript
'This is a string'
"This is also a string"
let myString = 'This is a string value stored in a variable';
```

**理解这些概念:**
- <strong>使用</strong> 单引号 `'` 或双引号 `"` 来定义字符串
- <strong>存储</strong> 可以包含字母、数字和符号的文本数据
- <strong>将</strong> 字符串值赋给变量，以供后续使用
- <strong>需要</strong> 引号来区分文本和变量名

编写字符串时记得使用引号，否则 JavaScript 会将其视为变量名。

```mermaid
flowchart TD
    A["📝 Strings"] --> B["Single Quotes"]
    A --> C["Double Quotes"]
    A --> D["Template Literals"]
    
    B --> B1["'Hello World'"]
    C --> C1["\"Hello World\""]
    D --> D1["`Hello \${name}`"]
    
    E["String Operations"] --> F["Concatenation"]
    E --> G["Template Insertion"]
    E --> H["Length & Methods"]
    
    F --> F1["'Hello' + ' ' + 'World'"]
    G --> G1["`Hello \${firstName} \${lastName}`"]
    H --> H1["myString.length"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style D fill:#e8f5e8
    style G fill:#e8f5e8
```

### 格式化字符串

字符串操作可以让你组合文本元素、加入变量，并创建能够响应程序状态的动态内容。这种技术能让你以编程方式构造文本。

你经常需要将多个字符串连接在一起——这个过程称为串联。

要 <strong>串联</strong> 两个或更多字符串，也就是将它们连接起来，请使用 `+` 运算符。

```javascript
let myString1 = "Hello";
let myString2 = "World";

myString1 + myString2 + "!"; //HelloWorld!
myString1 + " " + myString2 + "!"; //Hello World!
myString1 + ", " + myString2 + "!"; //Hello, World!
```

**下面逐步说明其中发生的过程:**
- <strong>使用</strong> 运算符组合多个字符串 `+` 运算符
- <strong>将</strong> 字符串直接连接起来，第一个示例中没有空格
- <strong>添加</strong> 空格字符 `" "` 在字符串之间，使其更易于阅读
- <strong>插入</strong> 逗号等标点符号，以便正确格式化

✅ 为什么 `1 + 1 = 2` 在 JavaScript 中，而 `'1' + '1' = 11?` 呢？想一想。那又该如何理解 `'1' + 1`?

<strong>模板字符串</strong> 是另一种格式化字符串的方式，只不过它使用反引号  而不是引号。任何非纯文本内容都必须放在占位符 `${ }`中。这包括任何可能是字符串的变量。

```javascript
let myString1 = "Hello";
let myString2 = "World";

`${myString1} ${myString2}!` //Hello World!
`${myString1}, ${myString2}!` //Hello, World!
```

**让我们逐一了解各个部分:**
- <strong>使用</strong> 反引号 `` ` `` 而不是常规引号来创建模板字符串
- <strong>直接嵌入</strong> 变量，使用 `${}` 占位符语法
- <strong>完全保留</strong> 所写的空格和格式
- <strong>提供</strong> 一种更简洁的方式来创建包含变量的复杂字符串

这两种方法都能实现你的格式化目标，但模板字符串会保留所有空格和换行符。

✅ 什么时候该使用模板字符串，而不是普通字符串？

### 🔤 **字符串精通度检查：文本处理信心测验**

**评估你的字符串技能:**
- 你能解释为什么 `'1' + '1'` 等于 `'11'` 而不是 `2`?
- 你觉得哪种字符串方法更易读：字符串拼接还是模板字符串？
- 如果忘记在字符串两侧加引号，会发生什么？

```mermaid
stateDiagram-v2
    [*] --> PlainText: "Hello"
    [*] --> Variable: name = "Alice"
    PlainText --> Concatenated: + " " + name
    Variable --> Concatenated
    PlainText --> Template: `Hello ${name}`
    Variable --> Template
    Concatenated --> Result: "Hello Alice"
    Template --> Result
    
    note right of Concatenated
        Traditional method
        More verbose
    end note
    
    note right of Template
        Modern ES6 syntax
        Cleaner & more readable
    end note
```

> <strong>专业提示</strong>: 对于复杂的字符串构建，通常更推荐使用模板字符串，因为它们更易读，而且能出色地处理多行字符串!

### 布尔值

布尔值是最简单的数据形式：它们只能取两个值之一—— `true` 或 `false`。这种二进制逻辑系统可以追溯到 19 世纪数学家 George Boole 的研究，他发展了布尔代数。

尽管布尔值很简单，但它们对程序逻辑至关重要。它们能让代码根据条件做出决定——例如用户是否已登录、按钮是否被点击，或是否满足某些条件。

布尔值只能是两个值： `true` 或 `false`。当满足特定条件时，布尔值可以帮助决定应该运行哪些代码行。在许多情况下， [运算符](#arithmetic-operators) 有助于设置布尔值，你也会经常看到并编写使用运算符初始化变量或更新变量值的代码。

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

**在上面的示例中，我们:**
- <strong>创建了</strong> 一个用于存储布尔值的变量 `true`
- <strong>演示了</strong> 如何存储布尔值 `false`
- <strong>使用了</strong> 准确的关键字 `true` 并且 `false` (无需加引号)
- <strong>为</strong> 在条件语句中使用这些变量做好了准备

✅ 如果一个变量的求值结果为布尔值 `true`，就可以将其视为“真值”。有趣的是，在 JavaScript 中， [除非被定义为假值，否则所有值都是真值](https://developer.mozilla.org/docs/Glossary/Truthy).

```mermaid
flowchart LR
    A["🔘 Boolean Values"] --> B["true"]
    A --> C["false"]
    
    D["Truthy Values"] --> D1["'hello'"]
    D --> D2["42"]
    D --> D3["[]"]
    D --> D4["{}"]
    
    E["Falsy Values"] --> E1["false"]
    E --> E2["0"]
    E --> E3["''"]
    E --> E4["null"]
    E --> E5["undefined"]
    E --> E6["NaN"]
    
    style B fill:#e8f5e8
    style C fill:#ffebee
    style D fill:#e3f2fd
    style E fill:#fff3e0
```

### 🎯 **布尔逻辑检查：决策能力**

**测试你对布尔值的理解:**
- 你觉得为什么 JavaScript 除了 `true` 和 `false`?
- 之外，还有“真值”和“假值”？你能判断以下哪一个是假值吗： `0`, `"0"`, `[]`, `"false"`?
- 布尔值如何帮助控制程序流程？

```mermaid
pie title "Common Boolean Use Cases"
    "Conditional Logic" : 40
    "User State" : 25
    "Feature Toggles" : 20
    "Validation" : 15
```

> <strong>请记住</strong>: 在 JavaScript 中，只有 6 个值是假值： `false`, `0`, `""`, `null`, `undefined`、以及 `NaN`。其他所有值都是真值!

---

## 📊 <strong>你的数据类型工具包总结</strong>

```mermaid
graph TD
    A["🎯 JavaScript Data Types"] --> B["📦 Variables"]
    A --> C["🔢 Numbers"]
    A --> D["📝 Strings"]
    A --> E["🔘 Booleans"]
    
    B --> B1["let mutable"]
    B --> B2["const immutable"]
    
    C --> C1["42, 3.14, -5"]
    C --> C2["+ - * / %"]
    
    D --> D1["'quotes' or \\\"quotes\\\""]
    D --> D2["`template literals`"]
    
    E --> E1["true or false"]
    E --> E2["truthy vs falsy"]
    
    F["⚡ Key Concepts"] --> F1["Type matters for operations"]
    F --> F2["JavaScript is dynamically typed"]
    F --> F3["Variables can change types"]
    F --> F4["Naming is case-sensitive"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**描述:** 创建一个个人信息管理器，展示你在本课中学到的所有 JavaScript 数据类型，同时处理现实场景中的数据。

**提示:** 编写一个 JavaScript 程序，创建一个用户资料对象，其中包含一个人的姓名 (string)、年龄 (number)、是否为学生的状态 (boolean)、以数组形式存储的喜爱颜色，以及一个包含街道、城市和邮政编码属性的地址对象。添加用于显示资料信息和更新单个字段的函数。确保演示字符串拼接、模板字符串、对年龄进行算术运算，以及用于学生状态的布尔逻辑。

进一步了解 [Agent 模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 请点击此处。

## 🚀 挑战

JavaScript 中有些行为会让开发者措手不及。下面是一个值得探索的经典示例：试着在浏览器控制台中输入： `let age = 1; let Age = 2; age == Age` 并观察结果。它会返回 `false` ——你能弄清楚原因吗？

这是值得了解的众多 JavaScript 行为之一。熟悉这些特性有助于你编写更可靠的代码，并更有效地调试问题。

## 课后测验
[课后测验](https://ff-quizzes.netlify.app/web/quiz/8)

## 复习与自主学习

看看 [这份 JavaScript 练习清单](https://css-tricks.com/snippets/javascript/) 并尝试一道题。你学到了什么？

## 作业

[数据类型练习](assignment.md)

## 🚀 你的 JavaScript 数据类型精通时间表

### ⚡ **接下来 5 分钟内可以完成的事**
- [ ] 打开浏览器控制台，创建 3 个不同数据类型的变量
- [ ] 尝试这个挑战： `let age = 1; let Age = 2; age == Age` 弄清楚为什么结果是 false
- [ ] 练习用你的姓名和最喜欢的数字进行字符串拼接
- [ ] 测试将数字与字符串相加会发生什么

### 🎯 <strong>这一小时内可以完成的事</strong>
- [ ] 完成课后测验，并复习任何让你感到困惑的概念
- [ ] 创建一个迷你计算器，实现两个数字的加、减、乘、除
- [ ] 使用模板字符串构建一个简单的姓名格式化工具
- [ ] 探索 `==` 和 `===` 比较运算符之间的差异
- [ ] 练习不同数据类型之间的转换

### 📅 **打好 JavaScript 基础的一周**
- [ ] 充满信心并发挥创意地完成作业
- [ ] 使用学过的所有数据类型创建个人资料对象
- [ ] 使用 [CSS-Tricks 上的 JavaScript 练习](https://css-tricks.com/snippets/javascript/)
- [ ] 使用布尔逻辑构建一个简单的表单验证器
- [ ] 尝试使用数组和对象数据类型 (预览后续课程内容)
- [ ] 加入 JavaScript 社区，并提出有关数据类型的问题

### 🌟 <strong>一个月后的蜕变</strong>
- [ ] 将数据类型知识融入更大型的编程项目
- [ ] 理解在实际应用中何时以及为何使用每种数据类型
- [ ] 帮助其他初学者理解 JavaScript 基础知识
- [ ] 构建一个管理不同类型用户数据的小型应用程序
- [ ] 探索类型强制转换和严格相等性等高级数据类型概念
- [ ] 通过改进文档为开源 JavaScript 项目做贡献

### 🧠 <strong>数据类型精通度最终回顾</strong>

**为你打下的 JavaScript 基础喝彩:**
- 哪种数据类型的行为最让你感到意外？
- 你觉得自己有多大把握向朋友解释变量与常量的区别？
- 你发现的关于 JavaScript 类型系统最有趣的事情是什么？
- 你能想象用这些基础知识构建哪种现实应用？

```mermaid
journey
    title Your JavaScript Confidence Journey
    section Today
      Confused: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Understanding: 5: You
      Building: 5: You
    section Next Month
      Problem Solving: 5: You
      Teaching Others: 5: You
      Real Projects: 5: You
```

> 💡 **你已经打下了基础!** 理解数据类型就像是在写故事之前先学习字母。你编写的每个 JavaScript 程序都会用到这些基本概念。现在，你已经具备了构建交互式网站、动态应用程序以及用代码解决现实问题的基础。欢迎来到精彩的 JavaScript 世界！! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->