# Vytvořte rozšíření využívající API

## Přehled

API otevírají nekonečné možnosti pro kreativní vývoj webu! V tomto zadání si vyberete externí API a vytvoříte rozšíření prohlížeče, které řeší skutečný problém nebo uživatelům nabízí užitečné funkce.

## Pokyny

### Krok 1: Vyberte si API
Vyberte si API z tohoto výběru [bezplatných veřejných API](https://github.com/public-apis/public-apis). Zvažte tyto kategorie:

**Oblíbené možnosti pro začátečníky:**
- **Zábava**: [Dog CEO API](https://dog.ceo/dog-api/) pro náhodné obrázky psů
- **Počasí**: [OpenWeatherMap](https://openweathermap.org/api) pro aktuální údaje o počasí
- **Citáty**: [DummyJSON Quotes](https://dummyjson.com/docs/quotes) pro náhodné citáty
- **Zprávy**: [NewsAPI](https://newsapi.org/) pro aktuální titulky
- **Zajímavosti**: [Useless Facts API](https://uselessfacts.jsph.pl/) pro náhodné zajímavosti

### Krok 2: Naplánujte si rozšíření
Než začnete programovat, odpovězte na tyto plánovací otázky:
- Jaký problém vaše rozšíření řeší?
- Kdo je cílovým uživatelem?
- Jaká data budete ukládat do místního úložiště?
- Jak budete řešit selhání API nebo omezení počtu požadavků?

### Krok 3: Vytvořte rozšíření
Vaše rozšíření by mělo obsahovat:

**Požadované funkce:**
- Vstupní pole formuláře pro všechny potřebné parametry API
- Integraci API se správným ošetřením chyb
- Místní úložiště pro uživatelské předvolby nebo klíče API
- Přehledné a responzivní uživatelské rozhraní
- Indikátory načítání a zpětnou vazbu pro uživatele

**Požadavky na kód:**
- Používejte moderní funkce JavaScriptu (ES6+)
- Pro volání API používejte async/await
- Správně ošetřujte chyby pomocí bloků try/catch
- Přidejte smysluplné komentáře vysvětlující váš kód
- Dodržujte jednotné formátování kódu

### Krok 4: Otestujte a dolaďte
- Otestujte rozšíření s různými vstupy
- Ošetřete okrajové případy (bez připojení k internetu, neplatné odpovědi API)
- Ověřte, že rozšíření funguje i po restartování prohlížeče
- Přidejte uživatelsky přívětivé chybové zprávy

## Bonusové výzvy

Posuňte své rozšíření na další úroveň:
- Přidejte více koncových bodů API pro rozšíření funkcí
- Implementujte ukládání dat do mezipaměti, abyste omezili počet volání API
- Vytvořte klávesové zkratky pro běžné akce
- Přidejte funkce exportu a importu dat
- Implementujte možnosti přizpůsobení uživatelem

## Požadavky na odevzdání

1. **Funkční rozšíření prohlížeče**, které se úspěšně integruje s vybraným API
2. **Soubor README** s vysvětlením:
   - Které API jste si vybrali a proč
   - Jak rozšíření nainstalovat a používat
   - Zda jsou potřeba nějaké klíče API nebo další nastavení
   - Snímky obrazovky zachycující fungování vašeho rozšíření
3. **Přehledný, okomentovaný kód** odpovídající moderním postupům v JavaScriptu

## Hodnoticí kritéria

| Kritéria | Výborně (90-100%) | Pokročile (80-89%) | Rozvíjející se (70-79%) | Začátečník (60-69%) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **Integrace API** | Bezchybná integrace API s komplexním ošetřením chyb a zvládáním okrajových případů | Úspěšná integrace API se základním ošetřením chyb | API funguje, ale ošetření chyb je omezené | Integrace API má závažné nedostatky |
| **Kvalita kódu** | Přehledný, dobře okomentovaný moderní JavaScript dodržující osvědčené postupy | Dobrá struktura kódu s dostatečným množstvím komentářů | Kód funguje, ale potřebuje lepší organizaci | Nízká kvalita kódu s minimem komentářů |
| **Uživatelská zkušenost** | Vyladěné rozhraní s výbornými indikátory načítání a zpětnou vazbou pro uživatele | Dobré rozhraní se základní zpětnou vazbou pro uživatele | Základní rozhraní, které funguje přiměřeně | Špatná uživatelská zkušenost a matoucí rozhraní |
| **Místní úložiště** | Pokročilé využití místního úložiště s ověřováním a správou dat | Správná implementace místního úložiště pro klíčové funkce | Základní implementace místního úložiště | Minimální nebo nesprávné využití místního úložiště |
| **Dokumentace** | Komplexní soubor README s pokyny k nastavení a snímky obrazovky | Dobrá dokumentace pokrývající většinu požadavků | Základní dokumentace, které chybí některé podrobnosti | Špatná nebo chybějící dokumentace |

## Tipy na začátek

1. **Začněte jednoduše**: Vyberte si API, které nevyžaduje složitou autentizaci
2. **Přečtěte si dokumentaci**: Důkladně se seznamte s koncovými body a odpověďmi vybraného API
3. **Naplánujte si uživatelské rozhraní**: Než začnete programovat, načrtněte si rozhraní svého rozšíření
4. **Často testujte**: Postupujte po malých krocích a každou funkci po přidání otestujte
5. **Ošetřujte chyby**: Vždy počítejte s tím, že volání API může selhat, a podle toho se připravte

## Zdroje

- [Dokumentace k rozšířením prohlížeče](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Průvodce rozhraním Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [Výukový kurz místního úložiště](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [Zpracování a práce s JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

Bavte se při tvorbě něčeho užitečného a kreativního! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->