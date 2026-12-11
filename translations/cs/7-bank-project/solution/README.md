# Bankovní aplikace

> Ukázkové řešení projektu bankovní aplikace vytvořené pomocí čistého HTML5, CSS a JavaScriptu (bez použití frameworků a knihoven).

## Spuštění aplikace

Nejdřív se ujistěte, že běží [API server](../api/README.md).

Použijte webový server, který neznámé cesty přesměrovává na `index.html`. [Node.js](https://nodejs.org) už máte nainstalovaný ze spouštění API:

1. Otevřete druhý terminál v `7-bank-project/solution`.
2. Spusťte `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Pokud npm požádá o instalaci `http-server`, potvrďte ji. Proxy přesměrovává neznámé cesty zpět na domovskou stránku, takže obnovením `/dashboard` načtete aplikaci.
3. Otevřete `http://localhost:3000` v prohlížeči. Na řídicím panelu se zobrazuje název účtu a částky jsou formátovány podle měny účtu. Barvy odpovídají světlému nebo tmavému nastavení vašeho zařízení.

Chcete-li si aplikaci hned vyzkoušet, přihlaste se pomocí ukázkového účtu `test`. Účty, které zaregistrujete, ukládá API do paměti, takže po zastavení API serveru zmizí. Aplikace uchovává přihlášený účet pouze v úložišti prohlížeče `localStorage`, stejně jako v [lekci o správě stavu](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->