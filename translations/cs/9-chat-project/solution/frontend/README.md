# Spuštění chatového frontendu

Nejprve spusťte [backend v Pythonu](../backend/python/README.md). Otevřete druhý terminál v této složce frontendu a spusťte:

```sh
npx http-server -p 3000
```

Otevřete `http://localhost:3000` a odešlete zprávu. Výchozí `BASE_URL` v `app.js` již odkazuje na `http://localhost:5000`. Změňte ji pouze v případě, že váš backend naslouchá na jiné adrese.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->