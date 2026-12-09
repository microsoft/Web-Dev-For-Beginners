"""9-chat-project: FastAPI backend in solution/backend/python, with the LLM mocked."""
import json
import os
import signal
import subprocess
import sys
import time
import urllib.request

import pytest
from fastapi.testclient import TestClient

from conftest import REPO, live_settings
from fake_llm import completion

BACKEND = REPO / "9-chat-project" / "solution" / "backend" / "python"


def fresh_import(monkeypatch, **env):
    """Import api.py / llm.py again so they read the environment set here."""
    for name, value in env.items():
        monkeypatch.setenv(name, value)
    monkeypatch.syspath_prepend(str(BACKEND))
    for name in ("api", "llm"):
        sys.modules.pop(name, None)
    import api  # noqa: PLC0415

    return api


SETTINGS = ("LLM_BASE_URL", "LLM_API_KEY", "LLM_MODEL")


@pytest.fixture
def client(monkeypatch, fake_llm):
    api = fresh_import(monkeypatch, LLM_API_KEY="test-key", LLM_BASE_URL=fake_llm.base_url, LLM_MODEL="test-model")
    with TestClient(api.app) as test_client:
        yield test_client


def test_status_endpoints(client):
    assert client.get("/").json()["status"] == "ok"
    assert client.get("/health").json() == {"status": "healthy", "service": "ai-chat-api"}
    assert client.get("/test").json() == {"result": "Test successful"}


def test_hello_returns_the_llm_reply(client, fake_llm):
    fake_llm.reply(completion("Hi there!"))
    response = client.post("/hello", json={"message": "  Hello  "})

    assert response.status_code == 200
    assert response.json() == {"response": "Hi there!"}
    [sent] = fake_llm.requests
    assert sent["model"] == "test-model"
    assert sent["messages"] == [
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello"},
    ]
    # Reasoning models such as gpt-5-mini reject these, so they are only sent when chosen.
    assert not {"temperature", "max_tokens", "top_p"} & sent.keys()


def test_call_llm_sends_only_the_settings_you_choose(client, fake_llm):
    import llm  # noqa: PLC0415  (imported by the client fixture)

    assert llm.call_llm("Hi", "Be brief.", temperature=0.2, max_tokens=50) == "Echo: Hi"
    [sent] = fake_llm.requests
    assert (sent["temperature"], sent["max_tokens"]) == (0.2, 50)
    assert "top_p" not in sent


def test_hello_validates_the_message(client):
    assert client.post("/hello", json={"message": "   "}).status_code == 400
    assert client.post("/hello", json={}).status_code == 422


def test_llm_errors_become_a_friendly_reply(client, fake_llm):
    fake_llm.reply({"error": {"message": "bad request"}}, status=400)
    response = client.post("/hello", json={"message": "Hello"})
    assert response.status_code == 200
    assert response.json()["response"].startswith("Sorry")


def test_cors_allows_the_frontend(client):
    response = client.options(
        "/hello",
        headers={"Origin": "http://localhost:3000", "Access-Control-Request-Method": "POST"},
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] in ("*", "http://localhost:3000")


def test_missing_settings_give_a_clear_error():
    env = {k: v for k, v in os.environ.items() if k not in SETTINGS}
    result = subprocess.run([sys.executable, "-c", "import llm"], cwd=BACKEND, env=env, capture_output=True, text=True)
    assert result.returncode != 0
    assert "Missing environment variable(s): LLM_BASE_URL, LLM_API_KEY, LLM_MODEL" in result.stderr


def test_python_api_py_starts_the_server():
    """README 'Method 1: python api.py' (uvicorn with reload) serves on port 5000."""
    env = {**os.environ, "LLM_API_KEY": "test-key", "LLM_BASE_URL": "http://127.0.0.1:9/v1", "LLM_MODEL": "test-model"}
    proc = subprocess.Popen(
        [sys.executable, "api.py"], cwd=BACKEND, env=env,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, start_new_session=os.name != "nt",
    )
    try:
        deadline = time.time() + 30
        while True:
            if proc.poll() is not None:
                pytest.fail(f"python api.py exited with {proc.returncode}:\n{proc.stdout.read().decode()}")
            try:
                with urllib.request.urlopen("http://127.0.0.1:5000/health", timeout=2) as res:
                    assert json.load(res)["status"] == "healthy"
                    break
            except OSError:
                if time.time() > deadline:
                    pytest.fail("python api.py did not answer on port 5000 within 30 s")
                time.sleep(0.5)
    finally:
        if proc.poll() is None:
            # Uvicorn's reloader owns a child process; stop both.
            if os.name == "nt":
                subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], check=True)
            else:
                os.killpg(proc.pid, signal.SIGTERM)
        proc.wait(timeout=10)


@pytest.mark.live
def test_live_llm_call(monkeypatch):
    settings = live_settings()
    fresh_import(
        monkeypatch,
        LLM_API_KEY=settings["api_key"],
        LLM_BASE_URL=settings["base_url"],
        LLM_MODEL=settings["model"],
    )
    import llm  # noqa: PLC0415

    reply = llm.call_llm("Reply with the single word: pong", "You are a test assistant.")
    assert reply and not reply.startswith("Sorry"), reply
