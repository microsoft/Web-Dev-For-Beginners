# 记忆游戏

每次翻开两张卡片。如果它们匹配，就会保持正面朝上；如果不匹配，记住它们的位置，再试一次。从 2 × 2 的棋盘开始，然后尝试更大的偶数网格。

## 运行游戏

安装 [Node.js](https://nodejs.org/) 26。在仓库根目录运行：

```bash
cd memory-game
npm ci
npm run dev
```

打开 `http://localhost:3000`（或终端中打印的地址）。要尝试生产版本，请按 Ctrl+C 停止开发服务器，运行 `npm run build`，然后运行 `npm start`。

[游戏组件](../../../memory-game/components/MemoryGame.jsx) 使用了 [JavaScript 基础知识](../2-js-basics/README.md) 中介绍的数组和事件处理程序。尝试跟踪第二次点击后翻开的卡片数组发生了什么。[课程测试指南](../tests/README.md) 说明了如何运行匹配和重玩检查。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->