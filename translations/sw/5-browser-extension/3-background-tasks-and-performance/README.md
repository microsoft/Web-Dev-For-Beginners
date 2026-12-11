# Mradi wa Kiendelezi cha Kivinjari Sehemu ya 3: Jifunze kuhusu Kazi za Mandharinyuma na Utendaji

```mermaid
journey
    title Your Performance Optimization Journey
    section Foundation
      Learn browser tools: 3: Student
      Understand profiling: 4: Student
      Identify bottlenecks: 4: Student
    section Extension Features
      Build color system: 4: Student
      Create background tasks: 5: Student
      Update icons dynamically: 5: Student
    section Optimization
      Monitor performance: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

Umewahi kujiuliza ni nini kinachofanya baadhi ya viendelezi vya kivinjari vionekane kuitikia haraka na kwa urahisi, ilhali vingine huonekana kuwa polepole? Siri iko kwenye kile kinachoendelea nyuma ya pazia. Watumiaji wanapobofya kwenye kiolesura cha kiendelezi chako, kuna ulimwengu mzima wa michakato ya mandharinyuma inayosimamia kwa utulivu uchukuaji wa data, masasisho ya aikoni na rasilimali za mfumo.

Hili ndilo somo letu la mwisho katika mfululizo wa viendelezi vya kivinjari, na tutahakikisha kifuatiliaji chako cha alama ya kaboni kinafanya kazi vizuri. Utaongeza masasisho ya aikoni yanayobadilika na kujifunza jinsi ya kutambua matatizo ya utendaji kabla hayajawa matatizo makubwa. Ni kama kurekebisha gari la mashindano - maboresho madogo yanaweza kuleta tofauti kubwa katika jinsi kila kitu kinavyofanya kazi.

Tutakapomaliza, utakuwa na kiendelezi kilichoboreshwa na utaelewa kanuni za utendaji zinazotofautisha programu bora za wavuti na zile bora zaidi. Tuchunguze ulimwengu wa uboreshaji wa vivinjari.

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/27)

### Utangulizi

Katika masomo yetu yaliyopita, ulitengeneza fomu, ukaiunganisha na API, na kushughulikia uchukuaji wa data usio wa kusawazisha. Kiendelezi chako kinaendelea vizuri.

Sasa tunahitaji kuongeza miguso ya mwisho - kama kufanya aikoni ya kiendelezi ibadilishe rangi kulingana na data ya kaboni. Hii inanifanya nikumbuke jinsi NASA ilivyolazimika kuboresha kila mfumo kwenye chombo cha anga za juu cha Apollo. Hawangeweza kuruhusu mizunguko ya uchakataji au kumbukumbu kupotea kwa sababu maisha yalitegemea utendaji. Ingawa kiendelezi chetu cha kivinjari si muhimu kiasi hicho, kanuni zilezile zinatumika - msimbo bora huunda matumizi bora kwa watumiaji.

```mermaid
mindmap
  root((Performance & Background Tasks))
    Browser Performance
      Rendering Pipeline
      Asset Optimization
      DOM Manipulation
      JavaScript Execution
    Profiling Tools
      Developer Tools
      Performance Tab
      Timeline Analysis
      Bottleneck Detection
    Extension Architecture
      Background Scripts
      Content Scripts
      Message Passing
      Icon Management
    Optimization Strategies
      Code Splitting
      Lazy Loading
      Caching
      Resource Compression
    Visual Feedback
      Dynamic Icons
      Color Coding
      Real-time Updates
      User Experience
```

## Misingi ya Utendaji wa Wavuti

Msimbo wako unapofanya kazi kwa ufanisi, watu wanaweza *kuhisi* tofauti. Unajua ile hali ukurasa unapopakia papo hapo au uhuishaji unapotiririka kwa urahisi? Huo ndio utendaji mzuri kazini.

Utendaji hauhusu kasi tu - unahusu kuunda matumizi ya wavuti yanayohisi ya kawaida badala ya kuwa magumu na ya kukatisha tamaa. Katika siku za mwanzo za kompyuta, Grace Hopper aliweka nanosekunde (kipande cha waya chenye urefu wa takriban futi moja) kwenye dawati lake ili kuonyesha umbali ambao mwanga husafiri katika sehemu moja ya bilioni ya sekunde. Hiyo ilikuwa njia yake ya kueleza kwa nini kila mikrosekunde ni muhimu katika kompyuta. Tuchunguze zana za uchunguzi zinazokusaidia kubaini kinachosababisha mambo kuwa polepole.

> "Utendaji wa tovuti unahusu mambo mawili: kasi ya kupakia ukurasa, na kasi ya msimbo wake kufanya kazi." -- [Zack Grossbart](https://www.smashingmagazine.com/2012/06/javascript-profiling-chrome-developer-tools/)

Mada ya jinsi ya kufanya tovuti zako ziwe za kasi ya ajabu kwenye aina zote za vifaa, kwa aina zote za watumiaji, katika hali zote, ni pana sana kama inavyotarajiwa. Hapa kuna mambo ya kuzingatia unapounda mradi wa kawaida wa wavuti au kiendelezi cha kivinjari.

Hatua ya kwanza ya kuboresha tovuti yako ni kuelewa kinachotokea ndani yake. Kwa bahati nzuri, kivinjari chako kina zana madhubuti za uchunguzi zilizojengewa ndani.

```mermaid
flowchart LR
    A[HTML] --> B[Parse]
    B --> C[DOM Tree]
    D[CSS] --> E[Parse]
    E --> F[CSSOM]
    G[JavaScript] --> H[Execute]
    
    C --> I[Render Tree]
    F --> I
    H --> I
    
    I --> J[Layout]
    J --> K[Paint]
    K --> L[Composite]
    L --> M[Display]
    
    subgraph "Critical Rendering Path"
        N["1. Parse HTML"]
        O["2. Parse CSS"]
        P["3. Execute JS"]
        Q["4. Build Render Tree"]
        R["5. Layout Elements"]
        S["6. Paint Pixels"]
        T["7. Composite Layers"]
    end
    
    style M fill:#e8f5e8
    style I fill:#fff3e0
    style H fill:#ffebee
```

Ili kufungua Zana za Wasanidi Programu katika Edge, bofya vitone vitatu kwenye kona ya juu kulia, kisha uende kwenye Zana Zaidi > Zana za Wasanidi Programu. Au tumia njia ya mkato ya kibodi: `Ctrl` + `Shift` + `I` kwenye Windows au `Option` + `Command` + `I` kwenye Mac. Ukiwa hapo, bofya kichupo cha Performance - hapa ndipo utafanya uchunguzi wako.

**Hii hapa zana yako ya uchunguzi wa utendaji:**
- **Fungua** Zana za Wasanidi Programu (utazitumia kila mara kama msanidi programu!)
- **Nenda** kwenye kichupo cha Performance - kifikirie kama kifuatiliaji cha siha ya programu yako ya wavuti
- **Bofya** kitufe cha Record na utazame ukurasa wako ukifanya kazi
- **Chunguza** matokeo ili kubaini kinachosababisha mambo kuwa polepole

Hebu tujaribu hili. Fungua tovuti (Microsoft.com inafaa kwa hili) na ubofye kitufe cha 'Record'. Sasa pakia upya ukurasa na uangalie kifuatiliaji kinaponasa kila kinachotokea. Ukisimamisha kurekodi, utaona uchanganuzi wa kina wa jinsi kivinjari kinavyotekeleza 'scripts', 'renders', na 'paints' kwenye tovuti. Hii inanikumbusha jinsi kituo cha udhibiti wa misheni kinavyofuatilia kila mfumo wakati wa kurusha roketi - unapata data ya wakati halisi kuhusu kinachotokea na wakati gani hasa.

![Kifuatiliaji cha Edge](../../../../translated_images/sw/profiler.5a4a62479c5df01c.webp)

✅ [Nyaraka za Microsoft](https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/performance/?WT.mc_id=academic-77807-sagibbon) zina maelezo mengi zaidi ukitaka kuchunguza kwa kina

> Kidokezo cha kitaalamu: Futa akiba ya kivinjari chako kabla ya kujaribu ili kuona jinsi tovuti yako inavyofanya kazi kwa wageni wanaoitazama kwa mara ya kwanza - kwa kawaida huwa tofauti sana na inavyofanya kazi wanapoitazama tena!

Chagua vipengele vya ratiba ya wasifu ili kuvuta karibu matukio yanayotokea ukurasa wako unapopakia.

Pata muhtasari wa utendaji wa ukurasa wako kwa kuchagua sehemu ya ratiba ya wasifu na kuangalia kidirisha cha muhtasari:

![Muhtasari wa kifuatiliaji cha Edge](../../../../translated_images/sw/snapshot.97750180ebcad737.webp)

Angalia kidirisha cha Event Log ili kuona kama kuna tukio lolote lililochukua zaidi ya ms 15:

![Kumbukumbu ya matukio ya Edge](../../../../translated_images/sw/log.804026979f3707e0.webp)

✅ Ijue vizuri zana yako ya kufuatilia utendaji! Fungua zana za wasanidi programu kwenye tovuti hii uone kama kuna vizuizi vya utendaji. Kipengee gani kinapakia polepole zaidi? Kipi kina kasi zaidi?

```mermaid
flowchart TD
    A[Open DevTools] --> B[Navigate to Performance Tab]
    B --> C[Click Record Button]
    C --> D[Perform Actions]
    D --> E[Stop Recording]
    E --> F{Analyze Results}
    
    F --> G[Check Timeline]
    F --> H[Review Network]
    F --> I[Examine Scripts]
    F --> J[Identify Paint Events]
    
    G --> K{Long Tasks?}
    H --> L{Large Assets?}
    I --> M{Render Blocking?}
    J --> N{Expensive Paints?}
    
    K -->|Yes| O[Optimize JavaScript]
    L -->|Yes| P[Compress Assets]
    M -->|Yes| Q[Add Async/Defer]
    N -->|Yes| R[Simplify Styles]
    
    O --> S[Test Again]
    P --> S
    Q --> S
    R --> S
    
    style A fill:#e1f5fe
    style F fill:#fff3e0
    style S fill:#e8f5e8
```

## Mambo ya Kutafuta Unapofuatilia Utendaji

Kuendesha kifuatiliaji ni mwanzo tu - ujuzi halisi ni kujua maana ya chati hizo za rangi. Usijali, utazoea kuzisoma. Wasanidi programu wenye uzoefu wamejifunza kutambua ishara za tahadhari kabla hazijawa matatizo makubwa.

Hebu tuzungumzie washukiwa wa kawaida - vitu vinavyosababisha matatizo ya utendaji na ambavyo huingia kisiri kwenye miradi ya wavuti. Kama vile Marie Curie alivyolazimika kufuatilia kwa makini viwango vya mionzi kwenye maabara yake, tunahitaji kuangalia mifumo fulani inayoashiria kwamba matatizo yanakaribia. Kuyagundua mapema kutakuokoa wewe (na watumiaji wako) kutokana na usumbufu mwingi.

**Ukubwa wa vipengee**: Tovuti zimekuwa "nzito" zaidi kwa miaka mingi, na sehemu kubwa ya uzito huo wa ziada hutokana na picha. Ni kana kwamba tumekuwa tukijaza vitu vingi zaidi kwenye masanduku yetu ya kidijitali.

✅ Angalia [Kumbukumbu ya Mtandao](https://httparchive.org/reports/page-weight) ili kuona jinsi ukubwa wa kurasa ulivyoongezeka kwa muda - matokeo yake yanafumbua macho.

**Hivi ndivyo unavyoweza kuboresha vipengee vyako:**
- **Finya** picha hizo! Miundo ya kisasa kama WebP inaweza kupunguza ukubwa wa faili kwa kiasi kikubwa
- **Tumia** ukubwa sahihi wa picha kwa kila kifaa - hakuna haja ya kutuma picha kubwa za kompyuta za mezani kwenye simu
- **Punguza** ukubwa wa CSS na JavaScript yako - kila baiti ni muhimu
- **Tumia** upakiaji wa uvivu ili picha zipakuliwe tu watumiaji wanapozifikia kwa kusogeza ukurasa

**Upitiaji wa DOM**: Kivinjari kinapaswa kujenga Document Object Model kulingana na msimbo unaoandika, kwa hivyo ni muhimu kwa utendaji mzuri wa ukurasa kuweka tagi zako kuwa chache na kutumia na kuweka mtindo kwenye vile tu ambavyo ukurasa unahitaji. Kwa kuzingatia hili, CSS ya ziada inayohusishwa na ukurasa inaweza kuboreshwa; kwa mfano, mitindo inayohitajika kwenye ukurasa mmoja tu haihitaji kuwekwa kwenye laha kuu ya mitindo.

**Mikakati muhimu ya kuboresha DOM:**
- **Punguza** idadi ya vipengele vya HTML na viwango vya uenezaji wake ndani kwa ndani
- **Ondoa** kanuni za CSS zisizotumika na uunganishe laha za mitindo kwa ufanisi
- **Panga** CSS ili kupakia tu kile kinachohitajika kwa kila ukurasa
- **Panga** HTML kimaana ili kivinjari kiichanganue vizuri zaidi

**JavaScript**: Kila msanidi programu wa JavaScript anapaswa kuangalia hati za 'render-blocking' ambazo lazima zipakiwe kabla DOM iliyosalia haijaweza kupitiwa na kuchorwa kwenye kivinjari. Fikiria kutumia `defer` pamoja na hati zako za ndani (kama ilivyofanywa katika moduli ya Terrarium).

**Mbinu za kisasa za kuboresha JavaScript:**
- **Tumia** sifa ya `defer` ili kupakia hati baada ya uchanganuzi wa DOM
- **Tekeleza** mgawanyo wa msimbo ili kupakia JavaScript inayohitajika tu
- **Tumia** upakiaji wa uvivu kwa utendaji usio muhimu
- **Punguza** matumizi ya maktaba na mifumo mikubwa inapowezekana

✅ Jaribu tovuti kadhaa kwenye [tovuti ya Jaribio la Kasi ya Tovuti](https://www.webpagetest.org/) ili ujifunze zaidi kuhusu ukaguzi wa kawaida unaofanywa kutathmini utendaji wa tovuti.

### 🔄 **Ukaguzi wa Uelewa**
**Uelewa wa Utendaji**: Kabla ya kujenga vipengele vya kiendelezi, hakikisha unaweza:
- ✅ Kueleza njia muhimu ya uchoraji kuanzia HTML hadi pikseli
- ✅ Kutambua vizuizi vya kawaida vya utendaji katika programu za wavuti
- ✅ Kutumia zana za wasanidi programu za kivinjari kufuatilia utendaji wa ukurasa
- ✅ Kuelewa jinsi ukubwa wa vipengee na uchangamano wa DOM unavyoathiri kasi

**Jaribio la Haraka**: Nini hutokea unapokuwa na JavaScript inayozuia uchoraji?
*Jibu: Kivinjari lazima kipakue na kutekeleza hati hiyo kabla ya kuendelea kuchanganua HTML na kuchora ukurasa*

**Athari za Utendaji Katika Uhalisia**:
- **Kuchelewa kwa ms 100**: Watumiaji hutambua upungufu wa kasi
- **Kuchelewa kwa sekunde 1**: Watumiaji huanza kupoteza umakini
- **Sekunde 3 au zaidi**: 40% ya watumiaji huondoka kwenye ukurasa
- **Mitandao ya simu**: Utendaji ni muhimu zaidi

Sasa kwa kuwa una wazo la jinsi kivinjari kinavyochorwa vipengee unavyokitumia, hebu tuangalie mambo machache ya mwisho unayohitaji kufanya ili kukamilisha kiendelezi chako:

### Unda kitendaji cha kukokotoa rangi

Sasa tutaunda kitendaji kinachogeuza data ya nambari kuwa rangi zenye maana. Kifikirie kama mfumo wa taa za barabarani - kijani kwa nishati safi, nyekundu kwa kiwango kikubwa cha kaboni.

Kitendaji hiki kitachukua data ya CO2 kutoka kwenye API yetu na kubaini rangi inayowakilisha vizuri zaidi athari ya kimazingira. Ni sawa na jinsi wanasayansi wanavyotumia usimbaji wa rangi kwenye ramani za joto ili kuonyesha mifumo changamano ya data - kuanzia halijoto ya bahari hadi uundaji wa nyota. Tuongeze hili kwenye `/src/index.js`, baada tu ya vigeu vile vya `const` tulivyoweka awali:

```mermaid
flowchart LR
    A[CO2 Value] --> B[Find Closest Scale Point]
    B --> C[Get Scale Index]
    C --> D[Map to Color]
    D --> E[Send to Background]
    
    subgraph "Color Scale"
        F["0-150: Green (Clean)"]
        G["150-600: Yellow (Moderate)"]
        H["600-750: Orange (High)"]
        I["750+: Brown (Very High)"]
    end
    
    subgraph "Message Passing"
        J[Content Script]
        K[chrome.runtime.sendMessage]
        L[Background Script]
        M[Icon Update]
    end
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style E fill:#fff3e0
```

```javascript
function calculateColor(value) {
	// Define CO2 intensity scale (grams per kWh)
	const co2Scale = [0, 150, 600, 750, 800];
	// Corresponding colors from green (clean) to dark brown (high carbon)
	const colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	// Find the closest scale value to our input
	const closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	
	console.log(`${value} is closest to ${closestNum}`);
	
	// Find the index for color mapping
	const num = (element) => element > closestNum;
	const scaleIndex = co2Scale.findIndex(num);

	const closestColor = colors[scaleIndex];
	console.log(scaleIndex, closestColor);

	// Send color update message to background script
	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
}
```

**Hebu tuchambue jinsi kitendaji hiki kidogo chenye busara kinavyofanya kazi:**
- **Huandaa** safu mbili - moja ya viwango vya CO2, nyingine ya rangi (kijani = safi, kahawia = chafu!)
- **Hutafuta** inayolingana kwa karibu zaidi na thamani yetu halisi ya CO2 kwa kutumia upangaji mzuri wa safu
- **Hupata** rangi inayolingana kwa kutumia mbinu ya findIndex()
- **Hutuma** ujumbe wenye rangi tuliyochagua kwa hati ya mandharinyuma ya Chrome
- **Hutumia** template literals (alama hizo za backtick) ili kupanga tungo kwa usafi zaidi
- **Hupanga** kila kitu kwa kutumia matamko ya const

`chrome.runtime` [API](https://developer.chrome.com/extensions/runtime) ni kama mfumo wa neva wa kiendelezi chako - hushughulikia mawasiliano na kazi zote za nyuma ya pazia:

> "Tumia chrome.runtime API kupata ukurasa wa mandharinyuma, kurejesha maelezo kuhusu manifest, na kusikiliza na kujibu matukio katika mzunguko wa maisha wa programu au kiendelezi. Unaweza pia kutumia API hii kubadilisha njia ya jamaa ya URL kuwa URL kamili."

**Kwa nini Chrome Runtime API ni muhimu sana:**
- **Huwezesha** sehemu tofauti za kiendelezi chako kuwasiliana
- **Hushughulikia** kazi za mandharinyuma bila kusimamisha kiolesura cha mtumiaji
- **Hudhibiti** matukio ya mzunguko wa maisha wa kiendelezi chako
- **Hurahisisha** sana utumaji wa ujumbe kati ya hati

✅ Ikiwa unatengeneza kiendelezi hiki cha kivinjari kwa ajili ya Edge, huenda ukashangaa kuwa unatumia API ya chrome. Matoleo mapya ya kivinjari cha Edge hutumia injini ya kivinjari ya Chromium, kwa hivyo unaweza kutumia zana hizi.

```mermaid
architecture-beta
    group browser(logos:chrome)[Browser]
    
    service popup(logos:html5)[Popup UI] in browser
    service content(logos:javascript)[Content Script] in browser
    service background(database)[Background Script] in browser
    service api(logos:api)[External API] in browser
    
    popup:R -- L:content
    content:R -- L:background
    background:T -- B:api
    content:T -- B:api
    
    junction junctionCenter in browser
    popup:R -- L:junctionCenter
    junctionCenter:R -- L:background
```

> **Kidokezo cha Kitaalamu**: Ukitaka kufuatilia utendaji wa kiendelezi cha kivinjari, fungua zana za wasanidi programu kutoka ndani ya kiendelezi chenyewe, kwa kuwa kina mfano wake tofauti wa kivinjari. Hii hukupa ufikiaji wa vipimo vya utendaji mahususi kwa kiendelezi.

### Weka rangi ya aikoni chaguomsingi

Kabla hatujaanza kuchukua data halisi, hebu tuanzishe hali ya mwanzo ya kiendelezi chetu. Hakuna anayependa kutazama aikoni tupu au inayoonekana kuharibika. Tutaanza na rangi ya kijani ili watumiaji wajue kiendelezi kinafanya kazi tangu wanapokisakinisha.

Katika kitendaji chako cha `init()`, hebu tuweke aikoni chaguomsingi ya kijani:

```javascript
chrome.runtime.sendMessage({
	action: 'updateIcon',
	value: {
		color: 'green',
	},
});
```

**Uanzishaji huu hufanikisha mambo yafuatayo:**
- **Huweka** rangi ya kijani isiyoegemea upande wowote kama hali chaguomsingi
- **Hutoa** mrejesho wa haraka unaoonekana kiendelezi kinapopakia
- **Huanzisha** mfumo wa mawasiliano na hati ya mandharinyuma
- **Huhakikisha** watumiaji wanaona kiendelezi kinachofanya kazi kabla data haijapakiwa
### Ita kitendaji, tekeleza mwito

Sasa tuunganishe kila kitu ili data mpya ya CO2 inapoingia, aikoni yako isasishwe kiotomatiki kwa rangi sahihi. Ni kama kuunganisha saketi ya mwisho kwenye kifaa cha kielektroniki - ghafla vipengele vyote vya kibinafsi hufanya kazi pamoja kama mfumo mmoja.

Katika `displayCarbonUsage()`, badilisha maoni ya `// TODO: calculateColor(carbonIntensity)` kwa mstari huu, mara tu baada ya kusoma data ya CO2 kutoka kwenye API:

```javascript
// carbonIntensity comes from reading.intensity.forecast
calculateColor(carbonIntensity);
```

**Muunganisho huu hufanikisha mambo yafuatayo:**
- **Huunganisha** mtiririko wa data wa API na mfumo wa viashiria vinavyoonekana
- **Huchochea** masasisho ya aikoni kiotomatiki data mpya inapowasili
- **Huhakikisha** mrejesho unaoonekana wa wakati halisi kulingana na kiwango cha sasa cha kaboni
- **Hudumisha** utenganishaji wa majukumu kati ya uchukuaji wa data na mantiki ya uwasilishaji

Na mwisho, katika `/dist/background.js`, ongeza kisikilizaji cha miito hii ya vitendo vya mandharinyuma:

```javascript
// Listen for messages from the content script
chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
	if (msg.action === 'updateIcon') {
		chrome.action.setIcon({ imageData: drawIcon(msg.value) });
	}
});

// Draw dynamic icon using Canvas API
// Borrowed from energy lollipop extension - nice feature!
function drawIcon(value) {
	// Create an offscreen canvas for better performance
	const canvas = new OffscreenCanvas(200, 200);
	const context = canvas.getContext('2d');

	// Draw a colored circle representing carbon intensity
	context.beginPath();
	context.fillStyle = value.color;
	context.arc(100, 100, 50, 0, 2 * Math.PI);
	context.fill();

	// Return the image data for the browser icon
	return context.getImageData(50, 50, 100, 100);
}
```

**Hivi ndivyo hati hii ya mandharinyuma inavyofanya:**
- **Husikiliza** ujumbe kutoka kwenye hati yako kuu (kama mpokeaji anayepokea simu)
- **Huchakata** maombi hayo ya 'updateIcon' ili kubadilisha aikoni ya upau wa vidhibiti
- **Huunda** aikoni mpya papo hapo kwa kutumia Canvas API
- **Huchora** duara rahisi la rangi linaloonyesha kiwango cha sasa cha kaboni
- **Husasisha** upau wa vidhibiti wa kivinjari chako kwa aikoni mpya
- **Hutumia** OffscreenCanvas kwa utendaji laini (bila kuzuia kiolesura cha mtumiaji)

✅ Utajifunza zaidi kuhusu Canvas API katika [Masomo ya Mchezo wa Anga za Juu](../../6-space-game/2-drawing-to-canvas/README.md).

```mermaid
sequenceDiagram
    participant CS as Content Script
    participant BG as Background Script
    participant Canvas as OffscreenCanvas
    participant Browser as Browser Icon
    
    CS->>BG: sendMessage({action: 'updateIcon', color})
    BG->>Canvas: new OffscreenCanvas(200, 200)
    Canvas->>Canvas: getContext('2d')
    Canvas->>Canvas: beginPath() + fillStyle + arc()
    Canvas->>Canvas: fill() + getImageData()
    Canvas->>BG: Return image data
    BG->>Browser: chrome.action.setIcon(imageData)
    Browser->>Browser: Update toolbar icon
```

### 🔄 **Ukaguzi wa Uelewa**
**Uelewa Kamili wa Kiendelezi**: Hakikisha umeelewa mfumo mzima:
- ✅ Uhamishaji wa ujumbe hufanyaje kazi kati ya hati tofauti za kiendelezi?
- ✅ Kwa nini tunatumia OffscreenCanvas badala ya Canvas ya kawaida kwa ajili ya utendaji?
- ✅ Ni jukumu gani la Chrome Runtime API katika usanifu wa viendelezi?
- ✅ Algoriti ya kukokotoa rangi hupangaje data kuwa mrejesho wa kuona?

**Mazingatio ya Utendaji**: Kiendelezi chako sasa kinaonyesha:
- **Ujumbe bora**: Mawasiliano safi kati ya miktadha ya hati
- **Uchoraji bora**: OffscreenCanvas huzuia UI isikwame
- **Masasisho ya wakati halisi**: Mabadiliko ya aikoni yanayobadilika kulingana na data ya moja kwa moja
- **Udhibiti wa kumbukumbu**: Usafishaji na ushughulikiaji wa rasilimali unaofaa

**Ni wakati wa kujaribu kiendelezi chako:**
- **Jenga** kila kitu kwa kutumia `npm run build`
- **Pakia upya** kiendelezi chako kwenye kivinjari (usisahau hatua hii)
- **Fungua** kiendelezi chako na utazame aikoni hiyo ikibadilisha rangi
- **Angalia** jinsi kinavyojibu data halisi ya kaboni kwa kubadilisha eneo kuwa maeneo mengine ya misimbo ya posta, kama vile `RG41` au `TF8`

Sasa utajua kwa kutazama tu kama ni wakati mzuri wa kufua nguo au kama unapaswa kusubiri nishati safi zaidi. Umejenga kitu chenye manufaa kweli na kujifunza kuhusu utendaji wa kivinjari katika mchakato huo.

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Wakala kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha uwezo wa kiendelezi cha kivinjari wa kufuatilia utendaji kwa kuongeza kipengele kinachofuatilia na kuonyesha muda wa upakiaji wa vipengele tofauti vya kiendelezi.

**Maelekezo:** Unda mfumo wa kufuatilia utendaji wa kiendelezi cha kivinjari unaopima na kurekodi muda unaochukuliwa kupata data ya CO2 kutoka kwa API, kukokotoa rangi na kusasisha aikoni. Ongeza kitendakazi kinachoitwa `performanceTracker` kinachotumia Performance API kupima shughuli hizi na kuonyesha matokeo kwenye kiweko cha kivinjari yakiwa na mihuri ya muda na vipimo vya muda uliotumika.

Jifunze zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Hapa kuna kazi ya kuvutia ya upelelezi: chagua tovuti chache huria ambazo zimekuwepo kwa miaka mingi (fikiria Wikipedia, GitHub, au Stack Overflow) na uchunguze historia ya mabadiliko yao. Je, unaweza kuona walipofanya maboresho ya utendaji? Ni matatizo gani yaliyoendelea kujitokeza?

**Mbinu yako ya uchunguzi:**
- **Tafuta** ujumbe wa mabadiliko kwa maneno kama "optimize," "performance," au "faster"
- **Angalia** mifumo - je, wanaendelea kurekebisha aina zilezile za matatizo?
- **Tambua** visababishi vya kawaida vinavyopunguza kasi ya tovuti
- **Shiriki** uliyogundua - watengenezaji wengine hujifunza kutokana na mifano halisi

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/28)

## Mapitio na Kujisomea

Fikiria kujisajili kwenye [jarida la utendaji](https://perf.email/)

Chunguza baadhi ya njia ambazo vivinjari hutumia kupima utendaji wa wavuti kwa kuangalia vichupo vya utendaji kwenye zana zao za wavuti. Je, unaona tofauti zozote kubwa?

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua Kidhibiti Kazi cha kivinjari (Shift+Esc kwenye Chrome) ili kuona matumizi ya rasilimali za viendelezi
- [ ] Tumia kichupo cha Performance cha DevTools kurekodi na kuchanganua utendaji wa ukurasa wa wavuti
- [ ] Angalia ukurasa wa Viendelezi wa kivinjari ili kuona ni viendelezi vipi vinavyoathiri muda wa kuwasha
- [ ] Jaribu kuzima viendelezi kwa muda ili kuona tofauti za utendaji

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe dhana za utendaji
- [ ] Tekeleza hati ya usuli kwa kiendelezi chako cha kivinjari
- [ ] Jifunze kutumia browser.alarms kwa kazi bora za usuli
- [ ] Fanya mazoezi ya kupitisha ujumbe kati ya hati za maudhui na hati za usuli
- [ ] Pima na uboreshe matumizi ya rasilimali ya kiendelezi chako

### 📅 **Safari Yako ya Utendaji ya Wiki Moja**
- [ ] Kamilisha kiendelezi cha kivinjari chenye utendaji wa juu na utendakazi wa usuli
- [ ] Bobea katika service workers na usanifu wa kisasa wa viendelezi
- [ ] Tekeleza mikakati bora ya kusawazisha data na kuweka akiba
- [ ] Jifunze mbinu za kina za utatuzi wa hitilafu za utendaji wa viendelezi
- [ ] Boresha kiendelezi chako kwa utendakazi na ufanisi wa rasilimali
- [ ] Unda majaribio ya kina ya hali mbalimbali za utendaji wa viendelezi

### 🌟 **Umahiri Wako wa Uboreshaji wa Mwezi Mzima**
- [ ] Jenga viendelezi vya kivinjari vya kiwango cha biashara vyenye utendaji bora zaidi
- [ ] Jifunze kuhusu Web Workers, Service Workers na utendaji wa kisasa wa wavuti
- [ ] Changia katika miradi huria inayolenga uboreshaji wa utendaji
- [ ] Bobea katika mambo ya ndani ya kivinjari na mbinu za kina za utatuzi wa hitilafu
- [ ] Unda zana za kufuatilia utendaji na miongozo ya mbinu bora
- [ ] Kuwa mtaalamu wa utendaji anayesaidia kuboresha programu za wavuti

## 🎯 Ratiba Yako ya Umahiri wa Viendelezi vya Kivinjari

```mermaid
timeline
    title Complete Extension Development Progression
    
    section Performance Fundamentals (20 minutes)
        Browser Profiling: DevTools mastery
                         : Timeline analysis
                         : Bottleneck identification
                         : Critical rendering path
        
    section Background Tasks (25 minutes)
        Extension Architecture: Message passing
                              : Background scripts
                              : Runtime API usage
                              : Cross-context communication
        
    section Visual Feedback (30 minutes)
        Dynamic UI: Color calculation algorithms
                  : Canvas API integration
                  : Icon generation
                  : Real-time updates
        
    section Performance Optimization (35 minutes)
        Efficient Code: Async operations
                      : Memory management
                      : Resource cleanup
                      : Performance monitoring
        
    section Production Ready (45 minutes)
        Polish & Testing: Cross-browser compatibility
                        : Error handling
                        : User experience
                        : Performance validation
        
    section Advanced Features (1 week)
        Extension Ecosystem: Chrome Web Store
                           : User feedback
                           : Analytics integration
                           : Update management
        
    section Professional Development (2 weeks)
        Enterprise Extensions: Team collaboration
                             : Code reviews
                             : CI/CD pipelines
                             : Security audits
        
    section Expert Mastery (1 month)
        Platform Expertise: Advanced Chrome APIs
                          : Performance optimization
                          : Architecture patterns
                          : Open source contribution
```

### 🛠️ Seti Yako Kamili ya Zana za Utengenezaji wa Viendelezi

Baada ya kukamilisha mfululizo huu wa sehemu tatu, sasa umebobea katika:
- **Usanifu wa Kivinjari**: Uelewa wa kina wa jinsi viendelezi vinavyounganishwa na mifumo ya kivinjari
- **Uchambuzi wa Utendaji**: Uwezo wa kutambua na kurekebisha vikwazo kwa kutumia zana za wasanidi programu
- **Upangaji Programu wa Asinkroni**: Miundo ya kisasa ya JavaScript kwa shughuli zinazoitikia haraka bila kuzuia utendaji
- **Uunganishaji wa API**: Upataji wa data kutoka nje na ushughulikiaji wa hitilafu
- **Ubunifu wa Picha**: Masasisho yanayobadilika ya UI na utengenezaji wa michoro inayotumia Canvas
- **Upitishaji wa Ujumbe**: Mawasiliano kati ya hati katika usanifu wa viendelezi
- **Uzoefu wa Mtumiaji**: Hali za upakiaji, ushughulikiaji wa hitilafu na mwingiliano rahisi kueleweka
- **Ujuzi wa Uzalishaji**: Majaribio, utatuzi wa hitilafu na uboreshaji kwa ajili ya matumizi halisi

**Matumizi ya Ulimwengu Halisi**: Ujuzi wako wa kutengeneza viendelezi unatumika moja kwa moja katika:
- **Programu za Wavuti Zinazoendelea**: Usanifu na miundo ya utendaji inayofanana
- **Programu za Kompyuta za Electron**: Programu zinazotumika kwenye mifumo mbalimbali kwa kutumia teknolojia za wavuti
- **Programu Mseto za Simu**: Utengenezaji wa Cordova/PhoneGap kwa kutumia API za wavuti
- **Programu za Wavuti za Biashara**: Dashibodi changamano na zana za kuongeza tija
- **Viendelezi vya Chrome DevTools**: Zana za kina za wasanidi programu na utatuzi wa hitilafu
- **Uunganishaji wa API za Wavuti**: Programu yoyote inayowasiliana na huduma za nje

**Athari za Kitaaluma**: Sasa unaweza:
- **Jenga** viendelezi vya kivinjari vilivyo tayari kwa uzalishaji, kuanzia wazo hadi usambazaji
- **Boresha** utendaji wa programu za wavuti kwa kutumia zana za kawaida za uchambuzi wa utendaji
- **Sanifu** mifumo inayoweza kupanuka yenye mgawanyo sahihi wa majukumu
- **Tatua** shughuli changamano za asinkroni na mawasiliano kati ya miktadha
- **Changia** katika miradi huria ya viendelezi na viwango vya vivinjari

**Fursa za Kiwango Kinachofuata**:
- **Msanidi wa Duka la Wavuti la Chrome**: Chapisha viendelezi kwa mamilioni ya watumiaji
- **Mhandisi wa Utendaji wa Wavuti**: Bobea katika uboreshaji na uzoefu wa mtumiaji
- **Msanidi wa Jukwaa la Kivinjari**: Changia katika utengenezaji wa injini za vivinjari
- **Mtengenezaji wa Mfumo wa Viendelezi**: Jenga zana zinazowasaidia watengenezaji wengine
- **Mahusiano na Wasanidi Programu**: Shiriki maarifa kupitia ufundishaji na utengenezaji wa maudhui

🌟 **Mafanikio Yamefunguliwa**: Umejenga kiendelezi kamili na kinachofanya kazi cha kivinjari kinachoonyesha mbinu za kitaalamu za utengenezaji na viwango vya kisasa vya wavuti!

## Kazi ya Ziada

[Changanua utendaji wa tovuti](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->