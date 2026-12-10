# Terrarieprojektet del 2: Introduktion till CSS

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

![Introduktion till CSS](../../../../translated_images/sv/webdev101-css.3f7af5991bf53a20.webp)
> Sketchnote av [Tomomi Imura](https://twitter.com/girlie_mac)

Minns du hur ganska grundläggande ditt HTML-terrarium såg ut? Med CSS förvandlar vi den enkla strukturen till något visuellt tilltalande.

Om HTML är som att bygga stommen till ett hus, är CSS allt som får det att kännas som ett hem – färgerna på väggarna, möbleringen, belysningen och hur rummen hänger ihop. Tänk på hur slottet Versailles började som en enkel jaktstuga, men hur omsorgsfull utsmyckning och planering förvandlade det till en av världens mest magnifika byggnader.

I dag förvandlar vi ditt terrarium från funktionellt till välgjort. Du får lära dig att placera element exakt, anpassa layouter efter olika skärmstorlekar och skapa den visuella attraktionskraft som gör webbplatser engagerande.

I slutet av lektionen får du se hur genomtänkt CSS-formgivning kan förbättra projektet avsevärt. Nu ger vi terrariet lite stil.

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

## Quiz före lektionen

[Quiz före lektionen](https://ff-quizzes.netlify.app/web/quiz/17)

## Kom igång med CSS

CSS ses ofta som något som bara handlar om att ”göra saker snygga”, men det har ett mycket bredare syfte. CSS är som att regissera en film – du bestämmer inte bara hur allt ser ut, utan också hur det rör sig, reagerar på interaktion och anpassar sig till olika situationer.

Modern CSS är anmärkningsvärt kraftfullt. Du kan skriva kod som automatiskt anpassar layouter för telefoner, surfplattor och stationära datorer. Du kan skapa mjuka animeringar som riktar användarnas uppmärksamhet dit den behövs. Resultatet kan bli imponerande när allt samverkar.

> 💡 **Proffstips**: CSS utvecklas ständigt med nya funktioner och möjligheter. Kontrollera alltid [CanIUse.com](https://caniuse.com) för att verifiera webbläsarstöd för nyare CSS-funktioner innan du använder dem i produktionsprojekt.

**Det här kommer vi att göra under lektionen:**
- **Skapar** en komplett visuell utformning av terrariet med moderna CSS-tekniker
- **Utforskar** grundläggande begrepp som kaskad, arv och CSS-selektorer
- **Implementerar** responsiv positionering och layoutstrategier
- **Bygger** terrariets behållare med CSS-former och formgivning

### Förkunskaper

Du bör ha färdigställt HTML-strukturen för terrariet från föregående lektion och vara redo att formge den.

> 📺 **Videomaterial**: Ta en titt på den här användbara videogenomgången
>
> [![Handledningen Grunderna i CSS](https://img.youtube.com/vi/6yIdOIV9p1I/0.jpg)](https://www.youtube.com/watch?v=6yIdOIV9p1I)

### Konfigurera CSS-filen

Innan vi kan börja formge behöver vi koppla CSS till HTML. Kopplingen talar om för webbläsaren var den hittar formateringsinstruktionerna för vårt terrarium.

Skapa en ny fil i terrariemappen som heter `style.css`, och länka sedan till den i HTML-dokumentets `<head>` avsnitt:

```html
<link rel="stylesheet" href="./style.css" />
```

**Så här fungerar koden:**
- **Skapar** en koppling mellan HTML- och CSS-filerna
- **Talar om** för webbläsaren att läsa in och tillämpa formateringen från `style.css`
- **Använder** attributet `rel="stylesheet"` för att ange att det här är en CSS-fil
- **Anger** sökvägen till filen med `href="./style.css"`

## Förstå CSS-kaskaden

Har du någonsin undrat varför CSS kallas ”Cascading Style Sheets”? Stilar flödar nedåt som ett vattenfall och hamnar ibland i konflikt med varandra.

Tänk på hur militära befälsstrukturer fungerar – en generals order kan säga ”alla trupper bär grönt”, men en särskild order till din enhet kan säga ”bär paraduniform vid ceremonin”. Den mer specifika instruktionen gäller. CSS följer en liknande logik, och när du förstår den här hierarkin blir felsökningen mycket enklare.

### Testa kaskadens prioritet

Vi ska se kaskaden i praktiken genom att skapa en stilkonflikt. Lägg först till en inline-stil i din `<h1>` tagg:

```html
<h1 style="color: red">My Terrarium</h1>
```

**Vad den här koden gör:**
- **Ger** en röd färg direkt till `<h1>` elementet med hjälp av inline-formatering
- **Använder** attributet `style` för att bädda in CSS direkt i HTML
- **Skapar** den högst prioriterade stilregeln för just det här elementet

Lägg sedan till den här regeln i din `style.css` fil:

```css
h1 {
  color: blue;
}
```

**Ovan har vi:**
- **Definierat** en CSS-regel som riktar sig till alla `<h1>` element
- **Angivit** textfärgen blå med hjälp av en extern formatmall
- **Skapat** en regel med lägre prioritet än inline-stilar

✅ **Kunskapskontroll**: Vilken färg visas i din webbapp? Varför vinner den färgen? Kan du komma på situationer där du skulle vilja åsidosätta stilar?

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

> 💡 **CSS-prioritetsordning (högst till lägst):**
> 1. **Inline-stilar** (style-attributet)
> 2. **ID:n** (#myId)
> 3. **Klasser** (.myClass) och attribut
> 4. **Elementselektorer** (h1, div, p)
> 5. **Webbläsarens standardvärden**

## CSS-arv i praktiken

CSS-arv fungerar ungefär som genetik – element ärver vissa egenskaper från sina föräldraelement. Om du anger typsnittsfamiljen på body-elementet använder all text inuti automatiskt samma typsnitt. Det påminner om hur den habsburgska familjens karakteristiska käklinje återkom i generationer utan att behöva anges för varje individ.

Allt ärver dock inte egenskaper. Textstilar som typsnitt och färger ärvs, men layoutegenskaper som marginaler och ramar gör det inte. Ungefär som barn kan ärva fysiska drag, men inte sina föräldrars klädstil.

### Observera typsnittsarv

Vi ska se arv i praktiken genom att ange en typsnittsfamilj för `<body>` elementet:

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Så här går det till:**
- **Anger** typsnittsfamiljen för hela sidan genom att rikta sig till `<body>` elementet
- **Använder** en lista med reservtypsnitt för bättre kompatibilitet mellan webbläsare
- **Tillämpar** moderna systemtypsnitt som ser bra ut i olika operativsystem
- **Säkerställer** att alla underordnade element ärver typsnittet, om det inte uttryckligen åsidosätts

Öppna webbläsarens utvecklarverktyg (F12), gå till fliken Elements och granska ditt `<h1>` element. Du ser att det ärver typsnittsfamiljen från body:

![ärvt typsnitt](../../../../translated_images/sv/1.cc07a5cbe114ad1d.webp)

✅ **Dags att experimentera**: Prova att ange andra ärftliga egenskaper för `<body>` som `color`, `line-height`eller `text-align`. Vad händer med rubriken och de andra elementen?

> 📝 **Ärvda egenskaper omfattar**: `color`, `font-family`, `font-size`, `line-height`, `text-align`, `visibility`
>
> **Egenskaper som inte ärvs omfattar**: `margin`, `padding`, `border`, `width`, `height`, `position`

### 🔄 **Pedagogisk avstämning**
**Förståelse för CSS-grunderna**: Kontrollera följande innan du går vidare till selektorer:
- ✅ Förklara skillnaden mellan kaskad och arv
- ✅ Förutsäga vilken stil som vinner vid en specificitetskonflikt
- ✅ Identifiera vilka egenskaper som ärvs från föräldraelement
- ✅ Koppla CSS-filer till HTML på rätt sätt

**Snabbtest**: Om du har de här stilarna, vilken färg får en `<h1>` inuti en `<div class="special">` ?
```css
div { color: blue; }
.special { color: green; }
h1 { color: red; }
```
*Svar: Röd (elementselektorn riktar sig direkt till h1)*

## Bemästra CSS-selektorer

CSS-selektorer är ditt sätt att rikta in dig på specifika element för formatering. De fungerar som exakta vägbeskrivningar – i stället för att säga ”huset” kan du säga ”det blå huset med den röda dörren på Maple Street”.

CSS erbjuder olika sätt att vara specifik, och att välja rätt selektor är som att välja rätt verktyg för uppgiften. Ibland behöver du formge varje dörr i kvarteret, och ibland bara en enda specifik dörr.

### Elementselektorer (Taggar)

Elementselektorer riktar sig till HTML-element utifrån deras taggnamn. De passar utmärkt för att ange grundläggande stilar som gäller brett på sidan:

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

**Så här fungerar formateringen:**
- **Anger** enhetlig typografi för hela sidan med selektorn `body` som selektor
- **Tar bort** webbläsarens standardmarginaler och utfyllnad för bättre kontroll
- **Formger** alla rubrikelement med färg, justering och avstånd
- **Använder** `rem` enheter för skalbar och tillgänglig textstorlek

Elementselektorer fungerar bra för allmän formgivning, men du behöver mer specifika selektorer för att formge enskilda komponenter, som växterna i terrariet.

### ID-selektorer för unika element

ID-selektorer använder symbolen `#` och riktar sig till element med särskilda `id` attribut. Eftersom ID:n måste vara unika på en sida passar de perfekt för att formge enskilda, särskilda element, som våra vänstra och högra växtbehållare.

Vi skapar formateringen för terrariets sidobehållare där växterna ska stå:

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

**Så här fungerar koden:**
- **Placerar** behållare längst ut till vänster och höger med hjälp av `absolute` positionering
- **Använder** `vh` (visningshöjd) enheter för en responsiv höjd som anpassas efter skärmstorleken
- **Tillämpar** `box-sizing: border-box` så att utfyllnad ingår i den totala bredden
- **Tar bort** onödiga `px` enheter från nollvärden för renare kod
- **Anger** en diskret bakgrundsfärg som är behagligare för ögonen än skarpgrått

✅ **Kodkvalitetsutmaning**: Lägg märke till att den här CSS-koden bryter mot principen DRY (Don't Repeat Yourself) principen. Kan du refaktorera den med både ett ID och en klass?

**Förbättrat tillvägagångssätt:**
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

### Klass-selektorer för återanvändbara stilar

Klass-selektorer använder symbolen `.` och passar perfekt när du vill tillämpa samma stilar på flera element. Till skillnad från ID:n kan klasser återanvändas i hela HTML-koden, vilket gör dem lämpliga för enhetliga formateringsmönster.

I terrariet behöver varje växt liknande formatering, men också en egen position. Vi använder en kombination av klasser för gemensamma stilar och ID:n för unik positionering.

**Här är HTML-strukturen för varje växt:**
```html
<div class="plant-holder">
  <img class="plant" alt="Decorative plant for terrarium" id="plant1" src="./images/plant1.png" />
</div>
```

**Förklaring av viktiga delar:**
- **Använder** `class="plant-holder"` för enhetlig formatering av behållarna för alla växter
- **Tillämpar** `class="plant"` för gemensam bildformatering och beteende
- **Innehåller** unika `id="plant1"` för individuell positionering och JavaScript-interaktion
- **Tillhandahåller** beskrivande alternativtext för skärmläsare

Lägg nu till de här stilarna i din `style.css` fil:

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

**Så här fungerar formateringen:**
- **Skapar** relativ positionering för växthållaren för att skapa ett positioneringssammanhang
- **Anger** höjden för varje växthållare till 13 %, så att alla växter får plats vertikalt utan att sidan behöver rullas
- **Flyttar** hållarna en aning åt vänster för att centrera växterna bättre i behållarna
- **Låter** växterna skalas responsivt med egenskaperna `max-width` och `max-height` egenskaperna
- **Använder** `z-index` för att placera växterna ovanpå andra element i terrariet
- **Lägger till** en diskret hovringseffekt med CSS-övergångar för bättre interaktion

✅ **Kritiskt tänkande**: Varför behöver vi både `.plant-holder` och `.plant` selektorer? Vad skulle hända om vi försökte använda bara en av dem?

> 💡 **Designmönster**: Behållaren (`.plant-holder`) styr layout och positionering, medan innehållet (`.plant`) styr utseende och skalning. Den här uppdelningen gör koden mer lättunderhållen och flexibel.

## Förstå CSS-positionering

CSS-positionering är som att regissera en pjäs – du bestämmer var varje skådespelare står och hur hen rör sig på scenen. Vissa följer den vanliga uppställningen, medan andra behöver placeras särskilt för att skapa dramatisk effekt.

När du förstår positionering blir många layoututmaningar hanterbara. Behöver du en navigeringsrad som ligger kvar högst upp medan användarna rullar sidan? Det löser positionering. Vill du ha ett verktygstips som visas på en viss plats? Det handlar också om positionering.

### De fem värdena för position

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

| Positionsvärde | Beteende | Användningsområde |
|----------------|----------|----------|
| `static` | Normalt flöde, ignorerar top/left/right/bottom | Vanlig dokumentlayout |
| `relative` | Positionerad i förhållande till sin normala position | Små justeringar, skapar ett positioneringssammanhang |
| `absolute` | Positionerad i förhållande till närmaste positionerade förfader | Exakt placering, överlagringar |
| `fixed` | Positionerad i förhållande till visningsområdet | Navigeringsrader, flytande element |
| `sticky` | Växlar mellan relativ och fixerad position beroende på rullning | Rubriker som sitter kvar vid rullning |

### Positionering i vårt terrarium

Terrariet använder en genomtänkt kombination av positioneringstyper för att skapa önskad layout:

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

**Förstå positioneringsstrategin:**
- **Absolut positionerade behållare** tas bort från det normala dokumentflödet och fästs vid skärmens kanter
- **Relativt positionerade växthållare** skapar ett positioneringssammanhang samtidigt som de ligger kvar i dokumentflödet
- **Absolut positionerade växter** kan placeras exakt inom sina relativa behållare
- **Den här kombinationen** gör att växter kan staplas vertikalt samtidigt som de kan positioneras individuellt

> 🎯 **Varför det här är viktigt**: De `plant` elementen behöver absolut positionering för att kunna dras i nästa lektion. Absolut positionering tar bort dem från det normala layoutflödet, vilket gör dra-och-släpp-interaktioner möjliga.

✅ **Dags att experimentera**: Prova att ändra positioneringsvärdena och observera resultaten:
- Vad händer om du ändrar `.container` från `absolute` till `relative`?
- Hur ändras layouten om `.plant-holder` använder `absolute` i stället för `relative`?
- Vad händer när du byter `.plant` till positionering? `relative` positionering?

### 🔄 **Pedagogisk avstämning**
**Bemästra CSS-positionering**: Pausa och kontrollera att du har förstått:
- ✅ Kan du förklara varför växter behöver absolut positionering för dra-och-släpp?
- ✅ Förstår du hur relativa behållare skapar ett positioneringssammanhang?
- ✅ Varför använder sidobehållarna absolut positionering?
- ✅ Vad skulle hända om du tog bort alla positioneringsdeklarationer?

**Koppling till verkligheten**: Fundera på hur CSS-positionering motsvarar layout i verkligheten:
- **Statisk**: Böcker i en bokhylla (naturlig ordning)
- **Relativ**: Att flytta en bok lite utan att ta bort den från sin plats
- **Absolut**: Att placera ett bokmärke vid ett exakt sidnummer
- **Fixerad**: En självhäftande lapp som förblir synlig medan du bläddrar

## Bygg terrariet med CSS

Nu bygger vi en glasburk med enbart CSS – inga bilder eller grafikprogram behövs.

Att skapa realistiskt glas, skuggor och djup med positionering och transparens visar CSS:s visuella möjligheter. Tekniken påminner om hur arkitekter inom Bauhausrörelsen använde enkla geometriska former för att skapa komplexa och vackra strukturer. När du väl förstår principerna kommer du att känna igen CSS-teknikerna bakom många webbdesigner.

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

### Skapa glasburkens delar

Nu bygger vi terrarieburken bit för bit. Varje del använder absolut positionering och procentbaserade mått för responsiv design:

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

**Förstå hur terrariet byggs upp:**
- **Använder** procentbaserade mått för responsiv skalning på alla skärmstorlekar
- **Positionerar** element absolut för att stapla och justera dem exakt
- **Använder** olika opacitetsvärden för att skapa glaseffekten
- **Implementerar** `z-index` lager så att växterna ser ut att vara inuti burken
- **Lägger till** diskret box-shadow och en väl avvägd border-radius för ett mer realistiskt utseende

### Responsiv design med procent

Lägg märke till att alla mått anges i procent i stället för fasta pixelvärden:

**Varför det här är viktigt:**
- **Säkerställer** att terrariet skalas proportionellt på alla skärmstorlekar
- **Bevarar** de visuella relationerna mellan burkens delar
- **Ger** en enhetlig upplevelse på allt från mobiltelefoner till stora datorskärmar
- **Gör det möjligt för** designen att anpassas utan att den visuella layouten går sönder

### CSS-enheter i praktiken

Vi använder `rem` enheter för border-radius, som skalar i förhållande till rotteckenstorleken. Det ger mer tillgänglig design som tar hänsyn till användarens teckenstorleksinställningar. Läs mer om [CSS-relativa enheter](https://www.w3.org/TR/css-values-3/#font-relative-lengths) i den officiella specifikationen.

✅ **Visuella experiment**: Prova att ändra de här värdena och observera effekterna:
- Ändra burkens opacitet från 0.5 till 0.8 – hur påverkar det glasets utseende?
- Ändra jordens färg från `#3a241d` till `#8B4513` – vilken visuell effekt får det?
- Ändra `z-index` för jorden till 2 – vad händer med lagerordningen?

### 🔄 **Pedagogisk avstämning**
**Förstå visuell design med CSS**: Kontrollera att du har förstått visuell CSS:
- ✅ Hur ger procentbaserade mått responsiv design?
- ✅ Varför skapar opacitet en glaseffekt?
- ✅ Vilken roll spelar z-index när element staplas?
- ✅ Hur skapar border-radius-värden burkens form?

**Designprincip**: Lägg märke till hur vi bygger komplexa bilder av enkla former:
1. **Rektanglar** → **Rundade rektanglar** → **Burkens delar**
2. **Platta färger** → **Opacitet** → **Glaseffekt**
3. **Enskilda element** → **Komposition i flera lager** → **Tredimensionellt utseende**

---

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att slutföra följande utmaning:

**Beskrivning:** Skapa en CSS-animering som får terrariets växter att svaja mjukt fram och tillbaka och efterlikna en naturlig bris. Då får du öva på CSS-animationer, transforms och keyframes samtidigt som terrariets visuella utseende förbättras.

**Prompt:** Lägg till CSS-keyframe-animationer som får växterna i terrariet att svaja mjukt från sida till sida. Skapa en svajande animation som roterar varje växt lite grann (2–3 grader) åt vänster och höger med en varaktighet på 3–4 sekunder och tillämpa den på `.plant` klassen. Se till att animationen loopar oändligt och har en easing-funktion för naturliga rörelser.

Läs mer om [Agent-läget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## 🚀 Utmaning: Lägg till glasreflexer

Redo att förbättra terrariet med realistiska glasreflexer? Den här tekniken ger designen mer djup och realism.

Du ska skapa diskreta högdagrar som efterliknar hur ljus reflekteras från glasytor. Tillvägagångssättet liknar hur renässansmålare som Jan van Eyck använde ljus och reflexer för att få målat glas att se tredimensionellt ut. Så här ska slutresultatet se ut:

![färdigt terrarium](../../../../translated_images/sv/terrarium-final.2f07047ffc597d0a.webp)

**Din utmaning:**
- **Skapa** diskreta vita eller ljusa ovala former som glasreflexer
- **Placera** dem strategiskt på burkens vänstra sida
- **Använd** lämplig opacitet och oskärpa för realistiska ljusreflexer
- **Använd** `border-radius` för att skapa organiska, bubbliga former
- **Experimentera** med gradienter eller box-shadows för ökad realism

## Kunskapskontroll efter lektionen

[Kunskapskontroll efter lektionen](https://ff-quizzes.netlify.app/web/quiz/18)

## Fördjupa dina CSS-kunskaper

CSS kan kännas komplicerat till en början, men om du förstår de här grundläggande begreppen får du en stabil grund för mer avancerade tekniker.

**Nästa områden att lära dig inom CSS:**
- **Flexbox** – förenklar justering och fördelning av element
- **CSS Grid** – erbjuder kraftfulla verktyg för att skapa komplexa layouter
- **CSS-variabler** – minskar upprepningar och gör koden enklare att underhålla
- **Responsiv design** – säkerställer att webbplatser fungerar bra på olika skärmstorlekar

### Interaktiva lärresurser

Öva på de här begreppen med roliga och praktiska spel:
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) – bemästra Flexbox genom roliga utmaningar
- 🌱 [Grid Garden](https://codepip.com/games/grid-garden/) – lär dig CSS Grid genom att odla virtuella morötter
- 🎯 [CSS Battle](https://cssbattle.dev/) – testa dina CSS-kunskaper med kodutmaningar

### Ytterligare lärande

Gå igenom den här Microsoft Learn-modulen för att lära dig grunderna i CSS ordentligt: [Formge din HTML-app med CSS](https://learn.microsoft.com/training/modules/build-simple-website/4-css-basics/?WT.mc_id=academic-77807-sagibbon)

### ⚡ **Det här kan du göra under de kommande 5 minuterna**
- [ ] Öppna DevTools och granska CSS-stilar på valfri webbplats med panelen Elements
- [ ] Skapa en enkel CSS-fil och länka den till en HTML-sida
- [ ] Prova att ändra färger med olika metoder: hex, RGB och namngivna färger
- [ ] Öva på boxmodellen genom att lägga till padding och margin i en div

### 🎯 **Det här kan du hinna med under den närmaste timmen**
- [ ] Gör kunskapskontrollen efter lektionen och repetera grunderna i CSS
- [ ] Formge din HTML-sida med teckensnitt, färger och avstånd
- [ ] Skapa en enkel layout med Flexbox eller Grid
- [ ] Experimentera med CSS-övergångar för mjuka effekter
- [ ] Öva på responsiv design med media queries

### 📅 **Ditt veckolånga CSS-äventyr**
- [ ] Slutför stylinguppgiften för terrariet med kreativ finess
- [ ] Bemästra CSS Grid genom att bygga en layout för ett fotogalleri
- [ ] Lär dig CSS-animationer och ge liv åt dina designer
- [ ] Utforska CSS-preprocessorer som Sass eller Less
- [ ] Studera designprinciper och tillämpa dem i din CSS
- [ ] Analysera och återskapa intressanta designer som du hittar på nätet

### 🌟 **Bemästra design under en månad**
- [ ] Bygg ett komplett designsystem för en responsiv webbplats
- [ ] Lär dig CSS-in-JS eller utility-first-ramverk som Tailwind
- [ ] Bidra med CSS-förbättringar till projekt med öppen källkod
- [ ] Bemästra avancerade CSS-begrepp som anpassade CSS-egenskaper och containment
- [ ] Skapa återanvändbara komponentbibliotek med modulär CSS
- [ ] Hjälp andra att lära sig CSS och dela med dig av dina designkunskaper

## 🎯 Din tidslinje för att bemästra CSS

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

### 🛠️ Sammanfattning av din CSS-verktygslåda

När du har slutfört den här lektionen har du nu:
- **Förståelse för kaskaden**: Hur stilar ärvs och åsidosätter varandra
- **Bemästrat selektorer**: Precisionsinriktning med element, klasser och ID:n
- **Positioneringskunskaper**: Strategisk placering och lagerindelning av element
- **Visuell design**: Skapa glaseffekter, skuggor och transparens
- **Responsiva tekniker**: Procentbaserade layouter som anpassar sig till alla skärmar
- **Kodorganisation**: Ren CSS-struktur som är enkel att underhålla
- **Moderna metoder**: Användning av relativa enheter och tillgängliga designmönster

**Nästa steg**: Ditt terrarium har nu både struktur (HTML) och stil (CSS). I den sista lektionen lägger vi till interaktivitet med JavaScript!

## Uppgift

[Refaktorering av CSS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->