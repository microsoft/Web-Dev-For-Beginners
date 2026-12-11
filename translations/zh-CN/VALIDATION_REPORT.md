# 验证报告：课程、示例和 CI

| | |
|---|---|
| 仓库 | microsoft/Web-Dev-For-Beginners，分支 `main` 的 `93b9967a` |
| 工作分支 | 原始审计： `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))。文档后续更新已合并到 [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989)；后续修复在 `docs/course-validation-2026-12-09`. |
| 每项检查和版本查询的日期 | 2026-12-09 (UTC) |
| 范围 | 英语课程和代码。 `translations/` 以及 `translated_images/` 未检出或编辑。 |

## 摘要

**当前状态:** 请参阅 [16 项发现及其证据](#disposition-of-the-16-validation-findings)。示例通过或 npm audit 结果干净，并不能证明每个第三方 URL 都有效、已启用分支保护，或上游安全仪表板没有问题。

| 后续检查 (2026-12-09 UTC) | 已验证结果 |
| --- | --- |
| [完整分叉运行](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | 全部 14 个课程作业均通过，包括实时 Carbon 查询。 [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) 通过了题库测试和全部 11 个模拟 Python 测试。 [实际课程容器](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) 启动时使用 Node v26.15.0 和 GitHub CLI 2.106.1。在 UTC 15:23 时， [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) 仍在等待运行器；整体运行 <strong>尚未</strong> 通过。 |
| 最新 PDF 和学习者说明 | Chromium 确认渲染后的课程索引链接指向 `application/pdf`，而不是 Docsify 路由，并且所有 24 个核心课程均可正常渲染。 [定向分叉运行](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) 排在完整运行之后等待执行。全部 98 个英文 Markdown 文件均在本地通过检查。 |
| 安全与路由 | 七个锁定文件中 npm 审计发现数为零。固定版本的 paths-filter 操作在仅包含生成文件或无关变更时未选择任何课程，在波斯语测验数据变更时仅选择测验，在 `.devcontainer/devcontainer.json`变更时仅选择容器。两个生成的 README 区块均与上游保持一致。 |
| [最新外部链接报告](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 个错误，0 次超时** 共 1,071 处：954 处成功、97 处排除、5 处不支持。12 个 HTTP 403、两个已退出登录的 GitHub 徽章 (404)，以及一个生成的 IoT 快捷链接 (400)。外部检查仍未通过。 |

| | 之前 | 之后 |
|---|---|---|
| 由 CI 跟踪的课程和项目 ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| 具有在拉取请求上运行的构建和测试 CI 的课程 | **0 / 14** | **14 / 14** |
| 可运行单元，可安装、构建并通过浏览器或 API 检查 | 4 / 15 | **15 / 15** |
| 浏览器测试 (Playwright、Chromium) | 无 | 40：39 个在本地通过；真实 Carbon API 检查仅在每周和手动 CI 中运行 |
| 模拟 LLM 的 Python 测试 | 无 | 11 个通过；4 个实时测试在没有密钥时会正常跳过 |
| 学习者依赖包中的 npm audit 发现 (extension start 和 solution、bank API、quiz-app、memory-game) | 56 (0 个低危、26 个中危、24 个高危、6 个严重) | 0 |
| 根目录包中的 npm audit 发现 (PDF 工具) | 17 (1 个低危、5 个中危、11 个高危、0 个严重) | 0 |
| 依赖已停用外部服务的课程 | 3 (5, 9, 10) | 0 |
| 具有显式 `permissions` 阻止 | 3 / 5 | 6 / 6 (包括 `curriculum-build-validation.yml`，在审计期间由上游添加) |
| 使用已弃用 Node 运行时的手写工作流 (node12、node16、node20) | 4 / 4 | 0 / 6 |
| 所有操作都固定到完整 SHA 的工作流 | 5 / 5 | 6 / 6 |

- **已修复:** 15 个可运行单元中有 11 个至少存在一个会导致安装、渲染或运行失败的错误。它们列在 [各示例结果](#per-sample-results)中。每项修复都对应一个单独提交，并由以下内容中的测试覆盖： `tests/`.
- **已移除:** 从未触发的 Azure 部署和损坏的每日仓库状态自动化。后者的生成工作流和 Markdown 源文件均已删除；它不提供任何课程检查。请参阅 [工作流清单](#workflow-inventory) ，了解失败证据和移除原因。
- **仍然失败:** 没有单元未能通过检查。
- <strong>已替换已停用的服务</strong> (第二轮，参见 [第二轮：主要风险](#second-round-top-risks)):
  - 课程 9 和 10 使用了于 2026-07-30 停用的 GitHub Models。现在它们改为读取 `LLM_BASE_URL`, `LLM_API_KEY` 和 `LLM_MODEL` 并介绍 Microsoft Foundry 和 Ollama (免费、本地).
  - 课程 5 使用的 CO2 Signal API 已无法解析。现在它调用免费的、无需密钥的 [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### 验证方法

1. **本地.** 每个单元都从干净状态安装 (`npm ci`)，然后进行 lint、构建和测试。完整的 Playwright 和 pytest 测试套件均已运行 (Node v26.13.0、Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** 的每个课程作业 `lesson-ci.yml` 均作为 `workflow_dispatch`运行，每次运行一个课程：14 个全部通过，每次耗时 61–127 秒。另进行了两次 act 运行：
   - 一项 <strong>负向测试</strong>: 移除 `<script>` 太空游戏第 2 课解决方案中的标签，会使作业在“浏览器测试”处失败。它还会上传 `playwright-06-space-game` 跟踪产物，且摘要能够正常渲染 `❌ failure`.
   - 一次 <strong>推送模拟</strong> ： `dorny/paths-filter`仅 README 的推送只会选择 `00-docsify-site`，而仅测验数据的推送只会选择 `quiz-app`.
3. **一次真实的 GitHub 运行.** 分支已推送到分叉 `leestott/Web-Dev-For-Beginners`，并创建了草稿 PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) 触发了 `pull_request`. [Lesson CI run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (第 2 次尝试，提交头 `f0608119`) 约 2 分钟内通过全部 16 个作业：Pick lessons、14 个课程和 CI summary。分支无法推送到 `microsoft/Web-Dev-For-Beginners` (HTTP 403：此令牌未经该组织的 SAML 授权).
4. **第二轮之后的最终 GitHub 运行.** [Lesson CI run 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`，提交头 `04f9b8c6`) 通过了全部 16 个作业，包括对真实 API 进行的实时 Carbon Intensity 测试。此前的运行 [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) 位于 `31a8fc33`，仅在该实时测试中失败，因为 API 拒绝了 `SW1`; `04f9b8c6` 已修复。
5. **安全轮次之后.** [Lesson CI run 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`，提交头 `9bb3257d`) 通过了全部 16 个作业，包括实时测试。分叉 PR [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) 也在 `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) 和 [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### #1988 之后的文档后续更新 #1988 (2026-12-09)

上游已合并 [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) 于 `b48f085c`。后续检查覆盖全部 98 个英文 Markdown 文件，包括变更日志、代理指南、GitHub 模板和测试指南。生成的译文不在检查范围内。全部 98 个文件均通过课程 lint 规则以及本地文件、图像和标题片段检查。Chromium 成功渲染全部 24 个核心课程，并链接到相应的 48 个测验。我们使用虚拟提供程序，将聊天课程中记录的两个 Python 文件一起运行，其中包括连续发送两条消息以及空消息错误。

这些检查发现了仅靠文件是否存在的检查无法发现的问题：十个测验链接指向索引而非测验，游戏代码围栏吞并了后续说明，而聊天示例则在 FastAPI 应用中调用 Flask 函数。修复后的游戏示例也能一起运行，并根据文档所述事件移动飞船。 [分叉上的 Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) 在 `0b932011`.

成功的本地检查 <strong>并不能</strong> 证明外部服务可访问，也不能证明每段示例代码都是可独立运行的程序。 [运行器的完整链接报告](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) 检查了 Markdown 和 HTML：共 1,047 处链接，24 个错误和 1 次超时。大多数错误为 HTTP 403 或 429；其中一个是本地开发 URL。两个已退出登录的徽章目标返回了 404 (见 #下文的 1968)，生成的课程列表中的 IoT 短链接则返回了 400。不要将被拦截的请求计为已验证链接。分叉上已禁用 Issues，因此报告位于运行摘要中，而非分叉 Issue 中。

**上游问题分类记录，截至 `b48f085c`:** 此前发现的 43 个问题已关闭；在该快照中仍有 16 个未解决。不要仅因文件被修改就关闭请求。例如，移动测验数据并未提供 #1681 中所请求的语言。针对 #1840 的可选自学清单随后已在 [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) 合并 `1a2f0e4d`。该次合并不包含下方所述修复。

| 已审查的未合并 PR | 建议处置 | 上游证据 `main` |
| --- | --- | --- |
| #1971 | 作为已被取代关闭 | 题库课程已链接到 `codepen.io`. |
| #1969, #1936, #1961, #1798 | 作为已被取代关闭 | 英文课程已指向可用的 Narrator 指南和 KF6 Konsole 手册。 |
| #1962, #1802, #1775 | 作为已被取代关闭 | 聊天课程不再使用 Models playground；Docsify 页面含有前置 doctype 和 HTTPS 脚本；受影响的工作流已移除，或不再包含未固定版本的步骤。 |
| #1968 | 通过上游必要检查和审查后即可合并 | 整个差异只修改了两个徽章目标。退出登录时两个旧 URL 均返回 404；提议的仓库主页可访问。该补丁可干净地应用。 |
| #1799, #1931 | 不要作为重复项关闭 | 第一个还清除了过时的错误样式；第二个也修改了译文链接，而不仅是英文链接。这些修改并非全部位于 `main`. |

这是一份问题分类记录，并不表示 PR 状态已被更改：上游凭据甚至无法关闭已确认重复的 CodePen 问题 (HTTP 403)。采取行动前请检查当前状态，尤其要留意 Dependabot PR 是否正在自动关闭。

## 工作流设计

**方案：一个矩阵工作流，搭配 `dorny/paths-filter` 和可复用工作流，而不是每门课程各自拥有一个调用方文件.**

- [`tests/lessons.json`](../../tests/lessons.json) 是课程列表的唯一来源。 [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) 将其转换为 paths-filter 过滤器和作业矩阵，因此添加一门课程只需增加一个 JSON 条目和一个规格文件。14 个几乎相同的调用方文件会逐渐出现差异。
- 每个拉取请求都会报告一个 **CI 摘要**. 维护者可以要求此项，而不是要求 14 个作业名称。未变更的课程不会运行。
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) 需要传入规定的输入 `lesson-path`, `type`, `node-version` 和 `python-version`，以及 `lesson`, `spec`, `pytest`, `packages`, `markdown` 和 `live`。其步骤按以下顺序运行：
  1. 对 Markdown 进行 lint 检查。
  2. 检查文件之间的链接 (离线).
  3. 使用以下命令安装： `npm ci` (或 pip).
  4. 检查代码。
  5. 构建。
  6. 单元测试。
  7. Playwright。
  8. 实时服务测试 (仅计划和调度)：LLM 测试和 `@live` 浏览器测试。
  9. 失败时上传跟踪记录。
  10. 记录结果。
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **触发条件:** 所有 PR；按路径筛选的推送到 `main`；每周一 UTC 时间 03:17；以及带可选 `lessons` 列表的手动触发。在工作流中， `some-with-excludes` 会选择受影响的课程，同时忽略生成的翻译。仅涉及翻译或无关内容的 PR 会获得摘要，不会出现永久待处理的检查。
  - **作业:** `changes` 会选择 `lesson` 矩阵； `native` 在完整的计划任务和/手动运行中测试 Windows 和 macOS 上的后端； `devcontainer` 在完整运行和容器变更时启动实际课程镜像。 `ci-summary` 报告结果；如果环境检查失败或缺少/测试失败的课程，就会使工作流失败。
  - 所有操作都固定到完整提交 SHA，并附有版本注释。
  - 权限： `contents: read` 位于顶层。 `changes` 作业还会获得 `pull-requests: read`，这是 paths-filter 列出 PR 文件所需的权限。
  - `concurrency` 取消已被更新取代的 PR 运行。
  - npm 和 pip 缓存以锁定文件和 requirements 为键。
  - 检出操作使用 `persist-credentials: false` 并跳过翻译目录。
- <strong>实时服务测试</strong> 仅在 `schedule` 和 `workflow_dispatch`中运行，并且 `LIVE_NETWORK=1`。LLM 测试会读取 `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` 和 `vars.LLM_MODEL`，缺少任一项时会说明原因并跳过。 `@live` 浏览器测试会调用真实的 Carbon Intensity API，无需密钥。拉取请求从不需要密钥，也不会调用真实服务。
- docsify 作业会构建课程 PDF (`npm run convert`) 并保存 `english-course-pdf` 工件，保留 30 天。 [已提交的 PDF](../../pdf/readme.pdf) 无需登录，也不会过期。

如何在本地运行测试并添加课程： [`tests/README.md`](tests/README.md) 以及 [CONTRIBUTING.md](CONTRIBUTING.md).

## 工作流覆盖矩阵

### 之前

唯一涉及课程内容的工作流是 `links.yml`。它每周运行一次，而不在拉取请求上运行，并且还检查所有翻译，因此一次运行约需 1 小时 27 分钟。没有任何工作流会安装、构建、检查或测试课程。

| 课程 / 单元 | 构建 | 测试 | 检查 | 链接检查 | 由 PR 触发 | 工作流文件 | 上次运行状态 |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify 站点 (根目录) | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | ✅ 成功，2026-12-06 ([运行 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | 不适用/不适用 | 不适用/不适用 | ❌ | 每周 | ❌ | links.yml | 相同 |
| 2-js-basics | 不适用/不适用 | 不适用/不适用 | ❌ | 每周 | ❌ | links.yml | 相同 |
| 3-terrarium | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 4-typing-game | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 5-browser-extension | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 6-space-game | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 8-code-editor | 不适用/不适用 | 不适用/不适用 | ❌ | 每周 | ❌ | links.yml | 相同 |
| 9-chat-project | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| 10-ai-framework-project | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |
| Git-Basics | 不适用/不适用 | 不适用/不适用 | ❌ | 每周 | ❌ | links.yml | 相同 |
| quiz-app | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml；SWA 工作流从未运行 | 0 次运行 |
| memory-game | ❌ | ❌ | ❌ | 每周 | ❌ | links.yml | 相同 |

### 之后

所有行都使用 `lesson-ci.yml` → `_lesson-ci.yml`。原始 GitHub/act 证据来自 [提供商迁移后的首次完整运行](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537)。 [修复运行](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) 会测试更新后的代码。每周外部链接检查与这些课程作业相互独立。

| 课程 / 单元 | 类型 | 构建 | 测试 | 检查 | 链接检查 | 由 PR 触发 | 上次运行 |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (根目录) + `npm run convert` (PDF) | 3 个 Playwright 测试 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 01-getting-started | 内容 | 不适用/不适用 | 不适用/不适用 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 02-js-basics | 内容 | 不适用/不适用 | 不适用/不适用 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 03-terrarium | 静态 | 不适用/不适用 (无需构建) | 1 个 Playwright 测试 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 04-typing-game | 静态 | 不适用/不适用 (无需构建) | 2 个 Playwright 测试 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 05-browser-extension | 扩展 | `npm ci` + webpack 构建 (启动和解决方案) | 3 个 Playwright 测试 (未打包的 MV3)，+1 个实时测试 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 06-space-game | 静态 | 不适用/不适用 (无需构建) | 12 个 Playwright 测试 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 个 Playwright 测试 | ESLint、Prettier + Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 08-code-editor | 内容 | 不适用/不适用 | 不适用/不适用 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 09-chat-project | python | pip install | 8 个 pytest + 2 个 Playwright 测试 (+1 个实时测试) | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| 10-ai-framework-project | python | pip install | 3 个 pytest 测试 (+3 个实时测试) | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| git-basics | 内容 | 不适用/不适用 | 不适用/不适用 | Markdown | 离线 | ✅ | ✅ GitHub，✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 个 Playwright 测试 | ESLint + Markdown | 离线 | ✅ | ✅ GitHub；act 最初测试了 7 项 |
| memory-game | next | `npm ci` + `next build` | 4 个 Playwright 测试 | ESLint + Markdown | 离线 | ✅ | ✅ GitHub，✅ act |

7-bank-project 的第 1–4 个子课程和 5-browser-extension 的第 1–3 个课程仅包含内容。它们由各自课程的 Markdown 和链接检查覆盖；可运行的代码位于 `api/`, `solution/` 和 `start/`.

## 工作流清单

| 工作流 | 用途 | 操作变更 | 权限 | 状态 |
|---|---|---|---|---|
| `_lesson-ci.yml` | 针对单个课程的可复用安装、检查、构建和测试作业 | checkout v7.0.1、setup-node v7.2.0、setup-python v7.1.0、lychee-action v2.9.0、upload-artifact v7.0.2 (全部固定到 SHA，使用 node24 运行时) | `contents: read` | <strong>已添加</strong> |
| `lesson-ci.yml` | 选择有变更的课程，运行矩阵，添加原生/后端和容器检查，并在每个 PR 上报告摘要 | checkout v7.0.1、dorny/paths-filter v4.0.3、download-artifact v8.0.2；原生作业复用已固定版本的 setup-node/setup-python | `contents: read`; `pull-requests: read` 开启 `changes` 仅 | <strong>已添加</strong> |
| `links.yml` | 每周进行外部链接检查；仅在启用了 issues 的位置创建 issue | checkout v4.4.0 → v7.0.1；create-issue-from-file v5.0.1 → v6.0.0；lychee-action v2.9.0 保持不变。仅检出英文内容的稀疏检出， `--root-dir`，超时为 30 分钟。未解决的链接会导致运行失败，即使是在 fork 上也一样。 | 原先仅在作业级别 `issues: write` 仅 → 顶层 `contents: read`，作业 `contents: read` + `issues: write` | <strong>已修复报告</strong>; 外部发现仍 |
| `lock.yml` | 锁定已关闭的问题 | `OSDKDev/lock-issues` v1.1 (node12 运行时，已停止维护) → `gh issue lock` 并使用预装的 GitHub CLI | 原先没有 (仓库默认值) → 顶层 `{}`，作业 `issues: write` | <strong>已修复</strong> |
| `stale.yml` | 标记过时的问题和 PR | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | 原先仅在作业级别 → 顶层 `{}`，作业 `issues`/`pull-requests: write` | <strong>已修复</strong> |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | 将 quiz-app 部署到 Azure SWA | — | 原先没有 | **已移除.** 它唯一的触发条件是 `workflow_dispatch`，但其作业的 `if` 要求提供 `push` 或 `pull_request` 事件，因此它永远无法运行 (从未运行过（0 次）)。它还使用了 checkout v3。课程 CI 现在会构建并测试 quiz-app。 |
| `daily-repo-status.lock.yml` / `.md` | gh-aw 代理每日状态 issue；每日计划运行并支持手动触发，没有路径筛选；包含激活、代理、检测、 safe_outputs 和结论作业 | 已移除生成的工作流及其源文件，包括其中已弃用的 Node 20 download-artifact 操作 | 原先位于顶层 `{}`、代理读取权限、安全输出 `issues: write`和结论 `discussions`/`issues`/`pull-requests: write` → 已移除 | **已移除.** [运行 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) 于 2026-12-08 失败：“操作 ‘Execute GitHub Copilot CLI’ 超时，已超过 20 分钟”，随后出现缺少 `agent-output` 工件的问题。这个可选的报告工作流不提供任何课程构建或测试覆盖。 |
| `curriculum-build-validation.yml` | 在上游新增于 [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) 当此分支仍处于开放状态时。对于涉及 quiz-app、memory-game 或扩展的 PR，它会重新构建各自的生产包，并使用 `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 和 Node 22.23.5 → 26，与其他工作流及 `engines` 字段保持一致 | `contents: read` (保持不变) | **已修复.** 上游在 2026-12-09 的全部 10 次运行均失败，包括 #1982 自身的运行：入门扩展中的 `src/index.js` 仅包含给学习者的注释，因此 webpack 会生成空的 `dist/main.js` ，非空检查因此失败。现在入门行会设置 `allow-empty`，这仍要求通过构建重新生成该文件。它与课程 CI 存在重叠，后者也会构建并对这些单元进行浏览器测试。 |
| `.github/dependabot.yml` | 每周更新 | **已添加:** github-actions；npm 用于 `/`，扩展 `start` 和 `solution`，bank `api`, `memory-game`, `quiz-app` 和 `tests` (按次要版本和补丁版本分组；忽略 CDN 别名和 docsify 主版本)；pip 用于 `tests/python`；devcontainers。冷却期为 7 天。 | 不/适用 | <strong>已添加</strong> |

所有工作流均通过了带有 shellcheck 的 actionlint 1.7.12 检查。

### 为何移除了每日状态自动化

上方链接的上游运行于 2026-12-09 重新检查。它在运行 21 分钟 58 秒后失败，原因是 Copilot CLI 超时（20 分钟）以及下游缺少制品的错误。它还报告了无效的 checkout `depth` 输入和一个已弃用的 Node 20 操作。其用途是创建由 AI 编写的状态问题，而不是验证课程内容。

这两个 `.github/workflows/daily-repo-status.lock.yml` 和 `.github/workflows/daily-repo-status.md` 均已移除。保留 Markdown 源文件会让后续的 `gh aw compile` 重新生成有问题的计划。移除它们可避免反复失败，无需猜测更长的超时时间、要求 `COPILOT_GITHUB_TOKEN`，也无需用未经验证的实现替换报告功能。课程 CI 以及链接、过期和 issue-lock 工作流仍然保留。

移除后，剩余的五个工作流定义均通过了带有 shellcheck 的 actionlint 检查，报告通过了 markdownlint 检查，并且搜索 `.github/workflows` 未发现对已删除自动化的其他引用。本次修复未更改学习者代码或翻译文件。

这是移除旧工作流，而不是修复并使其通过检查。历史失败运行仍然可见，上游每日计划会继续运行，直到移除变更合并到 `main`。没有推送到默认分支，也没有更改仓库工作流设置。重新引入可选的 AI 状态报告应作为单独且经过验证的维护变更。

## 版本表

“最新”值读取于 2026-12-09：

| 来源 | 读取方式 |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (设置了 `lts` ；最新的非预发布版本也是同一版本) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | 每个 action 的 GitHub 发布标签解析到其提交 SHA |
| **devcontainer** | devcontainers/images 清单和 `ghcr.io/devcontainers/features` 标签 |

### 运行时和环境

| 组件 | 之前 | 现在 | 最新可用版本 | 来源 |
|---|---|---|---|---|
| Node.js (CI `node-version`) | 没有课程 CI | `26` | 26.15.0“Lithium”，Active LTS，于 2026-12-07 发布 | nodejs.org |
| Node `engines` (扩展启动/解决方案) | `>=18.0.0`，npm `>=9.0.0` | `>=26`，npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (bank API) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app、memory-game、测试) | 无 | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | 没有课程 CI | `3.15` (Linux); `3.12` (原生后端矩阵) | 3.15.3 | python-versions 清单 |
| Python (课程 README) | 未说明 | 3.12 或更高版本；包含特定于 shell 的虚拟环境 | 3.15.3 | python-versions 清单 |
| Dev container 映像 | `universal:2` | `universal:6` | 6.1.16 | devcontainers/images 清单 |
| Dev container Node 功能 | 无 | `node:2` 使用 `version: 26` (已验证 Node 26.15.0、npm 11.21.3) | 功能 2.1.2 | ghcr.io 标签； `@devcontainers/cli` 0.92.0 构建于 `base:noble` |
| Dev container 扩展 | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot 于 2026 年初并入 Copilot Chat；Azure Account 于 2025 年 1 月弃用 | VS Code 博客，2025-11-04；vscode-azure-account README |
| 浏览器扩展清单 | MV3 | MV3 (无需更改) | MV3 是 Chrome 当前的清单版本 | Chrome 扩展文档 (developer.chrome.com 在沙盒中被屏蔽，因此当天未重新读取) |

首次本地检查使用了 `base:noble` 因为主机磁盘空间不足。随后 [托管的 dev-container 作业](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) 构建并启动了实际的 `universal:6` 配置，并在其中验证了 Node 26 和 `gh` 。

### npm 软件包

| 组件 | 之前 | 现在 | 最新可用版本 | 来源 |
|---|---|---|---|---|
| express (bank API) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (bank API、quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0。受阻：eslint-plugin-react 对等依赖 `eslint` 是 `^3 … ^9.7` | npm |
| prettier (bank API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (扩展) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (扩展) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (扩展) | ^1.15.0 | 已移除 (第一轮：^1.22.0)。扩展现在使用内置的 `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (锁定版本 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN、根站点) | 未指定版本 `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`。在 docsify 5.x 中， `lib/` 包含旧版 4.13.1 构建，因此站点运行的是 docsify 4 代码 | `docsify@5.1.0/dist/docsify.min.js`，通过 SRI 固定 (第一轮固定为 4.13.1) | 5.1.0 | npm `docsify` dist-tags 和 5.1.0 tarball，2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (浮动版本) | 通过 SRI 固定为 0.9.0 | 0.9.0 | npm |
| docsify-to-pdf (根目录 devDependency) | 0.0.5 | 已移除：由 `scripts/build-pdf.mjs` | 0.0.5 取代，最后发布于 2020-04-03 (未维护) | npm |
| marked (根目录、PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (根目录、PDF) | — | 1.65.2 (精确版本，与 `tests/`相同，因此两者均使用 Chromium 修订版 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 和三个 6.x 版本 | 来自 jsDelivr 的 7.3.1，与 npm 镜像及 SRI 一致 | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [发布版本](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Bank 静态服务器 | lite-server 2.6.1 | 带有 SPA 回退的 http-server | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Python 软件包、AI 模型和 actions

| 组件 | 之前 | 现在 | 最新可用版本 | 来源 |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | README 中未固定版本 | README 未更改；CI 固定为 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | 相同 | PyPI |
| langchain / langchain-openai / requests | 未固定版本 | CI 固定为 1.5.3 / 1.8.8 / 2.34.2 | 相同 | PyPI |
| AI 端点和模型 (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`。README 中列出了 Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) 和 Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models 已于 2026-07-30 完全停用 | GitHub 更新日志，2026-07-01；Foundry `/openai/v1` 端点和 `gpt-5-mini`：langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`：ollama/ollama `README.md`，以及 `gemma4:e4b` 其 `integration/reg_release_test.go` (均于 2026-12-09 读取) |
| 碳数据 API (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS 已无法解析) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`：免费、无需密钥、支持 CORS (`access-control-allow-origin: *`)，采用 CC BY 4.0。示例区域 `SW1A` | Electricity Maps（CO2 Signal 的后继服务）需要付费计划或 14 天试用 | docs.carbonintensity.org.uk (carbon-intensity/api-definitions)，读取于 2026-12-09；GitHub runner 于 2026-12-09 返回的实时响应 |
| 测试工具 (新增) | — | @playwright/test 1.65.2、http-server 14.1.1、markdownlint-cli2 0.24.2、pytest 9.2.0、httpx 0.29.0 | 相同 | npm、PyPI |
| actions/checkout | v3.7.0、v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub 发布版本 |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub 发布版本 |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub 发布版本 |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | GitHub releases |
| OSDKDev/lock-issues | v1.1 (node12) | 已移除 (`gh issue lock`) | — | — |
| actions/setup-node、setup-python、upload-artifact、download-artifact、dorny/paths-filter | — | v7.2.0、v7.1.0、v7.0.2、v8.0.2、v4.0.3 | 相同 | GitHub releases |

## 各样本结果

“之前”是 `main` 在 `93b9967a`。安装和构建均从干净的文件夹中运行。浏览器检查采用 Playwright 规格，位于 [`tests/specs/`](../../tests/specs).

| 路径 | 安装 | 构建 | 运行 | 浏览器检查 | 之前 → 之后，以及问题所在 |
|---|---|---|---|---|---|
| `index.html` + `docs/` (docsify 站点) | 根目录 `npm ci`：❌ EINTEGRITY → ✅ | 课程 PDF： `npm run convert` ✅ (24 节课程，共 449 页) | ✅ | 3/3 ✅ | ❌ → ✅。一个 Google Fonts `<link>` 之前 `<!DOCTYPE>` 强制进入怪异模式。配置中的一个 HTML 标签 `<script>` 阻止了 `window.$docsify` (名称、导航栏、别名) 运行。所有 18 个非英语导航栏链接都打开了 404 页面。docsify 未固定版本 (现在为 5.1.0 `dist/` 并带有 SRI)。PDF 工具已替换 (根目录 npm audit 从 17 降至 0). |
| `3-terrarium/solution` | 不/适 | 不/适 | ✅ | 1/1 ✅ (植物加载后可拖入罐子) | ✅ → ✅。为 Font Awesome 添加了 SRI。README：Windows 替代方案是 `touch`. |
| `4-typing-game/solution` | 不/适 | 不/适 | ✅ | 2/2 ✅ (播放两次，显示错误字母提示) | ❌ → ✅。重复的 `<body>`/`<h1>` 和 `...existing code...` 占位符；第一次游戏后，输入框一直处于禁用状态。 |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (加载未打包扩展，弹出窗口正常显示) | ✅ → ✅。npm audit 从 9 降至 0。 |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (弹出窗口正常显示，并从模拟 API 显示碳数据；API 拒绝邮政编码时会显示友好提示) + 1 `@live` 针对真实 API 的测试 | ❌ → ✅. `calculateColor is not defined` 在严格模式打包文件中，因此提交操作毫无反应。npm audit 从 8 降至 0。它调用的 CO2 Signal API 已不存在：现在改用免费的 Carbon Intensity API， `fetch` 改用原生方式而非 axios，并且 `host_permissions` 仅针对该主机，而非 `<all_urls>`。API 文档给出的示例是 `SW1` 但线上 API 会拒绝该值 (400“找不到匹配的邮政编码。”)；课程中使用 `SW1A`，它可以正常工作。 |
| `6-space-game/2-drawing-to-canvas/solution` | 不/适 | 不/适 | ✅ | ✅ (主角和敌人均已绘制) | ❌ → ✅. `<script src="app.js">` 原本缺失，因此画布保持空白。星星所用的字体始终无法渲染。 |
| `6-space-game/{3,4,5,6}-*/solution` 以及所有 `your-work` 入门项目 | 不/适 | 不/适 | ✅ | 10/10 ✅ (能够渲染、方向键可移动主角、游戏结束并可重新开始) | ✅ → ✅. |
| `6-space-game/solution` (增强版) | 不/适 | 不/适 | ✅ | 1/1 ✅ (可启动、响应按键并暂停) | ❌ → ✅。错误的 SRI 哈希导致 Font Awesome 无法加载；manifest 和 3 个 mp3 文件返回 404； `<style>` 位于外部 `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (无效的锁文件) → ✅ | 不/适 | ✅ | `npm test`、API 注册/登录/交易和 CORS ✅ | Express 5、ESLint 10，audit 从 5 降至 0。 `npm run lint` 现在会强制执行通过检查的 Prettier 检查。 |
| `7-bank-project/solution` (前端) | 不/适 | 不/适 | ✅ | 注册、登录、刷新 `/dashboard`、验证账户名称、添加交易，并处理未知用户 ✅ | 使用教学 API，而非存储在本地的账户数据库。移除了重复的表单处理程序、无效的主题切换按钮，以及货币专用的 Amount 图标。 |
| `9-chat-project/solution/backend/python` | pip ✅ | 不/适 | `python api.py`：❌ 退出码 3 → ✅ | 8 个 pytest ✅ (通过本地假服务器模拟 LLM) | ❌ → ✅. `uvicorn.run(app, reload=True)` 退出； `.env` 从未加载。第二轮：已弃用的 GitHub Models 端点已替换为 `LLM_*` 设置，并且仅在设置了可选采样参数时才发送 (推理模型不接受这些参数). |
| `9-chat-project/solution/frontend` | 不/适 | 不/适 | ✅ | 2/2 ✅ (发送消息、显示回复；按 Enter；拒绝空消息) | ❌ → ✅. `BASE_URL` 是某位贡献者的 Codespace URL，末尾带有斜杠。缺少 manifest 导致返回 404。 |
| `10-ai-framework-project/code/python` | pip ✅ | 不/适 | 针对假服务器通过 ✅ | 3 个 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅。硬编码的 GitHub Models 端点已弃用，因此会导致学习者无法使用。脚本现在会读取 `LLM_BASE_URL`, `LLM_API_KEY` 和 `LLM_MODEL`. |
| `quiz-app` | `npm ci`：❌ ERESOLVE → ✅ | `vite build` ✅，入口文件为 95.29 kB，而非 777.21 kB | ✅ | 8/8 项 ✅：数据完整性、完成状态、深层链接、区域匹配、英语回退、仅一个波斯语区域块以及 RTL 内容 | 在稀疏检出中，全部 16 个区域设置文件均可用。浏览器只会下载所选文件。没有超大块警告或调试转储。Audit 从 16 降至 0。 |
| `memory-game` | `npm ci` ✅ | `next build` ✅，无需下载字体，也没有推断根目录的警告 | ✅ | 4/4 ✅ (初始棋盘、获胜、重新点击已匹配的对子、奇数网格大小) | `next dev` 提供游戏而未创建 `AGENTS.md`。在插件支持的对等依赖范围内保留 ESLint 9。Audit 从 18 降至 0。 |

仅含内容的课程通过 markdown lint 和离线链接检查：
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- 银行课程的子课程
- 扩展课程 1–3

修复了两个 Markdown 问题：
- GitHub 上两张银行课程表格的第二列整列丢失 (MD056).
- 六张 Git 基础课程截图没有替代文本 (MD045).

### 适用于 Windows、macOS 和 Linux 的 README 命令

| README 命令 | 问题 | 状态 |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | 在 PowerShell 和命令提示符中无法运行 | <strong>已修复</strong> (已添加 Windows 替代方案) |
| `9-chat-project`：虚拟环境激活 | 只显示了 `source ./venv/bin/activate` | <strong>已修复</strong>: Bash `source`、PowerShell `Activate.ps1`、命令提示符 `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | 仅限 Bash | <strong>已修复</strong>: PowerShell (`$env:LLM_…`) 与各项并列显示，并提供 `.env` 文件选项 |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | 在许多 macOS 和 Linux 系统上，该命令为 `python3` | <strong>已修复</strong>: `python3 -m venv` 或 Windows `py -3 -m venv`; `python -m pip` 激活后 |

PR 矩阵在 Linux 上运行。每周的完整/手动运行还会在原生 Windows 和 macOS 上安装并运行银行 API 测试以及模拟的第 9–10 课。这会测试后端，而不是这些操作系统上的每条示例 shell 命令或浏览器。

## 安全性

### npm audit (总计、低危 / 中危 / 高危 / 严重)

在图标升级后，于 2026-12-09 重新检查了全部七个 npm 锁文件： **0 个发现** 分别涉及 root、扩展入门项目、扩展解决方案、银行 API、测验、记忆游戏和测试。这是注册表审计，并不表示能够访问 Microsoft 的私有 Dependabot 警报。

| 软件包 | 之前 | 之后 | 备注 |
|---|---|---|---|
| root (PDF 工具) | 17 (1 / 5 / 11 / 0) | **0** | 所有发现都来自 docsify-to-pdf 0.0.5 (Puppeteer 1.x) 及其依赖 docsify-cli 4.4.4 和 docsify 4，并且 `npm audit fix` 让情况更糟。docsify-to-pdf 已替换为 `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | 其中包括 next 中的一个严重发现 |
| `tests` (新的) | — | **0** | 第二轮审计发现 6 个 (4 / 1 / 1 / 0)：该 `cdn-docsify-4.13.1` 别名引入了 marked 1.2.9 (三个 ReDoS 安全公告，例如 [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96))，而 markdownlint-cli2 引入了 katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7)，已在 0.18.2 中修复)。站点和别名已迁移至 docsify 5.1.0 (marked 18)，并添加了 npm `overrides` 条目，将 katex 固定为 0.19.1，直到 micromark-extension-math 允许升级。 |

### 工作流权限

| 工作流 | 之前 | 之后 |
|---|---|---|
| links.yml | 作业 `issues: write` | 顶层 `contents: read`；作业 `contents: read`, `issues: write` |
| lock.yml | <strong>无限制</strong> (仓库默认令牌) | 顶层 `{}`；作业 `issues: write` |
| stale.yml | 作业 `issues`, `pull-requests: write` | 顶层 `{}`；作业未变 |
| SWA 部署 | <strong>无限制</strong> | 已移除 |
| daily-repo-status | 顶层 `{}`；代理读取权限；安全输出 `issues: write`；结论 `discussions`/`issues`/`pull-requests: write` | 已移除生成的工作流和源文件，包括其对 Copilot 密钥的依赖及写入权限 |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` 用于 paths-filter) |

其他加固措施：
- 没有任何工作流需要在拉取请求中使用密钥。
- 已更改工作流中的所有检出操作均使用 `persist-credentials: false`.
- 每个操作引用都使用完整 SHA。
- 浏览器扩展的 `host_permissions` 从 `<all_urls>` 变为 `https://api.carbonintensity.org.uk/*` 仅此而已。

### 子资源完整性

每个固定版本的 CDN `<link>`/`<script>` 英语 HTML 中现在都有 `integrity` 和 `crossorigin`.

docsify 网站加载 `docsify@5.1.0/dist/docsify.min.js`该软件包的 `lib/docsify.min.js` 报告版本为 4.13.1：这是一个旧版 v4 构建，仍捆绑了旧版 marked，因此通过 `lib/` 路径固定到 5.1.0 将满足 `npm audit` 而不会移除存在漏洞的代码。4.13.1 和 5.1.0 的主页及一节课程截图一致，但 docsify 5 不再将内容的第一行隐藏在导航栏下方。故意不为 Google Fonts CSS 添加 SRI：它因浏览器而异，因此无法匹配固定哈希值。没有从 CDN 加载已弃用的库。

## 发现的失效链接

仅检查英文文件。本地链接 (文件之间): **0 个失效**, 使用 lychee 0.24.2 检查 `--offline` 以及 `--include-fragments` 文档中的链接。

| 链接 | 位置 | 状态 |
|---|---|---|
| `/translations/<lang>/README` (18 个导航栏条目) | `docs/_navbar.md` | <strong>已修复</strong>: 每个非英语条目都会打开 docsify 404 页面 |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` 第 27、133 行 | 404 (GitHub Models 已停用). <strong>已修复</strong>: 已替换为 Microsoft Foundry 和 Ollama 设置说明 |
| `https://models.github.ai/inference` | 9-chat README (×6), `llm.py`；10-ai README (×10), `app.py`, `app-chat.py`, `app-tools.py` | 该服务于 2026-07-30 停用；DNS 无法解析。 <strong>已修复</strong>: 已替换为 `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` 第 412、420 行； `solution/src/index.js` 第 37 行 | DNS 无法解析。其后继服务 Electricity Maps 需要付费套餐或 14 天试用。 <strong>已修复</strong>: 已替换为免费的 Carbon Intensity API |
| `channel9.msdn.com` JavaScript 和 Node.js 系列 | 课程索引 | <strong>已替换</strong> 为 Microsoft Learn 上对应的节目。 |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` 第 56 行 (在 VS Code 中打开徽章，问题 #1587) | GitHub runner 未返回 DNS 记录。 <strong>已修复</strong>: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | 课程 1-1 第 668 行 | 404. <strong>已修复</strong>: `docs.kde.org/stable_kf6/…` (200; `stable5` 也返回 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | 课程 1-3 第 78 行 | 因 `/` 之前的 `?`. <strong>已修复</strong>: 已移除斜杠 (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` 第 956 行 | 404. <strong>已修复</strong>: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` 第 654 行 | Nomensa 品牌重塑后返回 404。 <strong>已修复</strong>: WebAIM 的语义结构指南 (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | 课程 5-2 作业 | Numbers API 的所有路径都返回 404；Quotable 的证书已过期。 <strong>已修复</strong>: Useless Facts API 和 DummyJSON Quotes，两者均免费且无需密钥 (JSON 返回 200) |
| `https://docs.carbonintensity.org.uk/` | 课程 5 (5 个文件), `tests/` | 在 2026-12-09 的三次 runner 检查中超时或连接重置。 <strong>已修复</strong>: GitHub Pages 上的官方文档构建， `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | 生成的“其他课程”区块 | <strong>已缓解</strong>, 源头未修复：指向 [IoT 课程的](https://github.com/microsoft/IoT-For-Beginners) 直接链接现在位于区块之前。快捷方式的所有者必须修复重定向。 |
| `…/stargazers/`, `…/watchers/` | 根目录徽章 | 退出登录时返回 404。补丁应提交到 [上游 #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968)；应通过正常审查流程合并，而不是替换贡献者的工作。 |
| `docs.microsoft.com` | 英文课程内容和安全指南 | 已将引用迁移到 Microsoft Learn，包括 `/training/` 以及 Chromium DevTools 路径。本报告中的历史 URL 是证据，不是给学习者的操作指引。 |

首次 runner 检查在 1,007 次出现中报告了 29 个错误。 [后续#1988 次检查](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) 报告了 24 个错误和 1 次超时。 [首次修复检查](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) 在 1,054 次出现中报告了 22 个错误和 1 次超时；其错误中没有出现任何已迁移的 Microsoft Learn URL。 [下一次检查](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) 在直接链接到 Node.js 下载页面、IBM 检查工具和 MDN 指南后，错误降至 16 个且没有超时。它还发现替换后的 CERN 历史页面返回 404，随后该页面被替换为 MDN 关于 Web 起源的文章。

在禁用了 issues 的 fork 上，工作流会跳过创建 issue，在摘要中发布检查结果，并在存在未解决链接时以失败状态退出。没有为 403 或 429 添加允许列表。保留其余第三方引用、交互式代码笔和 Azure 部署按钮：自动化拒绝访问并不能证明它们对学习者不可用，也不能证明它们可用。

## 16 项验证发现的处理结果

**11 项已修复，4 项已缓解，1 项需要仓库管理员处理.** “已修复”表示此分支已纠正报告的问题。“已缓解”表示学习者有经过测试的替代方案，但底层服务或依赖限制仍然存在。这些数字针对最初的 16 项发现，不代表 GitHub issue 数量或外部链接数量。

| # | 发现项 | 状态 | 更改和证据 |
|---|---|---|---|
| 1 | 模型提供商费用和硬件 | 已缓解 | 此 [本地回显练习](10-ai-framework-project/solution/README.md#practice-without-a-model) 无需账户或下载模型。它测试的是消息，而不是真正的语言生成。两个项目仍支持 Foundry 和 Ollama；模拟测试套件覆盖工具调用，且不会产生费用。 |
| 2 | 碳排放数据仅覆盖大不列颠 | 已缓解 | 此 [扩展程序概览](5-browser-extension/README.md) 现在区分了预测排放量与家庭消费。任何地区的学习者都可以比较 `SW1A` 和 `RG41` ，无需提供地址或付费获取密钥。未声称数据覆盖全球。 |
| 3 | 项目说明缺失或不匹配 | 已修复 | AI 解决方案现在会运行实际脚本；内存指南说明了开发板；打字指南使用解决方案中的 `index.js` 和 `index.css`。太空游戏指南已在 #1989. |
| 4 | 发布于 2021 年的 PDF | 已修复 | 已替换 [已提交的 PDF](../../pdf/readme.pdf)：24 节核心课程，共 449 页。Chromium 验证了全部 44 张本地插图；13 个远程预览已改为带描述的可点击视频链接。CI 会构建新的可下载产物，并在图像缺失时失败。 |
| 5 | Python 设置和操作系统差异 | 已修复 | 添加了最低 Python 3.12 版本要求、平台专用启动器和环境激活说明。本机 CI 无需真实密钥即可安装并测试 bank API 和两个 Python 项目。 |
| 6 | 无效的银行控件和容易误导的货币显示 | 已修复 | 移除了不起作用的切换控件；颜色仍遵循系统偏好设置。仪表板显示实际账户用户，并将金额标记为 Amount，不假定货币种类。浏览器测试会登录并刷新仪表板。 |
| 7 | Font Awesome 主版本升级 | 已修复 | 七个英文 HTML 入口以及简历作业使用相同的 7.3.1 CSS/SRI。固定版本样式表中包含所有 62 个引用的图标类。画布测试要求匹配 v7 实心字体，而不只是备用字形。 |
| 8 | 波斯语缺失、测验包急切加载且状态失效 | 已修复 | 全部 16 种语言环境均按需加载。波斯语测试会检查实际问题、RTL 方向以及一次语言环境请求。入口大小从 777.21 kB 降至 95.29 kB；最大的语言区块为 74.06 kB。 |
| 9 | Next 根目录警告、生成的指南和 ESLint 对等依赖 | 已缓解 | 游戏现在明确指定了根目录，不再在构建时在线加载字体，也不会在真实 `AGENTS.md` 启动时生成 `next dev` 。在 `eslint-plugin-react`, `eslint-plugin-import` 和 `eslint-plugin-jsx-a11y` 声明支持 ESLint 10 之前，继续使用 ESLint 9 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 和旧版 Microsoft Docs 域名 | 已修复 | 已替换英文课程文件中的两个 Channel 9 引用和旧域名链接。请参阅 [失效链接和剩余的外部检查](#dead-links-found)；HTTP 阻断不计为已验证成功。 |
| 11 | 翻译人员可以重新生成未锚定的稀疏模式 | 已缓解 | 测验数据位于 `locales/`：生成的稀疏模式和锚定稀疏模式都会保留这些数据。CI 仅排除生成路径，仍会在测验数据更改时运行。未编辑任何生成区块或翻译。 |
| 12 | 银行格式化程序失败 | 已修复 | 格式化了两个失败的 API 文件。 `npm run lint` 现在会在 CI 中同时检查 ESLint 和 Prettier。 |
| 13 | 扩展程序测试脚本总是失败 | 已修复 | 已从两个软件包中移除占位内容。概览链接到真实的 Chromium 解包版弹出窗口测试，并说明了构建先决条件。 |
| 14 | 过时的银行开发服务器 | 已修复 | 两份指南均使用 `http-server` 并启用单页回退。解决方案测试使用相同选项，并验证 `/dashboard` 在刷新后仍能正常工作。 |
| 15 | 已禁用标题规则 | 已修复 | 启用了 MD001 和 MD023，并修正了报告涉及的六个文件。全部 98 个受跟踪的英文 Markdown 文件均通过扩展规则检查。 |
| 16 | 上游设置和手动链接检查 | <strong>管理员操作</strong> | 已触发外部工作流。即使没有课程更改，所有 PR 现在都会报告 `CI summary`。Microsoft 维护者必须验证必需检查以及 Dependabot 警报的/安全更新设置。保护规则和警报端点返回 HTTP 403；未更改任何设置，也未声称关闭了任何警报。 |

### 使用 act 的贡献者须知

act v0.2.99 在这些工作流中存在三个问题。这些问题不会出现在 GitHub runner 上。

- `actions/upload-artifact` v7 无法配合 act 的制品服务器使用 (未知 `mime_type` 字段；未补齐的 `sig`)。修复方法是给 act 打一个两行补丁，但该补丁尚未合并到上游。
- 在主机模式下 (`-P ubuntu-latest=-self-hosted`)，可复用工作流的矩阵作业会并发运行，即使使用了 `--concurrent-jobs 1`也一样，因此 `playwright install --with-deps` 可能会争用 apt 锁。每次运行 act 时只运行一节课程，并使用 `--input lessons=<id>`.
- act 不会运行带有 `if: always()` 且后续步骤设为 `needs` 的作业，因此 CI 摘要只会在运行成功时显示。在 GitHub 上，该作业始终会运行。

## 第二轮：主要风险

首次报告之后，五项风险最高的未解决问题已在同一分支上修复。

| 风险 | 更改内容 | 验证方式 |
|---|---|---|
| 课程 9 和 10 使用的 GitHub Models 已于 2026-07-30 停用 | `llm.py` ，且课程 10 的三个脚本会读取 `LLM_BASE_URL`, `LLM_API_KEY` 和 `LLM_MODEL` ，缺少其中任何一项时都会显示清晰的错误消息并退出。课程 9 的 `call_llm` 会发送 `temperature`, `max_tokens` 和 `top_p` 仅在设置后才会发送，因为推理模型会拒绝这些参数。README 将令牌和 Playground 操作步骤替换为 Microsoft Foundry 和 Ollama 的 bash 与 PowerShell 设置说明。根目录的 `.gitignore` 忽略 `.env`. | 使用本地模拟 OpenAI 服务器运行的 11 个 pytest 测试；每周及手动运行时执行 4 个实时测试 |
| 第 5 课使用的 CO2 Signal API 已不复存在 | 该扩展调用免费的 [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) 并使用 `fetch`，因此无需 API 密钥，也不需要 axios。弹出窗口会询问一个英国邮政编码区域，并将其保存为 `regionName`. `host_permissions` 仅覆盖该主机。第 1–3 课以及概览、入门和解决方案 README 均与代码相符，并且两个弹出窗口截图已重新生成。 | 2 个模拟浏览器测试，另有一个 `@live` 测试会在每周运行和手动运行时调用真实 API。首次实时运行失败：文档中的示例 `SW1` 会被真实 API 拒绝。从 GitHub runner 发起的探测显示， `SW1A`, `RG41`, `TF8` 以及另外 19 个区域可用，而 `SW1` 和北爱尔兰的 `BT1` 不可用，因此课程改用了 `SW1A` ，模拟数据则使用真实响应 |
| “克隆时不包含翻译”跳过了测验数据 | `quiz-app/src/assets/translations/` 已重命名为 `locales/`，因此带锚点和翻译人员使用的不带锚点的模式都能匹配。移除了针对旧文件夹的 CI 路径例外。 | 稀疏克隆使用 `'/*' '!translations' '!translated_images'` 会保留全部 17 个测验数据文件，而且 quiz-app 能在其中构建；quiz-app spec 7/7 |
| 银行项目解决方案与第 2–4 课不一致 | 解决方案会像课程中教的那样再次调用银行 API，并且只保留 `savedAccount` 中的 `localStorage`。登录和注册表单被重复接线，因此每次提交都会发送两次请求；现在只发送一次。已移除不可见的 Pro 图标。 | 银行项目 spec 4/4：数据会传到 API，示例 `test` 账户可以登录，未知用户会看到 API 返回的错误 |
| 根目录 PDF 工具导致 npm audit 报出 17 个问题 | `docsify-to-pdf` 和 `docsifytopdf.js` 已替换为 `scripts/build-pdf.mjs` (标记 + Playwright)，并使用相同的 `npm run convert` 命令。课程 CI 会在 docsify 作业中构建 PDF。 | 根目录 `npm audit`：0。本地运行结果：24 课、449 页、57 张嵌入式图片 |

## 分支上的提交

| 提交 | 更改 |
|---|---|
| `15a179b9` fix(docsify) | 站点配置、标准模式、固定版本的 docsify |
| `da4d9c57` fix(4-typing-game) | 重复标记、重玩 |
| `cca490aa` fix(5-browser-extension) | `calculateColor`、依赖项、引擎 |
| `68100be0` fix(6-space-game) | 第 2 课脚本、Font Awesome SRI、缺失资源 |
| `a0ee0f7d` fix(7-bank-project) | API lockfile、Express 5、ESLint 10 |
| `f5fe543d` fix(7-bank-project) | 解决方案应用中的注册功能 |
| `0bd07c01` fix(9-chat-project) | `python api.py`、前端 URL |
| `b458db92` fix(quiz-app) | 区域设置回退和数据 |
| `667394de` chore(quiz-app) | Vite 8、Vue Router 5、ESLint 10 |
| `81bf086e` docs(quiz-app) | 翻译指南、示例工作流 |
| `e48b21e8` fix(memory-game) | 匹配成功的配对点击 |
| `bd5f58f4` chore(memory-game) | Next 16.5、React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(根目录) | lockfile |
| `ef289f10` chore(devcontainer) | universal:6、Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | 导航栏 |
| `fefd3870` fix(docs) | 银行表格、替代文本 |
| `8dab9d74` test | Playwright 和 pytest 测试框架 |
| `1b39c04e` ci | 课程 CI |
| `528828cb` ci | 现有工作流 |
| `f72655c4` chore(依赖项) | Dependabot |
| `404d679a` docs | CI 和测试 |
| `da0cb08b` fix(readme) | 稀疏检出模式 |
| `f0608119` ci(quiz-app) | 在测验数据发生更改时运行 CI |
| `c901322e` docs(3-terrarium) | Windows 命令 |
| `98bdebb7` docs | 验证报告 |
| `0aa2734b` ci(daily-repo-status) | 移除有问题的每日报告工作流及其源文件 |
| `5890587b` fix(9-chat-project) | 使用 Microsoft Foundry 或 Ollama，而不是 GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` 设置 |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(测试) | `@live` 每周运行和手动运行时执行浏览器测试 |
| `682af5cc` fix(quiz-app) | 中的测验数据 `locales/` |
| `6b61167b` fix(7-bank-project) | 解决方案使用银行 API |
| `d37ddec2` chore(根目录) | PDF 脚本替代 docsify-to-pdf |
| `31a8fc33` docs | 第二轮报告更新 |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`，这是一个真实 API 接受的区域 |
| `c9d339b6` docs | 最终运行和 SW1A 结果 |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | 允许空的起始模板包、Node 26 |
| `141460f1` docs | 课程构建验证修复 |
| (安全审查轮次) fix(docsify-site) | docsify 5.1.0 `dist/` 构建和 katex 覆盖配置解决了 `tests/` audit |
| (安全审查轮次) fix(docs) | runner 链接检查发现的失效英文链接，包括 VS Code 徽章 (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->