# Carbon Trigger böngészőbővítmény: kezdőkód

Készítsen egy felugró ablakot, amely megkeresi az elektromos áram előrejelzett szén-dioxid-intenzitását egy nagy-britanniai irányítószám-körzetben. Az ingyenes [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) kilowattóránkénti CO₂-grammban adja meg az értéket, nem azt, hogy mennyi áramot használ a háztartása.

![a kész bővítmény, amely London szén-dioxid-adatait mutatja (SW1A)](../../../../translated_images/hu/2.1dae52ff08042246.webp)

## Első lépések

Telepítse a [Node.js-t és az npm-et](https://nodejs.org/en/download), majd nyisson meg egy terminált ebben a mappában.

Telepítse az összes szükséges csomagot:

```
npm ci
```

Építse fel a bővítményt webpackkel

```
npm run build
```

Az Edge-ben nyissa meg a Bővítmények panelt, kapcsolja be a **Fejlesztői módot**, , válassza a **Kicsomagolt betöltése**, lehetőséget, és válassza ki a `dist` mappát. Az indító verzió megjeleníti a felugró ablakot, de az űrlap elküldése még nem kér le adatot. A működés hozzáadásához kövesse az [űrlapok és a helyi tárhely használatáról szóló leckét](../2-forms-browsers-local-storage/README.md) .

![telepítés](../../../../translated_images/hu/install-on-edge.78634f02842c4828.webp)

Ha egy működő példával szeretné összehasonlítani a munkáját, próbálja ki a [kész bővítményt](../solution/README.md) az alábbi irányítószám-körzettel: `SW1A`. Nincs szüksége API-kulcsra vagy helyi címre.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->