# Endesha mifano ya mfumo wa AI

Programu zilizokamilika ziko katika [`code/python`](../../../../10-ai-framework-project/code/python). Anza na Python 3.12 au toleo jipya zaidi. Kutoka kwenye mzizi wa hazina, unda mazingira pepe kwa kutumia `python3 -m venv .venv` kwenye macOS/Linux au `py -3 -m venv .venv` kwenye Windows. Yawashe kwa kutumia `source .venv/bin/activate` kwenye macOS/Linux, `.\.venv\Scripts\Activate.ps1` katika PowerShell, au `.venv\Scripts\activate.bat` katika Command Prompt.

Sakinisha maktaba za mifano hii kwa kutumia `python -m pip install langchain-openai requests`. Mfano wa kwanza hutuma swali moja, wa pili hutuma historia ya mazungumzo, na wa tatu huruhusu modeli kuchagua chaguo la kukokotoa.

## Fanya mazoezi bila modeli

Katika dirisha moja la terminal kwenye mzizi wa hazina, endesha `python tests/python/fake_llm.py --port 5099` ukitumia mazingira yaliyowashwa. Seva hii ya mazoezi ya ndani hurudisha ujumbe wako; haitoi majibu, haikumbuki mazungumzo wala kuamua ni zana gani ya kuita. Huhitaji akaunti, kupakua modeli au maunzi maalumu.

Katika dirisha la pili la terminal, washa mazingira yaleyale. Weka vigezo vifuatavyo katika **dirisha hili la pili la terminal**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` ni kishikilia nafasi tu, si siri. Kutoka kwenye mzizi wa hazina, endesha:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

Amri ya kwanza huchapisha `Echo: What is the capital of France`. Ya pili hutuma ujumbe miwili kwa mfuatano. Unaweza pia kutumia thamani zilezile tatu katika faili ya [`.env` ya mfumo wa mazungumzo](../../9-chat-project/solution/backend/python/README.md). Ukimaliza, simamisha seva ya mazoezi kwa kubonyeza Ctrl+C.

## Jaribu modeli halisi

Tumia [usanidi wa modeli katika somo](../README.md#connecting-to-an-ai-model) ili kubadilisha thamani tatu za mazoezi. Ukiwa na modeli inayotumia kuita zana, endesha `python 10-ai-framework-project/code/python/app-tools.py`. Zana yake ya utani pia inahitaji muunganisho wa intaneti. Ili kujaribu tawi la zana bila kuita modeli halisi, fuata [maelekezo ya jaribio la Python lililodhihakiwa](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->