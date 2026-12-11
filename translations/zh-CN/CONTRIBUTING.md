# 贡献

本项目欢迎贡献和建议。大多数贡献都要求您
同意贡献者许可协议（CLA），声明您有权
并且确实授予我们使用您贡献的权利。更多详情请访问
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

提交拉取请求时，CLA 机器人会自动确定您是否需要
提供 CLA，并相应地标记 PR（例如添加标签、评论）。只需按照机器人提供的
说明操作即可。使用我们 CLA 的所有存储库中，您只需完成一次。也请尽量告诉我们您进行此更改的原因，以便我们更好地理解您的请求。

本项目已采用 [Microsoft 开源行为准则](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon)。
如需了解更多信息，请参阅[行为准则常见问题](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
或通过 [opencode@microsoft.com](mailto:opencode@microsoft.com) 联系我们，提出其他问题或意见。

## CI 和测试

每个课程都在 [课程 CI 工作流](../../.github/workflows/lesson-ci.yml) 中包含自动化检查。仅包含内容的课程会进行 Markdown lint 和本地链接检查。可运行的项目还会执行适用于它们的安装、构建和测试步骤：用于浏览器交互的 Chromium、用于 Python 示例的 pytest，以及用于银行项目的 API 测试。每周运行会测试所有课程。<strong>CI 摘要</strong>检查会按课程显示结果。

- 测试位于 [`tests/`](./tests/README.md)，而不在课程文件夹中，因此学习者打开的代码保持简洁。
- 要在自己的计算机上运行测试，请按照[在自己的计算机上运行测试](./tests/README.md#run-the-tests-on-your-computer)中的说明操作。
- 如果您添加课程或可运行项目，请按照[为新课程添加测试](./tests/README.md#add-a-test-for-a-new-lesson)中的说明操作。
- 拉取请求从不需要机密。调用真实 LLM 的测试仅在每周运行或手动运行时执行。
- [链接工作流](../../.github/workflows/links.yml)每周检查外部链接，并创建一个列出失效链接的问题。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->