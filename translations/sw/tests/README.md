# Vipimo vya masomo

Ukaguzi wa kiotomatiki kwa kila somo. Uko hapa, si kwenye folda za masomo, ili msimbo unaofunguliwa na wanafunzi usiwe na zana za majaribio.

| Nini | Zana | Mahali |
|---|---|---|
| Ukaguzi wa kivinjari: ukurasa unapakia, hakuna hitilafu za kiweko, na mwingiliano mkuu unafanya kazi | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Mifumo ya nyuma ya Python ambapo mwito wa LLM hubadilishwa na kibadala cha ndani | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Kanuni za mtindo wa Markdown zinazoathiri jinsi ukurasa unavyoonyeshwa | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Viungo kati ya faili katika hazina | [lychee](https://lychee.cli.rs/) | huendeshwa na CI |
| Masomo yaliyopo na jinsi CI inavyoyaendesha | | `lessons.json` |

Mtiririko wa kazi wa [CI ya Somo](../../../.github/workflows/lesson-ci.yml) huendesha ukaguzi huu kwa kila ombi la kuvuta mabadiliko kwa masomo yaliyobadilika, na kwa kila somo kila Jumatatu. Kazi yake ya **muhtasari wa CI** huonyesha jedwali la kufaulu//kufeli kwa kila somo.

## Endesha majaribio kwenye kompyuta yako

Unahitaji [Node.js](https://nodejs.org/) 26 (toleo la sasa la LTS) na, kwa masomo ya Python, Python 3.12 au toleo jipya zaidi. Amri hizi hufanya kazi katika PowerShell, Command Prompt, Terminal ya macOS na makasha ya Linux.

```bash
cd tests
npm ci
npx playwright install chromium
```

Baadhi ya masomo lazima yasakinishwe au yajengwe kabla ya jaribio lake la kivinjari kuendeshwa:

| Somo | Endesha kwanza (kutoka kwenye mzizi wa hazina) |
|---|---|
| `5-browser-extension` | `npm ci` na `npm run build` katika `5-browser-extension/start` na `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` katika `7-bank-project/api` |
| `quiz-app` | `npm ci` na `npm run build` katika `quiz-app` |
| `memory-game` | `npm ci` na `npm run build` katika `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Kisha, kutoka kwenye folda ya `tests` :

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Masomo ya Python, kutoka kwenye mzizi wa hazina:

```bash
python -m pytest tests/python -m "not live"
```

Kagua mtindo wa Markdown na viungo vya ndani vya somo moja, kutoka kwenye mzizi wa hazina:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Sakinisha lychee kutoka kwenye [ukurasa wa matoleo](https://github.com/lycheeverse/lychee/releases). Kazi ya Docsify pia hukagua miongozo ya mzizi, violezo vya Markdown vya GitHub na README hii; tafsiri zilizozalishwa hazijumuishwi. Jaribio la kivinjari hufungua masomo makuu kutoka kwenye upau wa pembeni na hukagua viungo vya maswali yake dhidi ya mpangilio wa kozi.

### Majaribio yanayowasiliana na LLM halisi

Majaribio yaliyowekwa alama `live` hutuma ombi moja halisi kwenye kituo cha mwisho kinachooana na OpenAI. Hujarukwa isipokuwa vigeu vyote vitatu vya mazingira vimewekwa:

| Kigeu | Mfano |
|---|---|
| `LLM_API_KEY` | ufunguo wako (usiwahi kuuweka kwenye commit) |
| `LLM_BASE_URL` | ya kituo cha mwisho `/v1` URL ya msingi |
| `LLM_MODEL` | jina la modeli inayotolewa na kituo hicho |

```bash
python -m pytest tests/python -m live -rs
```

CI huyatekeleza tu kwa ratiba ya kila wiki na kwa uendeshaji wa mikono, kamwe si kwa maombi ya kuvuta mabadiliko. Ili kuyawezesha, ongeza siri ya hazina `LLM_API_KEY` na vigeu vya hazina `LLM_BASE_URL` na `LLM_MODEL`. Bila hivyo, majaribio huripotiwa kuwa "yamerukwa", si "yameshindwa".

### Majaribio ya kivinjari yanayowasiliana na API halisi

Majaribio ya Playwright yaliyowekwa lebo `@live` hutumia mtandao halisi badala ya vigezo bandia. Jaribio la moja kwa moja la kiendelezi cha kivinjari huuliza [API ya Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) kuhusu `SW1A` eneo la msimbo wa posta. Halihitaji ufunguo na hurukwa isipokuwa `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

Katika Windows PowerShell, endesha `$env:LIVE_NETWORK = "1"` kwanza, kisha `npx playwright test --grep @live`. CI huyatekeleza kwa ratiba ya kila wiki na kwa uendeshaji wa mikono.

### Kufanya kazi bila mtandao

- Faili za CDN (Font Awesome, docsify) hutolewa kutoka `node_modules`, kwa hivyo majaribio ya kivinjari hayahitaji intaneti. Kila toleo la CDN linalopakiwa na somo linahitaji lakabu inayolingana katika `package.json`, kwa mfano `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot hupuuza lakabu hizi kimakusudi: zisasishe pamoja na HTML ya somo na heshi ya uadilifu.
- Mchezo wa kumbukumbu hutumia fonti za mfumo, kwa hivyo `npm run build` hauhitaji kupakua fonti baada ya `npm ci`.

## Ongeza jaribio kwa somo jipya

1. Ongeza somo kwenye `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` huamua hatua zipi za CI zitaendeshwa:

   | Aina | Sakinisha | Kagua msimbo | Jenga | Majaribio ya kitengo | Jaribio la kivinjari |
   |---|---|---|---|---|---|
   | `content` (hakuna msimbo) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (tovuti) | `npm ci` kwenye mzizi | | `npm run convert` (PDF ya masomo) | | ✓ |
   | `extension` | `npm ci` katika kila moja ya `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` katika kila moja ya `packages` | `npm run lint` (ESLint na Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` katika kila moja ya `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` faili katika `pytest` | ikiwa `spec` imewekwa |

   Kila somo pia hupata ukaguzi wa mtindo wa Markdown na ukaguzi wa viungo. Sehemu za hiari: `packages` (folda za mradi wa npm), `pytest` (faili katika `python/`), `markdown` (miundo ya faili ya kukagua, chaguomsingi `<path>/**/*.md`) na `watch` (miundo ya faili inayoanzisha somo, chaguomsingi `<path>/**`).

2. Andika `specs/11-my-lesson.spec.ts`. Ingiza `test` na `expect` kutoka `../helpers/fixtures`: kifaa cha majaribio husababisha jaribio kushindwa ikiwa kuna hitilafu yoyote isiyokamatwa au hitilafu ya kiweko, na hutoa faili za CDN kutoka kwenye kompyuta ya ndani. Hakikisha kuwa ukurasa unapakia na kwamba kipengele kikuu kinachoundwa na somo kinafanya kazi. Nakili speki iliyopo inayofanana zaidi ili uitumie kama mwanzo.

3. Ongeza `'11-my-lesson/**'` kwenye orodha ya `paths` push katika [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). PR zote huanzisha mtiririko wa kazi; manifest huchagua masomo yaliyoathiriwa pekee, na PR isiyohusiana au inayohusu tafsiri pekee bado hupata **muhtasari wa CI**.

4. Endesha speki mpya kwenye kompyuta yako, kisha fungua ombi lako la kuvuta mabadiliko. Jedwali la **muhtasari wa CI** huonyesha somo lako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->