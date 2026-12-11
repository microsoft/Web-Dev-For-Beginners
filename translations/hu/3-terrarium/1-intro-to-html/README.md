# Terráriumprojekt, 1. rész: Bevezetés a HTML-be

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

![Bevezetés a HTML-be](../../../../translated_images/hu/webdev101-html.4389c2067af68e98.webp)
> Sketchnote: [Tomomi Imura](https://twitter.com/girlie_mac)

A HTML, vagyis a HyperText Markup Language minden általad meglátogatott webhely alapja. Gondolj a HTML-re úgy, mint egy vázra, amely szerkezetet ad a weboldalaknak: meghatározza, hová kerül a tartalom, hogyan rendeződik el, és mit jelentenek az egyes részei. A CSS később színekkel és elrendezésekkel „öltözteti fel” a HTML-t, a JavaScript pedig interaktivitással kelti életre, de a HTML biztosítja azt az alapvető szerkezetet, amely mindezt lehetővé teszi.

Ebben a leckében egy virtuális terrárium felületének HTML-szerkezetét fogod létrehozni. Ezzel a gyakorlatias projekttel megtanulod a HTML alapfogalmait, miközben valami látványosat építesz. Megtanulod szemantikus elemekkel rendszerezni a tartalmat, képekkel dolgozni, és megteremteni egy interaktív webalkalmazás alapját.

A lecke végére lesz egy működő HTML-oldalad, amely rendezett oszlopokban jeleníti meg a növények képeit, és készen áll a következő leckében történő stílusozásra. Ne aggódj, ha elsőre egyszerűnek tűnik – a HTML pontosan ezt teszi, mielőtt a CSS csinosítana rajta.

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

## Lecke előtti kvíz

[Lecke előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Nézd meg és tanulj**: Nézd meg ezt a hasznos videós áttekintést
> 
> [![Videó a HTML alapjairól](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## A projekt előkészítése

Mielőtt belevágnánk a HTML-kódba, készítsünk megfelelő munkakörnyezetet a terráriumprojektedhez. A rendezett fájlstruktúra kialakítása már a kezdetektől fontos szokás, amely jól fog szolgálni a webfejlesztői utad során.

### Feladat: Hozd létre a projektstruktúrát

Hozz létre egy külön mappát a terráriumprojektednek, és add hozzá az első HTML-fájlodat. Kétféleképpen is megteheted:

**1. lehetőség: Visual Studio Code használata**
1. Nyisd meg a Visual Studio Code-ot
2. Kattints a „File” → „Open Folder” lehetőségre, vagy használd a következőt: `Ctrl+K, Ctrl+O` (Windows/Linux) vagy `Cmd+K, Cmd+O` (Mac)
3. Hozz létre egy új mappát a következő néven: `terrarium` és válaszd ki
4. Az Explorer panelen kattints az „New File” ikonra
5. Nevezd el a fájlodat `index.html`

![A VS Code Explorer ablaka az új fájl létrehozásával](../../../../translated_images/hu/vs-code-index.e2986cf919471eb9.webp)

**2. lehetőség: Terminálparancsok használata**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**A parancsok a következőket hajtják végre:**
- **Létrehoz** egy új, ilyen nevű könyvtárat `terrarium` a projektedhez
- **Belép** a terrárium könyvtárába 
- **Létrehoz** egy üres `index.html` fájlt
- **Megnyitja** a fájlt szerkesztésre a Visual Studio Code-ban

> Windows rendszeren a `touch` nem érhető el a PowerShellben vagy a Parancssorban. Használd helyette ezt: `New-Item index.html` a PowerShellben, vagy ezt: `type nul > index.html` a Parancssorban.

> 💡 **Pro tipp**: A fájlnév `index.html` különleges szerepet tölt be a webfejlesztésben. Amikor valaki meglátogat egy webhelyet, a böngészők automatikusan ezt keresik alapértelmezett oldalként. `index.html` Ez azt jelenti, hogy egy ilyen URL `https://mysite.com/projects/` automatikusan a `index.html` fájlt szolgálja ki a `projects` mappából, így nem kell megadni a fájlnevet az URL-ben.

## A HTML-dokumentum szerkezetének megértése

Minden HTML-dokumentum meghatározott szerkezetet követ, amelyet a böngészőknek ismerniük kell ahhoz, hogy helyesen jelenítsék meg. Gondolj erre úgy, mint egy hivatalos levélre: meghatározott sorrendben tartalmaz bizonyos kötelező elemeket, amelyek segítenek a címzettnek (jelen esetben a böngészőnek) megfelelően feldolgozni a tartalmat.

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

Kezdjük azzal, hogy hozzáadjuk minden HTML-dokumentum nélkülözhetetlen alapjait.

### A DOCTYPE deklaráció és a gyökérelem

Bármely HTML-fájl első két sora a dokumentum „bemutatkozásaként” szolgál a böngésző számára:

```html
<!DOCTYPE html>
<html></html>
```

**A kód működésének megértése:**
- **Deklarálja** a dokumentum típusát HTML5-ként, a következő használatával: `<!DOCTYPE html>`
- **Létrehozza** a gyökér `<html>` elemet, amely az oldal összes tartalmát tartalmazza
- **Biztosítja** a megfelelő böngészőmegjelenítéshez szükséges modern webes szabványok alkalmazását
- **Gondoskodik** a következetes megjelenítésről a különböző böngészőkön és eszközökön

> 💡 **VS Code-tipp**: Mutass rá bármelyik HTML-címkére a VS Code-ban, és hasznos információkat láthatsz az MDN Web Docsból, például használati példákat és a böngészőkkel való kompatibilitást.

> 📚 **További információ**: A DOCTYPE deklaráció megakadályozza, hogy a böngészők „quirks módba” lépjenek, amelyet a nagyon régi webhelyek támogatására használtak. A modern webfejlesztés az egyszerű `<!DOCTYPE html>` deklarációt használja, hogy biztosítsa a [szabványoknak megfelelő megjelenítést](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Pedagógiai ellenőrzőpont**
**Állj meg, és gondold át**: Folytatás előtt győződj meg róla, hogy érted:
- ✅ Miért van szüksége minden HTML-dokumentumnak DOCTYPE deklarációra
- ✅ Mit tartalmaz a `<html>` gyökérelem
- ✅ Hogyan segíti ez a szerkezet a böngészőket az oldalak helyes megjelenítésében

**Gyors önellenőrzés**: El tudod magyarázni a saját szavaiddal, mit jelent a „szabványoknak megfelelő megjelenítés”?

## Alapvető dokumentum-metaadatok hozzáadása

A HTML-dokumentum `<head>` szakasza olyan fontos információkat tartalmaz, amelyekre a böngészőknek és a keresőmotoroknak szükségük van, a látogatók viszont közvetlenül nem látják az oldalon. Gondolj rá úgy, mint a weboldal „kulisszák mögötti” adataira, amelyek segítik a megfelelő működést és a különböző eszközökön, illetve platformokon való helyes megjelenést.

Ezek a metaadatok tájékoztatják a böngészőket arról, hogyan jelenítsék meg az oldalt, milyen karakterkódolást használjanak, és hogyan kezeljék a különböző képernyőméreteket – mindez elengedhetetlen a professzionális és akadálymentes weboldalak létrehozásához.

### Feladat: Add hozzá a dokumentum fejlécrészét

Illeszd be ezt a `<head>` szakaszt a nyitó és a záró `<html>` címke közé:

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Az egyes elemek feladatának részletes bemutatása:**
- **Beállítja** az oldal címét, amely a böngészőlapokon és a keresési találatok között jelenik meg
- **Megadja** az UTF-8 karakterkódolást a szöveg világos megjelenítéséhez
- **Biztosítja** a kompatibilitást az Internet Explorer modern verzióival
- **Beállítja** a reszponzív elrendezést úgy, hogy a nézetablak szélessége igazodjon az eszköz szélességéhez
- **Szabályozza** a kezdeti nagyítási szintet, hogy a tartalom természetes méretben jelenjen meg

> 🤔 **Gondold át**: Mi történne, ha így állítanál be egy viewport metacímkét: `<meta name="viewport" content="width=600">`? Ezzel az oldal mindig 600 képpont szélességű lenne, ami tönkretenné a reszponzív elrendezést! Tudj meg többet a [megfelelő viewport-beállításról](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## A dokumentum törzsének felépítése

A HTML-dokumentum `<body>` eleme tartalmazza a weboldal összes látható tartalmát – mindent, amit a felhasználók látnak és amivel kapcsolatba léphetnek. Míg a `<head>` szakasz utasításokat adott a böngészőnek, a `<body>` szakasz a tényleges tartalmat tartalmazza: szövegeket, képeket, gombokat és más, a felhasználói felületet alkotó elemeket.

Adjuk hozzá a törzs szerkezetét, és nézzük meg, hogyan működnek együtt a HTML-címkék a jelentéssel bíró tartalom létrehozásában.

### A HTML-címkék felépítésének megértése

A HTML páros címkékkel határozza meg az elemeket. A legtöbb címkének van egy nyitó címkéje, például `<p>` és egy záró címkéje, például `</p>`, köztük pedig a tartalom: `<p>Hello, world!</p>`. Így jön létre egy bekezdéselem, amely a „Hello, world” szöveget tartalmazza!".

### Feladat: Add hozzá a body elemet

Frissítsd a HTML-fájlt, és add hozzá a `<body>` elemet:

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

**Ez a teljes szerkezet a következőket biztosítja:**
- **Létrehozza** az alapvető HTML5-dokumentumvázat
- **Tartalmazza** a megfelelő böngészőmegjelenítéshez szükséges metaadatokat
- **Létrehoz** egy üres törzset, amely készen áll a látható tartalom befogadására
- **Követi** a modern webfejlesztés bevált gyakorlatait

Most már készen állsz arra, hogy hozzáadd a terrárium látható elemeit. A `<div>` elemeket a tartalom különböző részeinek rendszerezésére szolgáló tárolóként, a `<img>` elemeket pedig a növények képeinek megjelenítésére használjuk.

### Képek és elrendezéstárolók használata

A képek különlegesek a HTML-ben, mert „önlezáró” címkéket használnak. Az olyan elemekkel ellentétben, mint a `<p></p>` , amelyek körbeveszik a tartalmat, a `<img>` címke minden szükséges információt magában foglal, a címkén belüli attribútumok, például a fájl elérési útját megadó `src` és az akadálymentességet biztosító `alt` segítségével.

Mielőtt képeket adnál a HTML-kódhoz, megfelelően rendszerezned kell a projektfájlokat: hozz létre egy images mappát, és tedd bele a növények grafikáit.

**Először készítsd elő a képeket:**
1. Hozz létre egy ilyen nevű mappát: `images` a terrárium projektmappáján belül
2. Töltsd le a növények képeit a [megoldásokat tartalmazó mappából](../../../../3-terrarium/solution/images) (Összesen 14 növénykép)
3. Másold az összes növényképet az új `images` mappádba

### Feladat: Hozd létre a növények megjelenítési elrendezését

Most add hozzá a növények képeit két oszlopban, a következők közé: `<body></body>` címkék:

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

**Lépésről lépésre: ezt csinálja a kód:**
- **Létrehoz** egy főoldali tárolót, amelynek `id="page"` attribútuma az összes tartalmat befogadja
- **Létrehoz** két oszloptárolót: `left-container` és `right-container`
- **Elrendezi** a 7 növényt a bal oldali, a másik 7-et pedig a jobb oldali oszlopban
- **Körbeveszi** az egyes növényképeket egy `plant-holder` elemmel az egyenkénti pozicionáláshoz
- **Alkalmaz** egységes osztályneveket, amelyeket a következő leckében CSS-stílusozásra használunk
- **Egyedi azonosítókat rendel** az egyes növényképekhez, hogy később JavaScriptből lehessen velük műveleteket végezni
- **Tartalmaz** az images mappára mutató helyes fájlelérési utakat

> 🤔 **Gondold át**: Figyeld meg, hogy jelenleg minden képhez ugyanaz az alt szöveg tartozik: „plant”. Ez nem ideális az akadálymentesség szempontjából. A képernyőolvasót használók 14-szer hallanák a „plant” szót anélkül, hogy megtudnák, pontosan melyik növényt ábrázolja az adott kép. Tudsz jobb, leíróbb alt szöveget kitalálni az egyes képekhez?

> 📝 **HTML-elemtípusok**: `<div>` elemek „blokk szintűek”, és a teljes szélességet elfoglalják, míg az `<span>` elemek „soron belüliek”, és csak a szükséges szélességet veszik igénybe. Szerinted mi történne, ha az összes ilyen `<div>` címkét erre cserélnéd: `<span>` címkék?

### 🔄 **Pedagógiai ellenőrzőpont**
**A szerkezet megértése**: Szánj egy percet a HTML-szerkezeted áttekintésére:
- ✅ Fel tudod ismerni az elrendezés fő tárolóelemeit?
- ✅ Érted, miért van minden képnek egyedi azonosítója?
- ✅ Hogyan írnád le a `plant-holder` elemek szerepét?

**Szemrevételezés**: Nyisd meg a HTML-fájlt egy böngészőben. A következőket kell látnod:
- A növényképek egyszerű listáját
- Két oszlopba rendezett képeket
- Egyszerű, stílusozatlan elrendezést

**Ne feledd**: Ez az egyszerű megjelenés pontosan olyan, amilyennek a HTML-nek a CSS-stílusozás előtt lennie kell!

A jelölőnyelv hozzáadása után a növények megjelennek a képernyőn, bár még nem lesznek csinosak – erre szolgál a következő leckében a CSS! Egyelőre szilárd HTML-alapot teremtettél, amely megfelelően rendszerezi a tartalmat, és követi az akadálymentesség bevált gyakorlatait.

## Szemantikus HTML használata az akadálymentességért

Szemantikus HTML esetén a HTML-elemeket a jelentésük és a rendeltetésük alapján választjuk ki, nem csupán a megjelenésük szerint. Ha szemantikus jelölést használsz, a tartalmad szerkezetét és jelentését közvetíted a böngészők, a keresőmotorok és a kisegítő technológiák, például a képernyőolvasók felé.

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

Ez a megközelítés akadálymentesebbé teszi a webhelyeidet a fogyatékossággal élő felhasználók számára, és segít a keresőmotoroknak jobban megérteni a tartalmadat. A modern webfejlesztés alapelve, amely mindenki számára jobb élményt nyújt.

### Szemantikus oldal címének hozzáadása

Adjunk megfelelő címsort a terráriumoldalhoz. Illeszd be ezt a sort közvetlenül a nyitó `<body>` címke után:

```html
<h1>My Terrarium</h1>
```

**Miért fontos a szemantikus jelölés?:**
- **Segít** a képernyőolvasóknak az oldal szerkezetének megértésében és az azon való tájékozódásban
- **Javítja** a keresőoptimalizálást ((SEO)) a tartalom hierarchiájának egyértelművé tételével
- **Növeli** a látássérült vagy kognitív eltéréssel élő felhasználók akadálymentes hozzáférését
- **Jobb felhasználói élményt** teremt minden eszközön és platformon
- **Követi** a webes szabványokat és a professzionális fejlesztés bevált gyakorlatait

**Példák szemantikus és nem szemantikus megoldásokra:**

| Rendeltetés | ✅ Szemantikus megoldás | ❌ Nem szemantikus megoldás |
|---------|-------------------|------------------------|
| Fő címsor | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Navigáció | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Gomb | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Cikk tartalma | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Nézd meg működés közben**: Nézd meg, [hogyan használják a képernyőolvasók a weboldalakat](https://www.youtube.com/watch?v=OUDV1gqs9GA) hogy megértsd, miért kulcsfontosságú a szemantikus jelölés az akadálymentesség szempontjából. Figyeld meg, hogyan segíti a megfelelő HTML-szerkezet a hatékony tájékozódást.

## A terrárium tárolójának létrehozása

Most adjuk hozzá magának a terráriumnak a HTML-szerkezetét – azt az üvegtárolót, amelybe később a növények kerülnek. Ez a rész egy fontos fogalmat mutat be: a HTML szerkezetet ad, de CSS-stílusozás nélkül ezek az elemek még nem lesznek láthatók.

A terrárium jelölése leíró osztályneveket használ, amelyek a következő leckében egyszerűvé és karbantarthatóvá teszik a CSS-stílusozást.

### Feladat: Add hozzá a terrárium szerkezetét

Illeszd be ezt a jelölést az utolsó `</div>` címke fölé (az oldaltároló záró címkéje elé):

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

**Ennek a terráriumstruktúrának a megértése:**
- **Létrehoz** egy fő terráriumtárolót egy egyedi azonosítóval a stílusozáshoz
- **Meghatároz** különálló elemeket minden vizuális összetevőhöz (tető, falak, föld, alj)
- **Tartalmaz** beágyazott elemeket az üveg tükröződési effektusaihoz (fényes elemek)
- **Leíró osztályneveket használ**, amelyek egyértelműen jelzik az egyes elemek célját
- **Előkészíti** a struktúrát a CSS-stílusozáshoz, amely létrehozza az üvegterrárium megjelenését

> 🤔 **Észrevettél valamit?**: Annak ellenére, hogy hozzáadtad ezt a jelölést, nem látsz semmi újat az oldalon! Ez tökéletesen szemlélteti, hogy a HTML biztosítja a struktúrát, míg a CSS a megjelenést. Ezek a `<div>` elemek léteznek, de még nincs vizuális stílusuk – ez a következő leckében következik!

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

### 🔄 **Pedagógiai ellenőrző pont**
**A HTML-struktúra elsajátítása**: Mielőtt továbblépnél, győződj meg arról, hogy képes vagy:
- ✅ Elmagyarázni a HTML-struktúra és a vizuális megjelenés közötti különbséget
- ✅ Megkülönböztetni a szemantikus és a nem szemantikus HTML-elemeket
- ✅ Leírni, hogyan segíti a megfelelő jelölés a hozzáférhetőséget
- ✅ Felismerni a teljes dokumentumfa-struktúrát

**Tudásod ellenőrzése**: Próbáld megnyitni a HTML-fájlodat egy böngészőben letiltott JavaScripttel és eltávolított CSS-sel. Így láthatod az általad létrehozott tisztán szemantikus struktúrát!

---

## GitHub Copilot-ügynöki kihívás

Az alábbi kihívás teljesítéséhez használd az Agent módot:

**Leírás:** Hozz létre egy szemantikus HTML-struktúrát egy növénygondozási útmutató szakaszhoz, amely hozzáadható a terráriumprojekthez.

**Utasítás:** Hozz létre egy szemantikus HTML-szakaszt, amely tartalmaz egy „Növénygondozási útmutató” főcímet és három alcímmel ellátott alfejezetet: „Öntözés”, „Fényigény” és „Talaj gondozása”; mindegyik tartalmazzon egy bekezdésnyi növénygondozási információt. A tartalom megfelelő strukturálásához használj megfelelő szemantikus HTML-címkéket, például `<section>`, `<h2>`, `<h3>` és `<p>` elemeket.

További információ az [ügynöki módról](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt található.

## Kihívás: Fedezd fel a HTML történetét

**Ismerkedés a web fejlődésével**

A HTML jelentős fejlődésen ment keresztül azóta, hogy Tim Berners-Lee 1990-ben létrehozta az első webböngészőt a CERN-ben. Néhány régebbi címke, például a `<marquee>`, mára elavulttá vált, mivel nem működik jól a modern akadálymentességi szabványokkal és reszponzív tervezési alapelvekkel.

**Próbáld ki ezt a kísérletet:**
1. Ideiglenesen vedd körül a `<h1>` címet egy `<marquee>` címkével: `<marquee><h1>My Terrarium</h1></marquee>`
2. Nyisd meg az oldalt egy böngészőben, és figyeld meg a görgető effektust
3. Gondold át, miért vált elavulttá ez a címke (tipp: gondolj a felhasználói élményre és a hozzáférhetőségre)
4. Távolítsd el a `<marquee>` címkét, és térj vissza a szemantikus jelöléshez

**Gondolatébresztő kérdések:**
- Hogyan hathat egy gördülő cím a látássérült vagy a mozgásra érzékeny felhasználókra?
- Milyen modern CSS-technikákkal lehetne hasonló vizuális hatásokat elérni hozzáférhetőbb módon?
- Miért fontos az aktuális webes szabványok használata az elavult elemek helyett?

Fedezz fel többet az [elavult és kivezetett HTML-elemekről](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements), hogy megértsd, hogyan fejlődnek a webes szabványok a felhasználói élmény javítása érdekében.


## Lecke utáni kvíz

[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/16)

## Áttekintés és önálló tanulás

**Mélyítsd el HTML-ismereteidet**

A HTML több mint 30 éve a web alapja. Az egyszerű dokumentumjelölő nyelvből az interaktív alkalmazások építésére szolgáló kifinomult platformmá fejlődött. Ennek a fejlődésnek a megértése segít értékelni a modern webes szabványokat, és jobb fejlesztési döntéseket hozni.

**Ajánlott tanulási útvonalak:**

1. **A HTML története és fejlődése**
   - Kutass az HTML 1.0-tól a HTML5-ig tartó idővonal után
   - Járj utána, miért vezettek ki bizonyos címkéket (hozzáférhetőség, mobilbarát működés, karbantarthatóság)
   - Vizsgáld meg a megjelenő HTML-funkciókat és javaslatokat

2. **A szemantikus HTML alapos megismerése**
   - Tanulmányozd a [HTML5 szemantikus elemeinek](https://developer.mozilla.org/docs/Web/HTML/Element) teljes listáját
   - Gyakorold annak felismerését, mikor használd a `<article>`, `<section>`, `<aside>` és `<main>` elemeket
   - Ismerd meg a hozzáférhetőséget javító ARIA-attribútumokat

3. **Modern webfejlesztés**
   - Fedezd fel, hogyan lehet [reszponzív webhelyeket készíteni](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) a Microsoft Learn segítségével
   - Értsd meg, hogyan integrálódik a HTML a CSS-sel és a JavaScripttel
   - Ismerd meg a webes teljesítmény és a SEO bevált gyakorlatait

**Gondolatébresztő kérdések:**
- Milyen elavult HTML-címkékre bukkantál, és miért vezették ki őket?
- Milyen új HTML-funkciókat javasolnak a jövőbeli verziókhoz?
- Hogyan járul hozzá a szemantikus HTML a webes hozzáférhetőséghez és a SEO-hoz?

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Nyisd meg a fejlesztői eszközöket (F12), és vizsgáld meg kedvenc webhelyed HTML-struktúráját
- [ ] Hozz létre egy egyszerű HTML-fájlt alapvető címkékkel: `<h1>`, `<p>` és `<img>`
- [ ] Ellenőrizd a HTML-edet a W3C HTML Validator online eszközével
- [ ] Próbálj meg megjegyzést hozzáadni a HTML-edhez a `<!-- comment -->` használatával

### 🎯 **Amit egy óra alatt elérhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és ismételd át a szemantikus HTML fogalmait
- [ ] Készíts egy egyszerű weboldalt magadról, megfelelő HTML-struktúrával
- [ ] Kísérletezz különböző címsorszintekkel és szövegformázó címkékkel
- [ ] Adj hozzá képeket és hivatkozásokat a multimédiás integráció gyakorlásához
- [ ] Nézz utána olyan HTML5-funkcióknak, amelyeket még nem próbáltál ki

### 📅 **Egyhetes HTML-kalandod**
- [ ] Fejezd be a terráriumprojekt feladatát szemantikus jelöléssel
- [ ] Készíts akadálymentes weboldalt ARIA-címkék és -szerepkörök használatával
- [ ] Gyakorold az űrlapkészítést különböző beviteli típusokkal
- [ ] Fedezd fel a HTML5 API-kat, például a localStorage-t vagy a geolokációt
- [ ] Tanulmányozd a reszponzív HTML-mintákat és a mobilközpontú tervezést
- [ ] Tekintsd át más fejlesztők HTML-kódját, és keresd a bevált gyakorlatokat

### 🌟 **Egy hónapos webes alapozásod**
- [ ] Készíts portfólió-webhelyet, amely bemutatja HTML-tudásodat
- [ ] Ismerd meg a HTML-sablonozást egy olyan keretrendszerrel, mint a Handlebars
- [ ] Járulj hozzá nyílt forráskódú projektekhez a HTML-dokumentáció javításával
- [ ] Sajátítsd el a haladó HTML-fogalmakat, például az egyéni elemeket
- [ ] Integráld a HTML-t CSS-keretrendszerekkel és JavaScript-könyvtárakkal
- [ ] Segíts másoknak elsajátítani a HTML alapjait

## 🎯 A HTML elsajátításának idővonala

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

### 🛠️ A HTML-eszköztárad összefoglalója

A lecke elvégzésével most már rendelkezel a következőkkel:
- **Dokumentumstruktúra**: Teljes HTML5-alap a megfelelő DOCTYPE deklarációval
- **Szemantikus jelölés**: A hozzáférhetőséget és a SEO-t javító, jelentéssel bíró címkék
- **Képintegráció**: Megfelelő fájlrendszerezés és alt szövegezési gyakorlat
- **Elrendezési tárolók**: A div elemek tudatos használata leíró osztálynevekkel
- **Hozzáférhetőségi tudatosság**: A képernyőolvasós navigáció megértése
- **Modern szabványok**: Aktuális HTML5-gyakorlatok és az elavult címkék ismerete
- **Projektalap**: Stabil alap a CSS-stílusozáshoz és a JavaScript-interaktivitáshoz

**Következő lépések**: A HTML-struktúrád készen áll a CSS-stílusozásra! Az általad felépített szemantikus alap sokkal könnyebben érthetővé teszi a következő leckét.


## Feladat

[Gyakorold a HTML-t: készíts egy blogmakettet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->