"""10-ai-framework-project: run each LangChain script against a fake model server.

The scripts read LLM_BASE_URL, LLM_API_KEY and LLM_MODEL, so the tests point
them at the fake (or, for live runs, the configured) OpenAI-compatible endpoint.
ChatOpenAI is wrapped to record what each script asked for.
"""
import json
import runpy
from types import SimpleNamespace

import langchain_openai
import pytest

from conftest import REPO, live_settings
from fake_llm import completion

CODE = REPO / "10-ai-framework-project" / "code" / "python"


def run_script(name: str, monkeypatch) -> list[dict]:
    """Runs a lesson script and returns the ChatOpenAI settings it used."""
    real = langchain_openai.ChatOpenAI
    used: list[dict] = []

    def chat_openai(**kwargs):
        used.append(kwargs)
        return real(**kwargs)

    monkeypatch.setattr(langchain_openai, "ChatOpenAI", chat_openai)
    runpy.run_path(str(CODE / name), run_name="__main__")
    return used


@pytest.fixture
def lesson_env(monkeypatch, fake_llm):
    settings = {"api_key": "test-key", "base_url": fake_llm.base_url, "model": "test-model"}
    for name, value in settings.items():
        monkeypatch.setenv(f"LLM_{name.upper()}", value)
    return settings


def test_app_answers_a_question(monkeypatch, capsys, fake_llm, lesson_env):
    fake_llm.reply(completion("Paris"))
    [used] = run_script("app.py", monkeypatch)

    assert used == lesson_env
    assert capsys.readouterr().out.strip() == "Paris"
    [sent] = fake_llm.requests
    assert sent["model"] == "test-model"
    assert sent["messages"] == [{"role": "user", "content": "What is the capital of France"}]
    assert not {"temperature", "max_tokens", "max_completion_tokens", "top_p"} & sent.keys()


def test_app_chat_keeps_the_conversation(monkeypatch, capsys, fake_llm, lesson_env):
    fake_llm.reply(completion("I am Captain Picard."))
    fake_llm.reply(completion("Welcome aboard, Chris."))
    run_script("app-chat.py", monkeypatch)

    out = capsys.readouterr().out
    assert "I am Captain Picard." in out and "---- Next ----" in out and "Welcome aboard, Chris." in out
    second = fake_llm.requests[1]["messages"]
    assert [m["role"] for m in second] == ["system", "user", "assistant", "user"]
    assert second[2]["content"] == "I am Captain Picard."


def test_app_tools_runs_the_requested_tool(monkeypatch, capsys, fake_llm, lesson_env):
    fake_llm.reply(completion("", tool_calls=[{
        "id": "call_1",
        "type": "function",
        "function": {"name": "joke", "arguments": json.dumps({"category": "animal"})},
    }]))
    requested = []

    def fake_get(url, **kwargs):
        requested.append(url)
        return SimpleNamespace(status_code=200, json=lambda: {"value": "Chuck Norris can unscramble an egg."})

    import requests  # noqa: PLC0415

    monkeypatch.setattr(requests, "get", fake_get)
    run_script("app-tools.py", monkeypatch)

    assert "TOOL CALL:  Chuck Norris can unscramble an egg." in capsys.readouterr().out
    assert requested == ["https://api.chucknorris.io/jokes/random?category=animal"]
    [sent] = fake_llm.requests
    assert sorted(tool["function"]["name"] for tool in sent["tools"]) == ["add", "joke"]


@pytest.mark.live
@pytest.mark.parametrize("script", ["app.py", "app-chat.py", "app-tools.py"])
def test_live_scripts(script, monkeypatch, capsys):
    """Runs the scripts against the provider configured in LLM_BASE_URL, LLM_API_KEY and LLM_MODEL."""
    assert all(live_settings().values())
    run_script(script, monkeypatch)
    assert capsys.readouterr().out.strip()
