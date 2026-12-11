# Kiendelezi cha Kivinjari cha Carbon Trigger: Msimbo Uliokamilika

Kiendelezi hiki hutumia [API ya Bure ya Carbon Intensity](https://carbon-intensity.github.io/api-definitions/) kuonyesha utabiri wa kiwango cha kaboni cha umeme katika eneo la msimbo wa posta nchini Britania Kuu. Kipimo cha gramu za CO₂ kwa kila kilowati-saa hukadiria uzalishaji unaotokana na kuzalisha kitengo kimoja cha umeme. Hiki si kipimo cha matumizi ya umeme ya kaya yako.

![kiendelezi kilichokamilika kikionyesha data ya kaboni ya London (SW1A)](../../../../translated_images/sw/2.1dae52ff08042246.webp)

## Kuanza

Sakinisha [Node.js na npm](https://nodejs.org/en/download), kisha fungua terminali katika folda hii.

Sakinisha vifurushi vyote vinavyohitajika:

```
npm ci
```

Jenga kiendelezi ukitumia webpack

```
npm run build
```

Katika Edge, fungua paneli ya Viendelezi, washa **Hali ya msanidi programu**, chagua **Pakia kisichofungashwa**, na uchague folda ya `dist`. Fungua kidukizo na uweke eneo la msimbo wa posta kama vile `SW1A`, `RG41` au `TF8`. API haihitaji ufunguo wala kujisajili. Inatumika nchini Britania Kuu pekee, kwa hivyo ikiwa unaishi kwingineko, jaribu mojawapo ya mifano hii.

![kusakinisha](../../../../translated_images/sw/install-on-edge.78634f02842c4828.webp)

Kidukizo huonyesha eneo, utabiri wa kiwango cha kaboni, na asilimia ya umeme unaozalishwa kutokana na gesi na makaa ya mawe. Nukta yenye rangi kwenye aikoni huwakilisha kiwango cha kaboni. Wazo la nukta lilitokana na [kiendelezi cha Energy Lollipop](https://energylollipop.com/) cha uzalishaji wa hewa chafuzi za California.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->