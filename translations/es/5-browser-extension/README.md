# Crear una extensión del navegador

Crear extensiones del navegador es una forma divertida e interesante de pensar en el rendimiento de tus aplicaciones mientras desarrollas un tipo diferente de recurso web. Este módulo incluye lecciones sobre cómo funcionan los navegadores y cómo implementar una extensión del navegador, cómo crear un formulario, llamar a una API y usar almacenamiento local, y cómo evaluar el rendimiento de tu sitio web y mejorarlo.

Crearás una  extensión del navegador que funciona en Edge, Chrome y Firefox. Esta extensión, que es como un minisitio web diseñado para una tarea muy específica, consulta la [API de intensidad de carbono](https://carbon-intensity.github.io/api-definitions/) gratuita para obtener la intensidad de carbono y la combinación de generación eléctrica de una región, y muestra una lectura de la huella de carbono de la región. La API está a cargo del Operador Nacional del Sistema Energético de Gran Bretaña (NESO), no requiere clave de API ni registro y abarca las regiones de Gran Bretaña.

Introduce un distrito postal, como `SW1A`, para ver las emisiones previstas de generar un kilovatio-hora de electricidad en esa región. Esta no es una lectura del consumo de tu hogar. Si vives fuera de Gran Bretaña, puedes hacer igualmente todo el ejercicio: compara `SW1A` y `RG41`. Ambos son ejemplos públicos; no necesitas introducir tu propia dirección.

## Temas

1. [Acerca del navegador](1-about-browsers/README.md)
2. [Formularios y almacenamiento local](2-forms-browsers-local-storage/README.md)
3. [Tareas en segundo plano y rendimiento](3-background-tasks-and-performance/README.md)

## Prueba la extensión terminada

![la extensión terminada muestra datos de carbono de Londres (SW1A)](../../../translated_images/es/2.1dae52ff08042246.webp)

Sigue la [guía de la extensión terminada](./solution/README.md) para cargarla en tu navegador. Para ejecutar las comprobaciones automatizadas de la ventana emergente, compila tanto la versión inicial como la solución, luego sigue la [configuración de pruebas](../tests/README.md) y ejecuta `npx playwright test specs/05-browser-extension.spec.ts` desde `tests/`.

## Créditos

La idea de este activador web de carbono fue propuesta por Asim Hussain, responsable del equipo de Defensa de la Nube Ecológica de Microsoft y autor de los [Principios ecológicos](https://principles.green/). Originalmente era un [proyecto de sitio web](https://github.com/jlooper/green).

La estructura de la extensión del navegador recibió la influencia de la [extensión COVID de Adebola Adeniran](https://github.com/onedebos/covtension).

El concepto del sistema de iconos de «puntos» se inspiró en la estructura de iconos de la extensión del navegador [Energy Lollipop](https://energylollipop.com/) para las emisiones de California.

Estas lecciones fueron escritas con ♥️ por [Jen Looper](https://www.twitter.com/jenlooper)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->