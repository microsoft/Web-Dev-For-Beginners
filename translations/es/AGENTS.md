# Trabajar en Desarrollo web para principiantes

Empieza con el [índice del curso](./README.md) y las [pautas para contribuir](./CONTRIBUTING.md). Las 24 lecciones principales están ordenadas en la [barra lateral](./docs/_sidebar.md). El editor de código, los proyectos de IA, la aplicación de cuestionarios y el juego de memoria tienen sus propios puntos de entrada. Cada proyecto es independiente: un `npm ci` instala las herramientas para PDF, no todas las muestras.

## Editar el código fuente que usan los estudiantes

- Trabaja en una rama. Lee la lección, su tarea y el código inicial y la solución correspondientes antes de cambiar las instrucciones. Mantén sincronizados los comandos, los nombres de archivos, los ejemplos de código y lo que ve el estudiante.
- Mantén las lecciones de HTML, CSS y JavaScript sin frameworks. Es posible que una carpeta `your-work/` esté incompleta intencionalmente; no la reemplaces por la solución. Mantén las herramientas de pruebas en [`tests/`](./tests/README.md).
- Edita el código fuente en inglés, **no** los archivos generados `translations/`, `translation/`, `translated_images/` ni los bloques marcados de Co-op Translator. Los datos de los cuestionarios son distintos: [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) contiene entradas de la aplicación y debe seguir estando disponible en una copia de trabajo solo en inglés.
- Usa enlaces relativos al README o recurso real de la lección (respeta las mayúsculas y minúsculas). Añade texto alternativo a las imágenes. Comprueba un ejemplo delimitado por vallas en el contexto previsto; si debe ir dentro de una función o clase, indícalo.
- Nunca confirmes credenciales. Usa el [servidor local de eco](./10-ai-framework-project/solution/README.md#practice-without-a-model) para practicar y hacer pruebas; las llamadas en vivo son opcionales. No expongas públicamente el servidor de desarrollo de un estudiante que use credenciales.

## Ejecutar el proyecto correspondiente

Usa la versión principal de Node indicada en [el contenedor de desarrollo](../../.devcontainer/devcontainer.json) y ejecuta `npm ci` en el proyecto que contiene el archivo de bloqueo. No elimines archivos de bloqueo para reparar una instalación. Consulta las instrucciones enlazadas para conocer los requisitos previos y los pasos de la primera ejecución.

| Proyecto | Dónde empezar |
| --- | --- |
| Sitio de Docsify | Sirve la raíz del repositorio, no `docs/`. Por ejemplo, ejecuta `python -m http.server 3000 --bind 127.0.0.1` y abre `http://127.0.0.1:3000/`. |
| Terrario y juego de mecanografía | Abre `index.html` de la solución con un servidor estático como Live Server de VS Code. No se necesita instalar paquetes ni compilar. |
| Juego espacial | En [`6-space-game/solution`](./6-space-game/solution/README.md), ejecuta `npm start`. Las lecciones individuales también tienen sus propias carpetas de código inicial y solución. |
| Extensión del navegador | En [`5-browser-extension/solution`](./5-browser-extension/solution/README.md), ejecuta `npm ci` y `npm run build`. Carga `dist/` desempaquetada en el modo de desarrollador. Compila `start/` por separado al comprobar el código inicial. |
| Banco | Inicia la [API](./7-bank-project/api/README.md) y sirve el [frontend](./7-bank-project/solution/README.md) en una segunda terminal. Ejecuta `npm test` en `7-bank-project/api`. |
| Cuestionario y juego de memoria | En [`quiz-app`](./quiz-app/README.md) o [`memory-game`](./memory-game/README.md), ejecuta `npm ci` y luego `npm run dev`. Ambos tienen una compilación de producción (`npm run build`). |
| Proyectos de IA | Usa el [backend y el frontend del chat](./9-chat-project/solution/README.md) o la [solución del framework de IA](./10-ai-framework-project/solution/README.md). Configura `LLM_BASE_URL`, `LLM_MODEL` y `LLM_API_KEY` solo para el proveedor elegido. |

## Antes de abrir una solicitud de incorporación de cambios

Sigue [las instrucciones locales de pruebas](./tests/README.md) para la unidad afectada. [`tests/lessons.json`](../../tests/lessons.json) define qué archivos activan cada lección y qué comprobaciones se aplican. Las lecciones que solo contienen contenido pasan comprobaciones de Markdown y de enlaces locales; las unidades ejecutables también pasan las compilaciones y pruebas correspondientes. Al cambiar el comportamiento, usa la especificación existente de la unidad.

Para añadir una lección, actualiza los enlaces del curso, el manifiesto de pruebas y los filtros del flujo de trabajo tal como se describe en [Añadir una prueba para una lección nueva](./tests/README.md#add-a-test-for-a-new-lesson). La [comprobación semanal de enlaces](../../.github/workflows/links.yml) también visita sitios externos; una solicitud bloqueada no demuestra que se haya eliminado una página. Registra los cambios visibles para los estudiantes en el [registro de cambios](./CHANGELOG.md). Describe qué cambió y qué verificaste en la solicitud de incorporación de cambios.

Al actualizar el PDF publicado del curso, ejecuta `npm run convert` desde la raíz después de instalar sus dependencias y Chromium de Playwright. Confirma `pdf/readme.pdf` junto con los cambios correspondientes en las lecciones. El generador falla si falta una ilustración; las miniaturas de videos enlazados se imprimen como enlaces a videos. Describe qué cambió y qué verificaste en la solicitud de incorporación de cambios.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->