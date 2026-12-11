# Rozšíření prohlížeče Carbon Trigger: hotový kód

Toto rozšíření používá bezplatné rozhraní [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) k zobrazení předpovědi uhlíkové intenzity elektřiny v poštovní směrovací oblasti ve Velké Británii. Hodnota v gramech CO₂ na kilowatthodinu odhaduje emise při výrobě jedné jednotky elektřiny. Nejde o měření spotřeby elektřiny ve vaší domácnosti.

![dokončené rozšíření zobrazující údaje o uhlíkové intenzitě pro Londýn (SW1A)](../../../../translated_images/cs/2.1dae52ff08042246.webp)

## Začínáme

Nainstalujte [Node.js a npm](https://nodejs.org/en/download) a poté otevřete terminál v této složce.

Nainstalujte všechny požadované balíčky:

```
npm ci
```

Sestavte rozšíření pomocí webpacku

```
npm run build
```

V Edge otevřete panel Rozšíření, zapněte **Režim pro vývojáře**, vyberte **Načíst rozbalené** a zvolte složku `dist`. Otevřete vyskakovací okno a zadejte poštovní směrovací oblast, například `SW1A`, `RG41` nebo `TF8`. Rozhraní API nevyžaduje klíč ani registraci. Pokrývá pouze Velkou Británii, takže pokud žijete jinde, vyzkoušejte některý z těchto příkladů.

![instalace](../../../../translated_images/cs/install-on-edge.78634f02842c4828.webp)

Vyskakovací okno zobrazuje region, předpověď uhlíkové intenzity a procentuální podíl elektřiny vyrobené z plynu a uhlí. Barevná tečka ikony představuje uhlíkovou intenzitu. Nápad na tuto tečku se inspiroval [rozšířením Energy Lollipop](https://energylollipop.com/), které zobrazuje emise v Kalifornii.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->