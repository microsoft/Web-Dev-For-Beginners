# Rozšíření prohlížeče Carbon Trigger: výchozí kód

Vytvořte vyskakovací okno, které vyhledá předpověď uhlíkové intenzity elektřiny v oblasti poštovního směrovacího čísla ve Velké Británii. Bezplatné [rozhraní Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) uvádí gramy CO₂ na kilowatthodinu, nikoli množství elektřiny, které vaše domácnost spotřebovává.

![dokončené rozšíření zobrazující údaje o uhlíkové intenzitě pro Londýn (SW1A)](../../../../translated_images/cs/2.1dae52ff08042246.webp)

## Začínáme

Nainstalujte [Node.js a npm](https://nodejs.org/en/download) a potom otevřete terminál v této složce.

Nainstalujte všechny požadované balíčky:

```
npm ci
```

Sestavte rozšíření pomocí webpacku

```
npm run build
```

V Edge otevřete panel Rozšíření, zapněte **Režim pro vývojáře**, zvolte **Načíst rozbalené** a vyberte složku `dist`. Výchozí verze zobrazí vyskakovací okno, ale po odeslání formuláře zatím nevyhledá údaje. Přidejte tuto funkci podle [lekce o formulářích a místním úložišti](../2-forms-browsers-local-storage/README.md).

![instalace](../../../../translated_images/cs/install-on-edge.78634f02842c4828.webp)

Chcete-li porovnat svou práci s funkční ukázkou, vyzkoušejte [dokončené rozšíření](../solution/README.md) pro oblast poštovního směrovacího čísla `SW1A`. Nepotřebujete klíč API ani místní adresu.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->