# Vytvoření bankovní aplikace, část 2: Vytvoření přihlašovacího a registračního formuláře

```mermaid
journey
    title Your Form Development Journey
    section HTML Foundation
      Understand form elements: 3: Student
      Learn input types: 4: Student
      Master accessibility: 4: Student
    section JavaScript Integration
      Handle form submission: 4: Student
      Implement AJAX communication: 5: Student
      Process server responses: 5: Student
    section Validation Systems
      Create multi-layer validation: 5: Student
      Enhance user experience: 5: Student
      Ensure data integrity: 5: Student
```

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/43)

Už se vám někdy stalo, že online formulář odmítl formát vašeho e-mailu? Nebo že jste po kliknutí na tlačítko Odeslat přišli o všechny údaje? S těmito frustrujícími situacemi jsme se setkali všichni.

Formuláře propojují uživatele s funkcemi vaší aplikace. Stejně jako pečlivé postupy, které dispečeři letového provozu používají k bezpečnému navádění letadel do cíle, dobře navržené formuláře poskytují jasnou zpětnou vazbu a předcházejí nákladným chybám. Špatné formuláře naopak mohou uživatele odradit rychleji než nedorozumění na rušném letišti.

V této lekci proměníme vaši statickou bankovní aplikaci v interaktivní aplikaci. Naučíte se vytvářet formuláře, které ověřují vstupy uživatelů, komunikují se servery a poskytují užitečnou zpětnou vazbu. Představte si to jako vytvoření ovládacího rozhraní, které uživatelům umožní procházet funkce vaší aplikace.

Na konci budete mít kompletní systém přihlašování a registrace s ověřováním, které uživatele vede k úspěchu, nikoli k frustraci.

```mermaid
mindmap
  root((Form Development))
    HTML Foundation
      Semantic Elements
      Input Types
      Accessibility
      Label Association
    User Experience
      Validation Feedback
      Error Prevention
      Loading States
      Success Messaging
    JavaScript Integration
      Event Handling
      AJAX Communication
      Data Processing
      Error Management
    Validation Layers
      HTML5 Validation
      Client-side Logic
      Server-side Security
      Progressive Enhancement
    Modern Patterns
      Fetch API
      Async/Await
      Form Data API
      Promise Handling
```

## Předpoklady

Než začneme vytvářet formuláře, ujistěme se, že máte vše správně nastavené. Tato lekce navazuje přesně tam, kde jsme skončili v předchozí lekci. Pokud jste ji přeskočili, bude nejlepší se vrátit a nejprve zprovoznit základy.

### Požadované nastavení

| Komponenta | Stav | Popis |
|-----------|--------|-------------|
| [Šablony HTML](../1-template-route/README.md) | ✅ Požadováno | Základní struktura bankovní aplikace |
| [Node.js](https://nodejs.org) | ✅ Požadováno | Běhové prostředí JavaScriptu pro server |
| [Server Bank API](../api/README.md) | ✅ Požadováno | Backendová služba pro ukládání dat |

> 💡 **Tip pro vývoj**: Budete současně provozovat dva samostatné servery – jeden pro bankovní aplikaci na frontendu a druhý pro backendové API. Toto uspořádání odpovídá reálnému vývoji, kde frontendové a backendové služby fungují nezávisle.

### Konfigurace serveru

**Vaše vývojové prostředí bude zahrnovat:**
- **Frontendový server**: Zpřístupňuje vaši bankovní aplikaci (obvykle na portu `3000`)
- **Backendový server API**: Zajišťuje ukládání a načítání dat (port `5000`)
- **Oba servery** mohou běžet současně, aniž by si překážely

**Testování připojení k API:**
```bash
curl http://localhost:5000/api
# Expected response: "Bank API v1.0.0"
```

**Pokud se zobrazí odpověď s verzí API, můžete pokračovat!**

---

## Seznámení s formuláři a ovládacími prvky HTML

Formuláře HTML slouží k tomu, aby uživatelé mohli komunikovat s vaší webovou aplikací. Představte si je jako telegrafní systém, který v 19. století spojoval vzdálená místa – jde o komunikační protokol mezi záměrem uživatele a odpovědí aplikace. Promyšleně navržené formuláře zachycují chyby, pomáhají správně formátovat vstupy a nabízejí užitečné návrhy.

Moderní formuláře jsou mnohem propracovanější než základní textová pole. HTML5 přineslo specializované typy vstupů, které automaticky ověřují e-mailové adresy, formátují čísla a umožňují výběr data. Tato vylepšení přinášejí výhody v oblasti přístupnosti i používání na mobilních zařízeních.

### Základní prvky formulářů

**Stavební kameny každého formuláře:**

```html
<!-- Basic form structure -->
<form id="userForm" method="POST">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>
  
  <button type="submit">Submit</button>
</form>
```

**Tento kód dělá následující:**
- **Vytvoří** kontejner formuláře s jedinečným identifikátorem
- **Určuje** metodu HTTP pro odesílání dat
- **Propojí** popisky se vstupními poli kvůli přístupnosti
- **Definuje** tlačítko pro odeslání formuláře

### Moderní typy vstupů a atributy

| Typ vstupu | Účel | Příklad použití |
|------------|---------|---------------|
| `text` | Obecné textové pole | `<input type="text" name="username">` |
| `email` | Ověřování e-mailu | `<input type="email" name="email">` |
| `password` | Skrytý textový vstup | `<input type="password" name="password">` |
| `number` | Číselný vstup | `<input type="number" name="balance" min="0">` |
| `tel` | Telefonní čísla | `<input type="tel" name="phone">` |

> 💡 **Výhoda moderního HTML5**: Použití konkrétních typů vstupů umožňuje automatické ověřování, zobrazí vhodnou klávesnici na mobilních zařízeních a zlepšuje přístupnost bez nutnosti přidávat JavaScript!

### Typy tlačítek a jejich chování

```html
<!-- Different button behaviors -->
<button type="submit">Save Data</button>     <!-- Submits the form -->
<button type="reset">Clear Form</button>    <!-- Resets all fields -->
<button type="button">Custom Action</button> <!-- No default behavior -->
```

**Funkce jednotlivých typů tlačítek:**
- **Tlačítka pro odeslání**: Spustí odeslání formuláře a odešlou data na určený koncový bod
- **Tlačítka pro obnovení**: Obnoví všechna pole formuláře do původního stavu
- **Běžná tlačítka**: Nemají žádné výchozí chování; jejich funkčnost je třeba zajistit vlastním JavaScriptem

> ⚠️ **Důležitá poznámka**: Prvek `<input>` je samouzavírací a nevyžaduje uzavírací značku. Moderní doporučený postup je psát `<input>` bez lomítka.

### Vytvoření přihlašovacího formuláře

Vytvořme praktický přihlašovací formulář, který ukáže moderní postupy pro formuláře HTML. Začneme základní strukturou a postupně ji vylepšíme o funkce přístupnosti a ověřování.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <h2>Login</h2>
    <form id="loginForm" novalidate>
      <div class="form-group">
        <label for="username">Username</label>
        <input id="username" name="user" type="text" required 
               autocomplete="username" placeholder="Enter your username">
      </div>
      <button type="submit">Login</button>
    </form>
  </section>
</template>
```

**Co se zde děje:**
- **Strukturuje** formulář pomocí sémantických prvků HTML5
- **Seskupuje** související prvky pomocí `div` kontejnerů se smysluplnými třídami
- **Propojuje** popisky se vstupními poli pomocí atributů `for` a `id` atributů
- **Obsahuje** moderní atributy, jako jsou `autocomplete` a `placeholder` pro lepší uživatelský komfort
- **Přidává** `novalidate` pro zpracování ověřování pomocí JavaScriptu namísto výchozího chování prohlížeče

### Síla správných popisků

**Proč jsou popisky důležité pro moderní vývoj webu:**

```mermaid
graph TD
    A[Label Element] --> B[Screen Reader Support]
    A --> C[Click Target Expansion]
    A --> D[Form Validation]
    A --> E[SEO Benefits]
    
    B --> F[Accessible to all users]
    C --> G[Better mobile experience]
    D --> H[Clear error messaging]
    E --> I[Better search ranking]
```

**Co zajišťují správné popisky:**
- **Umožňují** čtečkám obrazovky jasně oznamovat pole formuláře
- **Rozšiřují** klikací oblast (kliknutím na popisek se aktivuje vstupní pole)
- **Zlepšují** použitelnost na mobilních zařízeních díky větším dotykovým cílům
- **Podporují** ověřování formuláře pomocí srozumitelných chybových zpráv
- **Vylepšují** SEO tím, že prvkům formuláře dodávají sémantický význam

> 🎯 **Cíl přístupnosti**: Každé vstupní pole formuláře by mělo mít přiřazený popisek. Tento jednoduchý postup zpřístupní vaše formuláře všem, včetně lidí se zdravotním postižením, a zlepší uživatelský zážitek pro každého.

### Vytvoření registračního formuláře

Registrační formulář vyžaduje podrobnější údaje pro vytvoření kompletního uživatelského účtu. Vytvořme jej s moderními funkcemi HTML5 a lepší přístupností.

```html
<hr/>
<h2>Register</h2>
<form id="registerForm" novalidate>
  <div class="form-group">
    <label for="user">Username</label>
    <input id="user" name="user" type="text" required 
           autocomplete="username" placeholder="Choose a username">
  </div>
  
  <div class="form-group">
    <label for="currency">Currency</label>
    <input id="currency" name="currency" type="text" value="$" 
           required maxlength="3" placeholder="USD, EUR, etc.">
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" placeholder="Personal savings, checking, etc.">
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" value="0" 
           min="0" step="0.01" placeholder="0.00">
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**V uvedeném příkladu jsme:**
- **Uspořádali** každé pole do kontejneru div, což usnadňuje stylování a rozvržení
- **Přidali** vhodné `autocomplete` atributy pro podporu automatického vyplňování v prohlížeči
- **Zahrnuli** užitečný zástupný text, který uživateli napovídá, co zadat
- **Nastavili** rozumné výchozí hodnoty pomocí atributu `value` atributu
- **Použili** ověřovací atributy, například `required`, `maxlength`a `min`
- **Použili** `type="number"` pro pole zůstatku s podporou desetinných míst

### Prozkoumání typů vstupů a jejich chování

**Moderní typy vstupů nabízejí rozšířené funkce:**

| Funkce | Výhoda | Příklad |
|---------|---------|----------|
| `type="number"` | Číselná klávesnice na mobilním zařízení | Snazší zadávání zůstatku |
| `step="0.01"` | Nastavení přesnosti desetinných míst | Umožňuje zadávat haléře v částce |
| `autocomplete` | Automatické vyplňování v prohlížeči | Rychlejší vyplnění formuláře |
| `placeholder` | Kontextové nápovědy | Pomáhají uživateli vědět, co očekávat |

> 🎯 **Výzva k přístupnosti**: Zkuste procházet formuláře pouze pomocí klávesnice! Pomocí klávesy `Tab` přecházejte mezi poli, `Space` zaškrtávejte políčka a `Enter` odesílejte formulář. Tato zkušenost vám pomůže pochopit, jak s formuláři pracují uživatelé čteček obrazovky.

### 🔄 **Průběžná kontrola znalostí**
**Porozumění základům formulářů**: Než začnete implementovat JavaScript, ujistěte se, že rozumíte následujícímu:
- ✅ Jak sémantické HTML vytváří přístupné struktury formulářů
- ✅ Proč jsou typy vstupů důležité pro mobilní klávesnice a ověřování
- ✅ Vztah mezi popisky a ovládacími prvky formuláře
- ✅ Jak atributy formuláře ovlivňují výchozí chování prohlížeče

**Rychlý autotest**: Co se stane, když odešlete formulář bez zpracování pomocí JavaScriptu?
*Odpověď: Prohlížeč provede výchozí odeslání, obvykle přesměruje na adresu URL uvedenou v atributu action*

**Výhody formulářů HTML5**: Moderní formuláře nabízejí:
- **Vestavěné ověřování**: Automatickou kontrolu formátu e-mailů a čísel
- **Optimalizaci pro mobilní zařízení**: Vhodnou klávesnici pro různé typy vstupů
- **Přístupnost**: Podporu čteček obrazovky a ovládání klávesnicí
- **Postupné vylepšování**: Fungují, i když je JavaScript vypnutý

## Seznámení s metodami odesílání formulářů

Když někdo vyplní váš formulář a klikne na tlačítko Odeslat, je třeba někam poslat zadaná data – obvykle na server, který je může uložit. Existuje několik způsobů, jak to udělat. Když budete vědět, který z nich použít, ušetříte si později řadu starostí.

Podívejme se, co se skutečně stane, když někdo klikne na tlačítko pro odeslání.

### Výchozí chování formuláře

Nejprve si ukažme, co se stane při základním odeslání formuláře:

**Vyzkoušejte své formuláře:**
1. Klikněte na tlačítko *Registrovat* ve formuláři
2. Sledujte změny v adresním řádku prohlížeče
3. Všimněte si, že se stránka znovu načte a data se zobrazí v URL

![Snímek obrazovky zobrazující změnu adresy URL v prohlížeči po kliknutí na tlačítko Registrovat](../../../../translated_images/cs/click-register.e89a30bf0d4bc9ca.webp)

### Porovnání metod HTTP

```mermaid
graph TD
    A[Form Submission] --> B{HTTP Method}
    B -->|GET| C[Data in URL]
    B -->|POST| D[Data in Request Body]
    
    C --> E[Visible in address bar]
    C --> F[Limited data size]
    C --> G[Bookmarkable]
    
    D --> H[Hidden from URL]
    D --> I[Large data capacity]
    D --> J[More secure]
```

**Seznamte se s rozdíly:**

| Metoda | Použití | Umístění dat | Úroveň zabezpečení | Omezení velikosti |
|--------|----------|---------------|----------------|-------------|
| `GET` | Vyhledávací dotazy, filtry | Parametry URL | Nízká (viditelná) | ~2 000 znaků |
| `POST` | Uživatelské účty, citlivé údaje | Tělo požadavku | Vyšší (skrytá) | Bez praktického omezení |

**Porozumění základním rozdílům:**
- **GET**: Přidává data formuláře do URL jako parametry dotazu (vhodná pro vyhledávání)
- **POST**: Vkládá data do těla požadavku (nezbytná pro citlivé informace)
- **Omezení metody GET**: Omezená velikost, viditelná data, trvalý záznam v historii prohlížeče
- **Výhody metody POST**: Velká kapacita dat, ochrana soukromí, podpora nahrávání souborů

> 💡 **Doporučený postup**: Používejte metodu `GET` pro vyhledávací formuláře a filtry (načítání dat)a metodu `POST` pro registraci uživatelů, přihlašování a vytváření dat.

### Nastavení odesílání formuláře

Nastavme registrační formulář tak, aby správně komunikoval s backendovým API pomocí metody POST:

```html
<form id="registerForm" action="//localhost:5000/api/accounts" 
      method="POST" novalidate>
```

**Tato konfigurace dělá následující:**
- **Směruje** odeslání formuláře na koncový bod vašeho API
- **Používá** metodu POST pro bezpečný přenos dat
- **Zahrnuje** `novalidate` pro zpracování ověřování pomocí JavaScriptu

### Testování odeslání formuláře

**Při testování formuláře postupujte takto:**
1. **Vyplňte** registrační formulář svými údaji
2. **Klikněte na** tlačítko „Vytvořit účet“
3. **Sledujte** odpověď serveru v prohlížeči

![Okno prohlížeče na adrese localhost:5000/api/accounts, zobrazující řetězec JSON s uživatelskými daty](../../../../translated_images/cs/form-post.61de4ca1b964d91a.webp)

**Měli byste vidět:**
- **Přesměrování prohlížeče** na adresu URL koncového bodu API
- **Odpověď JSON** obsahující data nově vytvořeného účtu
- **Potvrzení serveru** že účet byl úspěšně vytvořen

> 🧪 **Čas na experiment**: Zkuste se zaregistrovat znovu se stejným uživatelským jménem. Jakou odpověď dostanete? Pomůže vám to pochopit, jak server zpracovává duplicitní data a chybové stavy.

### Seznámení s odpověďmi JSON

**Když server úspěšně zpracuje váš formulář:**
```json
{
  "user": "john_doe",
  "currency": "$",
  "description": "Personal savings",
  "balance": 100,
  "id": "unique_account_id"
}
```

**Tato odpověď potvrzuje, že server:**
- **Vytvořil** nový účet se zadanými údaji
- **Přiřadil** jedinečný identifikátor pro budoucí použití
- **Vrací** všechny údaje o účtu pro ověření
- **Označuje** úspěšné uložení do databáze

## Moderní zpracování formulářů pomocí JavaScriptu

Tradiční odesílání formulářů způsobuje opětovné načtení celé stránky – podobně jako rané vesmírné mise vyžadovaly úplné restartování systému, aby bylo možné upravit kurz. Tento přístup narušuje uživatelský zážitek a vede ke ztrátě stavu aplikace.

Zpracování formulářů pomocí JavaScriptu funguje jako průběžné naváděcí systémy moderních kosmických lodí – umožňuje provádět úpravy v reálném čase bez ztráty orientace. Můžeme zachytit odeslání formuláře, okamžitě poskytnout zpětnou vazbu, elegantně zpracovat chyby a aktualizovat rozhraní podle odpovědí serveru, aniž bychom uživatele vytrhli z místa, kde se v aplikaci nachází.

### Proč se vyhnout opětovnému načítání stránky?

```mermaid
sequenceDiagram
    participant User
    participant SPA
    participant Server
    
    User->>SPA: Submits form
    SPA->>Server: AJAX request
    Server-->>SPA: JSON response
    SPA->>User: Updates interface
    
    Note over User,SPA: No page reload!
```

**Výhody zpracování formulářů pomocí JavaScriptu:**
- **Zachovává** stav aplikace a kontext uživatele
- **Poskytuje** okamžitou zpětnou vazbu a indikátory načítání
- **Umožňuje** dynamické zpracování chyb a ověřování
- **Vytváří** plynulý uživatelský zážitek podobný aplikacím
- **Podporuje** podmíněnou logiku podle odpovědí serveru

### Přechod od tradičních k moderním formulářům

**Nevýhody tradičního přístupu:**
- **Přesměrovává** uživatele mimo vaši aplikaci
- **Ztrácí** aktuální stav aplikace a kontext
- **Vyžaduje** úplné opětovné načtení stránky i při jednoduchých operacích
- **Nabízí** omezenou kontrolu nad zpětnou vazbou pro uživatele

**Výhody moderního přístupu s JavaScriptem:**
- **Udržuje** uživatele ve vaší aplikaci
- **Zachovává** veškerý stav a data aplikace
- **Umožňuje** ověřování a zpětnou vazbu v reálném čase
- **Podporuje** postupné vylepšování a přístupnost

### Implementace zpracování formulářů pomocí JavaScriptu

Nahraďme tradiční odesílání formulářů moderním zpracováním událostí pomocí JavaScriptu:

```html
<!-- Remove the action attribute and add event handling -->
<form id="registerForm" method="POST" novalidate>
```

**Přidejte logiku registrace do souboru `app.js` souboru:**

```javascript
// Modern event-driven form handling
function register() {
  const registerForm = document.getElementById('registerForm');
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData);
  const jsonData = JSON.stringify(data);
  
  console.log('Form data prepared:', data);
}

// Attach event listener when the page loads
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    register();
  });
});
```

**Co se zde děje:**
- **Zabrání** výchozímu odeslání formuláře pomocí `event.preventDefault()`
- **Získá** prvek formuláře pomocí moderního výběru z DOM
- **Extrahuje** data formuláře pomocí výkonného rozhraní `FormData` rozhraní
- **Převádí** FormData na obyčejný objekt pomocí `Object.fromEntries()`
- **Serializuje** data do formátu JSON pro komunikaci se serverem
- **Zaznamenává** zpracovaná data pro ladění a ověření

### Porozumění rozhraní API FormData

**Rozhraní API FormData poskytuje výkonné zpracování formulářů:**

```javascript
// Example of what FormData captures
const formData = new FormData(registerForm);

// FormData automatically captures:
// {
//   "user": "john_doe",
//   "currency": "$", 
//   "description": "Personal account",
//   "balance": "100"
// }
```

**Výhody rozhraní API FormData:**
- **Komplexní sběr**: Zachycuje všechny prvky formuláře včetně textu, souborů a složitých vstupů
- **Rozpoznávání typů**: Automaticky zpracovává různé typy vstupů bez vlastního kódu
- **Efektivita**: Eliminuje ruční sběr polí jediným voláním API
- **Přizpůsobivost**: Zachovává funkčnost i při změnách struktury formuláře

### Vytvoření funkce pro komunikaci se serverem

Nyní vytvoříme robustní funkci pro komunikaci se serverem API pomocí moderních vzorů JavaScriptu:

```javascript
async function createAccount(account) {
  try {
    const response = await fetch('//localhost:5000/api/accounts', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: account
    });
    
    // Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Account creation failed:', error);
    return { error: error.message || 'Network error occurred' };
  }
}
```

**Porozumění asynchronnímu JavaScriptu:**

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Fetch as Fetch API
    participant Server as Backend Server
    
    JS->>Fetch: fetch() request
    Fetch->>Server: HTTP POST
    Server-->>Fetch: JSON response
    Fetch-->>JS: await response
    JS->>JS: Process data
```

**Co tato moderní implementace umožňuje:**
- **Používá** `async/await` pro přehledný asynchronní kód
- **Zahrnuje** správné zpracování chyb pomocí bloků try/catch
- **Kontroluje** stav odpovědi před zpracováním dat
- **Nastavuje** vhodné hlavičky pro komunikaci ve formátu JSON
- **Poskytuje** podrobné chybové zprávy pro ladění
- **Vrací** jednotnou datovou strukturu pro úspěšné případy i případy chyb

### Síla moderního rozhraní API Fetch

**Výhody rozhraní API Fetch oproti starším metodám:**

| Funkce | Výhoda | Implementace |
|---------|---------|----------------|
| Založeno na promise | Přehledný asynchronní kód | `await fetch()` |
| Přizpůsobení požadavků | Plná kontrola nad HTTP | Hlavičky, metody, tělo |
| Zpracování odpovědí | Flexibilní parsování dat | `.json()`, `.text()`, `.blob()` |
| Zpracování chyb | Komplexní zachytávání chyb | Bloky try/catch |

> 🎥 **Další informace**: [Výukový kurz Async/Await](https://youtube.com/watch?v=YwmlRkrxvkk) – porozumění vzorům asynchronního JavaScriptu pro moderní vývoj webových aplikací.

**Klíčové pojmy pro komunikaci se serverem:**
- **Asynchronní funkce** umožňují pozastavit provádění a počkat na odpovědi serveru
- **Klíčové slovo await** zajišťuje, že se asynchronní kód čte jako synchronní kód
- **Rozhraní API Fetch** poskytuje moderní požadavky HTTP založené na promise
- **Zpracování chyb** zajišťuje, že vaše aplikace bude na problémy se sítí reagovat elegantně

### Dokončení registrační funkce

Spojme nyní vše dohromady pomocí úplné registrační funkce připravené pro produkční prostředí:

```javascript
async function register() {
  const registerForm = document.getElementById('registerForm');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  
  try {
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Creating Account...';
    
    // Process form data
    const formData = new FormData(registerForm);
    const jsonData = JSON.stringify(Object.fromEntries(formData));
    
    // Send to server
    const result = await createAccount(jsonData);
    
    if (result.error) {
      console.error('Registration failed:', result.error);
      alert(`Registration failed: ${result.error}`);
      return;
    }
    
    console.log('Account created successfully!', result);
    alert(`Welcome, ${result.user}! Your account has been created.`);
    
    // Reset form after successful registration
    registerForm.reset();
    
  } catch (error) {
    console.error('Unexpected error:', error);
    alert('An unexpected error occurred. Please try again.');
  } finally {
    // Restore button state
    submitButton.disabled = false;
    submitButton.textContent = 'Create Account';
  }
}
```

**Tato vylepšená implementace zahrnuje:**
- **Poskytuje** vizuální zpětnou vazbu během odesílání formuláře
- **Zakazuje** tlačítko pro odeslání, aby zabránila duplicitnímu odeslání
- **Elegantně zpracovává** očekávané i neočekávané chyby
- **Zobrazuje** uživatelsky přívětivé zprávy o úspěchu a chybách
- **Resetuje** formulář po úspěšné registraci
- **Obnovuje** stav uživatelského rozhraní bez ohledu na výsledek

### Testování implementace

**Otevřete vývojářské nástroje prohlížeče a otestujte registraci:**

1. **Otevřete** konzoli prohlížeče (F12 → karta Konzole)
2. **Vyplňte** registrační formulář
3. **Klikněte** na „Vytvořit účet“
4. **Sledujte** zprávy v konzoli a zpětnou vazbu pro uživatele

![Snímek obrazovky zobrazující zprávu protokolu v konzoli prohlížeče](../../../../translated_images/cs/browser-console.efaf0b51aaaf6778.webp)

**Co byste měli vidět:**
- **Na tlačítku pro odeslání** se zobrazí stav načítání
- **Záznamy v konzoli** zobrazují podrobné informace o průběhu
- **Po úspěšném vytvoření účtu** se zobrazí zpráva o úspěchu
- **Po úspěšném odeslání** se formulář automaticky resetuje

> 🔒 **Bezpečnostní upozornění**: Data se nyní přenášejí přes HTTP, které není pro produkční prostředí bezpečné. V reálných aplikacích vždy používejte HTTPS k šifrování přenosu dat. Další informace o [zabezpečení HTTPS](https://en.wikipedia.org/wiki/HTTPS) a důvodech, proč je nezbytné pro ochranu uživatelských dat, najdete zde.

### 🔄 **Pedagogická kontrola**
**Integrace moderního JavaScriptu**: Ověřte si, jak rozumíte asynchronnímu zpracování formulářů:
- ✅ Jak `event.preventDefault()` mění výchozí chování formuláře?
- ✅ Proč je rozhraní API FormData efektivnější než ruční sběr polí?
- ✅ Jak vzory async/await zlepšují čitelnost kódu?
- ✅ Jakou roli hraje zpracování chyb v uživatelské zkušenosti?

**Architektura systému**: Zpracování formulářů ukazuje:
- **Programování řízené událostmi**: Formuláře reagují na akce uživatelů bez opětovného načtení stránky
- **Asynchronní komunikace**: Požadavky na server neblokují uživatelské rozhraní
- **Zpracování chyb**: Elegantní omezení funkcí při selhání síťových požadavků
- **Správa stavu**: Aktualizace uživatelského rozhraní náležitě odrážejí odpovědi serveru
- **Postupné vylepšování**: Základní funkčnost funguje a JavaScript ji rozšiřuje

**Profesionální vzory**: Implementovali jste:
- **Jednu odpovědnost**: Funkce mají jasné a konkrétní účely
- **Hranice chyb**: Bloky try/catch zabraňují pádům aplikace
- **Zpětnou vazbu pro uživatele**: Stavy načítání a zprávy o úspěchu či chybě
- **Transformaci dat**: Převod FormData na JSON pro komunikaci se serverem

## Komplexní ověřování formulářů

Ověřování formulářů předchází frustrující situaci, kdy chyby zjistíte až po odeslání. Podobně jako několik redundantních systémů na Mezinárodní vesmírné stanici zahrnuje i účinné ověřování více vrstev bezpečnostních kontrol.

Optimální přístup kombinuje ověřování na úrovni prohlížeče pro okamžitou zpětnou vazbu, ověřování v JavaScriptu pro lepší uživatelskou zkušenost a ověřování na straně serveru pro bezpečnost a integritu dat. Tato redundance zajišťuje spokojenost uživatelů i ochranu systému.

### Porozumění vrstvám ověřování

```mermaid
graph TD
    A[User Input] --> B[HTML5 Validation]
    B --> C[Custom JavaScript Validation]
    C --> D[Client-Side Complete]
    D --> E[Server-Side Validation]
    E --> F[Data Storage]
    
    B -->|Invalid| G[Browser Error Message]
    C -->|Invalid| H[Custom Error Display]
    E -->|Invalid| I[Server Error Response]
```

**Strategie vícevrstvého ověřování:**
- **Ověřování HTML5**: Okamžité kontroly v prohlížeči
- **Ověřování JavaScriptem**: Vlastní logika a uživatelská zkušenost
- **Ověřování na serveru**: Závěrečné kontroly zabezpečení a integrity dat
- **Postupné vylepšování**: Funguje i v případě, že je JavaScript zakázán

### Atributy ověřování HTML5

**Moderní nástroje pro ověřování, které máte k dispozici:**

| Atribut | Účel | Příklad použití | Chování prohlížeče |
|-----------|---------|---------------|------------------|
| `required` | Povinná pole | `<input required>` | Zabraňuje odeslání prázdného formuláře |
| `minlength`/`maxlength` | Limity délky textu | `<input maxlength="20">` | Vynucuje omezení počtu znaků |
| `min`/`max` | Číselné rozsahy | `<input min="0" max="1000">` | Ověřuje hranice čísel |
| `pattern` | Vlastní pravidla regex | `<input pattern="[A-Za-z]+">` | Odpovídá konkrétním formátům |
| `type` | Ověření datového typu | `<input type="email">` | Ověření specifické pro daný formát |

### Stylování ověřování v CSS

**Vytvořte vizuální zpětnou vazbu pro stavy ověřování:**

```css
/* Valid input styling */
input:valid {
  border-color: #28a745;
  background-color: #f8fff9;
}

/* Invalid input styling */
input:invalid {
  border-color: #dc3545;
  background-color: #fff5f5;
}

/* Focus states for better accessibility */
input:focus:valid {
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

input:focus:invalid {
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
```

**Co tyto vizuální prvky zajišťují:**
- **Zelené okraje**: Označují úspěšné ověření, podobně jako zelená světla v řídicím středisku mise
- **Červené okraje**: Signalizují chyby ověřování, které vyžadují pozornost
- **Zvýraznění při zaměření**: Poskytuje jasný vizuální kontext aktuálního umístění vstupu
- **Jednotný styl**: Vytváří předvídatelné vzory rozhraní, kterým se uživatelé mohou naučit

> 💡 **Tip**: Pomocí pseudotříd CSS `:valid` a `:invalid` můžete uživatelům při psaní poskytovat okamžitou vizuální zpětnou vazbu a vytvořit tak responzivní a užitečné rozhraní.

### Implementace komplexního ověřování

Vylepšeme váš registrační formulář robustním ověřováním, které zajistí skvělou uživatelskou zkušenost a vysokou kvalitu dat:

```html
<form id="registerForm" method="POST" novalidate>
  <div class="form-group">
    <label for="user">Username <span class="required">*</span></label>
    <input id="user" name="user" type="text" required 
           minlength="3" maxlength="20" 
           pattern="[a-zA-Z0-9_]+" 
           autocomplete="username"
           title="Username must be 3-20 characters, letters, numbers, and underscores only">
    <small class="form-text">Choose a unique username (3-20 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="currency">Currency <span class="required">*</span></label>
    <input id="currency" name="currency" type="text" required 
           value="$" maxlength="3" 
           pattern="[A-Z$€£¥₹]+" 
           title="Enter a valid currency symbol or code">
    <small class="form-text">Currency symbol (e.g., $, €, £)</small>
  </div>
  
  <div class="form-group">
    <label for="description">Account Description</label>
    <input id="description" name="description" type="text" 
           maxlength="100" 
           placeholder="Personal savings, checking, etc.">
    <small class="form-text">Optional description (up to 100 characters)</small>
  </div>
  
  <div class="form-group">
    <label for="balance">Starting Balance</label>
    <input id="balance" name="balance" type="number" 
           value="0" min="0" step="0.01" 
           title="Enter a positive number for your starting balance">
    <small class="form-text">Initial account balance (minimum $0.00)</small>
  </div>
  
  <button type="submit">Create Account</button>
</form>
```

**Porozumění vylepšenému ověřování:**
- **Kombinuje** označení povinných polí s užitečnými popisy
- **Zahrnuje** atributy `pattern` pro ověřování formátu
- **Poskytuje** atributy `title` pro přístupnost a popisky
- **Přidává** pomocný text, který uživatele navádí při zadávání
- **Používá** sémantickou strukturu HTML pro lepší přístupnost

### Pokročilá pravidla ověřování

**Co jednotlivá pravidla ověřování zajišťují:**

| Pole | Pravidla ověřování | Přínos pro uživatele |
|-------|------------------|--------------|
| Uživatelské jméno | `required`, `minlength="3"`, `maxlength="20"`, `pattern="[a-zA-Z0-9_]+"` | Zajišťuje platné a jedinečné identifikátory |
| Měna | `required`, `maxlength="3"`, `pattern="[A-Z$€£¥₹]+"` | Přijímá běžné symboly měn |
| Zůstatek | `min="0"`, `step="0.01"`, `type="number"` | Zabraňuje záporným zůstatkům |
| Popis | `maxlength="100"` | Přiměřené limity délky |

### Testování chování ověřování

**Vyzkoušejte tyto scénáře ověřování:**
1. **Odešlete** formulář s prázdnými povinnými poli
2. **Zadejte** uživatelské jméno kratší než 3 znaky
3. **Vyzkoušejte** speciální znaky v poli uživatelského jména
4. **Zadejte** zápornou částku zůstatku

![Snímek obrazovky zobrazující chybu ověřování při pokusu o odeslání formuláře](../../../../translated_images/cs/validation-error.8bd23e98d416c22f.webp)

**Co uvidíte:**
- **Prohlížeč zobrazí** nativní zprávy ověřování
- **Stylování se mění** podle stavů `:valid` a `:invalid`
- **Odeslání formuláře** je zablokováno, dokud neproběhnou všechna ověření
- **Zaměření se automaticky** přesune na první neplatné pole

### Ověřování na straně klienta a serveru

```mermaid
graph LR
    A[Client-Side Validation] --> B[Instant Feedback]
    A --> C[Better UX]
    A --> D[Reduced Server Load]
    
    E[Server-Side Validation] --> F[Security]
    E --> G[Data Integrity]
    E --> H[Business Rules]
    
    A -.-> I[Both Required]
    E -.-> I
```

**Proč potřebujete obě vrstvy:**
- **Ověřování na straně klienta**: Poskytuje okamžitou zpětnou vazbu a zlepšuje uživatelskou zkušenost
- **Ověřování na straně serveru**: Zajišťuje bezpečnost a zpracovává složitá obchodní pravidla
- **Kombinovaný přístup**: Vytváří robustní, uživatelsky přívětivé a zabezpečené aplikace
- **Postupné vylepšování**: Funguje i tehdy, když je JavaScript zakázán

> 🛡️ **Bezpečnostní připomenutí**: Nikdy nespoléhejte pouze na ověřování na straně klienta! Škodliví uživatelé mohou kontroly na straně klienta obejít, proto je ověřování na straně serveru nezbytné pro zabezpečení a integritu dat.

### ⚡ **Co můžete stihnout během příštích 5 minut**
- [ ] Otestujte formulář s neplatnými daty a prohlédněte si zprávy ověřování
- [ ] Zkuste odeslat formulář se zakázaným JavaScriptem a prohlédněte si ověřování HTML5
- [ ] Otevřete vývojářské nástroje prohlížeče a zkontrolujte data formuláře odesílaná serveru
- [ ] Vyzkoušejte různé typy vstupů a sledujte změny mobilní klávesnice

### 🎯 **Co můžete stihnout během této hodiny**
- [ ] Dokončete závěrečný kvíz lekce a osvojte si koncepty zpracování formulářů
- [ ] Implementujte náročný úkol s komplexním ověřováním a zpětnou vazbou v reálném čase
- [ ] Přidejte stylování CSS a vytvořte profesionálně vypadající formuláře
- [ ] Ošetřete chyby způsobené duplicitními uživatelskými jmény a chybami serveru
- [ ] Přidejte pole pro potvrzení hesla s ověřováním shody

### 📅 **Vaše týdenní cesta k mistrovství ve formulářích**
- [ ] Dokončete celou bankovní aplikaci s pokročilými funkcemi formulářů
- [ ] Implementujte možnost nahrávání souborů pro profilové obrázky nebo dokumenty
- [ ] Přidejte vícekrokové formuláře s indikátory průběhu a správou stavu
- [ ] Vytvořte dynamické formuláře, které se přizpůsobují výběru uživatele
- [ ] Implementujte automatické ukládání a obnovu formulářů pro lepší uživatelskou zkušenost
- [ ] Přidejte pokročilé ověřování, například ověření e-mailu a formátování telefonních čísel

### 🌟 **Vaše měsíční cesta k mistrovství ve vývoji frontendu**
- [ ] Vytvářejte složité formulářové aplikace s podmíněnou logikou a pracovními postupy
- [ ] Naučte se používat knihovny a frameworky pro formuláře, které urychlují vývoj
- [ ] Osvojte si pokyny pro přístupnost a principy inkluzivního designu
- [ ] Implementujte internacionalizaci a lokalizaci pro globální formuláře
- [ ] Vytvářejte opakovaně použitelné knihovny komponent formulářů a návrhové systémy
- [ ] Přispívejte do open source projektů zaměřených na formuláře a sdílejte osvědčené postupy

## 🎯 Časová osa vašeho mistrovství ve vývoji formulářů

```mermaid
timeline
    title Form Development & User Experience Learning Progression
    
    section HTML Foundation (15 minutes)
        Semantic Forms: Form elements
                      : Input types
                      : Labels and accessibility
                      : Progressive enhancement
        
    section JavaScript Integration (25 minutes)
        Event Handling: Form submission
                      : Data collection
                      : AJAX communication
                      : Async/await patterns
        
    section Validation Systems (35 minutes)
        Multi-layer Security: HTML5 validation
                            : Client-side logic
                            : Server-side verification
                            : Error handling
        
    section User Experience (45 minutes)
        Interface Polish: Loading states
                        : Success messaging
                        : Error recovery
                        : Accessibility features
        
    section Advanced Patterns (1 week)
        Professional Forms: Dynamic validation
                          : Multi-step workflows
                          : File uploads
                          : Real-time feedback
        
    section Enterprise Skills (1 month)
        Production Applications: Form libraries
                               : Testing strategies
                               : Performance optimization
                               : Security best practices
```

### 🛠️ Přehled nástrojů pro vývoj formulářů

Po dokončení této lekce nyní ovládáte:
- **Formuláře HTML5**: Sémantickou strukturu, typy vstupů a funkce přístupnosti
- **Zpracování formulářů v JavaScriptu**: Správu událostí, sběr dat a komunikaci AJAX
- **Architekturu ověřování**: Vícevrstvé ověřování pro zabezpečení a uživatelskou zkušenost
- **Asynchronní programování**: Moderní rozhraní API Fetch a vzory async/await
- **Správu chyb**: Komplexní zpracování chyb a systémy zpětné vazby pro uživatele
- **Návrh uživatelské zkušenosti**: Stavy načítání, zprávy o úspěchu a obnova po chybách
- **Postupné vylepšování**: Formuláře, které fungují ve všech prohlížečích a s různými možnostmi

**Aplikace z praxe**: Vaše dovednosti ve vývoji formulářů můžete přímo využít v:
- **Aplikacích elektronického obchodování**: Procesech objednávek, registraci účtů a platebních formulářích
- **Podnikovém softwaru**: Systémech pro zadávání dat, rozhraních pro vytváření sestav a aplikacích pro pracovní postupy
- **Správě obsahu**: Publikačních platformách, obsahu vytvářeném uživateli a administračních rozhraních
- **Finančních aplikacích**: Bankovních rozhraních, investičních platformách a transakčních systémech
- **Zdravotnických systémech**: Pacientských portálech, plánování schůzek a formulářích zdravotních záznamů
- **Vzdělávacích platformách**: Registraci do kurzů, nástrojích pro hodnocení a systémech řízení výuky

**Získané profesní dovednosti**: Nyní dokážete:
- **Navrhovat** přístupné formuláře, které fungují pro všechny uživatele včetně osob se zdravotním postižením
- **Implementovat** bezpečné ověřování formulářů, které předchází poškození dat a bezpečnostním zranitelnostem
- **Vytvářet** responzivní uživatelská rozhraní, která poskytují jasnou zpětnou vazbu a pokyny
- **Ladit** složité interakce formulářů pomocí vývojářských nástrojů prohlížeče a analýzy sítě
- **Optimalizovat** výkon formulářů pomocí efektivního zpracování dat a strategií ověřování

**Osvojené koncepty vývoje frontendu**:
- **Architektura řízená událostmi**: Zpracování uživatelských interakcí a systémy reakcí
- **Asynchronní programování**: Neblokující komunikace se serverem a zpracování chyb
- **Ověřování dat**: Kontroly zabezpečení a integrity na straně klienta i serveru
- **Návrh uživatelské zkušenosti**: Intuitivní rozhraní, která uživatele vedou k úspěchu
- **Inženýrství přístupnosti**: Inkluzivní design, který vyhovuje různorodým potřebám uživatelů

**Další úroveň**: Jste připraveni prozkoumat pokročilé knihovny formulářů, implementovat složitá pravidla ověřování nebo vytvořit systémy pro sběr dat na podnikové úrovni!

🌟 **Úspěch odemčen**: Vytvořili jste kompletní systém zpracování formulářů s profesionálním ověřováním, zpracováním chyb a vzory pro skvělou uživatelskou zkušenost!

---



---

## Výzva s agentem GitHub Copilot 🚀

Pomocí režimu agenta splňte následující výzvu:

**Popis:** Vylepšete registrační formulář o komplexní validaci na straně klienta a zpětnou vazbu pro uživatele. Tato výzva vám pomůže procvičit validaci formulářů, zpracování chyb a zlepšování uživatelského prostředí pomocí interaktivní zpětné vazby.

**Zadání:** Vytvořte kompletní systém validace registračního formuláře, který zahrnuje: 1) Zpětnou vazbu k validaci každého pole v reálném čase během psaní uživatele, 2) Vlastní validační zprávy, které se zobrazují pod každým vstupním polem, 3) Pole pro potvrzení hesla s validací shody, 4) Vizuální indikátory (například zelené zatržítko u platných polí a červená varování u neplatných), 5) Tlačítko pro odeslání, které se aktivuje pouze po úspěšném splnění všech validací. Použijte atributy validace HTML5, CSS pro stylování stavů validace a JavaScript pro interaktivní chování.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Zobrazte v HTML chybovou zprávu, pokud uživatel již existuje.

Zde je příklad toho, jak může přihlašovací stránka vypadat po přidání trochy stylování:

![Snímek obrazovky přihlašovací stránky po přidání stylů CSS](../../../../translated_images/cs/result.96ef01f607bf856a.webp)

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/44)

## Opakování a samostudium

Vývojáři při tvorbě formulářů projevili velkou kreativitu, zejména pokud jde o strategie validace. Seznamte se s různými postupy při vyplňování formulářů na [CodePen](https://codepen.io); najdete nějaké zajímavé a inspirativní formuláře?

## Zadání

[Nastylujte svou bankovní aplikaci](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->