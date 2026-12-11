# 银行应用

> 银行应用项目的示例解决方案，使用原生 HTML5、CSS 和 JavaScript 构建 (未使用任何框架或库).

## 运行应用

首先，请确保 [API 服务器](../api/README.md) 正在运行。

使用一个会将未知路由指向 `index.html`。你在启动 API 时已经安装了 [Node.js](https://nodejs.org) ：

1. 在以下目录中打开第二个终端： `7-bank-project/solution`.
2. 运行 `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`。如果 npm 提示要安装 `http-server`，请确认。代理会将未知路径指回主页，因此刷新 `/dashboard` 即可加载应用。
3. 在浏览器中打开 `http://localhost:3000` 。仪表板会显示账户名称，并按照账户所用的货币格式显示金额。界面颜色会跟随设备的浅色或深色设置。

要立即试用，请使用示例账户登录 `test`。你注册的账户由 API 保存在内存中，因此停止 API 服务器后这些账户就会消失。应用只会将已登录的账户保存在浏览器的 `localStorage`中，如同 [状态管理课程](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->