# Kuunda Programu ya Benki Sehemu ya 1: Violezo vya HTML na Njia katika Programu ya Wavuti

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

Kompyuta ya mwongozo ya Apollo 11 ilipoielekeza safari hadi mwezini mwaka wa 1969, ililazimika kubadilisha kati ya programu tofauti bila kuwasha upya mfumo mzima. Programu za kisasa za wavuti hufanya kazi kwa namna inayofanana – hubadilisha unachokiona bila kupakia kila kitu upya kuanzia mwanzo. Hii huleta uzoefu laini na unaoitikia haraka ambao watumiaji wanatarajia leo.

Tofauti na tovuti za jadi zinazopakia upya kurasa nzima kwa kila mwingiliano, programu za kisasa za wavuti husasisha tu sehemu zinazohitaji kubadilishwa. Mbinu hii, kama vile jinsi udhibiti wa misheni hubadilisha kati ya skrini tofauti huku ukiendeleza mawasiliano ya mara kwa mara, huleta ule uzoefu unaobadilika ambao tumezoea kutarajia.

Hivi ndivyo vinavyofanya tofauti hiyo iwe kubwa sana:

| Kipengele | Programu za Jadi za Kurasa Nyingi | Programu za Kisasa za Ukurasa Mmoja |
|--------|----------------------------|-------------------------|
| **Urambazaji** | Kupakia upya ukurasa mzima kwa kila skrini | Kubadilisha maudhui papo hapo |
| **Utendaji** | Polepole kwa sababu ya upakuaji kamili wa HTML | Haraka kwa masasisho ya sehemu |
| **Uzoefu wa Mtumiaji** | Kurasa kumweka ghafla | Mabadiliko laini, kama ya programu |
| **Kushiriki Data** | Vigumu kati ya kurasa | Usimamizi rahisi wa hali |
| **Uundaji** | Faili nyingi za HTML za kudumisha | HTML moja yenye violezo vinavyobadilika |

**Kuelewa mageuzi:**
- **Programu za jadi** huhitaji maombi ya seva kwa kila tendo la urambazaji
- **SPA za kisasa** hupakia mara moja na kusasisha maudhui kwa nguvu kwa kutumia JavaScript
- **Matarajio ya watumiaji** sasa yanapendelea mwingiliano wa papo hapo na usio na usumbufu
- **Manufaa ya utendaji** ni pamoja na kupunguza matumizi ya kipimo data na majibu ya haraka zaidi

Katika somo hili, tutaunda programu ya benki yenye skrini nyingi zinazoungana kwa urahisi. Kama vile wanasayansi wanavyotumia vifaa vya moduli vinavyoweza kupangwa upya kwa majaribio tofauti, tutatumia violezo vya HTML kama vipengele vinavyoweza kutumiwa tena na kuonyeshwa inapohitajika.

Utafanya kazi na violezo vya HTML (michoro ya msingi inayoweza kutumiwa tena kwa skrini tofauti), uelekezaji wa JavaScript (mfumo unaobadilisha kati ya skrini), na API ya historia ya kivinjari (inayohakikisha kitufe cha kurudi nyuma kinafanya kazi inavyotarajiwa). Hizi ndizo mbinu kuu zinazotumiwa na mifumo kama React, Vue, na Angular.

Mwishoni, utakuwa na programu ya benki inayofanya kazi na inayoonyesha kanuni za kitaalamu za programu za ukurasa mmoja.

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## Jaribio la Kabla ya Somo

[Jaribio la kabla ya somo](https://ff-quizzes.netlify.app/web/quiz/41)

### Vitu Utakavyohitaji

Tutahitaji seva ya wavuti ya ndani ili kujaribu programu yetu ya benki. Sakinisha [Node.js](https://nodejs.org) na uendeshe `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` kutoka kwenye folda iliyo na `index.html` yako. Fungua `http://localhost:3000` kwenye kivinjari chako. Chaguo la proksi huwezesha programu yako kutumika hata ukipakia upya njia kama vile `/login`.

### Maandalizi

Kwenye kompyuta yako, tengeneza folda inayoitwa `bank` yenye faili inayoitwa `index.html` ndani yake. Tutaanza na [msimbo msingi](https://en.wikipedia.org/wiki/Boilerplate_code) huu wa HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**Hivi ndivyo msimbo huu msingi unavyotoa:**
- **Huunda** muundo wa hati ya HTML5 wenye tamko sahihi la DOCTYPE
- **Huweka** usimbaji wa herufi kuwa UTF-8 ili kusaidia maandishi ya lugha mbalimbali
- **Huwezesha** muundo unaojirekebisha kwa kuweka meta tag ya viewport ili ulingane na simu za mkononi
- **Huweka** kichwa kinachoeleza maudhui na kinachoonekana kwenye kichupo cha kivinjari
- **Huunda** sehemu safi ya body ambapo tutajenga programu yetu

> 📁 **Muhtasari wa Muundo wa Mradi**
> 
> **Mwishoni mwa somo hili, mradi wako utakuwa na:**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Majukumu ya faili:**
> - **index.html**: Ina violezo vyote na hutoa muundo wa programu
> - **app.js**: Hudhibiti uelekezaji, urambazaji, na usimamizi wa violezo
> - **Violezo**: Hufafanua kiolesura cha mtumiaji cha kuingia, dashibodi, na skrini nyingine

---

## Violezo vya HTML

Violezo hutatua tatizo la msingi katika uundaji wa wavuti. Gutenberg alipobuni uchapishaji wa herufi zinazohamishika katika miaka ya 1440, alitambua kwamba badala ya kuchonga kurasa nzima, angeweza kuunda vipande vya herufi vinavyoweza kutumiwa tena na kuvipanga inavyohitajika. Violezo vya HTML hufanya kazi kwa kanuni hiyo hiyo – badala ya kuunda faili tofauti za HTML kwa kila skrini, unafafanua miundo inayoweza kutumiwa tena na kuonyeshwa inapohitajika.

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

Fikiria violezo kama michoro ya msingi ya sehemu mbalimbali za programu yako. Kama vile mbunifu wa majengo anavyounda mchoro mmoja wa msingi na kuutumia mara nyingi badala ya kuchora upya vyumba vinavyofanana, sisi huunda violezo mara moja na kuvianzisha inapohitajika. Kivinjari huweka violezo hivi vikiwa vimefichwa hadi JavaScript itakapoviwezesha.

Ikiwa ungependa kuunda skrini nyingi za ukurasa wa wavuti, suluhisho moja ni kuunda faili moja ya HTML kwa kila skrini unayotaka kuonyesha. Hata hivyo, suluhisho hili lina baadhi ya usumbufu:

- Lazima upakie upya HTML yote unapobadilisha skrini, jambo ambalo linaweza kuwa polepole.
- Ni vigumu kushiriki data kati ya skrini tofauti.

Mbinu nyingine ni kuwa na faili moja tu ya HTML, na kufafanua [violezo vingi vya HTML](https://developer.mozilla.org/docs/Web/HTML/Element/template) kwa kutumia kipengele cha `<template>`. Kiolezo ni sehemu ya HTML inayoweza kutumiwa tena ambayo haionyeshwi na kivinjari, na inahitaji kuanzishwa wakati wa utekelezaji kwa kutumia JavaScript.

### Tujenge

Tutaunda programu ya benki yenye skrini kuu mbili: ukurasa wa kuingia na dashibodi. Kwanza, tuongeze kipengele cha kishikilia nafasi kwenye body ya HTML yetu – hapa ndipo skrini zetu zote tofauti zitaonekana:

```html
<div id="app">Loading...</div>
```

**Kuelewa kishikilia nafasi hiki:**
- **Huunda** kontena lenye ID "app" ambamo skrini zote zitaonyeshwa
- **Huonyesha** ujumbe wa kupakia hadi JavaScript ianzishe skrini ya kwanza
- **Hutoa** sehemu moja ya kupachika maudhui yetu yanayobadilika
- **Huwezesha** kulenga kwa urahisi kutoka JavaScript kwa kutumia `document.getElementById()`

> 💡 **Dokezo la Kitaalamu**: Kwa kuwa maudhui ya kipengele hiki yatabadilishwa, tunaweza kuweka ujumbe au kiashiria cha kupakia kitakachoonyeshwa programu inapopakia.

Kisha, tuongeze kiolezo cha HTML cha ukurasa wa kuingia hapa chini. Kwa sasa tutaweka tu kichwa na sehemu iliyo na kiungo tutakachotumia kutekeleza urambazaji.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**Kuelewa vipengele vya kiolezo hiki cha kuingia:**
- **Hufafanua** kiolezo chenye kitambulisho cha kipekee "login" cha kulengwa na JavaScript
- **Hujumuisha** kichwa kikuu kinachoweka utambulisho wa chapa ya programu
- **Huambatanisha** kipengele cha kisemantiki `<section>` ili kuweka pamoja maudhui yanayohusiana
- **Hutoa** kiungo cha urambazaji kitakachowapeleka watumiaji kwenye dashibodi

Kisha tutaongeza kiolezo kingine cha HTML cha ukurasa wa dashibodi. Ukurasa huu utakuwa na sehemu tofauti:

- Kichwa chenye jina na kiungo cha kutoka
- Salio la sasa la akaunti ya benki
- Orodha ya miamala inayoonyeshwa kwenye jedwali

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**Tuelewe kila sehemu ya dashibodi hii:**
- **Hupanga** ukurasa kwa kipengele cha kisemantiki `<header>` chenye urambazaji
- **Huonyesha** jina la programu kwa uthabiti kwenye skrini zote ili kuimarisha utambulisho wa chapa
- **Hutoa** kiungo cha kutoka kinachorudi kwenye skrini ya kuingia
- **Huonyesha** salio la sasa la akaunti katika sehemu maalum
- **Hupanga** data ya miamala kwa kutumia jedwali la HTML lenye muundo ufaao
- **Hufafanua** vichwa vya jedwali vya safu wima za Tarehe, Kitu, na Kiasi
- **Huacha** mwili wa jedwali ukiwa tupu ili maudhui yaongezwe kwa nguvu baadaye

> 💡 **Dokezo la Kitaalamu**: Unapounda violezo vya HTML, ukitaka kuona vitakavyofanana, unaweza kuweka alama za maoni kwenye mistari ya `<template>` na `</template>` kwa kuifunga kwa `<!-- -->`.

### 🔄 **Tathmini ya Kifundishaji**
**Kuelewa Mfumo wa Violezo**: Kabla ya kutekeleza JavaScript, hakikisha unaelewa:
- ✅ Jinsi violezo vinavyotofautiana na vipengele vya kawaida vya HTML
- ✅ Kwa nini violezo hubaki vimefichwa hadi JavaScript ivianzishe
- ✅ Umuhimu wa muundo wa HTML wa kisemantiki katika violezo
- ✅ Jinsi violezo vinavyowezesha vipengele vya kiolesura vinavyoweza kutumiwa tena

**Jaribio la Haraka la Kujipima**: Nini hutokea ukiondoa tagi za `<template>` zinazozunguka HTML yako?
*Jibu: Maudhui huonekana mara moja na kupoteza utendaji wake wa kiolezo*

**Manufaa ya Usanifu**: Violezo hutoa:
- **Uwezo wa kutumiwa tena**: Ufafanuzi mmoja, nakala nyingi
- **Utendaji**: Hakuna uchanganuzi wa HTML unaojirudia bila sababu
- **Urahisi wa kudumisha**: Muundo wa kiolesura umewekwa pamoja
- **Unyumbufu**: Kubadilisha maudhui kwa nguvu

✅ Unafikiri kwa nini tunatumia sifa za `id` kwenye violezo? Je, tunaweza kutumia kitu kingine kama vile class?

## Kufanya Violezo Viwe Hai kwa JavaScript

Sasa tunahitaji kufanya violezo vyetu vifanye kazi. Kama vile printa ya 3D inavyotumia mchoro wa kidijitali kuunda kitu halisi, JavaScript huchukua violezo vyetu vilivyofichwa na kuunda vipengele vinavyoonekana na kuingiliana navyo ambavyo watumiaji wanaweza kuona na kutumia.

Mchakato huu hufuata hatua tatu thabiti zinazounda msingi wa uundaji wa kisasa wa wavuti. Ukishaelewa muundo huu, utauona katika mifumo na maktaba nyingi.

Ukijaribu faili yako ya sasa ya HTML kwenye kivinjari, utaona kwamba inakwama ikionyesha `Loading...`. Hii ni kwa sababu tunahitaji kuongeza msimbo wa JavaScript ili kuanzisha na kuonyesha violezo vya HTML.

Kuanzisha kiolezo kwa kawaida hufanywa kwa hatua 3:

1. Pata kipengele cha kiolezo katika DOM, kwa mfano kwa kutumia [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Nakili kipengele cha kiolezo, kwa kutumia [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Kiambatishe kwenye DOM chini ya kipengele kinachoonekana, kwa mfano kwa kutumia [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Muhtasari wa hatua kwa picha:**
- **Hatua ya 1** hutafuta kiolezo kilichofichwa katika muundo wa DOM
- **Hatua ya 2** huunda nakala inayoweza kurekebishwa kwa usalama
- **Hatua ya 3** huingiza nakala hiyo katika eneo la ukurasa linaloonekana
- **Matokeo** ni skrini inayofanya kazi na ambayo watumiaji wanaweza kuingiliana nayo

✅ Kwa nini tunahitaji kunakili kiolezo kabla ya kukiambatisha kwenye DOM? Unafikiri nini kingetokea tukiruka hatua hii?

### Kazi

Unda faili mpya inayoitwa `app.js` kwenye folda ya mradi wako na uingize faili hiyo katika sehemu ya `<head>` ya HTML yako:

```html
<script src="app.js" defer></script>
```

**Kuelewa uingizaji wa hati hii:**
- **Huunganisha** faili ya JavaScript na hati yetu ya HTML
- **Hutumia** sifa ya `defer` kuhakikisha hati inaendeshwa baada ya uchanganuzi wa HTML kukamilika
- **Huwezesha** kufikia vipengele vyote vya DOM kwa kuwa vimepakiwa kikamilifu kabla ya utekelezaji wa hati
- **Hufuata** mbinu bora za kisasa za upakiaji wa hati na utendaji

Sasa katika `app.js`, tutaunda kitendakazi kipya `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Hatua kwa hatua, hivi ndivyo vinavyotokea:**
- **Hutafuta** kipengele cha kiolezo kwa kutumia kitambulisho chake cha kipekee
- **Huunda** nakala ya kina ya maudhui ya kiolezo kwa kutumia `cloneNode(true)`
- **Hupata** kontena la programu ambamo maudhui yataonyeshwa
- **Hufuta** maudhui yoyote yaliyopo kwenye kontena la programu
- **Huingiza** maudhui ya kiolezo kilichonakiliwa katika DOM inayoonekana

Sasa ita kitendakazi hiki kwa kutumia kiolezo kimoja na uangalie matokeo.

```js
updateRoute('login');
```

**Kile ambacho mwito huu wa kitendakazi hutimiza:**
- **Huwasha** kiolezo cha kuingia kwa kupitisha kitambulisho chake kama kigezo
- **Huonyesha** jinsi ya kubadilisha kati ya skrini tofauti za programu kwa njia ya programu
- **Huonyesha** skrini ya kuingia badala ya ujumbe wa "Inapakia..."

✅ Msimbo huu `app.innerHTML = '';` una madhumuni gani? Nini hutokea usipoujumuisha?

## Kuunda Njia

Kimsingi, uelekezaji ni kuhusu kuunganisha URL na maudhui yanayofaa. Fikiria jinsi waendeshaji simu wa zamani walivyotumia mbao za kubadilishia simu kuunganisha simu – walipokea ombi linaloingia na kulielekeza kwenye lengwa sahihi. Uelekezaji wa wavuti hufanya kazi kwa namna inayofanana, hupokea ombi la URL na kubaini maudhui ya kuonyesha.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

Kijadi, seva za wavuti zilishughulikia hili kwa kutoa faili tofauti za HTML kwa URL tofauti. Kwa kuwa tunaunda programu ya ukurasa mmoja, tunahitaji kushughulikia uelekezaji huu wenyewe kwa kutumia JavaScript. Mbinu hii hutupatia udhibiti zaidi wa uzoefu wa mtumiaji na utendaji.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**Kuelewa mtiririko wa uelekezaji:**
- **Mabadiliko ya URL** huanzisha utafutaji katika usanidi wa njia zetu
- **Njia halali** huunganishwa na vitambulisho maalum vya violezo kwa ajili ya uwasilishaji
- **Njia zisizohalali** huanzisha tabia mbadala ili kuzuia hali zisizofanya kazi
- **Uwasilishaji wa kiolezo** hufuata mchakato wa hatua tatu tuliojifunza awali

Tunapozungumzia programu ya wavuti, tunaita *Uelekezaji* nia ya kuhusisha **URL** na skrini maalum zinazopaswa kuonyeshwa. Kwenye tovuti yenye faili nyingi za HTML, hili hufanyika kiotomatiki kwa kuwa njia za faili huonyeshwa kwenye URL. Kwa mfano, tukiwa na faili hizi kwenye folda ya mradi wako:

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Ukiunda seva ya wavuti yenye `mywebsite` kama mzizi, ulinganifu wa URL utakuwa:

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

Hata hivyo, kwa programu yetu ya wavuti tunatumia faili moja ya HTML iliyo na skrini zote, kwa hiyo tabia hii ya kawaida haitatusaidia. Lazima tuunde ramani hii wenyewe na tusasishe kiolezo kinachoonyeshwa kwa kutumia JavaScript.

### Kazi

Tutatumia kitu rahisi kutekeleza [ramani](https://en.wikipedia.org/wiki/Associative_array) kati ya njia za URL na violezo vyetu. Ongeza kitu hiki juu ya faili yako ya `app.js`.

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Kuelewa usanidi huu wa njia:**
- **Hufafanua** ulinganifu kati ya njia za URL na vitambulisho vya violezo
- **Hutumia** sintaksia ya kitu ambapo funguo ni njia za URL na thamani zina maelezo ya violezo
- **Huwezesha** kutafuta kwa urahisi kiolezo cha kuonyesha kwa URL yoyote
- **Hutoa** muundo unaoweza kupanuliwa kwa kuongeza njia mpya baadaye

Sasa hebu tubadilishe kidogo kazi ya `updateRoute`. Badala ya kupitisha moja kwa moja `templateId` kama hoja, tunataka kuipata kwa kuangalia kwanza URL ya sasa, kisha tutumie ramani yetu kupata thamani inayolingana ya kitambulisho cha kiolezo. Tunaweza kutumia [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) kupata tu sehemu ya njia kutoka kwenye URL.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Kufafanua kinachotokea hapa:**
- **Hutoa** njia ya sasa kutoka kwenye URL ya kivinjari kwa kutumia `window.location.pathname`
- **Hutafuta** usanidi wa njia unaolingana katika kitu chetu cha routes
- **Hupata** kitambulisho cha kiolezo kutoka kwenye usanidi wa njia
- **Hufuata** mchakato uleule wa uonyeshaji wa violezo kama hapo awali
- **Huunda** mfumo unaojibu mabadiliko ya URL

Hapa tulipangia njia tulizotangaza kwa violezo vinavyolingana. Unaweza kujaribu kuthibitisha kuwa inafanya kazi ipasavyo kwa kubadilisha URL mwenyewe kwenye kivinjari chako.

✅ Nini hutokea ukiingiza njia isiyojulikana kwenye URL? Tunawezaje kutatua hili?

## Kuongeza Urambazaji

Baada ya kuweka mfumo wa uelekezaji, watumiaji wanahitaji njia ya kuvinjari programu. Tovuti za kawaida hupakia upya kurasa nzima unapobofya viungo, lakini tunataka kusasisha URL na maudhui bila kuonyesha upya ukurasa. Hii huleta utumiaji laini zaidi, unaofanana na jinsi programu za kompyuta za mezani zinavyobadilisha kati ya mionekano tofauti.

Tunahitaji kuratibu mambo mawili: kusasisha URL ya kivinjari ili watumiaji waweze kuhifadhi kurasa kwenye alamisho na kushiriki viungo, na kuonyesha maudhui yanayofaa. Utekelezaji ukiwa sahihi, hili huunda urambazaji usio na mshono ambao watumiaji wanatarajia kutoka kwa programu za kisasa.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 **Ukaguzi wa Uelewa**
**Muundo wa Programu ya Ukurasa Mmoja**: Thibitisha uelewa wako wa mfumo mzima:
- ✅ Uelekezaji wa upande wa mteja unatofautianaje na uelekezaji wa kawaida wa upande wa seva?
- ✅ Kwa nini History API ni muhimu kwa urambazaji sahihi wa SPA?
- ✅ Violezo huwezeshaje maudhui yanayobadilika bila kupakia upya ukurasa?
- ✅ Ushughulikiaji wa matukio una jukumu gani katika kunasa urambazaji?

**Ujumuishaji wa Mfumo**: SPA yako inaonyesha:
- **Usimamizi wa Violezo**: Vipengele vya kiolesura vinavyoweza kutumiwa tena na maudhui yanayobadilika
- **Uelekezaji wa Upande wa Mteja**: Usimamizi wa URL bila maombi ya seva
- **Muundo Unaotegemea Matukio**: Urambazaji unaojibu na mwingiliano wa mtumiaji
- **Ujumuishaji wa Kivinjari**: Utendaji ufaao wa historia na vitufe vya kurudi/mbele
- **Uboreshaji wa Utendaji**: Mabadiliko ya haraka na kupunguza mzigo wa seva

**Miundo ya Kitaalamu**: Umetekeleza:
- **Utenganishaji wa Model-View**: Violezo vimetenganishwa na mantiki ya programu
- **Usimamizi wa Hali**: Hali ya URL imesawazishwa na maudhui yanayoonyeshwa
- **Uboreshaji Endelevu**: JavaScript huboresha utendaji wa msingi wa HTML
- **Utumiaji wa Mtumiaji**: Urambazaji laini kama wa programu bila kuonyesha upya kurasa

> � **Dokezo la Muundo**: Vipengele vya Mfumo wa Urambazaji
>
> **Unachounda:**
> - **🔄 Usimamizi wa URL**: Husasisha upau wa anwani wa kivinjari bila kupakia upya kurasa
> - **📋 Mfumo wa Violezo**: Hubadilisha maudhui kulingana na njia ya sasa  
> - **📚 Ujumuishaji wa Historia**: Huhifadhi utendaji wa vitufe vya kurudi/mbele vya kivinjari
> - **🛡️ Ushughulikiaji wa Hitilafu**: Njia mbadala zinazofaa kwa njia zisizo sahihi au zinazokosekana
>
> **Jinsi vipengele vinavyofanya kazi pamoja:**
> - **Husikiliza** matukio ya urambazaji (mibofyo, mabadiliko ya historia)
> - **Husasisha** URL kwa kutumia History API
> - **Hutoa** kiolezo kinachofaa kwa njia mpya
> - **Hudumisha** utumiaji usio na mshono kwa mtumiaji katika mchakato mzima

Hatua inayofuata ya programu yetu ni kuongeza uwezekano wa kuvinjari kati ya kurasa bila kubadilisha URL mwenyewe. Hili linahusisha mambo mawili:

  1. Kusasisha URL ya sasa
  2. Kusasisha kiolezo kinachoonyeshwa kulingana na URL mpya

Tayari tumeshughulikia sehemu ya pili kwa kutumia kazi ya `updateRoute`, kwa hiyo tunahitaji kutafuta jinsi ya kusasisha URL ya sasa.

Tutahitaji kutumia JavaScript, na hasa [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), inayowezesha kusasisha URL na kuunda ingizo jipya katika historia ya kuvinjari bila kupakia upya HTML.

> ⚠️ **Dokezo Muhimu**: Ingawa kipengele cha nanga cha HTML [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) kinaweza kutumiwa chenyewe kuunda viungo vya URL tofauti, kwa chaguomsingi kitasababisha kivinjari kipakie upya HTML. Ni muhimu kuzuia tabia hii tunaposhughulikia uelekezaji kwa JavaScript maalum, kwa kutumia kazi ya preventDefault() kwenye tukio la kubofya.

### Kazi

Hebu tuunde kazi mpya tunayoweza kutumia kuvinjari ndani ya programu yetu:

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**Kuelewa kazi hii ya urambazaji:**
- **Husasisha** URL ya kivinjari iwe njia mpya kwa kutumia `history.pushState`
- **Huongeza** ingizo jipya kwenye orodha ya historia ya kivinjari ili vitufe vya kurudi/mbele vifanye kazi ipasavyo
- **Huwasha** kazi ya `updateRoute()` ili kuonyesha kiolezo kinacholingana
- **Hudumisha** utumiaji wa programu ya ukurasa mmoja bila kupakia upya kurasa

Mbinu hii kwanza husasisha URL ya sasa kulingana na njia iliyotolewa, kisha husasisha kiolezo. Sifa ya `window.location.origin` hurejesha mzizi wa URL, na kutuwezesha kuunda upya URL kamili kutoka kwa njia iliyotolewa.

Sasa kwa kuwa tuna kazi hii, tunaweza kutatua tatizo la njia kutolingana na njia yoyote iliyofafanuliwa. Tutarekebisha kazi ya `updateRoute` kwa kuongeza njia mbadala ya kuelekeza kwenye mojawapo ya njia zilizopo ikiwa hatutapata inayolingana.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Mambo muhimu ya kukumbuka:**
- **Huangalia** kama kuna njia ya URL ya sasa
- **Huelekeza upya** hadi ukurasa wa kuingia panapofikiwa njia isiyo sahihi
- **Hutoa** utaratibu mbadala unaozuia urambazaji kuvunjika
- **Huhakikisha** watumiaji wanaona skrini halali kila wakati, hata URL zinapokuwa si sahihi

Ikiwa njia haiwezi kupatikana, sasa tutaelekeza upya hadi ukurasa wa `login`.

Sasa hebu tuunde kazi ya kupata URL kiungo kinapobofya na kuzuia tabia chaguomsingi ya kiungo ya kivinjari:

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**Kufafanua kidhibiti hiki cha mibofyo:**
- **Huzuia** tabia chaguomsingi ya kiungo ya kivinjari kwa kutumia `preventDefault()`
- **Hutoa** URL lengwa kutoka kwenye kipengele cha kiungo kilichobofya
- **Huita** kazi yetu maalum ya navigate badala ya kupakia upya ukurasa
- **Hudumisha** utumiaji laini wa programu ya ukurasa mmoja

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Kazi ya ufungamanishaji huu wa onclick:**
- **Huunganisha** kila kiungo na mfumo wetu maalum wa urambazaji
- **Hupitisha** tukio la kubofya kwenye kazi yetu ya `onLinkClick` ili lishughulikiwe
- **Huwezesha** urambazaji laini bila kupakia upya kurasa
- **Hudumisha** muundo sahihi wa URL ambao watumiaji wanaweza kuhifadhi kwenye alamisho au kushiriki

Sifa ya [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) hufungamanisha tukio la `click` na msimbo wa JavaScript; hapa, ni mwito wa kazi ya `navigate()`.

Jaribu kubofya viungo hivi; sasa unapaswa kuweza kuvinjari kati ya skrini tofauti za programu yako.

✅ Mbinu ya `history.pushState` ni sehemu ya kiwango cha HTML5 na imetekelezwa katika [vivinjari vyote vya kisasa](https://caniuse.com/?search=pushState). Ikiwa unaunda programu ya wavuti kwa vivinjari vya zamani, kuna mbinu unayoweza kutumia badala ya API hii: ukitumia [hash (`#`)](https://en.wikipedia.org/wiki/URI_fragment) kabla ya njia, unaweza kutekeleza uelekezaji unaofanya kazi na urambazaji wa kawaida wa nanga na haupakii upya ukurasa, kwa kuwa kusudi lake lilikuwa kuunda viungo vya ndani ndani ya ukurasa.

## Kufanya Vitufe vya Kurudi na Mbele Vifanye Kazi

Vitufe vya kurudi na mbele ni muhimu sana katika kuvinjari wavuti, sawa na jinsi vidhibiti wa misheni wa NASA wanavyoweza kukagua hali za awali za mfumo wakati wa safari za anga za juu. Watumiaji wanatarajia vitufe hivi vifanye kazi, na visipofanya hivyo, hali inayotarajiwa ya kuvinjari huharibika.

Programu yetu ya ukurasa mmoja inahitaji usanidi wa ziada ili kusaidia hili. Kivinjari hudumisha orodha ya historia (ambayo tumekuwa tukiiongezea kwa kutumia `history.pushState`), lakini watumiaji wanapopitia historia hii, programu yetu inahitaji kujibu kwa kusasisha maudhui yanayoonyeshwa ipasavyo.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**Mambo muhimu ya mwingiliano:**
- **Vitendo vya mtumiaji** huanzisha urambazaji kupitia mibofyo au vitufe vya kivinjari
- **Programu hunasa** mibofyo ya viungo ili kuzuia ukurasa kupakiwa upya
- **History API** hudhibiti mabadiliko ya URL na orodha ya historia ya kivinjari
- **Violezo** hutoa muundo wa maudhui kwa kila skrini
- **Visikilizaji vya matukio** huhakikisha programu inajibu aina zote za urambazaji

Kutumia `history.pushState` huunda maingizo mapya kwenye historia ya urambazaji ya kivinjari. Unaweza kuthibitisha hilo kwa kubonyeza na kushikilia *kitufe cha kurudi* cha kivinjari chako; kinapaswa kuonyesha kitu kama hiki:

![Picha ya skrini ya historia ya urambazaji](../../../../translated_images/sw/history.7fdabbafa521e064.webp)

Ukijaribu kubofya kitufe cha kurudi mara chache, utaona kuwa URL ya sasa inabadilika na historia inasasishwa, lakini kiolezo kilekile kinaendelea kuonyeshwa.

Hii ni kwa sababu programu haijui kwamba tunahitaji kuita `updateRoute()` kila mara historia inapobadilika. Ukiangalia [nyaraka za `history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState), utaona kuwa hali ikibadilika—yaani, tunapohamia URL tofauti—tukio la [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) huanzishwa. Tutatumia hilo kutatua tatizo hili.

### Kazi

Ili kuhakikisha kiolezo kinachoonyeshwa kinasasishwa historia ya kivinjari inapobadilika, tutaunganisha kazi mpya inayoita `updateRoute()`. Tutafanya hivyo chini kabisa mwa faili yetu ya `app.js`:

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Kuelewa ujumuishaji huu wa historia:**
- **Husikiliza** matukio ya `popstate` yanayotokea watumiaji wanapovinjari kwa kutumia vitufe vya kivinjari
- **Hutumia** kazi ya mshale kwa sintaksia fupi ya kidhibiti cha tukio
- **Huita** `updateRoute()` kiotomatiki kila hali ya historia inapobadilika
- **Huanzisha** programu kwa kuita `updateRoute()` ukurasa unapopakiwa mara ya kwanza
- **Huhakikisha** kiolezo sahihi kinaonyeshwa bila kujali jinsi watumiaji wanavyovinjari

> 💡 **Dokezo la Kitaalamu**: Tumetumia [kazi ya mshale](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) hapa kutangaza kidhibiti chetu cha tukio la `popstate` kwa ufupi, lakini kazi ya kawaida ingefanya kazi vivyo hivyo.

Hii hapa video ya kukumbusha kuhusu kazi za mishale:

[![Kazi za Mishale](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Arrow Functions")

> 🎥 Bofya picha iliyo juu ili kutazama video kuhusu kazi za mishale.

Sasa jaribu kutumia vitufe vya kurudi na mbele vya kivinjari chako, na uhakikishe kuwa njia inayoonyeshwa imesasishwa ipasavyo safari hii.

### ⚡ **Unachoweza Kufanya Katika Dakika 5 Zijazo**
- [ ] Jaribu urambazaji wa programu yako ya benki kwa kutumia vitufe vya kurudi/mbele vya kivinjari
- [ ] Jaribu kuandika URL tofauti mwenyewe kwenye upau wa anwani ili kujaribu uelekezaji
- [ ] Fungua DevTools za kivinjari na ukague jinsi violezo vinavyonakiliwa kwenye DOM
- [ ] Jaribu kuongeza taarifa za console.log ili kufuatilia mtiririko wa uelekezaji

### 🎯 **Unachoweza Kukamilisha Katika Saa Hii**
- [ ] Kamilisha jaribio la baada ya somo na uelewe dhana za muundo wa SPA
- [ ] Ongeza mitindo ya CSS ili violezo vya programu yako ya benki vionekane vya kitaalamu
- [ ] Tekeleza changamoto ya ukurasa wa hitilafu wa 404 kwa ushughulikiaji ufaao wa hitilafu
- [ ] Unda changamoto ya ukurasa wa sifa kwa kuongeza utendaji wa uelekezaji
- [ ] Ongeza hali za upakiaji na mabadiliko kati ya violezo

### 📅 **Safari Yako ya Wiki Moja ya Uundaji wa SPA**
- [ ] Kamilisha programu nzima ya benki kwa fomu, usimamizi wa data na uhifadhi
- [ ] Ongeza vipengele vya hali ya juu vya uelekezaji kama vile vigezo vya njia na njia zilizopachikwa
- [ ] Tekeleza vidhibiti vya urambazaji na uelekezaji unaotegemea uthibitishaji
- [ ] Unda vipengele vya violezo vinavyoweza kutumiwa tena na maktaba ya vipengele
- [ ] Ongeza uhuishaji na mabadiliko kwa utumiaji laini zaidi
- [ ] Sambaza SPA yako kwenye jukwaa la upangishaji na usanidi uelekezaji ipasavyo

### 🌟 **Umahiri Wako wa Muundo wa Frontend wa Mwezi Mzima**
- [ ] Unda SPA changamano kwa kutumia mifumo ya kisasa kama React, Vue au Angular
- [ ] Jifunze miundo na maktaba za hali ya juu za usimamizi wa hali
- [ ] Fahamu vizuri zana za ujenzi na mitiririko ya kazi ya uundaji wa SPA
- [ ] Tekeleza vipengele vya Programu za Wavuti Zinazoendelea na utendaji wa nje ya mtandao
- [ ] Jifunze mbinu za uboreshaji wa utendaji kwa SPA kubwa
- [ ] Changia katika miradi ya SPA ya chanzo huria na ushiriki maarifa yako

## 🎯 Ratiba Yako ya Kufikia Umahiri wa Programu za Ukurasa Mmoja

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ Muhtasari wa Zana za Uundaji wa SPA Yako

Baada ya kukamilisha somo hili, sasa umefahamu vizuri:
- **Muundo wa Violezo**: Vipengele vya HTML vinavyoweza kutumiwa tena na uonyeshaji wa maudhui yanayobadilika
- **Uelekezaji wa Upande wa Mteja**: Usimamizi wa URL na urambazaji bila kupakia upya kurasa
- **Ujumuishaji wa Kivinjari**: Matumizi ya History API na usaidizi wa vitufe vya kurudi/mbele
- **Mifumo Inayotegemea Matukio**: Ushughulikiaji wa urambazaji na usimamizi wa mwingiliano wa mtumiaji
- **Udhibiti wa DOM**: Kunakili violezo, kubadilisha maudhui na kusimamia vipengele
- **Ushughulikiaji wa Hitilafu**: Njia mbadala zinazofaa kwa njia zisizo sahihi na maudhui yanayokosekana
- **Miundo ya Utendaji**: Mikakati bora ya upakiaji na uonyeshaji wa maudhui

**Matumizi ya Ulimwengu Halisi**: Ujuzi wako wa uundaji wa SPA unatumika moja kwa moja katika:
- **Programu za Kisasa za Wavuti**: Uundaji wa programu kwa React, Vue, Angular na mifumo mingine
- **Programu za Wavuti Zinazoendelea**: Programu zinazoweza kufanya kazi nje ya mtandao na zenye utumiaji kama wa programu
- **Dashibodi za Biashara**: Programu changamano za biashara zenye mionekano mingi
- **Mifumo ya Biashara ya Kielektroniki**: Katalogi za bidhaa, mikokoteni ya ununuzi na hatua za kulipia
- **Usimamizi wa Maudhui**: Violesura vya kuunda na kuhariri maudhui yanayobadilika
- **Uundaji wa Programu za Simu**: Programu mseto zinazotumia teknolojia za wavuti

**Ujuzi wa Kitaalamu Uliopatikana**: Sasa unaweza:
- **Kubuni** programu za ukurasa mmoja zenye mgawanyo unaofaa wa majukumu
- **Tekeleza** mifumo ya uelekezaji wa upande wa mteja inayoweza kukua kadiri programu inavyozidi kuwa changamano
- **Tafuta na kurekebisha** matatizo katika mtiririko changamano wa urambazaji kwa kutumia zana za msanidi za kivinjari
- **Boresha** utendaji wa programu kupitia usimamizi bora wa violezo
- **Buni** tajriba za watumiaji zinazoonekana kuwa za asili na zinazojibadilisha

**Dhana za Uendelezaji wa Frontend Zilizobobea**:
- **Usanifu wa Vipengele**: Miundo ya UI inayoweza kutumika tena na mifumo ya violezo
- **Usawazishaji wa Hali**: Usimamizi wa hali ya URL na historia ya kivinjari
- **Upangaji Programu Unaotegemea Matukio**: Kushughulikia mwingiliano wa watumiaji na urambazaji
- **Uboreshaji wa Utendaji**: Udhibiti bora wa DOM na upakiaji wa maudhui
- **Usanifu wa Tajriba ya Mtumiaji**: Mabadiliko laini na urambazaji angavu

**Kiwango Kinachofuata**: Uko tayari kuchunguza mifumo ya kisasa ya frontend, usimamizi wa hali wa kina, au kujenga programu changamano za biashara!

🌟 **Mafanikio Yamefunguliwa**: Umejenga msingi wa kitaalamu wa programu ya ukurasa mmoja kwa kutumia miundo ya kisasa ya usanifu wa wavuti!

---

## Changamoto ya Wakala wa GitHub Copilot 🚀

Tumia hali ya Agent kukamilisha changamoto ifuatayo:

**Maelezo:** Boresha programu ya benki kwa kutekeleza ushughulikiaji wa hitilafu na kiolezo cha ukurasa wa 404 kwa njia zisizo sahihi, ili kuboresha tajriba ya mtumiaji anapoelekeza kwenye kurasa zisizokuwepo.

**Agizo:** Unda kiolezo kipya cha HTML chenye id "not-found" kinachoonyesha ukurasa wa hitilafu wa 404 ulio na muundo mzuri na unaomwelekeza mtumiaji. Kisha rekebisha mantiki ya uelekezaji ya JavaScript ili kuonyesha kiolezo hiki watumiaji wanapoelekeza kwenye URL zisizo sahihi, na uongeze kitufe cha "Rudi Nyumbani" kinachorudi kwenye ukurasa wa kuingia.

Jifunze zaidi kuhusu [hali ya wakala](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) hapa.

## 🚀 Changamoto

Ongeza kiolezo na njia mpya kwa ukurasa wa tatu unaoonyesha shukrani za programu hii.

**Malengo ya changamoto:**
- **Unda** kiolezo kipya cha HTML chenye muundo unaofaa wa maudhui
- **Ongeza** njia mpya kwenye kipengee cha usanidi wa njia zako
- **Jumuisha** viungo vya urambazaji kwenda na kutoka kwenye ukurasa wa shukrani
- **Jaribu** kuhakikisha kuwa urambazaji wote unafanya kazi ipasavyo pamoja na historia ya kivinjari

## Jaribio la Baada ya Somo

[Jaribio la baada ya somo](https://ff-quizzes.netlify.app/web/quiz/42)

## Mapitio na Kujisomea

Uelekezaji ni mojawapo ya sehemu ngumu kwa namna ya kushangaza katika uendelezaji wa wavuti, hasa wavuti inapohama kutoka kwa tabia ya kuonyesha upya kurasa hadi kwa kuonyesha upya kurasa za Programu za Ukurasa Mmoja. Soma kidogo kuhusu [jinsi huduma ya Azure Static Web App](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) inavyoshughulikia uelekezaji. Je, unaweza kueleza kwa nini baadhi ya maamuzi yaliyoelezwa kwenye hati hiyo ni muhimu?

**Nyenzo za ziada za kujifunzia:**
- **Chunguza** jinsi mifumo maarufu kama React Router na Vue Router inavyotekeleza uelekezaji wa upande wa mteja
- **Fanya utafiti** kuhusu tofauti kati ya uelekezaji unaotegemea hash na uelekezaji wa History API
- **Jifunze** kuhusu uwasilishaji wa upande wa seva (SSR) na jinsi unavyoathiri mikakati ya uelekezaji
- **Chunguza** jinsi Programu za Wavuti Zinazoendelea (PWAs) zinavyoshughulikia uelekezaji na urambazaji

## Jukumu

[Boresha uelekezaji](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->