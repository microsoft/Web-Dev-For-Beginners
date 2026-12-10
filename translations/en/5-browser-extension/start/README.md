# Carbon Trigger Browser Extension: Starter Code

Build a popup that looks up the forecast carbon intensity of electricity in a postcode area in Great Britain. The free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) reports grams of CO₂ per kilowatt-hour, not how much electricity your household uses.

![the completed extension showing carbon data for London (SW1A)](../../../../translated_images/en/2.1dae52ff08042246.webp)

## Getting Started

Install [Node.js and npm](https://nodejs.org/en/download), then open a terminal in this folder.

Install all the required packages:

```
npm ci
```

Build the extension from webpack

```
npm run build
```

In Edge, open the Extensions panel, turn on **Developer mode**, choose **Load unpacked**, and select the `dist` folder. The starter shows the popup, but submitting the form does not fetch a reading yet. Follow the [forms and local storage lesson](../2-forms-browsers-local-storage/README.md) to add that behavior.

![installing](../../../../translated_images/en/install-on-edge.78634f02842c4828.webp)

To compare your work with a running example, try the [completed extension](../solution/README.md) with the postcode area `SW1A`. You don't need an API key or a local address.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->