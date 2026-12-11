# Building a browser extension

Building browser extensions is a fun and interesting way to think about the performance of your apps while building a different type of web asset. This module includes lessons on how browsers work and how to deploy a browser extension, how to build a form, call an API, and use local storage, and how to gauge the performance of your website and improve it.

You'll build a  browser extension that works on Edge, Chrome, and Firefox. This extension, which is like a mini web site that is tailored to a very specific task, checks the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) for a region's carbon intensity and electricity generation mix, and returns a reading on the region's carbon footprint. The API is run by Great Britain's National Energy System Operator (NESO), needs no API key or sign-up, and covers the regions of Great Britain.

Enter a postcode district such as `SW1A` to see the forecast emissions from generating one kilowatt-hour of electricity in that region. This is not a reading of your household's usage. If you live outside Great Britain, you can still do the whole exercise: compare `SW1A` and `RG41`. Both are public examples; you don't need to enter your own address.

## Topics

1. [About the browser](1-about-browsers/README.md)
2. [Forms and local storage](2-forms-browsers-local-storage/README.md)
3. [Background tasks and performance](3-background-tasks-and-performance/README.md)

## Try the completed extension

![the completed extension showing carbon data for London (SW1A)](../../../translated_images/en/2.1dae52ff08042246.webp)

Follow the [completed extension guide](./solution/README.md) to load it in your browser. To run the automated popup checks, build both the starter and the solution, then follow the [test setup](../tests/README.md) and run `npx playwright test specs/05-browser-extension.spec.ts` from `tests/`.

## Credits

The idea for this web carbon trigger was offered by Asim Hussain, lead at Microsoft of the Green Cloud Advocacy team and author of the [Green Principles](https://principles.green/). It was originally a [web site project](https://github.com/jlooper/green).

The structure of the browser extension was influenced by [Adebola Adeniran's COVID extension](https://github.com/onedebos/covtension).

The concept behind the 'dot' icon system was suggested by the icon structure of the [Energy Lollipop](https://energylollipop.com/) browser extension for California emissions.

These lessons were written with ♥️ by [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->