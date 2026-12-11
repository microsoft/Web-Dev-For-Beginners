# Programu ya benki

> Suluhisho la mfano la mradi wa programu ya benki, lililoundwa kwa kutumia HTML5, CSS na JavaScript za kawaida (hakuna mifumo au maktaba iliyotumika).

## Kuendesha programu

Kwanza hakikisha unaendesha [seva ya API](../api/README.md).

Tumia seva ya wavuti inayotuma njia zisizojulikana kwa `index.html`. Tayari una [Node.js](https://nodejs.org) baada ya kuanzisha API:

1. Fungua terminali ya pili katika `7-bank-project/solution`.
2. Endesha `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Ikiwa npm itakuuliza usakinishe `http-server`, thibitisha. Proksi hutuma njia zisizojulikana kurudi kwenye ukurasa wa mwanzo ili kuonyesha upya `/dashboard` kupakie programu.
3. Fungua `http://localhost:3000` kwenye kivinjari chako. Dashibodi huonyesha jina la akaunti na kupanga kiasi kwa kutumia sarafu ya akaunti. Rangi zake hufuata mpangilio wa mwanga au giza wa kifaa chako.

Ili kuijaribu mara moja, ingia ukitumia akaunti ya mfano `test`. Akaunti unazosajili huhifadhiwa na API, kwenye kumbukumbu, kwa hiyo hupotea unaposimamisha seva ya API. Programu huhifadhi akaunti iliyoingia tu katika `localStorage` ya kivinjari chako, kama ilivyo katika [somo la usimamizi wa hali](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->