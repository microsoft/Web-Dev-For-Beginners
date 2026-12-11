# Misingi ya JavaScript: Aina za Data

![Misingi ya JavaScript - Aina za data](../../../../translated_images/sw/webdev101-js-datatypes.4cc470179730702c.webp)
> Mchoro wa maelezo na [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your JavaScript Data Types Adventure
    section Foundation
      Variables & Constants: 5: You
      Declaration Syntax: 4: You
      Assignment Concepts: 5: You
    section Core Types
      Numbers & Math: 4: You
      Strings & Text: 5: You
      Booleans & Logic: 4: You
    section Apply Knowledge
      Type Conversion: 4: You
      Real-world Examples: 5: You
      Best Practices: 5: You
```

Aina za data ni miongoni mwa dhana za msingi katika JavaScript ambazo utakutana nazo katika kila programu unayoandika. Fikiria aina za data kama mfumo wa kuhifadhi nyaraka uliotumiwa na wasimamizi wa maktaba wa kale huko Alexandria – walikuwa na sehemu maalum za magombo ya mashairi, hisabati na rekodi za historia. JavaScript hupanga taarifa kwa njia sawa, kwa kutumia makundi tofauti kwa aina tofauti za data.

Katika somo hili, tutachunguza aina kuu za data zinazofanya JavaScript ifanye kazi. Utajifunza jinsi ya kushughulikia nambari, maandishi na thamani za kweli/sikweli, na kuelewa kwa nini kuchagua aina sahihi ni muhimu kwa programu zako. Dhana hizi zinaweza kuonekana ngumu kueleweka mwanzoni, lakini kwa mazoezi zitakuwa rahisi kwako.

Kuelewa aina za data kutafanya kila kitu kingine katika JavaScript kieleweke zaidi. Kama vile wasanifu wanavyohitaji kuelewa vifaa tofauti vya ujenzi kabla ya kujenga kanisa kuu, misingi hii itasaidia kila kitu utakachojenga kuanzia sasa.

## Jaribio la Kabla ya Somo
[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/7)

Somo hili linahusu misingi ya JavaScript, lugha inayowezesha mwingiliano kwenye wavuti.

> Unaweza kuchukua somo hili kwenye [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101-variables/?WT.mc_id=academic-77807-sagibbon)!

[![Vigezo](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Variables in JavaScript")

[![Aina za Data katika JavaScript](https://img.youtube.com/vi/AWfA95eLdq8/0.jpg)](https://youtube.com/watch?v=AWfA95eLdq8 "Data Types in JavaScript")

> 🎥 Bofya picha zilizo hapo juu kwa video kuhusu vigezo na aina za data

Tuanze na vigezo na aina za data zinazohifadhiwa ndani yake!

```mermaid
mindmap
  root((JavaScript Data))
    Variables
      let myVar
      const PI = 3.14
      var oldStyle
    Primitive Types
      number
        42
        3.14
        -5
      string
        "Hello"
        'World'
        `Template`
      boolean
        true
        false
      undefined
      null
    Operations
      Arithmetic
        + - * / %
      String Methods
        concatenation
        template literals
      Type Conversion
        implicit
        explicit
```

## Vigezo

Vigezo ni vipengele vya msingi katika uandishi wa programu. Kama mitungi yenye lebo ambayo wanakemia wa zama za kati walitumia kuhifadhi dutu tofauti, vigezo hukuruhusu kuhifadhi taarifa na kuzipa jina linalozielezea ili uweze kuzirejelea baadaye. Unahitaji kukumbuka umri wa mtu? Uuhifadhi katika kigezo kinachoitwa `age`. Unataka kufuatilia jina la mtumiaji? Lihifadhi katika kigezo kinachoitwa `userName`.

Tutazingatia mbinu ya kisasa ya kuunda vigezo katika JavaScript. Mbinu utakazojifunza hapa zinatokana na miaka mingi ya mabadiliko ya lugha na mazoea bora yaliyotengenezwa na jumuiya ya watengenezaji programu.

Kuunda na **kutangaza** kigezo kunafuata sintaksia hii **[keyword] [name]**. Ina sehemu mbili:

- **Neno kuu**. Tumia `let` kwa vigezo vinavyoweza kubadilika, au `const` kwa thamani zinazobaki zilezile.
- **Jina la kigezo**, hili ni jina linaloelezea kigezo ambalo unalichagua mwenyewe.

✅ Neno kuu `let` lilianzishwa katika ES6 na hukipa kigezo chako kile kinachoitwa _wigo wa blok​u_. Inapendekezwa utumie `let` au `const` badala ya neno kuu la zamani `var` . Tutajifunza zaidi kuhusu wigo wa bloku katika sehemu zijazo.

### Zoezi - kufanya kazi na vigezo

1. **Tangaza kigezo**. Tuanze kwa kuunda kigezo chetu cha kwanza:

    ```javascript
    let myVariable;
    ```

   **Hii inatimiza nini:**
   - Hii inaiambia JavaScript iunde eneo la kuhifadhi linaloitwa `myVariable`
   - JavaScript hutenga nafasi kwenye kumbukumbu kwa ajili ya kigezo hiki
   - Kigezo hiki hakina thamani kwa sasa (undefined)

2. **Kipe thamani**. Sasa tuweke kitu kwenye kigezo chetu:

    ```javascript
    myVariable = 123;
    ```

   **Jinsi ukabidhi wa thamani unavyofanya kazi:**
   - Opereta ya `=` hukabidhi thamani 123 kwa kigezo chetu
   - Kigezo sasa kina thamani hii badala ya kutokuwa na thamani
   - Unaweza kurejelea thamani hii katika msimbo wako wote kwa kutumia `myVariable`

   > Kumbuka: matumizi ya `=` katika somo hili yanamaanisha tunatumia "opereta ya ukabidhi", inayotumika kuweka thamani kwenye kigezo. Haionyeshi usawa.

3. **Fanya kwa njia bora**. Kwa hakika, tuunganishe hatua hizo mbili:

    ```javascript
    let myVariable = 123;
    ```

    **Mbinu hii ina ufanisi zaidi:**
    - Unatangaza kigezo na kukikabidhi thamani katika kauli moja
    - Hili ni zoea la kawaida miongoni mwa watengenezaji programu
    - Linapunguza urefu wa msimbo huku likidumisha uwazi

4. **Badili uamuzi wako**. Je, tukitaka kuhifadhi nambari tofauti?

   ```javascript
   myVariable = 321;
   ```

   **Kuelewa ukabidhi upya:**
   - Kigezo sasa kina 321 badala ya 123
   - Thamani ya awali inabadilishwa – vigezo huhifadhi thamani moja tu kwa wakati mmoja
   - Uwezo huu wa kubadilika ndio sifa kuu ya vigezo vinavyotangazwa kwa kutumia `let`

   ✅ Jaribu! Unaweza kuandika JavaScript moja kwa moja kwenye kivinjari chako. Fungua dirisha la kivinjari na uende kwenye Developer Tools. Kwenye konsoli, utapata sehemu ya kuingiza amri; andika `let myVariable = 123`, bonyeza Enter, kisha andika `myVariable`. Nini kinatokea? Kumbuka, utajifunza zaidi kuhusu dhana hizi katika masomo yajayo.

### 🧠 **Jaribio la Uelewa wa Vigezo: Kuvizoea**

**Hebu tuone jinsi unavyoelewa vigezo:**
- Je, unaweza kueleza tofauti kati ya kutangaza kigezo na kukikabidhi thamani?
- Nini kinatokea ukijaribu kutumia kigezo kabla ya kukitangaza?
- Ni wakati gani ungechagua `let` badala ya `const` kwa kigezo?

```mermaid
stateDiagram-v2
    [*] --> Declared: let myVar
    Declared --> Assigned: myVar = 123
    Assigned --> Reassigned: myVar = 456
    Assigned --> [*]: Variable ready!
    Reassigned --> [*]: Updated value
    
    note right of Declared
        Variable exists but
        has no value (undefined)
    end note
    
    note right of Assigned
        Variable contains
        the value 123
    end note
```

> **Kidokezo cha haraka**: Fikiria vigezo kama masanduku ya kuhifadhia yenye lebo. Unaunda sanduku (`let`), unaweka kitu ndani yake (`=`), na baadaye unaweza kubadilisha yaliyomo ikihitajika!

## Konstanti

Wakati mwingine unahitaji kuhifadhi taarifa ambazo hazipaswi kamwe kubadilika wakati programu inatekelezwa. Fikiria konstanti kama kanuni za hisabati ambazo Euclid alianzisha katika Ugiriki ya kale – baada ya kuthibitishwa na kurekodiwa, zilibaki bila kubadilika kwa marejeleo ya baadaye.

Konstanti hufanya kazi sawa na vigezo, lakini zina kizuizi muhimu: ukishazikabidhi thamani, haiwezi kubadilishwa. Kutobadilika huku husaidia kuzuia mabadiliko ya bahati mbaya kwa thamani muhimu katika programu yako.

Kutangaza na kuweka thamani ya mwanzo ya konstanti kunafuata dhana zilezile za kigezo, isipokuwa kwa neno kuu `const` . Konstanti kwa kawaida hutangazwa kwa herufi kubwa pekee.

```javascript
const MY_VARIABLE = 123;
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Unaunda** konstanti inayoitwa `MY_VARIABLE` yenye thamani 123
- **Unatumia** utaratibu wa kuandika majina ya konstanti kwa herufi kubwa
- **Unazuia** mabadiliko yoyote ya baadaye kwa thamani hii

Konstanti zina sheria kuu mbili:

- **Lazima uzikabidhi thamani mara moja** – konstanti zisizo na thamani haziruhusiwi!
- **Huwezi kamwe kubadilisha thamani hiyo** – JavaScript itatoa hitilafu ukijaribu. Hebu tuone ninachomaanisha:

   **Thamani sahili** - Yafuatayo HAYARUHUSIWI:
   
      ```javascript
      const PI = 3;
      PI = 4; // not allowed
      ```

   **Unachohitaji kukumbuka:**
   - **Majaribio** ya kukabidhi tena thamani kwa konstanti yatasababisha hitilafu
   - **Hulinda** thamani muhimu dhidi ya mabadiliko ya bahati mbaya
   - **Huhakikisha** thamani inabaki ileile katika programu yako yote
 
   **Rejeleo la objekti limelindwa** - Yafuatayo HAYARUHUSIWI:
   
      ```javascript
      const obj = { a: 3 };
      obj = { b: 5 } // not allowed
      ```

   **Kuelewa dhana hizi:**
   - **Huzuia** kubadilisha objekti nzima kwa kuweka mpya
   - **Hulinda** rejeleo la objekti ya awali
   - **Hudumisha** utambulisho wa objekti kwenye kumbukumbu

    **Object value is not protected** - The following IS allowed:
    
      ```javascript
      const obj = { a: 3 };
      obj.a = 5;  // allowed
      ```

      **Breaking down what happens here:**
      - **Modifies** the property value inside the object
      - **Keeps** the same object reference
      - **Demonstrates** that object contents can change while the reference stays constant

   > Kumbuka, `const` inamaanisha kuwa rejeleo limelindwa dhidi ya kukabidhiwa upya. Hata hivyo, thamani si _isiyobadilika_ na inaweza kubadilika, hasa ikiwa ni muundo changamano kama objekti.

## Aina za Data

JavaScript hupanga taarifa katika makundi tofauti yanayoitwa aina za data. Dhana hii inafanana na jinsi wasomi wa kale walivyopanga maarifa – Aristotle alitofautisha aina mbalimbali za hoja, akijua kwamba kanuni za mantiki hazingeweza kutumika kwa namna ileile katika mashairi, hisabati na falsafa ya asili.

Aina za data ni muhimu kwa sababu operesheni tofauti hufanya kazi na aina tofauti za taarifa. Kama vile huwezi kufanya hesabu kwa jina la mtu au kupanga mlinganyo wa hisabati kwa alfabeti, JavaScript inahitaji aina sahihi ya data kwa kila operesheni. Kuelewa hili huzuia hitilafu na kufanya msimbo wako uwe wa kuaminika zaidi.

Vigezo vinaweza kuhifadhi aina nyingi tofauti za thamani, kama nambari na maandishi. Aina hizi mbalimbali za thamani zinajulikana kama **aina za data**. Aina za data ni sehemu muhimu ya utengenezaji wa programu kwa sababu zinawasaidia watengenezaji kuamua jinsi msimbo unavyopaswa kuandikwa na jinsi programu inavyopaswa kufanya kazi. Aidha, baadhi ya aina za data zina sifa za kipekee zinazosaidia kubadilisha au kutoa taarifa zaidi kutoka kwenye thamani.

✅ Aina za Data pia huitwa aina msingi za data za JavaScript, kwa kuwa ni aina za data za kiwango cha chini kabisa zinazotolewa na lugha hii. Kuna aina 7 za data za msingi: string, number, bigint, boolean, undefined, null na symbol. Chukua muda kufikiria kila moja inaweza kuwakilisha nini. Je, `zebra`ni nini? Na je, `0`? `true`?

### Nambari

Nambari ni aina ya data iliyo rahisi zaidi katika JavaScript. Iwe unatumia nambari kamili kama 42, desimali kama 3.14, au nambari hasi kama -5, JavaScript huzishughulikia kwa namna ileile.

Unakumbuka kigezo chetu cha awali? Ile 123 tuliyohifadhi ilikuwa ya aina ya data ya nambari:

```javascript
let myVariable = 123;
```

**Sifa kuu:**
- JavaScript hutambua thamani za nambari kiotomatiki
- Unaweza kufanya operesheni za hisabati kwa kutumia vigezo hivi
- Hakuna haja ya kutangaza aina ya data waziwazi

Vigezo vinaweza kuhifadhi aina zote za nambari, zikiwemo desimali au nambari hasi. Nambari pia zinaweza kutumika pamoja na opereta za hisabati, zinazozungumziwa katika [sehemu inayofuata](#arithmetic-operators).

```mermaid
flowchart LR
    A["🔢 Numbers"] --> B["➕ Addition"]
    A --> C["➖ Subtraction"]
    A --> D["✖️ Multiplication"]
    A --> E["➗ Division"]
    A --> F["📊 Remainder %"]
    
    B --> B1["1 + 2 = 3"]
    C --> C1["5 - 3 = 2"]
    D --> D1["4 * 3 = 12"]
    E --> E1["10 / 2 = 5"]
    F --> F1["7 % 3 = 1"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

### Opereta za Hisabati

Opereta za hisabati hukuruhusu kufanya hesabu katika JavaScript. Opereta hizi hufuata kanuni zilezile ambazo wanahisabati wametumia kwa karne nyingi – alama zilezile zilizoonekana katika kazi za wasomi kama Al-Khwarizmi, aliyeendeleza namna ya kuandika aljebra.

Opereta hizi hufanya kazi kama unavyotarajia katika hisabati ya kawaida: alama ya jumlisha kwa kujumlisha, alama ya kutoa kwa kutoa, na kadhalika.

Kuna aina kadhaa za opereta za kutumia unapofanya hesabu, na baadhi zimeorodheshwa hapa:

| Alama | Maelezo                                                              | Mfano                          |
| ------ | ------------------------------------------------------------------------ | -------------------------------- |
| `+`    | **Kujumlisha**: Hukokotoa jumla ya nambari mbili                          | `1 + 2 //expected answer is 3`   |
| `-`    | **Kutoa**: Hukokotoa tofauti ya nambari mbili                | `1 - 2 //expected answer is -1`  |
| `*`    | **Kuzidisha**: Hukokotoa zao la nambari mbili                | `1 * 2 //expected answer is 2`   |
| `/`    | **Kugawanya**: Hukokotoa matokeo ya kugawanya nambari mbili                     | `1 / 2 //expected answer is 0.5` |
| `%`    | **Baki**: Hukokotoa baki baada ya kugawanya nambari mbili | `1 % 2 //expected answer is 1`   |

✅ Jaribu! Jaribu operesheni ya hisabati kwenye konsoli ya kivinjari chako. Je, matokeo yanakushangaza?

### 🧮 **Jaribio la Ujuzi wa Hisabati: Kukokotoa kwa Kujiamini**

**Jaribu uelewa wako wa hesabu:**
- Kuna tofauti gani kati ya `/` (kugawanya) na `%` (baki)?
- Je, unaweza kutabiri `10 % 3` ni sawa na nini? (Kidokezo: si 3.33...)
- Kwa nini opereta ya baki inaweza kuwa muhimu katika uandishi wa programu?

```mermaid
pie title "JavaScript Number Operations Usage"
    "Addition (+)" : 35
    "Subtraction (-)" : 20
    "Multiplication (*)" : 20
    "Division (/)" : 15
    "Remainder (%)" : 10
```

> **Matumizi katika maisha halisi**: Opereta ya baki (%) ni muhimu sana kwa kuangalia ikiwa nambari ni shufwa/witiri, kuunda ruwaza, au kupitia array kwa mzunguko!

### String

Katika JavaScript, data ya maandishi huwakilishwa kama string. Neno "string" linatokana na dhana ya herufi au alama zinazounganishwa kwa mfuatano, kama vile waandishi katika monasteri za zama za kati walivyounganisha herufi kuunda maneno na sentensi katika maandishi yao.

String ni za msingi katika utengenezaji wa tovuti. Kila kipande cha maandishi kinachoonyeshwa kwenye tovuti – majina ya watumiaji, lebo za vitufe, ujumbe wa hitilafu na maudhui – hushughulikiwa kama data ya string. Kuelewa string ni muhimu kwa kuunda miingiliano ya watumiaji inayofanya kazi.

String ni mikusanyiko ya herufi na alama iliyo kati ya alama za kunukuu za pekee au mbili.

```javascript
'This is a string'
"This is also a string"
let myString = 'This is a string value stored in a variable';
```

**Kuelewa dhana hizi:**
- **Hutumia** alama za kunukuu za pekee `'` au alama za kunukuu mbili `"` kufafanua string
- **Huhifadhi** data ya maandishi inayoweza kujumuisha herufi, nambari na alama
- **Hukabidhi** thamani za string kwa vigezo ili zitumike baadaye
- **Huhitaji** alama za kunukuu ili kutofautisha maandishi na majina ya vigezo

Kumbuka kutumia alama za kunukuu unapoandika string, la sivyo JavaScript itadhania kuwa ni jina la kigezo.

```mermaid
flowchart TD
    A["📝 Strings"] --> B["Single Quotes"]
    A --> C["Double Quotes"]
    A --> D["Template Literals"]
    
    B --> B1["'Hello World'"]
    C --> C1["\"Hello World\""]
    D --> D1["`Hello \${name}`"]
    
    E["String Operations"] --> F["Concatenation"]
    E --> G["Template Insertion"]
    E --> H["Length & Methods"]
    
    F --> F1["'Hello' + ' ' + 'World'"]
    G --> G1["`Hello \${firstName} \${lastName}`"]
    H --> H1["myString.length"]
    
    style A fill:#e3f2fd
    style E fill:#fff3e0
    style D fill:#e8f5e8
    style G fill:#e8f5e8
```

### Kupangilia String

Kushughulikia string hukuruhusu kuunganisha vipengele vya maandishi, kujumuisha vigezo na kuunda maudhui yanayobadilika kulingana na hali ya programu. Mbinu hii hukuwezesha kuunda maandishi kwa kutumia msimbo.

Mara nyingi unahitaji kuunganisha string kadhaa pamoja – mchakato huu huitwa concatenation.

Ili **kuunganisha** string mbili au zaidi, tumia opereta `+` .

```javascript
let myString1 = "Hello";
let myString2 = "World";

myString1 + myString2 + "!"; //HelloWorld!
myString1 + " " + myString2 + "!"; //Hello World!
myString1 + ", " + myString2 + "!"; //Hello, World!
```

**Hatua kwa hatua, hiki ndicho kinachotokea:**
- **Huunganisha** string kadhaa kwa kutumia opereta `+` .
- **Huunganisha** string moja kwa moja bila nafasi katika mfano wa kwanza
- **Huongeza** herufi za nafasi `" "` kati ya string ili zirahisike kusoma
- **Huingiza** alama za uakifishaji kama koma ili kuunda mpangilio sahihi

✅ Kwa nini `1 + 1 = 2` katika JavaScript, lakini `'1' + '1' = 11?` Fikiria kuhusu hilo. Vipi kuhusu `'1' + 1`?

**Literal za violezo** ni njia nyingine ya kuumbiza mifuatano ya maandishi; badala ya alama za kunukuu, hutumia alama ya backtick. Kitu chochote ambacho si maandishi ya kawaida lazima kiwekwe ndani ya vishikilia nafasi `${ }`. Hii inajumuisha vigeu vyovyote ambavyo vinaweza kuwa mifuatano ya maandishi.

```javascript
let myString1 = "Hello";
let myString2 = "World";

`${myString1} ${myString2}!` //Hello World!
`${myString1}, ${myString2}!` //Hello, World!
```

**Hebu tuelewe kila sehemu:**
- **Hutumia** alama za backtick `` ` `` badala ya alama za kunukuu za kawaida ili kuunda literal za violezo
- **Hupachika** vigeu moja kwa moja kwa kutumia `${}` sintaksia ya vishikilia nafasi
- **Huhifadhi** nafasi na uumbizaji jinsi ulivyoandikwa
- **Hutoa** njia safi zaidi ya kuunda mifuatano changamano yenye vigeu

Unaweza kufikia malengo yako ya uumbizaji kwa kutumia njia yoyote kati ya hizi, lakini literal za violezo huzingatia nafasi na mapumziko ya mistari.

✅ Ungetumia lini literal ya kiolezo badala ya mfuatano wa kawaida?

### 🔤 **Jaribio la Umahiri wa Mifuatano: Kujiamini katika Udhibiti wa Maandishi**

**Tathmini ujuzi wako wa mifuatano:**
- Je, unaweza kueleza kwa nini `'1' + '1'` ni sawa na `'11'` badala ya `2`?
- Ni mbinu ipi ya mifuatano unayoona inasomeka kwa urahisi zaidi: kuunganisha au literal za violezo?
- Nini hutokea ukisahau kuweka alama za kunukuu kuzunguka mfuatano wa maandishi?

```mermaid
stateDiagram-v2
    [*] --> PlainText: "Hello"
    [*] --> Variable: name = "Alice"
    PlainText --> Concatenated: + " " + name
    Variable --> Concatenated
    PlainText --> Template: `Hello ${name}`
    Variable --> Template
    Concatenated --> Result: "Hello Alice"
    Template --> Result
    
    note right of Concatenated
        Traditional method
        More verbose
    end note
    
    note right of Template
        Modern ES6 syntax
        Cleaner & more readable
    end note
```

> **Dokezo la kitaalamu**: Kwa kawaida, literal za violezo hupendelewa kwa kuunda mifuatano changamano kwa sababu zinasomeka kwa urahisi zaidi na hushughulikia vizuri mifuatano ya mistari mingi!

### Thamani za Boolean

Thamani za Boolean huwakilisha aina rahisi zaidi ya data: zinaweza kuwa na mojawapo tu ya thamani mbili – `true` au `false`. Mfumo huu wa mantiki ya jozi unatokana na kazi ya George Boole, mwanahisabati wa karne ya 19 aliyebuni aljebra ya Boolean.

Licha ya urahisi wake, thamani za Boolean ni muhimu kwa mantiki ya programu. Huwezesha msimbo wako kufanya maamuzi kulingana na masharti – kwa mfano, ikiwa mtumiaji ameingia, kitufe kimebofya, au vigezo fulani vimetimizwa.

Thamani za Boolean zinaweza kuwa thamani mbili pekee: `true` au `false`. Thamani za Boolean zinaweza kusaidia kuamua ni mistari ipi ya msimbo itakayoendeshwa masharti fulani yanapotimizwa. Mara nyingi, [viendeshaji](#arithmetic-operators) husaidia kuweka thamani ya Boolean, na mara nyingi utaona na kuandika vigeu vinavyoanzishwa au thamani zake zikisasishwa kwa kutumia kiendeshaji.

```javascript
let myTrueBool = true;
let myFalseBool = false;
```

**Katika yaliyo hapo juu, tumekuwa:**
- **Tumeunda** kigeu kinachohifadhi thamani ya Boolean `true`
- **Tumeonyesha** jinsi ya kuhifadhi thamani ya Boolean `false`
- **Tumetumia** maneno muhimu halisi `true` na `false` (hakuna haja ya alama za kunukuu)
- **Tumeandaa** vigeu hivi vitumike katika kauli za masharti

✅ Kigeu kinaweza kuchukuliwa kuwa 'truthy' ikiwa tathmini yake inatoa thamani ya Boolean `true`. Cha kuvutia ni kwamba, katika JavaScript, [thamani zote ni truthy isipokuwa zile zilizobainishwa kuwa falsy](https://developer.mozilla.org/docs/Glossary/Truthy).

```mermaid
flowchart LR
    A["🔘 Boolean Values"] --> B["true"]
    A --> C["false"]
    
    D["Truthy Values"] --> D1["'hello'"]
    D --> D2["42"]
    D --> D3["[]"]
    D --> D4["{}"]
    
    E["Falsy Values"] --> E1["false"]
    E --> E2["0"]
    E --> E3["''"]
    E --> E4["null"]
    E --> E5["undefined"]
    E --> E6["NaN"]
    
    style B fill:#e8f5e8
    style C fill:#ffebee
    style D fill:#e3f2fd
    style E fill:#fff3e0
```

### 🎯 **Jaribio la Mantiki ya Boolean: Ujuzi wa Kufanya Maamuzi**

**Pima uelewa wako wa Boolean:**
- Kwa nini unadhani JavaScript ina thamani za "truthy" na "falsy" zaidi ya `true` na `false`?
- Je, unaweza kutabiri ni ipi kati ya hizi iliyo falsy: `0`, `"0"`, `[]`, `"false"`?
- Unawezaje kutumia thamani za Boolean kudhibiti mtiririko wa programu?

```mermaid
pie title "Common Boolean Use Cases"
    "Conditional Logic" : 40
    "User State" : 25
    "Feature Toggles" : 20
    "Validation" : 15
```

> **Kumbuka**: Katika JavaScript, thamani 6 pekee ndizo zilizo falsy: `false`, `0`, `""`, `null`, `undefined`, na `NaN`. Thamani nyingine zote ni truthy!

---

## 📊 **Muhtasari wa Zana Zako za Aina za Data**

```mermaid
graph TD
    A["🎯 JavaScript Data Types"] --> B["📦 Variables"]
    A --> C["🔢 Numbers"]
    A --> D["📝 Strings"]
    A --> E["🔘 Booleans"]
    
    B --> B1["let mutable"]
    B --> B2["const immutable"]
    
    C --> C1["42, 3.14, -5"]
    C --> C2["+ - * / %"]
    
    D --> D1["'quotes' or \\\"quotes\\\""]
    D --> D2["`template literals`"]
    
    E --> E1["true or false"]
    E --> E2["truthy vs falsy"]
    
    F["⚡ Key Concepts"] --> F1["Type matters for operations"]
    F --> F2["JavaScript is dynamically typed"]
    F --> F3["Variables can change types"]
    F --> F4["Naming is case-sensitive"]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
    style F fill:#fce4ec
```

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Wakala kukamilisha changamoto ifuatayo:

**Maelezo:** Unda kidhibiti cha taarifa binafsi kinachoonyesha aina zote za data za JavaScript ulizojifunza katika somo hili huku kikishughulikia hali halisi za data.

**Maelekezo:** Tengeneza programu ya JavaScript inayounda kitu cha wasifu wa mtumiaji chenye: jina la mtu (string), umri (number), hali ya kuwa mwanafunzi (boolean), rangi anazopenda kama mkusanyiko, na kitu cha anwani chenye sifa za mtaa, jiji na msimbo wa posta. Jumuisha vitendaji vya kuonyesha taarifa za wasifu na kusasisha sehemu mahususi. Hakikisha unaonyesha uunganishaji wa mifuatano, literal za violezo, hesabu za kimahesabu zinazotumia umri, na mantiki ya Boolean kwa hali ya mwanafunzi.

Pata maelezo zaidi kuhusu [hali ya Wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

JavaScript ina baadhi ya mienendo inayoweza kuwashangaza watengenezaji. Huu hapa mfano wa kawaida wa kuchunguza: jaribu kuandika hili kwenye koni ya kivinjari chako: `let age = 1; let Age = 2; age == Age` na uangalie matokeo. Hurejesha `false` – unaweza kubaini sababu?

Huu ni mmoja tu kati ya mienendo mingi ya JavaScript inayostahili kueleweka. Kuzifahamu tabia hizi za kipekee kutakusaidia kuandika msimbo unaotegemeka zaidi na kutatua matatizo kwa ufanisi zaidi.

## Jaribio la Baada ya Somo
[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/8)

## Pitia na Ujifunze Binafsi

Angalia [orodha hii ya mazoezi ya JavaScript](https://css-tricks.com/snippets/javascript/) na ujaribu moja. Umejifunza nini?

## Kazi ya Nyumbani

[Mazoezi ya Aina za Data](assignment.md)

## 🚀 Ratiba Yako ya Umahiri wa Aina za Data za JavaScript

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua koni ya kivinjari chako na uunde vigeu 3 vyenye aina tofauti za data
- [ ] Jaribu changamoto hii: `let age = 1; let Age = 2; age == Age` na ubaini kwa nini ni false
- [ ] Jizoeze kuunganisha mifuatano kwa kutumia jina lako na nambari unayoipenda
- [ ] Jaribu kuona kinachotokea unapoongeza nambari kwenye mfuatano wa maandishi

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na upitie dhana zozote zinazokuchanganya
- [ ] Unda kikokotoo kidogo kinachojumlisha, kutoa, kuzidisha na kugawanya nambari mbili
- [ ] Tengeneza kiumbiza-jina rahisi kwa kutumia literal za violezo
- [ ] Chunguza tofauti kati ya `==` na `===` viendeshaji vya ulinganisho
- [ ] Jizoeze kubadilisha kati ya aina tofauti za data

### 📅 **Misingi Yako ya JavaScript ya Wiki Moja**
- [ ] Kamilisha kazi ya nyumbani kwa kujiamini na ubunifu
- [ ] Unda kitu cha wasifu binafsi ukitumia aina zote za data ulizojifunza
- [ ] Jizoeze kwa kutumia [mazoezi ya JavaScript kutoka CSS-Tricks](https://css-tricks.com/snippets/javascript/)
- [ ] Tengeneza kithibitishaji rahisi cha fomu kwa kutumia mantiki ya Boolean
- [ ] Jaribu aina za data za mkusanyiko na kitu (muhtasari wa masomo yajayo)
- [ ] Jiunge na jumuiya ya JavaScript na uulize maswali kuhusu aina za data

### 🌟 **Mabadiliko Yako ya Mwezi Mmoja**
- [ ] Jumuisha maarifa ya aina za data katika miradi mikubwa zaidi ya programu
- [ ] Elewa ni lini na kwa nini utumie kila aina ya data katika programu halisi
- [ ] Wasaidie wanaoanza wengine kuelewa misingi ya JavaScript
- [ ] Tengeneza programu ndogo inayosimamia aina tofauti za data za watumiaji
- [ ] Chunguza dhana za kina za aina za data kama vile ulazimishaji wa aina na usawa mkali
- [ ] Changia katika miradi ya JavaScript ya chanzo huria kwa kuboresha nyaraka

### 🧠 **Tathmini ya Mwisho ya Umahiri wa Aina za Data**

**Sherehekea msingi wako wa JavaScript:**
- Ni aina gani ya data iliyokushangaza zaidi kutokana na tabia yake?
- Unajisikia vizuri kiasi gani kueleza tofauti kati ya vigeu na viambatisho kwa rafiki?
- Ni jambo gani la kuvutia zaidi ulilogundua kuhusu mfumo wa aina za JavaScript?
- Unaweza kufikiria kujenga programu gani ya ulimwengu halisi kwa kutumia misingi hii?

```mermaid
journey
    title Your JavaScript Confidence Journey
    section Today
      Confused: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Understanding: 5: You
      Building: 5: You
    section Next Month
      Problem Solving: 5: You
      Teaching Others: 5: You
      Real Projects: 5: You
```

> 💡 **Umejenga msingi!** Kuelewa aina za data ni kama kujifunza alfabeti kabla ya kuandika hadithi. Kila programu ya JavaScript utakayoandika itatumia dhana hizi za msingi. Sasa una vipande vya msingi vya kujenga tovuti shirikishi, programu zinazobadilika na kutatua matatizo ya ulimwengu halisi kwa kutumia msimbo. Karibu katika ulimwengu wa ajabu wa JavaScript! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->