# Kufanya kazi kwenye ukuzaji wa wavuti kwa wanaoanza

Anza na [orodha ya kozi](./README.md) na [miongozo ya kuchangia](./CONTRIBUTING.md). Masomo 24 ya msingi yamepangwa katika [upau wa pembeni](./docs/_sidebar.md). Kihariri cha msimbo, miradi ya AI, programu ya chemsha bongo na mchezo wa kumbukumbu vina sehemu zake za kuanzia. Kila mradi unajitegemea: `npm ci` ya msingi husakinisha zana za PDF, si kila mfano.

## Hariri chanzo kinachotumiwa na wanafunzi

- Fanyia kazi tawi. Soma somo, zoezi lake na faili zinazolingana za mwanzo na suluhisho kabla ya kubadilisha maelekezo. Hakikisha amri, majina ya faili, sampuli za msimbo na kile anachokiona mwanafunzi vinalingana.
- Masomo ya HTML, CSS na JavaScript yawe bila mifumo ya programu. Folda ya `your-work/` huenda ikaachwa bila kukamilika kwa makusudi; usiibadilishe na suluhisho. Weka zana za majaribio katika [`tests/`](./tests/README.md).
- Hariri chanzo cha Kiingereza, **si** `translations/`, `translation/`, `translated_images/` zinazozalishwa au sehemu za Co-op Translator zilizo na alama. Data ya chemsha bongo ni tofauti: [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) ina ingizo za programu na lazima iendelee kupatikana katika nakala inayotumia Kiingereza pekee.
- Tumia viungo vya njia linganishi vinavyoelekeza kwenye README au rasilimali halisi ya somo (zingatia herufi kubwa na ndogo). Weka maelezo mbadala kwa picha. Kagua mfano ulio ndani ya uzio katika muktadha unaokusudiwa; ikiwa unapaswa kuwekwa ndani ya chaguo za kukokotoa au darasa, sema hivyo.
- Usiwahi kuweka kitambulisho cha ufikiaji kwenye commit. Tumia [seva ya echo ya ndani](./10-ai-framework-project/solution/README.md#practice-without-a-model) kwa mazoezi na majaribio; miito ya moja kwa moja ni ya hiari. Usifichue hadharani seva ya ukuzaji ya mwanafunzi inayotumia kitambulisho chake cha ufikiaji.

## Endesha mradi husika

Tumia toleo kuu la Node lililo katika [kontena la ukuzaji](../../.devcontainer/devcontainer.json) na endesha `npm ci` katika mradi unaomiliki faili ya lock. Usifute faili za lock ili kurekebisha usakinishaji. Tazama maelekezo yaliyounganishwa kwa mahitaji ya awali na hatua za kuendesha kwa mara ya kwanza.

| Mradi | Mahali pa kuanzia |
| --- | --- |
| Tovuti ya Docsify | Toa huduma kutoka kwenye mzizi wa hifadhi, si `docs/`. Kwa mfano, endesha `python -m http.server 3000 --bind 127.0.0.1` na ufungue `http://127.0.0.1:3000/`. |
| Terrarium na mchezo wa kuandika kwa kugusa | Fungua `index.html` ya suluhisho kwa kutumia seva tuli kama vile VS Code Live Server. Hakuna usakinishaji wa kifurushi au ujenzi unaohitajika. |
| Mchezo wa Angani | Katika [`6-space-game/solution`](./6-space-game/solution/README.md), endesha `npm start`. Masomo mahususi pia yana folda zake za mwanzo na suluhisho. |
| Kiendelezi cha kivinjari | Katika [`5-browser-extension/solution`](./5-browser-extension/solution/README.md), endesha `npm ci` na `npm run build`. Pakia `dist/` bila kuifungua kwenye modi ya msanidi programu. Jenga `start/` kando unapokagua faili ya mwanzo. |
| Benki | Anzisha [API](./7-bank-project/api/README.md) na utoe huduma kwa [kiolesura cha mbele](./7-bank-project/solution/README.md) katika terminal ya pili. Endesha `npm test` katika `7-bank-project/api`. |
| Chemsha bongo na mchezo wa kumbukumbu | Katika [`quiz-app`](./quiz-app/README.md) au [`memory-game`](./memory-game/README.md), endesha `npm ci`, kisha `npm run dev`. Vyote vina ujenzi wa uzalishaji (`npm run build`). |
| Miradi ya AI | Tumia [seva ya nyuma na kiolesura cha mbele cha gumzo](./9-chat-project/solution/README.md) au [suluhisho la mfumo wa AI](./10-ai-framework-project/solution/README.md). Weka `LLM_BASE_URL`, `LLM_MODEL` na `LLM_API_KEY` kwa mtoa huduma aliyechaguliwa pekee. |

## Kabla ya kufungua ombi la kuunganisha mabadiliko

Fuata [maelekezo ya majaribio ya ndani](./tests/README.md) ya sehemu iliyoathiriwa. [`tests/lessons.json`](../../tests/lessons.json) hufafanua ni faili zipi zinazoanzisha kila somo na ukaguzi upi unatumika. Masomo yanayohusu maudhui pekee hukaguliwa kwa lint ya Markdown na ukaguzi wa viungo vya ndani; sehemu zinazoweza kuendeshwa pia hupitia ujenzi na majaribio yanayohusika. Tumia vipimo vilivyopo vya sehemu hiyo unapobadilisha tabia yake.

Kwa somo jipya, sasisha viungo vya kozi, manifesti ya majaribio na vichujio vya mtiririko wa kazi kama ilivyoelezwa katika [Ongeza jaribio la somo jipya](./tests/README.md#add-a-test-for-a-new-lesson). [Ukaguzi wa viungo wa kila wiki](../../.github/workflows/links.yml) pia hutembelea tovuti za nje; ombi lililozuiwa si uthibitisho kwamba ukurasa umeondolewa. Rekodi mabadiliko yanayoonekana kwa wanafunzi katika [rekodi ya mabadiliko](./CHANGELOG.md). Eleza kilichobadilika na ulichothibitisha katika PR.

Unaposasisha PDF ya kozi iliyochapishwa, endesha `npm run convert` kutoka kwenye mzizi baada ya kusakinisha vitegemezi vyake na Chromium ya Playwright. Weka `pdf/readme.pdf` kwenye commit pamoja na mabadiliko yanayolingana ya somo. Jenereta hushindwa ikiwa kielelezo kinakosekana; vijipicha vya video vilivyounganishwa huchapishwa kama viungo vya video. Eleza kilichobadilika na ulichothibitisha katika PR.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->