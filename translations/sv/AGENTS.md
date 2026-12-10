# Arbeta med webbutveckling för nybörjare

Börja med [kursöversikten](./README.md) och [riktlinjerna för bidrag](./CONTRIBUTING.md). De 24 kärnlektionerna visas i [sidofältet](./docs/_sidebar.md). Kodredigeraren, AI-projekten, quizappen och minnesspelet har egna ingångar. Varje projekt är fristående: en körning från roten `npm ci` installerar PDF-verktygen, inte alla exempel.

## Redigera källmaterialet som eleverna använder

- Arbeta i en gren. Läs lektionen, dess uppgift och motsvarande startkod och lösning innan du ändrar instruktionerna. Se till att kommandon, filnamn, kodexempel och det eleverna ser stämmer överens.
- Håll lektionerna i HTML, CSS och JavaScript fria från ramverk. En `your-work/` mapp kan medvetet vara ofullständig; ersätt den inte med lösningen. Behåll testverktyg i [`tests/`](./tests/README.md).
- Redigera den engelska källtexten, **inte** genererade `translations/`, `translation/`, `translated_images/` eller block märkta Co-op Translator. Quizdata är annorlunda: [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) innehåller indata till programmet och måste finnas kvar i en checkout som endast innehåller engelska.
- Använd relativa länkar till den faktiska lektionens README eller resurs (respektera skiftläget). Lägg till alt-text för bilder. Kontrollera ett avgränsat exempel i det avsedda sammanhanget; om det hör hemma i en funktion eller klass, säg det.
- Committa aldrig autentiseringsuppgifter. Använd [den lokala ekoservern](./10-ai-framework-project/solution/README.md#practice-without-a-model) för övning och tester; live-anrop är valfria. Exponera inte en elevs utvecklingsserver med autentiseringsuppgifter offentligt.

## Kör det relevanta projektet

Använd Node-huvudversionen i [utvecklingscontainern](../../.devcontainer/devcontainer.json) och kör `npm ci` i projektet som äger låsfilen. Ta inte bort låsfiler för att reparera en installation. Se de länkade instruktionerna för förutsättningar och steg för den första körningen.

| Projekt | Var du börjar |
| --- | --- |
| Docsify-webbplats | Servera repositoryts rot, inte `docs/`. Kör till exempel `python -m http.server 3000 --bind 127.0.0.1` och öppna `http://127.0.0.1:3000/`. |
| Terrarium och skrivspel | Öppna lösningens `index.html` med en statisk server, till exempel VS Code Live Server. Ingen paketinstallation eller byggprocess krävs. |
| Rymdspelet | I [`6-space-game/solution`](./6-space-game/solution/README.md)kör `npm start`. De enskilda lektionerna har också egna mappar för startkod och lösning. |
| Webbläsartillägg | I [`5-browser-extension/solution`](./5-browser-extension/solution/README.md)kör `npm ci` och `npm run build`. Läs in `dist/` som opaketerat i utvecklarläge. Bygg `start/` separat när du kontrollerar startkoden. |
| Bank | Starta [API:t](./7-bank-project/api/README.md) och servera [frontend](./7-bank-project/solution/README.md) i en andra terminal. Kör `npm test` i `7-bank-project/api`. |
| Quiz och minnesspel | I [`quiz-app`](./quiz-app/README.md) eller [`memory-game`](./memory-game/README.md)kör `npm ci`, och sedan `npm run dev`. Båda har en produktionsbyggprocess (`npm run build`). |
| AI-projekt | Använd [chattens backend och frontend](./9-chat-project/solution/README.md) eller [AI-ramverkets lösning](./10-ai-framework-project/solution/README.md). Ställ in `LLM_BASE_URL`, `LLM_MODEL` och `LLM_API_KEY` endast för den valda leverantören. |

## Innan du öppnar en pull request

Följ [de lokala testinstruktionerna](./tests/README.md) för den berörda enheten. [`tests/lessons.json`](../../tests/lessons.json) anger vilka filer som utlöser varje lektion och vilka kontroller som gäller. För lektioner med enbart innehåll körs Markdown-lintning och lokala länkkontroller; körbara enheter får även relevanta byggen och tester. Använd enhetens befintliga specifikation när du ändrar beteendet.

För en ny lektion uppdaterar du kurslänkarna, testmanifestet och arbetsflödesfiltren enligt beskrivningen i [Lägg till ett test för en ny lektion](./tests/README.md#add-a-test-for-a-new-lesson). Den [veckovisa länkkontrollen](../../.github/workflows/links.yml) besöker även externa webbplatser; en blockerad begäran bevisar inte att en sida har tagits bort. Dokumentera ändringar som eleverna ser i [ändringsloggen](./CHANGELOG.md). Beskriv vad som har ändrats och vad du verifierade i PR:en.

När du uppdaterar den publicerade kurs-PDF-filen kör du `npm run convert` från roten efter att ha installerat dess beroenden och Playwright Chromium. Committa `pdf/readme.pdf` tillsammans med motsvarande lektionsändringar. Generatorn misslyckas om en illustration saknas; miniatyrbilder för länkade videor skrivs ut som videolänkar. Beskriv vad som har ändrats och vad du verifierade i PR:en.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->