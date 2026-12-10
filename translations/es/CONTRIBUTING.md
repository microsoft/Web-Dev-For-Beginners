# Contribuir

Este proyecto agradece las contribuciones y sugerencias. La mayoría de las contribuciones requieren que
aceptes un Acuerdo de licencia de colaborador (CLA) en el que declares que tienes derecho a
otorgarnos, y que efectivamente nos otorgas, los derechos para usar tu contribución. Para obtener más detalles, visita
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

Cuando envíes una solicitud de incorporación de cambios, un bot de CLA determinará automáticamente si necesitas
proporcionar un CLA y etiquetará la solicitud de incorporación de cambios según corresponda (por ejemplo, con una etiqueta o un comentario). Simplemente sigue las
instrucciones proporcionadas por el bot. Solo tendrás que hacerlo una vez en todos los repositorios que usan nuestro CLA. Intenta también explicarnos por qué hiciste ese cambio para que podamos entender mejor tu solicitud.

Este proyecto ha adoptado el [Código de conducta de código abierto de Microsoft](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
Para obtener más información, consulta las [Preguntas frecuentes sobre el Código de conducta](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
o ponte en contacto con [opencode@microsoft.com](mailto:opencode@microsoft.com) si tienes preguntas o comentarios adicionales.

## CI y pruebas

Cada lección tiene comprobaciones automatizadas en el [flujo de trabajo de CI de las lecciones](../../.github/workflows/lesson-ci.yml). Las lecciones que solo incluyen contenido se someten a comprobaciones de Markdown lint y de enlaces locales. Los proyectos ejecutables también realizan los pasos de instalación, compilación y prueba que les corresponden: Chromium para las interacciones con el navegador, pytest para los ejemplos de Python y pruebas de API para el banco. La ejecución semanal prueba todas las lecciones. La comprobación de **resumen de CI** muestra los resultados por lección.

- Las pruebas están en [`tests/`](./tests/README.md), no en las carpetas de las lecciones, para que el código que abren los estudiantes siga siendo sencillo.
- Para ejecutarlas en tu computadora, sigue [Ejecutar las pruebas en tu computadora](./tests/README.md#run-the-tests-on-your-computer).
- Si agregas una lección o un proyecto ejecutable, sigue [Agregar una prueba para una lección nueva](./tests/README.md#add-a-test-for-a-new-lesson).
- Las solicitudes de incorporación de cambios nunca necesitan secretos. Las pruebas que llaman a un LLM real solo se ejecutan en las ejecuciones semanales o manuales.
- Los enlaces externos se comprueban semanalmente mediante el [flujo de trabajo de enlaces](../../.github/workflows/links.yml), que abre una incidencia con una lista de enlaces rotos.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->