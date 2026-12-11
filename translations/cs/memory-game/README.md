# Hra pexeso

Otáčejte vždy dvě karty najednou. Pokud se shodují, zůstanou odkryté; pokud ne, zapamatujte si, kde jste je viděli, a zkuste to znovu. Začněte s deskou 2 × 2 a potom vyzkoušejte větší mřížku se sudým počtem polí.

## Spuštění hry

Nainstalujte [Node.js](https://nodejs.org/) 26. V kořenovém adresáři repozitáře:

```bash
cd memory-game
npm ci
npm run dev
```

Otevřete `http://localhost:3000` (nebo adresu vypsanou v terminálu). Chcete-li vyzkoušet produkční verzi, zastavte vývojový server pomocí Ctrl+C, spusťte `npm run build` a potom `npm start`.

[Komponenta hry](../../../memory-game/components/MemoryGame.jsx) používá pole a obslužné funkce událostí představené v části [Základy JavaScriptu](../2-js-basics/README.md). Zkuste sledovat, co se stane s polem otočených karet po druhém kliknutí. [Průvodce testováním kurzu](../tests/README.md) vysvětluje, jak spouštět kontroly shod a opakovaného hraní.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->