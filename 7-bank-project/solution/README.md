# Bank app

> Example solution for the bank app project, built with vanilla HTML5, CSS and JavaScript (no frameworks or libraries used).

## Running the app

First make sure you have the [API server](../api/README.md) running.

Use a web server that sends unknown routes to `index.html`. You already have [Node.js](https://nodejs.org) from starting the API:

1. Open a second terminal in `7-bank-project/solution`.
2. Run `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. If npm asks to install `http-server`, confirm. The proxy sends unknown paths back to the home page so refreshing `/dashboard` loads the app.
3. Open `http://localhost:3000` in your browser. The dashboard displays the account name and formats amounts in the account's currency. Its colors follow your device's light or dark setting.

To try it straight away, log in with the sample account `test`. Accounts you register are saved by the API, in memory, so they're gone when you stop the API server. The app only keeps the logged-in account in your browser's `localStorage`, as in the [state management lesson](../4-state-management/README.md).
