# 运行 AI 框架示例

已完成的程序位于 [`code/python`](../../../../10-ai-framework-project/code/python)。请使用 Python 3.12 或更高版本。从仓库根目录开始，在 macOS/Linux 上使用 `python3 -m venv .venv`，或在 Windows 上使用 `py -3 -m venv .venv` 创建虚拟环境。在 macOS/Linux 上使用 `source .venv/bin/activate`、在 PowerShell 中使用 `.\.venv\Scripts\Activate.ps1`，或在命令提示符中使用 `.venv\Scripts\activate.bat` 激活它。

使用 `python -m pip install langchain-openai requests` 安装这些示例所需的库。第一个示例发送一个问题，第二个示例发送对话历史记录，第三个示例则让模型选择一个函数。

## 不使用模型进行练习

在仓库根目录的一个终端中，使用已激活的环境运行 `python tests/python/fake_llm.py --port 5099`。这个本地练习服务器会回显你的消息；它不会生成答案、记住对话或决定要调用哪个工具。无需账户、模型下载或特殊硬件。

在第二个终端中，激活同一个环境。在<strong>这个第二个终端</strong>中设置以下变量：

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` 只是一个占位符，不是秘密。从仓库根目录运行：

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

第一个命令会打印 `Echo: What is the capital of France`。第二个命令会依次发送两条消息。你也可以在[聊天后端的 `.env` 文件](../../9-chat-project/solution/backend/python/README.md)中使用相同的三个值。完成后，按 Ctrl+C 停止练习服务器。

## 尝试真实模型

使用[课程中的模型设置](../README.md#connecting-to-an-ai-model)替换这三个练习值。使用支持工具调用的模型运行 `python 10-ai-framework-project/code/python/app-tools.py`。它的笑话工具也需要互联网连接。若要在不调用真实模型的情况下测试工具分支，请按照[模拟 Python 测试说明](../../tests/README.md)操作。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->