# Aplicación de cuestionarios

Estos cuestionarios son los cuestionarios previos y posteriores a las clases del plan de estudios de desarrollo web en https://aka.ms/webdev-beginners

## Cómo añadir un conjunto de cuestionarios traducido

Añade una traducción de los cuestionarios creando estructuras de cuestionarios coincidentes en la carpeta `src/assets/locales`. Los cuestionarios canónicos están en `src/assets/locales/en.json`. Los cuestionarios se dividen en varios grupos. Asegúrate de que la numeración coincida con la sección de cuestionarios adecuada. Hay 48 cuestionarios en total en este plan de estudios, numerados a partir del 1, y cada cuestionario tiene exactamente 3 preguntas, cada una con una respuesta correcta.

  
<details>
<summary>Este es el formato de un archivo de traducción:</summary>

```
[
    {
        "title": "A title",
        "complete": "A complete button title",
        "error": "An error message upon selecting the wrong answer",
        "quizzes": [
            {
                "id": 1,
                "title": "Title",
                "quiz": [
                    {
                        "questionText": "The question asked",
                        "answerOptions": [
                            {
                                "answerText": "Option 1 title",
                                "isCorrect": "true"
                            },
                            {
                                "answerText": "Option 2 title",
                                "isCorrect": "false"
                            }
                        ]
                    }
                ]
            }
        ]
    }
]
```
</details>

> Escribe `isCorrect` como la cadena `"true"` o `"false"`, como en `en.json`. La aplicación la compara con la cadena `"true"`.

Nombra el archivo según el idioma del navegador (por ejemplo, `fr.json` o `pt-BR.json`). El [cargador de configuraciones regionales](../../../quiz-app/src/assets/locales/index.js) detecta los archivos JSON en el momento de la compilación. Descarga solo el archivo coincidente: primero busca la etiqueta de idioma completa, luego el idioma y, por último, recurre al inglés. El texto de los cuestionarios en persa se lee de derecha a izquierda; la navegación en inglés mantiene su propia dirección.

## Ejecutar la aplicación de cuestionarios localmente

### Requisitos previos

- [Node.js](https://nodejs.org/) 26 (la versión LTS activa actual) o posterior, y [Git](https://git-scm.com/)

### Instalación y configuración

1. Desde la raíz de la copia de trabajo de tu curso, ve a la aplicación de cuestionarios:

   ```bash
   cd quiz-app
   ```

1. Instala los paquetes y las dependencias de npm

   ```bash
   npm ci
   ```

### Compilar la aplicación

1. Para compilar la solución, ejecuta:

   ```bash
   npm run build
   ```

### Iniciar la aplicación

1. Para ejecutar la solución, ejecuta:

    ```bash
    npm run dev
    ```

### [Opcional] Análisis estático

1. Para comprobar que el código cumple las reglas de lint, ejecuta:

    ```bash
    npm run lint
    ```

## Implementar la aplicación de cuestionarios en Azure 

### Requisitos previos
- Una suscripción de Azure. Regístrate gratis [aquí](https://aka.ms/azure-free).

    _Estimación del costo de implementación de esta aplicación de cuestionarios: GRATIS_

[![Implementar en Azure](https://aka.ms/deploytoazurebutton)](https://portal.azure.com/#create/Microsoft.StaticApp)

Una vez que hayas iniciado sesión en Azure mediante el enlace anterior, selecciona una suscripción y un grupo de recursos y, luego:

- Detalles de Static Web App: Proporciona un nombre y selecciona un plan de hospedaje
- Inicio de sesión de GitHub: Establece GitHub como origen de implementación, inicia sesión y completa los campos obligatorios del formulario:
    - *Organización* – Elige tu organización.
    - *Repositorio* – Selecciona el repositorio del plan de estudios Web Dev for Beginners. 
    - *Rama* - Selecciona una rama (main) 
- Ajustes preestablecidos de compilación: Azure Static Web Apps utiliza un algoritmo de detección para identificar el marco de trabajo que usa tu aplicación. 
    - *Ubicación de la aplicación* - ./quiz-app
    - *Ubicación de la API* -
    - *Ubicación de salida* - dist
- Implementación: Haz clic en 'Revisar y crear' y, luego, en 'Crear'

    Una vez implementada, se creará un archivo de flujo de trabajo en el directorio *.github* de tu repositorio. Este archivo contiene instrucciones sobre los eventos que desencadenarán una nueva implementación de la aplicación en Azure, por ejemplo, _un **push** en la rama **main**_, etc.

    <details>
    <summary>Archivo de flujo de trabajo de ejemplo</summary>

    Este es un ejemplo de cómo podría verse el archivo de flujo de trabajo de GitHub Actions. Azure genera el archivo real, por lo que los nombres y las versiones pueden ser diferentes.

    ```yaml
    name: Azure Static Web Apps CI/CD

    on:
      push:
        branches:
          - main
      pull_request:
        types: [opened, synchronize, reopened, closed]
        branches:
          - main

    jobs:
      build_and_deploy_job:
        runs-on: ubuntu-latest
        name: Build and Deploy Job
        steps:
          - uses: actions/checkout@v7
          - name: Build And Deploy
            id: builddeploy
            uses: Azure/static-web-apps-deploy@v1
            with:
              azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
              repo_token: ${{ secrets.GITHUB_TOKEN }}
              action: "upload"
              app_location: "quiz-app" # App source code path
              api_location: "" # API source code path - optional
              output_location: "dist" # Built app content directory - optional
    ```

    </details>

- Después de la implementación: Cuando finalice la implementación, haz clic en 'Ir a la implementación' y, luego, en 'Ver aplicación en el navegador'.

Cuando la acción de GitHub (flujo de trabajo) se ejecute correctamente, actualiza la página activa para ver tu aplicación.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->