# Böngészőbővítmény készítése

A böngészőbővítmények készítése szórakoztató és érdekes módja annak, hogy az alkalmazásaid teljesítményéről gondolkodj, miközben egy másik típusú webes erőforrást hozol létre. Ez a modul bemutatja a böngészők működését, a böngészőbővítmények telepítését, űrlapok készítését, API-k hívását és a helyi tárhely használatát, valamint azt, hogyan mérheted fel és javíthatod webhelyed teljesítményét.

Egy Edge-en, Chrome-ban és Firefoxban is működő böngészőbővítményt készítesz. Ez a bővítmény, amely egy nagyon konkrét feladatra szabott mini weboldalhoz hasonlít, az ingyenes [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) segítségével ellenőrzi egy régió szén-dioxid-intenzitását és villamosenergia-termelési összetételét, majd adatot szolgáltat a régió karbonlábnyomáról. Az API-t Nagy-Britannia Nemzeti Energiarendszer-üzemeltetője működteti (NESO), nem igényel API-kulcsot vagy regisztrációt, és Nagy-Britannia régióira terjed ki.

Írj be egy irányítószám-körzetet, például `SW1A` , hogy lásd az adott régióban egy kilowattóra villamos energia előállításának előre jelzett kibocsátását. Ez nem a háztartásod fogyasztásának adata. Ha Nagy-Britannián kívül élsz, akkor is elvégezheted a teljes feladatot: hasonlítsd össze `SW1A` és `RG41`. Mindkettő nyilvános példa; nem kell megadnod a saját címedet.

## Témakörök

1. [A böngészőről](1-about-browsers/README.md)
2. [Űrlapok és helyi tárhely](2-forms-browsers-local-storage/README.md)
3. [Háttérfeladatok és teljesítmény](3-background-tasks-and-performance/README.md)

## Próbáld ki az elkészült bővítményt

![az elkészült bővítmény, amely London szén-dioxid-adatait mutatja (SW1A)](../../../translated_images/hu/2.1dae52ff08042246.webp)

Kövesd az [elkészült bővítmény útmutatóját](./solution/README.md) a böngészőbe való betöltéséhez. Az automatikus felugróablak-ellenőrzések futtatásához készítsd el a kiinduló és a kész változatot is, majd kövesd a [tesztelési útmutatót](../tests/README.md) és futtasd a `npx playwright test specs/05-browser-extension.spec.ts` parancsot innen: `tests/`.

## Köszönetnyilvánítás

A webes karbonjelző ötletét Asim Hussain vetette fel, aki a Microsoft Green Cloud Advocacy csapatának vezetője és a [Green Principles](https://principles.green/)című könyv szerzője. Eredetileg egy [weboldal-projektként indult](https://github.com/jlooper/green).

A böngészőbővítmény felépítésére hatással volt [Adebola Adeniran COVID-bővítménye](https://github.com/onedebos/covtension).

A „pont” ikonrendszer mögötti koncepciót a(z) [Energy Lollipop](https://energylollipop.com/) nevű, kaliforniai kibocsátási adatokat bemutató böngészőbővítmény ikonszerkezete ihlette.

Ezeket a leckéket ♥️-lel írta [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->