# Webfejlesztés kezdőknek

Kezdd a [kurzus indexével](./README.md) és a [közreműködési útmutatóval](./CONTRIBUTING.md). A 24 alaplecke a [oldalsávban](./docs/_sidebar.md) található sorrendben követi egymást. A kódszerkesztőnek, az AI-projekteknek, a kvízalkalmazásnak és a memóriajátéknak saját belépési pontja van. Minden projekt önálló: egy gyökérbeli `npm ci` telepíti a PDF-eszközöket, nem az összes példát.

## Szerkeszd a tanulók által használt forrásfájlokat

- Dolgozz egy ágon. Az utasítások módosítása előtt olvasd el a leckét, a feladatát, valamint a hozzá tartozó kezdő- és megoldási fájlokat. A parancsokat, fájlneveket, kódmintákat és a tanuló által látottakat tartsd összhangban.
- A HTML-, CSS- és JavaScript-leckék maradjanak keretrendszer nélküliek. Egy `your-work/` mappa szándékosan lehet hiányos; ne cseréld le a megoldásra. A teszteszközöket tartsd a [`tests/`](./tests/README.md) mappában.
- Az angol forrást szerkeszd, **ne** a generált `translations/`, `translation/`, `translated_images/` fájlokat vagy a Co-op Translator által megjelölt blokkokat. A kvíz adatai mások: a [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) alkalmazásbemeneteket tartalmaz, és csak angol nyelvű checkout esetén is elérhetőnek kell maradnia.
- Relatív hivatkozásokat használj a tényleges lecke README-fájljára vagy az eszközre (ügyelj a kis- és nagybetűkre). Adj alt szöveget a képekhez. Ellenőrizd a kódkerítéssel ellátott példákat a nekik szánt környezetben; ha függvénybe vagy osztályba valók, ezt jelezd.
- Soha ne véglegesíts hitelesítő adatokat. Gyakorláshoz és teszteléshez használd a [helyi visszhangszervert](./10-ai-framework-project/solution/README.md#practice-without-a-model); az éles hívások nem kötelezőek. Ne tedd nyilvánosan elérhetővé a tanuló hitelesítő adataival működő fejlesztőkiszolgálóját.

## A megfelelő projekt futtatása

Használd [a fejlesztői konténerben](../../.devcontainer/devcontainer.json) megadott Node-verzió főverzióját, és futtasd a `npm ci` parancsot abban a projektben, amelyik a lockfile-t tartalmazza. Telepítési hiba javításához ne töröld a lockfile-okat. Az előfeltételeket és az első futtatás lépéseit a hivatkozott útmutatókban találod.

| Projekt | Hol kezdd |
| --- | --- |
| Docsify webhely | A repository gyökerét szolgáld ki, ne a `docs/` mappát. Például futtasd a `python -m http.server 3000 --bind 127.0.0.1` parancsot, majd nyisd meg a `http://127.0.0.1:3000/` címet. |
| Terrárium és gépelős játék | Nyisd meg a megoldás `index.html` mappáját egy statikus kiszolgálóval, például a VS Code Live Serverrel. Nem kell csomagot telepíteni vagy buildet készíteni. |
| Űrjáték | A [`6-space-game/solution`](./6-space-game/solution/README.md) mappában futtasd a `npm start` parancsot. Az egyes leckéknek is megvan a saját kezdő- és megoldási mappájuk. |
| Böngészőbővítmény | A [`5-browser-extension/solution`](./5-browser-extension/solution/README.md) mappában futtasd a `npm ci` és a `npm run build` parancsot. Töltsd be a `dist/` mappát kicsomagolt bővítményként fejlesztői módban. A kezdő verzió ellenőrzésekor külön készíts buildet a `start/` mappából. |
| Bank | Indítsd el az [API-t](./7-bank-project/api/README.md), és egy második terminálban szolgáld ki a [frontendet](./7-bank-project/solution/README.md). Futtasd a `npm test` parancsot a `7-bank-project/api` mappában. |
| Kvíz és memóriajáték | A [`quiz-app`](./quiz-app/README.md) vagy a [`memory-game`](./memory-game/README.md) mappában futtasd a `npm ci` parancsot, majd a `npm run dev` parancsot. Mindkettőhöz tartozik éles build (`npm run build`). |
| AI-projektek | Használd a [chat háttér- és frontendjét](./9-chat-project/solution/README.md), vagy az [AI-keretrendszer megoldását](./10-ai-framework-project/solution/README.md). Csak a kiválasztott szolgáltatóhoz állítsd be a `LLM_BASE_URL`, `LLM_MODEL` és `LLM_API_KEY` változókat. |

## Mielőtt pull requestet nyitsz

Az érintett egységre vonatkozóan kövesd [a helyi tesztelési útmutatót](./tests/README.md). A [`tests/lessons.json`](../../tests/lessons.json) határozza meg, hogy mely fájlok indítják el az egyes leckék ellenőrzését, és mely ellenőrzések vonatkoznak rájuk. A kizárólag tartalmi leckéken Markdown-lintelés és helyi hivatkozás-ellenőrzés fut; a futtatható egységeken a megfelelő build- és tesztfeladatok is. Viselkedés módosításakor az egység meglévő specifikációját használd.

Új lecke esetén frissítsd a kurzus hivatkozásait, a tesztjegyzéket és a munkafolyamat-szűrőket az [Új lecke tesztjének hozzáadása](./tests/README.md#add-a-test-for-a-new-lesson) leírása szerint. A [heti hivatkozás-ellenőrzés](../../.github/workflows/links.yml) külső webhelyeket is felkeres; egy blokkolt kérés nem bizonyítja, hogy az oldal megszűnt. A tanulók által látható változásokat rögzítsd a [változásnaplóban](./CHANGELOG.md). A PR-ben írd le, mi változott, és mit ellenőriztél.

A közzétett kurzus-PDF frissítésekor futtasd a `npm run convert` parancsot a gyökérből, miután telepítetted a függőségeit és a Playwright Chromiumot. Véglegesítsd a `pdf/readme.pdf` fájlt a megfelelő leckemódosításokkal együtt. A generátor hibát jelez, ha hiányzik egy illusztráció; a hivatkozott videóbélyegképek videóhivatkozásként jelennek meg nyomtatáskor. A PR-ben írd le, mi változott, és mit ellenőriztél.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->