# Vytváření přístupných webových stránek

![Vše o přístupnosti](../../../../translated_images/cs/webdev101-a11y.8ef3025c858d897a.webp)
> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your Accessibility Learning Adventure
    section Foundation
      Understanding Users: 5: You
      Testing Tools: 4: You
      POUR Principles: 5: You
    section Build Skills
      Semantic HTML: 4: You
      Visual Design: 5: You
      ARIA Techniques: 4: You
    section Master Practice
      Keyboard Navigation: 5: You
      Form Accessibility: 4: You
      Real-world Testing: 5: You
```

## Kvíz před přednáškou
[Kvíz před přednáškou](https://ff-quizzes.netlify.app/web/quiz/5)

> Síla webu spočívá v jeho univerzálnosti. Přístup pro všechny bez ohledu na zdravotní postižení je zásadní.
>
> \- Sir Timothy Berners-Lee, ředitel W3C a vynálezce World Wide Webu

Tohle vás možná překvapí: když vytváříte přístupné webové stránky, nepomáháte jen lidem se zdravotním postižením — ve skutečnosti zlepšujete web pro všechny!

Všimli jste si někdy snížených obrubníků na rozích ulic? Původně byly navrženy pro vozíčkáře, ale dnes pomáhají také lidem s kočárky, doručovatelům s rudly, cestovatelům s kufry na kolečkách i cyklistům. Přesně tak funguje přístupný webový design — řešení, která pomáhají jedné skupině, často nakonec prospívají všem. Skvělé, že?

V této lekci se podíváme na to, jak vytvářet webové stránky, které skutečně fungují pro všechny, bez ohledu na to, jak web prohlížejí. Objevíte praktické techniky, které jsou už součástí webových standardů, vyzkoušíte si nástroje pro testování a zjistíte, jak přístupnost zvyšuje použitelnost vašich stránek pro všechny uživatele.

Na konci této lekce si budete jistější, že přístupnost můžete přirozeně začlenit do svého vývojového pracovního postupu. Jste připraveni prozkoumat, jak mohou promyšlená rozhodnutí v oblasti designu zpřístupnit web miliardám uživatelů? Pojďme na to!

```mermaid
mindmap
  root((Web Accessibility))
    Users
      Screen readers
      Keyboard navigation
      Voice control
      Magnification
    Technologies
      HTML semantics
      ARIA attributes
      CSS focus indicators
      Keyboard events
    Benefits
      Wider audience
      Better SEO
      Legal compliance
      Universal design
    Testing
      Automated tools
      Manual testing
      User feedback
      Real assistive tech
```

> Tuto lekci můžete absolvovat na [Microsoft Learn](https://learn.microsoft.com/training/modules/web-development-101/accessibility/?WT.mc_id=academic-77807-sagibbon)!

## Porozumění asistenčním technologiím

Než se pustíme do programování, věnujme chvíli tomu, abychom pochopili, jak lidé s různými schopnostmi skutečně používají web. Není to jen teorie — porozumění těmto skutečným způsobům navigace z vás udělá mnohem lepšího vývojáře!

Asistenční technologie jsou úžasné nástroje, které pomáhají lidem se zdravotním postižením používat webové stránky způsoby, které vás možná překvapí. Jakmile pochopíte, jak tyto technologie fungují, vytváření přístupných webových prostředí vám půjde mnohem přirozeněji. Je to jako naučit se dívat na svůj kód očima někoho jiného.

### Čtečky obrazovky

[Čtečky obrazovky](https://en.wikipedia.org/wiki/Screen_reader) jsou poměrně sofistikované technologie, které převádějí digitální text na řeč nebo braillský výstup. Používají je především lidé se zrakovým postižením, ale jsou velmi užitečné také pro uživatele s poruchami učení, jako je dyslexie.

Rád si představuji čtečku obrazovky jako opravdu chytrého vypravěče, který vám předčítá knihu. Čte obsah nahlas v logickém pořadí, oznamuje interaktivní prvky jako „tlačítko“ nebo „odkaz“ a nabízí klávesové zkratky pro pohyb po stránce. Jenže čtečky obrazovky mohou fungovat naplno pouze tehdy, když vytváříme webové stránky se správnou strukturou a smysluplným obsahem. A právě tady přicházíte na řadu vy jako vývojáři!

**Oblíbené čtečky obrazovky napříč platformami:**
- **Windows**: [NVDA](https://www.nvaccess.org/about-nvda/) (zdarma a nejoblíbenější), [JAWS](https://webaim.org/articles/jaws/), [Narrator](https://support.microsoft.com/en-us/accessibility/windows/narrator/complete-guide-to-narrator) (integrovaný)
- **macOS/iOS**: [VoiceOver](https://support.apple.com/guide/voiceover/welcome/10) (integrovaný a velmi schopný)
- **Android**: [TalkBack](https://support.google.com/accessibility/android/answer/6283677) (integrovaný)
- **Linux**: [Orca](https://wiki.gnome.org/Projects/Orca) (zdarma a s otevřeným zdrojovým kódem)

**Jak čtečky obrazovky procházejí webový obsah:**

Čtečky obrazovky nabízejí několik způsobů navigace, díky nimž mohou zkušení uživatelé procházet web efektivně:
- **Postupné čtení**: Čte obsah shora dolů, jako při čtení knihy
- **Navigace podle orientačních bodů**: Přesouvá se mezi částmi stránky (záhlaví, navigace, hlavní obsah, zápatí)
- **Navigace podle nadpisů**: Přeskakuje mezi nadpisy, aby uživatel pochopil strukturu stránky
- **Seznamy odkazů**: Vytváří seznam všech odkazů pro rychlý přístup
- **Prvky formuláře**: Přechází přímo mezi vstupními poli a tlačítky

> 💡 **Tohle mě opravdu překvapilo**: 68 % uživatelů čteček obrazovky se při navigaci spoléhá především na nadpisy ([průzkum WebAIM](https://webaim.org/projects/screenreadersurvey9/#finding)). To znamená, že struktura vašich nadpisů slouží uživatelům jako mapa — když ji vytvoříte správně, doslova lidem pomáháte rychleji se zorientovat v obsahu!

### Vytvoření pracovního postupu testování

Mám pro vás dobrou zprávu — efektivní testování přístupnosti nemusí být nijak ohromující! Je dobré kombinovat automatizované nástroje (skvěle odhalují zjevné problémy) s praktickým testováním. Tady je systematický postup, který podle mých zkušeností odhalí nejvíce problémů, aniž by vám zabral celý den:

**Základní pracovní postup pro manuální testování:**

```mermaid
flowchart TD
    A[🚀 Start Testing] --> B{⌨️ Keyboard Navigation}
    B --> C[Tab through all interactive elements]
    C --> D{🎧 Screen Reader Testing}
    D --> E[Test with NVDA/VoiceOver]
    E --> F{🔍 Zoom Testing}
    F --> G[Zoom to 200% and test functionality]
    G --> H{🎨 Color/Contrast Check}
    H --> I[Verify all text meets contrast ratios]
    I --> J{👁️ Focus Management}
    J --> K[Ensure focus indicators are visible]
    K --> L[✅ Testing Complete]
    
    style A fill:#e3f2fd
    style L fill:#e8f5e8
    style B fill:#fff3e0
    style D fill:#f3e5f5
    style F fill:#e0f2f1
    style H fill:#fce4ec
    style J fill:#e8eaf6
```

**Kontrolní seznam pro testování krok za krokem:**
1. **Navigace pomocí klávesnice**: Používejte pouze klávesy Tab, Shift+Tab, Enter, mezerník a šipky
2. **Testování čtečkou obrazovky**: Zapněte NVDA, VoiceOver nebo Narrator a procházejte stránku se zavřenýma očima
3. **Testování přiblížení**: Testujte při 200% a 400% přiblížení
4. **Ověření barevného kontrastu**: Zkontrolujte veškerý text a komponenty uživatelského rozhraní
5. **Testování indikátorů fokusu**: Zajistěte, aby všechny interaktivní prvky měly viditelný stav fokusu

✅ **Začněte s Lighthouse**: Otevřete vývojářské nástroje prohlížeče, spusťte audit přístupnosti Lighthouse a podle výsledků se zaměřte na oblasti pro manuální testování.

### Nástroje pro přiblížení a zvětšení

Víte, jak někdy na telefonu přiblížíte obsah gestem sevření prstů, když je text příliš malý, nebo mžouráte na obrazovku notebooku na ostrém slunci? Mnoho uživatelů se každý den spoléhá na nástroje pro zvětšení, aby byl obsah čitelný. Patří mezi ně lidé se slabým zrakem, starší dospělí i kdokoli, kdo se někdy pokoušel číst webové stránky venku.

Moderní technologie přiblížení se vyvinuly a nabízejí víc než jen zvětšení obsahu. Když pochopíte, jak tyto nástroje fungují, budete schopni vytvářet responzivní návrhy, které zůstanou funkční a atraktivní při jakékoli úrovni zvětšení.

**Možnosti přiblížení v moderních prohlížečích:**
- **Přiblížení stránky**: Poměrově zvětšuje veškerý obsah (text, obrázky, rozvržení) — jde o upřednostňovaný způsob
- **Zvětšení pouze textu**: Zvětšuje velikost písma a zároveň zachovává původní rozvržení
- **Přiblížení gestem sevření prstů**: Podpora mobilního gesta pro dočasné zvětšení
- **Podpora v prohlížečích**: Všechny moderní prohlížeče podporují zvětšení až na 500 % bez narušení funkčnosti

**Specializovaný software pro zvětšení:**
- **Windows**: [Lupa](https://support.microsoft.com/windows/use-magnifier-to-make-things-on-the-screen-easier-to-see-414948ba-8b1c-d3bd-8615-0e5e32204198) (integrovaná), [ZoomText](https://www.freedomscientific.com/training/zoomtext/getting-started/)
- **macOS/iOS**: [Zoom](https://www.apple.com/accessibility/mac/vision/) (integrovaný s pokročilými funkcemi)

> ⚠️ **Důležité při návrhu**: WCAG vyžaduje, aby obsah zůstal funkční při zvětšení na 200 %. Na této úrovni by mělo být vodorovné posouvání minimální a všechny interaktivní prvky by měly zůstat přístupné.

✅ **Otestujte svůj responzivní design**: Zvětšete obsah v prohlížeči na 200 % a 400 %. Přizpůsobí se rozvržení plynule? Máte stále přístup ke všem funkcím bez nadměrného posouvání?

## Moderní nástroje pro testování přístupnosti

Teď, když víte, jak lidé procházejí web pomocí asistenčních technologií, prozkoumejme nástroje, které vám pomohou vytvářet a testovat přístupné webové stránky.

Představte si to takto: automatizované nástroje skvěle odhalují zjevné problémy (například chybějící alternativní text), zatímco praktické testování vám pomáhá ověřit, že se váš web dobře používá v reálném světě. Dohromady vám dávají jistotu, že vaše stránky fungují pro všechny.

### Testování barevného kontrastu

Mám pro vás dobrou zprávu: barevný kontrast patří mezi nejčastější problémy s přístupností, ale zároveň se také nejsnáze řeší. Dobrý kontrast prospívá všem — od uživatelů se zrakovým postižením až po lidi, kteří se snaží číst na telefonu na pláži.

**Požadavky WCAG na kontrast:**

| Typ textu | WCAG AA (minimum) | WCAG AAA (rozšířené) |
|-----------|-------------------|---------------------|
| **Běžný text** (menší než 18 pt) | Kontrastní poměr 4.5:1 | Kontrastní poměr 7:1 |
| **Velký text** (18 pt a více nebo tučný text od 14 pt) | Kontrastní poměr 3:1 | Kontrastní poměr 4.5:1 |
| **Komponenty uživatelského rozhraní** (tlačítka, okraje formulářů) | Kontrastní poměr 3:1 | Kontrastní poměr 3:1 |

**Základní testovací nástroje:**
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) - Desktopová aplikace s výběrem barev
- [Kontrola kontrastu WebAIM](https://webaim.org/resources/contrastchecker/) - Webový nástroj s okamžitou zpětnou vazbou
- [Stark](https://www.getstark.co/) - Plugin pro designové nástroje Figma, Sketch a Adobe XD
- [Accessible Colors](https://accessible-colors.com/) - Vyhledání přístupných barevných palet

✅ **Vytvářejte lepší barevné palety**: Začněte barvami své značky a pomocí nástrojů pro kontrolu kontrastu vytvořte přístupné varianty. Zdokumentujte je jako přístupné barevné tokeny svého designového systému.

### Komplexní audit přístupnosti

Nejúčinnější testování přístupnosti kombinuje více přístupů. Žádný jednotlivý nástroj neodhalí vše, proto důkladné pokrytí zajistíte vytvořením testovací rutiny s různými metodami.

**Testování v prohlížeči (vestavěné do vývojářských nástrojů):**
- **Chrome/Edge**: Audit přístupnosti Lighthouse + panel Přístupnost
- **Firefox**: Inspektor přístupnosti s podrobným zobrazením stromu
- **Safari**: Záložka Auditu ve Web Inspectoru se simulací VoiceOveru

**Rozšíření pro profesionální testování:**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Automatizované testování podle oborového standardu
- [WAVE](https://wave.webaim.org/extension/) - Vizuální zpětná vazba se zvýrazněním chyb
- [Accessibility Insights](https://accessibilityinsights.io/) - Komplexní sada testovacích nástrojů společnosti Microsoft

**Integrace do příkazového řádku a CI/CD:**
- [axe-core](https://github.com/dequelabs/axe-core) - JavaScriptová knihovna pro automatizované testování
- [Pa11y](https://pa11y.org/) - Nástroj pro testování přístupnosti z příkazového řádku
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) - Automatizované hodnocení přístupnosti

> 🎯 **Cíl testování**: Jako výchozí hodnotu si stanovte skóre přístupnosti Lighthouse alespoň 95. Nezapomeňte, že automatizované nástroje odhalí pouze asi 30–40 % problémů s přístupností — manuální testování je stále nezbytné!

### 🧠 **Ověření dovedností v testování: Jste připraveni odhalovat problémy?**

**Podívejme se, jak se cítíte při testování přístupnosti:**
- Která metoda testování vám právě teď připadá nejpřístupnější?
- Dokážete si představit, že byste celý den používali navigaci pouze pomocí klávesnice?
- S jakou překážkou v přístupnosti jste se osobně setkali na internetu?

```mermaid
pie title "Accessibility Issues Caught by Different Methods"
    "Automated Tools" : 35
    "Manual Testing" : 40
    "User Feedback" : 25
```

> **Povzbuzení**: Profesionální testeři přístupnosti používají přesně tuto kombinaci metod. Učíte se postupy, které jsou v oboru standardem!

## Budování přístupnosti od základů

Klíčem k úspěšné přístupnosti je začlenit ji do základů hned od prvního dne. Vím, že je lákavé říkat si „přístupnost doplním později“, ale je to jako pokoušet se přidat rampu k už postavenému domu. Je to možné? Ano. Je to snadné? Ani ne.

Přemýšlejte o přístupnosti jako o plánování domu — je mnohem snazší zahrnout bezbariérový přístup pro vozíčkáře do původních architektonických plánů než později všechno předělávat.

### Principy POUR: základy přístupnosti

Směrnice pro přístupnost webového obsahu (WCAG) vycházejí ze čtyř základních principů, jejichž anglické názvy tvoří zkratku POUR. Nebojte se — nejde o suchopárné akademické pojmy! Jsou to praktické pokyny pro tvorbu obsahu, který funguje pro všechny.

Jakmile principy POUR pochopíte, rozhodování o přístupnosti vám půjde mnohem přirozeněji. Je to jako mít mentální kontrolní seznam, který vás vede při výběru designu. Pojďme si jednotlivé principy rozebrat:

```mermaid
flowchart LR
    A[🔍 PERCEIVABLE<br/>Can users sense it?] --> B[🎮 OPERABLE<br/>Can users use it?]
    B --> C[📖 UNDERSTANDABLE<br/>Can users get it?]
    C --> D[💪 ROBUST<br/>Does it work everywhere?]
    
    A1[Alt text<br/>Captions<br/>Contrast] --> A
    B1[Keyboard access<br/>No seizures<br/>Time limits] --> B
    C1[Clear language<br/>Predictable<br/>Error help] --> C
    D1[Valid code<br/>Compatible<br/>Future-proof] --> D
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
```

**🔍 Vnímatelnost**: Informace musí být prezentovány tak, aby je uživatelé mohli vnímat dostupnými smysly

- Poskytujte textové alternativy k netextovému obsahu (obrázkům, videím, zvuku)
- Zajistěte dostatečný barevný kontrast veškerého textu a komponent uživatelského rozhraní
- Nabízejte titulky a přepisy multimediálního obsahu
- Navrhujte obsah, který zůstane funkční i při zvětšení až na 200 %
- K předávání informací používejte více smyslových vodítek (nejen barvu)

**🎮 Ovladatelnost**: Všechny komponenty rozhraní musí být ovladatelné dostupnými způsoby zadávání

- Zpřístupněte všechny funkce pomocí navigace klávesnicí
- Poskytněte uživatelům dostatek času na čtení obsahu a interakci s ním
- Vyhněte se obsahu, který vyvolává záchvaty nebo vestibulární poruchy
- Pomozte uživatelům efektivně se orientovat pomocí přehledné struktury a orientačních bodů
- Zajistěte, aby interaktivní prvky měly dostatečně velké cílové plochy (minimálně 44 px)

**📖 Srozumitelnost**: Informace a ovládání uživatelského rozhraní musí být jasné a srozumitelné

- Používejte jasný a jednoduchý jazyk vhodný pro své publikum
- Zajistěte, aby se obsah zobrazoval a fungoval předvídatelným a konzistentním způsobem
- Poskytujte jasné pokyny a chybová hlášení pro vstupy uživatelů
- Pomáhejte uživatelům porozumět chybám ve formulářích a opravit je
- Uspořádejte obsah podle logického pořadí čtení a hierarchie informací

**💪 Robustnost**: Obsah musí spolehlivě fungovat napříč různými technologiemi a asistenčními zařízeními

- **Používejte jako základ platné sémantické HTML**
- **Zajistěte kompatibilitu se současnými i budoucími asistenčními technologiemi**
- **Dodržujte webové standardy a osvědčené postupy pro značkování**
- **Testujte v různých prohlížečích, zařízeních a asistenčních nástrojích**
- **Strukturujte obsah tak, aby při nepodporovaných pokročilých funkcích zůstal použitelný**

### 🎯 **Ověření principů POUR: Ať vám utkvějí v paměti**

**Krátké zamyšlení nad základy:**
- Dokážete si vybavit funkci webové stránky, která porušuje každý z principů POUR?
- Který princip vám jako vývojáři připadá nejpřirozenější?
- Jak by tyto principy mohly zlepšit design pro všechny, nejen pro uživatele se zdravotním postižením?

```mermaid
quadrantChart
    title POUR Principles Impact Matrix
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Quick Wins
    quadrant-2 Major Projects
    quadrant-3 Consider Later
    quadrant-4 Strategic Focus
    
    Alt Text: [0.2, 0.9]
    Color Contrast: [0.3, 0.8]
    Semantic HTML: [0.4, 0.9]
    Keyboard Nav: [0.6, 0.8]
    ARIA Complex: [0.8, 0.7]
    Screen Reader Testing: [0.7, 0.6]
```

> **Nezapomeňte**: Začněte vylepšeními s velkým přínosem a malou náročností. Sémantické HTML a alternativní text vám přinesou největší zlepšení přístupnosti s nejmenším úsilím!

## Vytváření přístupného vizuálního designu

Dobrý vizuální design a přístupnost jdou ruku v ruce. Když při navrhování myslíte na přístupnost, často zjistíte, že tato omezení vedou k čistším a elegantnějším řešením, která prospívají všem uživatelům.

Pojďme se podívat, jak vytvářet vizuálně přitažlivé návrhy, které fungují pro všechny bez ohledu na jejich zrakové schopnosti nebo podmínky, za kterých si váš obsah prohlížejí.

### Strategie pro přístupnost barev a vizuálního obsahu

Barvy jsou mocným komunikačním prostředkem, ale nikdy by neměly být jediným způsobem, jakým předáváte důležité informace. Návrh, který nestojí jen na barvách, vytváří robustnější a inkluzivnější prostředí, které funguje ve více situacích.

**Navrhujte s ohledem na odlišné vnímání barev:**

Přibližně 8 % mužů a 0,5 % žen má nějakou formu odlišného vnímání barev (často označovanou jako „barvoslepost“). Mezi nejčastější typy patří:
- **Deuteranopie**: Potíže s rozlišováním červené a zelené
- **Protanopie**: Červená se jeví méně jasná
- **Tritanopie**: Potíže s rozlišováním modré a žluté (vzácné)

**Inkluzivní strategie práce s barvami:**

```css
/* ❌ Bad: Using only color to indicate status */
.error { color: red; }
.success { color: green; }

/* ✅ Good: Color plus icons and context */
.error {
  color: #d32f2f;
  border-left: 4px solid #d32f2f;
}
.error::before {
  content: "⚠️";
  margin-right: 8px;
}

.success {
  color: #2e7d32;
  border-left: 4px solid #2e7d32;
}
.success::before {
  content: "✅";
  margin-right: 8px;
}
```

**Kromě základních požadavků na kontrast:**
- Otestujte volbu barev pomocí simulátorů barvosleposti
- Používejte vzory, textury nebo tvary spolu s barevným kódováním
- Zajistěte, aby interaktivní stavy zůstaly rozlišitelné i bez barev
- Zvažte, jak váš návrh vypadá v režimu vysokého kontrastu

✅ **Otestujte přístupnost barev**: Pomocí nástrojů, jako je [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/), zjistěte, jak váš web vypadá uživatelům s různými typy odlišného vnímání barev.

### Indikátory zaměření a návrh interakcí

Indikátory zaměření jsou digitálním ekvivalentem kurzoru — ukazují uživatelům klávesnice, kde se na stránce nacházejí. Dobře navržené indikátory zaměření zpříjemňují používání všem, protože interakce jsou díky nim jasné a předvídatelné.

**Osvědčené postupy pro moderní indikátory zaměření:**

```css
/* Enhanced focus styles that work across browsers */
button:focus-visible {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.25);
}

/* Remove focus outline for mouse users, preserve for keyboard users */
button:focus:not(:focus-visible) {
  outline: none;
}

/* Focus-within for complex components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
  border-color: #4A90A4;
}

/* Ensure focus indicators meet contrast requirements */
.custom-focus:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
  box-shadow: 0 0 0 6px #000000;
}
```

**Požadavky na indikátory zaměření:**
- **Viditelnost**: Poměr kontrastu vůči okolním prvkům musí být alespoň 3:1
- **Šířka**: Minimální tloušťka 2 px po celém obvodu prvku
- **Trvalost**: Měly by zůstat viditelné, dokud se zaměření nepřesune jinam
- **Odlišnost**: Vizuálně se musí lišit od ostatních stavů uživatelského rozhraní

> 💡 **Tip k návrhu**: Výrazné indikátory zaměření často kombinují obrys, stín rámečku a změnu barvy, aby byly viditelné na různých pozadích a v různých kontextech.

✅ **Prověřte indikátory zaměření**: Procházejte svůj web klávesou Tab a poznamenejte si, které prvky mají jasné indikátory zaměření. Jsou některé špatně viditelné, nebo zcela chybí?

### Sémantické HTML: základ přístupnosti

Sémantické HTML je jako systém GPS pro váš web, určený asistenčním technologiím. Když používáte správné prvky HTML k účelu, pro který jsou určeny, poskytujete čtečkám obrazovky, klávesnicím a dalším nástrojům podrobnou mapu, která uživatelům pomáhá efektivně se orientovat.

Tady je přirovnání, které mi opravdu pomohlo: sémantické HTML je rozdíl mezi dobře uspořádanou knihovnou s jasnými kategoriemi a užitečnými cedulemi a skladem, kde jsou knihy naházené bez ladu a skladu. Na obou místech jsou stejné knihy, ale kde byste raději něco hledali? Přesně tak!

```mermaid
flowchart TD
    A[🏠 HTML Document] --> B[📰 header]
    A --> C[🧭 nav]
    A --> D[📄 main]
    A --> E[📋 footer]
    
    B --> B1[h1: Site Name<br/>Logo & branding]
    C --> C1[ul: Navigation<br/>Primary links]
    D --> D1[article: Content<br/>section: Subsections]
    D --> D2[aside: Sidebar<br/>Related content]
    E --> E1[nav: Footer links<br/>Copyright info]
    
    D1 --> D1a[h1: Page title<br/>h2: Major sections<br/>h3: Subsections]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

**Základní stavební prvky přístupné struktury stránky:**

```html
<!-- Landmark elements provide page navigation structure -->
<header>
  <h1>Your Site Name</h1>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/home">Home</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/services">Services</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <header>
      <h1>Article Title</h1>
      <p>Published on <time datetime="2024-10-14">October 14, 2024</time></p>
    </header>
    
    <section>
      <h2>First Section</h2>
      <p>Content that relates to this section...</p>
    </section>
    
    <section>
      <h2>Second Section</h2>
      <p>More related content...</p>
    </section>
  </article>
  
  <aside>
    <h2>Related Links</h2>
    <nav aria-label="Related articles">
      <ul>
        <li><a href="/related-1">First related article</a></li>
        <li><a href="/related-2">Second related article</a></li>
      </ul>
    </nav>
  </aside>
</main>

<footer>
  <p>&copy; 2024 Your Site Name. All rights reserved.</p>
  <nav aria-label="Footer links">
    <ul>
      <li><a href="/privacy">Privacy Policy</a></li>
      <li><a href="/contact">Contact Us</a></li>
    </ul>
  </nav>
</footer>
```

**Proč sémantické HTML mění přístupnost k lepšímu:**

| Sémantický prvek | Účel | Přínos pro čtečku obrazovky |
|------------------|---------|----------------------|
| `<header>` | Záhlaví stránky nebo oddílu | „Orientanční bod banner“ – rychlý přechod na začátek |
| `<nav>` | Navigační odkazy | „Orientanční bod navigace“ – seznam navigačních oddílů |
| `<main>` | Hlavní obsah stránky | „Hlavní orientační bod“ – přímý přechod k obsahu |
| `<article>` | Samostatný obsah | Oznamuje začátek a konec článku |
| `<section>` | Tematicky související skupiny obsahu | Poskytuje strukturu obsahu |
| `<aside>` | Související obsah v postranním panelu | „Doplňkový orientační bod“ |
| `<footer>` | Zápatí stránky nebo oddílu | „Orientační bod informací o obsahu“ |

**Výhody sémantického HTML pro čtečky obrazovky:**
- **Navigace podle orientačních bodů**: Okamžitý přechod mezi hlavními oddíly stránky
- **Přehled nadpisů**: Vytvoření obsahu na základě struktury nadpisů
- **Seznamy prvků**: Vytvoření seznamů všech odkazů, tlačítek nebo ovládacích prvků formulářů
- **Vnímání kontextu**: Porozumění vztahům mezi oddíly obsahu

> 🎯 **Rychlý test**: Zkuste na svém webu navigovat pomocí čtečky obrazovky a klávesových zkratek pro orientační body (D pro orientační bod, H pro nadpis, K pro odkaz v NVDA/JAWS). Dává navigace smysl?

### 🏗️ **Ověření znalostí sémantického HTML: budování pevných základů**

**Pojďme zhodnotit, jak rozumíte sémantice:**
- Dokážete určit orientační body webové stránky pouhým pohledem na HTML?
- Jak byste kamarádovi vysvětlili rozdíl mezi `<section>` a `<div>`?
- Co byste zkontrolovali jako první, kdyby uživatel čtečky obrazovky nahlásil problémy s navigací?

```mermaid
stateDiagram-v2
    [*] --> UnsementicHTML: div soup
    UnsementicHTML --> SemanticHTML: Add landmarks
    SemanticHTML --> AccessibleHTML: Test with AT
    AccessibleHTML --> [*]: User success!
    
    note right of UnsementicHTML
        Screen readers lost
        Keyboard nav broken
    end note
    
    note right of AccessibleHTML
        Clear navigation
        Efficient browsing
    end note
```

> **Rada od odborníka**: Dobré sémantické HTML automaticky vyřeší přibližně 70 % problémů s přístupností. Osvojte si tyto základy a budete na dobré cestě!

✅ **Prověřte sémantickou strukturu**: Pomocí panelu Přístupnost v nástrojích pro vývojáře svého prohlížeče zobrazte strom přístupnosti a ujistěte se, že vaše značení vytváří logickou strukturu.

### Hierarchie nadpisů: vytvoření logické osnovy obsahu

Nadpisy jsou pro přístupný obsah naprosto zásadní — jsou jako páteř, která drží všechno pohromadě. Uživatelé čteček obrazovky se při porozumění obsahu a navigaci v něm ve velké míře spoléhají na nadpisy. Představte si je jako obsah stránky.

**Zlaté pravidlo pro nadpisy:**
Nikdy nepřeskakujte úrovně. Vždy postupujte logicky od `<h1>` k `<h2>`, pak k `<h3>` a tak dále. Vzpomínáte si, jak jste ve škole vytvářeli osnovy? Platí úplně stejný princip — nepřeskočili byste přece z „I. Hlavní myšlenka“ rovnou k „C. Dílčí podbod“, aniž by mezi nimi bylo „A. Podbod“, že?

**Ukázka dokonalé struktury nadpisů:**

```html
<!-- ✅ Excellent: Logical, hierarchical progression -->
<main>
  <h1>Complete Guide to Web Accessibility</h1>
  
  <section>
    <h2>Understanding Screen Readers</h2>
    <p>Introduction to screen reader technology...</p>
    
    <h3>Popular Screen Reader Software</h3>
    <p>NVDA, JAWS, and VoiceOver comparison...</p>
    
    <h3>Testing with Screen Readers</h3>
    <p>Step-by-step testing instructions...</p>
  </section>
  
  <section>
    <h2>Color and Contrast Guidelines</h2>
    <p>Designing with sufficient contrast...</p>
    
    <h3>WCAG Contrast Requirements</h3>
    <p>Understanding the different contrast levels...</p>
    
    <h3>Testing Tools and Techniques</h3>
    <p>Tools for verifying contrast ratios...</p>
  </section>
</main>
```

```html
<!-- ❌ Problematic: Skipping levels, inconsistent structure -->
<h1>Page Title</h1>
<h3>Subsection</h3> <!-- Skipped h2 -->
<h2>This should come before h3</h2>
<h1>Another main heading?</h1> <!-- Multiple h1s -->
```

**Osvědčené postupy pro nadpisy:**
- **Jeden `<h1>` na stránku**: Obvykle hlavní název stránky nebo nadpis hlavního obsahu
- **Logické pořadí**: Nikdy nepřeskakujte úrovně (h1 → h2 → h3, ne h1 → h3)
- **Výstižný obsah**: Nadpisy by měly dávat smysl i při čtení bez kontextu
- **Vizuální styl pomocí CSS**: Vzhled upravujte pomocí CSS, úrovně HTML určují strukturu

**Statistiky navigace pomocí čtečky obrazovky:**
- 68 % uživatelů čteček obrazovky naviguje podle nadpisů ([průzkum WebAIM](https://webaim.org/projects/screenreadersurvey9/#finding))
- Uživatelé očekávají logickou osnovu nadpisů
- Nadpisy umožňují nejrychleji porozumět struktuře stránky

> 💡 **Tip od odborníka**: Pomocí rozšíření prohlížeče, jako je „HeadingsMap“, si vizualizujte strukturu nadpisů. Měla by připomínat dobře uspořádaný obsah.

✅ **Otestujte strukturu nadpisů**: Pomocí navigace podle nadpisů ve čtečce obrazovky (klávesa H v NVDA) procházejte nadpisy. Vypráví jejich pořadí příběh vašeho obsahu logicky?

### Pokročilé techniky vizuální přístupnosti

Kromě základů kontrastu a barev existují pokročilé techniky, které pomáhají vytvářet skutečně inkluzivní vizuální prostředí. Díky těmto metodám váš obsah funguje v různých podmínkách zobrazení i s asistenčními technologiemi.

**Základní strategie vizuální komunikace:**

- **Vícekanálová zpětná vazba**: Kombinujte vizuální, textové a někdy i zvukové signály
- **Postupné odkrývání**: Předkládejte informace v dobře stravitelných částech
- **Konzistentní vzorce interakcí**: Používejte zavedené konvence uživatelského rozhraní
- **Responzivní typografie**: Přizpůsobujte velikost textu různým zařízením
- **Stavy načítání a chyb**: Poskytujte jasnou zpětnou vazbu ke všem akcím uživatele

**Pomocné nástroje CSS pro lepší přístupnost:**

```css
/* Screen reader only text - visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000000;
  color: #ffffff;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: top 0.3s ease;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}

/* Reduced motion respect */
@media (prefers-reduced-motion: reduce) {
  .skip-link {
    transition: none;
  }
  
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .button {
    border: 2px solid;
  }
}
```

> 🎯 **Vzorec přístupnosti**: „Odkaz pro přeskočení“ je pro uživatele klávesnice nezbytný. Měl by být prvním prvkem na stránce, na který lze přesunout zaměření, a měl by vést přímo k hlavnímu obsahu.

✅ **Přidejte navigaci pro přeskočení obsahu**: Přidejte na stránky odkazy pro přeskočení obsahu a otestujte je tak, že hned po načtení stránky stisknete klávesu Tab. Měly by se zobrazit a umožnit vám přejít k hlavnímu obsahu.

## Tvorba smysluplných textů odkazů

Odkazy jsou v podstatě dálnice webu, ale špatně napsaný text odkazu je jako dopravní značka, na které je napsáno jen „Místo“ místo „Centrum Chicaga“. Moc užitečné, že?

Tohle mě při prvním zjištění opravdu ohromilo: čtečky obrazovky dokážou z webové stránky vyextrahovat všechny odkazy a zobrazit je jako jeden velký seznam. Představte si, že by vám někdo předal seznam všech odkazů na vaší stránce. Dával by každý z nich smysl i sám o sobě? Právě tím musí váš text odkazu projít!

### Porozumění způsobům navigace mezi odkazy

Čtečky obrazovky nabízejí pokročilé funkce navigace mezi odkazy, které závisejí na kvalitně napsaných textech odkazů:

**Způsoby navigace mezi odkazy:**
- **Postupné čtení**: Odkazy se čtou v kontextu jako součást plynulého obsahu
- **Vytvoření seznamu odkazů**: Všechny odkazy na stránce se shromáždí do prohledávatelného seznamu
- **Rychlá navigace**: Přecházení mezi odkazy pomocí klávesových zkratek (K v NVDA)
- **Funkce vyhledávání**: Hledání konkrétních odkazů zadáním části textu

**Proč záleží na kontextu:**
Když si uživatelé čteček obrazovky zobrazí seznam odkazů, uvidí například toto:
- „Stáhnout zprávu“
- „Další informace“
- „Klikněte sem“
- „Zásady ochrany osobních údajů“
- „Klikněte sem“

Pouze dva z těchto odkazů poskytují užitečné informace, když se čtou bez kontextu!

> 📊 **Dopad na uživatele**: Uživatelé čteček obrazovky procházejí seznamy odkazů, aby rychle porozuměli obsahu stránky. Obecné texty odkazů je nutí vracet se ke kontextu každého odkazu, což výrazně zpomaluje procházení webu.

### Časté chyby v textech odkazů, kterým se vyhnout

Když víte, co nefunguje, snáze rozpoznáte a opravíte problémy s přístupností ve stávajícím obsahu.

**❌ Obecné texty odkazů, které neposkytují žádný kontext:**

```html
<!-- Meaningless when read from a link list -->
<p>Our sustainability efforts are detailed in our recent report. 
   <a href="/sustainability-2024.pdf">Click here</a> to view it.</p>

<!-- Repeated generic text throughout the page -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals...</p>
  <a href="/accessibility-guide">Read more</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design...</p>
  <a href="/color-contrast">Read more</a>
</div>

<!-- URLs as link text (difficult for screen readers to announce) -->
<p>Visit https://www.w3.org/WAI/WCAG21/quickref/ for WCAG guidelines.</p>

<!-- Vague action words -->
<a href="/contact">Go</a> | <a href="/about">See</a> | <a href="/help">View</a>
```

**Proč tyto vzorce nefungují:**
- **„Klikněte sem“** uživatelům nic neříká o cíli odkazu
- Opakované použití textu **„Další informace“** vede ke zmatku
- **Holé adresy URL** se čtečkám obrazovky obtížně srozumitelně předčítají
- **Jednotlivá slova**, jako „Přejít“ nebo „Zobrazit“, postrádají výstižný kontext

### Psaní kvalitních textů odkazů

Výstižné texty odkazů prospívají všem — vidící uživatelé mohou odkazy rychle procházet a uživatelé čteček obrazovky okamžitě porozumí jejich cílům.

**✅ Příklady jasných a výstižných textů odkazů:**

```html
<!-- Descriptive text that explains the destination -->
<p>Our comprehensive <a href="/sustainability-2024.pdf">2024 sustainability report (PDF, 2.1MB)</a> details our environmental initiatives.</p>

<!-- Specific, unique link text for each card -->
<div class="article-card">
  <h3>Web Accessibility Guide</h3>
  <p>Learn the fundamentals of inclusive design...</p>
  <a href="/accessibility-guide">Read our complete web accessibility guide</a>
</div>
<div class="article-card">
  <h3>Color Contrast Tips</h3>
  <p>Improve your design with better color choices...</p>
  <a href="/color-contrast">Explore color contrast best practices</a>
</div>

<!-- Meaningful text instead of raw URLs -->
<p>The <a href="https://www.w3.org/WAI/WCAG21/quickref/">WCAG 2.1 Quick Reference guide</a> provides comprehensive accessibility guidelines.</p>

<!-- Descriptive action links -->
<a href="/contact">Contact our support team</a> | 
<a href="/about">About our company</a> | 
<a href="/help">Get help with your account</a>
```

**Osvědčené postupy pro texty odkazů:**
- **Buďte konkrétní**: „Stáhnout čtvrtletní finanční zprávu“ místo „Stáhnout“
- **Uveďte typ a velikost souboru**: „(PDF, 1,2 MB)“ u souborů ke stažení
- **Upozorněte na otevření odkazu v externím okně**: „(otevře se v novém okně)“, je-li to vhodné
- **Používejte aktivní formulace**: „Kontaktujte nás“ místo „Kontaktní stránka“
- **Pište stručně**: Pokud možno se držte 2–8 slov

### Pokročilé vzorce přístupných odkazů

Někdy vyžadují omezení vizuálního návrhu nebo technické požadavky zvláštní řešení. Zde jsou pokročilé techniky pro běžné náročné situace:

**Použití ARIA pro doplnění kontextu:**

```html
<!-- When button text must be short but needs more context -->
<a href="/report.pdf" 
   aria-label="Download 2024 annual financial report, PDF format, 2.3MB">
  Download Report
</a>

<!-- When the full context comes from surrounding content -->
<h3 id="sustainability-heading">Sustainability Initiative</h3>
<p>Our efforts to reduce environmental impact...</p>
<a href="/sustainability-details" 
   aria-labelledby="sustainability-heading"
   aria-describedby="sustainability-summary">
  Learn more
</a>
<p id="sustainability-summary">Detailed breakdown of our 2024 environmental goals and achievements</p>
```

**Označení typů souborů a externích cílů:**

```html
<!-- Method 1: Include information in visible link text -->
<a href="/annual-report.pdf">
  Download our 2024 annual report (PDF, 2.3MB)
</a>

<!-- Method 2: Use screen reader-only text for file details -->
<a href="/annual-report.pdf">
  Download our 2024 annual report
  <span class="sr-only">(PDF format, 2.3MB)</span>
</a>

<!-- Method 3: External link indication -->
<a href="https://example.com" 
   target="_blank" 
   aria-describedby="external-link-warning">
  Visit external resource
</a>
<span id="external-link-warning" class="sr-only">
  (opens in new window)
</span>

<!-- Method 4: Using CSS for visual indicators -->
<a href="https://example.com" class="external-link">
  External resource
</a>
```

```css
/* Visual indicator for external links */
.external-link::after {
  content: " ↗";
  font-size: 0.8em;
  color: #666;
}

/* Screen reader announcement for external links */
.external-link::before {
  content: "External link: ";
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
```

> ⚠️ **Důležité**: Při použití `target="_blank"` vždy uživatele informujte, že se odkaz otevře v novém okně nebo na nové kartě. Neočekávané změny navigace mohou být matoucí.

✅ **Otestujte kontext odkazů**: Pomocí vývojářských nástrojů v prohlížeči vytvořte seznam všech odkazů na stránce. Dokážete pochopit účel každého odkazu bez okolního kontextu?

## ARIA: vylepšení přístupnosti HTML

[Přístupné bohaté internetové aplikace (ARIA)](https://developer.mozilla.org/docs/Web/Accessibility/ARIA) fungují jako univerzální překladač mezi vašimi složitými webovými aplikacemi a asistenčními technologiemi. Když samotné HTML nedokáže vyjádřit vše, co vaše interaktivní komponenty dělají, ARIA tyto mezery doplní.

Rád si představuji ARIA jako užitečné poznámky přidané do HTML — něco jako scénické pokyny ve scénáři, které hercům pomáhají pochopit jejich role a vzájemné vztahy.

**Tady je nejdůležitější pravidlo pro ARIA**: Vždy nejprve použijte sémantické HTML a teprve potom ho vylepšete pomocí ARIA. Považujte ARIA za koření, nikoli za hlavní chod. Měla by strukturu HTML objasňovat a vylepšovat, nikdy ji nahrazovat. Nejdříve si dobře osvojte základy!

### Strategické použití ARIA

ARIA je mocný nástroj, ale s velkou mocí přichází i velká odpovědnost. Nesprávné použití ARIA může přístupnost zhoršit oproti stavu, kdy se ARIA nepoužívá vůbec. Tady se dozvíte, kdy a jak ji efektivně používat:

**✅ ARIA použijte, když:**
- Vytváříte vlastní interaktivní widgety (akordeony, karty, karusely)
- Vytváříte dynamický obsah, který se mění bez opětovného načtení stránky
- Poskytujete dodatečný kontext pro složité vztahy v uživatelském rozhraní
- Označujete stavy načítání nebo aktualizace živého obsahu
- Vytváříte rozhraní podobná aplikacím s vlastními ovládacími prvky

**❌ ARIA nepoužívejte, když:**
- Standardní prvky HTML již poskytují potřebnou sémantiku
- Si nejste jistí, jak ji správně implementovat
- Zdvojuje informace, které již poskytuje sémantické HTML
- Jste ji neotestovali se skutečnými asistenčními technologiemi

> 🎯 **Zlaté pravidlo ARIA**: „Neměňte sémantiku, pokud to není nezbytně nutné, vždy zajistěte přístupnost pomocí klávesnice a testujte se skutečnými asistenčními technologiemi.“

**Pět kategorií ARIA:**

1. **Role**: Co je tento prvek? (`button`, `tab`, `dialog`)
2. **Vlastnosti**: Jaké má funkce? (`aria-required`, `aria-haspopup`)
3. **Stavy**: V jakém je aktuálně stavu? (`aria-expanded`, `aria-checked`)
4. **Orientační body**: Kde se nachází ve struktuře stránky? (`banner`, `navigation`, `main`)
5. **Živé oblasti**: Jak mají být změny oznamovány? (`aria-live`, `aria-atomic`)

### Základní vzory ARIA pro moderní webové aplikace

Tyto vzory řeší nejčastější problémy s přístupností v interaktivních webových aplikacích:

**Pojmenování a popis prvků:**

```html
<!-- aria-label: Provides accessible name when visible text isn't sufficient -->
<button aria-label="Close newsletter subscription dialog">×</button>

<!-- aria-labelledby: References existing text as the accessible name -->
<section aria-labelledby="news-heading">
  <h2 id="news-heading">Latest News</h2>
  <!-- news content -->
</section>

<!-- aria-describedby: Links to additional descriptive text -->
<input type="password" 
       aria-describedby="pwd-requirements pwd-strength"
       required>
<div id="pwd-requirements">
  Password must contain at least 8 characters, including uppercase, lowercase, and numbers.
</div>
<div id="pwd-strength" aria-live="polite">
  <!-- Dynamic password strength indicator -->
</div>
```

**Živé oblasti pro dynamický obsah:**

```html
<!-- Polite announcements (don't interrupt current speech) -->
<div aria-live="polite" id="status-updates">
  <!-- Status messages appear here -->
</div>

<!-- Assertive announcements (interrupt and announce immediately) -->
<div aria-live="assertive" id="urgent-alerts">
  <!-- Error messages and critical alerts -->
</div>

<!-- Loading states with live regions -->
<button id="submit-btn" aria-describedby="loading-status">
  Submit Application
</button>
<div id="loading-status" aria-live="polite" aria-atomic="true">
  <!-- "Processing your application..." appears here -->
</div>
```

**Příklad interaktivního widgetu (akordeon):**

```html
<div class="accordion">
  <h3>
    <button aria-expanded="false" 
            aria-controls="panel-1" 
            id="accordion-trigger-1"
            class="accordion-trigger">
      Accessibility Guidelines
    </button>
  </h3>
  <div id="panel-1" 
       role="region"
       aria-labelledby="accordion-trigger-1" 
       hidden>
    <p>WCAG 2.1 provides comprehensive guidelines...</p>
  </div>
</div>
```

```javascript
// JavaScript to manage accordion state
function toggleAccordion(trigger) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
  
  // Toggle states
  trigger.setAttribute('aria-expanded', !isExpanded);
  panel.hidden = isExpanded;
  
  // Announce change to screen readers
  const status = document.getElementById('status-updates');
  status.textContent = isExpanded ? 'Section collapsed' : 'Section expanded';
}
```

### Osvědčené postupy při implementaci ARIA

ARIA je mocný nástroj, ale vyžaduje pečlivou implementaci. Dodržování těchto pokynů pomůže zajistit, že ARIA přístupnost zlepší, a nikoli zhorší:

**🛡️ Základní principy:**

```mermaid
flowchart TD
    A[🚀 Start with semantic HTML] --> B{Does HTML provide needed semantics?}
    B -->|Yes| C[✅ Use HTML only]
    B -->|No| D[Consider ARIA enhancement]
    D --> E{Can you achieve it with simpler means?}
    E -->|Yes| F[🔄 Simplify approach]
    E -->|No| G[📝 Implement ARIA carefully]
    G --> H[🧪 Test with real AT]
    H --> I{Works as expected?}
    I -->|No| J[🔧 Debug and fix]
    I -->|Yes| K[✅ Success!]
    J --> H
    F --> C
    
    style A fill:#e3f2fd
    style C fill:#e8f5e8
    style K fill:#e8f5e8
    style G fill:#fff3e0
    style H fill:#f3e5f5
```

1. **Nejdřív sémantické HTML**: Vždy upřednostňujte `<button>` před `<div role="button">`
2. **Nenarušujte sémantiku**: Nikdy nepřepisujte stávající význam HTML (vyhněte se `<h1 role="button">`)
3. **Zachovejte přístupnost klávesnicí**: Všechny interaktivní prvky ARIA musí být plně ovladatelné klávesnicí
4. **Testujte se skutečnými uživateli**: Podpora ARIA se mezi asistivními technologiemi výrazně liší
5. **Začněte jednoduše**: U složitých implementací ARIA je pravděpodobnější, že budou obsahovat chyby

**🔍 Postup testování:**

```mermaid
graph TD
    A[Write ARIA code] --> B[Validate HTML]
    B --> C[Test with keyboard only]
    C --> D[Test with screen reader]
    D --> E[Test across browsers]
    E --> F{Issues found?}
    F -->|Yes| G[Fix and re-test]
    F -->|No| H[Implementation complete]
    G --> B
```

**🚫 Časté chyby ARIA, kterým se vyhnout:**

- **Rozporné informace**: Neodporujte sémantice HTML
- **Příliš mnoho popisků**: Příliš mnoho informací ARIA uživatele zahlcuje
- **Statická ARIA**: Zapomenutí aktualizovat stavy ARIA při změně obsahu
- **Neotestované implementace**: ARIA, která teoreticky funguje, ale v praxi selhává
- **Chybějící podpora klávesnice**: Role ARIA bez odpovídajícího ovládání klávesnicí

> 💡 **Zdroje pro testování**: K automatické validaci ARIA používejte nástroje, jako je [kontrola přístupnosti](https://github.com/IBMa/equal-access) od IBM, ale pro úplný uživatelský zážitek vždy testujte se skutečnými čtečkami obrazovky.

### 🎭 **Ověření znalostí ARIA: Jste připraveni na složité interakce?**

**Zhodnoťte svou jistotu v používání ARIA:**
- Kdy byste upřednostnili ARIA před sémantickým HTML? (Nápověda: téměř nikdy!)
- Dokážete vysvětlit, proč je `<div role="button">` obvykle horší než `<button>`?
- Co je nejdůležitější mít na paměti při testování ARIA?

```mermaid
pie title "Common ARIA Usage Patterns"
    "Labels & Descriptions" : 40
    "Live Regions" : 25
    "Widget States" : 20
    "Complex Controls" : 15
```

> **Klíčové zjištění**: Většina použití ARIA slouží k označování a popisování prvků. Složité vzory widgetů jsou mnohem méně časté, než si možná myslíte!

✅ **Učte se od odborníků**: Prostudujte si [Průvodce postupy při tvorbě ARIA](https://w3c.github.io/aria-practices/), kde najdete prověřené vzory a implementace složitých interaktivních widgetů.

## Zpřístupnění obrázků a médií

Vizuální a zvukový obsah jsou nezbytnou součástí moderních webových prostředí, ale pokud nejsou promyšleně implementovány, mohou vytvářet překážky. Cílem je zajistit, aby se informace a emocionální působení vašich médií dostaly ke každému uživateli. Jakmile si to osvojíte, stane se to samozřejmostí.

Různé typy médií vyžadují různé přístupy k přístupnosti. Je to jako vaření — k jemné rybě byste nepřistupovali stejně jako k vydatnému steaku. Pochopení těchto rozdílů vám pomůže zvolit správné řešení pro každou situaci.

### Strategické zpřístupnění obrázků

Každý obrázek na vašem webu má svůj účel. Když tomuto účelu porozumíte, pomůže vám to psát lepší alternativní texty a vytvářet inkluzivnější prostředí.

**Čtyři typy obrázků a strategie pro jejich alternativní texty:**

**Informativní obrázky** – předávají důležité informace:
```html
<img src="chart.png" alt="Sales increased 25% from Q1 to Q2 2024">
```

**Dekorativní obrázky** – jsou čistě vizuální a nemají informační hodnotu:
```html
<img src="decorative-border.png" alt="" role="presentation">
```

**Funkční obrázky** – slouží jako tlačítka nebo ovládací prvky:
```html
<button>
  <img src="search-icon.svg" alt="Search">
</button>
```

**Složité obrázky** – grafy, diagramy, infografiky:
```html
<img src="complex-chart.png" alt="Quarterly sales data" aria-describedby="chart-description">
<div id="chart-description">
  <p>Detailed description: Sales data shows a steady increase across all quarters...</p>
</div>
```

### Přístupnost videa a audia

**Požadavky na video:**
- **Titulky**: Textová verze mluveného obsahu a zvukových efektů
- **Zvukové popisy**: Vyprávění o vizuálních prvcích pro nevidomé uživatele
- **Přepisy**: Úplná textová verze veškerého zvukového i vizuálního obsahu

```html
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
  <track kind="descriptions" src="descriptions.vtt" srclang="en" label="Audio descriptions">
</video>
```

**Požadavky na audio:**
- **Přepisy**: Textová verze veškerého mluveného obsahu
- **Vizuální indikátory**: U obsahu pouze se zvukem poskytujte vizuální vodítka

### Moderní techniky pro práci s obrázky

**Použití CSS pro dekorativní obrázky:**
```css
.hero-section {
  background-image: url('decorative-hero.jpg');
  /* Decorative images in CSS don't need alt text */
}
```

**Responzivní obrázky s ohledem na přístupnost:**
```html
<picture>
  <source media="(min-width: 800px)" srcset="large-chart.png">
  <source media="(min-width: 400px)" srcset="medium-chart.png">
  <img src="small-chart.png" alt="Website traffic increased 40% after accessibility improvements">
</picture>
```

✅ **Otestujte přístupnost obrázků**: Procházejte stránku s obrázky pomocí čtečky obrazovky. Dostáváte dostatek informací, abyste obsahu porozuměli?

## Navigace klávesnicí a správa fokusu

Mnoho uživatelů prochází web výhradně pomocí klávesnice. Patří mezi ně lidé s pohybovým postižením, pokročilí uživatelé, kterým klávesnice připadá rychlejší než myš, i kdokoli, komu přestala fungovat myš. Je nezbytné zajistit, aby váš web dobře fungoval při ovládání klávesnicí; navíc to často zefektivní jeho používání pro všechny.

```mermaid
flowchart LR
    A[⌨️ Keyboard Navigation] --> B[Tab Order]
    A --> C[Focus Indicators]
    A --> D[Skip Links]
    A --> E[Keyboard Shortcuts]
    
    B --> B1[Logical sequence<br/>All interactive elements<br/>No tab traps]
    C --> C1[Visible outlines<br/>High contrast<br/>Clear boundaries]
    D --> D1[Skip to main<br/>Skip to nav<br/>Bypass repetitive]
    E --> E1[Escape to close<br/>Enter to activate<br/>Arrows in groups]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#f3e5f5
    style E fill:#e0f2f1
```

### Základní vzory navigace klávesnicí

**Standardní interakce s klávesnicí:**
- **Tab**: Přesun fokusu vpřed mezi interaktivními prvky
- **Shift + Tab**: Přesun fokusu zpět
- **Enter**: Aktivace tlačítek a odkazů
- **Mezerník**: Aktivace tlačítek, zaškrtnutí políček
- **Šipky**: Navigace mezi prvky ve skupinách komponent (přepínače, nabídky)
- **Escape**: Zavření modálních oken a rozbalovacích nabídek nebo zrušení operací

### Osvědčené postupy pro správu fokusu

**Viditelné indikátory fokusu:**
```css
/* Ensure focus is always visible */
button:focus-visible {
  outline: 2px solid #4A90A4;
  outline-offset: 2px;
}

/* Custom focus styles for different components */
.card:focus-within {
  box-shadow: 0 0 0 3px rgba(74, 144, 164, 0.5);
}
```

**Odkazy pro přeskočení obsahu pro efektivní navigaci:**
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
<a href="#navigation" class="skip-link">Skip to navigation</a>

<nav id="navigation">
  <!-- navigation content -->
</nav>
<main id="main-content">
  <!-- main content -->
</main>
```

**Správné pořadí při procházení klávesou Tab:**
```html
<!-- Use semantic HTML for natural tab order -->
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" tabindex="0">
  
  <label for="email">Email:</label>
  <input type="email" id="email" tabindex="0">
  
  <button type="submit" tabindex="0">Submit</button>
</form>
```

### Zachycení fokusu v modálních oknech

Při otevření modálních dialogových oken by měl fokus zůstat uvnitř modálního okna:

```javascript
// Modern focus trap implementation
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
    
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Focus first element when modal opens
  firstElement.focus();
}
```

✅ **Otestujte navigaci klávesnicí**: Zkuste svůj web procházet pouze pomocí klávesy Tab. Dostanete se ke všem interaktivním prvkům? Je pořadí fokusu logické? Jsou indikátory fokusu jasně viditelné?

## Přístupnost formulářů

Formuláře jsou pro interakci uživatelů zásadní a vyžadují zvláštní pozornost věnovanou přístupnosti.

### Propojení popisků a ovládacích prvků formuláře

**Každý ovládací prvek formuláře potřebuje popisek:**
```html
<!-- Explicit labeling (preferred) -->
<label for="username">Username:</label>
<input type="text" id="username" name="username" required>

<!-- Implicit labeling -->
<label>
  Password:
  <input type="password" name="password" required>
</label>

<!-- Using aria-label when visual label isn't desired -->
<input type="search" aria-label="Search products" placeholder="Search...">
```

### Zpracování chyb a ověřování

**Přístupná chybová hlášení:**
```html
<label for="email">Email Address:</label>
<input type="email" id="email" name="email" 
       aria-describedby="email-error" 
       aria-invalid="true" required>
<div id="email-error" role="alert">
  Please enter a valid email address
</div>
```

**Osvědčené postupy při ověřování formulářů:**
- Pomocí `aria-invalid` označujte neplatná pole
- Poskytujte jasná a konkrétní chybová hlášení
- Pro důležitá oznámení chyb používejte `role="alert"`
- Zobrazujte chyby průběžně i při odeslání formuláře

### Fieldsety a seskupování

**Seskupujte související ovládací prvky formuláře:**
```html
<fieldset>
  <legend>Shipping Address</legend>
  <label for="street">Street Address:</label>
  <input type="text" id="street" name="street">
  
  <label for="city">City:</label>
  <input type="text" id="city" name="city">
</fieldset>

<fieldset>
  <legend>Preferred Contact Method</legend>
  <input type="radio" id="contact-email" name="contact" value="email">
  <label for="contact-email">Email</label>
  
  <input type="radio" id="contact-phone" name="contact" value="phone">
  <label for="contact-phone">Phone</label>
</fieldset>
```

## Vaše cesta k přístupnosti: klíčová ponaučení

Gratulujeme! Právě jste získali základní znalosti potřebné k vytváření skutečně inkluzivních webových prostředí. To je opravdu skvělé! Přístupnost webu není jen o odškrtávání políček v kontrolním seznamu souladu s předpisy — jde o pochopení různých způsobů, jakými lidé pracují s digitálním obsahem, a o návrh pro tuto úžasnou rozmanitost.

Nyní jste součástí rostoucí komunity vývojářů, kteří chápou, že skvělý design funguje pro všechny. Vítejte v klubu!

**🎯 Váš soubor nástrojů pro přístupnost nyní zahrnuje:**

| Základní princip | Implementace | Dopad |
|----------------|----------------|---------|
| **Základ v sémantickém HTML** | Používejte správné prvky HTML k jejich zamýšlenému účelu | Čtečky obrazovky umožňují efektivní navigaci, klávesnice fungují automaticky |
| **Inkluzivní vizuální design** | Dostatečný kontrast, smysluplné použití barev, viditelné indikátory fokusu | Jasný pro všechny a za jakýchkoli světelných podmínek |
| **Popisný obsah** | Smysluplné texty odkazů, alternativní texty, nadpisy | Uživatelé rozumějí obsahu i bez vizuálního kontextu |
| **Přístupnost klávesnicí** | Pořadí při procházení klávesou Tab, klávesové zkratky, správa fokusu | Přístupnost pro osoby s pohybovým postižením a efektivita pro pokročilé uživatele |
| **Vylepšení pomocí ARIA** | Strategické použití k vyplnění mezer v sémantice | Složité aplikace fungují s asistivními technologiemi |
| **Komplexní testování** | Automatizované nástroje + ruční ověření + testování se skutečnými uživateli | Odhalte problémy dřív, než ovlivní uživatele |

**🚀 Vaše další kroky:**

1. **Začleňte přístupnost do pracovního postupu**: Udělejte z testování přirozenou součást vývojového procesu
2. **Učte se od skutečných uživatelů**: Získejte zpětnou vazbu od lidí, kteří používají asistivní technologie
3. **Sledujte novinky**: Techniky pro zajištění přístupnosti se vyvíjejí spolu s novými technologiemi a standardy
4. **Podporujte inkluzi**: Sdílejte své znalosti a udělejte z přístupnosti prioritu týmu

> 💡 **Pamatujte**: Omezení daná požadavky na přístupnost často vedou k inovativním a elegantním řešením, která prospívají všem. Snížené obrubníky, titulky a hlasové ovládání se původně objevily jako prvky přístupnosti a později se staly běžným vylepšením.

**Přínosy pro podnikání jsou naprosto jasné**: Přístupné weby osloví více uživatelů, dosahují lepšího umístění ve vyhledávačích, mají nižší náklady na údržbu a vyhýbají se právním rizikům. Ale upřímně? Skutečný důvod, proč se o přístupnost zajímat, je mnohem hlubší. Přístupné weby ztělesňují ty nejlepší hodnoty webu — otevřenost, inkluzivitu a myšlenku, že každý si zaslouží rovný přístup k informacím.

Nyní máte vše potřebné k budování inkluzivního webu budoucnosti. Každý přístupný web, který vytvoříte, činí internet vstřícnějším místem pro všechny. Když se nad tím zamyslíte, je to opravdu úžasné!

## Další zdroje

Pokračujte ve svém vzdělávání v oblasti přístupnosti s těmito zásadními zdroji:

**📚 Oficiální standardy a pokyny:**
- [Pokyny WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/) - Oficiální standard přístupnosti se stručným přehledem
- [Průvodce postupy při tvorbě ARIA](https://w3c.github.io/aria-practices/) - Komplexní vzory pro interaktivní widgety
- [Pokyny WebAIM](https://webaim.org/) - Praktické pokyny k přístupnosti vhodné pro začátečníky

**🛠️ Nástroje a zdroje pro testování:**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Průmyslový standard pro testování přístupnosti
- [Kontrolní seznam projektu A11y](https://www.a11yproject.com/checklist/) - Ověřování přístupnosti krok za krokem
- [Accessibility Insights](https://accessibilityinsights.io/) - Komplexní sada nástrojů společnosti Microsoft pro testování
- [Color Oracle](https://colororacle.org/) - Simulátor barvosleposti pro testování návrhů

**🎓 Vzdělávání a komunita:**
- [Průzkum čteček obrazovky WebAIM](https://webaim.org/projects/screenreadersurvey9/) - Preference a chování skutečných uživatelů
- [Inkluzivní komponenty](https://inclusive-components.design/) - Moderní vzory přístupných komponent
- [A11y Coffee](https://a11y.coffee/) - Stručné tipy a postřehy týkající se přístupnosti
- [Iniciativa pro přístupnost webu (WAI)](https://www.w3.org/WAI/) - Komplexní zdroje W3C o přístupnosti

**🎥 Praktické vzdělávání:**
- [Průvodce přístupností pro vývojáře](https://www.accessibility-developer-guide.com/) - Praktické pokyny k implementaci
- [Deque University](https://dequeuniversity.com/) - Profesionální kurzy přístupnosti

## Výzva pro agenta GitHub Copilot 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Vytvořte přístupnou komponentu modálního dialogového okna, která předvádí správnou správu fokusu, atributy ARIA a vzory ovládání klávesnicí.

**Zadání:** Vytvořte kompletní komponentu modálního dialogového okna pomocí HTML, CSS a JavaScriptu, která zahrnuje: správné zachycení fokusu, zavření klávesou ESC, zavření kliknutím mimo okno, atributy ARIA pro čtečky obrazovky a viditelné indikátory fokusu. Modální okno by mělo obsahovat formulář se správnými popisky a zpracováním chyb. Zajistěte, aby komponenta splňovala standard WCAG 2.1 AA.


## 🚀 Výzva

Vezměte tento kód HTML a přepište ho tak, aby byl co nejpřístupnější, a využijte při tom strategie, které jste se naučili.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Turtle Ipsum - The World's Premier Turtle Fan Club</title>
    <link href='../assets/style.css' rel='stylesheet' type='text/css'>
  </head>
  <body>
    <header class="site-header">
      <h1 class="site-title">Turtle Ipsum</h1>
      <p class="site-subtitle">The World's Premier Turtle Fan Club</p>
    </header>
    
    <nav class="main-nav" aria-label="Main navigation">
      <h2 class="nav-header">Resources</h2>
      <ul class="nav-list">
        <li><a href="https://www.youtube.com/watch?v=CMNry4PE93Y">"I like turtles" video</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtle">Basic turtle information</a></li>
        <li><a href="https://en.wikipedia.org/wiki/Turtles_(chocolate)">Chocolate turtles candy</a></li>
      </ul>
    </nav>
    
    <main class="main-content">
      <article>
        <h1>Welcome to Turtle Ipsum</h1>
        <p class="intro">
          <a href="/about">Learn more about our turtle community</a> and discover fascinating facts about these amazing creatures.
        </p>
        <p class="article-text">
          Turtle ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </article>
    </main>
    
    <footer class="footer">
      <section class="newsletter-signup">
        <h2>Stay Updated</h2>
        <button type="button" onclick="showNewsletterForm()">Sign up for turtle news</button>
      </section>
      
      <nav class="footer-nav" aria-label="Footer navigation">
        <h2>Site Pages</h2>
        <ul>
          <li><a href="../">Home</a></li>
          <li><a href="../semantic">Semantic HTML example</a></li>
        </ul>
      </nav>
      
      <p class="footer-copyright">&copy; 2024 Instrument. All rights reserved.</p>
    </footer>
  </body>
</html>
```

**Provedená klíčová vylepšení:**
- Přidána správná sémantická struktura HTML
- Opravena hierarchie nadpisů (jeden h1, logická posloupnost)
- Přidán smysluplný text odkazů namísto „klikněte zde“
- Přidány správné popisky ARIA pro navigaci
- Přidán atribut lang a správné meta tagy
- Pro interaktivní prvky je použit element button
- Obsah zápatí je uspořádán pomocí správných orientačních bodů

## Závěrečný kvíz
[Závěrečný kvíz](https://ff-quizzes.netlify.app/web/quiz/6)

## Opakování a samostudium

Mnoho vlád má zákony týkající se požadavků na přístupnost. Seznamte se se zákony o přístupnosti ve své zemi. Co zahrnují a co ne? Příkladem je [tento vládní web](https://accessibility.blog.gov.uk/).

## Zadání
 
[Analyzujte nepřístupný web](assignment.md)

Poděkování: [Turtle Ipsum](https://github.com/Instrument/semantic-html-sample) od Instrument

---

## 🚀 Časová osa vašeho zvládnutí přístupnosti

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Nainstalovat rozšíření axe DevTools do prohlížeče
- [ ] Spustit audit přístupnosti Lighthouse na svém oblíbeném webu
- [ ] Zkusit procházet libovolný web pouze pomocí klávesy Tab
- [ ] Vyzkoušet vestavěnou čtečku obrazovky svého prohlížeče (Narrator/VoiceOver)

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončit závěrečný kvíz a zamyslet se nad poznatky o přístupnosti
- [ ] Procvičit si psaní smysluplných alternativních textů pro 10 různých obrázků
- [ ] Prověřit strukturu nadpisů na webu pomocí rozšíření HeadingsMap
- [ ] Opravit problémy s přístupností nalezené ve výzvě s kódem HTML
- [ ] Otestovat kontrast barev ve svém aktuálním projektu pomocí nástroje WebAIM

### 📅 **Týdenní cesta k přístupnosti**
- [ ] Dokončit zadání, ve kterém analyzujete nepřístupný web
- [ ] Nastavit vývojové prostředí s nástroji pro testování přístupnosti
- [ ] Procvičit si navigaci klávesnicí na 5 různých složitých webech
- [ ] Vytvořit jednoduchý formulář se správnými popisky, zpracováním chyb a ARIA
- [ ] Připojit se ke komunitě zaměřené na přístupnost (A11y Slack, fórum WebAIM)
- [ ] Podívat se, jak lidé s postižením procházejí weby (na YouTube najdete skvělé příklady)

### 🌟 **Proměna během jednoho měsíce**
- [ ] Začlenit testování přístupnosti do vývojového pracovního postupu
- [ ] Přispět do open source projektu opravou problémů s přístupností
- [ ] Provést testování použitelnosti s někým, kdo používá asistivní technologii
- [ ] Vytvořte pro svůj tým přístupnou knihovnu komponent
- [ ] Zasazujte se o přístupnost na svém pracovišti nebo ve své komunitě
- [ ] Staňte se mentorem někoho, kdo se teprve seznamuje s přístupností

### 🏆 **Závěrečné setkání šampiona přístupnosti**

**Oslavte svou cestu k přístupnosti:**
- Co nejpřekvapivějšího jste se dozvěděli o tom, jak lidé používají web?
- Který princip přístupnosti nejvíce odpovídá vašemu vývojářskému stylu?
- Jak se díky poznávání přístupnosti změnil váš pohled na design?
- Jaké první vylepšení přístupnosti chcete provést na skutečném projektu?

```mermaid
journey
    title Your Accessibility Confidence Evolution
    section Today
      Overwhelmed: 3: You
      Curious: 4: You
      Motivated: 5: You
    section This Week
      Practicing: 4: You
      Testing: 5: You
      Understanding: 5: You
    section Next Month
      Advocating: 5: You
      Leading: 5: You
      Inclusive by Default: 5: You
```

> 🌍 **Nyní jste šampionem přístupnosti!** Chápete, že skvělé webové prostředí funguje pro každého bez ohledu na to, jak k webu přistupuje. Každá přístupná funkce, kterou vytvoříte, přispívá k inkluzivnějšímu internetu. Web potřebuje vývojáře, jako jste vy, kteří přístupnost nevnímají jako omezení, ale jako příležitost vytvářet lepší prostředí pro všechny uživatele. Vítejte v hnutí! 🎉

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->