# Vytvoření bankovní aplikace, část 1: HTML šablony a trasy ve webové aplikaci

```mermaid
journey
    title Your Banking App Development Journey
    section SPA Fundamentals
      Understand single-page apps: 3: Student
      Learn template concepts: 4: Student
      Master DOM manipulation: 4: Student
    section Routing Systems
      Implement client-side routing: 4: Student
      Handle browser history: 5: Student
      Create navigation systems: 5: Student
    section Professional Patterns
      Build modular architecture: 5: Student
      Apply best practices: 5: Student
      Create user experiences: 5: Student
```

Když navigační počítač Apolla 11 v roce 1969 navigoval k Měsíci, musel přepínat mezi různými programy, aniž by restartoval celý systém. Moderní webové aplikace fungují podobně – mění to, co vidíte, aniž by se znovu načítalo úplně všechno. Výsledkem je plynulý a pohotový zážitek, který dnes uživatelé očekávají.

Na rozdíl od tradičních webů, které při každé interakci znovu načítají celé stránky, moderní webové aplikace aktualizují pouze ty části, které se musí změnit. Tento přístup, podobně jako když řízení mise přepíná mezi různými obrazovkami a přitom udržuje nepřetržitou komunikaci, vytváří plynulý zážitek, na který jsme si zvykli.

Tady je přehled, v čem se tak výrazně liší:

| Aspekt | Tradiční více-stránkové aplikace | Moderní jednostránkové aplikace |
|--------|----------------------------|-------------------------|
| **Navigace** | Úplné znovunačtení stránky pro každou obrazovku | Okamžité přepínání obsahu |
| **Výkon** | Pomalejší kvůli stahování celého HTML | Rychlejší díky částečným aktualizacím |
| **Uživatelský zážitek** | Rušivé problikávání stránek | Plynulé přechody podobné aplikacím |
| **Sdílení dat** | Mezi stránkami obtížné | Snadná správa stavu |
| **Vývoj** | Je třeba udržovat více souborů HTML | Jediný soubor HTML s dynamickými šablonami |

**Pochopení vývoje:**
- **Tradiční aplikace** vyžadují požadavky na server při každé navigaci
- **Moderní jednostránkové aplikace** se načtou jednou a dynamicky aktualizují obsah pomocí JavaScriptu
- **Očekávání uživatelů** nyní upřednostňují okamžité a plynulé interakce
- **Výhody z hlediska výkonu** zahrnují nižší spotřebu přenosových dat a rychlejší odezvu

V této lekci vytvoříme bankovní aplikaci s několika obrazovkami, které na sebe plynule navazují. Podobně jako vědci používají modulární přístroje, které lze přizpůsobit různým experimentům, využijeme HTML šablony jako opakovaně použitelné komponenty, které lze podle potřeby zobrazit.

Budete pracovat s HTML šablonami (opakovaně použitelnými předlohami pro různé obrazovky), směrováním v JavaScriptu (systémem, který přepíná mezi obrazovkami) a rozhraním historie prohlížeče (které zajišťuje očekávané fungování tlačítka Zpět). Jde o stejné základní techniky, které používají frameworky jako React, Vue a Angular.

Na konci budete mít funkční bankovní aplikaci, která předvede profesionální principy jednostránkových aplikací.

```mermaid
mindmap
  root((Single-Page Applications))
    Architecture
      Template System
      Client-side Routing
      State Management
      Event Handling
    Templates
      Reusable Components
      Dynamic Content
      DOM Manipulation
      Content Switching
    Routing
      URL Management
      History API
      Navigation Logic
      Browser Integration
    User Experience
      Fast Navigation
      Smooth Transitions
      Consistent State
      Modern Interactions
    Performance
      Reduced Server Requests
      Faster Page Transitions
      Efficient Resource Usage
      Better Responsiveness
```

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/41)

### Co budete potřebovat

K otestování bankovní aplikace budeme potřebovat místní webový server. Nainstalujte [Node.js](https://nodejs.org) a spusťte `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"` ze složky obsahující váš soubor `index.html`. Otevřete `http://localhost:3000` v prohlížeči. Možnost proxy zpřístupní vaši aplikaci, i když obnovíte trasu, například `/login`.

### Příprava

V počítači vytvořte složku s názvem `bank` a uvnitř soubor s názvem `index.html`. Začneme touto [základní šablonou](https://en.wikipedia.org/wiki/Boilerplate_code) HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bank App</title>
  </head>
  <body>
    <!-- This is where you'll work -->
  </body>
</html>
```

**Tato základní šablona poskytuje:**
- **Vytváří** strukturu dokumentu HTML5 se správnou deklarací DOCTYPE
- **Nastavuje** kódování znaků UTF-8 pro podporu mezinárodních textů
- **Umožňuje** responzivní návrh pomocí meta značky viewport pro kompatibilitu s mobilními zařízeními
- **Nastavuje** výstižný název, který se zobrazuje na kartě prohlížeče
- **Vytváří** čistou část body, ve které sestavíme naši aplikaci

> 📁 **Náhled struktury projektu**
> 
> **Na konci této lekce bude váš projekt obsahovat:**
> ```
> bank/
> ├── index.html      <!-- Main HTML with templates -->
> ├── app.js          <!-- Routing and navigation logic -->
> └── style.css       <!-- (Optional for future lessons) -->
> ```
> 
> **Účel souborů:**
> - **index.html**: Obsahuje všechny šablony a poskytuje strukturu aplikace
> - **app.js**: Zajišťuje směrování, navigaci a správu šablon
> - **Šablony**: Definují uživatelské rozhraní pro přihlašovací obrazovku, nástěnku a další obrazovky

---

## HTML šablony

Šablony řeší zásadní problém vývoje webu. Když Gutenberg ve 40. letech 15. století vynalezl knihtisk s pohyblivými literami, uvědomil si, že místo vyřezávání celých stránek může vytvořit opakovaně použitelné bloky písmen a skládat je podle potřeby. HTML šablony fungují na stejném principu – místo vytváření samostatných souborů HTML pro každou obrazovku definujete opakovaně použitelné struktury, které lze v případě potřeby zobrazit.

```mermaid
flowchart TD
    A["📋 Template Definition"] --> B["💬 Hidden in DOM"]
    B --> C["🔍 JavaScript Finds Template"]
    C --> D["📋 Clone Template Content"]
    D --> E["🔗 Attach to Visible DOM"]
    E --> F["👁️ User Sees Content"]
    
    G["Login Template"] --> A
    H["Dashboard Template"] --> A
    I["Future Templates"] --> A
    
    style A fill:#e3f2fd
    style D fill:#e8f5e8
    style F fill:#fff3e0
    style B fill:#f3e5f5
```

Šablony si představte jako předlohy pro různé části aplikace. Stejně jako architekt vytvoří jednu předlohu a použije ji vícekrát, místo aby znovu kreslil stejné místnosti, vytvoříme šablony jednou a podle potřeby z nich vytváříme instance. Prohlížeč tyto šablony ponechá skryté, dokud je JavaScript neaktivuje.

Pokud chcete pro webovou stránku vytvořit více obrazovek, jedním řešením je vytvořit samostatný soubor HTML pro každou obrazovku, kterou chcete zobrazit. Toto řešení má však několik nevýhod:

- Při přepnutí obrazovky musíte znovu načíst celé HTML, což může být pomalé.
- Sdílení dat mezi různými obrazovkami je obtížné.

Další možností je mít pouze jeden soubor HTML a definovat v něm více [HTML šablon](https://developer.mozilla.org/docs/Web/HTML/Element/template) pomocí prvku `<template>`. Šablona je opakovaně použitelný blok HTML, který prohlížeč nezobrazuje a který je třeba za běhu vytvořit pomocí JavaScriptu.

### Pojďme ji vytvořit

Vytvoříme bankovní aplikaci se dvěma hlavními obrazovkami: přihlašovací stránkou a nástěnkou. Nejprve do těla HTML přidáme zástupný prvek – právě zde se zobrazí všechny naše různé obrazovky:

```html
<div id="app">Loading...</div>
```

**Vysvětlení zástupného prvku:**
- **Vytváří** kontejner s ID „app“, ve kterém se budou zobrazovat všechny obrazovky
- **Zobrazuje** zprávu o načítání, dokud JavaScript neinicializuje první obrazovku
- **Poskytuje** jediné místo pro připojení dynamického obsahu
- **Umožňuje** snadné vyhledání z JavaScriptu pomocí `document.getElementById()`

> 💡 **Tip**: Protože obsah tohoto prvku bude nahrazen, můžeme do něj vložit zprávu nebo ukazatel načítání, který se zobrazí během načítání aplikace.

Dále do HTML přidáme šablonu přihlašovací stránky. Prozatím do ní vložíme pouze nadpis a část obsahující odkaz, který použijeme k navigaci.

```html
<template id="login">
  <h1>Bank App</h1>
  <section>
    <a href="/dashboard">Login</a>
  </section>
</template>
```

**Vysvětlení přihlašovací šablony:**
- **Definuje** šablonu s jedinečným identifikátorem „login“, podle kterého ji vyhledá JavaScript
- **Obsahuje** hlavní nadpis, který určuje značku aplikace
- **Obsahuje** sémantický prvek `<section>` pro seskupení souvisejícího obsahu
- **Poskytuje** navigační odkaz, který přesměruje uživatele na nástěnku

Poté přidáme další HTML šablonu pro stránku nástěnky. Tato stránka bude obsahovat různé části:

- Hlavičku s názvem a odkazem pro odhlášení
- Aktuální zůstatek bankovního účtu
- Seznam transakcí zobrazený v tabulce

```html
<template id="dashboard">
  <header>
    <h1>Bank App</h1>
    <a href="/login">Logout</a>
  </header>
  <section>
    Balance: 100$
  </section>
  <section>
    <h2>Transactions</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Object</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </section>
</template>
```

**Pojďme si vysvětlit jednotlivé části nástěnky:**
- **Strukturuje** stránku pomocí sémantického prvku `<header>` obsahujícího navigaci
- **Zobrazuje** název aplikace na všech obrazovkách jednotně, aby posiloval značku
- **Poskytuje** odkaz pro odhlášení, který přesměruje zpět na přihlašovací obrazovku
- **Zobrazuje** aktuální zůstatek účtu ve vyhrazené části
- **Organizuje** údaje o transakcích pomocí správně strukturované tabulky HTML
- **Definuje** záhlaví tabulky pro sloupce Datum, Objekt a Částka
- **Ponechává** tělo tabulky prázdné pro pozdější dynamické vložení obsahu

> 💡 **Tip**: Pokud chcete při vytváření HTML šablon vidět, jak budou vypadat, můžete zakomentovat řádky `<template>` a `</template>` tak, že je uzavřete do `<!-- -->`.

### 🔄 **Ověření porozumění**
**Pochopení systému šablon**: Než začnete implementovat JavaScript, ujistěte se, že rozumíte:
- ✅ Rozdílu mezi šablonami a běžnými prvky HTML
- ✅ Proč šablony zůstávají skryté, dokud je neaktivuje JavaScript
- ✅ Významu sémantické struktury HTML v šablonách
- ✅ Jak šablony umožňují vytvářet opakovaně použitelné komponenty uživatelského rozhraní

**Rychlý test**: Co se stane, když z okolí HTML odstraníte značky `<template>`?
*Odpověď: Obsah se okamžitě zobrazí a přestane fungovat jako šablona*

**Výhody architektury**: Šablony přinášejí:
- **Opakovanou použitelnost**: Jedna definice, více instancí
- **Výkon**: Žádné zbytečné zpracování HTML
- **Snadnou údržbu**: Centralizovanou strukturu uživatelského rozhraní
- **Flexibilitu**: Dynamické přepínání obsahu

✅ Proč podle vás u šablon používáme atributy `id`? Mohli bychom použít něco jiného, například třídy?

## Oživení šablon pomocí JavaScriptu

Teď musíme zajistit, aby naše šablony fungovaly. Podobně jako 3D tiskárna převádí digitální předlohu na fyzický objekt, JavaScript převádí naše skryté šablony na viditelné interaktivní prvky, které uživatelé mohou vidět a používat.

Tento proces se řídí třemi opakujícími se kroky, které tvoří základ moderního vývoje webu. Jakmile tento vzorec pochopíte, poznáte ho v mnoha frameworcích a knihovnách.

Pokud si aktuální soubor HTML otevřete v prohlížeči, zjistíte, že zůstane zobrazeno `Loading...`. Je to proto, že musíme přidat kód JavaScriptu, který vytvoří instance HTML šablon a zobrazí je.

Vytvoření instance šablony obvykle probíhá ve 3 krocích:

1. Vyhledejte prvek šablony v DOM, například pomocí [`document.getElementById`](https://developer.mozilla.org/docs/Web/API/Document/getElementById).
2. Naklonujte prvek šablony pomocí [`cloneNode`](https://developer.mozilla.org/docs/Web/API/Node/cloneNode).
3. Připojte ho v DOM pod viditelný prvek, například pomocí [`appendChild`](https://developer.mozilla.org/docs/Web/API/Node/appendChild).

```mermaid
flowchart TD
    A[🔍 Step 1: Find Template] --> B[📋 Step 2: Clone Template]
    B --> C[🔗 Step 3: Attach to DOM]
    
    A1["document.getElementById('login')"] --> A
    B1["template.content.cloneNode(true)"] --> B  
    C1["app.appendChild(view)"] --> C
    
    C --> D[👁️ Template Visible to User]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Postup krok za krokem:**
- **Krok 1** vyhledá skrytou šablonu ve struktuře DOM
- **Krok 2** vytvoří pracovní kopii, kterou lze bezpečně upravovat
- **Krok 3** vloží kopii do viditelné oblasti stránky
- **Výsledkem** je funkční obrazovka, se kterou mohou uživatelé pracovat

✅ Proč musíme šablonu před připojením k DOM naklonovat? Co myslíte, že by se stalo, kdybychom tento krok přeskočili?

### Úkol

Vytvořte ve složce projektu nový soubor s názvem `app.js` a importujte ho do části `<head>` ve svém HTML:

```html
<script src="app.js" defer></script>
```

**Vysvětlení importu skriptu:**
- **Propojuje** soubor JavaScriptu s dokumentem HTML
- **Používá** atribut `defer`, aby se skript spustil až po dokončení zpracování HTML
- **Umožňuje** přístup ke všem prvkům DOM, protože před spuštěním skriptu jsou již plně načtené
- **Dodržuje** moderní doporučené postupy pro načítání skriptů a výkon

Nyní v souboru `app.js` vytvoříme novou funkci `updateRoute`:

```js
function updateRoute(templateId) {
  const template = document.getElementById(templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Co se děje, krok za krokem:**
- **Vyhledá** prvek šablony pomocí jeho jedinečného ID
- **Vytvoří** hlubokou kopii obsahu šablony pomocí `cloneNode(true)`
- **Najde** kontejner aplikace, ve kterém se zobrazí obsah
- **Vymaže** veškerý stávající obsah kontejneru aplikace
- **Vloží** obsah naklonované šablony do viditelné části DOM

Nyní zavolejte tuto funkci s jednou ze šablon a podívejte se na výsledek.

```js
updateRoute('login');
```

**Co toto volání funkce provede:**
- **Aktivuje** přihlašovací šablonu předáním jejího ID jako parametru
- **Ukazuje**, jak programově přepínat mezi různými obrazovkami aplikace
- **Zobrazuje** přihlašovací obrazovku místo zprávy „Loading...“

✅ K čemu slouží tento kód `app.innerHTML = '';`? Co se stane bez něj?

## Vytváření tras

Směrování v podstatě spočívá v přiřazování URL ke správnému obsahu. Představte si, jak první telefonní operátoři používali ústředny k propojení hovorů – přijali příchozí požadavek a přesměrovali ho na správné místo. Podobně funguje směrování na webu: přijme požadavek s URL a určí, jaký obsah zobrazit.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📌 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

Tradičně tuto činnost zajišťovaly webové servery tím, že pro různé URL poskytovaly různé soubory HTML. Protože vytváříme jednostránkovou aplikaci, musíme směrování zajistit sami pomocí JavaScriptu. Tento přístup nám poskytuje větší kontrolu nad uživatelským zážitkem a výkonem.

```mermaid
flowchart LR
    A["🌐 URL Path<br/>/dashboard"] --> B["🗺️ Routes Object<br/>Lookup"]
    B --> C["🎯 Template ID<br/>'dashboard'"]
    C --> D["📄 Find Template<br/>getElementById"]
    D --> E["👁️ Display Screen<br/>Clone & Append"]
    
    F["📍 /login"] --> G["🎯 'login'"]
    H["📍 /unknown"] --> I["❌ Not Found"]
    I --> J["🔄 Redirect to /login"]
    
    style B fill:#e3f2fd
    style E fill:#e8f5e8
    style I fill:#ffebee
    style J fill:#fff3e0
```

**Vysvětlení průběhu směrování:**
- **Změny URL** spouštějí vyhledání v konfiguraci tras
- **Platné trasy** odpovídají konkrétním ID šablon určeným k vykreslení
- **Neplatné trasy** spouštějí záložní chování, které předchází chybovým stavům
- **Vykreslení šablony** probíhá ve třech krocích, které jsme si ukázali dříve

V souvislosti s webovou aplikací označujeme jako *směrování* záměr mapovat **URL** na konkrétní obrazovky, které se mají zobrazit. Na webu s více soubory HTML k tomu dochází automaticky, protože cesty k souborům se promítají do URL. Například v projektu s těmito soubory:

```
mywebsite/index.html
mywebsite/login.html
mywebsite/admin/index.html
```

Pokud vytvoříte webový server s `mywebsite` jako kořenovým adresářem, mapování URL bude následující:

```
https://site.com            --> mywebsite/index.html
https://site.com/login.html --> mywebsite/login.html
https://site.com/admin/     --> mywebsite/admin/index.html
```

Naše webová aplikace však používá jediný soubor HTML obsahující všechny obrazovky, takže nám toto výchozí chování nepomůže. Toto mapování musíme vytvořit ručně a pomocí JavaScriptu aktualizovat zobrazenou šablonu.

### Úkol

K implementaci [mapy](https://en.wikipedia.org/wiki/Associative_array) mezi cestami URL a našimi šablonami použijeme jednoduchý objekt. Přidejte tento objekt na začátek souboru `app.js`.

```js
const routes = {
  '/login': { templateId: 'login' },
  '/dashboard': { templateId: 'dashboard' },
};
```

**Vysvětlení konfigurace tras:**
- **Definuje** mapování mezi cestami URL a identifikátory šablon
- **Používá** syntaxi objektu, kde klíče představují cesty URL a hodnoty obsahují informace o šabloně
- **Umožňuje** snadno zjistit, kterou šablonu zobrazit pro libovolnou zadanou URL
- **Poskytuje** škálovatelnou strukturu pro budoucí přidávání nových tras

Nyní trochu upravíme funkci `updateRoute` . Místo přímého předání hodnoty `templateId` jako argumentu ji chceme získat tak, že nejprve zjistíme aktuální URL a poté pomocí naší mapy získáme odpovídající ID šablony. Můžeme použít [`window.location.pathname`](https://developer.mozilla.org/docs/Web/API/Location/pathname) k získání samotné části URL obsahující cestu.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Co se zde děje:**
- **Získá** aktuální cestu z URL v prohlížeči pomocí `window.location.pathname`
- **Vyhledá** odpovídající konfiguraci trasy v našem objektu tras
- **Získá** ID šablony z konfigurace trasy
- **Použije** stejný postup vykreslení šablony jako dříve
- **Vytvoří** dynamický systém reagující na změny URL

Zde jsme přiřadili deklarované trasy k odpovídajícím šablonám. Správnou funkčnost můžete ověřit ruční změnou URL v prohlížeči.

✅ Co se stane, když do URL zadáte neznámou cestu? Jak bychom to mohli vyřešit?

## Přidání navigace

Když už máme směrování, uživatelé potřebují způsob, jak se v aplikaci pohybovat. Tradiční weby při kliknutí na odkazy znovu načítají celé stránky, ale my chceme aktualizovat URL i obsah bez opětovného načítání stránky. Výsledkem je plynulejší práce podobná přepínání mezi různými zobrazeními v desktopových aplikacích.

Musíme koordinovat dvě věci: aktualizaci URL v prohlížeči, aby si uživatelé mohli stránky ukládat do záložek a sdílet odkazy, a zobrazení odpovídajícího obsahu. Při správné implementaci vznikne plynulá navigace, kterou uživatelé od moderních aplikací očekávají.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

### 🔄 **Ověření znalostí**
**Architektura jednostránkové aplikace**: Ověřte si, že rozumíte celému systému:
- ✅ Jak se směrování na straně klienta liší od tradičního směrování na straně serveru?
- ✅ Proč je History API nezbytné pro správnou navigaci v SPA?
- ✅ Jak šablony umožňují dynamický obsah bez opětovného načítání stránek?
- ✅ Jakou roli hraje zpracování událostí při zachytávání navigace?

**Integrace systému**: Vaše SPA ukazuje:
- **Správa šablon**: Opakovaně použitelné komponenty rozhraní s dynamickým obsahem
- **Směrování na straně klienta**: Správa URL bez požadavků na server
- **Architektura řízená událostmi**: Pohotová navigace a interakce s uživatelem
- **Integrace s prohlížečem**: Správná podpora historie a tlačítek zpět/vpřed
- **Optimalizace výkonu**: Rychlé přechody a menší zatížení serveru

**Profesionální návrhové vzory**: Implementovali jste:
- **Oddělení modelu a zobrazení**: Šablony oddělené od aplikační logiky
- **Správa stavu**: Stav URL synchronizovaný se zobrazeným obsahem
- **Progresivní vylepšování**: JavaScript rozšiřuje základní funkčnost HTML
- **Uživatelský zážitek**: Plynulá navigace jako v aplikaci bez opětovného načítání stránek

> � **Pohled na architekturu**: Komponenty navigačního systému
>
> **Co vytváříte:**
> - **🔄 Správa URL**: Aktualizuje adresní řádek prohlížeče bez opětovného načítání stránky
> - **📋 Systém šablon**: Dynamicky mění obsah podle aktuální trasy  
> - **📚 Integrace historie**: Zachovává funkčnost tlačítek prohlížeče zpět/vpřed
> - **🛡️ Zpracování chyb**: Šetrná náhradní řešení pro neplatné nebo chybějící trasy
>
> **Jak komponenty spolupracují:**
> - **Naslouchá** navigačním událostem (kliknutí, změny historie)
> - **Aktualizuje** URL pomocí History API
> - **Vykreslí** odpovídající šablonu pro novou trasu
> - **Zajišťuje** plynulý uživatelský zážitek v celém procesu

Dalším krokem v naší aplikaci je přidat možnost přecházet mezi stránkami bez nutnosti ručně měnit URL. To zahrnuje dvě věci:

  1. Aktualizaci aktuální URL
  2. Aktualizaci zobrazené šablony podle nové URL

O druhou část jsme se již postarali pomocí funkce `updateRoute` , takže musíme zjistit, jak aktualizovat aktuální URL.

Budeme muset použít JavaScript, konkrétně [`history.pushState`](https://developer.mozilla.org/docs/Web/API/History/pushState) , které umožňuje aktualizovat URL a vytvořit nový záznam v historii prohlížení bez opětovného načtení HTML.

> ⚠️ **Důležitá poznámka**: Přestože lze HTML element odkazu [`<a href>`](https://developer.mozilla.org/docs/Web/HTML/Element/a) použít samostatně k vytvoření hypertextových odkazů na různé URL, prohlížeč ve výchozím nastavení znovu načte HTML. Při zpracování směrování pomocí vlastního JavaScriptu je nutné tomuto chování zabránit pomocí funkce preventDefault() u události kliknutí.

### Úkol

Vytvořme novou funkci, kterou můžeme použít k navigaci v aplikaci:

```js
function navigate(path) {
  window.history.pushState({}, path, path);
  updateRoute();
}
```

**Jak tato navigační funkce funguje:**
- **Aktualizuje** URL v prohlížeči na novou cestu pomocí `history.pushState`
- **Přidá** nový záznam do zásobníku historie prohlížeče pro správnou podporu tlačítek zpět/vpřed
- **Spustí** funkci `updateRoute()` pro zobrazení odpovídající šablony
- **Zachovává** fungování jednostránkové aplikace bez opětovného načítání stránek

Tato metoda nejprve aktualizuje aktuální URL podle zadané cesty a poté aktualizuje šablonu. Vlastnost `window.location.origin` vrací kořen URL, což nám umožňuje sestavit úplnou URL ze zadané cesty.

Nyní, když máme tuto funkci, můžeme vyřešit problém, kdy cesta neodpovídá žádné definované trase. Upravíme funkci `updateRoute` tak, aby při nenalezení shody použila jednu z existujících tras jako náhradní řešení.

```js
function updateRoute() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    return navigate('/login');
  }

  const template = document.getElementById(route.templateId);
  const view = template.content.cloneNode(true);
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.appendChild(view);
}
```

**Důležité body k zapamatování:**
- **Ověří** , zda pro aktuální cestu existuje trasa
- **Přesměruje** na přihlašovací stránku při přístupu k neplatné trase
- **Poskytuje** náhradní mechanismus, který zabraňuje nefunkční navigaci
- **Zajišťuje** , že uživatelé vždy uvidí platnou obrazovku, a to i při nesprávné URL

Pokud trasu nelze najít, přesměrujeme nyní uživatele na stránku `login` .

Nyní vytvoříme funkci, která získá URL při kliknutí na odkaz a zabrání výchozímu chování odkazu v prohlížeči:

```js
function onLinkClick(event) {
  event.preventDefault();
  navigate(event.target.href);
}
```

**Jak funguje tento obslužný kód kliknutí:**
- **Zabrání** výchozímu chování odkazu v prohlížeči pomocí `preventDefault()`
- **Získá** cílovou URL z elementu odkazu, na který uživatel klikl
- **Zavolá** naši vlastní navigační funkci místo opětovného načtení stránky
- **Zachovává** plynulé fungování jednostránkové aplikace

```html
<a href="/dashboard" onclick="onLinkClick(event)">Login</a>
...
<a href="/login" onclick="onLinkClick(event)">Logout</a>
```

**Co zajišťuje toto navázání onclick:**
- **Propojí** každý odkaz s naším vlastním navigačním systémem
- **Předá** událost kliknutí naší funkci `onLinkClick` ke zpracování
- **Umožňuje** plynulou navigaci bez opětovného načítání stránek
- **Zachovává** správnou strukturu URL, kterou si uživatelé mohou uložit do záložek nebo sdílet

Atribut [`onclick`](https://developer.mozilla.org/docs/Web/API/GlobalEventHandlers/onclick) propojuje událost `click` s kódem JavaScriptu, zde s voláním funkce `navigate()` .

Zkuste na tyto odkazy kliknout. Nyní byste měli být schopni přecházet mezi různými obrazovkami aplikace.

✅ Metoda `history.pushState` je součástí standardu HTML5 a je implementována ve [všech moderních prohlížečích](https://caniuse.com/?search=pushState). Pokud vytváříte webovou aplikaci pro starší prohlížeče, můžete místo tohoto API použít trik: pomocí [znaku hash (`#`)](https://en.wikipedia.org/wiki/URI_fragment) před cestou můžete implementovat směrování, které funguje s běžnou navigací pomocí odkazů a nenačítá stránku znovu, protože jeho účelem bylo vytvářet interní odkazy v rámci stránky.

## Zprovoznění tlačítek Zpět a Vpřed

Tlačítka Zpět a Vpřed jsou základem prohlížení webu, podobně jako mohou řídicí pracovníci NASA během vesmírných misí kontrolovat předchozí stavy systémů. Uživatelé očekávají, že tato tlačítka budou fungovat, a pokud nefungují, narušuje to očekávaný způsob prohlížení.

Naše jednostránková aplikace potřebuje další nastavení, aby to podporovala. Prohlížeč udržuje zásobník historie (do kterého jsme přidávali záznamy pomocí `history.pushState`), ale když uživatelé touto historií procházejí, naše aplikace musí odpovídajícím způsobem aktualizovat zobrazený obsah.

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant App
    participant Template
    
    User->>Browser: Clicks "Login" link
    Browser->>App: onclick event triggered
    App->>App: preventDefault() & navigate('/dashboard')
    App->>Browser: history.pushState('/dashboard')
    Browser->>Browser: URL updates to /dashboard
    App->>App: updateRoute() called
    App->>Template: Find & clone dashboard template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display dashboard screen
    
    Note over User,Template: User clicks browser back button
    
    User->>Browser: Clicks back button
    Browser->>Browser: History moves back to /login
    Browser->>App: popstate event fired
    App->>App: updateRoute() called automatically
    App->>Template: Find & clone login template
    Template->>App: Return cloned content
    App->>Browser: Replace app content with template
    Browser->>User: Display login screen
```

**Klíčové body interakce:**
- **Akce uživatele** spouštějí navigaci kliknutím nebo pomocí tlačítek prohlížeče
- **Aplikace zachytává** kliknutí na odkazy, aby zabránila opětovnému načítání stránek
- **History API** spravuje změny URL a zásobník historie prohlížeče
- **Šablony** zajišťují strukturu obsahu pro každou obrazovku
- **Nasluchače událostí** zajišťují, že aplikace reaguje na všechny typy navigace

Použití `history.pushState` vytváří nové záznamy v historii prohlížení. Můžete to ověřit podržením *tlačítka Zpět* v prohlížeči, který by měl zobrazit něco podobného:

![Snímek obrazovky s historií prohlížení](../../../../translated_images/cs/history.7fdabbafa521e064.webp)

Pokud několikrát kliknete na tlačítko Zpět, uvidíte, že se aktuální URL mění a historie se aktualizuje, ale stále se zobrazuje stejná šablona.

Je to proto, že aplikace neví, že má zavolat `updateRoute()` pokaždé, když se změní historie. Když se podíváte do [`history.pushState` dokumentace](https://developer.mozilla.org/docs/Web/API/History/pushState), uvidíte, že při změně stavu – tedy při přechodu na jinou URL – se spustí událost [`popstate`](https://developer.mozilla.org/docs/Web/API/Window/popstate_event) . Pomocí ní tento problém vyřešíme.

### Úkol

Abychom zajistili aktualizaci zobrazené šablony při změně historie prohlížeče, připojíme novou funkci, která volá `updateRoute()`. Uděláme to na konci souboru `app.js` :

```js
window.onpopstate = () => updateRoute();
updateRoute();
```

**Jak funguje tato integrace historie:**
- **Naslouchá** událostem `popstate` , ke kterým dochází při navigaci pomocí tlačítek prohlížeče
- **Používá** šipkovou funkci pro stručný zápis obslužné funkce události
- **Volá** `updateRoute()` automaticky při každé změně stavu historie
- **Inicializuje** aplikaci zavoláním `updateRoute()` při prvním načtení stránky
- **Zajišťuje** zobrazení správné šablony bez ohledu na způsob navigace

> 💡 **Tip pro pokročilé**: Použili jsme zde [šipkovou funkci](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions) pro stručnější deklaraci obslužné funkce události `popstate` , ale běžná funkce by fungovala stejně.

Zde je video pro připomenutí šipkových funkcí:

[![Šipkové funkce](https://img.youtube.com/vi/OP6eEbOj2sc/0.jpg)](https://youtube.com/watch?v=OP6eEbOj2sc "Arrow Functions")

> 🎥 Kliknutím na obrázek výše zobrazíte video o šipkových funkcích.

Nyní zkuste použít tlačítka Zpět a Vpřed v prohlížeči a ověřte, že se zobrazená trasa tentokrát správně aktualizuje.

### ⚡ **Co můžete udělat během následujících 5 minut**
- [ ] Otestujte navigaci bankovní aplikace pomocí tlačítek prohlížeče Zpět/Vpřed
- [ ] Zkuste ručně zadat různé URL do adresního řádku a otestovat směrování
- [ ] Otevřete DevTools v prohlížeči a prozkoumejte, jak se šablony klonují do DOM
- [ ] Experimentujte s přidáním příkazů console.log pro sledování průběhu směrování

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Vyplňte kvíz po lekci a pochopte koncepty architektury SPA
- [ ] Přidejte styly CSS, aby šablony vaší bankovní aplikace vypadaly profesionálně
- [ ] Splňte úkol se stránkou chyby 404 a správným zpracováním chyb
- [ ] Splňte úkol se stránkou s poděkováním a dalšími funkcemi směrování
- [ ] Přidejte stavy načítání a přechody při změně šablon

### 📅 **Vaše týdenní cesta vývojem SPA**
- [ ] Dokončete celou bankovní aplikaci včetně formulářů, správy dat a jejich trvalého ukládání
- [ ] Přidejte pokročilé funkce směrování, například parametry a vnořené trasy
- [ ] Implementujte navigační ochrany a směrování podle stavu ověření
- [ ] Vytvořte opakovaně použitelné komponenty šablon a knihovnu komponent
- [ ] Přidejte animace a přechody pro plynulejší uživatelský zážitek
- [ ] Nasaďte svou SPA na hostingovou platformu a správně nakonfigurujte směrování

### 🌟 **Měsíc k mistrovství v architektuře frontendu**
- [ ] Vytvářejte komplexní SPA pomocí moderních frameworků, jako jsou React, Vue nebo Angular
- [ ] Naučte se pokročilé vzory a knihovny pro správu stavu
- [ ] Osvojte si nástroje pro sestavování a vývojové postupy pro SPA
- [ ] Implementujte funkce progresivní webové aplikace a provoz offline
- [ ] Prostudujte techniky optimalizace výkonu pro rozsáhlé SPA
- [ ] Přispívejte do open source projektů SPA a sdílejte své znalosti

## 🎯 Časový plán k ovládnutí jednostránkových aplikací

```mermaid
timeline
    title SPA Development & Modern Web Architecture Learning Progression
    
    section Foundation (20 minutes)
        Template Systems: HTML template elements
                        : DOM manipulation
                        : Content cloning
                        : Dynamic rendering
        
    section Routing Basics (30 minutes)
        Client-side Navigation: URL management
                              : History API
                              : Route mapping
                              : Event handling
        
    section User Experience (40 minutes)
        Navigation Polish: Browser integration
                         : Back button support
                         : Error handling
                         : Smooth transitions
        
    section Architecture Patterns (50 minutes)
        Professional SPAs: Component systems
                         : State management
                         : Performance optimization
                         : Error boundaries
        
    section Advanced Techniques (1 week)
        Framework Integration: React Router
                             : Vue Router
                             : Angular Router
                             : State libraries
        
    section Production Skills (1 month)
        Enterprise Development: Build systems
                              : Testing strategies
                              : Deployment pipelines
                              : Performance monitoring
```

### 🛠️ Shrnutí vaší sady nástrojů pro vývoj SPA

Po dokončení této lekce nyní ovládáte:
- **Architektura šablon**: Opakovaně použitelné HTML komponenty s dynamickým vykreslováním obsahu
- **Směrování na straně klienta**: Správa URL a navigace bez opětovného načítání stránek
- **Integrace s prohlížečem**: Použití History API a podpora tlačítek Zpět/Vpřed
- **Systémy řízené událostmi**: Zpracování navigace a správa uživatelských interakcí
- **Manipulace s DOM**: Klonování šablon, přepínání obsahu a správa elementů
- **Zpracování chyb**: Šetrná náhradní řešení pro neplatné trasy a chybějící obsah
- **Vzory pro optimalizaci výkonu**: Efektivní strategie načítání a vykreslování obsahu

**Využití v praxi**: Vaše dovednosti ve vývoji SPA lze přímo využít pro:
- **Moderní webové aplikace**: Vývoj v React, Vue, Angular a dalších frameworcích
- **Progresivní webové aplikace**: Aplikace schopné provozu offline s prostředím podobným nativním aplikacím
- **Podnikové řídicí panely**: Komplexní podnikové aplikace s více zobrazeními
- **Platformy elektronického obchodování**: Katalogy produktů, nákupní košíky a procesy dokončení objednávky
- **Správa obsahu**: Rozhraní pro dynamické vytváření a úpravy obsahu
- **Mobilní vývoj**: Hybridní aplikace využívající webové technologie

**Získané odborné dovednosti**: Nyní můžete:
- **Navrhovat** jednostránkové aplikace se správným oddělením jednotlivých oblastí
- **Implementovat** systémy směrování na straně klienta, které se přizpůsobují složitosti aplikace
- **Ladit** složité navigační toky pomocí vývojářských nástrojů prohlížeče
- **Optimalizovat** výkon aplikace prostřednictvím efektivní správy šablon
- **Navrhovat** uživatelské prostředí, které působí nativně a reaguje svižně

**Osvojené koncepty vývoje frontendu**:
- **Architektura komponent**: Opakovaně použitelné vzory uživatelského rozhraní a systémy šablon
- **Synchronizace stavu**: Správa stavu URL a historie prohlížeče
- **Programování řízené událostmi**: Zpracování interakcí uživatele a navigace
- **Optimalizace výkonu**: Efektivní manipulace s DOM a načítání obsahu
- **Návrh uživatelského prostředí**: Plynulé přechody a intuitivní navigace

**Další úroveň**: Jste připraveni prozkoumat moderní frontendové frameworky, pokročilou správu stavu nebo vytvářet komplexní podnikové aplikace!

🌟 **Odemčený úspěch**: Vytvořili jste profesionální základ jednostránkové aplikace využívající moderní vzory webové architektury!

---

## Výzva pro agenta GitHub Copilot 🚀

Použijte režim agenta a vyřešte následující výzvu:

**Popis:** Vylepšete bankovní aplikaci implementací ošetření chyb a šablony stránky 404 pro neplatné trasy, čímž zlepšíte uživatelské prostředí při přechodu na neexistující stránky.

**Zadání:** Vytvořte novou šablonu HTML s id "not-found", která zobrazí uživatelsky přívětivou chybovou stránku 404 se stylováním. Poté upravte logiku směrování v JavaScriptu tak, aby se tato šablona zobrazila při přechodu na neplatné adresy URL, a přidejte tlačítko „Přejít na domovskou stránku“, které přejde zpět na přihlašovací stránku.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Přidejte novou šablonu a trasu pro třetí stránku, která zobrazuje poděkování za tuto aplikaci.

**Cíle výzvy:**
- **Vytvořit** novou šablonu HTML s vhodnou strukturou obsahu
- **Přidat** novou trasu do konfiguračního objektu tras
- **Zahrnout** navigační odkazy na stránku s poděkováním i z ní
- **Otestovat**, že veškerá navigace správně funguje s historií prohlížeče

## Kvíz po přednášce

[Kvíz po přednášce](https://ff-quizzes.netlify.app/web/quiz/42)

## Opakování a samostudium

Směrování patří k překvapivě záludným částem vývoje webu, zejména když web přechází od obnovování stránek k obnovování stránek v jednostránkových aplikacích. Přečtěte si něco o tom, [jak služba Azure Static Web App](https://learn.microsoft.com/azure/static-web-apps/configuration?WT.mc_id=academic-77807-sagibbon) zpracovává směrování. Dokážete vysvětlit, proč jsou některá rozhodnutí popsaná v tomto dokumentu nezbytná?

**Další studijní materiály:**
- **Prozkoumejte**, jak oblíbené frameworky, jako jsou React Router a Vue Router, implementují směrování na straně klienta
- **Zjistěte**, jaké jsou rozdíly mezi směrováním založeným na hashi a směrováním pomocí History API
- **Seznamte se** s vykreslováním na straně serveru (SSR) a s tím, jak ovlivňuje strategie směrování
- **Prozkoumejte**, jak progresivní webové aplikace (PWA) zpracovávají směrování a navigaci

## Zadání

[Vylepšete směrování](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->