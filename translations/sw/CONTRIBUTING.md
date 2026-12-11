# Kuchangia

Mradi huu unakaribisha michango na mapendekezo. Michango mingi inakuhitaji
ukubali Mkataba wa Leseni ya Wachangiaji (CLA) unaothibitisha kuwa una haki ya
kutupatia, na kwa hakika unatupatia, haki za kutumia mchango wako. Kwa maelezo zaidi, tembelea
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

Unapotuma ombi la kuvuta (pull request), CLA-bot itabaini kiotomatiki kama unahitaji
kutoa CLA na kuweka lebo au maoni yanayofaa kwenye PR. Fuata tu
maagizo yaliyotolewa na roboti. Utahitaji kufanya hivi mara moja tu kwa hazina zote zinazotumia CLA yetu. Tafadhali jaribu pia kutueleza kwa nini ulifanya mabadiliko hayo ili tuelewe ombi lako vizuri zaidi.

Mradi huu umepitisha [Kanuni za Maadili za Microsoft Open Source](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
Kwa maelezo zaidi, angalia [Maswali Yanayoulizwa Mara kwa Mara kuhusu Kanuni za Maadili](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
au wasiliana na [opencode@microsoft.com](mailto:opencode@microsoft.com) ukiwa na maswali au maoni mengine yoyote.

## CI na majaribio

Kila somo lina ukaguzi wa kiotomatiki katika [mtiririko wa kazi wa CI wa Somo](../../.github/workflows/lesson-ci.yml). Masomo yenye maudhui pekee hupitia ukaguzi wa sintaksia ya Markdown na viungo vya ndani. Miradi inayoweza kuendeshwa pia hupitia hatua za usakinishaji, ujenzi na majaribio zinazohusika: Chromium kwa mwingiliano wa kivinjari, pytest kwa mifano ya Python, na majaribio ya API kwa benki. Uendeshaji wa kila wiki hujaribu kila somo. Ukaguzi wa **muhtasari wa CI** huonyesha matokeo kwa kila somo.

- Majaribio yako katika [`tests/`](./tests/README.md), si kwenye folda za masomo, ili msimbo ambao wanafunzi hufungua ubaki rahisi.
- Ili kuyaendesha kwenye kompyuta yako, fuata [Endesha majaribio kwenye kompyuta yako](./tests/README.md#run-the-tests-on-your-computer).
- Ukiongeza somo au mradi unaoweza kuendeshwa, fuata [Ongeza jaribio la somo jipya](./tests/README.md#add-a-test-for-a-new-lesson).
- Ombi la kuvuta halihitaji kamwe siri. Majaribio yanayopiga simu kwa LLM halisi huendeshwa tu wakati wa uendeshaji wa kila wiki au wa mikono.
- Viungo vya nje hukaguliwa kila wiki na [mtiririko wa kazi wa Viungo](../../.github/workflows/links.yml), ambao hufungua suala linaloorodhesha viungo vilivyovunjika.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->