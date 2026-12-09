"""10-ai-framework-project: run each LangChain script against a fake model server.

The scripts hard-code base_url/model, so ChatOpenAI is wrapped: the test records
what each script asked for, then sends the request to the fake (or, for live
runs, the configured) OpenAI-compatible endpoint instead.
"""
import json
import runpy
from types import SimpleNamespace

import langchain_openai
import pytest

from conftest import REPO, live_settings
from fake_llm import completion

CODE = REPO / "10-ai-framework-project" / "code" / "python"
LESSON_SETTINGS = {"base_url": "https://models.github.ai/inference", "model": "openai/gpt-4o-mini"}


def run_script(name: str, monkeypatch, **override) -> list[dict]:
    """Runs a lesson script and returns the ChatOpenAI settings it used."""
    real = langchain_openai.ChatOpenAI
    used: list[dict] = []

    def chat_openai(**kwargs):
        used.append(kwargs)
        return real(**{**kwargs, **override})

    monkeypatch.setattr(langchain_openai, "ChatOpenAI", chat_openai)
    runpy.run_path(str(CODE / name), run_name="__main__")
    return used


@pytest.fixture(autouse=True)
def token(monkeypatch):
    monkeypatch.setenv("GITHUB_TOKEN", "test-token")


def test_app_answers_a_question(monkeypatch, capsys, fake_llm):
    fake_llm.reply(completion("Paris"))
    [used] = run_script("app.py", monkeypatch, base_url=fake_llm.base_url)

    assert {k: used[k] for k in LESSON_SETTINGS} == LESSON_SETTINGS
    assert used["api_key"] == "test-token"
    assert capsys.readouterr().out.strip() == "Paris"
    [sent] = fake_llm.requests
    assert sent["model"] == LESSON_SETTINGS["model"]
    assert sent["messages"] == [{"role": "user", "content": "What is the capital of France"}]


def test_app_chat_keeps_the_conversation(monkeypatch, capsys, fake_llm):
    fake_llm.reply(completion("I am Captain Picard."))
    fake_llm.reply(completion("Welcome aboard, Chris."))
    run_script("app-chat.py", monkeypatch, base_url=fake_llm.base_url)

    out = capsys.readouterr().out
    assert "I am Captain Picard." in out and "---- Next ----" in out and "Welcome aboard, Chris." in out
    second = fake_llm.requests[1]["messages"]
    assert [m["role"] for m in second] == ["system", "user", "assistant", "user"]
    assert second[2]["content"] == "I am Captain Picard."


def test_app_tools_runs_the_requested_tool(monkeypatch, capsys, fake_llm):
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
    run_script("app-tools.py", monkeypatch, base_url=fake_llm.base_url)

    assert "TOOL CALL:  Chuck Norris can unscramble an egg." in capsys.readouterr().out
    assert requested == ["https://api.chucknorris.io/jokes/random?category=animal"]
    [sent] = fake_llm.requests
    assert sorted(tool["function"]["name"] for tool in sent["tools"]) == ["add", "joke"]


@pytest.mark.live
@pytest.mark.parametrize("script", ["app.py", "app-chat.py", "app-tools.py"])
def test_live_scripts(script, monkeypatch, capsys):
    """Runs the scripts against the configured provider (the lesson's endpoint was retired)."""
    run_script(script, monkeypatch, **live_settings())
    assert capsys.readouterr().out.strip()
