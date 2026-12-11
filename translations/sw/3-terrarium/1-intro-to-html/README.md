# Mradi wa Terrarium Sehemu ya 1: Utangulizi wa HTML

```mermaid
journey
    title Your HTML Learning Journey
    section Foundation
      Create HTML file: 3: Student
      Add DOCTYPE: 4: Student
      Structure document: 5: Student
    section Content
      Add metadata: 4: Student
      Include images: 5: Student
      Organize layout: 5: Student
    section Semantics
      Use proper tags: 4: Student
      Enhance accessibility: 5: Student
      Build terrarium: 5: Student
```

![Utangulizi wa HTML](../../../../translated_images/sw/webdev101-html.4389c2067af68e98.webp)
> Sketchnote na [Tomomi Imura](https://twitter.com/girlie_mac)

HTML, au Lugha ya Alama ya HyperText, ndiyo msingi wa kila tovuti uliyowahi kutembelea. Fikiria HTML kama kiunzi kinachotoa muundo kwa kurasa za wavuti – hufafanua maudhui yanawekwa wapi, yanapangwa vipi, na kila kipande kinawakilisha nini. Ingawa CSS baadaye "itapamba" HTML yako kwa rangi na mipangilio, na JavaScript itaipa uhai kupitia mwingiliano, HTML hutoa muundo muhimu unaowezesha kila kitu kingine.

Katika somo hili, utaunda muundo wa HTML wa kiolesura pepe cha terrarium. Mradi huu wa vitendo utakufundisha dhana za msingi za HTML huku ukitengeneza kitu kinachovutia kwa mwonekano. Utajifunza jinsi ya kupanga maudhui kwa kutumia vipengele vya kisemantiki, kufanya kazi na picha, na kuunda msingi wa programu shirikishi ya wavuti.

Mwisho wa somo hili, utakuwa na ukurasa wa HTML unaofanya kazi na kuonyesha picha za mimea katika safu zilizopangwa, tayari kwa kupambwa katika somo linalofuata. Usijali ikiwa mwanzoni unaonekana wa kawaida – hivyo ndivyo HTML inavyopaswa kuwa kabla CSS haijaongeza urembo wa mwonekano.

```mermaid
mindmap
  root((HTML Fundamentals))
    Structure
      DOCTYPE Declaration
      HTML Element
      Head Section
      Body Content
    Elements
      Tags & Attributes
      Self-closing Tags
      Nested Elements
      Block vs Inline
    Content
      Text Elements
      Images
      Containers (div)
      Lists
    Semantics
      Meaningful Tags
      Accessibility
      Screen Readers
      SEO Benefits
    Best Practices
      Proper Nesting
      Valid Markup
      Descriptive Alt Text
      Organized Structure
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Tazama na Ujifunze**: Tazama muhtasari huu muhimu wa video
>
> [![Video ya Misingi ya HTML](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## Kuweka Mradi Wako

Kabla hatujaingia kwenye msimbo wa HTML, tuweke mazingira yanayofaa ya kufanyia kazi mradi wako wa terrarium. Kuunda mpangilio wa faili ulio nadhifu tangu mwanzo ni tabia muhimu itakayokusaidia sana katika safari yako yote ya ukuzaji wa wavuti.

### Kazi: Unda Muundo wa Mradi Wako

Utaunda folda maalum ya mradi wako wa terrarium na kuongeza faili yako ya kwanza ya HTML. Hapa kuna njia mbili unazoweza kutumia:

**Chaguo la 1: Kutumia Visual Studio Code**
1. Fungua Visual Studio Code
2. Bofya "File" → "Open Folder" au tumia `Ctrl+K, Ctrl+O` (Windows/Linux) au `Cmd+K, Cmd+O` (Mac)
3. Unda folda mpya inayoitwa `terrarium` na uichague
4. Kwenye kidirisha cha Explorer, bofya ikoni ya "New File"
5. Ipe faili yako jina `index.html`

![Kichunguzi cha VS Code kikionyesha uundaji wa faili mpya](../../../../translated_images/sw/vs-code-index.e2986cf919471eb9.webp)

**Chaguo la 2: Kutumia Amri za Kituo**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**Hivi ndivyo amri hizi zinavyofanya:**
- **Huunda** saraka mpya inayoitwa `terrarium` kwa ajili ya mradi wako
- **Huingia** kwenye saraka ya terrarium
- **Huunda** faili tupu ya `index.html`
- **Hufungua** faili katika Visual Studio Code ili kuhaririwa

> Kwenye Windows, `touch` haipatikani katika PowerShell au Command Prompt. Tumia `New-Item index.html` katika PowerShell, au `type nul > index.html` katika Command Prompt.

> 💡 **Dokezo Bora**: Jina la faili `index.html` ni maalum katika ukuzaji wa wavuti. Mtu anapotembelea tovuti, vivinjari hutafuta kiotomatiki `index.html` kama ukurasa chaguomsingi wa kuonyesha. Hii inamaanisha kuwa URL kama `https://mysite.com/projects/` itatoa faili ya `index.html` kiotomatiki kutoka kwenye folda ya `projects` bila kuhitaji kubainisha jina la faili katika URL.

## Kuelewa Muundo wa Hati ya HTML

Kila hati ya HTML hufuata muundo maalum ambao vivinjari vinahitaji kuuelewa ili kuionyesha kwa usahihi. Fikiria muundo huu kama barua rasmi – ina vipengele vinavyohitajika katika mpangilio maalum vinavyomsaidia mpokeaji (katika hali hii, kivinjari) kuchakata maudhui ipasavyo.

```mermaid
flowchart TD
    A["<!DOCTYPE html>"] --> B["<html>"]
    B --> C["<head>"]
    C --> D["<title>"]
    C --> E["<meta charset>"]
    C --> F["<meta viewport>"]
    B --> G["<body>"]
    G --> H["<h1> Heading"]
    G --> I["<div> Containers"]
    G --> J["<img> Images"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style G fill:#e8f5e8
```

Tuanzie kwa kuongeza msingi muhimu unaohitajika na kila hati ya HTML.

### Tamko la DOCTYPE na Kipengele Kikuu

Mistari miwili ya kwanza ya faili yoyote ya HTML hutumika kama "utangulizi" wa hati kwa kivinjari:

```html
<!DOCTYPE html>
<html></html>
```

**Kuelewa kazi ya msimbo huu:**
- **Hutangaza** aina ya hati kuwa HTML5 kwa kutumia `<!DOCTYPE html>`
- **Huunda** kipengele kikuu cha `<html>` kitakachokuwa na maudhui yote ya ukurasa
- **Huanzisha** viwango vya kisasa vya wavuti ili kivinjari kionyeshe ukurasa ipasavyo
- **Huhakikisha** mwonekano unaofanana katika vivinjari na vifaa tofauti

> 💡 **Dokezo la VS Code**: Elekeza kishale juu ya lebo yoyote ya HTML katika VS Code ili kuona maelezo muhimu kutoka MDN Web Docs, yakiwemo mifano ya matumizi na maelezo kuhusu ulinganifu wa vivinjari.

> 📚 **Jifunze Zaidi**: Tamko la DOCTYPE huzuia vivinjari kuingia kwenye "hali ya quirks", iliyotumiwa kusaidia tovuti za zamani sana. Ukuzaji wa kisasa wa wavuti hutumia tamko rahisi la `<!DOCTYPE html>` ili kuhakikisha [uonyeshaji unaozingatia viwango](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Ukaguzi wa Kujifunza**
**Tulia na Tafakari**: Kabla ya kuendelea, hakikisha unaelewa:
- ✅ Kwa nini kila hati ya HTML inahitaji tamko la DOCTYPE
- ✅ Kipengele kikuu cha `<html>` huwa na nini
- ✅ Jinsi muundo huu unavyosaidia vivinjari kuonyesha kurasa kwa usahihi

**Jaribio la Haraka la Kujipima**: Je, unaweza kueleza kwa maneno yako mwenyewe maana ya "uonyeshaji unaozingatia viwango"?

## Kuongeza Metadata Muhimu ya Hati

Sehemu ya `<head>` ya hati ya HTML huwa na taarifa muhimu zinazohitajika na vivinjari na injini za utafutaji, lakini ambazo wageni hawaoni moja kwa moja kwenye ukurasa. Fikiria kuwa ni taarifa za "nyuma ya pazia" zinazosaidia ukurasa wako wa wavuti kufanya kazi ipasavyo na kuonekana vizuri katika vifaa na mifumo tofauti.

Metadata hii huviambia vivinjari jinsi ya kuonyesha ukurasa wako, usimbaji wa herufi wa kutumia, na jinsi ya kushughulikia ukubwa tofauti wa skrini – yote haya ni muhimu kwa kuunda kurasa za wavuti za kitaalamu zinazofikika.

### Kazi: Ongeza Sehemu ya Kichwa cha Hati

Ingiza sehemu hii ya `<head>` kati ya lebo zako za kufungua na kufunga za `<html>`:

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Maelezo ya kazi ya kila kipengele:**
- **Huweka** kichwa cha ukurasa kinachoonekana kwenye vichupo vya kivinjari na matokeo ya utafutaji
- **Hubainisha** usimbaji wa herufi wa UTF-8 ili maandishi yaonyeshwe ipasavyo kote duniani
- **Huhakikisha** ulinganifu na matoleo ya kisasa ya Internet Explorer
- **Husanidi** muundo unaojibadilisha kwa kuweka eneo la mwonekano lilingane na upana wa kifaa
- **Hudhibiti** kiwango cha awali cha kukuza ili kuonyesha maudhui katika ukubwa wake wa kawaida

> 🤔 **Fikiria Hili**: Nini kingetokea ikiwa ungeweka lebo ya meta ya eneo la mwonekano kama hii: `<meta name="viewport" content="width=600">`? Hii ingeilazimisha ukurasa kuwa na upana wa pikseli 600 kila wakati, na kuvunja muundo unaojibadilisha! Jifunze zaidi kuhusu [usanidi sahihi wa eneo la mwonekano](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## Kuunda Mwili wa Hati

Kipengele cha `<body>` huwa na maudhui yote yanayoonekana kwenye ukurasa wako wa wavuti – kila kitu ambacho watumiaji watakiona na kuingiliana nacho. Ingawa sehemu ya `<head>` ilitoa maagizo kwa kivinjari, sehemu ya `<body>` huwa na maudhui halisi: maandishi, picha, vitufe na vipengele vingine vinavyounda kiolesura chako cha mtumiaji.

Tuongeze muundo wa body na tuelewe jinsi lebo za HTML zinavyofanya kazi pamoja kuunda maudhui yenye maana.

### Kuelewa Muundo wa Lebo za HTML

HTML hutumia lebo zilizooanishwa kufafanua vipengele. Lebo nyingi huwa na lebo ya kufungua kama `<p>` na lebo ya kufunga kama `</p>`, zikiwa na maudhui katikati: `<p>Hello, world!</p>`. Hii huunda kipengele cha aya chenye maandishi "Hello, world!".

### Kazi: Ongeza Kipengele cha Body

Sasisha faili yako ya HTML ili iwe na kipengele cha `<body>`:

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Welcome to my Virtual Terrarium</title>
		<meta charset="utf-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body></body>
</html>
```

**Hivi ndivyo muundo huu kamili unavyowezesha:**
- **Huanzisha** mfumo msingi wa hati ya HTML5
- **Hujumuisha** metadata muhimu kwa uonyeshaji sahihi wa kivinjari
- **Huunda** body tupu iliyo tayari kwa maudhui yako yanayoonekana
- **Hufuata** mbinu bora za kisasa za ukuzaji wa wavuti

Sasa uko tayari kuongeza vipengele vinavyoonekana vya terrarium yako. Tutatumia vipengele vya `<div>` kama kontena za kupanga sehemu tofauti za maudhui, na vipengele vya `<img>` kuonyesha picha za mimea.

### Kufanya Kazi na Picha na Kontena za Mpangilio

Picha ni maalum katika HTML kwa sababu hutumia lebo za "kujifunga zenyewe". Tofauti na vipengele kama `<p></p>` vinavyozunguka maudhui, lebo ya `<img>` huwa na taarifa zote inazohitaji ndani ya lebo yenyewe, kwa kutumia sifa kama `src` kwa njia ya faili ya picha na `alt` kwa ufikivu.

Kabla ya kuongeza picha kwenye HTML yako, utahitaji kupanga faili za mradi wako ipasavyo kwa kuunda folda ya picha na kuongeza michoro ya mimea.

**Kwanza, sanidi picha zako:**
1. Unda folda inayoitwa `images` ndani ya folda ya mradi wako wa terrarium
2. Pakua picha za mimea kutoka kwenye [folda ya suluhisho](../../../../3-terrarium/solution/images) (picha 14 za mimea kwa jumla)
3. Nakili picha zote za mimea kwenye folda yako mpya ya `images`

### Kazi: Unda Mpangilio wa Kuonyesha Mimea

Sasa ongeza picha za mimea zilizopangwa katika safu mbili kati ya lebo zako za `<body></body>`:

```html
<div id="page">
	<div id="left-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant1" src="./images/plant1.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant2" src="./images/plant2.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant3" src="./images/plant3.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant4" src="./images/plant4.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant5" src="./images/plant5.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant6" src="./images/plant6.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant7" src="./images/plant7.png" />
		</div>
	</div>
	<div id="right-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant8" src="./images/plant8.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant9" src="./images/plant9.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant10" src="./images/plant10.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant11" src="./images/plant11.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant12" src="./images/plant12.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant13" src="./images/plant13.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant14" src="./images/plant14.png" />
		</div>
	</div>
</div>
```

**Hatua kwa hatua, hivi ndivyo vinavyotokea katika msimbo huu:**
- **Huunda** kontena kuu la ukurasa lenye `id="page"` la kuhifadhi maudhui yote
- **Huanzisha** kontena mbili za safu: `left-container` na `right-container`
- **Hupanga** mimea 7 katika safu ya kushoto na mimea 7 katika safu ya kulia
- **Hufunga** kila picha ya mmea ndani ya div ya `plant-holder` ili iweze kuwekwa kivyake
- **Hutumia** majina ya darasa yanayofanana kwa ajili ya mitindo ya CSS katika somo linalofuata
- **Hukabidhi** vitambulisho vya kipekee kwa kila picha ya mmea kwa ajili ya mwingiliano wa JavaScript baadaye
- **Hujumuisha** njia sahihi za faili zinazoelekeza kwenye folda ya picha

> 🤔 **Fikiria Hili**: Tambua kuwa picha zote kwa sasa zina maandishi yale yale ya alt, "plant". Hili si bora kwa ufikivu. Watumiaji wa visoma skrini wangesikia neno "plant" likirudiwa mara 14 bila kujua picha ipi inaonyesha mmea gani hasa. Je, unaweza kufikiria maandishi bora ya alt yenye maelezo mahususi zaidi kwa kila picha?

> 📝 **Aina za Vipengele vya HTML**: Vipengele vya `<div>` ni vya "kiwango cha block" na huchukua upana wote, ilhali vipengele vya `<span>` ni vya "ndani ya mstari" na huchukua upana unaohitajika tu. Unafikiri nini kingetokea ukibadilisha lebo hizi zote za `<div>` kuwa lebo za `<span>`?

### 🔄 **Ukaguzi wa Kujifunza**
**Kuelewa Muundo**: Chukua muda kupitia upya muundo wako wa HTML:
- ✅ Je, unaweza kutambua makontena makuu katika mpangilio wako?
- ✅ Je, unaelewa kwa nini kila picha ina kitambulisho cha kipekee?
- ✅ Unaweza kuelezeaje madhumuni ya div za `plant-holder`?

**Ukaguzi wa Mwonekano**: Fungua faili yako ya HTML katika kivinjari. Unapaswa kuona:
- Orodha rahisi ya picha za mimea
- Picha zilizopangwa katika safu mbili
- Mpangilio rahisi usiopambwa

**Kumbuka**: Mwonekano huu wa kawaida ndio hasa HTML inavyopaswa kuonekana kabla ya kupambwa kwa CSS!

Kwa kuwa tumeongeza alama hizi, mimea itaonekana kwenye skrini, ingawa bado haitaonekana ya kuvutia – hilo ndilo jukumu la CSS katika somo linalofuata! Kwa sasa, una msingi imara wa HTML unaopanga maudhui yako ipasavyo na kufuata mbinu bora za ufikivu.

## Kutumia HTML ya Kisemantiki kwa Ufikivu

HTML ya kisemantiki inamaanisha kuchagua vipengele vya HTML kulingana na maana na madhumuni yake, si mwonekano wake tu. Unapotumia alama za kisemantiki, unawasilisha muundo na maana ya maudhui yako kwa vivinjari, injini za utafutaji na teknolojia saidizi kama visoma skrini.

```mermaid
flowchart TD
    A[Need to add content?] --> B{What type?}
    B -->|Main heading| C["<h1>"]
    B -->|Subheading| D["<h2>, <h3>, etc."]
    B -->|Paragraph| E["<p>"]
    B -->|List| F["<ul>, <ol>"]
    B -->|Navigation| G["<nav>"]
    B -->|Article| H["<article>"]
    B -->|Section| I["<section>"]
    B -->|Generic container| J["<div>"]
    
    C --> K[Screen readers announce as main title]
    D --> L[Creates proper heading hierarchy]
    E --> M[Provides proper text spacing]
    F --> N[Enables list navigation shortcuts]
    G --> O[Identifies navigation landmarks]
    H --> P[Marks standalone content]
    I --> Q[Groups related content]
    J --> R[Use only when no semantic tag fits]
    
    style C fill:#4caf50
    style D fill:#4caf50
    style E fill:#4caf50
    style F fill:#4caf50
    style G fill:#2196f3
    style H fill:#2196f3
    style I fill:#2196f3
    style J fill:#ff9800
```

Mbinu hii huzifanya tovuti zako zifikike zaidi kwa watumiaji wenye ulemavu na husaidia injini za utafutaji kuelewa maudhui yako vizuri zaidi. Hii ni kanuni ya msingi ya ukuzaji wa kisasa wa wavuti inayounda matumizi bora kwa kila mtu.

### Kuongeza Kichwa cha Kisemantiki cha Ukurasa

Tuongeze kichwa kinachofaa kwenye ukurasa wako wa terrarium. Ingiza mstari huu mara tu baada ya lebo yako ya kufungua ya `<body>`:

```html
<h1>My Terrarium</h1>
```

**Kwa nini alama za kisemantiki ni muhimu:**
- **Husaidia** visoma skrini kuvinjari na kuelewa muundo wa ukurasa
- **Huboresha** uboreshaji wa injini za utafutaji (SEO) kwa kufafanua mpangilio wa maudhui
- **Huongeza** ufikivu kwa watumiaji wenye matatizo ya kuona au tofauti za kiutambuzi
- **Huunda** matumizi bora ya mtumiaji katika vifaa na mifumo yote
- **Hufuata** viwango vya wavuti na mbinu bora za ukuzaji wa kitaalamu

**Mifano ya chaguo za kisemantiki dhidi ya zisizo za kisemantiki:**

| Madhumuni | ✅ Chaguo la Kisemantiki | ❌ Chaguo Lisilo la Kisemantiki |
|---------|-------------------|------------------------|
| Kichwa kikuu | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Urambazaji | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Kitufe | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Maudhui ya makala | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Tazama Jinsi Inavyofanya Kazi**: Tazama [jinsi visoma skrini vinavyoingiliana na kurasa za wavuti](https://www.youtube.com/watch?v=OUDV1gqs9GA) ili kuelewa kwa nini alama za kisemantiki ni muhimu kwa ufikivu. Angalia jinsi muundo sahihi wa HTML unavyowasaidia watumiaji kuvinjari kwa ufanisi.

## Kuunda Kontena la Terrarium

Sasa tuongeze muundo wa HTML wa terrarium yenyewe – kontena la kioo ambamo mimea itawekwa hatimaye. Sehemu hii inaonyesha dhana muhimu: HTML hutoa muundo, lakini bila mitindo ya CSS, vipengele hivi bado havitaonekana.

Alama za terrarium hutumia majina ya madarasa yenye maelezo yanayofanya mitindo ya CSS iwe rahisi kueleweka na kudumisha katika somo linalofuata.

### Kazi: Ongeza Muundo wa Terrarium

Ingiza alama hizi juu ya lebo ya mwisho ya `</div>` (kabla ya lebo ya kufunga ya kontena la ukurasa):

```html
<div id="terrarium">
	<div class="jar-top"></div>
	<div class="jar-walls">
		<div class="jar-glossy-long"></div>
		<div class="jar-glossy-short"></div>
	</div>
	<div class="dirt"></div>
	<div class="jar-bottom"></div>
</div>
```

**Kuelewa muundo huu wa terrariamu:**
- **Huunda** chombo kikuu cha terrariamu chenye kitambulisho cha kipekee kwa ajili ya kuweka mitindo
- **Hufafanua** vipengele tofauti kwa kila sehemu inayoonekana (sehemu ya juu, kuta, udongo, chini)
- **Hujumuisha** vipengele vilivyopachikwa kwa ajili ya madoido ya mwanga unaoakisiwa kwenye kioo (vipengele vinavyong'aa)
- **Hutumia** majina ya madarasa yanayoeleza wazi madhumuni ya kila kipengele
- **Huandaa** muundo kwa ajili ya uwekaji mitindo wa CSS utakaounda mwonekano wa terrariamu ya kioo

> 🤔 **Umegundua Kitu?**: Ingawa umeongeza alama hizi, huoni chochote kipya kwenye ukurasa! Hili linaonyesha kikamilifu jinsi HTML inavyotoa muundo huku CSS ikitoa mwonekano. Vipengele hivi vya `<div>` vipo lakini bado havina mitindo ya kuonekana – hilo litashughulikiwa katika somo lijalo!

```mermaid
flowchart TD
    A[HTML Document] --> B[Document Head]
    A --> C[Document Body]
    B --> D[Title Element]
    B --> E[Meta Charset]
    B --> F[Meta Viewport]
    C --> G[Main Heading]
    C --> H[Page Container]
    H --> I[Left Container with 7 plants]
    H --> J[Right Container with 7 plants]
    H --> K[Terrarium Structure]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style H fill:#f3e5f5
```

### 🔄 **Ukaguzi wa Maendeleo ya Kujifunza**
**Umahiri wa Muundo wa HTML**: Kabla ya kuendelea, hakikisha unaweza:
- ✅ Kueleza tofauti kati ya muundo wa HTML na mwonekano wa kuona
- ✅ Kutambua vipengele vya HTML vya kisemantiki na visivyo vya kisemantiki
- ✅ Kueleza jinsi alama sahihi zinavyoboresha ufikivu
- ✅ Kutambua muundo kamili wa mti wa hati

**Jaribu Uelewa Wako**: Jaribu kufungua faili yako ya HTML kwenye kivinjari ambacho JavaScript imezimwa na CSS imeondolewa. Hii hukuonyesha muundo safi wa kisemantiki uliouunda!

---

## Changamoto ya GitHub Copilot Agent

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Unda muundo wa HTML wa kisemantiki kwa ajili ya sehemu ya mwongozo wa utunzaji wa mimea inayoweza kuongezwa kwenye mradi wa terrariamu.

**Agizo:** Unda sehemu ya HTML ya kisemantiki inayojumuisha kichwa kikuu "Mwongozo wa Utunzaji wa Mimea", sehemu ndogo tatu zenye vichwa "Kumwagilia", "Mahitaji ya Mwanga", na "Utunzaji wa Udongo", kila moja ikiwa na aya ya taarifa kuhusu utunzaji wa mimea. Tumia lebo sahihi za HTML za kisemantiki kama vile `<section>`, `<h2>`, `<h3>`, na `<p>` ili kupanga maudhui ipasavyo.

Jifunze zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## Changamoto ya Kuchunguza Historia ya HTML

**Kujifunza Kuhusu Mageuzi ya Wavuti**

HTML imebadilika sana tangu Tim Berners-Lee alipounda kivinjari cha kwanza cha wavuti katika CERN mwaka wa 1990. Baadhi ya lebo za zamani kama vile `<marquee>` sasa zimepitwa na wakati kwa sababu hazifanyi kazi vizuri na viwango vya kisasa vya ufikivu na kanuni za usanifu unaojibadilisha.

**Jaribu Jaribio Hili:**
1. Kwa muda, zungushia kichwa chako cha `<h1>` lebo ya `<marquee>`: `<marquee><h1>My Terrarium</h1></marquee>`
2. Fungua ukurasa wako kwenye kivinjari na utazame madoido ya kusogeza maandishi
3. Fikiria kwa nini lebo hii ilipitwa na wakati (dokezo: fikiria kuhusu uzoefu na ufikivu wa mtumiaji)
4. Ondoa lebo ya `<marquee>` na urudie alama za kisemantiki

**Maswali ya Tafakari:**
- Kichwa kinachosogea kinaweza kuwaathirije watumiaji wenye matatizo ya kuona au wanaohisi athari za mwendo?
- Ni mbinu gani za kisasa za CSS zinaweza kuleta madoido yanayofanana kwa ufikivu bora zaidi?
- Kwa nini ni muhimu kutumia viwango vya sasa vya wavuti badala ya vipengele vilivyopitwa na wakati?

Chunguza zaidi kuhusu [vipengele vya HTML vilivyopitwa na wakati na vilivyoondolewa](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements) ili kuelewa jinsi viwango vya wavuti vinavyobadilika ili kuboresha uzoefu wa mtumiaji.


## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/16)

## Mapitio na Kujisomea

**Kuongeza Kina cha Ujuzi Wako wa HTML**

HTML imekuwa msingi wa wavuti kwa zaidi ya miaka 30, ikibadilika kutoka lugha rahisi ya kuweka alama za hati hadi jukwaa la hali ya juu la kuunda programu shirikishi. Kuelewa mageuzi haya hukusaidia kuthamini viwango vya kisasa vya wavuti na kufanya maamuzi bora ya uendelezaji.

**Njia za Kujifunza Zinazopendekezwa:**

1. **Historia na Mageuzi ya HTML**
   - Fanya utafiti kuhusu mfululizo wa matukio kuanzia HTML 1.0 hadi HTML5
   - Chunguza kwa nini lebo fulani ziliondolewa (ufikivu, urahisi wa matumizi kwenye simu, urahisi wa matengenezo)
   - Chunguza vipengele na mapendekezo mapya ya HTML yanayojitokeza

2. **Kujifunza kwa Kina HTML ya Kisemantiki**
   - Jifunze orodha kamili ya [vipengele vya kisemantiki vya HTML5](https://developer.mozilla.org/docs/Web/HTML/Element)
   - Jizoeze kutambua wakati wa kutumia `<article>`, `<section>`, `<aside>`, na `<main>`
   - Jifunze kuhusu sifa za ARIA kwa ajili ya kuboresha ufikivu

3. **Uendelezaji wa Kisasa wa Wavuti**
   - Chunguza [uundaji wa tovuti zinazojibadilisha](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) kwenye Microsoft Learn
   - Elewa jinsi HTML inavyounganishwa na CSS na JavaScript
   - Jifunze kuhusu utendaji wa wavuti na mbinu bora za SEO

**Maswali ya Tafakari:**
- Uligundua lebo zipi za HTML zilizopitwa na wakati, na kwa nini ziliondolewa?
- Ni vipengele vipi vipya vya HTML vinavyopendekezwa kwa matoleo yajayo?
- HTML ya kisemantiki huchangiaje ufikivu wa wavuti na SEO?

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua DevTools (F12) na ukague muundo wa HTML wa tovuti unayoipenda
- [ ] Unda faili rahisi ya HTML yenye lebo za msingi: `<h1>`, `<p>`, na `<img>`
- [ ] Thibitisha HTML yako ukitumia W3C HTML Validator mtandaoni
- [ ] Jaribu kuongeza maoni kwenye HTML yako ukitumia `<!-- comment -->`

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na upitie dhana za HTML ya kisemantiki
- [ ] Jenga ukurasa rahisi wa wavuti kukuhusu kwa kutumia muundo sahihi wa HTML
- [ ] Jaribu viwango tofauti vya vichwa na lebo za uumbizaji wa maandishi
- [ ] Ongeza picha na viungo ili kujizoeza kuunganisha maudhui ya midia mbalimbali
- [ ] Fanya utafiti kuhusu vipengele vya HTML5 ambavyo bado hujajaribu

### 📅 **Safari Yako ya HTML ya Wiki Moja**
- [ ] Kamilisha kazi ya mradi wa terrariamu kwa kutumia alama za kisemantiki
- [ ] Unda ukurasa wa wavuti unaofikika kwa kutumia lebo na majukumu ya ARIA
- [ ] Jizoeze kuunda fomu zenye aina mbalimbali za ingizo
- [ ] Chunguza API za HTML5 kama vile localStorage au geolocation
- [ ] Jifunze mifumo ya HTML inayojibadilisha na usanifu unaoanza na simu
- [ ] Pitia msimbo wa HTML wa wasanidi programu wengine ili kujifunza mbinu bora

### 🌟 **Msingi Wako wa Wavuti wa Mwezi Mzima**
- [ ] Jenga tovuti ya jalada inayoonyesha umahiri wako wa HTML
- [ ] Jifunze uundaji wa violezo vya HTML ukitumia mfumo kama Handlebars
- [ ] Changia katika miradi ya programu huria kwa kuboresha nyaraka za HTML
- [ ] Fahamu dhana za hali ya juu za HTML kama vile vipengele maalum
- [ ] Unganisha HTML na mifumo ya CSS na maktaba za JavaScript
- [ ] Waongoze wengine wanaojifunza misingi ya HTML

## 🎯 Ratiba Yako ya Kufahamu HTML

```mermaid
timeline
    title HTML Learning Progression
    
    section Foundation (5 minutes)
        Document Structure: DOCTYPE declaration
                         : HTML root element
                         : Head vs Body understanding
        
    section Metadata (10 minutes)
        Essential Meta Tags: Character encoding
                           : Viewport configuration
                           : Browser compatibility
        
    section Content Creation (15 minutes)
        Image Integration: Proper file paths
                         : Alt text importance
                         : Self-closing tags
        
    section Layout Organization (20 minutes)
        Container Strategy: Div elements for structure
                          : Class and ID naming
                          : Nested element hierarchy
        
    section Semantic Mastery (30 minutes)
        Meaningful Markup: Heading hierarchy
                         : Screen reader navigation
                         : Accessibility best practices
        
    section Advanced Concepts (1 hour)
        HTML5 Features: Modern semantic elements
                      : ARIA attributes
                      : Performance considerations
        
    section Professional Skills (1 week)
        Code Organization: File structure patterns
                         : Maintainable markup
                         : Team collaboration
        
    section Expert Level (1 month)
        Modern Web Standards: Progressive enhancement
                            : Cross-browser compatibility
                            : HTML specification updates
```

### 🛠️ Muhtasari wa Vifaa Vyako vya HTML

Baada ya kukamilisha somo hili, sasa una:
- **Muundo wa Hati**: Msingi kamili wa HTML5 wenye DOCTYPE sahihi
- **Alama za Kisemantiki**: Lebo zenye maana zinazoboresha ufikivu na SEO
- **Ujumuishaji wa Picha**: Mpangilio sahihi wa faili na mbinu za kutumia maandishi mbadala
- **Vyombo vya Mpangilio**: Matumizi ya kimkakati ya div zenye majina ya madarasa yanayoeleza
- **Uelewa wa Ufikivu**: Uelewa wa urambazaji wa kisoma skrini
- **Viwango vya Kisasa**: Mbinu za sasa za HTML5 na ujuzi wa lebo zilizopitwa na wakati
- **Msingi wa Mradi**: Msingi imara wa uwekaji mitindo wa CSS na mwingiliano wa JavaScript

**Hatua Zifuatazo**: Muundo wako wa HTML uko tayari kwa uwekaji mitindo wa CSS! Msingi wa kisemantiki uliojenga utafanya somo lijalo liwe rahisi zaidi kuelewa.


## Kazi ya Nyumbani

[Jizoeze HTML yako: Jenga mfano wa blogu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->