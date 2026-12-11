# Carbon Trigger böngészőbővítmény: kész kód

Ez a bővítmény az ingyenes [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) segítségével jeleníti meg a villamos energia előre jelzett szén-dioxid-intenzitását Nagy-Britannia egy irányítószám-területén. A kilowattóránkénti CO₂-grammban megadott érték azt becsüli meg, hogy egy egységnyi villamos energia előállítása mekkora kibocsátással jár. Nem a háztartásod villamosenergia-fogyasztását méri.

![a kész bővítmény, amely londoni szén-dioxid-adatokat jelenít meg (SW1A)](../../../../translated_images/hu/2.1dae52ff08042246.webp)

## Első lépések

Telepítsd a [Node.js-t és az npm-et](https://nodejs.org/en/download), majd nyiss meg egy terminált ebben a mappában.

Telepítsd az összes szükséges csomagot:

```
npm ci
```

A bővítmény összeállítása webpackkel

```
npm run build
```

Az Edge-ben nyisd meg a Bővítmények panelt, és kapcsold be a **Fejlesztői módot,**, majd válaszd a **Kicsomagolt bővítmény betöltése**, lehetőséget, és válaszd ki a `dist` mappát. Nyisd meg az előugró ablakot, és adj meg egy irányítószám-területet, például `SW1A`, `RG41` vagy `TF8`. Az API használatához nincs szükség kulcsra vagy regisztrációra. Csak Nagy-Britanniát fedi le, ezért ha máshol élsz, próbáld ki az alábbi példák egyikét.

![telepítés](../../../../translated_images/hu/install-on-edge.78634f02842c4828.webp)

Az előugró ablakban megjelenik a régió, az előre jelzett szén-dioxid-intenzitás, valamint a földgázból és szénből előállított villamos energia százalékos aránya. Az ikon színes pontja a szén-dioxid-intenzitást jelzi. A pont ötletét a [Energy Lollipop bővítmény](https://energylollipop.com/) ihlette, amely a kaliforniai kibocsátásokat mutatja be.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->