# Zadání refaktoringu CSS

## Cíl

Transformujte svůj projekt terária tak, aby používal moderní techniky rozvržení CSS! Refaktorujte současný přístup s absolutním umisťováním a použijte **Flexbox** nebo **CSS Grid** pro lépe udržovatelný a responzivní design. Toto zadání vás vyzývá k použití moderních standardů CSS při zachování vizuální přitažlivosti vašeho terária.

Porozumění tomu, kdy a jak používat různé metody rozvržení, je klíčovou dovedností moderního vývoje webových stránek. Toto cvičení propojuje tradiční techniky umisťování se současnými systémy rozvržení CSS.

## Pokyny k zadání

### Fáze 1: Analýza a plánování
1. **Projděte si současný kód terária** - Určete, které prvky aktuálně používají absolutní umisťování
2. **Zvolte metodu rozvržení** - Rozhodněte, zda vašim cílům návrhu lépe vyhovuje Flexbox, nebo CSS Grid
3. **Načrtněte novou strukturu rozvržení** - Naplánujte, jak budou uspořádány kontejnery a prvky s rostlinami

### Fáze 2: Implementace
1. **Vytvořte novou verzi** projektu terária v samostatné složce
2. **Podle potřeby aktualizujte strukturu HTML**, aby podporovala zvolenou metodu rozvržení
3. **Refaktorujte CSS** a použijte Flexbox nebo CSS Grid místo absolutního umisťování
4. **Zachovejte vizuální konzistenci** - Zajistěte, aby se vaše rostliny a nádoba terária zobrazovaly na stejných pozicích
5. **Implementujte responzivní chování** - Rozvržení by se mělo plynule přizpůsobovat různým velikostem obrazovky

### Fáze 3: Testování a dokumentace
1. **Testování napříč prohlížeči** - Ověřte, že váš návrh funguje v prohlížečích Chrome, Firefox, Edge a Safari
2. **Testování responzivity** - Otestujte rozvržení na obrazovkách mobilů, tabletů a počítačů
3. **Dokumentace** - Doplňte do CSS komentáře vysvětlující vaše volby rozvržení
4. **Snímky obrazovky** - Pořiďte snímky terária v různých prohlížečích a při různých velikostech obrazovky

## Technické požadavky

### Implementace rozvržení
- **Zvolte JEDNU možnost**: Implementujte buď Flexbox, NEBO CSS Grid (ne obojí pro stejné prvky)
- **Responzivní design**: Používejte relativní jednotky (`rem`, `em`, `%`, `vw`, `vh`) místo pevných pixelů
- **Přístupnost**: Zachovejte správnou sémantickou strukturu HTML a alternativní texty
- **Kvalita kódu**: Používejte jednotné konvence pojmenování a logicky uspořádejte CSS

### Moderní funkce CSS, které je třeba zahrnout
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### Požadavky na podporu prohlížečů
- **Chrome/Edge**: Poslední 2 verze
- **Firefox**: Poslední 2 verze  
- **Safari**: Poslední 2 verze
- **Mobilní prohlížeče**: iOS Safari, Chrome Mobile

## Výstupy

1. **Aktualizovaný soubor HTML** s vylepšenou sémantickou strukturou
2. **Refaktorovaný soubor CSS** využívající moderní techniky rozvržení
3. **Sada snímků obrazovky** dokládající kompatibilitu napříč prohlížeči:
   - Zobrazení na počítači (1920x1080)
   - Zobrazení na tabletu (768x1024) 
   - Zobrazení na mobilu (375x667)
   - Alespoň 2 různé prohlížeče
4. **Soubor README.md** s dokumentací obsahující:
   - Zvolenou metodu rozvržení (Flexbox nebo Grid) a zdůvodnění
   - Výzvy, se kterými jste se při refaktorování setkali
   - Poznámky ke kompatibilitě prohlížečů
   - Pokyny ke spuštění kódu

## Kritéria hodnocení

| Kritéria | Vynikající (4) | Pokročilý (3) | Rozvíjející se (2) | Začátečník (1) |
|----------|---------------|----------------|---------------|---------------|
| **Implementace rozvržení** | Mistrovské využití Flexboxu/Gridu včetně pokročilých funkcí; plně responzivní | Správná implementace s dobrým responzivním chováním | Základní implementace s drobnými problémy s responzivitou | Neúplná nebo nesprávná implementace rozvržení |
| **Kvalita kódu** | Čisté, dobře uspořádané CSS s výstižnými komentáři a jednotným pojmenováním | Dobrá organizace s několika komentáři | Přiměřená organizace s minimem komentářů | Špatná organizace; obtížně srozumitelné |
| **Kompatibilita napříč prohlížeči** | Dokonalá konzistence ve všech požadovaných prohlížečích doložená snímky obrazovky | Dobrá kompatibilita s drobnými rozdíly, které jsou zdokumentovány | Některé problémy s kompatibilitou, které nenarušují funkčnost | Závažné problémy s kompatibilitou nebo chybějící testování |
| **Responzivní design** | Výjimečný přístup mobile-first s plynulými body změny rozvržení | Dobré responzivní chování s vhodnými body změny rozvržení | Základní responzivní funkce s některými problémy rozvržení | Omezené nebo nefunkční responzivní chování |
| **Dokumentace** | Komplexní soubor README s podrobným vysvětlením a poznatky | Dobrá dokumentace pokrývající všechny požadované prvky | Základní dokumentace s minimem vysvětlení | Neúplná nebo chybějící dokumentace |

## Užitečné zdroje

### Průvodci metodami rozvržení
- 📖 [Kompletní průvodce Flexboxem](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [Kompletní průvodce CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [Vztah rozvržení pomocí gridu k ostatním metodám rozvržení](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### Nástroje pro testování prohlížečů
- 🛠️ [Responzivní režim vývojářských nástrojů prohlížeče](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [Can I Use – podpora funkcí](https://caniuse.com/)
- 🛠️ [BrowserStack – testování napříč prohlížeči](https://www.browserstack.com/)

### Nástroje pro kvalitu kódu
- ✅ [Validátor CSS](https://jigsaw.w3.org/css-validator/)
- ✅ [Validátor HTML](https://validator.w3.org/)
- ✅ [Kontrola kontrastu WebAIM](https://webaim.org/resources/contrastchecker/)

## Bonusové výzvy

🌟 **Pokročilá rozvržení**: Implementujte ve své tvorbě Flexbox I Grid, a to v různých částech
🌟 **Integrace animací**: Přidejte přechody nebo animace CSS, které budou fungovat s novým rozvržením
🌟 **Tmavý režim**: Implementujte přepínač motivů založený na vlastních vlastnostech CSS
🌟 **Dotazy na kontejnery**: Použijte moderní techniky dotazů na kontejnery pro responzivitu na úrovni komponent

> 💡 **Nezapomeňte**: Cílem není jen zprovoznit rozvržení, ale pochopit, PROČ je zvolená metoda rozvržení tím nejlepším řešením právě pro tuto konkrétní návrhovou výzvu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->