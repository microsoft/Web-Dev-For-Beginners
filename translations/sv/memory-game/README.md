# Minnesspel

Vänd två kort åt gången. Om de matchar förblir de synliga; om inte, kom ihåg var du såg dem och försök igen. Börja med ett 2 × 2-bräde och prova sedan ett större rutnät med jämnt antal rutor.

## Kör spelet

Installera [Node.js](https://nodejs.org/) 26. Från repositoryts rot:

```bash
cd memory-game
npm ci
npm run dev
```

Öppna `http://localhost:3000` (eller adressen som skrivs ut i terminalen). För att prova produktionsversionen stoppar du utvecklingsservern med Ctrl+C och kör `npm run build`, och kör sedan `npm start`.

Själva [spelkomponenten](../../../memory-game/components/MemoryGame.jsx) använder arrayerna och händelsehanterarna som introducerades i [JavaScript-grunderna](../2-js-basics/README.md). Försök följa vad som händer med arrayen med uppvända kort efter det andra klicket. I [kursens testguide](../tests/README.md) förklaras hur du kör matchnings- och omspelningstesterna.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->