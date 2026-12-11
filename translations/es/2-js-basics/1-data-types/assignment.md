# Práctica de tipos de datos: carrito de compras de comercio electrónico

## Instrucciones

Imagina que estás creando un sistema moderno de carrito de compras de comercio electrónico. Esta tarea te ayudará a comprender cómo interactúan los distintos tipos de datos de JavaScript para crear aplicaciones del mundo real.

### Tu tarea

Crea un análisis exhaustivo de cómo usarías los tipos de datos de JavaScript en una aplicación de carrito de compras. Para cada uno de los siete tipos de datos primitivos y los objetos, debes:

1. **Identificar** el tipo de dato y su propósito
2. **Explicar** por qué este tipo de dato es la mejor opción para funciones específicas del carrito de compras
3. **Proporcionar** ejemplos de código realistas que muestren el tipo de dato en acción
4. **Describir** cómo interactúa este tipo de dato con otras partes del carrito de compras

### Tipos de datos obligatorios

**Tipos de datos primitivos:**
- **String**: nombres y descripciones de productos, información del usuario
- **Number**: precios, cantidades, cálculos de impuestos
- **Boolean**: disponibilidad de artículos, preferencias del usuario, estado del carrito
- **Null**: valores intencionalmente vacíos (como códigos de descuento faltantes)
- **Undefined**: valores sin inicializar o datos faltantes
- **Symbol**: identificadores únicos (uso avanzado)
- **BigInt**: cálculos financieros grandes (uso avanzado)

**Tipos por referencia:**
- **Object**: detalles de productos, perfiles de usuario, contenido del carrito
- **Array**: lista de productos, historial de pedidos, categorías

### Formato de ejemplo para cada tipo de dato

Para cada tipo de dato, estructura tu respuesta así:

````markdown
## [Data Type Name]

**Purpose in Shopping Cart:** [Explain what this data type does]

**Why This Type:** [Explain why this is the best choice]

**Code Example:**
```javascript
// Your realistic code example here
```

**Real-world Usage:** [Describe how this would work in practice]

**Interactions:** [Explain how this data type works with others]
````

### Retos adicionales

1. **Coerción de tipos**: muestra un ejemplo en el que JavaScript convierte automáticamente los tipos de datos en tu carrito de compras (p. ej., la cadena "5" + el número 10)

2. **Validación de datos**: demuestra cómo comprobarías que la entrada del usuario tenga el tipo de dato correcto antes de procesarla

3. **Consideraciones de rendimiento**: explica cuándo podrías elegir un tipo de dato en lugar de otro por motivos de rendimiento

### Pautas de entrega

- Crea un documento markdown con encabezados claros para cada tipo de dato
- Incluye ejemplos funcionales de código JavaScript
- Usa situaciones realistas de comercio electrónico en tus ejemplos
- Explica claramente tu razonamiento para que los principiantes puedan entenderlo
- Prueba tus ejemplos de código para asegurarte de que funcionen correctamente

## Rúbrica

| Criterios | Sobresaliente (90-100%) | Competente (80-89%) | En desarrollo (70-79%) | Necesita mejorar (por debajo del 70%) |
|----------|---------------------|---------------------|---------------------|------------------------------|
| **Cobertura de tipos de datos** | Se cubren los 7 tipos primitivos y los objetos/arreglos con explicaciones detalladas | Se cubren 6-7 tipos de datos con buenas explicaciones | Se cubren 4-5 tipos de datos con explicaciones básicas | Menos de 4 tipos de datos o explicaciones mínimas |
| **Ejemplos de código** | Todos los ejemplos son realistas, funcionales y están bien comentados | La mayoría de los ejemplos funcionan y son pertinentes para el comercio electrónico | Algunos ejemplos funcionan, pero pueden ser genéricos | Los ejemplos de código están incompletos o no funcionan |
| **Aplicación en el mundo real** | Relaciona claramente cada tipo de dato con funciones prácticas del carrito de compras | Buena relación con situaciones de comercio electrónico | Algunas relaciones con el contexto del carrito de compras | Se demuestra una aplicación limitada en el mundo real |
| **Precisión técnica** | Toda la información técnica es correcta y demuestra una comprensión profunda | La mayor parte de la información técnica es precisa | Generalmente precisa, con errores menores | Contiene errores técnicos importantes |
| **Comunicación** | Las explicaciones son claras, fáciles de entender para principiantes y están bien organizadas | Buenas explicaciones, en su mayoría claras | Las explicaciones son comprensibles, pero pueden carecer de claridad | Las explicaciones no son claras o están mal organizadas |
| **Elementos adicionales** | Incluye varios retos adicionales con una ejecución excelente | Incluye uno o más retos adicionales bien resueltos | Intenta los retos adicionales con resultados variados | No intenta ningún reto adicional |

### Objetivos de aprendizaje

Al completar esta tarea, podrás:
- ✅ **Comprender** los siete tipos de datos primitivos de JavaScript y sus usos
- ✅ **Aplicar** tipos de datos a situaciones de programación del mundo real
- ✅ **Analizar** cuándo elegir tipos de datos específicos para distintos propósitos
- ✅ **Crear** ejemplos de código funcionales que demuestren el uso de tipos de datos
- ✅ **Explicar** conceptos técnicos con un lenguaje fácil de entender para principiantes
- ✅ **Relacionar** conceptos fundamentales de programación con aplicaciones prácticas

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->