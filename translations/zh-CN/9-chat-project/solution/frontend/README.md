# 运行聊天前端

先启动 [Python 后端](../backend/python/README.md) 。请在此前端文件夹中打开第二个终端并运行：

```sh
npx http-server -p 3000
```

打开 `http://localhost:3000` 并发送一条消息。默认的 `BASE_URL` 在 `app.js` 已指向 `http://localhost:5000`。仅当你的后端监听的地址不同，才需要更改它。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->