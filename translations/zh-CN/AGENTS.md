# Web Development for Beginners 开发工作

从 [课程索引](./README.md) 和 [贡献指南](./CONTRIBUTING.md)开始。24 个核心课程按 [侧边栏](./docs/_sidebar.md)中的顺序排列。代码编辑器、AI 项目、测验应用和记忆游戏都有各自的入口。每个项目彼此独立：根目录 `npm ci` 安装的是 PDF 工具，而不是所有示例。

## 编辑学员使用的源文件

- 在分支上进行修改。更改说明前，先阅读课程、作业以及对应的起始代码和解决方案。确保命令、文件名、代码示例和学员看到的内容保持一致。
- HTML、CSS 和 JavaScript 课程不要使用框架。一个 `your-work/` 文件夹可能是有意保留为未完成状态；不要用解决方案替换它。将测试工具保留在 [`tests/`](./tests/README.md).
- 编辑英文源文件， <strong>而非</strong> 生成的内容 `translations/`, `translation/`, `translated_images/` 或带有 Co-op Translator 标记的区块。测验数据则不同： [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) 包含应用程序输入内容，在仅含英文的检出版本中必须保留。
- 使用指向实际课程 README 或资源的相对链接 (并注意大小写)。为图片添加替代文本。在预期的上下文中检查围栏代码示例；如果示例应放在函数或类中，请注明。
- 切勿提交凭据。练习和测试时使用 [本地回显服务器](./10-ai-framework-project/solution/README.md#practice-without-a-model) ；实时调用需主动选择启用。不要将学员使用凭据的开发服务器公开。

## 运行相关项目

使用 [开发容器](../../.devcontainer/devcontainer.json) 中指定的 Node 主版本，并在 `npm ci` 所属项目中运行。不要为了修复安装而删除锁文件。有关先决条件和首次运行步骤，请参阅链接中的说明。

| 项目 | 从何处开始 |
| --- | --- |
| Docsify 网站 | 提供仓库根目录，而不是 `docs/`。例如，运行 `python -m http.server 3000 --bind 127.0.0.1` 并打开 `http://127.0.0.1:3000/`. |
| 生态缸和打字游戏 | 使用静态服务器（例如 VS Code Live Server）打开解决方案中的 `index.html` 。无需安装软件包或进行构建。 |
| 太空游戏 | 在 [`6-space-game/solution`](./6-space-game/solution/README.md)中运行 `npm start`。各个课程也有自己的起始代码和解决方案文件夹。 |
| 浏览器扩展 | 在 [`5-browser-extension/solution`](./5-browser-extension/solution/README.md)中运行 `npm ci` 和 `npm run build`。在开发者模式下加载 `dist/` 未打包的扩展。检查起始代码时，请单独构建 `start/` 。 |
| 银行应用 | 启动 [API](./7-bank-project/api/README.md) 并在另一个终端中提供 [前端](./7-bank-project/solution/README.md) 。在 `npm test` 中运行 `7-bank-project/api`. |
| 测验和记忆游戏 | 在 [`quiz-app`](./quiz-app/README.md) 或 [`memory-game`](./memory-game/README.md)中运行 `npm ci`，然后运行 `npm run dev`。两者都有生产构建 (`npm run build`). |
| AI 项目 | 使用 [聊天后端和前端](./9-chat-project/solution/README.md) 或 [AI 框架解决方案](./10-ai-framework-project/solution/README.md)。仅为所选服务提供商设置 `LLM_BASE_URL`, `LLM_MODEL` 和 `LLM_API_KEY` 。 |

## 提交拉取请求之前

请遵循 [本地测试说明](./tests/README.md) ，针对受影响的单元进行测试。 [`tests/lessons.json`](../../tests/lessons.json) 用于定义哪些文件会触发各课程，以及适用哪些检查。仅含内容的课程会进行 Markdown lint 和本地链接检查；可运行的单元还会执行适用的构建和测试。更改行为时，请使用该单元现有的规范。

添加新课程时，请按照 [为新课程添加测试](./tests/README.md#add-a-test-for-a-new-lesson)中的说明，更新课程链接、测试清单和工作流过滤器。 [每周链接检查](../../.github/workflows/links.yml) 也会访问外部网站；请求被拦截并不能证明页面已被删除。请在 [变更日志](./CHANGELOG.md)中记录学员可见的更改，并在拉取请求中说明更改内容和验证情况。

更新已发布的课程 PDF 时，在安装其依赖项和 Playwright Chromium 后，从根目录运行 `npm run convert` 。将 `pdf/readme.pdf` 与相应的课程更改一起提交。若缺少插图，生成器会报错；链接的视频缩略图会以视频链接的形式打印出来。请在拉取请求中说明更改内容和验证情况。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->