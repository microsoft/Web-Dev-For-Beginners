# Átfogó webhely-akadálymentességi audit

## Útmutató

Ebben a feladatban egy valódi webhely professzionális szintű akadálymentességi auditját végzed el, az elsajátított elvek és technikák alkalmazásával. Ez a gyakorlati tapasztalat elmélyíti az akadálymentességi korlátokról és megoldásokról szerzett ismereteidet.

Válassz egy olyan webhelyet, amelyen valószínűleg akadálymentességi problémák vannak — így több lehetőséged nyílik a tanulásra, mint egy már tökéletes webhely elemzésével. Jó választás lehet egy régebbi webhely, egy összetett webalkalmazás vagy egy gazdag multimédiás tartalommal rendelkező webhely.

### 1. fázis: Stratégiai manuális értékelés

Mielőtt automatizált eszközökhöz nyúlnál, végezz átfogó manuális felmérést. Ez az emberközpontú megközelítés gyakran olyan problémákat is feltár, amelyeket az eszközök nem vesznek észre, és segít megérteni a valódi felhasználói élményt.

**🔍 Alapvető értékelési szempontok:**

**Navigáció és struktúra:**
- Be tudod járni az egész webhelyet kizárólag billentyűzettel (Tab, Shift+Tab, Enter, Space, nyílbillentyűk)?
- Minden interaktív elemen jól láthatók a fókuszjelzők?
- A címsorok struktúrája (H1-H6) logikus tartalomvázlatot alkot?
- Vannak ugróhivatkozások, amelyekkel a fő tartalomra lehet ugrani?

**Vizuális akadálymentesség:**
- Megfelelő a színkontraszt a webhely egészén (normál szövegnél legalább 4.5:1)?
- A webhely kizárólag színekkel közvetít fontos információkat?
- Minden képhez tartozik megfelelő alternatív szöveg?
- Az elrendezés 200%-os nagyítás mellett is működőképes marad?

**Tartalom és kommunikáció:**
- Vannak „kattints ide” vagy nem egyértelmű hivatkozásszövegek?
- Megérthető a tartalom és a működés vizuális jelzések nélkül?
- Az űrlapmezők megfelelően vannak feliratozva és csoportosítva?
- A hibaüzenetek egyértelműek és hasznosak?

**Interaktív elemek:**
- Minden gomb és űrlapvezérlő használható kizárólag billentyűzettel?
- A dinamikus tartalom változásait bejelentik a képernyőolvasók?
- A modális párbeszédablakok és az összetett vezérlőelemek megfelelnek az akadálymentességi irányelveknek?

📝 **Dokumentáld a megállapításaidat** konkrét példákkal, képernyőképekkel és az oldalak URL-címeivel. Jegyezd fel a problémákat és a jól megvalósított megoldásokat is.

### 2. fázis: Átfogó automatizált tesztelés

Most ellenőrizd és egészítsd ki a manuális vizsgálat során tett megállapításaidat iparági szabványú akadálymentességi tesztelőeszközökkel. Minden eszköz másban erős, ezért több eszköz használatával teljesebb képet kaphatsz.

**🛠️ Kötelező tesztelőeszközök:**

1. **Lighthouse Accessibility Audit** (a Chrome/Edge DevTools beépített eszköze)
   - Futtass auditot több oldalon
   - Összpontosíts az egyes mérőszámokra és javaslatokra
   - Jegyezd fel az akadálymentességi pontszámot és a konkrét szabálysértéseket

2. **axe DevTools** (böngészőbővítmény – iparági szabvány)
   - Részletesebben tárja fel a problémákat, mint a Lighthouse
   - Konkrét kódpéldákat ad a javításokhoz
   - A WCAG 2.1 kritériumai szerint tesztel

3. **WAVE Web Accessibility Evaluator** (böngészőbővítmény)
   - Vizuálisan megjeleníti az akadálymentességi jellemzőket
   - A hibákat és a pozitív jellemzőket egyaránt kiemeli
   - Kiválóan alkalmas az oldalstruktúra megértésére

4. **Színkontraszt-elemzők**
   - WebAIM Contrast Checker adott színpárok ellenőrzésére
   - Böngészőbővítmények az egész oldal elemzésére
   - Tesztelj a WCAG AA és AAA szintű szabványai szerint is

**🎧 Tesztelés valódi kisegítő technológiákkal:**
- **Képernyőolvasó-tesztelés**: Használd az NVDA-t (Windows), a VoiceOvert (Mac) vagy a TalkBacket (Android)
- **Navigáció kizárólag billentyűzettel**: Húzd ki az egeret, és navigálj a teljes webhelyen
- **Nagyítás tesztelése**: Teszteld a működést 200%-os és 400%-os nagyítás mellett
- **Hangvezérlés tesztelése**: Ha elérhető, próbáld ki a hangvezérléses navigációs eszközöket

**📊 Rendszerezd az eredményeidet** egy összesítő táblázatban, amely tartalmazza a következőket:
- A probléma leírása és helye
- Súlyossági szint (kritikus/magas/közepes/alacsony)
- A megsértett WCAG sikerkritérium
- A problémát észlelő eszköz
- Képernyőképek és bizonyítékok

### 3. fázis: Átfogó megállapítások dokumentálása

Készíts professzionális akadálymentességi auditjelentést, amely bemutatja a technikai problémák és azok emberi hatásának megértését.

**📋 A jelentés kötelező részei:**

1. **Vezetői összefoglaló** (1 oldal)
   - A webhely URL-címe és rövid leírása
   - Az akadálymentesség általános érettségi szintje
   - A 3 legsúlyosabb probléma
   - A fogyatékossággal élő felhasználókra gyakorolt becsült hatás

2. **Módszertan** (½ oldal)
   - Az alkalmazott tesztelési megközelítés és eszközök
   - A vizsgált oldalak, valamint az eszköz- és böngésző-kombinációk
   - Az értékelés alapjául szolgáló szabványok (WCAG 2.1 AA)

3. **Részletes megállapítások** (2-3 oldal)
   - A problémák kategorizálása WCAG-alapelv szerint (Észlelhető, Működtethető, Érthető, Robusztus)
   - Képernyőképek és konkrét példák mellékelése
   - A talált pozitív akadálymentességi jellemzők feltüntetése
   - Összevetés az automatizált eszközök eredményeivel

4. **A felhasználókra gyakorolt hatás értékelése** (1 oldal)
   - Hogyan érintik a feltárt problémák a különböző fogyatékossággal élő felhasználókat
   - Valós felhasználói élményeket bemutató helyzetleírások
   - Üzleti hatás (jogi kockázat, SEO, a felhasználói bázis bővítése)

**📸 Bizonyítékok gyűjtése:**
- Képernyőképek az akadálymentességi szabálysértésekről
- Képernyőfelvételek a problémás felhasználói folyamatokról
- Eszközjelentések (PDF-ként mentve)
- A problémákat bemutató kódpéldák

### 4. fázis: Professzionális javítási terv

Dolgozz ki stratégiai, fontossági sorrendbe állított tervet az akadálymentességi problémák kijavítására. Ezzel bizonyíthatod, hogy képes vagy webfejlesztőként gondolkodni, és figyelembe venni a valós üzleti korlátokat.

**🎯 Készíts részletes fejlesztési javaslatokat (legalább 10 problémára):**

**Minden feltárt probléma esetében add meg a következőket:**

- **A probléma leírása**: Világos magyarázat arról, mi a gond, és miért problémás
- **WCAG-hivatkozás**: A megsértett konkrét sikerkritérium (pl. „2.4.4 Hivatkozás célja (összefüggésben) – A szint”)
- **A felhasználókra gyakorolt hatás**: Hogyan érinti ez a különböző fogyatékossággal élő embereket
- **Megoldás**: Konkrét kódmódosítások, tervmódosítások vagy folyamatfejlesztések
- **Prioritási szint**: Kritikus (az alapvető használatot akadályozza) / Magas (jelentős akadály) / Közepes (használhatósági probléma) / Alacsony (fejlesztési lehetőség)
- **Megvalósítási ráfordítás**: Idő- és összetettségbecslés (gyors eredmény / közepes ráfordítás / jelentős átalakítás)
- **Ellenőrzés teszteléssel**: A javítás működésének ellenőrzési módja

**Példa egy fejlesztési javaslatra:**

```
Issue: Generic "Read more" link text appears 8 times on homepage
WCAG Reference: 2.4.4 Link Purpose (In Context) - Level A
User Impact: Screen reader users cannot distinguish between links when viewed in link list
Solution: Replace with descriptive text like "Read more about sustainability initiatives"
Priority: High (major navigation barrier)
Effort: Low (30 minutes to update content)
Testing: Generate link list with screen reader - each link should be meaningful standalone
```

**📈 Stratégiai megvalósítási szakaszok:**

- **1. szakasz (0-2 hét)**: Az alapvető működést akadályozó kritikus problémák
- **2. szakasz (1-2 hónap)**: Kiemelt fontosságú fejlesztések a jobb felhasználói élményért
- **3. szakasz (3-6 hónap)**: Közepes prioritású fejlesztések és folyamatjavítások
- **4. szakasz (folyamatos)**: Folyamatos ellenőrzés és fejlesztés

## Értékelési szempontok

Az akadálymentességi auditot a technikai pontosság és a professzionális megjelenítés alapján egyaránt értékeljük:

| Szempont | Kiváló (90-100%) | Jó (80-89%) | Megfelelő (70-79%) | Fejlesztendő (<70%) |
|----------|-------------------|---------------|---------------------|------------------------|
| **A manuális tesztelés mélysége** | Átfogó értékelés, amely minden POUR-alapelvet lefed, részletes megfigyelésekkel és felhasználói helyzetleírásokkal | A legtöbb akadálymentességi terület jó lefedése, egyértelmű megállapításokkal és némi, a felhasználókra gyakorolt hatás elemzésével | Alapvető értékelés, amely a fő területeket megfelelő megfigyelésekkel fedi le | Korlátozott tesztelés felületes megfigyelésekkel és a felhasználókra gyakorolt hatás minimális figyelembevételével |
| **Az eszközök használata és az elemzés** | Minden kötelező eszközt hatékonyan használ, összeveti az eredményeket, egyértelmű bizonyítékokat mellékel, és elemzi az eszközök korlátait | A legtöbb eszközt használja, megfelelő dokumentációval, némi összevetéssel és elegendő bizonyítékkal | Használja a kötelező eszközöket, alapvető dokumentációval és néhány bizonyítékkal | Minimális eszközhasználat, gyenge dokumentáció vagy hiányzó bizonyítékok |
| **A problémák azonosítása és kategorizálása** | Több mint 15 konkrét problémát azonosít az összes WCAG-alapelv mentén, pontosan súlyosság szerint kategorizálja őket, és mélyreható ismeretekről tesz tanúbizonyságot | 10-14 problémát azonosít a legtöbb WCAG-alapelv mentén, megfelelően kategorizál, és alapos ismereteket mutat | 7-9 problémát azonosít, megfelelő WCAG-lefedettséggel és alapvető kategorizálással | 7-nél kevesebb problémát azonosít, korlátozott terjedelemben vagy gyenge kategorizálással |
| **A megoldások minősége és megvalósíthatósága** | Több mint 10 részletes, megvalósítható megoldás pontos WCAG-hivatkozásokkal, reális megvalósítási ütemtervvel és ellenőrzési módszerekkel | 8-9 jól kidolgozott megoldás, többnyire pontos hivatkozásokkal és jó megvalósítási részletekkel | 6-7 alapvető megoldás némi részlettel és általában reális megközelítésekkel | 6-nál kevesebb megoldás, vagy nem kellően részletes, irreális megvalósítások |
| **Professzionális kommunikáció** | A jelentés kiválóan rendszerezett, világosan megírt, vezetői összefoglalót tartalmaz, megfelelő szaknyelvet használ, és megfelel az üzleti dokumentumokkal szemben támasztott elvárásoknak | Jól rendszerezett, színvonalas írásmóddal, a legtöbb kötelező résszel és megfelelő hangvétellel | Megfelelően rendszerezett és elfogadhatóan megírt, tartalmazza az alapvető kötelező részeket | Gyenge szerkezet, nehezen érthető megfogalmazás vagy hiányzó kulcsfontosságú részek |
| **Valós alkalmazási helyzetek** | Bemutatja az üzleti hatások, a jogi szempontok, a felhasználói sokféleség és a gyakorlati megvalósítási kihívások megértését | Jó megértést mutat a gyakorlati alkalmazásokról, némi üzleti összefüggéssel | A valós alkalmazási helyzetek alapvető ismerete | Korlátozott kapcsolat a gyakorlati alkalmazásokkal |

## Haladó kihívási lehetőségek

**🚀 További kihívást kereső diákoknak:**

- **Összehasonlító elemzés**: Végezz auditot 2-3 versenytárs webhelyén, és hasonlítsd össze akadálymentességi érettségüket
- **Fókusz a mobil akadálymentességen**: Mélyedj el a mobil eszközökre jellemző akadálymentességi problémákban az Android TalkBack vagy az iOS VoiceOver használatával
- **Nemzetközi kitekintés**: Vizsgáld meg és alkalmazd különböző országok akadálymentességi szabványait (EN 301 549, Section 508, ADA)
- **Akadálymentességi nyilatkozat áttekintése**: Értékeld a webhely meglévő akadálymentességi nyilatkozatát (ha van ilyen), és vesd össze a megállapításaiddal

## Leadandó anyagok

Nyújts be átfogó akadálymentességi auditjelentést, amely professzionális szintű elemzést és gyakorlati megvalósítási tervezést mutat be:

**📄 A végleges jelentés követelményei:**

1. **Vezetői összefoglaló** (1 oldal)
   - A webhely áttekintése és az akadálymentességi érettség értékelése
   - A főbb megállapítások összefoglalása az üzleti hatásokkal együtt
   - Ajánlott prioritást élvező intézkedések

2. **Módszertan és terjedelem** (1 oldal)
   - Az alkalmazott tesztelési megközelítés, eszközök és értékelési szempontok
   - A vizsgált oldalak/szakaszok és az esetleges korlátozások
   - A szabványoknak való megfelelés keretrendszere (WCAG 2.1 AA)

3. **Részletes megállapítások jelentése** (3-4 oldal)
   - A manuális tesztelés megfigyelései felhasználói helyzetleírásokkal
   - Az automatizált eszközök eredményei, összevetésekkel
   - A problémák rendszerezése WCAG-alapelvek szerint, bizonyítékokkal
   - Azonosított pozitív akadálymentességi jellemzők

4. **Stratégiai javítási terv** (3-4 oldal)
   - Prioritás szerint rendezett fejlesztési javaslatok (legalább 10)
   - Megvalósítási ütemterv ráfordításbecslésekkel
   - Sikermérőszámok és ellenőrzési módszerek
   - Hosszú távú akadálymentesség-fenntartási stratégia

5. **Alátámasztó bizonyítékok** (mellékletek)
   - Képernyőképek az akadálymentességi szabálysértésekről és a tesztelőeszközökről
   - A problémákat és megoldásokat bemutató kódpéldák
   - Eszközjelentések és audit-összefoglalók
   - Képernyőolvasóval végzett tesztelés jegyzetei vagy felvételei

**📊 Formai követelmények:**
- **Dokumentumformátum**: PDF (professzionális megjelenés)
- **Terjedelem**: 2,500-3,500 szó (a mellékletek és képernyőképek nélkül)
- **Vizuális elemek**: A dokumentumban végig szerepeljenek képernyőképek, ábrák és példák
- **Hivatkozások**: Hivatkozz megfelelően a WCAG-irányelvekre és az akadálymentességi forrásokra

**💡 Tippek a kiváló munkához:**
- Használj professzionális jelentésformázást, következetes címsorokkal és stílussal
- Készíts tartalomjegyzéket a könnyebb navigáció érdekében
- Törekedj a technikai pontosság és az érthető, üzleti környezetben megfelelő nyelvezet egyensúlyára
- Mutasd be a technikai megvalósítás és a felhasználókra gyakorolt hatás megértését egyaránt

## Tanulási eredmények

Az átfogó akadálymentességi audit elvégzése után alapvető szakmai készségekre teszel szert:

**🎯 Technikai kompetenciák:**
- **Jártasság az akadálymentességi tesztelésben**: Az iparági szabványú manuális és automatizált tesztelési módszerek magabiztos használata
- **A WCAG alkalmazása**: Gyakorlati tapasztalat a Web Content Accessibility Guidelines irányelveinek valós helyzetekben történő alkalmazásában
- **A kisegítő technológiák ismerete**: Gyakorlati tapasztalat képernyőolvasókkal és billentyűzetes navigációval
- **Problémák és megoldások összekapcsolása**: Képesség az akadálymentességi korlátok felismerésére és konkrét, megvalósítható javítási stratégiák kidolgozására

**💼 Szakmai készségek:**
- **Technikai kommunikáció**: Tapasztalat professzionális akadálymentességi jelentések írásában különböző érdekelt felek számára
- **Stratégiai tervezés**: Képesség az akadálymentességi fejlesztések rangsorolására a felhasználókra gyakorolt hatás és a megvalósíthatóság alapján
- **Minőségbiztosítás**: Az akadálymentességi tesztelés szerepének megértése a fejlesztési életciklusban
- **Kockázatértékelés**: A jogi, üzleti és etikai következmények jelentőségének felismerése az akadálymentességi megfelelés kapcsán

**🌍 Befogadó tervezési szemlélet:**
- **Empátia a felhasználók iránt**: A sokféle felhasználói igény és a kisegítő technológiákkal való interakciók mélyreható megértése
- **Univerzális tervezési alapelvek**: Annak felismerése, hogy az akadálymentes tervezés minden felhasználónak előnyös, nem csak a fogyatékossággal élőknek
- **Folyamatos fejlesztés**: Keretrendszer az akadálymentesség rendszeres értékeléséhez és fejlesztéséhez
- **Érdekérvényesítési készségek**: Magabiztos fellépés az akadálymentességi bevált gyakorlatok mellett a jövőbeli projektekben és csapatokban

**🚀 Felkészülés a karrierre:**
Ez a feladat a valós akadálymentességi tanácsadási projektek mintájára készült, és olyan, portfólióba illő tapasztalatot ad, amellyel bemutathatod:
- A problémamegoldás rendszerszintű megközelítését
- A technikai részletekre és az üzleti hatásra egyaránt kiterjedő figyelmet
- Az összetett műszaki fogalmak világos kommunikálását
- A webfejlesztés jogi és etikai felelősségeinek megértését

A feladat elvégzése után képes leszel érdemben hozzájárulni bármely webfejlesztési munkakör akadálymentességi kezdeményezéseihez, és pályafutásod során kiállni a befogadó tervezési gyakorlatok mellett.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->