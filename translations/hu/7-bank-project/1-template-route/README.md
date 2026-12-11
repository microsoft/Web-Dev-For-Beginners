# Banki alkalmazás készítése, 1. rész: HTML-sablonok és útvonalak egy webalkalmazásban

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

Amikor az Apollo–11 irányítógépe 1969-ben a Hold felé navigált, újraindítás nélkül kellett váltania a különböző programok között. A modern webalkalmazások hasonlóan működnek: a teljes rendszer újratöltése nélkül változtatják meg, hogy mit látsz. Ez teremti meg azt a gördülékeny, reszponzív élményt, amit a felhasználók ma elvárnak.

A hagyományos webhelyekkel ellentétben, amelyek minden interakciónál újratöltik a teljes oldalt, a modern webalkalmazások csak azokat a részeket frissítik, amelyeken változtatni kell. Ez a megközelítés – ahhoz hasonlóan, ahogy az irányítóközpont folyamatos kommunikáció mellett vált a különböző kijelzők között – teremti meg azt a gördülékeny élményt, amelyet már elvárunk.

Íme, mitől ekkora a különbség:

| Szempont | Hagyományos, többoldalas alkalmazások | Modern, egyoldalas alkalmazások |
|--------|----------------------------|-------------------------|
| **Navigáció** | Minden képernyőnél újratöltődik a teljes oldal | Azonnali tartalomváltás |
| **Teljesítmény** | Lassabb a teljes HTML letöltése miatt | Gyorsabb a részleges frissítéseknek köszönhetően |
| **Felhasználói élmény** | Zavaró oldalvillanások | Gördülékeny, alkalmazásszerű átmenetek |
| **Adatmegosztás** | Nehézkes az oldalak között | Egyszerű állapotkezelés |
| **Fejlesztés** | Karbantartandó több HTML-fájl | Egyetlen HTML-fájl dinamikus sablonokkal |

**A fejlődés megértése:**
- **A hagyományos alkalmazások** minden navigációs művelethez szerverkérést igényelnek
- **A modern SPA-k** egyszer töltődnek be, majd JavaScript segítségével dinamikusan frissítik a tartalmat
- **A felhasználók elvárásai** ma már az azonnali, zökkenőmentes interakcióknak kedveznek
- **A teljesítményelőnyök** közé tartozik a kisebb sávszélesség-igény és a gyorsabb válaszadás

Ebben a leckében egy többképernyős banki alkalmazást készítünk, amelyben a képernyők zökkenőmentesen kapcsolódnak egymáshoz. Ahogyan a tudósok különféle kísérletekhez átrendezhető, moduláris műszereket használnak, mi is újrahasznosítható komponensként használjuk majd a HTML-sablonokat, amelyek igény szerint jeleníthetők meg.

HTML-sablonokkal fogsz dolgozni (különböző képernyők újrahasznosítható tervrajzaival), JavaScript-útválasztással (a képernyők közötti váltást végző rendszerrel), valamint a böngésző History API-jával (amely biztosítja, hogy a Vissza gomb az elvártak szerint működjön). Ezek ugyanazok az alapvető technikák, amelyeket a React, a Vue és az Angular keretrendszerek is használnak.

A lecke végére lesz egy működő banki alkalmazásod, amely bemutatja az egyoldalas alkalmazások professzionális alapelveit.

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

## Óra előtti kvíz

[Óra előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/41)

### Amire szükséged lesz

A banki alkalmazás teszteléséhez helyi webszerverre lesz szükségünk. Telepítsd a [Node.js-t](https://nodejs.org) és futtasd a `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` mappában, amely a `index.html`fájlt tartalmazza. Nyisd meg a böngésződben. A proxy beállítás lehetővé teszi az alkalmazás kiszolgálását akkor is, ha frissítesz egy útvonalat, például a `http://localhost:3000` címet. `/login`.

### Előkészületek

A számítógépeden hozz létre egy `bank` nevű mappát, benne egy `index.html` nevű fájllal. Ezzel a HTML- [alapvázlattal](https://en.wikipedia.org/wiki/Boilerplate_code):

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

**a következőket biztosítja ez az alapvázlat::**
- **Létrehozza** a HTML5 dokumentumstruktúrát a megfelelő DOCTYPE-deklarációval
- **Beállítja** a karakterkódolást UTF-8-ra, így támogatja a nemzetközi szövegeket
- **Lehetővé teszi** a reszponzív megjelenítést a mobilkompatibilitást biztosító viewport metacímkével
- **Megad** egy leíró címet, amely megjelenik a böngészőfülön
- **Létrehoz** egy üres törzsszakaszt, amelyben felépítjük az alkalmazást

> 📁 **A projektstruktúra előnézete**
> 
> **A lecke végére a projekted a következőket fogja tartalmazni::**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Fájlok feladatai:**
> - **index.html**: Tartalmazza az összes sablont, és biztosítja az alkalmazás struktúráját
> - **app.js**: Kezeli az útválasztást, a navigációt és a sablonokat
> - **Sablonok**: Meghatározzák a bejelentkezési, az áttekintő és az egyéb képernyők felhasználói felületét

---

## HTML-sablonok

A sablonok a webfejlesztés egyik alapvető problémájára kínálnak megoldást. Amikor Gutenberg az 1440-es években feltalálta a mozgatható betűelemekkel történő nyomtatást, rájött, hogy teljes oldalak kifaragása helyett újrahasznosítható betűblokkokat készíthet, majd igény szerint rendezheti el őket. A HTML-sablonok is ugyanezen az elven működnek: ahelyett, hogy minden képernyőhöz külön HTML-fájlt készítenénk, újrahasznosítható struktúrákat határozunk meg, amelyek szükség esetén megjeleníthetők.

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

Gondolj a sablonokra úgy, mint az alkalmazás különböző részeinek tervrajzaira. Ahogyan egy építész egyetlen tervrajzot többször is felhasznál, ahelyett hogy azonos szobákat rajzolna le újra és újra, mi is egyszer hozzuk létre a sablonokat, majd szükség szerint példányosítjuk őket. A böngésző rejtve tartja ezeket a sablonokat, amíg a JavaScript aktiválja őket.

Ha egy weboldalon több képernyőt szeretnél létrehozni, az egyik lehetőség, hogy minden megjelenítendő képernyőhöz külön HTML-fájlt készítesz. Ennek a megoldásnak azonban vannak hátrányai:

- Képernyőváltáskor újra kell tölteni a teljes HTML-t, ami lassú lehet.
- Nehéz adatokat megosztani a különböző képernyők között.

Egy másik megközelítés, ha csak egy HTML-fájlod van, és több [HTML-sablont](https://developer.mozilla.org/docs/Web/HTML/Element/template) definiálsz a `<template>` elemmel. A sablon egy újrahasznosítható HTML-blokk, amelyet a böngésző nem jelenít meg; futásidőben, JavaScript segítségével kell példányosítani.

### Lássunk hozzá

Készítünk egy banki alkalmazást két fő képernyővel: egy bejelentkezési oldallal és egy áttekintő oldallal. Először adjunk hozzá egy helyőrző elemet a HTML törzséhez – itt jelennek majd meg a különböző képernyők:

```html
<div id="app">Loading...</div>
```

**A helyőrző működése:**
- **Létrehoz** egy „app” azonosítójú tárolót, amelyben az összes képernyő megjelenik
- **Megjelenít** egy betöltési üzenetet, amíg a JavaScript inicializálja az első képernyőt
- **Biztosít** egyetlen csatlakoztatási pontot a dinamikus tartalom számára
- **Lehetővé teszi** a JavaScriptből történő egyszerű kiválasztást a következő használatával: `document.getElementById()`

> 💡 **Hasznos tipp**: Mivel ennek az elemnek a tartalma le lesz cserélve, elhelyezhetünk benne egy betöltés közben megjelenő üzenetet vagy jelzőt.

Ezután adjuk hozzá alább a bejelentkezési oldal HTML-sablonját. Egyelőre csak egy címet és egy szakaszt teszünk bele, amely egy navigációra szolgáló hivatkozást tartalmaz.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**A bejelentkezési sablon részei:**
- **Meghatároz** egy „login” egyedi azonosítójú sablont, amelyet a JavaScript kiválaszthat
- **Tartalmaz** egy főcímet, amely megadja az alkalmazás arculatát
- **Tartalmaz** egy szemantikus `<section>` elemet a kapcsolódó tartalom csoportosítására
- **Biztosít** egy navigációs hivatkozást, amely az áttekintő oldalra irányítja a felhasználókat

Ezután hozzáadunk egy másik HTML-sablont az áttekintő oldalhoz. Ez az oldal több különböző szakaszt tartalmaz majd:

- Egy fejlécet címmel és kijelentkezési hivatkozással
- A bankszámla aktuális egyenlegét
- A tranzakciók táblázatban megjelenített listáját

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

**Nézzük meg az áttekintő oldal egyes részeit:**
- **Felépíti** az oldalt egy szemantikus `<header>` elemmel, amely navigációt tartalmaz
- **Megjeleníti** az alkalmazás címét egységesen minden képernyőn, támogatva az arculatot
- **Biztosít** egy kijelentkezési hivatkozást, amely visszairányít a bejelentkezési képernyőre
- **Megjeleníti** az aktuális számlaegyenleget egy külön szakaszban
- **Rendszerezi** a tranzakciós adatokat egy megfelelően felépített HTML-táblázatban
- **Meghatároz** táblázatfejléceket a Dátum, Tárgy és Összeg oszlopokhoz
- **Üresen hagyja** a táblázat törzsét, hogy később dinamikusan tölthessük fel tartalommal

> 💡 **Hasznos tipp**: HTML-sablonok készítésekor, ha látni szeretnéd, hogyan fognak kinézni, megjegyzésbe teheted a `<template>` és `</template>` sorokat úgy, hogy közéjük írod a `<!-- -->`.

### 🔄 **Tanulási ellenőrzőpont**
**A sablonrendszer megértése**: A JavaScript megírása előtt győződj meg arról, hogy érted a következőket:
- ✅ Miben különböznek a sablonok a hagyományos HTML-elemektől
- ✅ Miért maradnak rejtve a sablonok, amíg a JavaScript nem aktiválja őket
- ✅ Miért fontos a szemantikus HTML-struktúra a sablonokban
- ✅ Hogyan teszik lehetővé a sablonok az újrahasznosítható felhasználói felületi komponenseket

**Gyors önellenőrzés**: Mi történik, ha eltávolítod a HTML-ed körül lévő `<template>` címkéket?
*Válasz: A tartalom azonnal láthatóvá válik, és megszűnik sablonként működni*

**Az architektúra előnyei**: A sablonok a következőket biztosítják:
- **Újrahasznosíthatóság**: Egy definíció, több példány
- **Teljesítmény**: Nincs szükségtelen HTML-feldolgozás
- **Karbantarthatóság**: Központosított felhasználói felületi struktúra
- **Rugalmasság**: Dinamikus tartalomváltás

✅ Szerinted miért használunk `id` attribútumokat a sablonokon? Használhatnánk helyettük valami mást, például osztályokat?

## A sablonok életre keltése JavaScripttel

Most működőképessé kell tennünk a sablonjainkat. Ahogyan egy 3D-nyomtató digitális tervrajzból készít fizikai tárgyat, úgy hoz létre a JavaScript rejtett sablonjainkból látható, interaktív elemeket, amelyeket a felhasználók láthatnak és használhatnak.

A folyamat három következetes lépésből áll, amelyek a modern webfejlesztés alapját képezik. Ha egyszer megérted ezt a mintát, számos keretrendszerben és könyvtárban fel fogod ismerni.

Ha megnyitod a jelenlegi HTML-fájlodat egy böngészőben, azt látod majd, hogy a képernyőn a következő `Loading...`jelenik meg, és ott is marad. Ehhez azért van szükség JavaScript-kódra, mert azzal példányosíthatjuk és jeleníthetjük meg a HTML-sablonokat.

A sablon példányosítása általában három lépésből áll:

1. Keresd meg a sablonelemet a DOM-ban, például a következő használatával: [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Klónozd a sablonelemet a következő használatával: [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Csatold a DOM-hoz egy látható elem alatt, például a következő használatával: [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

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

**A folyamat szemléltetése:**
- **1. lépés** megkeresi a rejtett sablont a DOM-struktúrában
- **2. lépés** létrehoz egy módosítható munkapéldányt
- **3. lépés** beszúrja a másolatot az oldal látható területére
- **Eredmény** egy működő képernyő, amellyel a felhasználók interakcióba léphetnek

✅ Miért kell klónoznunk a sablont, mielőtt a DOM-hoz csatoljuk? Szerinted mi történne, ha kihagynánk ezt a lépést?

### Feladat

Hozz létre egy új `app.js` nevű fájlt a projektmappádban, majd importáld ezt a fájlt a HTML-ed `<head>` szakaszába:

```html
<script src="app.js" defer></script>
```

**A szkriptimport magyarázata:**
- **Összekapcsolja** a JavaScript-fájlt a HTML-dokumentumunkkal
- **A** attribútumot használja `defer` annak biztosítására, hogy a szkript a HTML feldolgozásának befejeződése után fusson le
- **Lehetővé teszi** az összes DOM-elem elérését, mivel azok a szkript futtatása előtt teljesen betöltődnek
- **Követi** a szkriptek betöltésére és a teljesítményre vonatkozó modern bevált gyakorlatokat

Most az `app.js`fájlban létrehozunk egy új függvényt `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Lépésről lépésre a következő történik::**
- **Megkeresi** a sablonelemet az egyedi azonosítója alapján
- **Létrehoz** egy mély másolatot a sablon tartalmáról a következő használatával: `cloneNode(true)`
- **Megkeresi** az alkalmazás tárolóját, ahol a tartalom megjelenik
- **Törli** az alkalmazás tárolójában lévő összes tartalmat
- **Beszúrja** a sablon klónozott tartalmát a látható DOM-ba

Most hívd meg ezt a függvényt az egyik sablonnal, és nézd meg az eredményt.

```js
updateRoute('login');
```

**A függvényhívás eredménye:**
- **Aktiválja** a bejelentkezési sablont az azonosítójának paraméterként történő átadásával
- **Bemutatja** hogyan lehet programozottan váltani az alkalmazás különböző képernyői között
- **Megjeleníti** a bejelentkezési képernyőt a „Loading...” üzenet helyén

✅ Mi a célja ennek a kódnak `app.innerHTML = '';`? Mi történik nélküle?

## Útvonalak létrehozása

Az útválasztás lényegében az URL-ek és a megfelelő tartalom összekapcsolását jelenti. Gondolj arra, ahogyan a korai telefonkezelők kapcsolótáblákkal kapcsolták össze a hívásokat: fogadták a beérkező kérést, majd a megfelelő célállomásra irányították. A webes útválasztás hasonlóan működik: fogad egy URL-kérést, majd meghatározza, milyen tartalmat jelenítsen meg.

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

Hagyományosan a webszerverek kezelték ezt úgy, hogy különböző URL-ekhez különböző HTML-fájlokat szolgáltak ki. Mivel egyoldalas alkalmazást készítünk, ezt az útválasztást nekünk kell kezelnünk JavaScripttel. Ez a megközelítés nagyobb irányítást biztosít a felhasználói élmény és a teljesítmény felett.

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

**Az útválasztás folyamata:**
- **Az URL megváltozása** keresést indít az útvonalak konfigurációjában
- **Az érvényes útvonalak** megjelenítés céljából meghatározott sablonazonosítókhoz vannak rendelve
- **Az érvénytelen útvonalak** tartalék működést indítanak el a hibás állapotok elkerülése érdekében
- **A sablon megjelenítése** a korábban megismert háromlépéses folyamatot követi

A webalkalmazások esetében *útválasztásnak* nevezzük azt, amikor **URL-eket** rendelünk a megjelenítendő képernyőkhöz. Több HTML-fájlt tartalmazó webhelyeken ez automatikusan történik, mivel a fájlútvonalak megjelennek az URL-ben. Például, ha ezek a fájlok vannak a projektmappádban:

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Ha olyan webszervert hozol létre, amelynek gyökérmappája a `mywebsite` , az URL-ek megfeleltetése a következő lesz:

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

A webalkalmazásunk azonban egyetlen HTML-fájlt használ, amely az összes képernyőt tartalmazza, ezért ez az alapértelmezett működés nem segít. Nekünk kell manuálisan létrehoznunk ezt a megfeleltetést, és JavaScript segítségével frissítenünk a megjelenített sablont.

### Feladat

Egy egyszerű objektumot használunk a [megfeleltetés](https://en.wikipedia.org/wiki/Associative_array) megvalósítására az URL-útvonalak és a sablonjaink között. Add hozzá ezt az objektumot a `app.js` fájlod elejéhez.

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Az útvonal-konfiguráció magyarázata:**
- **Meghatároz** egy megfeleltetést az URL-útvonalak és a sablonazonosítók között
- **Az** objektumszintaxist használja: a kulcsok URL-útvonalak, az értékek pedig sablonadatokat tartalmaznak
- **Lehetővé teszi** annak egyszerű megkeresését, hogy egy adott URL-hez melyik sablont kell megjeleníteni
- **Biztosít** egy skálázható struktúrát új útvonalak későbbi hozzáadásához

Most módosítsuk egy kicsit a `updateRoute` függvényt. Ahelyett, hogy közvetlenül átadnánk a `templateId` értéket argumentumként, először az aktuális URL alapján szeretnénk meghatározni, majd a leképezésünkből kikeresni a megfelelő sablonazonosítót. Az URL útvonalrészének kinyeréséhez használhatjuk a [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) értéket.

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

**A történtek részletesen:**
- **Kinyeri** az aktuális útvonalat a böngésző URL-jéből a következővel: `window.location.pathname`
- **Megkeresi** a megfelelő útvonalkonfigurációt a routes objektumunkban
- **Lekéri** a sablonazonosítót az útvonalkonfigurációból
- **Követi** ugyanazt a sablonmegjelenítési folyamatot, mint korábban
- **Létrehoz** egy dinamikus rendszert, amely reagál az URL változásaira

Itt a deklarált útvonalakat a megfelelő sablonokhoz rendeltük. Az URL böngészőben történő kézi módosításával kipróbálhatod, hogy ez megfelelően működik-e.

✅ Mi történik, ha ismeretlen útvonalat adsz meg az URL-ben? Hogyan oldhatnánk ezt meg?

## Navigáció hozzáadása

Az útvonalkezelés kialakítása után a felhasználóknak szükségük van egy módra az alkalmazáson belüli navigáláshoz. A hagyományos webhelyek a hivatkozásokra kattintva teljes oldalakat töltenek újra, mi azonban az URL-t és a tartalmat is oldalfrissítés nélkül szeretnénk módosítani. Ez gördülékenyebb élményt nyújt, hasonlóan ahhoz, ahogy az asztali alkalmazások váltanak a különböző nézetek között.

Két dolgot kell összehangolnunk: a böngésző URL-jének frissítését, hogy a felhasználók könyvjelzőzhessek az oldalakat és megoszthassák a hivatkozásokat, valamint a megfelelő tartalom megjelenítését. Helyes megvalósítás esetén ez biztosítja azt a zökkenőmentes navigációt, amelyet a felhasználók a modern alkalmazásoktól elvárnak.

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

### 🔄 **Tudásellenőrzés**
**Egyoldalas alkalmazás architektúrája**: Ellenőrizd, hogy érted-e a teljes rendszert:
- ✅ Miben különbözik a kliensoldali útvonalkezelés a hagyományos szerveroldali útvonalkezeléstől?
- ✅ Miért elengedhetetlen a History API az SPA megfelelő navigációjához?
- ✅ Hogyan teszik lehetővé a sablonok a dinamikus tartalmat az oldal újratöltése nélkül?
- ✅ Milyen szerepet játszik az eseménykezelés a navigáció elfogásában?

**Rendszerintegráció**: Az SPA a következőket szemlélteti:
- **Sablonkezelés**: Újrafelhasználható felhasználói felületi komponensek dinamikus tartalommal
- **Kliensoldali útvonalkezelés**: URL-kezelés szerverkérések nélkül
- **Eseményvezérelt architektúra**: A navigáció és a felhasználói műveletek kezelése
- **Böngészőintegráció**: Az előzmények és a vissza/előre gomb megfelelő támogatása
- **Teljesítményoptimalizálás**: Gyors átmenetek és kisebb szerverterhelés

**Professzionális minták**: A következőket valósítottad meg:
- **A modell és a nézet szétválasztása**: Az alkalmazáslogikától elkülönített sablonok
- **Állapotkezelés**: A megjelenített tartalommal szinkronizált URL-állapot
- **Fokozatos továbbfejlesztés**: A JavaScript kibővíti az alapvető HTML-funkciókat
- **Felhasználói élmény**: Gördülékeny, alkalmazásszerű navigáció oldalfrissítés nélkül

> � **Betekintés az architektúrába**: A navigációs rendszer komponensei
>
> **Amit építesz:**
> - **🔄 URL-kezelés**: Frissíti a böngésző címsorát az oldal újratöltése nélkül
> - **📋 Sablonrendszer**: Az aktuális útvonal alapján dinamikusan cseréli a tartalmat  
> - **📚 Előzmények integrálása**: Fenntartja a böngésző vissza/előre gombjának működését
> - **🛡Hibakezelés**: Kulturált tartalék megoldások érvénytelen vagy hiányzó útvonalak esetére
>
> **A komponensek együttműködése:**
> - **Figyeli** a navigációs eseményeket (kattintások, előzmények változásai)
> - **Frissíti** az URL-t a History API segítségével
> - **Megjeleníti** az új útvonalnak megfelelő sablont
> - **Fenntartja** a zökkenőmentes felhasználói élményt a teljes folyamat során

Alkalmazásunk következő lépése, hogy lehetővé tegyük az oldalak közötti navigációt az URL kézi módosítása nélkül. Ez két dolgot jelent:

  1. Az aktuális URL frissítését
  2. A megjelenített sablon frissítését az új URL alapján

A második részről már gondoskodtunk a `updateRoute` függvénnyel, ezért azt kell kitalálnunk, hogyan frissítsük az aktuális URL-t.

JavaScriptet kell használnunk, azon belül pedig a [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState) segítségével frissíthetjük az URL-t és hozhatunk létre új bejegyzést a böngészési előzményekben a HTML újratöltése nélkül.

> ⚠️ **Fontos megjegyzés**: Bár a HTML-horgonyelem, a [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) önmagában is használható különböző URL-ekre mutató hivatkozások létrehozására, alapértelmezés szerint a böngésző újratölti a HTML-t. Egyéni JavaScript-alapú útvonalkezelés esetén ezt a viselkedést meg kell akadályozni a preventDefault() függvény kattintási eseményen történő használatával.

### Feladat

Hozzunk létre egy új függvényt, amellyel navigálhatunk az alkalmazásban:

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**A navigációs függvény működése:**
- **Frissíti** a böngésző URL-jét az új útvonalra a következővel: `history.pushState`
- **Hozzáad** egy új bejegyzést a böngésző előzményverméhez a vissza/előre gomb megfelelő támogatásához
- **Meghívja** a `updateRoute()` függvényt a megfelelő sablon megjelenítéséhez
- **Fenntartja** az egyoldalas alkalmazás élményét az oldal újratöltése nélkül

Ez a metódus először frissíti az aktuális URL-t a megadott útvonal alapján, majd frissíti a sablont. A `window.location.origin` tulajdonság az URL gyökerét adja vissza, így egy megadott útvonalból teljes URL-t állíthatunk össze.

Most, hogy megvan ez a függvény, kezelhetjük azt a problémát, amikor egy útvonal nem egyezik egyik definiált útvonallal sem. Módosítjuk a `updateRoute` függvényt úgy, hogy egyezés hiányában az egyik meglévő útvonalat használja tartalék megoldásként.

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

**Fontos tudnivalók:**
- **Ellenőrzi** hogy létezik-e útvonalkonfiguráció az aktuális útvonalhoz
- **Átirányít** a bejelentkezési oldalra, ha érvénytelen útvonalat érnek el
- **Biztosít** egy tartalék mechanizmust, amely megakadályozza a navigáció meghibásodását
- **Gondoskodik arról** hogy a felhasználók mindig érvényes képernyőt lássanak, még hibás URL-ek esetén is

Ha nem található az útvonal, mostantól a `login` oldalra irányítjuk át a felhasználót.

Most hozzunk létre egy függvényt, amely lekéri az URL-t, amikor egy hivatkozásra kattintanak, és megakadályozza a böngésző alapértelmezett hivatkozáskezelését:

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**A kattintáskezelő működése:**
- **Megakadályozza** a böngésző alapértelmezett hivatkozáskezelését a következővel: `preventDefault()`
- **Kinyeri** a cél URL-t a kattintott hivatkozáselemből
- **Meghívja** az egyéni navigációs függvényünket az oldal újratöltése helyett
- **Fenntartja** a gördülékeny egyoldalas alkalmazás élményét

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Az onclick hozzárendelés eredménye:**
- **Összekapcsolja** az egyes hivatkozásokat az egyéni navigációs rendszerünkkel
- **Átadja** a kattintási eseményt a `onLinkClick` függvényünknek feldolgozásra
- **Lehetővé teszi** a gördülékeny navigációt az oldal újratöltése nélkül
- **Fenntartja** a megfelelő URL-struktúrát, amelyet a felhasználók könyvjelzőzhetnek vagy megoszthatnak

A [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) attribútum a `click` eseményt JavaScript-kódhoz köti, itt a `navigate()` függvény meghívásához.

Próbálj ezekre a hivatkozásokra kattintani: most már navigálhatsz az alkalmazás különböző képernyői között.

✅ A `history.pushState` metódus a HTML5 szabvány része, és [minden modern böngészőben](https://caniuse.com/?search=pushState)meg van valósítva. Ha régebbi böngészőkhöz készítesz webalkalmazást, ehelyett az API helyett egy másik megoldást is használhatsz: egy [kettőskeresztet (`#`)](https://en.wikipedia.org/wiki/URI_fragment) az útvonal elé téve olyan útvonalkezelést valósíthatsz meg, amely a szokásos horgonynavigációval működik, és nem tölti újra az oldalt, mivel eredetileg oldalon belüli hivatkozások létrehozására szolgált.

## A vissza és előre gomb működésének biztosítása

A vissza és előre gomb alapvető része a webböngészésnek, hasonlóan ahhoz, ahogy a NASA küldetésirányítói áttekinthetik a korábbi rendszerállapotokat az űrmissziók során. A felhasználók elvárják, hogy ezek a gombok működjenek, és ha nem működnek, az rontja a megszokott böngészési élményt.

Egyoldalas alkalmazásunknak további beállításokra van szüksége ennek támogatásához. A böngésző előzményvermet tart fenn (amelyhez már adtunk hozzá bejegyzéseket a következővel: `history.pushState`)de amikor a felhasználók ezek között navigálnak, az alkalmazásunknak reagálnia kell, és ennek megfelelően frissítenie kell a megjelenített tartalmat.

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

**Az együttműködés fő pontjai:**
- **Felhasználói műveletek** kattintásokkal vagy a böngésző gombjaival navigációt indítanak
- **Az alkalmazás elfogja** a hivatkozásokra történő kattintásokat az oldal újratöltésének megakadályozására
- **History API** kezeli az URL változásait és a böngésző előzményvermét
- **Sablonok** biztosítják az egyes képernyők tartalmi struktúráját
- **Eseményfigyelők** biztosítják, hogy az alkalmazás minden navigációtípusra reagáljon

A `history.pushState` használata új bejegyzéseket hoz létre a böngésző navigációs előzményeiben. Ezt ellenőrizheted, ha lenyomva tartod a böngésző *vissza gombját* ekkor valami hasonlónak kell megjelennie:

![Képernyőkép a navigációs előzményekről](../../../../translated_images/hu/history.7fdabbafa521e064.webp)

Ha néhányszor a vissza gombra kattintasz, láthatod, hogy az aktuális URL változik és az előzmények frissülnek, de továbbra is ugyanaz a sablon jelenik meg.

Ennek az az oka, hogy az alkalmazás nem tudja, hogy meg kell hívnia a `updateRoute()` függvényt minden alkalommal, amikor az előzmények megváltoznak. Ha megnézed a [`history.pushState` dokumentációját](https://developer.mozilla.org/docs/Web/API/History/pushState)láthatod, hogy ha az állapot megváltozik – vagyis másik URL-re léptünk –, akkor a [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) esemény aktiválódik. Ezt fogjuk használni a probléma megoldására.

### Feladat

Annak érdekében, hogy a megjelenített sablon frissüljön, amikor a böngésző előzményei megváltoznak, hozzárendelünk egy új függvényt, amely meghívja a `updateRoute()`függvényt. Ezt a `app.js` fájlunk végén tesszük meg:

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Az előzmények integrációjának működése:**
- **Figyeli** a `popstate` eseményeket, amelyek akkor következnek be, amikor a felhasználók a böngésző gombjaival navigálnak
- **Használ** egy nyílfüggvényt a tömör eseménykezelő szintaxishoz
- **Meghívja** `updateRoute()` automatikusan, valahányszor az előzmények állapota megváltozik
- **Inicializálja** az alkalmazást a `updateRoute()` meghívásával az oldal első betöltésekor
- **Biztosítja** hogy a megfelelő sablon jelenjen meg, függetlenül attól, hogyan navigálnak a felhasználók

> 💡 **Profi tipp**: Itt a tömörség kedvéért egy [nyílfüggvényt](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) használtunk a `popstate` eseménykezelő deklarálására, de egy hagyományos függvény ugyanúgy működne.

Íme egy ismétlő videó a nyílfüggvényekről:

[![Nyílfüggvények](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Arrow Functions")

> 🎥 Kattints a fenti képre a nyílfüggvényekről szóló videó megtekintéséhez.

Most próbáld ki a böngésző vissza és előre gombját, és ellenőrizd, hogy ezúttal helyesen frissül-e a megjelenített útvonal.

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Teszteld a banki alkalmazás navigációját a böngésző vissza/előre gombjaival
- [ ] Próbálj meg különböző URL-eket kézzel beírni a címsorba az útvonalkezelés teszteléséhez
- [ ] Nyisd meg a böngésző DevTools eszközeit, és vizsgáld meg, hogyan klónozódnak a sablonok a DOM-ba
- [ ] Kísérletezz console.log utasítások hozzáadásával az útvonalkezelés folyamatának követéséhez

### 🎯 **Amit ebben az órában elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és értsd meg az SPA-architektúra alapfogalmait
- [ ] Adj hozzá CSS-stílusokat, hogy banki alkalmazásod sablonjai professzionálisan nézzenek ki
- [ ] Valósítsd meg a 404-es hibaoldal kihívását megfelelő hibakezeléssel
- [ ] Készítsd el a közreműködőket bemutató oldal kihívását további útvonalkezelési funkciókkal
- [ ] Adj hozzá betöltési állapotokat és átmeneteket a sablonváltásokhoz

### 📅 **Egyhetes SPA-fejlesztési tanulási utad**
- [ ] Készítsd el a teljes banki alkalmazást űrlapokkal, adatkezeléssel és adattartóssággal
- [ ] Adj hozzá fejlett útvonalkezelési funkciókat, például útvonalparamétereket és beágyazott útvonalakat
- [ ] Valósíts meg navigációs védelmet és hitelesítésen alapuló útvonalkezelést
- [ ] Hozz létre újrafelhasználható sablonkomponenseket és egy komponenskönyvtárat
- [ ] Adj hozzá animációkat és átmeneteket a gördülékenyebb felhasználói élményért
- [ ] Telepítsd az SPA-t egy tárhelyszolgáltató platformra, és állítsd be megfelelően az útvonalkezelést

### 🌟 **Egy hónap alatt a frontendarchitektúra mesterszintjére**
- [ ] Építs összetett SPA-kat modern keretrendszerekkel, például React, Vue vagy Angular használatával
- [ ] Tanulj meg fejlett állapotkezelési mintákat és könyvtárakat
- [ ] Sajátítsd el az SPA-fejlesztéshez használt buildeszközöket és fejlesztési munkafolyamatokat
- [ ] Valósíts meg progresszív webalkalmazás-funkciókat és offline működést
- [ ] Tanulmányozd a nagyméretű SPA-k teljesítményoptimalizálási technikáit
- [ ] Vegyél részt nyílt forráskódú SPA-projektekben, és oszd meg a tudásodat

## 🎯 Az egyoldalas alkalmazások elsajátításának ütemterve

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

### 🛠️ Az SPA-fejlesztési eszköztárad összefoglalása

A lecke elvégzésével a következőket sajátítottad el:
- **Sablonarchitektúra**: Újrafelhasználható HTML-komponensek dinamikus tartalommegjelenítéssel
- **Kliensoldali útvonalkezelés**: URL-kezelés és navigáció az oldal újratöltése nélkül
- **Böngészőintegráció**: A History API használata és a vissza/előre gomb támogatása
- **Eseményvezérelt rendszerek**: Navigáció és felhasználói interakciók kezelése
- **DOM-manipuláció**: Sablonok klónozása, tartalomváltás és elemkezelés
- **Hibakezelés**: Kulturált tartalék megoldások érvénytelen útvonalak és hiányzó tartalom esetére
- **Teljesítményminták**: Hatékony tartalombetöltési és megjelenítési stratégiák

**Valós alkalmazási területek**: SPA-fejlesztési készségeidet közvetlenül alkalmazhatod a következő területeken:
- **Modern webalkalmazások**: Fejlesztés React, Vue, Angular és más keretrendszerek használatával
- **Progresszív webalkalmazások**: Offline működésre képes, alkalmazásszerű élményt nyújtó alkalmazások
- **Vállalati vezérlőpultok**: Összetett üzleti alkalmazások több nézettel
- **E-kereskedelmi platformok**: Termékkatalógusok, bevásárlókosarak és fizetési folyamatok
- **Tartalomkezelés**: Dinamikus tartalom létrehozására és szerkesztésére szolgáló felületek
- **Mobilfejlesztés**: Webes technológiákat használó hibrid alkalmazások

**Megszerzett szakmai készségek**: Most már képes vagy:
- **Megtervezni** az egyoldalas alkalmazások architektúráját a szempontok megfelelő szétválasztásával
- **Megvalósítani** az alkalmazás összetettségével együtt skálázható kliensoldali útválasztási rendszereket
- **Hibakeresést végezni** összetett navigációs folyamatokban a böngésző fejlesztői eszközeivel
- **Optimalizálni** az alkalmazások teljesítményét a sablonok hatékony kezelésével
- **Megtervezni** a természetesnek ható és reszponzív felhasználói élményt

**Elsajátított frontendfejlesztési fogalmak**:
- **Komponensarchitektúra**: Újrafelhasználható felhasználói felületi minták és sablonrendszerek
- **Állapotszinkronizálás**: URL-állapotkezelés és böngészőelőzmények
- **Eseményvezérelt programozás**: A felhasználói interakciók kezelése és a navigáció
- **Teljesítményoptimalizálás**: Hatékony DOM-manipuláció és tartalombetöltés
- **Felhasználóiélmény-tervezés**: Folyamatos átmenetek és intuitív navigáció

**Következő szint**: Készen állsz a modern frontend-keretrendszerek felfedezésére, a haladó állapotkezelés elsajátítására vagy összetett vállalati alkalmazások készítésére!

🌟 **Teljesítmény feloldva**: Modern webes architektúramintákkal professzionális alapokat teremtettél egy egyoldalas alkalmazáshoz!

---

## GitHub Copilot Agent kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Bővítsd a banki alkalmazást hibakezelés és egy érvénytelen útvonalakhoz tartozó 404-es oldalsablon megvalósításával, javítva ezzel a felhasználói élményt a nem létező oldalakra történő navigálás során.

**Utasítás:** Hozz létre egy új HTML-sablont "not-found" azonosítóval, amely stílusos, felhasználóbarát 404-es hibaoldalt jelenít meg. Ezután módosítsd a JavaScript útválasztási logikáját úgy, hogy érvénytelen URL-ekre történő navigáláskor ez a sablon jelenjen meg, és adj hozzá egy „Ugrás a kezdőlapra” gombot, amely visszanavigál a bejelentkezési oldalra.

Itt tudhatsz meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode).

## 🚀 Kihívás

Adj hozzá egy új sablont és útvonalat egy harmadik oldalhoz, amely az alkalmazás készítőit sorolja fel.

**A kihívás céljai:**
- **Hozz létre** egy új HTML-sablont megfelelő tartalmi struktúrával
- **Add hozzá** az új útvonalat az útvonalakat tartalmazó konfigurációs objektumhoz
- **Helyezz el** navigációs hivatkozásokat a készítőket felsoroló oldalra és onnan vissza
- **Teszteld**, hogy minden navigáció megfelelően működik-e a böngészőelőzményekkel

## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/42)

## Áttekintés és önálló tanulás

Az útválasztás a webfejlesztés meglepően bonyolult részei közé tartozik, különösen mivel a web az oldalfrissítési viselkedéstől az egyoldalas alkalmazások oldalfrissítései felé mozdul el. Olvass egy kicsit arról, [hogyan kezeli az Azure Static Web App szolgáltatás](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) az útválasztást. El tudod magyarázni, miért van szükség az abban a dokumentumban ismertetett döntések némelyikére?

**További tanulási források:**
- **Fedezd fel**, hogyan valósítják meg a népszerű keretrendszerek, például a React Router és a Vue Router a kliensoldali útválasztást
- **Járj utána**, miben különbözik a hash-alapú útválasztás az előzmény API-t használó útválasztástól
- **Ismerd meg** a szerveroldali renderelést (SSR), és azt, hogyan befolyásolja az útválasztási stratégiákat
- **Vizsgáld meg**, hogyan kezelik a progresszív webalkalmazások (PWA-k) az útválasztást és a navigációt

## Feladat

[Az útválasztás továbbfejlesztése](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->