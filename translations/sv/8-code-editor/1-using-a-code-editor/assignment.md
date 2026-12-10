# Skapa en CV-webbplats med VSCode.dev

Förbättra dina karriärmöjligheter genom att skapa en professionell CV-webbplats som presenterar dina färdigheter och erfarenheter i ett interaktivt och modernt format. I stället för att skicka traditionella PDF-filer kan du föreställa dig att erbjuda rekryterare en stilren och responsiv webbplats som visar både dina kvalifikationer och din förmåga inom webbutveckling.

Den här praktiska uppgiften låter dig omsätta alla dina kunskaper i VSCode.dev i praktiken samtidigt som du skapar något som verkligen är användbart för din karriär. Du får prova hela arbetsflödet för webbutveckling – från att skapa ett kodförråd till att driftsätta webbplatsen – allt i webbläsaren.

När du har slutfört projektet har du en professionell närvaro på nätet som du enkelt kan dela med potentiella arbetsgivare, uppdatera i takt med att dina färdigheter utvecklas och anpassa så att den passar ditt personliga varumärke. Det här är precis den typ av praktiskt projekt som visar att du har verkliga färdigheter inom webbutveckling.

## Lärandemål

När du har slutfört uppgiften kommer du att kunna:

- **Skapa** och hantera ett komplett webbutvecklingsprojekt med VSCode.dev
- **Strukturera** en professionell webbplats med semantiska HTML-element
- **Utforma** responsiva layouter med moderna CSS-tekniker
- **Implementera** interaktiva funktioner med grundläggande webbteknik
- **Driftsätta** en publicerad webbplats som kan nås via en delbar URL
- **Visa** bästa praxis för versionshantering under hela utvecklingsprocessen

## Förkunskaper

Se till att du har följande innan du påbörjar uppgiften:

- Ett GitHub-konto (skapa ett på [github.com](https://github.com/) om det behövs)
- Genomgång av lektionen om VSCode.dev, som behandlar gränssnittsnavigering och grundläggande funktioner
- Grundläggande förståelse för HTML-struktur och CSS-stilformatering

## Projektinställningar och skapande av kodförråd

Vi börjar med att lägga grunden för projektet. Processen speglar arbetsflöden i verklig utveckling, där projekt startar med korrekt initiering av ett kodförråd och planering av strukturen.

### Steg 1: Skapa ditt GitHub-kodförråd

Om du skapar ett särskilt kodförråd blir projektet välorganiserat och versionshanterat från början.

1. **Gå** till [GitHub.com](https://github.com) och logga in på ditt konto
2. **Klicka** på den gröna knappen ”New” eller ikonen ”+” i det övre högra hörnet
3. **Ge** ditt kodförråd ett namn `my-resume` (eller välj ett personligt namn, till exempel `john-smith-resume`)
4. **Lägg till** en kort beskrivning: ”Professionell CV-webbplats byggd med HTML och CSS”
5. **Välj** ”Public” så att potentiella arbetsgivare kan se ditt CV
6. **Markera** ”Add a README file” för att skapa en inledande projektbeskrivning
7. **Klicka** på ”Create repository” för att slutföra konfigurationen

> 💡 **Tips om namngivning av kodförråd**: Använd beskrivande och professionella namn som tydligt visar projektets syfte. Det underlättar när du delar projektet med arbetsgivare eller visar det i en portföljgenomgång.

### Steg 2: Initiera projektstrukturen

Eftersom VSCode.dev kräver minst en fil för att öppna ett kodförråd skapar vi huvudfilen i HTML direkt på GitHub innan vi byter till webbredigeraren.

1. **Klicka** på länken ”creating a new file” i ditt nya kodförråd
2. **Skriv** `index.html` som filnamn
3. **Lägg till** den här inledande HTML-strukturen:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <h1>Your Name</h1>
    <p>Professional Resume Website</p>
</body>
</html>
```

4. **Skriv** ett incheckningsmeddelande: ”Add initial HTML structure”
5. **Klicka** på ”Commit new file” för att spara ändringarna

![Skapar en inledande fil på GitHub](../../../../translated_images/sv/new-file-github.com.c886796d800e8056.webp)

**Här är vad den här inledande konfigurationen gör:**
- **Skapar** en korrekt HTML5-dokumentstruktur med semantiska element
- **Inkluderar** en viewport-metatagg för kompatibilitet med responsiv design
- **Anger** en beskrivande sidtitel som visas på webbläsarflikar
- **Skapar** grunden för en professionell innehållsstruktur


## Arbeta i VSCode.dev

Nu när grunden för kodförrådet är på plats går vi vidare till VSCode.dev för huvuddelen av utvecklingsarbetet. Den här webbaserade redigeraren innehåller alla verktyg som behövs för professionell webbutveckling.

### Steg 3: Öppna projektet i VSCode.dev

1. **Gå** till [vscode.dev](https://vscode.dev) i en ny webbläsarflik
2. **Klicka** på ”Open Remote Repository” på välkomstskärmen
3. **Kopiera** URL:en till ditt kodförråd från GitHub och klistra in den i inmatningsfältet

   Format: `https://github.com/your-username/my-resume`
   
   *Ersätt `your-username` med ditt faktiska GitHub-användarnamn*

4. **Tryck** på Enter för att läsa in projektet

✅ **Tecken på att det lyckades**: Du bör se projektfilerna i sidofältet Explorer och `index.html` tillgängliga för redigering i redigeringsområdet.

![Projektet har lästs in i VSCode.dev](../../../../translated_images/sv/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**Det här visas i gränssnittet:**
- **Sidofältet Explorer**: **Visar** filerna och mappstrukturen i ditt kodförråd
- **Redigeringsområde**: **Visar** innehållet i de markerade filerna så att du kan redigera dem
- **Aktivitetsfältet**: **Ger** åtkomst till funktioner som Source Control och Extensions
- **Statusfältet**: **Visar** anslutningsstatus och information om den aktuella grenen

### Steg 4: Skapa innehållet i ditt CV

Ersätt platshållarinnehållet i `index.html` med en omfattande CV-struktur. Den här HTML-koden utgör grunden för en professionell presentation av dina kvalifikationer.

<details>
<summary><b>Komplett HTML-struktur för ett CV</b></summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="style.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css" integrity="sha512-QeR2VH+lsBE5LSAe1Q5EnTBbe7XTBubt8dG93Y7gidSgdMCr8nVqKcfKAMyN96SV8KDbZVTDXChatu5G2KQGzg==" crossorigin="anonymous" referrerpolicy="no-referrer">
    <title>Your Name - Professional Resume</title>
</head>
<body>
    <header id="header">
        <h1>Your Full Name</h1>
        <hr>
        <p class="role">Your Professional Title</p>
        <hr>
    </header>
    
    <main>
        <article id="mainLeft">
            <section>
                <h2>CONTACT</h2>
                <p>
                    <i class="fa fa-envelope" aria-hidden="true"></i>
                    <a href="mailto:your.email@domain.com">your.email@domain.com</a>
                </p>
                <p>
                    <i class="fab fa-github" aria-hidden="true"></i>
                    <a href="https://github.com/your-username">github.com/your-username</a>
                </p>
                <p>
                    <i class="fab fa-linkedin" aria-hidden="true"></i>
                    <a href="https://linkedin.com/in/your-profile">linkedin.com/in/your-profile</a>
                </p>
            </section>
            
            <section>
                <h2>SKILLS</h2>
                <ul>
                    <li>HTML5 & CSS3</li>
                    <li>JavaScript (ES6+)</li>
                    <li>Responsive Web Design</li>
                    <li>Version Control (Git)</li>
                    <li>Problem Solving</li>
                </ul>
            </section>
            
            <section>
                <h2>EDUCATION</h2>
                <h3>Your Degree or Certification</h3>
                <p>Institution Name</p>
                <p>Start Date - End Date</p>
            </section>
        </article>
        
        <article id="mainRight">
            <section>
                <h2>ABOUT</h2>
                <p>Write a compelling summary that highlights your passion for web development, key achievements, and career goals. This section should give employers insight into your personality and professional approach.</p>
            </section>
            
            <section>
                <h2>WORK EXPERIENCE</h2>
                <div class="job">
                    <h3>Job Title</h3>
                    <p class="company">Company Name | Start Date – End Date</p>
                    <ul>
                        <li>Describe a key accomplishment or responsibility</li>
                        <li>Highlight specific skills or technologies used</li>
                        <li>Quantify impact where possible (e.g., "Improved efficiency by 25%")</li>
                    </ul>
                </div>
                
                <div class="job">
                    <h3>Previous Job Title</h3>
                    <p class="company">Previous Company | Start Date – End Date</p>
                    <ul>
                        <li>Focus on transferable skills and achievements</li>
                        <li>Demonstrate growth and learning progression</li>
                        <li>Include any leadership or collaboration experiences</li>
                    </ul>
                </div>
            </section>
            
            <section>
                <h2>PROJECTS</h2>
                <div class="project">
                    <h3>Project Name</h3>
                    <p>Brief description of what the project accomplishes and technologies used.</p>
                    <a href="#" target="_blank">View Project</a>
                </div>
            </section>
        </article>
    </main>
</body>
</html>
```
</details>

**Riktlinjer för anpassning:**
- **Ersätt** all platshållartext med dina faktiska uppgifter
- **Anpassa** avsnitten efter din erfarenhetsnivå och ditt karriärfokus
- **Lägg till** eller ta bort avsnitt efter behov (t.ex. certifieringar, volontärarbete, språk)
- **Inkludera** länkar till dina faktiska profiler och projekt

### Steg 5: Skapa stödfiler

Professionella webbplatser kräver en välorganiserad filstruktur. Skapa CSS-formatmallen och konfigurationsfilerna som behövs för ett komplett projekt.

1. **Håll muspekaren** över projektnamnet i sidofältet Explorer
2. **Klicka** på ikonen ”New File” (📄+) som visas
3. **Skapa** följande filer, en i taget:
   - `style.css` (för formatering och layout)
   - `codeswing.json` (för konfiguration av förhandsgranskningstillägget)

**Skapa CSS-filen (`style.css`):**

<details>
<summary><b>Professionell CSS-formatering</b></summary>

```css
/* Modern Resume Styling */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    max-width: 960px;
    margin: 0 auto;
    padding: 20px;
    color: #333;
    background-color: #f9f9f9;
}

/* Header Styling */
header {
    text-align: center;
    margin-bottom: 3em;
    padding: 2em;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h1 {
    font-size: 3em;
    letter-spacing: 0.1em;
    margin-bottom: 0.2em;
    font-weight: 300;
}

.role {
    font-size: 1.3em;
    font-weight: 300;
    margin: 1em 0;
}

/* Main Content Layout */
main {
    display: grid;
    grid-template-columns: 35% 65%;
    gap: 3em;
    margin-top: 3em;
    background: white;
    padding: 2em;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Typography */
h2 {
    font-size: 1.4em;
    font-weight: 600;
    margin-bottom: 1em;
    color: #667eea;
    border-bottom: 2px solid #667eea;
    padding-bottom: 0.3em;
}

h3 {
    font-size: 1.1em;
    font-weight: 600;
    margin-bottom: 0.5em;
    color: #444;
}

/* Section Styling */
section {
    margin-bottom: 2.5em;
}

#mainLeft {
    border-right: 1px solid #e0e0e0;
    padding-right: 2em;
}

/* Contact Links */
section a {
    color: #667eea;
    text-decoration: none;
    transition: color 0.3s ease;
}

section a:hover {
    color: #764ba2;
    text-decoration: underline;
}

/* Icons */
i {
    margin-right: 0.8em;
    width: 20px;
    text-align: center;
    color: #667eea;
}

/* Lists */
ul {
    list-style: none;
    padding-left: 0;
}

li {
    margin: 0.5em 0;
    padding: 0.3em 0;
    position: relative;
}

li:before {
    content: "▸";
    color: #667eea;
    margin-right: 0.5em;
}

/* Work Experience */
.job, .project {
    margin-bottom: 2em;
    padding-bottom: 1.5em;
    border-bottom: 1px solid #f0f0f0;
}

.company {
    font-style: italic;
    color: #666;
    margin-bottom: 0.5em;
}

/* Responsive Design */
@media (max-width: 768px) {
    main {
        grid-template-columns: 1fr;
        gap: 2em;
    }
    
    #mainLeft {
        border-right: none;
        border-bottom: 1px solid #e0e0e0;
        padding-right: 0;
        padding-bottom: 2em;
    }
    
    h1 {
        font-size: 2.2em;
    }
    
    body {
        padding: 10px;
    }
}

/* Print Styles */
@media print {
    body {
        background: white;
        color: black;
        font-size: 12pt;
    }
    
    header {
        background: none;
        color: black;
        box-shadow: none;
    }
    
    main {
        box-shadow: none;
    }
}
```
</details>

**Skapa konfigurationsfilen (`codeswing.json`):**

```json
{
    "scripts": [],
    "styles": []
}
```

**Förstå CSS-funktionerna:**
- **Använder** CSS Grid för en responsiv och professionell layoutstruktur
- **Implementerar** moderna färgscheman med toningsfärgade sidhuvuden
- **Inkluderar** svävningseffekter och mjuka övergångar för interaktivitet
- **Ger** responsiv design som fungerar på alla enhetsstorlekar
- **Lägger till** utskriftsvänliga formatmallar för att skapa PDF-filer


### Steg 6: Installera och konfigurera tillägg

Tillägg förbättrar utvecklingsupplevelsen genom att erbjuda förhandsgranskning i realtid och bättre verktyg för arbetsflödet. Tillägget CodeSwing är särskilt användbart för webbutvecklingsprojekt.

**Installera tillägget CodeSwing:**

1. **Klicka** på ikonen Extensions (🧩) i aktivitetsfältet
2. **Sök** efter ”CodeSwing” i marknadsplatsens sökruta
3. **Välj** tillägget CodeSwing i sökresultaten
4. **Klicka** på den blå knappen ”Install”

![Installera tillägget CodeSwing](../../../../8-code-editor/images/install-extension.gif)

**Det här får du med CodeSwing:**
- **Aktiverar** förhandsgranskning av webbplatsen i realtid medan du redigerar
- **Visar** ändringar direkt utan att du behöver uppdatera manuellt
- **Stöder** flera filtyper, bland annat HTML, CSS och JavaScript
- **Ger** en integrerad utvecklingsmiljö

**Omedelbara resultat efter installationen:**
När CodeSwing har installerats visas en förhandsgranskning av din CV-webbplats i redigeraren. På så sätt ser du exakt hur webbplatsen ser ut medan du gör ändringar.

![CodeSwing-tillägget visar en förhandsgranskning i realtid](../../../../translated_images/sv/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**Förstå det utökade gränssnittet:**
- **Delad vy**: **Visar** koden på ena sidan och förhandsgranskningen i realtid på den andra
- **Uppdateringar i realtid**: **Återspeglar** ändringar omedelbart medan du skriver
- **Interaktiv förhandsgranskning**: **Låter** dig testa länkar och interaktioner
- **Mobilsimulering**: **Ger** möjlighet att testa responsiv design

### Steg 7: Versionshantering och publicering

Nu när CV-webbplatsen är klar använder du Git för att spara arbetet och göra webbplatsen tillgänglig på nätet.

**Checka in ändringarna:**

1. **Klicka** på ikonen Source Control (🌿) i aktivitetsfältet
2. **Granska** alla filer du har skapat och ändrat under avsnittet ”Changes”
3. **Lägg till i staging** dina ändringar genom att klicka på ikonen ”+” bredvid varje fil
4. **Skriv** ett beskrivande incheckningsmeddelande, till exempel:
   - ”Add complete resume website with responsive design”
   - ”Implement professional styling and content structure”
5. **Klicka** på bockmarkeringen (✓) för att checka in och skicka dina ändringar

**Exempel på effektiva incheckningsmeddelanden:**
- ”Add professional resume content and styling”
- ”Implement responsive design for mobile compatibility”
- ”Update contact information and project links”

> 💡 **Proffstips**: Bra incheckningsmeddelanden hjälper dig att följa projektets utveckling och visar att du är noggrann – egenskaper som arbetsgivare uppskattar.

**Öppna den publicerade webbplatsen:**
När ändringarna har checkats in kan du gå tillbaka till ditt GitHub-kodförråd via hamburgermenyn (☰) i det övre vänstra hörnet. CV-webbplatsen är nu versionshanterad och redo att driftsättas eller delas.

## Resultat och nästa steg

**Grattis! 🎉** Du har skapat en professionell CV-webbplats med VSCode.dev. Projektet visar att du kan:
**Tekniska färdigheter som demonstreras:**
- **Hantera kodförråd**: Skapa och organisera en komplett projektstruktur
- **Webbutveckling**: Bygga en responsiv webbplats med modern HTML5 och CSS3
- **Versionshantering**: Använda ett korrekt Git-arbetsflöde med meningsfulla incheckningar
- **Verktygskunskap**: Använda VSCode.dev-gränssnittet och tilläggssystemet effektivt

**Professionella resultat:**
- **Närvaro på nätet**: En delbar URL som presenterar dina kvalifikationer
- **Modernt format**: Ett interaktivt alternativ till traditionella CV:n i PDF-format
- **Färdigheter som kan demonstreras**: Konkreta belägg för din förmåga inom webbutveckling
- **Enkel uppdatering**: En grund som du kontinuerligt kan förbättra och anpassa

### Alternativ för driftsättning

Om du vill göra ditt CV tillgängligt för arbetsgivare kan du överväga följande värdtjänster:

**GitHub Pages (Rekommenderas):**
1. Gå till kodförrådets inställningar på GitHub
2. Rulla ned till avsnittet ”Pages”
3. Välj ”Deploy from a branch” och välj ”main”
4. Webbplatsen blir tillgänglig på `https://your-username.github.io/my-resume`

**Alternativa plattformar:**
- **Netlify**: Automatisk driftsättning med anpassade domäner
- **Vercel**: Snabb driftsättning med moderna värdfunktioner
- **GitHub Codespaces**: Utvecklingsmiljö med inbyggd förhandsgranskning

### Förslag på förbättringar

Fortsätt utveckla dina färdigheter genom att lägga till följande funktioner:

**Tekniska förbättringar:**
- **Interaktivitet med JavaScript**: Lägg till mjuk rullning eller interaktiva element
- **Växla mellan mörkt och ljust läge**: Implementera temaväxling efter användarens önskemål
- **Kontaktformulär**: Gör det möjligt för potentiella arbetsgivare att kontakta dig direkt
- **SEO-optimering**: Lägg till metataggar och strukturerad data för bättre synlighet i sökresultat

**Förbättringar av innehållet:**
- **Projektportfölj**: Länka till GitHub-kodförråd och fungerande demonstrationer
- **Visualisering av färdigheter**: Skapa förloppsindikatorer eller system för färdighetsbetyg
- **Avsnitt med omdömen**: Ta med rekommendationer från kollegor eller handledare
- **Bloggintegration**: Lägg till ett bloggavsnitt där du visar din utvecklingsresa

## Utmaning med GitHub Copilot Agent 🚀

Använd Agent-läget för att genomföra följande utmaning:

**Beskrivning:** Förbättra din CV-webbplats med avancerade funktioner som visar din förmåga inom professionell webbutveckling och moderna designprinciper.

**Prompt:** Bygg vidare på den befintliga CV-webbplatsen och implementera följande avancerade funktioner:
1. Lägg till en växlingsknapp för mörkt/och ljust tema med mjuka övergångar
2. Skapa ett interaktivt färdighetsavsnitt med animerade förloppsindikatorer
3. Implementera ett kontaktformulär med formulärvalidering
4. Lägg till en projektportfölj med svävningseffekter och modala popup-fönster
5. Inkludera ett bloggavsnitt med minst tre exempel på inlägg om din utvecklingsresa
6. Optimera för SEO med lämpliga metataggar, strukturerad data och prestanda
7. Driftsätt den förbättrade webbplatsen med GitHub Pages eller Netlify
8. Dokumentera alla nya funktioner i README.md med skärmbilder

Den förbättrade webbplatsen ska visa att du behärskar moderna metoder för webbutveckling, däribland responsiv design, interaktivitet med JavaScript och professionella arbetsflöden för driftsättning.

## Utökad utmaning

Redo att utveckla dina färdigheter ytterligare? Prova de här avancerade utmaningarna:

**📱 Gör om designen med mobilen i första hand:** Bygg om hela webbplatsen med ett mobilorienterat arbetssätt och CSS Grid och Flexbox

**🔍 SEO-optimering:** Implementera heltäckande SEO med metataggar, strukturerad data och prestandaoptimering

**🌐 Stöd för flera språk:** Lägg till internationaliseringsfunktioner för stöd för flera språk

**📊 Analysintegration:** Lägg till Google Analytics för att följa besökarnas engagemang och optimera innehållet

**🚀 Prestandaoptimering:** Uppnå perfekta Lighthouse-resultat i alla kategorier

## Genomgång och självstudier

Fördjupa dina kunskaper med följande resurser:

**Avancerade funktioner i VSCode.dev:**
- [Dokumentation för VSCode.dev](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - Komplett guide till webbaserad redigering
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - Molnbaserade utvecklingsmiljöer

**Bästa praxis för webbutveckling:**
- **Responsiv design**: Läs om CSS Grid och Flexbox för moderna layouter
- **Tillgänglighet**: Lär dig WCAG-riktlinjerna för inkluderande webbdesign
- **Prestanda**: Utforska verktyg som Lighthouse för optimering
- **SEO**: Lär dig grunderna i sökmotoroptimering

**Professionell utveckling:**
- **Bygga en portfolio**: Skapa fler projekt för att visa upp en bredd av färdigheter
- **Öppen källkod**: Bidra till befintliga projekt för att få erfarenhet av samarbete
- **Nätverkande**: Dela din CV-webbplats i utvecklargrupper för att få feedback
- **Kontinuerligt lärande**: Håll dig uppdaterad om trender och tekniker inom webbutveckling

---

**Nästa steg:** Dela din CV-webbplats med vänner, familj eller mentorer för att få feedback. Använd deras förslag för att iterera och förbättra din design. Kom ihåg att det här projektet inte bara är ett CV – det är ett exempel på hur du har utvecklats som webbutvecklare!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->