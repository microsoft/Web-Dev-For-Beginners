# 使用 VSCode.dev 创建简历网站

通过创建一个展示技能和经验的专业简历网站，以交互式、现代化的形式提升职业前景。与其发送传统的 PDF，不如为招聘人员提供一个简洁、响应式的网站，同时展示你的资历和 Web 开发能力。

这项实践作业将让你运用所有 VSCode.dev 技能，同时创建一个对职业发展真正有用的作品。你将在浏览器中体验完整的 Web 开发工作流程——从创建代码库到部署。

完成此项目后，你将拥有一个专业的线上形象，可以轻松分享给潜在雇主，随着技能增长而更新，也可以根据个人品牌进行定制。这正是能够展示实际 Web 开发技能的实用项目。

## 学习目标

完成此作业后，你将能够：

- <strong>创建</strong> 并使用 VSCode.dev 管理完整的 Web 开发项目
- <strong>构建</strong> 使用语义化 HTML 元素搭建专业网站
- <strong>设计</strong> 使用现代 CSS 技术创建响应式布局
- <strong>实现</strong> 使用基础 Web 技术构建交互功能
- <strong>部署</strong> 可通过可分享 URL 访问的在线网站
- <strong>展示</strong> 在整个开发过程中践行版本控制最佳实践

## 先决条件

开始此作业前，请确保你已具备：

- 一个 GitHub 账号 (如有需要，可在 [github.com](https://github.com/) 创建账号)
- 已完成 VSCode.dev 课程，了解界面导航和基本操作
- 了解 HTML 结构和 CSS 样式的基本概念

## 项目设置与代码库创建

首先设置项目基础。这个过程与现实世界的开发工作流程相似：项目从正确初始化代码库和规划结构开始。

### 步骤 1：创建 GitHub 代码库

设置专用代码库可确保从一开始就妥善组织项目并进行版本控制。

1. <strong>前往</strong> 并 [GitHub.com](https://github.com) 登录你的账号
2. <strong>点击</strong> 绿色的“New”按钮或右上角的“+”图标
3. <strong>为你的代码库</strong> 命名 `my-resume` (，也可以选择一个个性化名称，例如 `john-smith-resume`)
4. <strong>添加</strong> 简短描述：“使用 HTML 和 CSS 构建的专业简历网站”
5. <strong>选择</strong> “Public”，让潜在雇主能够访问你的简历
6. <strong>勾选</strong> “Add a README file”，创建初始项目说明
7. <strong>点击</strong> “Create repository”完成设置

> 💡 <strong>代码库命名提示</strong>: 使用能够清楚说明项目用途的描述性专业名称。与雇主分享或进行作品集评审时，这会很有帮助。

### 步骤 2：初始化项目结构

VSCode.dev 至少需要一个文件才能打开代码库，因此我们会先直接在 GitHub 上创建主 HTML 文件，然后再切换到 Web 编辑器。

1. <strong>点击</strong> 新代码库中的“creating a new file”链接
2. <strong>输入</strong> `index.html` 作为文件名
3. <strong>添加</strong> 以下初始 HTML 结构：

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <h1>Your Name</h1>
    <p>Professional Resume Website</p>
</body>
</html>
```

4. <strong>填写</strong> 提交说明：“Add initial HTML structure”
5. <strong>点击</strong> “Commit new file”保存更改

![在 GitHub 上创建初始文件](../../../../translated_images/zh-CN/new-file-github.com.c886796d800e8056.webp)

**以下是此初始设置的作用:**
- <strong>建立</strong> 包含语义化元素的规范 HTML5 文档结构
- <strong>包含</strong> 用于兼容响应式设计的 viewport 元标签
- <strong>设置</strong> 会显示在浏览器标签页中的描述性页面标题
- <strong>创建</strong> 专业内容组织的基础


## 在 VSCode.dev 中工作

现在代码库基础已经建立，让我们切换到 VSCode.dev 进行主要开发工作。这个基于 Web 的编辑器提供了专业 Web 开发所需的所有工具。

### 步骤 3：在 VSCode.dev 中打开项目

1. <strong>前往</strong> 并打开 [vscode.dev](https://vscode.dev) 在新的浏览器标签页中
2. <strong>点击</strong> 欢迎界面上的“Open Remote Repository”
3. <strong>复制</strong> GitHub 上的代码库 URL，并粘贴到输入框中

   格式： `https://github.com/your-username/my-resume`
   
   *将 `your-username` 替换为你实际的 GitHub 用户名*

4. <strong>按</strong> Enter 加载项目

✅ <strong>成功标志</strong>: 你应该能在资源管理器侧边栏中看到项目文件，并且 `index.html` 可在主编辑器区域中进行编辑。

![已在 VSCode.dev 中加载项目](../../../../translated_images/zh-CN/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**界面中将显示以下内容:**
- <strong>资源管理器侧边栏</strong>: <strong>显示</strong> 你的代码库文件和文件夹结构
- <strong>编辑器区域</strong>: <strong>显示</strong> 所选文件的内容，供你编辑
- <strong>活动栏</strong>: <strong>提供</strong> 对源代码管理和扩展等功能的访问
- <strong>状态栏</strong>: <strong>显示</strong> 连接状态和当前分支信息

### 步骤 4：编写简历内容

替换 `index.html` 中的占位内容，构建完整的简历结构。这份 HTML 为专业展示你的资历奠定基础。

<details>
<summary><b>完整的 HTML 简历结构</b></summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="style.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <header id="header">
        <h1>Your Full Name</h1>
        <hr>
        <p class="role">Your Professional Title</p>
        <hr>
    </header>
    
    <main>
        <article id="mainLeft">
            <section>
                <h2>CONTACT</h2>
                <p>
                    <i class="fa fa-envelope" aria-hidden="true"></i>
                    <a href="mailto:your.email@domain.com">your.email@domain.com</a>
                </p>
                <p>
                    <i class="fab fa-github" aria-hidden="true"></i>
                    <a href="https://github.com/your-username">github.com/your-username</a>
                </p>
                <p>
                    <i class="fab fa-linkedin" aria-hidden="true"></i>
                    <a href="https://linkedin.com/in/your-profile">linkedin.com/in/your-profile</a>
                </p>
            </section>
            
            <section>
                <h2>SKILLS</h2>
                <ul>
                    <li>HTML5 & CSS3</li>
                    <li>JavaScript (ES6+)</li>
                    <li>Responsive Web Design</li>
                    <li>Version Control (Git)</li>
                    <li>Problem Solving</li>
                </ul>
            </section>
            
            <section>
                <h2>EDUCATION</h2>
                <h3>Your Degree or Certification</h3>
                <p>Institution Name</p>
                <p>Start Date - End Date</p>
            </section>
        </article>
        
        <article id="mainRight">
            <section>
                <h2>ABOUT</h2>
                <p>Write a compelling summary that highlights your passion for web development, key achievements, and career goals. This section should give employers insight into your personality and professional approach.</p>
            </section>
            
            <section>
                <h2>WORK EXPERIENCE</h2>
                <div class="job">
                    <h3>Job Title</h3>
                    <p class="company">Company Name | Start Date – End Date</p>
                    <ul>
                        <li>Describe a key accomplishment or responsibility</li>
                        <li>Highlight specific skills or technologies used</li>
                        <li>Quantify impact where possible (e.g., "Improved efficiency by 25%")</li>
                    </ul>
                </div>
                
                <div class="job">
                    <h3>Previous Job Title</h3>
                    <p class="company">Previous Company | Start Date – End Date</p>
                    <ul>
                        <li>Focus on transferable skills and achievements</li>
                        <li>Demonstrate growth and learning progression</li>
                        <li>Include any leadership or collaboration experiences</li>
                    </ul>
                </div>
            </section>
            
            <section>
                <h2>PROJECTS</h2>
                <div class="project">
                    <h3>Project Name</h3>
                    <p>Brief description of what the project accomplishes and technologies used.</p>
                    <a href="#" target="_blank">View Project</a>
                </div>
            </section>
        </article>
    </main>
</body>
</html>
```
</details>

**自定义指南:**
- <strong>替换</strong> 所有占位文本，填入你的实际信息
- <strong>根据</strong> 你的经验水平和职业方向调整各个部分
- <strong>按需</strong> 添加或删除部分 (例如：认证、志愿者经历、语言)
- <strong>添加</strong> 指向你真实个人资料和项目的链接

### 步骤 5：创建辅助文件

专业网站需要井然有序的文件结构。请创建完整项目所需的 CSS 样式表和配置文件。

1. <strong>将鼠标悬停</strong> 在资源管理器侧边栏中的项目文件夹名称上
2. <strong>点击</strong> “New File”图标 (📄+) 该图标随即出现
3. <strong>逐个创建</strong> 以下文件：
   - `style.css` (用于样式和布局)
   - `codeswing.json` (用于预览扩展配置)

**创建 CSS 文件 (`style.css`):**

<details>
<summary><b>专业 CSS 样式</b></summary>

```css
/* Modern Resume Styling */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    max-width: 960px;
    margin: 0 auto;
    padding: 20px;
    color: #333;
    background-color: #f9f9f9;
}

/* Header Styling */
header {
    text-align: center;
    margin-bottom: 3em;
    padding: 2em;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h1 {
    font-size: 3em;
    letter-spacing: 0.1em;
    margin-bottom: 0.2em;
    font-weight: 300;
}

.role {
    font-size: 1.3em;
    font-weight: 300;
    margin: 1em 0;
}

/* Main Content Layout */
main {
    display: grid;
    grid-template-columns: 35% 65%;
    gap: 3em;
    margin-top: 3em;
    background: white;
    padding: 2em;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Typography */
h2 {
    font-size: 1.4em;
    font-weight: 600;
    margin-bottom: 1em;
    color: #667eea;
    border-bottom: 2px solid #667eea;
    padding-bottom: 0.3em;
}

h3 {
    font-size: 1.1em;
    font-weight: 600;
    margin-bottom: 0.5em;
    color: #444;
}

/* Section Styling */
section {
    margin-bottom: 2.5em;
}

#mainLeft {
    border-right: 1px solid #e0e0e0;
    padding-right: 2em;
}

/* Contact Links */
section a {
    color: #667eea;
    text-decoration: none;
    transition: color 0.3s ease;
}

section a:hover {
    color: #764ba2;
    text-decoration: underline;
}

/* Icons */
i {
    margin-right: 0.8em;
    width: 20px;
    text-align: center;
    color: #667eea;
}

/* Lists */
ul {
    list-style: none;
    padding-left: 0;
}

li {
    margin: 0.5em 0;
    padding: 0.3em 0;
    position: relative;
}

li:before {
    content: "▸";
    color: #667eea;
    margin-right: 0.5em;
}

/* Work Experience */
.job, .project {
    margin-bottom: 2em;
    padding-bottom: 1.5em;
    border-bottom: 1px solid #f0f0f0;
}

.company {
    font-style: italic;
    color: #666;
    margin-bottom: 0.5em;
}

/* Responsive Design */
@media (max-width: 768px) {
    main {
        grid-template-columns: 1fr;
        gap: 2em;
    }
    
    #mainLeft {
        border-right: none;
        border-bottom: 1px solid #e0e0e0;
        padding-right: 0;
        padding-bottom: 2em;
    }
    
    h1 {
        font-size: 2.2em;
    }
    
    body {
        padding: 10px;
    }
}

/* Print Styles */
@media print {
    body {
        background: white;
        color: black;
        font-size: 12pt;
    }
    
    header {
        background: none;
        color: black;
        box-shadow: none;
    }
    
    main {
        box-shadow: none;
    }
}
```
</details>

**创建配置文件 (`codeswing.json`):**

```json
{
    "scripts": [],
    "styles": []
}
```

**了解 CSS 特性:**
- <strong>使用</strong> CSS Grid 构建响应式、专业的布局结构
- <strong>实现</strong> 带渐变页眉的现代配色方案
- <strong>包含</strong> 悬停效果和平滑过渡，增强交互性
- <strong>提供</strong> 适用于所有设备尺寸的响应式设计
- <strong>添加</strong> 适合打印的样式，以便生成 PDF


### 步骤 6：安装和配置扩展

扩展可提供实时预览功能和改进工作流程的工具，从而提升开发体验。CodeSwing 扩展对 Web 开发项目尤其有用。

**安装 CodeSwing 扩展:**

1. <strong>点击</strong> 扩展图标 (🧩) 它位于活动栏中
2. <strong>搜索</strong> 在扩展市场搜索框中搜索“CodeSwing”
3. <strong>选择</strong> 搜索结果中的 CodeSwing 扩展
4. <strong>点击</strong> 蓝色的“Install”按钮

![安装 CodeSwing 扩展](../../../../8-code-editor/images/install-extension.gif)

**CodeSwing 的功能:**
- <strong>启用</strong> 编辑时实时预览网站
- <strong>实时显示</strong> 更改，无需手动刷新
- <strong>支持</strong> 多种文件类型，包括 HTML、CSS 和 JavaScript
- <strong>提供</strong> 集成式开发环境体验

**安装后即可看到效果:**
安装 CodeSwing 后，编辑器中会显示简历网站的实时预览。这样你就可以在修改时准确查看网站的呈现效果。

![显示实时预览的 CodeSwing 扩展](../../../../translated_images/zh-CN/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**了解增强后的界面:**
- <strong>分屏视图</strong>: <strong>显示</strong> 一侧的代码和另一侧的实时预览
- <strong>实时更新</strong>: <strong>会反映</strong> 你输入内容时所做的更改
- <strong>交互式预览</strong>: <strong>允许</strong> 你测试链接和交互功能
- <strong>移动设备模拟</strong>: <strong>提供</strong> 响应式设计测试功能

### 步骤 7：版本控制与发布

现在简历网站已经完成，使用 Git 保存作品并将其发布到网上。

**提交更改:**

1. <strong>点击</strong> 源代码管理图标 (🌿) 它位于活动栏中
2. <strong>检查</strong> “Changes”部分中你创建和修改的所有文件
3. <strong>暂存</strong> 点击每个文件旁边的“+”图标，将更改暂存
4. <strong>填写</strong> 描述性提交说明，例如：
   - “Add complete resume website with responsive design”
   - “Implement professional styling and content structure”
5. <strong>点击</strong> 勾选标记 (✓) 以提交并推送更改

**有效的提交说明示例:**
- “Add professional resume content and styling”
- “Implement responsive design for mobile compatibility”
- “Update contact information and project links”

> 💡 <strong>专业提示</strong>: 良好的提交说明有助于追踪项目的发展过程，也能展现雇主看重的细致态度。

**访问已发布的网站:**
提交后，你可以使用汉堡菜单返回 GitHub 代码库 (☰) 它位于左上角。现在，你的简历网站已纳入版本控制，可进行部署或分享。

## 成果与后续步骤

**恭喜! 🎉** 你已成功使用 VSCode.dev 创建专业简历网站。你的项目展示了以下能力：
**展示的技术技能:**
- <strong>代码库管理</strong>: 创建并组织完整的项目结构
- **Web 开发**: 使用现代 HTML5 和 CSS3 构建响应式网站
- <strong>版本控制</strong>: 采用规范的 Git 工作流程并编写有意义的提交说明
- <strong>工具熟练度</strong>: 有效使用 VSCode.dev 界面和扩展系统

**取得的专业成果:**
- <strong>线上形象</strong>: 可分享的 URL，展示你的资历
- <strong>现代形式</strong>: 传统 PDF 简历的交互式替代方案
- <strong>可展示的技能</strong>: 证明你具备 Web 开发能力的具体成果
- <strong>轻松更新</strong>: 可持续改进和自定义的基础

### 部署选项

要让雇主访问你的简历，可以考虑以下托管选项：

**GitHub Pages (推荐):**
1. 前往 GitHub 上代码库的 Settings
2. 向下滚动到“Pages”部分
3. 选择“Deploy from a branch”，然后选择“main”
4. 你的网站将可通过以下地址访问 `https://your-username.github.io/my-resume`

**其他平台:**
- **Netlify**: 支持自定义域名的自动部署
- **Vercel**: 提供现代托管功能的快速部署
- **GitHub Codespaces**: 内置预览功能的开发环境

### 改进建议

添加以下功能，继续提升技能：

**技术改进:**
- **JavaScript 交互功能**: 添加平滑滚动或交互元素
- <strong>深色模式切换</strong>: 实现主题切换，满足用户偏好
- <strong>联系表单</strong>: 让潜在雇主能够直接联系你
- **SEO 优化**: 添加元标签和结构化数据，提高搜索可见度

**内容增强:**
- <strong>项目作品集</strong>: 链接到 GitHub 代码库和在线演示
- <strong>技能可视化</strong>: 创建进度条或技能评级系统
- <strong>推荐评价部分</strong>: 添加同事或导师的推荐评价
- <strong>博客集成</strong>: 添加博客部分，展示你的学习历程

## GitHub Copilot Agent 挑战 🚀

使用 Agent 模式完成以下挑战：

**描述:** 通过高级功能增强简历网站，展示专业 Web 开发能力和现代设计原则。

**提示词:** 基于现有的简历网站，实现以下高级功能：
1. 添加深色和/浅色主题切换，并加入平滑过渡效果
2. 创建带动画进度条的交互式技能部分
3. 实现带表单验证的联系表单
4. 添加带悬停效果和模态弹窗的项目作品集部分
5. 添加博客部分，至少包含 3 篇关于学习历程的示例文章
6. 通过恰当的元标签、结构化数据和性能优化提升 SEO
7. 使用 GitHub Pages 或 Netlify 部署增强后的网站
8. 在 README.md 中记录所有新功能并附上截图

增强后的网站应展示你对现代 Web 开发实践的熟练掌握，包括响应式设计、JavaScript 交互功能和专业部署工作流程。

## 拓展挑战

准备好进一步提升技能了吗？试试以下高级挑战：

**📱 移动优先重设计:** 使用 CSS Grid 和 Flexbox，完全按照移动优先的方法重新构建网站

**🔍 SEO 优化:** 实施全面的 SEO，包括元标签、结构化数据和性能优化

**🌐 多语言支持:** 添加国际化功能以支持多种语言

**📊 分析集成:** 添加 Google Analytics，追踪访客互动并优化内容

**🚀 性能优化:** 在所有类别中达到完美的 Lighthouse 评分

## 复习与自主学习

通过以下资源拓展知识：

**VSCode.dev 高级功能:**
- [VSCode.dev 文档](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - Web 编辑完整指南
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - 云端开发环境

**Web 开发最佳实践:**
- <strong>响应式设计</strong>: 学习使用 CSS Grid 和 Flexbox 构建现代布局
- <strong>无障碍访问</strong>: 学习 WCAG 指南，打造包容性 Web 设计
- <strong>性能</strong>: 了解 Lighthouse 等优化工具
- **SEO**: 了解搜索引擎优化基础知识

**职业发展：**
- <strong>作品集建设</strong>：创建更多项目，展示多样化的技能
- <strong>开源项目</strong>：为现有项目做贡献，积累协作经验
- <strong>拓展人脉</strong>：在开发者社区分享你的简历网站，征求反馈
- <strong>持续学习</strong>：紧跟 Web 开发趋势和技术的发展

---

**下一步：** 将你的简历网站分享给朋友、家人或导师，征求反馈。根据他们的建议不断迭代并改进设计。请记住，这个项目不仅仅是一份简历——它还展示了你作为 Web 开发者的成长！

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->