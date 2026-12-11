# Informe de validación: lecciones, muestras y CI

| | |
|---|---|
| Repositorio | microsoft/Web-Dev-For-Beginners, rama `main` en `93b9967a` |
| Ramas de trabajo | Auditoría original: `chore/validate-and-update-2026-12-09` ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988)). El seguimiento de la documentación se fusionó en [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989); las correcciones posteriores están en `docs/course-validation-2026-12-09`. |
| Fecha de cada comprobación y consulta de versión | 2026-12-09 (UTC) |
| Alcance | Lecciones y código en inglés. No se hizo checkout ni se editaron `translations/` ni `translated_images/`. |

## Resumen

**Estado actual:** Consulte [los 16 hallazgos y sus pruebas](#disposition-of-the-16-validation-findings). Una muestra aprobada o una auditoría npm limpia no demuestra que todas las URL de terceros funcionen, que la protección de ramas esté habilitada ni que el panel de seguridad ascendente esté vacío.

| Comprobación de seguimiento (2026-12-09 UTC) | Resultado verificado |
| --- | --- |
| [Ejecución completa del fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) | Se aprobaron los 14 trabajos de lecciones, incluida la consulta en vivo de carbono. [Windows](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487456) aprobó las pruebas del banco y las 11 pruebas simuladas de Python. El [contenedor real del curso](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) se inició con Node v26.15.0 y GitHub CLI 2.106.1. A las 15:23 UTC, [macOS](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407487730) seguía esperando un ejecutor; la ejecución agregada aún **no** estaba en verde. |
| PDF más reciente e instrucciones para estudiantes | Chromium confirmó que el enlace del índice del curso generado sirve `application/pdf`, no una ruta de Docsify, y que se muestran las 24 lecciones principales. La [ejecución dirigida del fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351473) estaba en cola detrás de la ejecución completa. Los 98 archivos Markdown en inglés se aprobaron localmente. |
| Seguridad y enrutamiento | Cero hallazgos npm en siete archivos de bloqueo. La acción de filtrado de rutas fijada no seleccionó ninguna lección para cambios que solo generaban archivos ni para cambios no relacionados; solo seleccionó el cuestionario para los datos de cuestionarios en persa y solo el contenedor para `.devcontainer/devcontainer.json`. Ambos bloques generados del README no han cambiado con respecto al repositorio ascendente. |
| [Informe más reciente de enlaces externos](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334849426#summary-148412940601) | **15 errores, 0 tiempos de espera** en 1.071 apariciones: 954 correctas, 97 excluidas, 5 no compatibles. Doce fueron HTTP 403, dos fueron insignias de GitHub con la sesión cerrada (404) y una fue el acceso directo generado de IoT (400). La comprobación externa sigue en rojo. |

| | Antes | Después |
|---|---|---|
| Lecciones y proyectos supervisados por CI ([`tests/lessons.json`](../../tests/lessons.json)) | 14 | 14 |
| Lecciones con CI de compilación y pruebas que se ejecuta en las solicitudes de incorporación de cambios | **0 / 14** | **14 / 14** |
| Unidades ejecutables que se instalan, compilan y aprueban sus comprobaciones de navegador o API | 4 / 15 | **15 / 15** |
| Pruebas de navegador (Playwright, Chromium) | ninguna | 40: 39 aprobadas localmente; la comprobación de la API real de carbono está reservada para CI semanal y manual |
| Pruebas de Python con el LLM simulado | ninguna | 11 aprobadas, 4 pruebas en vivo que se omiten correctamente sin secretos |
| Hallazgos de npm audit en los paquetes para estudiantes (inicio y solución de la extensión, API del banco, quiz-app, memory-game) | 56 (0 bajos, 26 moderados, 24 altos, 6 críticos) | 0 |
| Hallazgos de npm audit en el paquete raíz (herramientas de PDF) | 17 (1 bajo, 5 moderados, 11 altos, 0 críticos) | 0 |
| Lecciones que dependen de un servicio externo retirado | 3 (5, 9, 10) | 0 |
| Flujos de trabajo con un bloque `permissions` explícito | 3 / 5 | 6 / 6 (incluye `curriculum-build-validation.yml`, añadido en el repositorio ascendente durante la auditoría) |
| Flujos de trabajo escritos manualmente que usan acciones con tiempos de ejecución de Node obsoletos (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Flujos de trabajo con todas las acciones fijadas a un SHA completo | 5 / 5 | 6 / 6 |

- **Corregido:** 11 de las 15 unidades ejecutables tenían al menos un error que impedía instalarlas, mostrarlas o hacerlas funcionar. Se enumeran en [Resultados por muestra](#per-sample-results). Cada corrección es un commit independiente y está cubierta por una prueba en `tests/`.
- **Eliminado:** la implementación en Azure que nunca se activaba y la automatización diaria defectuosa del estado del repositorio. Se eliminaron tanto el flujo de trabajo generado de esta última como su fuente Markdown; no ofrecía comprobaciones de lecciones. Consulte [Inventario de flujos de trabajo](#workflow-inventory) para ver las pruebas del fallo y el motivo de la eliminación.
- **Aún fallando:** ninguna unidad falla sus comprobaciones.
- **Servicios retirados reemplazados** (segunda ronda; consulte [Segunda ronda: principales riesgos](#second-round-top-risks)):
  - Las lecciones 9 y 10 usaban GitHub Models, retirado el 2026-07-30. Ahora leen `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL`, y documentan Microsoft Foundry y Ollama (gratis, local).
  - La lección 5 usaba la API CO2 Signal, que ya no resuelve. Ahora llama a la [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/), gratuita y sin clave.

### Cómo se validó

1. **Localmente.** Cada unidad se instaló desde un estado limpio (`npm ci`) y luego se sometió a lint, compilación y pruebas. Se ejecutaron las suites completas de Playwright y pytest (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Se ejecutó cada trabajo de lección de `lesson-ci.yml` como `workflow_dispatch`, una lección por ejecución: 14 de 14 en verde, 61–127 s cada una. Dos ejecuciones adicionales de act:
   - Una **prueba negativa**: al quitar la etiqueta `<script>` de la solución de la lección 2 del juego espacial, el trabajo falla en «Pruebas de navegador». También carga el artefacto de seguimiento `playwright-06-space-game` y el resumen muestra `❌ failure`.
   - Una **simulación de inserción** de `dorny/paths-filter`: una inserción que solo modifica el README selecciona únicamente `00-docsify-site`, y una inserción que solo modifica los datos del cuestionario selecciona únicamente `quiz-app`.
3. **Una ejecución real de GitHub.** Se insertó la rama en el fork `leestott/Web-Dev-For-Beginners` y el borrador de PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) activó `pull_request`. [Ejecución de Lesson CI 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (intento 2, head `f0608119`) aprobó los 16 trabajos en unos 2 minutos: Pick lessons, 14 lecciones y CI summary. No se pudo insertar la rama en `microsoft/Web-Dev-For-Beginners` (HTTP 403: el token no está autorizado mediante SAML para la organización).
4. **La ejecución final de GitHub, después de la segunda ronda.** [Ejecución de Lesson CI 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, head `04f9b8c6`) aprobó los 16 trabajos, incluida la prueba en vivo de Carbon Intensity contra la API real. La ejecución anterior, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) en `31a8fc33`, falló únicamente en esa prueba en vivo, porque la API rechaza `SW1`; `04f9b8c6` lo corrigió.
5. **Después de la ronda de seguridad.** [Ejecución de Lesson CI 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, head `9bb3257d`) aprobó los 16 trabajos, incluida la prueba en vivo. El PR del fork [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) también ejecutó correctamente en verde ambos flujos de trabajo de solicitud de incorporación de cambios en `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) y [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Seguimiento de la documentación tras #1988 (2026-12-09)

El repositorio ascendente fusionó [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) en `b48f085c`. El seguimiento abarca los 98 archivos Markdown en inglés, incluido el registro de cambios, la guía de agentes, las plantillas de GitHub y la guía de pruebas. Se excluyen las traducciones generadas. Los 98 aprobaron las reglas de lint del curso y una comprobación local de archivos, imágenes y fragmentos de encabezados. Las 24 lecciones principales se mostraron en Chromium con enlaces a los 48 cuestionarios correspondientes. Ejecutamos juntos los dos archivos de Python documentados de la lección de chat con un proveedor falso, incluidos dos mensajes sucesivos y un error de mensaje en blanco.

Las comprobaciones detectaron problemas que las comprobaciones de existencia de archivos por sí solas no pueden detectar: diez enlaces a cuestionarios llevaban a un índice en lugar de al cuestionario, los bloques de código de los juegos absorbían instrucciones posteriores y los ejemplos del chat llamaban a funciones de Flask en una aplicación FastAPI. Los ejemplos de juego corregidos también se ejecutaron juntos y movieron la nave en respuesta a los eventos documentados. [Lesson CI del fork](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) aprobó los 16 trabajos en `0b932011`.

Una comprobación local satisfactoria **no** demuestra que se pueda acceder a un servicio externo ni que cada fragmento de código ilustrativo sea un programa independiente. El [informe completo de enlaces del ejecutor](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) comprobó Markdown y HTML: 1.047 apariciones de enlaces, 24 errores y un tiempo de espera. La mayoría de los errores fueron HTTP 403 o 429; uno era una URL de desarrollo local. Los dos destinos de insignias con la sesión cerrada devolvieron 404 (consulte #1968 más abajo) y el enlace corto de IoT en la lista generada del curso devolvió 400. No cuente las solicitudes bloqueadas como enlaces verificados. Los problemas están deshabilitados en el fork, por lo que el informe aparece en el resumen de la ejecución y no en un problema del fork.

**Triage ascendente en `b48f085c`:** 43 problemas identificados previamente se habían cerrado; 16 seguían abiertos en esa fecha. No cierre una solicitud solo porque se hayan modificado sus archivos. Por ejemplo, trasladar los datos del cuestionario no incluyó los idiomas solicitados en #1681. La lista de verificación opcional de autoestudio para #1840 se fusionó posteriormente en [#1989](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1989) en `1a2f0e4d`. Esa fusión no incluyó las correcciones siguientes.

| PR abiertos revisados | Disposición recomendada | Pruebas en el repositorio ascendente `main` |
| --- | --- | --- |
| #1971 | Cerrar como reemplazado | La lección del banco ya enlaza a `codepen.io`. |
| #1969, #1936, #1961, #1798 | Cerrar como reemplazados | Las lecciones en inglés ya apuntan a la guía funcional de Narrator y al manual de KF6 Konsole. |
| #1962, #1802, #1775 | Cerrar como reemplazados | La lección de chat ya no usa el área de pruebas de Models; Docsify tiene un doctype inicial y un script HTTPS; los flujos de trabajo afectados se eliminaron o ya no tienen pasos sin fijar. |
| #1968 | Candidato a fusión tras las comprobaciones y revisión obligatorias del repositorio ascendente | El diff completo modifica dos destinos de insignias. Ambas URL antiguas devolvieron 404 con la sesión cerrada; se puede acceder a la página principal propuesta del repositorio. El parche se aplica sin problemas. |
| #1799, #1931 | No cerrar como duplicados | El primero también elimina el estilo de error obsoleto; el segundo modifica enlaces traducidos además de los del inglés. Esos cambios no están todos en `main`. |

Este es un registro de triage, no una afirmación de que se hayan cambiado los estados de los PR: la credencial ascendente no pudo cerrar ni siquiera el duplicado verificado de CodePen (HTTP 403). Compruebe el estado actual antes de actuar, especialmente en el caso de los PR de Dependabot que se cierran automáticamente.

## Diseño del flujo de trabajo

**Elección: un flujo de trabajo de matriz con `dorny/paths-filter` y un flujo de trabajo reutilizable, no un archivo invocador por lección.**

- [`tests/lessons.json`](../../tests/lessons.json) es la única lista de lecciones. [`tests/ci/lessons.mjs`](../../tests/ci/lessons.mjs) la convierte en los filtros de paths-filter y la matriz de trabajos, de modo que añadir una lección requiere una entrada JSON y un archivo de especificación. Catorce archivos invocadores casi idénticos acabarían divergiendo.
- Cada solicitud de incorporación de cambios informa un único **CI summary**. Los encargados del mantenimiento pueden exigirlo en lugar de 14 nombres de trabajo. Las lecciones sin cambios no se ejecutan.
- [`.github/workflows/_lesson-ci.yml`](../../.github/workflows/_lesson-ci.yml) (`workflow_call`) recibe las entradas obligatorias `lesson-path`, `type`, `node-version` y `python-version`, además de `lesson`, `spec`, `pytest`, `packages`, `markdown` y `live`. Sus pasos se ejecutan en este orden:
  1. Aplicar lint al Markdown.
  2. Comprobar los enlaces entre archivos (sin conexión).
  3. Instalar con `npm ci` (o pip).
  4. Analizar el código.
  5. Compilar.
  6. Pruebas unitarias.
  7. Playwright.
  8. Pruebas de servicios en vivo (solo schedule y dispatch): las pruebas de LLM y las pruebas del navegador `@live`.
  9. Subir trazas en caso de fallo.
  10. Registrar el resultado.
- [`.github/workflows/lesson-ci.yml`](../../.github/workflows/lesson-ci.yml):
  - **Activadores:** todas las PR; pushes filtrados por ruta a `main`; los lunes a las 03:17 UTC; y dispatch manual con una lista opcional de `lessons`. Dentro del workflow, `some-with-excludes` selecciona las lecciones afectadas e ignora las traducciones generadas. Una PR que solo contiene traducciones o que no está relacionada obtiene un resumen, no una comprobación pendiente de forma permanente.
  - **Trabajos:** `changes` selecciona la matriz `lesson`; `native` prueba los backends en Windows y macOS en ejecuciones completas programadas/manuales; `devcontainer` inicia la imagen real del curso en ejecuciones completas y ante cambios en los contenedores. `ci-summary` informa de los resultados y falla si una comprobación del entorno falla o si falta una lección o esta falla.
  - Todas las acciones están fijadas a un SHA de commit completo con un comentario de versión.
  - Permisos: `contents: read` en el nivel superior. El trabajo `changes` también obtiene `pull-requests: read`, que paths-filter necesita para enumerar los archivos de una PR.
  - `concurrency` cancela las ejecuciones de PR reemplazadas.
  - Las cachés de npm y pip se basan en los archivos de bloqueo y los requisitos.
  - Los checkouts usan `persist-credentials: false` y omiten las carpetas de traducciones.
- Las **pruebas de servicios en vivo** solo se ejecutan en `schedule` y `workflow_dispatch`, con `LIVE_NETWORK=1`. Las pruebas de LLM leen `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` y `vars.LLM_MODEL`, y se omiten con un motivo si falta alguno. La prueba del navegador `@live` llama a la API real de Carbon Intensity, que no necesita clave. Las solicitudes de incorporación de cambios nunca necesitan secretos ni llaman a servicios reales.
- El trabajo de docsify compila el PDF de las lecciones (`npm run convert`) y guarda el artefacto `english-course-pdf` durante 30 días. El [PDF incluido en el repositorio](../../pdf/readme.pdf) no requiere iniciar sesión ni caduca.

Cómo ejecutar las pruebas localmente y añadir una lección: [`tests/README.md`](tests/README.md) y la nueva sección «CI y pruebas» de [CONTRIBUTING.md](CONTRIBUTING.md).

## Matriz de cobertura de workflows

### Antes

El único workflow que afectaba al contenido de las lecciones era `links.yml`. Se ejecuta semanalmente, no en las solicitudes de incorporación de cambios, y comprobaba también todas las traducciones, por lo que una ejecución tardaba aproximadamente 1 h y 27 min. Ningún workflow instalaba, compilaba, analizaba ni probaba ninguna lección.

| Lección / unidad | Compilación | Prueba | Análisis | Comprobación de enlaces | Activado por PR | Archivo del workflow | Estado de la última ejecución |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 sitio docsify (raíz) | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | ✅ correcto, 2026-12-06 ([ejecución 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | semanal | ❌ | links.yml | igual |
| 2-js-basics | n/a | n/a | ❌ | semanal | ❌ | links.yml | igual |
| 3-terrarium | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 4-typing-game | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 5-browser-extension | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 6-space-game | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 8-code-editor | n/a | n/a | ❌ | semanal | ❌ | links.yml | igual |
| 9-chat-project | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| 10-ai-framework-project | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |
| Git-Basics | n/a | n/a | ❌ | semanal | ❌ | links.yml | igual |
| quiz-app | ❌ | ❌ | ❌ | semanal | ❌ | links.yml; el workflow de SWA nunca se ejecutó | 0 ejecuciones |
| memory-game | ❌ | ❌ | ❌ | semanal | ❌ | links.yml | igual |

### Después

Todas las filas usan `lesson-ci.yml` → `_lesson-ci.yml`. La evidencia original de GitHub/act corresponde a la [primera ejecución completa tras la migración del proveedor](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537). La [ejecución de corrección](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548) prueba el código actualizado. La comprobación semanal de enlaces externos es independiente de estos trabajos de lecciones.

| Lección / unidad | Tipo | Compilación | Prueba | Análisis | Comprobación de enlaces | Activado por PR | Última ejecución |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (raíz) + `npm run convert` (PDF) | 3 Playwright | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | contenido | n/a | n/a | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | contenido | n/a | n/a | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | estático | n/a (sin compilación) | 1 Playwright | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | estático | n/a (sin compilación) | 2 Playwright | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extensión | `npm ci` + compilación de webpack (inicio y solución) | 3 Playwright (MV3 sin empaquetar), +1 en vivo | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | estático | n/a (sin compilación) | 12 Playwright | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint, Prettier + markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | contenido | n/a | n/a | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | instalación de pip | 8 pytest + 2 Playwright (+1 en vivo) | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | instalación de pip | 3 pytest (+3 en vivo) | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| git-basics | contenido | n/a | n/a | markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 8 Playwright | ESLint + markdown | sin conexión | ✅ | ✅ GitHub; act probó originalmente 7 |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | sin conexión | ✅ | ✅ GitHub, ✅ act |

Las sublecciones 1–4 de 7-bank-project y las lecciones 1–3 de 5-browser-extension solo contienen contenido. Están cubiertas por las comprobaciones de markdown y de enlaces de su lección; el código ejecutable está en `api/`, `solution/` y `start/`.

## Inventario de workflows

| Workflow | Propósito | Cambios en las acciones | Permisos | Estado |
|---|---|---|---|---|
| `_lesson-ci.yml` | Trabajo reutilizable de instalación, análisis, compilación y pruebas para una lección | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (todas fijadas por SHA, runtime node24) | `contents: read` | **Añadido** |
| `lesson-ci.yml` | Selecciona las lecciones modificadas, ejecuta la matriz, añade comprobaciones nativas/de backend y de contenedores, e informa del resumen en cada PR | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2; los trabajos nativos reutilizan setup-node/setup-python fijados | `contents: read`; `pull-requests: read` solo en `changes` | **Añadido** |
| `links.yml` | Comprobación semanal de enlaces externos; abre una incidencia solo cuando las incidencias están habilitadas | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 sin cambios. Checkout parcial solo en inglés, `--root-dir`, tiempo de espera de 30 min. Los enlaces sin resolver hacen que la ejecución falle incluso en forks. | antes solo `issues: write` en el nivel del trabajo → `contents: read` en el nivel superior, trabajo `contents: read` + `issues: write` | **Informes corregidos**; se mantienen los hallazgos externos |
| `lock.yml` | Bloquea las incidencias cerradas | `OSDKDev/lock-issues` v1.1 (runtime node12, sin mantenimiento) → `gh issue lock` con GitHub CLI preinstalado | antes ninguno (valor predeterminado del repositorio) → `{}` en el nivel superior, trabajo `issues: write` | **Corregido** |
| `stale.yml` | Marca las incidencias y PR obsoletas | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | antes solo en el nivel del trabajo → `{}` en el nivel superior, trabajo `issues`/`pull-requests: write` | **Corregido** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Implementar quiz-app en Azure SWA | — | no tenía ninguno | **Eliminado.** Su único activador era `workflow_dispatch`, pero `if` de su trabajo requería un evento `push` o `pull_request`, por lo que nunca podía ejecutarse (0 ejecuciones en total). Además, usaba checkout v3. Ahora Lesson CI compila y prueba quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | Incidencia diaria de estado del agente gh-aw; programación diaria y dispatch manual, sin filtros de ruta; trabajos de activación, agente, detección, safe_outputs y conclusión | Se eliminaron el workflow generado y su fuente, incluida su acción obsoleta de Node 20 download-artifact | antes `{}` en el nivel superior, permisos de lectura del agente, safe outputs `issues: write` y conclusión `discussions`/`issues`/`pull-requests: write` → eliminados | **Eliminado.** [La ejecución 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) falló el 2026-12-08: "La acción 'Execute GitHub Copilot CLI' agotó el tiempo de espera después de 20 minutos", seguida de la ausencia del artefacto `agent-output`. Este workflow opcional de informes no proporcionaba cobertura de compilación ni de pruebas para las lecciones. |
| `curriculum-build-validation.yml` | Añadido upstream en [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) mientras esta rama estaba abierta. En las PR que afectan a quiz-app, memory-game o la extensión, vuelve a compilar cada bundle de producción y comprueba el resultado con `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 y Node 22.23.5 → 26, para coincidir con los demás workflows y los campos `engines` | `contents: read` (sin cambios) | **Corregido.** Las 10 ejecuciones upstream del 2026-12-09 fallaron, incluida la propia de #1982: `src/index.js` de la extensión inicial solo contiene comentarios para quienes aprenden, por lo que webpack genera un `dist/main.js` vacío y la comprobación de que no esté vacío falló. Ahora la fila inicial establece `allow-empty`, lo que sigue exigiendo que la compilación regenere el archivo. Se solapa con Lesson CI, que también compila y prueba estas unidades en el navegador. |
| `.github/dependabot.yml` | Actualizaciones semanales | **Añadido:** github-actions; npm para `/`, la extensión `start` y `solution`, bank `api`, `memory-game`, `quiz-app` y `tests` (minor y patch agrupados; se ignoran los alias de CDN y las versiones major de docsify); pip para `tests/python`; devcontainers. Período de espera de 7 días. | n/a | **Añadido** |

Todos los workflows pasan actionlint 1.7.12 con shellcheck.

### Por qué se eliminó la automatización del estado diario

La ejecución upstream enlazada arriba se volvió a comprobar el 2026-12-09. Falló después de 21 minutos y 58 segundos, con un tiempo de espera de 20 minutos de Copilot CLI y un error posterior por un artefacto faltante. También informó entradas `depth` no válidas para checkout y una acción obsoleta de Node 20. Su propósito era crear una incidencia de estado redactada por IA, no validar el contenido del currículo.

Se eliminaron tanto `.github/workflows/daily-repo-status.lock.yml` como `.github/workflows/daily-repo-status.md`. Mantener el código fuente Markdown permitiría que un `gh aw compile` posterior regenerara la programación defectuosa. La eliminación detiene los fallos recurrentes sin adivinar un tiempo de espera mayor, exigir `COPILOT_GITHUB_TOKEN` ni reemplazar la función de informes con una implementación no verificada. Se mantienen Lesson CI y los workflows de enlaces, elementos obsoletos y bloqueo de incidencias.

Tras la eliminación, las cinco definiciones de workflow restantes pasaron actionlint con shellcheck, el informe pasó markdownlint y una búsqueda de `.github/workflows` no encontró referencias restantes a la automatización eliminada. Ningún código de estudiante ni archivo de traducción cambió en esta reparación.

Esto es una eliminación, no una reparación satisfactoria del workflow anterior. Las ejecuciones fallidas históricas siguen siendo visibles y la programación diaria upstream continúa hasta que la eliminación se fusione en `main`. No se envió nada a ninguna rama predeterminada ni se cambió ninguna configuración de workflow del repositorio. La reintroducción de informes de estado opcionales con IA debería ser un cambio de mantenimiento independiente y validado.

## Tabla de versiones

Los valores de «Latest» se consultaron el 2026-12-09:

| Fuente | Cómo se consultó |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (la entrada más reciente con `lts` establecido; la entrada más reciente que no es una versión preliminar es la misma versión) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | la etiqueta de lanzamiento de GitHub de cada acción se resolvió a su SHA de confirmación |
| **devcontainer** | el manifiesto de devcontainers/images y las etiquetas `ghcr.io/devcontainers/features` |

### Entornos de ejecución y entorno

| Componente | Antes | Ahora | Última versión disponible | Fuente |
|---|---|---|---|---|
| Node.js (CI `node-version`) | sin CI para las lecciones | `26` | 26.15.0 "Lithium", LTS activa, publicado el 2026-12-07 | nodejs.org |
| Node `engines` (inicio/solución de la extensión) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (API bancaria) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, pruebas) | ninguno | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | sin CI para las lecciones | `3.15` (Linux); `3.12` (matriz de backend nativo) | 3.15.3 | manifiesto de python-versions |
| Python (README de lecciones) | no se especificaba | 3.12 o posterior; incluye entornos virtuales específicos del shell | 3.15.3 | manifiesto de python-versions |
| Imagen del contenedor de desarrollo | `universal:2` | `universal:6` | 6.1.16 | manifiesto de devcontainers/images |
| Función Node del contenedor de desarrollo | ninguna | `node:2` con `version: 26` (Node 26.15.0, npm 11.21.3 verificados) | función 2.1.2 | etiquetas ghcr.io; compilación `@devcontainers/cli` 0.92.0 en `base:noble` |
| Extensiones del contenedor de desarrollo | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot se integró en Copilot Chat a principios de 2026; Azure Account quedó obsoleta en enero de 2025 | blog de VS Code 2025-11-04; README de vscode-azure-account |
| Manifiesto de la extensión del navegador | MV3 | MV3 (no se necesita ningún cambio) | MV3 es la versión actual del manifiesto de Chrome | documentación de extensiones de Chrome (developer.chrome.com está bloqueado desde el entorno aislado, por lo que no se volvió a consultar en esta fecha) |

La primera comprobación local usó `base:noble` porque el host no tenía espacio en disco. Posteriormente, el [trabajo del contenedor de desarrollo alojado](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333327548/job/148407698776) compiló e inició la configuración `universal:6` real y verificó Node 26 y `gh` dentro de ella.

### Paquetes npm

| Componente | Antes | Ahora | Última versión disponible | Fuente |
|---|---|---|---|---|
| express (API bancaria) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (API bancaria, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Bloqueado: el peer `eslint` de eslint-plugin-react es `^3 … ^9.7` | npm |
| prettier (API bancaria) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (extensión) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (extensión) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (extensión) | ^1.15.0 | eliminado (primera ronda: ^1.22.0). La extensión ahora usa el `fetch` integrado. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, sitio raíz) | `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js` sin versión. En docsify 5.x, `lib/` contiene una compilación heredada 4.13.1, por lo que el sitio ejecutaba código de docsify 4 | `docsify@5.1.0/dist/docsify.min.js`, fijado con SRI (primera ronda fijó 4.13.1) | 5.1.0 | etiquetas dist-tags de npm `docsify` y el tarball 5.1.0, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (flotante) | fijado en 0.9.0 con SRI | 0.9.0 | npm |
| docsify-to-pdf (dependencia de desarrollo raíz) | 0.0.5 | eliminado: reemplazado por `scripts/build-pdf.mjs` | 0.0.5, última publicación 2020-04-03 (sin mantenimiento) | npm |
| marked (raíz, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (raíz, PDF) | — | 1.65.2 (exacto, igual que `tests/`, así que ambos usan la revisión Chromium 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4 y tres versiones 6.x | 7.3.1 de jsDelivr, coincidente con el espejo de npm y SRI | 7.3.1 | `npm view @fortawesome/fontawesome-free version`, [versión](https://github.com/FortAwesome/Font-Awesome/releases/tag/7.3.1), 2026-12-09 |
| Servidor estático de banco | lite-server 2.6.1 | http-server con fallback para SPA | http-server 14.1.1 | `npm view http-server version`, 2026-12-09 |

### Paquetes de Python, modelo de IA y acciones

| Componente | Antes | Ahora | Última versión disponible | Fuente |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | sin fijar en los README | README sin cambios; CI fija 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | igual | PyPI |
| langchain / langchain-openai / requests | sin fijar | CI fija 1.5.3 / 1.8.8 / 2.34.2 | igual | PyPI |
| Endpoint y modelo de IA (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. Los README muestran Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) y Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models se retiró por completo el 2026-07-30 | registro de cambios de GitHub, 2026-07-01; endpoint de Foundry `/openai/v1` y `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md` y `gemma4:e4b` en su `integration/reg_release_test.go` (todo consultado el 2026-12-09) |
| API de datos de carbono (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (el DNS ya no resuelve) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: gratis, sin clave, CORS (`access-control-allow-origin: *`), CC BY 4.0. Área de ejemplo `SW1A` | Electricity Maps, sucesora de CO2 Signal, requiere un plan de pago o una prueba de 14 días | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), consultado el 2026-12-09; respuestas en vivo desde un ejecutor de GitHub el 2026-12-09 |
| Herramientas de pruebas (nuevas) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | igual | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | versiones de GitHub |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | versiones de GitHub |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | versiones de GitHub |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | Versiones de GitHub |
| OSDKDev/lock-issues | v1.1 (node12) | eliminado (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | igual | Versiones de GitHub |

## Resultados por muestra

«Antes» es el resultado en `main` en `93b9967a`. La instalación y la compilación se ejecutaron desde una carpeta limpia. Las comprobaciones del navegador son las especificaciones de Playwright en [`tests/specs/`](../../tests/specs).

| Ruta | Instalación | Compilación | Ejecución | Comprobación del navegador | Antes → después y qué fallaba |
|---|---|---|---|---|---|
| `index.html` + `docs/` (sitio de docsify) | raíz `npm ci`: ❌ EINTEGRITY → ✅ | PDF de las lecciones: `npm run convert` ✅ (24 lecciones, 449 páginas) | ✅ | 3/3 ✅ | ❌ → ✅. Un `<link>` de Google Fonts antes de `<!DOCTYPE>` forzaba el modo quirks. Una etiqueta HTML dentro de la configuración `<script>` impedía que se ejecutaran `window.$docsify` (nombre, barra de navegación, alias). Los 18 enlaces de la barra de navegación en idiomas distintos del inglés abrían la página 404. docsify no tenía una versión fijada (ahora 5.1.0 `dist/` con SRI). Se reemplazó la herramienta de PDF (auditoría npm de la raíz: 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (las plantas se cargan y se arrastran al frasco) | ✅ → ✅. Se agregó SRI a Font Awesome. README: alternativa para Windows a `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (jugar dos veces, mensaje de letra incorrecta) | ❌ → ✅. Marcadores de posición `<body>`/`<h1>` duplicados y `...existing code...`; la entrada permanecía deshabilitada después de la primera partida. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (se carga sin empaquetar, se muestra la ventana emergente) | ✅ → ✅. Auditoría npm: 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (se muestra la ventana emergente y los datos de carbono de una API simulada; mensaje útil cuando la API rechaza el código postal) + 1 prueba `@live` contra la API real | ❌ → ✅. `calculateColor is not defined` en el paquete de modo estricto, por lo que el envío no hacía nada. Auditoría npm: 8 → 0. La API CO2 Signal que utilizaba ya no existe: ahora usa la API Carbon Intensity gratuita, `fetch` en lugar de axios y `host_permissions` solo para ese host en lugar de `<all_urls>`. La documentación de la API da `SW1` como ejemplo, pero la API activa lo rechaza (400 «No se encontró ninguna coincidencia para el código postal»); las lecciones usan `SW1A`, que funciona. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (se dibujan el héroe y los enemigos) | ❌ → ✅. Faltaba `<script src="app.js">`, así que el lienzo permanecía en blanco. La estrella usaba una fuente que nunca se mostraba. |
| `6-space-game/{3,4,5,6}-*/solution` y todos los iniciadores `your-work` | n/a | n/a | ✅ | 10/10 ✅ (se muestra, las flechas mueven al héroe, fin y reinicio del juego) | ✅ → ✅. |
| `6-space-game/solution` (mejorado) | n/a | n/a | ✅ | 1/1 ✅ (se inicia, responde a las teclas y se pausa) | ❌ → ✅. Un hash SRI incorrecto bloqueaba Font Awesome; el manifiesto y 3 archivos mp3 devolvían 404; `<style>` estaba fuera de `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (archivo de bloqueo no válido) → ✅ | n/a | ✅ | `npm test`, registro/inicio de sesión/transacciones de la API y CORS ✅ | Express 5, ESLint 10, auditoría 5 → 0. `npm run lint` ahora hace cumplir la comprobación de Prettier aprobada. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | Registrarse, iniciar sesión, actualizar `/dashboard`, verificar el nombre de la cuenta, agregar una transacción y gestionar un usuario desconocido ✅ | Usa la API didáctica, no una base de datos de cuentas en el almacenamiento local. Se eliminaron los controladores de formulario duplicados, el selector de tema inactivo y el icono Amount específico de moneda. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ salida 3 → ✅ | 8 pruebas de pytest ✅ (LLM simulado por un servidor falso local) | ❌ → ✅. `uvicorn.run(app, reload=True)` finaliza; `.env` nunca se cargó. Segunda ronda: el endpoint retirado de GitHub Models se reemplazó por la configuración `LLM_*`; los parámetros de muestreo opcionales solo se envían cuando están configurados (los modelos de razonamiento los rechazan). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (se envía un mensaje y se muestra la respuesta; Enter; se rechazan los mensajes vacíos) | ❌ → ✅. `BASE_URL` era la URL de Codespace de un colaborador, con una barra final. Faltaba un manifiesto, que devolvía 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ contra el servidor falso | 3 pruebas de pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. El endpoint de GitHub Models codificado de forma fija está retirado, así que fallaba para los estudiantes. Los scripts ahora leen `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅, entrada de 95.29 kB en lugar de 777.21 kB | ✅ | 8/8 ✅: integridad de datos, finalización, enlace profundo, coincidencias regionales, alternativa en inglés, exactamente un fragmento de idioma persa y contenido RTL | Los 16 archivos de configuración regional están disponibles en una extracción parcial. El navegador descarga solo el seleccionado. No hay advertencias de fragmentos demasiado grandes ni volcados de depuración. Auditoría: 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅, sin descarga de fuentes ni advertencia de raíz inferida | ✅ | 4/4 ✅ (tablero inicial, victoria, volver a hacer clic en una pareja coincidente, tamaño de cuadrícula impar) | `next dev` servía el juego sin crear `AGENTS.md`. Conserva ESLint 9 dentro de los rangos de versiones de pares admitidos por los complementos. Auditoría: 18 → 0. |

Las lecciones que solo contienen contenido pasan la validación markdown y la comprobación de enlaces sin conexión:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- las sublecciones de banca
- las lecciones de extensiones 1–3

Se corrigieron dos errores de markdown:
- En GitHub, a dos tablas de lecciones de banca se les omitía toda la segunda columna (MD056).
- Seis capturas de pantalla de Git-Basics no tenían texto alternativo (MD045).

### Comandos en los archivos README en Windows, macOS y Linux

| Comando del README | Problema | Estado |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | Falla en PowerShell y el símbolo del sistema | **Corregido** (se agregó una alternativa para Windows) |
| `9-chat-project`: activación de venv | Solo mostraba `source ./venv/bin/activate` | **Corregido**: `source` de Bash, `Activate.ps1` de PowerShell, `activate.bat` del símbolo del sistema |
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Solo para Bash | **Corregido**: se muestra PowerShell (`$env:LLM_…`) junto a cada uno, y una opción de archivo `.env` |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | En muchos sistemas macOS y Linux el comando es `python3` | **Corregido**: `python3 -m venv` o `py -3 -m venv` de Windows; `python -m pip` después de la activación |

La matriz de PR se ejecuta en Linux. Además, las ejecuciones semanales/manuales completas instalan y ejecutan las pruebas de la API de banca y las lecciones simuladas 9–10 en Windows y macOS nativos. Esto prueba los backends, no todos los comandos de shell de ejemplo ni el navegador en esos sistemas operativos.

## Seguridad

### npm audit (total, bajo / moderado / alto / crítico)

Se volvieron a comprobar los siete archivos de bloqueo npm el 2026-12-09 después de actualizar los iconos: **0 hallazgos** en cada uno de estos componentes: raíz, iniciador de extensión, solución de extensión, API de banca, cuestionario, juego de memoria y pruebas. Esta es una auditoría del registro, no un acceso a las alertas privadas de Dependabot de Microsoft.

| Paquete | Antes | Después | Notas |
|---|---|---|---|
| raíz (herramientas de PDF) | 17 (1 / 5 / 11 / 0) | **0** | Todos los hallazgos provenían de docsify-to-pdf 0.0.5 (Puppeteer 1.x), así como de sus dependencias docsify-cli 4.4.4 y docsify 4; y `npm audit fix` empeoró el problema. docsify-to-pdf se reemplazó por `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | incluido un hallazgo crítico en next |
| `tests` (nuevo) | — | **0** | La auditoría de segunda ronda encontró 6 (4 / 1 / 1 / 0): el alias `cdn-docsify-4.13.1` incorporaba marked 1.2.9 (tres avisos de ReDoS, p. ej. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), y markdownlint-cli2 incorporaba katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), corregido en 0.18.2). El sitio y el alias se actualizaron a docsify 5.1.0 (marked 18), y una entrada npm `overrides` fija katex 0.19.1 hasta que micromark-extension-math lo permita. |

### Permisos de los flujos de trabajo

| Flujo de trabajo | Antes | Después |
|---|---|---|
| links.yml | trabajo `issues: write` | `contents: read` en el nivel superior; trabajo `contents: read`, `issues: write` |
| lock.yml | **sin bloque** (token predeterminado del repositorio) | `{}` en el nivel superior; trabajo `issues: write` |
| stale.yml | trabajo `issues`, `pull-requests: write` | `{}` en el nivel superior; trabajo sin cambios |
| implementación de SWA | **sin bloque** | eliminado |
| daily-repo-status | `{}` en el nivel superior; permisos de lectura del agente; resultados seguros `issues: write`; conclusión `discussions`/`issues`/`pull-requests: write` | se eliminaron el flujo de trabajo generado y su código fuente, incluida su dependencia del secreto de Copilot y los permisos de escritura |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` para paths-filter) |

Otras medidas de refuerzo:
- Ningún flujo de trabajo necesita un secreto en las solicitudes de incorporación de cambios.
- Todos los checkouts en los flujos de trabajo modificados usan `persist-credentials: false`.
- Todas las referencias a acciones usan un SHA completo.
- El `host_permissions` de la extensión del navegador pasó de `<all_urls>` a solo `https://api.carbonintensity.org.uk/*`.

### Integridad de subrecursos

Todos los `<link>`/`<script>` de CDN fijados en el HTML en inglés ahora tienen `integrity` y `crossorigin`.

El sitio docsify carga `docsify@5.1.0/dist/docsify.min.js`. El `lib/docsify.min.js` del paquete indica la versión 4.13.1: es una compilación heredada de v4 que todavía incluye la versión antigua de marked, así que fijar la versión 5.1.0 con la ruta `lib/` cumpliría `npm audit` sin eliminar el código vulnerable. Las capturas de pantalla de la página de inicio y de una lección con las versiones 4.13.1 y 5.1.0 coinciden, salvo que docsify 5 ya no oculta la primera línea del contenido bajo la barra de navegación. El CSS de Google Fonts se deja sin SRI a propósito: difiere según el navegador, por lo que ningún hash fijo puede coincidir. No se carga ninguna biblioteca obsoleta desde CDN.

## Enlaces rotos encontrados

Solo archivos en inglés. Enlaces locales (de archivo a archivo): **0 rotos**, comprobados con lychee 0.24.2 `--offline` con `--include-fragments` en la documentación.

| Enlace | Ubicación | Estado |
|---|---|---|
| `/translations/<lang>/README` (18 entradas de la barra de navegación) | `docs/_navbar.md` | **Corregido**: todas las entradas que no estaban en inglés abrían la página 404 de docsify |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` líneas 27, 133 | 404 (GitHub Models retirado). **Corregido**: reemplazado por la configuración de Microsoft Foundry y Ollama |
| `https://models.github.ai/inference` | README de 9-chat (×6), `llm.py`; README de 10-ai (×10), `app.py`, `app-chat.py`, `app-tools.py` | Servicio retirado el 2026-07-30; el DNS no se resuelve. **Corregido**: reemplazado por `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` líneas 412, 420; `solution/src/index.js` línea 37 | El DNS no se resuelve. Su sucesor, Electricity Maps, requiere un plan de pago o una prueba de 14 días. **Corregido**: reemplazado por la API gratuita Carbon Intensity |
| `channel9.msdn.com` serie de JavaScript y Node.js | Índice del curso | **Reemplazado** por los programas correspondientes en Microsoft Learn. |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` línea 56 (insignia «Abrir en VS Code», incidencia #1587) | No hay registro DNS desde un ejecutor de GitHub. **Corregido**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | lección 1-1 línea 668 | 404. **Corregido**: `docs.kde.org/stable_kf6/…` (200; `stable5` también da 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | lección 1-3 línea 78 | 404 debido a `/` antes de `?`. **Corregido**: se eliminó la barra (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` línea 956 | 404. **Corregido**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` línea 654 | 404 tras el cambio de marca de Nomensa. **Corregido**: guía de estructura semántica de WebAIM (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | tarea de la lección 5-2 | Numbers API devuelve 404 en todas las rutas; el certificado de Quotable caducó. **Corregido**: Useless Facts API y DummyJSON Quotes, ambas gratuitas y sin necesidad de clave (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | lección 5 (5 archivos), `tests/` | Se agotó el tiempo de espera o se restableció la conexión en tres comprobaciones del ejecutor el 2026-12-09. **Corregido**: la documentación oficial se compila en GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `aka.ms/iot-beginners` | Bloque generado «Otros cursos» | **Mitigado**, no corregido en origen: ahora hay un enlace directo a [el curso de IoT](https://github.com/microsoft/IoT-For-Beginners) antes del bloque. El propietario del acceso directo debe corregir la redirección. |
| `…/stargazers/`, `…/watchers/` | Insignias de la raíz | 404 al cerrar sesión. La corrección corresponde a [upstream #1968](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1968); debe integrarse mediante el proceso de revisión habitual en lugar de reemplazar el trabajo del colaborador. |
| `docs.microsoft.com` | Plan de estudios en inglés y guía de seguridad | Se migraron las referencias a Microsoft Learn, incluidas `/training/` y las rutas de Chromium DevTools. Las URL históricas de este informe son evidencia, no instrucciones para los alumnos. |

La primera comprobación del ejecutor informó de 29 errores en 1,007 apariciones. La [comprobación posterior a #1988](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826) informó de 24 errores y un tiempo de espera agotado. La [primera comprobación de correcciones](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48333326720#summary-148407485908) informó de 22 errores y un tiempo de espera agotado en 1,054 apariciones; ninguna de las URL migradas de Microsoft Learn apareció entre sus errores. La [siguiente comprobación](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48334351188#summary-148411131064) bajó a 16 errores y ningún tiempo de espera agotado tras enlazar directamente la descarga de Node.js, el verificador de IBM y las guías de MDN. También detectó un 404 en la página de historia de CERN de reemplazo, que luego se sustituyó por el artículo de MDN sobre los orígenes de la Web.

En las bifurcaciones con las incidencias desactivadas, el flujo de trabajo omite la creación de incidencias, publica sus hallazgos en el resumen y finaliza con errores si hay enlaces sin resolver. No se añadió ninguna lista de excepciones para 403 o 429. Se mantienen las citas de terceros restantes, los editores interactivos y los botones de implementación de Azure: una denegación automatizada no demuestra que fallen para un alumno, ni que funcionen.

## Resolución de los 16 hallazgos de validación

**11 corregidos, 4 mitigados, 1 requiere un administrador del repositorio.** «Corregido» significa que el defecto informado se corrigió en esta rama. «Mitigado» significa que los alumnos disponen de una forma probada de seguir adelante, pero el servicio subyacente o la restricción de dependencia siguen existiendo. Estas cifras corresponden a los 16 hallazgos originales, no al número de incidencias de GitHub ni a la cantidad de enlaces externos.

| # | Hallazgo | Estado | Cambio y evidencia |
|---|---|---|---|
| 1 | Coste del proveedor de modelos y hardware | Mitigado | El [ejercicio de eco local](10-ai-framework-project/solution/README.md#practice-without-a-model) no requiere ni una cuenta ni descargar un modelo. Practica el uso de mensajes, no la generación real de lenguaje. Ambos proyectos siguen siendo compatibles con Foundry y Ollama; el conjunto de pruebas simulado cubre las llamadas a herramientas sin cobrar a nadie. |
| 2 | Los datos de carbono solo cubren Gran Bretaña | Mitigado | La [descripción general de la extensión](5-browser-extension/README.md) ahora distingue las emisiones previstas del consumo doméstico. Los alumnos de cualquier lugar pueden comparar `SW1A` y `RG41` sin proporcionar una dirección ni pagar por una clave. No se afirma que los datos sean mundiales. |
| 3 | Instrucciones del proyecto ausentes o no coincidentes | Corregido | La solución de IA ahora ejecuta los scripts reales; la guía de memoria explica el tablero; la guía de mecanografía usa `index.js` y `index.css` de la solución. Las guías del juego espacial se corrigieron en #1989. |
| 4 | PDF publicado con fecha de 2021 | Corregido | Se reemplazó el [PDF confirmado](../../pdf/readme.pdf): 24 lecciones principales, 449 páginas. Chromium verificó las 44 ilustraciones locales; 13 vistas previas remotas se convirtieron en enlaces de video descriptivos en los que se puede hacer clic. CI compila un artefacto descargable actualizado y falla si faltan imágenes. |
| 5 | Configuración de Python y diferencias entre sistemas operativos | Corregido | Se añadieron Python 3.12 como versión mínima, ejecutores específicos para cada plataforma y la activación. CI nativo instala y prueba la API bancaria y los dos proyectos de Python sin una clave real. |
| 6 | Controles bancarios inactivos y moneda engañosa | Corregido | Se eliminó el control inactivo; los colores siguen respetando las preferencias del sistema. El panel muestra el usuario real de la cuenta y etiqueta Amount sin presuponer una moneda. La prueba del navegador inicia sesión y actualiza el panel. |
| 7 | Actualización importante de Font Awesome | Corregido | Siete puntos de entrada HTML en inglés y la tarea del currículum usan el mismo CSS/SRI 7.3.1. Las 62 clases de iconos referenciadas existen en la hoja de estilos fijada. La prueba del lienzo requiere una fuente sólida v7 coincidente, no solo un glifo alternativo. |
| 8 | Falta el persa, paquete del cuestionario cargado de forma anticipada y estado obsoleto | Corregido | Los 16 idiomas se cargan bajo demanda. La prueba en persa comprueba la pregunta real, la dirección RTL y una solicitud de idioma. El tamaño de entrada se redujo de 777.21 a 95.29 kB; el fragmento de idioma más grande era de 74.06 kB. |
| 9 | Advertencia de raíz de Next, guía generada y dependencias pares de ESLint | Mitigado | El juego ahora tiene una raíz explícita, no usa fuentes en línea durante la compilación y no genera `AGENTS.md` en un inicio real de `next dev`. Mantén ESLint 9 hasta que `eslint-plugin-react`, `eslint-plugin-import` y `eslint-plugin-jsx-a11y` declaren compatibilidad con ESLint 10 (`npm view … peerDependencies.eslint`, 2026-12-09). |
| 10 | Channel 9 y dominios antiguos de Microsoft Docs | Corregido | Se reemplazaron las dos referencias a Channel 9 y los enlaces a dominios antiguos en los archivos de los cursos en inglés. Consulta [enlaces rotos y comprobaciones externas restantes](#dead-links-found); los bloqueos HTTP no se cuentan como éxitos verificados. |
| 11 | El traductor puede regenerar patrones dispersos sin anclajes | Mitigado | Los datos del cuestionario están en `locales/`: tanto los patrones dispersos generados como los anclados los conservan. CI excluye solo las rutas generadas y sigue seleccionando los cambios en los datos del cuestionario. No se editó ningún bloque generado ni traducción. |
| 12 | Errores del formateador bancario | Corregido | Se formatearon los dos archivos de API que fallaban. `npm run lint` ahora comprueba tanto ESLint como Prettier en CI. |
| 13 | El script de pruebas de la extensión siempre falla | Corregido | Se eliminó el marcador de posición de ambos paquetes. La descripción general enlaza a las pruebas reales de la ventana emergente de Chromium desempaquetada y documenta los requisitos previos de compilación. |
| 14 | Servidor de desarrollo bancario obsoleto | Corregido | Ambas guías usan `http-server` con una alternativa para aplicaciones de una sola página. La prueba de la solución usa las mismas opciones y verifica que `/dashboard` se mantenga tras actualizar. |
| 15 | Reglas de encabezados desactivadas | Corregido | Se activaron MD001 y MD023 y se corrigieron los seis archivos señalados. Los 98 archivos Markdown en inglés bajo seguimiento pasan las reglas ampliadas. |
| 16 | Configuración upstream y comprobación manual de enlaces | **Acción administrativa** | Se activó el flujo de trabajo externo. Ahora, todas las solicitudes de cambios informan `CI summary`, incluso cuando no se modificó ninguna lección. Un responsable de mantenimiento de Microsoft debe verificar la comprobación requerida y la configuración de las alertas de Dependabot y las actualizaciones de seguridad. Los endpoints de protección y alertas devolvieron HTTP 403; no se cambió ninguna configuración y no se afirma haber cerrado ninguna alerta. |

### Notas para colaboradores que usan act

act v0.2.99 tiene tres problemas con estos flujos de trabajo. Ninguno ocurre en los ejecutores de GitHub.

- `actions/upload-artifact` v7 falla con el servidor de artefactos de act (campo `mime_type` desconocido; `sig` sin relleno). La solución es un parche de dos líneas para act, que aún no se ha incorporado upstream.
- En modo host (`-P ubuntu-latest=-self-hosted`), los trabajos de matriz de flujos reutilizables se ejecutan simultáneamente incluso con `--concurrent-jobs 1`, así que `playwright install --with-deps` puede entrar en conflicto con el bloqueo de apt. Ejecuta una lección por invocación de act con `--input lessons=<id>`.
- act no ejecuta un trabajo con `if: always()` después de que falle un trabajo `needs`, así que el resumen de CI solo aparece en ejecuciones exitosas. En GitHub siempre se ejecuta.

## Segunda ronda: principales riesgos

Tras el primer informe, se corrigieron en la misma rama las cinco incidencias abiertas de mayor riesgo.

| Riesgo | Qué cambió | Comprobado por |
|---|---|---|
| GitHub Models, utilizado en las lecciones 9 y 10, se retiró el 2026-07-30 | `llm.py` y los tres scripts de la lección 10 leen `LLM_BASE_URL`, `LLM_API_KEY` y `LLM_MODEL` y muestran un mensaje claro si falta alguno. `call_llm` de la lección 9 envía `temperature`, `max_tokens` y `top_p` solo si están definidos, porque los modelos de razonamiento los rechazan. Los archivos README reemplazan los pasos del token y del área de pruebas por la configuración de Microsoft Foundry y Ollama, tanto para bash como para PowerShell. El archivo `.gitignore` de la raíz ignora `.env`. | 11 pruebas de pytest con un servidor OpenAI falso local; 4 pruebas en vivo en ejecuciones semanales y manuales |
| La API CO2 Signal que usaba la lección 5 ya no existe | La extensión llama a la [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) gratuita con `fetch`, así que no necesita una clave de API ni axios. La ventana emergente solicita un área de código postal del Reino Unido, que se guarda como `regionName`. `host_permissions` solo cubre ese host. Las lecciones 1–3 y los README de descripción general, inicio y solución coinciden con el código, y se volvieron a generar las dos capturas de pantalla de la ventana emergente. | 2 pruebas de navegador con simulaciones, además de una prueba `@live` contra la API real en las ejecuciones semanales y manuales. La primera ejecución en vivo falló: la API en producción rechaza el ejemplo `SW1` de la documentación. Una prueba desde un ejecutor de GitHub mostró que `SW1A`, `RG41`, `TF8` y otras 19 áreas funcionan, mientras que `SW1` y `BT1` de Irlanda del Norte no, así que las lecciones cambiaron a `SW1A` y la simulación usa una respuesta real |
| «Clonar sin traducciones» omitía los datos del cuestionario | Se cambió el nombre de `quiz-app/src/assets/translations/` a `locales/`, así que tanto el patrón anclado como el patrón no anclado del traductor lo conservan. Se eliminó la excepción de ruta de CI para la carpeta anterior. | Un clon disperso con `'/*' '!translations' '!translated_images'` conserva los 17 archivos de datos del cuestionario, y quiz-app se compila en él; especificación de quiz-app: 7/7 |
| La solución bancaria no coincidía con las lecciones 2–4 | La solución vuelve a llamar a la API bancaria, como enseñan las lecciones, y solo conserva `savedAccount` en `localStorage`. Los formularios de inicio de sesión y registro estaban conectados dos veces, así que cada envío generaba dos solicitudes; ahora genera una sola. Se eliminó el icono invisible de Pro. | Especificación bancaria 4/4: los datos llegan a la API, la cuenta de ejemplo `test` inicia sesión y los usuarios desconocidos ven el error de la API |
| Las herramientas PDF de la raíz tenían 17 hallazgos de npm audit | Se reemplazaron `docsify-to-pdf` y `docsifytopdf.js` por `scripts/build-pdf.mjs` (marcado y Playwright), con el mismo comando `npm run convert`. CI de las lecciones genera el PDF en el trabajo de docsify. | `npm audit` de la raíz: 0. Ejecución local: 24 lecciones, 449 páginas, 57 imágenes incrustadas |

## Confirmaciones en la rama

| Confirmación | Cambio |
|---|---|
| `15a179b9` fix(docsify) | configuración del sitio, modo de estándares, docsify fijado |
| `da4d9c57` fix(4-typing-game) | marcado duplicado, volver a jugar |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, dependencias, motores |
| `68100be0` fix(6-space-game) | script de la lección 2, SRI de Font Awesome, recursos faltantes |
| `a0ee0f7d` fix(7-bank-project) | archivo de bloqueo de la API, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | registro en la aplicación de solución |
| `0bd07c01` fix(9-chat-project) | `python api.py`, URL del frontend |
| `b458db92` fix(quiz-app) | alternativa de configuración regional y datos |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | guía de traducción, flujo de trabajo de ejemplo |
| `e48b21e8` fix(memory-game) | clics en pares coincidentes |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | archivo de bloqueo |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | barra de navegación |
| `fefd3870` fix(docs) | tablas bancarias, texto alternativo |
| `8dab9d74` test | infraestructura de pruebas de Playwright y pytest |
| `1b39c04e` ci | CI de las lecciones |
| `528828cb` ci | flujos de trabajo existentes |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI y pruebas |
| `da0cb08b` fix(readme) | patrones de sparse-checkout |
| `f0608119` ci(quiz-app) | ejecutar CI cuando cambien los datos del cuestionario |
| `c901322e` docs(3-terrarium) | comando de Windows |
| `98bdebb7` docs | informe de validación |
| `0aa2734b` ci(daily-repo-status) | eliminar el flujo de trabajo diario de informes defectuoso y su código fuente |
| `5890587b` fix(9-chat-project) | Microsoft Foundry u Ollama en lugar de GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | configuración de `LLM_*` |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tests) | `@live` pruebas de navegador en las ejecuciones semanales y manuales |
| `682af5cc` fix(quiz-app) | datos del cuestionario en `locales/` |
| `6b61167b` fix(7-bank-project) | la solución usa la API bancaria |
| `d37ddec2` chore(root) | el script PDF reemplaza docsify-to-pdf |
| `31a8fc33` docs | actualización del informe para la segunda ronda |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, un área aceptada por la API en producción |
| `c9d339b6` docs | ejecución final y hallazgo de SW1A |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | permitir el paquete inicial vacío, Node 26 |
| `141460f1` docs | corrección de la validación de compilación del currículo |
| (ronda de seguridad) fix(docsify-site) | la compilación de docsify 5.1.0 `dist/` y una anulación de katex limpian la auditoría `tests/` |
| (ronda de seguridad) fix(docs) | enlaces en inglés rotos detectados por la comprobación de enlaces del ejecutor, incluido el distintivo de VS Code (#1587) |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->