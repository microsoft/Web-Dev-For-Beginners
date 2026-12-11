# 碳排放触发器浏览器扩展：已完成代码

此扩展使用免费的 [碳强度 API](https://carbon-intensity.github.io/api-definitions/) 来显示英国大不列颠地区邮政编码区域的电力碳强度预测值。以每千瓦时二氧化碳克数为单位的读数，估算了发电一单位电力所产生的排放量。这并不代表您家庭的用电量。

![显示伦敦碳排放数据的已完成扩展 (SW1A)](../../../../translated_images/zh-CN/2.1dae52ff08042246.webp)

## 入门指南

安装 [Node.js 和 npm](https://nodejs.org/en/download)，然后在此文件夹中打开终端。

安装所有必需的软件包：

```
npm ci
```

使用 webpack 构建扩展

```
npm run build
```

在 Edge 中，打开扩展面板并启用 <strong>开发人员模式</strong>, 选择 <strong>加载解压缩的扩展</strong>, 并选择 `dist` 文件夹。打开弹出窗口并输入邮政编码区域，例如 `SW1A`, `RG41` 或 `TF8`。此 API 无需密钥或注册。它仅覆盖英国大不列颠地区，因此如果您住在其他地方，可以试试以下示例。

![正在安装](../../../../translated_images/zh-CN/install-on-edge.78634f02842c4828.webp)

弹出窗口会显示地区、碳强度预测值，以及由天然气和煤炭发电的电量百分比。图标上的彩色圆点代表碳强度。这个圆点的设计灵感来自 [Energy Lollipop 扩展](https://energylollipop.com/) （用于显示加利福尼亚州的排放量）。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->