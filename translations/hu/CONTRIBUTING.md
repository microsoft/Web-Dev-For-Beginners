# Közreműködés

Ez a projekt örömmel fogadja a közreműködéseket és javaslatokat. A legtöbb közreműködéshez el kell
fogadnod egy közreműködői licencszerződést (CLA), amelyben kijelented, hogy jogodban áll
megadni nekünk a közreműködésed felhasználásának jogait, és ezt ténylegesen meg is teszed. További részletekért látogass el ide:
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

Pull request beküldésekor egy CLA-bot automatikusan megállapítja, hogy szükséges-e
CLA-t benyújtanod, és ennek megfelelően címkézi fel a PR-t (például címkével vagy megjegyzéssel). Egyszerűen kövesd a
bot utasításait. Ezt csak egyszer kell megtenned az összes, a CLA-nkat használó tárházban. Kérjük, azt is próbáld meg elmondani, miért végezted el a módosítást, hogy jobban megértsük a kérésedet.

A projekt a [Microsoft nyílt forráskódú magatartási kódexét](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon) alkalmazza.
További információért tekintsd meg a [Magatartási kódex GYIK-et](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
vagy további kérdéseiddel, illetve észrevételeiddel fordulj az [opencode@microsoft.com](mailto:opencode@microsoft.com) címhez.

## CI és tesztelés

Minden leckéhez automatizált ellenőrzések tartoznak a [Lecke CI-munkafolyamatban](../../.github/workflows/lesson-ci.yml). A kizárólag tartalmi leckéken Markdown-lintelés és helyi hivatkozások ellenőrzése történik. A futtatható projektek az adott projektre vonatkozó telepítési, buildelési és tesztelési lépéseken is átesnek: Chromium a böngészőbeli interakciókhoz, pytest a Python-példákhoz, valamint API-tesztek a bankhoz. A heti futtatás minden leckét tesztel. A **CI-összefoglaló** ellenőrzés leckénként jeleníti meg az eredményeket.

- A tesztek a [`tests/`](./tests/README.md) mappában találhatók, nem a leckemappákban, így a tanulók által megnyitott kód egyszerű marad.
- A számítógépeden való futtatásukhoz kövesd a [Tesztek futtatása a számítógépeden](./tests/README.md#run-the-tests-on-your-computer) útmutatót.
- Ha leckét vagy futtatható projektet adsz hozzá, kövesd az [Új lecke tesztjének hozzáadása](./tests/README.md#add-a-test-for-a-new-lesson) útmutatót.
- A pull requestekhez soha nincs szükség titkos adatokra. A valódi LLM-et hívó tesztek csak heti vagy kézi futtatáskor futnak.
- A külső hivatkozásokat hetente ellenőrzi a [Hivatkozások munkafolyamat](../../.github/workflows/links.yml), amely hibás hivatkozásokat felsoroló issue-t nyit.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->