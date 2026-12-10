# Ejecuta los ejemplos del marco de IA

Los programas terminados están en [`code/python`](../../../../10-ai-framework-project/code/python). Usa Python 3.12 o una versión posterior. Desde la raíz del repositorio, crea un entorno virtual con `python3 -m venv .venv` en macOS/Linux o `py -3 -m venv .venv` en Windows. Actívalo con `source .venv/bin/activate` en macOS/Linux, `.\.venv\Scripts\Activate.ps1` en PowerShell o `.venv\Scripts\activate.bat` en el Símbolo del sistema.

Instala las bibliotecas para estos ejemplos con `python -m pip install langchain-openai requests`. El primer ejemplo envía una pregunta, el segundo envía el historial de la conversación y el tercero permite que un modelo elija una función.

## Practica sin un modelo

En una terminal, desde la raíz del repositorio, ejecuta `python tests/python/fake_llm.py --port 5099` con el entorno activado. Este servidor de práctica local repite tu mensaje; no genera respuestas, recuerda conversaciones ni decide qué herramienta llamar. No se necesita una cuenta, descargar un modelo ni disponer de hardware especial.

En una segunda terminal, activa el mismo entorno. Establece las siguientes variables en **esta segunda terminal**:

| macOS/Linux | PowerShell |
| --- | --- |
| `export LLM_BASE_URL=http://127.0.0.1:5099/v1` | `$env:LLM_BASE_URL="http://127.0.0.1:5099/v1"` |
| `export LLM_API_KEY=practice` | `$env:LLM_API_KEY="practice"` |
| `export LLM_MODEL=echo` | `$env:LLM_MODEL="echo"` |

`practice` es solo un marcador de posición, no es un secreto. Desde la raíz del repositorio, ejecuta:

```bash
python 10-ai-framework-project/code/python/app.py
python 10-ai-framework-project/code/python/app-chat.py
```

El primer comando muestra `Echo: What is the capital of France`. El segundo envía dos mensajes seguidos. También puedes usar los mismos tres valores en el [archivo `.env` del backend de chat](../../9-chat-project/solution/backend/python/README.md). Cuando termines, detén el servidor de práctica con Ctrl+C.

## Prueba un modelo real

Usa la [configuración del modelo de la lección](../README.md#connecting-to-an-ai-model) para reemplazar los tres valores de práctica. Con un modelo que admita llamadas a herramientas, ejecuta `python 10-ai-framework-project/code/python/app-tools.py`. La herramienta de chistes también necesita una conexión a Internet. Para probar la rama de la herramienta sin llamar a un modelo real, sigue las [instrucciones para las pruebas simuladas de Python](../../tests/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->