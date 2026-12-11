# Run the AI framework examples

The finished programs are in [`code/python`](../../../../10-ai-framework-project/code/python). Start with Python 3.12 or newer. From the repository root, create a virtual environment with `python3 -m venv .venv` on macOS/Linux or `py -3 -m venv .venv` on Windows. Activate it with `source .venv/bin/activate` on macOS/Linux, `.\.venv\Scripts\Activate.ps1` in PowerShell, or `.venv\Scripts\activate.bat` in Command Prompt.

Install the libraries for these examples with `python -m pip install langchain-openai requests`. The first example sends one question, the second sends conversation history, and the third lets a model choose a function.

## Practice without a model

In one terminal at the repository root, run `python tests/python/fake_llm.py --port 5099` using the activated environment. This local practice server echoes your message; it doesn't generate answers, remember conversations or decide which tool to call. No account, model download or special hardware is needed.

In a second terminal, activate the same environment. Set the following variables in **this second terminal**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` is just a placeholder, not a secret. From the repository root, run:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

The first command prints `Echo: What is the capital of France`. The second sends two messages in sequence. You can also use the same three values in the [chat backend's `.env` file](../../9-chat-project/solution/backend/python/README.md). Stop the practice server with Ctrl+C when you're finished.

## Try a real model

Use the [model setup in the lesson](../README.md#connecting-to-an-ai-model) to replace the three practice values. With a model that supports tool calling, run `python 10-ai-framework-project/code/python/app-tools.py`. Its joke tool also needs an internet connection. To exercise the tool branch without calling a real model, follow the [mocked Python test instructions](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->