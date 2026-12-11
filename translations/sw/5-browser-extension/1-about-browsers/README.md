# Mradi wa Kiendelezi cha Kivinjari Sehemu ya 1: Yote kuhusu Vivinjari

```mermaid
journey
    title Your Browser Extension Development Journey
    section Foundation
      Understand browsers: 3: Student
      Learn extension types: 4: Student
      Setup development: 4: Student
    section Development
      Build interface: 4: Student
      Add functionality: 5: Student
      Handle data: 5: Student
    section Integration
      Test in browser: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

![Mchoro wa kivinjari](../../../../translated_images/sw/browser.60317c9be8b7f84a.webp)
> Mchoro wa sketchnote umetengenezwa na [Wassim Chegham](https://dev.to/wassimchegham/ever-wondered-what-happens-when-you-type-in-a-url-in-an-address-bar-in-a-browser-3dob)

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/23)

### Utangulizi

Viendelezi vya kivinjari ni programu ndogo zinazoboresha matumizi yako ya kuvinjari wavuti. Kama maono ya awali ya Tim Berners-Lee kuhusu wavuti shirikishi, viendelezi huongeza uwezo wa kivinjari zaidi ya kuonyesha hati tu. Kuanzia wasimamizi wa manenosiri wanaoweka akaunti zako salama hadi viteuzi vya rangi vinavyowasaidia wabunifu kupata vivuli bora kabisa, viendelezi hutatua changamoto za kila siku za kuvinjari.

Kabla hatujaunda kiendelezi chako cha kwanza, hebu tuelewe jinsi vivinjari hufanya kazi. Kama vile Alexander Graham Bell alivyohitaji kuelewa uenezaji wa sauti kabla ya kuvumbua simu, kujua misingi ya vivinjari kutakusaidia kuunda viendelezi vinavyounganishwa vizuri na mifumo iliyopo ya kivinjari.

Kufikia mwisho wa somo hili, utakuwa umeelewa usanifu wa kivinjari na utakuwa umeanza kuunda kiendelezi chako cha kwanza.

```mermaid
mindmap
  root((Browser Architecture))
    Core Components
      Rendering Engine
      JavaScript Engine
      Network Stack
      Storage APIs
    User Interface
      Address Bar
      Tab Management
      Bookmarks
      Extension Icons
    Extension System
      Manifest Files
      Content Scripts
      Background Pages
      Popup Windows
    Security Model
      Same-Origin Policy
      Permissions API
      Content Security
      Isolated Worlds
    Development Tools
      DevTools Integration
      Debug Console
      Performance Monitor
      Extension Inspector
```

## Kuelewa Vivinjari vya Wavuti

Kimsingi, kivinjari cha wavuti ni kitafsiri cha hati cha hali ya juu. Unapoandika "google.com" kwenye upau wa anwani, kivinjari hufanya mfululizo changamano wa shughuli - huomba maudhui kutoka kwa seva duniani kote, kisha huchanganua na kuonyesha msimbo huo kama kurasa za wavuti shirikishi unazoziona.

Mchakato huu unafanana na jinsi kivinjari cha kwanza cha wavuti, WorldWideWeb, kilivyoundwa na Tim Berners-Lee mwaka wa 1990 ili kufanya hati zenye viungo ziweze kufikiwa na kila mtu.

✅ **Historia fupi**: Kivinjari cha kwanza kiliitwa 'WorldWideWeb' na kiliundwa na Sir Timothy Berners-Lee mwaka wa 1990.

![vivinjari vya awali](../../../../translated_images/sw/earlybrowsers.d984b711cdf3a42d.webp)
> Baadhi ya vivinjari vya awali, kupitia [Karen McGrane](https://www.slideshare.net/KMcGrane/week-4-ixd-history-personal-computing)

### Jinsi Vivinjari Vinavyochakata Maudhui ya Wavuti

Mchakato kati ya kuingiza URL na kuona ukurasa wa wavuti unahusisha hatua kadhaa zinazoratibiwa na kufanyika ndani ya sekunde chache:

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Extension
    participant DNS
    participant Server
    
    User->>Browser: Types URL and presses Enter
    Browser->>Extension: Trigger beforeRequest event
    Extension->>Extension: Check if URL needs modification
    Browser->>DNS: Looks up server IP address
    DNS->>Browser: Returns IP address
    Browser->>Server: Requests web page content
    Server->>Browser: Sends HTML, CSS, and JavaScript
    Browser->>Extension: Trigger beforeResponse event
    Extension->>Extension: Modify content if needed
    Browser->>User: Renders complete web page
    Extension->>User: Show extension UI updates
```

**Hivi ndivyo mchakato huu unavyotekeleza:**
- **Hutafsiri** URL inayosomeka na binadamu kuwa anwani ya IP ya seva kupitia utafutaji wa DNS
- **Huanzisha** muunganisho salama na seva ya wavuti kwa kutumia itifaki za HTTP au HTTPS
- **Huomba** maudhui mahususi ya ukurasa wa wavuti kutoka kwa seva
- **Hupokea** alama za HTML, mitindo ya CSS na msimbo wa JavaScript kutoka kwa seva
- **Huonyesha** maudhui yote kama ukurasa wa wavuti shirikishi unaouona

### Vipengele Vikuu vya Kivinjari

Vivinjari vya kisasa hutoa vipengele vingi ambavyo wasanidi wa viendelezi wanaweza kutumia:

| Kipengele | Kusudi | Fursa za Viendelezi |
|---------|---------|------------------------|
| **Injini ya Uonyeshaji** | Huonyesha HTML, CSS na JavaScript | Kubadilisha maudhui, kuingiza mitindo |
| **Injini ya JavaScript** | Hutekeleza msimbo wa JavaScript | Hati maalum, mwingiliano na API |
| **Hifadhi ya Ndani** | Huhifadhi data ndani ya kifaa | Mapendeleo ya mtumiaji, data iliyoakibishwa |
| **Rundo la Mtandao** | Hushughulikia maombi ya wavuti | Ufuatiliaji wa maombi, uchanganuzi wa data |
| **Muundo wa Usalama** | Hulinda watumiaji dhidi ya maudhui hasidi | Uchujaji wa maudhui, maboresho ya usalama |

**Kuelewa vipengele hivi kunakusaidia:**
- **Kutambua** mahali ambapo kiendelezi chako kinaweza kuongeza thamani kubwa zaidi
- **Kuchagua** API sahihi za kivinjari kwa utendaji wa kiendelezi chako
- **Kubuni** viendelezi vinavyofanya kazi kwa ufanisi na mifumo ya kivinjari
- **Kuhakikisha** kiendelezi chako kinafuata mbinu bora za usalama wa kivinjari

### Mambo ya Kuzingatia katika Utengenezaji wa Vivinjari Mbalimbali

Vivinjari tofauti hutekeleza viwango kwa tofauti ndogo ndogo, sawa na jinsi lugha tofauti za programu zinavyoweza kushughulikia algoriti ileile kwa njia tofauti. Chrome, Firefox na Safari kila kimoja kina sifa za kipekee ambazo wasanidi wanapaswa kuzingatia wanapotengeneza viendelezi.

> 💡 **Dokezo Muhimu**: Tumia [caniuse.com](https://www.caniuse.com) kuangalia ni teknolojia zipi za wavuti zinazotumika katika vivinjari tofauti. Hili ni muhimu sana unapopanga vipengele vya kiendelezi chako!

**Mambo muhimu ya kuzingatia unapotengeneza viendelezi:**
- **Jaribu** kiendelezi chako kwenye vivinjari vya Chrome, Firefox na Edge
- **Badilisha** kiendelezi kulingana na API na miundo ya manifest tofauti za vivinjari
- **Shughulikia** tofauti za utendaji na vikwazo
- **Toa** njia mbadala za vipengele mahususi vya kivinjari ambavyo huenda visipatikane

✅ **Maarifa ya Uchanganuzi**: Unaweza kubaini vivinjari vinavyopendelewa na watumiaji wako kwa kusakinisha vifurushi vya uchanganuzi katika miradi yako ya utengenezaji wa wavuti. Data hii hukusaidia kutanguliza vivinjari vya kuunga mkono kwanza.

## Kuelewa Viendelezi vya Kivinjari

Viendelezi vya kivinjari hutatua changamoto za kawaida za kuvinjari wavuti kwa kuongeza utendaji moja kwa moja kwenye kiolesura cha kivinjari. Badala ya kuhitaji programu tofauti au hatua changamano za kazi, viendelezi hutoa ufikiaji wa papo hapo wa zana na vipengele.

Dhana hii inafanana na jinsi waanzilishi wa awali wa kompyuta kama Douglas Engelbart walivyowazia kuongeza uwezo wa binadamu kwa kutumia teknolojia - viendelezi huongeza utendaji msingi wa kivinjari chako.

```mermaid
quadrantChart
    title Browser Extension Categories
    x-axis Simple --> Complex
    y-axis Personal Use --> Professional Tools
    quadrant-1 Developer Tools
    quadrant-2 Enterprise Solutions
    quadrant-3 Personal Utilities
    quadrant-4 Productivity Apps
    
    Ad Blockers: [0.3, 0.2]
    Password Managers: [0.7, 0.3]
    Color Pickers: [0.4, 0.8]
    Code Formatters: [0.8, 0.9]
    Note Taking: [0.6, 0.5]
    Video Downloaders: [0.5, 0.2]
    Time Trackers: [0.7, 0.6]
    Screenshot Tools: [0.4, 0.4]
```

**Aina maarufu za viendelezi na manufaa yake:**
- **Zana za Tija**: Wasimamizi wa kazi, programu za kuandika madokezo na vifuatiliaji vya muda vinavyokusaidia kujipanga
- **Maboresho ya Usalama**: Wasimamizi wa manenosiri, vizuia matangazo na zana za faragha zinazolinda data yako
- **Zana za Wasanidi**: Vipangiliaji vya msimbo, viteuzi vya rangi na zana za utatuzi zinazorahisisha utengenezaji
- **Uboreshaji wa Maudhui**: Hali za usomaji, vipakuzi vya video na zana za picha za skrini zinazoboresha matumizi yako ya wavuti

✅ **Swali la Tafakari**: Ni viendelezi vipi vya kivinjari unavyovipenda zaidi? Hufanya kazi gani mahususi, na huboresha vipi matumizi yako ya kuvinjari?

### 🔄 **Ukaguzi wa Ufundishaji**
**Uelewa wa Usanifu wa Kivinjari**: Kabla ya kuendelea na utengenezaji wa viendelezi, hakikisha unaweza:
- ✅ Kueleza jinsi vivinjari vinavyochakata maombi ya wavuti na kuonyesha maudhui
- ✅ Kutambua vipengele vikuu vya usanifu wa kivinjari
- ✅ Kuelewa jinsi viendelezi vinavyounganishwa na utendaji wa kivinjari
- ✅ Kutambua muundo wa usalama unaowalinda watumiaji

**Jaribio Fupi la Kujipima**: Je, unaweza kufuatilia njia kuanzia kuandika URL hadi kuona ukurasa wa wavuti?
1. **Utafutaji wa DNS** hubadilisha URL kuwa anwani ya IP
2. **Ombi la HTTP** hupata maudhui kutoka kwa seva
3. **Uchanganuzi** huchakata HTML, CSS na JavaScript
4. **Uonyeshaji** huonyesha ukurasa wa mwisho wa wavuti
5. **Viendelezi** vinaweza kubadilisha maudhui katika hatua kadhaa

## Kusakinisha na Kusimamia Viendelezi

Kuelewa mchakato wa usakinishaji wa viendelezi hukusaidia kutarajia matumizi ambayo watu watapata wanaposakinisha kiendelezi chako. Mchakato wa usakinishaji umesanifishwa katika vivinjari vya kisasa, huku kukiwa na tofauti ndogo katika muundo wa kiolesura.

![picha ya skrini ya kivinjari cha Edge inayoonyesha ukurasa wa edge://extensions uliofunguliwa na menyu ya mipangilio iliyo wazi](../../../../translated_images/sw/install-on-edge.d68781acaf0b3d3d.webp)

> **Muhimu**: Hakikisha umewasha hali ya msanidi na uruhusu viendelezi kutoka kwenye maduka mengine unapojaribu viendelezi vyako.

### Mchakato wa Kusakinisha Kiendelezi cha Utengenezaji

Unapotengeneza na kujaribu viendelezi vyako mwenyewe, fuata utaratibu huu:

```mermaid
flowchart TD
    A[Write Code] --> B[Build Extension]
    B --> C{First Install?}
    C -->|Yes| D[Load Unpacked]
    C -->|No| E[Reload Extension]
    D --> F[Test Functionality]
    E --> F
    F --> G{Working Correctly?}
    G -->|No| H[Debug Issues]
    G -->|Yes| I[Ready for Users]
    H --> A
    I --> J[Publish to Store]
    
    style A fill:#e1f5fe
    style F fill:#e8f5e8
    style I fill:#f3e5f5
    style J fill:#fff3e0
```

```bash
# Step 1: Build your extension
npm run build
```

**Amri hii hutekeleza yafuatayo:**
- **Hukusanya** msimbo wako chanzo kuwa faili zinazoweza kutumiwa na kivinjari
- **Hufungasha** moduli za JavaScript katika vifurushi vilivyoboreshwa
- **Huzalisha** faili za mwisho za kiendelezi kwenye folda ya `/dist`
- **Hutayarisha** kiendelezi chako kwa ajili ya kusakinisha na kujaribu

**Hatua ya 2: Nenda kwenye Viendelezi vya Kivinjari**
1. **Fungua** ukurasa wa usimamizi wa viendelezi vya kivinjari chako
2. **Bofya** kitufe cha "Mipangilio na zaidi" (ikoni ya `...`) upande wa juu kulia
3. **Chagua** "Viendelezi" kwenye menyu kunjuzi

**Hatua ya 3: Pakia Kiendelezi Chako**
- **Kwa usakinishaji mpya**: Chagua `load unpacked` na uchague folda yako ya `/dist`
- **Kwa masasisho**: Bofya `reload` karibu na kiendelezi chako ambacho tayari kimesakinishwa
- **Kwa majaribio**: Washa "Hali ya msanidi" ili kupata vipengele zaidi vya utatuzi

### Usakinishaji wa Kiendelezi cha Matumizi Halisi

> ✅ **Kumbuka**: Maelekezo haya ya utengenezaji ni mahususi kwa viendelezi unavyojijengea. Ili kusakinisha viendelezi vilivyochapishwa, tembelea maduka rasmi ya viendelezi vya kivinjari kama vile [duka la Viongezi vya Microsoft Edge](https://microsoftedge.microsoft.com/addons/Microsoft-Edge-Extensions-Home).

**Kuelewa tofauti:**
- **Usakinishaji wa utengenezaji** hukuwezesha kujaribu viendelezi ambavyo havijachapishwa wakati wa utengenezaji
- **Usakinishaji wa dukani** hutoa viendelezi vilivyochapishwa na kukaguliwa, vyenye masasisho ya kiotomatiki
- **Usakinishaji kutoka nje ya duka rasmi** huruhusu kusakinisha viendelezi kutoka nje ya maduka rasmi (unahitaji hali ya msanidi)

## Kuunda Kiendelezi Chako cha Alama ya Kaboni

Tutaunda kiendelezi cha kivinjari kinachoonyesha alama ya kaboni ya matumizi ya nishati katika eneo lako. Mradi huu unaonyesha dhana muhimu za utengenezaji wa viendelezi huku ukitengeneza zana ya vitendo ya kuongeza uelewa wa mazingira.

Mbinu hii inafuata kanuni ya "kujifunza kwa vitendo" ambayo imethibitisha ufanisi tangu nadharia za elimu za John Dewey - kuunganisha ujuzi wa kiufundi na matumizi yenye maana katika ulimwengu halisi.

### Mahitaji ya Mradi

Kabla ya kuanza utengenezaji, hebu tukusanye rasilimali na vitegemezi vinavyohitajika:

**Chanzo cha data (bila malipo, hakuna ufunguo wa API unaohitajika):**
- **[API ya Ukali wa Kaboni](https://carbon-intensity.github.io/api-definitions/)**: Inaendeshwa na Mwendeshaji wa Kitaifa wa Mfumo wa Nishati wa Uingereza (NESO). Huripoti kiasi cha CO₂ kinachozalishwa na umeme katika kila eneo, na husasishwa kila baada ya nusu saa. Hakuna haja ya kujisajili.
- **Eneo la msimbo wa posta wa Uingereza**: Sehemu ya kwanza ya msimbo wa posta, kwa mfano `SW1A`, `RG41` au `TF8`. API hii inahusu Uingereza Kuu pekee (Uingereza, Scotland na Wales, si Ireland Kaskazini), kwa hivyo ikiwa unaishi kwingineko, tumia mojawapo ya mifano hii.

**Zana za Utengenezaji:**
- **[Node.js na npm](https://nodejs.org/en/download)**: Sakinisha Node.js ili upate npm, zana inayosakinisha vitegemezi vya mradi huu.
- **[Msimbo wa kuanzia](../../../../5-browser-extension/start)**: Pakua folda ya `start` ili uanze utengenezaji

✅ **Jifunze Zaidi**: Boresha ujuzi wako wa usimamizi wa vifurushi kwa kutumia [moduli hii ya kina ya Learn](https://learn.microsoft.com/training/modules/create-nodejs-project-dependencies/?WT.mc_id=academic-77807-sagibbon)

### Kuelewa Muundo wa Mradi

Kuelewa muundo wa mradi husaidia kupanga kazi ya utengenezaji kwa ufanisi. Kama vile Maktaba ya Alexandria ilivyopangwa ili kuwezesha upatikanaji rahisi wa maarifa, msingi wa msimbo uliopangwa vizuri hurahisisha zaidi utengenezaji:

```
project-root/
├── dist/                    # Built extension files
│   ├── manifest.json        # Extension configuration
│   ├── index.html           # User interface markup
│   ├── background.js        # Background script functionality
│   └── main.js              # Compiled JavaScript bundle
├── src/                     # Source development files
│   └── index.js             # Your main JavaScript code
├── package.json             # Project dependencies and scripts
└── webpack.config.js        # Build configuration
```

**Kufafanua kazi ya kila faili:**
- **`manifest.json`**: **Hufafanua** metadata ya kiendelezi, ruhusa na sehemu za kuanzia
- **`index.html`**: **Huunda** kiolesura cha mtumiaji kinachoonekana watumiaji wanapobofya kiendelezi chako
- **`background.js`**: **Hushughulikia** kazi za usuli na visikilizaji vya matukio ya kivinjari
- **`main.js`**: **Ina** JavaScript ya mwisho iliyofungashwa baada ya mchakato wa ujenzi
- **`src/index.js`**: **Huhifadhi** msimbo wako mkuu wa utengenezaji unaokusanywa kuwa `main.js`

> 💡 **Dokezo la Mpangilio**: Chagua eneo la msimbo wa posta utakalojaribu, kama vile `SW1A`, na uliweke karibu. Utaliandika kwenye kiendelezi chako ili kuthibitisha kuwa kinafanya kazi.

✅ **Dokezo la Usalama**: API hii iko wazi, kwa hivyo huhitaji ufunguo. API nyingi zinahitaji ufunguo. Zinapouhitaji, usiweke kamwe funguo za API au taarifa nyingine za uthibitishaji kwenye hazina yako ya msimbo.

## Kuunda Kiolesura cha Kiendelezi

Sasa tutajenga vipengele vya kiolesura cha mtumiaji. Kiendelezi kinatumia mbinu ya skrini mbili: skrini ya usanidi wa awali na skrini ya matokeo ya kuonyesha data.

Hii inafuata kanuni ya ufichuaji wa hatua kwa hatua iliyotumika katika usanifu wa violesura tangu enzi za mwanzo za kompyuta - kuonyesha taarifa na chaguo kwa mfuatano wenye mantiki ili kuepuka kuwalemea watumiaji.

### Muhtasari wa Mionekano ya Kiendelezi

**Mwonekano wa Usanidi** - Mipangilio ya mtumiaji anayetumia kwa mara ya kwanza:
![picha ya skrini ya kiendelezi kilichokamilika, inayoonyesha fomu yenye sehemu ya kuingiza eneo la msimbo wa posta wa Uingereza.](../../../../translated_images/sw/1.b6da8c1394b07491.webp)

**Mwonekano wa Matokeo** - Onyesho la data ya alama ya kaboni:
![picha ya skrini ya kiendelezi kilichokamilika inayoonyesha thamani za matumizi ya kaboni na asilimia ya mafuta ya kisukuku kwa eneo la London (SW1A).](../../../../translated_images/sw/2.1dae52ff08042246.webp)

### Kuunda Fomu ya Usanidi

Fomu ya usanidi hukusanya data ya mipangilio ya mtumiaji wakati wa matumizi ya kwanza. Baada ya kusanidiwa, maelezo haya huhifadhiwa kwenye hifadhi ya kivinjari kwa matumizi katika vipindi vijavyo.

Kwenye faili ya `/dist/index.html`, ongeza muundo huu wa fomu:

```html
<form class="form-data" autocomplete="on">
    <div>
        <h2>New? Add your Information</h2>
    </div>
    <div>
        <label for="region">UK postcode area</label>
        <input type="text" id="region" required class="region-name" placeholder="SW1A" />
    </div>
    <button class="search-btn">Submit</button>
</form>
```

**Hivi ndivyo fomu hii inavyotekeleza:**
- **Huunda** muundo wa fomu wa kisemantiki wenye lebo sahihi na uhusishaji wa sehemu za kuingiza
- **Huwezesha** utendaji wa kujaza kiotomatiki wa kivinjari ili kuboresha matumizi ya mtumiaji
- **Huhitaji** sehemu ijazwe kabla ya kuwasilisha kwa kutumia sifa ya `required`
- **Huonyesha** thamani ya mfano kwa kutumia sifa ya `placeholder`
- **Hupanga** sehemu za kuingiza kwa majina ya madarasa yenye maelezo ili kurahisisha uwekaji wa mitindo na ulengaji wa JavaScript
- **Hutoa** maelekezo yaliyo wazi kwa watumiaji wanaosanidi kiendelezi kwa mara ya kwanza

### Kuunda Onyesho la Matokeo

Kisha, unda eneo la matokeo litakaloonyesha data ya alama ya kaboni. Ongeza HTML hii chini ya fomu:

```html
<div class="result">
    <div class="loading">loading...</div>
    <div class="errors"></div>
    <div class="data"></div>
    <div class="result-container">
        <p><strong>Region: </strong><span class="my-region"></span></p>
        <p><strong>Carbon Usage: </strong><span class="carbon-usage"></span></p>
        <p><strong>Fossil Fuel Percentage: </strong><span class="fossil-fuel"></span></p>
    </div>
    <button class="clear-btn">Change region</button>
</div>
```

**Kufafanua kile ambacho muundo huu hutoa:**
- **`loading`**: **Huonyesha** ujumbe wa kupakia wakati data ya API inapopatikana
- **`errors`**: **Huonyesha** ujumbe wa hitilafu ikiwa maombi ya API yatashindwa au data si sahihi
- **`data`**: **Huhifadhi** data ghafi kwa madhumuni ya utatuzi wakati wa utengenezaji
- **`result-container`**: **Huwasilisha** taarifa zilizopangwa za alama ya kaboni kwa watumiaji
- **`clear-btn`**: **Huwaruhusu** watumiaji kubadilisha eneo lao na kusanidi upya kiendelezi

### Kuweka Mchakato wa Ujenzi

Sasa hebu tusakinishe vitegemezi vya mradi na tujaribu mchakato wa ujenzi:

```bash
npm install
```

**Mchakato huu wa usakinishaji hutekeleza yafuatayo:**
- **Hupakua** Webpack na vitegemezi vingine vya utengenezaji vilivyobainishwa kwenye `package.json`
- **Husanidi** mnyororo wa zana za ujenzi kwa ajili ya kukusanya JavaScript ya kisasa
- **Hutayarisha** mazingira ya utengenezaji kwa ajili ya kujenga na kujaribu viendelezi
- **Huwwzesha** ufungashaji wa msimbo, uboreshaji na vipengele vya uoanifu wa vivinjari mbalimbali

> 💡 **Maarifa kuhusu Mchakato wa Ujenzi**: Webpack huunganisha msimbo wako wa chanzo kutoka `/src/index.js` hadi `/dist/main.js`. Mchakato huu huboresha msimbo wako kwa ajili ya uzalishaji na kuhakikisha kuwa unaoana na vivinjari.

### Kupima Maendeleo Yako

Kwa wakati huu, unaweza kujaribu kiendelezi chako:

1. **Endesha** amri ya ujenzi ili kukompaili msimbo wako
2. **Pakia** kiendelezi kwenye kivinjari chako ukitumia hali ya msanidi programu
3. **Thibitisha** kuwa fomu inaonyeshwa ipasavyo na inaonekana ya kitaalamu
4. **Angalia** kuwa vipengele vyote vya fomu vimepangiliwa ipasavyo na vinafanya kazi

**Uliyofanikiwa kutimiza:**
- **Umeunda** muundo msingi wa HTML wa kiendelezi chako
- **Umeunda** violesura vya usanidi na matokeo vyenye alama za kisemantiki zinazofaa
- **Umeweka** mtiririko wa kisasa wa uundaji ukitumia zana za kiwango cha tasnia
- **Umetayarisha** msingi wa kuongeza utendaji shirikishi wa JavaScript

### 🔄 **Tathmini ya Kujifunza**
**Maendeleo ya Uundaji wa Kiendelezi**: Thibitisha uelewa wako kabla ya kuendelea:
- ✅ Je, unaweza kueleza madhumuni ya kila faili katika muundo wa mradi?
- ✅ Je, unaelewa jinsi mchakato wa ujenzi unavyobadilisha msimbo wako wa chanzo?
- ✅ Kwa nini tunatenganisha usanidi na matokeo katika sehemu tofauti za kiolesura cha mtumiaji?
- ✅ Muundo wa fomu unasaidiaje urahisi wa matumizi na ufikivu?

**Uelewa wa Mtiririko wa Uundaji**: Sasa unapaswa kuweza:
1. **Kurekebisha** HTML na CSS za kiolesura cha kiendelezi chako
2. **Kuendesha** amri ya ujenzi ili kukompaili mabadiliko yako
3. **Kupakia upya** kiendelezi kwenye kivinjari chako ili kujaribu masasisho
4. **Kutatua** matatizo ukitumia zana za msanidi programu za kivinjari

Umekamilisha awamu ya kwanza ya uundaji wa viendelezi vya kivinjari. Kama vile akina Wright walivyohitaji kwanza kuelewa kanuni za aerodinamiki kabla ya kufanikiwa kuruka, kuelewa dhana hizi za msingi kunakutayarisha kujenga vipengele shirikishi tata zaidi katika somo linalofuata.

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha kiendelezi cha kivinjari kwa kuongeza uthibitishaji wa fomu na vipengele vya mrejesho kwa mtumiaji ili kuboresha matumizi ya mtumiaji anapoingiza eneo la msimbo wa posta.

**Maelekezo:** Unda kitendakazi cha uthibitishaji cha JavaScript kinachoangalia ikiwa sehemu ya eneo la msimbo wa posta inafanana na sehemu ya kwanza ya msimbo wa posta wa Uingereza: herufi moja au mbili, kisha tarakimu moja, ikifuatiwa na herufi au tarakimu ya hiari (kama vile 'SW1A', 'RG41' au 'TF8'). Ongeza mrejesho unaoonekana kwa kubadilisha rangi ya ukingo wa sehemu ya kuingiza data iwe kijani kwa ingizo halali na nyekundu kwa ingizo lisilo halali. Pia onyesha dokezo fupi chini ya sehemu hiyo lenye mifano ya maeneo ya misimbo ya posta.

Jifunze zaidi kuhusu [hali ya agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Angalia duka la viendelezi vya kivinjari na usakinishe kiendelezi kimoja kwenye kivinjari chako. Unaweza kuchunguza faili zake kwa njia za kuvutia. Umegundua nini?

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/24)

## Mapitio na Kujisomea

Katika somo hili umejifunza kidogo kuhusu historia ya kivinjari cha wavuti; tumia fursa hii kujifunza jinsi wavumbuzi wa Wavuti ya Ulimwenguni Pote walivyofikiria matumizi yake kwa kusoma zaidi kuhusu historia yake. Baadhi ya tovuti muhimu ni:

[Historia ya Vivinjari vya Wavuti](https://www.mozilla.org/firefox/browsers/browser-history/)

[Jinsi Wavuti ya Ulimwenguni Pote ilivyoanza na jinsi inavyofanya kazi](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web)

[Mahojiano na Tim Berners-Lee](https://www.theguardian.com/technology/2019/mar/12/tim-berners-lee-on-30-years-of-the-web-if-we-dream-a-little-we-can-get-the-web-we-want)

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Fungua ukurasa wa viendelezi vya Chrome/Edge (chrome://extensions) na uchunguze vilivyosakinishwa
- [ ] Angalia kichupo cha Network katika DevTools ya kivinjari chako unapopakia ukurasa wa wavuti
- [ ] Jaribu kutazama msimbo chanzo wa ukurasa (Ctrl+U) ili kuona muundo wa HTML
- [ ] Kagua kipengele chochote cha ukurasa wa wavuti na urekebishe CSS yake katika DevTools

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe misingi ya vivinjari
- [ ] Unda faili ya msingi ya manifest.json ya kiendelezi cha kivinjari
- [ ] Unda kiendelezi rahisi cha "Hello World" kinachoonyesha dirisha ibukizi
- [ ] Jaribu kupakia kiendelezi chako katika hali ya msanidi programu
- [ ] Chunguza nyaraka za viendelezi vya kivinjari chako lengwa

### 📅 **Safari Yako ya Wiki Moja ya Viendelezi**
- [ ] Kamilisha kiendelezi cha kivinjari kinachofanya kazi na chenye manufaa halisi
- [ ] Jifunze kuhusu hati za maudhui, hati za usuli na mwingiliano wa madirisha ibukizi
- [ ] Fahamu vyema API za kivinjari kama vile hifadhi, vichupo na utumaji ujumbe
- [ ] Buni violesura vinavyomfaa mtumiaji kwa kiendelezi chako
- [ ] Jaribu kiendelezi chako kwenye tovuti na hali tofauti
- [ ] Chapisha kiendelezi chako kwenye duka la viendelezi vya kivinjari

### 🌟 **Maendeleo Yako ya Mwezi Mmoja ya Vivinjari**
- [ ] Unda viendelezi vingi vinavyotatua matatizo tofauti ya watumiaji
- [ ] Jifunze API za kina za kivinjari na mbinu bora za usalama
- [ ] Changia katika miradi huria ya viendelezi vya kivinjari
- [ ] Fahamu vyema uoanifu kati ya vivinjari na uboreshaji unaoendelea
- [ ] Unda zana na violezo vya uundaji wa viendelezi kwa ajili ya wengine
- [ ] Kuwa mtaalamu wa viendelezi vya kivinjari anayewasaidia wasanidi programu wengine

## 🎯 Ratiba Yako ya Kufahamu Vyema Viendelezi vya Kivinjari

```mermaid
timeline
    title Browser Extension Development Progression
    
    section Foundation (15 minutes)
        Browser Understanding: Core architecture
                              : Rendering process
                              : Extension integration points
        
    section Setup (20 minutes)
        Development Environment: Project structure
                               : Build tools configuration
                               : Browser developer mode
                               : Extension loading process
        
    section Interface Design (25 minutes)
        User Experience: HTML structure
                       : CSS styling
                       : Form validation
                       : Responsive design
        
    section Core Functionality (35 minutes)
        JavaScript Integration: Event handling
                              : API interactions
                              : Data storage
                              : Error handling
        
    section Browser APIs (45 minutes)
        Platform Integration: Permissions system
                            : Storage APIs
                            : Tab management
                            : Context menus
        
    section Advanced Features (1 week)
        Professional Extensions: Background scripts
                               : Content scripts
                               : Cross-browser compatibility
                               : Performance optimization
        
    section Publishing (2 weeks)
        Distribution: Store submission
                   : Review process
                   : User feedback
                   : Update management
        
    section Expert Level (1 month)
        Extension Ecosystem: Advanced APIs
                           : Security best practices
                           : Enterprise features
                           : Framework integration
```

### 🛠️ Muhtasari wa Zana za Uundaji wa Viendelezi Vyako

Baada ya kukamilisha somo hili, sasa una:
- **Maarifa ya Usanifu wa Kivinjari**: Uelewa wa injini za uwasilishaji, miundo ya usalama na ujumuishaji wa viendelezi
- **Mazingira ya Uundaji**: Msururu wa kisasa wa zana wenye Webpack, NPM na uwezo wa kutatua hitilafu
- **Msingi wa UI/UX**: Muundo wa HTML wa kisemantiki wenye mifumo ya ufunuaji wa hatua kwa hatua
- **Uelewa wa Usalama**: Uelewa wa ruhusa za kivinjari na mbinu salama za uundaji
- **Dhana za Uoanifu kati ya Vivinjari**: Maarifa kuhusu mambo ya kuzingatia katika uoanifu na mbinu za majaribio
- **Ujumuishaji wa API**: Msingi wa kufanya kazi na vyanzo vya data vya nje
- **Mtiririko wa Kitaalamu wa Kazi**: Taratibu za uundaji na majaribio za kiwango cha tasnia

**Matumizi Halisi**: Ujuzi huu unatumika moja kwa moja katika:
- **Uundaji wa Wavuti**: Programu za ukurasa mmoja na programu za wavuti zinazoendelea
- **Programu za Kompyuta**: Programu za Electron na programu za kompyuta za mezani za wavuti
- **Uundaji wa Programu za Simu**: Programu mseto na suluhisho za simu za mkononi zinazotegemea wavuti
- **Zana za Biashara**: Programu za ndani za kuongeza tija na uwekaji otomatiki wa mitiririko ya kazi
- **Programu Huria**: Kuchangia katika miradi ya viendelezi vya kivinjari na viwango vya wavuti

**Hatua Inayofuata**: Uko tayari kuongeza utendaji shirikishi, kufanya kazi na API za kivinjari na kuunda viendelezi vinavyotatua matatizo halisi ya watumiaji!

## Kazi ya Ziada 

[Badilisha mtindo wa kiendelezi chako](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->