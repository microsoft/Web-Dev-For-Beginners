# 运行代码

## 设置

使用 Python 3.12 或更高版本。在此文件夹中打开终端并创建虚拟环境。在 macOS 或 Linux 上：

```sh
python3 -m venv venv
source ./venv/bin/activate
```

在 Windows 上，运行 `py -3 -m venv venv`，然后在 PowerShell 中运行 `.\venv\Scripts\Activate.ps1`，或在命令提示符中运行 `venv\Scripts\activate.bat`。

## 安装依赖项

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## 选择 AI 模型提供商

在此文件夹中创建一个 `.env` 文件，并填写提供商的设置。有关如何获取这些设置，请参阅[选择 AI 模型提供商](../../../README.md#choosing-an-ai-model-provider)。如果想在不订阅或下载模型的情况下试用前端和后端，请按照[本地回显练习](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model)操作，并使用其中的三个练习值。

Microsoft Foundry：

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama（免费，在你的计算机上运行）：

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## 运行 API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## 测试 API

访问交互式 API 文档：`http://localhost:5000/docs`

## 运行前端

保持后端运行，并在第二个终端中按照[前端说明](../../frontend/README.md)操作。使用默认本地端口时，无需编辑任何 JavaScript。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->