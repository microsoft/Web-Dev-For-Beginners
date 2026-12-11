# 采用一个 API

## 概述

API 为创意十足的 Web 开发开启了无限可能！在本次作业中，你将选择一个外部 API，并构建一个浏览器扩展，以解决实际问题或为用户提供有价值的功能。

## 说明

### 第 1 步：选择 API
从这份精选的[免费公共 API 列表](https://github.com/public-apis/public-apis)中选择一个 API。请考虑以下类别：

**适合初学者的热门选项：**
- <strong>娱乐</strong>：[Dog CEO API](https://dog.ceo/dog-api/)，提供随机狗狗图片
- <strong>天气</strong>：[OpenWeatherMap](https://openweathermap.org/api)，提供当前天气数据
- <strong>名言</strong>：[DummyJSON Quotes](https://dummyjson.com/docs/quotes)，提供随机名言
- <strong>新闻</strong>：[NewsAPI](https://newsapi.org/)，提供最新头条
- <strong>趣味知识</strong>：[Useless Facts API](https://uselessfacts.jsph.pl/)，提供随机趣味知识

### 第 2 步：规划扩展
编写代码前，请回答以下规划问题：
- 你的扩展要解决什么问题？
- 你的目标用户是谁？
- 你会在本地存储中保存哪些数据？
- 你将如何处理 API 故障或速率限制？

### 第 3 步：构建扩展
你的扩展应包含：

**必备功能：**
- 用于填写任何必需 API 参数的表单输入项
- 集成 API，并进行适当的错误处理
- 使用本地存储保存用户偏好设置或 API 密钥
- 简洁、响应式的用户界面
- 加载状态和用户反馈

**代码要求：**
- 使用现代 JavaScript（ES6+）特性
- 使用 async/await 发起 API 调用
- 使用 try/catch 代码块进行适当的错误处理
- 添加有意义的注释来解释代码
- 保持一致的代码格式

### 第 4 步：测试和完善
- 使用各种输入测试扩展
- 处理边缘情况（无网络、API 响应无效）
- 确保扩展在浏览器重启后仍能正常工作
- 添加对用户友好的错误消息

## 加分挑战

让你的扩展更上一层楼：
- 添加多个 API 端点以提供更丰富的功能
- 实现数据缓存以减少 API 调用
- 为常见操作创建键盘快捷键
- 添加数据导出/导入功能
- 实现用户自定义选项

## 提交要求

1. <strong>可正常运行的浏览器扩展</strong>，能够成功集成你选择的 API
2. **README 文件**，说明：
   - 你选择了哪个 API，以及选择它的原因
   - 如何安装和使用你的扩展
   - 所需的任何 API 密钥或设置
   - 扩展运行时的截图
3. <strong>整洁且带有注释的代码</strong>，遵循现代 JavaScript 实践

## 评分标准

| 评估标准 | 优秀 (90-100%) | 熟练 (80-89%) | 发展中 (70-79%) | 初级 (60-69%) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **API 集成** | API 集成无懈可击，错误处理全面，并妥善处理边缘情况 | 成功集成 API，并进行了基本的错误处理 | API 可以运行，但错误处理有限 | API 集成存在严重问题 |
| <strong>代码质量</strong> | 代码整洁、注释完善，使用现代 JavaScript 并遵循最佳实践 | 代码结构良好，注释充足 | 代码可以运行，但需要更好的组织 | 代码质量差，注释极少 |
| <strong>用户体验</strong> | 界面精致，加载状态和用户反馈表现出色 | 界面良好，提供基本的用户反馈 | 界面基础，但功能基本完善 | 用户体验差，界面令人困惑 |
| <strong>本地存储</strong> | 熟练运用本地存储，并进行数据验证和管理 | 正确使用本地存储实现关键功能 | 本地存储实现较为基础 | 极少或不正确地使用本地存储 |
| <strong>文档</strong> | README 内容全面，包含设置说明和截图 | 文档完善，涵盖大部分要求 | 文档基础，缺少一些细节 | 文档质量差或缺失 |

## 入门提示

1. <strong>从简单开始</strong>：选择一个不需要复杂身份验证的 API
2. <strong>阅读文档</strong>：彻底了解所选 API 的端点和响应
3. <strong>规划界面</strong>：编写代码前先绘制扩展界面草图
4. <strong>经常测试</strong>：逐步构建，并在添加每项功能时进行测试
5. <strong>处理错误</strong>：始终假设 API 调用可能失败，并做好相应准备

## 资源

- [浏览器扩展文档](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Fetch API 指南](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [本地存储教程](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [JSON 解析与处理](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

祝你愉快地构建实用又有创意的东西！🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->