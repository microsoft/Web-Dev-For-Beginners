# Registro de cambios

Este registro destaca los cambios que afectan la forma en que los estudiantes y colaboradores utilizan el curso de inglés. Para consultar la auditoría detallada, incluidas las fuentes de dependencias y los resultados de las pruebas, consulta el [informe de validación](./VALIDATION_REPORT.md).

## Sin publicar

- Ahora los cuestionarios descargan solo el idioma seleccionado y muestran las preguntas en persa de derecha a izquierda. Al actualizar el panel del banco, la cuenta permanece visible. El juego de memoria se compila sin descargar fuentes.
- Se actualizó el PDF descargable de las 24 lecciones básicas. La CI del curso también guarda el PDF que genera. Se actualizaron los recursos de iconos, los nombres de archivo del juego de mecanografía, los enlaces de Microsoft Learn y las instrucciones para probar la extensión.
- Se añadió una ruta de práctica que no requiere cuenta ni descarga de modelos para los proyectos de IA, así como una configuración de Python específica para cada shell. La CI completa ahora prueba los backends en Windows y macOS, y compila el contenedor de desarrollo configurado.

- Se añadió una lista de verificación semanal de estudio opcional, y ahora es posible encontrar el editor de código y ambos proyectos de IA desde el índice del curso. Las cinco primeras lecciones ahora enlazan directamente a sus propios cuestionarios previos y posteriores a la lección.
- Se reemplazaron las instrucciones provisionales de los juegos, se repararon ejemplos de código Markdown dañados y se armonizó la guía de configuración y resolución de problemas del chat con la solución FastAPI.
- Se actualizaron las [instrucciones para colaboradores que usan agentes](./AGENTS.md) y se incluyeron las plantillas de Markdown y GitHub para colaboradores en las comprobaciones de documentación del curso.

## 2026-12-09 — Validación del currículo ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Se añadieron comprobaciones de solicitudes de incorporación de cambios para cada lección y una ejecución completa semanal. La [guía de pruebas](./tests/README.md) explica cómo ejecutar las mismas comprobaciones localmente.
- Se cambió la extensión del navegador para que consulte gratuitamente y sin clave la intensidad de carbono de Gran Bretaña. Los laboratorios de IA ahora admiten un endpoint compatible con OpenAI, incluido Ollama local.
- Se conectó la solución bancaria a la API del curso, se mantuvieron disponibles los datos de los cuestionarios en las copias de trabajo con pocos archivos y se corrigieron las interacciones de los juegos y cuestionarios para los estudiantes.
- Se reemplazó el generador de PDF, se fijaron los recursos del sitio de Docsify y se actualizaron las dependencias. Los [resultados de la auditoría](./VALIDATION_REPORT.md) documentan los hallazgos en el momento de la validación.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->