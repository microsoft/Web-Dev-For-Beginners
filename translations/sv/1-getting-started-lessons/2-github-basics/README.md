# Introduktion till GitHub

Hej där, blivande utvecklare! 👋 Är du redo att gå med miljontals kodare världen över? Jag ser verkligen fram emot att introducera dig till GitHub – tänk på det som en social medieplattform för programmerare, fast i stället för att dela foton på lunchen delar vi kod och bygger fantastiska saker tillsammans!

Här är något som verkligen får mig att häpna: varje app i din telefon, varje webbplats du besöker och de flesta verktyg du kommer att lära dig använda har byggts av utvecklingsteam som samarbetar på plattformar precis som GitHub. Musikappen du älskar? Någon som du har bidragit till den. Spelet du inte kan sluta spela? Japp, det har förmodligen byggts med hjälp av samarbete via GitHub. Och nu ska DU lära dig hur du blir en del av den här fantastiska gemenskapen!

Jag vet att det kanske känns som mycket i början – jag minns själv hur jag stirrade på min första GitHub-sida och tänkte: ”Vad i hela friden betyder allt det här?” Men saken är den att varenda utvecklare började precis där du är nu. När den här lektionen är slut har du ett eget GitHub-arkiv (tänk på det som en presentation av dina projekt i molnet), och du vet hur du sparar ditt arbete, delar det med andra och till och med bidrar till projekt som används av miljontals människor. 

Vi gör den här resan tillsammans, ett steg i taget. Ingen brådska, ingen press – bara du, jag och några riktigt häftiga verktyg som snart blir dina nya bästa vänner!

![Introduktion till GitHub](../../../../translated_images/sv/webdev101-github.8846d7971abef6f9.webp)
> Sketchnote av [Tomomi Imura](https://twitter.com/girlie_mac)

```mermaid
journey
    title Your GitHub Adventure Today
    section Setup
      Install Git: 4: You
      Create Account: 5: You
      First Repository: 5: You
    section Master Git
      Local Changes: 4: You
      Commits & Pushes: 5: You
      Branching: 4: You
    section Collaborate
      Fork Projects: 4: You
      Pull Requests: 5: You
      Open Source: 5: You
```

## Frågesport före lektionen
[Frågesport före lektionen](https://ff-quizzes.netlify.app/web/quiz/3)

## Introduktion

Innan vi dyker in i det riktigt spännande ska vi göra datorn redo för lite GitHub-magi! Tänk på det som att ordna dina konstmaterial innan du skapar ett mästerverk – med rätt verktyg redo blir allt mycket smidigare och roligare.

Jag guidar dig personligen genom varje installationssteg, och jag lovar att det inte alls är så skrämmande som det kanske verkar vid första anblicken. Om allt inte faller på plats direkt är det helt normalt! Jag minns när jag installerade min första utvecklingsmiljö och kände att jag försökte läsa forntida hieroglyfer. Varenda utvecklare har varit precis där du är nu och undrat om de gör rätt. Spoiler: om du är här och lär dig, gör du redan rätt! 🌟

I den här lektionen går vi igenom:

- att hålla koll på arbetet du utför på din dator
- att arbeta med projekt tillsammans med andra
- hur du bidrar till programvara med öppen källkod

### Förkunskaper

Nu gör vi datorn redo för lite GitHub-magi! Oroa dig inte – den här konfigurationen behöver du bara göra en gång, sedan är du redo för hela din kodningsresa.

Okej, låt oss börja med grunderna! Först behöver vi kontrollera om Git redan finns på din dator. Git är ungefär som en supersmart assistent som kommer ihåg varenda ändring du gör i koden – mycket bättre än att trycka Ctrl+S febrilt varannan sekund (det har vi alla gjort!).

Vi kan se om Git redan är installerat genom att skriva det här magiska kommandot i terminalen:
`git --version`

Om Git inte finns där än är det ingen fara! Gå bara till [ladda ned Git](https://git-scm.com/downloads) och hämta det. När du har installerat det behöver vi presentera dig ordentligt för Git:

> 💡 **Första konfigurationen**: De här kommandona talar om för Git vem du är. Informationen kopplas till varje commit du gör, så välj ett namn och en e-postadress som du känner dig bekväm med att dela offentligt.

```bash
git config --global user.name "your-name"
git config --global user.email "your-email"
```

Du kan kontrollera om Git redan är konfigurerat genom att skriva:
```bash
git config --list
```

Du behöver också ett GitHub-konto och en kodredigerare (som Visual Studio Code), och du behöver öppna terminalen (eller kommandotolken).

Gå till [github.com](https://github.com/) och skapa ett konto om du inte redan har ett, eller logga in och fyll i din profil. 

💡 **Modernt tips**: Överväg att konfigurera [SSH-nycklar](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) eller använda [GitHub CLI](https://cli.github.com/) för enklare autentisering utan lösenord. 

✅ GitHub är inte det enda kodarkivet i världen; det finns andra, men GitHub är det mest välkända

### Förberedelser

Du behöver både en mapp med ett kodprojekt på din lokala dator (bärbara dator eller stationära dator)och ett offentligt arkiv på GitHub som exempel på hur du kan bidra till andras projekt.  

### Håll koden säker

Vi ska prata lite om säkerhet – men oroa dig inte, vi tänker inte överösa dig med skrämmande saker! Tänk på de här säkerhetsrutinerna som att låsa bilen eller huset. Det är enkla vanor som snart sitter i ryggmärgen och skyddar ditt hårda arbete.

Vi visar dig moderna och säkra sätt att arbeta med GitHub redan från början. På så sätt utvecklar du goda vanor som kommer att hjälpa dig genom hela din karriär inom programmering.

När du arbetar med GitHub är det viktigt att följa bästa praxis för säkerhet:

| Säkerhetsområde | Bästa praxis | Varför det är viktigt |
|---------------|---------------|----------------|
| **Autentisering** | Använd SSH-nycklar eller personliga åtkomsttoken | Lösenord är mindre säkra och håller på att fasas ut |
| **Tvåfaktorsautentisering** | Aktivera 2FA på ditt GitHub-konto | Ger kontot ett extra skyddslager |
| **Arkivsäkerhet** | Lägg aldrig in känslig information i en commit | API-nycklar och lösenord ska aldrig finnas i offentliga arkiv |
| **Beroendehantering** | Aktivera Dependabot för uppdateringar | Håller dina beroenden säkra och uppdaterade |

> ⚠️ **Viktig säkerhetspåminnelse**: Lägg aldrig in API-nycklar, lösenord eller annan känslig information i något arkiv. Använd miljövariabler och `.gitignore` filer för att skydda känsliga data.

**Modern autentiseringskonfiguration:**

```bash
# Generate SSH key (modern ed25519 algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Set up Git to use SSH
git remote set-url origin git@github.com:username/repository.git
```

> 💡 **Proffstips**: Med SSH-nycklar slipper du ange lösenord om och om igen, och de är säkrare än traditionella autentiseringsmetoder.

---

## Hantera koden som ett proffs

Okej, NU blir det riktigt spännande! 🎉 Nu ska vi lära oss att hålla koll på och hantera koden som proffsen gör, och ärligt talat är det här en av mina favoritsaker att lära ut eftersom det förändrar allt.

Föreställ dig att du skriver en fantastisk berättelse och vill hålla reda på varje utkast, varje genialisk redigering och varje ”vänta, det där är ju briljant!”-ögonblick längs vägen. Det är precis vad Git gör för koden din! Det är som att ha en helt otrolig tidsresedagbok som kommer ihåg ALLT – varje tangenttryckning, varje ändring och varje ”oj då, nu gick allt sönder”-ögonblick som du genast kan ångra.

Jag ska vara ärlig – det kan kännas överväldigande i början. När jag började tänkte jag: ”Varför kan jag inte bara spara filerna som vanligt?” Men lita på mig: när du väl förstår Git (och det kommer du att göra!), kommer du att få ett sådant där aha-ögonblick då du tänker: ”Hur kunde jag NÅGONSIN programmera utan det här?” Det är som att upptäcka att du kan flyga efter att ha gått överallt hela livet!

Säg att du har en mapp med ett kodprojekt på din dator och vill börja följa utvecklingen med git – versionshanteringssystemet. En del jämför användningen av git med att skriva ett kärleksbrev till sitt framtida jag. När du läser dina commit-meddelanden dagar, veckor eller månader senare kan du komma ihåg varför du fattade ett visst beslut eller ”återställa” en ändring – förutsatt att du skriver bra ”commit-meddelanden”.

```mermaid
flowchart TD
    A[📁 Your Project Files] --> B{Is it a Git Repository?}
    B -->|No| C[git init]
    B -->|Yes| D[Make Changes]
    C --> D
    D --> E[git add .]
    E --> F["git commit -m 'message'"]
    F --> G[git push]
    G --> H[🌟 Code on GitHub!]
    
    H --> I{Want to collaborate?}
    I -->|Yes| J[Fork & Clone]
    I -->|No| D
    J --> K[Create Branch]
    K --> L[Make Changes]
    L --> M[Pull Request]
    M --> N[🎉 Contributing!]
    
    style A fill:#fff59d
    style H fill:#c8e6c9
    style N fill:#ff4081,color:#fff
```

### Uppgift: Skapa ditt första arkiv!

> 🎯 **Ditt uppdrag (och jag är så glad för din skull!)**: Nu ska vi skapa ditt allra första GitHub-arkiv tillsammans! När vi är klara har du en egen liten hörna på internet där koden din finns, och du har gjort din första ”commit” (så säger utvecklare när de menar att spara arbetet på ett riktigt smart sätt). 
>
> Det här är verkligen ett speciellt ögonblick – du är på väg att officiellt bli en del av den globala utvecklargemenskapen! Jag minns fortfarande spänningen när jag skapade mitt första arkiv och tänkte: ”Wow, jag gör verkligen det här!"

Vi tar oss igenom det här äventyret tillsammans, steg för steg. Ta god tid på dig med varje del – det finns inget pris för att skynda, och jag lovar att varje steg kommer att bli begripligt. Kom ihåg att varje kodningsstjärna du beundrar en gång satt precis där du sitter nu och skulle skapa sitt första arkiv. Hur häftigt är inte det?

> Titta på videon
> 
> [![Video om grunderna i Git och GitHub](https://img.youtube.com/vi/9R31OUPpxU4/0.jpg)](https://www.youtube.com/watch?v=9R31OUPpxU4)

**Nu gör vi det här tillsammans:**

1. **Skapa ditt arkiv på GitHub**. Gå till GitHub.com och leta efter den klargröna **New** knappen (eller **+** tecknet uppe till höger). Klicka på den och välj **New repository**.

   Gör så här:
   1. Ge arkivet ett namn – välj något som känns meningsfullt för dig!
   1. Lägg till en beskrivning om du vill (det hjälper andra att förstå vad projektet handlar om)
   1. Bestäm om du vill att det ska vara offentligt (alla kan se det) eller privat (bara för dig)
   1. Jag rekommenderar att du markerar rutan för att lägga till en README-fil – den fungerar som förstasidan för projektet
   1. Klicka på **Create repository** och fira – du har just skapat ditt första arkiv! 🎉

2. **Gå till projektmappen**. Nu öppnar vi terminalen (oroa dig inte, den är inte så skrämmande som den ser ut!). Vi behöver tala om för datorn var projektfilerna finns. Skriv det här kommandot:

   ```bash
   cd [name of your folder]
   ```

   **Det här är vad vi gör:**
   - Vi säger ungefär: ”Hörru datorn, ta mig till projektmappen”
   - Det här är som att öppna en viss mapp på skrivbordet, men vi gör det med textkommandon
   - Ersätt `[name of your folder]` med det faktiska namnet på projektmappen

3. **Gör mappen till ett Git-arkiv**. Nu händer magin! Skriv:

   ```bash
   git init
   ```

   **Det här hände nyss (riktigt häftigt!):**
   - Git skapade en dold `.git` mapp i projektet – du kan inte se den, men den finns där!
   - Den vanliga mappen är nu ett ”arkiv” som kan hålla reda på varje ändring du gör
   - Tänk på det som att ge mappen superkrafter så att den kommer ihåg allt

4. **Se vad som händer**. Nu ser vi vad Git tycker om projektet:

   ```bash
   git status
   ```

   **Förstå vad Git berättar:**
   
   Du kanske ser något som liknar det här:

   ```output
   Changes not staged for commit:
   (use "git add <file>..." to update what will be committed)
   (use "git restore <file>..." to discard changes in working directory)

        modified:   file.txt
        modified:   file2.txt
   ```

   **Få inte panik! Det här betyder det:**
   - Filer i **rött** är filer som har ändringar men ännu inte är redo att sparas
   - Filer i **grönt** (när du ser dem) är redo att sparas
   - Git hjälper dig genom att tala om exakt vad du kan göra härnäst

   > 💡 **Proffstips**: Kommandot `git status` är din bästa vän! Använd det när du känner dig osäker på vad som händer. Det är som att fråga Git: ”Hörru, hur ligger det till just nu?”

5. **Gör filerna redo att sparas** (det här kallas ”staging”):

   ```bash
   git add .
   ```

   **Det här gjorde vi nyss:**
   - Vi sa till Git: ”Hörru, jag vill ta med ALLA mina filer i nästa sparning”
   - är som att säga ”allt i den här mappen” `.` Nu är filerna ”staged” och redo för nästa steg
   - Nu är filerna ”staged” och redo för nästa steg

   **Vill du vara mer selektiv?** Du kan lägga till bara vissa filer:

   ```bash
   git add [file or folder name]
   ```

   **Varför skulle du vilja göra det här?**
   - Ibland vill du spara relaterade ändringar tillsammans
   - Det hjälper dig att organisera arbetet i logiska delar
   - Det blir lättare att förstå vad som ändrades och när

   **Har du ändrat dig?** Ingen fara! Du kan ta bort filer från staging så här:

   ```bash
   # Unstage everything
   git reset
   
   # Unstage just one file
   git reset [file name]
   ```

   Oroa dig inte – det här raderar inte arbetet ditt, utan tar bara bort filerna från högen ”redo att sparas”.

6. **Spara arbetet permanent** (och gör din första commit!):

   ```bash
   git commit -m "first commit"
   ```

   **🎉 Grattis! Du har just gjort din första commit!**
   
   **Det här hände nyss:**
   - Git tog en ”ögonblicksbild” av alla filer i staging just nu
   - Commit-meddelandet ”first commit” förklarar vad den här sparpunkten handlar om
   - Git gav ögonblicksbilden ett unikt ID så att du alltid kan hitta den senare
   - Du har officiellt börjat hålla reda på projektets historik!

   > 💡 **Framtida commit-meddelanden**: Skriv mer beskrivande meddelanden för dina nästa commits! Skriv till exempel ”Lägg till kontaktformulär på startsidan” eller ”Åtgärda fel i navigeringsmenyn” i stället för ”uppdaterade grejer”. Ditt framtida jag kommer att tacka dig!

7. **Anslut ditt lokala projekt till GitHub**. Just nu finns projektet bara på datorn din. Nu ansluter vi det till GitHub-arkivet så att du kan dela det med hela världen!

   Gå först till GitHub-arkivets sida och kopiera webbadressen. Kom sedan tillbaka hit och skriv:

   ```bash
   git remote add origin https://github.com/username/repository_name.git
   ```
   
   (Ersätt den webbadressen med webbadressen till ditt eget arkiv!)

   **Det här gjorde vi nyss:**
   - Vi skapade en anslutning mellan det lokala projektet och GitHub-arkivet ditt
   - ”Origin” är bara ett smeknamn för ditt GitHub-arkiv – ungefär som att lägga till en kontakt i telefonen
   - Nu vet ditt lokala Git var koden ska skickas när du är redo att dela den

   💡 **Enklare sätt**: Om du har GitHub CLI installerat kan du göra det här med ett enda kommando:
   ```bash
   gh repo create my-repo --public --push --source=.
   ```

8. **Skicka koden till GitHub** (det stora ögonblicket!):

   ```bash
   git push -u origin main
   ```

   **🚀 Nu händer det! Du laddar upp koden till GitHub!**
   
   **Vad händer:**
   - Dina incheckningar skickas från datorn till GitHub
   - Flaggan `-u` skapar en permanent anslutning så att framtida pushar blir enklare
   - ”main” är namnet på din primära gren (ungefär som huvudmappen)
   - Efter det behöver du bara skriva `git push` vid framtida uppladdningar!

   💡 **Snabb anmärkning**: Om din gren heter något annat (som ”master”), använder du det namnet i stället. Du kan kontrollera det med `git branch --show-current`.

9. **Din nya dagliga kodningsrutin** (här blir det beroendeframkallande!):

   Från och med nu, varje gång du gör ändringar i projektet, följer du den här enkla trestegsdansen:

   ```bash
   git add .
   git commit -m "describe what you changed"
   git push
   ```

   **Det här blir din kodningspuls:**
   - Gör några häftiga ändringar i koden ✨
   - Lägg till dem i staging med `git add` (”Hej Git, håll koll på de här ändringarna!")
   - Spara dem med `git commit` och ett beskrivande meddelande (ditt framtida jag kommer att tacka dig!)
   - Dela dem med världen med `git push` 🚀
   - Och så börjar du om – på riktigt, det här blir lika naturligt som att andas!

   Jag älskar det här arbetsflödet eftersom det är som att ha flera sparpunkter i ett tv-spel. Gjorde du en ändring du gillar? Checka in den! Vill du testa något riskabelt? Inga problem – du kan alltid gå tillbaka till din senaste incheckning om det går snett!

   > 💡 **Tips**: Du kan också använda en `.gitignore` fil för att förhindra att filer du inte vill versionshantera dyker upp på GitHub – till exempel en anteckningsfil som ligger i samma mapp men inte hör hemma i ett offentligt arkiv. Du hittar mallar för `.gitignore` filer på [.gitignore-mallar](https://github.com/github/gitignore) eller skapa en med [gitignore.io](https://www.toptal.com/developers/gitignore).

### 🧠 **Första incheckningen i arkivet: Hur kändes det??**

**Ta en stund och fira och reflektera:**
- Hur kändes det att se koden dyka upp på GitHub för första gången?
- Vilket steg kändes mest förvirrande, och vilket var förvånansvärt enkelt?
- Kan du förklara skillnaden mellan `git add`, `git commit`, och `git push` med egna ord?

```mermaid
stateDiagram-v2
    [*] --> LocalFiles: Create project
    LocalFiles --> Staged: git add .
    Staged --> Committed: git commit
    Committed --> GitHub: git push
    GitHub --> [*]: Success! 🎉
    
    note right of Staged
        Files ready to save
    end note
    
    note right of Committed
        Snapshot created
    end note
```

> **Kom ihåg**: Även erfarna utvecklare glömmer ibland de exakta kommandona. Det krävs övning för att få arbetsflödet att sitta i ryggmärgen – du gör det jättebra!

#### Moderna Git-arbetsflöden

Överväg att använda de här moderna metoderna:

- **Conventional Commits**: Använd ett standardiserat format för incheckningsmeddelanden, till exempel `feat:`, `fix:`, `docs:`. Läs mer på [conventionalcommits.org](https://www.conventionalcommits.org/)
- **Atomära incheckningar**: Låt varje incheckning motsvara en enda logisk ändring
- **Frekventa incheckningar**: Checka in ofta med beskrivande meddelanden i stället för att göra stora, sällsynta incheckningar

#### Incheckningsmeddelanden

En bra ämnesrad för en Git-incheckning kompletterar följande mening:
Om den här incheckningen tillämpas kommer den att <your subject line here>

Skriv ämnesraden i imperativ och presens: ”ändra”, inte ”ändrade” eller ”ändrar”. 
Precis som i ämnesraden ska du i brödtexten (valfritt) också använda imperativ och presens. Brödtexten ska förklara motivet till ändringen och jämföra det med det tidigare beteendet. Du förklarar `why`, inte `how`.

✅ Ägna några minuter åt att utforska GitHub. Kan du hitta ett riktigt bra incheckningsmeddelande? Kan du hitta ett riktigt kortfattat? Vilken information tycker du är viktigast och mest användbar att förmedla i ett incheckningsmeddelande?

## Samarbeta med andra (Den roliga delen!)

Håll i hatten, för det är HÄR GitHub blir helt magiskt! 🪄 Du har lärt dig att hantera din egen kod, men nu ska vi gå vidare till min absoluta favoritdel – att samarbeta med fantastiska människor från hela världen.

Föreställ dig det här: du vaknar i morgon och ser att någon i Tokyo har förbättrat koden medan du sov. Sedan rättar någon i Berlin ett fel som du har kämpat med. På eftermiddagen har en utvecklare i São Paulo lagt till en funktion du inte ens hade tänkt på. Det är inte science fiction – det är bara en vanlig tisdag i GitHub-universumet!

Det som verkligen gör mig entusiastisk är att samarbetsfärdigheterna du snart får lära dig är EXAKT samma arbetsflöden som team på Google, Microsoft och dina favoritstartupföretag använder varje dag. Du lär dig inte bara ett häftigt verktyg – du lär dig det hemliga språket som får hela programvaruvärlden att samarbeta. 

Allvarligt talat, när du väl upplever känslan av att någon slår samman din första pull request förstår du varför utvecklare brinner så starkt för öppen källkod. Det är som att vara en del av världens största och mest kreativa grupprojekt!

> Titta på videon
>
> [![Video om grunderna i Git och GitHub](https://img.youtube.com/vi/bFCM-PC3cu8/0.jpg)](https://www.youtube.com/watch?v=bFCM-PC3cu8)

Den främsta anledningen till att lägga saker på GitHub var att göra det möjligt att samarbeta med andra utvecklare.

```mermaid
flowchart LR
    A[🔍 Find Project] --> B[🍴 Fork Repository]
    B --> C[📥 Clone to Local]
    C --> D[🌿 Create Branch]
    D --> E[✏️ Make Changes]
    E --> F[💾 Commit Changes]
    F --> G[📤 Push Branch]
    G --> H[🔄 Create Pull Request]
    H --> I{Maintainer Review}
    I -->|✅ Approved| J[🎉 Merge!]
    I -->|❓ Changes Requested| K[📝 Make Updates]
    K --> F
    J --> L[🧹 Clean Up Branches]
    
    style A fill:#e3f2fd
    style J fill:#e8f5e8
    style L fill:#fff3e0
```

Gå till `Insights > Community` i ditt arkiv för att se hur projektet står sig mot rekommenderade standarder i communityn.

Vill du att arkivet ska se professionellt och välkomnande ut? Gå till arkivet och klicka på `Insights > Community`. Den här praktiska funktionen visar hur projektet står sig mot det som GitHub-communityn anser vara ”god praxis för arkiv”.

> 🎯 **Få projektet att glänsa**: Ett välorganiserat arkiv med bra dokumentation är som en prydlig och välkomnande butik. Det visar att du bryr dig om arbetet och får andra att vilja bidra!

**Det här gör ett arkiv riktigt bra:**

| Vad du bör lägga till | Varför det är viktigt | Vad det gör för dig |
|-------------|-------------------|---------------------|
| **Beskrivning** | Första intrycket spelar roll! | Folk förstår direkt vad projektet gör |
| **README** | Projektets förstasida | Som en trevlig guide för nya besökare |
| **Riktlinjer för bidrag** | Visar att du välkomnar hjälp | Folk vet precis hur de kan hjälpa till |
| **Uppförandekod** | Skapar en välkomnande miljö | Alla känner sig välkomna att delta |
| **Licens** | Juridisk tydlighet | Andra vet hur de får använda koden |
| **Säkerhetspolicy** | Visar att du tar ansvar | Visar på professionella arbetssätt |

> 💡 **Proffstips**: GitHub tillhandahåller mallar för alla dessa filer. När du skapar ett nytt arkiv markerar du rutorna för att automatiskt skapa filerna.

**Moderna GitHub-funktioner att utforska:**

🤖 **Automatisering och CI/CD:**
- **GitHub Actions** för automatiserad testning och driftsättning
- **Dependabot** för automatiska uppdateringar av beroenden

💬 **Community och projekthantering:**
- **GitHub Discussions** för samtal i communityn utöver ärenden
- **GitHub Projects** för projekthantering i Kanban-stil
- **Regler för grenskydd** för att upprätthålla kvalitetsstandarder för kod


Alla de här resurserna underlättar introduktionen av nya teammedlemmar. Nya bidragsgivare tittar ofta på just sådant här innan de ens granskar koden, för att avgöra om projektet är rätt plats att lägga sin tid på.

✅ README-filer tar tid att förbereda, men upptagna underhållare försummar dem ofta. Kan du hitta ett särskilt beskrivande exempel? Obs: det finns några [verktyg som hjälper dig att skapa bra README-filer](https://www.makeareadme.com/) som du kanske vill prova.

### Uppgift: Slå samman kod

Dokumentation för bidrag hjälper människor att bidra till projektet. Den förklarar vilken typ av bidrag du söker och hur processen fungerar. Bidragsgivare behöver genomgå en rad steg för att kunna bidra till ditt arkiv på GitHub:


1. **Skapa en fork av arkivet** Du vill förmodligen att folk ska _skapa en fork av_ projektet. Att skapa en fork innebär att skapa en kopia av arkivet på deras GitHub-profil.
1. **Klona**. Därifrån klonar de projektet till sin lokala dator. 
1. **Skapa en gren**. Be dem skapa en _gren_ för sitt arbete. 
1. **Fokusera ändringen på ett område**. Be bidragsgivarna att fokusera sina bidrag på en sak i taget – då ökar chansen att du kan _slå samman_ deras arbete. Tänk dig att de rättar ett fel, lägger till en ny funktion och uppdaterar flera tester – tänk om du vill, eller bara kan, införa två av de tre ändringarna eller bara en av dem?

✅ Tänk dig en situation där grenar är särskilt viktiga för att skriva och leverera bra kod. Vilka användningsområden kommer du på?

> Kom ihåg: var den förändring du vill se i världen och skapa även grenar för ditt eget arbete. Alla incheckningar du gör hamnar på den gren du för närvarande har ”utcheckad”. Använd `git status` för att se vilken gren det är.

Vi går igenom ett arbetsflöde för bidragsgivare. Anta att bidragsgivaren redan har _skapat en fork_ och _klonat_ arkivet så att det finns ett Git-arkiv redo att arbeta med på den lokala datorn:

1. **Skapa en gren**. Använd kommandot `git branch` för att skapa en gren som innehåller ändringarna de vill bidra med:

   ```bash
   git branch [branch-name]
   ```

   > 💡 **Modernt tillvägagångssätt**: Du kan också skapa den nya grenen och växla till den med ett enda kommando:
   ```bash
   git switch -c [branch-name]
   ```

1. **Växla till arbetsgrenen**. Växla till den angivna grenen och uppdatera arbetskatalogen med `git switch`:

   ```bash
   git switch [branch-name]
   ```

   > 💡 **Modern anmärkning**: `git switch` är den moderna ersättaren för `git checkout` när du byter gren. Det är tydligare och säkrare för nybörjare.

1. **Utför arbetet**. Nu är det dags att lägga till ändringarna. Glöm inte att meddela Git om dem med följande kommandon:

   ```bash
   git add .
   git commit -m "my changes"
   ```

   > ⚠️ **Kvaliteten på incheckningsmeddelanden**: Se till att ge incheckningen ett bra namn, både för din egen skull och för underhållaren av arkivet du bidrar till. Var specifik med vad du ändrade!

1. **Kombinera ditt arbete med grenen `main` grenen**. Någon gång är du klar med arbetet och vill kombinera det med arbetet i `main` grenen. Under tiden kan `main` grenen ha ändrats, så se till att först uppdatera den till den senaste versionen med följande kommandon:

   ```bash
   git switch main
   git pull
   ```

   Nu vill du se till att eventuella _konflikter_, situationer där Git inte enkelt kan _kombinera_ ändringarna uppstår i din arbetsgren. Kör därför följande kommandon:

   ```bash
   git switch [branch_name]
   git merge main
   ```

   Kommandot `git merge main` hämtar alla ändringar från `main` till din gren. Förhoppningsvis kan du fortsätta som vanligt. Om inte visar VS Code var Git har blivit _förvirrat_ så ändrar du de berörda filerna så att de innehåller det mest korrekta innehållet.

   💡 **Modernt alternativ**: Överväg att använda `git rebase` för en renare historik:
   ```bash
   git rebase main
   ```
   Det här spelar upp dina incheckningar ovanpå den senaste versionen av main-grenen och skapar en linjär historik.

1. **Skicka arbetet till GitHub**. Att skicka arbetet till GitHub innebär två saker: att pusha grenen till ditt arkiv och sedan öppna en PR (pull request).

   ```bash
   git push --set-upstream origin [branch-name]
   ```

   Kommandot ovan skapar grenen i ditt forkade arkiv.

### 🤝 **Test av samarbetsfärdigheter: Redo att arbeta med andra??**

**Vi ser hur du känner inför samarbete:**
- Känns det tydligare nu hur forkar och pull requests fungerar?
- Vad är en sak med arbete i grenar som du vill öva mer på?
- Hur bekväm känner du dig med att bidra till någon annans projekt?

```mermaid
mindmap
  root((Git Collaboration))
    Branching
      Feature branches
      Bug fix branches
      Experimental work
    Pull Requests
      Code review
      Discussion
      Testing
    Best Practices
      Clear commit messages
      Small focused changes
      Good documentation
```

> **En självförtroendeboost**: Varenda utvecklare du beundrar var en gång nervös inför sin första pull request. GitHub-communityn är otroligt välkomnande mot nykomlingar!

1. **Öppna en PR**. Därefter vill du öppna en PR. Det gör du genom att gå till det forkade arkivet på GitHub. Där visas en uppmaning om att skapa en ny PR. Klicka på den så kommer du till ett gränssnitt där du kan ändra rubriken på incheckningsmeddelandet och ge det en lämpligare beskrivning. Nu ser underhållaren av arkivet du forkade den här PR:en och _håller tummarna för att_ de uppskattar och _slår samman_ din PR. Nu är du en bidragsgivare, hurra :)

   💡 **Modernt tips**: Du kan också skapa PR:er med GitHub CLI:
   ```bash
   gh pr create --title "Your PR title" --body "Description of changes"
   ```

   🔧 **Bästa praxis för PR:er**:
   - Länka till relaterade ärenden med nyckelord som ”Fixes #123” #123"
   - Lägg till skärmbilder för ändringar i gränssnittet
   - Be specifika granskare om en granskning
   - Använd utkast till PR:er för arbete som pågår
   - Se till att alla CI-kontroller godkänns innan du begär granskning

1. **Rensa upp**. Det anses vara god praxis att _städa upp_ när du har slagit ihop en PR. Du bör städa upp både din lokala gren och grenen du skickade till GitHub. Först tar vi bort den lokalt med följande kommando: 

   ```bash
   git branch -d [branch-name]
   ```

   Gå sedan till GitHub-sidan för det forknade kodförrådet och ta bort fjärrgrenen du just skickade dit.

`Pull request` verkar vara ett fånigt uttryck, eftersom du egentligen vill skicka dina ändringar till projektet. Men projektets ansvariga (projektägaren) eller kärnteamet behöver granska dina ändringar innan de slås ihop med projektets ”main”-gren, så du ber egentligen en ansvarig att besluta om ändringen.  

En pull request är platsen där man jämför och diskuterar skillnaderna som införts i en gren, med granskningar, kommentarer, integrerade tester med mera. En bra pull request följer ungefär samma regler som ett commit-meddelande. Du kan lägga till en hänvisning till ett ärende i ärendehanteraren, till exempel om ditt arbete åtgärdar ett ärende. Det gör du med `#` följt av ärendenumret. Till exempel `#97`.

🤞Håller tummarna för att alla kontroller går igenom och att projektägaren(kan) slå ihop dina ändringar med projektet🤞

Uppdatera din aktuella lokala arbetsgren med alla nya incheckningar från motsvarande fjärrgren på GitHub:

`git pull`

## Bidra till öppen källkod (Din chans att göra skillnad!)

Är du redo för något som kommer att fullständigt häpna dig? 🤯 Låt oss prata om att bidra till projekt med öppen källkod – jag får gåshud bara av att tänka på att få dela det här med dig!

Det här är din chans att bli en del av något verkligt extraordinärt. Föreställ dig att förbättra verktygen som miljontals utvecklare använder varje dag, eller att åtgärda ett fel i en app som dina vänner älskar. Det är inte bara en dröm – det är precis vad bidrag till öppen källkod handlar om!

Här är vad som får mig att rysa varje gång jag tänker på det: varje verktyg du har lärt dig med – din kodredigerare, ramverken vi ska utforska, till och med webbläsaren du läser det här i – började med att någon precis som du gjorde sitt allra första bidrag. Den briljanta utvecklaren som skapade ditt favoritillägg till VS Code? Hen var en gång nybörjare och klickade på ”create pull request” med skakande händer, precis som du snart ska göra.

Och här är det allra finaste: gemenskapen kring öppen källkod är som internets största gruppkram. De flesta projekt letar aktivt efter nykomlingar och märker ärenden med ”good first issue” särskilt för personer som du! Projektansvariga blir verkligen glada när de ser nya bidragsgivare, eftersom de minns sina egna första steg.

```mermaid
flowchart TD
    A[🔍 Explore GitHub] --> B[🏷️ Find "good first issue"]
    B --> C[📖 Read Contributing Guidelines]
    C --> D[🍴 Fork Repository]
    D --> E[💻 Set Up Local Environment]
    E --> F[🌿 Create Feature Branch]
    F --> G[✨ Make Your Contribution]
    G --> H[🧪 Test Your Changes]
    H --> I[📝 Write Clear Commit]
    I --> J[📤 Push & Create PR]
    J --> K[💬 Engage with Feedback]
    K --> L[🎉 Merged! You're a Contributor!]
    L --> M[🌟 Find Next Issue]
    
    style A fill:#e1f5fe
    style L fill:#c8e6c9
    style M fill:#fff59d
```

Du lär dig inte bara att koda här – du förbereder dig på att gå med i en global gemenskap av skapare som vaknar varje dag och tänker ”Hur kan vi göra den digitala världen lite bättre?” Välkommen in i gänget! 🌟

Först letar vi upp ett kodförråd (eller **repo**) på GitHub som intresserar dig och som du vill bidra med en ändring till. Du behöver kopiera innehållet till din dator.

✅ Ett bra sätt att hitta nybörjarvänliga kodförråd är att [söka efter taggen ”good-first-issue”](https://github.blog/2020-01-22-browse-good-first-issues-to-start-contributing-to-open-source/).

![Kopiera ett kodförråd lokalt](../../../../translated_images/sv/clone_repo.5085c48d666ead57.webp)

Det finns flera sätt att kopiera kod. Ett sätt är att klona innehållet i kodförrådet med HTTPS, SSH eller GitHub CLI (kommandoradsgränssnitt). 

Öppna terminalen och klona kodförrådet så här:
```bash
# Using HTTPS
git clone https://github.com/ProjectURL

# Using SSH (requires SSH key setup)
git clone git@github.com:username/repository.git

# Using GitHub CLI
gh repo clone username/repository
```

Gå till rätt mapp för att arbeta med projektet:
`cd ProjectURL`

Du kan också öppna hela projektet med:
- **[GitHub Codespaces](https://github.com/features/codespaces)** – GitHubs molnbaserade utvecklingsmiljö med VS Code i webbläsaren
- **[GitHub Desktop](https://desktop.github.com/)** – Ett grafiskt gränssnitt för Git-åtgärder  
- **[GitHub.dev](https://github.dev)** – Tryck på `.` -tangenten i valfritt GitHub-kodförråd för att öppna VS Code i webbläsaren
- **VS Code** med tillägget GitHub Pull Requests

Slutligen kan du hämta koden i en zippad mapp. 

### Några fler intressanta saker om GitHub

Du kan stjärnmärka, bevaka och/eller forka alla offentliga kodförråd på GitHub. Du hittar dina stjärnmärkta kodförråd i rullgardinsmenyn uppe till höger. Det är som att bokmärka, fast för kod. 

Projekt har en ärendehanterare, oftast på GitHub under fliken ”Issues” om inget annat anges, där man diskuterar frågor som rör projektet. Under fliken Pull Requests diskuterar och granskar man ändringar som håller på att tas fram.

Projekt kan också ha diskussioner i forum, e-postlistor eller chattkanaler som Slack, Discord eller IRC.

🔧 **Moderna GitHub-funktioner**:
- **GitHub Discussions** – Inbyggt forum för samtal i gemenskapen
- **GitHub Sponsors** – Stöd projektansvariga ekonomiskt  
- **Fliken Security** – Sårbarhetsrapporter och säkerhetsråd
- **Fliken Actions** – Se automatiserade arbetsflöden och CI//CD-pipelines
- **Fliken Insights** – Statistik om bidragsgivare, incheckningar och projektets hälsa
- **Fliken Projects** – GitHubs inbyggda verktyg för projekthantering

✅ Ta en titt runt i ditt nya GitHub-kodförråd och prova några saker, som att redigera inställningarna, lägga till information i kodförrådet och skapa ett projekt (som en Kanban-tavla), samt konfigurera GitHub Actions för automatisering. Det finns mycket du kan göra!

---

## 🚀 Utmaning 

Då var det dags att sätta dina skinande nya GitHub-superkrafter på prov! 🚀 Här kommer en utmaning som får allt att falla på plats på det mest tillfredsställande sättet:

Ta med en vän (eller den där familjemedlemmen som alltid frågar vad du gör med allt det här ”datorgrejsimojset”) och ge er ut på ett gemensamt kodäventyr! Det är här den verkliga magin uppstår – skapa ett projekt, låt vännen forka det, skapa några grenar och slå ihop ändringar som de proffs ni håller på att bli.

Jag ska inte ljuga – ni kommer förmodligen att skratta någon gång (särskilt när ni båda försöker ändra samma rad), kanske klia er i huvudet i förvirring, men ni kommer definitivt att få uppleva de där fantastiska ”aha!”-ögonblicken som gör allt lärande värt besväret. Dessutom är det något särskilt med att dela sin första lyckade sammanslagning med någon annan – det känns som ett litet firande av hur långt ni har kommit!

Har du ingen kodningskompis än? Det är ingen fara alls! GitHub-gemenskapen är full av otroligt välkomnande människor som minns hur det var att vara ny. Leta efter kodförråd med etiketten ”good first issue” – det är i princip deras sätt att säga ”Hej nybörjare, kom och lär er tillsammans med oss!” Hur fantastiskt är inte det?

## Kunskapsfrågor efter lektionen
[Kunskapsfrågor efter lektionen](https://ff-quizzes.netlify.app/web/quiz/4)

## Repetition och fortsatt lärande

Puh! 🎉 Se på dig – du har just bemästrat grunderna i GitHub som en riktig mästare! Om det känns som att huvudet är lite fullt just nu är det helt normalt och faktiskt ett gott tecken. Du har precis lärt dig verktyg som det tog mig flera veckor att känna mig bekväm med när jag började.

Git och GitHub är otroligt kraftfulla (alltså, verkligen kraftfulla), och alla utvecklare jag känner – även de som verkar vara trollkarlar nu – behövde öva och famla sig fram ett tag innan allt föll på plats. Att du har tagit dig igenom den här lektionen betyder att du redan är på väg att bemästra några av de viktigaste verktygen i en utvecklares verktygslåda.

Här är några fantastiska resurser som hjälper dig att öva och bli ännu bättre:

- [Guide till att bidra till programvara med öppen källkod](https://opensource.guide/how-to-contribute/#how-to-submit-a-contribution) – Din vägkarta till att göra skillnad
- [Fusklapp för Git](https://training.github.com/downloads/github-git-cheat-sheet/) – Ha den nära till hands som snabb referens!

Och kom ihåg: övning ger framsteg, inte perfektion! Ju mer du använder Git och GitHub, desto naturligare känns det. GitHub har skapat några fantastiska interaktiva kurser där du kan öva i en trygg miljö:

- [Introduktion till GitHub](https://github.com/skills/introduction-to-github)
- [Kommunicera med Markdown](https://github.com/skills/communicate-using-markdown)  
- [GitHub Pages](https://github.com/skills/github-pages)
- [Hantera sammanslagningskonflikter](https://github.com/skills/resolve-merge-conflicts)

**Känner du dig äventyrslysten? Kolla in de här moderna verktygen:**
- [Dokumentation för GitHub CLI](https://cli.github.com/manual/) – För dig som vill känna dig som en trollkarl på kommandoraden
- [Dokumentation för GitHub Codespaces](https://docs.github.com/en/codespaces) – Koda i molnet!
- [Dokumentation för GitHub Actions](https://docs.github.com/en/actions) – Automatisera allt
- [Bästa praxis för Git](https://www.atlassian.com/git/tutorials/comparing-workflows) – Ta ditt arbetsflöde till nästa nivå 

## GitHub Copilot Agent-utmaning 🚀

Använd Agent-läget för att slutföra följande utmaning:

**Beskrivning:** Skapa ett gemensamt webbutvecklingsprojekt som visar hela GitHub-arbetsflödet du har lärt dig i den här lektionen. Utmaningen hjälper dig att öva på att skapa kodförråd, använda samarbetsfunktioner och arbeta med moderna Git-arbetsflöden i ett verklighetsnära scenario.

**Prompt:** Skapa ett nytt offentligt GitHub-kodförråd för ett enkelt projekt med namnet ”Web Development Resources”. Kodförrådet ska innehålla en välstrukturerad README.md-fil med användbara verktyg och resurser för webbutveckling, ordnade efter kategori (HTML, CSS, JavaScript osv.). Konfigurera kodförrådet enligt god praxis för gemenskapen, med en licens, riktlinjer för bidrag och en uppförandekod. Skapa minst två funktionsgrenar: en för att lägga till CSS-resurser och en annan för JavaScript-resurser. Gör incheckningar i varje gren med beskrivande incheckningsmeddelanden och skapa sedan pull requests för att slå ihop ändringarna med main. Aktivera GitHub-funktioner som Issues och Discussions och konfigurera ett grundläggande GitHub Actions-arbetsflöde för automatiska kontroller.

## Uppgift 

Ditt uppdrag, om du väljer att anta det: Slutför kursen [Introduktion till GitHub](https://github.com/skills/introduction-to-github) på GitHub Skills. Med den här interaktiva kursen får du öva på allt du har lärt dig i en trygg, vägledd miljö. Dessutom får du en häftig medalj när du är klar! 🏅

**Redo för fler utmaningar?**
- Konfigurera SSH-autentisering för ditt GitHub-konto (inga fler lösenord!)
- Prova att använda GitHub CLI för dina dagliga Git-åtgärder
- Skapa ett kodförråd med ett GitHub Actions-arbetsflöde
- Utforska GitHub Codespaces genom att öppna just det här kodförrådet i en molnbaserad redigerare

---

## 🚀 Din tidslinje mot att bemästra GitHub

### ⚡ **Vad du kan göra under de kommande 5 minuterna**
- [ ] Stjärnmärk det här kodförrådet och tre andra projekt som intresserar dig
- [ ] Aktivera tvåfaktorsautentisering för ditt GitHub-konto
- [ ] Skapa en enkel README-fil för ditt första kodförråd
- [ ] Följ fem utvecklare vars arbete inspirerar dig

### 🎯 **Vad du kan åstadkomma under den här timmen**
- [ ] Gör kunskapsfrågorna efter lektionen och reflektera över din GitHub-resa
- [ ] Konfigurera SSH-nycklar för lösenordsfri autentisering på GitHub
- [ ] Gör din första meningsfulla incheckning med ett bra incheckningsmeddelande
- [ ] Utforska GitHubs flik ”Explore” för att upptäcka trendande projekt
- [ ] Öva på att forka ett kodförråd och göra en liten ändring

### 📅 **Ditt veckolånga GitHub-äventyr**
- [ ] Slutför GitHub Skills-kurserna (Introduktion till GitHub, Markdown)
- [ ] Gör din första pull request till ett projekt med öppen källkod
- [ ] Skapa en GitHub Pages-webbplats för att visa upp ditt arbete
- [ ] Delta i GitHub Discussions om projekt som intresserar dig
- [ ] Skapa ett kodförråd enligt god praxis för gemenskapen (README, licens osv.)
- [ ] Prova GitHub Codespaces för molnbaserad utveckling

### 🌟 **Din utveckling under en månad**
- [ ] Bidra till tre olika projekt med öppen källkod
- [ ] Var mentor åt någon som är ny på GitHub (för det vidare!)
- [ ] Konfigurera automatiserade arbetsflöden med GitHub Actions
- [ ] Bygg en portfolio som visar upp dina bidrag på GitHub
- [ ] Delta i Hacktoberfest eller liknande gemenskapsevenemang
- [ ] Bli ansvarig för ett eget projekt som andra bidrar till

### 🎓 **Avstämning: hur väl du behärskar GitHub**

**Fira hur långt du har kommit:**
- Vad tycker du bäst om med att använda GitHub?
- Vilken samarbetsfunktion ser du mest fram emot att använda?
- Hur säker känner du dig på att bidra till öppen källkod nu?
- Vilket projekt vill du bidra till först?

```mermaid
journey
    title Your GitHub Confidence Journey
    section Today
      Nervous: 3: You
      Curious: 4: You
      Excited: 5: You
    section This Week
      Practicing: 4: You
      Contributing: 5: You
      Connecting: 5: You
    section Next Month
      Collaborating: 5: You
      Leading: 5: You
      Inspiring Others: 5: You
```

> 🌍 **Välkommen till den globala utvecklargemenskapen!** Nu har du verktygen för att samarbeta med miljontals utvecklare världen över. Ditt första bidrag kan verka litet, men kom ihåg – varje stort projekt med öppen källkod började med att någon gjorde sin allra första incheckning. Frågan är inte om du kommer att göra skillnad, utan vilket fantastiskt projekt som först kommer att dra nytta av ditt unika perspektiv! 🚀

Kom ihåg: alla experter har en gång varit nybörjare. Du klarar det här! 💪

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->