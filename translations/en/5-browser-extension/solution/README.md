# Carbon Trigger Browser Extension: Completed Code

This extension uses the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) to show the forecast carbon intensity of electricity in a postcode area in Great Britain. A reading in grams of CO₂ per kilowatt-hour estimates the emissions from generating one unit of electricity. It is not a measure of your household's electricity use.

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

In Edge, open the Extensions panel, turn on **Developer mode**, choose **Load unpacked**, and select the `dist` folder. Open the popup and enter a postcode area such as `SW1A`, `RG41` or `TF8`. The API needs no key or sign-up. It covers Great Britain only, so if you live elsewhere, try one of these examples.

![installing](../../../../translated_images/en/install-on-edge.78634f02842c4828.webp)

The popup shows the region, forecast carbon intensity, and percentage of electricity generated from gas and coal. The icon's colored dot represents carbon intensity. The idea for the dot was inspired by the [Energy Lollipop extension](https://energylollipop.com/) for California emissions.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->