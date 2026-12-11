# Vytvořte vesmírnou hru, část 2: Vykreslete hrdinu a monstra na plátno

```mermaid
journey
    title Your Canvas Graphics Journey
    section Foundation
      Understand Canvas API: 3: Student
      Learn coordinate system: 4: Student
      Draw basic shapes: 4: Student
    section Image Handling
      Load game assets: 4: Student
      Handle async loading: 5: Student
      Position sprites: 5: Student
    section Game Rendering
      Create game screen: 5: Student
      Build formations: 5: Student
      Optimize performance: 4: Student
```

Canvas API je jednou z nejvýkonnějších funkcí webového vývoje pro vytváření dynamické a interaktivní grafiky přímo v prohlížeči. V této lekci přeměníme prázdný HTML prvek `<canvas>` na herní svět plný hrdinů a monster. Představte si plátno jako digitální kreslicí plochu, na které se kód mění ve vizuální podobu.

Navážeme na to, co jste se naučili v předchozí lekci, a nyní se ponoříme do vizuální stránky. Naučíte se načítat a zobrazovat herní sprity, přesně umisťovat prvky a vytvořit vizuální základ své vesmírné hry. Tím překlenete rozdíl mezi statickými webovými stránkami a dynamickými interaktivními zážitky.

Na konci této lekce budete mít kompletní herní scénu se správně umístěnou hrdinskou lodí a formacemi nepřátel připravenými k boji. Pochopíte, jak moderní hry vykreslují grafiku v prohlížečích, a získáte dovednosti potřebné k vytváření vlastních interaktivních vizuálních zážitků. Pojďme prozkoumat grafiku plátna a oživit svou vesmírnou hru!

```mermaid
mindmap
  root((Canvas Graphics))
    Canvas Element
      HTML5 Feature
      2D Context
      Coordinate System
      Pixel Control
    Drawing Operations
      Basic Shapes
      Text Rendering
      Image Display
      Path Drawing
    Asset Management
      Image Loading
      Async Operations
      Error Handling
      Performance
    Game Rendering
      Sprite Positioning
      Formation Layout
      Scene Composition
      Frame Updates
    Visual Effects
      Colors & Styles
      Transformations
      Animations
      Layering
```

## Kvíz před lekcí

[Kvíz před lekcí](https://ff-quizzes.netlify.app/web/quiz/31)

## Plátno

Co přesně tedy tento prvek `<canvas>` představuje? Je to řešení HTML5 pro vytváření dynamické grafiky a animací ve webových prohlížečích. Na rozdíl od běžných obrázků nebo videí, které jsou statické, vám plátno poskytuje kontrolu nad každým pixelem všeho, co se zobrazuje na obrazovce. Díky tomu se skvěle hodí pro hry, vizualizace dat a interaktivní umění. Představte si ho jako programovatelnou kreslicí plochu, na níž je JavaScript vaším štětcem.

Ve výchozím nastavení vypadá prvek canvas na stránce jako prázdný průhledný obdélník. Právě v tom se ale skrývá jeho potenciál! Jeho skutečná síla se projeví, když pomocí JavaScriptu kreslíte tvary, načítáte obrázky, vytváříte animace a reagujete na interakce uživatelů. Je to podobné tomu, jak průkopníci počítačové grafiky v Bell Labs v 60. letech museli naprogramovat každý pixel, aby vytvořili první digitální animace.

✅ Přečtěte si na MDN [více o Canvas API](https://developer.mozilla.org/docs/Web/API/Canvas_API).

Takto se obvykle deklaruje jako součást těla stránky:

```html
<canvas id="myCanvas" width="200" height="100"></canvas>
```

**Co tento kód dělá:**
- **Nastaví** atribut `id`, abyste mohli v JavaScriptu odkazovat na tento konkrétní prvek canvas
- **Určí** šířku v pixelech pomocí `width`, která řídí vodorovnou velikost plátna
- **Stanoví** výšku v pixelech pomocí `height`, která určuje svislé rozměry plátna

## Kreslení jednoduchých geometrických tvarů

Teď, když víte, co je prvek canvas, pojďme prozkoumat, jak na něm skutečně kreslit! Plátno používá souřadnicový systém, který vám může připadat povědomý z hodin matematiky, ale má jeden důležitý rozdíl typický pro počítačovou grafiku.

Plátno používá kartézské souřadnice s osou x (vodorovnou) a osou y (svislou) k umístění všeho, co kreslíte. Tady je ale klíčový rozdíl: na rozdíl od souřadnicového systému z hodin matematiky začíná počátek `(0,0)` v levém horním rohu, hodnoty x rostou při pohybu doprava a hodnoty y rostou při pohybu dolů. Tento přístup se datuje k raným počítačovým obrazovkám, na nichž elektronové paprsky vykreslovaly obraz shora dolů, takže levý horní roh byl přirozeným počátečním bodem.

```mermaid
quadrantChart
    title Canvas Coordinate System
    x-axis Left --> Right
    y-axis Top --> Bottom
    quadrant-1 Quadrant 1
    quadrant-2 Quadrant 2  
    quadrant-3 Quadrant 3
    quadrant-4 Quadrant 4
    
    Origin Point: [0.1, 0.1]
    Hero Center: [0.5, 0.8]
    Enemy Formation: [0.3, 0.2]
    Power-up: [0.7, 0.6]
    UI Elements: [0.9, 0.1]
```

![mřížka plátna](../../../../translated_images/cs/canvas_grid.5f209da785ded492.webp)
> Obrázek z [MDN](https://developer.mozilla.org/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes)

Při kreslení na prvek canvas budete postupovat podle stejného tříkrokového procesu, který tvoří základ veškeré grafiky plátna. Jakmile si ho několikrát vyzkoušíte, bude vám připadat naprosto přirozený:

```mermaid
flowchart LR
    A[HTML Canvas Element] --> B[Get Canvas Reference]
    B --> C[Get 2D Context]
    C --> D[Drawing Operations]
    
    D --> E[Draw Shapes]
    D --> F[Draw Text]
    D --> G[Draw Images]
    D --> H[Apply Styles]
    
    E --> I[Render to Screen]
    F --> I
    G --> I
    H --> I
    
    style A fill:#e1f5fe
    style C fill:#e8f5e8
    style I fill:#fff3e0
```

1. **Získejte odkaz** na prvek Canvas z DOM (stejně jako na jakýkoli jiný prvek HTML)
2. **Získejte kontext 2D vykreslování** – poskytuje všechny kreslicí metody
3. **Začněte kreslit!** Pomocí vestavěných metod kontextu vytvářejte grafiku

Takhle to vypadá v kódu:

```javascript
// Step 1: Get the canvas element
const canvas = document.getElementById("myCanvas");

// Step 2: Get the 2D rendering context
const ctx = canvas.getContext("2d");

// Step 3: Set fill color and draw a rectangle
ctx.fillStyle = 'red';
ctx.fillRect(0, 0, 200, 200); // x, y, width, height
```

**Pojďme si to rozebrat krok za krokem:**
- Pomocí ID **získáme** prvek canvas a uložíme ho do proměnné
- **Získáme** kontext 2D vykreslování – naši sadu nástrojů plnou kreslicích metod
- **Řekneme** plátnu, že chceme objekty vyplňovat červenou barvou pomocí vlastnosti `fillStyle`
- **Nakreslíme** obdélník od levého horního rohu (0,0), který je 200 pixelů široký a vysoký

✅ Canvas API se zaměřuje především na 2D tvary, ale na webové stránce můžete kreslit i 3D prvky; k tomu můžete použít [WebGL API](https://developer.mozilla.org/docs/Web/API/WebGL_API).

Pomocí Canvas API můžete kreslit nejrůznější věci, například:

- **Geometrické tvary** – už jsme ukázali, jak nakreslit obdélník, ale můžete kreslit mnohem víc.
- **Text** – můžete kreslit text libovolným písmem a barvou.
- **Obrázky** – můžete vykreslit obrázek z obrazového souboru, například .jpg nebo .png.

✅ Vyzkoušejte si to! Už víte, jak nakreslit obdélník. Dokážete na stránku nakreslit kruh? Podívejte se na několik zajímavých kreseb na plátně na CodePen. Tady je [obzvlášť působivý příklad](https://codepen.io/dissimulate/pen/KrAwx).

### 🔄 **Pedagogická kontrola porozumění**
**Porozumění základům plátna**: Než přejdete k načítání obrázků, ujistěte se, že dokážete:
- ✅ Vysvětlit, jak se souřadnicový systém plátna liší od matematických souřadnic
- ✅ Porozumět tříkrokovému procesu kreslení na plátno
- ✅ Určit, co poskytuje kontext 2D vykreslování
- ✅ Popsat, jak spolupracují fillStyle a fillRect

**Rychlý autotest**: Jak byste nakreslili modrý kruh v pozici (100, 50) s poloměrem 25?
```javascript
ctx.fillStyle = 'blue';
ctx.beginPath();
ctx.arc(100, 50, 25, 0, 2 * Math.PI);
ctx.fill();
```

**Kreslicí metody plátna, které už znáte**:
- **fillRect()**: Kreslí vyplněné obdélníky
- **fillStyle**: Nastavuje barvy a vzory
- **beginPath()**: Zahajuje nové kreslicí cesty
- **arc()**: Vytváří kruhy a křivky

## Načtení a vykreslení obrázkového podkladu

Kreslení základních tvarů je užitečné pro začátek, ale většina her potřebuje skutečné obrázky! Sprity, pozadí a textury dodávají hrám vizuální přitažlivost. Načítání a zobrazování obrázků na plátně se liší od kreslení geometrických tvarů, ale jakmile pochopíte postup, je to snadné.

Potřebujeme vytvořit objekt `Image`, načíst soubor s obrázkem (probíhá to asynchronně, tedy „na pozadí“) a po jeho načtení ho vykreslit na plátno. Tento postup zajistí správné zobrazení obrázků, aniž by během načítání blokoval aplikaci.

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant Img as Image Object
    participant Server as File Server
    participant Canvas as Canvas Context
    
    JS->>Img: new Image()
    JS->>Img: Set src property
    Img->>Server: Request image file
    Server->>Img: Return image data
    Img->>JS: Trigger onload event
    JS->>Canvas: drawImage(img, x, y)
    Canvas->>Canvas: Render to screen
    
    Note over JS,Canvas: Async loading prevents UI blocking
```

### Základní načítání obrázku

```javascript
const img = new Image();
img.src = 'path/to/my/image.png';
img.onload = () => {
  // Image loaded and ready to be used
  console.log('Image loaded successfully!');
};
```

**Co se v tomto kódu děje:**
- **Vytvoříme** nový objekt Image, do kterého uložíme sprite nebo texturu
- **Určíme**, který soubor s obrázkem se má načíst, nastavením zdrojové cesty
- **Nasloucháme** události načtení, abychom přesně věděli, kdy je obrázek připraven k použití

### Lepší způsob načítání obrázků

Tady je spolehlivější způsob práce s načítáním obrázků, který běžně používají profesionální vývojáři. Načítání obrázku zabalíme do funkce založené na Promise – tento přístup, který se rozšířil s tím, jak se Promise v JavaScriptu staly standardem v ES6, zpřehledňuje kód a umožňuje elegantně zpracovávat chyby:

```javascript
function loadAsset(path) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = path;
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${path}`));
    };
  });
}

// Modern usage with async/await
async function initializeGame() {
  try {
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');
    // Images are now ready to use
  } catch (error) {
    console.error('Failed to load game assets:', error);
  }
}
```

**Co jsme zde udělali:**
- **Zabalili** jsme veškerou logiku načítání obrázku do Promise, abychom ji mohli lépe zpracovat
- **Přidali** jsme zpracování chyb, které nás skutečně upozorní, když se něco pokazí
- **Použili** jsme moderní syntaxi async/await, protože se mnohem snadněji čte
- **Zařadili** jsme bloky try/catch pro elegantní řešení případných problémů s načítáním

Jakmile jsou obrázky načtené, jejich vykreslení na plátno je docela jednoduché:

```javascript
async function renderGameScreen() {
  try {
    // Load game assets
    const heroImg = await loadAsset('hero.png');
    const monsterImg = await loadAsset('monster.png');

    // Get canvas and context
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");

    // Draw images to specific positions
    ctx.drawImage(heroImg, canvas.width / 2, canvas.height / 2);
    ctx.drawImage(monsterImg, 0, 0);
  } catch (error) {
    console.error('Failed to render game screen:', error);
  }
}
```

**Pojďme si to projít krok za krokem:**
- Na pozadí pomocí await **načteme** obrázek našeho hrdiny i monstra
- **Získáme** prvek canvas a potřebný kontext 2D vykreslování
- Obrázek hrdiny **umístíme** přímo doprostřed pomocí jednoduchého výpočtu souřadnic
- Obrázek monstra **umístíme** do levého horního rohu, abychom zahájili sestavování nepřátelské formace
- **Ošetříme** případné chyby, ke kterým může dojít během načítání nebo vykreslování

```mermaid
flowchart TD
    A[Load Assets] --> B{All Images Loaded?}
    B -->|No| C[Show Loading]
    B -->|Yes| D[Get Canvas Context]
    C --> B
    D --> E[Clear Screen]
    E --> F[Draw Background]
    F --> G[Draw Enemy Formation]
    G --> H[Draw Hero Ship]
    H --> I[Apply Visual Effects]
    I --> J[Render Frame]
    
    subgraph "Rendering Pipeline"
        K[Asset Management]
        L[Scene Composition]
        M[Drawing Operations]
        N[Frame Output]
    end
    
    style A fill:#e1f5fe
    style J fill:#e8f5e8
    style I fill:#fff3e0
```

## Teď je čas začít vytvářet svou hru

Nyní vše spojíme dohromady a vytvoříme vizuální základ vaší vesmírné hry. Máte pevné znalosti základů plátna a technik načítání obrázků, proto vás tato praktická část provede tvorbou kompletní herní obrazovky se správně umístěnými sprity.

### Co vytvořit

Vytvoříte webovou stránku s prvkem Canvas. Měla by vykreslit černou obrazovku `1024*768`. Poskytli jsme vám dva obrázky:

- Loď hrdiny

   ![Loď hrdiny](../../../../translated_images/cs/player.dd24c1afa8c71e9b.webp)

- Monstrum 5*5

   ![Loď monstra](../../../../translated_images/cs/enemyShip.5df2a822c16650c2.webp)

### Doporučené kroky pro zahájení vývoje

Najděte výchozí soubory, které pro vás byly vytvořeny v podsložce `your-work`. Struktura projektu by měla obsahovat:

```bash
your-work/
├── assets/
│   ├── enemyShip.png
│   └── player.png
├── index.html
├── app.js
└── package.json
```

**S čím budete pracovat:**
- **Herní sprity** jsou ve složce `assets/`, aby vše zůstalo přehledně uspořádané
- **Hlavní soubor HTML** nastavuje prvek canvas a vše připravuje
- **Soubor JavaScriptu**, do kterého napíšete veškerou magii vykreslování hry
- **Soubor package.json**, který nastavuje vývojový server, abyste mohli testovat lokálně

Otevřete tuto složku ve Visual Studio Code a začněte s vývojem. Pokud jste tak ještě neučinili, nainstalujte [Node.js](https://nodejs.org/en/download); jeho součástí je `npm`.

Spusťte vývojový server přechodem do složky `your-work`:

```bash
cd your-work
npm start
```

**Tento příkaz dělá několik užitečných věcí:**
- **Spustí** místní server na adrese `http://localhost:5000`, abyste mohli hru testovat
- **Zpřístupní** všechny soubory správným způsobem, aby je prohlížeč mohl načíst
- **Sleduje** změny v souborech, takže můžete plynule pracovat
- **Poskytne vám** profesionální vývojové prostředí pro otestování všeho

> 💡 **Poznámka**: V prohlížeči se nejprve zobrazí prázdná stránka – to je očekávané! Jakmile přidáte kód, obnovte stránku v prohlížeči, abyste viděli změny. Tento iterativní přístup k vývoji připomíná způsob, jakým NASA vytvořila naváděcí počítač Apollo – každou součást nejprve otestovala, než ji začlenila do většího systému.

### Přidání kódu

Doplňte potřebný kód do `your-work/app.js`, abyste splnili následující úkoly:

1. **Vykreslete plátno s černým pozadím**
   > 💡 **Postup**: Najděte v `/app.js` TODO a přidejte jen dva řádky. Nastavte `ctx.fillStyle` na černou a pak použijte `ctx.fillRect()` se začátkem na souřadnicích (0,0) a s rozměry plátna. Snadné!

2. **Načtěte herní textury**
   > 💡 **Postup**: Pomocí `await loadAsset()` načtěte obrázky hráče a nepřítele. Uložte je do proměnných, abyste je mohli později použít. Pamatujte – nezobrazí se, dokud je skutečně nevykreslíte!

3. **Vykreslete loď hrdiny uprostřed dole**
   > 💡 **Postup**: K umístění hrdiny použijte `ctx.drawImage()`. Pro souřadnici x zkuste `canvas.width / 2 - 45`, abyste loď vycentrovali, a pro souřadnici y použijte `canvas.height - canvas.height / 4`, abyste ji umístili do spodní části.

4. **Vykreslete formaci nepřátelských lodí 5×5**
   > 💡 **Postup**: Najděte funkci `createEnemies` a vytvořte vnořenou smyčku. Budete muset trochu počítat rozestupy a umístění, ale nemusíte se bát – přesně vám ukážu jak!

Nejprve definujte konstanty pro správné rozložení nepřátelské formace:

```javascript
const ENEMY_TOTAL = 5;
const ENEMY_SPACING = 98;
const FORMATION_WIDTH = ENEMY_TOTAL * ENEMY_SPACING;
const START_X = (canvas.width - FORMATION_WIDTH) / 2;
const STOP_X = START_X + FORMATION_WIDTH;
```

**Pojďme si vysvětlit, k čemu tyto konstanty slouží:**
- **Nastavíme** 5 nepřátel v každém řádku a sloupci (pěkná mřížka 5×5)
- **Určíme**, jak velký prostor ponechat mezi nepřáteli, aby nepůsobili namačkaně
- **Vypočítáme**, jak široká bude celá formace
- **Zjistíme**, kde začít a skončit, aby formace vypadala vycentrovaně

```mermaid
flowchart LR
    A["Canvas Width: 1024px"] --> B["Formation Width: 490px"]
    B --> C["Start X: 267px"]
    C --> D["Enemy Spacing: 98px"]
    
    subgraph "5x5 Enemy Formation"
        E["Row 1: Y=0"]
        F["Row 2: Y=50"]
        G["Row 3: Y=100"]
        H["Row 4: Y=150"]
        I["Row 5: Y=200"]
    end
    
    subgraph "Column Spacing"
        J["Col 1: X=267"]
        K["Col 2: X=365"]
        L["Col 3: X=463"]
        M["Col 4: X=561"]
        N["Col 5: X=659"]
    end
    
    style A fill:#e1f5fe
    style B fill:#e8f5e8
    style C fill:#fff3e0
```

Poté vytvořte vnořené smyčky pro vykreslení nepřátelské formace:

```javascript
for (let x = START_X; x < STOP_X; x += ENEMY_SPACING) {
  for (let y = 0; y < 50 * 5; y += 50) {
    ctx.drawImage(enemyImg, x, y);
  }
}
```

**Co tato vnořená smyčka dělá:**
- Vnější smyčka **postupuje** formací zleva doprava
- Vnitřní smyčka **postupuje** shora dolů a vytváří úhledné řádky
- Každý sprite nepřítele **vykreslíme** na přesných souřadnicích x,y, které jsme vypočítali
- Vše zůstává **rovnoměrně rozmístěné**, takže výsledek působí profesionálně a přehledně

### 🔄 **Pedagogická kontrola porozumění**
**Zvládnutí vykreslování hry**: Ověřte si, že rozumíte celému systému vykreslování:
- ✅ Jak asynchronní načítání obrázků brání blokování uživatelského rozhraní při spouštění hry?
- ✅ Proč při výpočtu pozic nepřátelské formace používáme konstanty místo pevně zadaných hodnot?
- ✅ Jakou roli hraje při vykreslování kontext 2D vykreslování?
- ✅ Jak vnořené smyčky vytvářejí uspořádané formace spritů?

**Důležité aspekty výkonu**: Vaše hra nyní předvádí:
- **Efektivní načítání prostředků**: Správu obrázků založenou na Promise
- **Uspořádané vykreslování**: Strukturované operace vykreslování
- **Matematické umisťování**: Vypočítané umístění spritů
- **Zpracování chyb**: Elegantní řešení selhání

**Koncepty vizuálního programování**: Naučili jste se:
- **Souřadnicové systémy**: Převádění matematiky na pozice na obrazovce
- **Správu spritů**: Načítání a zobrazování herní grafiky
- **Algoritmy rozmístění**: Matematické vzorce pro uspořádaná rozmístění
- **Asynchronní operace**: Moderní JavaScript pro plynulý uživatelský zážitek

## Výsledek

Hotový výsledek by měl vypadat takto:

![Černá obrazovka s hrdinou a příšerami v mřížce 5*5](../../../../translated_images/cs/partI-solution.36c53b48c9ffae2a.webp)

## Řešení

Zkuste to nejprve vyřešit sami, ale pokud se zaseknete, podívejte se na [řešení](../../../../6-space-game/2-drawing-to-canvas/solution/app.js)

---

## Výzva pro agenta GitHub Copilot 🚀

Pomocí režimu agenta splňte následující výzvu:

**Popis:** Vylepšete plátno své vesmírné hry přidáním vizuálních efektů a interaktivních prvků pomocí technik Canvas API, které jste se naučili.

**Zadání:** Vytvořte nový soubor s názvem `enhanced-canvas.html` s plátnem, které zobrazuje animované hvězdy na pozadí, pulzující ukazatel zdraví hrdinovy lodi a nepřátelské lodě, které se pomalu pohybují dolů. Zahrňte kód JavaScriptu, který vykresluje mihotající se hvězdy na náhodných pozicích s různou neprůhledností, implementuje ukazatel zdraví, který mění barvu podle úrovně zdraví (zelená > žlutá > červená), a animuje nepřátelské lodě tak, aby se pohybovaly dolů po obrazovce různými rychlostmi.

Více informací o [režimu agenta](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) najdete zde.

## 🚀 Výzva

Naučili jste se kreslit pomocí Canvas API zaměřeného na 2D; podívejte se na [WebGL API](https://developer.mozilla.org/docs/Web/API/WebGL_API) a zkuste vykreslit 3D objekt.

## Kvíz po lekci

[Kvíz po lekci](https://ff-quizzes.netlify.app/web/quiz/32)

## Opakování a samostudium

Další informace o Canvas API získáte, když si o něm [přečtete](https://developer.mozilla.org/docs/Web/API/Canvas_API).

### ⚡ **Co můžete zvládnout během příštích 5 minut**
- [ ] Otevřete konzoli prohlížeče a vytvořte prvek canvas pomocí `document.createElement('canvas')`
- [ ] Zkuste na kontextu canvas nakreslit obdélník pomocí `fillRect()`
- [ ] Experimentujte s různými barvami pomocí vlastnosti `fillStyle`
- [ ] Nakreslete jednoduchý kruh pomocí metody `arc()`

### 🎯 **Co můžete zvládnout během této hodiny**
- [ ] Dokončete kvíz po lekci a osvojte si základy canvas
- [ ] Vytvořte aplikaci pro kreslení na canvas s více tvary a barvami
- [ ] Implementujte načítání obrázků a vykreslování spritů pro svou hru
- [ ] Vytvořte jednoduchou animaci, která pohybuje objekty po plátně
- [ ] Procvičte si transformace canvas, jako je změna měřítka, otáčení a posun

### 📅 **Vaše týdenní cesta s canvas**
- [ ] Dokončete vesmírnou hru s propracovanou grafikou a animacemi spritů
- [ ] Osvojte si pokročilé techniky canvas, jako jsou přechody, vzory a skládání
- [ ] Vytvářejte interaktivní vizualizace s využitím canvas pro znázornění dat
- [ ] Seznamte se s technikami optimalizace canvas pro plynulý výkon
- [ ] Vytvořte aplikaci pro kreslení nebo malování s různými nástroji
- [ ] Prozkoumejte kreativní programování a generativní umění s canvas

### 🌟 **Vaše měsíční cesta k mistrovství v grafice**
- [ ] Vytvářejte komplexní vizuální aplikace pomocí Canvas 2D a WebGL
- [ ] Seznamte se s koncepty programování grafiky a základy shaderů
- [ ] Přispívejte do open source grafických knihoven a nástrojů pro vizualizaci
- [ ] Osvojte si optimalizaci výkonu graficky náročných aplikací
- [ ] Vytvářejte vzdělávací obsah o programování canvas a počítačové grafice
- [ ] Staňte se odborníkem na programování grafiky, který pomáhá ostatním vytvářet vizuální zážitky

## 🎯 Časová osa vašeho mistrovství v grafice canvas

```mermaid
timeline
    title Canvas API Learning Progression
    
    section Canvas Fundamentals (15 minutes)
        Basic Operations: Element reference
                        : 2D context access
                        : Coordinate system
                        : Simple shape drawing
        
    section Drawing Techniques (20 minutes)
        Graphics Primitives: Rectangles and circles
                           : Colors and styles
                           : Text rendering
                           : Path operations
        
    section Image Handling (25 minutes)
        Asset Management: Image object creation
                        : Async loading patterns
                        : Error handling
                        : Performance optimization
        
    section Game Graphics (30 minutes)
        Sprite Rendering: Positioning algorithms
                        : Formation calculations
                        : Scene composition
                        : Frame rendering
        
    section Advanced Techniques (40 minutes)
        Visual Effects: Transformations
                      : Animations
                      : Layering
                      : State management
        
    section Performance (35 minutes)
        Optimization: Efficient drawing
                    : Memory management
                    : Frame rate control
                    : Asset caching
        
    section Professional Skills (1 week)
        Production Graphics: WebGL integration
                           : Canvas libraries
                           : Game engines
                           : Cross-platform considerations
        
    section Advanced Graphics (1 month)
        Specialized Applications: Data visualization
                                : Interactive art
                                : Real-time effects
                                : 3D graphics
```

### 🛠️ Přehled vaší sady nástrojů pro grafiku canvas

Po dokončení této lekce nyní máte:
- **Mistrovské zvládnutí Canvas API**: Kompletní porozumění programování 2D grafiky
- **Matematiku souřadnic**: Přesné umisťování a algoritmy rozložení
- **Správu prostředků**: Profesionální načítání obrázků a zpracování chyb
- **Vykreslovací proces**: Strukturovaný přístup ke skládání scén
- **Herní grafiku**: Umisťování spritů a výpočty rozmístění
- **Asynchronní programování**: Moderní vzory JavaScriptu pro plynulý výkon
- **Vizuální programování**: Převod matematických konceptů do grafiky na obrazovce

**Využití v praxi**: Vaše dovednosti s Canvas se uplatní přímo v těchto oblastech:
- **Vizualizace dat**: Grafy, diagramy a interaktivní řídicí panely
- **Vývoj her**: 2D hry, simulace a interaktivní zážitky
- **Digitální umění**: Kreativní programování a projekty generativního umění
- **Návrh UI/UX**: Vlastní grafika a interaktivní prvky
- **Vzdělávací software**: Vizuální výukové nástroje a simulace
- **Webové aplikace**: Dynamická grafika a vizualizace v reálném čase

**Získané profesní dovednosti**: Nyní dokážete:
- **Vytvářet** vlastní grafická řešení bez externích knihoven
- **Optimalizovat** výkon vykreslování pro plynulý uživatelský zážitek
- **Ladit** složité vizuální problémy pomocí vývojářských nástrojů prohlížeče
- **Navrhovat** škálovatelné grafické systémy s využitím matematických principů
- **Integrovat** grafiku Canvas s moderními frameworky pro webové aplikace

**Metody Canvas API, které jste si osvojili**:
- **Správa prvků**: getElementById, getContext
- **Kreslicí operace**: fillRect, drawImage, fillStyle
- **Načítání prostředků**: objekty Image, vzory Promise
- **Matematické umisťování**: Výpočty souřadnic, algoritmy rozmístění

**Další úroveň**: Jste připraveni přidat animaci, interakci s uživatelem, detekci kolizí nebo prozkoumat WebGL pro 3D grafiku!

🌟 **Úspěch odemčen**: Pomocí základních technik Canvas API jste vytvořili kompletní systém vykreslování hry!

## Zadání

[Vyzkoušejte si Canvas API](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->