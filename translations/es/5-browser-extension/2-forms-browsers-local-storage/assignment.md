# Adopta una API

## Descripción general

¡Las API abren un sinfín de posibilidades para el desarrollo web creativo! En esta tarea, elegirás una API externa y crearás una extensión del navegador que resuelva un problema real o proporcione funcionalidades valiosas a los usuarios.

## Instrucciones

### Paso 1: Elige tu API
Selecciona una API de esta [lista seleccionada de API públicas gratuitas](https://github.com/public-apis/public-apis). Considera estas categorías:

**Opciones populares para principiantes:**
- **Entretenimiento**: [Dog CEO API](https://dog.ceo/dog-api/) para obtener imágenes aleatorias de perros
- **Clima**: [OpenWeatherMap](https://openweathermap.org/api) para consultar datos meteorológicos actuales
- **Citas**: [DummyJSON Quotes](https://dummyjson.com/docs/quotes) para obtener citas aleatorias
- **Noticias**: [NewsAPI](https://newsapi.org/) para consultar los titulares actuales
- **Datos curiosos**: [Useless Facts API](https://uselessfacts.jsph.pl/) para obtener datos curiosos aleatorios

### Paso 2: Planifica tu extensión
Antes de programar, responde estas preguntas de planificación:
- ¿Qué problema resuelve tu extensión?
- ¿Quién es el usuario objetivo?
- ¿Qué datos almacenarás en el almacenamiento local?
- ¿Cómo gestionarás los errores de la API o los límites de solicitudes?

### Paso 3: Crea tu extensión
Tu extensión debe incluir:

**Funciones requeridas:**
- Campos de formulario para los parámetros necesarios de la API
- Integración con la API y manejo adecuado de errores
- Almacenamiento local para las preferencias de usuario o las claves de API
- Interfaz de usuario clara y adaptable
- Estados de carga y comentarios para el usuario

**Requisitos del código:**
- Usa funciones de JavaScript moderno (ES6+)
- Implementa async/await para las llamadas a la API
- Incluye un manejo adecuado de errores con bloques try/catch
- Añade comentarios útiles que expliquen tu código
- Mantén un formato de código coherente

### Paso 4: Prueba y perfecciona
- Prueba tu extensión con varios tipos de entrada
- Gestiona los casos extremos (sin internet, respuestas no válidas de la API)
- Asegúrate de que tu extensión funcione después de reiniciar el navegador
- Añade mensajes de error fáciles de entender

## Desafíos adicionales

Lleva tu extensión al siguiente nivel:
- Añade varios endpoints de la API para obtener más funcionalidades
- Implementa el almacenamiento en caché de datos para reducir las llamadas a la API
- Crea atajos de teclado para acciones frecuentes
- Añade funciones para exportar e importar datos
- Implementa opciones de personalización para los usuarios

## Requisitos de entrega

1. **Extensión del navegador funcional** que se integre correctamente con la API elegida
2. **Archivo README** que explique:
   - Qué API elegiste y por qué
   - Cómo instalar y usar tu extensión
   - Las claves de API o configuraciones necesarias
   - Capturas de pantalla de tu extensión en funcionamiento
3. **Código claro y comentado** que siga las prácticas modernas de JavaScript

## Rúbrica

| Criterios | Sobresaliente (90-100%) | Competente (80-89%) | En desarrollo (70-79%) | Inicial (60-69%) |
|----------|---------------------|---------------------|---------------------|--------------------|
| **Integración con la API** | Integración impecable con la API, manejo integral de errores y gestión de casos extremos | Integración satisfactoria con la API y manejo básico de errores | La API funciona, pero el manejo de errores es limitado | La integración con la API presenta problemas importantes |
| **Calidad del código** | Código claro, bien comentado y escrito en JavaScript moderno siguiendo las prácticas recomendadas | Buena estructura de código con comentarios adecuados | El código funciona, pero necesita una mejor organización | Código de baja calidad con pocos comentarios |
| **Experiencia del usuario** | Interfaz pulida con excelentes estados de carga y comentarios para el usuario | Buena interfaz con comentarios básicos para el usuario | Interfaz básica que funciona adecuadamente | Mala experiencia de usuario con una interfaz confusa |
| **Almacenamiento local** | Uso sofisticado del almacenamiento local con validación y gestión de datos | Implementación adecuada del almacenamiento local para las funciones clave | Implementación básica del almacenamiento local | Uso mínimo o incorrecto del almacenamiento local |
| **Documentación** | README completo con instrucciones de configuración y capturas de pantalla | Buena documentación que cubre la mayoría de los requisitos | Documentación básica a la que le faltan algunos detalles | Documentación deficiente o inexistente |

## Consejos para empezar

1. **Empieza con algo sencillo**: Elige una API que no requiera una autenticación compleja
2. **Lee la documentación**: Comprende a fondo los endpoints y las respuestas de la API que elegiste
3. **Planifica tu interfaz**: Haz un boceto de la interfaz de tu extensión antes de programar
4. **Prueba con frecuencia**: Desarrolla de forma incremental y prueba cada función a medida que la añades
5. **Gestiona los errores**: Da siempre por hecho que las llamadas a la API podrían fallar y planifica en consecuencia

## Recursos

- [Documentación sobre extensiones de navegador](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
- [Guía de Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [Tutorial sobre almacenamiento local](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
- [Análisis y manejo de JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)

¡Diviértete creando algo útil y creativo! 🚀

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->