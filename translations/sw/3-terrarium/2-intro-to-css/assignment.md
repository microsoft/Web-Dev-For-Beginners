# Kazi ya Kuboresha Upya CSS

## Lengo

Badilisha mradi wako wa terrarium utumie mbinu za kisasa za mpangilio wa CSS! Rekebisha mbinu ya sasa ya kuweka vipengele katika nafasi kamili ili kutumia **Flexbox** au **CSS Grid** kwa muundo unaoweza kudumishwa na unaojirekebisha kwa ukubwa wa skrini. Kazi hii inakupa changamoto ya kutumia viwango vya kisasa vya CSS huku ukidumisha mvuto wa kuona wa terrarium yako.

Kuelewa wakati na jinsi ya kutumia mbinu tofauti za mpangilio ni ujuzi muhimu kwa uundaji wa kisasa wa wavuti. Zoezi hili linaunganisha mbinu za jadi za uwekaji nafasi na mifumo ya kisasa ya mpangilio wa CSS.

## Maelekezo ya Kazi

### Awamu ya 1: Uchambuzi na Upangaji
1. **Kagua msimbo wako wa sasa wa terrarium** - Tambua vipengele vinavyotumia uwekaji nafasi kamili kwa sasa
2. **Chagua mbinu yako ya mpangilio** - Amua kama Flexbox au CSS Grid inafaa zaidi kwa malengo yako ya muundo
3. **Chora muundo wako mpya wa mpangilio** - Panga jinsi vyombo na vipengele vya mimea vitakavyopangwa

### Awamu ya 2: Utekelezaji
1. **Unda toleo jipya** la mradi wako wa terrarium katika folda tofauti
2. **Sasisha muundo wa HTML** inavyohitajika ili kusaidia mbinu ya mpangilio uliyochagua
3. **Rekebisha CSS** ili itumie Flexbox au CSS Grid badala ya uwekaji nafasi kamili
4. **Dumisha mwonekano thabiti** - Hakikisha mimea yako na chupa ya terrarium vinaonekana katika nafasi zilezile
5. **Tekeleza tabia ya kujirekebisha** - Mpangilio wako unapaswa kujirekebisha vizuri kwa ukubwa tofauti wa skrini

### Awamu ya 3: Majaribio na Nyaraka
1. **Majaribio katika vivinjari mbalimbali** - Thibitisha kuwa muundo wako unafanya kazi katika Chrome, Firefox, Edge, na Safari
2. **Majaribio ya kujirekebisha** - Kagua mpangilio wako kwenye skrini za simu, kompyuta kibao, na kompyuta za mezani
3. **Nyaraka** - Ongeza maoni kwenye CSS yako yanayoeleza uchaguzi wako wa mpangilio
4. **Picha za skrini** - Piga picha za terrarium yako katika vivinjari na ukubwa tofauti wa skrini

## Mahitaji ya Kiufundi

### Utekelezaji wa Mpangilio
- **Chagua MOJA**: Tekeleza Flexbox AU CSS Grid (si zote mbili kwa vipengele vilevile)
- **Muundo unaojirekebisha**: Tumia vipimo vya uwiano (`rem`, `em`, `%`, `vw`, `vh`) badala ya pikseli zisizobadilika
- **Ufikivu**: Dumisha muundo sahihi wa HTML wa kisemantiki na maandishi mbadala
- **Ubora wa Msimbo**: Tumia kanuni thabiti za kutaja majina na panga CSS kwa mantiki

### Vipengele vya Kisasa vya CSS vya Kujumuisha
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### Mahitaji ya Usaidizi wa Vivinjari
- **Chrome/Edge**: Matoleo 2 ya hivi karibuni
- **Firefox**: Matoleo 2 ya hivi karibuni  
- **Safari**: Matoleo 2 ya hivi karibuni
- **Vivinjari vya simu**: iOS Safari, Chrome Mobile

## Vitu vya Kuwasilisha

1. **Faili ya HTML iliyosasishwa** yenye muundo bora wa kisemantiki
2. **Faili ya CSS iliyorekebishwa** inayotumia mbinu za kisasa za mpangilio
3. **Mkusanyiko wa picha za skrini** unaoonyesha uoanifu katika vivinjari mbalimbali:
   - Mwonekano wa kompyuta ya mezani (1920x1080)
   - Mwonekano wa kompyuta kibao (768x1024) 
   - Mwonekano wa simu (375x667)
   - Angalau vivinjari 2 tofauti
4. **Faili ya README.md** inayoeleza:
   - Chaguo lako la mpangilio (Flexbox dhidi ya Grid) na sababu zake
   - Changamoto ulizokumbana nazo wakati wa kurekebisha upya
   - Maelezo kuhusu uoanifu wa vivinjari
   - Maelekezo ya kuendesha msimbo wako

## Rubriki ya Tathmini

| Vigezo | Bora Sana (4) | Hodari (3) | Inakua (2) | Mwanzo (1) |
|----------|---------------|----------------|---------------|---------------|
| **Utekelezaji wa Mpangilio** | Matumizi bora kabisa ya Flexbox/Grid pamoja na vipengele vya hali ya juu; hujirekebisha kikamilifu | Utekelezaji sahihi wenye tabia nzuri ya kujirekebisha | Utekelezaji wa msingi wenye matatizo madogo ya kujirekebisha | Utekelezaji wa mpangilio haujakamilika au si sahihi |
| **Ubora wa Msimbo** | CSS safi, iliyopangwa vizuri, yenye maoni yenye maana na majina thabiti | Mpangilio mzuri wenye baadhi ya maoni | Mpangilio wa kutosha wenye maoni machache | Mpangilio mbaya; ni vigumu kuelewa |
| **Uoanifu katika Vivinjari Mbalimbali** | Ulinganifu kamili katika vivinjari vyote vinavyohitajika, pamoja na picha za skrini | Uoanifu mzuri wenye tofauti ndogo zilizoandikwa | Baadhi ya matatizo ya uoanifu yasiyozuia utendaji | Matatizo makubwa ya uoanifu au hakuna majaribio |
| **Muundo Unaorekebisha** | Mbinu bora kabisa inayoanza na simu, yenye sehemu za kuvunjia laini | Tabia nzuri ya kujirekebisha yenye sehemu zinazofaa za kuvunjia laini | Vipengele vya msingi vya kujirekebisha vyenye matatizo kadhaa ya mpangilio | Tabia ya kujirekebisha ni finyu au haifanyi kazi |
| **Nyaraka** | README ya kina yenye maelezo na ufahamu wa kina | Nyaraka nzuri zinazojumuisha vipengele vyote vinavyohitajika | Nyaraka za msingi zenye maelezo machache | Nyaraka hazijakamilika au hazipo |

## Nyenzo Muhimu

### Miongozo ya Mbinu za Mpangilio
- 📖 [Mwongozo Kamili wa Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [Mwongozo Kamili wa CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [Uhusiano wa mpangilio wa grid na mbinu nyingine za mpangilio](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### Zana za Majaribio ya Vivinjari
- 🛠️ [Hali ya Kujirekebisha ya Zana za Wasanidi wa Kivinjari](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [Can I Use - Usaidizi wa Vipengele](https://caniuse.com/)
- 🛠️ [BrowserStack - Majaribio katika Vivinjari Mbalimbali](https://www.browserstack.com/)

### Zana za Ubora wa Msimbo
- ✅ [Kihakiki cha CSS](https://jigsaw.w3.org/css-validator/)
- ✅ [Kihakiki cha HTML](https://validator.w3.org/)
- ✅ [Kikagua Utofautishaji cha WebAIM](https://webaim.org/resources/contrastchecker/)

## Changamoto za Ziada

🌟 **Mipangilio ya Hali ya Juu**: Tekeleza Flexbox NA Grid katika sehemu tofauti za muundo wako
🌟 **Ujumuishaji wa Uhuishaji**: Ongeza mabadiliko au uhuishaji wa CSS unaofanya kazi na mpangilio wako mpya
🌟 **Hali ya Giza**: Tekeleza kibadilishaji mandhari kinachotumia sifa maalum za CSS
🌟 **Maswali ya Kontena**: Tumia mbinu za kisasa za maswali ya kontena ili vipengele vijirekebishe kulingana na mahitaji ya sehemu husika

> 💡 **Kumbuka**: Lengo si kuifanya tu ifanye kazi, bali kuelewa KWA NINI mbinu ya mpangilio uliyochagua ndiyo suluhisho bora zaidi kwa changamoto hii mahususi ya muundo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->