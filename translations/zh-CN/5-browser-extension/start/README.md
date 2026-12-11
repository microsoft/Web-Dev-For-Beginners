# Carbon Trigger 浏览器扩展：入门代码

构建一个弹出窗口，用于查询大不列颠某邮政编码区域电力的预测碳强度。免费的 [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) 报告的是每千瓦时的二氧化碳克数，而不是你家用电量。

![显示伦敦碳数据的已完成扩展程序 (SW1A)](../../../../translated_images/zh-CN/2.1dae52ff08042246.webp)

## 入门

安装 [Node.js 和 npm](https://nodejs.org/en/download)，然后在此文件夹中打开终端。

安装所有必需的软件包：

```
npm ci
```

使用 webpack 构建扩展程序

```
npm run build
```

在 Edge 中打开“扩展”面板，开启 <strong>开发人员模式</strong>, 选择 <strong>加载解压缩的扩展</strong>, 并选择 `dist` 文件夹。入门代码会显示弹出窗口，但提交表单还不会获取读数。请按照 [表单和本地存储教程](../2-forms-browsers-local-storage/README.md) 添加此功能。

![安装](../../../../translated_images/zh-CN/install-on-edge.78634f02842c4828.webp)

要将你的成果与运行中的示例进行比较，请试试 [已完成的扩展程序](../solution/README.md) 邮政编码区域 `SW1A`。你不需要 API 密钥或本地地址。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->