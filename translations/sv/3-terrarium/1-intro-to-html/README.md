# Terrariumprojektet, del 1: Introduktion till HTML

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

![Introduktion till HTML](../../../../translated_images/sv/webdev101-html.4389c2067af68e98.webp)
> Sketchnote av [Tomomi Imura](https://twitter.com/girlie_mac)

HTML, eller HyperText Markup Language, är grunden för varje webbplats du någonsin har besökt. Tänk på HTML som skelettet som ger webbsidor struktur – det definierar var innehållet finns, hur det organiseras och vad varje del representerar. CSS kommer senare att ”klä upp” din HTML med färger och layouter, och JavaScript kommer att ge den liv med interaktivitet, medan HTML tillhandahåller den grundläggande strukturen som gör allt annat möjligt.

I den här lektionen skapar du HTML-strukturen för ett virtuellt terrariumgränssnitt. Det här praktiska projektet lär dig grundläggande HTML-koncept samtidigt som du bygger något visuellt tilltalande. Du får lära dig att organisera innehåll med semantiska element, arbeta med bilder och skapa grunden för en interaktiv webbapplikation.

När lektionen är slut har du en fungerande HTML-sida som visar växtbilder i organiserade kolumner, redo att utformas i nästa lektion. Oroa dig inte om den ser enkel ut till en början – det är precis vad HTML ska göra innan CSS lägger till den visuella finishen.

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

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://ff-quizzes.netlify.app/web/quiz/15)

> 📺 **Titta och lär**: Ta en titt på den här användbara videoöversikten
> 
> [![Video om HTML-grunderna](https://img.youtube.com/vi/1TvxJKBzhyQ/0.jpg)](https://www.youtube.com/watch?v=1TvxJKBzhyQ)

## Konfigurera projektet

Innan vi går in på HTML-kod ska vi skapa en bra arbetsyta för ditt terrariumprojekt. Att skapa en organiserad filstruktur från början är en viktig vana som kommer att vara till nytta under hela din resa inom webbutveckling.

### Uppgift: Skapa projektstrukturen

Du ska skapa en särskild mapp för ditt terrariumprojekt och lägga till din första HTML-fil. Här är två sätt du kan göra det på:

**Alternativ 1: Använd Visual Studio Code**
1. Öppna Visual Studio Code
2. Klicka på ”File” → ”Open Folder” eller använd `Ctrl+K, Ctrl+O` (Windows/Linux) eller `Cmd+K, Cmd+O` (Mac)
3. Skapa en ny mapp med namnet `terrarium` och välj den
4. Klicka på ikonen ”New File” i utforskarpanelen
5. Döp filen till `index.html`

![VS Code Explorer som visar hur man skapar en ny fil](../../../../translated_images/sv/vs-code-index.e2986cf919471eb9.webp)

**Alternativ 2: Använd terminalkommandon**
```bash
mkdir terrarium
cd terrarium
touch index.html
code index.html
```

**Det här gör kommandona:**
- **Skapar** en ny katalog med namnet `terrarium` för projektet
- **Går till** terrariumkatalogen 
- **Skapar** en tom `index.html` fil
- **Öppnar** filen i Visual Studio Code för redigering

> I Windows är `touch` inte tillgängligt i PowerShell eller Kommandotolken. Använd `New-Item index.html` i PowerShell, eller `type nul > index.html` i Kommandotolken.

> 💡 **Proffstips**: Filnamnet `index.html` är speciellt inom webbutveckling. När någon besöker en webbplats letar webbläsare automatiskt efter `index.html` som standardsidan att visa. Det innebär att en webbadress som `https://mysite.com/projects/` automatiskt visar `index.html` filen från mappen `projects` utan att filnamnet behöver anges i webbadressen.

## Förstå HTML-dokumentets struktur

Varje HTML-dokument följer en särskild struktur som webbläsare behöver förstå för att kunna visa innehållet korrekt. Tänk på strukturen som ett formellt brev – det har obligatoriska delar i en viss ordning som hjälper mottagaren (i det här fallet webbläsaren) att bearbeta innehållet på rätt sätt.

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

Vi börjar med att lägga till den grundläggande struktur som alla HTML-dokument behöver.

### DOCTYPE-deklarationen och rotelementet

De två första raderna i en HTML-fil fungerar som dokumentets ”introduktion” för webbläsaren:

```html
<!DOCTYPE html>
<html></html>
```

**Förstå vad den här koden gör:**
- **Anger** dokumenttypen som HTML5 med hjälp av `<!DOCTYPE html>`
- **Skapar** rotelementet `<html>` som innehåller allt sidinnehåll
- **Etablerar** moderna webbstandarder för korrekt återgivning i webbläsaren
- **Säkerställer** enhetlig visning i olika webbläsare och på olika enheter

> 💡 **VS Code-tips**: Håll muspekaren över en HTML-tagg i VS Code för att se användbar information från MDN Web Docs, bland annat användningsexempel och information om webbläsarkompatibilitet.

> 📚 **Läs mer**: DOCTYPE-deklarationen hindrar webbläsare från att gå in i ”quirks mode”, ett läge som användes för att stödja mycket gamla webbplatser. Modern webbutveckling använder den enkla `<!DOCTYPE html>` deklarationen för att säkerställa [återgivning som följer standarderna](https://developer.mozilla.org/docs/Web/HTML/Quirks_Mode_and_Standards_Mode).

### 🔄 **Pedagogisk avstämning**
**Pausa och reflektera**: Innan du fortsätter bör du se till att du förstår:
- ✅ Varför alla HTML-dokument behöver en DOCTYPE-deklaration
- ✅ Vad `<html>` rotelementet innehåller
- ✅ Hur den här strukturen hjälper webbläsare att återge sidor korrekt

**Snabbt självtest**: Kan du med egna ord förklara vad ”återgivning som följer standarderna” innebär?

## Lägg till viktig dokumentmetadata

HTML-dokumentets `<head>` avsnitt innehåller viktig information som webbläsare och sökmotorer behöver, men som besökarna inte ser direkt på sidan. Se det som informationen ”bakom kulisserna” som hjälper webbsidan att fungera korrekt och visas som den ska på olika enheter och plattformar.

Den här metadatan talar om för webbläsare hur sidan ska visas, vilken teckenkodning som ska användas och hur olika skärmstorlekar ska hanteras – allt detta är viktigt för att skapa professionella och tillgängliga webbsidor.

### Uppgift: Lägg till dokumenthuvudet

Infoga det här `<head>` avsnittet mellan dina inledande och avslutande `<html>` taggar:

```html
<head>
	<title>Welcome to my Virtual Terrarium</title>
	<meta charset="utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

**Så här fungerar varje element:**
- **Anger** sidtiteln som visas på webbläsarflikar och i sökresultat
- **Anger** teckenkodningen UTF-8 för att text ska visas korrekt världen över
- **Säkerställer** kompatibilitet med moderna versioner av Internet Explorer
- **Konfigurerar** responsiv design genom att ställa in visningsområdet så att det motsvarar enhetens bredd
- **Styr** den inledande zoomnivån så att innehållet visas i naturlig storlek

> 🤔 **Fundera på det här**: Vad skulle hända om du angav en viewport-metatagg som den här: `<meta name="viewport" content="width=600">`? Då skulle sidan alltid tvingas vara 600 pixlar bred, vilket förstör den responsiva designen! Läs mer om [korrekt konfiguration av visningsområdet](https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag).

## Bygg upp dokumentets innehåll

HTML-elementet `<body>` innehåller allt synligt innehåll på webbsidan – allt som användarna ser och interagerar med. Medan `<head>` avsnittet innehöll instruktioner till webbläsaren, innehåller `<body>` avsnittet själva innehållet: text, bilder, knappar och andra element som skapar användargränssnittet.

Vi lägger till innehållsstrukturen och tar reda på hur HTML-taggar samverkar för att skapa meningsfullt innehåll.

### Förstå HTML-taggarnas struktur

HTML använder parvisa taggar för att definiera element. De flesta taggar har en inledningstagg, som `<p>` och en avslutningstagg, som `</p>`, med innehåll emellan: `<p>Hello, world!</p>`. Det skapar ett styckeelement som innehåller texten ”Hello, world!".

### Uppgift: Lägg till body-elementet

Uppdatera HTML-filen så att den innehåller `<body>` elementet:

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

**Den här fullständiga strukturen ger dig följande:**
- **Skapar** det grundläggande HTML5-dokumentramverket
- **Inkluderar** viktig metadata för korrekt återgivning i webbläsaren
- **Skapar** en tom body som är redo för synligt innehåll
- **Följer** modern bästa praxis inom webbutveckling

Nu är du redo att lägga till de synliga elementen i terrariet. Vi använder `<div>` element som behållare för att organisera olika innehållsavsnitt och `<img>` element för att visa växtbilderna.

### Arbeta med bilder och layoutbehållare

Bilder är speciella i HTML eftersom de använder ”självstängande” taggar. Till skillnad från element som `<p></p>` som omsluter innehåll, innehåller `<img>` taggen all information den behöver i själva taggen, med hjälp av attribut som `src` för bildens filsökväg och `alt` för tillgänglighet.

Innan du lägger till bilder i HTML-koden behöver du organisera projektfilerna genom att skapa en bildmapp och lägga till växtbilderna.

**Börja med att ordna bilderna:**
1. Skapa en mapp med namnet `images` i terrariumprojektmappen
2. Ladda ner växtbilderna från [lösningsmappen](../../../../3-terrarium/solution/images) (sammanlagt 14 växtbilder)
3. Kopiera alla växtbilder till din nya `images` mapp

### Uppgift: Skapa layouten för växtvisningen

Lägg nu till växtbilderna, organiserade i två kolumner, mellan dina `<body></body>` taggar:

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

**Steg för steg: Så här fungerar koden:**
- **Skapar** en huvudbehållare för sidan med `id="page"` som innehåller allt innehåll
- **Skapar** två kolumnbehållare: `left-container` och `right-container`
- **Organiserar** 7 växter i den vänstra kolumnen och 7 växter i den högra kolumnen
- **Omsluter** varje växtbild i en `plant-holder` div för individuell placering
- **Använder** enhetliga klassnamn för CSS-formatering i nästa lektion
- **Tilldelar** unika ID:n till varje växtbild för senare interaktion med JavaScript
- **Inkluderar** korrekta filsökvägar till bildmappen

> 🤔 **Fundera på det här**: Lägg märke till att alla bilder just nu har samma alt-text, ”plant”. Det är inte optimalt för tillgängligheten. Användare av skärmläsare skulle höra ”plant” upprepas 14 gånger utan att få veta vilken växt varje bild visar. Kan du komma på bättre och mer beskrivande alt-texter för varje bild?

> 📝 **Typer av HTML-element**: `<div>` element är ”blocknivåelement” och tar upp hela bredden, medan `<span>` element är ”inline-element” och bara tar upp den bredd som behövs. Vad tror du skulle hända om du ändrade alla de här `<div>` taggarna till `<span>` taggar?

### 🔄 **Pedagogisk avstämning**
**Förstå strukturen**: Ta en stund och gå igenom HTML-strukturen:
- ✅ Kan du identifiera de huvudsakliga behållarna i layouten?
- ✅ Förstår du varför varje bild har ett unikt ID?
- ✅ Hur skulle du beskriva syftet med `plant-holder` div-elementen?

**Visuell kontroll**: Öppna HTML-filen i en webbläsare. Du bör se:
- En enkel lista med växtbilder
- Bilder organiserade i två kolumner
- En enkel, oformaterad layout

**Kom ihåg**: Det här enkla utseendet är precis så HTML ska se ut innan CSS-formateringen läggs till!

Med den här markeringen visas växterna på skärmen, även om de ännu inte ser särskilt välpolerade ut – det ordnar CSS i nästa lektion! För tillfället har du en stabil HTML-grund som organiserar innehållet på rätt sätt och följer bästa praxis för tillgänglighet.

## Använd semantisk HTML för tillgänglighet

Semantisk HTML innebär att du väljer HTML-element utifrån deras betydelse och syfte, inte bara deras utseende. När du använder semantisk uppmärkning förmedlar du innehållets struktur och betydelse till webbläsare, sökmotorer och hjälpmedel som skärmläsare.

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

Det här tillvägagångssättet gör webbplatser mer tillgängliga för personer med funktionsnedsättning och hjälper sökmotorer att bättre förstå innehållet. Det är en grundläggande princip inom modern webbutveckling som skapar bättre upplevelser för alla.

### Lägg till en semantisk sidrubrik

Vi lägger till en lämplig rubrik på terrariumsidan. Infoga den här raden direkt efter din inledande `<body>` tagg:

```html
<h1>My Terrarium</h1>
```

**Därför är semantisk uppmärkning viktig:**
- **Hjälper** skärmläsare att navigera och förstå sidans struktur
- **Förbättrar** sökmotoroptimeringen (SEO) genom att tydliggöra innehållshierarkin
- **Ökar** tillgängligheten för personer med synnedsättning eller kognitiva funktionsvariationer
- **Skapar** bättre användarupplevelser på alla enheter och plattformar
- **Följer** webbstandarder och bästa praxis för professionell utveckling

**Exempel på semantiska respektive icke-semantiska val:**

| Syfte | ✅ Semantiskt val | ❌ Icke-semantiskt val |
|---------|-------------------|------------------------|
| Huvudrubrik | `<h1>Title</h1>` | `<div class="big-text">Title</div>` |
| Navigering | `<nav><ul><li></li></ul></nav>` | `<div class="menu"><div></div></div>` |
| Knapp | `<button>Click me</button>` | `<span onclick="...">Click me</span>` |
| Artikelinnehåll | `<article><p></p></article>` | `<div class="content"><div></div></div>` |

> 🎥 **Se det i praktiken**: Titta på [hur skärmläsare används på webbsidor](https://www.youtube.com/watch?v=OUDV1gqs9GA) för att förstå varför semantisk uppmärkning är så viktig för tillgängligheten. Lägg märke till hur en korrekt HTML-struktur hjälper användare att navigera effektivt.

## Skapa terrariumbehållaren

Nu lägger vi till HTML-strukturen för själva terrariet – glasbehållaren där växterna så småningom ska placeras. Det här avsnittet visar ett viktigt koncept: HTML ger struktur, men utan CSS-formatering syns elementen ännu inte.

Terrariummarkeringen använder beskrivande klassnamn som gör CSS-formateringen intuitiv och lätt att underhålla i nästa lektion.

### Uppgift: Lägg till terrariumstrukturen

Infoga den här markeringen ovanför den sista `</div>` taggen (före den avslutande taggen för sidbehållaren):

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

**Förstå terrariets struktur:**
- **Skapar** en huvudbehållare för terrariet med ett unikt ID för formatering
- **Definierar** separata element för varje visuell komponent (ovansida, väggar, jord, botten)
- **Innehåller** nästlade element för glaseffekter (glansiga element)
- **Använder** beskrivande klassnamn som tydligt anger varje elements syfte
- **Förbereder** strukturen för CSS-formatering som skapar terrariets glasutseende

> 🤔 **Lägg märke till något?**: Trots att du har lagt till denna markup ser du inget nytt på sidan! Detta illustrerar perfekt hur HTML tillhandahåller struktur medan CSS tillhandahåller utseende. Dessa `<div>` element finns, men har ännu ingen visuell formatering – det kommer i nästa lektion!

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

### 🔄 **Pedagogisk avstämning**
**Bemästra HTML-strukturen**: Innan du går vidare bör du kunna:
- ✅ Förklara skillnaden mellan HTML-struktur och visuellt utseende
- ✅ Identifiera semantiska respektive icke-semantiska HTML-element
- ✅ Beskriva hur korrekt markup främjar tillgänglighet
- ✅ Känna igen hela dokumentträdets struktur

**Testa dina kunskaper**: Prova att öppna HTML-filen i en webbläsare med JavaScript inaktiverat och CSS borttaget. Då ser du den rena semantiska strukturen som du har skapat!

---

## Utmaning med GitHub Copilot Agent

Använd Agent-läget för att slutföra följande utmaning:

**Beskrivning:** Skapa en semantisk HTML-struktur för ett avsnitt med växtskötselråd som kan läggas till i terrarieprojektet.

**Prompt:** Skapa ett semantiskt HTML-avsnitt med huvudrubriken ”Växtskötselguide” och tre underavsnitt med rubrikerna ”Vattning”, ”Ljusbehov” och ”Jordvård”, vart och ett med ett stycke med information om växtskötsel. Använd lämpliga semantiska HTML-taggar som `<section>`, `<h2>`, `<h3>`, och `<p>` för att strukturera innehållet på lämpligt sätt.

Läs mer om [Agent-läget](https://code.visualstudio.com/blogs/2025/02/24/introducing-copilot-agent-mode) här.

## Utmaning: utforska HTML:s historia

**Lär dig mer om webbens utveckling**

HTML har utvecklats mycket sedan Tim Berners-Lee skapade den första webbläsaren på CERN 1990. Vissa äldre taggar, som `<marquee>` är numera föråldrade eftersom de inte fungerar väl med modern tillgänglighetsstandard och responsiva designprinciper.

**Prova det här experimentet:**
1. Linda tillfälligt in din `<h1>` titel i en `<marquee>` tagg: `<marquee><h1>My Terrarium</h1></marquee>`
2. Öppna sidan i en webbläsare och observera rullningseffekten
3. Fundera på varför den här taggen blev föråldrad (tips: tänk på användarupplevelse och tillgänglighet)
4. Ta bort `<marquee>` taggen och återgå till semantisk markup

**Reflektionsfrågor:**
- Hur kan en rullande titel påverka användare med synnedsättning eller rörelsekänslighet?
- Vilka moderna CSS-tekniker kan skapa liknande visuella effekter på ett mer tillgängligt sätt?
- Varför är det viktigt att använda aktuella webbstandarder i stället för föråldrade element?

Läs mer om [föråldrade och utfasade HTML-element](https://developer.mozilla.org/docs/Web/HTML/Element#Obsolete_and_deprecated_elements) för att förstå hur webbstandarder utvecklas för att förbättra användarupplevelsen.


## Kunskapskontroll efter lektionen

[Kunskapskontroll efter lektionen](https://ff-quizzes.netlify.app/web/quiz/16)

## Repetition och självstudier

**Fördjupa dina HTML-kunskaper**

HTML har varit webbens grund i över 30 år och har utvecklats från ett enkelt språk för dokumentmarkup till en avancerad plattform för att bygga interaktiva applikationer. Genom att förstå den här utvecklingen kan du uppskatta moderna webbstandarder och fatta bättre beslut inom webbutveckling.

**Rekommenderade lärvägar:**

1. **HTML:s historia och utveckling**
   - Undersök tidslinjen från HTML 1.0 till HTML5
   - Ta reda på varför vissa taggar fasades ut (tillgänglighet, mobilvänlighet, underhållbarhet)
   - Undersök nya HTML-funktioner och förslag

2. **Fördjupning i semantisk HTML**
   - Studera den fullständiga listan över [semantiska HTML5-element](https://developer.mozilla.org/docs/Web/HTML/Element)
   - Öva på att identifiera när du ska använda `<article>`, `<section>`, `<aside>`, och `<main>`
   - Lär dig mer om ARIA-attribut för förbättrad tillgänglighet

3. **Modern webbutveckling**
   - Utforska hur du kan [bygga responsiva webbplatser](https://learn.microsoft.com/training/modules/build-simple-website/?WT.mc_id=academic-77807-sagibbon) på Microsoft Learn
   - Förstå hur HTML samverkar med CSS och JavaScript
   - Lär dig mer om webbprestanda och bästa praxis för SEO

**Reflektionsfrågor:**
- Vilka föråldrade HTML-taggar hittade du, och varför togs de bort?
- Vilka nya HTML-funktioner föreslås för framtida versioner?
- Hur bidrar semantisk HTML till webbtillgänglighet och SEO?

### ⚡ **Det här kan du göra på de kommande 5 minuterna**
- [ ] Öppna DevTools (F12) och granska HTML-strukturen på din favoritwebbplats
- [ ] Skapa en enkel HTML-fil med grundläggande taggar: `<h1>`, `<p>`, och `<img>`
- [ ] Validera HTML-koden med W3C:s HTML-validator online
- [ ] Prova att lägga till en kommentar i HTML-koden med `<!-- comment -->`

### 🎯 **Det här kan du hinna med på en timme**
- [ ] Gör kunskapskontrollen efter lektionen och repetera begreppen inom semantisk HTML
- [ ] Bygg en enkel webbsida om dig själv med korrekt HTML-struktur
- [ ] Experimentera med olika rubriknivåer och taggar för textformatering
- [ ] Lägg till bilder och länkar för att öva på att integrera multimedia
- [ ] Ta reda på mer om HTML5-funktioner som du inte har provat ännu

### 📅 **Din veckolånga HTML-resa**
- [ ] Slutför terrarieprojektet med semantisk markup
- [ ] Skapa en tillgänglig webbsida med ARIA-etiketter och roller
- [ ] Öva på att skapa formulär med olika indatatyper
- [ ] Utforska HTML5-API:er som localStorage eller geolokalisering
- [ ] Studera responsiva HTML-mönster och mobilanpassad design
- [ ] Granska andra utvecklares HTML-kod för att lära dig bästa praxis

### 🌟 **Din månadslånga grund i webbutveckling**
- [ ] Bygg en portfolio-webbplats som visar upp dina HTML-kunskaper
- [ ] Lär dig HTML-mallning med ett ramverk som Handlebars
- [ ] Bidra till projekt med öppen källkod genom att förbättra HTML-dokumentation
- [ ] Bemästra avancerade HTML-koncept som anpassade element
- [ ] Integrera HTML med CSS-ramverk och JavaScript-bibliotek
- [ ] Vägled andra som lär sig grunderna i HTML

## 🎯 Din tidslinje för att bemästra HTML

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

### 🛠️ Sammanfattning av dina HTML-verktyg

När du har slutfört den här lektionen har du nu:
- **Dokumentstruktur**: En komplett HTML5-grund med korrekt DOCTYPE
- **Semantisk markup**: Meningsfulla taggar som förbättrar tillgänglighet och SEO
- **Bildintegrering**: Korrekt filorganisering och goda rutiner för alternativtext
- **Layoutbehållare**: Strategisk användning av div-element med beskrivande klassnamn
- **Tillgänglighetsmedvetenhet**: Förståelse för navigering med skärmläsare
- **Moderna standarder**: Aktuell HTML5-praxis och kunskap om föråldrade taggar
- **Projektgrund**: En stabil grund för CSS-formatering och interaktivitet med JavaScript

**Nästa steg**: Din HTML-struktur är redo för CSS-formatering! Den semantiska grund du har byggt gör nästa lektion mycket lättare att förstå.


## Uppgift

[Öva på HTML: bygg en bloggmockup](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->