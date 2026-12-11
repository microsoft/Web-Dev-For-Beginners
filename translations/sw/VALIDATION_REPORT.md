# Ripoti ya uthibitishaji: masomo, sampuli na CI

| | |
|---|---|
| Hazina | microsoft/Web-Dev-For-Beginners, tawi `main` katika `93b9967a` |
| Matawi ya kazi | Ukaguzi wa awali: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). Ufuatiliaji wa nyaraka uliunganishwa katika [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); marekebisho yaliyofuata yako kwenye `docs/course-validation-2026-12-09`. |
| Tarehe ya kila ukaguzi na utafutaji wa toleo | 2026-12-09 (UTC) |
| Wigo | Masomo na msimbo wa Kiingereza. `translations/` na `translated_images/` hazikuchukuliwa au kuhaririwa. |

## Muhtasari

**Hali ya sasa:** Tazama [matokeo 16 na ushahidi wake](#disposition-of-the-16-validation-findings). Sampuli iliyofaulu au ukaguzi safi wa npm si uthibitisho kwamba kila URL ya wahusika wengine inafanya kazi, ulinzi wa tawi umewezeshwa, au dashibodi ya usalama ya chanzo cha awali haina matatizo.

| Ukaguzi wa ufuatiliaji (2026-12-09 UTC) | Matokeo yaliyothibitishwa |
| --- | --- |
| [Uendeshaji kamili wa fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Kazi zote 14 za masomo zilifaulu, ikijumuisha utafutaji wa moja kwa moja wa carbon. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) ilifaulu majaribio ya benki na majaribio yote 11 ya Python yaliyotumia vichekesho. [Kontena halisi la kozi](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) lilianza na Node v26.15.0 na GitHub CLI 2.106.1. Saa 15:23 UTC [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) ilikuwa bado ikisubiri runner; uendeshaji wa jumla **bado haukuwa** wa kijani. |
| PDF ya hivi karibuni na maelekezo kwa wanafunzi | Chromium ilithibitisha kuwa kiungo cha faharasa ya kozi kilichotolewa kina `application/pdf`, si njia ya Docsify, na masomo yote 24 ya msingi yanaonyeshwa. [Uendeshaji lengwa wa fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) ulikuwa ukisubiri uendeshaji kamili. Faili zote 98 za Markdown ya Kiingereza zilifaulu ukaguzi wa ndani. |
| Usalama na uelekezaji | Hakuna matokeo ya npm katika faili saba za kufunga matoleo. Kitendo cha paths-filter kilichobandikwa hakikuchagua masomo yoyote kwa mabadiliko ya faili zilizotengenezwa pekee au mabadiliko yasiyohusiana, kilichagua jaribio pekee kwa data ya jaribio la Kipersia, na kilichagua kontena pekee kwa `.devcontainer/devcontainer.json`. Vitalu vyote viwili vilivyotengenezwa vya README havijabadilika kutoka chanzo cha awali. |
| [Ripoti ya hivi karibuni ya viungo vya nje](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **Hitilafu 15, muda wa kuisha 0** katika matukio 1,071: 954 yalifaulu, 97 yaliondolewa, 5 hayakutumika. Kumi na mbili zilikuwa HTTP 403, mbili zilikuwa beji za GitHub kwa watumiaji ambao hawajaingia (404), na moja ilikuwa njia ya mkato ya IoT iliyotengenezwa (400). Ukaguzi wa nje bado unaonyesha hitilafu. |

| | Kabla | Baada |
|---|---|---|
| Masomo na miradi inayofuatiliwa na CI ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Masomo yenye CI ya ujenzi na majaribio inayoendeshwa kwenye maombi ya kuvuta | **0 / 14** | **14 / 14** |
| Vitengo vinavyoweza kuendeshwa vinavyosakinisha, kujenga na kufaulu ukaguzi wa kivinjari au API | 4 / 15 | **15 / 15** |
| Majaribio ya kivinjari (Playwright, Chromium) | hakuna | 40: 39 yalifaulu ndani; ukaguzi halisi wa Carbon API umehifadhiwa kwa CI ya kila wiki na ya mikono |
| Majaribio ya Python huku LLM ikiwa ya kuigizwa | hakuna | 11 yamefaulu, majaribio 4 ya moja kwa moja yanarukwa vizuri bila siri |
| Matokeo ya ukaguzi wa npm katika vifurushi vya wanafunzi (kuanzisha extension na suluhisho, API ya benki, quiz-app, memory-game) | 56 (0 ya chini, 26 ya wastani, 24 ya juu, 6 muhimu) | 0 |
| Matokeo ya ukaguzi wa npm katika kifurushi cha msingi (zana za PDF) | 17 (1 ya chini, 5 ya wastani, 11 ya juu, 0 muhimu) | 0 |
| Masomo yanayotegemea huduma ya nje iliyositishwa | 3 (5, 9, 10) | 0 |
| Mitiririko ya kazi yenye kizuizi dhahiri cha `permissions` | 3 / 5 | 6 / 6 (inajumuisha `curriculum-build-validation.yml`, iliyoongezwa na chanzo cha awali wakati wa ukaguzi) |
| Mitiririko ya kazi iliyoandikwa kwa mkono inayotumia vitendo kwenye mazingira ya Node yaliyopitwa na wakati (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Mitiririko ya kazi yenye kila kitendo kilichobandikwa kwenye SHA kamili | 5 / 5 | 6 / 6 |

- **Imerekebishwa:** Vitengo 11 kati ya 15 vinavyoweza kuendeshwa vilikuwa na angalau hitilafu moja iliyozuia usakinishaji, uonyeshaji au utendaji kazi. Vimeorodheshwa katika [Matokeo kwa kila sampuli](#per-sample-results). Kila marekebisho ni commit tofauti na limefunikwa na jaribio katika `tests/`.
- **Imeondolewa:** uwekaji wa Azure ambao haukuwahi kuanzishwa na otomatiki iliyoharibika ya kila siku ya hali ya hazina. Faili ya workflow iliyotengenezwa na chanzo chake cha Markdown vyote viliondolewa; haikutoa ukaguzi wowote wa masomo. Tazama [Orodha ya mitiririko ya kazi](#workflow-inventory) kwa ushahidi wa hitilafu na sababu ya kuondolewa.
- **Bado zina hitilafu:** hakuna kitengo kinachofeli ukaguzi wake.
- **Huduma zilizositishwa zimebadilishwa** (raundi ya pili, tazama [Raundi ya pili: hatari kuu](#second-round-top-risks)):
  - Masomo ya 9 na 10 yalitumia GitHub Models, iliyositishwa tarehe 2026-07-30. Sasa yanasoma `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` na yanaeleza Microsoft Foundry na Ollama (bila malipo, ndani ya kifaa).
  - Somo la 5 lilitumia CO2 Signal API, ambayo haijibu tena. Sasa linaita [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) isiyolipishwa na isiyohitaji ufunguo.

### Jinsi hili lilivyothibitishwa

1. **Ndani ya kifaa.** Kila kitengo kilisakinishwa kutoka hali safi (`npm ci`), kisha kikakaguliwa kwa lint, kujengwa na kujaribiwa. Seti kamili za majaribio za Playwright na pytest ziliendeshwa (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Kila kazi ya somo ya `lesson-ci.yml` iliendeshwa kama `workflow_dispatch`, somo moja kwa kila uendeshaji: 14 kati ya 14 zilifaulu, sekunde 61–127 kila moja. Uendeshaji mwingine miwili ya act:
   - **Jaribio hasi**: kuondoa lebo ya `<script>` kutoka kwenye suluhisho la somo la 2 la mchezo wa anga kunafanya kazi hiyo ishindwe kwenye "Browser tests". Pia hupakia kisanii cha ufuatiliaji cha `playwright-06-space-game`, na muhtasari unaonyesha `❌ failure`.
   - **Uigaji wa push** wa `dorny/paths-filter`: push yenye README pekee huchagua `00-docsify-site` pekee, na push yenye data ya jaribio pekee huchagua `quiz-app` pekee.
3. **Uendeshaji halisi wa GitHub.** Tawi lilitumwa kwenye fork `leestott/Web-Dev-For-Beginners`, na PR rasimu [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) ilianzisha `pull_request`. [Uendeshaji wa Lesson CI 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (jaribio la 2, kichwa `f0608119`) ulifaulu kazi zote 16 kwa takriban dakika 2: Pick lessons, masomo 14 na muhtasari wa CI. Tawi halikuweza kutumwa kwa `microsoft/Web-Dev-For-Beginners` (HTTP 403: tokeni haijaidhinishwa na SAML kwa shirika).
4. **Uendeshaji wa mwisho wa GitHub, baada ya raundi ya pili.** [Uendeshaji wa Lesson CI 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, kichwa `04f9b8c6`) ulifaulu kazi zote 16, ikijumuisha jaribio la moja kwa moja la Carbon Intensity dhidi ya API halisi. Uendeshaji uliotangulia, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) katika `31a8fc33`, ulifeli kwenye jaribio hilo la moja kwa moja pekee, kwa sababu API inakataa `SW1`; `04f9b8c6` ilirekebisha hilo.
5. **Baada ya raundi ya usalama.** [Uendeshaji wa Lesson CI 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, kichwa `9bb3257d`) ulifaulu kazi zote 16, ikijumuisha jaribio la moja kwa moja. PR ya fork [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) pia iliendesha mitiririko yote miwili ya kazi ya ombi la kuvuta na kufaulu katika `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) na [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Ufuatiliaji wa nyaraka baada ya #1988 (2026-12-09)

Chanzo cha awali kiliunganisha [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) katika `b48f085c`. Ufuatiliaji huu unahusu faili zote 98 za Markdown ya Kiingereza, ikijumuisha kumbukumbu ya mabadiliko, mwongozo wa wakala, violezo vya GitHub na mwongozo wa majaribio. Tafsiri zilizotengenezwa hazijajumuishwa. Faili zote 98 zilifaulu kanuni za lint za kozi na ukaguzi wa ndani wa faili, picha na vipande vya vichwa. Masomo yote 24 ya msingi yalionyeshwa katika Chromium yakiwa na viungo vya maswali yanayolingana 48. Tuliendesha faili mbili za Python zilizoandikwa kwenye somo la mazungumzo pamoja dhidi ya mtoa huduma bandia, ikijumuisha ujumbe miwili mfululizo na hitilafu ya ujumbe tupu.

Ukaguzi wa kuwepo kwa faili pekee hauwezi kubaini matatizo yaliyopatikana na ukaguzi huu: viungo kumi vya maswali vilielekeza kwenye faharasa badala ya jaribio, vizuizi vya msimbo wa mchezo vilimeza maelekezo yaliyofuata, na mifano ya mazungumzo iliita vitendaji vya Flask ndani ya programu ya FastAPI. Mifano ya mchezo iliyorekebishwa pia iliendeshwa pamoja na kuisogeza meli kulingana na matukio yaliyoelezwa. [Fork Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) ilifaulu kazi zote 16 katika `0b932011`.

Ukaguzi wa ndani uliofaulu **hauthibitishi** kwamba huduma ya nje inapatikana au kwamba kila kipande cha msimbo cha mfano ni programu inayojitegemea. [Ripoti kamili ya viungo ya runner](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) ilikagua Markdown na HTML: matukio 1,047 ya viungo, hitilafu 24 na muda mmoja wa kuisha. Hitilafu nyingi zilikuwa HTTP 403 au 429; moja ilikuwa URL ya ndani ya usanidi. Lengwa mbili za beji kwa watumiaji ambao hawajaingia zilirudisha 404 (tazama #1968 hapa chini), na kiungo kifupi cha IoT katika orodha ya kozi iliyotengenezwa kilirudisha 400. Usihesabu maombi yaliyozuiwa kama viungo vilivyothibitishwa. Masuala yamezimwa kwenye fork, kwa hiyo ripoti iko katika muhtasari wa uendeshaji badala ya suala la fork.

**Upembuzi wa masuala ya chanzo cha awali katika `b48f085c`:** masuala 43 yaliyotambuliwa awali yalikuwa yamefungwa; 16 yalikuwa bado wazi wakati wa picha hiyo ya hali. Usifunge ombi kwa sababu tu faili zake zimeguswa. Kwa mfano, kuhamisha data ya maswali hakukutoa lugha zilizoombwa katika #1681. Orodha hakiki ya hiari ya kujisomea kwa #1840 iliunganishwa baadaye katika [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) katika `1a2f0e4d`. Muunganisho huo haukujumuisha marekebisho yaliyo hapa chini.

| PR zilizo wazi zilizokaguliwa | Hatua inayopendekezwa | Ushahidi kwenye `main` ya chanzo cha awali |
| --- | --- | --- |
| #1971 | Funga kwa kuwa limepitwa na wakati | Somo la benki tayari linaunganisha na `codepen.io`. |
| #1969, #1936, #1961, #1798 | Funga kwa kuwa yamepitwa na wakati | Masomo ya Kiingereza tayari yanaelekeza kwenye mwongozo wa Narrator na kitabu cha mwongozo cha KF6 Konsole vinavyofanya kazi. |
| #1962, #1802, #1775 | Funga kwa kuwa yamepitwa na wakati | Somo la mazungumzo halitumii tena Models playground; Docsify ina doctype mwanzoni na hati ya HTTPS; mitiririko ya kazi iliyoathiriwa iliondolewa au haina tena hatua zisizobandikwa. |
| #1968 | Mgombea wa kuunganishwa baada ya ukaguzi na ukaguzi wa lazima wa chanzo cha awali | Diff nzima inabadilisha lengwa mbili za beji. URL zote mbili za zamani zilirudisha 404 kwa watumiaji ambao hawajaingia; ukurasa wa mwanzo wa hazina uliopendekezwa unapatikana. Kiraka kinatumika bila matatizo. |
| #1799, #1931 | Usifunge kama nakala rudufu | Ya kwanza pia huondoa mtindo wa hitilafu uliopitwa na wakati; ya pili hubadilisha viungo vilivyotafsiriwa pamoja na vile vya Kiingereza. Mabadiliko hayo hayapo yote kwenye `main`. |

Hii ni rekodi ya upembuzi, si dai kwamba hali za PR zilibadilishwa: kitambulisho cha chanzo cha awali hakikuweza kufunga hata nakala rudufu ya CodePen iliyothibitishwa (HTTP 403). Angalia hali ya sasa kabla ya kuchukua hatua, hasa kwa PR za Dependabot zinazojifunga kiotomatiki.

## Muundo wa mtiririko wa kazi

**Chaguo: mtiririko mmoja wa kazi wa matrix wenye `dorny/paths-filter` pamoja na mtiririko wa kazi unaoweza kutumika tena, badala ya faili moja ya mwitaji kwa kila somo.**

- [`tests/lessons.json`](../../tests/lessons.json) ndilo orodha pekee ya masomo. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) hulibadilisha kuwa vichujio vya paths-filter na matrix ya kazi, hivyo kuongeza somo ni ingizo moja la JSON pamoja na faili ya spec. Faili kumi na nne za mwitaji zinazofanana karibu kabisa zingetofautiana kadiri muda unavyopita.
- Kila ombi la kuvuta huripoti **muhtasari mmoja wa CI**. Wasimamizi wanaweza kuhitaji muhtasari huo badala ya majina 14 ya kazi. Masomo ambayo hayajabadilika hayaendeshwi.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) hupokea ingizo zinazohitajika `lesson-path`, `type`, `node-version` na `python-version`, pamoja na `lesson`, `spec`, `pytest`, `packages`, `markdown` na `live`. Hatua zake huendeshwa kwa mpangilio huu:
  1. Kagua Markdown kwa lint.
  2. Kagua viungo kati ya faili (bila mtandao).
  3. Sakinisha kwa `npm ci` (au pip).
  4. Kagua msimbo.
  5. Jenga.
  6. Majaribio ya unit.
  7. Playwright.
  8. Majaribio ya huduma za moja kwa moja (ratiba na usambazaji pekee): majaribio ya LLM na majaribio ya kivinjari ya `@live`.
  9. Pakia vifuatiliaji hitilafu ikitokea.
  10. Rekodi matokeo.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **Vichochezi:** PR zote; misukumo inayochujwa kwa njia kwenye `main`; Jumatatu saa 03:17 UTC; na uanzishaji mwenyewe wenye orodha ya hiari ya `lessons`. Ndani ya mtiririko wa kazi, `some-with-excludes` huchagua masomo yaliyoathiriwa huku ikipuuza tafsiri zilizozalishwa kiotomatiki. PR inayohusu tafsiri pekee au isiyohusiana hupata muhtasari, badala ya ukaguzi kubaki ukisubiri bila kikomo.
  - **Kazi:** `changes` huchagua matriki ya `lesson`; `native` hujaribu backends kwenye Windows na macOS katika uendeshaji kamili uliopangwa kwa ratiba/ulioanzishwa mwenyewe; `devcontainer` huanzisha picha halisi ya kozi katika uendeshaji kamili na mabadiliko ya kontena. `ci-summary` huripoti matokeo na hushindwa iwapo ukaguzi wa mazingira umeshindwa au somo halipo/lishindwa.
  - Kila kitendo kimebandikwa kwenye SHA kamili ya commit yenye maoni ya toleo.
  - Ruhusa: `contents: read` juu kabisa. Kazi ya `changes` pia hupata `pull-requests: read`, ambayo paths-filter inahitaji ili kuorodhesha faili za PR.
  - `concurrency` hughairi uendeshaji wa PR ambao umepitwa na wakati.
  - Akiba za npm na pip hutegemea lockfiles na mahitaji.
  - Checkouts hutumia `persist-credentials: false` na huruka folda za tafsiri.
- **Majaribio ya huduma za moja kwa moja** huendeshwa tu kwenye `schedule` na `workflow_dispatch`, kwa kutumia `LIVE_NETWORK=1`. Majaribio ya LLM husoma `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` na `vars.LLM_MODEL`, na hurukwa pamoja na sababu pale chochote kati ya hivyo kinakosekana. Jaribio la kivinjari la `@live` huita API halisi ya Carbon Intensity, ambayo haihitaji ufunguo. Pull request hazihitaji kamwe siri wala kuita huduma halisi.
- Kazi ya docsify huunda PDF ya masomo (`npm run convert`) na kuhifadhi kifaa cha `english-course-pdf` kwa siku 30. [PDF iliyowekwa kwenye hazina](../../pdf/readme.pdf) haihitaji kuingia na muda wake hauishi.

Jinsi ya kuendesha majaribio ndani ya kompyuta yako na kuongeza somo: [`tests/README.md`](tests/README.md) na sehemu mpya ya "CI na majaribio" katika [CONTRIBUTING.md](CONTRIBUTING.md).

## Matriki ya ufunikaji wa mtiririko wa kazi

### Kabla

Mtiririko pekee wa kazi uliogusa maudhui ya somo ulikuwa `links.yml`. Huendeshwa kila wiki, si kwenye pull request, na hukagua tafsiri zote pia, kwa hiyo uendeshaji ulichukua takriban saa 1 na dakika 27. Hakuna mtiririko wa kazi uliosakinisha, kujenga, kukagua au kujaribu somo lolote.

| Somo / kitengo | Jenga | Jaribu | Kagua | Ukaguzi wa viungo | Huchochewa na PR | Faili ya mtiririko wa kazi | Hali ya uendeshaji wa mwisho |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (root) | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ✅ imefaulu, 2026-12-06 ([uendeshaji 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | kila wiki | ❌ | links.yml | ileile |
| 2-js-basics | n/a | n/a | ❌ | kila wiki | ❌ | links.yml | ileile |
| 3-terrarium | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 4-typing-game | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 5-browser-extension | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 6-space-game | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 8-code-editor | n/a | n/a | ❌ | kila wiki | ❌ | links.yml | ileile |
| 9-chat-project | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| 10-ai-framework-project | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |
| Git-Basics | n/a | n/a | ❌ | kila wiki | ❌ | links.yml | ileile |
| quiz-app | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml; mtiririko wa kazi wa SWA haukuwahi kuendeshwa | uendeshaji 0 |
| memory-game | ❌ | ❌ | ❌ | kila wiki | ❌ | links.yml | ileile |

### Baada

Safu zote hutumia `lesson-ci.yml` → `_lesson-ci.yml`. Ushahidi wa awali wa GitHub/act unatokana na [uendeshaji kamili wa kwanza baada ya uhamishaji wa mtoa huduma](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). [Uendeshaji wa marekebisho](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) hujaribu msimbo uliosasishwa. Ukaguzi wa viungo vya nje wa kila wiki ni tofauti na kazi hizi za masomo.

| Somo / kitengo | Aina | Jenga | Jaribu | Kagua | Ukaguzi wa viungo | Huchochewa na PR | Uendeshaji wa mwisho |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (root) + `npm run convert` (PDF) | 3 Playwright | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | maudhui | n/a | n/a | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | maudhui | n/a | n/a | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | tuli | n/a (hakuna ujenzi) | 1 Playwright | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | tuli | n/a (hakuna ujenzi) | 2 Playwright | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extension | `npm ci` + ujenzi wa webpack (mwanzo na suluhisho) | 3 Playwright (MV3 isiyofunguliwa), +1 la moja kwa moja | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | tuli | n/a (hakuna ujenzi) | 12 Playwright | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint, Prettier + markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | maudhui | n/a | n/a | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | usakinishaji wa pip | 8 pytest + 2 Playwright (+1 la moja kwa moja) | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | usakinishaji wa pip | 3 pytest (+3 ya moja kwa moja) | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| git-basics | maudhui | n/a | n/a | markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + markdown | bila mtandao | ✅ | ✅ GitHub; awali act ilijaribu 7 |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | bila mtandao | ✅ | ✅ GitHub, ✅ act |

Masomo madogo ya 7-bank-project 1–4 na masomo ya 5-browser-extension 1–3 yana maudhui pekee. Yanafunikwa na ukaguzi wa markdown na viungo wa somo husika; msimbo unaoweza kuendeshwa upo katika `api/`, `solution/` na `start/`.

## Orodha ya mitiririko ya kazi

| Mtiririko wa kazi | Kusudi | Mabadiliko ya vitendo | Ruhusa | Hali |
|---|---|---|---|---|
| `_lesson-ci.yml` | Kazi inayoweza kutumika tena ya kusakinisha, kukagua, kujenga na kujaribu somo moja | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (zote zimebandikwa SHA, node24 runtime) | `contents: read` | **Imeongezwa** |
| `lesson-ci.yml` | Huchagua masomo yaliyobadilika, huendesha matriki, huongeza ukaguzi wa asili/backend na kontena, na huripoti muhtasari kwenye kila PR | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2; kazi asili hutumia tena setup-node/setup-python zilizobandikwa | `contents: read`; `pull-requests: read` kwenye `changes` pekee | **Imeongezwa** |
| `links.yml` | Ukaguzi wa viungo vya nje wa kila wiki; hufungua suala pale tu masuala yanapowezeshwa | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 haijabadilika. Sparse checkout ya Kiingereza pekee, `--root-dir`, muda wa juu wa dakika 30. Viungo ambavyo havijatatuliwa husababisha uendeshaji kushindwa hata kwenye forks. | hapo awali `issues: write` ya kiwango cha kazi pekee → `contents: read` ya kiwango cha juu, kazi `contents: read` + `issues: write` | **Utoaji wa ripoti umerekebishwa**; matokeo ya nje bado yapo |
| `lock.yml` | Hufunga masuala yaliyofungwa | `OSDKDev/lock-issues` v1.1 (node12 runtime, haidumishwi tena) → `gh issue lock` pamoja na GitHub CLI iliyosakinishwa awali | awali hakuna (chaguomsingi la hazina) → `{}` ya kiwango cha juu, kazi `issues: write` | **Imerekebishwa** |
| `stale.yml` | Huweka alama kwa masuala na PR zilizopitwa na wakati | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | hapo awali ya kiwango cha kazi pekee → `{}` ya kiwango cha juu, kazi `issues`/`pull-requests: write` | **Imerekebishwa** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Husambaza quiz-app kwenye Azure SWA | — | haikuwa na | **Imeondolewa.** Kichochezi chake pekee kilikuwa `workflow_dispatch`, lakini `if` ya kazi yake ilihitaji tukio la `push` au `pull_request`, kwa hiyo haingeweza kamwe kuendeshwa (haikuwahi kuendeshwa hata mara moja). Pia ilitumia checkout v3. CI ya somo sasa hujenga na kujaribu quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | Suala la hali ya kila siku la wakala wa gh-aw; ratiba ya kila siku na uanzishaji mwenyewe, bila vichujio vya njia; kazi za uanzishaji, wakala, ugunduzi, safe_outputs na hitimisho | Mtiririko wa kazi uliozalishwa na chanzo chake viliondolewa, ikijumuisha kitendo chake cha download-artifact cha Node 20 kilichopitwa na wakati | awali `{}` ya kiwango cha juu, ruhusa za kusoma za wakala, safe outputs `issues: write`, na hitimisho `discussions`/`issues`/`pull-requests: write` → viliondolewa | **Imeondolewa.** [Uendeshaji 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) ulishindwa tarehe 2026-12-08: "Kitendo 'Execute GitHub Copilot CLI' kimeisha muda baada ya dakika 20", na kufuatiwa na kukosekana kwa kifaa cha `agent-output`. Mtiririko huu wa hiari wa kuripoti haukutoa ufunikaji wowote wa ujenzi au majaribio ya somo. |
| `curriculum-build-validation.yml` | Uliongezwa na upstream katika [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) tawi hili likiwa wazi. Kwenye PR zinazogusa quiz-app, memory-game au extension, hujenga upya kila kifurushi cha uzalishaji na hukagua matokeo kwa kutumia `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 na Node 22.23.5 → 26, ili kuendana na mitiririko mingine ya kazi na sehemu za `engines` | `contents: read` (haijabadilika) | **Imerekebishwa.** Uendeshaji wote 10 wa upstream tarehe 2026-12-09 ulishindwa, ikijumuisha wa #1982 wenyewe: `src/index.js` ya extension ya mwanzo ina maoni ya wanafunzi pekee, kwa hiyo webpack hutoa `dist/main.js` tupu na ukaguzi wa kutokuwa tupu ulishindwa. Safu ya mwanzo sasa huweka `allow-empty`, ambayo bado inahitaji ujenzi uzalishe upya faili. Ina mwingiliano na Lesson CI, ambayo pia hujenga na kujaribu vitengo hivi kwenye kivinjari. |
| `.github/dependabot.yml` | Sasisho za kila wiki | **Imeongezwa:** github-actions; npm kwa `/`, kiendelezi `start` na `solution`, bank `api`, `memory-game`, `quiz-app` na `tests` (matoleo madogo na viraka yamewekwa pamoja; lakabu za CDN na matoleo makuu ya docsify yamepuuzwa); pip kwa `tests/python`; devcontainers. Kipindi cha kusubiri cha siku 7. | haitumiki | **Imeongezwa** |

Mitiririko yote ya kazi imefaulu actionlint 1.7.12 pamoja na shellcheck.

### Kwa nini otomatiki ya hali ya kila siku iliondolewa

Uendeshaji wa upstream uliounganishwa hapo juu ulikaguliwa tena tarehe 2026-12-09. Ulishindwa baada ya dakika 21 na sekunde 58, ukiwa na muda wa kusubiri wa dakika 20 wa Copilot CLI na hitilafu ya baadaye ya kukosekana kwa artifact. Pia uliripoti ingizo batili la `depth` na kitendo cha Node 20 kilichoacha kutumika. Kusudi lake lilikuwa kuunda suala la hali lililoandikwa na AI, si kuthibitisha maudhui ya mtaala.

Zote mbili `.github/workflows/daily-repo-status.lock.yml` na `.github/workflows/daily-repo-status.md` zimeondolewa. Kuhifadhi chanzo cha Markdown kungewezesha `gh aw compile` ya baadaye kuzalisha upya ratiba iliyovunjika. Kuondoa kunazuia hitilafu zinazojirudia bila kukisia muda mrefu zaidi wa kusubiri, kuhitaji `COPILOT_GITHUB_TOKEN`, au kubadilisha kipengele cha kuripoti na utekelezaji ambao haujathibitishwa. CI ya masomo na mitiririko ya kazi ya viungo, vilivyopitwa na wakati na kufunga masuala imesalia.

Baada ya kuondolewa, fasili zote tano za mitiririko ya kazi iliyosalia zilifaulu actionlint pamoja na shellcheck, ripoti ilifaulu markdownlint, na utafutaji wa `.github/workflows` haukupata marejeleo yaliyosalia ya otomatiki iliyofutwa. Hakuna msimbo wa mwanafunzi wala faili za tafsiri zilizobadilika katika marekebisho haya.

Huku ni kuondoa, si marekebisho yaliyofaulu ya mtiririko wa kazi wa zamani. Uendeshaji wa kihistoria ulioshindwa bado unaonekana, na ratiba ya kila siku ya upstream inaendelea hadi kuondolewa kuunganishwe kwenye `main`. Hakuna tawi-msingi lililosukumwa na hakuna mipangilio ya mtiririko wa kazi ya hazina iliyobadilishwa. Kurejesha ripoti za hiari za hali za AI kunapaswa kuwa mabadiliko tofauti ya matengenezo yaliyothibitishwa.

## Jedwali la matoleo

Thamani za "Toleo jipya zaidi" zilisomwa tarehe 2026-12-09:

| Chanzo | Jinsi lilivyosomwa |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (ingizo jipya zaidi lenye `lts` iliyowekwa; ingizo jipya zaidi lisilo la toleo la awali ni toleo hilohilo) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | lebo ya toleo la GitHub ya kila action ilitatuliwa hadi SHA yake ya commit |
| **devcontainer** | manifest ya devcontainers/images na lebo za `ghcr.io/devcontainers/features` |

### Mazingira ya utekelezaji na mazingira

| Kipengele | Kilikuwa | Sasa | Toleo jipya zaidi linalopatikana | Chanzo |
|---|---|---|---|---|
| Node.js (CI `node-version`) | hakuna CI ya somo | `26` | 26.15.0 "Lithium", Active LTS, ilitolewa 2026-12-07 | nodejs.org |
| Node `engines` (kuanzisha/kutatua kiendelezi) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (API ya benki) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, majaribio) | hakuna | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | hakuna CI ya somo | `3.15` (Linux); `3.12` (matrix ya backend asilia) | 3.15.3 | manifest ya python-versions |
| Python (README za masomo) | haijatajwa | 3.12 au mpya zaidi; inajumuisha mazingira pepe mahususi kwa shell | 3.15.3 | manifest ya python-versions |
| Picha ya Dev container | `universal:2` | `universal:6` | 6.1.16 | manifest ya devcontainers/images |
| Kipengele cha Node cha Dev container | hakuna | `node:2` pamoja na `version: 26` (Node 26.15.0, npm 11.21.3 vimethibitishwa) | kipengele 2.1.2 | lebo za ghcr.io; `@devcontainers/cli` 0.92.0 ilijengwa kwenye `base:noble` |
| Viendelezi vya Dev container | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot iliunganishwa na Copilot Chat mwanzoni mwa 2026; Azure Account ilisitishwa Januari 2025 | blogu ya VS Code 2025-11-04; README ya vscode-azure-account |
| Manifest ya kiendelezi cha kivinjari | MV3 | MV3 (hakuna mabadiliko yanayohitajika) | MV3 ndiyo toleo la sasa la manifest ya Chrome | nyaraka za kiendelezi cha Chrome (developer.chrome.com imezuiwa kutoka kwenye sandbox, kwa hivyo haikusomwa tena tarehe hii) |

Ukaguzi wa kwanza wa ndani ulitumia `base:noble` kwa sababu mashine mwenyeji haikuwa na nafasi ya kutosha ya diski. Kisha [kazi ya dev-container iliyopangishwa](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) ilijenga na kuwasha usanidi halisi wa `universal:6` na kuthibitisha Node 26 na `gh` ndani yake.

### Vifurushi vya npm

| Kipengele | Kilikuwa | Sasa | Toleo jipya zaidi linalopatikana | Chanzo |
|---|---|---|---|---|
| express (API ya benki) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (API ya benki, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Imezuiwa: peer `eslint` ya eslint-plugin-react ni `^3 … ^9.7` | npm |
| prettier (API ya benki) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (kiendelezi) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (kiendelezi) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (kiendelezi) | ^1.15.0 | imeondolewa (awamu ya kwanza: ^1.22.0). Sasa kiendelezi kinatumia `fetch` iliyojengewa ndani. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, tovuti ya mzizi) | `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js` isiyo na toleo maalum. Katika docsify 5.x, `lib/` ina build ya zamani ya 4.13.1, kwa hiyo tovuti iliendesha msimbo wa docsify 4 | `docsify@5.1.0/dist/docsify.min.js`, imefungwa kwa SRI (awamu ya kwanza ilifunga 4.13.1) | 5.1.0 | lebo za npm `docsify` dist na tarball ya 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (inayobadilika) | imefungwa kwenye 0.9.0 kwa SRI | 0.9.0 | npm |
| docsify-to-pdf (root devDependency) | 0.0.5 | imeondolewa: nafasi yake imechukuliwa na `scripts/build-pdf.mjs` | 0.0.5, ilichapishwa mara ya mwisho 2020-04-03 (haitunzwe) | npm |
| marked (root, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (root, PDF) | — | 1.65.2 (kamili, sawa na `tests/`, kwa hiyo vyote vinatumia Chromium revision 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 na matoleo matatu ya 6.x | 7.3.1 kutoka jsDelivr, inalingana na kioo cha npm na SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [toleo](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Seva tuli ya benki | lite-server 2.6.1 | http-server yenye urejeshaji wa SPA | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Vifurushi vya Python, modeli ya AI na actions

| Kipengele | Kilikuwa | Sasa | Toleo jipya zaidi linalopatikana | Chanzo |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | havikuwa na matoleo maalum kwenye README | README hazijabadilika; CI imeweka matoleo 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | vivyo hivyo | PyPI |
| langchain / langchain-openai / requests | hazikuwa na matoleo maalum | CI imeweka matoleo 1.5.3 / 1.8.8 / 2.34.2 | vivyo hivyo | PyPI |
| Endpoint na modeli ya AI (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. README zinaonyesha Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) na Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models ilisitishwa kabisa tarehe 2026-07-30 | GitHub changelog, 2026-07-01; endpoint ya Foundry `/openai/v1` na `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, na `gemma4:e4b` katika `integration/reg_release_test.go` yake (vyote vilisomwa 2026-12-09) |
| API ya data ya kaboni (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS haitatui tena jina) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: bila malipo, hakuna ufunguo, CORS (`access-control-allow-origin: *`), CC BY 4.0. Eneo la mfano `SW1A` | Electricity Maps, mrithi wa CO2 Signal, inahitaji mpango wa kulipia au jaribio la siku 14 | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), ilisomwa 2026-12-09; majibu ya moja kwa moja kutoka kwa GitHub runner tarehe 2026-12-09 |
| Zana za majaribio (mpya) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | vivyo hivyo | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | matoleo ya GitHub |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | matoleo ya GitHub |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | matoleo ya GitHub |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | Matoleo ya GitHub |
| OSDKDev/lock-issues | v1.1 (node12) | imeondolewa (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | sawa | Matoleo ya GitHub |

## Matokeo kwa kila sampuli

"Kabla" ni matokeo kwenye `main` katika `93b9967a`. Usakinishaji na uundaji ulifanyika kutoka kwenye folda safi. Ukaguzi wa kivinjari ni majaribio ya Playwright katika [`tests/specs/`](../../tests/specs).

| Njia | Usakinishaji | Uundaji | Uendeshaji | Ukaguzi wa kivinjari | Kabla → baada, na tatizo lilikuwa nini |
|---|---|---|---|---|---|
| `index.html` + `docs/` (tovuti ya docsify) | root `npm ci`: ❌ EINTEGRITY → ✅ | PDF ya masomo: `npm run convert` ✅ (masomo 24, kurasa 449) | ✅ | 3/3 ✅ | ❌ → ✅. `<link>` ya Google Fonts kabla ya `<!DOCTYPE>` ililazimisha hali ya quirks. Lebo ya HTML ndani ya usanidi `<script>` ilizuia `window.$docsify` (jina, navbar, aliases) kufanya kazi. Viungo vyote 18 vya navbar visivyo vya Kiingereza vilifungua ukurasa wa 404. docsify haikuwa na toleo lililofungwa (sasa ni 5.1.0 `dist/` pamoja na SRI). Zana ya PDF ilibadilishwa (ukaguzi wa npm wa root: 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (mimea inafunguka, buruta hadi kwenye chupa) | ✅ → ✅. SRI iliongezwa kwenye Font Awesome. README: mbadala wa Windows kwa `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (cheza mara mbili, ujumbe wa herufi isiyo sahihi) | ❌ → ✅. Nafasi za `<body>`/`<h1>` na `...existing code...` zilizorudiwa; ingizo lilibaki limezimwa baada ya mchezo wa kwanza. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (hupakia bila kufungasha, kidirisha ibukizi huonyeshwa) | ✅ → ✅. Ukaguzi wa npm: 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (kidirisha ibukizi huonyeshwa na data ya kaboni kutoka API ya majaribio; ujumbe rafiki API inapokataa msimbo wa posta) + jaribio 1 la `@live` dhidi ya API halisi | ❌ → ✅. `calculateColor is not defined` katika kifurushi cha strict-mode, kwa hiyo kutuma hakufanya chochote. Ukaguzi wa npm: 8 → 0. API ya CO2 Signal iliyotumia haipo tena: sasa inatumia API ya Carbon Intensity isiyolipishwa, `fetch` badala ya axios, na `host_permissions` kwa host hiyo pekee badala ya `<all_urls>`. Hati za API zinatoa `SW1` kama mfano, lakini API inayotumika inaukataa (400 "No postcode match can be found."); masomo yanatumia `SW1A`, ambayo inafanya kazi. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (shujaa na maadui wamechorwa) | ❌ → ✅. `<script src="app.js">` haikuwepo, kwa hiyo turubai ilibaki tupu. Nyota ilitumia fonti ambayo haikuonyeshwa kamwe. |
| `6-space-game/{3,4,5,6}-*/solution` na vianzilishi vyote vya `your-work` | n/a | n/a | ✅ | 10/10 ✅ (huonyeshwa, vitufe vya mishale humsogeza shujaa, mchezo huishia na kuanza upya) | ✅ → ✅. |
| `6-space-game/solution` (iliyoboreshwa) | n/a | n/a | ✅ | 1/1 ✅ (huanza, hujibu vitufe, husitisha) | ❌ → ✅. Hashi ya SRI isiyo sahihi ilizuia Font Awesome; manifest na faili 3 za mp3 zilirudisha 404; `<style>` ilikuwa nje ya `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (lockfile batili) → ✅ | n/a | ✅ | `npm test`, usajili/kuingia/miamala ya API na CORS ✅ | Express 5, ESLint 10, ukaguzi 5 → 0. `npm run lint` sasa inatekeleza ukaguzi wa Prettier unaofaulu. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | Jisajili, ingia, onyesha upya `/dashboard`, thibitisha jina la akaunti, ongeza muamala, na shughulikia mtumiaji asiyejulikana ✅ | Inatumia API ya kufundishia, si hifadhidata ya akaunti katika hifadhi ya ndani. Vitekelezi vya fomu vilivyorudiwa, kigeuzi cha mandhari kisichofanya kazi na ikoni ya Amount maalum kwa sarafu viliondolewa. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ exit 3 → ✅ | pytest 8 ✅ (LLM imeigwa na seva bandia ya ndani) | ❌ → ✅. `uvicorn.run(app, reload=True)` hutoka; `.env` haikupakiwa kamwe. Mzunguko wa pili: endpoint ya GitHub Models iliyositishwa ilibadilishwa na mipangilio ya `LLM_*`, na vigezo vya hiari vya sampling hutumwa tu vinapowekwa (miundo ya reasoning huvikataa). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (tuma ujumbe, jibu linaonyeshwa; Enter; tupu inakataliwa) | ❌ → ✅. `BASE_URL` ilikuwa URL ya Codespace ya mchangiaji mmoja yenye slash ya mwisho. Manifest iliyokosekana ilirudisha 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ dhidi ya seva bandia | pytest 3 ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. Endpoint ya GitHub Models iliyowekwa moja kwa moja imesitishwa, kwa hiyo iliwashindwa wanafunzi. Sasa hati husoma `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, ingizo la kB 95.29 badala ya kB 777.21 | ✅ | 8/8 ✅: uadilifu wa data, ukamilishaji, kiungo cha moja kwa moja, ulinganifu wa kieneo, Kiingereza kama mbadala, kipande kimoja tu cha lugha ya Kiajemi na maudhui ya RTL | Faili zote 16 za lugha zinapatikana katika checkout fiche. Kivinjari hupakua faili moja tu lililochaguliwa. Hakuna onyo la kipande kikubwa kupita kiasi wala utupaji wa taarifa za utatuzi. Ukaguzi: 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, hakuna upakuaji wa fonti wala onyo la mzizi uliokisiwa | ✅ | 4/4 ✅ (ubao wa mwanzo, ushindi, kubofya tena jozi iliyolingana, ukubwa usio sawia wa gridi) | `next dev` ilitoa mchezo bila kuunda `AGENTS.md`. Inahifadhi ESLint 9 ndani ya masafa ya peer yanayotumika na plugins. Ukaguzi: 18 → 0. |

Masomo yenye maudhui pekee yanafaulu ukaguzi wa markdown na ukaguzi wa viungo nje ya mtandao:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- masomo madogo ya benki
- masomo ya viendelezi 1–3

Hitilafu mbili za markdown zilirekebishwa:
- Majedwali mawili ya masomo ya benki yalipoteza safu yao yote ya pili kwenye GitHub (MD056).
- Picha sita za skrini za Git-Basics hazikuwa na maandishi ya alt (MD045).

### Amri katika README kwenye Windows, macOS na Linux

| Amri ya README | Tatizo | Hali |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | Haifanyi kazi katika PowerShell na Command Prompt | **Imerekebishwa** (mbadala wa Windows umeongezwa) |
| `9-chat-project`: uanzishaji wa venv | Ilionyesha tu `source ./venv/bin/activate` | **Imerekebishwa**: Bash `source`, PowerShell `Activate.ps1`, Command Prompt `activate.bat` |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Bash pekee | **Imerekebishwa**: PowerShell (`$env:LLM_…`) imeonyeshwa kando ya kila moja, na chaguo la faili ya `.env` |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | Kwenye mifumo mingi ya macOS na Linux, amri ni `python3` | **Imerekebishwa**: `python3 -m venv` au Windows `py -3 -m venv`; `python -m pip` baada ya uanzishaji |

Matriki ya PR huendeshwa kwenye Linux. Uendeshaji kamili wa kila wiki/mwongozo pia husakinisha na kuendesha majaribio ya API ya benki na masomo yaliyoigwa ya 9–10 kwenye Windows na macOS asilia. Hili hujaribu backend, si kila amri ya mfano ya shell au kivinjari kwenye mifumo hiyo ya uendeshaji.

## Usalama

### npm audit (jumla, ya chini / ya wastani / ya juu / muhimu)

Faili zote saba za npm lock zilifanyiwa ukaguzi upya tarehe 2026-12-09 baada ya kuboresha aikoni: **matokeo 0** katika kila moja ya root, kianzilishi cha extension, suluhisho la extension, API ya benki, quiz, mchezo wa kumbukumbu na majaribio. Huu ni ukaguzi wa rejista, si ufikiaji wa arifa binafsi za Dependabot za Microsoft.

| Kifurushi | Kabla | Baada | Maelezo |
|---|---|---|---|
| root (zana za PDF) | 17 (1 / 5 / 11 / 0) | **0** | Kila matokeo yalitokana na docsify-to-pdf 0.0.5 (Puppeteer 1.x) na vitegemezi vyake docsify-cli 4.4.4 na docsify 4, na `npm audit fix` ilizidisha tatizo. docsify-to-pdf ilibadilishwa na `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | ikijumuisha matokeo muhimu katika next |
| `tests` (mpya) | — | **0** | Ukaguzi wa mzunguko wa pili ulipata matokeo 6 (4 / 1 / 1 / 0): alias ya `cdn-docsify-4.13.1` ilileta marked 1.2.9 (ushauri tatu wa ReDoS, k.m. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), na markdownlint-cli2 ilileta katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), ilirekebishwa katika 0.18.2). Tovuti na alias zilibadilishwa kuwa docsify 5.1.0 (marked 18), na ingizo la npm `overrides` hufunga katex kwenye 0.19.1 hadi micromark-extension-math iruhusu. |

### Ruhusa za workflow

| Workflow | Kabla | Baada |
|---|---|---|
| links.yml | kazi `issues: write` | `contents: read` ya kiwango cha juu; kazi `contents: read`, `issues: write` |
| lock.yml | **hakuna kizuizi** (token chaguomsingi ya hazina) | `{}` ya kiwango cha juu; kazi `issues: write` |
| stale.yml | kazi `issues`, `pull-requests: write` | `{}` ya kiwango cha juu; kazi haijabadilika |
| Utekelezaji wa SWA | **hakuna kizuizi** | imeondolewa |
| daily-repo-status | `{}` ya kiwango cha juu; ruhusa za kusoma za wakala; safe outputs `issues: write`; hitimisho `discussions`/`issues`/`pull-requests: write` | workflow iliyozalishwa na chanzo vimeondolewa, pamoja na utegemezi wake wa siri ya Copilot na ruhusa za kuandika |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` kwa paths-filter) |

Hatua nyingine za kuimarisha usalama:
- Hakuna workflow inayohitaji siri kwenye pull request.
- Checkout zote katika workflow zilizobadilishwa zinatumia `persist-credentials: false`.
- Marejeo yote ya action ni SHA kamili.
- `host_permissions` ya extension ya kivinjari ilibadilika kutoka `<all_urls>` hadi `https://api.carbonintensity.org.uk/*` pekee.

### Uadilifu wa Rasilimali Ndogo

Kila `<link>`/`<script>` ya CDN iliyofungwa katika HTML ya Kiingereza sasa ina `integrity` na `crossorigin`.

Tovuti ya docsify hupakia `docsify@5.1.0/dist/docsify.min.js`. `lib/docsify.min.js` ya kifurushi huripoti toleo 4.13.1: ni muundo wa zamani wa v4 ambao bado unajumuisha marked ya zamani, kwa hivyo kubandika 5.1.0 kwa kutumia njia ya `lib/` kungetimiza `npm audit` bila kuondoa msimbo ulio hatarini. Picha za skrini za ukurasa wa nyumbani na somo zenye 4.13.1 na 5.1.0 zinafanana, isipokuwa kwamba docsify 5 haifichi tena mstari wa kwanza wa maudhui chini ya upau wa urambazaji. CSS ya Google Fonts imeachwa bila SRI kimakusudi: hutofautiana kulingana na kivinjari, kwa hivyo hakuna heshi isiyobadilika inayoweza kuendana nayo. Hakuna maktaba zilizostaafishwa zinazopakiwa kutoka kwa CDN.

## Viungo vilivyokufa vilivyopatikana

Faili za Kiingereza pekee. Viungo vya ndani (faili hadi faili): **0 vilivyovunjika**, vimekaguliwa kwa lychee 0.24.2 `--offline` kwa `--include-fragments` kwenye nyaraka.

| Kiungo | Mahali | Hali |
|---|---|---|
| `/translations/<lang>/README` (vipengee 18 vya upau wa urambazaji) | `docs/_navbar.md` | **Imerekebishwa**: kila kipengee kisicho cha Kiingereza kilifungua ukurasa wa 404 wa docsify |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` mistari ya 27, 133 | 404 (GitHub Models imestaafishwa). **Imerekebishwa**: nafasi yake imechukuliwa na usanidi wa Microsoft Foundry na Ollama |
| `https://models.github.ai/inference` | README ya 9-chat (×6), `llm.py`; README ya 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | Huduma ilistaafishwa tarehe 2026-07-30; DNS haitafuti anwani. **Imerekebishwa**: nafasi yake imechukuliwa na `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` mistari ya 412, 420; `solution/src/index.js` mstari wa 37 | DNS haitafuti anwani. Mrithi wake, Electricity Maps, anahitaji mpango unaolipiwa au jaribio la siku 14. **Imerekebishwa**: nafasi yake imechukuliwa na Carbon Intensity API isiyolipishwa |
| `channel9.msdn.com` mfululizo wa JavaScript na Node.js | Faharasa ya kozi | **Imebadilishwa** na vipindi vinavyolingana kwenye Microsoft Learn. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` mstari wa 56 (beji ya Fungua katika VS Code, suala #1587) | Hakuna rekodi ya DNS kutoka kwa runner ya GitHub. **Imerekebishwa**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | somo la 1-1 mstari wa 668 | 404. **Imerekebishwa**: `docs.kde.org/stable_kf6/…` (200; `stable5` pia ni 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | somo la 1-3 mstari wa 78 | 404 kwa sababu ya `/` kabla ya `?`. **Imerekebishwa**: mkwaju wa kufyeka umeondolewa (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` mstari wa 956 | 404. **Imerekebishwa**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` mstari wa 654 | 404 baada ya Nomensa kubadili chapa yake. **Imerekebishwa**: mwongozo wa WebAIM kuhusu muundo wa kisemantiki (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | kazi ya somo la 5-2 | Numbers API hurudisha 404 kwa kila njia; cheti cha Quotable kimeisha muda wake. **Imerekebishwa**: Useless Facts API na DummyJSON Quotes, zote ni za bila malipo na hazihitaji ufunguo (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | somo la 5 (faili 5), `tests/` | Muda uliisha au muunganisho ulirejeshwa katika ukaguzi wa runner mara tatu tarehe 2026-12-09. **Imerekebishwa**: nyaraka rasmi zimejengwa kwenye GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | Kizuizi kilichozalishwa cha "Kozi nyingine" | **Imepunguzwa athari**, haijarekebishwa kwenye chanzo: kiungo cha moja kwa moja kwa [kozi ya IoT](https://github.com/microsoft/IoT-For-Beginners) sasa kinawekwa kabla ya kizuizi hicho. Mmiliki wa njia ya mkato lazima arekebishe uelekezaji upya. |
| `…/stargazers/`, `…/watchers/` | Beji za mzizi | 404 ukiwa umetoka kwenye akaunti. Kiraka hiki ni cha [upstream #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968); kiunganishe kupitia ukaguzi wa kawaida badala ya kuchukua nafasi ya kazi ya mchangiaji. |
| `docs.microsoft.com` | Mtaala wa Kiingereza na mwongozo wa usalama | Marejeleo yamehamishiwa Microsoft Learn, yakiwemo `/training/` na njia za Chromium DevTools. URL za kihistoria katika ripoti hii ni ushahidi, si maagizo kwa wanafunzi. |

Ukaguzi wa kwanza wa runner uliripoti hitilafu 29 katika matukio 1,007. [Ukaguzi wa baada ya #1988](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) uliripoti hitilafu 24 na muda kuisha mara moja. [Ukaguzi wa kwanza wa urekebishaji](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) uliripoti hitilafu 22 na muda kuisha mara moja katika matukio 1,054; hakuna URL za Microsoft Learn zilizohamishwa zilizojitokeza kwenye hitilafu zake. [Ukaguzi uliofuata](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) ulipungua hadi hitilafu 16 na hakuna muda ulioisha baada ya kuweka viungo vya moja kwa moja vya upakuaji wa Node.js, kikagua cha IBM na miongozo ya MDN. Pia uligundua 404 kwenye ukurasa mbadala wa historia ya CERN, ambao baadaye ulibadilishwa na makala ya MDN kuhusu chimbuko la Wavuti.

Kwenye fork ambazo zimezima masuala, mtiririko wa kazi huruka uundaji wa masuala, huchapisha matokeo yake kwenye muhtasari, na hushindwa ikiwa bado kuna viungo ambavyo havijatatuliwa. Hakuna orodha ya ruhusa iliyoongezwa kwa 403 au 429. Marejeleo yaliyosalia ya wahusika wengine, pensi zinazoingiliana na vitufe vya kusambaza kwenye Azure vimeachwa: kukataliwa kwa kiotomatiki si uthibitisho kwamba havifanyi kazi kwa mwanafunzi, wala kwamba vinafanya kazi.

## Hatua zilizochukuliwa kuhusu matokeo 16 ya uthibitishaji

**11 yamerekebishwa, 4 yamepunguzwa athari, 1 linahitaji msimamizi wa hazina.** “Yamerekebishwa” inamaanisha kasoro iliyoripotiwa imerekebishwa kwenye tawi hili. “Yamepunguzwa athari” inamaanisha wanafunzi wana njia iliyojaribiwa ya kuendelea, lakini huduma ya msingi au kizuizi cha utegemezi bado kipo. Nambari hizi zinahusu matokeo 16 ya awali, si idadi ya masuala ya GitHub au idadi ya viungo vya nje.

| # | Kilichopatikana | Hali | Mabadiliko na ushahidi |
|---|---|---|---|
| 1 | Gharama ya mtoa huduma wa modeli na maunzi | Imepunguzwa athari | [Zoezi la mwangwi wa ndani](10-ai-framework-project/solution/README.md#practice-without-a-model) halihitaji akaunti wala upakuaji wa modeli. Linafanyia mazoezi ujumbe, si uzalishaji halisi wa lugha. Miradi yote miwili bado inatumia Foundry na Ollama; seti ya majaribio ya kuiga matokeo inashughulikia miito ya zana bila kumtoza mtu yeyote. |
| 2 | Data ya kaboni inahusu Uingereza Kuu pekee | Imepunguzwa athari | [Muhtasari wa kiendelezi](5-browser-extension/README.md) sasa unatofautisha utoaji wa hewa ukaa unaotabiriwa na matumizi ya kaya. Wanafunzi popote pale wanaweza kulinganisha `SW1A` na `RG41` bila kutoa anwani au kulipia ufunguo. Hakuna dai kwamba data inapatikana duniani kote. |
| 3 | Maelekezo ya mradi hayapo au hayalingani | Imerekebishwa | Suluhisho la AI sasa linaendesha hati halisi; mwongozo wa kumbukumbu unaeleza ubao; mwongozo wa kuandika kwa kasi unatumia `index.js` na `index.css` za suluhisho. Miongozo ya mchezo wa angani ilirekebishwa kwenye #1989. |
| 4 | PDF iliyochapishwa ina tarehe ya 2021 | Imerekebishwa | [PDF iliyowasilishwa](../../pdf/readme.pdf) imebadilishwa: masomo msingi 24, kurasa 449. Chromium ilithibitisha vielelezo vyote 44 vya ndani; vijionyeshi 13 vya mbali vilibadilishwa kuwa viungo vya video vinavyofunguka na kueleza maudhui. CI huunda kifaa kipya kinachoweza kupakuliwa na hushindwa ikiwa picha hazipo. |
| 5 | Usanidi wa Python na tofauti za mifumo ya uendeshaji | Imerekebishwa | Toleo la chini kabisa la Python 3.12, vizindua vinavyotegemea jukwaa na uanzishaji vimeongezwa. CI asilia husakinisha na kujaribu API ya benki na miradi miwili ya Python bila kutumia ufunguo halisi. |
| 6 | Vidhibiti vya benki visivyofanya kazi na sarafu inayopotosha | Imerekebishwa | Kigeuzi kisichotumika kimeondolewa; rangi bado hufuata mapendeleo ya mfumo. Dashibodi huonyesha mtumiaji halisi wa akaunti na kuweka lebo Amount bila kudhania sarafu. Jaribio la kivinjari huingia na kuonyesha upya dashibodi. |
| 7 | Uboreshaji mkubwa wa Font Awesome | Imerekebishwa | Kurasa saba za mwanzo za HTML za Kiingereza pamoja na kazi ya wasifu vinatumia CSS/SRI ileile ya 7.3.1. Majina yote 62 ya madarasa ya ikoni yaliyorejelewa yapo kwenye laha ya mitindo iliyobandikwa. Jaribio la turubai linahitaji uso thabiti wa v7 unaolingana, si glyph ya akiba tu. |
| 8 | Kiajemi hakipo, kifurushi cha jaribio hupakiwa mapema na hali haifanyi kazi | Imerekebishwa | Lugha zote 16 hupakiwa zinapohitajika. Jaribio la Kiajemi hukagua swali halisi, mwelekeo wa RTL na ombi moja la lugha. Ukubwa wa ingizo umepungua kutoka 777.21 hadi 95.29 kB; kipande kikubwa zaidi cha lugha kilikuwa 74.06 kB. |
| 9 | Onyo la mzizi la Next, mwongozo uliozalishwa na wenzao wa ESLint | Imepunguzwa athari | Mchezo sasa una mzizi uliobainishwa wazi, hauna fonti ya mtandaoni wakati wa ujenzi, na hauna `AGENTS.md` inayozalishwa wakati wa uzinduzi halisi wa `next dev`. Endelea kutumia ESLint 9 hadi `eslint-plugin-react`, `eslint-plugin-import` na `eslint-plugin-jsx-a11y` zitangaze kuwa zinaunga mkono ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 na vikoa vya zamani vya Microsoft Docs | Imerekebishwa | Marejeleo mawili ya Channel 9 na viungo vya kikoa cha zamani kwenye faili za kozi za Kiingereza vimebadilishwa. Tazama [viungo vilivyokufa na ukaguzi wa nje uliosalia](#dead-links-found); vizuizi vya HTTP havijahesabiwa kama mafanikio yaliyothibitishwa. |
| 11 | Mtafsiri anaweza kuzalisha upya ruwaza sparse zisizo na alama za nanga | Imepunguzwa athari | Data ya jaribio inaishi kwenye `locales/`: ruwaza sparse zilizozalishwa na zenye alama za nanga huihifadhi. CI huondoa njia zilizozalishwa pekee na bado huchagua mabadiliko ya data ya jaribio. Hakuna kizuizi kilichozalishwa wala tafsiri iliyohaririwa. |
| 12 | Hitilafu za fometa ya benki | Imerekebishwa | Faili mbili za API zilizokuwa na hitilafu zimeumbizwa. `npm run lint` sasa hukagua ESLint na Prettier kwenye CI. |
| 13 | Hati ya majaribio ya kiendelezi hushindwa kila wakati | Imerekebishwa | Kishikilia nafasi kimeondolewa kwenye vifurushi vyote viwili. Muhtasari unaunganisha kwenye majaribio halisi ya kidirisha ibukizi cha Chromium kilichofunguliwa kutoka kwenye kifurushi na kueleza mahitaji ya ujenzi. |
| 14 | Seva ya zamani ya usanidi wa benki | Imerekebishwa | Miongozo yote miwili inatumia `http-server` pamoja na urejeshaji wa ukurasa mmoja. Jaribio la suluhisho linatumia chaguo hizohizo na kuthibitisha kuwa `/dashboard` hudumu baada ya kuonyesha upya. |
| 15 | Sheria za vichwa vya habari zimezimwa | Imerekebishwa | MD001 na MD023 zimewashwa na faili sita zilizoripotiwa zimesahihishwa. Faili zote 98 za Markdown za Kiingereza zinazofuatiliwa zinapita sheria zilizopanuliwa. |
| 16 | Mipangilio ya upstream na ukaguzi wa viungo wa mikono | **Hatua ya msimamizi** | Mtiririko wa kazi wa nje uliendeshwa. PR zote sasa huripoti `CI summary`, hata kama hakuna somo lililobadilika. Msimamizi wa Microsoft lazima athibitishe ukaguzi unaohitajika na mipangilio ya arifa za Dependabot na masasisho ya usalama. Miisho ya ulinzi na arifa ilirejesha HTTP 403; hakuna mpangilio uliobadilishwa na hakuna dai la kufungwa kwa arifa linalotolewa. |

### Dokezo kwa wachangiaji wanaotumia act

act v0.2.99 ina matatizo matatu na mitiririko hii ya kazi. Hakuna kati ya matatizo hayo yanayotokea kwenye runners za GitHub.

- `actions/upload-artifact` v7 hushindwa dhidi ya seva ya act ya vifaa vya matokeo (sehemu ya `mime_type` isiyojulikana; `sig` isiyojazwa kwa sufuri). Suluhisho ni kiraka cha mistari miwili kwa act, ambacho bado hakijaingia upstream.
- Katika hali ya mwenyeji (`-P ubuntu-latest=-self-hosted`), kazi za matriki za mtiririko wa kazi unaoweza kutumika tena huendeshwa kwa wakati mmoja hata ikiwa kuna `--concurrent-jobs 1`, kwa hivyo `playwright install --with-deps` zinaweza kugongana kwenye kufuli ya apt. Endesha somo moja kwa kila uendeshaji wa act ukitumia `--input lessons=<id>`.
- act haiendeshi kazi yenye `if: always()` baada ya kazi ya `needs` kushindwa, kwa hivyo muhtasari wa CI huonekana tu kwa uendeshaji uliofanikiwa. Kwenye GitHub huendeshwa kila wakati.

## Awamu ya pili: hatari kuu

Baada ya ripoti ya kwanza, masuala matano ya wazi yaliyokuwa na hatari kubwa zaidi yalirekebishwa kwenye tawi hilohilo.

| Hatari | Kilichobadilika | Kilichokagua |
|---|---|---|
| GitHub Models, iliyotumiwa na masomo ya 9 na 10, ilistaafishwa tarehe 2026-07-30 | `llm.py` na hati tatu za somo la 10 husoma `LLM_BASE_URL`, `LLM_API_KEY` na `LLM_MODEL` na huonyesha ujumbe ulio wazi ikiwa mojawapo haipo. `call_llm` ya somo la 9 hutuma `temperature`, `max_tokens` na `top_p` tu ikiwa zimewekwa, kwa sababu modeli za reasoning huzikataa. README zinabadilisha hatua za tokeni na uwanja wa majaribio kwa usanidi wa Microsoft Foundry na Ollama, kwa bash na PowerShell. `.gitignore` ya mzizi hupuuza `.env`. | Majaribio 11 ya pytest yenye seva ya ndani bandia ya OpenAI; majaribio 4 ya moja kwa moja kwenye uendeshaji wa kila wiki na wa mikono |
| API ya CO2 Signal iliyotumiwa na somo la 5 haipo tena | Kiendelezi kinaita [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) isiyolipishwa kwa kutumia `fetch`, kwa hivyo hakuna ufunguo wa API wala axios. Dirisha ibukizi linaomba eneo moja la msimbo wa posta la Uingereza, linalohifadhiwa kama `regionName`. `host_permissions` inahusu host hiyo pekee. Masomo ya 1–3 na README za muhtasari, mwanzo na suluhisho zinalingana na msimbo, na picha mbili za skrini za dirisha ibukizi zilitengenezwa upya. | Majaribio 2 ya kivinjari yaliyoigwa, pamoja na jaribio la `@live` dhidi ya API halisi katika utekelezaji wa kila wiki na wa mikono. Utekelezaji wa kwanza wa moja kwa moja haukufaulu: `SW1` ya mfano katika nyaraka inakataliwa na API ya moja kwa moja. Uchunguzi kutoka kwa runner ya GitHub ulionyesha kuwa `SW1A`, `RG41`, `TF8` na maeneo mengine 19 yanafanya kazi, lakini `SW1` na `BT1` ya Ireland Kaskazini hayafanyi kazi, kwa hivyo masomo yalibadilishwa kutumia `SW1A` na mock hutumia jibu halisi |
| "Nakili bila tafsiri" iliruka data ya maswali | `quiz-app/src/assets/translations/` ilipewa jina jipya kuwa `locales/`, kwa hivyo mifumo ya anchored na isiyo-anchored ya mtafsiri huihifadhi. Isipokuwa la njia ya CI kwa folda ya zamani liliondolewa. | Nakala ya sparse yenye `'/*' '!translations' '!translated_images'` huhifadhi faili zote 17 za data ya maswali, na quiz-app hujengwa humo; jaribio la quiz-app 7/7 |
| Suluhisho la benki halikulingana na masomo ya 2–4 | Suluhisho huita API ya benki tena, kama masomo yanavyofundisha, na huhifadhi `savedAccount` pekee ndani ya `localStorage`. Fomu za kuingia na kujisajili ziliunganishwa mara mbili, kwa hivyo kila uwasilishaji ulituma maombi mawili; sasa hutuma mara moja. Ikoni ya Pro isiyoonekana iliondolewa. | Jaribio la benki 4/4: data inafika kwenye API, akaunti ya mfano ya `test` inaingia, watumiaji wasiojulikana huona hitilafu ya API |
| Zana za PDF za mzizi wa mradi zilikuwa na matokeo 17 ya npm audit | `docsify-to-pdf` na `docsifytopdf.js` zilibadilishwa na `scripts/build-pdf.mjs` (yenye alama + Playwright), kwa kutumia amri ileile ya `npm run convert`. CI ya masomo huunda PDF katika kazi ya docsify. | `npm audit` ya mzizi wa mradi: 0. Utekelezaji wa ndani: masomo 24, kurasa 449, picha 57 zilizopachikwa |

## Mabadiliko yaliyofanywa katika tawi

| Mabadiliko | Maelezo |
|---|---|
| `15a179b9` fix(docsify) | usanidi wa tovuti, hali ya viwango, docsify iliyowekwa toleo |
| `da4d9c57` fix(4-typing-game) | markup iliyorudiwa, kucheza tena |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, vitegemezi, matoleo ya injini |
| `68100be0` fix(6-space-game) | hati ya somo la 2, SRI ya Font Awesome, vipengee vilivyokosekana |
| `a0ee0f7d` fix(7-bank-project) | faili ya lock ya API, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | usajili katika programu ya suluhisho |
| `0bd07c01` fix(9-chat-project) | `python api.py`, URL ya frontend |
| `b458db92` fix(quiz-app) | akiba ya locale na data |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | mwongozo wa tafsiri, mtiririko wa kazi wa mfano |
| `e48b21e8` fix(memory-game) | mibofyo ya jozi zinazolingana |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | faili ya lock |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | navbar |
| `fefd3870` fix(docs) | majedwali ya benki, maandishi mbadala |
| `8dab9d74` test | mfumo wa majaribio wa Playwright na pytest |
| `1b39c04e` ci | CI ya masomo |
| `528828cb` ci | mitiririko ya kazi iliyopo |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI na majaribio |
| `da0cb08b` fix(readme) | mifumo ya sparse-checkout |
| `f0608119` ci(quiz-app) | endesha CI data ya maswali inapobadilika |
| `c901322e` docs(3-terrarium) | amri ya Windows |
| `98bdebb7` docs | ripoti ya uthibitishaji |
| `0aa2734b` ci(daily-repo-status) | ondoa mtiririko wa kazi wa kuripoti kila siku ulioharibika na chanzo chake |
| `5890587b` fix(9-chat-project) | Microsoft Foundry au Ollama badala ya GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | mipangilio ya `LLM_*` |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tests) | majaribio ya kivinjari ya `@live` katika utekelezaji wa kila wiki na wa mikono |
| `682af5cc` fix(quiz-app) | data ya maswali katika `locales/` |
| `6b61167b` fix(7-bank-project) | suluhisho hutumia API ya benki |
| `d37ddec2` chore(root) | hati ya PDF inachukua nafasi ya docsify-to-pdf |
| `31a8fc33` docs | sasisho la ripoti kwa awamu ya pili |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, eneo linalokubaliwa na API ya moja kwa moja |
| `c9d339b6` docs | utekelezaji wa mwisho na ugunduzi wa SW1A |
| `eab976ff` unganisha | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | ruhusu kifurushi cha mwanzo kilicho tupu, Node 26 |
| `141460f1` docs | marekebisho ya uthibitishaji wa ujenzi wa mtaala |
| (awamu ya usalama) fix(docsify-site) | ujenzi wa docsify 5.1.0 `dist/` na override ya katex husafisha ukaguzi wa `tests/` |
| (awamu ya usalama) fix(docs) | viungo vya Kiingereza visivyofanya kazi vilivyopatikana na ukaguzi wa viungo wa runner, ikijumuisha beji ya VS Code (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->