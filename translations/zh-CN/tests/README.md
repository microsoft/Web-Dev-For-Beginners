# 课程测试

为每节课程提供自动化检查。它们集中存放在这里，而不是课程文件夹中，这样学习者打开的代码就不会混入测试工具。

| 检查内容 | 工具 | 位置 |
|---|---|---|
| 浏览器检查：页面能否加载、控制台是否有错误、核心交互是否正常 | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| 将 LLM 调用替换为本地模拟对象的 Python 后端 | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| 会改变页面渲染效果的 Markdown 样式规则 | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| 仓库中文件之间的链接 | [lychee](https://lychee.cli.rs/) | 由 CI 运行 |
| 有哪些课程，以及 CI 如何运行它们 | | `lessons.json` |

该 [课程 CI 工作流](../../../.github/workflows/lesson-ci.yml) 会对每个拉取请求中有更改的课程运行这些检查，并在每周一对每节课程运行检查。其 **CI 汇总** 通过/失败表格，按课程列出。

## 在你的计算机上运行测试

你需要 [Node.js](https://nodejs.org/) 26 (当前 LTS 版本) 而对于 Python 课程，还需要 Python 3.12 或更高版本。这些命令适用于 PowerShell、命令提示符、macOS 终端和 Linux shell。

```bash
cd tests
npm ci
npx playwright install chromium
```

有些课程必须先安装依赖或构建，然后才能运行浏览器测试：

| 课程 | 先运行 (（从仓库根目录运行）) |
|---|---|
| `5-browser-extension` | `npm ci` 和 `npm run build` 在 `5-browser-extension/start` 和 `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` 在 `7-bank-project/api` |
| `quiz-app` | `npm ci` 和 `npm run build` 在 `quiz-app` |
| `memory-game` | `npm ci` 和 `npm run build` 在 `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

然后，在 `tests` 文件夹中运行：

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Python 课程（从仓库根目录运行）：

```bash
python -m pytest tests/python -m "not live"
```

对单节课程运行 Markdown 检查和本地链接检查（从仓库根目录运行）：

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

从其 [发布页面](https://github.com/lycheeverse/lychee/releases)安装 lychee。Docsify 作业还会检查根目录指南、GitHub Markdown 模板和此 README；生成的翻译不在检查范围内。浏览器测试会从侧边栏打开核心课程，并根据课程顺序检查测验链接。

### 调用真实 LLM 的测试

标记为 `live` 的测试会向 OpenAI 兼容端点发送一个真实请求。只有在设置了以下全部三个环境变量时才会运行：

| 变量 | 示例 |
|---|---|
| `LLM_API_KEY` | 你的密钥 (切勿提交此密钥) |
| `LLM_BASE_URL` | 端点的 `/v1` 基础 URL |
| `LLM_MODEL` | 该端点提供的模型名称 |

```bash
python -m pytest tests/python -m live -rs
```

CI 只会在每周定时运行和手动运行时运行这些测试，拉取请求中不会运行。要启用这些测试，请添加仓库机密 `LLM_API_KEY` 和仓库变量 `LLM_BASE_URL` 以及 `LLM_MODEL`。如果未设置这些值，测试会显示“已跳过”，而不是“失败”。

### 调用真实 API 的浏览器测试

标记为 `@live` 的 Playwright 测试会使用真实网络，而不是模拟对象。浏览器扩展的实时测试会向免费的 [碳强度 API](https://carbon-intensity.github.io/api-definitions/) 请求 `SW1A` 邮政编码区域。它无需密钥，且只有在设置了 `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

在 Windows PowerShell 中，先运行 `$env:LIVE_NETWORK = "1"` ，然后运行 `npx playwright test --grep @live`。CI 会在每周定时运行和手动运行时运行这些测试。

### 离线工作

- CDN 文件 (Font Awesome、docsify) 由 `node_modules`提供，因此浏览器测试无需联网。课程加载的每个 CDN 版本都需要在 `package.json`中配置相应别名，例如 `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`。Dependabot 会特意忽略这些别名：更新时要同时修改别名、课程 HTML 和完整性哈希。
- 记忆游戏使用系统字体，因此 `npm run build` 在 `npm ci`.

## 为新课程添加测试

1. 将课程添加到 `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` 决定运行哪些 CI 步骤：

   | 类型 | 安装 | 代码检查 | 构建 | 单元测试 | 浏览器测试 |
   |---|---|---|---|---|---|
   | `content` (无代码) | | | | | |
   | `static` (HTML、CSS、JS) | | | | | ✓ |
   | `docsify` (网站) | `npm ci` 在根目录 | | `npm run convert` (课程 PDF) | | ✓ |
   | `extension` | `npm ci` 在每个 `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` 在每个 `packages` | `npm run lint` (ESLint 和 Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` 在每个 `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` 文件，在 `pytest` | 如果 `spec` 已设置 |

   每节课程也会运行 Markdown 检查和链接检查。可选字段： `packages` (npm 项目文件夹), `pytest` (中的文件 `python/`), `markdown` (要进行检查的 glob 模式，默认为 `<path>/**/*.md`) 和 `watch` (用于触发课程检查的 glob 模式，默认为 `<path>/**`).

2. 编写 `specs/11-my-lesson.spec.ts`。导入 `test` 和 `expect` 自 `../helpers/fixtures`：fixture 会在出现任何未捕获错误或控制台错误时使测试失败，并在本地提供 CDN 文件。检查页面是否加载，以及课程构建的主要功能是否正常。复制最接近的现有 spec 作为起点。

3. 将 `'11-my-lesson/**'` 添加到 `paths` 中的推送列表 [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml)。所有 PR 都会启动工作流；清单只会选择受影响的课程，因此无关 PR 或仅修改翻译的 PR 仍会获得 **CI 汇总**.

4. 在本地运行新 spec，然后创建拉取请求。 **CI 汇总** 表格会显示你的课程。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->