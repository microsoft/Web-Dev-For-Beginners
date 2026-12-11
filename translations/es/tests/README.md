# Pruebas de lecciones

Comprobaciones automatizadas para cada lección. Están aquí, no en las carpetas de las lecciones, para que el código que abren los estudiantes no incluya herramientas de prueba.

| Qué | Herramienta | Dónde |
|---|---|---|
| Comprobaciones del navegador: la página carga, no hay errores en la consola y la interacción principal funciona | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Backends de Python con la llamada al LLM reemplazada por una simulación local | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Reglas de estilo de Markdown que cambian cómo se representa una página | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Enlaces entre archivos del repositorio | [lychee](https://lychee.cli.rs/) | lo ejecuta CI |
| Qué lecciones existen y cómo las ejecuta CI | | `lessons.json` |

El [flujo de trabajo de CI de lecciones](../../../.github/workflows/lesson-ci.yml) ejecuta estas comprobaciones en cada solicitud de cambios para las lecciones que han cambiado y para todas las lecciones cada lunes. Su trabajo de **resumen de CI** muestra una tabla de aprobado/reprobado para cada lección.

## Ejecutar las pruebas en tu computadora

Necesitas [Node.js](https://nodejs.org/) 26 (la versión LTS actual) y, para las lecciones de Python, Python 3.12 o posterior. Los comandos funcionan en PowerShell, el Símbolo del sistema, Terminal de macOS y los shells de Linux.

```bash
cd tests
npm ci
npx playwright install chromium
```

Algunas lecciones deben instalarse o compilarse antes de que pueda ejecutarse su prueba del navegador:

| Lección | Ejecuta primero (desde la raíz del repositorio) |
|---|---|
| `5-browser-extension` | `npm ci` y `npm run build` en `5-browser-extension/start` y `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` en `7-bank-project/api` |
| `quiz-app` | `npm ci` y `npm run build` en `quiz-app` |
| `memory-game` | `npm ci` y `npm run build` en `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Después, desde la carpeta `tests`:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Lecciones de Python, desde la raíz del repositorio:

```bash
python -m pytest tests/python -m "not live"
```

Para revisar el estilo de Markdown y comprobar los enlaces locales de una lección, desde la raíz del repositorio:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Instala lychee desde su [página de versiones](https://github.com/lycheeverse/lychee/releases). El trabajo de Docsify también comprueba las guías de la raíz, las plantillas de Markdown de GitHub y este README; las traducciones generadas quedan fuera del alcance. La prueba del navegador abre las lecciones principales desde la barra lateral y comprueba que sus enlaces a cuestionarios coincidan con el orden del curso.

### Pruebas que llaman a un LLM real

Las pruebas marcadas como `live` envían una solicitud real a un endpoint compatible con OpenAI. Se omiten a menos que estén definidas las tres variables de entorno:

| Variable | Ejemplo |
|---|---|
| `LLM_API_KEY` | tu clave (no la incluyas nunca en un commit) |
| `LLM_BASE_URL` | la URL base de `/v1` del endpoint |
| `LLM_MODEL` | el nombre de un modelo que ofrece ese endpoint |

```bash
python -m pytest tests/python -m live -rs
```

CI solo las ejecuta según la programación semanal y en ejecuciones manuales, nunca en solicitudes de cambios. Para activarlas, añade un secreto del repositorio `LLM_API_KEY` y las variables del repositorio `LLM_BASE_URL` y `LLM_MODEL`. Si no están definidas, las pruebas indican «omitido», no «fallido».

### Pruebas del navegador que llaman a una API real

Las pruebas de Playwright etiquetadas como `@live` usan la red real en lugar de simulaciones. La prueba en vivo de la extensión del navegador consulta la [API de intensidad de carbono](https://carbon-intensity.github.io/api-definitions/) gratuita para la zona de código postal `SW1A`. No necesita clave y se omite a menos que `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

En Windows PowerShell, ejecuta `$env:LIVE_NETWORK = "1"` primero y luego `npx playwright test --grep @live`. CI las ejecuta según la programación semanal y en ejecuciones manuales.

### Trabajar sin conexión

- Los archivos de CDN (Font Awesome, docsify) se sirven desde `node_modules`, así que las pruebas del navegador no necesitan internet. Cada versión de CDN que carga una lección necesita un alias correspondiente en `package.json`, por ejemplo `"cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1"`. Dependabot ignora estos alias a propósito: actualízalos junto con el HTML y el hash de integridad de la lección.
- El juego de memoria usa fuentes del sistema, así que `npm run build` no necesita descargar fuentes después de `npm ci`.

## Añadir una prueba para una lección nueva

1. Añade la lección a `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` determina qué pasos de CI se ejecutan:

   | Tipo | Instalar | Revisar estilo del código | Compilar | Pruebas unitarias | Prueba del navegador |
   |---|---|---|---|---|---|
   | `content` (sin código) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (el sitio) | `npm ci` en la raíz | | `npm run convert` (el PDF de las lecciones) | | ✓ |
   | `extension` | `npm ci` en cada uno de `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` en cada uno de `packages` | `npm run lint` (ESLint y Prettier) | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` en cada uno de `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | archivo `pytest` en `pytest` | si se define `spec` |

   Todas las lecciones también reciben la revisión de estilo de Markdown y la comprobación de enlaces. Campos opcionales: `packages` (carpetas de proyectos de npm), `pytest` (un archivo en `python/`), `markdown` (patrones glob que se revisan, valor predeterminado `<path>/**/*.md`) y `watch` (patrones glob que activan la lección, valor predeterminado `<path>/**`).

2. Escribe `specs/11-my-lesson.spec.ts`. Importa `test` y `expect` desde `../helpers/fixtures`: el fixture hace que la prueba falle ante cualquier error no capturado o error de consola, y sirve los archivos de CDN localmente. Comprueba que la página cargue y que funcione la función principal que crea la lección. Usa como punto de partida la especificación existente más parecida.

3. Añade `'11-my-lesson/**'` a la lista de push `paths` en [`lesson-ci.yml`](../../../.github/workflows/lesson-ci.yml). Todas las solicitudes de cambios inician el flujo de trabajo; el manifiesto selecciona solo las lecciones afectadas, y una solicitud de cambios no relacionada o solo de traducción también recibe un **resumen de CI**.

4. Ejecuta la nueva especificación localmente y luego abre tu solicitud de cambios. La tabla del **resumen de CI** mostrará tu lección.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->