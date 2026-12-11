# Változásnapló

Ez a napló azokat a változásokat emeli ki, amelyek befolyásolják, hogyan használják a tanulók és a közreműködők az angol nyelvű kurzust. A részletes ellenőrzésért, beleértve a függőségek forrásait és a teszteredményeket, lásd az [érvényesítési jelentést](./VALIDATION_REPORT.md).

## Még kiadatlan

- A kvízek mostantól csak a kiválasztott nyelvet töltik le, a perzsa kérdéseket pedig jobbról balra jelenítik meg. A banki irányítópult frissítésekor a fiók látható marad. A memóriajáték betűtípusok letöltése nélkül is lefordul.
- Frissítettük mind a 24 alapvető leckét tartalmazó, letölthető PDF-et. A kurzus CI-folyamata is elmenti az általa létrehozott PDF-et. Frissítettük az ikonfájlokat, a gépelős játék fájlneveit, a Microsoft Learn-hivatkozásokat és a bővítmény tesztelési útmutatóját.
- Új, fiók és modellletöltés nélkül használható gyakorlási lehetőséget adtunk az MI-projektekhez, valamint héjprogram-specifikus Python-beállítást. A teljes CI mostantól Windowson és macOS-en is teszteli a háttérrendszereket, és létrehozza a konfigurált fejlesztői konténert.

- Opcionális heti tanulási ellenőrzőlistát adtunk hozzá, és könnyen elérhetővé tettük a kód szerkesztőjét, valamint mindkét MI-projektet a kurzus indexéből. Az első öt lecke mostantól közvetlenül a saját lecke előtti és utáni kvízére hivatkozik.
- Lecseréltük a játékok helykitöltő utasításait, kijavítottuk a hibás Markdown-kódpéldákat, és összehangoltuk a csevegés beállítási és hibaelhárítási útmutatóját a FastAPI-megoldással.
- Frissítettük az [ügynököknek szóló közreműködői útmutatót](./AGENTS.md), és a kurzusdokumentáció ellenőrzései közé felvettük a közreműködőknek szóló Markdown- és GitHub-sablonokat.

## 2026-12-09 — Tantervi érvényesítés ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Leckénkénti pull request-ellenőrzéseket és heti teljes tesztfuttatást vezettünk be. A [tesztelési útmutató](./tests/README.md) ismerteti, hogyan futtathatók ugyanezek az ellenőrzések helyben.
- A böngészőbővítmény ingyenes, kulcsot nem igénylő, Nagy-Britanniára vonatkozó szén-dioxid-intenzitás-lekérdezésre váltott. Az MI-laborok mostantól OpenAI-kompatibilis végpontot is támogatnak, beleértve a helyi Ollamát.
- A banki megoldást összekapcsoltuk a kurzus API-jával, a ritkás klónokban is elérhetővé tettük a kvízadatokat, és kijavítottuk a tanulók által használt játékok és kvízek interakcióit.
- Lecseréltük a PDF-generátort, rögzítettük a Docsify webhely eszközeinek verzióit, és frissítettük a függőségeket. Az [ellenőrzés eredményei](./VALIDATION_REPORT.md) rögzítik az érvényesítéskori megállapításokat.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->