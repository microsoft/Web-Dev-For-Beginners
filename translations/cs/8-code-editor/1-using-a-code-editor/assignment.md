# Vytvořte webový životopis pomocí VSCode.dev

Zlepšete své kariérní vyhlídky vytvořením profesionálního webového životopisu, který představí vaše dovednosti a zkušenosti v interaktivní a moderní podobě. Místo tradičních souborů PDF můžete personalistům nabídnout elegantní responzivní web, který ukáže vaši kvalifikaci i schopnosti v oblasti vývoje webu.

V tomto praktickém úkolu využijete všechny své dovednosti ve VSCode.dev a zároveň vytvoříte něco skutečně užitečného pro svou kariéru. Vyzkoušíte si celý postup vývoje webu od vytvoření repozitáře až po nasazení, a to vše v prohlížeči.

Po dokončení projektu budete mít profesionální online prezentaci, kterou můžete snadno sdílet s potenciálními zaměstnavateli, aktualizovat podle rozvoje svých dovedností a přizpůsobit své osobní značce. Jde o praktický projekt, který prokazuje dovednosti ve vývoji webu využitelné v praxi.

## Výukové cíle

Po dokončení tohoto úkolu budete umět:

- **Vytvořit** a spravovat kompletní projekt vývoje webu pomocí VSCode.dev
- **Strukturovat** profesionální web pomocí sémantických prvků HTML
- **Stylovat** responzivní rozvržení pomocí moderních technik CSS
- **Implementovat** interaktivní funkce pomocí základních webových technologií
- **Nasadit** funkční web dostupný prostřednictvím sdílené adresy URL
- **Uplatňovat** osvědčené postupy správy verzí v celém procesu vývoje

## Předpoklady

Než začnete s tímto úkolem, ujistěte se, že máte:

- Účet na GitHubu (v případě potřeby si ho vytvořte na [github.com](https://github.com/) pro pokračování)
- Absolvovanou lekci VSCode.dev zaměřenou na orientaci v rozhraní a základní operace
- Základní znalost struktury HTML a principů stylování pomocí CSS

## Nastavení projektu a vytvoření repozitáře

Začněme vytvořením základů projektu. Tento postup odpovídá skutečnému vývoji, při kterém projekty začínají správnou inicializací repozitáře a plánováním struktury.

### Krok 1: Vytvořte repozitář na GitHubu

Samostatný repozitář zajistí, že váš projekt bude od začátku správně uspořádaný a spravovaný pomocí verzovacího systému.

1. **Přejděte** na [GitHub.com](https://github.com) a přihlaste se ke svému účtu
2. **Klikněte** na zelené tlačítko „New“ nebo ikonu „+“ v pravém horním rohu
3. **Pojmenujte** svůj repozitář `my-resume` (nebo zvolte osobnější název, například `john-smith-resume`)
4. **Přidejte** stručný popis: „Profesionální webový životopis vytvořený pomocí HTML a CSS“
5. **Vyberte** „Public“, aby byl váš životopis přístupný potenciálním zaměstnavatelům
6. **Zaškrtněte** „Add a README file“ pro vytvoření úvodního popisu projektu
7. **Klikněte** na „Create repository“ pro dokončení nastavení

> 💡 **Tip pro pojmenování repozitáře**: Používejte popisné a profesionální názvy, které jasně vyjadřují účel projektu. To pomůže při sdílení se zaměstnavateli nebo při hodnocení portfolia.

### Krok 2: Vytvořte počáteční strukturu projektu

Protože VSCode.dev potřebuje k otevření repozitáře alespoň jeden soubor, vytvoříme hlavní soubor HTML přímo na GitHubu a poté přejdeme do webového editoru.

1. **Klikněte** na odkaz „creating a new file“ ve svém novém repozitáři
2. **Zadejte** `index.html` jako název souboru
3. **Přidejte** tuto počáteční strukturu HTML:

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

4. **Napište** zprávu commitu: „Přidat počáteční strukturu HTML“
5. **Klikněte** na „Commit new file“ pro uložení změn

![Vytvoření počátečního souboru na GitHubu](../../../../translated_images/cs/new-file-github.com.c886796d800e8056.webp)

**Co toto počáteční nastavení zajišťuje:**
- **Vytváří** správnou strukturu dokumentu HTML5 se sémantickými prvky
- **Obsahuje** meta tag viewport pro podporu responzivního designu
- **Nastavuje** popisný název stránky zobrazovaný na kartách prohlížeče
- **Vytváří** základ pro profesionální uspořádání obsahu


## Práce ve VSCode.dev

Nyní, když máte základ repozitáře připravený, přejděte k hlavní vývojové práci ve VSCode.dev. Tento webový editor poskytuje všechny nástroje potřebné pro profesionální vývoj webu.

### Krok 3: Otevřete projekt ve VSCode.dev

1. **Přejděte** na [vscode.dev](https://vscode.dev) na nové kartě prohlížeče
2. **Klikněte** na „Open Remote Repository“ na úvodní obrazovce
3. **Zkopírujte** adresu URL svého repozitáře z GitHubu a vložte ji do vstupního pole

   Formát: `https://github.com/your-username/my-resume`
   
   *Nahraďte `your-username` svým skutečným uživatelským jménem na GitHubu*

4. **Stiskněte** Enter pro načtení projektu

✅ **Známka úspěchu**: V postranním panelu Explorer byste měli vidět soubory svého projektu a `index.html` by měl být dostupný k úpravám v hlavní oblasti editoru.

![Projekt načtený ve VSCode.dev](../../../../translated_images/cs/project-on-vscode.dev.e79815a9a95ee7fe.webp)

**Co uvidíte v rozhraní:**
- **Postranní panel Explorer**: **Zobrazuje** soubory a strukturu složek vašeho repozitáře
- **Oblast editoru**: **Zobrazuje** obsah vybraných souborů k úpravám
- **Panel aktivit**: **Poskytuje** přístup k funkcím, jako jsou Source Control a Extensions
- **Stavový řádek**: **Ukazuje** stav připojení a informace o aktuální větvi

### Krok 4: Vytvořte obsah životopisu

Nahraďte zástupný obsah v souboru `index.html` úplnou strukturou životopisu. Tento kód HTML poskytuje základ pro profesionální prezentaci vaší kvalifikace.

<details>
<summary><b>Úplná struktura životopisu v HTML</b></summary>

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

**Pokyny k přizpůsobení:**
- **Nahraďte** veškerý zástupný text svými skutečnými údaji
- **Upravte** sekce podle úrovně svých zkušeností a kariérního zaměření
- **Přidejte** nebo odeberte sekce podle potřeby (např. certifikace, dobrovolnická činnost, jazyky)
- **Vložte** odkazy na své skutečné profily a projekty

### Krok 5: Vytvořte podpůrné soubory

Profesionální weby vyžadují uspořádanou strukturu souborů. Vytvořte stylový soubor CSS a konfigurační soubory potřebné pro kompletní projekt.

1. **Najeďte kurzorem** na název složky projektu v postranním panelu Explorer
2. **Klikněte** na ikonu „New File“ (📄+) která se zobrazí
3. **Vytvořte** postupně tyto soubory:
   - `style.css` (pro styly a rozvržení)
   - `codeswing.json` (pro konfiguraci rozšíření náhledu)

**Vytvoření souboru CSS (`style.css`):**

<details>
<summary><b>Profesionální styly CSS</b></summary>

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

**Vytvoření konfiguračního souboru (`codeswing.json`):**

```json
{
    "scripts": [],
    "styles": []
}
```

**Přehled funkcí CSS:**
- **Využívá** CSS Grid pro responzivní a profesionální strukturu rozvržení
- **Implementuje** moderní barevná schémata se záhlavími s barevnými přechody
- **Obsahuje** efekty při najetí myší a plynulé přechody pro interaktivitu
- **Poskytuje** responzivní design fungující na zařízeních všech velikostí
- **Přidává** styly vhodné pro tisk a vytváření PDF


### Krok 6: Nainstalujte a nakonfigurujte rozšíření

Rozšíření zlepšují vývoj tím, že poskytují živý náhled a nástroje pro efektivnější práci. Rozšíření CodeSwing je obzvláště užitečné pro projekty vývoje webu.

**Instalace rozšíření CodeSwing:**

1. **Klikněte** na ikonu Extensions (🧩) v panelu aktivit
2. **Vyhledejte** „CodeSwing“ ve vyhledávacím poli tržiště
3. **Vyberte** rozšíření CodeSwing z výsledků vyhledávání
4. **Klikněte** na modré tlačítko „Install“

![Instalace rozšíření CodeSwing](../../../../8-code-editor/images/install-extension.gif)

**Co CodeSwing poskytuje:**
- **Umožňuje** živý náhled webu během úprav
- **Zobrazuje** změny v reálném čase bez ručního obnovení
- **Podporuje** více typů souborů včetně HTML, CSS a JavaScript
- **Poskytuje** prostředí podobné integrovanému vývojovému prostředí

**Okamžitý výsledek po instalaci:**
Po instalaci CodeSwing se v editoru zobrazí živý náhled vašeho webového životopisu. Díky tomu přesně uvidíte, jak web vypadá při provádění změn.

![Rozšíření CodeSwing zobrazující živý náhled](../../../../translated_images/cs/after-codeswing-extension-pb.0ebddddcf73b5509.webp)

**Přehled rozšířeného rozhraní:**
- **Rozdělené zobrazení**: **Zobrazuje** kód na jedné straně a živý náhled na druhé
- **Aktualizace v reálném čase**: **Zobrazuje** změny okamžitě při psaní
- **Interaktivní náhled**: **Umožňuje** testovat odkazy a interakce
- **Simulace mobilních zařízení**: **Poskytuje** možnosti testování responzivního designu

### Krok 7: Správa verzí a publikování

Nyní, když je váš webový životopis hotový, použijte Git k uložení své práce a jejímu zpřístupnění online.

**Vytvoření commitu se změnami:**

1. **Klikněte** na ikonu Source Control (🌿) v panelu aktivit
2. **Zkontrolujte** všechny soubory, které jste vytvořili a upravili, v sekci „Changes“
3. **Připravte** změny k commitu kliknutím na ikonu „+“ vedle každého souboru
4. **Napište** výstižnou zprávu commitu, například:
   - „Přidat kompletní webový životopis s responzivním designem“
   - „Implementovat profesionální styly a strukturu obsahu“
5. **Klikněte** na zaškrtávací značku (✓) pro vytvoření commitu a odeslání změn

**Příklady výstižných zpráv commitů:**
- „Přidat profesionální obsah a styly životopisu“
- „Implementovat responzivní design pro mobilní zařízení“
- „Aktualizovat kontaktní údaje a odkazy na projekty“

> 💡 **Profesionální tip**: Dobré zprávy commitů pomáhají sledovat vývoj projektu a prokazují pozornost k detailům, kterou zaměstnavatelé oceňují.

**Přístup k publikovanému webu:**
Po vytvoření commitu se můžete vrátit do svého repozitáře na GitHubu pomocí hamburgerové nabídky (☰) v levém horním rohu. Váš webový životopis je nyní pod správou verzí a připraven k nasazení nebo sdílení.

## Výsledky a další kroky

**Gratulujeme! 🎉** Úspěšně jste vytvořili profesionální webový životopis pomocí VSCode.dev. Váš projekt prokazuje:
**Prokázané technické dovednosti:**
- **Správa repozitáře**: Vytvoření a uspořádání kompletní struktury projektu
- **Vývoj webu**: Vytvoření responzivního webu pomocí moderních HTML5 a CSS3
- **Správa verzí**: Použití správného pracovního postupu v Gitu s výstižnými commity
- **Znalost nástrojů**: Efektivní využití rozhraní a systému rozšíření VSCode.dev

**Dosažené profesní výsledky:**
- **Online prezentace**: Sdílitelná adresa URL představující vaši kvalifikaci
- **Moderní formát**: Interaktivní alternativa k tradičním životopisům v PDF
- **Prokazatelné dovednosti**: Konkrétní důkaz vašich schopností ve vývoji webu
- **Snadné aktualizace**: Základ, který můžete průběžně vylepšovat a přizpůsobovat

### Možnosti nasazení

Chcete-li svůj životopis zpřístupnit zaměstnavatelům, zvažte tyto možnosti hostování:

**GitHub Pages (Doporučeno):**
1. Přejděte do nastavení svého repozitáře na GitHubu
2. Přejděte dolů do sekce „Pages“
3. Vyberte „Deploy from a branch“ a zvolte „main“
4. Váš web bude dostupný na adrese `https://your-username.github.io/my-resume`

**Alternativní platformy:**
- **Netlify**: Automatické nasazení s vlastními doménami
- **Vercel**: Rychlé nasazení s moderními hostingovými funkcemi
- **GitHub Codespaces**: Vývojové prostředí s integrovaným náhledem

### Návrhy na vylepšení

Pokračujte v rozvíjení svých dovedností přidáním těchto funkcí:

**Technická vylepšení:**
- **Interaktivita pomocí JavaScriptu**: Přidejte plynulé posouvání nebo interaktivní prvky
- **Přepínač tmavého režimu**: Implementujte přepínání motivu podle preference uživatele
- **Kontaktní formulář**: Umožněte potenciálním zaměstnavatelům přímou komunikaci
- **Optimalizace SEO**: Přidejte meta tagy a strukturovaná data pro lepší viditelnost ve vyhledávání

**Vylepšení obsahu:**
- **Portfolio projektů**: Přidejte odkazy na repozitáře GitHub a živé ukázky
- **Vizualizace dovedností**: Vytvořte ukazatele pokroku nebo systémy hodnocení dovedností
- **Sekce referencí**: Přidejte doporučení od kolegů nebo lektorů
- **Integrace blogu**: Přidejte sekci blogu, která představí váš vzdělávací pokrok

## Výzva pro agenta GitHub Copilot 🚀

Pomocí režimu Agent splňte následující výzvu:

**Popis:** Vylepšete svůj webový životopis pokročilými funkcemi, které prokazují profesionální schopnosti ve vývoji webu a znalost moderních principů designu.

**Zadání:** Na základě svého stávajícího webového životopisu implementujte tyto pokročilé funkce:
1. Přidejte přepínač tmavého/světlého motivu s plynulými přechody
2. Vytvořte interaktivní sekci dovedností s animovanými ukazateli pokroku
3. Implementujte kontaktní formulář s ověřováním údajů
4. Přidejte sekci portfolia projektů s efekty při najetí myší a modálními okny
5. Přidejte sekci blogu s alespoň 3 ukázkovými příspěvky o svém vzdělávacím pokroku
6. Optimalizujte web pro SEO pomocí správných meta tagů, strukturovaných dat a zlepšení výkonu
7. Nasaďte vylepšený web pomocí GitHub Pages nebo Netlify
8. Zdokumentujte všechny nové funkce v souboru README.md včetně snímků obrazovky

Váš vylepšený web by měl prokazovat zvládnutí moderních postupů vývoje webu, včetně responzivního designu, interaktivity pomocí JavaScriptu a profesionálních postupů nasazení.

## Rozšíření výzvy

Jste připraveni posunout své dovednosti dál? Vyzkoušejte tyto pokročilé výzvy:

**📱 Přepracování s prioritou mobilních zařízení:** Kompletně přepracujte web s přístupem mobile-first pomocí CSS Grid a Flexbox

**🔍 Optimalizace SEO:** Implementujte komplexní SEO včetně meta tagů, strukturovaných dat a optimalizace výkonu

**🌐 Podpora více jazyků:** Přidejte funkce internacionalizace pro podporu více jazyků

**📊 Integrace analytiky:** Přidejte Google Analytics pro sledování zapojení návštěvníků a optimalizaci obsahu

**🚀 Optimalizace výkonu:** Dosáhněte perfektního skóre Lighthouse ve všech kategoriích

## Opakování a samostudium

Rozšiřte své znalosti pomocí těchto zdrojů:

**Pokročilé funkce VSCode.dev:**
- [Dokumentace VSCode.dev](https://code.visualstudio.com/docs/editor/vscode-web?WT.mc_id=academic-0000-alfredodeza) - Kompletní průvodce úpravami ve webovém prostředí
- [GitHub Codespaces](https://docs.github.com/en/codespaces) - Cloudová vývojová prostředí

**Osvědčené postupy vývoje webu:**
- **Responzivní design**: Prostudujte CSS Grid a Flexbox pro moderní rozvržení
- **Přístupnost**: Seznamte se s pokyny WCAG pro inkluzivní webový design
- **Výkon**: Prozkoumejte optimalizační nástroje, jako je Lighthouse
- **SEO**: Pochopte základy optimalizace pro vyhledávače

**Profesní rozvoj:**
- **Budování portfolia**: Vytvářejte další projekty, které předvedou rozmanité dovednosti
- **Open source**: Přispívejte do stávajících projektů a získejte zkušenosti se spoluprací
- **Navazování kontaktů**: Sdílejte svůj webový životopis v komunitách vývojářů a získejte zpětnou vazbu
- **Průběžné vzdělávání**: Sledujte aktuální trendy a technologie ve vývoji webu

---

**Další kroky:** Podělte se o svůj webový životopis s přáteli, rodinou nebo mentory a požádejte je o zpětnou vazbu. Využijte jejich návrhy k postupnému vylepšování návrhu. Pamatujte, že tento projekt není jen životopis – je to ukázka vašeho růstu jako webového vývojáře!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->