# A csevegőfelület futtatása

Először indítsd el a [Python háttérszolgáltatást](../backend/python/README.md). Nyiss egy második terminált ebben a frontendmappában, és futtasd:

```sh
npx http-server -p 3000
```

Nyisd meg a `http://localhost:3000` fájlt, és küldj egy üzenetet. Az alapértelmezett `BASE_URL` a `app.js` fájlban már a `http://localhost:5000` címre mutat. Csak akkor módosítsd, ha a háttérszolgáltatásod másik címen figyel.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->