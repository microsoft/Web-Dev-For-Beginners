# Válassz egy API-t

## Áttekintés

Az API-k végtelen lehetőségeket nyitnak meg a kreatív webfejlesztés előtt! Ebben a feladatban válassz egy külső API-t, és készíts egy böngészőbővítményt, amely megold egy valós problémát, vagy értékes funkciókat biztosít a felhasználóknak.

## Útmutató

### 1. lépés: Válassz API-t
Válassz egy API-t az összeállított [ingyenes nyilvános API-k listájából](https://github.com/public-apis/public-apis). Vedd figyelembe ezeket a kategóriákat:

**Népszerű lehetőségek kezdőknek:**
- **Szórakozás**: [Dog CEO API](https://dog.ceo/dog-api/) véletlenszerű kutyás képekhez
- **Időjárás**: [OpenWeatherMap](https://openweathermap.org/api) aktuális időjárási adatokhoz
- **Idézetek**: [DummyJSON Quotes](https://dummyjson.com/docs/quotes) véletlenszerű idézetekhez
- **Hírek**: [NewsAPI](https://newsapi.org/) aktuális hírekhez
- **Érdekességek**: [Useless Facts API](https://uselessfacts.jsph.pl/) véletlenszerű érdekességekhez

### 2. lépés: Tervezd meg a bővítményt
Kódolás előtt válaszolj ezekre a tervezési kérdésekre:
- Milyen problémát old meg a bővítményed?
- Ki a célfelhasználód?
- Milyen adatokat fogsz tárolni a helyi tárhelyen?
- Hogyan kezeled az API-hibákat vagy a lekérdezési korlátokat?

### 3. lépés: Készítsd el a bővítményt
A bővítményednek a következőket kell tartalmaznia:

**Kötelező funkciók:**
- Űrlapmezők minden szükséges API-paraméterhez
- API-integráció megfelelő hibakezeléssel
- Helyi tárhely a felhasználói beállítások vagy API-kulcsok tárolásához
- Letisztult, reszponzív felhasználói felület
- Betöltési állapotok és felhasználói visszajelzés

**Kódolási követelmények:**
- Használj modern JavaScript-funkciókat (ES6+)
- Használd az async/await megoldást az API-hívásokhoz
- Alkalmazz megfelelő hibakezelést try/catch blokkokkal
- Fűzz hozzá érdemi megjegyzéseket, amelyek magyarázzák a kódot
- Kövesd az egységes kódformázási szabályokat

### 4. lépés: Teszteld és csiszold
- Teszteld a bővítményt különféle bemenetekkel
- Kezeld a szélső eseteket (nincs internet, érvénytelen API-válaszok)
- Győződj meg róla, hogy a bővítmény a böngésző újraindítása után is működik
- Adj hozzá felhasználóbarát hibaüzeneteket

## Bónusz kihívások

Emeld a következő szintre a bővítményedet:
- Adj hozzá több API-végpontot a gazdagabb funkcionalitásért
- Vezess be adatok gyorsítótárazását az API-hívások számának csökkentésére
- Hozz létre billentyűparancsokat a gyakori műveletekhez
- Adj hozzá adatexportálási/-importálási funkciókat
- Vezess be felhasználói testreszabási lehetőségeket

## A beadandó követelményei

1. **Működő böngészőbővítmény**, amely sikeresen integrálódik az általad választott API-val
2. **README-fájl**, amely ismerteti:
   - Melyik API-t választottad, és miért
   - Hogyan telepíthető és használható a bővítmény
   - A szükséges API-kulcsokat vagy beállításokat
   - Képernyőképeket a bővítmény működéséről
3. **Letisztult, megjegyzésekkel ellátott kód**, amely követi a modern JavaScript-gyakorlatokat

## Értékelési szempontok

| Szempontok | Kiváló (90-100%) | Jártas (80-89%) | Fejlődő (70-79%) | Kezdő (60-69%) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **API-integráció** | Hibátlan API-integráció átfogó hibakezeléssel és a szélső esetek kezelésével | Sikeres API-integráció alapvető hibakezeléssel | Az API működik, de a hibakezelés korlátozott | Az API-integráció jelentős problémákkal küzd |
| **Kódminőség** | Letisztult, jól kommentelt, modern JavaScript-kód, amely követi a bevált gyakorlatokat | Jó kódszerkezet megfelelő mennyiségű megjegyzéssel | A kód működik, de jobb rendszerezést igényel | Gyenge kódminőség minimális számú megjegyzéssel |
| **Felhasználói élmény** | Csiszolt felület kiváló betöltési állapotokkal és felhasználói visszajelzéssel | Jó felület alapvető felhasználói visszajelzéssel | Alapvető felület, amely megfelelően működik | Gyenge felhasználói élmény zavaros felülettel |
| **Helyi tárhely** | A helyi tárhely kifinomult használata adatellenőrzéssel és adatkezeléssel | A helyi tárhely megfelelő megvalósítása a kulcsfontosságú funkciókhoz | A helyi tárhely alapvető megvalósítása | A helyi tárhely minimális vagy helytelen használata |
| **Dokumentáció** | Átfogó README beállítási útmutatóval és képernyőképekkel | Jó dokumentáció, amely a követelmények többségét lefedi | Alapvető dokumentáció, amelyből hiányzik néhány részlet | Gyenge vagy hiányzó dokumentáció |

## Tippek az induláshoz

1. **Kezdd egyszerűen**: Válassz olyan API-t, amelyhez nem szükséges összetett hitelesítés
2. **Olvasd el a dokumentációt**: Alaposan ismerd meg a választott API végpontjait és válaszait
3. **Tervezd meg a felületet**: Kódolás előtt vázold fel a bővítmény felületét
4. **Tesztelj gyakran**: Fokozatosan építsd fel, és minden funkciót tesztelj, amikor hozzáadod
5. **Kezeld a hibákat**: Mindig számolj azzal, hogy az API-hívások meghiúsulhatnak, és tervezz ennek megfelelően

## Források

- [Böngészőbővítmények dokumentációja](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Fetch API útmutató](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [Helyi tárhely útmutató](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [JSON-elemzés és -kezelés](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

Jó szórakozást valami hasznos és kreatív dolog elkészítéséhez! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->