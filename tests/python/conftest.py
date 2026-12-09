import os
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).parent))

LIVE_ENV = ("LLM_API_KEY", "LLM_BASE_URL", "LLM_MODEL")


def pytest_configure(config):
    config.addinivalue_line("markers", "live: calls a real LLM endpoint; needs LLM_API_KEY, LLM_BASE_URL and LLM_MODEL")


def pytest_collection_modifyitems(config, items):
    missing = [name for name in LIVE_ENV if not os.environ.get(name)]
    if not missing:
        return
    skip = pytest.mark.skip(reason=f"live LLM test skipped: {', '.join(missing)} not set")
    for item in items:
        if "live" in item.keywords:
            item.add_marker(skip)


@pytest.fixture
def fake_llm():
    from fake_llm import running  # noqa: PLC0415

    with running() as server:
        yield server


def live_settings() -> dict:
    return {
        "api_key": os.environ.get("LLM_API_KEY", ""),
        "base_url": os.environ.get("LLM_BASE_URL", ""),
        "model": os.environ.get("LLM_MODEL", ""),
    }
