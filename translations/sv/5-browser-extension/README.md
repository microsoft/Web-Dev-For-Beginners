# Bygga ett webbläsartillägg

Att bygga webbläsartillägg är ett roligt och intressant sätt att fundera över dina appars prestanda samtidigt som du skapar en annan typ av webbresurs. Den här modulen innehåller lektioner om hur webbläsare fungerar och hur du distribuerar ett webbläsartillägg, hur du skapar ett formulär, anropar ett API och använder lokal lagring, samt hur du mäter webbplatsens prestanda och förbättrar den.

Du kommer att bygga ett webbläsartillägg som fungerar i Edge, Chrome och Firefox. Tillägget, som liknar en miniatyrwebbplats anpassad för en mycket specifik uppgift, kontrollerar den kostnadsfria [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) för en regions koldioxidintensitet och elproduktionsmix och returnerar ett värde för regionens koldioxidavtryck. API:t drivs av Storbritanniens nationella systemoperatör för energi (NESO), kräver ingen API-nyckel eller registrering och täcker regionerna i Storbritannien.

Ange ett postnummerdistrikt, till exempel `SW1A` för att se de prognostiserade utsläppen från produktionen av en kilowattimme el i den regionen. Det här är inte en avläsning av ditt hushålls förbrukning. Även om du bor utanför Storbritannien kan du genomföra hela övningen: jämför `SW1A` och `RG41`. Båda är offentliga exempel; du behöver inte ange din egen adress.

## Ämnen

1. [Om webbläsaren](1-about-browsers/README.md)
2. [Formulär och lokal lagring](2-forms-browsers-local-storage/README.md)
3. [Bakgrundsjobb och prestanda](3-background-tasks-and-performance/README.md)

## Prova det färdiga tillägget

![det färdiga tillägget visar koldioxiddata för London (SW1A)](../../../translated_images/sv/2.1dae52ff08042246.webp)

Följ [guiden till det färdiga tillägget](./solution/README.md) för att läsa in det i webbläsaren. Om du vill köra de automatiserade popup-kontrollerna bygger du både startversionen och lösningen och följer sedan [testkonfigurationen](../tests/README.md) och kör `npx playwright test specs/05-browser-extension.spec.ts` från `tests/`.

## Erkännanden

Idén till den här webbaserade koldioxidutlösaren föreslogs av Asim Hussain, teamledare för Green Cloud Advocacy-teamet på Microsoft och författare till [Gröna principer](https://principles.green/). Det var ursprungligen ett [webbplatsprojekt](https://github.com/jlooper/green).

Webbläsartilläggets struktur inspirerades av [Adebola Adenirans covidtillägg](https://github.com/onedebos/covtension).

Idén bakom systemet med punktikoner föreslogs av ikonernas utformning i [Energy Lollipop](https://energylollipop.com/) webbläsartillägg för utsläpp i Kalifornien.

Dessa lektioner har skrivits med ♥️ av [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->