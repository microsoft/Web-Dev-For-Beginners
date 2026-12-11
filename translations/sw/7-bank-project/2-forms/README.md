# Tengeneza Programu ya Benki Sehemu ya 2: Tengeneza Fomu ya Kuingia na Kujisajili

```mermaid
journey
    title Your Form Development Journey
    section HTML Foundation
      Understand form elements: 3: Student
      Learn input types: 4: Student
      Master accessibility: 4: Student
    section JavaScript Integration
      Handle form submission: 4: Student
      Implement AJAX communication: 5: Student
      Process server responses: 5: Student
    section Validation Systems
      Create multi-layer validation: 5: Student
      Enhance user experience: 5: Student
      Ensure data integrity: 5: Student
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/43)

Umewahi kujaza fomu mtandaoni na ikakataa muundo wa barua pepe yako? Au ukapoteza taarifa zako zote ulipobofya wasilisha? Sote tumekumbana na hali hizi za kukatisha tamaa.

Fomu ni kiunganishi kati ya watumiaji wako na utendaji wa programu yako. Kama taratibu makini ambazo wadhibiti wa usafiri wa anga hutumia kuelekeza ndege kwa usalama hadi zinakoenda, fomu zilizobuniwa vizuri hutoa maoni yaliyo wazi na kuzuia makosa yenye gharama kubwa. Kwa upande mwingine, fomu zisizobuniwa vizuri zinaweza kuwafanya watumiaji waondoke haraka zaidi kuliko mawasiliano yasiyoeleweka katika uwanja wa ndege wenye shughuli nyingi.

Katika somo hili, tutageuza programu yako tuli ya benki kuwa programu shirikishi. Utajifunza kutengeneza fomu zinazothibitisha ingizo la mtumiaji, kuwasiliana na seva, na kutoa maoni yenye manufaa. Fikiria kwamba unatengeneza kiolesura cha udhibiti kinachowawezesha watumiaji kupitia vipengele vya programu yako.

Mwishoni, utakuwa na mfumo kamili wa kuingia na kujisajili wenye uthibitishaji unaowaelekeza watumiaji kufanikiwa badala ya kukatishwa tamaa.

```mermaid
mindmap
  root((Form Development))
    HTML Foundation
      Semantic Elements
      Input Types
      Accessibility
      Label Association
    User Experience
      Validation Feedback
      Error Prevention
      Loading States
      Success Messaging
    JavaScript Integration
      Event Handling
      AJAX Communication
      Data Processing
      Error Management
    Validation Layers
      HTML5 Validation
      Client-side Logic
      Server-side Security
      Progressive Enhancement
    Modern Patterns
      Fetch API
      Async/Await
      Form Data API
      Promise Handling
```

## Mahitaji ya Awali

Kabla hatujaanza kutengeneza fomu, tuhakikishe kwamba kila kitu kimewekwa ipasavyo. Somo hili linaendelea pale pale tulipoishia katika somo lililotangulia, kwa hiyo ikiwa uliruka mbele, huenda ukataka kurudi nyuma na kuhakikisha mambo ya msingi yanafanya kazi kwanza.

### Mipangilio Inayohitajika

| Kipengele | Hali | Maelezo |
|-----------|--------|-------------|
| [Violezo vya HTML](../1-template-route/README.md) | ✅ Inahitajika | Muundo wa msingi wa programu yako ya benki |
| [Node.js](https://nodejs.org) | ✅ Inahitajika | Mazingira ya utekelezaji wa JavaScript kwa seva |
| [Seva ya Bank API](../api/README.md) | ✅ Inahitajika | Huduma ya nyuma kwa ajili ya kuhifadhi data |

> 💡 **Dokezo la Uendelezaji**: Utakuwa ukiendesha seva mbili tofauti kwa wakati mmoja – moja kwa ajili ya programu ya benki ya upande wa mbele na nyingine kwa ajili ya API ya upande wa nyuma. Mpangilio huu unaakisi uendelezaji wa ulimwengu halisi ambapo huduma za upande wa mbele na wa nyuma hufanya kazi kwa kujitegemea.

### Usanidi wa Seva

**Mazingira yako ya uendelezaji yatakuwa na:**
- **Seva ya upande wa mbele**: Hutoa programu yako ya benki (kwa kawaida kwenye port `3000`)
- **Seva ya API ya upande wa nyuma**: Hushughulikia uhifadhi na urejeshaji wa data (port `5000`)
- **Seva zote mbili** zinaweza kufanya kazi kwa wakati mmoja bila migongano

**Kujaribu muunganisho wa API yako:**
```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

**Ukiona jibu la toleo la API, uko tayari kuendelea!**

---

## Kuelewa Fomu na Vidhibiti vya HTML

Fomu za HTML ndizo njia ambazo watumiaji huwasiliana na programu yako ya wavuti. Zifikirie kama mfumo wa telegrafu uliounganisha maeneo ya mbali katika karne ya 19 – ni itifaki ya mawasiliano kati ya nia ya mtumiaji na jibu la programu. Zinapobuniwa kwa uangalifu, hugundua makosa, huelekeza uumbizaji wa ingizo, na kutoa mapendekezo yenye manufaa.

Fomu za kisasa ni za kisasa zaidi kwa kiasi kikubwa kuliko sehemu za msingi za maandishi. HTML5 ilianzisha aina maalum za ingizo ambazo hushughulikia uthibitishaji wa barua pepe, uumbizaji wa nambari, na uchaguaji wa tarehe kiotomatiki. Maboresho haya hunufaisha ufikivu na matumizi ya simu za mkononi.

### Vipengele Muhimu vya Fomu

**Vipengele vya msingi vinavyohitajika na kila fomu:**

```html
<!-- Basic form structure -->
<form id="userForm" method="POST">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>
  
  <button type="submit">Submit</button>
</form>
```

**Hivi ndivyo msimbo huu unavyofanya:**
- **Huunda** kontena la fomu lenye kitambulisho cha kipekee
- **Hubainisha** mbinu ya HTTP ya kuwasilisha data
- **Huhusisha** lebo na sehemu za ingizo kwa ajili ya ufikivu
- **Hufafanua** kitufe cha kuwasilisha ili kuchakata fomu

### Aina na Sifa za Kisasa za Ingizo

| Aina ya Ingizo | Kusudi | Mfano wa Matumizi |
|------------|---------|---------------|
| `text` | Ingizo la maandishi ya jumla | `<input type="text" name="username">` |
| `email` | Uthibitishaji wa barua pepe | `<input type="email" name="email">` |
| `password` | Ingizo la maandishi lililofichwa | `<input type="password" name="password">` |
| `number` | Ingizo la nambari | `<input type="number" name="balance" min="0">` |
| `tel` | Nambari za simu | `<input type="tel" name="phone">` |

> 💡 **Faida ya Kisasa ya HTML5**: Kutumia aina mahususi za ingizo hutoa uthibitishaji wa kiotomatiki, vibodi vinavyofaa vya simu za mkononi, na usaidizi bora wa ufikivu bila JavaScript ya ziada!

### Aina na Utendaji wa Vitufe

```html
<!-- Different button behaviors -->
<button type="submit">Save Data</button>     <!-- Submits the form -->
<button type="reset">Clear Form</button>    <!-- Resets all fields -->
<button type="button">Custom Action</button> <!-- No default behavior -->
```

**Hivi ndivyo kila aina ya kitufe hufanya:**
- **Vitufe vya kuwasilisha**: Huanzisha uwasilishaji wa fomu na kutuma data kwenye mwisho uliobainishwa
- **Vitufe vya kuweka upya**: Hurejesha sehemu zote za fomu katika hali yake ya awali
- **Vitufe vya kawaida**: Havina utendaji chaguo-msingi, vinahitaji JavaScript maalum ili kufanya kazi

> ⚠️ **Dokezo Muhimu**: Kipengele cha `<input>` hujifunga chenyewe na hakihitaji lebo ya kufunga. Mbinu bora ya kisasa ni kuandika `<input>` bila kufyeka.

### Kutengeneza Fomu Yako ya Kuingia

Sasa tutengeneze fomu ya vitendo ya kuingia inayoonyesha mbinu za kisasa za fomu za HTML. Tutaanza na muundo wa msingi na kuuboresha hatua kwa hatua kwa vipengele vya ufikivu na uthibitishaji.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <h2>Login</h2>
    <form id="loginForm" novalidate>
      <div class="form-group">
        <label for="username">Username</label>
        <input id="username" name="user" type="text" required 
               autocomplete="username" placeholder="Enter your username">
      </div>
      <button type="submit">Login</button>
    </form>
  </section>
</template>
```

**Tukichambua kinachotokea hapa:**
- **Hupanga** fomu kwa kutumia vipengele vya kisemantiki vya HTML5
- **Huweka katika vikundi** vipengele vinavyohusiana kwa kutumia kontena za `div` zilizo na madarasa yenye maana
- **Huhusisha** lebo na sehemu za ingizo kwa kutumia sifa za `for` na `id`
- **Hujumuisha** sifa za kisasa kama `autocomplete` na `placeholder` kwa matumizi bora
- **Huongeza** `novalidate` ili kushughulikia uthibitishaji kwa JavaScript badala ya mipangilio chaguo-msingi ya kivinjari

### Umuhimu wa Lebo Sahihi

**Kwa nini lebo ni muhimu katika uendelezaji wa kisasa wa wavuti:**

```mermaid
graph TD
    A[Label Element] --> B[Screen Reader Support]
    A --> C[Click Target Expansion]
    A --> D[Form Validation]
    A --> E[SEO Benefits]
    
    B --> F[Accessible to all users]
    C --> G[Better mobile experience]
    D --> H[Clear error messaging]
    E --> I[Better search ranking]
```

**Mambo yanayowezeshwa na lebo sahihi:**
- **Huwezesha** visoma-skrini kutangaza sehemu za fomu kwa uwazi
- **Hupanua** eneo linaloweza kubofwa (kubofya lebo hulenga sehemu ya ingizo)
- **Huboresha** urahisi wa matumizi kwenye simu kwa kuongeza maeneo makubwa ya kugusa
- **Husaidia** uthibitishaji wa fomu kwa ujumbe wa makosa wenye maana
- **Huboresha** SEO kwa kutoa maana ya kisemantiki kwa vipengele vya fomu

> 🎯 **Lengo la Ufikivu**: Kila sehemu ya ingizo ya fomu inapaswa kuwa na lebo inayohusishwa nayo. Mbinu hii rahisi hufanya fomu zako ziweze kutumiwa na kila mtu, wakiwemo watumiaji wenye ulemavu, na huboresha matumizi kwa watumiaji wote.

### Kuunda Fomu ya Kujisajili

Fomu ya kujisajili inahitaji taarifa za kina zaidi ili kuunda akaunti kamili ya mtumiaji. Tuitengeneze kwa kutumia vipengele vya kisasa vya HTML5 na ufikivu ulioboreshwa.

```html
<hr/>
<h2>Register</h2>
<form id="registerForm" novalidate>
  <div class="form-group">
    <label for="user">Username</label>
    <input id="user" name="user" type="text" required 
           autocomplete="username" placeholder="Choose a username">
  </div>
  
  <div class="form-group">
    <label for="currency">Currency</label>
    <input id="currency" name="currency" type="text" value="$" 
           required maxlength="3" placeholder="USD, EUR, etc.">
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" placeholder="Personal savings, checking, etc.">
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" value="0" 
           min="0" step="0.01" placeholder="0.00">
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**Katika yaliyo hapo juu, tumefanya yafuatayo:**
- **Tumepanga** kila sehemu katika div za kontena kwa ajili ya mtindo na mpangilio bora
- **Tumeongeza** sifa zinazofaa za `autocomplete` ili kusaidia ujazaji kiotomatiki wa kivinjari
- **Tumejumuisha** maandishi ya kishikilia nafasi yenye manufaa ili kuelekeza ingizo la mtumiaji
- **Tumeweka** thamani chaguo-msingi zinazofaa kwa kutumia sifa ya `value`
- **Tumetumia** sifa za uthibitishaji kama `required`, `maxlength`, na `min`
- **Tumetumia** `type="number"` kwa sehemu ya salio ili kuwezesha desimali

### Kuchunguza Aina na Utendaji wa Ingizo

**Aina za kisasa za ingizo hutoa utendaji ulioboreshwa:**

| Kipengele | Faida | Mfano |
|---------|---------|----------|
| `type="number"` | Kibodi ya nambari kwenye simu ya mkononi | Rahisisha kuingiza salio |
| `step="0.01"` | Udhibiti wa usahihi wa desimali | Huruhusu senti kwenye sarafu |
| `autocomplete` | Ujazaji kiotomatiki wa kivinjari | Hukamilisha fomu kwa haraka zaidi |
| `placeholder` | Vidokezo vinavyofaa muktadha | Huongoza matarajio ya mtumiaji |

> 🎯 **Changamoto ya Ufikivu**: Jaribu kupitia fomu kwa kutumia kibodi pekee! Tumia `Tab` kusogea kati ya sehemu, `Space` kuweka tiki kwenye visanduku, na `Enter` kuwasilisha. Uzoefu huu hukusaidia kuelewa jinsi watumiaji wa visoma-skrini wanavyotumia fomu zako.

### 🔄 **Tathmini ya Kuelewa**
**Kuelewa Misingi ya Fomu**: Kabla ya kutekeleza JavaScript, hakikisha unaelewa:
- ✅ Jinsi HTML ya kisemantiki inavyounda miundo ya fomu inayofikika
- ✅ Kwa nini aina za ingizo ni muhimu kwa vibodi za simu na uthibitishaji
- ✅ Uhusiano kati ya lebo na vidhibiti vya fomu
- ✅ Jinsi sifa za fomu zinavyoathiri utendaji chaguo-msingi wa kivinjari

**Jaribio la Haraka la Kujipima**: Nini hutokea ukiwasilisha fomu bila kushughulikia JavaScript?
*Jibu: Kivinjari hutekeleza uwasilishaji chaguo-msingi, kwa kawaida kikielekeza upya kwenye URL ya action*

**Faida za Fomu za HTML5**: Fomu za kisasa hutoa:
- **Uthibitishaji Uliojengewa Ndani**: Ukaguzi wa kiotomatiki wa muundo wa barua pepe na nambari
- **Uboreshaji kwa Simu za Mkononi**: Vibodi zinazofaa kwa aina mbalimbali za ingizo
- **Ufikivu**: Usaidizi wa visoma-skrini na urambazaji kwa kibodi
- **Uboreshaji Endelevu**: Hufanya kazi hata JavaScript ikiwa imezimwa

## Kuelewa Mbinu za Kuwasilisha Fomu

Mtu anapojaza fomu yako na kubofya wasilisha, data hiyo inahitaji kutumwa mahali fulani – kwa kawaida kwa seva inayoweza kuihifadhi. Kuna njia kadhaa tofauti za kufanya hivi, na kujua ipi ya kutumia kunaweza kukuepushia matatizo baadaye.

Hebu tuangalie kinachotokea mtu anapobofya kitufe hicho cha kuwasilisha.

### Utendaji Chaguo-msingi wa Fomu

Kwanza, tuone kinachotokea wakati wa uwasilishaji wa kawaida wa fomu:

**Jaribu fomu zako za sasa:**
1. Bofya kitufe cha *Jisajili* katika fomu yako
2. Angalia mabadiliko kwenye upau wa anwani wa kivinjari chako
3. Angalia jinsi ukurasa unavyopakiwa upya na data inavyoonekana kwenye URL

![Picha ya skrini inayoonyesha mabadiliko ya URL ya kivinjari baada ya kubofya kitufe cha Jisajili](../../../../translated_images/sw/click-register.e89a30bf0d4bc9ca.webp)

### Ulinganisho wa Mbinu za HTTP

```mermaid
graph TD
    A[Form Submission] --> B{HTTP Method}
    B -->|GET| C[Data in URL]
    B -->|POST| D[Data in Request Body]
    
    C --> E[Visible in address bar]
    C --> F[Limited data size]
    C --> G[Bookmarkable]
    
    D --> H[Hidden from URL]
    D --> I[Large data capacity]
    D --> J[More secure]
```

**Kuelewa tofauti hizo:**

| Mbinu | Matumizi | Mahali pa Data | Kiwango cha Usalama | Kikomo cha Ukubwa |
|--------|----------|---------------|----------------|-------------|
| `GET` | Utafutaji, vichujio | Vigezo vya URL | Chini (huonekana) | ~herufi 2000 |
| `POST` | Akaunti za watumiaji, data nyeti | Mwili wa ombi | Juu zaidi (imefichwa) | Hakuna kikomo cha vitendo |

**Kuelewa tofauti za msingi:**
- **GET**: Huongeza data ya fomu kwenye URL kama vigezo vya hoja (inafaa kwa shughuli za utafutaji)
- **POST**: Hujumuisha data kwenye mwili wa ombi (muhimu kwa taarifa nyeti)
- **Vikwazo vya GET**: Vikomo vya ukubwa, data inayoonekana, historia ya kivinjari inayohifadhiwa
- **Faida za POST**: Uwezo wa kubeba data nyingi, ulinzi wa faragha, usaidizi wa kupakia faili

> 💡 **Mbinu Bora**: Tumia `GET` kwa fomu za utafutaji na vichujio (urejeshaji wa data), tumia `POST` kwa usajili wa watumiaji, kuingia, na uundaji wa data.

### Kusanidi Uwasilishaji wa Fomu

Tusanidi fomu yako ya kujisajili ili iwasiliane ipasavyo na API ya upande wa nyuma kwa kutumia mbinu ya POST:

```html
<form id="registerForm" action="//localhost:5000/api/accounts" 
      method="POST" novalidate>
```

**Hivi ndivyo usanidi huu unavyofanya:**
- **Huelekeza** uwasilishaji wa fomu kwenye mwisho wa API yako
- **Hutumia** mbinu ya POST kwa uwasilishaji salama wa data
- **Hujumuisha** `novalidate` ili kushughulikia uthibitishaji kwa JavaScript

### Kujaribu Uwasilishaji wa Fomu

**Fuata hatua hizi kujaribu fomu yako:**
1. **Jaza** fomu ya kujisajili kwa taarifa zako
2. **Bofya** kitufe cha "Unda Akaunti"
3. **Angalia** jibu la seva kwenye kivinjari chako

![Dirisha la kivinjari kwenye anwani localhost:5000/api/accounts, likionyesha mfuatano wa JSON wenye data ya mtumiaji](../../../../translated_images/sw/form-post.61de4ca1b964d91a.webp)

**Unachopaswa kuona:**
- **Kivinjari kinaelekezwa upya** kwenye URL ya mwisho wa API
- **Jibu la JSON** lenye data ya akaunti uliyounda hivi punde
- **Uthibitisho wa seva** kwamba akaunti imeundwa kwa mafanikio

> 🧪 **Wakati wa Majaribio**: Jaribu kujisajili tena kwa jina lilelile la mtumiaji. Unapata jibu gani? Hii hukusaidia kuelewa jinsi seva inavyoshughulikia data rudufu na hali za hitilafu.

### Kuelewa Majibu ya JSON

**Seva inapochakata fomu yako kwa mafanikio:**
```json
{
  "user": "john_doe",
  "currency": "$",
  "description": "Personal savings",
  "balance": 100,
  "id": "unique_account_id"
}
```

**Jibu hili linathibitisha kwamba:**
- **Huunda** akaunti mpya kwa data uliyobainisha
- **Hukabidhi** kitambulisho cha kipekee kwa ajili ya marejeo ya baadaye
- **Hurejesha** taarifa zote za akaunti kwa ajili ya uthibitishaji
- **Huonyesha** kwamba data imehifadhiwa kwenye hifadhidata kwa mafanikio

## Ushughulikiaji wa Kisasa wa Fomu kwa JavaScript

Uwasilishaji wa kawaida wa fomu husababisha ukurasa mzima kupakiwa upya, sawa na jinsi safari za awali za anga za juu zilivyohitaji mifumo yote kuwekwa upya kabisa ili kurekebisha njia. Mbinu hii huvuruga matumizi ya mtumiaji na kupoteza hali ya programu.

Ushughulikiaji wa fomu kwa JavaScript hufanya kazi kama mifumo endelevu ya uelekezaji inayotumiwa na vyombo vya kisasa vya anga – hufanya marekebisho ya wakati halisi bila kupoteza muktadha wa uelekezaji. Tunaweza kunasa uwasilishaji wa fomu, kutoa maoni ya papo hapo, kushughulikia makosa kwa ustadi, na kusasisha kiolesura kulingana na majibu ya seva huku tukihifadhi nafasi ya mtumiaji ndani ya programu.

### Kwa Nini Kuepuka Kupakia Upya Ukurasa?

```mermaid
sequenceDiagram
    participant User
    participant SPA
    participant Server
    
    User->>SPA: Submits form
    SPA->>Server: AJAX request
    Server-->>SPA: JSON response
    SPA->>User: Updates interface
    
    Note over User,SPA: No page reload!
```

**Faida za ushughulikiaji wa fomu kwa JavaScript:**
- **Huhifadhi** hali ya programu na muktadha wa mtumiaji
- **Hutoa** maoni ya papo hapo na viashiria vya upakiaji
- **Huwezesha** ushughulikiaji wa hitilafu na uthibitishaji unaobadilika
- **Huunda** matumizi laini ya mtumiaji yanayofanana na programu
- **Huruhusu** mantiki ya masharti kulingana na majibu ya seva

### Kuhama kutoka Fomu za Kawaida hadi za Kisasa

**Changamoto za mbinu ya kawaida:**
- **Huelekeza upya** watumiaji kutoka kwenye programu yako
- **Hupoteza** hali na muktadha wa sasa wa programu
- **Huhitaji** ukurasa mzima kupakiwa upya kwa shughuli rahisi
- **Hutoa** udhibiti mdogo juu ya maoni kwa mtumiaji

**Faida za mbinu ya kisasa ya JavaScript:**
- **Huwaweka** watumiaji ndani ya programu yako
- **Huhifadhi** hali na data zote za programu
- **Huwezesha** uthibitishaji na maoni ya wakati halisi
- **Husaidia** uboreshaji endelevu na ufikivu

### Kutekeleza Ushughulikiaji wa Fomu kwa JavaScript

Tuchukue nafasi ya uwasilishaji wa kawaida wa fomu kwa ushughulikiaji wa kisasa wa matukio ya JavaScript:

```html
<!-- Remove the action attribute and add event handling -->
<form id="registerForm" method="POST" novalidate>
```

**Ongeza mantiki ya usajili kwenye faili yako ya `app.js`:**

```javascript
// Modern event-driven form handling
function register() {
  const registerForm = document.getElementById('registerForm');
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData);
  const jsonData = JSON.stringify(data);
  
  console.log('Form data prepared:', data);
}

// Attach event listener when the page loads
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    register();
  });
});
```

**Tukichambua kinachotokea hapa:**
- **Huzuia** uwasilishaji chaguo-msingi wa fomu kwa kutumia `event.preventDefault()`
- **Hurejesha** kipengele cha fomu kwa kutumia uteuzi wa kisasa wa DOM
- **Huchota** data ya fomu kwa kutumia API yenye nguvu ya `FormData`
- **Hubadilisha** FormData kuwa objekti ya kawaida kwa kutumia `Object.fromEntries()`
- **Husirializi** data katika umbizo la JSON kwa mawasiliano na seva
- **Huweka kwenye kumbukumbu** data iliyochakatwa kwa utatuzi na uthibitishaji

### Kuelewa API ya FormData

**API ya FormData hutoa uwezo mkubwa wa kushughulikia fomu:**

```javascript
// Example of what FormData captures
const formData = new FormData(registerForm);

// FormData automatically captures:
// {
//   "user": "john_doe",
//   "currency": "$", 
//   "description": "Personal account",
//   "balance": "100"
// }
```

**Faida za API ya FormData:**
- **Ukusanyaji mpana**: Hukusanya vipengele vyote vya fomu ikiwemo maandishi, faili na ingizo changamano
- **Utambuzi wa aina**: Hushughulikia aina tofauti za ingizo kiotomatiki bila kuandika msimbo maalum
- **Ufanisi**: Huondoa ukusanyaji wa sehemu kwa mikono kwa kutumia mwito mmoja wa API
- **Uwezo wa kubadilika**: Hudumisha utendakazi kadiri muundo wa fomu unavyobadilika

### Kuunda Kazi ya Mawasiliano na Seva

Sasa tuunde kazi imara ya kuwasiliana na seva yako ya API kwa kutumia mifumo ya kisasa ya JavaScript:

```javascript
async function createAccount(account) {
  try {
    const response = await fetch('//localhost:5000/api/accounts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: account
    });
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Account creation failed:', error);
    return { error: error.message || 'Network error occurred' };
  }
}
```

**Kuelewa JavaScript ya usawazishaji usio wa moja kwa moja:**

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Fetch as Fetch API
    participant Server as Backend Server
    
    JS->>Fetch: fetch() request
    Fetch->>Server: HTTP POST
    Server-->>Fetch: JSON response
    Fetch-->>JS: await response
    JS->>JS: Process data
```

**Mambo yanayotekelezwa na njia hii ya kisasa:**
- **Hutumia** `async/await` ili msimbo wa usawazishaji usio wa moja kwa moja usomeke kwa urahisi
- **Hujumuisha** ushughulikiaji sahihi wa makosa kwa kutumia vizuizi vya try/catch
- **Hukagua** hali ya jibu kabla ya kuchakata data
- **Huweka** vichwa vinavyofaa kwa mawasiliano ya JSON
- **Hutoa** ujumbe wa kina wa makosa kwa utatuzi
- **Hurejesha** muundo thabiti wa data kwa hali za mafanikio na makosa

### Uwezo wa API ya Kisasa ya Fetch

**Faida za API ya Fetch ikilinganishwa na mbinu za zamani:**

| Kipengele | Faida | Utekelezaji |
|---------|---------|----------------|
| Inayotegemea Promise | Msimbo safi wa usawazishaji usio wa moja kwa moja | `await fetch()` |
| Ugeuzaji kukufaa wa ombi | Udhibiti kamili wa HTTP | Vichwa, mbinu, mwili |
| Ushughulikiaji wa jibu | Uchanganuzi wa data unaonyumbulika | `.json()`, `.text()`, `.blob()` |
| Ushughulikiaji wa makosa | Ukamataji kamili wa makosa | Vizuizi vya Try/catch |

> 🎥 **Jifunze Zaidi**: [Mafunzo ya Async/Await](https://youtube.com/watch?v=YwmlRkrxvkk) - Kuelewa mifumo ya JavaScript ya usawazishaji usio wa moja kwa moja kwa uundaji wa wavuti wa kisasa.

**Dhana muhimu za mawasiliano na seva:**
- **Kazi za Async** huruhusu kusitisha utekelezaji ili kusubiri majibu ya seva
- **Neno kuu Await** hufanya msimbo wa usawazishaji usio wa moja kwa moja usomeke kama msimbo wa usawazishaji wa moja kwa moja
- **API ya Fetch** hutoa maombi ya kisasa ya HTTP yanayotegemea Promise
- **Ushughulikiaji wa makosa** huhakikisha programu yako inashughulikia matatizo ya mtandao kwa ustadi

### Kukamilisha Kazi ya Usajili

Hebu tuunganishe kila kitu kwa kutumia kazi kamili ya usajili iliyo tayari kwa matumizi ya uzalishaji:

```javascript
async function register() {
  const registerForm = document.getElementById('registerForm');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  
  try {
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Creating Account...';
    
    // Process form data
    const formData = new FormData(registerForm);
    const jsonData = JSON.stringify(Object.fromEntries(formData));
    
    // Send to server
    const result = await createAccount(jsonData);
    
    if (result.error) {
      console.error('Registration failed:', result.error);
      alert(`Registration failed: ${result.error}`);
      return;
    }
    
    console.log('Account created successfully!', result);
    alert(`Welcome, ${result.user}! Your account has been created.`);
    
    // Reset form after successful registration
    registerForm.reset();
    
  } catch (error) {
    console.error('Unexpected error:', error);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    // Restore button state
    submitButton.disabled = false;
    submitButton.textContent = 'Create Account';
  }
}
```

**Utekelezaji huu ulioboreshwa unajumuisha:**
- **Hutoa** mrejesho wa kuona wakati wa kutuma fomu
- **Huzima** kitufe cha kutuma ili kuzuia kutuma nakala rudufu
- **Hushughulikia** makosa yanayotarajiwa na yasiyotarajiwa kwa ustadi
- **Huonyesha** ujumbe wa mafanikio na makosa ulio rafiki kwa mtumiaji
- **Huweka upya** fomu baada ya usajili kufanikiwa
- **Hurejesha** hali ya UI bila kujali matokeo

### Kujaribu Utekelezaji Wako

**Fungua zana za msanidi za kivinjari chako na ujaribu usajili:**

1. **Fungua** koni ya kivinjari (F12 → kichupo cha Console)
2. **Jaza** fomu ya usajili
3. **Bofya** "Fungua Akaunti"
4. **Angalia** ujumbe wa koni na mrejesho kwa mtumiaji

![Picha ya skrini inayoonyesha ujumbe wa kumbukumbu kwenye koni ya kivinjari](../../../../translated_images/sw/browser-console.efaf0b51aaaf6778.webp)

**Unachopaswa kuona:**
- **Hali ya kupakia** huonekana kwenye kitufe cha kutuma
- **Kumbukumbu za koni** huonyesha maelezo ya kina kuhusu mchakato
- **Ujumbe wa mafanikio** huonekana akaunti inapoundwa kwa mafanikio
- **Fomu huwekwa upya** kiotomatiki baada ya kutumwa kwa mafanikio

> 🔒 **Jambo la Kuzingatia Kuhusu Usalama**: Kwa sasa, data inatumwa kupitia HTTP, ambayo si salama kwa matumizi ya uzalishaji. Katika programu halisi, tumia HTTPS kila wakati ili kusimba data inayotumwa. Jifunze zaidi kuhusu [usalama wa HTTPS](https://en.wikipedia.org/wiki/HTTPS) na kwa nini ni muhimu kwa kulinda data ya mtumiaji.

### 🔄 **Ukaguzi wa Uelewa**
**Ujumuishaji wa JavaScript ya Kisasa**: Hakikisha unaelewa ushughulikiaji wa fomu kwa usawazishaji usio wa moja kwa moja:
- ✅ `event.preventDefault()` hubadilishaje tabia chaguomsingi ya fomu?
- ✅ Kwa nini API ya FormData ina ufanisi zaidi kuliko ukusanyaji wa sehemu kwa mikono?
- ✅ Mifumo ya async/await huboresha vipi usomaji wa msimbo?
- ✅ Ushughulikiaji wa makosa una jukumu gani katika matumizi ya mtumiaji?

**Muundo wa Mfumo**: Ushughulikiaji wa fomu yako unaonyesha:
- **Upangaji Programu Unaoongozwa na Matukio**: Fomu hujibu vitendo vya mtumiaji bila kupakia upya ukurasa
- **Mawasiliano ya Usawazishaji Usio wa Moja kwa Moja**: Maombi ya seva hayazuii kiolesura cha mtumiaji
- **Ushughulikiaji wa Makosa**: Utendakazi hupungua kwa ustadi maombi ya mtandao yanaposhindwa
- **Usimamizi wa Hali**: Masasisho ya UI huakisi majibu ya seva ipasavyo
- **Uboreshaji Endelevu**: Utendakazi wa msingi hufanya kazi, na JavaScript huuboresha

**Mifumo ya Kitaalamu**: Umetekeleza:
- **Wajibu Mmoja**: Kazi zina madhumuni yaliyo wazi na mahususi
- **Mipaka ya Makosa**: Vizuizi vya Try/catch huzuia programu kuanguka
- **Mrejesho kwa Mtumiaji**: Hali za kupakia na ujumbe wa mafanikio/makosa
- **Ubadilishaji wa Data**: FormData kuwa JSON kwa mawasiliano na seva

## Uthibitishaji Kamili wa Fomu

Uthibitishaji wa fomu huzuia hali ya kukatisha tamaa ya kugundua makosa baada tu ya kutuma. Kama mifumo mingi ya ziada kwenye Kituo cha Kimataifa cha Anga za Juu, uthibitishaji bora hutumia tabaka nyingi za ukaguzi wa usalama.

Mbinu bora huunganisha uthibitishaji wa kiwango cha kivinjari kwa mrejesho wa haraka, uthibitishaji wa JavaScript kwa matumizi bora zaidi ya mtumiaji, na uthibitishaji wa upande wa seva kwa usalama na uadilifu wa data. Ujirudiaji huu huhakikisha kuridhika kwa mtumiaji na ulinzi wa mfumo.

### Kuelewa Tabaka za Uthibitishaji

```mermaid
graph TD
    A[User Input] --> B[HTML5 Validation]
    B --> C[Custom JavaScript Validation]
    C --> D[Client-Side Complete]
    D --> E[Server-Side Validation]
    E --> F[Data Storage]
    
    B -->|Invalid| G[Browser Error Message]
    C -->|Invalid| H[Custom Error Display]
    E -->|Invalid| I[Server Error Response]
```

**Mkakati wa uthibitishaji wa tabaka nyingi:**
- **Uthibitishaji wa HTML5**: Ukaguzi wa haraka unaofanywa na kivinjari
- **Uthibitishaji wa JavaScript**: Mantiki maalum na matumizi ya mtumiaji
- **Uthibitishaji wa seva**: Ukaguzi wa mwisho wa usalama na uadilifu wa data
- **Uboreshaji endelevu**: Hufanya kazi hata JavaScript ikiwa imezimwa

### Sifa za Uthibitishaji za HTML5

**Zana za kisasa za uthibitishaji ulizo nazo:**

| Sifa | Kusudi | Mfano wa Matumizi | Tabia ya Kivinjari |
|-----------|---------|---------------|------------------|
| `required` | Sehemu za lazima | `<input required>` | Huzuia kutuma bila kujaza |
| `minlength`/`maxlength` | Vikomo vya urefu wa maandishi | `<input maxlength="20">` | Huweka vikomo vya herufi |
| `min`/`max` | Masafa ya nambari | `<input min="0" max="1000">` | Huthibitisha mipaka ya nambari |
| `pattern` | Kanuni maalum za regex | `<input pattern="[A-Za-z]+">` | Hulinganisha miundo maalum |
| `type` | Uthibitishaji wa aina ya data | `<input type="email">` | Uthibitishaji mahususi wa umbizo |

### Mitindo ya CSS ya Uthibitishaji

**Unda mrejesho wa kuona kwa hali za uthibitishaji:**

```css
/* Valid input styling */
input:valid {
  border-color: #28a745;
  background-color: #f8fff9;
}

/* Invalid input styling */
input:invalid {
  border-color: #dc3545;
  background-color: #fff5f5;
}

/* Focus states for better accessibility */
input:focus:valid {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

input:focus:invalid {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
```

**Mielekezo hii ya kuona hufanikisha yafuatayo:**
- **Mipaka ya kijani**: Huashiria uthibitishaji uliofaulu, kama taa za kijani kwenye kituo cha udhibiti wa misheni
- **Mipaka myekundu**: Huashiria makosa ya uthibitishaji yanayohitaji kushughulikiwa
- **Vivutio vya umakini**: Hutoa muktadha wa wazi wa kuona kuhusu eneo la ingizo la sasa
- **Mitindo thabiti**: Huunda mifumo ya kiolesura inayotabirika ambayo watumiaji wanaweza kujifunza

> 💡 **Dokezo la Kitaalamu**: Tumia pseudo-class za CSS `:valid` na `:invalid` ili kutoa mrejesho wa haraka wa kuona watumiaji wanapoandika, na kuunda kiolesura kinachojibu na kusaidia.

### Kutekeleza Uthibitishaji Kamili

Hebu tuboreshe fomu yako ya usajili kwa uthibitishaji thabiti unaotoa matumizi bora kwa mtumiaji na ubora wa data:

```html
<form id="registerForm" method="POST" novalidate>
  <div class="form-group">
    <label for="user">Username <span class="required">*</span></label>
    <input id="user" name="user" type="text" required 
           minlength="3" maxlength="20" 
           pattern="[a-zA-Z0-9_]+" 
           autocomplete="username"
           title="Username must be 3-20 characters, letters, numbers, and underscores only">
    <small class="form-text">Choose a unique username (3-20 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="currency">Currency <span class="required">*</span></label>
    <input id="currency" name="currency" type="text" required 
           value="$" maxlength="3" 
           pattern="[A-Z$€£¥₹]+" 
           title="Enter a valid currency symbol or code">
    <small class="form-text">Currency symbol (e.g., $, €, £)</small>
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" 
           placeholder="Personal savings, checking, etc.">
    <small class="form-text">Optional description (up to 100 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" 
           value="0" min="0" step="0.01" 
           title="Enter a positive number for your starting balance">
    <small class="form-text">Initial account balance (minimum $0.00)</small>
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**Kuelewa uthibitishaji ulioboreshwa:**
- **Huunganisha** viashiria vya sehemu zinazohitajika na maelezo yenye msaada
- **Hujumuisha** sifa za `pattern` kwa uthibitishaji wa umbizo
- **Hutoa** sifa za `title` kwa ufikivu na vidokezo vya zana
- **Huongeza** maandishi ya kusaidia ili kuelekeza ingizo la mtumiaji
- **Hutumia** muundo wa HTML wa kisemantiki kwa ufikivu bora

### Kanuni za Kina za Uthibitishaji

**Kila kanuni ya uthibitishaji hufanikisha nini:**

| Sehemu | Kanuni za Uthibitishaji | Faida kwa Mtumiaji |
|-------|------------------|--------------|
| Jina la mtumiaji | `required`, `minlength="3"`, `maxlength="20"`, `pattern="[a-zA-Z0-9_]+"` | Huhakikisha vitambulishi ni halali na vya kipekee |
| Sarafu | `required`, `maxlength="3"`, `pattern="[A-Z$€£¥₹]+"` | Hukubali alama za sarafu zinazotumika kwa kawaida |
| Salio | `min="0"`, `step="0.01"`, `type="number"` | Huzuia salio hasi |
| Maelezo | `maxlength="100"` | Vikomo vinavyofaa vya urefu |

### Kujaribu Tabia ya Uthibitishaji

**Jaribu hali hizi za uthibitishaji:**
1. **Tuma** fomu ikiwa na sehemu za lazima zilizo tupu
2. **Ingiza** jina la mtumiaji lenye herufi chache kuliko 3
3. **Jaribu** herufi maalum katika sehemu ya jina la mtumiaji
4. **Ingiza** kiasi hasi cha salio

![Picha ya skrini inayoonyesha kosa la uthibitishaji unapojaribu kutuma fomu](../../../../translated_images/sw/validation-error.8bd23e98d416c22f.webp)

**Utakachokiona:**
- **Kivinjari huonyesha** ujumbe asilia wa uthibitishaji
- **Mtindo hubadilika** kulingana na hali za `:valid` na `:invalid`
- **Kutuma fomu** huzuiwa hadi uthibitishaji wote ufaulu
- **Umakini huhamishwa kiotomatiki** hadi kwenye sehemu ya kwanza isiyo halali

### Uthibitishaji wa Upande wa Mteja dhidi ya Upande wa Seva

```mermaid
graph LR
    A[Client-Side Validation] --> B[Instant Feedback]
    A --> C[Better UX]
    A --> D[Reduced Server Load]
    
    E[Server-Side Validation] --> F[Security]
    E --> G[Data Integrity]
    E --> H[Business Rules]
    
    A -.-> I[Both Required]
    E -.-> I
```

**Kwa nini unahitaji tabaka zote mbili:**
- **Uthibitishaji wa upande wa mteja**: Hutoa mrejesho wa haraka na huboresha matumizi ya mtumiaji
- **Uthibitishaji wa upande wa seva**: Huhakikisha usalama na hushughulikia kanuni changamano za biashara
- **Mbinu iliyounganishwa**: Huunda programu thabiti, rafiki kwa mtumiaji na salama
- **Uboreshaji endelevu**: Hufanya kazi hata JavaScript ikiwa imezimwa

> 🛡️ **Ukumbusho wa Usalama**: Usitegemee uthibitishaji wa upande wa mteja pekee kamwe! Watumiaji hasidi wanaweza kukwepa ukaguzi wa upande wa mteja, kwa hiyo uthibitishaji wa upande wa seva ni muhimu kwa usalama na uadilifu wa data.

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Jaribu fomu yako kwa data isiyo halali ili kuona ujumbe wa uthibitishaji
- [ ] Jaribu kutuma fomu JavaScript ikiwa imezimwa ili kuona uthibitishaji wa HTML5
- [ ] Fungua DevTools ya kivinjari na ukague data ya fomu inayotumwa kwa seva
- [ ] Jaribu aina tofauti za ingizo ili kuona mabadiliko ya kibodi ya simu

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe dhana za ushughulikiaji wa fomu
- [ ] Tekeleza changamoto ya uthibitishaji kamili yenye mrejesho wa wakati halisi
- [ ] Ongeza mtindo wa CSS ili kuunda fomu zenye mwonekano wa kitaalamu
- [ ] Unda ushughulikiaji wa makosa kwa majina ya watumiaji yaliyorudiwa na makosa ya seva
- [ ] Ongeza sehemu za kuthibitisha nenosiri zenye uthibitishaji wa kulinganisha

### 📅 **Safari Yako ya Wiki Moja ya Umahiri wa Fomu**
- [ ] Kamilisha programu nzima ya benki yenye vipengele vya kina vya fomu
- [ ] Tekeleza uwezo wa kupakia faili kwa picha za wasifu au hati
- [ ] Ongeza fomu za hatua nyingi zenye viashiria vya maendeleo na usimamizi wa hali
- [ ] Unda fomu zinazobadilika kulingana na chaguo za mtumiaji
- [ ] Tekeleza uhifadhi otomatiki na urejeshaji wa fomu kwa matumizi bora ya mtumiaji
- [ ] Ongeza uthibitishaji wa kina kama uthibitishaji wa barua pepe na uumbizaji wa nambari ya simu

### 🌟 **Umahiri Wako wa Mwezi Mmoja wa Uundaji wa Frontend**
- [ ] Jenga programu changamano za fomu zenye mantiki ya masharti na mtiririko wa kazi
- [ ] Jifunze maktaba na mifumo ya fomu kwa ajili ya uundaji wa haraka
- [ ] Fahamu vyema miongozo ya ufikivu na kanuni za usanifu jumuishi
- [ ] Tekeleza ujanibishaji na ubinafsishaji wa lugha kwa fomu za kimataifa
- [ ] Unda maktaba za vipengele vya fomu vinavyoweza kutumika tena na mifumo ya usanifu
- [ ] Changia katika miradi ya fomu ya programu huria na ushiriki mbinu bora

## 🎯 Ratiba Yako ya Umahiri wa Uundaji wa Fomu

```mermaid
timeline
    title Form Development & User Experience Learning Progression
    
    section HTML Foundation (15 minutes)
        Semantic Forms: Form elements
                      : Input types
                      : Labels and accessibility
                      : Progressive enhancement
        
    section JavaScript Integration (25 minutes)
        Event Handling: Form submission
                      : Data collection
                      : AJAX communication
                      : Async/await patterns
        
    section Validation Systems (35 minutes)
        Multi-layer Security: HTML5 validation
                            : Client-side logic
                            : Server-side verification
                            : Error handling
        
    section User Experience (45 minutes)
        Interface Polish: Loading states
                        : Success messaging
                        : Error recovery
                        : Accessibility features
        
    section Advanced Patterns (1 week)
        Professional Forms: Dynamic validation
                          : Multi-step workflows
                          : File uploads
                          : Real-time feedback
        
    section Enterprise Skills (1 month)
        Production Applications: Form libraries
                               : Testing strategies
                               : Performance optimization
                               : Security best practices
```

### 🛠️ Muhtasari wa Kifaa Chako cha Uundaji wa Fomu

Baada ya kukamilisha somo hili, sasa umefahamu vyema:
- **Fomu za HTML5**: Muundo wa kisemantiki, aina za ingizo na vipengele vya ufikivu
- **Ushughulikiaji wa Fomu kwa JavaScript**: Usimamizi wa matukio, ukusanyaji wa data na mawasiliano ya AJAX
- **Muundo wa Uthibitishaji**: Uthibitishaji wa tabaka nyingi kwa usalama na matumizi ya mtumiaji
- **Upangaji Programu wa Usawazishaji Usio wa Moja kwa Moja**: API ya kisasa ya fetch na mifumo ya async/await
- **Usimamizi wa Makosa**: Ushughulikiaji kamili wa makosa na mifumo ya mrejesho kwa mtumiaji
- **Usanifu wa Matumizi ya Mtumiaji**: Hali za kupakia, ujumbe wa mafanikio na urejeshaji baada ya makosa
- **Uboreshaji Endelevu**: Fomu zinazofanya kazi kwenye vivinjari na uwezo wote

**Matumizi ya Ulimwengu Halisi**: Ujuzi wako wa uundaji wa fomu unatumika moja kwa moja katika:
- **Programu za Biashara Mtandaoni**: Michakato ya malipo, usajili wa akaunti na fomu za malipo
- **Programu za Biashara**: Mifumo ya kuingiza data, violesura vya kuripoti na programu za mtiririko wa kazi
- **Usimamizi wa Maudhui**: Majukwaa ya uchapishaji, maudhui yanayoundwa na watumiaji na violesura vya usimamizi
- **Programu za Kifedha**: Violesura vya benki, majukwaa ya uwekezaji na mifumo ya miamala
- **Mifumo ya Huduma za Afya**: Tovuti za wagonjwa, upangaji wa miadi na fomu za rekodi za matibabu
- **Majukwaa ya Elimu**: Usajili wa kozi, zana za tathmini na usimamizi wa ujifunzaji

**Ujuzi wa Kitaalamu Uliopata**: Sasa unaweza:
- **Kubuni** fomu zinazofikika na zinazofanya kazi kwa watumiaji wote, wakiwemo wenye ulemavu
- **Kutekeleza** uthibitishaji salama wa fomu unaozuia kuharibika kwa data na mianya ya usalama
- **Kuunda** violesura vinavyojibadilisha kulingana na kifaa na vinavyotoa mrejesho na mwongozo ulio wazi
- **Kutatua hitilafu** katika mwingiliano changamano wa fomu kwa kutumia zana za msanidi wa kivinjari na uchanganuzi wa mtandao
- **Kuboresha** utendaji wa fomu kwa ushughulikiaji bora wa data na mikakati ya uthibitishaji

**Dhana za Uundaji wa Frontend Ulizofahamu**:
- **Muundo Unaoongozwa na Matukio**: Ushughulikiaji wa mwingiliano wa mtumiaji na mifumo ya majibu
- **Upangaji Programu wa Usawazishaji Usio wa Moja kwa Moja**: Mawasiliano na seva yasiyozuia programu na ushughulikiaji wa makosa
- **Uthibitishaji wa Data**: Ukaguzi wa usalama na uadilifu wa upande wa mteja na upande wa seva
- **Usanifu wa Matumizi ya Mtumiaji**: Violesura angavu vinavyowaelekeza watumiaji kufanikiwa
- **Uhandisi wa Ufikivu**: Usanifu jumuishi unaokidhi mahitaji mbalimbali ya watumiaji

**Hatua Inayofuata**: Uko tayari kuchunguza maktaba za kina za fomu, kutekeleza kanuni changamano za uthibitishaji, au kujenga mifumo ya ukusanyaji wa data ya kiwango cha biashara!

🌟 **Mafanikio Yamefunguliwa**: Umejenga mfumo kamili wa kushughulikia fomu wenye uthibitishaji wa kitaalamu, ushughulikiaji wa makosa na mifumo ya matumizi ya mtumiaji!

---



---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha fomu ya usajili kwa kuongeza uthibitishaji kamili upande wa mteja na mrejesho kwa mtumiaji. Changamoto hii itakusaidia kujizoeza uthibitishaji wa fomu, ushughulikiaji wa hitilafu na kuboresha matumizi ya mtumiaji kupitia mrejesho shirikishi.

**Maelekezo:** Unda mfumo kamili wa uthibitishaji wa fomu ya usajili unaojumuisha: 1) Mrejesho wa uthibitishaji wa papo hapo kwa kila sehemu mtumiaji anapoandika, 2) Ujumbe maalum wa uthibitishaji unaoonekana chini ya kila sehemu ya kuingiza data, 3) Sehemu ya kuthibitisha nenosiri yenye uthibitishaji wa kulinganisha, 4) Viashiria vya kuona (kama vile alama za tiki za kijani kwa sehemu zilizo sahihi na alama nyekundu za onyo kwa zisizo sahihi), 5) Kitufe cha kutuma ambacho huwashwa tu baada ya uthibitishaji wote kufaulu. Tumia sifa za uthibitishaji za HTML5, CSS kuweka mitindo ya hali za uthibitishaji, na JavaScript kwa tabia shirikishi.

Pata maelezo zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Onyesha ujumbe wa hitilafu katika HTML ikiwa mtumiaji tayari yupo.

Huu hapa ni mfano wa jinsi ukurasa wa kuingia wa mwisho unavyoweza kuonekana baada ya kuongezewa mitindo:

![Picha ya skrini ya ukurasa wa kuingia baada ya kuongeza mitindo ya CSS](../../../../translated_images/sw/result.96ef01f607bf856a.webp)

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/44)

## Mapitio na Kujisomea

Watengenezaji wamekuwa wabunifu sana katika juhudi zao za kuunda fomu, hasa kuhusiana na mikakati ya uthibitishaji. Jifunze kuhusu mtiririko mbalimbali wa fomu kwa kupitia [CodePen](https://codepen.io); unaweza kupata fomu zinazovutia na zenye kuhamasisha?

## Kazi ya Nyumbani

[Weka mitindo kwenye programu yako ya benki](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->