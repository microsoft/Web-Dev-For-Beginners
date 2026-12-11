# Ändringslogg

Den här loggen sammanfattar ändringar som påverkar hur elever och bidragsgivare använder engelskkursen. Den detaljerade granskningen, inklusive beroendekällor och testresultat, finns i [valideringsrapporten](./VALIDATION_REPORT.md).

## Kommande

- Frågesporter hämtar nu endast det valda språket och visar persiska frågor från höger till vänster. När banköversikten uppdateras förblir kontot synligt. Minnesspelet byggs utan att hämta teckensnitt.
- Den nedladdningsbara PDF-filen med alla 24 kärnlektioner har uppdaterats. Kursens CI sparar också PDF-filen som den bygger. Ikonresurser, filnamn för skrivspelet, Microsoft Learn-länkar och instruktioner för att testa tillägg har uppdaterats.
- Lade till ett övningsalternativ utan konto och modellhämtning för AI-projekten samt Python-konfiguration som är specifik för skalet. Fullständig CI testar nu backend-systemen på Windows och macOS och bygger den konfigurerade dev-containern.

- Lade till en valfri veckovis studiechecklista och gjorde kodredigeraren och båda AI-projekten lättare att hitta i kursöversikten. De fem första lektionerna länkar nu direkt till sina egna frågesporter före och efter lektionen.
- Ersatte platshållarinstruktioner för spel, reparerade trasiga Markdown-kodexempel och anpassade chattkonfigurationen och felsökningsguiden till FastAPI-lösningen.
- Uppdaterade [instruktionerna för bidragsgivande agenter](./AGENTS.md) och inkluderade Markdown-filer för bidragsgivare och GitHub-mallar i kursens dokumentationskontroller.

## 2026-12-09 — Validering av läroplanen ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Lade till kontroller av pull-förfrågningar per lektion och en veckovis fullständig körning. Den [testguiden](./tests/README.md) förklarar hur du kör samma kontroller lokalt.
- Bytte webbläsartillägget till ett kostnadsfritt uppslag av koldioxidintensitet för Storbritannien som inte kräver någon API-nyckel. AI-labbarna har nu stöd för en OpenAI-kompatibel slutpunkt, inklusive lokal Ollama.
- Anslöt banklösningen till kursens API, behöll frågesportsdata tillgängliga i glesa utcheckningar och åtgärdade spel- och frågespelsinteraktioner för elever.
- Ersatte PDF-generatorn, låste versionerna för Docsify-webbplatsens resurser och uppdaterade beroenden. De [granskningsresultaten](./VALIDATION_REPORT.md) dokumenterar resultaten vid valideringstillfället.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->