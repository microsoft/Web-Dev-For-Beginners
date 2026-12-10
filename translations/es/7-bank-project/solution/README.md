# Aplicación bancaria

> Solución de ejemplo para el proyecto de la aplicación bancaria, creada con HTML5, CSS y JavaScript sin bibliotecas ni frameworks.

## Ejecutar la aplicación

Primero, asegúrate de tener en ejecución el [servidor de la API](../api/README.md).

Usa un servidor web que dirija las rutas desconocidas a `index.html`. Ya tienes [Node.js](https://nodejs.org) desde que iniciaste la API:

1. Abre una segunda terminal en `7-bank-project/solution`.
2. Ejecuta `npx http-server . -a localhost -p 3000 --proxy "http://localhost:3000?"`. Si npm te pide instalar `http-server`, confirma. El proxy redirige las rutas desconocidas a la página de inicio, así que al actualizar `/dashboard` se carga la aplicación.
3. Abre `http://localhost:3000` en tu navegador. El panel muestra el nombre de la cuenta y aplica el formato de moneda correspondiente. Sus colores siguen la configuración clara u oscura de tu dispositivo.

Para probarla de inmediato, inicia sesión con la cuenta de muestra `test`. Las cuentas que registres se guardan en la memoria de la API, así que desaparecen al detener el servidor de la API. La aplicación solo conserva la cuenta con sesión iniciada en el `localStorage` de tu navegador, como en la [lección sobre gestión del estado](../4-state-management/README.md).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->