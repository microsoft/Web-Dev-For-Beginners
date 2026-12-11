# Ejecutar código

## Configuración

Usa Python 3.12 o una versión posterior. Abre una terminal en esta carpeta y crea un entorno virtual. En macOS o Linux:

```sh
python3 -m venv venv
source ./venv/bin/activate
```

En Windows, ejecuta `py -3 -m venv venv` y luego `.\venv\Scripts\Activate.ps1` en PowerShell o `venv\Scripts\activate.bat` en el Símbolo del sistema.

## Instalar dependencias

```sh
python -m pip install openai fastapi uvicorn python-dotenv
```

## Elegir un proveedor de modelos de IA

Crea un archivo `.env` en esta carpeta con la configuración de tu proveedor. Consulta [Elegir un proveedor de modelos de IA](../../../README.md#choosing-an-ai-model-provider) para saber cómo obtenerla. Para probar el frontend y el backend sin una suscripción ni descargar un modelo, sigue el [ejercicio de eco local](../../../../10-ai-framework-project/solution/README.md#practice-without-a-model) y usa sus tres valores de práctica.

Microsoft Foundry:

```sh
LLM_BASE_URL=https://<your-resource-name>.services.ai.azure.com/openai/v1/
LLM_API_KEY=<your-foundry-api-key>
LLM_MODEL=gpt-5-mini
```

Ollama (gratis, se ejecuta en tu computadora):

```sh
LLM_BASE_URL=http://localhost:11434/v1/
LLM_API_KEY=ollama
LLM_MODEL=gemma4:e4b
```

## Ejecutar la API

```sh
# Method 1: Direct execution
python api.py

# Method 2: Using uvicorn
uvicorn api:app --host 0.0.0.0 --port 5000 --reload
```

## Probar la API

Visita la documentación interactiva de la API en: `http://localhost:5000/docs`

## Ejecutar el frontend

Deja el backend en ejecución y sigue las [instrucciones del frontend](../../frontend/README.md) en una segunda terminal. Con los puertos locales predeterminados, no necesitas editar ningún archivo JavaScript.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->