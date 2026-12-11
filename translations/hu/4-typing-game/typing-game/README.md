# Játék készítése események használatával

Elgondolkodtál már azon, honnan tudják a webhelyek, hogy rákattintasz egy gombra, vagy szöveget írsz egy mezőbe? Ez az eseményvezérelt programozás varázsa! Mi lehetne jobb módja ennek az alapvető készségnek az elsajátítására, mint valami hasznosat készíteni – egy gépelési sebességet mérő játékot, amely minden leütésedre reagál?

Első kézből láthatod majd, hogyan „beszélgetnek” a webböngészők a JavaScript-kódoddal. Valahányszor kattintasz, gépelsz vagy megmozdítod az egeret, a böngésző apró üzeneteket (ezeket eseményeknek nevezzük) küld a kódodnak, te pedig eldöntheted, hogyan reagálj rájuk!

Mire végzünk, elkészítesz egy valódi gépelős játékot, amely méri a sebességedet és a pontosságodat. Ami még fontosabb, megérted azokat az alapvető fogalmakat, amelyek minden általad használt interaktív webhely működésének alapját adják. Vágjunk bele!

## Előadás előtti kvíz

[Előadás előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/21)

## Eseményvezérelt programozás

Gondolj a kedvenc alkalmazásodra vagy webhelyedre – mitől tűnik élőnek és reagálóképessé? Minden azon múlik, hogyan reagál arra, amit csinálsz! Minden koppintás, kattintás, húzás vagy billentyűleütés létrehoz valamit, amit „eseménynek” nevezünk, és itt történik a webfejlesztés igazi varázsa.

A webes programozást az teszi igazán érdekessé, hogy sosem tudhatjuk, mikor kattint valaki arra a gombra, vagy mikor kezd gépelni egy szövegmezőbe. Lehet, hogy azonnal kattint, vár öt percet, vagy talán soha nem kattint! Ez a kiszámíthatatlanság azt jelenti, hogy másképp kell gondolkodnunk a kódírásról.

Ahelyett, hogy felülről lefelé, egy recepthez hasonlóan végrehajtódó kódot írnánk, olyan kódot írunk, amely türelmesen vár valamire. Ez hasonlít ahhoz, ahogyan az 1800-as évek távírászai a készülékeik mellett ültek, készen arra, hogy azonnal válaszoljanak, amikor üzenet érkezett a vezetéken.

De mi is pontosan az „esemény”? Egyszerűen fogalmazva: valami, ami történik! Ha rákattintasz egy gombra – az esemény. Ha begépelsz egy betűt – az is esemény. Ha megmozdítod az egeret – az megint egy esemény.

Az eseményvezérelt programozás lehetővé teszi, hogy a kódunk figyeljen és reagáljon. Különleges függvényeket hozunk létre, amelyeket **eseményfigyelőknek** nevezünk: ezek türelmesen várják, hogy meghatározott dolgok történjenek, majd működésbe lépnek, amikor ez bekövetkezik.

Képzeld el az eseményfigyelőket úgy, mint egy csengőt a kódodhoz. Beállítod a csengőt (`addEventListener()`), megadod, milyen hangra figyeljen (például a „click” vagy „keypress” eseményre), majd meghatározod, mi történjen, ha valaki megnyomja (ez lesz az egyéni függvényed).

**Így működnek az eseményfigyelők:**
- **Figyelik** a meghatározott felhasználói műveleteket, például a kattintásokat, billentyűleütéseket vagy egérmozgásokat
- **Végrehajtják** az egyéni kódodat, amikor bekövetkezik a megadott esemény
- **Azonnal reagálnak** a felhasználói interakciókra, zökkenőmentes élményt teremtve
- **Kezelnek** több eseményt is ugyanazon az elemen, különböző figyelők használatával

> **MEGJEGYZÉS:** Érdemes kiemelni, hogy számos módja van az eseményfigyelők létrehozásának. Használhatsz névtelen függvényeket, vagy létrehozhatsz névvel ellátottakat. Különféle rövidítéseket is alkalmazhatsz, például beállíthatod a `click` tulajdonságot, vagy használhatod a `addEventListener()`-t. A gyakorlatban a `addEventListener()`-ra és a névtelen függvényekre fogunk összpontosítani, mivel valószínűleg ez a webfejlesztők által leggyakrabban használt módszer. Emellett ez a legrugalmasabb megoldás, mert a `addEventListener()` minden eseménnyel működik, az esemény neve pedig paraméterként adható meg.

### Gyakori események

Bár a webböngészők több tucat különböző eseményt kínálnak, amelyekre figyelhetsz, a legtöbb interaktív alkalmazás mindössze néhány alapvető eseményre támaszkodik. Ha megérted ezeket az alapvető eseményeket, meglesz az alapod a kifinomult felhasználói interakciók kialakításához.

[Több tucat esemény](https://developer.mozilla.org/docs/Web/Events) áll rendelkezésre, amelyekre figyelhetsz alkalmazás készítésekor. A felhasználó által az oldalon végrehajtott szinte bármilyen művelet eseményt vált ki, így sok lehetőséged van arra, hogy a kívánt élményt nyújtsd neki. Szerencsére általában csak néhány eseményre lesz szükséged. Íme néhány gyakori esemény (köztük az a kettő, amelyet a játékunk elkészítésekor használni fogunk):

| Esemény | Leírás | Gyakori felhasználási esetek |
|-------|-------------|------------------|
| `click` | A felhasználó rákattintott valamire | Gombok, hivatkozások, interaktív elemek |
| `contextmenu` | A felhasználó a jobb egérgombbal kattintott | Egyéni jobb kattintásos menük |
| `select` | A felhasználó kijelölt egy szövegrészt | Szövegszerkesztés, másolási műveletek |
| `input` | A felhasználó beírt egy szöveget | Űrlapellenőrzés, valós idejű keresés |

**Az eseménytípusok megértése:**
- **Akkor aktiválódnak**, amikor a felhasználók interakcióba lépnek az oldal meghatározott elemeivel
- **Részletes információkat adnak** a felhasználó műveletéről az eseményobjektumokon keresztül
- **Lehetővé teszik**, hogy reszponzív, interaktív webalkalmazásokat készíts
- **Következetesen működnek** a különböző böngészőkben és eszközökön

## A játék elkészítése

Most, hogy érted, hogyan működnek az események, ültessük át ezt a tudást a gyakorlatba, és készítsünk valami hasznosat. Egy gépelési sebességet mérő játékot fogunk létrehozni, amely bemutatja az eseménykezelést, miközben segít elsajátítani egy fontos fejlesztői készséget.

Egy játékot készítünk, hogy megvizsgáljuk, hogyan működnek az események a JavaScriptben. A játék a játékos gépelési készségét teszteli, amely az egyik leginkább alulértékelt készség, amellyel minden fejlesztőnek rendelkeznie kell. Érdekesség: a ma használt QWERTY-billentyűzetkiosztást az 1870-es években írógépekhez tervezték – a jó gépelési készség pedig ma is ugyanolyan értékes a programozók számára! A játék általános menete a következő lesz:

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**Így fog működni a játékunk:**
- **Akkor indul**, amikor a játékos a start gombra kattint, és megjelenít egy véletlenszerű idézetet
- **Valós időben követi** a játékos gépelési folyamatát, szavanként
- **Kiemeli** az aktuális szót, hogy segítsen a játékosnak összpontosítani
- **Azonnali vizuális visszajelzést ad** gépelési hibák esetén
- **Kiszámítja és megjeleníti** a teljes időt, amikor elkészült az idézet

Készítsük el a játékunkat, és tanuljunk az eseményekről!

### Fájlstruktúra

Mielőtt elkezdenénk kódolni, rendszerezzük a dolgokat! Ha már az elejétől rendezett a fájlstruktúra, később sok bosszúságtól kímélheted meg magad, és a projekted is professzionálisabb lesz. 😊

Egyszerűen, mindössze három fájllal dolgozunk: a `index.html` tartalmazza az oldalunk szerkezetét, a `index.js` a játék összes logikáját, a `index.css` pedig gondoskodik arról, hogy minden jól nézzen ki. Ez a klasszikus hármas működteti a web nagy részét!

**Hozz létre egy új mappát a munkádhoz: nyiss meg egy konzol- vagy terminálablakot, majd add ki a következő parancsot:**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**Ezek a parancsok a következőket teszik:**
- **Létrehoznak** egy `typing-game` nevű új könyvtárat a projektfájljaidnak
- **Belépnek** automatikusan az újonnan létrehozott könyvtárba
- **Előkészítenek** egy tiszta munkaterületet a játék fejlesztéséhez

**Nyisd meg a Visual Studio Code-ot:**

```bash
code .
```

**Ez a parancs:**
- **Elindítja** a Visual Studio Code-ot az aktuális könyvtárban
- **Megnyitja** a projektmappádat a szerkesztőben
- **Hozzáférést biztosít** az összes fejlesztőeszközhöz, amire szükséged lesz

**A Visual Studio Code-ban add hozzá a következő nevű három fájlt a mappához:**
- `index.html` – A játék szerkezetét és tartalmát tartalmazza
- `index.js` – Kezeli a játék teljes logikáját és az eseményfigyelőket
- `index.css` – Meghatározza a játék megjelenését és stílusát

## A felhasználói felület létrehozása

Most készítsük el a színpadot, ahol a játék eseményei zajlanak majd! Képzeld el úgy, mintha egy űrhajó vezérlőpultját terveznéd – gondoskodnunk kell róla, hogy minden, amire a játékosainknak szükségük van, pontosan ott legyen, ahol számítanak rá.

Gondoljuk át, mire van valójában szüksége a játékunknak. Ha egy gépelős játékkal játszanál, mit szeretnél látni a képernyőn? Íme, amire szükségünk lesz:

| Felületi elem | Rendeltetés | HTML-elem |
|------------|---------|-------------|
| Idézet megjelenítése | Megjeleníti a begépelendő szöveget | `<p>` `id="quote"`-val |
| Üzenetterület | Megjeleníti az állapot- és sikerüzeneteket | `<p>` `id="message"`-val |
| Szövegbeviteli mező | Itt gépelik be a játékosok az idézetet | `<input>` `id="typed-value"`-val |
| Start gomb | Elindítja a játékot | `<button>` `id="start"`-val |

**A felületi struktúra megértése:**
- **Logikusan rendezi** a tartalmat fentről lefelé
- **Egyedi azonosítókat rendel** az elemekhez, hogy a JavaScript elérhesse őket
- **Átlátható vizuális hierarchiát biztosít** a jobb felhasználói élmény érdekében
- **Szemantikus HTML-elemeket tartalmaz** a kisegítő lehetőségek támogatásához

Mindegyiknek szüksége lesz egy azonosítóra, hogy használhassuk őket a JavaScriptben. Hivatkozásokat is hozzáadunk a létrehozandó CSS- és JavaScript-fájlokhoz.

Hozz létre egy `index.html` nevű új fájlt. Add hozzá a következő HTML-t:

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**Így épül fel ez a HTML-struktúra:**
- **Hivatkozik** a `<head>` lévő CSS-stíluslapra a formázáshoz
- **Egyértelmű címet és útmutatást hoz létre** a felhasználóknak
- **Helyőrző bekezdéseket hoz létre** dinamikus tartalomhoz, egyedi azonosítókkal
- **Akadálymentességi attribútumokkal rendelkező beviteli mezőt tartalmaz**
- **Start gombot biztosít** a játék elindításához
- **A végén tölti be** a JavaScript-fájlt az optimális teljesítmény érdekében

### Az alkalmazás elindítása

Ha a fejlesztés során gyakran teszteled az alkalmazást, korán észreveheted a problémákat, és valós időben követheted a haladásodat. A Live Server felbecsülhetetlen értékű eszköz, amely minden mentéskor automatikusan frissíti a böngészőt, így sokkal hatékonyabbá teszi a fejlesztést.

Mindig érdemes lépésenként fejleszteni, hogy lásd, hogyan alakul az alkalmazás. Indítsuk el az alkalmazásunkat. A Visual Studio Code-hoz készült egy nagyszerű bővítmény, a [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon), amely helyileg futtatja az alkalmazást, és minden mentéskor frissíti a böngészőt.

**Telepítsd a [Live Servert](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) a hivatkozásra kattintva, majd az Install gombot választva:**

**A telepítés során a következő történik:**
- **Felszólítja** a böngészőt, hogy nyissa meg a Visual Studio Code-ot
- **Végigvezet** a bővítmény telepítési folyamatán
- **Előfordulhat, hogy szükséges** a Visual Studio Code újraindítása a beállítás befejezéséhez

**A telepítés után a Visual Studio Code-ban nyomd meg a Ctrl-Shift-P (vagy Cmd-Shift-P) billentyűkombinációt a parancspaletta megnyitásához:**

**A parancspaletta használata:**
- **Gyors hozzáférést biztosít** az összes VS Code-parancshoz
- **Gépelés közben keres** a parancsok között
- **Billentyűparancsokat kínál** a gyorsabb fejlesztéshez

**Írd be: „Live Server: Open with Live Server”:**

**A Live Server működése:**
- **Elindít** egy helyi fejlesztőkiszolgálót a projektedhez
- **Automatikusan frissíti** a böngészőt a fájlok mentésekor
- **Helyi URL-címről szolgálja ki** a fájljaidat (jellemzően `localhost:5500`)

**Nyiss meg egy böngészőt, és navigálj a Live Server által megjelenített URL-címre (jellemzően `http://localhost:5500`):**

Most már látnod kell az általad létrehozott oldalt! Adjunk hozzá némi funkcionalitást.

## A CSS hozzáadása

Most tegyük szebbé a megjelenést! A vizuális visszajelzés a számítástechnika kezdetei óta kulcsfontosságú a felhasználói felületeknél. Az 1980-as években a kutatók felfedezték, hogy az azonnali vizuális visszajelzés jelentősen javítja a felhasználók teljesítményét és csökkenti a hibák számát. Pontosan ezt fogjuk létrehozni.

A játékunknak egyértelműen jeleznie kell, mi történik. A játékosoknak azonnal tudniuk kell, melyik szót kell begépelniük, és ha hibáznak, ezt rögtön látniuk kell. Készítsünk egyszerű, de hatékony stílusokat:

Hozz létre egy `index.css` nevű új fájlt, és add hozzá a következő kódot.

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**Ezeknek a CSS-osztályoknak a működése:**
- **Sárga háttérrel kiemeli** az aktuális szót, egyértelmű vizuális útmutatást adva
- **Világos korall háttérszínnel jelzi** a gépelési hibákat
- **Azonnali visszajelzést ad** anélkül, hogy megzavarná a felhasználó gépelését
- **Kontrasztos színeket használ** az akadálymentesség és az egyértelmű vizuális kommunikáció érdekében

✅ A CSS segítségével tetszés szerint rendezheted el az oldaladat. Szánj rá egy kis időt, és tedd vonzóbbá az oldal megjelenését:

- Válassz másik betűtípust
- Színezd ki a fejléceket
- Méretezd át az elemeket

## JavaScript

Most jön az izgalmas rész! 🎉 Már megvan a HTML-struktúránk és a CSS-stílusunk, de jelenleg a játékunk olyan, mint egy gyönyörű autó motor nélkül. A JavaScript lesz a motor – ez teszi lehetővé, hogy minden ténylegesen működjön, és reagáljon a játékosok műveleteire.

Itt kel életre az alkotásod. Lépésről lépésre haladunk, hogy ne tűnjön túl soknak:

| Lépés | Rendeltetés | Amit megtanulsz |
|------|---------|------------------|
| [Állandók létrehozása](#add-the-constants) | Idézetek és DOM-hivatkozások beállítása | Változók kezelése és DOM-elemek kiválasztása |
| [Eseményfigyelő a játék indításához](#add-start-logic) | A játék inicializálásának kezelése | Eseménykezelés és a felhasználói felület frissítése |
| [Eseményfigyelő a gépeléshez](#add-typing-logic) | Felhasználói bevitel feldolgozása valós időben | Bemenetellenőrzés és dinamikus visszajelzés |

**Ez a strukturált megközelítés segít abban, hogy:**
- **Logikus, kezelhető részekre oszd** a kódodat
- **Fokozatosan építsd fel** a funkcionalitást, hogy könnyebben találj hibát
- **Megértsd**, hogyan működnek együtt az alkalmazásod különböző részei
- **Újrafelhasználható mintákat hozz létre** a későbbi projektjeidhez

Először azonban hozz létre egy `index.js` nevű új fájlt.

### Az állandók hozzáadása

Mielőtt belevágnánk, gyűjtsük össze az összes szükséges eszközt! Ahogy a NASA irányítóközpontja is előkészíti az összes megfigyelőrendszert az indítás előtt, nekünk is könnyebb dolgunk lesz, ha mindent előre előkészítünk. Így később nem kell keresgélnünk, és az elgépeléseket is megelőzhetjük.

Először a következőket kell beállítanunk:

| Adattípus | Rendeltetés | Példa |
|-----------|---------|--------|
| Idézetek tömbje | A játékban használható összes idézet tárolása | `['Quote 1', 'Quote 2', ...]` |
| Szavak tömbje | Az aktuális idézet felbontása különálló szavakra | `['When', 'you', 'have', ...]` |
| Szóindex | Annak nyomon követése, hogy a játékos éppen melyik szót gépeli | `0, 1, 2, 3...` |
| Kezdési idő | Az eltelt idő kiszámítása a pontozáshoz | `Date.now()` |

**Szükségünk lesz a felhasználói felület elemeire mutató hivatkozásokra is:**
| Elem | Azonosító | Cél |
|---------|----|---------|
| Szövegbeviteli mező | `typed-value` | Ide gépelnek a játékosok |
| Idézet megjelenítése | `quote` | Megjeleníti a begépelendő idézetet |
| Üzenetterület | `message` | Állapotfrissítések megjelenítése |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**Nézzük meg részletesebben, mit valósít meg ez a beállító kód:**
- **Eltárol** egy tömböt Sherlock Holmes-idézetekkel a következő használatával: `const` mivel az idézetek nem változnak
- **Inicializál** követő változókat a következővel: `let` mivel ezek az értékek a játék során frissülnek
- **Rögzít** hivatkozásokat a DOM-elemekre a következővel: `document.getElementById()` a hatékony hozzáférés érdekében
- **Létrehozza** az összes játékfunkció alapját világos, leíró változónevekkel
- **Logikusan rendszerezi** a kapcsolódó adatokat és elemeket, így könnyebb karbantartani a kódot

✅ Nyugodtan adj hozzá további idézeteket a játékodhoz

> 💡 **Hasznos tipp**: A kódban bármikor lekérhetjük az elemeket a következő használatával: `document.getElementById()`. Mivel rendszeresen hivatkozunk majd ezekre az elemekre, konstansokat használunk, hogy elkerüljük a karakterlánc-literálok elgépelését. Az olyan keretrendszerek, mint a [Vue.js](https://vuejs.org/) vagy a [React](https://reactjs.org/) segíthetnek a kód központosított kezelésében.
>
**Íme, miért működik ilyen jól ez a megközelítés:**
- **Megelőzi** az elírásokat, amikor többször hivatkozunk az elemekre
- **Javítja** a kód olvashatóságát a leíró konstansnevekkel
- **Lehetővé teszi** az IDE jobb támogatását automatikus kiegészítéssel és hibakereséssel
- **Megkönnyíti** a kód átalakítását, ha később megváltoznak az elemazonosítók

Szánj egy percet egy videó megtekintésére a következő használatáról: `const`, `let` és `var`

[![Változótípusok](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Types of variables")

> 🎥 Kattints a fenti képre a változókról szóló videó megtekintéséhez.

### A kezdési logika hozzáadása

Itt áll össze minden! 🚀 Most írod meg az első valódi eseményfigyelődet, és igazán jó érzés látni, ahogy a kódod reagál egy gombkattintásra.

Gondolj bele: valahol egy játékos rá fog kattintani a „Start” gombra, a kódodnak pedig készen kell állnia. Nem tudjuk, mikor kattint rá – lehet, hogy azonnal, lehet, hogy csak miután kávét főzött –, de amikor megteszi, életre kel a játékod.

Amikor a felhasználó rákattint a következőre: `start`, ki kell választanunk egy idézetet, be kell állítanunk a felhasználói felületet, és el kell indítanunk az aktuális szó, valamint az idő követését. Alább találod a hozzáadandó JavaScript-kódot; közvetlenül a kódblokk után átbeszéljük.

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**Bontsuk a kódot logikus részekre:**

**📊 A szavak követésének beállítása:**
- **Kiválaszt** egy véletlenszerű idézetet a következővel: `Math.floor()` és `Math.random()` a változatosság érdekében
- **Átalakítja** az idézetet különálló szavak tömbjévé a következő használatával: `split(' ')`
- **Visszaállítja** értékét `wordIndex` 0-ra, mivel a játékosok az első szóval kezdenek
- **Előkészíti** a játékállapotot egy új körhöz

**🎨 A felhasználói felület beállítása és megjelenítése:**
- **Létrehoz** elemekből álló tömböt, `<span>` minden szót külön formázásra szolgáló elembe csomagolva
- **Összefűzi** a span elemeket egyetlen karakterlánccá a hatékony DOM-frissítéshez
- **Kiemeli** az első szót a következő hozzáadásával: `highlight` CSS-osztály
- **Törli** a korábbi játéküzeneteket, hogy tiszta lappal induljunk

**⌨️ A szövegmező előkészítése:**
- **Törli** a beviteli mezőben lévő szöveget
- **A fókuszt a szövegmezőre állítja** hogy a játékosok azonnal gépelhessenek
- **Előkészíti** a beviteli területet az új játékmenethez

**⏱️ Az időzítő inicializálása:**
- **Rögzíti** az aktuális időbélyeget a következővel: `new Date().getTime()`
- **Lehetővé teszi** a gépelési sebesség és a befejezési idő pontos kiszámítását
- **Elindítja** a játékmenet teljesítményének követését

### A gépelési logika hozzáadása

Most jön a játékunk lényege! Ne aggódj, ha elsőre soknak tűnik – minden részen végigvezetünk, és a végére látni fogod, milyen logikus az egész.

Amit itt építünk, meglehetősen összetett: a kódunk minden egyes leütött betűnél ellenőrzi, mit gépeltél, visszajelzést ad, és eldönti, mi történjen ezután. Hasonlóan működtek az olyan korai szövegszerkesztők is, mint az 1970-es évekbeli WordStar: valós időben adtak visszajelzést a gépelőknek.

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**A gépelési logika folyamatának megértése:**

Ez a függvény lépcsőzetes megközelítést alkalmaz: a legspecifikusabb feltételektől halad az általánosabbak felé. Nézzük meg az egyes eseteket:

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 Az idézet elkészült (1. eset):**
- **Ellenőrzi** hogy a begépelt érték megegyezik-e az aktuális szóval, ÉS az utolsó szónál tartunk-e
- **Kiszámítja** az eltelt időt a kezdési idő és az aktuális idő különbségéből
- **Átalakítja** a milliszekundumot másodperccé úgy, hogy elosztja 1000-rel
- **Megjelenít** egy gratuláló üzenetet a befejezési idővel

**✅ A szó elkészült (2. eset):**
- **Észleli** a szó befejezését, ha a bevitel szóközzel végződik
- **Ellenőrzi** hogy a levágott szóközökkel megtisztított bevitel pontosan megegyezik-e az aktuális szóval
- **Kiüríti** a következő szóhoz tartozó beviteli mezőt
- **Továbblép** a következő szóra a növelésével: `wordIndex`
- **Frissíti** a vizuális kiemelést: eltávolítja az összes osztályt, majd kiemeli az új szót

**📝 Gépelés folyamatban (3. eset):**
- **Ellenőrzi** hogy az aktuális szó az eddig begépelt szöveggel kezdődik-e
- **Eltávolít** minden hibajelölést, jelezve, hogy a bevitel helyes
- **Lehetővé teszi** a gépelés megszakítás nélküli folytatását

**❌ Hibás állapot (4. eset):**
- **Akkor aktiválódik** ha a begépelt szöveg nem egyezik a várt szókezdetettel
- **Hozzáadja** a hibát jelző CSS-osztályt, hogy azonnali vizuális visszajelzést adjon
- **Segít** a játékosoknak gyorsan felismerni és kijavítani a hibákat

## Teszteld az alkalmazásodat

Nézd, mit értél el! 🎉 Eseményvezérelt programozással a nulláról építettél egy valóban működő gépelős játékot. Szánj egy pillanatot az elismerésére – ez nem kis teljesítmény!

Most következik a tesztelés! A várt módon fog működni? Nem hagytunk ki valamit? Ha valami nem működik rögtön tökéletesen, az teljesen normális. Még a tapasztalt fejlesztők is rendszeresen találnak hibákat a kódjukban. Ez is a fejlesztési folyamat része!

Kattints ide: `start`, és kezdj el gépelni! Nagyjából úgy kell kinéznie, mint a korábban látott animációnak.

![A játék működését bemutató animáció](../../../../4-typing-game/images/demo.gif)

**Mit tesztelj az alkalmazásodban:**
- **Ellenőrizd** hogy a Start gombra kattintva véletlenszerű idézet jelenik-e meg
- **Győződj meg róla** hogy gépelés közben helyesen emelődik-e ki az aktuális szó
- **Ellenőrizd** hogy hibás gépeléskor megjelenik-e a hibajelölés
- **Győződj meg róla** hogy egy szó befejezése után megfelelően lép-e tovább a kiemelés
- **Teszteld** hogy az idézet befejezésekor megjelenik-e a befejezési időt mutató üzenet

**Gyakori hibakeresési tippek:**
- **Ellenőrizd** a böngésző konzolját (F12) JavaScript-hibák után kutatva
- **Ellenőrizd** hogy minden fájlnév pontosan egyezik-e (a kis- és nagybetűk is számítanak)
- **Győződj meg róla** hogy a Live Server fut, és megfelelően frissíti az oldalt
- **Tesztelj** különböző idézeteket, hogy ellenőrizd a véletlenszerű kiválasztást

---

## GitHub Copilot Agent kihívás 🎮

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Bővítsd a gépelős játékot egy nehézségi rendszer megvalósításával, amely a játékos teljesítménye alapján állítja be a játékot. Ezzel a kihívással gyakorolhatod a haladó eseménykezelést, az adatelemzést és a felhasználói felület dinamikus frissítését.

**Utasítás:** Hozz létre egy nehézségállító rendszert a gépelős játékhoz, amely:
1. Nyomon követi a játékos gépelési sebességét (szó/perc) és pontossági százalékát
2. Automatikusan három nehézségi szint között vált: Könnyű (egyszerű idézetek), Közepes (aktuális idézetek), Nehéz (összetett, írásjeleket tartalmazó idézetek)
3. Megjeleníti a felhasználói felületen az aktuális nehézségi szintet és a játékos statisztikáit
4. Sorozatszámlálót valósít meg, amely három egymást követő jó teljesítmény után növeli a nehézséget
5. Vizuális visszajelzést ad (színekkel, animációkkal) a nehézségi szint változásának jelzésére

Add hozzá a funkció megvalósításához szükséges HTML-elemeket, CSS-stílusokat és JavaScript-függvényeket. Gondoskodj megfelelő hibakezelésről, és biztosítsd, hogy a játék a megfelelő ARIA-címkékkel akadálymentes maradjon.

Tudj meg többet erről: [Agent mód](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) itt.

## 🚀 Kihívás

Készen állsz arra, hogy magasabb szintre emeld a gépelős játékodat? Próbáld meg megvalósítani ezeket a haladó funkciókat, hogy jobban megértsd az eseménykezelést és a DOM-manipulációt:

**Adj hozzá további funkciókat:**

| Funkció | Leírás | Gyakorolható készségek |
|---------|-------------|------------------------|
| **Bevitelvezérlés** | Tiltsd le a következőhöz tartozó `input` eseményfigyelőt a befejezéskor, és engedélyezd újra a gombra kattintáskor | Eseménykezelés és állapotvezérlés |
| **A felhasználói felület állapotának kezelése** | Tiltsd le a szövegmezőt, amikor a játékos befejezi az idézetet | DOM-tulajdonságok módosítása |
| **Modális párbeszédablak** | Jeleníts meg egy modális párbeszédablakot a sikerüzenettel | Haladó felhasználói felületi minták és akadálymentesség |
| **Rekordrendszer** | Tárold a rekordokat a következő használatával: `localStorage` | Böngészőtárolási API-k és adatok megőrzése |

**Megvalósítási tippek:**
- **Nézz utána** `localStorage.setItem()` és `localStorage.getItem()` a tartós tárolás megvalósításához
- **Gyakorold** az eseményfigyelők dinamikus hozzáadását és eltávolítását
- **Fedezd fel** a HTML dialog elemeit vagy a CSS-alapú modális ablakokat
- **Vedd figyelembe** az akadálymentességet az űrlapvezérlők letiltásakor és engedélyezésekor

## Előadás utáni kvíz

[Előadás utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 A gépelős játék elsajátításának ütemterve

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Teszteld a gépelős játékodat különböző idézetekkel, hogy biztosan zökkenőmentesen működjön
- [ ] Kísérletezz a CSS-stílusokkal – próbáld megváltoztatni a kiemelés és a hiba színét
- [ ] Nyisd meg a böngésződ fejlesztői eszközeit (F12) és játék közben figyeld a konzolt
- [ ] Tűzd ki célul, hogy a lehető leggyorsabban befejezz egy idézetet

### ⏰ **Amit ezen az órán elérhetsz**
- [ ] Adj hozzá további idézeteket a tömbhöz (például a kedvenc könyveidből vagy filmjeidből)
- [ ] Valósítsd meg a kihívás részben szereplő localStorage-alapú rekordrendszert
- [ ] Készíts egy szó/perc-számlálót, amely minden játék után megjelenik
- [ ] Adj hozzá hanghatásokat a helyes gépeléshez, a hibákhoz és a befejezéshez

### 📅 **Egyhetes kalandod**
- [ ] Készíts többjátékos változatot, amelyben a barátaid egymás mellett versenyezhetnek
- [ ] Hozz létre különböző nehézségi szinteket eltérő összetettségű idézetekkel
- [ ] Adj hozzá folyamatjelző sávot, amely mutatja, mennyi készült el az idézetből
- [ ] Valósíts meg felhasználói fiókokat személyes statisztikák követésével
- [ ] Tervezz egyéni témákat, és engedd, hogy a felhasználók kiválasszák a nekik tetsző stílust

### 🗓️ **Egy hónapos átalakulásod**
- [ ] Készíts gépelési tanfolyamot olyan leckékkel, amelyek fokozatosan tanítják meg a helyes ujjpozíciót
- [ ] Készíts elemzéseket arról, mely betűk vagy szavak okozzák a legtöbb hibát
- [ ] Adj támogatást különböző nyelvekhez és billentyűzetkiosztásokhoz
- [ ] Kapcsold össze oktatási API-kkal, hogy irodalmi adatbázisokból idézeteket tölthess le
- [ ] Tedd közzé a továbbfejlesztett gépelős játékodat, hogy mások is használhassák és élvezhessék

### 🎯 **Záró önreflexió**

**Mielőtt továbblépnél, szánj egy pillanatot az eredményed megünneplésére:**
- Mi volt a játék elkészítése során a legelégedettebbé tevő pillanat?
- Hogyan viszonyulsz most az eseményvezérelt programozáshoz ahhoz képest, amikor elkezdted?
- Milyen funkciót szeretnél hozzáadni, hogy a játék igazán a sajátod legyen?
- Hogyan alkalmazhatnád az eseménykezelési ismereteidet más projektekben?

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 **Ne feledd**: Most sajátítottad el az egyik alapvető koncepciót, amely minden interaktív webhelyet és alkalmazást működtet. Az eseményvezérelt programozástól tűnik élőnek és reszponzívnak a web. Ha legördülő menüt, gépelés közben ellenőrzést végző űrlapot vagy a kattintásaidra reagáló játékot látsz, most már érted, mi rejlik a háttérben. Nem csupán programozni tanulsz – olyan élményeket tanulsz létrehozni, amelyek maguktól értetődőnek és lebilincselőnek hatnak! 🎉

---

## Ismétlés és önálló tanulás

Olvass utána [az összes elérhető eseménynek](https://developer.mozilla.org/docs/Web/Events) a fejlesztők számára a webböngészőben, és gondold végig, milyen esetekben használnád őket.

## Feladat

[Készíts egy új billentyűzetes játékot](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->