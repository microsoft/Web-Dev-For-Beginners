# Projekt rozšíření prohlížeče, část 1: Vše o prohlížečích

```mermaid
journey
    title Your Browser Extension Development Journey
    section Foundation
      Understand browsers: 3: Student
      Learn extension types: 4: Student
      Setup development: 4: Student
    section Development
      Build interface: 4: Student
      Add functionality: 5: Student
      Handle data: 5: Student
    section Integration
      Test in browser: 5: Student
      Debug issues: 4: Student
      Polish experience: 5: Student
```

![Sketchnote o prohlížeči](../../../../translated_images/cs/browser.60317c9be8b7f84a.webp)
> Sketchnote od [Wassim Chegham](https://dev.to/wassimchegham/ever-wondered-what-happens-when-you-type-in-a-url-in-an-address-bar-in-a-browser-3dob)

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/23)

### Úvod

Rozšíření prohlížeče jsou malé aplikace, které vylepšují vaše prohlížení webu. Podobně jako původní vize interaktivního webu Tima Berners-Leeho rozšiřují možnosti prohlížeče nad rámec pouhého zobrazování dokumentů. Od správců hesel, které chrání vaše účty, až po nástroje pro výběr barev, s nimiž mohou designéři najít dokonalé odstíny, řeší rozšíření každodenní problémy při prohlížení webu.

Než vytvoříme vaše první rozšíření, pojďme porozumět tomu, jak fungují prohlížeče. Stejně jako Alexander Graham Bell potřeboval před vynálezem telefonu porozumět přenosu zvuku, znalost základů prohlížečů vám pomůže vytvářet rozšíření, která se hladce začlení do stávajících systémů prohlížeče.

Na konci této lekce budete rozumět architektuře prohlížeče a začnete vytvářet své první rozšíření.

```mermaid
mindmap
  root((Browser Architecture))
    Core Components
      Rendering Engine
      JavaScript Engine
      Network Stack
      Storage APIs
    User Interface
      Address Bar
      Tab Management
      Bookmarks
      Extension Icons
    Extension System
      Manifest Files
      Content Scripts
      Background Pages
      Popup Windows
    Security Model
      Same-Origin Policy
      Permissions API
      Content Security
      Isolated Worlds
    Development Tools
      DevTools Integration
      Debug Console
      Performance Monitor
      Extension Inspector
```

## Porozumění webovým prohlížečům

Webový prohlížeč je v podstatě sofistikovaný interpret dokumentů. Když do adresního řádku zadáte „google.com“, prohlížeč provede složitou řadu operací – vyžádá si obsah ze serverů po celém světě a poté tento kód zpracuje a vykreslí jako interaktivní webové stránky, které vidíte.

Tento proces odráží způsob, jakým Tim Berners-Lee v roce 1990 navrhl první webový prohlížeč WorldWideWeb, aby zpřístupnil hypertextové dokumenty všem.

✅ **Trocha historie**: První prohlížeč se jmenoval WorldWideWeb a v roce 1990 jej vytvořil sir Timothy Berners-Lee.

![rané prohlížeče](../../../../translated_images/cs/earlybrowsers.d984b711cdf3a42d.webp)
> Některé rané prohlížeče, autor [Karen McGrane](https://www.slideshare.net/KMcGrane/week-4-ixd-history-personal-computing)

### Jak prohlížeče zpracovávají webový obsah

Proces od zadání adresy URL po zobrazení webové stránky zahrnuje několik koordinovaných kroků, které proběhnou během několika sekund:

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Extension
    participant DNS
    participant Server
    
    User->>Browser: Types URL and presses Enter
    Browser->>Extension: Trigger beforeRequest event
    Extension->>Extension: Check if URL needs modification
    Browser->>DNS: Looks up server IP address
    DNS->>Browser: Returns IP address
    Browser->>Server: Requests web page content
    Server->>Browser: Sends HTML, CSS, and JavaScript
    Browser->>Extension: Trigger beforeResponse event
    Extension->>Extension: Modify content if needed
    Browser->>User: Renders complete web page
    Extension->>User: Show extension UI updates
```

**Tento proces zajišťuje následující:**
- **Přeloží** adresu URL čitelnou pro člověka na IP adresu serveru pomocí vyhledávání DNS
- **Naváže** zabezpečené připojení k webovému serveru pomocí protokolu HTTP nebo HTTPS
- **Vyžádá** si od serveru obsah konkrétní webové stránky
- **Obdrží** ze serveru značky HTML, styly CSS a kód JavaScript
- **Vykreslí** veškerý obsah do interaktivní webové stránky, kterou vidíte

### Hlavní funkce prohlížeče

Moderní prohlížeče nabízejí řadu funkcí, které mohou vývojáři rozšíření využít:

| Funkce | Účel | Možnosti rozšíření |
|---------|---------|------------------------|
| **Vykreslovací modul** | Zobrazuje HTML, CSS a JavaScript | Úprava obsahu, vkládání stylů |
| **Modul JavaScriptu** | Spouští kód JavaScript | Vlastní skripty, interakce s API |
| **Místní úložiště** | Ukládá data místně | Uživatelské předvolby, data v mezipaměti |
| **Síťová vrstva** | Zpracovává webové požadavky | Sledování požadavků, analýza dat |
| **Model zabezpečení** | Chrání uživatele před škodlivým obsahem | Filtrování obsahu, vylepšení zabezpečení |

**Porozumění těmto funkcím vám pomůže:**
- **Určit** kde může vaše rozšíření přinést největší přidanou hodnotu
- **Vybrat** správná rozhraní API pro funkce vašeho rozšíření
- **Navrhovat** rozšíření, která efektivně spolupracují se systémy prohlížeče
- **Zajistit** aby vaše rozšíření dodržovalo osvědčené postupy zabezpečení prohlížeče

### Co zvážit při vývoji pro různé prohlížeče

Různé prohlížeče implementují standardy s drobnými odchylkami, podobně jako různé programovací jazyky mohou odlišně zpracovávat stejný algoritmus. Chrome, Firefox a Safari mají každý své specifické vlastnosti, které musí vývojáři při vývoji rozšíření zohlednit.

> 💡 **Tip pro profesionály**: Použijte [caniuse.com](https://www.caniuse.com) ke kontrole, které webové technologie podporují různé prohlížeče. To je neocenitelné při plánování funkcí vašeho rozšíření!

**Hlavní aspekty vývoje rozšíření:**
- **Testujte** své rozšíření v prohlížečích Chrome, Firefox a Edge
- **Přizpůsobte se** různým rozhraním API a formátům manifestů rozšíření v jednotlivých prohlížečích
- **Zohledněte** rozdílné výkonnostní charakteristiky a omezení
- **Zajistěte** náhradní řešení pro funkce specifické pro konkrétní prohlížeč, které nemusí být dostupné

✅ **Poznatky z analytiky**: Pomocí instalace analytických balíčků do svých webových projektů můžete zjistit, které prohlížeče vaši uživatelé preferují. Tato data vám pomohou určit, které prohlížeče podporovat jako první.

## Porozumění rozšířením prohlížeče

Rozšíření prohlížeče řeší běžné problémy při prohlížení webu tím, že přidávají funkce přímo do rozhraní prohlížeče. Namísto samostatných aplikací nebo složitých pracovních postupů poskytují rozšíření okamžitý přístup k nástrojům a funkcím.

Tento koncept připomíná, jak si průkopníci počítačů, jako byl Douglas Engelbart, představovali rozšiřování lidských schopností pomocí technologií – rozšíření doplňují základní funkce vašeho prohlížeče.

```mermaid
quadrantChart
    title Browser Extension Categories
    x-axis Simple --> Complex
    y-axis Personal Use --> Professional Tools
    quadrant-1 Developer Tools
    quadrant-2 Enterprise Solutions
    quadrant-3 Personal Utilities
    quadrant-4 Productivity Apps
    
    Ad Blockers: [0.3, 0.2]
    Password Managers: [0.7, 0.3]
    Color Pickers: [0.4, 0.8]
    Code Formatters: [0.8, 0.9]
    Note Taking: [0.6, 0.5]
    Video Downloaders: [0.5, 0.2]
    Time Trackers: [0.7, 0.6]
    Screenshot Tools: [0.4, 0.4]
```

**Oblíbené kategorie rozšíření a jejich výhody:**
- **Nástroje pro produktivitu**: Správci úkolů, aplikace na psaní poznámek a měřiče času, které vám pomáhají udržovat si přehled
- **Vylepšení zabezpečení**: Správci hesel, blokátory reklam a nástroje pro ochranu soukromí, které chrání vaše data
- **Vývojářské nástroje**: Formátovače kódu, nástroje pro výběr barev a nástroje na ladění, které zefektivňují vývoj
- **Vylepšení obsahu**: Režimy čtení, nástroje pro stahování videí a nástroje pro pořizování snímků obrazovky, které zlepšují vaše zážitky z webu

✅ **Otázka k zamyšlení**: Jaká jsou vaše oblíbená rozšíření prohlížeče? Jaké konkrétní úkoly plní a jak zlepšují vaše prohlížení webu?

### 🔄 **Průběžná kontrola porozumění**
**Porozumění architektuře prohlížeče**: Než přejdete k vývoji rozšíření, ujistěte se, že dokážete:
- ✅ Vysvětlit, jak prohlížeče zpracovávají webové požadavky a vykreslují obsah
- ✅ Určit hlavní součásti architektury prohlížeče
- ✅ Porozumět tomu, jak se rozšíření integrují s funkcemi prohlížeče
- ✅ Rozpoznat model zabezpečení, který chrání uživatele

**Rychlý autotest**: Dokážete popsat cestu od zadání adresy URL až po zobrazení webové stránky?
1. **Vyhledávání DNS** převede adresu URL na IP adresu
2. **Požadavek HTTP** načte obsah ze serveru
3. **Zpracování** zpracuje HTML, CSS a JavaScript
4. **Vykreslení** zobrazí výslednou webovou stránku
5. **Rozšíření** mohou upravovat obsah v několika fázích

## Instalace a správa rozšíření

Porozumění procesu instalace rozšíření vám pomůže předvídat, jakou zkušenost budou mít uživatelé při instalaci vašeho rozšíření. Proces instalace je v moderních prohlížečích standardizovaný, s drobnými odlišnostmi v podobě rozhraní.

![snímek obrazovky prohlížeče Edge zobrazující otevřenou stránku edge://rozšíření a otevřenou nabídku nastavení](../../../../translated_images/cs/install-on-edge.d68781acaf0b3d3d.webp)

> **Důležité**: Při testování vlastních rozšíření nezapomeňte zapnout režim pro vývojáře a povolit rozšíření z jiných obchodů.

### Postup instalace rozšíření během vývoje

Při vývoji a testování vlastních rozšíření postupujte takto:

```mermaid
flowchart TD
    A[Write Code] --> B[Build Extension]
    B --> C{First Install?}
    C -->|Yes| D[Load Unpacked]
    C -->|No| E[Reload Extension]
    D --> F[Test Functionality]
    E --> F
    F --> G{Working Correctly?}
    G -->|No| H[Debug Issues]
    G -->|Yes| I[Ready for Users]
    H --> A
    I --> J[Publish to Store]
    
    style A fill:#e1f5fe
    style F fill:#e8f5e8
    style I fill:#f3e5f5
    style J fill:#fff3e0
```

```bash
# Step 1: Build your extension
npm run build
```

**Co tento příkaz provádí:**
- **Zkompiluje** váš zdrojový kód do souborů připravených pro prohlížeč
- **Sbalí** moduly JavaScriptu do optimalizovaných balíčků
- **Vytvoří** finální soubory rozšíření ve `/dist` složce
- **Připraví** vaše rozšíření k instalaci a testování

**Krok 2: Přejděte do sekce rozšíření prohlížeče**
1. **Otevřete** stránku správy rozšíření ve svém prohlížeči
2. **Klikněte na** tlačítko Nastavení a další možnosti (s ikonou `...` ikony) vpravo nahoře
3. **Vyberte** v rozbalovací nabídce možnost Rozšíření

**Krok 3: Načtěte své rozšíření**
- **Při nové instalaci**: Vyberte `load unpacked` a zvolte svou `/dist` složku
- **Při aktualizaci**: Klikněte na `reload` vedle již nainstalovaného rozšíření
- **Při testování**: Zapněte režim pro vývojáře, abyste získali přístup k dalším funkcím ladění

### Instalace rozšíření pro běžné používání

> ✅ **Poznámka**: Tyto pokyny pro vývoj se týkají výhradně rozšíření, která vytvoříte sami. Chcete-li instalovat publikovaná rozšíření, navštivte oficiální obchody s rozšířeními prohlížečů, například [obchod Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/Microsoft-Edge-Extensions-Home).

**V čem se liší:**
- **Instalace pro vývoj** vám umožňují testovat nepublikovaná rozšíření během vývoje
- **Instalace z obchodu** nabízejí prověřená a publikovaná rozšíření s automatickými aktualizacemi
- **Instalace z jiných zdrojů** umožňuje instalovat rozšíření mimo oficiální obchody (vyžaduje režim pro vývojáře)

## Vytvoření rozšíření pro sledování uhlíkové stopy

Vytvoříme rozšíření prohlížeče, které zobrazuje uhlíkovou stopu spojenou se spotřebou energie ve vašem regionu. Tento projekt představuje základní koncepty vývoje rozšíření a zároveň vytváří praktický nástroj pro zvyšování povědomí o životním prostředí.

Tento přístup vychází z principu „učení praxí“, který se osvědčil již od dob vzdělávacích teorií Johna Deweyho – propojuje technické dovednosti se smysluplnými aplikacemi v reálném světě.

### Požadavky projektu

Než začneme s vývojem, shromáždíme potřebné zdroje a závislosti:

**Zdroj dat (zdarma, není potřeba klíč API):**
- **[Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/)**: Provozuje ho britský provozovatel národní energetické soustavy (NESO). Uvádí, kolik CO₂ produkuje elektřina v jednotlivých regionech, a aktualizuje se každou půlhodinu. Není nutná žádná registrace.
- **Oblast britského poštovního směrovacího čísla**: První část poštovního směrovacího čísla, například `SW1A`, `RG41` nebo `TF8`. API pokrývá pouze Velkou Británii (Anglii, Skotsko a Wales, nikoli Severní Irsko), takže pokud žijete jinde, použijte některý z těchto příkladů.

**Vývojové nástroje:**
- **[Node.js a npm](https://nodejs.org/en/download)**: Nainstalujte Node.js, abyste získali npm, nástroj, který instaluje závislosti tohoto projektu.
- **[Základní kód](../../../../5-browser-extension/start)**: Stáhněte si složku `start` a začněte s vývojem

✅ **Další informace**: Rozšiřte své dovednosti v oblasti správy balíčků pomocí tohoto [uceleného výukového modulu](https://learn.microsoft.com/training/modules/create-nodejs-project-dependencies/?WT.mc_id=academic-77807-sagibbon)

### Porozumění struktuře projektu

Porozumění struktuře projektu pomáhá efektivně organizovat vývojovou práci. Stejně jako byla Alexandrijská knihovna uspořádána tak, aby bylo možné snadno vyhledávat informace, dobře strukturovaný kód usnadňuje vývoj:

```
project-root/
├── dist/                    # Built extension files
│   ├── manifest.json        # Extension configuration
│   ├── index.html           # User interface markup
│   ├── background.js        # Background script functionality
│   └── main.js              # Compiled JavaScript bundle
├── src/                     # Source development files
│   └── index.js             # Your main JavaScript code
├── package.json             # Project dependencies and scripts
└── webpack.config.js        # Build configuration
```

**Co jednotlivé soubory zajišťují:**
- **`manifest.json`**: **Definuje** metadata rozšíření, oprávnění a vstupní body
- **`index.html`**: **Vytváří** uživatelské rozhraní, které se zobrazí po kliknutí na rozšíření
- **`background.js`**: **Zpracovává** úlohy na pozadí a posluchače událostí prohlížeče
- **`main.js`**: **Obsahuje** výsledný sbalený JavaScript po sestavení
- **`src/index.js`**: **Obsahuje** váš hlavní vývojový kód, který se zkompiluje do `main.js`

> 💡 **Tip pro organizaci**: Vyberte si oblast poštovního směrovacího čísla, se kterou budete testovat, například `SW1A`, a mějte ji po ruce. Zadáte ji do rozšíření a ověříte, že funguje.

✅ **Bezpečnostní upozornění**: Toto API je veřejně dostupné, takže nepotřebujete klíč. Mnohá API ho ale vyžadují. Pokud jej potřebují, nikdy neukládejte klíče API ani jiné přihlašovací údaje do svého úložiště kódu.

## Vytvoření rozhraní rozšíření

Nyní vytvoříme komponenty uživatelského rozhraní. Rozšíření používá dvě obrazovky: obrazovku nastavení pro počáteční konfiguraci a obrazovku výsledků pro zobrazení dat.

Vychází to z principu postupného odhalování informací používaného při návrhu rozhraní již od počátků výpočetní techniky – informace a možnosti se zpřístupňují v logickém pořadí, aby uživatele nezahltily.

### Přehled zobrazení rozšíření

**Zobrazení nastavení** – Konfigurace pro prvního uživatele:
![snímek obrazovky dokončeného rozšíření zobrazující formulář s polem pro oblast britského poštovního směrovacího čísla.](../../../../translated_images/cs/1.b6da8c1394b07491.webp)

**Zobrazení výsledků** – Zobrazení údajů o uhlíkové stopě:
![snímek obrazovky dokončeného rozšíření zobrazující hodnoty spotřeby uhlíku a podílu fosilních paliv pro oblast Londýna (SW1A) .](../../../../translated_images/cs/2.1dae52ff08042246.webp)

### Vytvoření konfiguračního formuláře

Formulář nastavení shromažďuje údaje o konfiguraci uživatele při prvním použití. Po nastavení se tyto informace ukládají do úložiště prohlížeče pro další relace.

Do souboru `/dist/index.html` přidejte tuto strukturu formuláře:

```html
<form class="form-data" autocomplete="on">
    <div>
        <h2>New? Add your Information</h2>
    </div>
    <div>
        <label for="region">UK postcode area</label>
        <input type="text" id="region" required class="region-name" placeholder="SW1A" />
    </div>
    <button class="search-btn">Submit</button>
</form>
```

**Co tento formulář zajišťuje:**
- **Vytvoří** sémantickou strukturu formuláře se správnými popisky a propojením s poli
- **Umožňuje** funkci automatického doplňování prohlížeče pro lepší uživatelský zážitek
- **Vyžaduje** vyplnění pole před odesláním pomocí atributu `required` atribut
- **Zobrazuje** ukázkovou hodnotu pomocí atributu `placeholder` atribut
- **Uspořádá** vstupní pole pomocí popisných názvů tříd, které usnadňují stylování i výběr v JavaScriptu
- **Poskytuje** jasné pokyny pro uživatele, kteří rozšíření nastavují poprvé

### Vytvoření zobrazení výsledků

Dále vytvořte oblast s výsledky, která zobrazí údaje o uhlíkové stopě. Přidejte následující kód HTML pod formulář:

```html
<div class="result">
    <div class="loading">loading...</div>
    <div class="errors"></div>
    <div class="data"></div>
    <div class="result-container">
        <p><strong>Region: </strong><span class="my-region"></span></p>
        <p><strong>Carbon Usage: </strong><span class="carbon-usage"></span></p>
        <p><strong>Fossil Fuel Percentage: </strong><span class="fossil-fuel"></span></p>
    </div>
    <button class="clear-btn">Change region</button>
</div>
```

**Co tato struktura zajišťuje:**
- **`loading`**: **Zobrazuje** zprávu o načítání při získávání dat z API
- **`errors`**: **Zobrazuje** chybové zprávy, pokud volání API selžou nebo jsou data neplatná
- **`data`**: **Uchovává** nezpracovaná data pro ladění během vývoje
- **`result-container`**: **Zobrazuje** uživatelům naformátované informace o uhlíkové stopě
- **`clear-btn`**: **Umožňuje** uživatelům změnit oblast a znovu nakonfigurovat rozšíření

### Nastavení procesu sestavení

Nyní nainstalujeme závislosti projektu a otestujeme proces sestavení:

```bash
npm install
```

**Co tento proces instalace zajišťuje:**
- **Stáhne** Webpack a další vývojové závislosti uvedené v `package.json`
- **Nakonfiguruje** sadu nástrojů pro sestavení a kompilaci moderního JavaScriptu
- **Připraví** vývojové prostředí pro sestavování a testování rozšíření
- **Umožní** balení kódu, optimalizaci a funkce kompatibility mezi prohlížeči

> 💡 **Pohled do procesu sestavení**: Webpack sbalí váš zdrojový kód z `/src/index.js` do `/dist/main.js`. Tento proces optimalizuje váš kód pro produkční prostředí a zajišťuje kompatibilitu s prohlížeči.

### Ověření dosavadního pokroku

V tomto okamžiku můžete své rozšíření otestovat:

1. **Spusťte** příkaz sestavení, který zkompiluje váš kód
2. **Načtěte** rozšíření do prohlížeče pomocí vývojářského režimu
3. **Ověřte** že se formulář správně zobrazuje a působí profesionálně
4. **Zkontrolujte** zda jsou všechny prvky formuláře správně zarovnané a funkční

**Co jste zvládli:**
- **Vytvořili** základní strukturu HTML pro své rozšíření
- **Vytvořili** rozhraní pro konfiguraci i výsledky se správným sémantickým značením
- **Nastavili** moderní vývojový pracovní postup s využitím nástrojů odpovídajících oborovým standardům
- **Připravili** základ pro doplnění interaktivních funkcí v JavaScriptu

### 🔄 **Pedagogická kontrola**
**Pokrok ve vývoji rozšíření**: Než budete pokračovat, ověřte si, že látce rozumíte:
- ✅ Dokážete vysvětlit účel jednotlivých souborů ve struktuře projektu?
- ✅ Rozumíte tomu, jak proces sestavení transformuje zdrojový kód?
- ✅ Proč rozdělujeme konfiguraci a výsledky do různých částí uživatelského rozhraní?
- ✅ Jak struktura formuláře podporuje použitelnost i přístupnost?

**Porozumění vývojovému pracovnímu postupu**: Nyní byste měli být schopni:
1. **Upravovat** HTML a CSS rozhraní svého rozšíření
2. **Spustit** příkaz sestavení, který zkompiluje vaše změny
3. **Znovu načíst** rozšíření v prohlížeči a otestovat aktualizace
4. **Ladit** problémy pomocí vývojářských nástrojů prohlížeče

Dokončili jste první fázi vývoje rozšíření prohlížeče. Stejně jako bratři Wrightové nejprve potřebovali pochopit aerodynamiku, než dokázali vzlétnout, i pochopení těchto základních konceptů vás připraví na vytváření složitějších interaktivních funkcí v další lekci.

## Výzva pro agenta GitHub Copilot 🚀

Pomocí režimu Agent splňte následující výzvu:

**Popis:** Vylepšete rozšíření prohlížeče přidáním ověřování formuláře a zpětné vazby pro uživatele, aby se při zadávání oblasti PSČ zlepšila uživatelská zkušenost.

**Zadání:** Vytvořte ověřovací funkci v JavaScriptu, která zkontroluje, zda oblast PSČ vypadá jako první část britského poštovního směrovacího čísla: jedno nebo dvě písmena, za nimi číslice a poté případně písmeno nebo číslice (například „SW1A“, „RG41“ nebo „TF8“). Přidejte vizuální zpětnou vazbu: při platném vstupu změňte barvu okraje vstupního pole na zelenou a při neplatném na červenou. Pod pole také zobrazte krátkou nápovědu s příklady oblastí PSČ.

Další informace o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Podívejte se do obchodu s rozšířeními prohlížeče a nějaké si do prohlížeče nainstalujte. Jeho soubory můžete prozkoumat zajímavými způsoby. Co zjistíte?

## Kvíz po lekci

[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/24)

## Opakování a samostudium

V této lekci jste se dozvěděli něco málo o historii webových prohlížečů. Využijte tuto příležitost a přečtěte si více o tom, jak si vynálezci World Wide Webu představovali jeho využití. Užitečné informace najdete například na těchto stránkách:

[Historie webových prohlížečů](https://www.mozilla.org/firefox/browsers/browser-history/)

[Jak vznikl World Wide Web a jak funguje](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web)

[Rozhovor s Timem Berners-Leem](https://www.theguardian.com/technology/2019/mar/12/tim-berners-lee-on-30-years-of-the-web-if-we-dream-a-little-we-can-get-the-web-we-want)

### ⚡ **Co můžete zvládnout během následujících 5 minut**
- [ ] Otevřete Chrome/stránku rozšíření pro Edge (chrome://extensions) a prozkoumejte, co máte nainstalováno
- [ ] Při načítání webové stránky sledujte kartu Network ve vývojářských nástrojích prohlížeče
- [ ] Zkuste zobrazit zdrojový kód stránky (Ctrl+U) a podívejte se na strukturu HTML
- [ ] Prozkoumejte libovolný prvek webové stránky a upravte jeho CSS ve vývojářských nástrojích

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončit kvíz po lekci a porozumět základům prohlížečů
- [ ] Vytvořit základní soubor manifest.json pro rozšíření prohlížeče
- [ ] Vytvořit jednoduché rozšíření „Hello World“, které zobrazí vyskakovací okno
- [ ] Otestovat načtení rozšíření ve vývojářském režimu
- [ ] Prozkoumat dokumentaci k rozšířením prohlížeče, který používáte

### 📅 **Vaše týdenní cesta k rozšíření**
- [ ] Dokončit funkční rozšíření prohlížeče, které má praktické využití
- [ ] Naučit se pracovat se skripty obsahu, skripty na pozadí a interakcemi vyskakovacích oken
- [ ] Zvládnout rozhraní API prohlížeče, například úložiště, karty a zasílání zpráv
- [ ] Navrhnout uživatelsky přívětivá rozhraní svého rozšíření
- [ ] Otestovat rozšíření na různých webech a v různých situacích
- [ ] Zveřejnit rozšíření v obchodě s rozšířeními prohlížeče

### 🌟 **Váš měsíční rozvoj v oblasti prohlížečů**
- [ ] Vytvořit několik rozšíření, která řeší různé problémy uživatelů
- [ ] Naučit se pokročilá rozhraní API prohlížeče a osvědčené postupy zabezpečení
- [ ] Přispívat do projektů s otevřeným zdrojovým kódem zaměřených na rozšíření prohlížečů
- [ ] Zvládnout kompatibilitu mezi prohlížeči a progresivní vylepšování
- [ ] Vytvářet nástroje a šablony pro vývoj rozšíření, které pomohou ostatním
- [ ] Stát se odborníkem na rozšíření prohlížečů, který pomáhá ostatním vývojářům

## 🎯 Časová osa vašeho mistrovství v oblasti rozšíření prohlížečů

```mermaid
timeline
    title Browser Extension Development Progression
    
    section Foundation (15 minutes)
        Browser Understanding: Core architecture
                              : Rendering process
                              : Extension integration points
        
    section Setup (20 minutes)
        Development Environment: Project structure
                               : Build tools configuration
                               : Browser developer mode
                               : Extension loading process
        
    section Interface Design (25 minutes)
        User Experience: HTML structure
                       : CSS styling
                       : Form validation
                       : Responsive design
        
    section Core Functionality (35 minutes)
        JavaScript Integration: Event handling
                              : API interactions
                              : Data storage
                              : Error handling
        
    section Browser APIs (45 minutes)
        Platform Integration: Permissions system
                            : Storage APIs
                            : Tab management
                            : Context menus
        
    section Advanced Features (1 week)
        Professional Extensions: Background scripts
                               : Content scripts
                               : Cross-browser compatibility
                               : Performance optimization
        
    section Publishing (2 weeks)
        Distribution: Store submission
                   : Review process
                   : User feedback
                   : Update management
        
    section Expert Level (1 month)
        Extension Ecosystem: Advanced APIs
                           : Security best practices
                           : Enterprise features
                           : Framework integration
```

### 🛠️ Přehled vaší sady nástrojů pro vývoj rozšíření

Po dokončení této lekce nyní máte:
- **Znalosti architektury prohlížeče**: Porozumění vykreslovacím modulům, bezpečnostním modelům a integraci rozšíření
- **Vývojové prostředí**: Moderní sada nástrojů zahrnující Webpack, NPM a možnosti ladění
- **Uživatelské rozhraní/Základy uživatelské zkušenosti**: Sémantická struktura HTML se vzory postupného odhalování obsahu
- **Povědomí o zabezpečení**: Porozumění oprávněním prohlížeče a bezpečným vývojovým postupům
- **Koncepty vývoje pro více prohlížečů**: Znalosti o aspektech kompatibility a přístupech k testování
- **Integrace API**: Základ pro práci s externími zdroji dat
- **Profesionální pracovní postup**: Vývojové a testovací postupy podle oborových standardů

**Využití v praxi**: Tyto dovednosti se přímo uplatní při:
- **Vývoji webových aplikací**: Jednostránkových aplikacích a progresivních webových aplikacích
- **Vývoji desktopových aplikací**: Aplikacích Electron a desktopovém softwaru založeném na webových technologiích
- **Vývoji pro mobilní zařízení**: Hybridních aplikacích a mobilních řešeních založených na webových technologiích
- **Podnikových nástrojích**: Interních aplikacích pro produktivitu a automatizaci pracovních postupů
- **Otevřeném zdrojovém kódu**: Přispívání do projektů s rozšířeními prohlížečů a do webových standardů

**Další úroveň**: Jste připraveni přidat interaktivní funkce, pracovat s rozhraními API prohlížeče a vytvářet rozšíření, která řeší skutečné problémy uživatelů!

## Zadání 

[Upravte vzhled svého rozšíření](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->