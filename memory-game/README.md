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

The [game component](./components/MemoryGame.jsx) uses the arrays and event handlers introduced in [JavaScript basics](../2-js-basics/README.md). Try following what happens to the array of flipped cards after the second click. The [course test guide](../tests/README.md) explains how to run the matching and replay checks.
