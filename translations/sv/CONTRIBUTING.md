# Bidra

Det här projektet välkomnar bidrag och förslag. De flesta bidrag kräver att du
godkänner ett licensavtal för bidragsgivare (CLA) där du intygar att du har rätt att
och faktiskt ger oss rätt att använda ditt bidrag. Mer information finns på
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

När du skickar in en pull request avgör en CLA-bot automatiskt om du behöver
tillhandahålla en CLA, och märker upp din pull request på lämpligt sätt (t.ex. med en etikett eller kommentar). Följ bara
instruktionerna från boten. Du behöver bara göra detta en gång för alla lagringsplatser som använder vår CLA. Försök också berätta varför du gjorde ändringen, så att vi bättre förstår din begäran.

Det här projektet har antagit [Microsofts uppförandekod för öppen källkod](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
Mer information finns i [vanliga frågor om uppförandekoden](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
eller kontakta [opencode@microsoft.com](mailto:opencode@microsoft.com) om du har ytterligare frågor eller kommentarer.

## CI och testning

Varje lektion har automatiska kontroller i [CI-arbetsflödet för lektioner](../../.github/workflows/lesson-ci.yml). Lektioner som bara innehåller innehåll kontrolleras med Markdown-lintning och lokala länkkontroller. Körbara projekt genomgår även de installations-, bygg- och teststeg som gäller för dem: Chromium för webbläsarinteraktioner, pytest för Python-exemplen och API-tester för banken. Den veckovisa körningen testar varje lektion. **CI-sammanfattningens** kontroll visar resultaten per lektion.

- Testerna finns i [`tests/`](./tests/README.md), inte i lektionsmapparna, så koden som eleverna öppnar förblir enkel.
- Följ [Kör testerna på din dator](./tests/README.md#run-the-tests-on-your-computer).
- Om du lägger till en lektion eller ett körbart projekt följer du [Lägg till ett test för en ny lektion](./tests/README.md#add-a-test-for-a-new-lesson).
- Pull requests behöver aldrig använda hemligheter. Tester som anropar en riktig LLM körs bara vid veckovisa eller manuella körningar.
- Externa länkar kontrolleras varje vecka av [länkarnas arbetsflöde](../../.github/workflows/links.yml), som öppnar ett ärende med en lista över trasiga länkar.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->