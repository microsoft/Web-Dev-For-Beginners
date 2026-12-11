# Projekt rozšíření prohlížeče, část 3: Seznamte se s úlohami na pozadí a výkonem

```mermaid
journey
    title Your Performance Optimization Journey
    section Foundation
      Learn browser tools: 3: Student
      Understand profiling: 4: Student
      Identify bottlenecks: 4: Student
    section Extension Features
      Build color system: 4: Student
      Create background tasks: 5: Student
      Update icons dynamically: 5: Student
    section Optimization
      Monitor performance: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

Přemýšleli jste někdy nad tím, proč některá rozšíření prohlížeče působí svižně a pohotově, zatímco jiná jsou pomalá? Tajemství spočívá v tom, co se děje v zákulisí. Zatímco uživatelé klikají v rozhraní vašeho rozšíření, na pozadí tiše pracuje celý svět procesů, které spravují načítání dat, aktualizace ikon a systémové prostředky.

Toto je poslední lekce naší série o rozšířeních prohlížeče a my se postaráme, aby váš nástroj pro sledování uhlíkové stopy fungoval hladce. Přidáte dynamické aktualizace ikon a naučíte se odhalovat problémy s výkonem dřív, než se z nich stanou potíže. Je to jako ladění závodního auta – drobné optimalizace mohou zásadně ovlivnit, jak všechno funguje.

Až skončíme, budete mít propracované rozšíření a budete rozumět principům výkonu, které odlišují dobré webové aplikace od těch skvělých. Pojďme se ponořit do světa optimalizace prohlížečů.

## Kvíz před přednáškou

[Kvíz před přednáškou](https://ff-quizzes.netlify.app/web/quiz/27)

### Úvod

V předchozích lekcích jste vytvořili formulář, propojili ho s API a vypořádali se s asynchronním načítáním dat. Vaše rozšíření se pěkně rýsuje.

Teď je třeba přidat poslední úpravy – například zařídit, aby ikona rozšíření měnila barvu podle údajů o uhlíku. Připomíná mi to, jak NASA musela optimalizovat každý systém na kosmické lodi Apollo. Nemohli si dovolit plýtvat cykly ani pamětí, protože na výkonu závisely lidské životy. Naše rozšíření prohlížeče sice není tak kritické, ale platí pro něj stejné principy – efektivní kód přináší lepší uživatelský zážitek.

```mermaid
mindmap
  root((Performance & Background Tasks))
    Browser Performance
      Rendering Pipeline
      Asset Optimization
      DOM Manipulation
      JavaScript Execution
    Profiling Tools
      Developer Tools
      Performance Tab
      Timeline Analysis
      Bottleneck Detection
    Extension Architecture
      Background Scripts
      Content Scripts
      Message Passing
      Icon Management
    Optimization Strategies
      Code Splitting
      Lazy Loading
      Caching
      Resource Compression
    Visual Feedback
      Dynamic Icons
      Color Coding
      Real-time Updates
      User Experience
```

## Základy webového výkonu

Když váš kód běží efektivně, lidé ten rozdíl opravdu *pocítí*. Znáte ten okamžik, kdy se stránka načte okamžitě nebo animace plynule běží? To je dobrý výkon v praxi.

Výkon není jen otázkou rychlosti – jde o vytváření webových prostředí, která působí přirozeně, nikoli těžkopádně a frustrujícím dojmem. V počátcích výpočetní techniky měla Grace Hopperová na stole slavný nanosekundový předmět (kousek drátu dlouhý asi jednu stopu), aby ukázala, jak daleko urazí světlo za jednu miliardtinu sekundy. Tak vysvětlovala, proč ve výpočetní technice záleží na každé mikrosekundě. Pojďme prozkoumat detektivní nástroje, které vám pomohou zjistit, co všechno zpomaluje.

> „Výkon webu závisí na dvou věcech: jak rychle se stránka načte a jak rychle na ní běží kód.“ -- [Zack Grossbart](https://www.smashingmagazine.com/2012/06/javascript-profiling-chrome-developer-tools/)

Téma toho, jak vytvářet bleskově rychlé weby na nejrůznějších zařízeních, pro všechny typy uživatelů a ve všech situacích, je nepřekvapivě velmi široké. Při tvorbě běžného webového projektu i rozšíření prohlížeče mějte na paměti následující body.

Prvním krokem při optimalizaci webu je pochopit, co se skutečně děje pod kapotou. Naštěstí má váš prohlížeč přímo v sobě zabudované výkonné detektivní nástroje.

```mermaid
flowchart LR
    A[HTML] --> B[Parse]
    B --> C[DOM Tree]
    D[CSS] --> E[Parse]
    E --> F[CSSOM]
    G[JavaScript] --> H[Execute]
    
    C --> I[Render Tree]
    F --> I
    H --> I
    
    I --> J[Layout]
    J --> K[Paint]
    K --> L[Composite]
    L --> M[Display]
    
    subgraph "Critical Rendering Path"
        N["1. Parse HTML"]
        O["2. Parse CSS"]
        P["3. Execute JS"]
        Q["4. Build Render Tree"]
        R["5. Layout Elements"]
        S["6. Paint Pixels"]
        T["7. Composite Layers"]
    end
    
    style M fill:#e8f5e8
    style I fill:#fff3e0
    style H fill:#ffebee
```

Vývojářské nástroje v Edge otevřete kliknutím na tři tečky v pravém horním rohu a výběrem možnosti Další nástroje > Vývojářské nástroje. Nebo použijte klávesovou zkratku: `Ctrl` + `Shift` + `I` ve Windows nebo `Option` + `Command` + `I` na Macu. Až je otevřete, klikněte na kartu Performance – právě zde budete provádět průzkum.

**Tady je vaše výbava detektiva výkonu:**
- **Otevřete** Vývojářské nástroje (jako vývojáři je budete používat pořád!)
- **Přejděte** na kartu Performance – představte si ji jako fitness náramek své webové aplikace
- **Klikněte** na tlačítko Record a sledujte svou stránku v akci
- **Prostudujte** výsledky a odhalte, co vše zpomaluje

Vyzkoušejme si to. Otevřete web (dobře poslouží Microsoft.com) a klikněte na tlačítko „Record“. Potom stránku obnovte a sledujte, jak profiler zaznamenává vše, co se děje. Po ukončení záznamu uvidíte podrobný rozbor toho, jak prohlížeč web „skriptuje“, „vykresluje“ a „maluje“. Připomíná mi to, jak řídicí středisko během startu rakety sleduje každý systém – získáte data v reálném čase o tom, co se přesně děje a kdy.

![Profiler Edge](../../../../translated_images/cs/profiler.5a4a62479c5df01c.webp)

✅ Další podrobnosti najdete v [dokumentaci Microsoftu](https://learn.microsoft.com/microsoft-edge/devtools-guide-chromium/performance/?WT.mc_id=academic-77807-sagibbon), pokud se chcete ponořit hlouběji

> Tip: Před testováním vymažte mezipaměť prohlížeče, abyste zjistili, jak si váš web vede u návštěvníků, kteří ho navštíví poprvé – obvykle je to dost jiné než při opakovaných návštěvách!

Výběrem prvků na časové ose profilu si můžete přiblížit události, ke kterým dochází při načítání stránky.

Získejte přehled o výkonu své stránky výběrem části časové osy profilu a prohlédnutím souhrnného panelu:

![Snímek z profileru Edge](../../../../translated_images/cs/snapshot.97750180ebcad737.webp)

V panelu Event Log zjistěte, zda některá událost netrvala déle než 15 ms:

![Protokol událostí Edge](../../../../translated_images/cs/log.804026979f3707e0.webp)

✅ Seznamte se se svým profilerem! Otevřete na tomto webu vývojářské nástroje a zjistěte, zda se v něm nenacházejí úzká místa. Který prostředek se načítá nejpomaleji? A který nejrychleji?

```mermaid
flowchart TD
    A[Open DevTools] --> B[Navigate to Performance Tab]
    B --> C[Click Record Button]
    C --> D[Perform Actions]
    D --> E[Stop Recording]
    E --> F{Analyze Results}
    
    F --> G[Check Timeline]
    F --> H[Review Network]
    F --> I[Examine Scripts]
    F --> J[Identify Paint Events]
    
    G --> K{Long Tasks?}
    H --> L{Large Assets?}
    I --> M{Render Blocking?}
    J --> N{Expensive Paints?}
    
    K -->|Yes| O[Optimize JavaScript]
    L -->|Yes| P[Compress Assets]
    M -->|Yes| Q[Add Async/Defer]
    N -->|Yes| R[Simplify Styles]
    
    O --> S[Test Again]
    P --> S
    Q --> S
    R --> S
    
    style A fill:#e1f5fe
    style F fill:#fff3e0
    style S fill:#e8f5e8
```

## Na co se zaměřit při profilování

Spuštění profileru je jen začátek – skutečnou dovedností je vědět, co vám ty barevné grafy vlastně říkají. Nebojte se, čtení grafů si osvojíte. Zkušení vývojáři se naučili rozpoznávat varovné signály dřív, než se z nich stanou rozsáhlé problémy.

Pojďme si promluvit o obvyklých podezřelých – původcích problémů s výkonem, kteří se často vplíží do webových projektů. Podobně jako Marie Curieová musela ve své laboratoři pečlivě sledovat úroveň radiace, i my musíme dávat pozor na určité vzorce, které signalizují blížící se potíže. Když je zachytíte včas, ušetříte sobě (i svým uživatelům) spoustu frustrace.

**Velikost prostředků**: Webové stránky v průběhu let „ztěžkly“ a velkou část této zátěže tvoří obrázky. Je to, jako bychom do svých digitálních kufrů pořád přidávali další a další věci.

✅ Podívejte se do [Internetového archivu](https://httparchive.org/reports/page-weight) a zjistěte, jak se velikost stránek v průběhu času zvětšovala – je to velmi výmluvné.

**Jak udržet velikost prostředků optimalizovanou:**
- **Komprimujte** obrázky! Moderní formáty jako WebP mohou velikost souborů výrazně zmenšit
- **Posílejte** obrázky ve správné velikosti pro každé zařízení – není třeba posílat do telefonů obrovské obrázky určené pro počítače
- **Minimalizujte** CSS a JavaScript – záleží na každém bajtu
- **Používejte** líné načítání, aby se obrázky stahovaly, až když k nim uživatelé při posouvání stránky skutečně dojdou

**Procházení DOM**: Prohlížeč musí na základě vámi napsaného kódu sestavit objektový model dokumentu, takže v zájmu dobrého výkonu stránky je třeba udržovat počet značek na minimu a používat a stylovat jen to, co stránka potřebuje. Nadbytečné CSS související se stránkou lze optimalizovat; například styly, které se používají jen na jedné stránce, není nutné zahrnovat do hlavního souboru stylů.

**Klíčové strategie optimalizace DOM:**
- **Minimalizujte** počet prvků HTML a úrovní vnoření
- **Odstraňujte** nepoužívaná pravidla CSS a efektivně slučujte šablony stylů
- **Uspořádejte** CSS tak, aby se načítalo jen to, co každá stránka potřebuje
- **Strukturujte** HTML sémanticky, aby ho prohlížeč mohl lépe zpracovat

**JavaScript**: Každý vývojář JavaScriptu by si měl dávat pozor na skripty, které „blokují vykreslování“ a musí se načíst dřív, než lze projít zbytek DOM a vykreslit ho v prohlížeči. Zvažte použití `defer` u vložených skriptů (jak je to uděláno v modulu Terrarium).

**Moderní techniky optimalizace JavaScriptu:**
- **Používejte** atribut `defer` k načítání skriptů po parsování DOM
- **Zavádějte** dělení kódu, aby se načítal jen potřebný JavaScript
- **Používejte** líné načítání u nekritických funkcí
- **Omezujte** používání náročných knihoven a frameworků, kdykoli je to možné

✅ Vyzkoušejte několik webů na [webu pro testování rychlosti stránek](https://www.webpagetest.org/) a zjistěte více o běžných kontrolách, které se provádějí při hodnocení výkonu webu.

### 🔄 **Pedagogická kontrola**
**Porozumění výkonu**: Než začnete vytvářet funkce rozšíření, ujistěte se, že dokážete:
- ✅ Vysvětlit kritickou cestu vykreslování od HTML po pixely
- ✅ Rozpoznat běžná úzká místa výkonu ve webových aplikacích
- ✅ Používat vývojářské nástroje prohlížeče k profilování výkonu stránky
- ✅ Porozumět tomu, jak velikost prostředků a složitost DOM ovlivňují rychlost

**Rychlý test**: Co se stane, když máte JavaScript blokující vykreslování?
*Odpověď: Prohlížeč musí skript stáhnout a spustit, než může pokračovat v parsování HTML a vykreslování stránky*

**Dopad výkonu v praxi**:
- **Zpoždění 100 ms**: Uživatelé zpomalení zaznamenají
- **Zpoždění 1 sekundy**: Uživatelé začínají ztrácet soustředění
- **Více než 3 sekundy**: 40 % uživatelů stránku opustí
- **Mobilní sítě**: Výkon je ještě důležitější

Teď, když víte, jak prohlížeč vykresluje prostředky, které mu posíláte, se podívejme na posledních několik věcí, které je třeba udělat pro dokončení rozšíření:

### Vytvořte funkci pro výpočet barvy

Nyní vytvoříme funkci, která převede číselná data na smysluplné barvy. Představte si ji jako systém semaforu – zelená pro čistou energii, červená pro vysokou uhlíkovou intenzitu.

Tato funkce převezme údaje o CO2 z našeho API a určí, která barva nejlépe vystihuje dopad na životní prostředí. Je to podobné jako používání barevného kódování vědci v tepelných mapách k zobrazení složitých vzorců v datech – od teplot oceánů po vznik hvězd. Přidejme to do `/src/index.js`, hned za proměnné `const`, které jsme nastavili dříve:

```mermaid
flowchart LR
    A[CO2 Value] --> B[Find Closest Scale Point]
    B --> C[Get Scale Index]
    C --> D[Map to Color]
    D --> E[Send to Background]
    
    subgraph "Color Scale"
        F["0-150: Green (Clean)"]
        G["150-600: Yellow (Moderate)"]
        H["600-750: Orange (High)"]
        I["750+: Brown (Very High)"]
    end
    
    subgraph "Message Passing"
        J[Content Script]
        K[chrome.runtime.sendMessage]
        L[Background Script]
        M[Icon Update]
    end
    
    style A fill:#e1f5fe
    style D fill:#e8f5e8
    style E fill:#fff3e0
```

```javascript
function calculateColor(value) {
	// Define CO2 intensity scale (grams per kWh)
	const co2Scale = [0, 150, 600, 750, 800];
	// Corresponding colors from green (clean) to dark brown (high carbon)
	const colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	// Find the closest scale value to our input
	const closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	
	console.log(`${value} is closest to ${closestNum}`);
	
	// Find the index for color mapping
	const num = (element) => element > closestNum;
	const scaleIndex = co2Scale.findIndex(num);

	const closestColor = colors[scaleIndex];
	console.log(scaleIndex, closestColor);

	// Send color update message to background script
	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
}
```

**Pojďme si rozebrat tuto šikovnou funkci:**
- **Nastaví** dvě pole – jedno pro úrovně CO2 a druhé pro barvy (zelená = čisté, hnědá = špinavé!)
- **Najde** nejbližší hodnotu odpovídající skutečné hodnotě CO2 pomocí šikovného řazení pole
- **Získá** odpovídající barvu pomocí metody findIndex()
- **Odešle** zprávu skriptu na pozadí Chrome s vybranou barvou
- **Používá** šablonové literály (ty zpětné apostrofy) pro přehlednější formátování řetězců
- **Udržuje** vše přehledně uspořádané pomocí deklarací const

`chrome.runtime` [API](https://developer.chrome.com/extensions/runtime) je jako nervový systém vašeho rozšíření – zajišťuje veškerou komunikaci a úlohy probíhající v zákulisí:

> „Pomocí rozhraní chrome.runtime API můžete získat stránku na pozadí, načíst podrobnosti o manifestu a naslouchat událostem životního cyklu aplikace nebo rozšíření a reagovat na ně. Toto API můžete také použít k převodu relativní cesty URL na plně kvalifikované adresy URL.“

**Proč je Chrome Runtime API tak užitečné:**
- **Umožňuje** různým částem rozšíření vzájemně komunikovat
- **Zajišťuje** práci na pozadí, aniž by zamrzlo uživatelské rozhraní
- **Spravuje** události životního cyklu rozšíření
- **Usnadňuje** předávání zpráv mezi skripty

✅ Možná vás překvapí, že při vývoji tohoto rozšíření prohlížeče pro Edge používáte rozhraní API pro Chrome. Novější verze prohlížeče Edge využívají vykreslovací jádro Chromium, takže můžete tyto nástroje používat.

```mermaid
architecture-beta
    group browser(logos:chrome)[Browser]
    
    service popup(logos:html5)[Popup UI] in browser
    service content(logos:javascript)[Content Script] in browser
    service background(database)[Background Script] in browser
    service api(logos:api)[External API] in browser
    
    popup:R -- L:content
    content:R -- L:background
    background:T -- B:api
    content:T -- B:api
    
    junction junctionCenter in browser
    popup:R -- L:junctionCenter
    junctionCenter:R -- L:background
```

> **Tip**: Pokud chcete profilovat rozšíření prohlížeče, spusťte vývojářské nástroje přímo z rozšíření, protože jde o samostatnou instanci prohlížeče. Získáte tak přístup k metrikám výkonu specifickým pro rozšíření.

### Nastavte výchozí barvu ikony

Než začneme načítat skutečná data, připravme pro naše rozšíření výchozí stav. Nikdo se nechce dívat na prázdnou nebo rozbitě vypadající ikonu. Začneme zelenou barvou, aby uživatelé věděli, že rozšíření funguje, hned jak si ho nainstalují.

Ve funkci `init()` nastavíme výchozí zelenou ikonu:

```javascript
chrome.runtime.sendMessage({
	action: 'updateIcon',
	value: {
		color: 'green',
	},
});
```

**Co tato inicializace zajistí:**
- **Nastaví** neutrální zelenou barvu jako výchozí stav
- **Poskytne** okamžitou vizuální zpětnou vazbu při načtení rozšíření
- **Zavede** způsob komunikace se skriptem na pozadí
- **Zajistí**, že uživatelé uvidí funkční rozšíření ještě před načtením dat
### Zavolejte funkci a proveďte volání

Nyní vše propojíme, aby se ikona automaticky aktualizovala správnou barvou, jakmile dorazí nová data o CO2. Je to jako propojit poslední obvod v elektronickém zařízení – najednou všechny jednotlivé součásti fungují jako jeden systém.

V souboru `displayCarbonUsage()` nahraďte komentář `// TODO: calculateColor(carbonIntensity)` tímto řádkem hned poté, co načtete údaje o CO2 z API:

```javascript
// carbonIntensity comes from reading.intensity.forecast
calculateColor(carbonIntensity);
```

**Tato integrace zajistí:**
- **Propojí** tok dat z API se systémem vizuálních indikátorů
- **Spustí** automatické aktualizace ikony po příchodu nových dat
- **Zajistí** vizuální zpětnou vazbu v reálném čase na základě aktuální uhlíkové intenzity
- **Zachová** oddělení odpovědností mezi načítáním dat a logikou jejich zobrazování

A nakonec v souboru `/dist/background.js` přidejte posluchač těchto volání akcí na pozadí:

```javascript
// Listen for messages from the content script
chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
	if (msg.action === 'updateIcon') {
		chrome.action.setIcon({ imageData: drawIcon(msg.value) });
	}
});

// Draw dynamic icon using Canvas API
// Borrowed from energy lollipop extension - nice feature!
function drawIcon(value) {
	// Create an offscreen canvas for better performance
	const canvas = new OffscreenCanvas(200, 200);
	const context = canvas.getContext('2d');

	// Draw a colored circle representing carbon intensity
	context.beginPath();
	context.fillStyle = value.color;
	context.arc(100, 100, 50, 0, 2 * Math.PI);
	context.fill();

	// Return the image data for the browser icon
	return context.getImageData(50, 50, 100, 100);
}
```

**Co dělá tento skript na pozadí:**
- **Naslouchá** zprávám z hlavního skriptu (jako recepční přijímající hovory)
- **Zpracovává** požadavky „updateIcon“ na změnu ikony na panelu nástrojů
- **Vytváří** nové ikony za běhu pomocí Canvas API
- **Kreslí** jednoduchý barevný kruh, který ukazuje aktuální uhlíkovou intenzitu
- **Aktualizuje** panel nástrojů prohlížeče novou ikonou
- **Používá** OffscreenCanvas pro plynulý výkon (bez blokování uživatelského rozhraní)

✅ Více o Canvas API se dozvíte v [lekcích Space Game](../../6-space-game/2-drawing-to-canvas/README.md).

```mermaid
sequenceDiagram
    participant CS as Content Script
    participant BG as Background Script
    participant Canvas as OffscreenCanvas
    participant Browser as Browser Icon
    
    CS->>BG: sendMessage({action: 'updateIcon', color})
    BG->>Canvas: new OffscreenCanvas(200, 200)
    Canvas->>Canvas: getContext('2d')
    Canvas->>Canvas: beginPath() + fillStyle + arc()
    Canvas->>Canvas: fill() + getImageData()
    Canvas->>BG: Return image data
    BG->>Browser: chrome.action.setIcon(imageData)
    Browser->>Browser: Update toolbar icon
```

### 🔄 **Pedagogická kontrola**
**Porozumění celému rozšíření**: Ověřte si, že dokonale rozumíte celému systému:
- ✅ Jak funguje předávání zpráv mezi různými skripty rozšíření?
- ✅ Proč kvůli výkonu používáme OffscreenCanvas místo běžného Canvas?
- ✅ Jakou roli hraje Chrome Runtime API v architektuře rozšíření?
- ✅ Jak algoritmus výpočtu barev převádí data na vizuální zpětnou vazbu?

**Aspekty výkonu**: Vaše rozšíření nyní předvádí:
- **Efektivní zasílání zpráv**: Přehlednou komunikaci mezi kontexty skriptů
- **Optimalizované vykreslování**: OffscreenCanvas zabraňuje blokování uživatelského rozhraní
- **Aktualizace v reálném čase**: Dynamické změny ikony podle aktuálních dat
- **Správu paměti**: Řádné čištění a správu prostředků

**Je čas otestovat vaše rozšíření:**
- **Sestavte** vše pomocí `npm run build`
- **Znovu načtěte** rozšíření v prohlížeči (nezapomeňte na tento krok)
- **Otevřete** rozšíření a sledujte, jak ikona mění barvy
- **Ověřte**, jak reaguje na skutečná data o uhlíkové intenzitě, a změňte oblast na jiná poštovní směrovací čísla, například `RG41` nebo `TF8`

Teď na první pohled poznáte, jestli je vhodná doba na praní, nebo jestli byste měli počkat na čistší energii. Právě jste vytvořili něco opravdu užitečného a zároveň se něco dozvěděli o výkonu prohlížeče.

## Výzva GitHub Copilot Agent 🚀

Pomocí režimu Agent splňte následující výzvu:

**Popis:** Vylepšete možnosti monitorování výkonu rozšíření prohlížeče přidáním funkce, která sleduje a zobrazuje dobu načítání různých komponent rozšíření.

**Zadání:** Vytvořte systém pro monitorování výkonu rozšíření prohlížeče, který měří a zaznamenává dobu potřebnou k načtení dat CO2 z API, výpočtu barev a aktualizaci ikony. Přidejte funkci s názvem `performanceTracker`, která pomocí Performance API měří tyto operace a zobrazuje výsledky v konzoli prohlížeče spolu s časovými značkami a údaji o době trvání.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Tady je zajímavá detektivní mise: vyberte několik open source webů, které fungují už řadu let (například Wikipedii, GitHub nebo Stack Overflow), a prozkoumejte jejich historii commitů. Dokážete najít, kde zlepšili výkon? Jaké problémy se stále vracely?

**Jak postupovat při pátrání:**
- **Hledejte** v názvech commitů slova jako „optimalizace“, „výkon“ nebo „rychlejší“
- **Všímejte si** vzorců – opravují opakovaně stejné typy problémů?
- **Určete** běžné příčiny zpomalování webových stránek
- **Podělte se** o své objevy – ostatní vývojáři se učí z příkladů z praxe

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/28)

## Opakování a samostudium

Zvažte přihlášení k odběru [newsletteru o výkonu](https://perf.email/)

Prozkoumejte některé způsoby, kterými prohlížeče měří výkon webu, a podívejte se na karty výkonu v jejich vývojářských nástrojích. Všimli jste si nějakých zásadních rozdílů?

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Otevřete Správce úloh prohlížeče (Shift+Esc v Chromu) a prohlédněte si využití prostředků rozšíření
- [ ] Pomocí karty Performance v DevTools zaznamenejte a analyzujte výkon webové stránky
- [ ] Na stránce rozšíření prohlížeče zjistěte, která rozšíření ovlivňují dobu spouštění
- [ ] Zkuste rozšíření dočasně vypnout a porovnejte výkon

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a osvojte si koncepty výkonu
- [ ] Implementujte skript na pozadí pro své rozšíření prohlížeče
- [ ] Naučte se používat browser.alarms pro efektivní úlohy na pozadí
- [ ] Procvičte si předávání zpráv mezi skripty obsahu a skripty na pozadí
- [ ] Změřte a optimalizujte využití prostředků svého rozšíření

### 📅 **Vaše týdenní cesta za výkonem**
- [ ] Dokončete vysoce výkonné rozšíření prohlížeče s funkcemi na pozadí
- [ ] Ovládněte service workery a moderní architekturu rozšíření
- [ ] Implementujte efektivní strategie synchronizace a ukládání dat do mezipaměti
- [ ] Naučte se pokročilé techniky ladění výkonu rozšíření
- [ ] Optimalizujte své rozšíření z hlediska funkcí i efektivního využití prostředků
- [ ] Vytvořte komplexní testy pro různé scénáře výkonu rozšíření

### 🌟 **Vaše měsíční cesta k mistrovství v optimalizaci**
- [ ] Vytvářejte rozšíření prohlížeče na podnikové úrovni s optimálním výkonem
- [ ] Seznamte se s Web Workers, Service Workers a moderním výkonem webu
- [ ] Přispívejte do open source projektů zaměřených na optimalizaci výkonu
- [ ] Ovládněte vnitřní fungování prohlížečů a pokročilé techniky ladění
- [ ] Vytvářejte nástroje pro monitorování výkonu a příručky osvědčených postupů
- [ ] Staňte se odborníkem na výkon, který pomáhá optimalizovat webové aplikace

## 🎯 Časová osa vašeho mistrovství v rozšířeních prohlížeče

```mermaid
timeline
    title Complete Extension Development Progression
    
    section Performance Fundamentals (20 minutes)
        Browser Profiling: DevTools mastery
                         : Timeline analysis
                         : Bottleneck identification
                         : Critical rendering path
        
    section Background Tasks (25 minutes)
        Extension Architecture: Message passing
                              : Background scripts
                              : Runtime API usage
                              : Cross-context communication
        
    section Visual Feedback (30 minutes)
        Dynamic UI: Color calculation algorithms
                  : Canvas API integration
                  : Icon generation
                  : Real-time updates
        
    section Performance Optimization (35 minutes)
        Efficient Code: Async operations
                      : Memory management
                      : Resource cleanup
                      : Performance monitoring
        
    section Production Ready (45 minutes)
        Polish & Testing: Cross-browser compatibility
                        : Error handling
                        : User experience
                        : Performance validation
        
    section Advanced Features (1 week)
        Extension Ecosystem: Chrome Web Store
                           : User feedback
                           : Analytics integration
                           : Update management
        
    section Professional Development (2 weeks)
        Enterprise Extensions: Team collaboration
                             : Code reviews
                             : CI/CD pipelines
                             : Security audits
        
    section Expert Mastery (1 month)
        Platform Expertise: Advanced Chrome APIs
                          : Performance optimization
                          : Architecture patterns
                          : Open source contribution
```

### 🛠️ Kompletní sada nástrojů pro vývoj rozšíření

Po dokončení této trilogie nyní ovládáte:
- **Architekturu prohlížeče**: Hluboké porozumění tomu, jak se rozšíření integrují se systémy prohlížeče
- **Profilování výkonu**: Schopnost odhalovat a řešit úzká místa pomocí vývojářských nástrojů
- **Asynchronní programování**: Moderní vzory JavaScriptu pro pohotové operace, které neblokují běh
- **Integraci API**: Načítání externích dat a zpracování chyb
- **Vizuální návrh**: Dynamické aktualizace uživatelského rozhraní a generování grafiky pomocí Canvas
- **Předávání zpráv**: Komunikaci mezi skripty v architekturách rozšíření
- **Uživatelskou zkušenost**: Stavy načítání, zpracování chyb a intuitivní interakce
- **Dovednosti pro produkční prostředí**: Testování, ladění a optimalizaci pro nasazení v reálném světě

**Využití v praxi**: Vaše dovednosti ve vývoji rozšíření můžete přímo uplatnit při tvorbě:
- **Progresivních webových aplikací**: Podobná architektura a vzory výkonu
- **Desktopových aplikací Electron**: Multiplatformních aplikací využívajících webové technologie
- **Hybridních mobilních aplikací**: Vývoje v Cordova/PhoneGap s využitím webových API
- **Podnikových webových aplikací**: Komplexních nástrojů pro řídicí panely a produktivitu
- **Rozšíření Chrome DevTools**: Pokročilých vývojářských nástrojů a ladění
- **Integrace webových API**: Jakékoli aplikace komunikující s externími službami

**Profesní přínos**: Nyní dokážete:
- **Vytvářet** rozšíření prohlížeče připravená pro produkční prostředí, od návrhu až po nasazení
- **Optimalizovat** výkon webových aplikací pomocí profilovacích nástrojů odpovídajících oborovým standardům
- **Navrhovat architekturu** škálovatelných systémů s řádným oddělením odpovědností
- **Ladit** složité asynchronní operace a komunikaci mezi kontexty
- **Přispívat** do open source projektů rozšíření a k vývoji standardů prohlížečů

**Příležitosti na další úrovni**:
- **Vývojář v Chrome Web Store**: Publikujte rozšíření pro miliony uživatelů
- **Inženýr webového výkonu**: Specializujte se na optimalizaci a uživatelskou zkušenost
- **Vývojář platformy prohlížeče**: Přispívejte k vývoji jádra prohlížeče
- **Tvůrce frameworků pro rozšíření**: Vytvářejte nástroje, které pomáhají ostatním vývojářům
- **Developer Relations**: Sdílejte znalosti prostřednictvím výuky a tvorby obsahu

🌟 **Úspěch odemčen**: Vytvořili jste kompletní a funkční rozšíření prohlížeče, které předvádí profesionální vývojové postupy a moderní webové standardy!

## Zadání

[Analyzujte výkon webu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->