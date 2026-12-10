# Extensión de navegador Carbon Trigger: código inicial

Crea una ventana emergente que consulte la intensidad de carbono prevista de la electricidad en un área de código postal de Gran Bretaña. La [API de intensidad de carbono](https://carbon-intensity.github.io/api-definitions/) gratuita informa de los gramos de CO₂ por kilovatio-hora, no de cuánta electricidad consume tu hogar.

![la extensión terminada muestra datos de carbono de Londres (SW1A)](../../../../translated_images/es/2.1dae52ff08042246.webp)

## Primeros pasos

Instala [Node.js y npm](https://nodejs.org/en/download) y, luego, abre una terminal en esta carpeta.

Instala todos los paquetes necesarios:

```
npm ci
```

Compila la extensión con webpack

```
npm run build
```

En Edge, abre el panel Extensiones, activa el **Modo de desarrollador**, elige **Cargar descomprimida** y selecciona la carpeta `dist`. El código inicial muestra la ventana emergente, pero al enviar el formulario todavía no se obtiene ninguna lectura. Sigue la [lección sobre formularios y almacenamiento local](../2-forms-browsers-local-storage/README.md) para añadir esa funcionalidad.

![instalación](../../../../translated_images/es/install-on-edge.78634f02842c4828.webp)

Para comparar tu trabajo con un ejemplo en funcionamiento, prueba la [extensión terminada](../solution/README.md) con el área de código postal `SW1A`. No necesitas una clave de API ni una dirección local.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->