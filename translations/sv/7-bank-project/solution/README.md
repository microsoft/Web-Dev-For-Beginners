# Bankapp

> Exempel på en lösning för bankappsprojektet, byggd med vanlig HTML5, CSS och JavaScript (utan ramverk eller bibliotek).

## Köra appen

Kontrollera först att du har [API-servern](../api/README.md) igång.

Använd en webbserver som skickar okända rutter till `index.html`. Du har redan [Node.js](https://nodejs.org) från när du startade API:t:

1. Öppna en andra terminal i `7-bank-project/solution`.
2. Kör `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Om npm frågar om du vill installera `http-server`, bekräfta. Proxyservern skickar okända sökvägar tillbaka till startsidan, så att en uppdatering av `/dashboard` läser in appen.
3. Öppna `http://localhost:3000` i webbläsaren. Instrumentpanelen visar kontonamnet och formaterar beloppen i kontots valuta. Färgerna följer enhetens ljusa eller mörka läge.

Om du vill prova direkt loggar du in med exempelkontot `test`. Konton du registrerar sparas av API:t i minnet, så de försvinner när du stoppar API-servern. Appen sparar bara det inloggade kontot i webbläsarens `localStorage`, precis som i [lektionen om tillståndshantering](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->