# Banki alkalmazás

> Példamegoldás a banki alkalmazás projekthez, amely vanilla HTML5, CSS és JavaScript használatával készült (keretrendszerek és könyvtárak nélkül).

## Az alkalmazás futtatása

Először győződj meg arról, hogy fut az [API-kiszolgáló](../api/README.md).

Használj olyan webszervert, amely az ismeretlen útvonalakat a `index.html` címre irányítja. Az API elindításához már telepítetted a [Node.js](https://nodejs.org)-t:

1. Nyiss egy második terminált a következő helyen: `7-bank-project/solution`.
2. Futtasd a következőt: `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Ha az npm a `http-server` telepítését kéri, hagyd jóvá. A proxy az ismeretlen útvonalakat visszairányítja a kezdőlapra, így az `/dashboard` frissítése betölti az alkalmazást.
3. Nyisd meg a böngésződben a következőt: `http://localhost:3000`. Az irányítópult megjeleníti a fiók nevét, az összegeket pedig a fiók pénznemében formázza. A színei igazodnak az eszközöd világos vagy sötét beállításához.

Az azonnali kipróbáláshoz jelentkezz be a `test` mintafiókkal. A regisztrált fiókokat az API memóriában tárolja, ezért eltűnnek, amikor leállítod az API-kiszolgálót. Az alkalmazás csak a bejelentkezett fiókot tárolja a böngésződ `localStorage` tárhelyén, ahogy az [állapotkezelési leckében](../4-state-management/README.md) is szerepel.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->