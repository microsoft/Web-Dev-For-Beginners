# Carbon Trigger Browser Extension: Completed Code

This extension uses the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) to show the forecast carbon intensity of electricity in a postcode area in Great Britain. A reading in grams of CO₂ per kilowatt-hour estimates the emissions from generating one unit of electricity. It is not a measure of your household's electricity use.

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

In Edge, open the Extensions panel, turn on **Developer mode**, choose **Load unpacked**, and select the `dist` folder. Open the popup and enter a postcode area such as `SW1A`, `RG41` or `TF8`. The API needs no key or sign-up. It covers Great Britain only, so if you live elsewhere, try one of these examples.

![installing](../install-on-edge.png)

The popup shows the region, forecast carbon intensity, and percentage of electricity generated from gas and coal. The icon's colored dot represents carbon intensity. The idea for the dot was inspired by the [Energy Lollipop extension](https://energylollipop.com/) for California emissions.

