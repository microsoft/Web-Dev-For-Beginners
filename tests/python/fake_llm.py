"""A tiny OpenAI-compatible chat completions server for tests.

By default it answers POST .../chat/completions with "Echo: <last user message>",
so the lessons can be tested end to end without an API key or network access.
Tests can queue canned replies and inspect the requests it received.

    python fake_llm.py --port 5099
"""
from __future__ import annotations

import argparse
import json
import threading
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


def completion(content: str | None, model: str = "fake-model", tool_calls: list | None = None) -> dict:
    message: dict = {"role": "assistant", "content": content}
    if tool_calls:
        message["tool_calls"] = tool_calls
    return {
        "id": "chatcmpl-test",
        "object": "chat.completion",
        "created": 0,
        "model": model,
        "choices": [{"index": 0, "message": message, "finish_reason": "tool_calls" if tool_calls else "stop"}],
        "usage": {"prompt_tokens": 1, "completion_tokens": 1, "total_tokens": 2},
    }


class FakeLLM(ThreadingHTTPServer):
    def __init__(self, port: int = 0):
        super().__init__(("127.0.0.1", port), _Handler)
        self.requests: list[dict] = []
        self.replies: list[tuple[int, dict]] = []  # queued (status, body); echo when empty

    @property
    def base_url(self) -> str:
        return f"http://127.0.0.1:{self.server_address[1]}/v1"

    def reply(self, body: dict, status: int = 200) -> None:
        self.replies.append((status, body))


class _Handler(BaseHTTPRequestHandler):
    server: FakeLLM

    def _send(self, status: int, body: dict) -> None:
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):  # readiness probe
        self._send(200, {"status": "ok"})

    def do_POST(self):
        if not self.path.endswith("/chat/completions"):
            return self._send(404, {"error": {"message": "not found"}})
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        self.server.requests.append(body)
        if self.server.replies:
            return self._send(*self.server.replies.pop(0))
        user = [m["content"] for m in body.get("messages", []) if m.get("role") == "user"]
        self._send(200, completion(f"Echo: {user[-1] if user else ''}", body.get("model", "fake-model")))

    def log_message(self, *args):
        pass


@contextmanager
def running(port: int = 0):
    server = FakeLLM(port)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield server
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=5099)
    FakeLLM(parser.parse_args().port).serve_forever()
