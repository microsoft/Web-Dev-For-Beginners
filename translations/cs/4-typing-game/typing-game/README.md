# Vytvoření hry pomocí událostí

Napadlo vás někdy, jak webové stránky poznají, že kliknete na tlačítko nebo píšete do textového pole? To je kouzlo programování řízeného událostmi! Jak se lépe naučit tuto důležitou dovednost než vytvořením něčeho užitečného – hry na rychlost psaní, která reaguje na každý váš stisk klávesy.

Na vlastní oči uvidíte, jak webové prohlížeče „komunikují“ s vaším kódem JavaScriptu. Pokaždé, když kliknete, píšete nebo pohnete myší, prohlížeč posílá vašemu kódu krátké zprávy (říkáme jim události) a vy rozhodujete, jak na ně reagovat!

Až skončíme, budete mít vytvořenou opravdovou hru na psaní, která sleduje vaši rychlost a přesnost. A co je důležitější, porozumíte základním principům, které pohánějí každý interaktivní web, který jste kdy používali. Pojďme na to!

## Kvíz před přednáškou

[Kvíz před přednáškou](https://ff-quizzes.netlify.app/web/quiz/21)

## Programování řízené událostmi

Zamyslete se nad svou oblíbenou aplikací nebo webovou stránkou – díky čemu působí živě a pohotově? Záleží na tom, jak reaguje na vaše činy! Každé klepnutí, kliknutí, přejetí prstem nebo stisk klávesy vytváří něco, čemu říkáme „událost“, a právě v tom spočívá skutečné kouzlo vývoje webových stránek.

Na programování pro web je zajímavé toto: nikdy nevíme, kdy někdo klikne na tlačítko nebo začne psát do textového pole. Může kliknout hned, počkat pět minut, nebo možná neklikne vůbec! Tato nepředvídatelnost znamená, že musíme při psaní kódu přemýšlet jinak.

Místo psaní kódu, který se spouští od začátku do konce jako recept, píšeme kód, který trpělivě čeká, až se něco stane. Je to podobné, jako když telegrafisté v 19. století sedávali u svých přístrojů a byli připraveni reagovat, jakmile po drátu dorazila zpráva.

Co přesně je tedy „událost“? Jednoduše řečeno, je to něco, co se stane! Když kliknete na tlačítko – to je událost. Když napíšete písmeno – to je událost. Když pohnete myší – to je další událost.

Programování řízené událostmi nám umožňuje nastavit kód tak, aby naslouchal a reagoval. Vytváříme speciální funkce zvané **posluchače událostí**, které trpělivě čekají na konkrétní události a pak se pustí do práce, jakmile nastanou.

Představte si posluchače událostí jako zvonek pro váš kód. Nastavíte zvonek (`addEventListener()`), řeknete mu, jaký zvuk má sledovat (například „click“ nebo „keypress“), a pak určíte, co se má stát, když na něj někdo zazvoní (vaše vlastní funkce).

**Takto posluchače událostí fungují:**
- **Sledují** konkrétní akce uživatele, například kliknutí, stisknutí kláves nebo pohyby myší
- **Spouštějí** váš vlastní kód, když nastane určená událost
- **Reagují** okamžitě na interakce uživatele a vytvářejí plynulý zážitek
- **Zpracovávají** různé události na stejném prvku pomocí různých posluchačů

> **POZNÁMKA:** Je dobré zdůraznit, že existuje mnoho způsobů, jak vytvářet posluchače událostí. Můžete použít anonymní funkce nebo vytvořit pojmenované funkce. K dispozici jsou různé zkratky, například nastavení vlastnosti `click` nebo použití `addEventListener()`. V našem cvičení se zaměříme na `addEventListener()` a anonymní funkce, protože jde pravděpodobně o nejběžnější techniku, kterou weboví vývojáři používají. Je také nejflexibilnější, protože `addEventListener()` funguje pro všechny události a název události lze předat jako parametr.

### Běžné události

Webové prohlížeče nabízejí desítky různých událostí, které můžete sledovat, ale většina interaktivních aplikací využívá jen několik základních. Když porozumíte těmto hlavním událostem, získáte základy potřebné k vytváření pokročilých interakcí s uživatelem.

Při vytváření aplikace můžete naslouchat [desítkám událostí](https://developer.mozilla.org/docs/Web/Events). Událost vyvolá prakticky jakákoli akce uživatele na stránce, což vám dává mnoho možností, jak zajistit požadovaný uživatelský zážitek. Naštěstí vám obvykle postačí jen několik málo událostí. Zde je několik běžných (včetně dvou, které použijeme při tvorbě naší hry):

| Událost | Popis | Běžné případy použití |
|-------|-------------|------------------|
| `click` | Uživatel na něco klikl | Tlačítka, odkazy, interaktivní prvky |
| `contextmenu` | Uživatel klikl pravým tlačítkem myši | Vlastní kontextové nabídky |
| `select` | Uživatel označil nějaký text | Úpravy textu, kopírování |
| `input` | Uživatel zadal nějaký text | Ověřování formulářů, vyhledávání v reálném čase |

**Porozumění těmto typům událostí:**
- **Jsou vyvolány**, když uživatelé interagují s konkrétními prvky na stránce
- **Poskytují** podrobné informace o akci uživatele prostřednictvím objektů událostí
- **Umožňují** vytvářet pohotové a interaktivní webové aplikace
- **Fungují** jednotně v různých prohlížečích a zařízeních

## Vytvoření hry

Teď, když rozumíte fungování událostí, využijme tyto znalosti v praxi a vytvořme něco užitečného. Vytvoříme hru na rychlost psaní, která předvede práci s událostmi a zároveň vám pomůže rozvíjet důležitou dovednost vývojáře.

Vytvoříme hru, na které si ukážeme, jak události v JavaScriptu fungují. Naše hra prověří hráčovy schopnosti psaní, které patří mezi nejvíce podceňované dovednosti, jež by měl mít každý vývojář. Zajímavost: rozložení klávesnice QWERTY, které dnes používáme, bylo původně navrženo v 70. letech 19. století pro psací stroje – a dobrá schopnost psaní je pro programátory stále stejně cenná! Obecný průběh hry bude vypadat takto:

```mermaid
flowchart TD
    A[Player clicks Start] --> B[Random quote displays]
    B --> C[Player types in textbox]
    C --> D{Word complete?}
    D -->|Yes| E[Highlight next word]
    D -->|No| F{Correct so far?}
    F -->|Yes| G[Keep normal styling]
    F -->|No| H[Show error styling]
    E --> I{Quote complete?}
    I -->|No| C
    I -->|Yes| J[Show success message with time]
    G --> C
    H --> C
```

**Takto bude naše hra fungovat:**
- **Spustí se**, když hráč klikne na tlačítko Start, a zobrazí náhodný citát
- **Sleduje** hráčův postup při psaní slovo po slovu v reálném čase
- **Zvýrazní** aktuální slovo, aby hráči pomohla soustředit se
- **Poskytuje** okamžitou vizuální zpětnou vazbu při chybách v psaní
- **Vypočítá** a zobrazí celkový čas po dokončení citátu

Pojďme naši hru vytvořit a naučit se něco o událostech!

### Struktura souborů

Než začneme programovat, udělejme si v tom pořádek! Když si hned od začátku vytvoříte přehlednou strukturu souborů, později si ušetříte starosti a váš projekt bude působit profesionálněji. 😊

Zachováme jednoduchost a použijeme jen tři soubory: `index.html` pro strukturu stránky, `index.js` pro veškerou logiku hry a `index.css`, díky němuž bude vše skvěle vypadat. Jde o klasickou trojici, na které stojí většina webů!

**Otevřete okno konzole nebo terminálu a vytvořte novou složku pro svou práci zadáním následujícího příkazu:**

```bash
# Linux or macOS
mkdir typing-game && cd typing-game

# Windows
md typing-game && cd typing-game
```

**Co tyto příkazy dělají:**
- **Vytvoří** nový adresář s názvem `typing-game` pro soubory vašeho projektu
- **Přejde** automaticky do nově vytvořeného adresáře
- **Připraví** čisté pracovní prostředí pro vývoj vaší hry

**Otevřete Visual Studio Code:**

```bash
code .
```

**Tento příkaz:**
- **Spustí** Visual Studio Code v aktuálním adresáři
- **Otevře** složku vašeho projektu v editoru
- **Zpřístupní** všechny vývojářské nástroje, které budete potřebovat

**Ve Visual Studio Code přidejte do složky tři soubory s následujícími názvy:**
- `index.html` - Obsahuje strukturu a obsah vaší hry
- `index.js` - Zajišťuje veškerou logiku hry a posluchače událostí
- `index.css` - Definuje vzhled a styl

## Vytvoření uživatelského rozhraní

Teď vytvoříme scénu, na které se bude odehrávat veškerá akce naší hry! Představte si to jako návrh ovládacího panelu vesmírné lodi – musíme zajistit, aby hráči našli vše potřebné přesně tam, kde to očekávají.

Pojďme zjistit, co naše hra vlastně potřebuje. Kdybyste hráli hru na psaní, co byste chtěli vidět na obrazovce? Budeme potřebovat toto:

| Prvek uživatelského rozhraní | Účel | HTML prvek |
|------------|---------|-------------|
| Zobrazení citátu | Zobrazuje text k přepsání | `<p>` s `id="quote"` |
| Oblast zpráv | Zobrazuje stavové zprávy a zprávy o úspěchu | `<p>` s `id="message"` |
| Textové pole | Místo, kam hráči píší citát | `<input>` s `id="typed-value"` |
| Tlačítko Start | Spustí hru | `<button>` s `id="start"` |

**Porozumění struktuře uživatelského rozhraní:**
- **Uspořádává** obsah logicky odshora dolů
- **Přiřazuje** prvkům jedinečná ID, aby na ně mohl JavaScript odkazovat
- **Zajišťuje** přehlednou vizuální hierarchii pro lepší uživatelský zážitek
- **Obsahuje** sémantické prvky HTML pro přístupnost

Každý z těchto prvků bude potřebovat ID, abychom s ním mohli pracovat v JavaScriptu. Přidáme také odkazy na soubory CSS a JavaScript, které vytvoříme.

Vytvořte nový soubor s názvem `index.html`. Přidejte následující HTML:

```html
<!-- inside index.html -->
<html>
<head>
  <title>Typing game</title>
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <h1>Typing game!</h1>
  <p>Practice your typing skills with a quote from Sherlock Holmes. Click **start** to begin!</p>
  <p id="quote"></p> <!-- This will display our quote -->
  <p id="message"></p> <!-- This will display any status messages -->
  <div>
    <input type="text" aria-label="current word" id="typed-value" /> <!-- The textbox for typing -->
    <button type="button" id="start">Start</button> <!-- To start the game -->
  </div>
  <script src="index.js"></script>
</body>
</html>
```

**Co tato struktura HTML zajišťuje:**
- **Propojuje** šablonu stylů CSS v `<head>`
- **Vytváří** přehledný nadpis a pokyny pro uživatele
- **Připravuje** zástupné odstavce s konkrétními ID pro dynamický obsah
- **Obsahuje** vstupní pole s atributy pro přístupnost
- **Poskytuje** tlačítko Start pro spuštění hry
- **Načítá** soubor JavaScriptu na konci pro optimální výkon

### Spuštění aplikace

Časté testování aplikace během vývoje vám pomůže včas odhalit problémy a sledovat svůj pokrok v reálném čase. Live Server je neocenitelný nástroj, který automaticky obnoví prohlížeč pokaždé, když uložíte změny, a výrazně tak zefektivní vývoj.

Vždy je nejlepší vyvíjet postupně a průběžně sledovat, jak vše vypadá. Spusťme naši aplikaci. Pro Visual Studio Code existuje skvělé rozšíření s názvem [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon), které bude vaši aplikaci hostovat místně a obnoví prohlížeč pokaždé, když uložíte změny.

**Nainstalujte [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer&WT.mc_id=academic-77807-sagibbon) kliknutím na odkaz a poté na tlačítko Install:**

**Co se děje během instalace:**
- **Vyzve** váš prohlížeč k otevření Visual Studio Code
- **Provede** vás instalací rozšíření
- **Může být potřeba** restartovat Visual Studio Code, aby se instalace dokončila

**Po instalaci otevřete ve Visual Studio Code paletu příkazů stisknutím Ctrl-Shift-P (nebo Cmd-Shift-P):**

**Co umí paleta příkazů:**
- **Poskytuje** rychlý přístup ke všem příkazům VS Code
- **Vyhledává** příkazy během psaní
- **Nabízí** klávesové zkratky pro rychlejší vývoj

**Napište „Live Server: Open with Live Server“:**

**Co Live Server dělá:**
- **Spustí** místní vývojový server pro váš projekt
- **Automaticky** obnoví prohlížeč, když uložíte soubory
- **Zpřístupní** vaše soubory na místní URL adrese (obvykle `localhost:5500`)

**Otevřete prohlížeč a přejděte na URL adresu zobrazenou aplikací Live Server (obvykle `http://localhost:5500`):**

Teď byste měli vidět vytvořenou stránku! Pojďme přidat nějaké funkce.

## Přidání CSS

Teď se postaráme o to, aby vše dobře vypadalo! Vizuální zpětná vazba je pro uživatelská rozhraní zásadní už od počátků výpočetní techniky. V 80. letech 20. století výzkumníci zjistili, že okamžitá vizuální zpětná vazba výrazně zlepšuje výkon uživatelů a snižuje počet chyb. A přesně to vytvoříme.

Naše hra musí jasně ukazovat, co se děje. Hráči by měli okamžitě poznat, které slovo mají napsat, a pokud udělají chybu, měli by ji hned vidět. Vytvořme jednoduchý, ale účinný styl:

Vytvořte nový soubor s názvem `index.css` a přidejte následující zápis.

```css
/* inside index.css */
.highlight {
  background-color: yellow;
}

.error {
  background-color: lightcoral;
  border: red;
}
```

**Porozumění těmto třídám CSS:**
- **Zvýrazní** aktuální slovo žlutým pozadím, aby uživatele jasně navedlo
- **Signalizuje** chyby při psaní světle korálovou barvou pozadí
- **Poskytuje** okamžitou zpětnou vazbu, aniž by narušilo uživatelovo psaní
- **Používá** kontrastní barvy pro přístupnost a jasnou vizuální komunikaci

✅ Pokud jde o CSS, můžete si stránku rozvrhnout, jak chcete. Věnujte chvíli tomu, aby stránka vypadala lépe:

- Vyberte jiné písmo
- Obarvěte nadpisy
- Změňte velikost prvků

## JavaScript

A teď to začne být zajímavé! 🎉 Máme strukturu HTML i styly CSS, ale naše hra je zatím jako krásné auto bez motoru. Tím motorem bude JavaScript – díky němu vše skutečně funguje a reaguje na akce hráčů.

Právě teď uvidíte, jak vaše tvorba ožije. Vše si projdeme krok za krokem, aby vás nic nezaskočilo:

| Krok | Účel | Co se naučíte |
|------|---------|------------------|
| [Vytvoření konstant](#add-the-constants) | Příprava citátů a odkazů na DOM | Práce s proměnnými a výběr prvků DOM |
| [Posluchač události pro spuštění hry](#add-start-logic) | Zpracování inicializace hry | Práce s událostmi a aktualizace uživatelského rozhraní |
| [Posluchač události pro psaní](#add-typing-logic) | Zpracování vstupu uživatele v reálném čase | Ověřování vstupu a dynamická zpětná vazba |

**Tento strukturovaný postup vám pomůže:**
- **Uspořádat** kód do logických, přehledných částí
- **Postupně přidávat** funkce, aby se chyby snáze hledaly
- **Porozumět** tomu, jak jednotlivé části aplikace spolupracují
- **Vytvářet** znovupoužitelné postupy pro budoucí projekty

Nejdříve ale vytvořte nový soubor s názvem `index.js`.

### Přidání konstant

Než se pustíme do akce, připravme si všechny potřebné prostředky! Stejně jako řídicí středisko NASA před startem připravuje všechny monitorovací systémy, i nám se bude pracovat mnohem snadněji, když budeme mít vše nachystané. Ušetříme si pozdější hledání a předejdeme překlepům.

Nejprve si připravíme toto:

| Typ dat | Účel | Příklad |
|-----------|---------|--------|
| Pole citátů | Ukládá všechny možné citáty pro hru | `['Quote 1', 'Quote 2', ...]` |
| Pole slov | Rozděluje aktuální citát na jednotlivá slova | `['When', 'you', 'have', ...]` |
| Index slova | Sleduje, které slovo hráč právě píše | `0, 1, 2, 3...` |
| Čas začátku | Počítá uplynulý čas pro vyhodnocení | `Date.now()` |

**Budeme také potřebovat reference na prvky uživatelského rozhraní:**
| Prvek | ID | Účel |
|---------|----|---------|
| Textové pole | `typed-value` | Místo, kam hráči píšou |
| Zobrazení citátu | `quote` | Zobrazuje citát, který se má napsat |
| Oblast zpráv | `message` | Zobrazuje aktualizace stavu |

```javascript
// inside index.js
// all of our quotes
const quotes = [
    'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    'There is nothing more deceptive than an obvious fact.',
    'I ought to know by this time that when a fact appears to be opposed to a long train of deductions it invariably proves to be capable of bearing some other interpretation.',
    'I never make exceptions. An exception disproves the rule.',
    'What one man can invent another can discover.',
    'Nothing clears up a case so much as stating it to another person.',
    'Education never ends, Watson. It is a series of lessons, with the greatest for the last.',
];
// store the list of words and the index of the word the player is currently typing
let words = [];
let wordIndex = 0;
// the starting time
let startTime = Date.now();
// page elements
const quoteElement = document.getElementById('quote');
const messageElement = document.getElementById('message');
const typedValueElement = document.getElementById('typed-value');
```

**Pojďme si rozebrat, co tento nastavovací kód dělá:**
- **Ukládá** pole citátů Sherlocka Holmese pomocí `const`, protože se citáty nebudou měnit
- **Inicializuje** sledovací proměnné pomocí `let`, protože se tyto hodnoty budou během hry aktualizovat
- **Získává** reference na prvky DOM pomocí `document.getElementById()`, aby k nim bylo možné efektivně přistupovat
- **Připravuje** základ pro všechny herní funkce pomocí jasných a výstižných názvů proměnných
- **Logicky uspořádává** související data a prvky, aby se kód snadněji udržoval

✅ Klidně přidejte do své hry další citáty

> 💡 **Tip pro profesionály**: K prvkům můžeme v kódu kdykoli přistupovat pomocí `document.getElementById()`. Protože na tyto prvky budeme pravidelně odkazovat, vyhneme se překlepům v řetězcových literálech tím, že použijeme konstanty. Frameworky jako [Vue.js](https://vuejs.org/) nebo [React](https://reactjs.org/) vám mohou pomoci lépe spravovat centralizaci kódu.
>
**Tady je důvod, proč tento přístup funguje tak dobře:**
- **Předchází** pravopisným chybám při opakovaném odkazování na prvky
- **Zlepšuje** čitelnost kódu pomocí výstižných názvů konstant
- **Umožňuje** lepší podporu IDE díky automatickému doplňování a kontrole chyb
- **Usnadňuje** refaktoring, pokud se později změní ID prvků

Věnujte chvíli zhlédnutí videa o používání `const`, `let` a `var`

[![Typy proměnných](https://img.youtube.com/vi/JNIXfGiDWM8/0.jpg)](https://youtube.com/watch?v=JNIXfGiDWM8 "Typy proměnných")

> 🎥 Kliknutím na obrázek výše otevřete video o proměnných.

### Přidejte logiku spuštění

Tady do sebe všechno zapadne! 🚀 Chystáte se napsat svůj první skutečný posluchač událostí a je docela uspokojivé sledovat, jak váš kód reaguje na kliknutí na tlačítko.

Představte si to: někde tam venku hráč klikne na tlačítko „Start“ a váš kód na něj musí být připravený. Netušíme, kdy na něj klikne – může to být hned, nebo až poté, co si dá kávu – ale jakmile to udělá, vaše hra ožije.

Když uživatel klikne na `start`, musíme vybrat citát, nastavit uživatelské rozhraní a připravit sledování aktuálního slova a času. Níže je JavaScript, který budete potřebovat přidat; rozebereme ho hned po bloku skriptu.

```javascript
// at the end of index.js
document.getElementById('start').addEventListener('click', () => {
  // get a quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];
  // Put the quote into an array of words
  words = quote.split(' ');
  // reset the word index for tracking
  wordIndex = 0;

  // UI updates
  // Create an array of span elements so we can set a class
  const spanWords = words.map(function(word) { return `<span>${word} </span>`});
  // Convert into string and set as innerHTML on quote display
  quoteElement.innerHTML = spanWords.join('');
  // Highlight the first word
  quoteElement.childNodes[0].className = 'highlight';
  // Clear any prior messages
  messageElement.innerText = '';

  // Setup the textbox
  // Clear the textbox
  typedValueElement.value = '';
  // set focus
  typedValueElement.focus();
  // set the event handler

  // Start the timer
  startTime = new Date().getTime();
});
```

**Rozdělme si kód na logické části:**

**📊 Nastavení sledování slov:**
- **Vybírá** náhodný citát pomocí `Math.floor()` a `Math.random()`, aby hra byla rozmanitá
- **Převádí** citát na pole jednotlivých slov pomocí `split(' ')`
- **Nastavuje** `wordIndex` na 0, protože hráči začínají prvním slovem
- **Připravuje** stav hry pro nové kolo

**🎨 Nastavení a zobrazení uživatelského rozhraní:**
- **Vytváří** pole prvků `<span>` a každé slovo obaluje zvlášť pro individuální stylování
- **Spojuje** prvky span do jednoho řetězce, aby bylo možné efektivně aktualizovat DOM
- **Zvýrazňuje** první slovo přidáním CSS třídy `highlight`
- **Maže** všechny předchozí zprávy hry, aby začínala s čistým štítem

**⌨️ Příprava textového pole:**
- **Maže** veškerý existující text ve vstupním poli
- **Nastavuje fokus** na textové pole, aby hráči mohli hned začít psát
- **Připravuje** vstupní oblast pro novou herní relaci

**⏱️ Inicializace časovače:**
- **Zaznamenává** aktuální časové razítko pomocí `new Date().getTime()`
- **Umožňuje** přesný výpočet rychlosti psaní a času dokončení
- **Spouští** sledování výkonu během herní relace

### Přidejte logiku psaní

Tady se pustíme do samotného jádra naší hry! Nedělejte si starosti, pokud se vám toho zpočátku zdá hodně – projdeme každou část a na konci uvidíte, jak je to všechno logické.

To, co zde vytváříme, je docela propracované: pokaždé, když někdo napíše písmeno, náš kód zkontroluje, co napsal, poskytne mu zpětnou vazbu a rozhodne, co se má stát dál. Je to podobné tomu, jak rané textové editory, například WordStar v 70. letech, poskytovaly písařům zpětnou vazbu v reálném čase.

```javascript
// at the end of index.js
typedValueElement.addEventListener('input', () => {
  // Get the current word
  const currentWord = words[wordIndex];
  // get the current value
  const typedValue = typedValueElement.value;

  if (typedValue === currentWord && wordIndex === words.length - 1) {
    // end of sentence
    // Display success
    const elapsedTime = new Date().getTime() - startTime;
    const message = `CONGRATULATIONS! You finished in ${elapsedTime / 1000} seconds.`;
    messageElement.innerText = message;
  } else if (typedValue.endsWith(' ') && typedValue.trim() === currentWord) {
    // end of word
    // clear the typedValueElement for the new word
    typedValueElement.value = '';
    // move to the next word
    wordIndex++;
    // reset the class name for all elements in quote
    for (const wordElement of quoteElement.childNodes) {
      wordElement.className = '';
    }
    // highlight the new word
    quoteElement.childNodes[wordIndex].className = 'highlight';
  } else if (currentWord.startsWith(typedValue)) {
    // currently correct
    // highlight the next word
    typedValueElement.className = '';
  } else {
    // error state
    typedValueElement.className = 'error';
  }
});
```

**Jak funguje tok logiky psaní:**

Tato funkce používá postup od konkrétnějších podmínek k obecnějším a postupně je kontroluje. Pojďme si rozebrat jednotlivé scénáře:

```mermaid
flowchart TD
    A[Player types character] --> B[Get current word and typed value]
    B --> C{Quote complete?}
    C -->|Yes| D[Show completion message with time]
    C -->|No| E{Word complete with space?}
    E -->|Yes| F[Clear input, move to next word, update highlight]
    E -->|No| G{Typing correctly so far?}
    G -->|Yes| H[Remove error styling]
    G -->|No| I[Show error styling]
```

**🏁 Dokončení citátu (scénář 1):**
- **Kontroluje**, zda zadaná hodnota odpovídá aktuálnímu slovu A ZÁROVEŇ zda jsme u posledního slova
- **Počítá** uplynulý čas odečtením času začátku od aktuálního času
- **Převádí** milisekundy na sekundy dělením 1 000
- **Zobrazuje** blahopřejnou zprávu s časem dokončení

**✅ Dokončení slova (scénář 2):**
- **Rozpoznává** dokončení slova, když vstup končí mezerou
- **Ověřuje**, že oříznutý vstup přesně odpovídá aktuálnímu slovu
- **Maže** vstupní pole pro další slovo
- **Přechází** na další slovo zvýšením hodnoty `wordIndex`
- **Aktualizuje** vizuální zvýraznění odebráním všech tříd a zvýrazněním nového slova

**📝 Probíhá psaní (scénář 3):**
- **Ověřuje**, zda aktuální slovo začíná tím, co bylo dosud napsáno
- **Odstraňuje** veškeré chybové stylování, aby bylo vidět, že je vstup správný
- **Umožňuje** pokračovat v psaní bez přerušení

**❌ Chybový stav (scénář 4):**
- **Nastává**, když se zadaný text neshoduje se začátkem očekávaného slova
- **Používá** CSS třídu pro chybu, která okamžitě poskytuje vizuální zpětnou vazbu
- **Pomáhá** hráčům rychle rozpoznat a opravit chyby

## Otestujte svou aplikaci

Podívejte se, čeho jste dosáhli! 🎉 Právě jste od základu vytvořili skutečnou, fungující hru na psaní pomocí programování řízeného událostmi. Chvíli to oceňte – to není žádná maličkost!

Teď přichází fáze testování! Bude hra fungovat podle očekávání? Neuniklo nám něco? Jde o to, že pokud něco hned napoprvé nefunguje dokonale, je to úplně normální. I zkušení vývojáři ve svém kódu pravidelně nacházejí chyby. To všechno patří k vývojovému procesu!

Klikněte na `start` a začněte psát! Výsledek by měl vypadat trochu jako animace, kterou jsme viděli předtím.

![Animace průběhu hry](../../../../4-typing-game/images/demo.gif)

**Co v aplikaci otestovat:**
- **Ověřte**, že kliknutí na Start zobrazí náhodný citát
- **Potvrďte**, že se při psaní správně zvýrazňuje aktuální slovo
- **Zkontrolujte**, že se při chybném psaní zobrazí chybové stylování
- **Ověřte**, že se po dokončení slov zvýraznění správně posune
- **Otestujte**, že se po dokončení citátu zobrazí zpráva o dokončení s časem

**Běžné tipy pro ladění:**
- **Zkontrolujte** chyby JavaScriptu v konzoli prohlížeče (F12)
- **Ověřte**, že se všechny názvy souborů přesně shodují (rozlišují se malá a velká písmena)
- **Ujistěte se**, že Live Server běží a správně obnovuje stránku
- **Otestujte** různé citáty a ověřte, že náhodný výběr funguje

---

## Výzva GitHub Copilot Agent 🎮

Pomocí režimu Agent splňte následující výzvu:

**Popis:** Rozšiřte hru na psaní o systém obtížnosti, který upravuje hru podle výkonu hráče. Tato výzva vám pomůže procvičit pokročilé zpracování událostí, analýzu dat a dynamické aktualizace uživatelského rozhraní.

**Zadání:** Vytvořte systém úpravy obtížnosti hry na psaní, který:
1. Sleduje rychlost psaní hráče (počet slov za minutu) a procentuální přesnost
2. Automaticky přepíná mezi třemi úrovněmi obtížnosti: Easy (jednoduché citáty), Medium (aktuální citáty), Hard (složité citáty s interpunkcí)
3. Zobrazuje aktuální úroveň obtížnosti a statistiky hráče v uživatelském rozhraní
4. Implementuje počítadlo sérií, které zvýší obtížnost po 3 po sobě jdoucích dobrých výsledcích
5. Přidává vizuální zpětnou vazbu (barvy, animace), která signalizuje změny obtížnosti

Přidejte potřebné prvky HTML, styly CSS a funkce JavaScriptu pro implementaci této funkce. Zahrňte řádné ošetření chyb a zajistěte, aby hra zůstala přístupná díky vhodným popiskům ARIA.

Více informací o [režimu Agent](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Jste připraveni posunout svou hru na psaní na další úroveň? Vyzkoušejte implementovat tyto pokročilé funkce a prohloubit tak své znalosti zpracování událostí a manipulace s DOM:

**Přidejte další funkce:**

| Funkce | Popis | Dovednosti, které si procvičíte |
|---------|-------------|------------------------|
| **Ovládání vstupu** | Po dokončení zakažte posluchač události `input` a po kliknutí na tlačítko jej znovu povolte | Správa událostí a řízení stavu |
| **Správa stavu uživatelského rozhraní** | Po dokončení citátu hráčem zakažte textové pole | Manipulace s vlastnostmi DOM |
| **Modální dialog** | Zobrazte modální dialogové okno se zprávou o úspěchu | Pokročilé vzory uživatelského rozhraní a přístupnost |
| **Systém nejlepších výsledků** | Ukládejte nejlepší výsledky pomocí `localStorage` | Rozhraní pro ukládání dat v prohlížeči a jejich trvalé uchování |

**Tipy k implementaci:**
- **Prozkoumejte** `localStorage.setItem()` a `localStorage.getItem()` pro trvalé ukládání dat
- **Procvičte si** dynamické přidávání a odebírání posluchačů událostí
- **Prozkoumejte** prvky dialogu HTML nebo vzory modálních oken v CSS
- **Zvažte** přístupnost při zakazování a povolování ovládacích prvků formuláře

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/22)

---

## 🚀 Časová osa vašeho mistrovství ve hře na psaní

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Otestujte svou hru na psaní s různými citáty a ověřte, že funguje hladce
- [ ] Experimentujte se styly CSS – zkuste změnit barvy zvýraznění a chyb
- [ ] Otevřete vývojářské nástroje prohlížeče (F12) a při hraní sledujte konzoli
- [ ] Vyzvěte se a zkuste dokončit citát co nejrychleji

### ⏰ **Co můžete zvládnout během této hodiny**
- [ ] Přidejte do pole další citáty (třeba z oblíbených knih nebo filmů)
- [ ] Implementujte systém nejlepších výsledků v localStorage z části s výzvou
- [ ] Vytvořte kalkulačku počtu slov za minutu, která se zobrazí po každé hře
- [ ] Přidejte zvukové efekty pro správné psaní, chyby a dokončení

### 📅 **Vaše týdenní dobrodružství**
- [ ] Vytvořte verzi pro více hráčů, ve které mohou přátelé soupeřit vedle sebe
- [ ] Vytvořte různé úrovně obtížnosti s různě složitými citáty
- [ ] Přidejte ukazatel průběhu, který zobrazuje, jaká část citátu je dokončena
- [ ] Implementujte uživatelské účty se sledováním osobních statistik
- [ ] Navrhněte vlastní motivy a umožněte uživatelům vybrat si preferovaný styl

### 🗓️ **Vaše měsíční proměna**
- [ ] Vytvořte kurz psaní s lekcemi, které postupně učí správné umístění prstů
- [ ] Vytvořte analytiku, která ukáže, která písmena nebo slova způsobují nejvíce chyb
- [ ] Přidejte podporu různých jazyků a rozložení klávesnice
- [ ] Propojte aplikaci se vzdělávacími rozhraními API a načítejte citáty z literárních databází
- [ ] Zveřejněte vylepšenou hru na psaní, aby ji mohli používat a užívat si ji i ostatní

### 🎯 **Závěrečné zamyšlení**

**Než budete pokračovat, na chvíli se zastavte a oslavte svůj úspěch:**
- Který okamžik při vytváření hry vám přinesl největší uspokojení?
- Jaký máte nyní pocit z programování řízeného událostmi ve srovnání s tím, když jste začínali?
- Jakou funkci byste chtěli přidat, aby byla tato hra jedinečně vaše?
- Jak byste mohli uplatnit znalosti zpracování událostí v jiných projektech?

```mermaid
journey
    title Your Event Programming Confidence Journey
    section Today
      Understanding Events: 3: You
      Building UI: 4: You
      Writing Event Listeners: 5: You
    section This Week
      Adding Features: 4: You
      Debugging Issues: 5: You
      Enhancing UX: 4: You
    section Next Month
      Building Complex Apps: 5: You
      Teaching Others: 5: You
      Creating Frameworks: 5: You
```

> 🌟 **Pamatujte**: Právě jste zvládli jeden ze základních konceptů, na kterých fungují všechny interaktivní webové stránky a aplikace. Programování řízené událostmi oživuje web a umožňuje mu reagovat. Kdykoli uvidíte rozbalovací nabídku, formulář, který ověřuje zadávaný text, nebo hru reagující na vaše kliknutí, už budete znát kouzlo, které za tím stojí. Neučíte se jen programovat – učíte se vytvářet zážitky, které působí intuitivně a poutavě! 🎉

---

## Opakování a samostudium

Přečtěte si o [všech událostech, které má vývojář k dispozici](https://developer.mozilla.org/docs/Web/Events) prostřednictvím webového prohlížeče, a zamyslete se nad situacemi, ve kterých byste každou z nich použili.

## Zadání

[Vytvořte novou hru s klávesnicí](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->