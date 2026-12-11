# Akadálymentes weboldalak létrehozása

![Minden az akadálymentességről](../../../../translated_images/hu/webdev101-a11y.8ef3025c858d897a.webp)
> Sketchnote: [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Accessibility Learning Adventure
    section Foundation
      Understanding Users: 5: You
      Testing Tools: 4: You
      POUR Principles: 5: You
    section Build Skills
      Semantic HTML: 4: You
      Visual Design: 5: You
      ARIA Techniques: 4: You
    section Master Practice
      Keyboard Navigation: 5: You
      Form Accessibility: 4: You
      Real-world Testing: 5: You
```

## Előadás előtti kvíz
[Előadás előtti kvíz](https://ff-quizzes.netlify.app/web/quiz/5)

> A web ereje az egyetemességében rejlik. Az, hogy mindenki hozzáférhet, fogyatékosságától függetlenül, alapvető szempont.
>
> \- Sir Timothy Berners-Lee, a W3C igazgatója és a World Wide Web feltalálója

Íme valami, ami talán meglep: amikor akadálymentes weboldalakat készítesz, nemcsak a fogyatékossággal élőknek segítesz – valójában mindenki számára jobbá teszed a webet!

Észrevetted már a járdaszegélyek lesüllyesztett részeit az utcasarkokon? Eredetileg kerekesszékesek számára tervezték őket, de ma már a babakocsival közlekedőknek, a kézikocsit használó futároknak, a gurulós bőrönddel utazóknak és a kerékpárosoknak is segítenek. Pontosan így működik az akadálymentes webdizájn – az egyik csoportot segítő megoldások gyakran végül mindenkinek hasznára válnak. Klassz, ugye?

Ebben a leckében azt vizsgáljuk meg, hogyan készíthetsz olyan weboldalakat, amelyek valóban mindenki számára használhatók, függetlenül attól, hogyan böngészik a webet. Megismerhetsz olyan gyakorlati technikákat, amelyeket már beépítettek a webes szabványokba, kipróbálhatsz tesztelőeszközöket, és megtudhatod, hogyan teszik az akadálymentes megoldások használhatóbbá az oldalaidat mindenki számára.

A lecke végére magabiztosan építed majd be természetes módon az akadálymentességet a fejlesztési munkafolyamatodba. Készen állsz felfedezni, hogyan nyithatják meg az átgondolt tervezési döntések a webet több milliárd felhasználó előtt? Vágjunk bele!

```mermaid
mindmap
  root((Web Accessibility))
    Users
      Screen readers
      Keyboard navigation
      Voice control
      Magnification
    Technologies
      HTML semantics
      ARIA attributes
      CSS focus indicators
      Keyboard events
    Benefits
      Wider audience
      Better SEO
      Legal compliance
      Universal design
    Testing
      Automated tools
      Manual testing
      User feedback
      Real assistive tech
```

> Ezt a leckét a [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101/accessibility/?WT.mc_id=academic-77807-sagibbon) oldalán is elvégezheted!

## A kisegítő technológiák megértése

Mielőtt belevágnánk a kódolásba, szánjunk egy kis időt arra, hogy megértsük, hogyan használják valójában a webet a különböző képességű emberek. Ez nem csupán elmélet – ezeknek a valós navigációs módoknak a megértése sokkal jobb fejlesztővé tesz!

A kisegítő technológiák nagyszerű eszközök, amelyek segítenek a fogyatékossággal élőknek olyan módokon használni a weboldalakat, amelyek talán meglepnek. Ha megérted, hogyan működnek ezek a technológiák, az akadálymentes webes élmények létrehozása sokkal magától értetődőbbé válik. Olyan ez, mintha megtanulnád más szemével látni a kódodat.

### Képernyőolvasók

A [képernyőolvasók](https://en.wikipedia.org/wiki/Screen_reader) kifinomult technológiák, amelyek a digitális szöveget beszéddé vagy Braille-kimenetté alakítják. Elsősorban látássérült emberek használják őket, de a tanulási nehézségekkel, például diszlexiával élőknek is rendkívül hasznosak.

Szeretek úgy gondolni a képernyőolvasóra, mint egy igazán okos mesélőre, aki felolvas neked egy könyvet. Logikus sorrendben hangosan felolvassa a tartalmat, bemondja az interaktív elemeket, például a „gomb” vagy „hivatkozás” szót, és billentyűparancsokat kínál az oldalon való ugráláshoz. De itt a lényeg – a képernyőolvasók csak akkor tudják kifejteni a varázsukat, ha megfelelő szerkezettel és értelmes tartalommal készítjük el a weboldalakat. Fejlesztőként itt jössz te a képbe!

**Népszerű képernyőolvasók különböző platformokon:**
- **Windows**: [NVDA](https://www.nvaccess.org/about-nvda/) (ingyenes és a legnépszerűbb), [JAWS](https://webaim.org/articles/jaws/), [Narrator](https://support.microsoft.com/en-us/accessibility/windows/narrator/complete-guide-to-narrator) (beépített)
- **macOS/iOS**: [VoiceOver](https://support.apple.com/guide/voiceover/welcome/10) (beépített és nagyon sokoldalú)
- **Android**: [TalkBack](https://support.google.com/accessibility/android/answer/6283677) (beépített)
- **Linux**: [Orca](https://wiki.gnome.org/Projects/Orca) (ingyenes és nyílt forráskódú)

**Hogyan navigálnak a képernyőolvasók a webes tartalmakban:**

A képernyőolvasók többféle navigációs módot kínálnak, amelyek hatékonyabbá teszik a böngészést a tapasztalt felhasználók számára:
- **Folyamatos felolvasás**: Felülről lefelé olvassa a tartalmat, mintha egy könyvet követne
- **Navigáció tájékozódási pontok között**: Ugrás az oldal részei között (fejléc, navigáció, fő tartalom, lábléc)
- **Navigáció címsorok között**: Ugrás a címsorok között az oldal szerkezetének megértéséhez
- **Hivatkozáslisták**: Az összes hivatkozás listájának létrehozása a gyors eléréshez
- **Űrlapvezérlők**: Közvetlen navigáció a beviteli mezők és gombok között

> 💡 **Íme valami, ami igazán meglepett**: a képernyőolvasót használók 68%-a elsősorban a címsorok között navigál ([WebAIM-felmérés](https://webaim.org/projects/screenreadersurvey9/#finding)). Ez azt jelenti, hogy a címsorok szerkezete olyan, mint egy útiterv a felhasználók számára – ha jól alakítod ki, szó szerint segítesz az embereknek gyorsabban eligazodni a tartalmadban!

### A tesztelési munkafolyamat kialakítása

Íme a jó hír: a hatékony akadálymentességi tesztelésnek nem kell megterhelőnek lennie! Érdemes kombinálni az automatizált eszközöket (remekül kiszűrik a nyilvánvaló problémákat) némi gyakorlati teszteléssel. Íme egy módszeres megközelítés, amellyel tapasztalataim szerint a legtöbb probléma felderíthető anélkül, hogy az egész napod rámenne:

**Alapvető manuális tesztelési munkafolyamat:**

```mermaid
flowchart TD
    A[🚀 Start Testing] --> B{⌨️ Keyboard Navigation}
    B --> C[Tab through all interactive elements]
    C --> D{🎧 Screen Reader Testing}
    D --> E[Test with NVDA/VoiceOver]
    E --> F{🔍 Zoom Testing}
    F --> G[Zoom to 200% and test functionality]
    G --> H{🎨 Color/Contrast Check}
    H --> I[Verify all text meets contrast ratios]
    I --> J{👁️ Focus Management}
    J --> K[Ensure focus indicators are visible]
    K --> L[✅ Testing Complete]
    
    style A fill:#e3f2fd
    style L fill:#e8f5e8
    style B fill:#fff3e0
    style D fill:#f3e5f5
    style F fill:#e0f2f1
    style H fill:#fce4ec
    style J fill:#e8eaf6
```

**Lépésről lépésre követhető tesztelési ellenőrzőlista:**
1. **Billentyűzetes navigáció**: Csak a Tab, Shift+Tab, Enter, Space és nyílbillentyűket használd
2. **Képernyőolvasó tesztelése**: Kapcsold be az NVDA, VoiceOver vagy Narrator programot, és csukott szemmel navigálj
3. **Nagyítás tesztelése**: Teszteld 200%-os és 400%-os nagyítási szinten
4. **Színkontraszt ellenőrzése**: Ellenőrizd az összes szöveget és felhasználói felületi elemet
5. **Fókuszjelzők tesztelése**: Győződj meg róla, hogy minden interaktív elemnek látható fókuszállapota van

✅ **Kezdd a Lighthouse-szal**: Nyisd meg a böngésződ fejlesztői eszközeit, futtass egy Lighthouse akadálymentességi auditot, majd az eredmények alapján határozd meg, mire összpontosíts a manuális tesztelés során.

### Nagyítási és képernyőnagyító eszközök

Tudod, amikor néha két ujjal nagyítasz a telefonodon, mert túl kicsi a szöveg, vagy hunyorogsz a laptopod képernyőjére az erős napsütésben? Sok felhasználó minden egyes nap nagyítóeszközökre támaszkodik, hogy olvashatóvá tegye a tartalmat. Közéjük tartoznak a gyengénlátók, az idősebb felnőttek és mindazok, akik próbáltak már a szabadban weboldalt olvasni.

A modern nagyítási technológiák már nem csupán a dolgok felnagyítására szolgálnak. Ha megérted, hogyan működnek ezek az eszközök, olyan reszponzív dizájnokat készíthetsz, amelyek bármilyen nagyítási szinten működőképesek és tetszetősek maradnak.

**A modern böngészők nagyítási lehetőségei:**
- **Oldalnagyítás**: Arányosan méretezi az összes tartalmat (szöveg, képek, elrendezés) – ez az előnyben részesített módszer
- **Csak a szöveg nagyítása**: Növeli a betűméretet az eredeti elrendezés megőrzése mellett
- **Nagyítás két ujjal**: Mobilos gesztus az ideiglenes nagyításhoz
- **Böngészőtámogatás**: Minden modern böngésző támogatja akár az 500%-os nagyítást is a működés megzavarása nélkül

**Speciális képernyőnagyító szoftverek:**
- **Windows**: [Magnifier](https://support.microsoft.com/windows/use-magnifier-to-make-things-on-the-screen-easier-to-see-414948ba-8b1c-d3bd-8615-0e5e32204198) (beépített), [ZoomText](https://www.freedomscientific.com/training/zoomtext/getting-started/)
- **macOS/iOS**: [Zoom](https://www.apple.com/accessibility/mac/vision/) (beépített, speciális funkciókkal)

> ⚠️ **Tervezési szempont**: A WCAG előírja, hogy a tartalom 200%-os nagyítás esetén is működőképes maradjon. Ezen a szinten a vízszintes görgetésnek minimálisnak kell lennie, és minden interaktív elemnek hozzáférhetőnek kell maradnia.

✅ **Teszteld a reszponzív dizájnodat**: Nagyítsd a böngészőt 200%-ra és 400%-ra. Rugalmasan alkalmazkodik az elrendezésed? Továbbra is elérhető minden funkció túlzott görgetés nélkül?

## Modern akadálymentességi tesztelőeszközök

Most, hogy megértetted, hogyan navigálnak az emberek a weben a kisegítő technológiák segítségével, ismerjük meg azokat az eszközöket, amelyek segítenek akadálymentes weboldalakat készíteni és tesztelni.

Gondolj erre így: az automatizált eszközök remekül kiszűrik a nyilvánvaló problémákat (például a hiányzó alternatív szöveget), a gyakorlati tesztelés pedig segít meggyőződni arról, hogy az oldalad a való életben is kellemesen használható. Együtt biztosítják azt a magabiztosságot, hogy az oldalaid mindenki számára működnek.

### Színkontraszt tesztelése

Íme a jó hír: a színkontraszt az egyik leggyakoribb akadálymentességi probléma, ugyanakkor az egyik legkönnyebben javítható is. A megfelelő kontraszt mindenkinek előnyös – a látássérültektől kezdve azokig, akik a strandon próbálnak olvasni a telefonjukon.

**A WCAG kontrasztra vonatkozó követelményei:**

| Szövegtípus | WCAG AA (minimum) | WCAG AAA (fokozott) |
|-----------|-------------------|---------------------|
| **Normál szöveg** (18 pt alatt) | 4.5:1 kontrasztarány | 7:1 kontrasztarány |
| **Nagy méretű szöveg** (18 pt vagy nagyobb, illetve 14 pt vagy nagyobb félkövér) | 3:1 kontrasztarány | 4.5:1 kontrasztarány |
| **Felhasználói felületi elemek** (gombok, űrlapkeretek) | 3:1 kontrasztarány | 3:1 kontrasztarány |

**Alapvető tesztelőeszközök:**
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) - Asztali alkalmazás színválasztóval
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Webes eszköz azonnali visszajelzéssel
- [Stark](https://www.getstark.co/) - Tervezőeszköz-bővítmény Figma, Sketch és Adobe XD programokhoz
- [Accessible Colors](https://accessible-colors.com/) - Akadálymentes színpaletták keresése

✅ **Készíts jobb színpalettákat**: Indulj ki a márkaszíneidből, és kontrasztellenőrzőkkel hozz létre akadálymentes változatokat. Dokumentáld ezeket a tervezési rendszered akadálymentes színváltozóiként.

### Átfogó akadálymentességi audit

A leghatékonyabb akadálymentességi tesztelés több megközelítést ötvöz. Egyetlen eszköz sem képes mindent kiszűrni, ezért a különböző módszereket ötvöző tesztelési rutin alapos lefedettséget biztosít.

**Böngészőalapú tesztelés (beépítve a fejlesztői eszközökbe):**
- **Chrome/Edge**: Lighthouse akadálymentességi audit + akadálymentességi panel
- **Firefox**: Akadálymentességi vizsgáló részletes fastruktúra-nézettel
- **Safari**: Auditlap a Web Inspectorban VoiceOver-szimulációval

**Professzionális tesztelőbővítmények:**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Iparági szabványnak számító automatizált tesztelés
- [WAVE](https://wave.webaim.org/extension/) - Vizuális visszajelzés a hibák kiemelésével
- [Accessibility Insights](https://accessibilityinsights.io/) - A Microsoft átfogó tesztelőkészlete

**Parancssori és CI/CD-integráció:**
- [axe-core](https://github.com/dequelabs/axe-core) - JavaScript-könyvtár automatizált teszteléshez
- [Pa11y](https://pa11y.org/) - Parancssori akadálymentességi tesztelőeszköz
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) - Automatizált akadálymentességi pontozás

> 🎯 **Tesztelési cél**: Tűzd ki célul a legalább 95-ös Lighthouse akadálymentességi pontszámot. Ne feledd, az automatizált eszközök az akadálymentességi problémáknak csak körülbelül 30–40%-át derítik fel – a manuális tesztelés továbbra is elengedhetetlen!

### 🧠 **Tesztelési készségek felmérése: Készen állsz a problémák felderítésére?**

**Nézzük meg, hogyan érzed magad az akadálymentességi teszteléssel kapcsolatban:**
- Melyik tesztelési módszer tűnik most a legkönnyebben megközelíthetőnek számodra?
- El tudod képzelni, hogy egy teljes napig csak billentyűzettel navigálj?
- Milyen akadálymentességi korláttal találkoztál már személyesen az interneten?

```mermaid
pie title "Accessibility Issues Caught by Different Methods"
    "Automated Tools" : 35
    "Manual Testing" : 40
    "User Feedback" : 25
```

> **Bátorításképpen**: A professzionális akadálymentességi tesztelők pontosan ezt a módszerkombinációt használják. Az iparágban bevett gyakorlatokat tanulod!

## Akadálymentesség kialakítása az alapoktól

Az akadálymentesség sikerének kulcsa, hogy már az első naptól kezdve az alapok közé építsd. Tudom, csábító azt gondolni, hogy „majd később hozzáadom az akadálymentességet”, de ez olyan, mintha utólag próbálnál rámpát építeni egy már elkészült házhoz. Lehetséges? Igen. Egyszerű? Nem igazán.

Gondolj az akadálymentességre úgy, mint egy ház megtervezésére – sokkal egyszerűbb már az eredeti építészeti tervekben gondoskodni a kerekesszékesek hozzáféréséről, mint később mindent átalakítani.

### A POUR-alapelvek: az akadálymentesség alapjai

A Web Content Accessibility Guidelines (WCAG) négy alapelvre épül, amelyeket a POUR betűszó foglal össze. Ne aggódj – ezek nem száraz, tudományos fogalmak! Valójában gyakorlati irányelvek ahhoz, hogy mindenki számára működő tartalmakat készíts.

Ha elsajátítod a POUR-alapelveket, sokkal magától értetődőbbé válik az akadálymentességgel kapcsolatos döntések meghozatala. Olyan ez, mintha lenne egy mentális ellenőrzőlistád, amely irányt mutat a tervezési döntéseidben. Nézzük részletesebben:

```mermaid
flowchart LR
    A[🔍 PERCEIVABLE<br/>Can users sense it?] --> B[🎮 OPERABLE<br/>Can users use it?]
    B --> C[📖 UNDERSTANDABLE<br/>Can users get it?]
    C --> D[💪 ROBUST<br/>Does it work everywhere?]
    
    A1[Alt text<br/>Captions<br/>Contrast] --> A
    B1[Keyboard access<br/>No seizures<br/>Time limits] --> B
    C1[Clear language<br/>Predictable<br/>Error help] --> C
    D1[Valid code<br/>Compatible<br/>Future-proof] --> D
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
```

**🔍 Észlelhetőség**: Az információt olyan módon kell megjeleníteni, hogy a felhasználók az általuk használható érzékszerveikkel észlelhessék

- Biztosíts szöveges alternatívát a nem szöveges tartalmakhoz (képekhez, videókhoz, hanganyagokhoz)
- Biztosíts megfelelő színkontrasztot minden szöveghez és felhasználói felületi elemhez
- Kínálj feliratokat és átiratokat a multimédiás tartalmakhoz
- Úgy tervezd meg a tartalmat, hogy 200%-os nagyítás esetén is működőképes maradjon
- Többféle érzékszervi jellemzőt használj az információ közvetítésére (ne csak a színt)

**🎮 Működtethetőség**: A felület minden elemének működtethetőnek kell lennie az elérhető beviteli módokkal

- Tedd elérhetővé az összes funkciót billentyűzetes navigációval
- Biztosíts elegendő időt a felhasználóknak a tartalom elolvasására és használatára
- Kerüld az olyan tartalmat, amely epilepsziás rohamokat vagy vesztibuláris zavarokat okozhat
- Segítsd a hatékony navigációt egyértelmű szerkezettel és tájékozódási pontokkal
- Gondoskodj az interaktív elemek megfelelő célméretéről (legalább 44 px)

**📖 Érthetőség**: Az információnak és a felhasználói felület működésének világosnak és érthetőnek kell lennie

- Használj a célközönség számára megfelelő, világos és egyszerű nyelvezetet
- Gondoskodj róla, hogy a tartalom kiszámítható és következetes módon jelenjen meg és működjön
- Adj világos útmutatást és hibaüzeneteket a felhasználói bevitelhez
- Segítsd a felhasználókat az űrlapokon elkövetett hibák megértésében és javításában
- Rendezd a tartalmat logikus olvasási sorrendbe és információs hierarchiába

**💪 Robusztusság**: A tartalomnak megbízhatóan kell működnie a különféle technológiákkal és kisegítő eszközökkel

- **Használj érvényes, szemantikus HTML-t alapként**
- **Biztosíts kompatibilitást a jelenlegi és jövőbeli kisegítő technológiákkal**
- **Kövesd a webes szabványokat és a jelölés bevált gyakorlatait**
- **Teszteld különböző böngészőkben, eszközökön és kisegítő technológiákkal**
- **Úgy strukturáld a tartalmat, hogy fejlett funkciók támogatásának hiányában is megfelelően működjön**

### 🎯 **A POUR-alapelvek ellenőrzése: rögzítsük a tanultakat**

**Rövid gondolatébresztő az alapelvekről:**
- Eszedbe jut olyan weboldalfunkció, amely mindegyik POUR-alapelvnek nem felel meg?
- Fejlesztőként melyik alapelv tűnik számodra a legtermészetesebbnek?
- Hogyan javíthatnák ezek az alapelvek a dizájnt mindenki, nem csak a fogyatékossággal élők számára?

```mermaid
quadrantChart
    title POUR Principles Impact Matrix
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Quick Wins
    quadrant-2 Major Projects
    quadrant-3 Consider Later
    quadrant-4 Strategic Focus
    
    Alt Text: [0.2, 0.9]
    Color Contrast: [0.3, 0.8]
    Semantic HTML: [0.4, 0.9]
    Keyboard Nav: [0.6, 0.8]
    ARIA Complex: [0.8, 0.7]
    Screen Reader Testing: [0.7, 0.6]
```

> **Ne feledd**: Kezdd a nagy hatású, kevés erőfeszítést igénylő fejlesztésekkel. A szemantikus HTML és az alternatív szöveg biztosítja a legnagyobb akadálymentességi javulást a legkisebb ráfordítással!

## Akadálymentes vizuális dizájn létrehozása

A jó vizuális tervezés és az akadálymentesség kéz a kézben járnak. Ha az akadálymentességet szem előtt tartva tervezel, gyakran kiderül, hogy ezek a megkötések letisztultabb, elegánsabb megoldásokhoz vezetnek, amelyek minden felhasználó számára előnyösek.

Nézzük meg, hogyan készíthetünk vizuálisan vonzó, mindenki számára használható terveket, tekintet nélkül a felhasználók látási képességeire vagy arra, hogy milyen körülmények között tekintik meg a tartalmaidat.

### Szín- és vizuális akadálymentességi stratégiák

A szín hatékony kommunikációs eszköz, de soha nem lehet az egyetlen módja annak, ahogyan fontos információkat közölsz. Ha nem csak a színekre támaszkodva tervezel, robusztusabb, befogadóbb élményeket hozhatsz létre, amelyek több helyzetben is jól működnek.

**Tervezés a színlátás különbségeire tekintettel:**

A férfiak körülbelül 8%-a és a nők 0,5%-a rendelkezik valamilyen színlátási eltéréssel (ezt gyakran „színvakságnak” nevezik). A leggyakoribb típusok:
- **Deuteranópia**: Nehézséget okoz a piros és a zöld megkülönböztetése
- **Protanópia**: A piros halványabbnak tűnik
- **Tritanópia**: Nehézséget okoz a kék és a sárga megkülönböztetése (ritka)

**Befogadó színhasználati stratégiák:**

```css
/* ❌ Bad: Using only color to indicate status */
.error { color: red; }
.success { color: green; }

/* ✅ Good: Color plus icons and context */
.error {
  color: #d32f2f;
  border-left: 4px solid #d32f2f;
}
.error::before {
  content: "⚠️";
  margin-right: 8px;
}

.success {
  color: #2e7d32;
  border-left: 4px solid #2e7d32;
}
.success::before {
  content: "✅";
  margin-right: 8px;
}
```

**Az alapvető kontrasztkövetelményeken túl:**
- Teszteld a színválasztásaidat színvakságot szimuláló eszközökkel
- A színkódolás mellett használj mintákat, textúrákat vagy alakzatokat
- Gondoskodj róla, hogy az interaktív állapotok színek nélkül is megkülönböztethetők legyenek
- Vedd figyelembe, hogyan néz ki a terved nagy kontrasztú módban

✅ **Teszteld a színhasználat akadálymentességét**: Használj olyan eszközöket, mint a [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/), hogy lásd, hogyan jelenik meg az oldalad a különböző színlátási típusú felhasználók számára.

### Fókuszjelzők és interakciótervezés

A fókuszjelzők a kurzor digitális megfelelői — megmutatják a billentyűzetet használóknak, hogy hol járnak az oldalon. A jól megtervezett fókuszjelzők az interakciókat egyértelművé és kiszámíthatóvá téve mindenki számára javítják a felhasználói élményt.

**A modern fókuszjelzők bevált gyakorlatai:**

```css
/* Enhanced focus styles that work across browsers */
button:focus-visible {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.25);
}

/* Remove focus outline for mouse users, preserve for keyboard users */
button:focus:not(:focus-visible) {
  outline: none;
}

/* Focus-within for complex components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
  border-color: #4A90A4;
}

/* Ensure focus indicators meet contrast requirements */
.custom-focus:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
  box-shadow: 0 0 0 6px #000000;
}
```

**A fókuszjelzőkre vonatkozó követelmények:**
- **Láthatóság**: A környező elemekkel legalább 3:1 kontrasztarányúnak kell lennie
- **Szélesség**: Az elem teljes kerületén legalább 2 px vastag legyen
- **Folyamatos láthatóság**: Maradjon látható, amíg a fókusz máshová nem kerül
- **Megkülönböztethetőség**: Vizuálisan különbözzön a felhasználói felület többi állapotától

> 💡 **Tervezési tipp**: A nagyszerű fókuszjelzők gyakran körvonal, box-shadow és színváltozások kombinációjával biztosítják a láthatóságot különböző háttereken és környezetekben.

✅ **Ellenőrizd a fókuszjelzőket**: Haladj végig a webhelyeden a Tab billentyűvel, és jegyezd fel, mely elemeken van egyértelmű fókuszjelző. Van olyan, amelyik nehezen látható, vagy teljesen hiányzik?

### Szemantikus HTML: Az akadálymentesség alapja

A szemantikus HTML olyan, mintha GPS-t adnál a webhelyedhez a kisegítő technológiák számára. Ha a HTML-elemeket a rendeltetésüknek megfelelően használod, lényegében részletes útmutatót adsz a képernyőolvasóknak, billentyűzeteknek és más eszközöknek, hogy hatékonyan segíthessék a felhasználókat a navigálásban.

Íme egy hasonlat, ami nekem sokat segített: a szemantikus HTML olyan, mint a különálló kategóriákkal és hasznos jelzésekkel ellátott, jól rendezett könyvtár a véletlenszerűen szétszórt könyvekkel teli raktárral szemben. Mindkét helyen ugyanazok a könyvek vannak, de melyikben keresnél szívesebben valamit? Pontosan!

```mermaid
flowchart TD
    A[🏠 HTML Document] --> B[📰 header]
    A --> C[🧭 nav]
    A --> D[📄 main]
    A --> E[📋 footer]
    
    B --> B1[h1: Site Name<br/>Logo & branding]
    C --> C1[ul: Navigation<br/>Primary links]
    D --> D1[article: Content<br/>section: Subsections]
    D --> D2[aside: Sidebar<br/>Related content]
    E --> E1[nav: Footer links<br/>Copyright info]
    
    D1 --> D1a[h1: Page title<br/>h2: Major sections<br/>h3: Subsections]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

**Az akadálymentes oldalszerkezet építőelemei:**

```html
<!-- Landmark elements provide page navigation structure -->
<header>
  <h1>Your Site Name</h1>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/home">Home</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/services">Services</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <header>
      <h1>Article Title</h1>
      <p>Published on <time datetime="2024-10-14">October 14, 2024</time></p>
    </header>
    
    <section>
      <h2>First Section</h2>
      <p>Content that relates to this section...</p>
    </section>
    
    <section>
      <h2>Second Section</h2>
      <p>More related content...</p>
    </section>
  </article>
  
  <aside>
    <h2>Related Links</h2>
    <nav aria-label="Related articles">
      <ul>
        <li><a href="/related-1">First related article</a></li>
        <li><a href="/related-2">Second related article</a></li>
      </ul>
    </nav>
  </aside>
</main>

<footer>
  <p>&copy; 2024 Your Site Name. All rights reserved.</p>
  <nav aria-label="Footer links">
    <ul>
      <li><a href="/privacy">Privacy Policy</a></li>
      <li><a href="/contact">Contact Us</a></li>
    </ul>
  </nav>
</footer>
```

**Miért alakítja át a szemantikus HTML az akadálymentességet:**

| Szemantikus elem | Rendeltetés | Előny a képernyőolvasók számára |
|------------------|---------|----------------------|
| `<header>` | Oldal- vagy szakaszfejléc | „Banner” tájékozódási pont – gyors navigáció az oldal tetejére |
| `<nav>` | Navigációs hivatkozások | „Navigation” tájékozódási pont – a navigációs szakaszok listája |
| `<main>` | Az oldal elsődleges tartalma | „Main” tájékozódási pont – közvetlen ugrás a tartalomhoz |
| `<article>` | Önálló tartalom | Jelzi a cikk határait |
| `<section>` | Tematikus tartalomcsoportok | Strukturálja a tartalmat |
| `<aside>` | Kapcsolódó oldalsávos tartalom | „Complementary” tájékozódási pont |
| `<footer>` | Az oldal vagy a szakasz lábléce | „Contentinfo” tájékozódási pont |

**A képernyőolvasók szuperképességei szemantikus HTML-lel:**
- **Navigálás a tájékozódási pontok között**: Azonnali ugrás az oldal főbb szakaszai között
- **Címsorvázlat**: Tartalomjegyzék készítése a címsorok szerkezetéből
- **Elemek listázása**: Az összes hivatkozás, gomb vagy űrlapvezérlő listázása
- **Környezetérzékelés**: A tartalmi szakaszok közötti kapcsolatok megértése

> 🎯 **Gyors teszt**: Próbálj meg képernyőolvasóval navigálni a webhelyeden a tájékozódásipont-parancsikonok használatával (D a tájékozódási ponthoz, H a címsorhoz, K a hivatkozáshoz NVDA/JAWS esetén). Érthető a navigáció?

### 🏗️ **Szemantikus HTML-ismeretek ellenőrzése: erős alapok építése**

**Mérjük fel a szemantikus HTML-lel kapcsolatos tudásodat:**
- Fel tudod ismerni egy weboldal tájékozódási pontjait pusztán a HTML megtekintésével?
- Hogyan magyaráznád el egy barátodnak a `<section>` és a `<div>` közötti különbséget?
- Mi az első dolog, amit ellenőriznél, ha egy képernyőolvasót használó személy navigációs problémát jelezne?

```mermaid
stateDiagram-v2
    [*] --> UnsementicHTML: div soup
    UnsementicHTML --> SemanticHTML: Add landmarks
    SemanticHTML --> AccessibleHTML: Test with AT
    AccessibleHTML --> [*]: User success!
    
    note right of UnsementicHTML
        Screen readers lost
        Keyboard nav broken
    end note
    
    note right of AccessibleHTML
        Clear navigation
        Efficient browsing
    end note
```

> **Profi meglátás**: A jó szemantikus HTML automatikusan megoldja az akadálymentességi problémák körülbelül 70%-át. Sajátítsd el ezt az alapot, és máris jó úton haladsz!

✅ **Ellenőrizd a szemantikus szerkezetet**: A böngésződ fejlesztői eszközeinek akadálymentességi paneljén tekintsd meg az akadálymentességi fát, és ellenőrizd, hogy a jelölésed logikus szerkezetet hoz-e létre.

### Címsorhierarchia: A tartalom logikus vázlatának kialakítása

A címsorok alapvetően fontosak az akadálymentes tartalomban — olyanok, mint a gerinc, amely mindent összetart. A képernyőolvasót használók nagymértékben támaszkodnak a címsorokra a tartalom megértéséhez és az abban való navigáláshoz. Gondolj rájuk úgy, mint az oldalad tartalomjegyzékére.

**Íme a címsorok aranyszabálya:**
Soha ne hagyj ki szinteket. Mindig logikusan haladj a `<h1>` szinttől a `<h2>` szinten át a `<h3>` szintig, és így tovább. Emlékszel, amikor az iskolában vázlatokat készítettél? Pontosan ugyanez az elv — nem ugranál az „I. Fő gondolat”-ról egyenesen a „C. Al-alpont”-ra anélkül, hogy közben szerepelne az „A. Alpont”, ugye?

**Példa tökéletes címsorszerkezetre:**

```html
<!-- ✅ Excellent: Logical, hierarchical progression -->
<main>
  <h1>Complete Guide to Web Accessibility</h1>
  
  <section>
    <h2>Understanding Screen Readers</h2>
    <p>Introduction to screen reader technology...</p>
    
    <h3>Popular Screen Reader Software</h3>
    <p>NVDA, JAWS, and VoiceOver comparison...</p>
    
    <h3>Testing with Screen Readers</h3>
    <p>Step-by-step testing instructions...</p>
  </section>
  
  <section>
    <h2>Color and Contrast Guidelines</h2>
    <p>Designing with sufficient contrast...</p>
    
    <h3>WCAG Contrast Requirements</h3>
    <p>Understanding the different contrast levels...</p>
    
    <h3>Testing Tools and Techniques</h3>
    <p>Tools for verifying contrast ratios...</p>
  </section>
</main>
```

```html
<!-- ❌ Problematic: Skipping levels, inconsistent structure -->
<h1>Page Title</h1>
<h3>Subsection</h3> <!-- Skipped h2 -->
<h2>This should come before h3</h2>
<h1>Another main heading?</h1> <!-- Multiple h1s -->
```

**A címsorok bevált gyakorlatai:**
- **Oldalanként egy `<h1>`**: Általában az oldal főcíme vagy a fő tartalmi címsor
- **Logikus sorrend**: Soha ne hagyj ki szinteket (h1 → h2 → h3, ne h1 → h3)
- **Leíró tartalom**: Legyenek a címsorok akkor is érthetők, ha a szövegkörnyezetükből kiragadva olvassák őket
- **Vizuális stílus CSS-sel**: A megjelenéshez használj CSS-t, a szerkezethez pedig HTML-szinteket

**Statisztikák a képernyőolvasós navigációról:**
- A képernyőolvasót használók 68%-a címsorok alapján navigál ([WebAIM-felmérés](https://webaim.org/projects/screenreadersurvey9/#finding))
- A felhasználók logikus címsorvázlatra számítanak
- A címsorok segítségével lehet a leggyorsabban megérteni az oldal szerkezetét

> 💡 **Profi tipp**: Használj olyan böngészőbővítményeket, mint a „HeadingsMap”, hogy megjelenítsd a címsorszerkezetet. Olyannak kell lennie, mint egy jól rendezett tartalomjegyzéknek.

✅ **Teszteld a címsorszerkezetet**: A címsornavigációval (NVDA-ban a H billentyűvel) ugorj végig a címsorokon. Logikusan meséli el a sorrend a tartalom történetét?

### Haladó vizuális akadálymentességi technikák

A kontraszttal és a színekkel kapcsolatos alapokon túl léteznek kifinomult technikák, amelyekkel valóban befogadó vizuális élményeket hozhatsz létre. Ezekkel a módszerekkel biztosíthatod, hogy a tartalom különböző megtekintési körülmények és kisegítő technológiák mellett is megfelelően működjön.

**Alapvető vizuális kommunikációs stratégiák:**

- **Többféle visszajelzés**: Vizuális, szöveges és esetenként hangjelzések kombinálása
- **Fokozatos információmegjelenítés**: Az információk könnyen befogadható részekben való bemutatása
- **Következetes interakciós minták**: Ismerős felhasználói felületi konvenciók használata
- **Rugalmas tipográfia**: A szöveg megfelelő méretezése a különböző eszközökön
- **Betöltési és hibaállapotok**: Egyértelmű visszajelzés biztosítása minden felhasználói művelethez

**CSS-segédeszközök a fokozott akadálymentességért:**

```css
/* Screen reader only text - visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000000;
  color: #ffffff;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: top 0.3s ease;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}

/* Reduced motion respect */
@media (prefers-reduced-motion: reduce) {
  .skip-link {
    transition: none;
  }
  
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .button {
    border: 2px solid;
  }
}
```

> 🎯 **Akadálymentességi minta**: Az „ugrási hivatkozás” elengedhetetlen a billentyűzetet használók számára. Az oldal első fókuszálható elemének kell lennie, és közvetlenül a fő tartalmi területre kell ugrania.

✅ **Valósítsd meg a kihagyó navigációt**: Adj ugrási hivatkozásokat az oldalaidhoz, majd teszteld őket úgy, hogy az oldal betöltése után azonnal megnyomod a Tab billentyűt. Meg kell jelenniük, és lehetővé kell tenniük a fő tartalomra ugrást.

## Értelmes hivatkozásszövegek készítése

A hivatkozások lényegében az internet autópályái, de a rosszul megírt hivatkozásszöveg olyan, mintha az útjelző táblákon a „Hely” felirat állna a „Chicago belvárosa” helyett. Nem túl hasznos, igaz?

Amikor először hallottam róla, teljesen ledöbbentett: a képernyőolvasók ki tudják gyűjteni az oldal összes hivatkozását, és egyetlen nagy listában jelenítik meg őket. Képzeld el, hogy valaki átadja neked az oldaladon szereplő összes hivatkozás jegyzékét. Mindegyik érthető lenne önmagában? Ezt kell kiállnia a hivatkozásszövegednek!

### A hivatkozásokkal való navigáció mintáinak megértése

A képernyőolvasók hatékony navigációs funkciókat kínálnak a hivatkozásokhoz, amelyek a jól megírt hivatkozásszövegekre támaszkodnak:

**Navigációs módszerek hivatkozásokhoz:**
- **Folyamatos felolvasás**: A hivatkozások a szövegkörnyezetükben, a tartalom folyásának részeként hangzanak el
- **Hivatkozáslista létrehozása**: Az oldal összes hivatkozása egy kereshető jegyzékbe kerül
- **Gyors navigáció**: Ugrás a hivatkozások között billentyűparancsokkal (NVDA-ban a K billentyűvel)
- **Keresési funkció**: Részleges szöveg beírásával kereshetsz konkrét hivatkozásokat

**Miért fontos a szövegkörnyezet:**
Amikor a képernyőolvasót használók létrehoznak egy hivatkozáslistát, ilyesmit látnak:
- „Jelentés letöltése”
- „További információ”
- „Kattintson ide”
- „Adatvédelmi szabályzat”
- „Kattintson ide”

E hivatkozások közül csak kettő nyújt hasznos információt a szövegkörnyezetéből kiragadva!

> 📊 **Felhasználói hatás**: A képernyőolvasót használók a hivatkozáslistákat böngészve gyorsan szeretnék megérteni az oldal tartalmát. Az általános hivatkozásszövegek miatt vissza kell térniük az egyes hivatkozások szövegkörnyezetéhez, ami jelentősen lelassítja a böngészést.

### Gyakori hivatkozásszöveg-hibák, amelyeket érdemes elkerülni

Ha megérted, mi nem működik, könnyebben felismerheted és kijavíthatod a meglévő tartalmak akadálymentességi problémáit.

**❌ Kontextust nem adó, általános hivatkozásszövegek:**

```html
<!-- Meaningless when read from a link list -->
<p>Our sustainability efforts are detailed in our recent report. 
   <a href="/sustainability-2024.pdf">Click here</a> to view it.</p>

<!-- Repeated generic text throughout the page -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals...</p>
  <a href="/accessibility-guide">Read more</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design...</p>
  <a href="/color-contrast">Read more</a>
</div>

<!-- URLs as link text (difficult for screen readers to announce) -->
<p>Visit https://www.w3.org/WAI/WCAG21/quickref/ for WCAG guidelines.</p>

<!-- Vague action words -->
<a href="/contact">Go</a> | <a href="/about">See</a> | <a href="/help">View</a>
```

**Miért nem működnek ezek a megoldások:**
- A **„Kattintson ide”** nem árulja el a felhasználóknak, hová vezet a hivatkozás
- A többször ismétlődő **„További információ”** zavart okoz
- A **nyers URL-eket** a képernyőolvasóknak nehéz érthetően felolvasniuk
- Az olyan **egyszavas szövegekből**, mint az „Ugrás” vagy a „Megnézés”, hiányzik a leíró szövegkörnyezet

### Kiváló hivatkozásszövegek írása

A leíró hivatkozásszövegek mindenkinek hasznosak — a látó felhasználók gyorsan át tudják futni a hivatkozásokat, a képernyőolvasót használók pedig azonnal megértik, hová vezetnek.

**✅ Példák egyértelmű, leíró hivatkozásszövegekre:**

```html
<!-- Descriptive text that explains the destination -->
<p>Our comprehensive <a href="/sustainability-2024.pdf">2024 sustainability report (PDF, 2.1MB)</a> details our environmental initiatives.</p>

<!-- Specific, unique link text for each card -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals of inclusive design...</p>
  <a href="/accessibility-guide">Read our complete web accessibility guide</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design with better color choices...</p>
  <a href="/color-contrast">Explore color contrast best practices</a>
</div>

<!-- Meaningful text instead of raw URLs -->
<p>The <a href="https://www.w3.org/WAI/WCAG21/quickref/">WCAG 2.1 Quick Reference guide</a> provides comprehensive accessibility guidelines.</p>

<!-- Descriptive action links -->
<a href="/contact">Contact our support team</a> | 
<a href="/about">About our company</a> | 
<a href="/help">Get help with your account</a>
```

**A hivatkozásszövegek bevált gyakorlatai:**
- **Légy konkrét**: „Töltsd le a negyedéves pénzügyi jelentést” a „Letöltés” helyett
- **Add meg a fájl típusát és méretét**: Letölthető fájloknál „(PDF, 1,2 MB)”
- **Jelezd, ha a hivatkozás külső oldalra vezet**: Szükség esetén „(új ablakban nyílik meg)”
- **Használj cselekvést kifejező nyelvezetet**: „Vedd fel velünk a kapcsolatot” a „Kapcsolat” helyett
- **Fogalmazz tömören**: Ha lehet, törekedj 2–8 szóra

### Haladó akadálymentességi minták hivatkozásokhoz

Néha a vizuális tervezés korlátai vagy a műszaki követelmények speciális megoldásokat igényelnek. Íme néhány kifinomult technika a gyakori, nehéz esetekhez:

**ARIA használata a szövegkörnyezet bővítésére:**

```html
<!-- When button text must be short but needs more context -->
<a href="/report.pdf" 
   aria-label="Download 2024 annual financial report, PDF format, 2.3MB">
  Download Report
</a>

<!-- When the full context comes from surrounding content -->
<h3 id="sustainability-heading">Sustainability Initiative</h3>
<p>Our efforts to reduce environmental impact...</p>
<a href="/sustainability-details" 
   aria-labelledby="sustainability-heading"
   aria-describedby="sustainability-summary">
  Learn more
</a>
<p id="sustainability-summary">Detailed breakdown of our 2024 environmental goals and achievements</p>
```

**Fájltípusok és külső célok jelzése:**

```html
<!-- Method 1: Include information in visible link text -->
<a href="/annual-report.pdf">
  Download our 2024 annual report (PDF, 2.3MB)
</a>

<!-- Method 2: Use screen reader-only text for file details -->
<a href="/annual-report.pdf">
  Download our 2024 annual report
  <span class="sr-only">(PDF format, 2.3MB)</span>
</a>

<!-- Method 3: External link indication -->
<a href="https://example.com" 
   target="_blank" 
   aria-describedby="external-link-warning">
  Visit external resource
</a>
<span id="external-link-warning" class="sr-only">
  (opens in new window)
</span>

<!-- Method 4: Using CSS for visual indicators -->
<a href="https://example.com" class="external-link">
  External resource
</a>
```

```css
/* Visual indicator for external links */
.external-link::after {
  content: " ↗";
  font-size: 0.8em;
  color: #666;
}

/* Screen reader announcement for external links */
.external-link::before {
  content: "External link: ";
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
```

> ⚠️ **Fontos**: A `target="_blank"` használatakor mindig tájékoztasd a felhasználókat arról, hogy a hivatkozás új ablakban vagy lapon nyílik meg. A váratlan navigációs változások zavaróak lehetnek.

✅ **Teszteld a hivatkozások szövegkörnyezetét**: A böngésződ fejlesztői eszközeivel készíts listát az oldaladon található összes hivatkozásról. Meg tudod érteni mindegyik célját a környező szövegkörnyezet nélkül?

## ARIA: A HTML akadálymentességének turbózása

Az [Accessible Rich Internet Applications (ARIA)](https://developer.mozilla.org/docs/Web/Accessibility/ARIA) olyan, mint egy univerzális tolmács az összetett webalkalmazások és a kisegítő technológiák között. Ha a HTML önmagában nem képes kifejezni mindazt, amit az interaktív összetevőid tesznek, az ARIA segít kitölteni ezeket a hiányosságokat.

Én úgy gondolok az ARIA-ra, mintha hasznos megjegyzéseket fűzne a HTML-hez — olyanokat, mint egy színdarab forgatókönyvének színpadi utasításai, amelyek segítenek a színészeknek megérteni a szerepüket és a kapcsolataikat.

**Íme az ARIA legfontosabb szabálya**: Mindig először szemantikus HTML-t használj, majd ARIA-val egészítsd ki. Gondolj az ARIA-ra fűszerként, ne főfogásként. Tisztáznia és javítania kell a HTML szerkezetét, nem pedig helyettesítenie azt. Először teremtsd meg a megfelelő alapokat!

### Az ARIA stratégiai alkalmazása

Az ARIA hatékony eszköz, de a nagy erő nagy felelősséggel jár. A helytelen ARIA-használat még az ARIA teljes hiányánál is ronthatja az akadálymentességet. Íme, mikor és hogyan érdemes hatékonyan használni:

**✅ Használj ARIA-t, ha:**
- Egyéni interaktív vezérlőket hozol létre (lenyíló panelek, lapfülek, körhinták)
- Olyan dinamikus tartalmat készítesz, amely az oldal újratöltése nélkül változik
- További kontextust adsz meg összetett felhasználói felületi kapcsolatokhoz
- Betöltési állapotokat vagy élő tartalomfrissítéseket jelzel
- Egyéni vezérlőket használó, alkalmazásszerű felületeket hozol létre

**❌ Kerüld az ARIA használatát, ha:**
- A szabványos HTML-elemek már biztosítják a szükséges szemantikát
- Nem vagy biztos abban, hogyan kell helyesen használni
- Olyan információt ismétel, amelyet a szemantikus HTML már megad
- Még nem tesztelted valódi kisegítő technológiával

> 🎯 **Az ARIA aranyszabálya**: „Ne változtass a szemantikán, hacsak nem feltétlenül szükséges, mindig gondoskodj a billentyűzetes akadálymentességről, és tesztelj valódi kisegítő technológiával.”

**Az ARIA öt kategóriája:**

1. **Szerepek**: Mi ez az elem? (`button`, `tab`, `dialog`)
2. **Tulajdonságok**: Milyen jellemzői vannak? (`aria-required`, `aria-haspopup`)
3. **Állapotok**: Mi az aktuális állapota? (`aria-expanded`, `aria-checked`)
4. **Tájékozódási pontok**: Hol helyezkedik el az oldal szerkezetében? (`banner`, `navigation`, `main`)
5. **Élő régiók**: Hogyan kell bejelenteni a változásokat? (`aria-live`, `aria-atomic`)

### Alapvető ARIA-minták modern webalkalmazásokhoz

Ezek a minták az interaktív webalkalmazások leggyakoribb akadálymentességi kihívásaira kínálnak megoldást:

**Elemek elnevezése és leírása:**

```html
<!-- aria-label: Provides accessible name when visible text isn't sufficient -->
<button aria-label="Close newsletter subscription dialog">×</button>

<!-- aria-labelledby: References existing text as the accessible name -->
<section aria-labelledby="news-heading">
  <h2 id="news-heading">Latest News</h2>
  <!-- news content -->
</section>

<!-- aria-describedby: Links to additional descriptive text -->
<input type="password" 
       aria-describedby="pwd-requirements pwd-strength"
       required>
<div id="pwd-requirements">
  Password must contain at least 8 characters, including uppercase, lowercase, and numbers.
</div>
<div id="pwd-strength" aria-live="polite">
  <!-- Dynamic password strength indicator -->
</div>
```

**Élő régiók dinamikus tartalomhoz:**

```html
<!-- Polite announcements (don't interrupt current speech) -->
<div aria-live="polite" id="status-updates">
  <!-- Status messages appear here -->
</div>

<!-- Assertive announcements (interrupt and announce immediately) -->
<div aria-live="assertive" id="urgent-alerts">
  <!-- Error messages and critical alerts -->
</div>

<!-- Loading states with live regions -->
<button id="submit-btn" aria-describedby="loading-status">
  Submit Application
</button>
<div id="loading-status" aria-live="polite" aria-atomic="true">
  <!-- "Processing your application..." appears here -->
</div>
```

**Interaktív widgetpélda (harmonika):**

```html
<div class="accordion">
  <h3>
    <button aria-expanded="false" 
            aria-controls="panel-1" 
            id="accordion-trigger-1"
            class="accordion-trigger">
      Accessibility Guidelines
    </button>
  </h3>
  <div id="panel-1" 
       role="region"
       aria-labelledby="accordion-trigger-1" 
       hidden>
    <p>WCAG 2.1 provides comprehensive guidelines...</p>
  </div>
</div>
```

```javascript
// JavaScript to manage accordion state
function toggleAccordion(trigger) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
  
  // Toggle states
  trigger.setAttribute('aria-expanded', !isExpanded);
  panel.hidden = isExpanded;
  
  // Announce change to screen readers
  const status = document.getElementById('status-updates');
  status.textContent = isExpanded ? 'Section collapsed' : 'Section expanded';
}
```

### Az ARIA megvalósításának bevált gyakorlatai

Az ARIA hatékony eszköz, de körültekintően kell megvalósítani. Az alábbi irányelvek betartásával az ARIA javítja, nem pedig rontja az akadálymentességet:

**🛡️ Alapelvek:**

```mermaid
flowchart TD
    A[🚀 Start with semantic HTML] --> B{Does HTML provide needed semantics?}
    B -->|Yes| C[✅ Use HTML only]
    B -->|No| D[Consider ARIA enhancement]
    D --> E{Can you achieve it with simpler means?}
    E -->|Yes| F[🔄 Simplify approach]
    E -->|No| G[📝 Implement ARIA carefully]
    G --> H[🧪 Test with real AT]
    H --> I{Works as expected?}
    I -->|No| J[🔧 Debug and fix]
    I -->|Yes| K[✅ Success!]
    J --> H
    F --> C
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style K fill:#e8f5e8
    style G fill:#fff3e0
    style H fill:#f3e5f5
```

1. **Először a szemantikus HTML-t használd**: Mindig részesítsd előnyben ezt: `<button>` ezzel szemben: `<div role="button">`
2. **Ne ronts a szemantikán**: Soha ne írd felül a HTML meglévő jelentését (kerüld ezt: `<h1 role="button">`)
3. **Biztosítsd a billentyűzetes hozzáférhetőséget**: Minden interaktív ARIA-elemnek teljes mértékben használhatónak kell lennie billentyűzettel
4. **Tesztelj valódi felhasználókkal**: Az ARIA támogatása jelentősen eltér a kisegítő technológiák között
5. **Kezdd egyszerűen**: Az összetett ARIA-megvalósításokban nagyobb valószínűséggel fordulnak elő hibák

**🔍 Tesztelési munkafolyamat:**

```mermaid
graph TD
    A[Write ARIA code] --> B[Validate HTML]
    B --> C[Test with keyboard only]
    C --> D[Test with screen reader]
    D --> E[Test across browsers]
    E --> F{Issues found?}
    F -->|Yes| G[Fix and re-test]
    F -->|No| H[Implementation complete]
    G --> B
```

**🚫 Gyakori ARIA-hibák, amelyeket érdemes elkerülni:**

- **Ellentmondó információk**: Ne mondj ellent a HTML szemantikájának
- **Túl sok címke**: A túl sok ARIA-információ túlterheli a felhasználókat
- **Statikus ARIA**: Ne felejtsd el frissíteni az ARIA-állapotokat a tartalom változásakor
- **Nem tesztelt megvalósítások**: Az ARIA elméletben működik, de a gyakorlatban nem
- **Hiányzó billentyűzettámogatás**: ARIA-szerepkörök a hozzájuk tartozó billentyűzetes műveletek nélkül

> 💡 **Tesztelési források**: Használj olyan eszközöket, mint az IBM [akadálymentesség-ellenőrzője](https://github.com/IBMa/equal-access) az ARIA automatikus ellenőrzéséhez, de a teljes élmény felméréséhez mindig tesztelj valódi képernyőolvasókkal is.

### 🎭 **ARIA-képességfelmérő: készen állsz az összetett interakciókra??**

**Mérd fel, mennyire magabiztosan használod az ARIA-t:**
- Mikor választanád az ARIA-t a szemantikus HTML helyett? (Tipp: szinte soha!)
- Meg tudod magyarázni, miért `<div role="button">` általában rosszabb, mint a `<button>`?
- Mi a legfontosabb, amit az ARIA teszteléséről észben kell tartani?

```mermaid
pie title "Common ARIA Usage Patterns"
    "Labels & Descriptions" : 40
    "Live Regions" : 25
    "Widget States" : 20
    "Complex Controls" : 15
```

> **A legfontosabb tanulság**: Az ARIA-t leggyakrabban elemek címkézésére és leírására használjuk. Az összetett widgetminták sokkal ritkábbak, mint gondolnád!

✅ **Tanulj a szakértőktől**: Tanulmányozd az [ARIA-szerzői gyakorlatok útmutatóját](https://w3c.github.io/aria-practices/) az összetett interaktív widgetek kipróbált mintáiért és megvalósításaiért.

## Képek és média akadálymentessé tétele

A vizuális és hangalapú tartalmak a modern webes élmények alapvető részei, de ha nem körültekintően valósítjuk meg őket, akadályokat gördíthetnek a felhasználók elé. A cél az, hogy a médiád információtartalma és érzelmi hatása minden felhasználóhoz eljusson. Ha egyszer belejössz, természetessé válik.

A különböző médiatípusok eltérő akadálymentesítési megközelítést igényelnek. Olyan ez, mint a főzés: egy finom halat nem ugyanúgy készítesz el, mint egy kiadós steaket. Ha megérted ezeket a különbségeket, minden helyzethez a megfelelő megoldást választhatod.

### A képek akadálymentesítése tudatosan

A webhelyeden minden képnek van valamilyen célja. Ha megérted ezt a célt, jobb helyettesítő szöveget írhatsz, és befogadóbb élményt teremthetsz.

**A képek négy típusa és a hozzájuk tartozó helyettesítőszöveg-stratégiák:**

**Tájékoztató képek** – fontos információt közvetítenek:
```html
<img src="chart.png" alt="Sales increased 25% from Q1 to Q2 2024">
```

**Dekoratív képek** – kizárólag vizuális szerepük van, információt nem hordoznak:
```html
<img src="decorative-border.png" alt="" role="presentation">
```

**Funkcionális képek** – gombként vagy vezérlőelemként működnek:
```html
<button>
  <img src="search-icon.svg" alt="Search">
</button>
```

**Összetett képek** – diagramok, ábrák, infografikák:
```html
<img src="complex-chart.png" alt="Quarterly sales data" aria-describedby="chart-description">
<div id="chart-description">
  <p>Detailed description: Sales data shows a steady increase across all quarters...</p>
</div>
```

### Videók és hanganyagok akadálymentessége

**Videókövetelmények:**
- **Feliratok**: A beszéd és a hangeffektusok szöveges változata
- **Hangzó képleírások**: A vizuális elemek narrációja vak felhasználók számára
- **Átiratok**: Az összes hang- és vizuális tartalom teljes szöveges változata

```html
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
  <track kind="descriptions" src="descriptions.vtt" srclang="en" label="Audio descriptions">
</video>
```

**Hanganyagokra vonatkozó követelmények:**
- **Átiratok**: Az összes elhangzó tartalom szöveges változata
- **Vizuális jelzések**: Csak hangot tartalmazó tartalom esetén biztosíts vizuális jelzéseket

### Modern képhasználati technikák

**CSS használata dekoratív képekhez:**
```css
.hero-section {
  background-image: url('decorative-hero.jpg');
  /* Decorative images in CSS don't need alt text */
}
```

**Reszponzív képek akadálymentesítése:**
```html
<picture>
  <source media="(min-width: 800px)" srcset="large-chart.png">
  <source media="(min-width: 400px)" srcset="medium-chart.png">
  <img src="small-chart.png" alt="Website traffic increased 40% after accessibility improvements">
</picture>
```

✅ **Teszteld a képek akadálymentességét**: Képernyőolvasóval navigálj egy képeket tartalmazó oldalon. Elég információt kapsz a tartalom megértéséhez?

## Billentyűzetes navigáció és fókuszkezelés

Sok felhasználó kizárólag billentyűzettel navigál az interneten. Ide tartoznak a mozgáskorlátozottak, azok a gyakorlott felhasználók, akik az egeresnél gyorsabbnak találják a billentyűzetet, és mindazok, akiknek elromlott az egere. Alapvető fontosságú, és gyakran mindenki számára hatékonyabbá teszi a webhelyet, ha az jól használható billentyűzettel.

```mermaid
flowchart LR
    A[⌨️ Keyboard Navigation] --> B[Tab Order]
    A --> C[Focus Indicators]
    A --> D[Skip Links]
    A --> E[Keyboard Shortcuts]
    
    B --> B1[Logical sequence<br/>All interactive elements<br/>No tab traps]
    C --> C1[Visible outlines<br/>High contrast<br/>Clear boundaries]
    D --> D1[Skip to main<br/>Skip to nav<br/>Bypass repetitive]
    E --> E1[Escape to close<br/>Enter to activate<br/>Arrows in groups]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Alapvető billentyűzetes navigációs minták

**Szokásos billentyűzetes műveletek:**
- **Tab**: A fókusz továbbvitele az interaktív elemeken
- **Shift + Tab**: A fókusz visszafelé mozgatása
- **Enter**: Gombok és hivatkozások aktiválása
- **Szóköz**: Gombok aktiválása, jelölőnégyzetek bejelölése
- **Nyílbillentyűk**: Navigálás a komponenscsoportokon belül (választógombok, menük)
- **Escape**: Modális ablakok és legördülő menük bezárása, műveletek megszakítása

### Bevált fókuszkezelési gyakorlatok

**Jól látható fókuszjelzők:**
```css
/* Ensure focus is always visible */
button:focus-visible {
  outline: 2px solid #4A90A4;
  outline-offset: 2px;
}

/* Custom focus styles for different components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
}
```

**Ugróhivatkozások a hatékony navigációért:**
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
<a href="#navigation" class="skip-link">Skip to navigation</a>

<nav id="navigation">
  <!-- navigation content -->
</nav>
<main id="main-content">
  <!-- main content -->
</main>
```

**Megfelelő tabulátorsorrend:**
```html
<!-- Use semantic HTML for natural tab order -->
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" tabindex="0">
  
  <label for="email">Email:</label>
  <input type="email" id="email" tabindex="0">
  
  <button type="submit" tabindex="0">Submit</button>
</form>
```

### A fókusz modális ablakon belül tartása

Modális párbeszédablak megnyitásakor a fókuszt az ablakon belül kell tartani:

```javascript
// Modern focus trap implementation
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
    
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Focus first element when modal opens
  firstElement.focus();
}
```

✅ **Teszteld a billentyűzetes navigációt**: Próbálj meg kizárólag a Tab billentyűvel navigálni a webhelyeden. Elérsz minden interaktív elemet? Logikus a fókusz sorrendje? Jól láthatók a fókuszjelzők?

## Űrlapok akadálymentessége

Az űrlapok kulcsfontosságúak a felhasználói interakcióhoz, ezért különös figyelmet kell fordítani az akadálymentességükre.

### A címkék és az űrlapvezérlők összekapcsolása

**Minden űrlapvezérlőhöz címke szükséges:**
```html
<!-- Explicit labeling (preferred) -->
<label for="username">Username:</label>
<input type="text" id="username" name="username" required>

<!-- Implicit labeling -->
<label>
  Password:
  <input type="password" name="password" required>
</label>

<!-- Using aria-label when visual label isn't desired -->
<input type="search" aria-label="Search products" placeholder="Search...">
```

### Hibakezelés és ellenőrzés

**Akadálymentes hibaüzenetek:**
```html
<label for="email">Email Address:</label>
<input type="email" id="email" name="email" 
       aria-describedby="email-error" 
       aria-invalid="true" required>
<div id="email-error" role="alert">
  Please enter a valid email address
</div>
```

**Bevált gyakorlatok az űrlapok ellenőrzéséhez:**
- Használd ezt: `aria-invalid` az érvénytelen mezők jelzésére
- Adj világos, konkrét hibaüzeneteket
- Használd ezt: `role="alert"` fontos hibaüzenetek bejelentésére
- Jelezd a hibákat azonnal és az űrlap beküldésekor is

### Mezőcsoportok és csoportosítás

**Csoportosítsd az összetartozó űrlapvezérlőket:**
```html
<fieldset>
  <legend>Shipping Address</legend>
  <label for="street">Street Address:</label>
  <input type="text" id="street" name="street">
  
  <label for="city">City:</label>
  <input type="text" id="city" name="city">
</fieldset>

<fieldset>
  <legend>Preferred Contact Method</legend>
  <input type="radio" id="contact-email" name="contact" value="email">
  <label for="contact-email">Email</label>
  
  <input type="radio" id="contact-phone" name="contact" value="phone">
  <label for="contact-phone">Phone</label>
</fieldset>
```

## Az akadálymentesség felé vezető utad: legfontosabb tanulságok

Gratulálunk! Most sajátítottad el az alapokat ahhoz, hogy valóban befogadó webes élményeket hozz létre. Ez igazán izgalmas! A webes akadálymentesség nem csupán a megfelelőségi követelmények kipipálásáról szól, hanem arról is, hogy felismerjük, milyen sokféleképpen használják az emberek a digitális tartalmakat, és megtervezzük ezt a lenyűgöző sokszínűséget.

Most már te is tagja vagy annak az egyre növekvő fejlesztői közösségnek, amely tudja, hogy a nagyszerű dizájn mindenki számára működik. Üdv a klubban!

**🎯 Az akadálymentességi eszköztárad most már a következőket tartalmazza::**

| Alapelv | Megvalósítás | Hatás |
|----------------|----------------|---------|
| **A szemantikus HTML alapjai** | Használd a megfelelő HTML-elemeket a rendeltetésük szerint | A képernyőolvasók hatékonyan navigálnak, a billentyűzet pedig automatikusan működik |
| **Befogadó vizuális dizájn** | Megfelelő kontraszt, tudatos színhasználat, jól látható fókuszjelzők | Bármilyen fényviszonyok között mindenki számára jól látható |
| **Leíró tartalom** | Beszédes hivatkozásszövegek, helyettesítő szövegek és címsorok | A felhasználók vizuális kontextus nélkül is megértik a tartalmat |
| **Billentyűzetes akadálymentesség** | Tabulátorsorrend, billentyűparancsok, fókuszkezelés | Mozgáskorlátozottak hozzáférése és a gyakorlott felhasználók hatékonysága |
| **Az ARIA kiegészítő szerepe** | Tudatos használata a szemantikai hiányosságok pótlására | Az összetett alkalmazások együttműködnek a kisegítő technológiákkal |
| **Átfogó tesztelés** | Automatizált eszközök + kézi ellenőrzés + valódi felhasználói tesztelés | A problémák észlelése, mielőtt hatással lennének a felhasználókra |

**🚀 Következő lépések:**

1. **Építsd be az akadálymentességet a munkafolyamatodba**: Tedd a tesztelést a fejlesztési folyamat természetes részévé
2. **Tanulj valódi felhasználóktól**: Kérj visszajelzést a kisegítő technológiákat használó emberektől
3. **Kövesd az újdonságokat**: Az akadálymentesítési technikák az új technológiákkal és szabványokkal együtt fejlődnek
4. **Állj ki a befogadásért**: Oszd meg a tudásodat, és tedd csapatod számára prioritássá az akadálymentességet

> 💡 **Ne feledd**: Az akadálymentességi megkötések gyakran innovatív, elegáns megoldásokhoz vezetnek, amelyek mindenkinek előnyösek. A járdaszegélyek rámpái, a feliratok és a hangvezérlés is akadálymentesítési megoldásként indult, majd általánosan elterjedt fejlesztéssé vált.

**Az üzleti érv teljesen egyértelmű**: Az akadálymentes webhelyek több felhasználót érnek el, jobb helyezést kapnak a keresőkben, kevesebbe kerül a karbantartásuk, és elkerülhetők velük a jogi kockázatok. De őszintén szólva az akadálymentesség valódi jelentősége ennél sokkal mélyebben rejlik. Az akadálymentes webhelyek a web legjobb értékeit testesítik meg: a nyitottságot, a befogadást és azt az elvet, hogy mindenki egyenlő hozzáférést érdemel az információkhoz.

Most már készen állsz arra, hogy a jövő befogadó webjét építsd. Minden akadálymentes webhely, amelyet létrehozol, barátságosabb hellyé teszi az internetet mindenki számára. Ha belegondolsz, ez igazán nagyszerű!

## További források

Folytasd az akadálymentességgel kapcsolatos tanulást ezekkel az alapvető forrásokkal:

**📚 Hivatalos szabványok és irányelvek:**
- [WCAG 2.1 irányelvek](https://www.w3.org/WAI/WCAG21/quickref/) – A hivatalos akadálymentességi szabvány, gyors áttekintővel
- [ARIA-szerzői gyakorlatok útmutatója](https://w3c.github.io/aria-practices/) – Átfogó minták interaktív widgetekhez
- [WebAIM irányelvek](https://webaim.org/) – Gyakorlatias, kezdőbarát útmutató az akadálymentességhez

**🛠️ Eszközök és tesztelési források:**
- [axe DevTools](https://www.deque.com/axe/devtools/) – Iparági szabvány az akadálymentesség teszteléséhez
- [A11y Project ellenőrzőlista](https://www.a11yproject.com/checklist/) – Lépésenkénti akadálymentességi ellenőrzés
- [Accessibility Insights](https://accessibilityinsights.io/) – A Microsoft átfogó tesztcsomagja
- [Color Oracle](https://colororacle.org/) – Színvakságszimulátor dizájnok teszteléséhez

**🎓 Tanulás és közösség:**
- [WebAIM-képernyőolvasó-felmérés](https://webaim.org/projects/screenreadersurvey9/) – Valódi felhasználók preferenciái és szokásai
- [Befogadó komponensek](https://inclusive-components.design/) – Modern, akadálymentes komponensminták
- [A11y Coffee](https://a11y.coffee/) – Rövid tippek és hasznos tudnivalók az akadálymentességről
- [Webes Akadálymentességi Kezdeményezés (WAI)](https://www.w3.org/WAI/) – A W3C átfogó akadálymentességi forrásai

**🎥 Gyakorlati tanulás:**
- [Akadálymentességi fejlesztői útmutató](https://www.accessibility-developer-guide.com/) – Gyakorlati útmutatás a megvalósításhoz
- [Deque University](https://dequeuniversity.com/) – Professzionális akadálymentességi képzések

## GitHub Copilot Agent-kihívás 🚀

Használd az Agent módot a következő kihívás teljesítéséhez:

**Leírás:** Készíts egy akadálymentes modális párbeszédablak-komponenst, amely bemutatja a megfelelő fókuszkezelést, az ARIA-attribútumokat és a billentyűzetes navigációs mintákat.

**Utasítás:** Készíts teljes modális párbeszédablak-komponenst HTML-lel, CSS-sel és JavaScripttel. Tartalmazzon megfelelő fókuszcsapdát, az ESC billentyűre záródjon be, kattintással a hátterére is bezárható legyen, tartalmazzon képernyőolvasókhoz szükséges ARIA-attribútumokat és jól látható fókuszjelzőket. A modális ablakban legyen űrlap megfelelő címkékkel és hibakezeléssel. Gondoskodj róla, hogy a komponens megfeleljen a WCAG 2.1 AA szabványnak.


## 🚀 Kihívás

Írd át ezt a HTML-t úgy, hogy a lehető legakadálymentesebb legyen, az általad tanult stratégiák alapján.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Turtle Ipsum - The World's Premier Turtle Fan Club</title>
    <link href='../assets/style.css' rel='stylesheet' type='text/css'>
  </head>
  <body>
    <header class="site-header">
      <h1 class="site-title">Turtle Ipsum</h1>
      <p class="site-subtitle">The World's Premier Turtle Fan Club</p>
    </header>
    
    <nav class="main-nav" aria-label="Main navigation">
      <h2 class="nav-header">Resources</h2>
      <ul class="nav-list">
        <li><a href="https://www.youtube.com/watch?v=CMNry4PE93Y">"I like turtles" video</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtle">Basic turtle information</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtles_(chocolate)">Chocolate turtles candy</a></li>
      </ul>
    </nav>
    
    <main class="main-content">
      <article>
        <h1>Welcome to Turtle Ipsum</h1>
        <p class="intro">
          <a href="/about">Learn more about our turtle community</a> and discover fascinating facts about these amazing creatures.
        </p>
        <p class="article-text">
          Turtle ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </article>
    </main>
    
    <footer class="footer">
      <section class="newsletter-signup">
        <h2>Stay Updated</h2>
        <button type="button" onclick="showNewsletterForm()">Sign up for turtle news</button>
      </section>
      
      <nav class="footer-nav" aria-label="Footer navigation">
        <h2>Site Pages</h2>
        <ul>
          <li><a href="../">Home</a></li>
          <li><a href="../semantic">Semantic HTML example</a></li>
        </ul>
      </nav>
      
      <p class="footer-copyright">&copy; 2024 Instrument. All rights reserved.</p>
    </footer>
  </body>
</html>
```

**A legfontosabb fejlesztések:**
- Megfelelő szemantikus HTML-struktúra hozzáadása
- A címsor-hierarchia javítása (egyetlen h1, logikus sorrend)
- Beszédes hivatkozásszöveg hozzáadása a „kattints ide” helyett
- Megfelelő ARIA-címkék hozzáadása a navigációhoz
- A lang attribútum és a megfelelő meta címkék hozzáadása
- Interaktív elemekhez button elem használata
- Lábléc tartalmának tagolása megfelelő tájékozódási pontokkal

## Lecke utáni kvíz
[Lecke utáni kvíz](https://ff-quizzes.netlify.app/web/quiz/6)

## Áttekintés és önálló tanulás

Sok országban törvények írják elő az akadálymentességi követelményeket. Nézz utána a saját országod akadálymentességi törvényeinek. Mire terjednek ki, és mire nem? Például ez a [kormányzati webhely](https://accessibility.blog.gov.uk/).

## Feladat
 
[Elemezz egy nem akadálymentes webhelyet](assignment.md)

Készítette: [Turtle Ipsum](https://github.com/Instrument/semantic-html-sample) az Instrumenttől

---

## 🚀 Az akadálymentesség mesteri szintű elsajátításának ütemterve

### ⚡ **Amit a következő 5 percben megtehetsz**
- [ ] Telepítsd az axe DevTools böngészőbővítményt
- [ ] Futtass Lighthouse akadálymentességi auditot a kedvenc webhelyeden
- [ ] Próbálj meg kizárólag a Tab billentyűvel navigálni bármelyik webhelyen
- [ ] Próbáld ki a böngésződ beépített képernyőolvasóját (Narrátor/VoiceOver)

### 🎯 **Amit egy óra alatt elvégezhetsz**
- [ ] Töltsd ki a lecke utáni kvízt, és gondold át az akadálymentességgel kapcsolatos tanulságokat
- [ ] Gyakorold a beszédes helyettesítő szövegek írását 10 különböző képhez
- [ ] Ellenőrizd egy webhely címsorstruktúráját a HeadingsMap bővítménnyel
- [ ] Javítsd ki a kihívás HTML-kódjában talált akadálymentességi problémákat
- [ ] Ellenőrizd az aktuális projekted színkontrasztját a WebAIM eszközével

### 📅 **Egyhetes utad az akadálymentesség felé**
- [ ] Végezd el a nem akadálymentes webhely elemzéséről szóló feladatot
- [ ] Állítsd be a fejlesztői környezetedet akadálymentességi tesztelőeszközökkel
- [ ] Gyakorold a billentyűzetes navigációt 5 különböző, összetett webhelyen
- [ ] Készíts egy egyszerű űrlapot megfelelő címkékkel, hibakezeléssel és ARIA-val
- [ ] Csatlakozz egy akadálymentességi közösséghez (A11y Slack, WebAIM-fórum)
- [ ] Nézd meg, hogyan navigálnak fogyatékossággal élő valódi felhasználók a webhelyeken (A YouTube-on remek példákat találsz)

### 🌟 **Egy hónap alatt elérhető változás**
- [ ] Építsd be az akadálymentességi tesztelést a fejlesztési munkafolyamatodba
- [ ] Javíts akadálymentességi problémákat egy nyílt forráskódú projektben
- [ ] Végezz használhatósági tesztelést olyan személlyel, aki kisegítő technológiát használ
- [ ] Készíts akadálymentes komponenskönyvtárat a csapatodnak
- [ ] Állj ki az akadálymentesség mellett a munkahelyeden vagy a közösségedben
- [ ] Mentorálj valakit, aki most ismerkedik az akadálymentesség fogalmaival

### 🏆 **Záró akadálymentességi bajnoki értékelés**

**Ünnepeld meg az akadálymentesség terén megtett utadat:**
- Mi volt a legmeglepőbb dolog, amit arról tanultál, hogyan használják az emberek a webet?
- Melyik akadálymentességi alapelv áll legközelebb a fejlesztői szemléletedhez?
- Hogyan változtatta meg a tervezésről alkotott szemléletedet az akadálymentességről való tanulás?
- Mi az első akadálymentességi fejlesztés, amelyet egy valódi projekten szeretnél megvalósítani?

```mermaid
journey
    title Your Accessibility Confidence Evolution
    section Today
      Overwhelmed: 3: You
      Curious: 4: You
      Motivated: 5: You
    section This Week
      Practicing: 4: You
      Testing: 5: You
      Understanding: 5: You
    section Next Month
      Advocating: 5: You
      Leading: 5: You
      Inclusive by Default: 5: You
```

> 🌍 **Mostantól az akadálymentesség bajnoka vagy!** Megértetted, hogy a nagyszerű webes élmények mindenki számára működnek, függetlenül attól, hogyan férnek hozzá a webhez. Minden akadálymentes funkció, amelyet elkészítesz, befogadóbbá teszi az internetet. A webnek olyan fejlesztőkre van szüksége, mint te, akik az akadálymentességre nem korlátozásként, hanem lehetőségként tekintenek, hogy minden felhasználó számára jobb élményeket teremtsenek. Üdv a mozgalomban! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->