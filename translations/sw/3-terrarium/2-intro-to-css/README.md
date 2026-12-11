# Mradi wa Terrarium Sehemu ya 2: Utangulizi wa CSS

```mermaid
journey
    title Your CSS Styling Journey
    section Foundation
      Link CSS file: 3: Student
      Understand cascade: 4: Student
      Learn inheritance: 4: Student
    section Selectors
      Element targeting: 4: Student
      Class patterns: 5: Student
      ID specificity: 5: Student
    section Layout
      Position elements: 4: Student
      Create containers: 5: Student
      Build terrarium: 5: Student
    section Polish
      Add visual effects: 5: Student
      Responsive design: 5: Student
      Glass reflections: 5: Student
```

![Utangulizi wa CSS](../../../../translated_images/sw/webdev101-css.3f7af5991bf53a20.webp)
> Mchoro wa maelezo na [Tomomi Imura](https://twitter.com/girlie_mac)

Unakumbuka jinsi terrarium yako ya HTML ilivyoonekana ya msingi kabisa? CSS ndiyo tunayotumia kubadilisha muundo huo rahisi kuwa kitu cha kuvutia macho.

Ikiwa HTML ni kama kujenga kiunzi cha nyumba, basi CSS ni kila kitu kinachoifanya ihisi kama nyumbani - rangi za ukuta, mpangilio wa samani, mwangaza, na jinsi vyumba vinavyoungana. Fikiria jinsi Jumba la Versailles lilivyoanza kama nyumba rahisi ya kuwinda, lakini umakini katika mapambo na mpangilio uliibadilisha kuwa moja ya majengo ya kifahari zaidi duniani.

Leo, tutabadilisha terrarium yako kutoka kitu kinachofanya kazi tu hadi chenye mwonekano ulioboreshwa. Utajifunza jinsi ya kuweka elementi kwa usahihi, kufanya mipangilio iendane na ukubwa tofauti wa skrini, na kuunda mwonekano unaofanya tovuti zivutie.

Kufikia mwisho wa somo hili, utaona jinsi matumizi ya kimkakati ya mitindo ya CSS yanavyoweza kuboresha mradi wako kwa kiasi kikubwa. Hebu tuongeze mtindo kwenye terrarium yako.

```mermaid
mindmap
  root((CSS Fundamentals))
    Cascade
      Specificity Rules
      Inheritance
      Priority Order
      Conflict Resolution
    Selectors
      Element Tags
      Classes (.class)
      IDs (#id)
      Combinators
    Box Model
      Margin
      Border
      Padding
      Content
    Layout
      Positioning
      Display Types
      Flexbox
      Grid
    Visual Effects
      Colors
      Shadows
      Transitions
      Animations
    Responsive Design
      Media Queries
      Flexible Units
      Viewport Meta
      Mobile First
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/17)

## Kuanza na CSS

Mara nyingi CSS huchukuliwa kuwa ya "kufanya vitu vipendeze" tu, lakini ina matumizi mapana zaidi. CSS ni kama kuwa mkurugenzi wa filamu - unadhibiti si tu jinsi kila kitu kinavyoonekana, bali pia jinsi kinavyosogea, kinavyoitikia mwingiliano, na kinavyojirekebisha kwa hali tofauti.

CSS ya kisasa ina uwezo mkubwa sana. Unaweza kuandika msimbo unaorekebisha mipangilio kiotomatiki kwa simu, tableti, na kompyuta za mezani. Unaweza kuunda uhuishaji laini unaoelekeza umakini wa watumiaji pale unapohitajika. Matokeo yanaweza kuvutia sana kila kitu kinapofanya kazi pamoja.

> 💡 **Kidokezo cha Kitaalamu**: CSS inaendelea kubadilika kwa vipengele na uwezo mpya. Daima angalia [CanIUse.com](https://caniuse.com) ili kuthibitisha kama vivinjari vinaunga mkono vipengele vipya vya CSS kabla ya kuvitumia katika miradi ya uzalishaji.

**Haya ndiyo tutakayokamilisha katika somo hili:**
- **Kuunda** muundo kamili wa mwonekano wa terrarium yako kwa kutumia mbinu za kisasa za CSS
- **Kuchunguza** dhana za msingi kama cascade, urithi, na viteuzi vya CSS
- **Kutekeleza** mikakati ya uwekaji na mpangilio unaoitikia ukubwa wa skrini
- **Kujenga** kontena la terrarium kwa kutumia maumbo na mitindo ya CSS

### Sharti la Awali

Unapaswa kuwa umekamilisha muundo wa HTML wa terrarium yako kutoka somo lililopita na kuutayarisha kwa ajili ya kuwekewa mitindo.

> 📺 **Nyenzo ya Video**: Tazama video hii muhimu ya maelekezo
>
> [![Mafunzo ya Misingi ya CSS](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### Kutayarisha Faili Yako ya CSS

Kabla ya kuanza kuweka mitindo, tunahitaji kuunganisha CSS na HTML yetu. Muunganisho huu huambia kivinjari mahali pa kupata maagizo ya mitindo ya terrarium yetu.

Katika folda yako ya terrarium, unda faili jipya linaloitwa `style.css`, kisha liunganishe katika sehemu ya `<head>` ya hati yako ya HTML:

```html
<link rel="stylesheet" href="./style.css" />
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Unaunda** muunganisho kati ya faili zako za HTML na CSS
- **Unaambia** kivinjari kipakie na kutumia mitindo kutoka `style.css`
- **Unatumia** sifa ya `rel="stylesheet"` kubainisha kuwa hili ni faili la CSS
- **Unaelekeza** kwenye njia ya faili kwa kutumia `href="./style.css"`

## Kuelewa Cascade ya CSS

Umewahi kujiuliza kwa nini CSS inaitwa "Cascading" Style Sheets? Mitindo hushuka kama maporomoko ya maji, na wakati mwingine hugongana.

Fikiria jinsi miundo ya uongozi wa kijeshi inavyofanya kazi - agizo la jumla linaweza kusema "askari wote wavae kijani," lakini agizo maalum kwa kikosi chako linaweza kusema "vaeni sare za bluu za sherehe." Agizo maalum zaidi linapewa kipaumbele. CSS hufuata mantiki inayofanana, na kuelewa ngazi hii hufanya utatuzi wa hitilafu uwe rahisi zaidi.

### Kujaribu Kipaumbele cha Cascade

Hebu tuone cascade ikifanya kazi kwa kuunda mgongano wa mitindo. Kwanza, ongeza mtindo wa moja kwa moja kwenye lebo yako ya `<h1>` :

```html
<h1 style="color: red">My Terrarium</h1>
```

**Kile ambacho msimbo huu unafanya:**
- **Unaweka** rangi nyekundu moja kwa moja kwenye elementi ya `<h1>` kwa kutumia mtindo wa moja kwa moja
- **Unatumia** sifa ya `style` kupachika CSS moja kwa moja ndani ya HTML
- **Unaunda** kanuni ya mtindo yenye kipaumbele cha juu zaidi kwa elementi hii maalum

Kisha, ongeza kanuni hii kwenye faili yako ya `style.css` :

```css
h1 {
  color: blue;
}
```

**Katika mfano hapo juu, tumefanya yafuatayo:**
- **Tumefafanua** kanuni ya CSS inayolenga elementi zote za `<h1>` .
- **Tumeweka** rangi ya maandishi kuwa bluu kwa kutumia faili la nje la mitindo
- **Tumeunda** kanuni yenye kipaumbele cha chini ikilinganishwa na mitindo ya moja kwa moja

✅ **Ukaguzi wa Uelewa**: Ni rangi gani inayoonekana kwenye programu yako ya wavuti? Kwa nini rangi hiyo inachukua kipaumbele? Je, unaweza kufikiria hali ambazo ungependa kubatilisha mitindo?

```mermaid
flowchart TD
    A["Browser encounters h1 element"] --> B{"Check for inline styles"}
    B -->|Found| C["style='color: red'"] 
    B -->|None| D{"Check for ID rules"}
    C --> E["Apply red color (1000 points)"]
    D -->|Found| F["#heading { color: green }"]
    D -->|None| G{"Check for class rules"}
    F --> H["Apply green color (100 points)"]
    G -->|Found| I[".title { color: blue }"]
    G -->|None| J{"Check element rules"}
    I --> K["Apply blue color (10 points)"]
    J -->|Found| L["h1 { color: purple }"]
    J -->|None| M["Use browser default"]
    L --> N["Apply purple color (1 point)"]
    
    style C fill:#ff6b6b
    style F fill:#51cf66
    style I fill:#339af0
    style L fill:#9775fa
```

> 💡 **Mpangilio wa Kipaumbele cha CSS (kutoka juu hadi chini):**
> 1. **Mitindo ya moja kwa moja** (sifa ya style)
> 2. **ID** (#myId)
> 3. **Class** (.myClass) na sifa
> 4. **Viteuzi vya elementi** (h1, div, p)
> 5. **Mipangilio chaguo-msingi ya kivinjari**

## Urithi wa CSS Unavyofanya Kazi

Urithi wa CSS hufanya kazi kama urithi wa kijeni - elementi hurithi sifa fulani kutoka kwa elementi zake kuu. Ukiweka familia ya fonti kwenye elementi ya body, maandishi yote ndani yake hutumia fonti hiyo kiotomatiki. Ni sawa na jinsi umbo la kipekee la taya la familia ya Habsburg lilivyoonekana katika vizazi mbalimbali bila kubainishwa kwa kila mtu.

Hata hivyo, si kila kitu hurithiwa. Mitindo ya maandishi kama fonti na rangi hurithiwa, lakini sifa za mpangilio kama pambizo na mipaka hazirithiwi. Ni kama watoto wanavyoweza kurithi sifa za kimwili lakini si mapendeleo ya mavazi ya wazazi wao.

### Kuangalia Urithi wa Fonti

Hebu tuone urithi ukifanya kazi kwa kuweka familia ya fonti kwenye elementi ya `<body>` :

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Kufafanua kinachotokea hapa:**
- **Unaweka** familia ya fonti kwa ukurasa mzima kwa kulenga elementi ya `<body>` .
- **Unatumia** orodha ya fonti yenye chaguo mbadala ili kuendana vyema na vivinjari
- **Unatumia** fonti za kisasa za mfumo zinazoonekana vizuri katika mifumo tofauti ya uendeshaji
- **Unahakikisha** elementi zote za watoto zinarithi fonti hii isipokuwa pale inapobatilishwa mahususi

Fungua zana za wasanidi za kivinjari chako (F12), nenda kwenye kichupo cha Elements, na uchunguze elementi yako ya `<h1>` . Utaona kwamba inarithi familia ya fonti kutoka body:

![fonti iliyorithiwa](../../../../translated_images/sw/1.cc07a5cbe114ad1d.webp)

✅ **Wakati wa Majaribio**: Jaribu kuweka sifa nyingine zinazoweza kurithiwa kwenye `<body>` kama `color`, `line-height`, au `text-align`. Nini kinatokea kwa kichwa chako na elementi nyingine?

> 📝 **Sifa Zinazoweza Kurithiwa ni Pamoja na**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Sifa Zisizoweza Kurithiwa ni Pamoja na**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Ukaguzi wa Kujifunza**
**Uelewa wa Misingi ya CSS**: Kabla ya kuendelea na viteuzi, hakikisha unaweza:
- ✅ Kueleza tofauti kati ya cascade na urithi
- ✅ Kutabiri ni mtindo gani utachukua kipaumbele katika mgongano wa umaalumu
- ✅ Kutambua ni sifa zipi zinarithiwa kutoka kwa elementi kuu
- ✅ Kuunganisha faili za CSS na HTML kwa usahihi

**Jaribio la Haraka**: Ikiwa una mitindo hii, elementi ya `<h1>` iliyo ndani ya `<div class="special">` itakuwa na rangi gani?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Jibu: Nyekundu (kiteuzi cha elementi kinalenga h1 moja kwa moja)*

## Kumudu Viteuzi vya CSS

Viteuzi vya CSS ni njia yako ya kulenga elementi maalum kwa ajili ya kuwekewa mitindo. Hufanya kazi kama kutoa maelekezo sahihi - badala ya kusema "nyumba," unaweza kusema "nyumba ya bluu yenye mlango mwekundu kwenye Maple Street."

CSS hutoa njia tofauti za kuwa mahususi, na kuchagua kiteuzi sahihi ni kama kuchagua zana inayofaa kwa kazi. Wakati mwingine unahitaji kuweka mitindo kwa kila mlango katika mtaa, na wakati mwingine mlango mmoja maalum tu.

### Viteuzi vya Elementi (Lebo)

Viteuzi vya elementi hulenga elementi za HTML kwa majina ya lebo zake. Vinafaa kwa kuweka mitindo ya msingi inayotumika kwa ujumla katika ukurasa wako:

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
}

h1 {
  color: #3a241d;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
```

**Kuelewa mitindo hii:**
- **Unaweka** mtindo thabiti wa maandishi katika ukurasa mzima kwa kutumia kiteuzi cha `body` .
- **Unaondoa** pambizo na nafasi za ndani chaguo-msingi za kivinjari kwa udhibiti bora
- **Unaweka mitindo** kwa elementi zote za vichwa kwa kutumia rangi, upangaji na nafasi
- **Unatumia** `rem` kama vipimo vya ukubwa wa fonti unaoweza kurekebishwa na unaofikika

Ingawa viteuzi vya elementi vinafaa kwa mitindo ya jumla, utahitaji viteuzi mahususi zaidi ili kuweka mitindo kwa vipengele vya kibinafsi kama mimea katika terrarium yako.

### Viteuzi vya ID kwa Elementi za Kipekee

Viteuzi vya ID hutumia alama ya `#` na kulenga elementi zenye sifa maalum za `id` . Kwa kuwa ID lazima ziwe za kipekee kwenye ukurasa, zinafaa kwa kuweka mitindo kwa elementi maalum za kibinafsi kama makontena yetu ya mimea ya kushoto na kulia.

Hebu tuunde mitindo ya makontena ya pembeni ya terrarium yetu ambamo mimea itakaa:

```css
#left-container {
  background-color: #f5f5f5;
  width: 15%;
  left: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#right-container {
  background-color: #f5f5f5;
  width: 15%;
  right: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}
```

**Haya ndiyo msimbo huu unayotimiza:**
- **Unaweka** makontena kwenye kingo za mbali za kushoto na kulia kwa kutumia uwekaji wa `absolute` .
- **Unatumia** `vh` (urefu wa eneo la kivinjari) kama kipimo cha urefu unaoitikia ukubwa wa skrini
- **Unatumia** `box-sizing: border-box` ili nafasi ya ndani ijumuishwe katika upana wa jumla
- **Unaondoa** vipimo visivyohitajika vya `px` kutoka kwenye thamani za sifuri ili msimbo uwe safi zaidi
- **Unaweka** rangi hafifu ya usuli inayopendeza macho zaidi kuliko kijivu kilichokolea

✅ **Changamoto ya Ubora wa Msimbo**: Angalia jinsi CSS hii inavyokiuka kanuni ya DRY (Usijirudie) . Je, unaweza kuuboresha msimbo huu kwa kutumia ID na class?

**Mbinu iliyoboreshwa:**
```html
<div id="left-container" class="container"></div>
<div id="right-container" class="container"></div>
```

```css
.container {
  background-color: #f5f5f5;
  width: 15%;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#left-container {
  left: 0;
}

#right-container {
  right: 0;
}
```

### Viteuzi vya Class kwa Mitindo Inayotumika Tena

Viteuzi vya class hutumia alama ya `.` na vinafaa unapotaka kutumia mitindo ileile kwa elementi nyingi. Tofauti na ID, class zinaweza kutumika tena katika HTML yako yote, na hivyo zinafaa kwa mifumo thabiti ya mitindo.

Katika terrarium yetu, kila mmea unahitaji mitindo inayofanana lakini pia unahitaji uwekaji wake binafsi. Tutatumia mchanganyiko wa class kwa mitindo ya pamoja na ID kwa uwekaji wa kipekee.

**Huu ndio muundo wa HTML wa kila mmea:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**Ufafanuzi wa elementi muhimu:**
- **Unatumia** `class="plant-holder"` kwa mitindo thabiti ya makontena ya mimea yote
- **Unatumia** `class="plant"` kwa mitindo na tabia za pamoja za picha
- **Unajumuisha** ya kipekee `id="plant1"` kwa uwekaji binafsi na mwingiliano wa JavaScript
- **Unatoa** maandishi mbadala yenye maelezo ili kufanya maudhui yafikike kwa visoma skrini

Sasa ongeza mitindo hii kwenye faili yako ya `style.css` :

```css
.plant-holder {
  position: relative;
  height: 13%;
  left: -0.6rem;
}

.plant {
  position: absolute;
  max-width: 150%;
  max-height: 150%;
  z-index: 2;
  transition: transform 0.3s ease;
}

.plant:hover {
  transform: scale(1.05);
}
```

**Kufafanua mitindo hii:**
- **Unaunda** uwekaji wa jamaa kwa kishikio cha mmea ili kuweka muktadha wa uwekaji
- **Unaweka** urefu wa kila kishikio cha mmea kuwa 13%, na kuhakikisha mimea yote inatoshea wima bila kusogeza ukurasa
- **Unasogeza** vishikio kidogo kushoto ili kuiweka mimea katikati vizuri zaidi ndani ya makontena yake
- **Unaruhusu** mimea ibadilishe ukubwa kulingana na skrini kwa kutumia sifa za `max-width` na `max-height` .
- **Unatumia** `z-index` kuweka mimea juu ya elementi nyingine katika terrarium
- **Unaongeza** athari hafifu ya kuelea kwa kutumia mabadiliko ya CSS ili kuboresha mwingiliano wa mtumiaji

✅ **Fikra Tunduizi**: Kwa nini tunahitaji viteuzi vyote viwili, `.plant-holder` na `.plant` ? Nini kingetokea kama tungejaribu kutumia kimoja tu?

> 💡 **Muundo wa Ubunifu**: Kontena (`.plant-holder`) hudhibiti mpangilio na uwekaji, huku maudhui (`.plant`) yakidhibiti mwonekano na ubadilishaji wa ukubwa. Mgawanyo huu hurahisisha matengenezo ya msimbo na kuufanya uwe rahisi kubadilika.

## Kuelewa Uwekaji wa CSS

Uwekaji wa CSS ni kama kuwa mkurugenzi wa jukwaa la tamthilia - unaelekeza kila mwigizaji asimame wapi na asogeeje kwenye jukwaa. Waigizaji wengine hufuata mpangilio wa kawaida, huku wengine wakihitaji uwekaji maalum ili kuleta athari ya kisanaa.

Ukielewa uwekaji, changamoto nyingi za mpangilio zinakuwa rahisi kutatua. Unahitaji upau wa urambazaji unaobaki juu watumiaji wanaposogeza ukurasa? Uwekaji unashughulikia hilo. Unataka kidokezo kinachoonekana mahali maalum? Huo pia ni uwekaji.

### Thamani Tano za Uwekaji

```mermaid
quadrantChart
    title CSS Positioning Strategy
    x-axis Document Flow --> Removed from Flow
    y-axis Static Position --> Precise Control
    quadrant-1 Absolute
    quadrant-2 Fixed
    quadrant-3 Static
    quadrant-4 Sticky
    
    Static: [0.2, 0.2]
    Relative: [0.3, 0.6]
    Absolute: [0.8, 0.8]
    Fixed: [0.9, 0.7]
    Sticky: [0.5, 0.9]
```

| Thamani ya Uwekaji | Tabia | Matumizi |
|----------------|----------|----------|
| `static` | Mtiririko chaguo-msingi, hupuuza top/left/right/bottom | Mpangilio wa kawaida wa hati |
| `relative` | Imewekwa kwa kuzingatia nafasi yake ya kawaida | Marekebisho madogo, kuunda muktadha wa uwekaji |
| `absolute` | Imewekwa kwa kuzingatia elementi kuu ya karibu zaidi iliyo na uwekaji | Uwekaji sahihi, tabaka zinazofunika |
| `fixed` | Imewekwa kwa kuzingatia eneo la kivinjari | Pau za urambazaji, elementi zinazoelea |
| `sticky` | Hubadilika kati ya relative na fixed kulingana na usogezaji | Vichwa vinavyobaki mahali pake wakati wa kusogeza |

### Uwekaji katika Terrarium Yetu

Terrarium yetu hutumia mchanganyiko wa kimkakati wa aina za uwekaji ili kuunda mpangilio unaotakiwa:

```css
/* Container positioning */
.container {
  position: absolute; /* Removes from normal flow */
  /* ... other styles ... */
}

/* Plant holder positioning */
.plant-holder {
  position: relative; /* Creates positioning context */
  /* ... other styles ... */
}

/* Plant positioning */
.plant {
  position: absolute; /* Allows precise placement within holder */
  /* ... other styles ... */
}
```

**Kuelewa mkakati wa uwekaji:**
- **Makontena ya absolute** huondolewa kwenye mtiririko wa kawaida wa hati na kuwekwa kwenye kingo za skrini
- **Vishikio vya mimea vya relative** huunda muktadha wa uwekaji huku vikibaki katika mtiririko wa hati
- **Mimea ya absolute** inaweza kuwekwa kwa usahihi ndani ya kontena zake za relative
- **Mchanganyiko huu** huruhusu mimea kupangwa kwa safu wima huku kila mmoja ukiweza kuwekwa kivyake

> 🎯 **Kwa Nini Hili Ni Muhimu**: Vipengele vya `plant` vinahitaji uwekaji wa absolute ili viweze kuburuzwa katika somo linalofuata. Uwekaji wa absolute huviondoa kwenye mtiririko wa kawaida wa mpangilio, na hivyo kufanya mwingiliano wa kuburuta na kudondosha uwezekane.

✅ **Wakati wa Kufanya Majaribio**: Jaribu kubadilisha thamani za uwekaji na uangalie matokeo:
- Nini hutokea ukibadilisha `.container` kutoka `absolute` hadi `relative`?
- Mpangilio hubadilikaje ikiwa `.plant-holder` itatumia `absolute` badala ya `relative`?
- Nini hutokea unapobadilisha `.plant` hadi uwekaji wa `relative`?

### 🔄 **Ukaguzi wa Ufundishaji**
**Umilisi wa Uwekaji wa CSS**: Sitisha ili kuthibitisha uelewa wako:
- ✅ Je, unaweza kueleza kwa nini mimea inahitaji uwekaji wa absolute ili iweze kuburuzwa na kudondoshwa?
- ✅ Je, unaelewa jinsi kontena za relative zinavyounda muktadha wa uwekaji?
- ✅ Kwa nini kontena za pembeni zinatumia uwekaji wa absolute?
- ✅ Nini kingetokea ikiwa ungeondoa matamko yote ya position?

**Uhusiano na Maisha Halisi**: Fikiria jinsi uwekaji wa CSS unavyofanana na mpangilio wa vitu katika maisha halisi:
- **Static**: Vitabu kwenye rafu (mpangilio wa kawaida)
- **Relative**: Kusogeza kitabu kidogo huku kikibaki mahali pake
- **Absolute**: Kuweka alama ya ukurasa kwenye nambari kamili ya ukurasa
- **Fixed**: Dokezo linalonata linalobaki kuonekana unapogeuza kurasa

## Kujenga Terrarium kwa CSS

Sasa tutajenga chupa ya kioo kwa kutumia CSS pekee - hakuna picha wala programu ya michoro inayohitajika.

Kuunda kioo kinachoonekana halisi, vivuli, na athari za kina kwa kutumia uwekaji na uwazi kunaonyesha uwezo wa CSS wa kuunda taswira. Mbinu hii inafanana na jinsi wasanifu wa majengo katika harakati ya Bauhaus walivyotumia maumbo rahisi ya kijiometri kuunda miundo changamano na mizuri. Ukishaelewa kanuni hizi, utazitambua mbinu za CSS zinazotumika katika miundo mingi ya wavuti.

```mermaid
flowchart LR
    A[Jar Top] --> E[Complete Terrarium]
    B[Jar Walls] --> E
    C[Dirt Layer] --> E
    D[Jar Bottom] --> E
    F[Glass Effects] --> E
    
    A1["50% width<br/>5% height<br/>Top position"] --> A
    B1["60% width<br/>80% height<br/>Rounded corners<br/>0.5 opacity"] --> B
    C1["60% width<br/>5% height<br/>Dark brown<br/>Bottom layer"] --> C
    D1["50% width<br/>1% height<br/>Bottom position"] --> D
    F1["Subtle shadows<br/>Transparency<br/>Z-index layering"] --> F
    
    style E fill:#d1e1df,stroke:#3a241d
    style A fill:#e8f5e8
    style B fill:#e8f5e8
    style C fill:#8B4513
    style D fill:#e8f5e8
```

### Kuunda Vipengele vya Chupa ya Kioo

Hebu tujenge chupa ya terrarium kipande baada ya kipande. Kila sehemu hutumia uwekaji wa absolute na vipimo vinavyotegemea asilimia kwa muundo unaojibadilisha kulingana na skrini:

```css
.jar-walls {
  height: 80%;
  width: 60%;
  background: #d1e1df;
  border-radius: 1rem;
  position: absolute;
  bottom: 0.5%;
  left: 20%;
  opacity: 0.5;
  z-index: 1;
  box-shadow: inset 0 0 2rem rgba(0, 0, 0, 0.1);
}

.jar-top {
  width: 50%;
  height: 5%;
  background: #d1e1df;
  position: absolute;
  bottom: 80.5%;
  left: 25%;
  opacity: 0.7;
  z-index: 1;
  border-radius: 0.5rem 0.5rem 0 0;
}

.jar-bottom {
  width: 50%;
  height: 1%;
  background: #d1e1df;
  position: absolute;
  bottom: 0;
  left: 25%;
  opacity: 0.7;
  border-radius: 0 0 0.5rem 0.5rem;
}

.dirt {
  width: 60%;
  height: 5%;
  background: #3a241d;
  position: absolute;
  border-radius: 0 0 1rem 1rem;
  bottom: 1%;
  left: 20%;
  opacity: 0.7;
  z-index: -1;
}
```

**Kuelewa ujenzi wa terrarium:**
- **Hutumia** vipimo vinavyotegemea asilimia ili ukubwa ujirekebishe kwa uwiano kwenye saizi zote za skrini
- **Huweka** vipengele kwa absolute ili kuvipanga kwa safu na kuvilinganisha kwa usahihi
- **Hutumia** viwango tofauti vya opacity ili kuunda athari ya uwazi wa kioo
- **Hutekeleza** uwekaji wa tabaka wa `z-index` ili mimea ionekane ndani ya chupa
- **Huongeza** kivuli hafifu cha kisanduku na border-radius iliyoboreshwa ili mwonekano uwe halisi zaidi

### Muundo Unaobadilika kwa Asilimia

Angalia jinsi vipimo vyote vinavyotumia asilimia badala ya thamani zisizobadilika za pikseli:

**Kwa nini hili ni muhimu:**
- **Huhakikisha** terrarium inabadilika kwa uwiano kwenye skrini ya saizi yoyote
- **Hudumisha** uhusiano wa mwonekano kati ya vipengele vya chupa
- **Hutoa** matumizi thabiti kuanzia simu za mkononi hadi skrini kubwa za kompyuta
- **Hurusu** muundo kujirekebisha bila kuharibu mpangilio wa mwonekano

### Vipimo vya CSS Vikifanya Kazi

Tunatumia vipimo vya `rem` kwa border-radius, ambavyo hubadilika kulingana na saizi ya fonti ya msingi. Hii huunda miundo inayoweza kufikiwa kwa urahisi zaidi na inayoheshimu mapendeleo ya fonti ya mtumiaji. Pata maelezo zaidi kuhusu [vipimo vya CSS vinavyotegemeana](https://www.w3.org/TR/css-values-3/#font-relative-lengths) katika vipimo rasmi.

✅ **Majaribio ya Mwonekano**: Jaribu kurekebisha thamani hizi na uangalie athari zake:
- Badilisha opacity ya chupa kutoka 0.5 hadi 0.8 – hili linaathirije mwonekano wa kioo?
- Rekebisha rangi ya udongo kutoka `#3a241d` hadi `#8B4513` – hili lina athari gani ya mwonekano?
- Rekebisha `z-index` ya udongo iwe 2 – nini hutokea kwa mpangilio wa tabaka?

### 🔄 **Ukaguzi wa Ufundishaji**
**Uelewa wa Muundo wa Mwonekano wa CSS**: Thibitisha uelewa wako wa CSS ya mwonekano:
- ✅ Vipimo vinavyotegemea asilimia huundaje muundo unaojibadilisha kulingana na skrini?
- ✅ Kwa nini opacity huunda athari ya uwazi wa kioo?
- ✅ z-index ina jukumu gani katika kupanga vipengele kwa tabaka?
- ✅ Thamani za border-radius huundaje umbo la chupa?

**Kanuni ya Muundo**: Angalia jinsi tunavyounda taswira changamano kwa kutumia maumbo rahisi:
1. **Mistatili** → **Mistatili yenye pembe za mviringo** → **Vipengele vya chupa**
2. **Rangi tambarare** → **Opacity** → **Athari ya kioo**
3. **Vipengele vya kibinafsi** → **Muundo wa tabaka** → **Mwonekano wa 3D**

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Wakala kukamilisha changamoto ifuatayo:

**Maelezo:** Unda uhuishaji wa CSS unaofanya mimea ya terrarium iyumbe taratibu huku na huko, ukiiga athari ya upepo wa kawaida. Hii itakusaidia kufanya mazoezi ya uhuishaji wa CSS, mabadiliko ya umbo na fremu muhimu huku ukiboresha mvuto wa mwonekano wa terrarium yako.

**Maelekezo:** Ongeza uhuishaji wa fremu muhimu za CSS ili kufanya mimea iliyo kwenye terrarium iyumbe taratibu kutoka upande mmoja hadi mwingine. Unda uhuishaji wa kuyumba unaozungusha kila mmea kidogo (digrii 2-3) kushoto na kulia kwa muda wa sekunde 3-4, kisha uutumie kwenye darasa la `.plant`. Hakikisha uhuishaji unajirudia bila kikomo na una kitendakazi cha kurahisisha mwendo ili uwe wa kawaida.

Pata maelezo zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto: Kuongeza Miale Inayoakisiwa kwenye Kioo

Uko tayari kuboresha terrarium yako kwa miale inayoakisiwa kwenye kioo inayoonekana halisi? Mbinu hii itaongeza kina na uhalisia kwenye muundo.

Utaunda vimulimuli hafifu vinavyoiga jinsi mwanga unavyoakisiwa kwenye nyuso za kioo. Mbinu hii inafanana na jinsi wachoraji wa Renaissance kama Jan van Eyck walivyotumia mwanga na miale inayoakisiwa kufanya kioo kilichopakwa rangi kionekane chenye vipimo vitatu. Hivi ndivyo unavyolenga kuunda:

![terrarium iliyokamilika](../../../../translated_images/sw/terrarium-final.2f07047ffc597d0a.webp)

**Changamoto yako:**
- **Unda** maumbo ya mviringo meupe au yenye rangi nyepesi kwa ajili ya miale inayoakisiwa kwenye kioo
- **Yaweke** kimkakati upande wa kushoto wa chupa
- **Tumia** opacity na athari za ukungu zinazofaa ili kuakisi mwanga kwa uhalisia
- **Tumia** `border-radius` kuunda maumbo ya asili yanayofanana na mapovu
- **Fanya majaribio** kwa kutumia gradient au vivuli vya kisanduku ili kuongeza uhalisia

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/18)

## Panua Ujuzi Wako wa CSS

CSS inaweza kuonekana changamano mwanzoni, lakini kuelewa dhana hizi za msingi hujenga msingi imara wa kujifunza mbinu za hali ya juu zaidi.

**Maeneo yanayofuata ya kujifunza CSS:**
- **Flexbox** - hurahisisha upangiliaji na usambazaji wa vipengele
- **CSS Grid** - hutoa zana zenye nguvu za kuunda mipangilio changamano
- **Vigezo vya CSS** - hupunguza marudio na kurahisisha udumishaji
- **Muundo unaojibadilisha kulingana na skrini** - huhakikisha tovuti zinafanya kazi vizuri kwenye skrini za saizi tofauti

### Nyenzo za Kujifunza Zinazoingiliana

Fanya mazoezi ya dhana hizi kwa kutumia michezo hii ya kufurahisha na ya vitendo:
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) - Jifunze Flexbox kupitia changamoto za kufurahisha
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) - Jifunze CSS Grid kwa kukuza karoti pepe
- 🎯 [CSS Battle](https://cssbattle.dev/) - Jaribu ujuzi wako wa CSS kwa changamoto za uandishi wa msimbo

### Mafunzo ya Ziada

Ili kujifunza misingi ya CSS kwa kina, kamilisha moduli hii ya Microsoft Learn: [Pamba programu yako ya HTML kwa CSS](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua DevTools na ukague mitindo ya CSS kwenye tovuti yoyote kwa kutumia paneli ya Elements
- [ ] Unda faili rahisi ya CSS na uiunganishe na ukurasa wa HTML
- [ ] Jaribu kubadilisha rangi kwa kutumia mbinu tofauti: hex, RGB na majina ya rangi
- [ ] Fanya mazoezi ya muundo wa kisanduku kwa kuongeza padding na margin kwenye div

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na ukague misingi ya CSS
- [ ] Pamba ukurasa wako wa HTML kwa fonti, rangi na nafasi
- [ ] Unda mpangilio rahisi kwa kutumia flexbox au grid
- [ ] Fanya majaribio ya mabadiliko ya CSS kwa athari laini
- [ ] Fanya mazoezi ya muundo unaojibadilisha kulingana na skrini kwa kutumia media queries

### 📅 **Safari Yako ya CSS ya Wiki Moja**
- [ ] Kamilisha kazi ya kupanga mtindo wa terrarium kwa ubunifu
- [ ] Fanya umilisi wa CSS Grid kwa kujenga mpangilio wa matunzio ya picha
- [ ] Jifunze uhuishaji wa CSS ili kufanya miundo yako ivutie
- [ ] Chunguza vichakataji awali vya CSS kama Sass au Less
- [ ] Jifunze kanuni za muundo na uzitumie kwenye CSS yako
- [ ] Changanua na uunde upya miundo ya kuvutia unayoipata mtandaoni

### 🌟 **Umilisi wa Muundo wa Mwezi Mzima**
- [ ] Jenga mfumo kamili wa muundo wa tovuti unaojibadilisha kulingana na skrini
- [ ] Jifunze CSS-in-JS au mifumo ya matumizi ya kwanza kama Tailwind
- [ ] Changia miradi ya programu huria kwa kuboresha CSS
- [ ] Fanya umilisi wa dhana za CSS za hali ya juu kama sifa maalum za CSS na containment
- [ ] Unda maktaba za vipengele vinavyoweza kutumiwa tena kwa kutumia CSS ya moduli
- [ ] Wasaidie wengine wanaojifunza CSS na ushiriki ujuzi wako wa muundo

## 🎯 Ratiba Yako ya Kumudu CSS

```mermaid
timeline
    title CSS Learning Progression
    
    section Foundation (10 minutes)
        File Connection: Link CSS to HTML
                       : Understand cascade rules
                       : Learn inheritance basics
        
    section Selectors (15 minutes)
        Targeting Elements: Element selectors
                          : Class patterns
                          : ID specificity
                          : Combinators
        
    section Box Model (20 minutes)
        Layout Fundamentals: Margin and padding
                           : Border properties
                           : Content sizing
                           : Box-sizing behavior
        
    section Positioning (25 minutes)
        Element Placement: Static vs relative
                         : Absolute positioning
                         : Z-index layering
                         : Responsive units
        
    section Visual Design (30 minutes)
        Styling Mastery: Colors and opacity
                       : Shadows and effects
                       : Transitions
                       : Transform properties
        
    section Responsive Design (45 minutes)
        Multi-Device Support: Media queries
                            : Flexible layouts
                            : Mobile-first approach
                            : Viewport optimization
        
    section Advanced Techniques (1 week)
        Modern CSS: Flexbox layouts
                  : CSS Grid systems
                  : Custom properties
                  : Animation keyframes
        
    section Professional Skills (1 month)
        CSS Architecture: Component patterns
                        : Maintainable code
                        : Performance optimization
                        : Cross-browser compatibility
```

### 🛠️ Muhtasari wa Zana Zako za CSS

Baada ya kukamilisha somo hili, sasa una:
- **Uelewa wa Cascade**: Jinsi mitindo inavyorithiwa na kubatilishana
- **Umilisi wa Selectors**: Kulenga vipengele kwa usahihi kwa kutumia elements, classes na IDs
- **Ujuzi wa Uwekaji**: Kuweka vipengele kimkakati na kuvipanga kwa tabaka
- **Muundo wa Mwonekano**: Kuunda athari za kioo, vivuli na uwazi
- **Mbinu za Muundo Unaobadilika**: Mipangilio inayotegemea asilimia inayojirekebisha kwa skrini yoyote
- **Upangaji wa Msimbo**: Muundo safi na rahisi kudumisha wa CSS
- **Mbinu za Kisasa**: Kutumia vipimo vinavyotegemeana na mifumo ya muundo inayofikika

**Hatua Zinazofuata**: Terrarium yako sasa ina muundo (HTML) na mtindo (CSS). Somo la mwisho litaongeza mwingiliano kwa kutumia JavaScript!

## Kazi

[Urekebishaji wa CSS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->