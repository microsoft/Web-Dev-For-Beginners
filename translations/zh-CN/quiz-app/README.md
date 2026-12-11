# 测验应用

这些测验是 https://aka.ms/webdev-beginners

## 添加测验翻译

在 `src/assets/locales` 文件夹中创建结构相同的测验，即可添加测验翻译。标准测验位于 `src/assets/locales/en.json`。测验分为几个组。请确保编号与相应的测验部分一致。本课程共有 48 个测验，从 1 开始编号，每个测验恰好有 3 道题，且每题只有一个正确答案。

  
<details>
<summary>翻译文件的格式如下：</summary>

```
[
    {
        "title": "A title",
        "complete": "A complete button title",
        "error": "An error message upon selecting the wrong answer",
        "quizzes": [
            {
                "id": 1,
                "title": "Title",
                "quiz": [
                    {
                        "questionText": "The question asked",
                        "answerOptions": [
                            {
                                "answerText": "Option 1 title",
                                "isCorrect": "true"
                            },
                            {
                                "answerText": "Option 2 title",
                                "isCorrect": "false"
                            }
                        ]
                    }
                ]
            }
        ]
    }
]
```
</details>

> 将 `isCorrect` 写成字符串 `"true"` 或 `"false"`，例如 `en.json`。应用会将其与字符串 `"true"`.

根据浏览器语言为文件命名 (例如 `fr.json` 或 `pt-BR.json`)。 [区域设置加载器](../../../quiz-app/src/assets/locales/index.js) 会在构建时发现 JSON 文件。它只会下载匹配的文件，依次查找完整语言标签、语言，最后回退到英语。波斯语测验文本采用从右到左的阅读方向；英文导航则保持其自身的方向。

## 在本地运行测验应用

### 先决条件

- [Node.js](https://nodejs.org/) 26 (当前 Active LTS 版本) 或更高版本，以及 [Git](https://git-scm.com/)

### 安装与设置

1. 在课程代码库的根目录中，进入测验应用目录：

   ```bash
   cd quiz-app
   ```

1. 安装 npm 包和依赖项

   ```bash
   npm ci
   ```

### 构建应用

1. 要构建解决方案，请运行：

   ```bash
   npm run build
   ```

### 启动应用

1. 要运行解决方案，请运行：

    ```bash
    npm run dev
    ```

### [Optional] 代码检查

1. 要确保代码通过代码检查，请运行：

    ```bash
    npm run lint
    ```

## 将测验应用部署到 Azure 

### 先决条件
- Azure 订阅。可在此免费注册 [此处](https://aka.ms/azure-free).

    _部署此测验应用的费用估算：免费_

[![部署到 Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

通过上方链接登录 Azure 后，选择订阅和资源组，然后：

- 静态 Web 应用详情：提供名称并选择托管计划
- GitHub 登录：将部署源设置为 GitHub，然后登录并填写表单中的必填字段：
    - <em>组织</em> – 选择你的组织。
    - <em>代码库</em> – 选择 Web Dev for Beginners 课程代码库。 
    - <em>分支</em> – 选择一个分支 (main) 
- 构建预设：Azure Static Web Apps 使用检测算法来识别应用所用的框架。 
    - <em>应用位置</em> - ./quiz-app
    - *API 位置* -
    - <em>输出位置</em> - dist
- 部署：点击“Review + Create”，然后点击“Create”

    部署完成后，系统会在代码库的 *.github* 目录中创建一个工作流文件。该工作流文件包含会触发应用重新部署到 Azure 的事件说明，例如 _在 **push** 到分支 **main**_ 等。

    <details>
    <summary>工作流文件示例</summary>

    以下是 GitHub Actions 工作流文件的示例。Azure 会生成实际文件，因此名称和版本可能有所不同。

    ```yaml
    name: Azure Static Web Apps CI/CD

    on:
      push:
        branches:
          - main
      pull_request:
        types: [opened, synchronize, reopened, closed]
        branches:
          - main

    jobs:
      build_and_deploy_job:
        runs-on: ubuntu-latest
        name: Build and Deploy Job
        steps:
          - uses: actions/checkout@v7
          - name: Build And Deploy
            id: builddeploy
            uses: Azure/static-web-apps-deploy@v1
            with:
              azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
              repo_token: ${{ secrets.GITHUB_TOKEN }}
              action: "upload"
              app_location: "quiz-app" # App source code path
              api_location: "" # API source code path - optional
              output_location: "dist" # Built app content directory - optional
    ```

    </details>

- 部署后：部署完成后，点击“Go to Deployment”，然后点击“View app in browser”。

当你的 GitHub Action (工作流) 成功执行后，刷新在线页面即可查看你的应用。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->