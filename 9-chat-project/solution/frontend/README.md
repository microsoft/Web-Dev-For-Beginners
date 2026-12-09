# Run the chat frontend

Start the [Python backend](../backend/python/README.md) first. Open a second terminal in this frontend folder and run:

```sh
npx http-server -p 3000
```

Open `http://localhost:3000` and send a message. The default `BASE_URL` in `app.js` already points to `http://localhost:5000`. Change it only if your backend listens at a different address.
