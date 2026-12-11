# Tengeneza Mchezo wa Angani Sehemu ya 2: Chora Shujaa na Viumbe Wakubwa kwenye Canvas

```mermaid
journey
    title Your Canvas Graphics Journey
    section Foundation
      Understand Canvas API: 3: Student
      Learn coordinate system: 4: Student
      Draw basic shapes: 4: Student
    section Image Handling
      Load game assets: 4: Student
      Handle async loading: 5: Student
      Position sprites: 5: Student
    section Game Rendering
      Create game screen: 5: Student
      Build formations: 5: Student
      Optimize performance: 4: Student
```

API ya Canvas ni mojawapo ya vipengele vyenye nguvu zaidi vya uendelezaji wa wavuti kwa ajili ya kuunda michoro inayobadilika na shirikishi moja kwa moja kwenye kivinjari chako. Katika somo hili, tutabadilisha kipengele kile tupu cha HTML `<canvas>` kuwa ulimwengu wa mchezo uliojaa mashujaa na viumbe wakubwa. Fikiria canvas kama ubao wako wa sanaa wa kidijitali ambapo msimbo hugeuka kuwa taswira.

Tunajenga juu ya yale uliyojifunza katika somo lililopita, na sasa tutachunguza vipengele vya kuona. Utajifunza jinsi ya kupakia na kuonyesha sprite za mchezo, kuweka vipengele mahali hususa, na kuunda msingi wa kuona wa mchezo wako wa angani. Hii inaunganisha kurasa za wavuti zisizobadilika na matukio yanayobadilika na shirikishi.

Kufikia mwisho wa somo hili, utakuwa na mandhari kamili ya mchezo yenye meli ya shujaa wako iliyowekwa mahali panapofaa na makundi ya maadui yaliyo tayari kwa vita. Utaelewa jinsi michezo ya kisasa inavyochora michoro kwenye vivinjari na kupata ujuzi wa kuunda matukio yako ya kuona shirikishi. Hebu tuchunguze michoro ya canvas na kuufanya mchezo wako wa angani uanze kuishi!

```mermaid
mindmap
  root((Canvas Graphics))
    Canvas Element
      HTML5 Feature
      2D Context
      Coordinate System
      Pixel Control
    Drawing Operations
      Basic Shapes
      Text Rendering
      Image Display
      Path Drawing
    Asset Management
      Image Loading
      Async Operations
      Error Handling
      Performance
    Game Rendering
      Sprite Positioning
      Formation Layout
      Scene Composition
      Frame Updates
    Visual Effects
      Colors & Styles
      Transformations
      Animations
      Layering
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/31)

## Canvas

Kwa hiyo, kipengele hiki cha `<canvas>` hasa ni nini? Ni suluhisho la HTML5 la kuunda michoro na uhuishaji unaobadilika katika vivinjari vya wavuti. Tofauti na picha au video za kawaida ambazo hazibadiliki, canvas hukupa udhibiti wa kila pikseli ya kila kitu kinachoonekana kwenye skrini. Hii huifanya iwe bora kwa michezo, taswira za data na sanaa shirikishi. Ifikirie kama sehemu ya kuchorea inayoweza kuratibiwa ambapo JavaScript huwa brashi yako.

Kwa chaguo-msingi, kipengele cha canvas huonekana kama mstatili tupu, uwazi kwenye ukurasa wako. Lakini hapo ndipo uwezekano ulipo! Nguvu yake halisi hujitokeza unapotumia JavaScript kuchora maumbo, kupakia picha, kuunda uhuishaji na kufanya vitu vijibu mwingiliano wa mtumiaji. Inafanana na jinsi waanzilishi wa michoro ya kompyuta wa awali katika Bell Labs katika miaka ya 1960 walivyolazimika kuratibu kila pikseli ili kuunda uhuishaji wa kwanza wa kidijitali.

✅ Soma [zaidi kuhusu API ya Canvas](https://developer.mozilla.org/docs/Web/API/Canvas_API) kwenye MDN.

Hivi ndivyo inavyotangazwa kwa kawaida, kama sehemu ya mwili wa ukurasa:

```html
<canvas id="myCanvas" width="200" height="100"></canvas>
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Huweka** sifa ya `id` ili uweze kurejelea kipengele hiki mahususi cha canvas katika JavaScript
- **Hufafanua** `width` kwa pikseli ili kudhibiti upana wa canvas
- **Huweka** `height` kwa pikseli ili kubainisha urefu wa canvas

## Kuchora Maumbo Rahisi

Sasa kwa kuwa unajua kipengele cha canvas ni nini, hebu tuchunguze jinsi ya kuchora juu yake! Canvas hutumia mfumo wa viwianishi ambao unaweza kufanana na ule wa darasa la hisabati, lakini kuna tofauti moja muhimu inayohusu michoro ya kompyuta pekee.

Canvas hutumia viwianishi vya Kartesia vyenye mhimili wa x (mlalo) na mhimili wa y (wima) ili kuweka kila kitu unachochora mahali pake. Lakini hii ndiyo tofauti kuu: tofauti na mfumo wa viwianishi wa darasa la hisabati, nukta asili `(0,0)` huanzia kwenye kona ya juu kushoto, thamani za x zikiongezeka unaposonga kulia na thamani za y zikiongezeka unaposonga chini. Mtindo huu ulianza kwenye skrini za awali za kompyuta ambapo mihimili ya elektroni ilichanganua kutoka juu kwenda chini, na kufanya kona ya juu kushoto kuwa mahali pa asili pa kuanzia.

```mermaid
quadrantChart
    title Canvas Coordinate System
    x-axis Left --> Right
    y-axis Top --> Bottom
    quadrant-1 Quadrant 1
    quadrant-2 Quadrant 2  
    quadrant-3 Quadrant 3
    quadrant-4 Quadrant 4
    
    Origin Point: [0.1, 0.1]
    Hero Center: [0.5, 0.8]
    Enemy Formation: [0.3, 0.2]
    Power-up: [0.7, 0.6]
    UI Elements: [0.9, 0.1]
```

![gridi ya canvas](../../../../translated_images/sw/canvas_grid.5f209da785ded492.webp)
> Picha kutoka [MDN](https://developer.mozilla.org/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes)

Ili kuchora kwenye kipengele cha canvas, utafuata mchakato uleule wa hatua tatu ambao ndio msingi wa michoro yote ya canvas. Ukifanya hivi mara chache, utazoea:

```mermaid
flowchart LR
    A[HTML Canvas Element] --> B[Get Canvas Reference]
    B --> C[Get 2D Context]
    C --> D[Drawing Operations]
    
    D --> E[Draw Shapes]
    D --> F[Draw Text]
    D --> G[Draw Images]
    D --> H[Apply Styles]
    
    E --> I[Render to Screen]
    F --> I
    G --> I
    H --> I
    
    style A fill:#e1f5fe
    style C fill:#e8f5e8
    style I fill:#fff3e0
```

1. **Pata rejeleo** la kipengele chako cha Canvas kutoka kwenye DOM (kama kipengele kingine chochote cha HTML)
2. **Pata muktadha wa uchoraji wa 2D** – huu hutoa mbinu zote za kuchora
3. **Anza kuchora!** Tumia mbinu zilizojengewa ndani za muktadha kuunda michoro yako

Hivi ndivyo inavyoonekana katika msimbo:

```javascript
// Step 1: Get the canvas element
const canvas = document.getElementById("myCanvas");

// Step 2: Get the 2D rendering context
const ctx = canvas.getContext("2d");

// Step 3: Set fill color and draw a rectangle
ctx.fillStyle = 'red';
ctx.fillRect(0, 0, 200, 200); // x, y, width, height
```

**Hebu tuchambue hatua kwa hatua:**
- **Tunachukua** kipengele chetu cha canvas kwa kutumia kitambulisho chake na kukihifadhi kwenye kigezo
- **Tunapata** muktadha wa uchoraji wa 2D – hii ndiyo zana yetu iliyojaa mbinu za kuchora
- **Tunaiambia** canvas kwamba tunataka kujaza vitu kwa rangi nyekundu kwa kutumia sifa ya `fillStyle`
- **Tunachora** mstatili kuanzia kona ya juu kushoto (0,0) wenye upana na urefu wa pikseli 200

✅ API ya Canvas hulenga zaidi maumbo ya 2D, lakini unaweza pia kuchora vipengele vya 3D kwenye tovuti; kwa hili, unaweza kutumia [API ya WebGL](https://developer.mozilla.org/docs/Web/API/WebGL_API).

Unaweza kuchora vitu vya aina mbalimbali kwa API ya Canvas, kama vile:

- **Maumbo ya kijiometri**, tayari tumeonyesha jinsi ya kuchora mstatili, lakini kuna mengi zaidi unayoweza kuchora.
- **Maandishi**, unaweza kuchora maandishi kwa fonti na rangi yoyote unayotaka.
- **Picha**, unaweza kuchora picha kutoka kwenye rasilimali ya picha kama vile .jpg au .png.

✅ Jaribu! Unajua kuchora mstatili; je, unaweza kuchora duara kwenye ukurasa? Tazama michoro ya kuvutia ya Canvas kwenye CodePen. Huu hapa [mfano wa kuvutia hasa](https://codepen.io/dissimulate/pen/KrAwx).

### 🔄 **Ukaguzi wa Uelewa**
**Uelewa wa Misingi ya Canvas**: Kabla ya kuendelea na upakiaji wa picha, hakikisha unaweza:
- ✅ Kueleza jinsi mfumo wa viwianishi vya canvas unavyotofautiana na viwianishi vya hisabati
- ✅ Kuelewa mchakato wa hatua tatu wa shughuli za kuchora kwenye canvas
- ✅ Kutambua kile ambacho muktadha wa uchoraji wa 2D hutoa
- ✅ Kueleza jinsi fillStyle na fillRect zinavyofanya kazi pamoja

**Jaribio la Haraka la Kujipima**: Ungechoraje duara la bluu katika nafasi (100, 50) lenye radius ya 25?
```javascript
ctx.fillStyle = 'blue';
ctx.beginPath();
ctx.arc(100, 50, 25, 0, 2 * Math.PI);
ctx.fill();
```

**Mbinu za Kuchora kwenye Canvas Unazozijua Sasa**:
- **fillRect()**: Huchora mistatili iliyojazwa rangi
- **fillStyle**: Huweka rangi na mitindo ya kujaza
- **beginPath()**: Huanza njia mpya za kuchora
- **arc()**: Huunda duara na mikunjo

## Pakia na Chora Rasilimali ya Picha

Kuchora maumbo ya msingi ni muhimu kwa kuanza, lakini michezo mingi huhitaji picha halisi! Sprite, mandharinyuma na maumbo ya uso ndivyo vinavyoipa michezo mvuto wake wa kuona. Kupakia na kuonyesha picha kwenye canvas ni tofauti na kuchora maumbo ya kijiometri, lakini ni rahisi ukishaelewa mchakato huo.

Tunahitaji kuunda kitu cha `Image`, kupakia faili yetu ya picha (hili hufanyika bila kusubiri, yaani "chinichini"), kisha kuichora kwenye canvas inapokuwa tayari. Mbinu hii huhakikisha picha zako zinaonyeshwa vizuri bila kuzuia programu yako zinapopakiwa.

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Img as Image Object
    participant Server as File Server
    participant Canvas as Canvas Context
    
    JS->>Img: new Image()
    JS->>Img: Set src property
    Img->>Server: Request image file
    Server->>Img: Return image data
    Img->>JS: Trigger onload event
    JS->>Canvas: drawImage(img, x, y)
    Canvas->>Canvas: Render to screen
    
    Note over JS,Canvas: Async loading prevents UI blocking
```

### Upakiaji wa Picha wa Msingi

```javascript
const img = new Image();
img.src = 'path/to/my/image.png';
img.onload = () => {
  // Image loaded and ready to be used
  console.log('Image loaded successfully!');
};
```

**Hivi ndivyo vinavyotokea katika msimbo huu:**
- **Tunaunda** kitu kipya kabisa cha Image ili kuhifadhi sprite au umbo letu la uso
- **Tunakiambia** ni faili gani ya picha kipakie kwa kuweka njia ya chanzo
- **Tunasikiliza** tukio la upakiaji ili tujue hasa picha inapokuwa tayari kutumika

### Njia Bora Zaidi ya Kupakia Picha

Hii hapa njia thabiti zaidi ya kushughulikia upakiaji wa picha ambayo watengenezaji wataalamu hutumia mara nyingi. Tutafungasha upakiaji wa picha katika kitendakazi kinachotegemea Promise – mbinu hii, iliyoenea Promise za JavaScript zilipokuwa kiwango katika ES6, hufanya msimbo wako uwe na mpangilio zaidi na hushughulikia makosa kwa njia nzuri:

```javascript
function loadAsset(path) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = path;
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${path}`));
    };
  });
}

// Modern usage with async/await
async function initializeGame() {
  try {
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');
    // Images are now ready to use
  } catch (error) {
    console.error('Failed to load game assets:', error);
  }
}
```

**Hivi ndivyo tulivyofanya hapa:**
- **Tumefungasha** mantiki yote ya upakiaji wa picha katika Promise ili tuweze kuishughulikia vizuri zaidi
- **Tumeongeza** ushughulikiaji wa makosa unaotujulisha tatizo linapotokea
- **Tumetumia** sintaksia ya kisasa ya async/await kwa sababu ni rahisi zaidi kusoma
- **Tumejumuisha** vizuizi vya try/catch ili kushughulikia kwa urahisi matatizo yoyote ya upakiaji

Picha zako zikishapakiwa, kuzichora kwenye canvas ni rahisi sana:

```javascript
async function renderGameScreen() {
  try {
    // Load game assets
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');

    // Get canvas and context
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");

    // Draw images to specific positions
    ctx.drawImage(heroImg, canvas.width / 2, canvas.height / 2);
    ctx.drawImage(monsterImg, 0, 0);
  } catch (error) {
    console.error('Failed to render game screen:', error);
  }
}
```

**Hebu tupitie hatua kwa hatua:**
- **Tunapakia** picha za shujaa na kiumbe mkubwa chinichini kwa kutumia await
- **Tunachukua** kipengele chetu cha canvas na kupata muktadha wa uchoraji wa 2D tunaohitaji
- **Tunaweka** picha ya shujaa katikati kabisa kwa kutumia hesabu rahisi za viwianishi
- **Tunaweka** picha ya kiumbe mkubwa kwenye kona ya juu kushoto ili kuanza kupanga maadui
- **Tunakamata** makosa yoyote yanayoweza kutokea wakati wa upakiaji au uchoraji

```mermaid
flowchart TD
    A[Load Assets] --> B{All Images Loaded?}
    B -->|No| C[Show Loading]
    B -->|Yes| D[Get Canvas Context]
    C --> B
    D --> E[Clear Screen]
    E --> F[Draw Background]
    F --> G[Draw Enemy Formation]
    G --> H[Draw Hero Ship]
    H --> I[Apply Visual Effects]
    I --> J[Render Frame]
    
    subgraph "Rendering Pipeline"
        K[Asset Management]
        L[Scene Composition]
        M[Drawing Operations]
        N[Frame Output]
    end
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style I fill:#fff3e0
```

## Sasa Ni Wakati wa Kuanza Kujenga Mchezo Wako

Sasa tutaunganisha kila kitu ili kuunda msingi wa kuona wa mchezo wako wa angani. Una uelewa mzuri wa misingi ya canvas na mbinu za kupakia picha, kwa hiyo sehemu hii ya vitendo itakuongoza katika kujenga skrini kamili ya mchezo yenye sprite zilizowekwa mahali panapofaa.

### Cha Kujenga

Utajenga ukurasa wa wavuti wenye kipengele cha Canvas. Unapaswa kuonyesha skrini nyeusi `1024*768`. Tumekupa picha mbili:

- Meli ya shujaa

   ![Meli ya shujaa](../../../../translated_images/sw/player.dd24c1afa8c71e9b.webp)

- Kiumbe mkubwa 5*5

   ![Meli ya kiumbe mkubwa](../../../../translated_images/sw/enemyShip.5df2a822c16650c2.webp)

### Hatua Zinazopendekezwa za Kuanza Uendelezaji

Tafuta faili za kuanzia ulizoandaliwa katika folda ndogo ya `your-work`. Muundo wa mradi wako unapaswa kuwa na:

```bash
your-work/
├── assets/
│   ├── enemyShip.png
│   └── player.png
├── index.html
├── app.js
└── package.json
```

**Hivi ndivyo utakavyotumia:**
- **Sprite za mchezo** ziko kwenye folda ya `assets/` ili kila kitu kibaki kimepangwa
- **Faili yako kuu ya HTML** huandaa kipengele cha canvas na kuweka kila kitu tayari
- **Faili ya JavaScript** ambamo utaandika uchawi wote wa kuchora mchezo wako
- **Faili ya package.json** inayoweka seva ya uendelezaji ili uweze kujaribu kwenye kompyuta yako

Fungua folda hii katika Visual Studio Code ili kuanza uendelezaji. Sakinisha [Node.js](https://nodejs.org/en/download) ikiwa bado hujaisakinisha; inajumuisha `npm`.

Anzisha seva yako ya uendelezaji kwa kwenda kwenye folda ya `your-work`:

```bash
cd your-work
npm start
```

**Amri hii hufanya mambo mazuri sana:**
- **Huwasha** seva ya ndani katika `http://localhost:5000` ili uweze kujaribu mchezo wako
- **Hutoa** faili zako zote ipasavyo ili kivinjari chako kiweze kuzipakia kwa usahihi
- **Hufuatilia** mabadiliko kwenye faili zako ili uweze kuendeleza mchezo kwa urahisi
- **Hukupa** mazingira ya kitaalamu ya uendelezaji ya kujaribu kila kitu

> 💡 **Dokezo**: Kivinjari chako kitaonyesha ukurasa tupu mwanzoni – hilo linatarajiwa! Unapoongeza msimbo, onyesha upya kivinjari chako ili kuona mabadiliko. Mbinu hii ya uendelezaji wa hatua kwa hatua inafanana na jinsi NASA ilivyojenga kompyuta ya mwongozo ya Apollo – wakijaribu kila kijenzi kabla ya kukiunganisha kwenye mfumo mkubwa zaidi.

### Ongeza msimbo

Ongeza msimbo unaohitajika kwenye `your-work/app.js` ili kukamilisha kazi zifuatazo:

1. **Chora canvas yenye mandharinyuma nyeusi**
   > 💡 **Hivi ndivyo**: Tafuta TODO katika `/app.js` na uongeze mistari miwili tu. Weka `ctx.fillStyle` iwe nyeusi, kisha tumia `ctx.fillRect()` kuanzia (0,0) na vipimo vya canvas yako. Rahisi!

2. **Pakia maumbo ya uso ya mchezo**
   > 💡 **Hivi ndivyo**: Tumia `await loadAsset()` kupakia picha za mchezaji na adui. Zihifadhi kwenye vigezo ili uweze kuzitumia baadaye. Kumbuka – hazitaonekana mpaka uzichore!

3. **Chora meli ya shujaa katikati, chini**
   > 💡 **Hivi ndivyo**: Tumia `ctx.drawImage()` kuweka shujaa wako mahali pake. Kwa kiwianishi cha x, jaribu `canvas.width / 2 - 45` ili kuiweka katikati, na kwa kiwianishi cha y tumia `canvas.height - canvas.height / 4` ili kuiweka katika eneo la chini.

4. **Chora safu ya meli za adui ya 5×5**
   > 💡 **Hivi ndivyo**: Tafuta kitendakazi cha `createEnemies` na uweke vitanzi vilivyopachikwa. Utahitaji kufanya hesabu fulani za nafasi na uwekaji, lakini usijali – nitakuonyesha hasa jinsi ya kufanya!

Kwanza, weka viwango visivyobadilika vya kupanga vizuri safu ya maadui:

```javascript
const ENEMY_TOTAL = 5;
const ENEMY_SPACING = 98;
const FORMATION_WIDTH = ENEMY_TOTAL * ENEMY_SPACING;
const START_X = (canvas.width - FORMATION_WIDTH) / 2;
const STOP_X = START_X + FORMATION_WIDTH;
```

**Hebu tuchambue kazi za viwango hivi visivyobadilika:**
- **Tunaweka** maadui 5 kwa kila safu mlalo na wima (gridi nzuri ya 5×5)
- **Tunafafanua** nafasi kati ya maadui ili wasionekane wamebanana
- **Tunahesabu** upana wa safu yetu nzima
- **Tunabainisha** mahali pa kuanzia na pa kumalizia ili safu ionekane imewekwa katikati

```mermaid
flowchart LR
    A["Canvas Width: 1024px"] --> B["Formation Width: 490px"]
    B --> C["Start X: 267px"]
    C --> D["Enemy Spacing: 98px"]
    
    subgraph "5x5 Enemy Formation"
        E["Row 1: Y=0"]
        F["Row 2: Y=50"]
        G["Row 3: Y=100"]
        H["Row 4: Y=150"]
        I["Row 5: Y=200"]
    end
    
    subgraph "Column Spacing"
        J["Col 1: X=267"]
        K["Col 2: X=365"]
        L["Col 3: X=463"]
        M["Col 4: X=561"]
        N["Col 5: X=659"]
    end
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
```

Kisha, tengeneza vitanzi vilivyopachikwa ili kuchora safu ya maadui:

```javascript
for (let x = START_X; x < STOP_X; x += ENEMY_SPACING) {
  for (let y = 0; y < 50 * 5; y += 50) {
    ctx.drawImage(enemyImg, x, y);
  }
}
```

**Hivi ndivyo kitanzi hiki kilichopachikwa kinavyofanya:**
- Kitanzi cha nje **husogea** kutoka kushoto kwenda kulia katika safu yetu
- Kitanzi cha ndani **hushuka** kutoka juu kwenda chini ili kuunda safu mlalo nadhifu
- **Tunachora** kila sprite ya adui kwenye viwianishi hususa vya x,y tulivyohesabu
- Kila kitu hubaki **na nafasi zilizosawazishwa** ili kionekane cha kitaalamu na chenye mpangilio

### 🔄 **Ukaguzi wa Uelewa**
**Umahiri wa Kuchora Mchezo**: Hakikisha unaelewa mfumo kamili wa kuchora:
- ✅ Je, upakiaji wa picha wa async huzuiaje kiolesura cha mtumiaji kisikwame mchezo unapoanza?
- ✅ Kwa nini tunahesabu nafasi za safu ya maadui kwa kutumia viwango visivyobadilika badala ya kuweka thamani moja kwa moja kwenye msimbo?
- ✅ Muktadha wa uchoraji wa 2D una jukumu gani katika shughuli za kuchora?
- ✅ Vitanzi vilivyopachikwa huundaje safu za sprite zilizopangwa?

**Mazingatio ya Utendaji**: Mchezo wako sasa unaonyesha:
- **Upakiaji bora wa rasilimali**: Usimamizi wa picha unaotegemea Promise
- **Uchoraji uliopangwa**: Shughuli za kuchora zenye muundo
- **Uwekaji wa kihisabati**: Uwekaji wa sprite uliohesabiwa
- **Ushughulikiaji wa makosa**: Udhibiti mzuri wa hitilafu

**Dhana za Upangaji wa Kiprogramu wa Taswira**: Umejifunza:
- **Mifumo ya viwianishi**: Kubadilisha hisabati kuwa nafasi za skrini
- **Usimamizi wa sprite**: Kupakia na kuonyesha michoro ya mchezo
- **Algoriti za uundaji**: Miundo ya kihisabati ya mipangilio iliyopangwa
- **Shughuli za async**: JavaScript ya kisasa kwa matumizi mazuri ya mtumiaji

## Matokeo

Matokeo yaliyokamilika yanapaswa kuonekana hivi:

![Skrini nyeusi yenye shujaa na wanyama wakubwa 5*5](../../../../translated_images/sw/partI-solution.36c53b48c9ffae2a.webp)

## Suluhisho

Tafadhali jaribu kulitatua mwenyewe kwanza, lakini ukikwama, angalia [suluhisho](../../../../6-space-game/2-drawing-to-canvas/solution/app.js)

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Wakala kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha turubai ya mchezo wako wa anga kwa kuongeza athari za kuona na vipengele shirikishi kwa kutumia mbinu za Canvas API ulizojifunza.

**Agizo:** Unda faili mpya inayoitwa `enhanced-canvas.html` yenye turubai inayoonyesha nyota zilizohuishwa chinichini, upau wa afya wa meli ya shujaa unaopiga, na meli za adui zinazosogea chini polepole. Jumuisha msimbo wa JavaScript unaochora nyota zinazometa kwa kutumia nafasi na uwazi nasibu, unaotekeleza upau wa afya unaobadilisha rangi kulingana na kiwango cha afya (kijani > njano > nyekundu), na unaohuisha meli za adui zisogee chini ya skrini kwa kasi tofauti.

Pata maelezo zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Umejifunza kuhusu kuchora kwa Canvas API inayolenga 2D; angalia [WebGL API](https://developer.mozilla.org/docs/Web/API/WebGL_API), na ujaribu kuchora kitu cha 3D.

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/32)

## Mapitio na Kujisomea

Jifunze zaidi kuhusu Canvas API kwa [kusoma kuihusu](https://developer.mozilla.org/docs/Web/API/Canvas_API).

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua dashibodi ya kivinjari na uunde kipengele cha turubai kwa kutumia `document.createElement('canvas')`
- [ ] Jaribu kuchora mstatili kwa kutumia `fillRect()` kwenye muktadha wa turubai
- [ ] Jaribu rangi tofauti kwa kutumia sifa ya `fillStyle`
- [ ] Chora duara rahisi kwa kutumia mbinu ya `arc()`

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe misingi ya turubai
- [ ] Unda programu ya kuchora kwenye turubai yenye maumbo na rangi nyingi
- [ ] Tekeleza upakiaji wa picha na uchoraji wa sprite kwa ajili ya mchezo wako
- [ ] Tengeneza uhuishaji rahisi unaosogeza vitu kwenye turubai
- [ ] Fanya mazoezi ya mabadiliko ya turubai kama vile kubadilisha ukubwa, kuzungusha na kutafsiri

### 📅 **Safari Yako ya Turubai ya Wiki Moja**
- [ ] Kamilisha mchezo wa anga ukiwa na michoro iliyoboreshwa na uhuishaji wa sprite
- [ ] Jifunze vyema mbinu za hali ya juu za turubai kama vile gradienti, mifumo na uchanganyaji
- [ ] Unda taswira shirikishi kwa kutumia turubai kuwasilisha data
- [ ] Jifunze kuhusu mbinu za kuboresha turubai kwa utendaji laini
- [ ] Tengeneza programu ya kuchora au kupaka rangi yenye zana mbalimbali
- [ ] Chunguza mifumo ya usimbaji bunifu na sanaa zalishi kwa kutumia turubai

### 🌟 **Umahiri Wako wa Michoro Katika Mwezi Mmoja**
- [ ] Tengeneza programu changamano za taswira kwa kutumia Canvas 2D na WebGL
- [ ] Jifunze dhana za upangaji wa michoro na misingi ya shader
- [ ] Changia katika maktaba huria za michoro na zana za taswira
- [ ] Jifunze vyema uboreshaji wa utendaji kwa programu zinazotumia sana michoro
- [ ] Unda maudhui ya kielimu kuhusu upangaji wa turubai na michoro ya kompyuta
- [ ] Kuwa mtaalamu wa upangaji wa michoro anayewasaidia wengine kuunda tajriba za taswira

## 🎯 Ratiba Yako ya Kujifunza Michoro ya Turubai

```mermaid
timeline
    title Canvas API Learning Progression
    
    section Canvas Fundamentals (15 minutes)
        Basic Operations: Element reference
                        : 2D context access
                        : Coordinate system
                        : Simple shape drawing
        
    section Drawing Techniques (20 minutes)
        Graphics Primitives: Rectangles and circles
                           : Colors and styles
                           : Text rendering
                           : Path operations
        
    section Image Handling (25 minutes)
        Asset Management: Image object creation
                        : Async loading patterns
                        : Error handling
                        : Performance optimization
        
    section Game Graphics (30 minutes)
        Sprite Rendering: Positioning algorithms
                        : Formation calculations
                        : Scene composition
                        : Frame rendering
        
    section Advanced Techniques (40 minutes)
        Visual Effects: Transformations
                      : Animations
                      : Layering
                      : State management
        
    section Performance (35 minutes)
        Optimization: Efficient drawing
                    : Memory management
                    : Frame rate control
                    : Asset caching
        
    section Professional Skills (1 week)
        Production Graphics: WebGL integration
                           : Canvas libraries
                           : Game engines
                           : Cross-platform considerations
        
    section Advanced Graphics (1 month)
        Specialized Applications: Data visualization
                                : Interactive art
                                : Real-time effects
                                : 3D graphics
```

### 🛠️ Muhtasari wa Zana Zako za Michoro ya Turubai

Baada ya kukamilisha somo hili, sasa una:
- **Umahiri wa Canvas API**: Uelewa kamili wa upangaji wa michoro ya 2D
- **Hisabati ya Kuratibu**: Uwekaji sahihi na algoriti za mpangilio
- **Usimamizi wa Vipengee**: Upakiaji wa kitaalamu wa picha na ushughulikiaji wa hitilafu
- **Mchakato wa Uchoraji**: Mbinu iliyopangwa ya kuunganisha mandhari
- **Michoro ya Mchezo**: Uwekaji wa sprite na hesabu za uundaji
- **Upangaji wa Async**: Mifumo ya kisasa ya JavaScript kwa utendaji laini
- **Upangaji wa Taswira**: Kutafsiri dhana za kihisabati kuwa michoro ya skrini

**Matumizi ya Ulimwengu Halisi**: Ujuzi wako wa Canvas unatumika moja kwa moja katika:
- **Taswira ya Data**: Chati, grafu na dashibodi shirikishi
- **Utengenezaji wa Michezo**: Michezo ya 2D, uigaji na tajriba shirikishi
- **Sanaa ya Kidijitali**: Miradi ya usimbaji bunifu na sanaa zalishi
- **Ubunifu wa UI/UX**: Michoro maalum na vipengele shirikishi
- **Programu za Kielimu**: Zana za kujifunza kwa taswira na uigaji
- **Programu za Wavuti**: Michoro inayobadilika na taswira za wakati halisi

**Ujuzi wa Kitaalamu Ulioupata**: Sasa unaweza:
- **Kujenga** suluhisho maalum za michoro bila maktaba za nje
- **Kuboresha** utendaji wa uchoraji ili kutoa matumizi laini kwa watumiaji
- **Kutafuta na kurekebisha** matatizo changamano ya taswira kwa kutumia zana za wasanidi wa kivinjari
- **Kubuni** mifumo ya michoro inayoweza kupanuliwa kwa kutumia kanuni za kihisabati
- **Kuunganisha** michoro ya Canvas na mifumo ya kisasa ya programu za wavuti

**Mbinu za Canvas API Ulizojifunza Vyema**:
- **Usimamizi wa Vipengele**: getElementById, getContext
- **Shughuli za Kuchora**: fillRect, drawImage, fillStyle
- **Upakiaji wa Vipengee**: Vitu vya Image, mifumo ya Promise
- **Uwekaji wa Kihisabati**: Hesabu za kuratibu, algoriti za uundaji

**Kiwango Kinachofuata**: Uko tayari kuongeza uhuishaji, mwingiliano wa mtumiaji, ugunduzi wa migongano, au kuchunguza WebGL kwa michoro ya 3D!

🌟 **Mafanikio Yamefunguliwa**: Umeunda mfumo kamili wa kuchora mchezo kwa kutumia mbinu za msingi za Canvas API!

## Kazi ya Nyumbani

[Cheza na Canvas API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->