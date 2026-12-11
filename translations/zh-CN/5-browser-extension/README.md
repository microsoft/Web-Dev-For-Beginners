# 构建浏览器扩展

构建浏览器扩展是一种有趣且引人入胜的方式，可以让你在构建另一种类型的 Web 资源时思考应用的性能。本模块包含以下课程：浏览器的工作原理以及如何部署浏览器扩展；如何构建表单、调用 API 并使用本地存储；以及如何评估网站性能并加以改进。

你将构建一个可在 Edge、Chrome 和 Firefox 上运行的浏览器扩展。这个扩展就像一个专门用于执行特定任务的小型网站，它会查询免费的 [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) ，获取某个地区的碳强度和发电结构，并返回该地区的碳足迹数据。该 API 由英国国家能源系统运营商 (NESO)运营，无需 API 密钥或注册，并覆盖大不列颠各地区。

输入邮政编码区，例如 `SW1A` ，即可查看该地区每千瓦时电力发电的预测排放量。这并不是你家庭用电量的读数。如果你住在大不列颠以外，仍然可以完成整个练习：对比 `SW1A` 和 `RG41`。它们都是公开示例；你无需输入自己的地址。

## 主题

1. [关于浏览器](1-about-browsers/README.md)
2. [表单和本地存储](2-forms-browsers-local-storage/README.md)
3. [后台任务和性能](3-background-tasks-and-performance/README.md)

## 体验已完成的扩展

![显示伦敦碳数据的已完成扩展 (SW1A)](../../../translated_images/zh-CN/2.1dae52ff08042246.webp)

请按照 [已完成扩展指南](./solution/README.md) 在浏览器中加载扩展。要运行自动化弹出窗口测试，请构建入门版和解决方案版，然后按照 [测试设置](../tests/README.md) 并运行 `npx playwright test specs/05-browser-extension.spec.ts` ，从 `tests/`.

## 致谢

这个网页碳排放触发器的构想由 Asim Hussain 提出，他是 Microsoft 绿色云倡导团队的负责人，也是 [绿色原则](https://principles.green/)的作者。它最初是一个 [网站项目](https://github.com/jlooper/green).

浏览器扩展的结构受到了以下项目的启发： [Adebola Adeniran 的 COVID 扩展](https://github.com/onedebos/covtension).

'点'图标系统的概念则源自以下扩展的图标结构： [Energy Lollipop](https://energylollipop.com/) 这款面向加利福尼亚州排放数据的浏览器扩展。

这些课程由 [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->