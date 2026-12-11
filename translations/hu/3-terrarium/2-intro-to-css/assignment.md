# CSS-refaktorálási feladat

## Célkitűzés

Alakítsd át a terráriumprojektedet modern CSS-elrendezési technikák használatára! A jelenlegi abszolút pozicionálási megoldást refaktoráld úgy, hogy **Flexboxot** vagy **CSS Gridet** használj a könnyebben karbantartható és reszponzívabb kialakítás érdekében. Ez a feladat arra ösztönöz, hogy modern CSS-szabványokat alkalmazz, miközben megőrzöd a terráriumod látványos megjelenését.

A különböző elrendezési módszerek használatának idejét és módját felismerni a modern webfejlesztés egyik alapvető készsége. Ez a gyakorlat a hagyományos pozicionálási technikákat a korszerű CSS-elrendezési rendszerekkel kapcsolja össze.

## A feladat lépései

### 1. fázis: Elemzés és tervezés
1. **Nézd át a terráriumod jelenlegi kódját** - Azonosítsd, mely elemek használnak jelenleg abszolút pozicionálást
2. **Válaszd ki az elrendezési módszert** - Döntsd el, hogy a Flexbox vagy a CSS Grid illik jobban a tervezési céljaidhoz
3. **Vázold fel az új elrendezés szerkezetét** - Tervezd meg, hogyan rendeződnek el a tárolók és a növényelemek

### 2. fázis: Megvalósítás
1. **Készíts egy új változatot** a terráriumprojektedből egy külön mappában
2. **Szükség szerint frissítsd a HTML-struktúrát** a választott elrendezési módszer támogatásához
3. **Refaktoráld a CSS-t** Flexbox vagy CSS Grid használatára az abszolút pozicionálás helyett
4. **Őrizd meg a vizuális egységet** - Gondoskodj róla, hogy a növényeid és a terrárium üvege ugyanott jelenjenek meg
5. **Valósítsd meg a reszponzív működést** - Az elrendezésnek gördülékenyen kell alkalmazkodnia a különböző képernyőméretekhez

### 3. fázis: Tesztelés és dokumentálás
1. **Teszteld több böngészőben** - Ellenőrizd, hogy a kialakítás működik-e Chrome, Firefox, Edge és Safari böngészőben
2. **Reszponzív tesztelés** - Ellenőrizd az elrendezést mobil-, táblagép- és asztali képernyőméreteken
3. **Dokumentáció** - Fűzz megjegyzéseket a CSS-hez az elrendezési döntéseid magyarázatával
4. **Képernyőképek** - Készíts képernyőképeket a terráriumodról különböző böngészőkben és képernyőméreteken

## Technikai követelmények

### Az elrendezés megvalósítása
- **Válassz EGYET**: A Flexboxot VAGY a CSS Gridet valósítsd meg (de ugyanazokhoz az elemekhez ne használd mindkettőt)
- **Reszponzív kialakítás**: Használj relatív mértékegységeket (`rem`, `em`, `%`, `vw`, `vh`) rögzített pixelek helyett
- **Akadálymentesség**: Őrizd meg a megfelelő szemantikus HTML-struktúrát és az alternatív szövegeket
- **Kódminőség**: Használj egységes elnevezési konvenciókat, és rendezd logikusan a CSS-t

### Alkalmazandó modern CSS-funkciók
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### Böngészőtámogatási követelmények
- **Chrome/Edge**: Legutóbbi 2 verzió
- **Firefox**: Legutóbbi 2 verzió  
- **Safari**: Legutóbbi 2 verzió
- **Mobilböngészők**: iOS Safari, Chrome Mobile

## Leadandó anyagok

1. **Frissített HTML-fájl** javított szemantikus struktúrával
2. **Refaktorált CSS-fájl** modern elrendezési technikák használatával
3. **Képernyőkép-gyűjtemény** amely bemutatja a böngészők közötti kompatibilitást:
   - Asztali nézet (1920x1080)
   - Táblagépnézet (768x1024) 
   - Mobilnézet (375x667)
   - Legalább 2 különböző böngésző
4. **README.md fájl** amely dokumentálja:
   - Az elrendezési módszer kiválasztását (Flexbox vagy Grid) és a választás indoklását
   - A refaktorálás során felmerült nehézségeket
   - A böngészőkompatibilitással kapcsolatos megjegyzéseket
   - A kód futtatására vonatkozó útmutatót

## Értékelési szempontok

| Szempont | Kiemelkedő (4) | Jó (3) | Fejlődő (2) | Kezdő (1) |
|----------|---------------|----------------|---------------|---------------|
| **Az elrendezés megvalósítása** | A Flexbox vagy a Grid mesteri használata, fejlett funkciókkal; teljesen reszponzív/Helyes megvalósítás, jó reszponzív viselkedéssel | Alapszintű megvalósítás, kisebb reszponzív problémákkal | Hiányos vagy hibás elrendezés-megvalósítás | Kódminőség |
| **Tiszta, jól rendszerezett CSS, értelmes megjegyzésekkel és egységes elnevezésekkel** | Jó rendszerezés, néhány megjegyzéssel | Megfelelő rendszerezés, kevés megjegyzéssel | Rossz rendszerezés; nehezen érthető | Böngészők közötti kompatibilitás |
| **Tökéletes egyezés az összes előírt böngészőben, képernyőképekkel alátámasztva** | Jó kompatibilitás, dokumentált kisebb eltérésekkel | Néhány kompatibilitási probléma, amely nem akadályozza a működést | Jelentős kompatibilitási problémák vagy hiányzó tesztelés | Reszponzív kialakítás |
| **Kivételes, mobilközpontú megközelítés gördülékeny töréspontokkal** | Jó reszponzív viselkedés megfelelő töréspontokkal | Alapvető reszponzív funkciók néhány elrendezési problémával | Korlátozott vagy hibás reszponzív viselkedés | Dokumentáció |
| **Átfogó README részletes magyarázatokkal és meglátásokkal** | Jó dokumentáció, amely minden előírt elemet lefed | Alapvető dokumentáció, kevés magyarázattal | Hiányos vagy elmaradt dokumentáció | Hasznos források |

## Elrendezési módszerekről szóló útmutatók

### Teljes útmutató a Flexboxhoz
- 📖 [Teljes útmutató a CSS Gridhez](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [A rácsos elrendezés kapcsolata más elrendezési módszerekkel](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [Böngészőtesztelő eszközök](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### A böngésző fejlesztői eszközeinek reszponzív nézete
- 🛠️ [Can I Use – funkciótámogatás](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [BrowserStack – böngészők közötti tesztelés](https://caniuse.com/)
- 🛠️ [Kódminőségi eszközök](https://www.browserstack.com/)

### CSS-ellenőrző
- ✅ [HTML-ellenőrző](https://jigsaw.w3.org/css-validator/)
- ✅ [WebAIM kontrasztellenőrző](https://validator.w3.org/)
- ✅ [Bónuszfeladatok](https://webaim.org/resources/contrastchecker/)

## Fejlett elrendezések

🌟 **Valósítsd meg a Flexboxot ÉS a Gridet a kialakításod különböző részeiben**: Animációk beépítése
🌟 **Adj hozzá olyan CSS-átmeneteket vagy animációkat, amelyek együttműködnek az új elrendezéseddel**: Sötét mód
🌟 **Valósíts meg CSS egyéni tulajdonságokon alapuló témaváltót**: Konténerlekérdezések
🌟 **Használj modern konténerlekérdezési technikákat a komponensek szintjén történő reszponzivitáshoz**: Ne feledd

> 💡 **Nem csupán az a cél, hogy működjön, hanem az is, hogy megértsd, MIÉRT ez a választott elrendezési módszer a legjobb megoldás ehhez a konkrét tervezési kihíváshoz**: A cél nem csupán az, hogy működjön, hanem hogy megértsd, MIÉRT ez a választott elrendezési módszer a legjobb megoldás ehhez a konkrét tervezési kihíváshoz!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->