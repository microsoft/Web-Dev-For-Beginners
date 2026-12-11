# Projekt terária, část 2: Úvod do CSS

```mermaid
journey
    title Your CSS Styling Journey
    section Foundation
      Link CSS file: 3: Student
      Understand cascade: 4: Student
      Learn inheritance: 4: Student
    section Selectors
      Element targeting: 4: Student
      Class patterns: 5: Student
      ID specificity: 5: Student
    section Layout
      Position elements: 4: Student
      Create containers: 5: Student
      Build terrarium: 5: Student
    section Polish
      Add visual effects: 5: Student
      Responsive design: 5: Student
      Glass reflections: 5: Student
```

![Úvod do CSS](../../../../translated_images/cs/webdev101-css.3f7af5991bf53a20.webp)
> Sketchnote od [Tomomi Imura](https://twitter.com/girlie_mac)

Pamatujete, jak vaše terárium v HTML vypadalo poněkud jednoduše? Právě pomocí CSS proměníme tuto strohou strukturu v něco vizuálně přitažlivého.

Pokud je HTML jako stavba rámu domu, pak CSS představuje vše, díky čemu působí jako domov – barvy nátěrů, rozmístění nábytku, osvětlení i propojení místností. Představte si, jak Versailleský palác začínal jako jednoduchý lovecký zámeček, ale pečlivá pozornost věnovaná výzdobě a uspořádání z něj udělala jednu z nejvelkolepějších budov na světě.

Dnes proměníme vaše terárium z funkčního na propracované. Naučíte se přesně umisťovat prvky, přizpůsobovat rozvržení různým velikostem obrazovek a vytvářet vizuálně poutavé webové stránky.

Na konci této lekce uvidíte, jak může promyšlené stylování pomocí CSS výrazně vylepšit váš projekt. Pojďme vašemu teráriu dodat styl.

```mermaid
mindmap
  root((CSS Fundamentals))
    Cascade
      Specificity Rules
      Inheritance
      Priority Order
      Conflict Resolution
    Selectors
      Element Tags
      Classes (.class)
      IDs (#id)
      Combinators
    Box Model
      Margin
      Border
      Padding
      Content
    Layout
      Positioning
      Display Types
      Flexbox
      Grid
    Visual Effects
      Colors
      Shadows
      Transitions
      Animations
    Responsive Design
      Media Queries
      Flexible Units
      Viewport Meta
      Mobile First
```

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/17)

## Začínáme s CSS

CSS se často považuje jen za nástroj na „zkrášlování“, jeho účel je ale mnohem širší. CSS je jako režie filmu – ovlivňujete nejen to, jak vše vypadá, ale také jak se prvky pohybují, reagují na interakci a přizpůsobují různým situacím.

Moderní CSS toho dokáže opravdu hodně. Můžete psát kód, který automaticky přizpůsobuje rozvržení telefonům, tabletům i stolním počítačům. Můžete vytvářet plynulé animace, které podle potřeby přitahují pozornost uživatelů. Když vše spolupracuje, výsledky mohou být opravdu působivé.

> 💡 **Tip odborníka**: CSS se neustále vyvíjí a přináší nové funkce a možnosti. Vždy si ověřte na [CanIUse.com](https://caniuse.com) podporu novějších funkcí CSS v prohlížečích, než je použijete v produkčních projektech.

**V této lekci se naučíme následující:**
- **Vytvoří** úplný vizuální návrh terária pomocí moderních technik CSS
- **Prozkoumá** základní koncepty, jako je kaskáda, dědičnost a selektory CSS
- **Použije** responzivní umisťování prvků a strategie rozvržení
- **Vytvoří** kontejner terária pomocí tvarů a stylování CSS

### Předpoklady

Měli byste mít z předchozí lekce hotovou strukturu HTML svého terária a připravenou ke stylování.

> 📺 **Videozdroj**: Podívejte se na tento užitečný videonávod
>
> [![Základy CSS – výukový kurz](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### Nastavení souboru CSS

Než začneme se stylováním, musíme propojit CSS s HTML. Toto propojení prohlížeči sdělí, kde najde pokyny ke stylování našeho terária.

Ve složce terária vytvořte nový soubor s názvem `style.css`, poté jej propojte v dokumentu HTML v části `<head>` :

```html
<link rel="stylesheet" href="./style.css" />
```

**Co tento kód dělá:**
- **Vytvoří** propojení mezi soubory HTML a CSS
- **Řekne** prohlížeči, aby načetl a použil styly ze souboru `style.css`
- **Používá** atribut `rel="stylesheet"` k určení, že jde o soubor CSS
- **Odkazuje na** cestu k souboru pomocí `href="./style.css"`

## Jak funguje kaskáda CSS

Přemýšleli jste někdy, proč se CSS nazývá „Cascading“ Style Sheets? Styly kaskádovitě stékají dolů jako vodopád a někdy si navzájem odporují.

Představte si, jak funguje vojenská hierarchie – rozkaz generála může znít „všichni vojáci si obléknou zelenou uniformu“, ale konkrétní rozkaz pro vaši jednotku může znít „na slavnostní událost si oblečte modrou vycházkovou uniformu“. Konkrétnější pokyn má přednost. CSS se řídí podobnou logikou a pochopení této hierarchie výrazně usnadňuje hledání chyb.

### Experimentování s prioritou kaskády

Vyzkoušejme si kaskádu v praxi a vytvořme konflikt stylů. Nejprve přidejte vložený styl do značky `<h1>` :

```html
<h1 style="color: red">My Terrarium</h1>
```

**Co tento kód dělá:**
- **Použije** červenou barvu přímo na prvek `<h1>` pomocí vloženého stylování
- **Používá** atribut `style` k vložení CSS přímo do HTML
- **Vytvoří** pravidlo stylu s nejvyšší prioritou pro tento konkrétní prvek

Poté přidejte toto pravidlo do souboru `style.css` :

```css
h1 {
  color: blue;
}
```

**Ve výše uvedeném kódu jsme:**
- **Definovali** pravidlo CSS, které cílí na všechny prvky `<h1>` prvky
- **Nastavili** barvu textu na modrou pomocí externího stylopisu
- **Vytvořili** pravidlo s nižší prioritou než vložené styly

✅ **Ověření znalostí**: Jaká barva se zobrazí ve vaší webové aplikaci? Proč má tato barva přednost? Napadají vás situace, kdy byste chtěli styly přepsat?

```mermaid
flowchart TD
    A["Browser encounters h1 element"] --> B{"Check for inline styles"}
    B -->|Found| C["style='color: red'"] 
    B -->|None| D{"Check for ID rules"}
    C --> E["Apply red color (1000 points)"]
    D -->|Found| F["#heading { color: green }"]
    D -->|None| G{"Check for class rules"}
    F --> H["Apply green color (100 points)"]
    G -->|Found| I[".title { color: blue }"]
    G -->|None| J{"Check element rules"}
    I --> K["Apply blue color (10 points)"]
    J -->|Found| L["h1 { color: purple }"]
    J -->|None| M["Use browser default"]
    L --> N["Apply purple color (1 point)"]
    
    style C fill:#ff6b6b
    style F fill:#51cf66
    style I fill:#339af0
    style L fill:#9775fa
```

> 💡 **Pořadí priorit CSS (od nejvyšší po nejnižší):**
> 1. **Vložené styly** (atribut style)
> 2. **ID** (#myId)
> 3. **Třídy** (.myClass) a atributy
> 4. **Selektory prvků** (h1, div, p)
> 5. **Výchozí styly prohlížeče**

## Dědičnost v CSS v praxi

Dědičnost CSS funguje jako genetika – prvky dědí určité vlastnosti od svých rodičovských prvků. Nastavíte-li rodinu písem pro prvek body, veškerý text uvnitř automaticky použije stejné písmo. Je to podobné, jako když se typická čelist habsburské rodiny objevovala napříč generacemi, aniž by se její tvar určoval každému jednotlivci zvlášť.

Ne všechno se ale dědí. Textové styly, jako jsou písma a barvy, se dědí, vlastnosti rozvržení, například okraje a rámečky, nikoli. Je to jako u dětí, které mohou zdědit tělesné rysy, ale ne módní vkus svých rodičů.

### Pozorování dědičnosti písem

Podívejme se na dědičnost v praxi nastavením rodiny písem pro prvek `<body>` :

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Co se zde děje:**
- **Nastaví** rodinu písem pro celou stránku výběrem prvku `<body>` prvek
- **Používá** seznam písem s náhradními možnostmi pro lepší kompatibilitu s prohlížeči
- **Použije** moderní systémová písma, která dobře vypadají v různých operačních systémech
- **Zajistí** aby všechny podřízené prvky dědily toto písmo, pokud se jejich styl výslovně nepřepíše

Otevřete vývojářské nástroje prohlížeče (F12), přejděte na kartu Elements a zkontrolujte prvek `<h1>` . Uvidíte, že dědí rodinu písem od prvku body:

![zděděné písmo](../../../../translated_images/cs/1.cc07a5cbe114ad1d.webp)

✅ **Čas na experimentování**: Zkuste nastavit další děditelné vlastnosti prvku `<body>` například `color`, `line-height`, nebo `text-align`. Co se stane s nadpisem a dalšími prvky?

> 📝 **Mezi děditelné vlastnosti patří**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Mezi neděditelné vlastnosti patří**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Kontrola porozumění**
**Porozumění základům CSS**: Než přejdete k selektorům, ujistěte se, že dokážete:
- ✅ Vysvětlit rozdíl mezi kaskádou a dědičností
- ✅ Předpovědět, který styl zvítězí při konfliktu specificity
- ✅ Určit, které vlastnosti se dědí od rodičovských prvků
- ✅ Správně propojit soubory CSS s HTML

**Rychlý test**: Pokud máte tyto styly, jakou barvu bude mít prvek `<h1>` uvnitř prvku `<div class="special">` ?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Odpověď: Červenou (selektor prvku cílí přímo na h1)*

## Zvládnutí selektorů CSS

Selektory CSS slouží k výběru konkrétních prvků, které chcete stylovat. Fungují jako přesné pokyny – místo „ten dům“ můžete říct „modrý dům s červenými dveřmi v Javorové ulici“.

CSS nabízí různé způsoby, jak výběr upřesnit, a zvolit správný selektor je jako vybrat vhodný nástroj pro daný úkol. Někdy potřebujete nastylovat všechny dveře v sousedství a jindy jen jedny konkrétní.

### Selektory prvků (Značky)

Selektory prvků vybírají prvky HTML podle názvu jejich značky. Hodí se k nastavení základních stylů, které se vztahují na větší část stránky:

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
}

h1 {
  color: #3a241d;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
```

**Jak těmto stylům porozumět:**
- **Nastaví** jednotnou typografii na celé stránce pomocí selektoru `body` selektor
- **Odstraní** výchozí okraje a vnitřní odsazení prohlížeče, abyste měli větší kontrolu
- **Nastyluje** všechny prvky nadpisů barvou, zarovnáním a mezerami
- **Používá** `rem` jednotky pro škálovatelnou a přístupnou velikost písma

Selektory prvků se dobře hodí pro obecné stylování, ale k nastylování jednotlivých komponent, jako jsou rostliny v teráriu, budete potřebovat konkrétnější selektory.

### Selektory ID pro jedinečné prvky

Selektory ID používají symbol `#` a vybírají prvky s konkrétními atributy `id` . Protože ID musí být na stránce jedinečná, skvěle se hodí ke stylování jednotlivých zvláštních prvků, jako jsou levý a pravý kontejner na rostliny.

Vytvořme styly pro boční kontejnery terária, ve kterých budou rostliny:

```css
#left-container {
  background-color: #f5f5f5;
  width: 15%;
  left: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#right-container {
  background-color: #f5f5f5;
  width: 15%;
  right: 0;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}
```

**Co tento kód dělá:**
- **Umístí** kontejnery k úplně levému a pravému okraji pomocí vlastnosti `absolute` position
- **Používá jednotky** `vh` (výšky zobrazovací plochy) pro responzivní výšku, která se přizpůsobuje velikosti obrazovky
- **Použije** `box-sizing: border-box` tak, aby se vnitřní odsazení započítávalo do celkové šířky
- **Odstraní** zbytečné jednotky `px` z nulových hodnot pro přehlednější kód
- **Nastaví** jemnou barvu pozadí, která je příjemnější pro oči než výrazná šedá

✅ **Výzva ke zlepšení kvality kódu**: Všimněte si, že tento CSS porušuje zásadu DRY (Neopakuj se) . Dokážete kód přepracovat pomocí ID i třídy?

**Vylepšený přístup:**
```html
<div id="left-container" class="container"></div>
<div id="right-container" class="container"></div>
```

```css
.container {
  background-color: #f5f5f5;
  width: 15%;
  top: 0;
  position: absolute;
  height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
}

#left-container {
  left: 0;
}

#right-container {
  right: 0;
}
```

### Selektory tříd pro opakovaně použitelné styly

Selektory tříd používají symbol `.` a jsou ideální, když chcete stejné styly použít na více prvků. Na rozdíl od ID lze třídy v HTML používat opakovaně, takže se hodí pro jednotné vzory stylování.

V našem teráriu potřebuje každá rostlina podobné styly, ale také vlastní umístění. Pro společné styly použijeme kombinaci tříd a pro jedinečné umístění ID.

**Zde je struktura HTML pro každou rostlinu:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**Vysvětlení důležitých prvků:**
- **Používá** `class="plant-holder"` pro jednotné stylování kontejnerů všech rostlin
- **Použije** `class="plant"` pro společné stylování a chování obrázků
- **Obsahuje** jedinečné `id="plant1"` pro individuální umístění a interakci s JavaScriptem
- **Poskytuje** popisný alternativní text pro přístupnost čteček obrazovky

Nyní přidejte tyto styly do souboru `style.css` :

```css
.plant-holder {
  position: relative;
  height: 13%;
  left: -0.6rem;
}

.plant {
  position: absolute;
  max-width: 150%;
  max-height: 150%;
  z-index: 2;
  transition: transform 0.3s ease;
}

.plant:hover {
  transform: scale(1.05);
}
```

**Rozbor těchto stylů:**
- **Vytvoří** relativní umístění držáku rostliny, které stanoví kontext umístění
- **Nastaví** výšku každého držáku rostliny na 13 %, aby se všechny rostliny vešly na výšku bez posouvání
- **Posune** držáky mírně doleva, aby byly rostliny v kontejnerech lépe vystředěné
- **Umožní** rostlinám responzivně měnit velikost pomocí vlastností `max-width` a `max-height` vlastnosti
- **Používá** `z-index` k umístění rostlin nad ostatní prvky terária
- **Přidá** jemný efekt při najetí ukazatele pomocí přechodů CSS, které zlepšují interakci s uživatelem

✅ **Kritické uvažování**: Proč potřebujeme obojí: selektory `.plant-holder` a `.plant` ? Co by se stalo, kdybychom zkusili použít jen jeden?

> 💡 **Návrhový vzor**: Kontejner (`.plant-holder`) řídí rozvržení a umístění, zatímco obsah (`.plant`) řídí vzhled a změnu velikosti. Díky tomuto oddělení je kód lépe udržovatelný a pružnější.

## Porozumění umisťování v CSS

Umisťování v CSS je jako režie divadelního představení – určujete, kde každý herec stojí a jak se pohybuje po jevišti. Někteří herci dodržují běžné rozestavení, jiní potřebují přesné umístění pro dramatický efekt.

Jakmile porozumíte umisťování, zvládnete řadu problémů s rozvržením. Potřebujete navigační lištu, která zůstane nahoře, když uživatelé posouvají stránku? To vyřeší umisťování. Chcete bublinovou nápovědu, která se objeví na určitém místě? I to je umisťování.

### Pět hodnot vlastnosti position

```mermaid
quadrantChart
    title CSS Positioning Strategy
    x-axis Document Flow --> Removed from Flow
    y-axis Static Position --> Precise Control
    quadrant-1 Absolute
    quadrant-2 Fixed
    quadrant-3 Static
    quadrant-4 Sticky
    
    Static: [0.2, 0.2]
    Relative: [0.3, 0.6]
    Absolute: [0.8, 0.8]
    Fixed: [0.9, 0.7]
    Sticky: [0.5, 0.9]
```

| Hodnota position | Chování | Použití |
|----------------|----------|----------|
| `static` | Výchozí tok, ignoruje top/left/right/bottom | Běžné rozvržení dokumentu |
| `relative` | Umístěno vzhledem k běžné pozici | Drobné úpravy, vytvoření kontextu umístění |
| `absolute` | Umístěno vzhledem k nejbližšímu předkovi s nastaveným umístěním | Přesné umístění, překryvy |
| `fixed` | Umístěno vzhledem k zobrazovací ploše | Navigační lišty, plovoucí prvky |
| `sticky` | Při posouvání se přepíná mezi relativním a pevným umístěním | Záhlaví, která zůstávají na místě při posouvání |

### Umisťování v našem teráriu

Naše terárium používá promyšlenou kombinaci typů umístění, aby vytvořilo požadované rozvržení:

```css
/* Container positioning */
.container {
  position: absolute; /* Removes from normal flow */
  /* ... other styles ... */
}

/* Plant holder positioning */
.plant-holder {
  position: relative; /* Creates positioning context */
  /* ... other styles ... */
}

/* Plant positioning */
.plant {
  position: absolute; /* Allows precise placement within holder */
  /* ... other styles ... */
}
```

**Vysvětlení strategie umisťování:**
- **Absolutně umístěné kontejnery** jsou vyjmuty z běžného toku dokumentu a připnuty k okrajům obrazovky
- **Relativně umístěné držáky rostlin** vytvářejí kontext umístění a zároveň zůstávají v toku dokumentu
- **Absolutní umístění rostlin** umožňuje přesně je umístit v rámci jejich relativních kontejnerů
- **Tato kombinace** umožňuje rostliny vrstvit svisle a každou z nich umístit samostatně

> 🎯 **Proč je to důležité**: Prvky `plant` potřebují absolutní umístění, aby s nimi bylo možné v příští lekci přetahovat. Absolutní umístění vyjme prvky z běžného toku rozvržení, a umožní tak interakce přetahování.

✅ **Čas na experimentování**: Zkuste změnit hodnoty umístění a sledujte výsledky:
- Co se stane, když změníte `.container` z `absolute` na `relative`?
- Jak se změní rozvržení, když `.plant-holder` použije `absolute` místo `relative`?
- Co se stane, když přepnete `.plant` na `relative` umístění?

### 🔄 **Pedagogická kontrola**
**Ověření znalostí CSS pozicování**: Na chvíli se zastavte a ověřte si, že látce rozumíte:
- ✅ Dokážete vysvětlit, proč rostliny potřebují absolutní umístění, aby s nimi bylo možné přetahovat?
- ✅ Rozumíte tomu, jak relativní kontejnery vytvářejí kontext pro umístění?
- ✅ Proč boční kontejnery používají absolutní umístění?
- ✅ Co by se stalo, kdybyste úplně odstranili deklarace umístění?

**Souvislost s reálným světem**: Zamyslete se nad tím, jak CSS pozicování odpovídá rozvržení v reálném světě:
- **Statické**: Knihy na polici (přirozené pořadí)
- **Relativní**: Mírné posunutí knihy, která si přitom zachová své místo
- **Absolutní**: Umístění záložky na přesně určené číslo stránky
- **Pevné**: Samolepicí poznámka, která zůstává viditelná při listování stránkami

## Vytvoření terária pomocí CSS

Nyní vytvoříme skleněnou nádobu pouze pomocí CSS – bez obrázků a grafických programů.

Vytváření realisticky vypadajícího skla, stínů a prostorových efektů pomocí pozicování a průhlednosti ukazuje vizuální možnosti CSS. Tato technika připomíná, jak architekti hnutí Bauhaus využívali jednoduché geometrické tvary k vytváření složitých a krásných staveb. Jakmile těmto principům porozumíte, rozpoznáte techniky CSS v mnoha webových návrzích.

```mermaid
flowchart LR
    A[Jar Top] --> E[Complete Terrarium]
    B[Jar Walls] --> E
    C[Dirt Layer] --> E
    D[Jar Bottom] --> E
    F[Glass Effects] --> E
    
    A1["50% width<br/>5% height<br/>Top position"] --> A
    B1["60% width<br/>80% height<br/>Rounded corners<br/>0.5 opacity"] --> B
    C1["60% width<br/>5% height<br/>Dark brown<br/>Bottom layer"] --> C
    D1["50% width<br/>1% height<br/>Bottom position"] --> D
    F1["Subtle shadows<br/>Transparency<br/>Z-index layering"] --> F
    
    style E fill:#d1e1df,stroke:#3a241d
    style A fill:#e8f5e8
    style B fill:#e8f5e8
    style C fill:#8B4513
    style D fill:#e8f5e8
```

### Vytvoření částí skleněné nádoby

Postavme terárium po jednotlivých částech. Každá z nich využívá absolutní umístění a rozměry určené v procentech, aby se návrh přizpůsoboval různým obrazovkám:

```css
.jar-walls {
  height: 80%;
  width: 60%;
  background: #d1e1df;
  border-radius: 1rem;
  position: absolute;
  bottom: 0.5%;
  left: 20%;
  opacity: 0.5;
  z-index: 1;
  box-shadow: inset 0 0 2rem rgba(0, 0, 0, 0.1);
}

.jar-top {
  width: 50%;
  height: 5%;
  background: #d1e1df;
  position: absolute;
  bottom: 80.5%;
  left: 25%;
  opacity: 0.7;
  z-index: 1;
  border-radius: 0.5rem 0.5rem 0 0;
}

.jar-bottom {
  width: 50%;
  height: 1%;
  background: #d1e1df;
  position: absolute;
  bottom: 0;
  left: 25%;
  opacity: 0.7;
  border-radius: 0 0 0.5rem 0.5rem;
}

.dirt {
  width: 60%;
  height: 5%;
  background: #3a241d;
  position: absolute;
  border-radius: 0 0 1rem 1rem;
  bottom: 1%;
  left: 20%;
  opacity: 0.7;
  z-index: -1;
}
```

**Jak je terárium sestaveno::**
- **Používá** rozměry v procentech pro přizpůsobitelné měřítko na všech velikostech obrazovek
- **Umísťuje** prvky absolutně, aby je bylo možné přesně vrstvit a zarovnávat
- **Používá** různé hodnoty neprůhlednosti k vytvoření efektu průhledného skla
- **Zajišťuje** `z-index` vrstvení, díky kterému rostliny vypadají, jako by byly uvnitř nádoby
- **Přidává** jemný stín box-shadow a propracovaný border-radius pro realističtější vzhled

### Responzivní návrh pomocí procent

Všimněte si, že všechny rozměry jsou určené v procentech, nikoli v pevných pixelech:

**Proč je to důležité:**
- **Zajišťuje** proporcionální změnu velikosti terária na jakékoli obrazovce
- **Zachovává** vizuální vztahy mezi jednotlivými částmi nádoby
- **Poskytuje** konzistentní prostředí od mobilních telefonů až po velké stolní monitory
- **Umožňuje** přizpůsobení návrhu bez narušení vizuálního rozvržení

### Jednotky CSS v praxi

Používáme `rem` jednotky pro border-radius, jejichž velikost se mění relativně ke kořenové velikosti písma. Díky tomu vznikají přístupnější návrhy, které respektují uživatelské nastavení velikosti písma. Další informace najdete v části [Relativní jednotky CSS](https://www.w3.org/TR/css-values-3/#font-relative-lengths) oficiální specifikace.

✅ **Vizuální experimentování**: Zkuste upravit tyto hodnoty a sledujte výsledky:
- Změňte neprůhlednost nádoby z 0.5 na 0.8 – jak to ovlivní vzhled skla?
- Změňte barvu hlíny z `#3a241d` na `#8B4513` – jaký to má vizuální dopad?
- Upravte `z-index` hlíny na hodnotu 2 – co se stane s vrstvením?

### 🔄 **Pedagogická kontrola**
**Porozumění vizuálnímu návrhu v CSS**: Ověřte si, že rozumíte vizuálním možnostem CSS:
- ✅ Jak rozměry určené v procentech umožňují vytvářet responzivní návrhy?
- ✅ Proč neprůhlednost vytváří efekt průhledného skla?
- ✅ Jakou úlohu hraje z-index při vrstvení prvků?
- ✅ Jak hodnoty border-radius vytvářejí tvar nádoby?

**Princip návrhu**: Všimněte si, jak z jednoduchých tvarů vytváříme složité vizuální prvky:
1. **Obdélníky** → **Zaoblené obdélníky** → **Části nádoby**
2. **Jednotlivé barvy** → **Neprůhlednost** → **Efekt skla**
3. **Jednotlivé prvky** → **Vrstvená kompozice** → **Trojrozměrný vzhled**

---

## Výzva s agentem GitHub Copilot 🚀

Dokončete následující výzvu pomocí režimu agenta:

**Popis:** Vytvořte animaci CSS, díky níž se rostliny v teráriu budou jemně kývat sem a tam, jako by je ovíval přirozený vánek. Procvičíte si animace CSS, transformace a klíčové snímky a zároveň vylepšíte vzhled svého terária.

**Pokyn:** Přidejte animace CSS pomocí klíčových snímků, aby se rostliny v teráriu jemně kývaly ze strany na stranu. Vytvořte animaci kývání, která každou rostlinu mírně otáčí (o 2–3 stupně) doleva a doprava po dobu 3–4 sekund a použijte ji na `.plant` třídu. Zajistěte, aby se animace nekonečně opakovala a používala funkci zmírnění pro přirozený pohyb.

Další informace o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva: Přidání odlesků na skle

Chcete své terárium vylepšit realistickými odlesky na skle? Tato technika dodá návrhu hloubku a realističnost.

Vytvoříte jemná světla, která napodobí odraz světla od skleněných povrchů. Tento přístup připomíná, jak renesanční malíři, například Jan van Eyck, využívali světlo a odrazy, aby malované sklo působilo trojrozměrně. Vaším cílem je dosáhnout tohoto výsledku:

![hotové terárium](../../../../translated_images/cs/terrarium-final.2f07047ffc597d0a.webp)

**Vaše výzva:**
- **Vytvořte** jemné bílé nebo světlé oválné tvary, které budou představovat odlesky na skle
- **Umístěte** je vhodně na levou stranu nádoby
- **Použijte** odpovídající neprůhlednost a rozmazání, aby odraz světla působil realisticky
- **Použijte** `border-radius` k vytváření organických tvarů připomínajících bubliny
- **Experimentujte** s přechody nebo stíny box-shadow pro realističtější vzhled

## Kvíz po lekci

[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/18)

## Rozšiřte své znalosti CSS

CSS se může zpočátku zdát složité, ale pochopení těchto základních konceptů vám poskytne pevný základ pro pokročilejší techniky.

**Další oblasti CSS ke studiu:**
- **Flexbox** – zjednodušuje zarovnávání a rozmísťování prvků
- **CSS Grid** – nabízí výkonné nástroje pro vytváření složitých rozvržení
- **Proměnné CSS** – omezují opakování a usnadňují údržbu
- **Responzivní návrh** – zajišťuje správné fungování webů na obrazovkách různých velikostí

### Interaktivní výukové zdroje

Procvičte si tyto koncepty pomocí zábavných interaktivních her:
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) – ovládněte Flexbox prostřednictvím zábavných výzev
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) – naučte se CSS Grid pěstováním virtuální mrkve
- 🎯 [CSS Battle](https://cssbattle.dev/) – prověřte své dovednosti CSS pomocí programátorských výzev

### Další vzdělávání

Chcete-li důkladně zvládnout základy CSS, projděte si tento modul Microsoft Learn: [Stylování aplikace HTML pomocí CSS](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Otevřete DevTools a na libovolném webu si na panelu Elements prohlédněte styly CSS
- [ ] Vytvořte jednoduchý soubor CSS a propojte ho se stránkou HTML
- [ ] Vyzkoušejte změnit barvy různými způsoby: pomocí hexadecimálních hodnot, RGB a pojmenovaných barev
- [ ] Procvičte si box model přidáním vnitřního a vnějšího okraje prvku div

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a zopakujte si základy CSS
- [ ] Upravte vzhled stránky HTML pomocí písem, barev a mezer
- [ ] Vytvořte jednoduché rozvržení pomocí Flexboxu nebo Gridu
- [ ] Vyzkoušejte přechody CSS pro plynulé efekty
- [ ] Procvičte si responzivní návrh pomocí mediálních dotazů

### 📅 **Týdenní dobrodružství s CSS**
- [ ] Kreativně dokončete úkol zaměřený na stylování terária
- [ ] Zvládněte CSS Grid vytvořením rozvržení fotogalerie
- [ ] Naučte se animace CSS a vdechněte svým návrhům život
- [ ] Prozkoumejte preprocesory CSS, jako jsou Sass nebo Less
- [ ] Prostudujte si principy návrhu a uplatněte je v CSS
- [ ] Analyzujte zajímavé návrhy, které najdete online, a zkuste je napodobit

### 🌟 **Měsíční cesta k mistrovství v návrhu**
- [ ] Vytvořte kompletní systém pro návrh responzivních webů
- [ ] Naučte se CSS-in-JS nebo frameworky založené na utilitách, jako je Tailwind
- [ ] Přispějte k projektům s otevřeným zdrojovým kódem vylepšeními CSS
- [ ] Zvládněte pokročilé koncepty CSS, jako jsou vlastní vlastnosti CSS a containment
- [ ] Vytvářejte opakovaně použitelné knihovny komponent pomocí modulárního CSS
- [ ] Veďte ostatní, kteří se učí CSS, a sdílejte své znalosti návrhu

## 🎯 Časová osa vašeho mistrovství v CSS

```mermaid
timeline
    title CSS Learning Progression
    
    section Foundation (10 minutes)
        File Connection: Link CSS to HTML
                       : Understand cascade rules
                       : Learn inheritance basics
        
    section Selectors (15 minutes)
        Targeting Elements: Element selectors
                          : Class patterns
                          : ID specificity
                          : Combinators
        
    section Box Model (20 minutes)
        Layout Fundamentals: Margin and padding
                           : Border properties
                           : Content sizing
                           : Box-sizing behavior
        
    section Positioning (25 minutes)
        Element Placement: Static vs relative
                         : Absolute positioning
                         : Z-index layering
                         : Responsive units
        
    section Visual Design (30 minutes)
        Styling Mastery: Colors and opacity
                       : Shadows and effects
                       : Transitions
                       : Transform properties
        
    section Responsive Design (45 minutes)
        Multi-Device Support: Media queries
                            : Flexible layouts
                            : Mobile-first approach
                            : Viewport optimization
        
    section Advanced Techniques (1 week)
        Modern CSS: Flexbox layouts
                  : CSS Grid systems
                  : Custom properties
                  : Animation keyframes
        
    section Professional Skills (1 month)
        CSS Architecture: Component patterns
                        : Maintainable code
                        : Performance optimization
                        : Cross-browser compatibility
```

### 🛠️ Přehled vaší sady nástrojů CSS

Po dokončení této lekce nyní zvládáte:
- **Porozumění kaskádě**: Jak se styly dědí a vzájemně přepisují
- **Zvládnutí selektorů**: Přesné výběry prvků pomocí značek, tříd a ID
- **Dovednosti v oblasti pozicování**: Strategické umísťování prvků a jejich vrstvení
- **Vizuální návrh**: Vytváření efektů skla, stínů a průhlednosti
- **Responzivní techniky**: Rozvržení v procentech, které se přizpůsobí každé obrazovce
- **Organizace kódu**: Přehledná a snadno udržovatelná struktura CSS
- **Moderní postupy**: Používání relativních jednotek a přístupných vzorů návrhu

**Další kroky**: Vaše terárium má nyní strukturu (HTML) i styl (CSS). V závěrečné lekci přidáme interaktivitu pomocí JavaScriptu!

## Úkol

[Refaktoring CSS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->