# Vytvoření rozšíření prohlížeče

Vytváření rozšíření prohlížeče je zábavný a zajímavý způsob, jak při tvorbě jiného typu webového zdroje přemýšlet o výkonu svých aplikací. Tento modul obsahuje lekce o tom, jak fungují prohlížeče a jak nasadit rozšíření prohlížeče, jak vytvořit formulář, zavolat rozhraní API a používat místní úložiště a jak vyhodnotit výkon svého webu a zlepšit ho.

Vytvoříte  rozšíření prohlížeče, které funguje v Edge, Chrome a Firefoxu. Toto rozšíření, které je jako miniaturní web přizpůsobený velmi konkrétnímu úkolu, kontroluje bezplatné rozhraní [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) a zjišťuje uhlíkovou intenzitu a skladbu výroby elektřiny v daném regionu, poté zobrazí údaj o uhlíkové stopě regionu. Rozhraní API provozuje britský National Energy System Operator (NESO), nevyžaduje klíč API ani registraci a pokrývá regiony Velké Británie.

Zadejte poštovní obvod, například `SW1A`, a zobrazte si předpokládané emise vzniklé při výrobě jedné kilowatthodiny elektřiny v daném regionu. Nejde o údaj o spotřebě vaší domácnosti. Pokud žijete mimo Velkou Británii, můžete i tak projít celé cvičení: porovnejte `SW1A` a `RG41`. Obě hodnoty jsou veřejné příklady; nemusíte zadávat svou vlastní adresu.

## Témata

1. [O prohlížeči](1-about-browsers/README.md)
2. [Formuláře a místní úložiště](2-forms-browsers-local-storage/README.md)
3. [Úlohy na pozadí a výkon](3-background-tasks-and-performance/README.md)

## Vyzkoušejte hotové rozšíření

![hotové rozšíření zobrazující údaje o uhlíkové stopě pro Londýn (SW1A)](../../../translated_images/cs/2.1dae52ff08042246.webp)

Podle [návodu k hotovému rozšíření](./solution/README.md) ho načtěte do prohlížeče. Chcete-li spustit automatizované kontroly vyskakovacího okna, sestavte úvodní verzi i řešení, potom postupujte podle [nastavení testů](../tests/README.md) a spusťte `npx playwright test specs/05-browser-extension.spec.ts` z `tests/`.

## Poděkování

Nápad na tento webový uhlíkový spouštěč navrhl Asim Hussain, vedoucí týmu Green Cloud Advocacy ve společnosti Microsoft a autor [Green Principles](https://principles.green/). Původně šlo o [projekt webu](https://github.com/jlooper/green).

Struktura rozšíření prohlížeče byla inspirována [rozšířením COVID od Adeboly Adenirana](https://github.com/onedebos/covtension).

Koncept systému ikon s „tečkami“ vychází ze struktury ikon rozšíření prohlížeče [Energy Lollipop](https://energylollipop.com/), které se zaměřuje na emise v Kalifornii.

Tyto lekce s ♥️ napsala [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->