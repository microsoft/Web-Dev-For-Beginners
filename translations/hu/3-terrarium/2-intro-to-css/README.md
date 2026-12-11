# Terráriumprojekt, 2. rész: Bevezetés a CSS-be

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

![Bevezetés a CSS-be](../../../../translated_images/hu/webdev101-css.3f7af5991bf53a20.webp)
> A vázlatot készítette: [Tomomi Imura](https://twitter.com/girlie_mac)

Emlékszel, milyen egyszerűen nézett ki a HTML-terráriumod? A CSS segítségével ezt az egyszerű szerkezetet látványos megjelenéssé alakítjuk.

Ha a HTML egy ház vázának felépítéséhez hasonlítható, akkor a CSS minden, amitől az otthonná válik: a falak színe, a bútorok elrendezése, a világítás és a helyiségek kapcsolata. Gondolj arra, hogy a versailles-i palota is egyszerű vadászkastélyként indult, de a gondos díszítés és elrendezés a világ egyik legpompásabb épületévé változtatta.

Ma a terráriumodat működőképesből igényesen kidolgozottá alakítjuk. Megtanulod, hogyan helyezd el pontosan az elemeket, hogyan igazítsd az elrendezést a különböző képernyőméretekhez, és hogyan teremts vonzó megjelenést, amely érdekessé teszi a weboldalakat.

A lecke végére látni fogod, mennyit javíthat a projekteden a tudatos CSS-formázás. Adjunk stílust a terráriumodnak!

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

## Lecke előtti kvíz

[Lecke előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/17)

## Ismerkedés a CSS-sel

A CSS-t gyakran csak a „dolgok szépítésének” tartják, pedig ennél sokkal szélesebb körű szerepe van. A CSS használata olyan, mintha egy film rendezője lennél: nemcsak azt irányítod, hogyan néznek ki a dolgok, hanem azt is, hogyan mozognak, reagálnak az interakciókra és alkalmazkodnak a különböző helyzetekhez.

A modern CSS rendkívül sokoldalú. Írhatsz olyan kódot, amely automatikusan telefonokhoz, táblagépekhez és asztali számítógépekhez igazítja az elrendezést. Készíthetsz gördülékeny animációkat, amelyek a megfelelő helyre irányítják a felhasználók figyelmét. Ha minden együttműködik, az eredmény igen látványos lehet.

> 💡 **Profi tipp**: A CSS folyamatosan fejlődik, és új funkciókkal, lehetőségekkel bővül. Mindig ellenőrizd a [CanIUse.com](https://caniuse.com) oldalon az újabb CSS-funkciók böngészőtámogatását, mielőtt éles projektekben használnád őket.

**Ezt fogjuk megvalósítani ebben a leckében:**
- **Elkészítjük** a terrárium teljes vizuális kialakítását modern CSS-technikákkal
- **Megismerjük** az olyan alapfogalmakat, mint a kaszkád, az öröklődés és a CSS-szelektorok
- **Megvalósítjuk** a reszponzív pozicionálási és elrendezési stratégiákat
- **Felépítjük** a terrárium tárolóját CSS-alakzatokkal és formázással

### Előfeltétel

A korábbi leckében el kellett készítened a terrárium HTML-szerkezetét, hogy készen álljon a formázásra.

> 📺 **Videós forrás**: Nézd meg ezt a hasznos oktatóvideót
>
> [![CSS-alapok oktatóvideó](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### A CSS-fájl beállítása

Mielőtt elkezdhetnénk a formázást, össze kell kapcsolnunk a CSS-t a HTML-lel. Ez a kapcsolat megmondja a böngészőnek, hol találja a terrárium formázási utasításait.

A terrárium mappájában hozz létre egy új fájlt ezen a néven: `style.css`, majd hivatkozz rá a HTML-dokumentum `<head>` szakaszában:

```html
<link rel="stylesheet" href="./style.css" />
```

**Ezt teszi a kód:**
- **Kapcsolatot hoz létre** a HTML- és a CSS-fájlod között
- **Utasítja** a böngészőt, hogy töltse be és alkalmazza az ebből a fájlból származó stílusokat: `style.css`
- **Használja** ezt az attribútumot: `rel="stylesheet"` annak megadására, hogy ez egy CSS-fájl
- **Hivatkozik** a fájl elérési útjára ezzel: `href="./style.css"`

## A CSS-kaszkád megértése

Gondolkodtál már azon, miért nevezik a CSS-t „kaszkádoló” stíluslapoknak? A stílusok vízesésszerűen érvényesülnek, és néha ütköznek egymással.

Gondolj a katonai parancsnoki struktúrákra: egy általános parancs előírhatja, hogy „minden katona zöldet viseljen”, de az egységednek szóló konkrét parancs szerint „az ünnepségen kék díszegyenruhát kell viselni”. A pontosabb utasítás élvez elsőbbséget. A CSS hasonló logikát követ, és ennek a hierarchiának a megértése sokkal könnyebbé teszi a hibakeresést.

### Kísérletezés a kaszkád prioritásával

Nézzük meg működés közben a kaszkádot egy stílusütközés létrehozásával. Először adj hozzá egy inline stílust ehhez a címkéhez: `<h1>` a következőképpen:

```html
<h1 style="color: red">My Terrarium</h1>
```

**Mit tesz ez a kód:**
- **Alkalmazza** a piros színt közvetlenül ezen az elemen: `<h1>` inline formázás használatával
- **Használja** ezt az attribútumot: `style` a CSS közvetlen HTML-be ágyazására
- **Létrehozza** a legmagasabb prioritású stílusszabályt ehhez az elemhez

Ezután add hozzá ezt a szabályt a következő fájlhoz: `style.css` a következőképpen:

```css
h1 {
  color: blue;
}
```

**A fentiekben a következőket tettük:**
- **Meghatároztunk** egy CSS-szabályt, amely az összes ilyen elemet célozza: `<h1>` az oldalon
- **Beállítottuk** a szöveg színét kékre egy külső stíluslap segítségével
- **Létrehoztunk** egy, az inline stílusoknál alacsonyabb prioritású szabályt

✅ **Tudásellenőrzés**: Melyik szín jelenik meg a webalkalmazásodban? Miért ez a szín érvényesül? Tudsz olyan helyzeteket elképzelni, amikor felül szeretnéd írni a stílusokat?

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

> 💡 **CSS-prioritási sorrend (a legmagasabbtól a legalacsonyabbig):**
> 1. **Inline stílusok** (style attribútum)
> 2. **ID-k** (#myId)
> 3. **Osztályok** (.myClass) és attribútumok
> 4. **Elemszelektorok** (h1, div, p)
> 5. **Böngésző alapértelmezései**

## A CSS-öröklődés működés közben

A CSS-öröklődés a genetikához hasonlóan működik: az elemek bizonyos tulajdonságokat örökölnek a szülőelemüktől. Ha beállítod a betűcsaládot a body elemen, a benne lévő összes szöveg automatikusan ugyanazt a betűtípust használja. Ez hasonló ahhoz, ahogyan a Habsburg család jellegzetes állvonala nemzedékeken át megjelent anélkül, hogy minden egyes személynél külön meg kellett volna határozni.

Nem minden öröklődik azonban. A szövegstílusok, például a betűtípusok és a színek öröklődnek, de az elrendezési tulajdonságok, például a margók és a szegélyek nem. Ahogyan a gyerekek is örökölhetnek fizikai vonásokat, de a szüleik öltözködési ízlését nem feltétlenül.

### A betűtípus öröklődésének megfigyelése

Nézzük meg az öröklődést működés közben: állítsunk be egy betűcsaládot ezen az elemen: `<body>` a következőképpen:

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Nézzük meg részletesen, mi történik:**
- **Beállítja** az egész oldal betűcsaládját ennek az elemnek a célzásával: `<body>` az oldalon
- **Használ** egy tartalék lehetőségeket is tartalmazó betűtípuslistát a jobb böngészőkompatibilitás érdekében
- **Alkalmaz** modern rendszerbetűtípusokat, amelyek különböző operációs rendszereken is jól néznek ki
- **Biztosítja** hogy minden gyermekelem örökölje ezt a betűtípust, hacsak azt külön felül nem írjuk

Nyisd meg a böngésző fejlesztői eszközeit (F12), lépj az Elements fülre, és vizsgáld meg ezt az elemet: `<h1>` Látni fogod, hogy a betűcsaládot a body elemtől örökli:

![örökölt betűtípus](../../../../translated_images/hu/1.cc07a5cbe114ad1d.webp)

✅ **Kísérletezz**: Próbálj meg más örökölhető tulajdonságokat is beállítani ezen az elemen: `<body>` például ezeket: `color`, `line-height`, vagy `text-align`. Mi történik a címsorral és a többi elemmel?

> 📝 **Örökölhető tulajdonságok többek között**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Nem örökölhető tulajdonságok többek között**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Tanulási ellenőrzőpont**
**A CSS-alapok megértése**: Mielőtt a szelektorokra térnél, győződj meg róla, hogy képes vagy:
- ✅ Elmagyarázni a kaszkád és az öröklődés közötti különbséget
- ✅ Megjósolni, melyik stílus érvényesül specificitási ütközés esetén
- ✅ Azonosítani, mely tulajdonságok öröklődnek a szülőelemektől
- ✅ Megfelelően összekapcsolni a CSS-fájlokat a HTML-lel

**Gyors teszt**: Ha ezekkel a stílusokkal rendelkezel, milyen színű lesz egy `<h1>` elem, amely ebben található: `<div class="special">` ?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Válasz: piros (az elemszelektor közvetlenül a h1 elemet célozza)*

## A CSS-szelektorok elsajátítása

A CSS-szelektorokkal meghatározott elemeket célozhatsz meg formázás céljából. Úgy működnek, mint a pontos útbaigazítás: ahelyett, hogy azt mondanád, „a ház”, mondhatod azt, hogy „a kék ház a piros ajtóval a Maple Streeten”.

A CSS többféle lehetőséget kínál a pontos célzásra, és a megfelelő szelektor kiválasztása olyan, mint a feladathoz illő eszköz kiválasztása. Néha a környék minden ajtaját formázni kell, máskor csak egyetlen konkrét ajtót.

### Elemszelektorok (Címkék)

Az elemszelektorok a címkenevük alapján célozzák meg a HTML-elemeket. Tökéletesek az oldal széles körében érvényes alapstílusok beállításához:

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

**A stílusok értelmezése:**
- **Beállít** egységes tipográfiát az egész oldalon ezzel a szelektorral: `body` az oldal egészére
- **Eltávolítja** az alapértelmezett böngészőmargókat és belső térközöket a jobb szabályozhatóság érdekében
- **Formázza** az összes címsorelemet színnel, igazítással és térközökkel
- **Használ** `rem` mértékegységeket a méretezhető és akadálymentes betűméretezéshez

Bár az elemszelektorok jól használhatók általános formázásra, az egyes komponensek, például a terrárium növényeinek formázásához pontosabb szelektorokra lesz szükséged.

### ID-szelektorok egyedi elemekhez

Az ID-szelektorok ezt a jelet használják: `#` és azokat az elemeket célozzák, amelyek meghatározott `id` attribútumokkal rendelkeznek. Mivel az ID-knek egyedinek kell lenniük az oldalon, tökéletesek az egyedi, különleges elemek, például a bal és jobb oldali növénytárolók formázásához.

Készítsük el a terrárium oldalsó tárolóinak formázását, amelyekbe a növények kerülnek:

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

**Ezt valósítja meg a kód:**
- **Elhelyezi** a tárolókat a bal és jobb szélen ezzel a pozicionálással: `absolute` az elrendezésben
- **Használ** `vh` (a nézetablak magassága) mértékegységeket a képernyőmérethez igazodó reszponzív magassághoz
- **Alkalmazza** `box-sizing: border-box` hogy a belső térköz beleszámítson a teljes szélességbe
- **Eltávolítja** a szükségtelen `px` mértékegységeket a nulla értékek mellől a tisztább kód érdekében
- **Beállít** egy visszafogott háttérszínt, amely kellemesebb a szemnek, mint a rideg szürke

✅ **Kódminőségi kihívás**: Figyeld meg, hogy ez a CSS megsérti a DRY (ne ismételd magad) elvet. Át tudod alakítani úgy, hogy ID-t és osztályt is használjon?

**Továbbfejlesztett megközelítés:**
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

### Osztályszelektorok újrafelhasználható stílusokhoz

Az osztályszelektorok ezt a jelet használják: `.` és tökéletesek, ha ugyanazokat a stílusokat több elemre szeretnéd alkalmazni. Az ID-kkel ellentétben az osztályok többször is felhasználhatók a HTML-ben, így ideálisak egységes formázási mintákhoz.

A terráriumunkban minden növény hasonló formázást igényel, de egyedi pozicionálásra is szüksége van. Osztályokat használunk a közös stílusokhoz, és ID-ket az egyedi pozicionáláshoz.

**Íme az egyes növények HTML-szerkezete:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**A legfontosabb elemek magyarázata:**
- **Használja** `class="plant-holder"` az összes növény tárolójának egységes formázásához
- **Alkalmazza** `class="plant"` a képek közös formázásához és viselkedéséhez
- **Tartalmaz** egyedi `id="plant1"` értéket az egyéni pozicionáláshoz és a JavaScript-interakcióhoz
- **Biztosít** leíró alt szöveget a képernyőolvasókat használók számára

Most add hozzá ezeket a stílusokat a következő fájlhoz: `style.css` a következőképpen:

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

**A stílusok részletesen:**
- **Létrehoz** egy relatív pozicionálást a növénytartóhoz, hogy pozicionálási kontextust biztosítson
- **Beállítja** minden növénytartó magasságát 13%-ra, így az összes növény függőlegesen, görgetés nélkül elfér
- **Eltolja** a tartókat kissé balra, hogy a növények jobban középre kerüljenek a tárolóikban
- **Lehetővé teszi** a növények reszponzív méretezését ezekkel a tulajdonságokkal: `max-width` és `max-height` a formázás során
- **Használja** `z-index` a növények terrárium többi eleme fölé rétegezéséhez
- **Hozzáad** egy visszafogott rámutatási effektust CSS-átmenetekkel a jobb felhasználói interakció érdekében

✅ **Kritikus gondolkodás**: Miért van szükségünk erre: `.plant-holder` és erre: `.plant` szelektorként? Mi történne, ha csak az egyiket próbálnánk használni?

> 💡 **Tervezési minta**: A tároló (`.plant-holder`) szabályozza az elrendezést és a pozicionálást, míg a tartalom (`.plant`) a megjelenést és a méretezést szabályozza. Ez a szétválasztás karbantarthatóbbá és rugalmasabbá teszi a kódot.

## A CSS-pozicionálás megértése

A CSS-pozicionálás olyan, mint egy színdarab színpadi rendezése: te határozod meg, hol állnak a szereplők és hogyan mozognak a színpadon. Egyes szereplők a szokásos rendet követik, míg másoknak a drámai hatás érdekében meghatározott helyre kell állniuk.

Ha megérted a pozicionálást, sok elrendezési feladat kezelhetővé válik. Olyan navigációs sávra van szükséged, amely görgetés közben is fent marad? Ezt a pozicionálás kezeli. Egy adott helyen megjelenő buboréksúgót szeretnél? Ez is pozicionálás.

### Az öt pozícióérték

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

| Pozícióérték | Viselkedés | Felhasználási eset |
|----------------|----------|----------|
| `static` | Alapértelmezett folyam, figyelmen kívül hagyja: top/left/right/bottom | Normál dokumentumelrendezés |
| `relative` | A normál helyzetéhez képest pozicionált | Kisebb igazítások, pozicionálási kontextus létrehozása |
| `absolute` | A legközelebbi pozicionált őselemhez képest pozicionált | Pontos elhelyezés, átfedések |
| `fixed` | A nézetablakhoz képest pozicionált | Navigációs sávok, lebegő elemek |
| `sticky` | Görgetéstől függően vált a relatív és a rögzített pozicionálás között | Görgetéskor megtapadó fejlécek |

### Pozicionálás a terráriumunkban

A terráriumunk a pozicionálási típusok tudatos kombinációjával hozza létre a kívánt elrendezést:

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

**A pozicionálási stratégia megértése:**
- **Abszolút pozicionált tárolók** kikerülnek a dokumentum normál folyamából, és a képernyő széleihez rögzülnek
- **Relatívan pozicionált növénytartók** pozicionálási kontextust hoznak létre, miközben a dokumentum folyamában maradnak
- **Az abszolút pozicionálású növények** pontosan elhelyezhetők a relatív konténereiken belül
- **Ez a kombináció** lehetővé teszi, hogy a növények függőlegesen egymásra kerüljenek, miközben külön-külön pozicionálhatók

> 🎯 **Miért fontos ez?**: Az `plant` elemeket abszolút pozicionálással kell elhelyezni ahhoz, hogy a következő leckében húzhatóvá váljanak. Az abszolút pozicionálás kiveszi őket a normál elrendezési folyamból, így lehetővé teszi a fogd és vidd műveleteket.

✅ **Kísérletezés**: Próbáld megváltoztatni a pozicionálási értékeket, és figyeld meg az eredményt:
- Mi történik, ha megváltoztatod `.container` erről `absolute` erre `relative`?
- Hogyan változik az elrendezés, ha `.plant-holder` az `absolute` helyett használja `relative`?
- Mi történik, ha átváltasz `.plant` a `relative` pozicionálásra?

### 🔄 **Pedagógiai ellenőrzőpont**
**A CSS-pozicionálás elsajátítása**: Állj meg egy pillanatra, és ellenőrizd, hogy érted-e a tanultakat:
- ✅ El tudod magyarázni, miért van szükségük a növényeknek abszolút pozicionálásra a fogd és vidd műveletekhez?
- ✅ Érted, hogyan teremtenek a relatív konténerek pozicionálási kontextust?
- ✅ Miért abszolút pozicionálásúak az oldalsó konténerek?
- ✅ Mi történne, ha teljesen eltávolítanád a position deklarációkat?

**Kapcsolat a való világgal**: Gondolj arra, hogyan tükrözi a CSS-pozicionálás a való világ elrendezéseit:
- **Statikus**: Könyvek a polcon (természetes sorrend)
- **Relatív**: Egy könyv kicsit arrébb tolása, miközben a helye megmarad
- **Abszolút**: Könyvjelző elhelyezése egy pontos oldalszámnál
- **Rögzített**: Egy öntapadós jegyzet, amely lapozás közben is látható marad

## A terrárium felépítése CSS-sel

Most egy üvegedényt készítünk kizárólag CSS-sel – nincs szükség képekre vagy grafikai szoftverre.

A valósághű üveg, árnyékok és mélységhatások létrehozása pozicionálással és átlátszósággal jól szemlélteti a CSS vizuális lehetőségeit. Ez a technika arra emlékeztet, ahogyan a Bauhaus mozgalom építészei egyszerű geometriai formákkal hoztak létre összetett, gyönyörű építményeket. Ha megérted ezeket az alapelveket, számos webdizájn mögött felismered majd a CSS-es technikákat.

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

### Az üvegedény elemeinek létrehozása

Építsük fel a terráriumot darabról darabra. Minden rész abszolút pozicionálást és százalékos méretezést használ az adaptív megjelenítéshez:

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

**A terrárium felépítésének megértése:**
- **Százalékos** méreteket használ, hogy minden képernyőmérethez alkalmazkodva méreteződjön
- **Abszolút módon pozicionálja** az elemeket, hogy pontosan egymásra rétegezze és igazítsa őket
- **Alkalmaz** különböző átlátszatlansági értékeket az üveg átlátszóságának hatásához
- **Megvalósítja** `z-index` a rétegzést, így a növények az üvegben jelennek meg
- **Hozzáad** finom box-shadow árnyékot és kifinomult border-radius értéket a valósághűbb megjelenésért

### Adaptív dizájn százalékokkal

Figyeld meg, hogy minden méretezés százalékokat használ rögzített pixelértékek helyett:

**Miért fontos ez?:**
- **Biztosítja,** hogy a terrárium bármilyen képernyőméreten arányosan méreteződjön
- **Megőrzi** az edény elemei közötti vizuális arányokat
- **Lehetővé teszi** az egységes felhasználói élményt a mobiltelefonoktól a nagy asztali monitorokig
- **Lehetővé teszi,** hogy a dizájn a vizuális elrendezés felborulása nélkül alkalmazkodjon

### CSS-mértékegységek a gyakorlatban

A `rem` mértékegységeket a border-radius értékéhez használjuk, amelyek a gyökér betűméretéhez viszonyítva skálázódnak. Így akadálymentesebb dizájnokat készíthetünk, amelyek figyelembe veszik a felhasználók betűméret-beállításait. További információ: [relatív CSS-mértékegységek](https://www.w3.org/TR/css-values-3/#font-relative-lengths) a hivatalos specifikációban.

✅ **Vizuális kísérletezés**: Próbáld módosítani ezeket az értékeket, és figyeld meg a hatásukat:
- Módosítsd az edény átlátszatlanságát 0.5-ről 0.8-ra – hogyan változik ettől az üveg megjelenése?
- Módosítsd a föld színét erről `#3a241d` erre `#8B4513` – milyen vizuális hatása van ennek?
- Módosítsd a föld `z-index` értékét 2-re – mi történik a rétegzéssel?

### 🔄 **Pedagógiai ellenőrzőpont**
**A CSS vizuális kialakításának megértése**: Ellenőrizd, mennyire érted a CSS vizuális lehetőségeit:
- ✅ Hogyan teszik lehetővé a százalékos méretek az adaptív dizájnt?
- ✅ Miért hoz létre az átlátszatlanság üveghatást?
- ✅ Milyen szerepe van a z-indexnek az elemek rétegzésében?
- ✅ Hogyan alakítják ki a border-radius értékek az edény formáját?

**Tervezési alapelv**: Figyeld meg, hogyan építünk összetett látványelemeket egyszerű formákból:
1. **Téglalapok** → **Lekerekített téglalapok** → **Az edény elemei**
2. **Egyszínű felületek** → **Átlátszatlanság** → **Üveghatás**
3. **Önálló elemek** → **Réteges kompozíció** → **Térhatású megjelenés**

---

## GitHub Copilot Agent-kihívás 🚀

Az alábbi kihívás teljesítéséhez használd az Agent módot:

**Leírás:** Készíts CSS-animációt, amely finoman előre-hátra ringatja a terrárium növényeit, a természetes szellőt utánozva. Ezzel gyakorolhatod a CSS-animációkat, a transzformációkat és a keyframe-eket, miközben látványosabbá teszed a terráriumot.

**Utasítás:** Adj hozzá CSS keyframe-animációkat, hogy a terrárium növényei finoman jobbra-balra ringatózzanak. Készíts olyan ringatózó animációt, amely kissé elforgatja az egyes növényeket (2-3 fokkal) jobbra és balra, 3-4 másodperces időtartammal, majd alkalmazd a `.plant` osztályra. Ügyelj rá, hogy az animáció végtelen ciklusban ismétlődjön, és természetes mozgást eredményező easing függvényt használjon.

Tudj meg többet az [Agent módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás: Üvegtükröződések hozzáadása

Készen állsz arra, hogy valósághű üvegtükröződésekkel dobd fel a terráriumot? Ezzel a technikával mélységet és élethűséget adhatsz a dizájnnak.

Finom csillanásokat készítesz, amelyek azt utánozzák, ahogyan a fény visszaverődik az üvegfelületekről. Ez a megközelítés ahhoz hasonlít, ahogyan a reneszánsz festők, például Jan van Eyck, a fény és a tükröződés segítségével háromdimenziósnak ábrázolták az üveget. Íme, milyen eredményre törekszünk:

![elkészült terrárium](../../../../translated_images/hu/terrarium-final.2f07047ffc597d0a.webp)

**A kihívás:**
- **Hozz létre** finom, fehér vagy világos színű ovális formákat az üvegtükröződésekhez
- **Helyezd el** őket stratégiai pontokon az edény bal oldalán
- **Alkalmazz** megfelelő átlátszatlanságot és elmosási effektusokat a valósághű fényvisszaverődésért
- **Használj** `border-radius` eszközt, hogy organikus, buborékszerű formákat hozz létre
- **Kísérletezz** színátmenetekkel vagy box-shadow árnyékokkal a még valósághűbb hatásért

## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/18)

## Bővítsd CSS-ismereteidet

A CSS elsőre bonyolultnak tűnhet, de ezeknek az alapfogalmaknak a megértése szilárd alapot ad a haladóbb technikák elsajátításához.

**A következő CSS-témák, amelyeket érdemes megtanulnod:**
- **Flexbox** – leegyszerűsíti az elemek igazítását és elosztását
- **CSS Grid** – hatékony eszközöket kínál összetett elrendezések létrehozásához
- **CSS-változók** – csökkentik az ismétlődést és megkönnyítik a karbantartást
- **Adaptív dizájn** – biztosítja, hogy a webhelyek különböző képernyőméreteken is jól működjenek

### Interaktív tanulási források

Gyakorold ezeket a fogalmakat szórakoztató, gyakorlatias játékokkal:
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) – Sajátítsd el a Flexboxot szórakoztató kihívásokkal
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) – Tanuld meg a CSS Grid használatát virtuális répák termesztésével
- 🎯 [CSS Battle](https://cssbattle.dev/) – Tedd próbára CSS-tudásodat programozási kihívásokkal

### További tanulási lehetőségek

A CSS alapjainak átfogó elsajátításához végezd el ezt a Microsoft Learn-modult: [HTML-alkalmazásod stílusozása CSS-sel](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a DevTools eszközt, és vizsgáld meg bármelyik webhely CSS-stílusait az Elements panelen
- [ ] Hozz létre egy egyszerű CSS-fájlt, és csatold egy HTML-oldalhoz
- [ ] Próbáld meg többféleképpen módosítani a színeket: hexadecimális, RGB- és névvel megadott értékekkel
- [ ] Gyakorold a dobozmodellt úgy, hogy paddinget és margót adsz egy div elemhez

### 🎯 **Amit egy óra alatt elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és ismételd át a CSS alapjait
- [ ] Stílusozd HTML-oldaladat betűtípusokkal, színekkel és térközökkel
- [ ] Készíts egyszerű elrendezést Flexbox vagy Grid használatával
- [ ] Kísérletezz CSS-átmenetekkel, hogy sima animációs hatásokat érj el
- [ ] Gyakorold az adaptív dizájnt médiakifejezésekkel

### 📅 **Egyhetes CSS-kalandod**
- [ ] Készítsd el kreatívan a terrárium stílusozási feladatát
- [ ] Sajátítsd el a CSS Gridet egy fotógaléria-elrendezés létrehozásával
- [ ] Tanuld meg a CSS-animációkat, hogy életre keltsd a terveidet
- [ ] Ismerkedj meg a CSS-előfeldolgozókkal, például a Sass-szal vagy a Less-szel
- [ ] Tanulmányozd a tervezési alapelveket, és alkalmazd őket a CSS-ben
- [ ] Elemezd és készítsd el újra az interneten talált érdekes dizájnokat

### 🌟 **Egy hónapos út a dizájn mesterszintű elsajátításához**
- [ ] Készíts egy teljes, adaptív webhelyhez használható dizájnrendszert
- [ ] Tanulj CSS-in-JS-t vagy utility-first keretrendszereket, például a Tailwindet
- [ ] Járulj hozzá nyílt forráskódú projektekhez CSS-fejlesztésekkel
- [ ] Sajátítsd el a haladó CSS-fogalmakat, például az egyéni CSS-tulajdonságokat és a containmentet
- [ ] Hozz létre újrafelhasználható komponenskönyvtárakat moduláris CSS-sel
- [ ] Segíts másoknak megtanulni a CSS-t, és oszd meg velük a dizájnnal kapcsolatos ismereteidet

## 🎯 A CSS elsajátításának ütemterve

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

### 🛠️ A CSS-eszköztárad összefoglalója

A lecke elvégzése után már rendelkezel az alábbi ismeretekkel:
- **A kaszkád megértése**: A stílusok öröklődése és felülírása
- **A szelektorok mesteri használata**: Pontos célzás elemekkel, osztályokkal és azonosítókkal
- **Pozicionálási készségek**: Az elemek átgondolt elhelyezése és rétegzése
- **Vizuális tervezés**: Üveghatások, árnyékok és átlátszóság létrehozása
- **Adaptív technikák**: Bármilyen képernyőhöz alkalmazkodó, százalékos alapú elrendezések
- **Kódszervezés**: Tiszta, könnyen karbantartható CSS-struktúra
- **Modern gyakorlatok**: Relatív mértékegységek és akadálymentes tervezési minták használata

**Következő lépések**: A terráriumodnak most már van szerkezete (HTML) és stílusa (CSS). Az utolsó lecke JavaScript segítségével interaktivitást ad hozzá!

## Feladat

[CSS-refaktorálás](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->