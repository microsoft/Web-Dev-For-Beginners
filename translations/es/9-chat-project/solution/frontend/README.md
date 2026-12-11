# Ejecutar el frontend del chat

Primero, inicia el [backend de Python](../backend/python/README.md). Abre una segunda terminal en esta carpeta del frontend y ejecuta:

```sh
npx http-server -p 3000
```

Abre `http://localhost:3000` y envía un mensaje. El valor predeterminado de `BASE_URL` en `app.js` ya apunta a `http://localhost:5000`. Cámbialo solo si tu backend escucha en una dirección diferente.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->