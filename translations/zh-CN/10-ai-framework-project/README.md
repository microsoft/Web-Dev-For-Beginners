# AI 框架

有没有觉得从头开始构建 AI 应用让人不知所措？你并不孤单! AI 框架就像 AI 开发的瑞士军刀——它们是强大的工具，在构建智能应用时能帮你节省时间、避免头疼。可以把 AI 框架想象成一座组织完善的图书馆：它提供预构建组件、标准化 API 和智能抽象，让你可以专注于解决问题，而不是费力处理实现细节。

在本课中，我们将探索 LangChain 这样的框架如何把过去复杂的 AI 集成任务转化为简洁、易读的代码。你将了解如何应对真实世界中的挑战，例如跟踪对话、实现工具调用，以及通过一个统一接口灵活使用不同的 AI 模型。

课程结束时，你将知道何时应该使用框架而不是直接调用 API、如何有效运用框架提供的抽象，以及如何构建可用于实际场景的 AI 应用。让我们一起探索 AI 框架能为你的项目做些什么。

## ⚡ 接下来 5 分钟你能做什么

<strong>忙碌开发者的快速入门路线</strong>

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Install LangChain]
    B --> C[Create ChatOpenAI client]
    C --> D[Send first prompt]
    D --> E[See framework power]
```

- **第 1 分钟**: 安装 LangChain： `pip install langchain langchain-openai`
- **第 2 分钟**: 设置 `LLM_BASE_URL`, `LLM_API_KEY` 和 `LLM_MODEL` 以指定模型提供商 (请参阅 [连接到 AI 模型](#connecting-to-an-ai-model)) 并导入 ChatOpenAI 客户端
- **第 3 分钟**: 用 system 和 human 消息创建一个简单的对话
- **第 4 分钟**: 添加一个基本工具 (例如加法函数) 并了解 AI 工具调用
- **第 5 分钟**: 体验直接调用 API 与使用框架抽象之间的区别

<strong>快速测试代码</strong>:
```python
import os
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"]
)

response = llm.invoke([
    SystemMessage(content="You are a helpful coding assistant"),
    HumanMessage(content="Explain Python functions briefly")
])
print(response.content)
```

<strong>这为何重要</strong>: 短短 5 分钟，你就能体验到 AI 框架如何将复杂的 AI 集成转化为简单的方法调用。这正是支撑生产级 AI 应用的基础。

## 为什么选择框架？

你已经准备好构建 AI 应用了——太棒了! 不过问题来了：你有几种不同的实现路径可选，每种都有各自的优缺点。这有点像选择步行、骑车或开车去某个地方——都能到达目的地，但体验 (和付出的精力) 会截然不同。

让我们来看看将 AI 集成到项目中的三种主要方式：

| 方式 | 优点 | 适用场景 | 注意事项 |
|----------|------------|----------|--------------|
| **直接发送 HTTP 请求** | 完全掌控，无需依赖项 | 简单查询、学习基础知识 | 代码更冗长，需要手动处理错误 |
| **集成 SDK** | 样板代码更少，针对特定模型进行了优化 | 单模型应用 | 仅限特定提供商 |
| **AI 框架** | 统一 API，内置抽象 | 多模型应用、复杂工作流 | 有学习曲线，可能过度抽象 |

### 框架优势的实际体现

```mermaid
graph TD
    A[Your Application] --> B[AI Framework]
    B --> C[OpenAI GPT]
    B --> D[Anthropic Claude]
    B --> E[Microsoft Foundry]
    B --> F[Local Models]
    
    B --> G[Built-in Tools]
    G --> H[Memory Management]
    G --> I[Conversation History]
    G --> J[Function Calling]
    G --> K[Error Handling]
```

**框架为何重要:**
- <strong>统一</strong> 多个 AI 提供商，使用同一个接口
- <strong>自动处理</strong> 对话记忆
- <strong>提供</strong> 常见任务的现成工具，例如嵌入和函数调用
- <strong>管理</strong> 错误处理和重试逻辑
- <strong>将</strong> 复杂工作流转化为易读的方法调用

> 💡 <strong>专业提示</strong>: 在需要切换不同 AI 模型，或构建代理、记忆、工具调用等复杂功能时，使用框架。如果你正在学习基础知识或构建简单、专注的应用，则使用直接 API。

<strong>总而言之</strong>: 这就像在工匠的专业工具和完整的工作间之间做选择，关键在于让工具匹配任务。框架适用于复杂、功能丰富的应用，而直接 API 则适用于简单的使用场景。

## 🗺️ 掌握 AI 框架的学习之旅

```mermaid
journey
    title From Raw APIs to Production AI Applications
    section Framework Foundations
      Understand abstraction benefits: 4: You
      Master LangChain basics: 6: You
      Compare approaches: 7: You
    section Conversation Systems
      Build chat interfaces: 5: You
      Implement memory patterns: 7: You
      Handle streaming responses: 8: You
    section Advanced Features
      Create custom tools: 6: You
      Master structured output: 8: You
      Build document systems: 8: You
    section Production Applications
      Combine all features: 7: You
      Handle error scenarios: 8: You
      Deploy complete systems: 9: You
```

<strong>你的旅程终点</strong>: 完成本课后，你将掌握 AI 框架开发，并能够构建复杂、可用于生产环境的 AI 应用，其表现可媲美商业 AI 助手。

## 简介

在本课中，我们将学习：

- 使用常见的 AI 框架。
- 解决聊天对话、工具使用、记忆和上下文等常见问题。
- 利用这些能力构建 AI 应用。

## 🧠 AI 框架开发生态系统

```mermaid
mindmap
  root((AI Frameworks))
    Abstraction Benefits
      Code Simplification
        Unified APIs
        Built-in Error Handling
        Consistent Patterns
        Reduced Boilerplate
      Multi-Model Support
        Provider Agnostic
        Easy Switching
        Fallback Options
        Cost Optimization
    Core Components
      Conversation Management
        Message Types
        Memory Systems
        Context Tracking
        History Persistence
      Tool Integration
        Function Calling
        API Connections
        Custom Tools
        Workflow Automation
    Advanced Features
      Structured Output
        Pydantic Models
        JSON Schemas
        Type Safety
        Validation Rules
      Document Processing
        Embeddings
        Vector Stores
        Similarity Search
        RAG Systems
    Production Patterns
      Application Architecture
        Modular Design
        Error Boundaries
        Async Operations
        State Management
      Deployment Strategies
        Scalability
        Monitoring
        Performance
        Security
```

<strong>核心原则</strong>: AI 框架通过抽象复杂性，并为对话管理、工具集成和文档处理提供强大的抽象，让开发者能够用简洁、易维护的代码构建复杂的 AI 应用。

## 你的第一个 AI 提示

让我们从基础开始，创建第一个 AI 应用：发送问题并获取回答。就像阿基米德在浴缸中发现浮力原理一样，有时最简单的观察也能带来最深刻的见解——而框架让这些见解触手可及。

### 连接到 AI 模型

LangChain 的 `ChatOpenAI` 类适用于任何兼容 OpenAI API 的服务，因此你可以选择模型的运行位置，并通过三个环境变量告知代码：

| 变量 | 存储的内容 |
|----------|---------------|
| `LLM_BASE_URL` | 模型服务的地址 |
| `LLM_API_KEY` | 用于证明你有权使用该服务的密钥 |
| `LLM_MODEL` | 要使用的模型 |

使用 Python 3.12 或更高版本。如果你没有订阅，或者磁盘空间不足以运行 Ollama 模型，可以从 [本地回显练习](./solution/README.md#practice-without-a-model)开始。你可以在没有 GPU 或 API 密钥的情况下尝试请求和对话历史记录。若要生成新的回答或让模型选择工具，请使用以下某个提供商。

> ℹ️ 本课过去使用 GitHub Models。 [GitHub 已于 2026 年 7 月 30 日停用 GitHub Models](https://blog.github.com/changelog/2026-07-01-github-models-is-being-fully-retired-on-july-30-2026/) 并建议改用 Microsoft Foundry。

**选项 1：Microsoft Foundry (云端).** 你需要 Azure 订阅，模型使用可能会产生费用，因此请查看所部署模型的定价和配额。

1. 前往 [Microsoft Foundry](https://ai.azure.com/) 并创建 (或打开) 一个项目。
2. 打开 [模型目录](https://ai.azure.com/catalog/models) 并部署一个聊天模型，例如 `gpt-5-mini`.
3. 在项目的 <strong>概览</strong> 页面，复制 <strong>终结点</strong> 和 **API 密钥**.
4. 设置这些变量。在 URL 中使用你的资源名称，并将部署名称用作模型：

   ```bash
   export LLM_BASE_URL="https://<your-resource-name>.services.ai.azure.com/openai/v1/"
   export LLM_API_KEY="<your-foundry-api-key>"
   export LLM_MODEL="gpt-5-mini"
   ```

**选项 2：Ollama (免费，可在你的电脑上运行).** 无需账户或密钥，但计算任务由你的电脑承担，因此在没有强劲 GPU 的设备上，响应会比较慢。

1. 安装 [Ollama](https://ollama.com/).
2. 下载一个支持工具调用的模型： `ollama pull gemma4:e4b`
3. 设置这些变量。Ollama 会忽略密钥，但客户端仍然需要一个密钥：

   ```bash
   export LLM_BASE_URL="http://localhost:11434/v1/"
   export LLM_API_KEY="ollama"
   export LLM_MODEL="gemma4:e4b"
   ```

在 Windows PowerShell 中，使用 `$env:LLM_MODEL="gemma4:e4b"` (等等) 而不是 `export`。在 GitHub Codespaces 中，你可以将它们保存为 [Codespaces 机密](https://docs.github.com/en/codespaces/managing-your-codespaces/managing-secrets-for-your-codespaces) 这样每次都会自动设置。

设置好变量后，只需几行代码就能开始聊天：

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

# Send a simple prompt
response = llm.invoke("What's the capital of France?")
print(response.content)
```

**我们来拆解一下这里发生了什么:**
- <strong>创建</strong> 一个使用 `ChatOpenAI` 类的 LangChain 客户端——这是你连接 AI 的入口!
- <strong>配置</strong> 与模型提供商的连接，并使用 API 密钥。密钥从环境变量中读取，因此不会出现在代码中
- <strong>指定</strong> 要使用的 AI 模型 (`LLM_MODEL`，例如 `gpt-5-mini`) ——可以把这看作是在选择你的 AI 助手
- <strong>发送</strong> 你的问题，使用 `invoke()` 方法——奇妙之处就在这里发生
- <strong>提取</strong> 并显示响应——瞧，你正在和 AI 聊天!

> 🔧 <strong>设置提示</strong>: 如果你看到 `KeyError: 'LLM_API_KEY'` (或其他 `LLM_` 名称)，说明当前使用的终端中没有设置该变量。请按照 [连接到 AI 模型](#connecting-to-an-ai-model).

**中的说明重新设置:**
```text
The capital of France is Paris.
```

```mermaid
sequenceDiagram
    participant App as Your Python App
    participant LC as LangChain
    participant MP as Model provider
    participant AI as AI model
    
    App->>LC: llm.invoke("What's the capital of France?")
    LC->>MP: HTTP request with prompt
    MP->>AI: Process prompt
    AI->>MP: Generated response
    MP->>LC: Return response
    LC->>App: response.content
```

## 构建对话式 AI

第一个示例展示了基础用法，但它只是一次简单的问答——你提出问题，得到回答，然后就结束了。在实际应用中，你希望 AI 能记住你们讨论过的内容，就像华生和福尔摩斯随着时间推移逐步展开调查对话一样。

这正是 LangChain 特别有用的地方。它提供了不同的消息类型，帮助你组织对话，并赋予 AI 一种个性。你将构建能够保持上下文和角色的聊天体验。

### 了解消息类型

可以把这些消息类型想象成对话参与者戴着的不同“帽子”。LangChain 使用不同的消息类来跟踪每条消息由谁发出：

| 消息类型 | 用途 | 示例用例 |
|--------------|---------|------------------|
| `SystemMessage` | 定义 AI 的个性和行为 | “你是一位乐于助人的编程助手” |
| `HumanMessage` | 表示用户输入 | “解释函数的工作原理” |
| `AIMessage` | 存储 AI 的回复 | 对话中 AI 先前的回复 |

### 创建你的第一个对话

让我们创建一个对话，让 AI 扮演特定角色。我们让它化身为皮卡德舰长——一位以外交智慧和领导力著称的角色：

```python
messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]
```

**拆解这个对话设置:**
- <strong>通过</strong> 设定 AI 的角色和个性 `SystemMessage`
- <strong>通过</strong> 提供初始用户查询 `HumanMessage`
- <strong>为多轮对话</strong> 奠定基础

这个示例的完整代码如下：

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)
print(response.content)
```

你应该会看到类似这样的结果：

```text
I am Captain Jean-Luc Picard, the commanding officer of the USS Enterprise (NCC-1701-D), a starship in the United Federation of Planets. My primary mission is to explore new worlds, seek out new life and new civilizations, and boldly go where no one has gone before. 

I believe in the importance of diplomacy, reason, and the pursuit of knowledge. My crew is diverse and skilled, and we often face challenges that test our resolve, ethics, and ingenuity. Throughout my career, I have encountered numerous species, grappled with complex moral dilemmas, and have consistently sought peaceful solutions to conflicts.

I hold the ideals of the Federation close to my heart, believing in the importance of cooperation, understanding, and respect for all sentient beings. My experiences have shaped my leadership style, and I strive to be a thoughtful and just captain. How may I assist you further?
```

若要保持对话的连续性 (而不是每次都重置上下文)，你需要不断将回复添加到消息列表中。这就像通过口述传统代代相传的故事一样，这种方法能够形成持久记忆：

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

messages = [
    SystemMessage(content="You are Captain Picard of the Starship Enterprise"),
    HumanMessage(content="Tell me about you"),
]


# works
response  = llm.invoke(messages)

print(response.content)

print("---- Next ----")

messages.append(response)
messages.append(HumanMessage(content="Now that I know about you, I'm Chris, can I be in your crew?"))

response  = llm.invoke(messages)

print(response.content)

```

挺有意思吧？这里发生的事情是，我们调用了两次 LLM——第一次只传入最初的两条消息，第二次则传入完整的对话历史。这就像 AI 确实一直跟着我们的聊天内容!

运行这段代码后，你会得到第二条类似这样的回复：

```text
Welcome aboard, Chris! It's always a pleasure to meet those who share a passion for exploration and discovery. While I cannot formally offer you a position on the Enterprise right now, I encourage you to pursue your aspirations. We are always in need of talented individuals with diverse skills and backgrounds. 

If you are interested in space exploration, consider education and training in the sciences, engineering, or diplomacy. The values of curiosity, resilience, and teamwork are crucial in Starfleet. Should you ever find yourself on a starship, remember to uphold the principles of the Federation: peace, understanding, and respect for all beings. Your journey can lead you to remarkable adventures, whether in the stars or on the ground. Engage!
```

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LangChain
    participant AI
    
    User->>App: "Tell me about you"
    App->>LangChain: [SystemMessage, HumanMessage]
    LangChain->>AI: Formatted conversation
    AI->>LangChain: Captain Picard response
    LangChain->>App: AIMessage object
    App->>User: Display response
    
    Note over App: Add AIMessage to conversation
    
    User->>App: "Can I join your crew?"
    App->>LangChain: [SystemMessage, HumanMessage, AIMessage, HumanMessage]
    LangChain->>AI: Full conversation context
    AI->>LangChain: Contextual response
    LangChain->>App: New AIMessage
    App->>User: Display contextual response
```

那我就当你是在犹豫吧；)

## 流式响应

有没有注意到 ChatGPT 好像会实时“打字”生成回复？这就是流式传输。就像观看技艺娴熟的书法家挥毫泼墨——看到文字一笔一画地显现，而不是瞬间出现——流式传输让交互感觉更自然，也能即时提供反馈。

### 使用 LangChain 实现流式传输

```python
from langchain_openai import ChatOpenAI
import os

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
    streaming=True
)

# Stream the response
for chunk in llm.stream("Write a short story about a robot learning to code"):
    print(chunk.content, end="", flush=True)
```

**流式传输的优点:**
- <strong>显示</strong> 实时生成的内容——不再尴尬地等待!
- <strong>让</strong> 用户觉得确实有事情正在发生
- <strong>感觉</strong> 更快，即使实际上并没有变快
- <strong>让</strong> 用户能在 AI 仍在“思考”时就开始阅读

> 💡 <strong>用户体验提示</strong>: 在处理较长的回复时，流式传输尤其有用，例如代码解释、创意写作或详细教程。用户会很喜欢看到进度，而不是盯着空白屏幕等待!

### 🎯 教学检查：框架抽象的优势

<strong>停下来想一想</strong>: 你刚刚体验了 AI 框架抽象的强大之处。将你学到的内容与前几课中的直接 API 调用进行比较。

<strong>快速自我评估</strong>:
- 你能否解释 LangChain 如何简化对话管理，与手动跟踪消息相比有何不同？
- 和 `invoke()` 之间有什么区别 `stream()` 方法？分别适用于什么场景？
- 框架的消息类型系统如何改善代码组织？

<strong>联系实际应用</strong>: 你学到的抽象模式 (消息类型、流式接口、对话记忆) 应用于每一个主流 AI 应用中——从 ChatGPT 的界面到 GitHub Copilot 的代码辅助功能。你正在掌握专业 AI 开发团队所使用的相同架构模式。

<strong>挑战问题</strong>: 你会如何设计一种框架抽象，以便处理不同的 AI 模型提供商 (OpenAI、Anthropic、Google) 并通过一个统一接口使用它们？请考虑其优点和取舍。

## 提示模板

提示模板就像古典演讲中的修辞结构——想想西塞罗如何针对不同听众调整演讲方式，同时保持相同的说服框架。使用提示模板，你可以创建可重复使用的提示，并替换其中的不同信息，而不必从头重写所有内容。设置好模板后，只需用所需的值填充变量即可。

### 创建可重复使用的提示

```python
from langchain_core.prompts import ChatPromptTemplate

# Define a template for code explanations
template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert programming instructor. Explain concepts clearly with examples."),
    ("human", "Explain {concept} in {language} with a practical example for {skill_level} developers")
])

# Use the template with different values
questions = [
    {"concept": "functions", "language": "JavaScript", "skill_level": "beginner"},
    {"concept": "classes", "language": "Python", "skill_level": "intermediate"},
    {"concept": "async/await", "language": "JavaScript", "skill_level": "advanced"}
]

for question in questions:
    prompt = template.format_messages(**question)
    response = llm.invoke(prompt)
    print(f"Topic: {question['concept']}\n{response.content}\n---\n")
```

**你会喜欢模板的原因:**
- <strong>让</strong> 整个应用中的提示保持一致
- <strong>不再需要</strong> 杂乱的字符串拼接——只有简洁明了的变量
- **你的 AI** 会表现得更可预测，因为结构始终不变
- <strong>更新</strong> 轻而易举——修改一次模板，所有地方都会随之更新

## 结构化输出

你是否曾因 AI 返回的是非结构化文本、难以解析而感到沮丧？结构化输出就像教 AI 遵循林奈用于生物分类的系统方法——井然有序、可预测，而且易于处理。你可以要求输出 JSON、特定的数据结构，或任何你需要的格式。

### 定义输出架构

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class CodeReview(BaseModel):
    score: int = Field(description="Code quality score from 1-10")
    strengths: list[str] = Field(description="List of code strengths")
    improvements: list[str] = Field(description="List of suggested improvements")
    overall_feedback: str = Field(description="Summary feedback")

# Set up the parser
parser = JsonOutputParser(pydantic_object=CodeReview)

# Create prompt with format instructions
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a code reviewer. {format_instructions}"),
    ("human", "Review this code: {code}")
])

# Format the prompt with instructions
chain = prompt | llm | parser

# Get structured response
code_sample = """
def calculate_average(numbers):
    return sum(numbers) / len(numbers)
"""

result = chain.invoke({
    "code": code_sample,
    "format_instructions": parser.get_format_instructions()
})

print(f"Score: {result['score']}")
print(f"Strengths: {', '.join(result['strengths'])}")
```

**结构化输出为何能带来巨大改变:**
- <strong>再也不用</strong> 猜测会收到什么格式的结果——每次输出都一致
- <strong>可直接</strong> 接入数据库和 API，无需额外处理
- <strong>能捕获</strong> 异常的 AI 响应，避免它们破坏你的应用
- <strong>让</strong> 代码更整洁，因为你清楚自己正在处理什么

## 工具调用

现在我们来了解一项最强大的功能：工具。这就是让 AI 获得对话之外实际能力的方式。就像中世纪的行会会为特定手艺开发专用工具，你也可以为 AI 配备专门的工具。你只需描述有哪些工具可用；当有人提出符合条件的请求时，AI 就能采取行动。 

### 使用 Python

我们来添加一些工具，如下所示：

```python
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}
```

那么这里发生了什么？我们正在为一个名为 `add`的工具创建蓝图。通过继承 `TypedDict` 并使用那些很棒的 `Annotated` 类型来定义 `a` 和 `b`，我们就能让 LLM 清楚了解这个工具的功能及其所需内容。 `functions` 字典就像我们的工具箱——它准确告诉代码，当 AI 决定使用某个工具时该怎么做。

接下来看看如何使用这个工具调用 LLM：

```python
llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)
```

这里我们调用 `bind_tools` 并传入我们的 `tools` 数组，这样 LLM `llm_with_tools` 就了解这个工具了。

要使用这个新的 LLM，我们可以输入以下代码：

```python
query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

现在我们调用 `invoke` 这个带有工具的新 LLM 时，属性可能会 `tool_calls` 被填充。如果是这样，任何已识别的工具都会有一个 `name` 和 `args` 属性，用于标识应该调用哪个工具以及传入哪些参数。完整代码如下：

```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

tools = [add]

functions = {
    "add": lambda a, b: a + b
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "What is 3 + 12?"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

运行这段代码后，你应该会看到类似这样的输出：

```text
TOOL CALL:  15
CONTENT: 
```

AI 分析了“3 + 12 是多少”，并识别出这是一个需要使用 `add` 工具的任务。就像一位熟练的图书管理员会根据问题类型知道该查阅哪本资料一样，AI 根据工具的名称、描述和字段规范作出了这个判断。结果 15 是由我们的 `functions` 字典执行该工具得出的：

```python
print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
```

### 一个能调用 Web API 的更有趣的工具

加法演示了这个概念，但实际工具通常会执行更复杂的操作，例如调用 Web API。我们来扩展示例，让 AI 从互联网获取内容——这有点像过去的电报员连接远方地点：

```python
class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

query = "Tell me a joke about animals"

# the rest of the code is the same
```

现在运行这段代码，你会得到类似这样的响应：

```text
TOOL CALL:  Chuck Norris once rode a nine foot grizzly bear through an automatic car wash, instead of taking a shower.
CONTENT:  
```

```mermaid
flowchart TD
    A[User Query: "Tell me a joke about animals"] --> B[LangChain Analysis]
    B --> C{Tool Available?}
    C -->|Yes| D[Select joke tool]
    C -->|No| E[Generate direct response]
    
    D --> F[Extract Parameters]
    F --> G[Call joke(category="animals")]
    G --> H[API Request to chucknorris.io]
    H --> I[Return joke content]
    I --> J[Display to user]
    
    E --> K[AI-generated response]
    K --> J
    
    subgraph "Tool Definition Layer"
        L[TypedDict Schema]
        M[Function Implementation]
        N[Parameter Validation]
    end
    
    D --> L
    F --> N
    G --> M
```

以下是完整代码：

```python
from langchain_openai import ChatOpenAI
import requests
import os
from typing_extensions import Annotated, TypedDict

class add(TypedDict):
    """Add two integers."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    a: Annotated[int, ..., "First integer"]
    b: Annotated[int, ..., "Second integer"]

class joke(TypedDict):
    """Tell a joke."""

    # Annotations must have the type and can optionally include a default value and description (in that order).
    category: Annotated[str, ..., "The joke category"]

tools = [add, joke]

def get_joke(category: str) -> str:
    response = requests.get(f"https://api.chucknorris.io/jokes/random?category={category}", headers={"Accept": "application/json"})
    if response.status_code == 200:
        return response.json().get("value", f"Here's a {category} joke!")
    return f"Here's a {category} joke!"

functions = {
    "add": lambda a, b: a + b,
    "joke": lambda category: get_joke(category)
}

llm = ChatOpenAI(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model=os.environ["LLM_MODEL"],
)

llm_with_tools = llm.bind_tools(tools)

query = "Tell me a joke about animals"

res = llm_with_tools.invoke(query)
if(res.tool_calls):
    for tool in res.tool_calls:
        # print("TOOL CALL: ", tool)
        print("TOOL CALL: ", functions[tool["name"]](../../../10-ai-framework-project/**tool["args"]))
print("CONTENT: ",res.content)
```

## 嵌入与文档处理

嵌入是现代 AI 中最优雅的解决方案之一。想象一下，你可以将任意文本转换成能够体现其含义的数值坐标。这正是嵌入所做的事——它将文本转换为多维空间中的点，让相似概念聚集在一起。这就像为想法建立了一套坐标系统，让人想起门捷列夫根据原子性质整理元素周期表的方式。

### 创建和使用嵌入

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import CharacterTextSplitter

# Initialize embeddings
embeddings = OpenAIEmbeddings(
    api_key=os.environ["LLM_API_KEY"],
    base_url=os.environ["LLM_BASE_URL"],
    model="text-embedding-3-small"  # the name of an embedding model your provider serves
)

# Load and split documents
loader = TextLoader("documentation.txt")
documents = loader.load()

text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create vector store
vectorstore = FAISS.from_documents(texts, embeddings)

# Perform similarity search
query = "How do I handle user authentication?"
similar_docs = vectorstore.similarity_search(query, k=3)

for doc in similar_docs:
    print(f"Relevant content: {doc.page_content[:200]}...")
```

### 适用于各种格式的文档加载器

```python
from langchain_community.document_loaders import (
    PyPDFLoader,
    CSVLoader,
    JSONLoader,
    WebBaseLoader
)

# Load different document types
pdf_loader = PyPDFLoader("manual.pdf")
csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("config.json")
web_loader = WebBaseLoader("https://example.com/docs")

# Process all documents
all_documents = []
for loader in [pdf_loader, csv_loader, json_loader, web_loader]:
    docs = loader.load()
    all_documents.extend(docs)
```

**嵌入能帮你做什么:**
- <strong>构建</strong> 真正理解你想表达什么的搜索，而不只是匹配关键词
- <strong>创建</strong> 能够回答有关你文档问题的 AI
- <strong>构建</strong> 能够推荐真正相关内容的推荐系统
- <strong>自动</strong> 整理并分类你的内容

```mermaid
flowchart LR
    A[Documents] --> B[Text Splitter]
    B --> C[Create Embeddings]
    C --> D[Vector Store]
    
    E[User Query] --> F[Query Embedding]
    F --> G[Similarity Search]
    G --> D
    D --> H[Relevant Documents]
    H --> I[AI Response]
    
    subgraph "Vector Space"
        J[Document A: [0.1, 0.8, 0.3...]]
        K[Document B: [0.2, 0.7, 0.4...]]
        L[Query: [0.15, 0.75, 0.35...]]
    end
    
    C --> J
    C --> K
    F --> L
    G --> J
    G --> K
```

## 构建完整的 AI 应用

现在，我们将把你学到的所有内容整合到一个完整的应用中——一个能够回答问题、使用工具并保留对话记忆的编程助手。就像印刷机将已有技术 (活字、墨水、纸张和压力) 组合起来并带来变革一样，我们也会将 AI 组件组合成实用的应用。

### 完整应用示例

```python
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_community.vectorstores import FAISS
from typing_extensions import Annotated, TypedDict
import os
import requests

class CodingAssistant:
    def __init__(self):
        self.llm = ChatOpenAI(
            api_key=os.environ["LLM_API_KEY"],
            base_url=os.environ["LLM_BASE_URL"],
            model=os.environ["LLM_MODEL"]
        )
        
        self.conversation_history = [
            SystemMessage(content="""You are an expert coding assistant. 
            Help users learn programming concepts, debug code, and write better software.
            Use tools when needed and maintain a helpful, encouraging tone.""")
        ]
        
        # Define tools
        self.setup_tools()
    
    def setup_tools(self):
        class web_search(TypedDict):
            """Search for programming documentation or examples."""
            query: Annotated[str, "Search query for programming help"]
        
        class code_formatter(TypedDict):
            """Format and validate code snippets."""
            code: Annotated[str, "Code to format"]
            language: Annotated[str, "Programming language"]
        
        self.tools = [web_search, code_formatter]
        self.llm_with_tools = self.llm.bind_tools(self.tools)
    
    def chat(self, user_input: str):
        # Add user message to conversation
        self.conversation_history.append(HumanMessage(content=user_input))
        
        # Get AI response
        response = self.llm_with_tools.invoke(self.conversation_history)
        
        # Handle tool calls if any
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_result = self.execute_tool(tool_call)
                print(f"🔧 Tool used: {tool_call['name']}")
                print(f"📊 Result: {tool_result}")
        
        # Add AI response to conversation
        self.conversation_history.append(response)
        
        return response.content
    
    def execute_tool(self, tool_call):
        tool_name = tool_call['name']
        args = tool_call['args']
        
        if tool_name == 'web_search':
            return f"Found documentation for: {args['query']}"
        elif tool_name == 'code_formatter':
            return f"Formatted {args['language']} code: {args['code'][:50]}..."
        
        return "Tool execution completed"

# Usage example
assistant = CodingAssistant()

print("🤖 Coding Assistant Ready! Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() == 'quit':
        break
    
    response = assistant.chat(user_input)
    print(f"🤖 Assistant: {response}\n")
```

**应用架构:**

```mermaid
graph TD
    A[User Input] --> B[Coding Assistant]
    B --> C[Conversation Memory]
    B --> D[Tool Detection]
    B --> E[LLM Processing]
    
    D --> F[Web Search Tool]
    D --> G[Code Formatter Tool]
    
    E --> H[Response Generation]
    F --> H
    G --> H
    
    H --> I[User Interface]
    H --> C
```

**我们实现的关键功能:**
- <strong>记住</strong> 完整对话，以保持上下文连贯
- <strong>执行操作</strong> 通过工具调用实现，而不只是进行对话
- <strong>遵循</strong> 可预测的交互模式
- <strong>自动处理</strong> 错误处理和复杂工作流

### 🎯 教学进度检查：生产级 AI 架构

<strong>理解架构</strong>: 你已经构建了一个完整的 AI 应用，它融合了对话管理、工具调用和结构化工作流。这代表着生产级 AI 应用开发的水平。

<strong>掌握的关键概念</strong>:
- <strong>基于类的架构</strong>: 结构清晰、易于维护的 AI 应用结构
- <strong>工具集成</strong>: 实现对话之外的自定义功能
- <strong>记忆管理</strong>: 持久化的对话上下文
- <strong>错误处理</strong>: 稳健的应用行为

<strong>行业联系</strong>: 你已经实现的架构模式 (对话类、工具系统、记忆管理) 与 Slack AI 助手、GitHub Copilot 和 Microsoft Copilot 等企业级 AI 应用使用的模式相同。你正在运用专业级的架构思维进行开发。

<strong>反思问题</strong>: 你会如何扩展这个应用，使其支持多个用户、持久化存储或与外部数据库集成？请考虑可扩展性和状态管理方面的挑战。

## 作业：构建你自己的 AI 学习助手

<strong>目标</strong>: 创建一个 AI 应用，通过提供讲解、代码示例和互动测验，帮助学生学习编程概念。

### 要求

**核心功能 (必需):**
1. <strong>对话界面</strong>: 实现一个聊天系统，使其能够在多个问题之间保持上下文
2. <strong>教学工具</strong>: 至少创建两个帮助学习的工具：
   - 代码讲解工具
   - 概念测验生成器
3. <strong>个性化学习</strong>: 使用系统消息，让回复适应不同的技能水平
4. <strong>回复格式</strong>: 为测验题实现结构化输出

### 实施步骤

**步骤 1：设置环境**
```bash
pip install langchain langchain-openai
```

然后设置 `LLM_BASE_URL`, `LLM_API_KEY` 和 `LLM_MODEL` ，如 [连接到 AI 模型](#connecting-to-an-ai-model).

**步骤 2：实现基本聊天功能**
- 创建一个 `StudyAssistant` 类
- 实现对话记忆
- 添加个性配置，为教学提供支持

**步骤 3：添加教学工具**
- <strong>代码讲解器</strong>: 将代码拆解为易于理解的部分
- <strong>测验生成器</strong>: 围绕编程概念创建问题
- <strong>进度追踪器</strong>: 记录已涵盖的主题

**步骤 4：增强功能 (可选)**
- 实现流式响应，提升用户体验
- 添加文档加载功能，以纳入课程材料
- 创建嵌入，以便基于相似度检索内容

### 评估标准

| 功能 | 优秀 (4) | 良好 (3) | 合格 (2) | 有待改进 (1) |
|---------|---------------|----------|------------------|----------------|
| <strong>对话流程</strong> | 自然且能结合上下文的回复 | 良好的上下文保留能力 | 基本对话功能 | 不同轮次之间不保留记忆 |
| <strong>工具集成</strong> | 多个实用工具无缝协作 | 正确实现 2 个或以上工具 | 实现 1 到 2 个基础工具 | 工具无法正常运行 |
| <strong>代码质量</strong> | 代码整洁、文档完善，并做好错误处理 | 结构良好，有部分文档 | 基本功能可用 | 结构混乱，缺少错误处理 |
| <strong>教学价值</strong> | 真正有助于学习，并能灵活适应 | 能很好地支持学习 | 提供基本讲解 | 教学价值有限 |

### 示例代码结构

```python
class StudyAssistant:
    def __init__(self, skill_level="beginner"):
        # Initialize LLM, tools, and conversation memory
        pass
    
    def explain_code(self, code, language):
        # Tool: Explain how code works
        pass
    
    def generate_quiz(self, topic, difficulty):
        # Tool: Create practice questions
        pass
    
    def chat(self, user_input):
        # Main conversation interface
        pass

# Example usage
assistant = StudyAssistant(skill_level="intermediate")
response = assistant.chat("Explain how Python functions work")
```

**额外挑战:**
- 添加语音输入/和输出功能
- 使用 Streamlit 或 Flask 实现 Web 界面
- 使用嵌入，根据课程材料创建知识库
- 添加进度跟踪和个性化学习路径

## 📈 你的 AI 框架开发精通之路

```mermaid
timeline
    title Production AI Framework Development Journey
    
    section Framework Foundations
        Understanding Abstractions
            : Master framework vs API decisions
            : Learn LangChain core concepts
            : Implement message type systems
        
        Basic Integration
            : Connect to AI providers
            : Handle authentication
            : Manage configuration
    
    section Conversation Systems
        Memory Management
            : Build conversation history
            : Implement context tracking
            : Handle session persistence
        
        Advanced Interactions
            : Master streaming responses
            : Create prompt templates
            : Implement structured output
    
    section Tool Integration
        Custom Tool Development
            : Design tool schemas
            : Implement function calling
            : Handle external APIs
        
        Workflow Automation
            : Chain multiple tools
            : Create decision trees
            : Build agent behaviors
    
    section Production Applications
        Complete System Architecture
            : Combine all framework features
            : Implement error boundaries
            : Create maintainable code
        
        Enterprise Readiness
            : Handle scalability concerns
            : Implement monitoring
            : Build deployment strategies
```

**🎓 毕业里程碑**: 你已经成功掌握了 AI 框架开发，并学会使用驱动现代 AI 应用的工具和模式。这些技能代表着 AI 应用开发的前沿水平，也为你构建企业级智能系统做好了准备。

**🔄 更进一步的能力**:
- 准备探索高级 AI 架构 (智能体、多智能体系统)
- 已具备使用向量数据库构建 RAG 系统的能力
- 已准备好创建多模态 AI 应用
- 已打下扩展和优化 AI 应用的基础

## 总结

🎉 你现在已经掌握了 AI 框架开发的基础知识，并学会了如何使用 LangChain 构建复杂的 AI 应用。就像完成了一次全面的学徒培训，你已经掌握了大量实用技能。我们来回顾一下你的收获。

### 你学到了什么

**框架核心概念:**
- <strong>框架的优势</strong>: 了解何时应优先使用框架，而不是直接调用 API
- **LangChain 基础**: 设置和配置 AI 模型连接
- <strong>消息类型</strong>: 使用 `SystemMessage`, `HumanMessage`、和 `AIMessage` 实现结构化对话

**高级功能:**
- <strong>工具调用</strong>: 创建并集成自定义工具，增强 AI 能力
- <strong>对话记忆</strong>: 在多轮对话中保持上下文
- <strong>流式响应</strong>: 实现实时响应传递
- <strong>提示模板</strong>: 构建可重复使用的动态提示
- <strong>结构化输出</strong>: 确保 AI 响应格式一致且易于解析
- <strong>嵌入</strong>: 实现语义搜索和文档处理功能

**实际应用:**
- <strong>构建完整应用</strong>: 将多项功能组合到可用于生产环境的应用中
- <strong>错误处理</strong>: 实现稳健的错误管理和验证
- <strong>工具集成</strong>: 创建可扩展 AI 能力的自定义工具

### 关键要点

> 🎯 <strong>记住</strong>: LangChain 这类 AI 框架基本上就是帮你隐藏复杂性、功能丰富的好帮手。当你需要对话记忆、工具调用，或者想在使用多个 AI 模型时省去各种麻烦，它们就再合适不过了。

**AI 集成决策框架:**

```mermaid
flowchart TD
    A[AI Integration Need] --> B{Simple single query?}
    B -->|Yes| C[Direct API calls]
    B -->|No| D{Need conversation memory?}
    D -->|No| E[SDK Integration]
    D -->|Yes| F{Need tools or complex features?}
    F -->|No| G[Framework with basic setup]
    F -->|Yes| H[Full framework implementation]
    
    C --> I[HTTP requests, minimal dependencies]
    E --> J[Provider SDK, model-specific]
    G --> K[LangChain basic chat]
    H --> L[LangChain with tools, memory, agents]
```

### 接下来该做什么？

**现在就开始构建:**
- 运用这些概念，构建一些让你自己兴奋的东西!
- 通过 LangChain 尝试不同的 AI 模型——就像在 AI 模型游乐场里尽情探索
- 创建能够解决你在工作或项目中实际问题的工具

**准备好更进一步了吗?**
- **AI 智能体**: 构建能够自主规划并执行复杂任务的 AI 系统
- **RAG (检索增强生成)**: 将 AI 与你自己的知识库结合，打造功能强大的应用
- **多模态 AI**: 同时处理文本、图像和音频——可能性无穷无尽!
- <strong>生产环境部署</strong>: 学习如何扩展 AI 应用，并在现实环境中监控它们

**加入社区:**
- LangChain 社区非常出色，能帮助你紧跟最新动态并学习最佳实践
- Microsoft Foundry 的模型目录让你能够使用前沿 AI 模型，而 Ollama 则能让你免费在本地进行实验
- 继续尝试不同的用例——每个项目都会让你学到新东西

你现在已经掌握了构建智能对话应用的知识，这些应用能够帮助人们解决实际问题。就像文艺复兴时期的工匠将艺术构想与技术技能结合起来一样，你现在也能将 AI 能力与实际应用相结合。问题是：你会创造什么？🚀

## GitHub Copilot 智能体挑战 🚀

使用智能体模式完成以下挑战：

**描述:** 构建一个高级 AI 代码审查助手，将工具调用、结构化输出和对话记忆等多项 LangChain 功能结合起来，为提交的代码提供全面反馈。

**提示:** 创建一个 CodeReviewAssistant 类，实现以下功能：
1. 一个用于分析代码复杂度并提出改进建议的工具
2. 一个用于检查代码是否符合最佳实践的工具
3. 使用 Pydantic 模型实现结构化输出，确保审查格式一致
4. 用于跟踪审查会话的对话记忆
5. 一个主聊天界面，能够处理代码提交并提供详细、可执行的反馈

该助手应能够审查多种编程语言的代码，在一次会话中跨多个代码提交保持上下文，并提供总体评分和详细的改进建议。

详细了解 [智能体模式](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) 。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->