# Run the chat frontend

Start the [Python backend](../backend/python/README.md) first. Open a second terminal in this frontend folder and run:

```sh
npx http-server -p 3000
```

Open `http://localhost:3000` and send a message. The default `BASE_URL` in `app.js` already points to `http://localhost:5000`. Change it only if your backend listens at a different address.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->