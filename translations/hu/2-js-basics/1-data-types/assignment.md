# Adattípusok gyakorlása: E-kereskedelmi bevásárlókosár

## Útmutató

Képzeld el, hogy egy modern e-kereskedelmi bevásárlókosár-rendszert építesz. Ez a feladat segít megérteni, hogyan működnek együtt a különböző JavaScript-adattípusok valós alkalmazások létrehozásakor.

### A feladatod

Készíts átfogó elemzést arról, hogyan használnád a JavaScript-adattípusokat egy bevásárlókosár-alkalmazásban. A hét primitív adattípus mindegyikéhez és az objektumokhoz:

1. **Azonosítsd** az adattípust és annak célját
2. **Magyarázd el**, miért ez az adattípus a legjobb választás a bevásárlókosár bizonyos funkcióihoz
3. **Adj** valósághű kódpéldákat, amelyek bemutatják az adattípus működését
4. **Írd le**, hogyan lép kapcsolatba ez az adattípus a bevásárlókosár más részeivel

### A bemutatandó adattípusok

**Primitív adattípusok:**
- **String**: Terméknevek, leírások, felhasználói adatok
- **Number**: Árak, mennyiségek, adószámítások
- **Boolean**: Termékek elérhetősége, felhasználói beállítások, kosár állapota
- **Null**: Szándékosan üres értékek (például hiányzó kedvezménykódok)
- **Undefined**: Inicializálatlan értékek vagy hiányzó adatok
- **Symbol**: Egyedi azonosítók (haladó használat)
- **BigInt**: Nagy pénzügyi számítások (haladó használat)

**Referenciatípusok:**
- **Object**: Termékadatok, felhasználói profilok, a kosár tartalma
- **Array**: Terméklista, rendelési előzmények, kategóriák

### Példaformátum az egyes adattípusokhoz

Minden adattípus esetében így építsd fel a válaszodat:

````markdown
## [Data Type Name]

**Purpose in Shopping Cart:** [Explain what this data type does]

**Why This Type:** [Explain why this is the best choice]

**Code Example:**
```javascript
// Your realistic code example here
```

**Real-world Usage:** [Describe how this would work in practice]

**Interactions:** [Explain how this data type works with others]
````

### Bónuszfeladatok

1. **Típuskonverzió**: Mutass be egy példát arra, amikor a JavaScript automatikusan átalakítja az adattípusokat a bevásárlókosárban (pl. string "5" + number 10)

2. **Adatellenőrzés**: Mutasd be, hogyan ellenőriznéd feldolgozás előtt, hogy a felhasználói bevitel a megfelelő adattípusú-e

3. **Teljesítménnyel kapcsolatos szempontok**: Magyarázd el, mikor választanál teljesítménybeli okokból egyik adattípust a másik helyett

### Beadási útmutató

- Készíts egy markdown-dokumentumot, amelyben minden adattípushoz egyértelmű címsor tartozik
- Mellékelj működő JavaScript-kódpéldákat
- Használj valósághű e-kereskedelmi helyzeteket a példáidban
- Világosan magyarázd el az érvelésedet, hogy a kezdők is megértsék
- Teszteld a kódpéldáidat, hogy megbizonyosodj a helyes működésükről

## Értékelési szempontok

| Szempont | Kiváló (90-100%) | Jártas (80-89%) | Fejlődő (70-79%) | Fejlesztendő (70% alatt) |
|----------|---------------------|---------------------|---------------------|------------------------------|
| **Adattípusok lefedettsége** | Mind a 7 primitív típus, valamint az objektumok/tömbök részletes magyarázattal szerepelnek | 6-7 adattípus szerepel jó magyarázattal | 4-5 adattípus szerepel alapvető magyarázattal | Kevesebb mint 4 adattípus szerepel, vagy a magyarázatok minimálisak |
| **Kódpéldák** | Minden példa valósághű, működőképes és jól kommentált | A legtöbb példa működik és kapcsolódik az e-kereskedelemhez | Néhány példa működik, de általános jellegű lehet | A kódpéldák hiányosak vagy nem működnek |
| **Valós alkalmazás** | Minden adattípus egyértelműen kapcsolódik a bevásárlókosár gyakorlati funkcióihoz | Jó kapcsolat az e-kereskedelmi helyzetekkel | Valamennyire kapcsolódik a bevásárlókosár kontextusához | Korlátozottan mutat be valós alkalmazást |
| **Technikai pontosság** | Minden technikai információ helyes, és mély megértést bizonyít | A technikai információk többsége pontos | Általánosságban pontos, kisebb hibákkal | Jelentős technikai hibákat tartalmaz |
| **Kommunikáció** | A magyarázatok világosak, kezdőbarátok és jól rendszerezettek | Jó, többnyire világos magyarázatok | A magyarázatok érthetők, de nem mindig világosak | A magyarázatok nem egyértelműek vagy rosszul rendszerezettek |
| **Bónuszelemek** | Több bónuszfeladatot is kiválóan old meg | Egy vagy több bónuszfeladatot jól old meg | Megpróbálkozik bónuszfeladatokkal, vegyes eredménnyel | Nem próbálkozik bónuszfeladatokkal |

### Tanulási célok

A feladat elvégzésével:
- ✅ **Megérted** a hét JavaScript-primitív adattípust és azok felhasználását
- ✅ **Alkalmazod** az adattípusokat valós programozási helyzetekben
- ✅ **Elemzed**, hogy mikor érdemes különböző célokra meghatározott adattípusokat választani
- ✅ **Létrehozol** működő kódpéldákat, amelyek bemutatják az adattípusok használatát
- ✅ **Elmagyarázol** technikai fogalmakat kezdőbarát nyelven
- ✅ **Összekapcsolod** az alapvető programozási fogalmakat a gyakorlati alkalmazásokkal

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->