# Projekt terária, část 1: Úvod do HTML

```mermaid
journey
    title Your HTML Learning Journey
    section Foundation
      Create HTML file: 3: Student
      Add DOCTYPE: 4: Student
      Structure document: 5: Student
    section Content
      Add metadata: 4: Student
      Include images: 5: Student
      Organize layout: 5: Student
    section Semantics
      Use proper tags: 4: Student
      Enhance accessibility: 5: Student
      Build terrarium: 5: Student
```

![Úvod do HTML](../../../../translated_images/cs/webdev101-html.4389c2067af68e98.webp)
> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

HTML neboli HyperText Markup Language (značkovací jazyk hypertextu) je základem každého webu, který jste kdy navštívili. Představte si HTML jako kostru, která dává webovým stránkám strukturu – určuje, kam patří obsah, jak je uspořádán a co jednotlivé části představují. Zatímco CSS později HTML „oblékne“ do barev a rozvržení a JavaScript mu díky interaktivitě vdechne život, HTML poskytuje základní strukturu, která všechno ostatní umožňuje.

V této lekci vytvoříte HTML strukturu rozhraní virtuálního terária. Tento praktický projekt vás naučí základní koncepty HTML a zároveň při něm vytvoříte něco vizuálně poutavého. Naučíte se uspořádat obsah pomocí sémantických prvků, pracovat s obrázky a vytvořit základ interaktivní webové aplikace.

Na konci této lekce budete mít funkční stránku HTML zobrazující obrázky rostlin v uspořádaných sloupcích, připravenou na nastylování v příští lekci. Nedělejte si starosti, pokud zpočátku vypadá jednoduše – přesně tak má HTML vypadat, než mu CSS dodá vizuální podobu.

```mermaid
mindmap
  root((HTML Fundamentals))
    Structure
      DOCTYPE Declaration
      HTML Element
      Head Section
      Body Content
    Elements
      Tags & Attributes
      Self-closing Tags
      Nested Elements
      Block vs Inline
    Content
      Text Elements
      Images
      Containers (div)
      Lists
    Semantics
      Meaningful Tags
      Accessibility
      Screen Readers
      SEO Benefits
    Best Practices
      Proper Nesting
      Valid Markup
      Descriptive Alt Text
      Organized Structure
```

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Podívejte se a naučte se**: Podívejte se na tento užitečný přehled ve videu
> 
> [![Video o základech HTML](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## Příprava projektu

Než se pustíme do kódu HTML, připravme pro projekt terária správné pracovní prostředí. Vytvoření uspořádané struktury souborů hned od začátku je důležitý návyk, který se vám bude hodit po celou dobu vaší cesty ve vývoji webu.

### Úkol: Vytvořte strukturu projektu

Vytvoříte samostatnou složku pro projekt terária a přidáte svůj první soubor HTML. Můžete použít jeden ze dvou následujících postupů:

**Možnost 1: Použití Visual Studio Code**
1. Otevřete Visual Studio Code
2. Klikněte na „Soubor“ → „Otevřít složku“ nebo použijte `Ctrl+K, Ctrl+O` (Windows/Linux) nebo `Cmd+K, Cmd+O` (Mac)
3. Vytvořte novou složku s názvem `terrarium` a vyberte ji
4. V podokně Průzkumník klikněte na ikonu „Nový soubor“
5. Pojmenujte soubor `index.html`

![Průzkumník ve VS Code zobrazuje vytvoření nového souboru](../../../../translated_images/cs/vs-code-index.e2986cf919471eb9.webp)

**Možnost 2: Použití příkazů terminálu**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**Zde je vysvětlení, co tyto příkazy provedou:**
- **Vytvoří** nový adresář s názvem `terrarium` pro váš projekt
- **Přejde** do adresáře terária 
- **Vytvoří** prázdný `index.html` soubor
- **Otevře** soubor ve Visual Studio Code pro úpravy

> Ve Windows `touch` není k dispozici v PowerShellu ani v Příkazovém řádku. Použijte `New-Item index.html` v PowerShellu nebo `type nul > index.html` v Příkazovém řádku.

> 💡 **Tip navíc**: Název souboru `index.html` je při vývoji webu zvláštní. Když někdo navštíví webovou stránku, prohlížeče automaticky vyhledají `index.html` jako výchozí stránku k zobrazení. To znamená, že adresa URL, jako je `https://mysite.com/projects/` automaticky zobrazí soubor `index.html` ze složky `projects` aniž by bylo nutné uvádět název souboru v adrese URL.

## Porozumění struktuře dokumentu HTML

Každý dokument HTML má určitou strukturu, kterou prohlížeče potřebují znát, aby jej správně zobrazily. Představte si tuto strukturu jako formální dopis – obsahuje povinné prvky v určitém pořadí, které příjemci pomáhají (v tomto případě prohlížeči) správně zpracovat obsah.

```mermaid
flowchart TD
    A["<!DOCTYPE html>"] --> B["<html>"]
    B --> C["<head>"]
    C --> D["<title>"]
    C --> E["<meta charset>"]
    C --> F["<meta viewport>"]
    B --> G["<body>"]
    G --> H["<h1> Heading"]
    G --> I["<div> Containers"]
    G --> J["<img> Images"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style G fill:#e8f5e8
```

Začněme přidáním základních prvků, které potřebuje každý dokument HTML.

### Deklarace DOCTYPE a kořenový prvek

První dva řádky každého souboru HTML slouží jako „úvod“ dokumentu pro prohlížeč:

```html
<!DOCTYPE html>
<html></html>
```

**Vysvětlení toho, co tento kód dělá:**
- **Deklaruje** typ dokumentu jako HTML5 pomocí `<!DOCTYPE html>`
- **Vytváří** kořenový `<html>` prvek, který bude obsahovat veškerý obsah stránky
- **Zajišťuje** moderní webové standardy pro správné vykreslení v prohlížeči
- **Zajišťuje** konzistentní zobrazení v různých prohlížečích a zařízeních

> 💡 **Tip pro VS Code**: Umístěním ukazatele na libovolnou značku HTML ve VS Code zobrazíte užitečné informace z MDN Web Docs, včetně příkladů použití a údajů o kompatibilitě s prohlížeči.

> 📚 **Další informace**: Deklarace DOCTYPE brání prohlížečům v přechodu do „režimu quirks“, který sloužil k podpoře velmi starých webů. Při moderním vývoji webu se používá jednoduchá deklarace `<!DOCTYPE html>` k zajištění vykreslování v souladu se standardy [vykreslování v souladu se standardy](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Průběžné ověření porozumění**
**Zastavte se a zamyslete**: Než budete pokračovat, ujistěte se, že rozumíte následujícímu:
- ✅ Proč každý dokument HTML potřebuje deklaraci DOCTYPE
- ✅ Co obsahuje kořenový prvek `<html>` kořenový prvek obsahuje
- ✅ Jak tato struktura pomáhá prohlížečům správně vykreslovat stránky

**Rychlý test**: Dokážete vlastními slovy vysvětlit, co znamená „vykreslování v souladu se standardy“?

## Přidání důležitých metadat dokumentu

Část `<head>` dokumentu HTML obsahuje důležité informace, které potřebují prohlížeče a vyhledávače, ale návštěvníci je na stránce přímo nevidí. Představte si ji jako informace „na pozadí“, které pomáhají správnému fungování webové stránky a jejímu správnému zobrazení na různých zařízeních a platformách.

Tato metadata prohlížečům říkají, jak stránku zobrazit, jaké kódování znaků použít a jak pracovat s různými velikostmi obrazovek – to vše je nezbytné pro tvorbu profesionálních a přístupných webových stránek.

### Úkol: Přidejte hlavičku dokumentu

Vložte tuto část `<head>` mezi otevírací a uzavírací značky `<html>` :

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Vysvětlení funkce jednotlivých prvků:**
- **Nastavuje** název stránky, který se zobrazuje na kartách prohlížeče a ve výsledcích vyhledávání
- **Určuje** kódování znaků UTF-8 pro správné zobrazování textu po celém světě
- **Zajišťuje** kompatibilitu s moderními verzemi Internet Exploreru
- **Konfiguruje** responzivní design nastavením šířky zobrazovací oblasti podle šířky zařízení
- **Řídí** počáteční úroveň přiblížení, aby se obsah zobrazil ve své přirozené velikosti

> 🤔 **Zamyslete se nad tím**: Co by se stalo, kdybyste nastavili značku meta viewport například takto: `<meta name="viewport" content="width=600">`? Stránka by pak měla vždy šířku 600 pixelů, což by narušilo responzivní design! Další informace o [správném nastavení viewportu](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## Vytvoření těla dokumentu

Prvek `<body>` obsahuje veškerý viditelný obsah vaší webové stránky – vše, co uživatelé uvidí a s čím budou pracovat. Zatímco část `<head>` obsahovala pokyny pro prohlížeč, část `<body>` obsahuje samotný obsah: text, obrázky, tlačítka a další prvky, které tvoří vaše uživatelské rozhraní.

Přidejme strukturu těla dokumentu a podívejme se, jak značky HTML spolupracují při vytváření smysluplného obsahu.

### Porozumění struktuře značek HTML

HTML používá párové značky k definování prvků. Většina značek má otevírací značku, například `<p>` a uzavírací značku, například `</p>`, mezi nimiž je obsah: `<p>Hello, world!</p>`. Vznikne tak odstavec obsahující text „Hello, world!".

### Úkol: Přidejte prvek body

Upravte soubor HTML tak, aby obsahoval prvek `<body>` :

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Welcome to my Virtual Terrarium</title>
		<meta charset="utf-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
	</head>
	<body></body>
</html>
```

**Tato úplná struktura zajišťuje následující:**
- **Vytváří** základní rámec dokumentu HTML5
- **Zahrnuje** základní metadata pro správné vykreslení v prohlížeči
- **Vytváří** prázdné tělo připravené na viditelný obsah
- **Dodržuje** osvědčené postupy moderního vývoje webu

Nyní můžete přidat viditelné prvky svého terária. Použijeme prvky `<div>` jako kontejnery pro uspořádání různých částí obsahu a prvky `<img>` pro zobrazení obrázků rostlin.

### Práce s obrázky a kontejnery rozvržení

Obrázky jsou v HTML zvláštní, protože používají značky, které se samy uzavírají. Na rozdíl od prvků, jako je `<p></p>` které obklopují obsah, značka `<img>` obsahuje všechny potřebné informace přímo v sobě prostřednictvím atributů, jako je `src` pro cestu k souboru obrázku a `alt` pro přístupnost.

Než do HTML přidáte obrázky, budete muset správně uspořádat soubory projektu vytvořením složky images a přidáním grafiky rostlin.

**Nejprve připravte obrázky:**
1. Vytvořte složku s názvem `images` uvnitř složky projektu terária
2. Stáhněte obrázky rostlin ze složky [solution](../../../../3-terrarium/solution/images) (celkem 14 obrázků rostlin)
3. Zkopírujte všechny obrázky rostlin do nové složky `images` složky

### Úkol: Vytvořte rozvržení zobrazení rostlin

Nyní přidejte obrázky rostlin uspořádané do dvou sloupců mezi značky `<body></body>` :

```html
<div id="page">
	<div id="left-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant1" src="./images/plant1.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant2" src="./images/plant2.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant3" src="./images/plant3.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant4" src="./images/plant4.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant5" src="./images/plant5.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant6" src="./images/plant6.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant7" src="./images/plant7.png" />
		</div>
	</div>
	<div id="right-container" class="container">
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant8" src="./images/plant8.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant9" src="./images/plant9.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant10" src="./images/plant10.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant11" src="./images/plant11.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant12" src="./images/plant12.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant13" src="./images/plant13.png" />
		</div>
		<div class="plant-holder">
			<img class="plant" alt="plant" id="plant14" src="./images/plant14.png" />
		</div>
	</div>
</div>
```

**Krok za krokem: co se v tomto kódu děje:**
- **Vytváří** hlavní kontejner stránky s atributem `id="page"` pro uložení veškerého obsahu
- **Vytváří** dva kontejnery sloupců: `left-container` a `right-container`
- **Uspořádává** 7 rostlin v levém sloupci a 7 rostlin v pravém sloupci
- **Obaluje** každý obrázek rostliny do prvku `plant-holder` div pro samostatné umístění
- **Používá** jednotné názvy tříd pro nastylování pomocí CSS v příští lekci
- **Přiřazuje** každému obrázku rostliny jedinečné ID pro pozdější interakci pomocí JavaScriptu
- **Obsahuje** správné cesty k souborům ve složce images

> 🤔 **Zamyslete se nad tím**: Všimněte si, že všechny obrázky mají nyní stejný alternativní text „plant“. Z hlediska přístupnosti to není ideální. Uživatelé čteček obrazovky by 14krát slyšeli „plant“, aniž by věděli, kterou konkrétní rostlinu daný obrázek zobrazuje. Napadá vás vhodnější a výstižnější alternativní text pro každý obrázek?

> 📝 **Typy prvků HTML**: `<div>` prvky jsou blokové a zabírají celou šířku, zatímco prvky `<span>` jsou řádkové a zabírají jen potřebnou šířku. Co myslíte, že by se stalo, kdybyste všechny tyto značky `<div>` změnili na značky `<span>` ?

### 🔄 **Průběžné ověření porozumění**
**Porozumění struktuře**: Chvíli si prohlížejte strukturu HTML:
- ✅ Dokážete ve svém rozvržení určit hlavní kontejnery?
- ✅ Rozumíte tomu, proč má každý obrázek jedinečné ID?
- ✅ Jak byste popsali účel prvků `plant-holder` div?

**Vizuální kontrola**: Otevřete soubor HTML v prohlížeči. Měli byste vidět:
- Základní seznam obrázků rostlin
- Obrázky uspořádané do dvou sloupců
- Jednoduché, nenastylované rozvržení

**Nezapomeňte**: Tento prostý vzhled je přesně takový, jak má HTML vypadat před nastylováním pomocí CSS!

Po přidání tohoto značkování se rostliny zobrazí na obrazovce, ale zatím nebudou vypadat propracovaně – tomu se budeme věnovat v příští lekci o CSS! Prozatím máte pevný základ v HTML, který správně uspořádává obsah a dodržuje osvědčené postupy přístupnosti.

## Použití sémantického HTML pro přístupnost

Sémantické HTML znamená vybírat prvky HTML podle jejich významu a účelu, nikoli pouze podle vzhledu. Používáte-li sémantické značky, sdělujete strukturu a význam svého obsahu prohlížečům, vyhledávačům i asistenčním technologiím, jako jsou čtečky obrazovky.

```mermaid
flowchart TD
    A[Need to add content?] --> B{What type?}
    B -->|Main heading| C["<h1>"]
    B -->|Subheading| D["<h2>, <h3>, etc."]
    B -->|Paragraph| E["<p>"]
    B -->|List| F["<ul>, <ol>"]
    B -->|Navigation| G["<nav>"]
    B -->|Article| H["<article>"]
    B -->|Section| I["<section>"]
    B -->|Generic container| J["<div>"]
    
    C --> K[Screen readers announce as main title]
    D --> L[Creates proper heading hierarchy]
    E --> M[Provides proper text spacing]
    F --> N[Enables list navigation shortcuts]
    G --> O[Identifies navigation landmarks]
    H --> P[Marks standalone content]
    I --> Q[Groups related content]
    J --> R[Use only when no semantic tag fits]
    
    style C fill:#4caf50
    style D fill:#4caf50
    style E fill:#4caf50
    style F fill:#4caf50
    style G fill:#2196f3
    style H fill:#2196f3
    style I fill:#2196f3
    style J fill:#ff9800
```

Tento přístup zpřístupňuje vaše webové stránky uživatelům se zdravotním postižením a pomáhá vyhledávačům lépe porozumět obsahu. Jde o základní princip moderního vývoje webu, který přináší lepší uživatelský zážitek všem.

### Přidání sémantického nadpisu stránky

Přidejme na stránku terária správný nadpis. Vložte tento řádek hned za otevírací značku `<body>` :

```html
<h1>My Terrarium</h1>
```

**Proč na sémantickém značkování záleží:**
- **Pomáhá** čtečkám obrazovky orientovat se ve struktuře stránky a porozumět jí
- **Zlepšuje** optimalizaci pro vyhledávače (SEO) tím, že objasňuje hierarchii obsahu
- **Zvyšuje** přístupnost pro uživatele se zrakovým nebo kognitivním postižením
- **Vytváří** lepší uživatelský zážitek na všech zařízeních a platformách
- **Dodržuje** webové standardy a osvědčené postupy profesionálního vývoje

**Příklady sémantických a nesémantických voleb:**

| Účel | ✅ Sémantická volba | ❌ Nesémantická volba |
|---------|-------------------|------------------------|
| Hlavní nadpis | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Navigace | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Tlačítko | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Obsah článku | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Podívejte se v praxi**: Podívejte se, jak [čtečky obrazovky pracují s webovými stránkami](https://www.youtube.com/watch?v=OUDV1gqs9GA) a zjistěte, proč je sémantické značkování zásadní pro přístupnost. Všimněte si, jak správná struktura HTML pomáhá uživatelům efektivně se orientovat.

## Vytvoření kontejneru terária

Nyní přidáme HTML strukturu samotného terária – skleněné nádoby, do níž budou později umístěny rostliny. Tato část ukazuje důležitý koncept: HTML poskytuje strukturu, ale bez stylů CSS zatím tyto prvky nebudou viditelné.

Značkování terária používá výstižné názvy tříd, díky nimž bude stylování pomocí CSS v příští lekci intuitivní a snadno udržovatelné.

### Úkol: Přidejte strukturu terária

Vložte toto značkování nad poslední značku `</div>` značku (před uzavírací značku kontejneru stránky):

```html
<div id="terrarium">
	<div class="jar-top"></div>
	<div class="jar-walls">
		<div class="jar-glossy-long"></div>
		<div class="jar-glossy-short"></div>
	</div>
	<div class="dirt"></div>
	<div class="jar-bottom"></div>
</div>
```

**Porozumění této struktuře terária:**
- **Vytváří** hlavní kontejner terária s jedinečným ID pro stylování
- **Definuje** samostatné prvky pro každou vizuální součást (horní část, stěny, zeminu, dno)
- **Obsahuje** vnořené prvky pro efekty odrazu na skle (lesklé prvky)
- **Používá** výstižné názvy tříd, které jasně označují účel každého prvku
- **Připravuje** strukturu pro stylování pomocí CSS, které vytvoří vzhled skleněného terária

> 🤔 **Všimli jste si něčeho?**: I když jste přidali toto značení, na stránce nevidíte nic nového! To dokonale ukazuje, jak HTML poskytuje strukturu, zatímco CSS zajišťuje vzhled. Tyto `<div>` prvky existují, ale zatím nemají žádné vizuální styly – těm se budeme věnovat v příští lekci!

```mermaid
flowchart TD
    A[HTML Document] --> B[Document Head]
    A --> C[Document Body]
    B --> D[Title Element]
    B --> E[Meta Charset]
    B --> F[Meta Viewport]
    C --> G[Main Heading]
    C --> H[Page Container]
    H --> I[Left Container with 7 plants]
    H --> J[Right Container with 7 plants]
    H --> K[Terrarium Structure]
    
    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#e8f5e8
    style H fill:#f3e5f5
```

### 🔄 **Pedagogická kontrola**
**Zvládnutí struktury HTML**: Než budete pokračovat, ujistěte se, že dokážete:
- ✅ Vysvětlit rozdíl mezi strukturou HTML a vizuálním vzhledem
- ✅ Rozlišit sémantické a nesémantické prvky HTML
- ✅ Popsat, jak správné značení prospívá přístupnosti
- ✅ Rozpoznat kompletní strukturu stromu dokumentu

**Ověřte si své znalosti**: Zkuste otevřít soubor HTML v prohlížeči s vypnutým JavaScriptem a odstraněnými styly CSS. Uvidíte tak čistou sémantickou strukturu, kterou jste vytvořili!

---

## Výzva s agentem GitHub Copilot

Pomocí režimu agenta splňte následující výzvu:

**Popis:** Vytvořte sémantickou strukturu HTML pro část průvodce péčí o rostliny, kterou lze přidat do projektu terária.

**Zadání:** Vytvořte sémantickou sekci HTML, která obsahuje hlavní nadpis „Průvodce péčí o rostliny“ a tři podsekce s nadpisy „Zalévání“, „Požadavky na světlo“ a „Péče o půdu“, přičemž každá obsahuje odstavec s informacemi o péči o rostliny. Použijte vhodné sémantické značky HTML, například `<section>`, `<h2>`, `<h3>`, a `<p>` pro vhodné strukturování obsahu.

Další informace o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## Výzva: Prozkoumejte historii HTML

**Poznejte vývoj webu**

HTML se od roku 1990, kdy Tim Berners-Lee vytvořil první webový prohlížeč v CERNu, výrazně vyvinulo. Některé starší značky, například `<marquee>` jsou nyní zastaralé, protože nejsou dobře slučitelné s moderními standardy přístupnosti a zásadami responzivního designu.

**Vyzkoušejte tento experiment:**
1. Dočasně obalte svůj `<h1>` nadpis značkou `<marquee>` : `<marquee><h1>My Terrarium</h1></marquee>`
2. Otevřete stránku v prohlížeči a sledujte posouvající se efekt
3. Zamyslete se, proč byla tato značka označena za zastaralou (nápověda: myslete na uživatelský komfort a přístupnost)
4. Odstraňte `<marquee>` značku a vraťte se k sémantickému značení

**Otázky k zamyšlení:**
- Jak může posouvající se nadpis ovlivnit uživatele se zrakovým postižením nebo citlivostí na pohyb?
- Jaké moderní techniky CSS by mohly podobné vizuální efekty vytvořit přístupnějším způsobem?
- Proč je důležité používat současné webové standardy namísto zastaralých prvků?

Zjistěte více o [zastaralých a nepodporovaných prvcích HTML](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements) a zjistěte, jak se webové standardy vyvíjejí s cílem zlepšovat uživatelský komfort.


## Kvíz po lekci

[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/16)

## Opakování a samostudium

**Prohlubte své znalosti HTML**

HTML je základem webu již více než 30 let. Z jednoduchého značkovacího jazyka pro dokumenty se vyvinulo v propracovanou platformu pro tvorbu interaktivních aplikací. Pochopení tohoto vývoje vám pomůže ocenit moderní webové standardy a lépe se rozhodovat při vývoji.

**Doporučené studijní cesty:**

1. **Historie a vývoj HTML**
   - Prozkoumejte časovou osu od HTML 1.0 po HTML5
   - Zjistěte, proč byly některé značky označeny za zastaralé (přístupnost, přívětivost pro mobilní zařízení, udržovatelnost)
   - Prozkoumejte nové funkce HTML a navrhované změny

2. **Podrobný průvodce sémantickým HTML**
   - Prostudujte si úplný seznam [sémantických prvků HTML5](https://developer.mozilla.org/docs/Web/HTML/Element)
   - Procvičte si, kdy použít `<article>`, `<section>`, `<aside>`, a `<main>`
   - Zjistěte více o atributech ARIA, které zvyšují přístupnost

3. **Moderní vývoj webu**
   - Prozkoumejte [tvorbu responzivních webů](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) na Microsoft Learn
   - Zjistěte, jak HTML spolupracuje s CSS a JavaScriptem
   - Seznamte se s osvědčenými postupy pro výkon webu a SEO

**Otázky k zamyšlení:**
- Na které zastaralé značky HTML jste narazili a proč byly odstraněny?
- Jaké nové funkce HTML se navrhují pro budoucí verze?
- Jak sémantické HTML přispívá k přístupnosti webu a SEO?

### ⚡ **Co můžete udělat během příštích 5 minut**
- [ ] Otevřete DevTools (F12) a prozkoumejte strukturu HTML svého oblíbeného webu
- [ ] Vytvořte jednoduchý soubor HTML se základními značkami: `<h1>`, `<p>`, a `<img>`
- [ ] Ověřte své HTML pomocí online nástroje W3C HTML Validator
- [ ] Zkuste do HTML přidat komentář pomocí `<!-- comment -->`

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Vyplňte kvíz po lekci a zopakujte si koncepty sémantického HTML
- [ ] Vytvořte jednoduchou webovou stránku o sobě pomocí správné struktury HTML
- [ ] Experimentujte s různými úrovněmi nadpisů a značkami pro formátování textu
- [ ] Přidejte obrázky a odkazy a procvičte si začlenění multimédií
- [ ] Prozkoumejte funkce HTML5, které jste ještě nevyzkoušeli

### 📅 **Vaše týdenní cesta světem HTML**
- [ ] Dokončete zadání projektu terária se sémantickým značením
- [ ] Vytvořte přístupnou webovou stránku pomocí štítků a rolí ARIA
- [ ] Procvičte si vytváření formulářů s různými typy vstupních polí
- [ ] Prozkoumejte rozhraní API HTML5, například localStorage nebo geolocation
- [ ] Prostudujte si vzory responzivního HTML a přístup mobile-first
- [ ] Projděte si HTML kód jiných vývojářů a hledejte osvědčené postupy

### 🌟 **Vaše měsíční budování základů webu**
- [ ] Vytvořte portfolio, které předvede vaše znalosti HTML
- [ ] Naučte se používat šablony HTML s frameworkem, jako je Handlebars
- [ ] Přispívejte do open source projektů vylepšováním dokumentace HTML
- [ ] Zvládněte pokročilé koncepty HTML, například vlastní prvky
- [ ] Propojte HTML s frameworky CSS a knihovnami JavaScriptu
- [ ] Veďte ostatní, kteří se učí základy HTML

## 🎯 Časová osa zvládnutí HTML

```mermaid
timeline
    title HTML Learning Progression
    
    section Foundation (5 minutes)
        Document Structure: DOCTYPE declaration
                         : HTML root element
                         : Head vs Body understanding
        
    section Metadata (10 minutes)
        Essential Meta Tags: Character encoding
                           : Viewport configuration
                           : Browser compatibility
        
    section Content Creation (15 minutes)
        Image Integration: Proper file paths
                         : Alt text importance
                         : Self-closing tags
        
    section Layout Organization (20 minutes)
        Container Strategy: Div elements for structure
                          : Class and ID naming
                          : Nested element hierarchy
        
    section Semantic Mastery (30 minutes)
        Meaningful Markup: Heading hierarchy
                         : Screen reader navigation
                         : Accessibility best practices
        
    section Advanced Concepts (1 hour)
        HTML5 Features: Modern semantic elements
                      : ARIA attributes
                      : Performance considerations
        
    section Professional Skills (1 week)
        Code Organization: File structure patterns
                         : Maintainable markup
                         : Team collaboration
        
    section Expert Level (1 month)
        Modern Web Standards: Progressive enhancement
                            : Cross-browser compatibility
                            : HTML specification updates
```

### 🛠️ Přehled vaší sady nástrojů HTML

Po dokončení této lekce nyní máte:
- **Strukturu dokumentu**: Kompletní základy HTML5 se správným DOCTYPE
- **Sémantické značení**: Významuplné značky, které zlepšují přístupnost a SEO
- **Začlenění obrázků**: Správné postupy organizace souborů a používání alternativního textu
- **Kontejnery rozvržení**: Strategické používání prvků div s výstižnými názvy tříd
- **Povědomí o přístupnosti**: Pochopení navigace pomocí čtečky obrazovky
- **Moderní standardy**: Současné postupy HTML5 a znalost zastaralých značek
- **Základ projektu**: Pevný základ pro stylování pomocí CSS a interaktivitu v JavaScriptu

**Další kroky**: Vaše struktura HTML je připravena na stylování pomocí CSS! Sémantický základ, který jste vytvořili, vám usnadní pochopení příští lekce.


## Zadání

[Procvičte si HTML: Vytvořte maketu blogu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->