# Carbon Trigger-webbläsartillägg: färdig kod

Det här tillägget använder kostnadsfria [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) för att visa prognosen för elens koldioxidintensitet i ett postnummerområde i Storbritannien. Ett värde i gram CO₂ per kilowattimme uppskattar utsläppen från produktionen av en enhet el. Det är inte ett mått på hushållets elanvändning.

![det färdiga tillägget som visar koldioxiddata för London (SW1A)](../../../../translated_images/sv/2.1dae52ff08042246.webp)

## Kom igång

Installera [Node.js och npm](https://nodejs.org/en/download), öppna sedan en terminal i den här mappen.

Installera alla paket som behövs:

```
npm ci
```

Bygg tillägget med webpack

```
npm run build
```

Öppna panelen Tillägg i Edge och aktivera **Utvecklarläge**, välj **Läs in opaketerat**, och välj `dist` mappen. Öppna popup-fönstret och ange ett postnummerområde, till exempel `SW1A`, `RG41` eller `TF8`. API:t kräver ingen nyckel eller registrering. Det fungerar bara i Storbritannien, så om du bor någon annanstans kan du prova något av de här exemplen.

![installation](../../../../translated_images/sv/install-on-edge.78634f02842c4828.webp)

Popup-fönstret visar regionen, prognosen för koldioxidintensiteten och procentandelen el som produceras med gas och kol. Den färgade punkten på ikonen visar koldioxidintensiteten. Idén till punkten inspirerades av [Energy Lollipop-tillägget](https://energylollipop.com/) för utsläppsdata i Kalifornien.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->