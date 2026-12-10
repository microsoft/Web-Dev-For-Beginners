# Uppgift: refaktorering av CSS

## Mål

Omvandla ditt terrarieprojekt så att det använder moderna CSS-layouttekniker! Refaktorera den nuvarande metoden med absolut positionering för att använda **Flexbox** eller **CSS Grid** för en mer underhållbar och responsiv design. I den här uppgiften får du tillämpa moderna CSS-standarder och samtidigt bevara terrariets visuella utseende.

Att förstå när och hur olika layoutmetoder ska användas är en viktig färdighet inom modern webbutveckling. Den här övningen knyter samman traditionella positioneringstekniker med moderna CSS-layoutsystem.

## Instruktioner

### Fas 1: Analys och planering
1. **Granska den nuvarande koden för ditt terrarium** - Identifiera vilka element som använder absolut positionering
2. **Välj layoutmetod** - Bestäm om Flexbox eller CSS Grid passar dina designmål bäst
3. **Skissa upp den nya layoutstrukturen** - Planera hur behållare och växtelement ska organiseras

### Fas 2: Implementering
1. **Skapa en ny version** av terrarieprojektet i en separat mapp
2. **Uppdatera HTML-strukturen** efter behov för att stödja den valda layoutmetoden
3. **Refaktorera CSS-koden** så att den använder Flexbox eller CSS Grid i stället för absolut positionering
4. **Behåll det visuella uttrycket** - Se till att växterna och terrarieburken visas på samma positioner
5. **Implementera responsiv anpassning** - Layouten ska anpassas smidigt till olika skärmstorlekar

### Fas 3: Testning och dokumentation
1. **Testa i flera webbläsare** - Kontrollera att designen fungerar i Chrome, Firefox, Edge och Safari
2. **Responsiv testning** - Kontrollera layouten på mobil-, surfplatte- och datorskärmar
3. **Dokumentation** - Lägg till kommentarer i CSS-koden som förklarar dina layoutval
4. **Skärmbilder** - Ta skärmbilder av terrariet i olika webbläsare och på olika skärmstorlekar

## Tekniska krav

### Layoutimplementering
- **Välj EN**: Implementera antingen Flexbox ELLER CSS Grid (inte båda för samma element)
- **Responsiv design**: Använd relativa enheter (`rem`, `em`, `%`, `vw`, `vh`) i stället för fasta pixlar
- **Tillgänglighet**: Behåll en korrekt semantisk HTML-struktur och alternativtext
- **Kodkvalitet**: Använd konsekventa namnkonventioner och organisera CSS-koden på ett logiskt sätt

### Moderna CSS-funktioner som ska ingå
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### Krav på webbläsarstöd
- **Chrome/Edge**: De 2 senaste versionerna
- **Firefox**: De 2 senaste versionerna  
- **Safari**: De 2 senaste versionerna
- **Mobila webbläsare**: iOS Safari, Chrome Mobile

## Inlämningsmaterial

1. **Uppdaterad HTML-fil** med förbättrad semantisk struktur
2. **Refaktorerad CSS-fil** som använder moderna layouttekniker
3. **Samling med skärmbilder** som visar kompatibilitet mellan webbläsare:
   - Datorvy (1920x1080)
   - Surfplattevy (768x1024) 
   - Mobilvy (375x667)
   - Minst 2 olika webbläsare
4. **Filen README.md** med dokumentation av:
   - Ditt layoutval (Flexbox jämfört med Grid) och motiveringen
   - Utmaningar under refaktoreringen
   - Anteckningar om webbläsarkompatibilitet
   - Instruktioner för att köra koden

## Bedömningsmatris

| Kriterier | Utmärkt (4) | Bra (3) | Under utveckling (2) | Påbörjad (1) |
|----------|---------------|----------------|---------------|---------------|
| **Layoutimplementering** | Skicklig användning av Flexbox/Grid med avancerade funktioner; fullt responsiv | Korrekt implementering med god responsiv anpassning | Grundläggande implementering med mindre responsiva problem | Ofullständig eller felaktig layoutimplementering |
| **Kodkvalitet** | Ren och välorganiserad CSS-kod med meningsfulla kommentarer och konsekvent namngivning | God struktur med några kommentarer | Tillräckligt god struktur med få kommentarer | Dålig struktur; svår att förstå |
| **Kompatibilitet mellan webbläsare** | Perfekt konsekvens i alla webbläsare som krävs, med skärmbilder | God kompatibilitet med mindre skillnader som dokumenterats | Vissa kompatibilitetsproblem som inte påverkar funktionaliteten | Stora kompatibilitetsproblem eller tester som saknas |
| **Responsiv design** | Enastående mobile-first-metod med smidiga brytpunkter | God responsiv anpassning med lämpliga brytpunkter | Grundläggande responsiva funktioner med vissa layoutproblem | Begränsad eller bristfällig responsiv anpassning |
| **Dokumentation** | Utförlig README med detaljerade förklaringar och insikter | God dokumentation som täcker alla obligatoriska delar | Grundläggande dokumentation med få förklaringar | Ofullständig eller saknad dokumentation |

## Användbara resurser

### Guider till layoutmetoder
- 📖 [En komplett guide till Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [En komplett guide till CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [Sambandet mellan gridlayout och andra layoutmetoder](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### Verktyg för webbläsartestning
- 🛠️ [Webbläsarens utvecklarverktyg: responsivt läge](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [Can I Use – stöd för funktioner](https://caniuse.com/)
- 🛠️ [BrowserStack – testning i flera webbläsare](https://www.browserstack.com/)

### Verktyg för kodkvalitet
- ✅ [CSS-validator](https://jigsaw.w3.org/css-validator/)
- ✅ [HTML-validator](https://validator.w3.org/)
- ✅ [WebAIM:s kontrastkontroll](https://webaim.org/resources/contrastchecker/)

## Bonusutmaningar

🌟 **Avancerade layouter**: Använd både Flexbox OCH Grid i olika delar av designen
🌟 **Integrering av animationer**: Lägg till CSS-övergångar eller animationer som fungerar med den nya layouten
🌟 **Mörkt läge**: Implementera en temaväxlare baserad på anpassade CSS-egenskaper
🌟 **Container queries**: Använd moderna container queries för responsivitet på komponentnivå

> 💡 **Kom ihåg**: Målet är inte bara att få det att fungera, utan att förstå VARFÖR den valda layoutmetoden är den bästa lösningen för just den här designutmaningen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->