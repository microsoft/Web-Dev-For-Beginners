# Carbon Trigger Browser Extension: Starter Code

Build a popup that looks up the forecast carbon intensity of electricity in a postcode area in Great Britain. The free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) reports grams of CO₂ per kilowatt-hour, not how much electricity your household uses.

![the completed extension showing carbon data for London (SW1A)](../1-about-browsers/images/2.png)

## Getting Started

You will need to have [npm](https://npmjs.com) installed. Download a copy of this code to a folder on your computer.

Install all the required packages:

```
npm ci
```

Build the extension from webpack

```
npm run build
```

In Edge, open the Extensions panel, turn on **Developer mode**, choose **Load unpacked**, and select the `dist` folder. The starter shows the popup, but submitting the form does not fetch a reading yet. Follow the [forms and local storage lesson](../2-forms-browsers-local-storage/README.md) to add that behavior.

![installing](../install-on-edge.png)

To compare your work with a running example, try the [completed extension](../solution/README.md) with the postcode area `SW1A`. You don't need an API key or a local address.

