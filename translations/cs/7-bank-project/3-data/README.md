# Vytvoření bankovní aplikace, část 3: Metody načítání a používání dat

Zamyslete se nad počítačem Enterprise ze Star Treku – když kapitán Picard požádá o stav lodi, informace se objeví okamžitě, aniž by se celé rozhraní vypnulo a znovu sestavilo. Právě takový plynulý tok informací zde vytváříme pomocí dynamického načítání dat.

Vaše bankovní aplikace je teď jako tištěné noviny – informativní, ale statické. Proměníme ji v něco podobnějšího řídicímu středisku NASA, kde data neustále proudí a aktualizují se v reálném čase, aniž by narušovala pracovní postup uživatele.

Naučíte se asynchronně komunikovat se servery, pracovat s daty, která přicházejí v různou dobu, a převádět nezpracované informace na něco smysluplného pro uživatele. To je rozdíl mezi ukázkou a softwarem připraveným pro produkční nasazení.

## ⚡ Co zvládnete během následujících 5 minut

**Rychlá cesta pro zaneprázdněné vývojáře**

```mermaid
flowchart LR
    A[⚡ 5 minutes] --> B[Set up API server]
    B --> C[Test fetch with curl]
    C --> D[Create login function]
    D --> E[See data in action]
```

- **Minuta 1–2**: Spusťte server API (`cd api && npm start`) a otestujte připojení
- **Minuta 3**: Vytvořte základní funkci `getAccount()` pomocí fetch
- **Minuta 4**: Propojte přihlašovací formulář pomocí `action="javascript:login()"`
- **Minuta 5**: Otestujte přihlášení a sledujte, jak se v konzoli zobrazují údaje o účtu

**Příkazy pro rychlý test**:
```bash
# Verify API is running
curl http://localhost:5000/api

# Test account data fetch
curl http://localhost:5000/api/accounts/test
```

**Proč na tom záleží**: Během 5 minut uvidíte kouzlo asynchronního načítání dat, které pohání každou moderní webovou aplikaci. To je základ, díky kterému aplikace působí rychle a živě.

## 🗺️ Vaše vzdělávací cesta světem webových aplikací založených na datech

```mermaid
journey
    title From Static Pages to Dynamic Applications
    section Understanding the Evolution
      Traditional page reloads: 3: You
      Discover AJAX/SPA benefits: 5: You
      Master Fetch API patterns: 7: You
    section Building Authentication
      Create login functions: 4: You
      Handle async operations: 6: You
      Manage user sessions: 8: You
    section Dynamic UI Updates
      Learn DOM manipulation: 5: You
      Build transaction displays: 7: You
      Create responsive dashboards: 9: You
    section Professional Patterns
      Template-based rendering: 6: You
      Error handling strategies: 7: You
      Performance optimization: 8: You
```

**Cíl vaší cesty**: Na konci této lekce pochopíte, jak moderní webové aplikace dynamicky načítají, zpracovávají a zobrazují data a vytvářejí tak plynulé uživatelské prostředí, které očekáváme od profesionálních aplikací.

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/45)

### Předpoklady

Než se pustíte do načítání dat, ujistěte se, že máte připravené následující součásti:

- **Předchozí lekce**: Dokončete [Přihlašovací a registrační formulář](../2-forms/README.md) – navážeme na něj
- **Místní server**: Nainstalujte [Node.js](https://nodejs.org) a [spusťte server API](../api/README.md), který poskytne údaje o účtu
- **Připojení k API**: Otestujte připojení k serveru tímto příkazem:

```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

Tento rychlý test ověří, že všechny součásti správně komunikují:
- Ověří, že Node.js ve vašem systému správně běží
- Potvrdí, že je server API aktivní a odpovídá
- Ověří, že se vaše aplikace dokáže připojit k serveru (jako když před misí kontrolujete rádiové spojení)

## 🧠 Přehled ekosystému správy dat

```mermaid
mindmap
  root((Data Management))
    Authentication Flow
      Login Process
        Form Validation
        Credential Verification
        Session Management
      User State
        Global Account Object
        Navigation Guards
        Error Handling
    API Communication
      Fetch Patterns
        GET Requests
        POST Requests
        Error Responses
      Data Formats
        JSON Processing
        URL Encoding
        Response Parsing
    Dynamic UI Updates
      DOM Manipulation
        Safe Text Updates
        Element Creation
        Template Cloning
      User Experience
        Real-time Updates
        Error Messages
        Loading States
    Security Considerations
      XSS Prevention
        textContent Usage
        Input Sanitization
        Safe HTML Creation
      CORS Handling
        Cross-Origin Requests
        Header Configuration
        Development Setup
```

**Základní princip**: Moderní webové aplikace jsou systémy pro orchestraci dat – koordinují uživatelská rozhraní, serverová API a modely zabezpečení prohlížeče, aby vytvářely plynulé a pohotové prostředí.

---

## Porozumění načítání dat v moderních webových aplikacích

Způsob, jakým webové aplikace pracují s daty, se za poslední dvě desetiletí dramaticky změnil. Pochopení tohoto vývoje vám pomůže ocenit, proč jsou moderní techniky, jako AJAX a Fetch API, tak mocné a proč se staly nezbytnými nástroji pro webové vývojáře.

Podívejme se, jak fungovaly tradiční webové stránky ve srovnání s dynamickými a pohotovými aplikacemi, které vytváříme dnes.

### Tradiční více stránkové aplikace (MPA)

V počátcích webu bylo každé kliknutí jako přepnutí kanálu na staré televizi – obrazovka zhasla a pak se pomalu naladila na nový obsah. Taková byla realita raných webových aplikací, kde každá interakce znamenala kompletní přestavbu celé stránky od začátku.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Server
    
    User->>Browser: Clicks link or submits form
    Browser->>Server: Requests new HTML page
    Note over Browser: Page goes blank
    Server->>Browser: Returns complete HTML page
    Browser->>User: Displays new page (flash/reload)
```

![Průběh aktualizace ve více stránkové aplikaci](../../../../translated_images/cs/mpa.7f7375a1a2d4aa77.webp)

**Proč tento přístup působil neohrabaně:**
- Každé kliknutí znamenalo kompletní přestavbu celé stránky od začátku
- Uživatelům neustále přerušovaly tok myšlenek otravné záblesky při načítání stránky
- Vaše internetové připojení se nadměrně namáhalo opakovaným stahováním stejné hlavičky a patičky
- Používání aplikací připomínalo spíš proklikávání kartotékou než práci se softwarem

### Moderní jednostránkové aplikace (SPA)

AJAX (Asynchronous JavaScript and XML) toto paradigma zcela změnil. Podobně jako modulární konstrukce Mezinárodní vesmírné stanice, kde astronauti mohou vyměňovat jednotlivé komponenty bez přestavby celé konstrukce, nám AJAX umožňuje aktualizovat konkrétní části webové stránky, aniž bychom museli znovu načítat všechno. Navzdory tomu, že název zmiňuje XML, dnes většinou používáme JSON, ale základní princip zůstává stejný: aktualizovat pouze to, co se musí změnit.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JavaScript
    participant Server
    
    User->>Browser: Interacts with page
    Browser->>JavaScript: Triggers event handler
    JavaScript->>Server: Fetches only needed data
    Server->>JavaScript: Returns JSON data
    JavaScript->>Browser: Updates specific page elements
    Browser->>User: Shows updated content (no reload)
```

![Průběh aktualizace v jednostránkové aplikaci](../../../../translated_images/cs/spa.268ec73b41f992c2.webp)

**Proč jsou SPA mnohem příjemnější:**
- Aktualizují se pouze části, které se skutečně změnily (chytré, že?)
- Žádná další nepříjemná přerušení – uživatelé mohou plynule pokračovat
- Méně dat přenášených přes síť znamená rychlejší načítání
- Všechno působí svižně a pohotově, jako aplikace ve vašem telefonu

### Vývoj směrem k modernímu Fetch API

Moderní prohlížeče nabízejí [API `Fetch`](https://developer.mozilla.org/docs/Web/API/Fetch_API), které nahrazuje starší [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest). Fetch API používá přísliby, díky nimž je asynchronní kód přehlednější, a přirozeně pracuje s JSONem – podobně jako rozdíl mezi používáním telegrafu a e-mailu.

| Vlastnost | XMLHttpRequest | Fetch API |
|---------|----------------|----------|
| **Syntaxe** | Složitá, založená na callback funkcích | Přehledná, založená na příslibech |
| **Zpracování JSON** | Vyžaduje ruční parsování | Vestavěná metoda `.json()` |
| **Zpracování chyb** | Omezené informace o chybách | Podrobné informace o chybách |
| **Podpora moderních prohlížečů** | Zpětná kompatibilita | Přísliby ES6+ a async/await |

> 💡 **Kompatibilita s prohlížeči**: Dobrá zpráva – Fetch API funguje ve všech moderních prohlížečích! Pokud vás zajímají konkrétní verze, [caniuse.com](https://caniuse.com/fetch) nabízí kompletní přehled kompatibility.
> 
**Shrnutí:**
- Skvěle funguje v Chrome, Firefoxu, Safari a Edge (prakticky všude, kde jsou vaši uživatelé)
- Pomoc potřebuje jen Internet Explorer (a upřímně, je načase dát IE sbohem)
- Skvěle vás připraví na elegantní vzory async/await, které použijeme později

### Implementace přihlašování uživatelů a načítání dat

Teď implementujeme přihlašovací systém, který promění vaši bankovní aplikaci ze statického zobrazení ve funkční aplikaci. Podobně jako ověřovací protokoly používané v zabezpečených vojenských zařízeních ověříme přihlašovací údaje uživatele a poté mu zpřístupníme jeho konkrétní data.

Budeme postupovat po krocích: začneme základním ověřováním a pak přidáme možnosti načítání dat.

#### Krok 1: Vytvoření základu přihlašovací funkce

Otevřete soubor `app.js` a přidejte novou funkci `login`. Ta bude zajišťovat proces ověření uživatele:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
}
```

**Pojďme si to rozebrat:**
- Klíčové slovo `async`? Říká JavaScriptu: „Hej, tahle funkce možná bude muset na něco počkat.“
- Načteme formulář ze stránky (nic složitého, prostě ho vyhledáme podle ID)
- Pak získáme uživatelské jméno, které uživatel zadal
- Tady je šikovný trik: ke každému vstupu formuláře se dostanete pomocí jeho atributu `name` – nemusíte navíc volat getElementById!

> 💡 **Způsob přístupu k formuláři**: Ke každému ovládacímu prvku formuláře lze přistupovat pomocí jeho názvu (nastaveného v HTML atributem `name`) jako k vlastnosti prvku formuláře. Jde o přehledný a čitelný způsob získávání dat z formuláře.

#### Krok 2: Vytvoření funkce pro načítání údajů o účtu

Dále vytvoříme samostatnou funkci pro načtení údajů o účtu ze serveru. Vychází ze stejného vzoru jako vaše registrační funkce, ale zaměřuje se na získávání dat:

```javascript
async function getAccount(user) {
  try {
    const response = await fetch('//localhost:5000/api/accounts/' + encodeURIComponent(user));
    return await response.json();
  } catch (error) {
    return { error: error.message || 'Unknown error' };
  }
}
```

**Tento kód dělá následující:**
- **Používá** moderní API `fetch` k asynchronnímu požadavku na data
- **Vytváří** URL požadavku GET s parametrem uživatelského jména
- **Používá** `encodeURIComponent()` k bezpečnému zpracování speciálních znaků v URL
- **Převádí** odpověď do formátu JSON pro snadnou manipulaci s daty
- **Zpracovává** chyby elegantně tím, že místo pádu vrací objekt s chybou

> ⚠️ **Bezpečnostní poznámka**: Funkce `encodeURIComponent()` zpracovává speciální znaky v URL. Podobně jako systémy kódování používané v námořní komunikaci zajišťuje, že zpráva dorazí přesně tak, jak byla zamýšlena, a zabraňuje nesprávnému výkladu znaků jako „#“ nebo „&“.
> 
**Proč na tom záleží:**
- Zabraňuje tomu, aby speciální znaky narušily URL
- Chrání před útoky, které manipulují s URL
- Zajišťuje, že server obdrží zamýšlená data
- Dodržuje zásady bezpečného programování

#### Porozumění požadavkům HTTP GET

Tohle vás možná překvapí: když použijete `fetch` bez dalších možností, automaticky vytvoří požadavek [`GET`](https://developer.mozilla.org/docs/Web/HTTP/Methods/GET). To je přesně to, co potřebujeme – požádat server: „Hej, můžu se podívat na údaje o účtu tohoto uživatele?“

Představte si požadavky GET jako zdvořilou žádost o půjčení knihy z knihovny – žádáte o přístup k něčemu, co už existuje. Požadavky POST (které jsme použili při registraci) jsou spíš jako odevzdání nové knihy, která se má přidat do sbírky.

| Vlastnost | Požadavek GET | Požadavek POST |
|--------|-------------|-------------|
| **Účel** | Načíst existující data | Odeslat nová data na server |
| **Parametry** | V cestě URL nebo řetězci dotazu | V těle požadavku |
| **Ukládání do mezipaměti** | Prohlížeče je mohou ukládat do mezipaměti | Obvykle se neukládají do mezipaměti |
| **Zabezpečení** | Viditelné v URL a protokolech | Skryté v těle požadavku |

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    
    Note over B,S: GET Request (Data Retrieval)
    B->>S: GET /api/accounts/test
    S-->>B: 200 OK + Account Data
    
    Note over B,S: POST Request (Data Submission)
    B->>S: POST /api/accounts + New Account Data
    S-->>B: 201 Created + Confirmation
    
    Note over B,S: Error Handling
    B->>S: GET /api/accounts/nonexistent
    S-->>B: 404 Not Found + Error Message
```

#### Krok 3: Spojení všech částí

A teď ta příjemná část – propojení funkce pro načítání účtu s procesem přihlášení. Tady do sebe všechno zapadne:

```javascript
async function login() {
  const loginForm = document.getElementById('loginForm');
  const user = loginForm.user.value;
  const data = await getAccount(user);

  if (data.error) {
    return console.log('loginError', data.error);
  }

  account = data;
  navigate('/dashboard');
}
```

Tato funkce postupuje podle jasných kroků:
- Získá uživatelské jméno ze vstupu formuláře
- Požádá server o údaje o účtu uživatele
- Zpracuje případné chyby, ke kterým během procesu dojde
- Při úspěchu uloží údaje o účtu a přejde na řídicí panel

> 🎯 **Vzor Async/Await**: Protože `getAccount` je asynchronní funkce, použijeme klíčové slovo `await` k pozastavení vykonávání, dokud server neodpoví. Tím zabráníme tomu, aby kód pokračoval s nedefinovanými daty.

#### Krok 4: Vytvoření místa pro vaše data

Vaše aplikace potřebuje místo, kam si po načtení uloží informace o účtu. Představte si to jako krátkodobou paměť aplikace – místo, kde budou snadno dostupná data aktuálního uživatele. Přidejte tento řádek na začátek souboru `app.js`:

```javascript
// This holds the current user's account data
let account = null;
```

**Proč to potřebujeme:**
- Umožní přístup k údajům o účtu odkudkoli v aplikaci
- Počáteční hodnota `null` znamená „zatím není nikdo přihlášen“
- Aktualizuje se, když se někdo úspěšně přihlásí nebo zaregistruje
- Funguje jako jediný zdroj pravdy – nevznikají pochybnosti o tom, kdo je přihlášen

#### Krok 5: Propojení formuláře

Teď propojíme vaši novou přihlašovací funkci s HTML formulářem. Upravte značku formuláře takto:

```html
<form id="loginForm" action="javascript:login()">
  <!-- Your existing form inputs -->
</form>
```

**Co tato drobná změna udělá:**
- Zabrání výchozímu chování formuláře „znovu načíst celou stránku“
- Místo toho zavolá vaši vlastní funkci JavaScriptu
- Zachová plynulé fungování ve stylu jednostránkové aplikace
- Poskytne vám úplnou kontrolu nad tím, co se stane, když uživatelé kliknou na „Přihlásit se“

#### Krok 6: Vylepšení registrační funkce

Kvůli jednotnosti upravte funkci `register` tak, aby také ukládala údaje o účtu a přecházela na řídicí panel:

```javascript
// Add these lines at the end of your register function
account = result;
navigate('/dashboard');
```

**Toto vylepšení přináší:**
- **Plynulý** přechod od registrace k řídicímu panelu
- **Jednotné** uživatelské prostředí při přihlašování i registraci
- **Okamžitý** přístup k údajům o účtu po úspěšné registraci

#### Testování implementace

```mermaid
flowchart TD
    A[User enters credentials] --> B[Login function called]
    B --> C[Fetch account data from server]
    C --> D{Data received successfully?}
    D -->|Yes| E[Store account data globally]
    D -->|No| F[Display error message]
    E --> G[Navigate to dashboard]
    F --> H[User stays on login page]
```

**Čas vyzkoušet, jak to funguje:**
1. Vytvořte nový účet a ověřte, že všechno funguje
2. Zkuste se přihlásit pomocí stejných přihlašovacích údajů
3. Pokud se něco nezdá, podívejte se do konzole prohlížeče (F12)
4. Ověřte, že se po úspěšném přihlášení dostanete na řídicí panel

Pokud něco nefunguje, nepanikařte! Většinu problémů snadno vyřešíte, třeba opravou překlepu nebo spuštěním serveru API.

#### Krátká poznámka o kouzlu komunikace napříč doménami

Možná vás napadá: „Jak moje webová aplikace komunikuje se serverem API, když běží na různých portech?“ Skvělá otázka! To se dotýká něčeho, s čím se dříve či později setká každý webový vývojář.

> 🔒 **Zabezpečení komunikace napříč doménami**: Prohlížeče vynucují zásadu „stejného původu“, aby zabránily neoprávněné komunikaci mezi různými doménami. Podobně jako kontrolní stanoviště v Pentagonu ověřují, zda je komunikace povolená, než umožní přenos dat.
> 
**V našem nastavení:**
- Vaše webová aplikace běží na `localhost:3000` (vývojový server)
- Váš server API běží na `localhost:5000` (backendový server)
- Server API obsahuje [hlavičky CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS), které výslovně povolují komunikaci z vaší webové aplikace

Tato konfigurace odpovídá skutečnému vývoji, při kterém frontendové a backendové aplikace obvykle běží na samostatných serverech.

> 📚 **Další informace**: Prohlubte si znalosti o API a načítání dat v tomto komplexním [modulu Microsoft Learn o API](https://learn.microsoft.com/training/modules/use-apis-discover-museum-art/?WT.mc_id=academic-77807-sagibbon).

## Oživte svá data v HTML

Teď pomocí manipulace s DOM zobrazíme načtená data uživatelům. Podobně jako při vyvolávání fotografií v temné komoře převádíme neviditelná data do podoby, kterou uživatelé mohou vidět a se kterou mohou pracovat.

Manipulace s DOM je technika, která mění statické webové stránky na dynamické aplikace, jež aktualizují svůj obsah na základě interakcí uživatelů a odpovědí serveru.

### Výběr správného nástroje pro danou práci

Pokud jde o aktualizaci HTML pomocí JavaScriptu, máte několik možností. Představte si je jako různé nástroje v kufříku s nářadím – každý se hodí pro konkrétní úkoly:

| Metoda | K čemu se skvěle hodí | Kdy ji použít | Úroveň bezpečnosti |
|--------|---------------------|----------------|--------------|
| `textContent` | Bezpečné zobrazování uživatelských dat | Kdykoli zobrazujete text | ✅ Naprosto spolehlivé |
| `createElement()` + `append()` | Vytváření složitých rozvržení | Při vytváření nových sekcí/seznamů | ✅ Naprosto bezpečné |
| `innerHTML` | Nastavování obsahu HTML | ⚠️ Tomuto se raději vyhněte | ❌ Riskantní záležitost |

#### Bezpečný způsob zobrazování textu: textContent

Vlastnost [`textContent`](https://developer.mozilla.org/docs/Web/API/Node/textContent) je při zobrazování uživatelských dat vaším nejlepším pomocníkem. Je jako vyhazovač na vaší webové stránce – nic škodlivého se nedostane dovnitř:

```javascript
// The safe, reliable way to update text
const balanceElement = document.getElementById('balance');
balanceElement.textContent = account.balance;
```

**Výhody textContent:**
- Se vším zachází jako s prostým textem (zabraňuje spuštění skriptů)
- Automaticky vymaže stávající obsah
- Je efektivní při jednoduchých aktualizacích textu
- Poskytuje vestavěnou ochranu před škodlivým obsahem

#### Vytváření dynamických elementů HTML

U složitějšího obsahu zkombinujte [`document.createElement()`](https://developer.mozilla.org/docs/Web/API/Document/createElement) s metodou [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append):

```javascript
// Safe way to create new elements
const transactionItem = document.createElement('div');
transactionItem.className = 'transaction-item';
transactionItem.textContent = `${transaction.date}: ${transaction.description}`;
container.append(transactionItem);
```

**Jak tento přístup funguje:**
- **Vytváří** nové elementy DOM programově
- **Umožňuje** plnou kontrolu nad atributy a obsahem elementů
- **Umožňuje** vytvářet složité vnořené struktury elementů
- **Zachovává** bezpečnost oddělením struktury od obsahu

> ⚠️ **Bezpečnostní upozornění**: Přestože se [`innerHTML`](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) objevuje v mnoha návodech, může spustit vložené skripty. Podobně jako bezpečnostní protokoly v CERNu, které brání spuštění neoprávněného kódu, použití `textContent` a `createElement` nabízí bezpečnější alternativy.
> 
**Rizika používání innerHTML:**
- Spouští všechny značky `<script>` v uživatelských datech
- Je zranitelné vůči útokům vkládáním kódu
- Vytváří potenciální bezpečnostní zranitelnosti
- Bezpečnější alternativy, které používáme, poskytují srovnatelnou funkcionalitu

### Zpříjemnění chybových hlášení uživatelům

Chyby při přihlašování se nyní zobrazují pouze v konzoli prohlížeče, kterou uživatelé nevidí. Podobně jako se liší interní diagnostika pilota od informačního systému pro cestující, musíme důležité informace sdělovat vhodným kanálem.

Zobrazená chybová hlášení uživatelům okamžitě sdělí, co se pokazilo a jak postupovat dál.

#### Krok 1: Přidejte místo pro chybová hlášení

Nejprve umístíme chybová hlášení do vašeho HTML. Přidejte toto těsně před přihlašovací tlačítko, aby si toho uživatelé přirozeně všimli:

```html
<!-- This is where error messages will appear -->
<div id="loginError" role="alert"></div>
<button>Login</button>
```

**Co se zde děje:**
- Vytváříme prázdný kontejner, který zůstane neviditelný, dokud nebude potřeba
- Je umístěn tam, kam se uživatelé přirozeně podívají po kliknutí na tlačítko „Přihlásit se“
- Atribut `role="alert"` je příjemným doplňkem pro čtečky obrazovky – informuje asistenční technologie: „Pozor, tohle je důležité!“
- Jedinečný `id` poskytuje našemu JavaScriptu snadný cíl

#### Krok 2: Vytvořte užitečnou pomocnou funkci

Vytvoříme malou pomocnou funkci, která dokáže aktualizovat text libovolného elementu. Je to jedna z těch funkcí typu „napiš jednou, použij všude“, které vám ušetří čas:

```javascript
function updateElement(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
}
```

**Výhody funkce:**
- Jednoduché rozhraní, které vyžaduje pouze ID elementu a textový obsah
- Bezpečně vyhledává a aktualizuje elementy DOM
- Opakovaně použitelný vzor, který omezuje duplicitní kód
- Zachovává jednotné chování při aktualizaci v celé aplikaci

#### Krok 3: Zobrazte chyby tam, kde je uživatelé uvidí

Nahraďme skrytou zprávu v konzoli něčím, co uživatelé skutečně uvidí. Aktualizujte svou přihlašovací funkci:

```javascript
// Instead of just logging to console, show the user what's wrong
if (data.error) {
  return updateElement('loginError', data.error);
}
```

**Tato malá změna přináší velký rozdíl:**
- Chybová hlášení se zobrazí přímo tam, kam se uživatelé dívají
- Už žádné záhadné tiché chyby
- Uživatelé dostávají okamžitou zpětnou vazbu, podle které mohou jednat
- Vaše aplikace začne působit profesionálně a promyšleně

Když nyní vyzkoušíte neplatný účet, zobrazí se přímo na stránce užitečné chybové hlášení!

![Snímek obrazovky zobrazující chybové hlášení během přihlašování](../../../../translated_images/cs/login-error.416fe019b36a6327.webp)

#### Krok 4: Myslete na inkluzivitu a přístupnost

Na atributu `role="alert"`, který jsme přidali dříve, je něco skvělého – není tam jen na ozdobu! Tento drobný atribut vytváří takzvanou [živou oblast](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions), která okamžitě oznamuje změny uživatelům čteček obrazovky:

```html
<div id="loginError" role="alert"></div>
```

**Proč je to důležité:**
- Uživatelé čteček obrazovky uslyší chybové hlášení, jakmile se zobrazí
- Všichni dostávají stejné důležité informace bez ohledu na způsob navigace
- Je to jednoduchý způsob, jak zpřístupnit aplikaci více lidem
- Dáváte tím najevo, že vám záleží na vytváření inkluzivních prostředí

Právě takové drobnosti odlišují dobré vývojáře od skvělých!

### 🎯 Pedagogické zastavení: vzory pro ověřování totožnosti

**Zastavte se a zamyslete**: Právě jste implementovali kompletní proces ověřování totožnosti. Jde o základní vzor ve vývoji webových aplikací.

**Rychlé sebehodnocení**:
- Dokážete vysvětlit, proč pro volání API používáme async/await?
- Co by se stalo, kdybychom zapomněli funkci `encodeURIComponent()`?
- Jak naše ošetřování chyb zlepšuje uživatelskou zkušenost?

**Souvislost s praxí**: Vzory, které jste se zde naučili (asynchronní načítání dat, ošetřování chyb, zpětná vazba pro uživatele), se používají ve všech významných webových aplikacích, od sociálních sítí až po e-shopy. Získáváte dovednosti na úrovni profesionální praxe!

**Výzva k zamyšlení**: Jak byste mohli upravit tento systém ověřování totožnosti tak, aby podporoval více uživatelských rolí (zákazník, správce, pokladník)? Zamyslete se nad potřebnými změnami datové struktury a uživatelského rozhraní.

#### Krok 5: Použijte stejný vzor při registraci

Kvůli jednotnosti implementujte stejné ošetřování chyb i ve svém registračním formuláři:

1. **Přidejte** do HTML registrace element pro zobrazování chyb:
```html
<div id="registerError" role="alert"></div>
```

2. **Aktualizujte** svou registrační funkci tak, aby používala stejný vzor zobrazování chyb:
```javascript
if (data.error) {
  return updateElement('registerError', data.error);
}
```

**Výhody jednotného ošetřování chyb:**
- **Poskytuje** jednotnou uživatelskou zkušenost ve všech formulářích
- **Snižuje** kognitivní zátěž pomocí známých vzorů
- **Zjednodušuje** údržbu díky opakovaně použitelnému kódu
- **Zajišťuje** dodržování standardů přístupnosti v celé aplikaci

## Vytvoření dynamického řídicího panelu

Nyní proměníme váš statický řídicí panel v dynamické rozhraní, které zobrazuje skutečná data o účtu. Podobně jako se liší tištěný letový řád od aktuálních odletových tabulí na letištích přecházíme od statických informací k aktualizovanému zobrazení, které reaguje v reálném čase.

Pomocí technik manipulace s DOM, které jste se naučili, vytvoříme řídicí panel, který se automaticky aktualizuje podle aktuálních informací o účtu.

### Seznamte se se svými daty

Než začneme vytvářet, podívejme se, jaká data vám server posílá. Když se někdo úspěšně přihlásí, získáte k dispozici celou řadu užitečných informací:

```json
{
  "user": "test",
  "currency": "$",
  "description": "Test account",
  "balance": 75,
  "transactions": [
    { "id": "1", "date": "2020-10-01", "object": "Pocket money", "amount": 50 },
    { "id": "2", "date": "2020-10-03", "object": "Book", "amount": -10 },
    { "id": "3", "date": "2020-10-04", "object": "Sandwich", "amount": -5 }
  ]
}
```

**Tato datová struktura poskytuje:**
- **`user`**: Ideální pro přizpůsobení prostředí („Vítejte zpět, Sarah!“)
- **`currency`**: Zajišťuje správné zobrazování peněžních částek
- **`description`**: Přehledný název účtu
- **`balance`**: To nejdůležitější – aktuální zůstatek
- **`transactions`**: Úplnou historii transakcí se všemi podrobnostmi

Vše, co potřebujete k vytvoření profesionálně vypadajícího bankovního řídicího panelu!

```mermaid
flowchart TD
    A[User Login] --> B[Fetch Account Data]
    B --> C{Data Valid?}
    C -->|Yes| D[Store in Global Variable]
    C -->|No| E[Show Error Message]
    D --> F[Navigate to Dashboard]
    F --> G[Update UI Elements]
    G --> H[Display Balance]
    G --> I[Show Description]
    G --> J[Render Transactions]
    J --> K[Create Table Rows]
    K --> L[Format Currency]
    L --> M[User Sees Live Data]
```

> 💡 **Tip od profesionála**: Chcete si hned vyzkoušet řídicí panel v akci? Při přihlašování použijte uživatelské jméno `test` – obsahuje předem připravená ukázková data, takže můžete vše vyzkoušet, aniž byste nejprve museli vytvářet transakce.
> 
**Proč je testovací účet užitečný:**
- Obsahuje již připravená realistická ukázková data
- Skvěle se hodí k vyzkoušení zobrazování transakcí
- Je ideální pro testování funkcí řídicího panelu
- Ušetří vám ruční vytváření zkušebních dat

### Vytváření prvků řídicího panelu

Vytvořme rozhraní řídicího panelu krok za krokem. Začneme souhrnnými informacemi o účtu a poté přejdeme ke složitějším funkcím, jako jsou seznamy transakcí.

#### Krok 1: Aktualizujte strukturu HTML

Nejprve nahraďte statickou část „Zůstatek“ dynamickými zástupnými prvky, které může JavaScript vyplnit:

```html
<section>
  Balance: <span id="balance"></span><span id="currency"></span>
</section>
```

Dále přidejte sekci s popisem účtu. Protože slouží jako nadpis obsahu řídicího panelu, použijte sémantické HTML:

```html
<h2 id="description"></h2>
```

**Jak funguje struktura HTML:**
- **Používá** samostatné elementy `<span>` pro zůstatek a měnu, což umožňuje ovládat je jednotlivě
- **Přiřazuje** každému elementu jedinečné ID, na které může JavaScript odkazovat
- **Dodržuje** zásady sémantického HTML tím, že pro popis účtu používá `<h2>`
- **Vytváří** logickou hierarchii pro čtečky obrazovky a SEO

> ✅ **Poznámka k přístupnosti**: Popis účtu slouží jako nadpis obsahu řídicího panelu, proto je sémanticky označen jako nadpis. Přečtěte si více o tom, jak [struktura nadpisů](https://webaim.org/techniques/semanticstructure/) ovlivňuje přístupnost. Dokážete na své stránce najít další prvky, kterým by prospěly značky nadpisů?

#### Krok 2: Vytvořte funkci pro aktualizaci řídicího panelu

Nyní vytvořte funkci, která naplní řídicí panel skutečnými údaji o účtu:

```javascript
function updateDashboard() {
  if (!account) {
    return navigate('/login');
  }

  updateElement('description', account.description);
  updateElement('balance', account.balance.toFixed(2));
  updateElement('currency', account.currency);
}
```

**Tato funkce krok za krokem:**
- **Ověřuje**, že údaje o účtu existují, než bude pokračovat
- **Přesměrovává** nepřihlášené uživatele zpět na přihlašovací stránku
- **Aktualizuje** popis účtu pomocí opakovaně použitelné funkce `updateElement`
- **Formátuje** zůstatek tak, aby se vždy zobrazoval se dvěma desetinnými místy
- **Zobrazuje** příslušný symbol měny

> 💰 **Formátování peněz**: Metoda [`toFixed(2)`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) je k nezaplacení! Zajistí, že zůstatek bude vždy vypadat jako skutečná peněžní částka – „75,00“ místo pouhého „75“. Uživatelé ocení známý formát měny.

#### Krok 3: Zajistěte aktualizaci řídicího panelu

Aby se řídicí panel při každé návštěvě aktualizoval aktuálními údaji, musíme jej napojit na navigační systém. Pokud jste splnili [úkol k lekci 1](../1-template-route/assignment.md), bude vám to připadat povědomé. Pokud ne, nemusíte se obávat – tady je vše potřebné:

Přidejte toto na konec funkce `updateRoute()`:

```javascript
if (typeof route.init === 'function') {
  route.init();
}
```

Poté aktualizujte trasy tak, aby zahrnovaly inicializaci řídicího panelu:

```javascript
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard', init: updateDashboard }
};
```

**Co toto chytré nastavení dělá:**
- Kontroluje, zda má trasa speciální inicializační kód
- Tento kód automaticky spustí při načtení trasy
- Zajišťuje, že se na řídicím panelu vždy zobrazují čerstvé a aktuální údaje
- Udržuje logiku směrování přehlednou a uspořádanou

#### Testování řídicího panelu

Po provedení těchto změn řídicí panel otestujte:

1. **Přihlaste se** pomocí testovacího účtu
2. **Ověřte**, že jste přesměrováni na řídicí panel
3. **Zkontrolujte**, zda se popis účtu, zůstatek a měna zobrazují správně
4. **Vyzkoušejte odhlášení a opětovné přihlášení**, abyste ověřili, že se data správně aktualizují

Řídicí panel by nyní měl zobrazovat dynamické informace o účtu, které se aktualizují podle údajů přihlášeného uživatele!

## Vytváření chytrých seznamů transakcí pomocí šablon

Místo ručního vytváření HTML pro každou transakci použijeme šablony, které automaticky zajistí jednotné formátování. Podobně jako standardizované součásti používané při výrobě kosmických lodí zajišťují šablony, že každý řádek transakce má stejnou strukturu a vzhled.

Tato technika se efektivně přizpůsobí od několika transakcí až po tisíce a zachovává jednotný výkon i vzhled.

```mermaid
graph LR
    A[HTML Template] --> B[JavaScript Clone]
    B --> C[Populate with Data]
    C --> D[Add to Fragment]
    D --> E[Batch Insert to DOM]
    
    subgraph "Performance Benefits"
        F[Single DOM Update]
        G[Consistent Formatting]
        H[Reusable Pattern]
    end
    
    E --> F
    E --> G
    E --> H
```

```mermaid
flowchart LR
    A[Transaction Data] --> B[HTML Template]
    B --> C[Clone Template]
    C --> D[Populate with Data]
    D --> E[Add to DOM]
    E --> F[Repeat for Each Transaction]
```

### Krok 1: Vytvořte šablonu transakce

Nejprve přidejte do HTML opakovaně použitelnou šablonu pro řádky transakcí `<body>`:

```html
<template id="transaction">
  <tr>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</template>
```

**Jak fungují šablony HTML:**
- **Definují** strukturu jednoho řádku tabulky
- **Zůstávají** neviditelné, dokud je JavaScript nezkopíruje a nevyplní
- **Obsahují** tři buňky pro datum, popis a částku
- **Poskytují** opakovaně použitelný vzor pro jednotné formátování

### Krok 2: Připravte tabulku na dynamický obsah

Dále přidejte do těla tabulky `id`, na který může JavaScript snadno odkazovat:

```html
<tbody id="transactions"></tbody>
```

**Co tím získáte:**
- **Vytvoříte** jasné místo pro vkládání řádků transakcí
- **Oddělíte** strukturu tabulky od dynamického obsahu
- **Umožníte** snadné vymazání a opětovné naplnění údajů o transakcích

### Krok 3: Vytvořte tovární funkci pro řádky transakcí

Nyní vytvořte funkci, která převede údaje o transakci na elementy HTML:

```javascript
function createTransactionRow(transaction) {
  const template = document.getElementById('transaction');
  const transactionRow = template.content.cloneNode(true);
  const tr = transactionRow.querySelector('tr');
  tr.children[0].textContent = transaction.date;
  tr.children[1].textContent = transaction.object;
  tr.children[2].textContent = transaction.amount.toFixed(2);
  return transactionRow;
}
```

**Rozbor této tovární funkce:**
- **Načte** element šablony podle jeho ID
- **Zkopíruje** obsah šablony pro bezpečnou manipulaci
- **Vybere** řádek tabulky ve zkopírovaném obsahu
- **Vyplní** každou buňku údaji o transakci
- **Naformátuje** částku tak, aby měla správný počet desetinných míst
- **Vrátí** dokončený řádek připravený k vložení

### Krok 4: Efektivně vytvořte více řádků transakcí

Přidejte tento kód do funkce `updateDashboard()`, aby se zobrazily všechny transakce:

```javascript
const transactionsRows = document.createDocumentFragment();
for (const transaction of account.transactions) {
  const transactionRow = createTransactionRow(transaction);
  transactionsRows.appendChild(transactionRow);
}
updateElement('transactions', transactionsRows);
```

**Jak tento efektivní přístup funguje:**
- **Vytváří** fragment dokumentu, který sdružuje operace s DOM
- **Prochází** všechny transakce v údajích o účtu
- **Vytváří** řádek pro každou transakci pomocí tovární funkce
- **Shromažďuje** všechny řádky ve fragmentu před přidáním do DOM
- **Provádí** jednu aktualizaci DOM místo několika samostatných vložení

> ⚡ **Optimalizace výkonu**: [`document.createDocumentFragment()`](https://developer.mozilla.org/docs/Web/API/Document/createDocumentFragment) funguje podobně jako montážní proces u Boeingu – komponenty se připravují mimo hlavní výrobní linku a poté se instalují jako jeden celek. Tento dávkový přístup minimalizuje překreslování DOM tím, že provede jedno vložení místo několika samostatných operací.

### Krok 5: Rozšiřte aktualizační funkci o smíšený obsah

Vaše funkce `updateElement()` aktuálně zpracovává pouze textový obsah. Upravte ji tak, aby fungovala s textem i uzly DOM:

```javascript
function updateElement(id, textOrNode) {
  const element = document.getElementById(id);
  element.textContent = ''; // Removes all children
  element.append(textOrNode);
}
```

**Hlavní vylepšení této aktualizace:**
- **Vymaže** stávající obsah před přidáním nového
- **Přijímá** jako parametry textové řetězce i uzly DOM
- **Používá** metodu [`append()`](https://developer.mozilla.org/docs/Web/API/ParentNode/append), která nabízí flexibilitu
- **Zachovává** zpětnou kompatibilitu se stávajícím použitím založeným na textu

### Vyzkoušejte svůj dashboard

Nastal okamžik pravdy! Podívejme se na váš dynamický dashboard v akci:

1. Přihlaste se pomocí účtu `test` (jsou v něm připravená ukázková data)
2. Přejděte na svůj dashboard
3. Zkontrolujte, zda se řádky transakcí zobrazují se správným formátováním
4. Ujistěte se, že data, popisy a částky vypadají správně

Pokud vše funguje, měl by se na vašem dashboardu zobrazit plně funkční seznam transakcí! 🎉

**Co jste dokázali:**
- Vytvořili dashboard, který se přizpůsobí libovolnému množství dat
- Vytvořili opakovaně použitelné šablony pro jednotné formátování
- Implementovali efektivní techniky manipulace s DOM
- Vyvinuli funkčnost srovnatelnou s produkčními bankovními aplikacemi

Úspěšně jste proměnili statickou webovou stránku v dynamickou webovou aplikaci.

### 🎯 Pedagogická rekapitulace: Generování dynamického obsahu

**Porozumění architektuře**: Implementovali jste propracovaný proces převodu dat na uživatelské rozhraní, který odpovídá vzorům používaným ve frameworkách jako React, Vue a Angular.

**Osvojené klíčové koncepty**:
- **Vykreslování založené na šablonách**: Tvorba opakovaně použitelných komponent uživatelského rozhraní
- **Fragmenty dokumentu**: Optimalizace výkonu DOM
- **Bezpečná manipulace s DOM**: Předcházení bezpečnostním zranitelnostem
- **Transformace dat**: Převod dat ze serveru na uživatelská rozhraní

**Souvislost s oborem**: Tyto techniky tvoří základ moderních frontendových frameworků. Virtuální DOM frameworku React, systém šablon frameworku Vue i komponentová architektura frameworku Angular staví na těchto základních konceptech.

**Otázka k zamyšlení**: Jak byste tento systém rozšířili tak, aby zvládal aktualizace v reálném čase (například automatické zobrazování nových transakcí)? Zvažte WebSockets nebo Server-Sent Events.

---

## 📈 Časová osa vašeho mistrovství ve správě dat

```mermaid
timeline
    title Data-Driven Development Journey
    
    section Foundation Building
        API Setup & Testing
            : Understand client-server communication
            : Master HTTP request/response cycle
            : Learn debugging techniques
    
    section Authentication Mastery
        Async Function Patterns
            : Write clean async/await code
            : Handle promises effectively
            : Implement error boundaries
        User Session Management
            : Create global state patterns
            : Build navigation guards
            : Design user feedback systems
    
    section Dynamic UI Development
        Safe DOM Manipulation
            : Prevent XSS vulnerabilities
            : Use textContent over innerHTML
            : Create accessibility-friendly interfaces
        Template Systems
            : Build reusable UI components
            : Optimize performance with fragments
            : Scale to handle large datasets
    
    section Professional Patterns
        Production-Ready Code
            : Implement comprehensive error handling
            : Follow security best practices
            : Create maintainable architectures
        Modern Web Standards
            : Master Fetch API patterns
            : Understand CORS configurations
            : Build responsive, accessible UIs
```

**🎓 Milník absolvování**: Úspěšně jste vytvořili kompletní webovou aplikaci řízenou daty s využitím moderních vzorů JavaScriptu. Tyto dovednosti lze přímo uplatnit při práci s frameworky jako React, Vue nebo Angular.

**🔄 Schopnosti na další úrovni**:
- Jste připraveni prozkoumat frontendové frameworky, které staví na těchto konceptech
- Jste připraveni implementovat funkce v reálném čase pomocí WebSockets
- Máte potřebné znalosti k tvorbě progresivních webových aplikací s možností práce offline
- Máte vytvořený základ pro osvojení pokročilých vzorů správy stavu

## Výzva pro agenta GitHub Copilot 🚀

K dokončení následující výzvy použijte režim Agent:

**Popis:** Rozšiřte bankovní aplikaci implementací funkce vyhledávání a filtrování transakcí, která uživatelům umožní najít konkrétní transakce podle časového období, částky nebo popisu.

**Zadání:** Vytvořte pro bankovní aplikaci funkci vyhledávání, která zahrnuje: 1) Vyhledávací formulář se vstupními poli pro časové období (od/do), minimální a maximální částku a klíčová slova v popisu transakce, 2) funkci `filterTransactions()`, která filtruje pole account.transactions podle zadaných kritérií, 3) Úpravu funkce `updateDashboard()` tak, aby zobrazovala filtrované výsledky, a 4) Přidání tlačítka „Vymazat filtry“ pro obnovení zobrazení. Použijte moderní metody polí v JavaScriptu, například `filter()`, a ošetřete okrajové případy, kdy jsou kritéria vyhledávání prázdná.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Jste připraveni posunout svou bankovní aplikaci na další úroveň? Pojďme zařídit, aby vypadala a působila jako něco, co byste opravdu chtěli používat. Tady je několik nápadů, které podnítí vaši kreativitu:

**Udělejte ji krásnou**: Přidejte styly CSS a proměňte funkční dashboard v něco vizuálně působivého. Zaměřte se na čisté linie, dobré rozestupy a třeba i nenápadné animace.

**Udělejte ji responzivní**: Zkuste použít [media queries](https://developer.mozilla.org/docs/Web/CSS/Media_Queries) a vytvořit [responzivní design](https://developer.mozilla.org/docs/Web/Progressive_web_apps/Responsive/responsive_design_building_blocks), který bude skvěle fungovat na telefonech, tabletech i stolních počítačích. Vaši uživatelé vám poděkují!

**Přidejte trochu šmrncu**: Zvažte barevné rozlišení transakcí (zelená pro příjmy, červená pro výdaje), přidání ikon nebo vytvoření efektů při najetí kurzorem, díky kterým bude rozhraní působit interaktivně.

Takto by mohl vypadat propracovaný dashboard:

![Snímek obrazovky s ukázkovým výsledkem dashboardu po úpravě stylů](../../../../translated_images/cs/screen2.123c82a831a1d14a.webp)

Nemusíte se snažit přesně napodobit tento příklad – berte ho jako inspiraci a vytvořte si vlastní!

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/46)

## Zadání

[Refaktorujte a okomentujte svůj kód](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->