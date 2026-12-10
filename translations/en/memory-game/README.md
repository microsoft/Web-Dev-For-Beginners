# Memory game

Turn over two cards at a time. If they match, they stay visible; if not, remember where you saw them and try again. Start with a 2 × 2 board, then try a larger even grid.

## Run the game

Install [Node.js](https://nodejs.org/) 26. From the repository root:

```bash
cd memory-game
npm ci
npm run dev
```

Open `http://localhost:3000` (or the address printed in your terminal). To try the production version, stop the development server with Ctrl+C, run `npm run build`, then `npm start`.

The [game component](../../../memory-game/components/MemoryGame.jsx) uses the arrays and event handlers introduced in [JavaScript basics](../2-js-basics/README.md). Try following what happens to the array of flipped cards after the second click. The [course test guide](../tests/README.md) explains how to run the matching and replay checks.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->