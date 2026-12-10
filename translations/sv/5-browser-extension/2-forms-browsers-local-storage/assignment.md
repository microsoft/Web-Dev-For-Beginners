# Skaffa ett API

## Översikt

API:er öppnar upp oändliga möjligheter för kreativ webbutveckling! I den här uppgiften väljer du ett externt API och bygger ett webbläsartillägg som löser ett verkligt problem eller erbjuder användarna värdefull funktionalitet.

## Instruktioner

### Steg 1: Välj ditt API
Välj ett API från den här sammanställda [listan över kostnadsfria offentliga API:er](https://github.com/public-apis/public-apis). Tänk på följande kategorier:

**Populära alternativ för nybörjare:**
- **Underhållning**: [Dog CEO API](https://dog.ceo/dog-api/) för slumpmässiga hundbilder
- **Väder**: [OpenWeatherMap](https://openweathermap.org/api) för aktuell väderdata
- **Citat**: [DummyJSON Quotes](https://dummyjson.com/docs/quotes) för slumpmässiga citat
- **Nyheter**: [NewsAPI](https://newsapi.org/) för aktuella rubriker
- **Roliga fakta**: [Useless Facts API](https://uselessfacts.jsph.pl/) för slumpmässiga roliga fakta

### Steg 2: Planera ditt tillägg
Besvara följande planeringsfrågor innan du börjar koda:
- Vilket problem löser tillägget?
- Vem är din målgrupp?
- Vilka data ska du lagra lokalt?
- Hur hanterar du API-fel eller begränsningar av antalet förfrågningar?

### Steg 3: Bygg ditt tillägg
Ditt tillägg ska innehålla:

**Obligatoriska funktioner:**
- Formulärfält för eventuella obligatoriska API-parametrar
- API-integration med korrekt felhantering
- Lokal lagring av användarinställningar eller API-nycklar
- Ett tydligt och responsivt användargränssnitt
- Laddningstillstånd och återkoppling till användaren

**Kodkrav:**
- Använd modern JavaScript (ES6+) funktioner
- Implementera async/await för API-anrop
- Inkludera korrekt felhantering med try/catch-block
- Lägg till meningsfulla kommentarer som förklarar koden
- Följ enhetlig kodformatering

### Steg 4: Testa och finslipa
- Testa tillägget med olika indata
- Hantera specialfall (inget internet, ogiltiga API-svar)
- Kontrollera att tillägget fungerar efter att webbläsaren har startats om
- Lägg till användarvänliga felmeddelanden

## Bonusutmaningar

Ta ditt tillägg till nästa nivå:
- Lägg till flera API-slutpunkter för mer omfattande funktionalitet
- Implementera datacachning för att minska antalet API-anrop
- Skapa kortkommandon för vanliga åtgärder
- Lägg till funktioner för dataexport/och dataimport
- Implementera alternativ för anpassning

## Inlämningskrav

1. **Ett fungerande webbläsartillägg** som integreras korrekt med det API du har valt
2. **README-fil** som förklarar:
   - Vilket API du valde och varför
   - Hur du installerar och använder tillägget
   - Eventuella API-nycklar eller nödvändiga inställningar
   - Skärmbilder som visar tillägget i bruk
3. **Ren och kommenterad kod** som följer modern JavaScript-praxis

## Bedömningsmatris

| Kriterier | Utmärkt (90-100%) | God (80-89%) | Under utveckling (70-79%) | Nybörjarnivå (60-69%) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **API-integration** | Felfri API-integration med omfattande felhantering och hantering av specialfall | Fungerande API-integration med grundläggande felhantering | API:et fungerar, men felhanteringen är begränsad | API-integrationen har betydande brister |
| **Kodkvalitet** | Ren och välkommenterad modern JavaScript-kod som följer bästa praxis | Bra kodstruktur med tillräckligt många kommentarer | Koden fungerar men behöver organiseras bättre | Dålig kodkvalitet med få kommentarer |
| **Användarupplevelse** | Välpolerat gränssnitt med utmärkta laddningstillstånd och återkoppling till användaren | Bra gränssnitt med grundläggande återkoppling till användaren | Grundläggande gränssnitt som fungerar tillfredsställande | Dålig användarupplevelse med ett förvirrande gränssnitt |
| **Lokal lagring** | Avancerad användning av lokal lagring med datavalidering och datahantering | Korrekt användning av lokal lagring för viktiga funktioner | Grundläggande implementering av lokal lagring | Minimal eller felaktig användning av lokal lagring |
| **Dokumentation** | Omfattande README med installationsinstruktioner och skärmbilder | Bra dokumentation som täcker de flesta kraven | Grundläggande dokumentation där vissa detaljer saknas | Bristfällig eller saknad dokumentation |

## Tips för att komma igång

1. **Börja enkelt**: Välj ett API som inte kräver komplicerad autentisering
2. **Läs dokumentationen**: Sätt dig noga in i det valda API:ets slutpunkter och svar
3. **Planera gränssnittet**: Skissa upp tilläggets gränssnitt innan du börjar koda
4. **Testa ofta**: Bygg stegvis och testa varje funktion när du lägger till den
5. **Hantera fel**: Utgå alltid från att API-anrop kan misslyckas och planera därefter

## Resurser

- [Dokumentation för webbläsartillägg](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Guide till Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [Handledning i lokal lagring](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [Tolkning och hantering av JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

Ha kul när du bygger något användbart och kreativt! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->