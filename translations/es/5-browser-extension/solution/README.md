# Extensión de navegador Carbon Trigger: código completado

Esta extensión utiliza la [API gratuita de intensidad de carbono](https://carbon-intensity.github.io/api-definitions/) para mostrar la intensidad de carbono prevista de la electricidad en un área de código postal de Gran Bretaña. Una lectura en gramos de CO₂ por kilovatio-hora estima las emisiones derivadas de generar una unidad de electricidad. No mide el consumo eléctrico de tu hogar.

![la extensión terminada muestra datos de carbono de Londres (SW1A)](../../../../translated_images/es/2.1dae52ff08042246.webp)

## Primeros pasos

Instala [Node.js y npm](https://nodejs.org/en/download) y, después, abre una terminal en esta carpeta.

Instala todos los paquetes necesarios:

```
npm ci
```

Compila la extensión con webpack

```
npm run build
```

En Edge, abre el panel Extensiones, activa el **Modo de desarrollador**, selecciona **Cargar desempaquetada** y elige la carpeta `dist`. Abre la ventana emergente e introduce un área de código postal, como `SW1A`, `RG41` o `TF8`. La API no necesita clave ni registro. Solo abarca Gran Bretaña, así que, si vives en otro lugar, prueba uno de estos ejemplos.

![instalación](../../../../translated_images/es/install-on-edge.78634f02842c4828.webp)

La ventana emergente muestra la región, la intensidad de carbono prevista y el porcentaje de electricidad generado con gas y carbón. El punto de color del icono representa la intensidad de carbono. La idea del punto se inspiró en la [extensión Energy Lollipop](https://energylollipop.com/) para las emisiones de California.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->