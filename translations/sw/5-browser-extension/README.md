# Kuunda kiendelezi cha kivinjari

Kuunda viendelezi vya kivinjari ni njia ya kufurahisha na ya kuvutia ya kufikiria kuhusu utendaji wa programu zako huku ukiunda aina tofauti ya rasilimali ya wavuti. Moduli hii inajumuisha masomo kuhusu jinsi vivinjari hufanya kazi na jinsi ya kusambaza kiendelezi cha kivinjari, jinsi ya kuunda fomu, kuita API na kutumia hifadhi ya ndani, na jinsi ya kupima utendaji wa tovuti yako na kuuboresha.

Utaunda kiendelezi cha kivinjari  kinachofanya kazi kwenye Edge, Chrome na Firefox. Kiendelezi hiki, ambacho ni kama tovuti ndogo iliyoundwa kwa ajili ya kazi mahususi sana, hukagua [API ya Ukali wa Kaboni](https://carbon-intensity.github.io/api-definitions/) isiyolipishwa ili kupata ukali wa kaboni wa eneo na mchanganyiko wa uzalishaji wa umeme, kisha hutoa kipimo cha alama ya kaboni ya eneo hilo. API hii inaendeshwa na Great Britain's National Energy System Operator (NESO), haihitaji ufunguo wa API wala kujisajili, na inahusu maeneo ya Great Britain.

Weka wilaya ya msimbo wa posta kama vile `SW1A` ili kuona makadirio ya hewa chafu yanayotokana na kuzalisha kilowati-saa moja ya umeme katika eneo hilo. Hiki si kipimo cha matumizi ya kaya yako. Ukiishi nje ya Great Britain, bado unaweza kufanya zoezi zima: linganisha `SW1A` na `RG41`. Vyote ni mifano ya umma; huhitaji kuweka anwani yako mwenyewe.

## Mada

1. [Kuhusu kivinjari](1-about-browsers/README.md)
2. [Fomu na hifadhi ya ndani](2-forms-browsers-local-storage/README.md)
3. [Kazi za usuli na utendaji](3-background-tasks-and-performance/README.md)

## Jaribu kiendelezi kilichokamilika

![kiendelezi kilichokamilika kinachoonyesha data ya kaboni ya London (SW1A)](../../../translated_images/sw/2.1dae52ff08042246.webp)

Fuata [mwongozo wa kiendelezi kilichokamilika](./solution/README.md) ili kukipakia kwenye kivinjari chako. Ili kuendesha ukaguzi wa kiotomatiki wa dirisha ibukizi, tengeneza toleo la kuanzia na suluhisho, kisha fuata [maelekezo ya usanidi wa majaribio](../tests/README.md) na uendeshe `npx playwright test specs/05-browser-extension.spec.ts` kutoka `tests/`.

## Shukrani

Wazo la kichochezi hiki cha kaboni cha wavuti lilitolewa na Asim Hussain, kiongozi wa timu ya Green Cloud Advocacy ya Microsoft na mwandishi wa [Kanuni za Kijani](https://principles.green/). Hapo awali lilikuwa [mradi wa tovuti](https://github.com/jlooper/green).

Muundo wa kiendelezi cha kivinjari uliathiriwa na [kiendelezi cha COVID cha Adebola Adeniran](https://github.com/onedebos/covtension).

Dhana ya mfumo wa aikoni ya 'nukta' ilipendekezwa kutokana na muundo wa aikoni wa kiendelezi cha kivinjari cha [Energy Lollipop](https://energylollipop.com/) kinachohusu hewa chafu ya California.

Masomo haya yaliandikwa kwa ♥️ na [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->