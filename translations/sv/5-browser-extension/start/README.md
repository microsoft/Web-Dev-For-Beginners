# Carbon Trigger-webbläsartillägg: startkod

Bygg ett popupfönster som hämtar prognosen för elens koldioxidintensitet i ett postnummerområde i Storbritannien. Den kostnadsfria [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) rapporterar gram CO₂ per kilowattimme, inte hur mycket el ditt hushåll använder.

![det färdiga tillägget som visar koldioxiddata för London (SW1A)](../../../../translated_images/sv/2.1dae52ff08042246.webp)

## Komma igång

Installera [Node.js och npm](https://nodejs.org/en/download), och öppna sedan en terminal i den här mappen.

Installera alla paket som behövs:

```
npm ci
```

Bygg tillägget med webpack

```
npm run build
```

I Edge öppnar du panelen Tillägg och aktiverar **Utvecklarläge**, väljer **Läs in uppackat**, och väljer `dist` mapp. Startkoden visar popupfönstret, men när du skickar formuläret hämtas ingen avläsning ännu. Följ [lektionen om formulär och lokal lagring](../2-forms-browsers-local-storage/README.md) för att lägga till den funktionen.

![installation](../../../../translated_images/sv/install-on-edge.78634f02842c4828.webp)

Om du vill jämföra ditt arbete med ett fungerande exempel kan du prova [det färdiga tillägget](../solution/README.md) med postnummerområdet `SW1A`. Du behöver ingen API-nyckel eller lokal adress.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->