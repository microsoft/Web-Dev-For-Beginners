# Memóriajáték

Egyszerre két kártyát fordíts fel. Ha egyeznek, felfordítva maradnak; ha nem, jegyezd meg, hol láttad őket, és próbálkozz újra. Kezdj egy 2 × 2-es táblával, majd próbálj ki egy nagyobb, páros rácsot.

## A játék futtatása

Telepítsd a [Node.js](https://nodejs.org/) 26-os verzióját. A tároló gyökérkönyvtárából:

```bash
cd memory-game
npm ci
npm run dev
```

Nyisd meg a `http://localhost:3000` címet (vagy a terminálodban megjelenő címet). Az éles verzió kipróbálásához állítsd le a fejlesztői szervert a Ctrl+C billentyűkombinációval, futtasd a `npm run build` parancsot, majd a `npm start` parancsot.

A [játékelem](../../../memory-game/components/MemoryGame.jsx) a [JavaScript alapjai](../2-js-basics/README.md) részben bemutatott tömböket és eseménykezelőket használja. Próbáld végigkövetni, mi történik a felfordított kártyák tömbjével a második kattintás után. A [tanfolyam tesztelési útmutatója](../tests/README.md) elmagyarázza, hogyan futtathatod az egyezéseket és az újrajátszást ellenőrző teszteket.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->