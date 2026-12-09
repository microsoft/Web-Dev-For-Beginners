# Carbon Trigger Browser Extension: Completed Code

Using the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) from Great Britain's National Energy System Operator (NESO) to track electricity usage, build a browser extension so that you can have a reminder right in your browser about how heavy your region's electricity usage is. Using this extension ad hoc will help you to make judgement calls on your activities based on this information.

![the completed extension showing carbon data for London (SW1A)](../1-about-browsers/images/2.png)

## Getting Started

You will need to have [npm](https://npmjs.com) installed. Download a copy of this code to a folder on your computer.

Install all the required packages:

```
npm install
```

Build the extension from webpack

```
npm run build
```

To install on Edge, use the 'three dot' menu on the top right corner of the browser to find the Extensions panel. From there, select 'Load Unpacked' to load a new extension. Open the 'dist' folder at the prompt and the extension will load. To use it, you only need a UK postcode area: the first part of a postcode, such as `SW1A`, `RG41` or `TF8`. The API is free and needs no API key or sign-up. It covers Great Britain only, so if you live elsewhere, pick any of these examples.

![installing](../install-on-edge.png)

Once the postcode area is input into the extension interface, the colored dot in the browser extension bar should change to reflect your region's energy usage and give you a pointer on what energy-heavy activities would be appropriate for you to perform. The concept behind this 'dot' system was given to me by the [Energy Lollipop extension](https://energylollipop.com/) for California emissions.

